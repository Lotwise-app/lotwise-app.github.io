/* Lotwise v3.9.0 – order flow, volume and quant helpers. Pure functions, no DOM, no network.
   Used by /trade/ (volume profile, VWAP, footprint, CVD, order book, strategy tester), /pro/ (options) and the course.
   Learning aid – a model's reading of public data, never a signal. Everything works on numbers already in the browser.

   Conventions
   - Candles: { t, o, h, l, c, v } (numbers or numeric strings).
   - No look-ahead: every value at candle i uses candles ≤ i only. The strategy tester enters at the OPEN of the
     candle after the signal candle.
   - Binance aggTrade: { T: time ms, p: price, q: qty, m: buyer is maker }. m === true → the seller hit the bid
     (aggressive SELL); m === false → the buyer lifted the ask (aggressive BUY). */
var LotwiseOF = (function () {
  "use strict";
  function n(x) { return typeof x === "number" ? x : Number(x); }
  function round(x, d) { var f = Math.pow(10, d == null ? 10 : d); return Math.round(x * f) / f; }

  /* ---------------------------------------------------------------- volume profile
     Each candle's volume is spread evenly over its range [l, h] (a candle with h = l puts everything in one bin).
     Value area = the bins around the POC that hold `va` (default 70 %) of the volume, grown toward the larger
     neighbour each step (the common TPO/volume rule). */
  function volumeProfile(candles, from, to, bins, va) {
    from = Math.max(0, from | 0); to = Math.min(candles.length - 1, to == null ? candles.length - 1 : to | 0);
    bins = Math.max(4, bins | 0 || 24); va = va == null ? 0.7 : va;
    if (to < from) return null;
    var lo = Infinity, hi = -Infinity, i;
    for (i = from; i <= to; i++) { lo = Math.min(lo, n(candles[i].l)); hi = Math.max(hi, n(candles[i].h)); }
    if (!(hi > lo)) hi = lo + 1e-9;
    var step = (hi - lo) / bins, vol = new Array(bins), total = 0;
    for (i = 0; i < bins; i++) vol[i] = 0;
    var idx = function (p) { return Math.max(0, Math.min(bins - 1, Math.floor((p - lo) / step))); };
    for (i = from; i <= to; i++) {
      var c = candles[i], v = n(c.v), l = n(c.l), h = n(c.h);
      if (!(v > 0)) continue;
      total += v;
      if (!(h > l)) { vol[idx(l)] += v; continue; }
      var a = idx(l), b = idx(h);
      for (var k = a; k <= b; k++) {
        var p0 = lo + k * step, p1 = p0 + step;
        var ov = Math.max(0, Math.min(h, p1) - Math.max(l, p0));
        vol[k] += v * ov / (h - l);
      }
    }
    var poc = 0;
    for (i = 1; i < bins; i++) if (vol[i] > vol[poc]) poc = i;
    var inVa = vol[poc], up = poc, dn = poc, need = total * va;
    while (inVa < need - 1e-12 && (up < bins - 1 || dn > 0)) {
      var nu = up < bins - 1 ? vol[up + 1] : -1, nd = dn > 0 ? vol[dn - 1] : -1;
      if (nu >= nd) { up += 1; inVa += nu; } else { dn -= 1; inVa += nd; }
    }
    var out = [];
    for (i = 0; i < bins; i++) out.push({ p0: lo + i * step, p1: lo + (i + 1) * step, v: vol[i], inVa: i >= dn && i <= up });
    return { from: from, to: to, lo: lo, hi: hi, step: step, total: total, bins: out, poc: poc,
      pocPrice: lo + (poc + 0.5) * step, vah: lo + (up + 1) * step, val: lo + dn * step };
  }

  /* ---------------------------------------------------------------- VWAP
     Typical price (h + l + c) / 3 weighted by volume. Session VWAP restarts at 00:00 UTC; anchored VWAP starts at
     `anchor` (candle index). Bands = VWAP ± k × volume-weighted standard deviation. */
  function vwap(candles, opts) {
    opts = opts || {};
    var anchor = opts.anchor == null ? null : opts.anchor | 0, out = new Array(candles.length);
    var pv = 0, vv = 0, pv2 = 0, day = null;
    for (var i = 0; i < candles.length; i++) {
      var c = candles[i];
      if (anchor != null) { if (i < anchor) { out[i] = null; continue; } if (i === anchor) { pv = vv = pv2 = 0; } }
      else { var d = Math.floor(n(c.t) / 86400000); if (d !== day) { day = d; pv = vv = pv2 = 0; } }
      var tp = (n(c.h) + n(c.l) + n(c.c)) / 3, v = n(c.v) || 0;
      pv += tp * v; vv += v; pv2 += tp * tp * v;
      if (!(vv > 0)) { out[i] = { vwap: tp, sd: 0 }; continue; }
      var w = pv / vv, sd = Math.sqrt(Math.max(0, pv2 / vv - w * w));
      out[i] = { vwap: w, sd: sd, up1: w + sd, dn1: w - sd, up2: w + 2 * sd, dn2: w - 2 * sd };
    }
    return out;
  }

  /* ---------------------------------------------------------------- footprint (from public trades)
     fp = footprint(tfMs, tick) → { add(trade), candle(t), list(), cvd() }. Levels are price buckets of size `tick`. */
  function bucket(p, tick) { return round(Math.floor(p / tick + 1e-9) * tick, 10); }
  function footprint(tfMs, tick) {
    var map = {}, order = [];
    function add(tr) {
      var t = Math.floor(n(tr.T) / tfMs) * tfMs, p = n(tr.p), q = n(tr.q);
      if (!(q > 0) || !(p > 0)) return null;
      var c = map[t];
      if (!c) { c = map[t] = { t: t, levels: {}, buy: 0, sell: 0, n: 0 }; order.push(t); order.sort(function (a, b) { return a - b; }); }
      var k = bucket(p, tick), L = c.levels[k] || (c.levels[k] = { p: k, buy: 0, sell: 0 });
      if (tr.m) { L.sell += q; c.sell += q; } else { L.buy += q; c.buy += q; }
      c.n += 1;
      return c;
    }
    function candle(t) { var c = map[t]; return c ? summarize(c, tick) : null; }
    function list() { return order.map(function (t) { return summarize(map[t], tick); }); }
    function cvd() { var s = 0; return order.map(function (t) { var c = map[t]; s += c.buy - c.sell; return { t: t, delta: c.buy - c.sell, cvd: s }; }); }
    function trim(keep) { while (order.length > keep) delete map[order.shift()]; }
    return { add: add, candle: candle, list: list, cvd: cvd, trim: trim, tick: tick, tfMs: tfMs };
  }
  /* Imbalance (diagonal, ratio ≥ 3 and at least `minQ`): BUY at level i against SELL at level i − 1, and
     SELL at level i against BUY at level i + 1 – the usual way footprint charts compare aggressive sides. */
  function summarize(c, tick, ratio, minQ) {
    ratio = ratio || 3; minQ = minQ || 0;
    var lv = Object.keys(c.levels).map(function (k) { return c.levels[k]; }).sort(function (a, b) { return a.p - b.p; });
    var poc = null;
    lv.forEach(function (L, i) {
      if (!poc || L.buy + L.sell > poc.buy + poc.sell) poc = L;
      var below = lv[i - 1] && Math.abs(lv[i - 1].p - (L.p - tick)) < tick / 2 ? lv[i - 1] : null;
      var above = lv[i + 1] && Math.abs(lv[i + 1].p - (L.p + tick)) < tick / 2 ? lv[i + 1] : null;
      var sb = below ? below.sell : 0, ba = above ? above.buy : 0;
      L.buyImb = L.buy >= minQ && L.buy > 0 && L.buy >= ratio * sb && sb > 0;
      L.sellImb = L.sell >= minQ && L.sell > 0 && L.sell >= ratio * ba && ba > 0;
    });
    return { t: c.t, levels: lv, buy: c.buy, sell: c.sell, delta: c.buy - c.sell, trades: c.n, poc: poc ? poc.p : null };
  }

  /* ---------------------------------------------------------------- order book
     bids: [[price, qty]] (any order), asks: [[price, qty]]. band = ±% around the mid. */
  function bookStats(bids, asks, band) {
    band = band == null ? 1 : band;
    var B = (bids || []).map(function (x) { return [n(x[0]), n(x[1])]; }).filter(function (x) { return x[0] > 0 && x[1] > 0; }).sort(function (a, b) { return b[0] - a[0]; });
    var A = (asks || []).map(function (x) { return [n(x[0]), n(x[1])]; }).filter(function (x) { return x[0] > 0 && x[1] > 0; }).sort(function (a, b) { return a[0] - b[0]; });
    if (!B.length || !A.length) return null;
    var bb = B[0][0], ba = A[0][0], mid = (bb + ba) / 2;
    var lo = mid * (1 - band / 100), hi = mid * (1 + band / 100);
    var bq = 0, aq = 0, bv = 0, av = 0, cumB = [], cumA = [], s = 0;
    B.forEach(function (x) { s += x[1]; cumB.push([x[0], s]); if (x[0] >= lo) { bq += x[1]; bv += x[0] * x[1]; } });
    s = 0;
    A.forEach(function (x) { s += x[1]; cumA.push([x[0], s]); if (x[0] <= hi) { aq += x[1]; av += x[0] * x[1]; } });
    var all = B.concat(A).map(function (x) { return x[1]; }).sort(function (a, b) { return a - b; });
    var med = all[Math.floor(all.length / 2)];
    var walls = B.concat(A).filter(function (x) { return x[1] >= 3 * med; }).map(function (x) { return { price: x[0], qty: x[1], side: x[0] <= bb ? "bid" : "ask" }; })
      .sort(function (a, b) { return b.qty - a.qty; }).slice(0, 6);
    return { bestBid: bb, bestAsk: ba, mid: mid, spread: ba - bb, spreadBps: (ba - bb) / mid * 10000, band: band,
      bidQty: bq, askQty: aq, bidValue: bv, askValue: av, imbalance: bq + aq > 0 ? (bq - aq) / (bq + aq) : 0,
      cumBids: cumB, cumAsks: cumA, walls: walls };
  }

  /* ---------------------------------------------------------------- options (Deribit public book summary)
     Instrument "BTC-27DEC24-100000-C"; Deribit options expire at 08:00 UTC. */
  var MON = { JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5, JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11 };
  function parseInstrument(name) {
    var m = /^([A-Z]+)(?:_[A-Z]+)?-(\d{1,2})([A-Z]{3})(\d{2})-(\d+(?:d\d+)?)-([CP])$/.exec(String(name || ""));
    if (!m || MON[m[3]] == null) return null;
    return { cur: m[1], expiry: Date.UTC(2000 + Number(m[4]), MON[m[3]], Number(m[2]), 8), strike: Number(m[5].replace("d", ".")), type: m[6] === "C" ? "call" : "put" };
  }
  function maxPain(rows) {
    var strikes = {}; rows.forEach(function (r) { strikes[r.strike] = 1; });
    var best = null;
    Object.keys(strikes).map(Number).forEach(function (S) {
      var pay = 0;
      rows.forEach(function (r) { pay += r.oi * (r.type === "call" ? Math.max(0, S - r.strike) : Math.max(0, r.strike - S)); });
      if (!best || pay < best.pay - 1e-9 || (Math.abs(pay - best.pay) <= 1e-9 && S < best.strike)) best = { strike: S, pay: pay };
    });
    return best ? best.strike : null;
  }
  function optionsSummary(items, now) {
    var by = {}, callOI = 0, putOI = 0, under = null;
    (items || []).forEach(function (it) {
      var p = parseInstrument(it.instrument_name);
      if (!p || p.expiry <= now) return;
      var oi = n(it.open_interest) || 0;
      if (it.underlying_price != null && under == null) under = n(it.underlying_price);
      var e = by[p.expiry] || (by[p.expiry] = { expiry: p.expiry, rows: [], callOI: 0, putOI: 0, under: null });
      if (it.underlying_price != null) e.under = n(it.underlying_price);
      e.rows.push({ strike: p.strike, type: p.type, oi: oi, iv: it.mark_iv == null ? null : n(it.mark_iv) });
      if (p.type === "call") { e.callOI += oi; callOI += oi; } else { e.putOI += oi; putOI += oi; }
    });
    var exp = Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).map(function (k) {
      var e = by[k], u = e.under != null ? e.under : under, atm = null;
      if (u != null) e.rows.forEach(function (r) { if (r.iv != null && r.iv > 0 && (atm == null || Math.abs(r.strike - u) < Math.abs(atm - u))) atm = r.strike; });
      var ivs = e.rows.filter(function (r) { return r.strike === atm && r.iv > 0; }).map(function (r) { return r.iv; });
      return { expiry: e.expiry, days: (e.expiry - now) / 86400000, callOI: e.callOI, putOI: e.putOI,
        pcr: e.callOI > 0 ? e.putOI / e.callOI : null, maxPain: maxPain(e.rows), atmStrike: atm,
        atmIv: ivs.length ? ivs.reduce(function (a, b) { return a + b; }, 0) / ivs.length : null, under: u };
    });
    return { callOI: callOI, putOI: putOI, pcr: callOI > 0 ? putOI / callOI : null, under: under, expiries: exp };
  }

  /* ---------------------------------------------------------------- strategy tester
     rule: { type: "ma", fast, slow } | { type: "breakout", n } | { type: "vwap" }
     opts: { side: "both" | "long" | "short", atr: 14, atrMult: 1.5, rr: 2, riskPct: 1, equity: 10000,
             feePct: 0.05 (per side, of the notional), slipPct: 0.02 (against the trader, entry and stop exits) }
     Signal on the CLOSE of candle i → entry at the OPEN of candle i + 1. Stop = entry ∓ atrMult × ATR(i),
     target = entry ± rr × risk. Stop and target in the same candle → the stop counts (conservative) and the trade is
     marked "uncertain". One position at a time. Open trade at the end is closed at the last close ("end"). */
  function sma(c, len, i) { if (i + 1 < len) return null; var s = 0; for (var k = i - len + 1; k <= i; k++) s += n(c[k].c); return s / len; }
  function atrSeries(c, len) {
    var out = new Array(c.length), a = null, sum = 0;
    for (var i = 0; i < c.length; i++) {
      var tr = i === 0 ? n(c[i].h) - n(c[i].l) : Math.max(n(c[i].h) - n(c[i].l), Math.abs(n(c[i].h) - n(c[i - 1].c)), Math.abs(n(c[i].l) - n(c[i - 1].c)));
      if (i < len) { sum += tr; out[i] = i === len - 1 ? (a = sum / len) : null; }
      else { a = (a * (len - 1) + tr) / len; out[i] = a; }
    }
    return out;
  }
  function signals(c, rule) {
    var sig = new Array(c.length), i;
    if (rule.type === "ma") {
      var f = rule.fast || 20, s = rule.slow || 50;
      for (i = 1; i < c.length; i++) {
        var f0 = sma(c, f, i - 1), s0 = sma(c, s, i - 1), f1 = sma(c, f, i), s1 = sma(c, s, i);
        if (f0 == null || s0 == null) continue;
        if (f0 <= s0 && f1 > s1) sig[i] = "LONG"; else if (f0 >= s0 && f1 < s1) sig[i] = "SHORT";
      }
    } else if (rule.type === "breakout") {
      var len = rule.n || 20;
      for (i = len; i < c.length; i++) {
        var hh = -Infinity, ll = Infinity;
        for (var k = i - len; k < i; k++) { hh = Math.max(hh, n(c[k].h)); ll = Math.min(ll, n(c[k].l)); }
        if (n(c[i].c) > hh) sig[i] = "LONG"; else if (n(c[i].c) < ll) sig[i] = "SHORT";
      }
    } else if (rule.type === "vwap") {
      var vw = vwap(c);
      for (i = 1; i < c.length; i++) {
        if (!vw[i] || !vw[i - 1] || Math.floor(n(c[i].t) / 86400000) !== Math.floor(n(c[i - 1].t) / 86400000)) continue;
        if (n(c[i - 1].c) <= vw[i - 1].vwap && n(c[i].c) > vw[i].vwap) sig[i] = "LONG";
        else if (n(c[i - 1].c) >= vw[i - 1].vwap && n(c[i].c) < vw[i].vwap) sig[i] = "SHORT";
      }
    } else throw new Error("RULE");
    return sig;
  }
  function backtest(c, rule, opts) {
    opts = Object.assign({ side: "both", atr: 14, atrMult: 1.5, rr: 2, riskPct: 1, equity: 10000, feePct: 0.05, slipPct: 0.02 }, opts || {});
    var sig = signals(c, rule), A = atrSeries(c, opts.atr), eq = opts.equity, peak = eq, maxDD = 0;
    var trades = [], curve = [{ t: c.length ? n(c[0].t) : 0, eq: eq }], pos = null;
    var fee = opts.feePct / 100, slip = opts.slipPct / 100;
    function close(i, price, reason, uncertain) {
      var L = pos.side === "LONG", px = price;
      var gross = (L ? px - pos.entry : pos.entry - px) * pos.qty;
      var fees = (pos.entry + px) * pos.qty * fee, net = gross - fees;
      eq += net; peak = Math.max(peak, eq); maxDD = Math.max(maxDD, peak > 0 ? (peak - eq) / peak : 0);
      trades.push({ side: pos.side, signalAt: pos.signalAt, entryAt: pos.entryAt, exitAt: i, entry: pos.entry, exit: px, stop: pos.stop, target: pos.target,
        qty: pos.qty, gross: gross, fees: fees, net: net, r: net / pos.risk$, reason: reason, uncertain: !!uncertain });
      curve.push({ t: n(c[i].t), eq: eq });
      pos = null;
    }
    for (var i = 0; i < c.length; i++) {
      // 1) a pending signal from candle i − 1 enters at this open
      if (!pos && i > 0 && sig[i - 1] && A[i - 1] && (opts.side === "both" || opts.side.toUpperCase() === sig[i - 1])) {
        var L = sig[i - 1] === "LONG", e = n(c[i].o) * (L ? 1 + slip : 1 - slip), dist = opts.atrMult * A[i - 1];
        if (dist > 0) {
          var risk$ = eq * opts.riskPct / 100, qty = risk$ / dist;
          pos = { side: sig[i - 1], signalAt: i - 1, entryAt: i, entry: e, qty: qty, risk$: risk$,
            stop: L ? e - dist : e + dist, target: L ? e + opts.rr * dist : e - opts.rr * dist };
        }
      }
      // 2) exits inside candle i (the entry candle included: the entry was at its open)
      if (pos) {
        var Lg = pos.side === "LONG", h = n(c[i].h), l = n(c[i].l), o = n(c[i].o);
        var hitS = Lg ? l <= pos.stop : h >= pos.stop, hitT = Lg ? h >= pos.target : l <= pos.target;
        if (hitS) {
          var gap = Lg ? o < pos.stop && i > pos.entryAt : o > pos.stop && i > pos.entryAt;
          var sp = (gap ? o : pos.stop) * (Lg ? 1 - slip : 1 + slip);
          close(i, sp, "stop", hitT);
        } else if (hitT) {
          var gt = Lg ? o > pos.target && i > pos.entryAt : o < pos.target && i > pos.entryAt;
          close(i, gt ? o : pos.target, "target", false);
        }
      }
    }
    if (pos && c.length) close(c.length - 1, n(c[c.length - 1].c), "end", false);
    var wins = trades.filter(function (x) { return x.net > 0; }), losses = trades.filter(function (x) { return x.net <= 0; });
    var gw = wins.reduce(function (s, x) { return s + x.net; }, 0), gl = -losses.reduce(function (s, x) { return s + x.net; }, 0);
    return { rule: rule, opts: opts, trades: trades, curve: curve,
      stats: { n: trades.length, wins: wins.length, losses: losses.length, winRate: trades.length ? wins.length / trades.length : null,
        avgR: trades.length ? trades.reduce(function (s, x) { return s + x.r; }, 0) / trades.length : null,
        profitFactor: gl > 0 ? gw / gl : (gw > 0 ? Infinity : null), net: eq - opts.equity, returnPct: (eq - opts.equity) / opts.equity * 100,
        maxDDPct: maxDD * 100, fees: trades.reduce(function (s, x) { return s + x.fees; }, 0), uncertain: trades.filter(function (x) { return x.uncertain; }).length,
        long: trades.filter(function (x) { return x.side === "LONG"; }).length, short: trades.filter(function (x) { return x.side === "SHORT"; }).length } };
  }

  return { volumeProfile: volumeProfile, vwap: vwap, footprint: footprint, summarize: summarize, bookStats: bookStats,
    parseInstrument: parseInstrument, maxPain: maxPain, optionsSummary: optionsSummary,
    atrSeries: atrSeries, signals: signals, backtest: backtest, bucket: bucket };
})();
if (typeof module !== "undefined") module.exports = LotwiseOF;
