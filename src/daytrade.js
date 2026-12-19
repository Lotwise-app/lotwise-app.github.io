/**
 * Lotwise v4.2.0 – day-trading tools (pure functions, browser + Node). Each tool is switchable in the chart menu; all off by default.
 * Times are computed in UTC and shown in the learner's local time by the page. Sessions use the real local hours of the
 * exchanges with their own daylight-saving rules (Intl time zones) – no fixed UTC hours.
 * Only candles ≤ asOf are read (no look-ahead). Learning aid: shows where things are, not what to do.
 */
var LotwiseDaytrade = (function () {
  "use strict";
  var H = 3600000, D = 86400000;

  /** Offset of a time zone at a UTC instant, in ms (local − UTC), from Intl (follows DST). */
  function tzOffset(tz, utc) {
    var f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
    var p = {}; f.formatToParts(new Date(utc)).forEach(function (x) { p[x.type] = x.value; });
    var asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return asUtc - Math.floor(utc / 1000) * 1000;
  }
  /** UTC instant of a local wall-clock time (y, m 1-12, d, hh, mm) in a time zone. */
  function zonedToUtc(tz, y, m, d, hh, mm) {
    var guess = Date.UTC(y, m - 1, d, hh, mm);
    var off = tzOffset(tz, guess), t = guess - off;
    var off2 = tzOffset(tz, t);
    return off2 === off ? t : guess - off2;
  }

  /** Trading sessions (local exchange hours). crypto: 24/7 – the same clock times are shown as orientation. */
  var SESSIONS = [
    { id: "asia", tz: "Asia/Tokyo", from: [9, 0], to: [15, 0], color: "#60A5FA" },
    { id: "london", tz: "Europe/London", from: [8, 0], to: [16, 30], color: "#C084FC" },
    { id: "newyork", tz: "America/New_York", from: [9, 30], to: [16, 0], color: "#F59E0B" }
  ];
  /** Sessions of the UTC calendar day that contains dayUtc: [{ id, start, end (UTC ms), tz, local }]. Weekends: none. */
  function sessionsForDay(dayUtc) {
    var d0 = new Date(Math.floor(dayUtc / D) * D);
    var y = d0.getUTCFullYear(), m = d0.getUTCMonth() + 1, d = d0.getUTCDate(), wd = d0.getUTCDay();
    if (wd === 0 || wd === 6) return [];
    return SESSIONS.map(function (s) {
      return { id: s.id, tz: s.tz, color: s.color, start: zonedToUtc(s.tz, y, m, d, s.from[0], s.from[1]), end: zonedToUtc(s.tz, y, m, d, s.to[0], s.to[1]),
        local: pad(s.from[0]) + ":" + pad(s.from[1]) + "–" + pad(s.to[0]) + ":" + pad(s.to[1]) };
    });
  }
  function pad(x) { return (x < 10 ? "0" : "") + x; }

  /** Last candle index with t ≤ asOf time. */
  function upto(cs, asOf) { return asOf == null ? cs.length - 1 : Math.min(asOf, cs.length - 1); }

  /**
   * Day lines as of candle asOf: previous UTC day high/low, daily open (first candle at/after 00:00 UTC),
   * weekly open (Monday 00:00 UTC), round numbers around the price.
   */
  function dayLines(cs, asOf) {
    var e = upto(cs, asOf); if (e < 1) return [];
    var now = cs[e].t, day = Math.floor(now / D) * D, prev = day - D;
    var wd = new Date(day).getUTCDay(), week = day - ((wd + 6) % 7) * D;
    var ph = -Infinity, pl = Infinity, dOpen = null, wOpen = null;
    for (var i = e; i >= 0; i--) {
      var c = cs[i];
      if (c.t < week && c.t < prev) break;
      if (c.t >= prev && c.t < day) { ph = Math.max(ph, +c.h); pl = Math.min(pl, +c.l); }
      if (c.t >= day) dOpen = +c.o;
      if (c.t >= week) wOpen = +c.o;
    }
    var out = [];
    if (isFinite(ph)) { out.push({ id: "pdh", price: ph, from: prev }); out.push({ id: "pdl", price: pl, from: prev }); }
    if (dOpen != null) out.push({ id: "dayOpen", price: dOpen, from: day });
    if (wOpen != null) out.push({ id: "weekOpen", price: wOpen, from: week });
    roundNumbers(+cs[e].c, 2).forEach(function (p) { out.push({ id: "round", price: p, from: null }); });
    return out;
  }
  /** Round-number step: 1, 2 or 5 × 10^k close to price / 50 (BTC 60,000 → 1,000; ETH 3,700 → 50; gold 2,650 → 50). */
  function roundStep(price) {
    var raw = price / 50, k = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / k;
    return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * k;
  }
  function roundNumbers(price, n) {
    var st = roundStep(price), b = Math.floor(price / st) * st, out = [];
    for (var k = -n + 1; k <= n; k++) out.push(+(b + k * st).toPrecision(12));
    return out;
  }

  /**
   * Opening range breakout. start = session start (UTC ms), minutes = 15 / 30 / 60.
   * Box = high/low of the candles inside [start, start + minutes); break = first CLOSE outside after the box is complete.
   * A wick outside without a close = possible fakeout (counted). Needs a candle interval ≤ minutes.
   */
  function orb(cs, asOf, start, minutes, intervalMs) {
    var e = upto(cs, asOf), len = minutes * 60000;
    if (intervalMs && intervalMs > len) return { ok: false, reason: "interval" };
    var top = -Infinity, bot = Infinity, last = -1, out = { ok: true, start: start, end: start + len, complete: false, breakAt: null, dir: null, wicks: 0 };
    for (var i = 0; i <= e; i++) {
      var c = cs[i];
      if (c.t >= start && c.t + (intervalMs || 0) <= start + len) { top = Math.max(top, +c.h); bot = Math.min(bot, +c.l); last = i; }
    }
    if (last < 0) return { ok: false, reason: "nodata" };
    out.top = top; out.bottom = bot; out.height = top - bot;
    out.complete = e >= last && cs[e].t + (intervalMs || 0) >= start + len;
    if (!out.complete) return out;
    for (var j = last + 1; j <= e; j++) {
      var k = cs[j];
      if (+k.c > top) { out.breakAt = j; out.dir = "up"; break; }
      if (+k.c < bot) { out.breakAt = j; out.dir = "down"; break; }
      if (+k.h > top || +k.l < bot) out.wicks++;
    }
    return out;
  }

  /** Liquidity window: average volume per UTC hour over the last `days` days before asOf → 24 values (null = no data). */
  function liquidity(cs, asOf, days) {
    var e = upto(cs, asOf), from = cs[e].t - (days || 30) * D, sum = new Array(24).fill(0), cnt = new Array(24).fill(0);
    for (var i = e; i >= 0 && cs[i].t > from; i--) {
      var v = +cs[i].v; if (!isFinite(v)) continue;
      var h = new Date(cs[i].t).getUTCHours(); sum[h] += v; cnt[h]++;
    }
    var avg = sum.map(function (s, h) { return cnt[h] ? s / cnt[h] : null; });
    var vals = avg.filter(function (x) { return x != null; }), mx = vals.length ? Math.max.apply(null, vals) : null;
    return { avg: avg, max: mx, rel: avg.map(function (a) { return a == null || !mx ? null : a / mx; }) };
  }

  /** News marks: events from data/macro.json → those within ±windowMin of now (warning) and the next one. */
  function newsWarn(events, now, windowMin) {
    var w = (windowMin || 15) * 60000, list = (events || []).filter(function (x) { return x && isFinite(x.t); });
    list.sort(function (a, b) { return a.t - b.t; });
    return { near: list.filter(function (x) { return Math.abs(x.t - now) <= w; }), next: list.filter(function (x) { return x.t > now; })[0] || null };
  }

  /**
   * Cost check: fees (round trip, % of position value), spread (price units) and slippage (% per side) against the distance to the target.
   * warn when costs take more than 20 % of the planned move.
   */
  function costCheck(o) {
    var entry = +o.entry, target = +o.target, move = Math.abs(target - entry);
    if (!(move > 0) || !(entry > 0)) return null;
    var cost = entry * ((+o.feePct || 0) / 100 + 2 * (+o.slipPct || 0) / 100) + (+o.spread || 0);
    var share = cost / move;
    return { cost: cost, move: move, share: share, warn: share > 0.2 };
  }

  /** Higher-timeframe trend (course structure detector) for the MTF filter: up / down / sideways. */
  function htfTrend(htf, asOfTime) {
    var LM = (typeof window !== "undefined" && window.LearnMath) || (typeof require === "function" ? require("./learn-math.js") : null);
    if (!LM || !htf || !htf.length) return "sideways";
    var e = -1; for (var i = 0; i < htf.length; i++) if (htf[i].t <= asOfTime) e = i;
    if (e < 0) return "sideways";
    // a higher-timeframe candle counts only once it is closed: drop the one that is still running
    var cut = htf.slice(0, e);
    return LM.inferTrend(LM.labelSwings(LM.findSwings(cut, cut.length - 1)));
  }

  var api = { tzOffset: tzOffset, zonedToUtc: zonedToUtc, SESSIONS: SESSIONS, sessionsForDay: sessionsForDay, dayLines: dayLines, roundStep: roundStep, roundNumbers: roundNumbers,
    orb: orb, liquidity: liquidity, newsWarn: newsWarn, costCheck: costCheck, htfTrend: htfTrend };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  return api;
})();
