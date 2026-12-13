/**
 * Lotwise chart reading (v3.7.0) – pure functions, no DOM.
 * Uses ONLY the detectors of learn-math.js (the same library the course figures use), so the chart, the
 * "Why?" panel and the lessons always agree. This file only sorts, merges, limits and explains their results.
 *
 * Learning aid: it describes what the rules see in past candles. No signal, no rating, no recommendation.
 */
(function (root) {
  "use strict";
  var LM = root.LearnMath || (typeof require === "function" ? require("./learn-math.js") : null);

  /** Fixed colours per type (direction is shown with an arrow, not with a colour). */
  var COLORS = {
    fvg: "#60A5FA", ob: "#C084FC", demand: "#35C982", supply: "#EF4444",
    bos: "#F59E0B", choch: "#E4E8E5", swingHigh: "#7FE0B0", swingLow: "#FCA5A5", label: "#C9CFCB"
  };
  /** Lesson anchors (relative to /trade/ → ../learn/…). */
  var LESSON = { swings: "4/#ch-4-1", bos: "4/#ch-4-2", choch: "4/#ch-4-3", fvg: "4/#ch-4-6", ob: "4/#ch-4-7", sd: "5/#ch-5-1" };
  /** Zones per type and side of the price. */
  var DENSITY = { few: 1, normal: 2, all: Infinity };
  var HISTORY_MAX = 6;

  function num(x) { return Number(x); }
  function end(candles, asOf) { return LM.clampAsOf(candles, asOf); }

  /** Body of a candle (absolute). */
  function body(c) { return Math.abs(num(c.c) - num(c.o)); }

  /**
   * Every FVG up to asOf with its fill state (the course rule: filled = one later candle trades through the whole gap).
   * pct = deepest move into the gap so far (0–100). status: open | partial | filled.
   */
  function fvgState(candles, f, asOf) {
    var e = end(candles, asOf);
    var fillI = LM.fvgFillIndex(candles, f, e);
    var top = num(f.top), bot = num(f.bottom), h = top - bot, deep = 0;
    var stop = fillI == null ? e : fillI;
    for (var j = f.c3 + 1; j <= stop; j++) {
      var c = candles[j];
      var d = f.kind === "bull" ? top - Math.max(num(c.l), bot) : Math.min(num(c.h), top) - bot;
      if (d > deep) deep = d;
    }
    var pct = fillI != null ? 100 : h > 0 ? Math.max(0, Math.min(100, Math.round(deep / h * 1000) / 10)) : 0;
    return { fillI: fillI, pct: pct, status: fillI != null ? "filled" : pct > 0 ? "partial" : "open" };
  }

  function allFvgs(candles, asOf) {
    var e = end(candles, asOf), out = [];
    for (var i = 0; i + 2 <= e; i++) {
      var f = LM.fvgAt(candles, i);
      if (!f || f.c3 > e) continue;
      var st = fvgState(candles, f, e);
      f.status = st.status; f.pct = st.pct; f.fillI = st.fillI;
      out.push(f);
    }
    return out;
  }

  /** Zone items: { id, type, dir, top, bottom, start, end, active, status, src, members }. */
  function items(candles, asOf, opts) {
    var e = end(candles, asOf), list = [];
    if (e < 4) return list;
    if (opts.fvg) allFvgs(candles, e).forEach(function (f) {
      list.push({ type: "fvg", dir: f.kind === "bull" ? "up" : "down", top: f.top, bottom: f.bottom, start: f.c1,
        end: f.fillI != null ? f.fillI : e, active: f.status !== "filled", status: f.status, src: f });
    });
    if (opts.ob) LM.findOrderBlocksAll(candles, e).forEach(function (ob) {
      var st = !ob.valid ? "invalid" : ob.mitigatedAt != null ? "mitigated" : "fresh";
      var stop = ob.invalidAt != null ? ob.invalidAt : e;
      if (ob.mitigatedAt != null) stop = Math.min(stop, ob.mitigatedAt);
      list.push({ type: "ob", dir: ob.kind === "bull" ? "up" : "down", top: ob.top, bottom: ob.bottom, start: ob.i,
        end: stop, active: st === "fresh", status: st, src: ob });
    });
    if (opts.sd) LM.findSDZones(candles, e).forEach(function (z) {
      list.push({ type: "sd", dir: z.kind === "demand" ? "up" : "down", top: z.top, bottom: z.bottom, start: z.baseStart,
        end: z.invalidAt != null ? z.invalidAt : e, active: z.status !== "invalid", status: z.status, src: z });
    });
    return list;
  }

  /** Merge overlapping zones of the same type, direction and state. The newest member explains the merged zone. */
  function merge(list) {
    var groups = {}, out = [];
    list.forEach(function (z) {
      var k = z.type + z.dir + (z.active ? "1" : "0");
      (groups[k] = groups[k] || []).push(z);
    });
    Object.keys(groups).forEach(function (k) {
      var g = groups[k].slice().sort(function (a, b) { return a.bottom - b.bottom || a.start - b.start; });
      var cur = null;
      g.forEach(function (z) {
        if (cur && z.bottom < cur.top) {
          cur.top = Math.max(cur.top, z.top);
          cur.start = Math.min(cur.start, z.start);
          cur.end = Math.max(cur.end, z.end);
          cur.members.push(z.src);
          if (z.start > cur.newest) { cur.newest = z.start; cur.src = z.src; cur.status = z.status; }
        } else {
          cur = { type: z.type, dir: z.dir, top: z.top, bottom: z.bottom, start: z.start, end: z.end, active: z.active,
            status: z.status, src: z.src, members: [z.src], newest: z.start };
          out.push(cur);
        }
      });
    });
    out.forEach(function (z) { delete z.newest; });
    return out;
  }

  /**
   * Cleaned zone list for the chart.
   * opts: { fvg, ob, sd: booleans, density: few|normal|all, history: bool, price: number }
   * Active zones: merged, then the nearest N per type above and N below the price (N from density).
   * history: also the filled / used / invalid ones (paler, newest HISTORY_MAX per type).
   */
  function zones(candles, asOf, opts) {
    var o = opts || {};
    var e = end(candles, asOf);
    if (e < 4) return [];
    var price = o.price != null && isFinite(o.price) ? num(o.price) : num(candles[e].c);
    var cap = DENSITY[o.density] != null ? DENSITY[o.density] : DENSITY.normal;
    var all = merge(items(candles, e, o));
    all.forEach(function (z) {
      if (z.bottom > price) { z.side = "above"; z.dist = z.bottom - price; }
      else if (z.top < price) { z.side = "below"; z.dist = price - z.top; }
      else { z.side = "at"; z.dist = 0; }
      z.distPct = price ? Math.round(z.dist / price * 10000) / 100 : 0;
      z.id = z.type + ":" + z.dir + ":" + z.start + ":" + (z.active ? "a" : "h");
    });
    var out = [];
    ["fvg", "ob", "sd"].forEach(function (t) {
      var act = all.filter(function (z) { return z.type === t && z.active; });
      // a zone the price is inside counts for the side of its own direction (demand/bull below, supply/bear above)
      var below = act.filter(function (z) { return z.side === "below" || (z.side === "at" && z.dir === "up"); });
      var above = act.filter(function (z) { return z.side === "above" || (z.side === "at" && z.dir === "down"); });
      [below, above].forEach(function (s) {
        s.sort(function (a, b) { return a.dist - b.dist || b.start - a.start; });
        s.slice(0, cap).forEach(function (z) { out.push(z); });
      });
      if (o.history) {
        all.filter(function (z) { return z.type === t && !z.active; })
          .sort(function (a, b) { return b.start - a.start; }).slice(0, HISTORY_MAX)
          .forEach(function (z) { out.push(z); });
      }
    });
    // inactive first so active zones are painted on top
    out.sort(function (a, b) { return (a.active ? 1 : 0) - (b.active ? 1 : 0) || a.start - b.start; });
    return out;
  }

  /** Raw counts before cleaning (for the before/after report and tests). */
  function rawCounts(candles, asOf, opts) {
    var list = items(candles, asOf, opts || { fvg: true, ob: true, sd: true });
    var c = { total: list.length, active: 0, fvg: 0, ob: 0, sd: 0 };
    list.forEach(function (z) { c[z.type] += 1; if (z.active) c.active += 1; });
    return c;
  }

  /** Structure breaks with the swing that was broken. maxShow limits to the newest ones (e.g. 2 on a phone). */
  function breaks(candles, asOf, maxShow) {
    var list = LM.findStructureBreaks(candles, end(candles, asOf));
    return maxShow != null ? list.slice(-maxShow) : list;
  }

  /** Swings confirmed before bar i (pivot + 2 closed candles). Last two highs and lows. */
  function swingsBefore(candles, i) {
    var sw = LM.labelSwings(LM.findSwings(candles, i));
    var hs = sw.filter(function (s) { return s.type === "high"; }).slice(-2);
    var ls = sw.filter(function (s) { return s.type === "low"; }).slice(-2);
    return { highs: hs, lows: ls };
  }

  function rowPx(k, v) { return { k: k, v: num(v), f: "px" }; }
  function cnd(candles, i) { var c = candles[i]; return { i: i, t: c.t, o: num(c.o), h: num(c.h), l: num(c.l), c: num(c.c) }; }

  /**
   * Explanation for one chart item. Returns { kind, dir, rows:[{k, v, f, vars}], hl:[candle indices], lesson, notes:[keys] }.
   * Every number comes straight from the candles (tests compare them).
   */
  function explain(candles, item, asOf) {
    var e = end(candles, asOf);
    if (!item) return null;
    var k = item.kind || item.type, src = item.src || item, rows = [], hl = [], notes = [], i;
    if (k === "fvg") {
      var f = src, c1 = candles[f.c1], c2 = candles[f.c2], c3 = candles[f.c3];
      var st = fvgState(candles, f, e);
      var atr = LM.atrAt(candles, f.c1, 14);
      var mult = atr > 0 ? Math.round(body(c2) / atr * 10) / 10 : null;
      if (f.kind === "bull") { rows.push(rowPx("c1High", c1.h)); rows.push(rowPx("c3Low", c3.l)); }
      else { rows.push(rowPx("c1Low", c1.l)); rows.push(rowPx("c3High", c3.h)); }
      rows.push(rowPx("gap", num(f.top) - num(f.bottom)));
      rows.push({ k: "impulse", v: mult, f: "x", vars: { body: body(c2), atr: atr } });
      if (st.status === "filled") rows.push({ k: "stFilled", v: candles[st.fillI].t, f: "time", i: st.fillI });
      else if (st.status === "partial") rows.push({ k: "stPartial", v: st.pct, f: "pct" });
      else rows.push({ k: "stOpen", v: null, f: "none" });
      hl = [f.c1, f.c2, f.c3];
      notes = [f.kind === "bull" ? "fvgRuleUp" : "fvgRuleDown"];
      return { kind: "fvg", dir: f.kind === "bull" ? "up" : "down", rows: rows, hl: hl, lesson: LESSON.fvg, notes: notes,
        values: { c1: cnd(candles, f.c1), c2: cnd(candles, f.c2), c3: cnd(candles, f.c3), top: num(f.top), bottom: num(f.bottom), atr: atr, mult: mult, pct: st.pct, fillI: st.fillI, status: st.status } };
    }
    if (k === "BOS" || k === "CHoCH" || k === "bos" || k === "choch") {
      var ev = src, choch = String(ev.type).toLowerCase() === "choch";
      var bc = candles[ev.i], sc = candles[ev.swingI];
      rows.push(rowPx(ev.dir === "up" ? "brokenHigh" : "brokenLow", ev.level));
      rows.push({ k: "swingAt", v: sc.t, f: "time", i: ev.swingI });
      rows.push(rowPx("breakClose", bc.c));
      rows.push({ k: "breakAt", v: bc.t, f: "time", i: ev.i });
      notes = [ev.dir === "up" ? "bosCloseUp" : "bosCloseDown", "wickNo"];
      hl = [ev.swingI, ev.i];
      var inv = null;
      if (choch) {
        var sb = swingsBefore(candles, ev.i);
        inv = sb;
        rows.push({ k: "trendBefore", v: ev.trendBefore, f: "trend" });
        sb.highs.concat(sb.lows).sort(function (a, b) { return a.i - b.i; }).forEach(function (s) {
          rows.push({ k: s.type === "high" ? "swingHigh" : "swingLow", v: s.price, f: "px", vars: { label: s.ref ? s.label : "" }, i: s.i });
          if (hl.indexOf(s.i) < 0) hl.push(s.i);
        });
        notes.unshift("chochRule");
      }
      hl.sort(function (a, b) { return a - b; });
      return { kind: choch ? "choch" : "bos", dir: ev.dir, rows: rows, hl: hl, lesson: choch ? LESSON.choch : LESSON.bos, notes: notes,
        values: { level: num(ev.level), close: num(bc.c), high: num(bc.h), low: num(bc.l), swingI: ev.swingI, i: ev.i, swings: inv } };
    }
    if (k === "ob") {
      var ob = src, oc = candles[ob.i];
      rows.push(rowPx("obOpen", oc.o)); rows.push(rowPx("obHigh", oc.h)); rows.push(rowPx("obLow", oc.l)); rows.push(rowPx("obClose", oc.c));
      rows.push(rowPx("bosLevel", ob.bosLevel));
      rows.push(rowPx(ob.kind === "bull" ? "obInvalidBelow" : "obInvalidAbove", ob.kind === "bull" ? ob.bottom : ob.top));
      var ost = !ob.valid ? "invalid" : ob.mitigatedAt != null ? "mitigated" : "fresh";
      if (ost === "invalid") rows.push({ k: "stInvalid", v: candles[ob.invalidAt].t, f: "time", i: ob.invalidAt });
      else if (ost === "mitigated") rows.push({ k: "stMitigated", v: candles[ob.mitigatedAt].t, f: "time", i: ob.mitigatedAt });
      else rows.push({ k: "stFresh", v: null, f: "none" });
      for (i = ob.i; i <= ob.bosI; i++) hl.push(i);
      notes = [ob.kind === "bull" ? "obRuleUp" : "obRuleDown"];
      return { kind: "ob", dir: ob.kind === "bull" ? "up" : "down", rows: rows, hl: hl, lesson: LESSON.ob, notes: notes,
        values: { ob: cnd(candles, ob.i), bosI: ob.bosI, bosLevel: num(ob.bosLevel), top: num(ob.top), bottom: num(ob.bottom), status: ost } };
    }
    if (k === "sd") {
      var z = src, nb = z.baseEnd - z.baseStart + 1;
      var strength = z.atr > 0 ? Math.round(z.dispBody / z.atr * 10) / 10 : null;
      rows.push({ k: "pattern", v: z.type, f: "txt" });
      rows.push({ k: "baseCandles", v: nb, f: "n" });
      rows.push({ k: "legOut", v: strength, f: "x" });
      rows.push(rowPx("proximal", z.proximal)); rows.push(rowPx("distal", z.distal));
      rows.push({ k: "tests", v: z.touches, f: "n" });
      if (z.status === "invalid") rows.push({ k: "stInvalid", v: candles[z.invalidAt].t, f: "time", i: z.invalidAt });
      for (i = z.legIn; i <= z.dispI; i++) hl.push(i);
      notes = ["sdRule"];
      return { kind: "sd", dir: z.kind === "demand" ? "up" : "down", rows: rows, hl: hl, lesson: LESSON.sd, notes: notes,
        values: { type: z.type, base: nb, strength: strength, touches: z.touches, proximal: z.proximal, distal: z.distal } };
    }
    return null;
  }

  /**
   * "Read the chart" summary. Always both readings (long and short) with what would have to happen and where the
   * reading would no longer hold. No signal, no rating.
   */
  function read(candles, asOf, opts) {
    var e = end(candles, asOf);
    if (e < 6) return null;
    var price = num(candles[e].c);
    var an = LM.analyze(candles, e);
    var hs = an.swings.filter(function (s) { return s.type === "high"; }).slice(-2);
    var ls = an.swings.filter(function (s) { return s.type === "low"; }).slice(-2);
    var lastBreak = an.breaks.length ? an.breaks[an.breaks.length - 1] : null;
    var zs = zones(candles, e, { fvg: true, ob: true, sd: true, density: "normal", price: price });
    var near = function (side, dir) {
      var c = zs.filter(function (z) { return z.active && (z.side === side || (z.side === "at" && z.dir === dir)); });
      c.sort(function (a, b) { return a.dist - b.dist || b.start - a.start; });
      return c[0] || null;
    };
    var below = near("below", "up"), above = near("above", "down");
    var lastH = hs.length ? hs[hs.length - 1] : null, lastL = ls.length ? ls[ls.length - 1] : null;
    var zinfo = function (z) { return z ? { type: z.type, dir: z.dir, top: z.top, bottom: z.bottom, distPct: z.distPct, id: z.id } : null; };
    // Long reading: price comes back into the zone below and holds, or closes above the last high.
    var long = {
      zone: zinfo(below), trigger: lastH ? lastH.price : null,
      invalid: below ? below.bottom : lastL ? lastL.price : null
    };
    long.entry = below ? below.top : long.trigger;
    long.stop = long.invalid;
    var short = {
      zone: zinfo(above), trigger: lastL ? lastL.price : null,
      invalid: above ? above.top : lastH ? lastH.price : null
    };
    short.entry = above ? above.bottom : short.trigger;
    short.stop = short.invalid;
    if (!(long.entry > long.stop)) { long.entry = null; long.stop = null; }
    if (!(short.entry < short.stop)) { short.entry = null; short.stop = null; }
    return {
      asOf: e, price: price, trend: an.trend,
      highs: hs.map(function (s) { return { i: s.i, price: s.price, label: s.ref ? s.label : "" }; }),
      lows: ls.map(function (s) { return { i: s.i, price: s.price, label: s.ref ? s.label : "" }; }),
      lastBreak: lastBreak ? { type: lastBreak.type, dir: lastBreak.dir, level: lastBreak.level, i: lastBreak.i, t: candles[lastBreak.i].t } : null,
      above: zinfo(above), below: zinfo(below), long: long, short: short
    };
  }

  /** Step-by-step explain mode: the layers in teaching order with how many items each shows. */
  var STEPS = ["swings", "struct", "fvg", "ob", "sd"];
  function steps(candles, asOf) {
    var e = end(candles, asOf);
    var an = LM.analyze(candles, e);
    var zs = zones(candles, e, { fvg: true, ob: true, sd: true, density: "normal" });
    var cnt = function (t) { return zs.filter(function (z) { return z.type === t; }).length; };
    return STEPS.map(function (s) {
      var n = s === "swings" ? an.swings.length : s === "struct" ? an.breaks.length : cnt(s);
      return { id: s, count: n, lesson: LESSON[s === "struct" ? "bos" : s] };
    });
  }

  /**
   * Label placement without overlap. reqs: [{ text, w, h, x, y, dir (+1 down / -1 up), prio }].
   * Higher prio is placed first; each label tries a few positions in its direction, then is dropped.
   * bounds: { w, h }. avoid: optional boxes that must stay free (e.g. the OHLC legend). Returns { placed: [{…req, x, y}], dropped: n }. Boxes: x..x+w, y..y+h (y = top).
   */
  function layoutLabels(reqs, bounds, avoid) {
    var placed = [], dropped = 0;
    var blocked = (avoid || []).filter(function (a) { return a && a.w > 0 && a.h > 0; });
    var list = (reqs || []).slice().sort(function (a, b) { return (b.prio || 0) - (a.prio || 0); });
    list.forEach(function (r) {
      var step = r.h + 2, ok = null;
      for (var k = 0; k < 6 && !ok; k++) {
        for (var sx = 0; sx < 2 && !ok; sx++) {
          var bx = Math.max(2, Math.min(bounds.w - r.w - 2, r.x + sx * (r.w + 4)));
          var by = r.y + (r.dir || -1) * k * step;
          if (by < 1 || by + r.h > bounds.h - 1) continue;
          var over = function (p) { return bx < p.x + p.w + 1 && bx + r.w + 1 > p.x && by < p.y + p.h + 1 && by + r.h + 1 > p.y; };
          var hit = placed.some(over) || blocked.some(over);
          if (!hit) ok = { x: bx, y: by };
        }
      }
      if (ok) { var p = {}; for (var key in r) p[key] = r[key]; p.x = ok.x; p.y = ok.y; placed.push(p); }
      else dropped += 1;
    });
    return { placed: placed, dropped: dropped };
  }

  /** Short chart label, e.g. "FVG ↑", "OB ↓", "RBR ↑". */
  function shortLabel(z) {
    var a = z.dir === "up" ? "↑" : "↓";
    if (z.type === "fvg") return "FVG " + a;
    if (z.type === "ob") return "OB " + a;
    return (z.src && z.src.type ? z.src.type : "S&D") + " " + a;
  }
  function colorOf(z) {
    if (z.type === "sd") return z.dir === "up" ? COLORS.demand : COLORS.supply;
    return COLORS[z.type] || COLORS.label;
  }

  var api = {
    COLORS: COLORS, LESSON: LESSON, DENSITY: DENSITY, STEPS: STEPS,
    fvgState: fvgState, allFvgs: allFvgs, items: items, merge: merge, zones: zones, rawCounts: rawCounts,
    breaks: breaks, swingsBefore: swingsBefore, explain: explain, read: read, steps: steps,
    layoutLabels: layoutLabels, shortLabel: shortLabel, colorOf: colorOf, learnMath: LM
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseChartRead = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
