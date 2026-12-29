/* Lotwise risk coach (v5.3.0) – pure logic for Practice (paper trading + replay), no page, no network.
   Helps to trade with the same risk every time and makes the journal honest.
   - plan():      size from risk % (rounded DOWN to the market step), loss at the stop, target in R, liquidation check.
   - manualCheck(): what to ask before an order whose size was typed in by hand.
   - insights():  "total in R", risk % per trade and at most two calm hints for the journal.
   Uses the tested Lotwise engine (engine.js): exact decimals, fees + slippage included.
   No signals, no advice: only arithmetic about the user's own plan. */
var LotwiseRisk = (function () {
  "use strict";
  var ENG = (typeof module !== "undefined" && typeof require === "function") ? require("./engine.js")
    : { D: D, CalcError: CalcError, positionSize: positionSize };
  var Dd = ENG.D;
  var ZERO = Dd("0"), ONE = Dd("1"), HUNDRED = Dd("100"), TENK = Dd("10000");

  var PRESETS = ["0.25", "0.5", "1"];
  var DEFAULT_PCT = "0.5";
  var MIN_R = "2";              // below this target in R a calm yellow note is shown (the trade stays allowed)
  var LIQ_NEAR = "0.5";         // liquidation closer to the stop than half the entry–stop distance = "too close"
  var MIN_TRADES = 30;          // below this number of trades the statistics say little
  var ONE_TRADE_PCT = "50";     // biggest winner > 50 % of the total profit (from 5 trades, total > 0)
  var ONE_TRADE_MIN_N = 5;
  var SPREAD_X = "3";           // biggest risk > 3 × the median risk
  var SPREAD_MIN_N = 3;
  var MAX_HINTS = 2;

  function isLong(side) { return side === "LONG"; }
  function has(x) { return x !== null && x !== undefined && String(x).trim() !== ""; }
  function pct(x) { return Dd(x).div(HUNDRED); }

  /** Problem with the stop-loss for this entry, or null. NO_SL | SL_EQ | SL_LONG | SL_SHORT */
  function stopProblem(side, entry, sl) {
    if (!has(sl)) return "NO_SL";
    var e = Dd(entry), s = Dd(sl);
    if (s.cmp(e) === 0) return "SL_EQ";
    if (isLong(side) ? s.gt(e) : s.lt(e)) return isLong(side) ? "SL_LONG" : "SL_SHORT";
    return null;
  }

  /** Same formula as the paper engine (isolated margin). */
  function liqPrice(side, entry, lev, mmrPct) {
    var e = Dd(entry), inv = ONE.div(lev), m = pct(mmrPct || "0");
    return isLong(side) ? e.mul(ONE.sub(inv).add(m)) : e.mul(ONE.add(inv).sub(m));
  }

  /**
   * Liquidation against the stop. state: "ok" | "near" (closer to the stop than half the stop distance)
   * | "beyond" (liquidation comes BEFORE the stop: Long liq ≥ stop, Short liq ≤ stop).
   */
  function liqCheck(side, entry, sl, lev, mmrPct) {
    var liq = liqPrice(side, entry, lev, mmrPct);
    if (!has(sl) || stopProblem(side, entry, sl)) return { liq: liq, state: "ok" };
    var s = Dd(sl), e = Dd(entry), L = isLong(side);
    if (L ? liq.ge(s) : liq.le(s)) return { liq: liq, state: "beyond" };
    var gap = s.sub(liq).abs(), dist = e.sub(s).abs();
    return { liq: liq, state: gap.lt(dist.mul(LIQ_NEAR)) ? "near" : "ok" };
  }

  /** Target in R for the farthest take-profit (price distance entry→TP ÷ entry→stop). null without TP or stop. */
  function targetR(side, entry, sl, tps) {
    var list = (Array.isArray(tps) ? tps : [tps]).filter(has);
    if (!list.length || stopProblem(side, entry, sl)) return null;
    var e = Dd(entry), dist = e.sub(Dd(sl)).abs(), L = isLong(side), best = null;
    list.forEach(function (tp) {
      var d = L ? Dd(tp).sub(e) : e.sub(Dd(tp));
      if (d.gt(ZERO) && (!best || d.gt(best))) best = d;
    });
    return best ? best.div(dist) : null;
  }

  /**
   * Order plan for the risk way.
   * o = { side, equity, cash, riskPct, entry (market: current price, limit/stop: the order price), sl, tp | tps,
   *       lev, type: "market" | "limit" | "stop", settings: { takerFee, makerFee, slipBps, mmr } (percent / bps),
   *       spec: { step, minQty, minNotional } }
   * Returns { block: code | null, need, free, qty, notional, margin, fee, riskBudget, loss, lossPct, r, lowR, liq, liqState }.
   * block codes: NO_SL, SL_EQ, SL_LONG, SL_SHORT, RISK, QTY_ZERO, MIN_QTY, MIN_NOTIONAL, CASH, LIQ.
   * The quantity is always rounded DOWN to the step: the loss at the stop is never above the chosen risk.
   */
  function plan(o) {
    var st = o.settings || {}, side = o.side, type = o.type || "market";
    var out = { block: null, qty: null, notional: null, margin: null, fee: null, riskBudget: null, loss: null, lossPct: null,
      r: null, lowR: false, liq: null, liqState: "ok", need: null, free: null };
    var sp = stopProblem(side, o.entry, o.sl);
    out.r = targetR(side, o.entry, o.sl, o.tps || o.tp);
    out.lowR = out.r !== null && out.r.lt(MIN_R);
    if (sp) { out.block = sp; return out; }
    if (!has(o.riskPct) || !Dd(o.riskPct).gt(ZERO) || Dd(o.riskPct).gt(HUNDRED)) { out.block = "RISK"; return out; }
    // slippage is counted for limit orders too: the stop is a stop-market and fills worse by the slippage
    // (for the limit entry itself this is a small extra cushion – the loss at the stop stays within the risk)
    var spec = o.spec || {}, slip = st.slipBps || "0";
    var feeIn = type === "limit" ? (st.makerFee || "0") : (st.takerFee || "0");
    var r;
    try {
      r = ENG.positionSize({ side: side, equity: o.equity, riskPercent: o.riskPct, entry: o.entry, stop: o.sl,
        qtyStep: spec.step || null, minQty: spec.minQty || null, minNotional: spec.minNotional || null,
        costs: { entryFee: pct(feeIn).toPlain(), exitFee: pct(st.takerFee || "0").toPlain(), slippageBps: slip } });
    } catch (e) {
      var c = e && e.message;
      out.block = c === "MIN_QTY" || c === "MIN_NOTIONAL" || c === "QTY_ZERO" ? c : (c === "RISK_PER_UNIT" ? "SL_EQ" : "RISK");
      return out;
    }
    var q = r.quantity, lev = Dd(o.lev || "1");
    var fill = type === "limit" ? Dd(o.entry) : (isLong(side) ? Dd(o.entry).mul(ONE.add(Dd(slip).div(TENK))) : Dd(o.entry).mul(ONE.sub(Dd(slip).div(TENK))));
    out.fillPrice = fill;
    out.qty = q;
    out.riskBudget = r.riskBudget;
    out.loss = r.netRisk;
    out.lossPct = Dd(o.equity).gt(ZERO) ? r.netRisk.div(o.equity).mul(HUNDRED) : null;
    out.notional = q.mul(fill);
    out.margin = out.notional.div(lev);
    out.fee = out.notional.mul(pct(feeIn));
    var lc = liqCheck(side, fill, o.sl, lev, st.mmr || "0");
    out.liq = lc.liq; out.liqState = lc.state;
    if (has(o.cash) && out.margin.add(out.fee).gt(o.cash)) {
      out.block = "CASH"; out.need = out.margin.add(out.fee); out.free = Dd(o.cash);
      return out;
    }
    if (lc.state !== "ok") out.block = "LIQ";
    return out;
  }

  /**
   * Checks for an order whose size was typed in by hand.
   * Returns { block: code | null, confirm: ["NO_SL" | "LIQ"], r, lowR, liq, liqState }.
   * A stop on the wrong side (or equal to the entry) is always refused; no stop and a liquidation next to the stop ask first.
   */
  function manualCheck(o) {
    var out = { block: null, confirm: [], r: targetR(o.side, o.entry, o.sl, o.tps || o.tp), lowR: false, liq: null, liqState: "ok" };
    out.lowR = out.r !== null && out.r.lt(MIN_R);
    var sp = stopProblem(o.side, o.entry, o.sl);
    if (sp && sp !== "NO_SL") { out.block = sp; return out; }
    var st = o.settings || {}, slip = o.type === "limit" ? "0" : (st.slipBps || "0");
    var fill = o.type === "limit" ? Dd(o.entry) : (isLong(o.side) ? Dd(o.entry).mul(ONE.add(Dd(slip).div(TENK))) : Dd(o.entry).mul(ONE.sub(Dd(slip).div(TENK))));
    var lc = liqCheck(o.side, fill, o.sl, Dd(o.lev || "1"), st.mmr || "0");
    out.liq = lc.liq; out.liqState = lc.state;
    if (sp === "NO_SL") out.confirm.push("NO_SL");
    if (lc.state !== "ok") out.confirm.push("LIQ");
    return out;
  }

  /** Risk of one closed trade in % of the account at the open: start risk ÷ account. null when a value is missing. */
  function tradeRiskPct(tr) {
    if (!tr || !has(tr.risk0) || !has(tr.eq0)) return null;
    var r = Dd(tr.risk0), e = Dd(tr.eq0);
    if (!r.gt(ZERO) || !e.gt(ZERO)) return null;
    return r.div(e).mul(HUNDRED);
  }
  function median(list) {
    var a = list.slice().sort(function (x, y) { return x.cmp(y); }), n = a.length;
    if (!n) return null;
    return n % 2 ? a[(n - 1) / 2] : a[n / 2 - 1].add(a[n / 2]).div("2");
  }

  /**
   * Journal figures and hints. trades = closed paper trades (old ones may lack r, risk0, eq0: shown as "–").
   * Returns { n, totalR, rCount, noStop, hints: [{ code, ... }] } with at most two hints, in this order:
   * ONE_TRADE { pct, rest } · SIZE_SPREAD { max, median } · SAMPLE { left }.
   */
  function insights(trades) {
    var list = (trades || []).filter(function (t) { return t && has(t.net); });
    var n = list.length, totalR = ZERO, rCount = 0, noStop = 0, total = ZERO, maxWin = null, risks = [];
    list.forEach(function (t) {
      var net = Dd(t.net); total = total.add(net);
      if (net.gt(ZERO) && (!maxWin || net.gt(maxWin))) maxWin = net;
      if (has(t.r)) { totalR = totalR.add(Dd(t.r)); rCount++; } else noStop++;
      var rp = tradeRiskPct(t); if (rp) risks.push(rp);
    });
    var hints = [];
    if (n >= ONE_TRADE_MIN_N && total.gt(ZERO) && maxWin) {
      var share = maxWin.div(total).mul(HUNDRED);
      if (share.gt(ONE_TRADE_PCT)) hints.push({ code: "ONE_TRADE", pct: share, rest: total.sub(maxWin) });
    }
    if (risks.length >= SPREAD_MIN_N) {
      var med = median(risks), max = risks.reduce(function (a, b) { return b.gt(a) ? b : a; });
      if (med.gt(ZERO) && max.gt(med.mul(SPREAD_X))) hints.push({ code: "SIZE_SPREAD", max: max, median: med });
    }
    if (n > 0 && n < MIN_TRADES) hints.push({ code: "SAMPLE", left: MIN_TRADES - n });
    return { n: n, totalR: rCount ? totalR : null, rCount: rCount, noStop: noStop, hints: hints.slice(0, MAX_HINTS) };
  }

  return { PRESETS: PRESETS, DEFAULT_PCT: DEFAULT_PCT, MIN_R: MIN_R, LIQ_NEAR: LIQ_NEAR, MIN_TRADES: MIN_TRADES,
    stopProblem: stopProblem, liqPrice: liqPrice, liqCheck: liqCheck, targetR: targetR, plan: plan, manualCheck: manualCheck,
    tradeRiskPct: tradeRiskPct, median: median, insights: insights };
})();
if (typeof module !== "undefined") module.exports = LotwiseRisk;
