/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var SESSIONS = [
    { id: "asia", startH: 0, endH: 8 },
    { id: "london", startH: 7, endH: 16 },
    { id: "newyork", startH: 13, endH: 22 }
  ];
  function utcParts(ms) {
    var d = new Date(ms);
    return {
      y: d.getUTCFullYear(),
      m: d.getUTCMonth(),
      day: d.getUTCDate(),
      h: d.getUTCHours(),
      min: d.getUTCMinutes(),
      dow: d.getUTCDay()
      // 0=Sun … 6=Sat
    };
  }
  function weekStartUtc(ms) {
    var p = utcParts(ms);
    var dow = p.dow === 0 ? 7 : p.dow;
    var dayMs = Date.UTC(p.y, p.m, p.day);
    return dayMs - (dow - 1) * 864e5;
  }
  function dayStartUtc(ms) {
    var p = utcParts(ms);
    return Date.UTC(p.y, p.m, p.day);
  }
  function monthStartUtc(ms) {
    var p = utcParts(ms);
    return Date.UTC(p.y, p.m, 1);
  }
  function prevDayStartUtc(ms) {
    return dayStartUtc(ms) - 864e5;
  }
  function rangeHighLow(candles, fromMs, toMs) {
    var hi = null, lo = null, close = null, open = null, n = 0;
    for (var i = 0; i < candles.length; i++) {
      var c = candles[i];
      var t = Number(c.t);
      if (t < fromMs || t >= toMs) continue;
      var h = Number(c.h), l = Number(c.l), o = Number(c.o), cl = Number(c.c);
      if (!isFinite(h) || !isFinite(l)) continue;
      if (hi == null || h > hi) hi = h;
      if (lo == null || l < lo) lo = l;
      if (open == null) open = o;
      close = cl;
      n++;
    }
    if (!n) return null;
    return { high: hi, low: lo, open, close, count: n };
  }
  function prevDayStats(candles, nowMs) {
    var start = prevDayStartUtc(nowMs);
    return rangeHighLow(candles, start, start + 864e5);
  }
  function weekStats(candles, nowMs) {
    var start = weekStartUtc(nowMs);
    return rangeHighLow(candles, start, nowMs + 1);
  }
  function monthStats(candles, nowMs) {
    var start = monthStartUtc(nowMs);
    return rangeHighLow(candles, start, nowMs + 1);
  }
  function changeSinceUtcMidnight(candles, lastPrice, nowMs) {
    var start = dayStartUtc(nowMs);
    var openPx = null;
    for (var i = 0; i < candles.length; i++) {
      var c = candles[i];
      var t = Number(c.t);
      if (t < start) continue;
      if (t >= start && openPx == null) openPx = Number(c.o);
      break;
    }
    if (openPx == null) {
      for (var j = candles.length - 1; j >= 0; j--) {
        if (Number(candles[j].t) < start) {
          openPx = Number(candles[j].c);
          break;
        }
      }
    }
    if (openPx == null || !isFinite(openPx) || openPx === 0 || lastPrice == null || !isFinite(lastPrice)) {
      return null;
    }
    return (lastPrice - openPx) / openPx * 100;
  }
  function sessionBounds(nowMs, session) {
    var day0 = dayStartUtc(nowMs);
    return {
      from: day0 + session.startH * 36e5,
      to: day0 + session.endH * 36e5
    };
  }
  function activeSessionIds(nowMs) {
    var h = utcParts(nowMs).h + utcParts(nowMs).min / 60;
    var out = [];
    for (var i = 0; i < SESSIONS.length; i++) {
      var s = SESSIONS[i];
      if (h >= s.startH && h < s.endH) out.push(s.id);
    }
    return out;
  }
  function sessionStats(candles, nowMs) {
    var active = activeSessionIds(nowMs);
    return SESSIONS.map(function(s) {
      var b = sessionBounds(nowMs, s);
      var to = Math.min(b.to, nowMs + 1);
      var stats = rangeHighLow(candles, b.from, to);
      return {
        id: s.id,
        startH: s.startH,
        endH: s.endH,
        active: active.indexOf(s.id) >= 0,
        high: stats ? stats.high : null,
        low: stats ? stats.low : null
      };
    });
  }
  function chartWindow(candles, nowMs, days) {
    var from = nowMs - (days || 3) * 864e5;
    return candles.filter(function(c) {
      return Number(c.t) >= from && Number(c.t) <= nowMs;
    });
  }
  function dailyReturns(candles) {
    var out = [];
    if (!candles || candles.length < 2) return out;
    var sorted = candles.slice().sort(function(a, b) {
      return a.t - b.t;
    });
    for (var i = 1; i < sorted.length; i++) {
      var prev = sorted[i - 1].c;
      var cur = sorted[i].c;
      if (!(prev > 0) || !(cur > 0)) continue;
      out.push({ t: sorted[i].t, r: (cur - prev) / prev * 100 });
    }
    return out;
  }
  function alignReturns(a, b) {
    var mapB = {};
    for (var i = 0; i < b.length; i++) mapB[b[i].t] = b[i].r;
    var xs = [];
    var ys = [];
    for (var j = 0; j < a.length; j++) {
      if (mapB[a[j].t] == null) continue;
      xs.push(a[j].r);
      ys.push(mapB[a[j].t]);
    }
    return { x: xs, y: ys };
  }
  function mean(arr) {
    if (!arr.length) return null;
    var s = 0;
    for (var i = 0; i < arr.length; i++) s += arr[i];
    return s / arr.length;
  }
  function pearson(xs, ys) {
    var n = Math.min(xs.length, ys.length);
    if (n < 2) return null;
    var mx = mean(xs.slice(0, n));
    var my = mean(ys.slice(0, n));
    var num = 0, dx = 0, dy = 0;
    for (var i = 0; i < n; i++) {
      var a = xs[i] - mx;
      var b = ys[i] - my;
      num += a * b;
      dx += a * a;
      dy += b * b;
    }
    if (dx <= 0 || dy <= 0) return null;
    return num / Math.sqrt(dx * dy);
  }
  function beta(xs, ys) {
    var n = Math.min(xs.length, ys.length);
    if (n < 2) return null;
    var mx = mean(xs.slice(0, n));
    var my = mean(ys.slice(0, n));
    var cov = 0, vx = 0;
    for (var i = 0; i < n; i++) {
      var a = xs[i] - mx;
      cov += a * (ys[i] - my);
      vx += a * a;
    }
    if (vx <= 0) return null;
    return cov / vx;
  }
  function corrWord(r) {
    if (r == null || !isFinite(r)) return "na";
    var a = Math.abs(r);
    if (a >= 0.7) return "strong";
    if (a >= 0.4) return "medium";
    return "weak";
  }
  function btcFollowStats(btcCandles, coinCandles, days) {
    var btcR = dailyReturns(btcCandles);
    var coinR = dailyReturns(coinCandles);
    var aligned = alignReturns(btcR, coinR);
    var nWant = days || 30;
    var xs = aligned.x;
    var ys = aligned.y;
    if (xs.length > nWant) {
      xs = xs.slice(xs.length - nWant);
      ys = ys.slice(ys.length - nWant);
    }
    var upY = [];
    var downY = [];
    var upX = [];
    var downX = [];
    for (var i = 0; i < xs.length; i++) {
      if (xs[i] > 0) {
        upY.push(ys[i]);
        upX.push(xs[i]);
      } else if (xs[i] < 0) {
        downY.push(ys[i]);
        downX.push(xs[i]);
      }
    }
    var r = pearson(xs, ys);
    return {
      n: xs.length,
      corr: r,
      corrWord: corrWord(r),
      beta: beta(xs, ys),
      avgUp: mean(upY),
      avgDown: mean(downY),
      avgUpBtc: mean(upX),
      avgDownBtc: mean(downX),
      points: xs.map(function(x, idx) {
        return { x, y: ys[idx] };
      })
    };
  }
  function betaStrength(b) {
    if (b == null || !isFinite(b)) return "na";
    if (b > 1.1) return "stronger";
    if (b < 0.9) return "weaker";
    return "similar";
  }
  var api = {
    SESSIONS,
    utcParts,
    weekStartUtc,
    dayStartUtc,
    monthStartUtc,
    prevDayStartUtc,
    rangeHighLow,
    prevDayStats,
    weekStats,
    monthStats,
    changeSinceUtcMidnight,
    sessionBounds,
    activeSessionIds,
    sessionStats,
    chartWindow,
    dailyReturns,
    alignReturns,
    pearson,
    beta,
    corrWord,
    betaStrength,
    btcFollowStats,
    mean
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseMarketsMath = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
