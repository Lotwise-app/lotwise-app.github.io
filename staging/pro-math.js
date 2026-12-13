/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var HOUR = 36e5;
  var DAY = 864e5;
  var FIB_RATIOS = [0, 0.236, 0.382, 0.5, 0.618, 0.705, 0.79, 1];
  function num(x) {
    if (x == null || x === "") return null;
    var n = Number(x);
    return isFinite(n) ? n : null;
  }
  function paymentsPerYear(intervalHours) {
    var h = num(intervalHours);
    if (h == null || h <= 0) return null;
    return 24 / h * 365;
  }
  function annualizeFunding(rate, intervalHours) {
    var r = num(rate);
    var ppy = paymentsPerYear(intervalHours);
    if (r == null || ppy == null) return null;
    return r * ppy * 100;
  }
  function intervalFromTimes(t1, t2) {
    var a = num(t1), b = num(t2);
    if (a == null || b == null || a === b) return null;
    var h = Math.abs(b - a) / HOUR;
    return Math.round(h * 4) / 4;
  }
  function intervalFromHistory(times) {
    if (!times || times.length < 2) return null;
    var s = times.map(Number).filter(isFinite).sort(function(a, b) {
      return a - b;
    });
    var counts = {};
    var best = null, bestN = 0;
    for (var i = 1; i < s.length; i++) {
      var h = intervalFromTimes(s[i - 1], s[i]);
      if (h == null || h <= 0) continue;
      counts[h] = (counts[h] || 0) + 1;
      if (counts[h] > bestN) {
        bestN = counts[h];
        best = h;
      }
    }
    return best;
  }
  function nextFundingOnGrid(nowMs, intervalHours) {
    var h = num(intervalHours);
    if (h == null || h <= 0) return null;
    var step = h * HOUR;
    return Math.floor(nowMs / step) * step + step;
  }
  function basisPct(perp, spot) {
    var p = num(perp), s = num(spot);
    if (p == null || s == null || s === 0) return null;
    return (p - s) / s * 100;
  }
  function annualizedBasis(futurePx, spotPx, expiryMs, nowMs) {
    var b = basisPct(futurePx, spotPx);
    var days = (num(expiryMs) - num(nowMs)) / DAY;
    if (b == null || !isFinite(days) || days <= 0) return null;
    return b * 365 / days;
  }
  function sortByT(candles) {
    return (candles || []).slice().sort(function(a, b) {
      return a.t - b.t;
    });
  }
  function trueRanges(candles) {
    var out = [];
    for (var i = 0; i < candles.length; i++) {
      var c = candles[i];
      var h = Number(c.h), l = Number(c.l);
      if (i === 0) {
        out.push(h - l);
        continue;
      }
      var pc = Number(candles[i - 1].c);
      out.push(Math.max(h - l, Math.abs(h - pc), Math.abs(l - pc)));
    }
    return out;
  }
  function atrSeries(candles, n) {
    var p = n || 14;
    var tr = trueRanges(candles);
    var out = [];
    var prev = null;
    for (var i = 0; i < tr.length; i++) {
      if (i < p - 1) {
        out.push(null);
        continue;
      }
      if (i === p - 1) {
        var s = 0;
        for (var k = 0; k < p; k++) s += tr[k];
        prev = s / p;
      } else {
        prev = (prev * (p - 1) + tr[i]) / p;
      }
      out.push(prev);
    }
    return out;
  }
  function atr(candles, n) {
    var s = atrSeries(candles || [], n || 14);
    for (var i = s.length - 1; i >= 0; i--) if (s[i] != null) return s[i];
    return null;
  }
  function logReturns(closes) {
    var out = [];
    for (var i = 1; i < closes.length; i++) {
      var a = Number(closes[i - 1]), b = Number(closes[i]);
      if (a > 0 && b > 0) out.push(Math.log(b / a));
    }
    return out;
  }
  function mean(arr) {
    if (!arr || !arr.length) return null;
    var s = 0;
    for (var i = 0; i < arr.length; i++) s += arr[i];
    return s / arr.length;
  }
  function stdev(arr) {
    if (!arr || arr.length < 2) return null;
    var m = mean(arr), s = 0;
    for (var i = 0; i < arr.length; i++) s += (arr[i] - m) * (arr[i] - m);
    return Math.sqrt(s / (arr.length - 1));
  }
  function realizedVol(closes, days) {
    var r = logReturns(closes || []);
    if (days && r.length > days) r = r.slice(r.length - days);
    if (days && r.length < Math.min(days, 2)) return null;
    var sd = stdev(r);
    return sd == null ? null : sd * Math.sqrt(365) * 100;
  }
  function pearson(xs, ys) {
    var n = Math.min(xs.length, ys.length);
    if (n < 3) return null;
    var mx = 0, my = 0, i;
    for (i = 0; i < n; i++) {
      mx += xs[i];
      my += ys[i];
    }
    mx /= n;
    my /= n;
    var sxy = 0, sxx = 0, syy = 0;
    for (i = 0; i < n; i++) {
      var a = xs[i] - mx, b = ys[i] - my;
      sxy += a * b;
      sxx += a * a;
      syy += b * b;
    }
    if (sxx <= 0 || syy <= 0) return null;
    var r = sxy / Math.sqrt(sxx * syy);
    return Math.max(-1, Math.min(1, r));
  }
  function returnsByTime(candles) {
    var s = sortByT(candles);
    var out = {};
    for (var i = 1; i < s.length; i++) {
      var a = Number(s[i - 1].c), b = Number(s[i].c);
      if (a > 0 && b > 0 && s[i].t - s[i - 1].t <= DAY * 1.5) out[s[i].t] = b / a - 1;
    }
    return out;
  }
  function alignedReturns(ca, cb, days) {
    var ra = returnsByTime(ca), rb = returnsByTime(cb);
    var ts = Object.keys(ra).filter(function(t) {
      return rb[t] != null;
    }).map(Number).sort(function(a, b) {
      return a - b;
    });
    if (days && ts.length > days) ts = ts.slice(ts.length - days);
    return {
      t: ts,
      x: ts.map(function(t) {
        return ra[t];
      }),
      y: ts.map(function(t) {
        return rb[t];
      })
    };
  }
  function correlationMatrix(series, ids, days) {
    var m = [], n = [];
    for (var i = 0; i < ids.length; i++) {
      m.push([]);
      n.push([]);
      for (var j = 0; j < ids.length; j++) {
        if (i === j) {
          m[i].push(series[ids[i]] && series[ids[i]].length > 3 ? 1 : null);
          n[i].push(0);
          continue;
        }
        if (j < i) {
          m[i].push(m[j][i]);
          n[i].push(n[j][i]);
          continue;
        }
        var a = series[ids[i]], b = series[ids[j]];
        if (!a || !b) {
          m[i].push(null);
          n[i].push(0);
          continue;
        }
        var al = alignedReturns(a, b, days);
        var minN = Math.max(10, Math.floor((days || 30) * 0.6));
        m[i].push(al.x.length >= minN ? pearson(al.x, al.y) : null);
        n[i].push(al.x.length);
      }
    }
    return { ids: ids.slice(), m, n };
  }
  function ema(values, n) {
    var out = [], k = 2 / (n + 1), prev = null, s = 0;
    for (var i = 0; i < values.length; i++) {
      var v = Number(values[i]);
      if (i < n - 1) {
        s += v;
        out.push(null);
        continue;
      }
      if (i === n - 1) {
        s += v;
        prev = s / n;
        out.push(prev);
        continue;
      }
      prev = v * k + prev * (1 - k);
      out.push(prev);
    }
    return out;
  }
  function rsi(closes, n) {
    var p = n || 14, out = [], g = 0, l = 0;
    for (var i = 0; i < closes.length; i++) {
      if (i === 0) {
        out.push(null);
        continue;
      }
      var d = Number(closes[i]) - Number(closes[i - 1]);
      var up = d > 0 ? d : 0, dn = d < 0 ? -d : 0;
      if (i <= p) {
        g += up;
        l += dn;
        if (i < p) {
          out.push(null);
          continue;
        }
        g /= p;
        l /= p;
      } else {
        g = (g * (p - 1) + up) / p;
        l = (l * (p - 1) + dn) / p;
      }
      out.push(l === 0 ? g === 0 ? 50 : 100 : 100 - 100 / (1 + g / l));
    }
    return out;
  }
  function vwap(candles) {
    var out = [], day = null, pv = 0, vv = 0;
    for (var i = 0; i < candles.length; i++) {
      var c = candles[i];
      var d = Math.floor(Number(c.t) / DAY);
      if (d !== day) {
        day = d;
        pv = 0;
        vv = 0;
      }
      var tp = (Number(c.h) + Number(c.l) + Number(c.c)) / 3;
      var v = Number(c.v) || 0;
      pv += tp * v;
      vv += v;
      out.push(vv > 0 ? pv / vv : null);
    }
    return out;
  }
  function fibLevels(from, to) {
    var a = Number(from), b = Number(to);
    return FIB_RATIOS.map(function(r) {
      return { ratio: r, price: a + (b - a) * r };
    });
  }
  function pctChange(now, then) {
    var a = num(now), b = num(then);
    if (a == null || b == null || b === 0) return null;
    return (a / b - 1) * 100;
  }
  function valueAt(series, targetMs) {
    var best = null;
    for (var i = 0; i < series.length; i++) {
      var p = series[i];
      if (p.t <= targetMs && (!best || p.t > best.t)) best = p;
    }
    return best ? best.v : null;
  }
  function changeOver(series, hours) {
    if (!series || series.length < 2) return null;
    var last = series[0];
    for (var i = 1; i < series.length; i++) if (series[i].t > last.t) last = series[i];
    var then = valueAt(series, last.t - hours * HOUR);
    return pctChange(last.v, then);
  }
  function liqSums(liqs, nowMs, coveredFrom) {
    function win(h) {
      var from = nowMs - h * HOUR, L = 0, S = 0, n = 0;
      for (var i = 0; i < liqs.length; i++) {
        var q = liqs[i];
        if (q.t < from || q.t > nowMs) continue;
        if (q.side === "long") L += q.usd;
        else S += q.usd;
        n += 1;
      }
      return { long: L, short: S, count: n, complete: coveredFrom != null && coveredFrom <= from };
    }
    return { h1: win(1), h24: win(24) };
  }
  function bucketStart(t, tfMs) {
    var off = tfMs === 6048e5 ? 3456e5 : 0;
    return Math.floor((t - off) / tfMs) * tfMs + off;
  }
  function aggregate(candles, tfMs, asOfMs) {
    var out = [], cur = null;
    var s = sortByT(candles);
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (asOfMs != null && c.t > asOfMs) break;
      var b = bucketStart(c.t, tfMs);
      if (!cur || cur.t !== b) {
        if (cur) out.push(cur);
        cur = { t: b, o: Number(c.o), h: Number(c.h), l: Number(c.l), c: Number(c.c), v: Number(c.v) || 0 };
      } else {
        cur.h = Math.max(cur.h, Number(c.h));
        cur.l = Math.min(cur.l, Number(c.l));
        cur.c = Number(c.c);
        cur.v += Number(c.v) || 0;
      }
    }
    if (cur) out.push(cur);
    return out;
  }
  function syncedCandles(higher, tf2Ms, visibleLower, asOfMs) {
    var done = sortByT(higher).filter(function(c) {
      return c.t + tf2Ms <= asOfMs;
    });
    var lastStart = done.length ? done[done.length - 1].t + tf2Ms : null;
    var bucket = bucketStart(asOfMs - 1, tf2Ms);
    if (lastStart != null && bucket < lastStart) return done;
    var part = aggregate((visibleLower || []).filter(function(c) {
      return c.t >= bucket && c.t < asOfMs;
    }), tf2Ms, null);
    if (part.length) {
      var p = part[part.length - 1];
      p.partial = true;
      done.push(p);
    }
    return done;
  }
  var api = {
    HOUR,
    DAY,
    FIB_RATIOS,
    paymentsPerYear,
    annualizeFunding,
    intervalFromTimes,
    intervalFromHistory,
    nextFundingOnGrid,
    basisPct,
    annualizedBasis,
    trueRanges,
    atrSeries,
    atr,
    logReturns,
    mean,
    stdev,
    realizedVol,
    pearson,
    returnsByTime,
    alignedReturns,
    correlationMatrix,
    ema,
    rsi,
    vwap,
    fibLevels,
    pctChange,
    valueAt,
    changeOver,
    liqSums,
    aggregate,
    bucketStart,
    syncedCandles
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseProMath = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
