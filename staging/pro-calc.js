/* Generated from src/ – do not edit, run npm run build */
var ProCalc = (function() {
  "use strict";
  var ENG = typeof module !== "undefined" && typeof require === "function" ? require("./engine.js") : { D };
  var Dd = ENG.D, ZERO = Dd("0"), HUNDRED = Dd("100");
  var MAX_LEGS = 4;
  function err(code) {
    var e = new Error(code);
    e.code = code;
    return e;
  }
  function dec(v, code) {
    if (v == null || String(v).trim() === "") throw err(code || "INVALID");
    try {
      return Dd(String(v).trim().replace(",", "."));
    } catch (e) {
      throw err(code || "INVALID");
    }
  }
  function pos(v, code) {
    var d = dec(v, code);
    if (d.le(ZERO)) throw err(code);
    return d;
  }
  function nonNeg(v, code) {
    if (v == null || String(v).trim() === "") return ZERO;
    var d = dec(v, code);
    if (d.lt(ZERO)) throw err(code);
    return d;
  }
  function sideSign(side) {
    if (side === "LONG") return Dd("1");
    if (side === "SHORT") return Dd("-1");
    throw err("SIDE");
  }
  function checkShares(legs) {
    if (!legs || !legs.length) throw err("NO_LEGS");
    if (legs.length > MAX_LEGS) throw err("TOO_MANY");
    var sum = ZERO;
    legs.forEach(function(l) {
      var s = pos(l.share, "SHARE");
      sum = sum.add(s);
    });
    if (sum.cmp(HUNDRED) !== 0) {
      var e = err("SHARE_SUM");
      e.sum = sum.toPlain();
      throw e;
    }
  }
  function takeProfits(input) {
    var s = sideSign(input.side);
    var entry = pos(input.entry, "ENTRY"), stop = pos(input.stop, "STOP"), qty = pos(input.qty, "QTY");
    var fIn = nonNeg(input.feeInPct, "FEE").div(HUNDRED), fOut = nonNeg(input.feeOutPct, "FEE").div(HUNDRED);
    if (stop.sub(entry).mul(s).ge(ZERO)) throw err("STOP_SIDE");
    var legs = (input.tps || []).filter(function(l) {
      return l && String(l.price || "").trim() !== "";
    });
    checkShares(legs);
    var dist = entry.sub(stop).abs();
    var loss = qty.mul(dist).add(qty.mul(entry).mul(fIn)).add(qty.mul(stop).mul(fOut));
    var totalNet = ZERO, weightedR = ZERO;
    var rows = legs.map(function(l, i) {
      var px = pos(l.price, "TP");
      if (px.sub(entry).mul(s).le(ZERO)) {
        var e = err("TP_SIDE");
        e.leg = i;
        throw e;
      }
      var share = Dd(String(l.share).replace(",", "."));
      var q = qty.mul(share).div(HUNDRED);
      var gross = px.sub(entry).mul(s).mul(q);
      var fees = q.mul(entry).mul(fIn).add(q.mul(px).mul(fOut));
      var net = gross.sub(fees);
      var r = px.sub(entry).mul(s).div(dist);
      totalNet = totalNet.add(net);
      weightedR = weightedR.add(r.mul(share).div(HUNDRED));
      return { price: px.toPlain(), share: share.toPlain(), qty: q.toPlain(), gross: gross.toPlain(), fees: fees.toPlain(), net: net.toPlain(), r: r.toPlain() };
    });
    return {
      rows,
      lossAtStop: loss.toPlain(),
      totalNet: totalNet.toPlain(),
      weightedR: weightedR.toPlain(),
      netRR: loss.gt(ZERO) ? totalNet.div(loss).toPlain() : null
    };
  }
  function scaledEntries(input) {
    var s = sideSign(input.side);
    var stop = pos(input.stop, "STOP"), risk = pos(input.risk, "RISK");
    var fIn = nonNeg(input.feeInPct, "FEE").div(HUNDRED), fOut = nonNeg(input.feeOutPct, "FEE").div(HUNDRED);
    var legs = (input.levels || []).filter(function(l) {
      return l && String(l.price || "").trim() !== "";
    });
    checkShares(legs);
    var perUnit = ZERO;
    var parsed = legs.map(function(l, i) {
      var px = pos(l.price, "ENTRY");
      if (stop.sub(px).mul(s).ge(ZERO)) {
        var e = err("STOP_SIDE");
        e.leg = i;
        throw e;
      }
      var share = Dd(String(l.share).replace(",", ".")).div(HUNDRED);
      perUnit = perUnit.add(share.mul(px.sub(stop).abs().add(px.mul(fIn)).add(stop.mul(fOut))));
      return { px, share };
    });
    var total = risk.div(perUnit);
    if (input.qtyStep) total = total.floorToStep(pos(input.qtyStep, "STEP"));
    var notional = ZERO, riskSum = ZERO, qSum = ZERO;
    var rows = parsed.map(function(p) {
      var q = total.mul(p.share);
      if (input.qtyStep) q = q.floorToStep(Dd(String(input.qtyStep)));
      var lr = q.mul(p.px.sub(stop).abs()).add(q.mul(p.px).mul(fIn)).add(q.mul(stop).mul(fOut));
      notional = notional.add(q.mul(p.px));
      riskSum = riskSum.add(lr);
      qSum = qSum.add(q);
      return { price: p.px.toPlain(), share: p.share.mul(HUNDRED).toPlain(), qty: q.toPlain(), notional: q.mul(p.px).toPlain(), risk: lr.toPlain() };
    });
    if (qSum.le(ZERO)) throw err("QTY");
    return {
      rows,
      totalQty: qSum.toPlain(),
      avgPrice: notional.div(qSum).toPlain(),
      notional: notional.toPlain(),
      totalRisk: riskSum.toPlain()
    };
  }
  function atrStop(input) {
    var s = sideSign(input.side);
    var entry = pos(input.entry, "ENTRY"), a = pos(input.atr, "ATR"), m = pos(input.mult, "MULT");
    var d = a.mul(m);
    var stop = entry.sub(d.mul(s));
    if (stop.le(ZERO)) throw err("STOP_NEG");
    return { stop: stop.toPlain(), distance: d.toPlain(), pct: d.div(entry).mul(HUNDRED).toPlain() };
  }
  function pairKey(a, b) {
    return a < b ? a + "|" + b : b + "|" + a;
  }
  function portfolioRisk(input) {
    var account = pos(input.account, "ACCOUNT");
    var corr = input.corr || {};
    var sum = ZERO, noStop = [];
    var rows = (input.positions || []).map(function(p, i2) {
      var s = sideSign(p.side);
      var entry = pos(p.entry, "ENTRY"), qty = pos(p.qty, "QTY");
      var mk = String(p.market || "").toUpperCase().trim();
      if (!mk) throw err("MARKET");
      if (p.stop == null || String(p.stop).trim() === "") {
        noStop.push(i2);
        return { market: mk, side: p.side, risk: null, pct: null };
      }
      var stop = pos(p.stop, "STOP");
      var r2 = entry.sub(stop).mul(s).mul(qty);
      if (r2.lt(ZERO)) r2 = ZERO;
      sum = sum.add(r2);
      return { market: mk, side: p.side, risk: r2.toPlain(), pct: r2.div(account).mul(HUNDRED).toPlain() };
    });
    var warnings = [];
    for (var i = 0; i < rows.length; i++) {
      for (var j = i + 1; j < rows.length; j++) {
        var a = rows[i], b = rows[j];
        if (a.side !== b.side) continue;
        var r = a.market === b.market ? 1 : corr[pairKey(a.market, b.market)];
        if (r != null && r > 0.7) warnings.push({ a: a.market, b: b.market, side: a.side, corr: r });
      }
    }
    return { rows, total: sum.toPlain(), pct: sum.div(account).mul(HUNDRED).toPlain(), noStop, warnings };
  }
  return { MAX_LEGS, takeProfits, scaledEntries, atrStop, portfolioRisk, pairKey };
})();
if (typeof module !== "undefined" && module.exports) module.exports = ProCalc;
