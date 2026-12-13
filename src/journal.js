/* Lotwise real-trade journal – pure logic: localStorage only, no network, no real orders.
   Uses engine.js (exact Dec) and paper.js (liqPrice). */
var Journal = (function () {
  "use strict";
  var ENG = (typeof module !== "undefined" && typeof require === "function")
    ? require("./engine.js")
    : { D: D, CalcError: CalcError, riskReward: riskReward, tradePnl: tradePnl };
  var PaperLib = (typeof module !== "undefined" && typeof require === "function")
    ? require("./paper.js")
    : (typeof Paper !== "undefined" ? Paper : null);
  var Dd = ENG.D, ZERO = Dd("0"), HUNDRED = Dd("100");

  var STORAGE_KEY = "lw_journal";
  var VERSION = 1;

  var MARKET_SUGGESTIONS = ["BTC", "ETH", "SOL", "XRP", "BNB", "DOGE", "ADA", "LINK", "XAU", "XAG"];

  var DEFAULT_CHECKLIST = [
    { id: "trend", key: "chkTrend" },
    { id: "confirm", key: "chkConfirm" },
    { id: "rr", key: "chkRr" },
    { id: "slLiq", key: "chkSlLiq" },
    { id: "liqBehind", key: "chkLiqBehind" },
    { id: "news", key: "chkNews" },
    { id: "btc", key: "chkBtc" }
  ];

  var FEELINGS = ["calm", "impatient", "fomo", "revenge", "unsure", "overconfident"];

  var RULE_BREAKS = [
    { id: "early", key: "rbEarly" },
    { id: "chase", key: "rbChase" },
    { id: "movedSl", key: "rbMovedSl" },
    { id: "highLev", key: "rbHighLev" },
    { id: "bigRisk", key: "rbBigRisk" },
    { id: "revenge", key: "rbRevenge" },
    { id: "ignorePlan", key: "rbIgnorePlan" },
    { id: "overtrade", key: "rbOvertrade" }
  ];

  var SETUPS = [
    { id: "sweep_choch", key: "setupSweep" },
    { id: "bos", key: "setupBos" },
    { id: "fvg", key: "setupFvg" },
    { id: "breakout", key: "setupBreakout" },
    { id: "other", key: "setupOther" }
  ];

  function emptyStore() {
    return {
      version: VERSION,
      trades: [],
      checklist: DEFAULT_CHECKLIST.map(function (c) { return { id: c.id, key: c.key }; }),
      customSetups: [],
      lastBackupAt: null,
      seq: 0
    };
  }

  var UNSAFE_KEYS = { "__proto__": 1, "constructor": 1, "prototype": 1 };
  var SAFE_ID = /^[A-Za-z0-9_.:-]{1,80}$/;
  function own(map, k) { return typeof k === "string" && Object.prototype.hasOwnProperty.call(map, k); }

  /* Journal data comes from localStorage, file imports and backups – all untrusted. */
  function cleanJson(v, depth) {
    if (v === null || typeof v === "boolean") return v;
    if (typeof v === "number") return isFinite(v) ? v : null;
    if (typeof v === "string") return v.length > 4000 ? v.slice(0, 4000) : v;
    if (depth > 6 || typeof v !== "object") return null;
    if (Array.isArray(v)) return v.slice(0, 500).map(function (x) { return cleanJson(x, depth + 1); });
    var out = {};
    Object.keys(v).slice(0, 100).forEach(function (k) {
      if (UNSAFE_KEYS[k] !== 1 && k.length <= 80) out[k] = cleanJson(v[k], depth + 1);
    });
    return out;
  }

  /* v3.7.0: several exits per trade – [{ qty, price }] as decimal strings, at most 20 */
  function cleanExits(list) {
    if (!Array.isArray(list)) return null;
    var out = list.slice(0, 20).filter(function (x) {
      if (!x || typeof x !== "object") return false;
      try { return Dd(x.qty).gt(ZERO) && Dd(x.price).gt(ZERO); } catch (e) { return false; }
    }).map(function (x) { return { qty: Dd(x.qty).toPlain(), price: Dd(x.price).toPlain() }; });
    return out.length ? out : null;
  }
  /** Quantity-weighted average exit price. The exit quantities must add up to the trade quantity. */
  function avgExit(exits, qty) {
    var list = cleanExits(exits);
    if (!list || list.length !== exits.length) throw new ENG.CalcError("VALIDATION_ERROR", "EXITS");
    var q = ZERO, v = ZERO;
    list.forEach(function (x) { q = q.add(x.qty); v = v.add(Dd(x.qty).mul(x.price)); });
    if (qty != null && !q.sub(qty).isZero()) throw new ENG.CalcError("VALIDATION_ERROR", "EXITS_QTY");
    return v.div(q).toPlain();
  }

  function sanitizeStore(data) {
    if (!data || typeof data !== "object" || !Array.isArray(data.trades)) return emptyStore();
    var knownBreaks = RULE_BREAKS.map(function (r) { return r.id; });
    var maxId = 0;
    var out = cleanJson(data, -1);
    out.version = VERSION;
    out.trades = data.trades.slice(0, 20000).filter(function (t) { return t && typeof t === "object" && !Array.isArray(t); })
      .map(function (t) {
        var c = cleanJson(t, 0);
        if (typeof c.id === "number" && c.id > 0 && Math.floor(c.id) === c.id) maxId = Math.max(maxId, c.id);
        else if (!(typeof c.id === "string" && SAFE_ID.test(c.id))) c.id = null;
        c.side = c.side === "SHORT" ? "SHORT" : "LONG";
        c.ruleBreaks = Array.isArray(c.ruleBreaks) ? c.ruleBreaks.filter(function (id) { return knownBreaks.indexOf(id) >= 0; }) : [];
        c.tags = Array.isArray(c.tags) ? c.tags.filter(function (id) { return PSYCH_TAGS.indexOf(id) >= 0; }) : [];
        if (c.feeling != null && FEELINGS.indexOf(c.feeling) < 0) c.feeling = "";
        if (c.checklist && (typeof c.checklist !== "object" || Array.isArray(c.checklist))) c.checklist = {};
        if (c.exits != null) c.exits = cleanExits(c.exits);
        return c;
      });
    var seq = typeof out.seq === "number" && isFinite(out.seq) ? Math.max(out.seq, maxId) : maxId;
    out.trades.forEach(function (t) { if (t.id === null) t.id = ++seq; });
    out.seq = seq;
    out.checklist = Array.isArray(out.checklist) ? out.checklist.filter(function (c) {
      return c && typeof c === "object" && typeof c.id === "string" && SAFE_ID.test(c.id);
    }) : [];
    if (!out.checklist.length) out.checklist = emptyStore().checklist;
    out.customSetups = Array.isArray(out.customSetups) ? out.customSetups.filter(function (s) {
      return s && typeof s === "object" && typeof s.id === "string" && SAFE_ID.test(s.id);
    }).map(function (s) { return { id: s.id, name: String(s.name == null ? "" : s.name).slice(0, 80) }; }) : [];
    // v3.7.0: markBackup() stores a number (ms) – it was dropped here before, so the journal forgot its last backup
    if (out.lastBackupAt != null && !(typeof out.lastBackupAt === "string" || (typeof out.lastBackupAt === "number" && isFinite(out.lastBackupAt)))) out.lastBackupAt = null;
    return out;
  }

  function loadRaw(storage) {
    storage = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!storage) return emptyStore();
    try {
      var raw = storage.getItem(STORAGE_KEY);
      if (!raw) return emptyStore();
      var data = JSON.parse(raw);
      if (!data || data.version !== VERSION || !Array.isArray(data.trades)) return emptyStore();
      return sanitizeStore(data);
    } catch (e) {
      return emptyStore();
    }
  }

  function builtinSetup(id) {
    for (var i = 0; i < SETUPS.length; i++) if (SETUPS[i].id === id) return SETUPS[i];
    return null;
  }

  function findCustomSetup(data, id) {
    var list = (data && data.customSetups) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function setupName(data, id, translateFn) {
    var b = builtinSetup(id);
    if (b) return translateFn ? translateFn(b.key) : b.key;
    var c = findCustomSetup(data, id);
    return c ? c.name : (id || "–");
  }

  function addCustomSetup(data, name) {
    var n = String(name || "").trim().slice(0, 80);
    if (!n) return null;
    data.customSetups = data.customSetups || [];
    var id = "custom_" + Date.now().toString(36) + "_" + Math.floor(Math.random() * 1e4).toString(36);
    var row = { id: id, name: n };
    data.customSetups.push(row);
    return row;
  }

  function removeCustomSetup(data, id) {
    var used = (data.trades || []).some(function (t) { return t.setup === id; });
    if (used) return { ok: false, reason: "IN_USE" };
    data.customSetups = (data.customSetups || []).filter(function (s) { return s.id !== id; });
    return { ok: true };
  }

  /** Backup reminder: only with ≥5 trades and last backup missing or older than 7 days. */
  function needsBackupReminder(data, nowMs) {
    if (!data || !Array.isArray(data.trades) || data.trades.length < 5) return false;
    return daysSinceBackup(data, nowMs) > 7;
  }

  function saveRaw(data, storage) {
    storage = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!storage) return false;
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function pctToRate(pct) {
    if (pct === null || pct === undefined || String(pct).trim() === "") return null;
    return Dd(pct).div(HUNDRED).toPlain();
  }

  /**
   * Compute risk, planned R:R, result in USDT/R, estimated liquidation.
   * Prices are the ones the trader enters (no forced slippage) so the journal
   * matches their fill notes; optional fee % are still included.
   */
  function computeMetrics(input) {
    var side = input.side;
    var entry = Dd(input.entry);
    var stop = Dd(input.stop);
    var qty = Dd(input.qty);
    var equity = input.equity != null && String(input.equity).trim() !== "" ? Dd(input.equity) : null;
    var lev = input.lev != null && String(input.lev).trim() !== "" ? Dd(input.lev) : null;
    var feeIn = pctToRate(input.feeIn);
    var feeOut = pctToRate(input.feeOut);
    var mmr = input.mmr != null && String(input.mmr).trim() !== "" ? String(input.mmr) : "0.5";
    var tp = input.tp != null && String(input.tp).trim() !== "" ? String(input.tp) : null;
    var exit = input.exit != null && String(input.exit).trim() !== "" ? String(input.exit) : null;
    if (Array.isArray(input.exits) && input.exits.length) exit = avgExit(input.exits, input.qty);   // several exits → average

    if (side !== "LONG" && side !== "SHORT") throw new ENG.CalcError("VALIDATION_ERROR", "INVALID");
    if (qty.le(ZERO)) throw new ENG.CalcError("VALIDATION_ERROR", "QTY");
    if (side === "LONG" && !stop.lt(entry)) throw new ENG.CalcError("INVALID_STOP_DIRECTION", "STOP_LONG");
    if (side === "SHORT" && !stop.gt(entry)) throw new ENG.CalcError("INVALID_STOP_DIRECTION", "STOP_SHORT");
    if (tp) {
      var T = Dd(tp);
      if (side === "LONG" && !T.gt(entry)) throw new ENG.CalcError("INVALID_TAKE_PROFIT_DIRECTION", "TP_LONG");
      if (side === "SHORT" && !T.lt(entry)) throw new ENG.CalcError("INVALID_TAKE_PROFIT_DIRECTION", "TP_SHORT");
    }

    var stopDist = entry.sub(stop).abs();
    var grossRisk = stopDist.mul(qty);
    // fees on entry+stop notionals (same basis as tradePnl at the stop)
    var fe = feeIn != null ? Dd(feeIn) : ZERO;
    var fx = feeOut != null ? Dd(feeOut) : ZERO;
    var feeRisk = entry.mul(qty).mul(fe).add(stop.mul(qty).mul(fx));
    var riskUsdt = grossRisk.add(feeRisk);
    var riskPercent = equity && equity.gt(ZERO) ? riskUsdt.div(equity).mul(HUNDRED) : null;

    var plannedRR = null, plannedNetRR = null;
    if (tp) {
      var rr = ENG.riskReward({
        side: side,
        entry: entry.toPlain(),
        stop: stop.toPlain(),
        takeProfit: tp,
        costs: { entryFee: feeIn, exitFee: feeOut, slippageBps: "0" }
      });
      plannedRR = rr.grossRR ? rr.grossRR.toPlain() : null;
      plannedNetRR = rr.netRR ? rr.netRR.toPlain() : null;
    }

    var resultUsdt = null, resultR = null;
    if (exit) {
      var pnl = ENG.tradePnl({
        side: side,
        quantity: qty.toPlain(),
        entry: entry.toPlain(),
        exit: exit,
        entryFee: feeIn,
        exitFee: feeOut,
        funding: "0",
        initialRisk: riskUsdt.toPlain()
      });
      resultUsdt = pnl.net.toPlain();
      resultR = pnl.r ? pnl.r.toPlain() : null;
    }

    var liq = null, liqBeforeSl = false;
    if (lev && PaperLib && PaperLib.liqPrice) {
      liq = PaperLib.liqPrice(side, entry.toPlain(), lev.toPlain(), mmr).toPlain();
      // Liquidation before SL: LONG → liq above SL (closer to entry from below = higher than SL means SL is beyond liq)
      // LONG: liq is below entry; SL should be above liq. Warn if SL <= liq.
      // SHORT: liq is above entry; SL should be below liq. Warn if SL >= liq.
      if (side === "LONG") liqBeforeSl = stop.le(Dd(liq));
      else liqBeforeSl = stop.ge(Dd(liq));
    }

    return {
      stopDistance: stopDist.toPlain(),
      riskUsdt: riskUsdt.toPlain(),
      riskPercent: riskPercent ? riskPercent.toPlain() : null,
      plannedRR: plannedRR,
      plannedNetRR: plannedNetRR,
      resultUsdt: resultUsdt,
      resultR: resultR,
      liq: liq,
      liqBeforeSl: liqBeforeSl
    };
  }

  function sumPlain(arr, key) {
    return arr.reduce(function (acc, t) {
      var v = t[key];
      if (v === null || v === undefined || v === "") return acc;
      return acc.add(v);
    }, ZERO);
  }

  function avgR(trades) {
    var rs = trades.filter(function (t) { return t.resultR != null && t.resultR !== ""; });
    if (!rs.length) return null;
    return rs.reduce(function (a, t) { return a.add(t.resultR); }, ZERO).div(String(rs.length)).toPlain();
  }

  function checklistComplete(trade, checklist) {
    var ids = (checklist || DEFAULT_CHECKLIST).map(function (c) { return c.id; });
    var done = trade.checklist || {};
    return ids.length > 0 && ids.every(function (id) { return !!done[id]; });
  }

  /** Core: result with a given rule-break vs without that break. */
  function ruleBreakCost(trades, breakId) {
    var withB = [], withoutB = [];
    trades.forEach(function (t) {
      var breaks = t.ruleBreaks || [];
      if (breaks.indexOf(breakId) >= 0) withB.push(t); else withoutB.push(t);
    });
    var total = sumPlain(trades, "resultUsdt");
    var withSum = sumPlain(withB, "resultUsdt");
    var withoutSum = sumPlain(withoutB, "resultUsdt");
    return {
      breakId: breakId,
      withCount: withB.length,
      withoutCount: withoutB.length,
      withSum: withSum.toPlain(),
      withoutSum: withoutSum.toPlain(),
      withAvgR: avgR(withB),
      withoutAvgR: avgR(withoutB),
      actualTotal: total.toPlain(),
      /* counterfactual: drop all trades that had this break */
      counterfactualTotal: withoutSum.toPlain()
    };
  }

  function allRuleBreakCosts(trades) {
    return RULE_BREAKS.map(function (rb) { return ruleBreakCost(trades, rb.id); })
      .filter(function (x) { return x.withCount > 0; });
  }

  function groupStats(trades, keyFn) {
    var map = Object.create(null);
    trades.forEach(function (t) {
      var k = keyFn(t) || "–";
      if (!map[k]) map[k] = [];
      map[k].push(t);
    });
    return Object.keys(map).sort().map(function (k) {
      var g = map[k];
      var wins = g.filter(function (t) { return t.resultUsdt != null && Dd(t.resultUsdt).gt(ZERO); }).length;
      return {
        key: k,
        count: g.length,
        winRate: g.length ? Dd(String(wins)).div(String(g.length)).mul(HUNDRED).toPlain() : null,
        total: sumPlain(g, "resultUsdt").toPlain(),
        avgR: avgR(g)
      };
    });
  }

  function hasNum(v) { return v !== null && v !== undefined && String(v).trim() !== ""; }
  function safeD(v) {
    if (!hasNum(v)) return null;
    try { return Dd(String(v).trim().replace(",", ".")); } catch (e) { return null; }
  }
  function isClosed(t) { return !!t && hasNum(t.resultUsdt) && safeD(t.resultUsdt) !== null; }
  function byCloseTime(a, b) {
    return String(a.closedAt || a.openedAt || "").localeCompare(String(b.closedAt || b.openedAt || ""));
  }

  /** Account size at the start of the curve: the first closed trade (by time) with a positive "equity" field. */
  function startBalance(ordered) {
    for (var i = 0; i < ordered.length; i++) {
      var e = safeD(ordered[i].equity);
      if (e && e.gt(ZERO)) return e;
    }
    return null;
  }

  /**
   * Drawdown is measured against the account equity (start balance + cumulative PnL),
   * never against cumulative profit alone (a small profit peak would make any loss look like hundreds of %).
   * Without a known account size only the R-based drawdown (peak-to-trough of cumulative R) is reported.
   */
  function overallStats(trades) {
    var closed = (trades || []).filter(isClosed);
    var wins = closed.filter(function (t) { return Dd(t.resultUsdt).gt(ZERO); });
    var losses = closed.filter(function (t) { return Dd(t.resultUsdt).lt(ZERO); });
    var grossWin = sumPlain(wins, "resultUsdt");
    var grossLoss = sumPlain(losses, "resultUsdt").neg();
    var total = sumPlain(closed, "resultUsdt");
    var n = closed.length;
    var ordered = closed.slice().sort(byCloseTime);
    var start = startBalance(ordered);
    var bal = ZERO, eqPeak = start, maxDdPct = ZERO, maxDdUsdt = ZERO;
    var cumR = ZERO, peakR = ZERO, maxDdR = ZERO, rCount = 0;
    var curve = [];
    ordered.forEach(function (t, i) {
      bal = bal.add(t.resultUsdt);
      var pt = { i: i, t: t.closedAt || t.openedAt || null, bal: bal.toPlain(), eq: null, ddPct: null, cumR: null, ddR: null };
      if (start) {
        var eq = start.add(bal);
        if (eq.gt(eqPeak)) eqPeak = eq;
        var ddAbs = eqPeak.sub(eq);
        var ddPct = ddAbs.div(eqPeak).mul(HUNDRED);
        if (ddPct.gt(HUNDRED)) ddPct = HUNDRED;
        if (ddPct.gt(maxDdPct)) maxDdPct = ddPct;
        if (ddAbs.gt(maxDdUsdt)) maxDdUsdt = ddAbs;
        pt.eq = eq.toPlain();
        pt.ddPct = ddPct.toPlain();
      }
      var r = safeD(t.resultR);
      if (r) {
        rCount += 1;
        cumR = cumR.add(r);
        if (cumR.gt(peakR)) peakR = cumR;
        var ddR = peakR.sub(cumR);
        if (ddR.gt(maxDdR)) maxDdR = ddR;
        pt.cumR = cumR.toPlain();
        pt.ddR = ddR.toPlain();
      }
      curve.push(pt);
    });
    return {
      trades: n,
      wins: wins.length,
      losses: losses.length,
      winRate: n ? Dd(String(wins.length)).div(String(n)).mul(HUNDRED).toPlain() : null,
      avgR: avgR(closed),
      expectancy: n ? total.div(String(n)).toPlain() : null,
      profitFactor: grossLoss.gt(ZERO) ? grossWin.div(grossLoss).toPlain() : null,
      grossWin: grossWin.toPlain(),
      grossLoss: grossLoss.toPlain(),
      total: total.toPlain(),
      startBalance: start ? start.toPlain() : null,
      endBalance: start ? start.add(bal).toPlain() : null,
      maxDrawdown: start ? maxDdPct.toPlain() : null,
      maxDrawdownUsdt: start ? maxDdUsdt.toPlain() : null,
      maxDrawdownR: rCount ? maxDdR.toPlain() : null,
      drawdownBasis: start ? "equity" : (rCount ? "r" : null),
      equityCurve: curve
    };
  }

  /** Per strategy/setup: trades, win rate, avg R, profit factor, net – sorted by trade count. */
  function strategyStats(trades, keyFn) {
    var map = Object.create(null), order = [];
    (trades || []).filter(isClosed).forEach(function (t) {
      var k = (keyFn ? keyFn(t) : t.setup) || "–";
      if (!map[k]) { map[k] = []; order.push(k); }
      map[k].push(t);
    });
    return order.map(function (k) {
      var st = overallStats(map[k]);
      return { key: k, trades: st.trades, wins: st.wins, winRate: st.winRate, avgR: st.avgR, profitFactor: st.profitFactor,
        grossWin: st.grossWin, grossLoss: st.grossLoss, net: st.total };
    }).sort(function (a, b) { return b.trades - a.trades || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0); });
  }

  function sumR(list) {
    return list.reduce(function (a, t) { var r = safeD(t.resultR); return r ? a.add(r) : a; }, ZERO);
  }

  /**
   * Rule breaks: how many closed trades had at least one, how many breaks in total,
   * and per break: count, sum of R, avg R vs. trades without any break,
   * impactR = sumR(with break) − count × avgR(trades without any break).
   */
  function ruleBreakSummary(trades) {
    var closed = (trades || []).filter(isClosed);
    var clean = closed.filter(function (t) { return !(t.ruleBreaks && t.ruleBreaks.length); });
    var cleanAvg = avgR(clean);
    var withAny = 0, instances = 0;
    var per = Object.create(null);
    closed.forEach(function (t) {
      var b = (t.ruleBreaks || []).filter(function (id, i, arr) { return id && arr.indexOf(id) === i; });
      if (b.length) withAny += 1;
      instances += b.length;
      b.forEach(function (id) { (per[id] = per[id] || []).push(t); });
    });
    var known = RULE_BREAKS.map(function (r) { return r.id; });
    var ids = Object.keys(per).sort(function (a, b) {
      return per[b].length - per[a].length || known.indexOf(a) - known.indexOf(b);
    });
    var rows = ids.map(function (id) {
      var list = per[id];
      var s = sumR(list);
      var withR = list.filter(function (t) { return safeD(t.resultR) !== null; }).length;
      var impact = cleanAvg !== null ? s.sub(Dd(cleanAvg).mul(String(withR))) : null;
      return { id: id, count: list.length, sumR: s.toPlain(), avgR: avgR(list), impactR: impact ? impact.toPlain() : null,
        net: sumPlain(list, "resultUsdt").toPlain() };
    });
    var impactTotal = rows.reduce(function (a, r) { return r.impactR !== null ? a.add(r.impactR) : a; }, ZERO);
    return { closed: closed.length, tradesWithBreak: withAny, instances: instances, cleanTrades: clean.length,
      cleanAvgR: cleanAvg, rows: rows, impactR: cleanAvg !== null && rows.length ? impactTotal.toPlain() : null };
  }

  /** Emotion and mistake tags. Stored as an optional trade.tags array; older trades are read through their feeling and rule breaks. */
  var PSYCH_TAGS = ["fomo", "revenge", "overtrading", "hesitation", "movedStop", "impatience", "overconfidence", "fear", "earlyExit"];
  var FEELING_TAG = { fomo: "fomo", revenge: "revenge", unsure: "hesitation", impatient: "impatience", overconfident: "overconfidence" };
  var BREAK_TAG = { revenge: "revenge", overtrade: "overtrading", movedSl: "movedStop", chase: "fomo" };
  /* Hashtags in the note, e.g. "#fomo #moved-stop". Words without # are not read to avoid guessing. */
  var NOTE_TAG = { fomo: "fomo", revenge: "revenge", overtrading: "overtrading", overtrade: "overtrading", hesitation: "hesitation",
    hesitated: "hesitation", movedstop: "movedStop", movedsl: "movedStop", impatience: "impatience", impatient: "impatience",
    overconfidence: "overconfidence", overconfident: "overconfidence", fear: "fear", earlyexit: "earlyExit" };

  function tradeTags(t) {
    var out = [];
    function add(tag) { if (tag && out.indexOf(tag) < 0) out.push(tag); }
    (Array.isArray(t.tags) ? t.tags : []).forEach(function (x) { if (PSYCH_TAGS.indexOf(x) >= 0) add(x); });
    if (own(FEELING_TAG, t.feeling)) add(FEELING_TAG[t.feeling]);
    (Array.isArray(t.ruleBreaks) ? t.ruleBreaks : []).forEach(function (id) { if (own(BREAK_TAG, id)) add(BREAK_TAG[id]); });
    var re = /#([a-z\-_]+)/gi, m, note = String(t.note || ""), nk;
    while ((m = re.exec(note))) { nk = m[1].toLowerCase().replace(/[-_]/g, ""); if (own(NOTE_TAG, nk)) add(NOTE_TAG[nk]); }
    return out;
  }

  /** Per tag: trades, wins, win rate, avg R, sum R – only tags that occur, most frequent first. */
  function psychologyStats(trades) {
    var closed = (trades || []).filter(isClosed);
    var per = Object.create(null);
    var tagged = 0;
    closed.forEach(function (t) {
      var tags = tradeTags(t);
      if (tags.length) tagged += 1;
      tags.forEach(function (tag) { (per[tag] = per[tag] || []).push(t); });
    });
    var untagged = closed.filter(function (t) { return !tradeTags(t).length; });
    var rows = Object.keys(per).map(function (tag) {
      var list = per[tag];
      var wins = list.filter(function (t) { return Dd(t.resultUsdt).gt(ZERO); }).length;
      return { tag: tag, count: list.length, wins: wins,
        winRate: Dd(String(wins)).div(String(list.length)).mul(HUNDRED).toPlain(),
        avgR: avgR(list), sumR: sumR(list).toPlain() };
    }).sort(function (a, b) { return b.count - a.count || PSYCH_TAGS.indexOf(a.tag) - PSYCH_TAGS.indexOf(b.tag); });
    return { closed: closed.length, tagged: tagged, untaggedAvgR: avgR(untagged), untaggedCount: untagged.length, rows: rows };
  }

  function checklistFidelity(trades, checklist) {
    var full = [], partial = [];
    trades.forEach(function (t) {
      if (t.resultUsdt == null || t.resultUsdt === "") return;
      if (checklistComplete(t, checklist)) full.push(t); else partial.push(t);
    });
    return {
      full: { count: full.length, total: sumPlain(full, "resultUsdt").toPlain(), avgR: avgR(full) },
      partial: { count: partial.length, total: sumPlain(partial, "resultUsdt").toPlain(), avgR: avgR(partial) }
    };
  }

  function toCSV(trades) {
    var cols = ["id", "openedAt", "exchange", "market", "side", "entry", "stop", "tp", "exit", "qty", "lev",
      "feeIn", "feeOut", "equity", "setup", "feeling", "ruleBreaks", "resultUsdt", "resultR", "riskUsdt", "note", "screenshot", "tags", "exits"];
    var lines = [cols.join(",")];
    trades.forEach(function (t) {
      lines.push(cols.map(function (c) {
        var v = t[c];
        if (c === "ruleBreaks") v = (t.ruleBreaks || []).join("|");
        if (c === "tags") v = (t.tags || []).join("|");
        if (c === "exits") v = (t.exits || []).map(function (x) { return x.qty + "@" + x.price; }).join("|");
        if (v === null || v === undefined) v = "";
        v = String(v);
        if (/^[=+\-@\t\r]/.test(v) && isNaN(Number(v))) v = "'" + v; // no formulas in spreadsheets
        v = v.replace(/"/g, '""');
        if (/[",\n]/.test(v)) v = '"' + v + '"';
        return v;
      }).join(","));
    });
    return lines.join("\n");
  }

  /* v3.7.0: read our own CSV export back (round trip). Returns { trades, skipped }. Rows that do not parse are skipped. */
  var CSV_NUM = ["entry", "stop", "tp", "exit", "qty", "lev", "feeIn", "feeOut", "equity", "resultUsdt", "resultR", "riskUsdt"];
  function parseCsvRows(text) {
    var rows = [], row = [], f = "", q = false, i = 0, ch;
    text = String(text || "").replace(/^\uFEFF/, "");
    for (; i < text.length; i++) {
      ch = text[i];
      if (q) {
        if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; }
        else f += ch;
      } else if (ch === '"') q = true;
      else if (ch === ",") { row.push(f); f = ""; }
      else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && text[i + 1] === "\n") i++;
        row.push(f); f = ""; rows.push(row); row = [];
      } else f += ch;
      if (rows.length > 20001) break;
    }
    if (f !== "" || row.length) { row.push(f); rows.push(row); }
    return rows.filter(function (r) { return r.length > 1 || (r[0] || "").trim() !== ""; });
  }
  function fromCSV(text) {
    var rows = parseCsvRows(text);
    if (!rows.length) throw new ENG.CalcError("VALIDATION_ERROR", "CSV");
    var head = rows[0].map(function (h) { return h.trim(); });
    if (head.indexOf("side") < 0 || head.indexOf("entry") < 0 || head.indexOf("market") < 0) throw new ENG.CalcError("VALIDATION_ERROR", "CSV");
    var trades = [], skipped = 0;
    rows.slice(1, 20001).forEach(function (r) {
      var t = {}, ok = true;
      head.forEach(function (h, k) {
        var v = r[k] == null ? "" : String(r[k]);
        if (v.charAt(0) === "'" && /^'[=+\-@\t\r]/.test(v)) v = v.slice(1);       // our own formula guard
        if (h === "ruleBreaks" || h === "tags") { t[h] = v ? v.split("|") : []; return; }
        if (h === "exits") { t.exits = v ? v.split("|").map(function (x) { var a = x.split("@"); return { qty: a[0], price: a[1] }; }) : null; return; }
        if (CSV_NUM.indexOf(h) >= 0) {
          if (v.trim() === "") { t[h] = null; return; }
          try { t[h] = Dd(v.trim()).toPlain(); } catch (e) { ok = false; }
          return;
        }
        if (h === "id") return;                       // ids are given again on import
        t[h] = v.slice(0, 2000);
      });
      if (!ok || (t.side !== "LONG" && t.side !== "SHORT") || !t.entry) { skipped++; return; }
      trades.push(t);
    });
    var clean = sanitizeStore({ trades: trades }).trades;
    clean.forEach(function (t) { delete t.id; if (t.exits === null) delete t.exits; });
    return { trades: clean, skipped: skipped };
  }
  /** Appends imported trades to a store with new ids – nothing in the store is replaced. */
  function appendTrades(store, trades) {
    var seq = store.seq || 0;
    trades.forEach(function (t) { var c = Object.assign({}, t); c.id = ++seq; store.trades.push(c); });
    store.seq = seq;
    return store;
  }

  function daysSinceBackup(data, nowMs) {
    if (!data || !data.lastBackupAt) return Infinity;
    var now = nowMs != null ? nowMs : Date.now();
    return (now - Number(data.lastBackupAt)) / 86400000;
  }

  function markBackup(data, nowMs) {
    data.lastBackupAt = nowMs != null ? nowMs : Date.now();
    return data;
  }

  return {
    STORAGE_KEY: STORAGE_KEY,
    VERSION: VERSION,
    MARKET_SUGGESTIONS: MARKET_SUGGESTIONS,
    DEFAULT_CHECKLIST: DEFAULT_CHECKLIST,
    FEELINGS: FEELINGS,
    RULE_BREAKS: RULE_BREAKS,
    SETUPS: SETUPS,
    emptyStore: emptyStore,
    load: loadRaw,
    sanitizeStore: sanitizeStore,
    save: saveRaw,
    computeMetrics: computeMetrics,
    avgExit: avgExit,
    cleanExits: cleanExits,
    ruleBreakCost: ruleBreakCost,
    allRuleBreakCosts: allRuleBreakCosts,
    groupStats: groupStats,
    overallStats: overallStats,
    strategyStats: strategyStats,
    ruleBreakSummary: ruleBreakSummary,
    PSYCH_TAGS: PSYCH_TAGS,
    tradeTags: tradeTags,
    psychologyStats: psychologyStats,
    checklistComplete: checklistComplete,
    checklistFidelity: checklistFidelity,
    toCSV: toCSV,
    fromCSV: fromCSV,
    appendTrades: appendTrades,
    daysSinceBackup: daysSinceBackup,
    markBackup: markBackup,
    needsBackupReminder: needsBackupReminder,
    setupName: setupName,
    addCustomSetup: addCustomSetup,
    removeCustomSetup: removeCustomSetup,
    findCustomSetup: findCustomSetup,
    builtinSetup: builtinSetup
  };
})();
if (typeof module !== "undefined") module.exports = Journal;
