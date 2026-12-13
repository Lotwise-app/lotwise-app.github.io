/* Lotwise v3.7.0 – exact-decimal helpers for the knowledge lessons (examples at build time + live widgets).
   Built on engine.js (Dec / positionSize / riskReward); no floats in the calculations. */
(function (root) {
  "use strict";
  var E = root.LotwiseEngineApi || (typeof require === "function" ? require("./engine.js") : null);
  if (!E && typeof D === "function" && typeof positionSize === "function") {
    E = { D: D, positionSize: positionSize, riskReward: riskReward, tradePnl: tradePnl };
  }
  var Dx = E.D;
  var ONE = Dx("1"), HUNDRED = Dx("100");

  function pos(v, name) {
    var d = Dx(v);
    if (!d.gt(Dx("0"))) throw new Error(name + "_POSITIVE");
    return d;
  }
  function nonneg(v, name) {
    var d = Dx(v);
    if (d.lt(Dx("0"))) throw new Error(name + "_NEGATIVE");
    return d;
  }
  function pct(v) { return Dx(v).div(HUNDRED); }
  function powInt(base, n) {
    var out = ONE;
    for (var i = 0; i < n; i++) out = out.mul(base);
    return out;
  }
  function intIn(v, lo, hi, name) {
    var n = Number(v);
    if (!isFinite(n) || Math.floor(n) !== n || n < lo || n > hi) throw new Error(name + "_RANGE");
    return n;
  }

  var F = {
    /** Position size from account, risk %, entry, stop (engine.positionSize). */
    risk: function (a) {
      var r = E.positionSize({ side: a.side || "LONG", equity: a.equity, riskPercent: a.riskPct, entry: a.entry, stop: a.stop,
        multiplier: a.multiplier || "1", qtyStep: a.step || null });
      return { riskAmount: r.riskBudget, quantity: r.quantity, notional: r.notional, stopDistance: r.stopDistance,
        stopPct: r.stopDistancePercent, lossAtStop: r.netRisk };
    },
    /** Risk/reward from entry, stop, target (engine.riskReward) + win rate needed to break even (before costs). */
    rr: function (a) {
      var r = E.riskReward({ side: a.side || "LONG", entry: a.entry, stop: a.stop, takeProfit: a.tp });
      var risk = Dx(a.entry).sub(Dx(a.stop)).abs(), reward = Dx(a.tp).sub(Dx(a.entry)).abs();
      return { risk: risk, reward: reward, rr: r.grossRR, breakEvenWr: ONE.div(ONE.add(r.grossRR)).mul(HUNDRED) };
    },
    /** Margin = position value / leverage; account move for a price move = leverage × move. */
    margin: function (a) {
      var n = pos(a.notional, "NOTIONAL"), L = pos(a.leverage, "LEVERAGE"), mv = Dx(a.movePct);
      var m = n.div(L);
      var pnl = n.mul(pct(mv));
      return { margin: m, pnl: pnl, pnlOfMargin: pnl.div(m).mul(HUNDRED) };
    },
    /** Simplified isolated-margin liquidation estimate (same formula as the calculator lesson); real exchanges differ. */
    liq: function (a) {
      var e = pos(a.entry, "ENTRY"), L = pos(a.leverage, "LEVERAGE"), mm = pct(nonneg(a.mmr, "MMR"));
      var inv = ONE.div(L);
      var price = (a.side || "LONG") === "LONG" ? e.mul(ONE.sub(inv).add(mm)) : e.mul(ONE.add(inv).sub(mm));
      return { liqPrice: price, distancePct: price.sub(e).abs().div(e).mul(HUNDRED) };
    },
    /** Pip/tick value = lots × contract size × pip (or tick) size × conversion rate into the account currency. */
    pip: function (a) {
      var v = pos(a.lots, "LOTS").mul(pos(a.contract, "CONTRACT")).mul(pos(a.pip, "PIP")).mul(pos(a.rate || "1", "RATE"));
      var pips = a.pips == null || a.pips === "" ? null : Dx(a.pips);
      return { pipValue: v, total: pips === null ? null : v.mul(pips), units: Dx(a.lots).mul(Dx(a.contract)) };
    },
    /** Spread cost = (ask − bid) × units. */
    spread: function (a) {
      var bid = pos(a.bid, "BID"), ask = pos(a.ask, "ASK");
      if (ask.lt(bid)) throw new Error("ASK_BELOW_BID");
      var s = ask.sub(bid);
      var pip = a.pip ? pos(a.pip, "PIP") : null;
      return { spread: s, spreadPips: pip ? s.div(pip) : null, mid: bid.add(ask).div(Dx("2")), cost: s.mul(pos(a.units, "UNITS")) };
    },
    /** Commission per lot and side × lots × 2 (open + close); or fee rate × position value × 2. */
    commission: function (a) {
      if (a.perLotSide != null && a.perLotSide !== "") {
        var side = pos(a.lots, "LOTS").mul(nonneg(a.perLotSide, "COMM"));
        return { perSide: side, roundTurn: side.mul(Dx("2")) };
      }
      var s2 = pos(a.notional, "NOTIONAL").mul(pct(nonneg(a.feePct, "FEE")));
      return { perSide: s2, roundTurn: s2.mul(Dx("2")) };
    },
    /** Slippage cost = |fill − expected| × units; positive = worse than expected. */
    slippage: function (a) {
      var ex = pos(a.expected, "EXPECTED"), fill = pos(a.fill, "FILL"), u = pos(a.units, "UNITS");
      var worse = (a.side || "LONG") === "LONG" ? fill.sub(ex) : ex.sub(fill);
      return { perUnit: worse, cost: worse.mul(u), pct: worse.div(ex).mul(HUNDRED) };
    },
    /** Funding paid (positive) or received (negative) by a long = position value × rate × number of intervals. */
    funding: function (a) {
      var per = pos(a.notional, "NOTIONAL").mul(pct(a.ratePct));
      var n = intIn(a.intervals, 0, 10000, "INTERVALS");
      var tot = per.mul(Dx(String(n)));
      return { perInterval: per, total: (a.side || "LONG") === "LONG" ? tot : tot.neg() };
    },
    /** Swap = swap per lot and night × lots × nights (triple days counted as 3 nights by the broker). */
    swap: function (a) {
      var n = intIn(a.nights, 0, 3650, "NIGHTS");
      return { total: Dx(a.perLotNight).mul(pos(a.lots, "LOTS")).mul(Dx(String(n))) };
    },
    /** Drawdown maths: gain needed to recover, equity after n losses in a row at a fixed % risk, chance of n losses in a row. */
    drawdown: function (a) {
      var dd = pct(a.ddPct);
      if (!dd.lt(ONE) || dd.lt(Dx("0"))) throw new Error("DD_RANGE");
      var rec = ONE.div(ONE.sub(dd)).sub(ONE).mul(HUNDRED);
      var n = intIn(a.streak, 0, 200, "STREAK");
      var r = pct(a.riskPct);
      var eq = pos(a.equity, "EQUITY").mul(powInt(ONE.sub(r), n));
      var p = pct(a.winRatePct);
      return { recovery: rec, equityAfter: eq, streakLossPct: ONE.sub(eq.div(Dx(a.equity))).mul(HUNDRED),
        streakProb: powInt(ONE.sub(p), n).mul(HUNDRED) };
    },
    /** Profit / loss of a closed trade before costs (engine.tradePnl). */
    pnl: function (a) {
      var r = E.tradePnl({ side: a.side || "LONG", quantity: a.qty, entry: a.entry, exit: a.exit, multiplier: a.multiplier || "1" });
      return { gross: r.gross, move: Dx(a.exit).sub(Dx(a.entry)), movePct: Dx(a.exit).sub(Dx(a.entry)).div(Dx(a.entry)).mul(HUNDRED) };
    },
    /** R-multiple = result / initial risk. */
    rmultiple: function (a) {
      return { r: Dx(a.result).div(pos(a.risk, "RISK")) };
    },
    /** Supply/demand plan for a demand zone (long) or supply zone (short): entry at the proximal line, stop beyond the zone + buffer. */
    sd: function (a) {
      var top = pos(a.top, "TOP"), bot = pos(a.bottom, "BOTTOM"), buf = nonneg(a.buffer, "BUFFER"), tgt = pos(a.target, "TARGET");
      if (!top.gt(bot)) throw new Error("ZONE_ORDER");
      var side = a.side || "LONG";
      var entry = side === "LONG" ? top : bot;
      var stop = side === "LONG" ? bot.sub(buf) : top.add(buf);
      var rr = F.rr({ side: side, entry: entry.toPlain(), stop: stop.toPlain(), tp: tgt.toPlain() });
      var size = F.risk({ side: side, equity: a.equity, riskPct: a.riskPct, entry: entry.toPlain(), stop: stop.toPlain(), multiplier: a.contract || "1", step: a.step || null });
      return { entry: entry, stop: stop, target: tgt, risk: rr.risk, reward: rr.reward, rr: rr.rr, quantity: size.quantity, lossAtStop: size.lossAtStop,
        riskAmount: size.riskAmount, meetsPlan: rr.rr.ge(Dx(a.minRr || "2")) };
    }
  };

  /** Price inputs that flip sides with Long/Short, and the price they are mirrored around (null = zone middle). */
  var MIRROR = { risk: ["entry", ["stop"]], rr: ["entry", ["stop", "tp"]], sd: [null, ["target"]] };
  /** Returns { field: value } for the levels to move when the side switches, so the widget stays a valid plan. */
  function mirrorSide(name, args) {
    var spec = MIRROR[name], out = {};
    if (!spec) return out;
    try {
      var ref = spec[0] ? Dx(args[spec[0]]) : Dx(args.top).add(Dx(args.bottom)).div(Dx("2"));
      spec[1].forEach(function (k) { if (args[k] != null && args[k] !== "") out[k] = ref.mul(Dx("2")).sub(Dx(args[k])).toPlain(); });
    } catch (e) { return {}; }
    return out;
  }

  /** Run a calculation; returns { ok, out } or { ok:false, error }. */
  function run(name, args) {
    try {
      if (!F[name]) throw new Error("UNKNOWN");
      return { ok: true, out: F[name](args || {}) };
    } catch (e) {
      return { ok: false, error: String((e && (e.code || e.message)) || e) };
    }
  }
  /** Format a Dec (or null/boolean) with n decimals. */
  function fmt(v, n) {
    if (v === null || v === undefined) return "–";
    if (typeof v === "boolean") return v ? "yes" : "no";
    return v.toFixed(n);
  }

  var api = { F: F, run: run, fmt: fmt, D: Dx, mirrorSide: mirrorSide };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.KnowledgeCalc = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
