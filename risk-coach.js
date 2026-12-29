/* Generated from src/ – do not edit, run npm run build */
var LotwiseRisk = (function() {
  "use strict";
  var ENG = typeof module !== "undefined" && typeof require === "function" ? require("./engine.js") : { D, CalcError, positionSize };
  var Dd = ENG.D;
  var ZERO = Dd("0"), ONE = Dd("1"), HUNDRED = Dd("100"), TENK = Dd("10000");
  var PRESETS = ["0.25", "0.5", "1"];
  var DEFAULT_PCT = "0.5";
  var MIN_R = "2";
  var LIQ_NEAR = "0.5";
  var MIN_TRADES = 30;
  var ONE_TRADE_PCT = "50";
  var ONE_TRADE_MIN_N = 5;
  var SPREAD_X = "3";
  var SPREAD_MIN_N = 3;
  var MAX_HINTS = 2;
  function isLong(side) {
    return side === "LONG";
  }
  function has(x) {
    return x !== null && x !== void 0 && String(x).trim() !== "";
  }
  function pct(x) {
    return Dd(x).div(HUNDRED);
  }
  function stopProblem(side, entry, sl) {
    if (!has(sl)) return "NO_SL";
    var e = Dd(entry), s = Dd(sl);
    if (s.cmp(e) === 0) return "SL_EQ";
    if (isLong(side) ? s.gt(e) : s.lt(e)) return isLong(side) ? "SL_LONG" : "SL_SHORT";
    return null;
  }
  function liqPrice(side, entry, lev, mmrPct) {
    var e = Dd(entry), inv = ONE.div(lev), m = pct(mmrPct || "0");
    return isLong(side) ? e.mul(ONE.sub(inv).add(m)) : e.mul(ONE.add(inv).sub(m));
  }
  function liqCheck(side, entry, sl, lev, mmrPct) {
    var liq = liqPrice(side, entry, lev, mmrPct);
    if (!has(sl) || stopProblem(side, entry, sl)) return { liq, state: "ok" };
    var s = Dd(sl), e = Dd(entry), L = isLong(side);
    if (L ? liq.ge(s) : liq.le(s)) return { liq, state: "beyond" };
    var gap = s.sub(liq).abs(), dist = e.sub(s).abs();
    return { liq, state: gap.lt(dist.mul(LIQ_NEAR)) ? "near" : "ok" };
  }
  function targetR(side, entry, sl, tps) {
    var list = (Array.isArray(tps) ? tps : [tps]).filter(has);
    if (!list.length || stopProblem(side, entry, sl)) return null;
    var e = Dd(entry), dist = e.sub(Dd(sl)).abs(), L = isLong(side), best = null;
    list.forEach(function(tp) {
      var d = L ? Dd(tp).sub(e) : e.sub(Dd(tp));
      if (d.gt(ZERO) && (!best || d.gt(best))) best = d;
    });
    return best ? best.div(dist) : null;
  }
  function plan(o) {
    var st = o.settings || {}, side = o.side, type = o.type || "market";
    var out = {
      block: null,
      qty: null,
      notional: null,
      margin: null,
      fee: null,
      riskBudget: null,
      loss: null,
      lossPct: null,
      r: null,
      lowR: false,
      liq: null,
      liqState: "ok",
      need: null,
      free: null
    };
    var sp = stopProblem(side, o.entry, o.sl);
    out.r = targetR(side, o.entry, o.sl, o.tps || o.tp);
    out.lowR = out.r !== null && out.r.lt(MIN_R);
    if (sp) {
      out.block = sp;
      return out;
    }
    if (!has(o.riskPct) || !Dd(o.riskPct).gt(ZERO) || Dd(o.riskPct).gt(HUNDRED)) {
      out.block = "RISK";
      return out;
    }
    var spec = o.spec || {}, slip = st.slipBps || "0";
    var feeIn = type === "limit" ? st.makerFee || "0" : st.takerFee || "0";
    var r;
    try {
      r = ENG.positionSize({
        side,
        equity: o.equity,
        riskPercent: o.riskPct,
        entry: o.entry,
        stop: o.sl,
        qtyStep: spec.step || null,
        minQty: spec.minQty || null,
        minNotional: spec.minNotional || null,
        costs: { entryFee: pct(feeIn).toPlain(), exitFee: pct(st.takerFee || "0").toPlain(), slippageBps: slip }
      });
    } catch (e) {
      var c = e && e.message;
      out.block = c === "MIN_QTY" || c === "MIN_NOTIONAL" || c === "QTY_ZERO" ? c : c === "RISK_PER_UNIT" ? "SL_EQ" : "RISK";
      return out;
    }
    var q = r.quantity, lev = Dd(o.lev || "1");
    var fill = type === "limit" ? Dd(o.entry) : isLong(side) ? Dd(o.entry).mul(ONE.add(Dd(slip).div(TENK))) : Dd(o.entry).mul(ONE.sub(Dd(slip).div(TENK)));
    out.fillPrice = fill;
    out.qty = q;
    out.riskBudget = r.riskBudget;
    out.loss = r.netRisk;
    out.lossPct = Dd(o.equity).gt(ZERO) ? r.netRisk.div(o.equity).mul(HUNDRED) : null;
    out.notional = q.mul(fill);
    out.margin = out.notional.div(lev);
    out.fee = out.notional.mul(pct(feeIn));
    var lc = liqCheck(side, fill, o.sl, lev, st.mmr || "0");
    out.liq = lc.liq;
    out.liqState = lc.state;
    if (has(o.cash) && out.margin.add(out.fee).gt(o.cash)) {
      out.block = "CASH";
      out.need = out.margin.add(out.fee);
      out.free = Dd(o.cash);
      return out;
    }
    if (lc.state !== "ok") out.block = "LIQ";
    return out;
  }
  function manualCheck(o) {
    var out = { block: null, confirm: [], r: targetR(o.side, o.entry, o.sl, o.tps || o.tp), lowR: false, liq: null, liqState: "ok" };
    out.lowR = out.r !== null && out.r.lt(MIN_R);
    var sp = stopProblem(o.side, o.entry, o.sl);
    if (sp && sp !== "NO_SL") {
      out.block = sp;
      return out;
    }
    var st = o.settings || {}, slip = o.type === "limit" ? "0" : st.slipBps || "0";
    var fill = o.type === "limit" ? Dd(o.entry) : isLong(o.side) ? Dd(o.entry).mul(ONE.add(Dd(slip).div(TENK))) : Dd(o.entry).mul(ONE.sub(Dd(slip).div(TENK)));
    var lc = liqCheck(o.side, fill, o.sl, Dd(o.lev || "1"), st.mmr || "0");
    out.liq = lc.liq;
    out.liqState = lc.state;
    if (sp === "NO_SL") out.confirm.push("NO_SL");
    if (lc.state !== "ok") out.confirm.push("LIQ");
    return out;
  }
  function tradeRiskPct(tr) {
    if (!tr || !has(tr.risk0) || !has(tr.eq0)) return null;
    var r = Dd(tr.risk0), e = Dd(tr.eq0);
    if (!r.gt(ZERO) || !e.gt(ZERO)) return null;
    return r.div(e).mul(HUNDRED);
  }
  function median(list) {
    var a = list.slice().sort(function(x, y) {
      return x.cmp(y);
    }), n = a.length;
    if (!n) return null;
    return n % 2 ? a[(n - 1) / 2] : a[n / 2 - 1].add(a[n / 2]).div("2");
  }
  function insights(trades) {
    var list = (trades || []).filter(function(t) {
      return t && has(t.net);
    });
    var n = list.length, totalR = ZERO, rCount = 0, noStop = 0, total = ZERO, maxWin = null, risks = [];
    list.forEach(function(t) {
      var net = Dd(t.net);
      total = total.add(net);
      if (net.gt(ZERO) && (!maxWin || net.gt(maxWin))) maxWin = net;
      if (has(t.r)) {
        totalR = totalR.add(Dd(t.r));
        rCount++;
      } else noStop++;
      var rp = tradeRiskPct(t);
      if (rp) risks.push(rp);
    });
    var hints = [];
    if (n >= ONE_TRADE_MIN_N && total.gt(ZERO) && maxWin) {
      var share = maxWin.div(total).mul(HUNDRED);
      if (share.gt(ONE_TRADE_PCT)) hints.push({ code: "ONE_TRADE", pct: share, rest: total.sub(maxWin) });
    }
    if (risks.length >= SPREAD_MIN_N) {
      var med = median(risks), max = risks.reduce(function(a, b) {
        return b.gt(a) ? b : a;
      });
      if (med.gt(ZERO) && max.gt(med.mul(SPREAD_X))) hints.push({ code: "SIZE_SPREAD", max, median: med });
    }
    if (n > 0 && n < MIN_TRADES) hints.push({ code: "SAMPLE", left: MIN_TRADES - n });
    return { n, totalR: rCount ? totalR : null, rCount, noStop, hints: hints.slice(0, MAX_HINTS) };
  }
  var MAX_TARGETS = 10;
  var QUICK = { "50/50": ["50", "50"], "50/30/20": ["50", "30", "20"], "33/33/34": ["33", "33", "34"] };
  function evenShares(n) {
    n = Math.max(1, Math.min(MAX_TARGETS, n | 0));
    var each = Math.floor(100 / n), out = [];
    for (var i = 0; i < n; i++) out.push(String(i === n - 1 ? 100 - each * (n - 1) : each));
    return out;
  }
  function checkTargets(side, ref, list, hasStop) {
    var L = isLong(side), sum = ZERO, out = { block: null, idx: -1, sum: null, sorted: [] };
    var fail = function(code, i) {
      if (!out.block) {
        out.block = code;
        out.idx = i;
      }
    };
    var runners = 0;
    list.forEach(function(x, i) {
      var sh = has(x.share) ? Dd(x.share) : ZERO;
      if (!sh.gt(ZERO)) fail("TARGET_SHARE", i);
      sum = sum.add(sh);
      if (!has(x.price)) {
        runners++;
        if (runners > 1) fail("RUNNER_ONE", i);
        return;
      }
      if (has(ref)) {
        var d = Dd(x.price).sub(ref);
        if (L ? !d.gt(ZERO) : !d.lt(ZERO)) fail(L ? "TP_LONG" : "TP_SHORT", i);
      }
    });
    out.sum = sum;
    if (!out.block && sum.cmp(HUNDRED) !== 0) fail("TARGET_SUM", -1);
    var priced = list.map(function(x, i) {
      return { price: has(x.price) ? Dd(x.price).toPlain() : null, share: x.share, from: i };
    });
    var withPx = priced.filter(function(x) {
      return x.price;
    }), rest = priced.filter(function(x) {
      return !x.price;
    });
    withPx.sort(function(a, b) {
      var c = Dd(a.price).cmp(Dd(b.price));
      return L ? c : -c;
    });
    for (var k = 1; k < withPx.length; k++) if (Dd(withPx[k].price).cmp(Dd(withPx[k - 1].price)) === 0) fail("TARGET_SAME", withPx[k].from);
    if (rest.length && !hasStop) fail("RUNNER_STOP", rest[0].from);
    out.sorted = withPx.concat(rest);
    return out;
  }
  function splitQty(qty, shares, step, minQty) {
    var q = Dd(qty), out = { block: null, idx: -1, qtys: [] }, used = ZERO;
    shares.forEach(function(sh, i) {
      var part;
      if (i === shares.length - 1) part = q.sub(used);
      else {
        part = q.mul(Dd(sh)).div(HUNDRED);
        if (has(step) && Dd(step).gt(ZERO)) part = part.floorToStep(step);
        used = used.add(part);
      }
      out.qtys.push(part);
      if (!out.block && (!part.gt(ZERO) || has(minQty) && part.lt(minQty))) {
        out.block = "TARGET_MIN";
        out.idx = i;
      }
    });
    return out;
  }
  function targetPreview(o) {
    var st = o.settings || {}, L = isLong(o.side), e = Dd(o.entry), q = Dd(o.qty);
    var fIn = pct(o.entryFee === "maker" ? st.makerFee || "0" : st.takerFee || "0"), fTp = pct(st.makerFee || "0");
    var risk0 = null;
    if (has(o.sl) && !stopProblem(o.side, o.entry, o.sl)) {
      var s = Dd(st.slipBps || "0").div(TENK), sx = L ? Dd(o.sl).mul(ONE.sub(s)) : Dd(o.sl).mul(ONE.add(s));
      risk0 = (L ? e.sub(sx) : sx.sub(e)).mul(q).add(q.mul(sx).mul(pct(st.takerFee || "0"))).add(q.mul(e).mul(fIn));
    }
    var total = ZERO, all = true;
    var rows = o.targets.map(function(x) {
      var k = Dd(x.qty);
      if (!has(x.price)) {
        all = false;
        return { price: null, qty: k, profit: null, r: null };
      }
      var px = Dd(x.price), gross = (L ? px.sub(e) : e.sub(px)).mul(k);
      var profit = gross.sub(k.mul(px).mul(fTp)).sub(k.mul(e).mul(fIn));
      total = total.add(profit);
      return { price: px, qty: k, profit, r: risk0 && risk0.gt(ZERO) ? profit.div(risk0) : null };
    });
    return {
      risk0,
      rows,
      totalProfit: total,
      runner: !all,
      totalR: risk0 && risk0.gt(ZERO) ? total.div(risk0) : null
    };
  }
  function targetsHit(tr) {
    if (!tr || !tr.targets || !(tr.targets.n > 0)) return null;
    return { hit: tr.targets.hit | 0, n: tr.targets.n | 0 };
  }
  function targetStats(trades) {
    var by = [];
    (trades || []).forEach(function(tr) {
      if (!tr || !Array.isArray(tr.tps)) return;
      tr.tps.forEach(function(x) {
        if (!x || !x.price || !(x.n > 0) || x.n > MAX_TARGETS) return;
        var b = by[x.n - 1] || (by[x.n - 1] = { n: x.n, hit: 0, of: 0 });
        b.of++;
        if (x.hit) b.hit++;
      });
    });
    return by.filter(Boolean);
  }
  return {
    PRESETS,
    DEFAULT_PCT,
    MIN_R,
    LIQ_NEAR,
    MIN_TRADES,
    stopProblem,
    liqPrice,
    liqCheck,
    targetR,
    plan,
    manualCheck,
    tradeRiskPct,
    median,
    insights,
    MAX_TARGETS,
    QUICK,
    evenShares,
    checkTargets,
    splitQty,
    targetPreview,
    targetsHit,
    targetStats
  };
})();
if (typeof module !== "undefined") module.exports = LotwiseRisk;
