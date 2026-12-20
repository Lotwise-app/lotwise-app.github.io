/**
 * Lotwise chart reading (v3.7.0) – pure functions, no DOM.
 * Uses ONLY the SMC engine (smc.js), which is built on the detectors of learn-math.js (the same library the course
 * figures and the lexicon use), so the chart, the "Why?" panel and the lessons always agree. This file only sorts,
 * merges, limits and explains their results. Everything is read "as of" a candle (Live = last closed candle,
 * Replay = replay candle) from one incremental engine – no look-ahead.
 *
 * Learning aid: it describes what the rules see in past candles. No signal, no rating, no recommendation.
 */
(function (root) {
  "use strict";
  var LM = root.LearnMath || (typeof require === "function" ? require("./learn-math.js") : null);
  var SMC = root.LotwiseSMC || (typeof require === "function" ? require("./smc.js") : null);

  /** Fixed colours per type (direction is shown with an arrow, not with a colour). */
  var COLORS = {
    fvg: "#60A5FA", ob: "#C084FC", demand: "#35C982", supply: "#EF4444",
    bos: "#F59E0B", choch: "#E4E8E5", swingHigh: "#7FE0B0", swingLow: "#FCA5A5", label: "#C9CFCB",
    brk: "#F472B6", liq: "#22D3EE", idm: "#A3E635", premium: "#EF4444", discount: "#35C982", eq: "#C9CFCB", ote: "#FDBA74"
  };
  /** rgb triplets for the canvas (fills with alpha). */
  var RGB = { "#60A5FA": "96,165,250", "#C084FC": "192,132,252", "#35C982": "53,201,130", "#EF4444": "239,68,68",
    "#F472B6": "244,114,182", "#22D3EE": "34,211,238", "#A3E635": "163,230,53", "#FDE68A": "253,230,138", "#FDBA74": "253,186,116", "#C9CFCB": "201,207,203" };
  /** Lesson anchors (relative to /trade/ → ../learn/…). */
  var LESSON = { swings: "4/#ch-4-1", bos: "4/#ch-4-2", choch: "4/#ch-4-3", liq: "4/#ch-4-4", idm: "4/#ch-4-5", fvg: "4/#ch-4-6", ob: "4/#ch-4-7",
    brk: "4/#ch-4-7b", pd: "4/#ch-4-8", sd: "5/#ch-5-1", method: "smc/" };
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

  /** The shared engine for this candle array, fed up to asOf (smc.js). opts.smc: engine options (tests, settings). */
  function engine(candles, asOf, o) { return SMC.forCandles(candles, end(candles, asOf), (o && o.smc) || null); }
  function snap(candles, asOf, o) { var e = end(candles, asOf); return e < 0 ? [] : engine(candles, e, o).snapshot(e); }

  /** Zone items: { id, type, dir, top, bottom, start, end, active, status, src, members }. */
  function items(candles, asOf, opts) {
    var e = end(candles, asOf), list = [], o = opts || {};
    if (e < 4) return list;
    if (o.fvg || o.ob || o.brk) snap(candles, e, o).forEach(function (v) {
      if (v.kind === "FVG" && o.fvg) {
        list.push({ type: "fvg", dir: v.dir, top: v.top, bottom: v.bottom, start: v.c1, end: v.filledAt != null ? v.filledAt : e,
          active: v.status !== "filled", status: v.status, fill: v.fill, src: v });
      } else if ((v.kind === "OB" && o.ob) || (v.kind === "BRK" && o.brk)) {
        // a zone ends where it was first used (mitigated) or broken (invalid)
        var stop = v.invalidAt != null ? v.invalidAt : e;
        if (v.mitigatedAt != null) stop = Math.min(stop, v.mitigatedAt);
        list.push({ type: v.kind === "OB" ? "ob" : "brk", dir: v.dir, top: v.top, bottom: v.bottom, start: v.i, end: stop,
          active: v.status === "fresh", status: v.status, src: v });
      }
    });
    if (o.sd) LM.findSDZones(candles, e).forEach(function (z) {
      list.push({ type: "sd", dir: z.kind === "demand" ? "up" : "down", top: z.top, bottom: z.bottom, start: z.baseStart,
        end: z.invalidAt != null ? z.invalidAt : e, active: z.status !== "invalid", status: z.status, src: z });
    });
    return list;
  }

  /**
   * v4.2: the last confirmed swings that "Read the chart" lists AND the chart labels – one set for both.
   * Structure text from exactly these swings: last two highs + last two lows.
   * LH + LL = down, HH + HL = up, anything else = mixed / sideways.
   */
  var SHOW_SWINGS = 3;
  function lastSwings(an, n) {
    var k = n || SHOW_SWINGS, sw = (an && an.swings) || [];
    return {
      highs: sw.filter(function (s) { return s.type === "high"; }).slice(-k),
      lows: sw.filter(function (s) { return s.type === "low"; }).slice(-k)
    };
  }
  function swingTrend(highs, lows) {
    if (!highs || !lows || highs.length < 2 || lows.length < 2) return "sideways";
    var h1 = highs[highs.length - 2].price, h2 = highs[highs.length - 1].price;
    var l1 = lows[lows.length - 2].price, l2 = lows[lows.length - 1].price;
    if (h2 > h1 && l2 > l1) return "up";
    if (h2 < h1 && l2 < l1) return "down";
    return "sideways";
  }

  /** Structure as of asOf: confirmed swings (with HH/HL/LH/LL) and BOS/CHoCH events, in the course's shapes. */
  function structure(candles, asOf, o) {
    var sw = [], br = [];
    snap(candles, asOf, o).forEach(function (v) {
      if (v.kind === "swing") sw.push({ i: v.i, type: v.type, price: v.price, label: v.label, ref: v.ref, confirmedAt: v.confirmedAt, src: v });
      else if (v.kind === "BOS" || v.kind === "CHoCH") br.push({ type: v.kind, dir: v.dir, i: v.i, level: v.level, swingI: v.swingI, close: v.close, trendBefore: v.trendBefore, confirmedAt: v.confirmedAt, src: v });
    });
    sw.sort(function (a, b) { return a.i - b.i || (a.type < b.type ? -1 : 1); });
    var trend = "sideways";
    if (br.length) trend = br[br.length - 1].dir;
    else {
      var H = sw.filter(function (s) { return s.type === "high"; }).slice(-2), L = sw.filter(function (s) { return s.type === "low"; }).slice(-2);
      if (H.length === 2 && L.length === 2) trend = H[1].price > H[0].price && L[1].price > L[0].price ? "up" : H[1].price < H[0].price && L[1].price < L[0].price ? "down" : "sideways";
    }
    return { swings: sw, breaks: br, trend: trend };
  }

  /**
   * Liquidity as of asOf: open equal highs/lows (EQH/EQL lines) and the newest sweeps (SWP).
   * Open single swing highs/lows are liquidity too; they are listed for "Read the chart" (open: true), not drawn.
   * opts.density limits EQH/EQL per side; opts.history adds swept / taken equal levels.
   */
  function liquidity(candles, asOf, opts) {
    var o = opts || {}, e = end(candles, asOf), out = [];
    if (e < 4) return out;
    var price = o.price != null && isFinite(o.price) ? num(o.price) : num(candles[e].c);
    var cap = DENSITY[o.density] != null ? DENSITY[o.density] : DENSITY.normal;
    var s = snap(candles, e, o), eqs = [], sweeps = [];
    s.forEach(function (v) {
      if (v.kind === "EQH" || v.kind === "EQL") {
        var stop = v.sweptAt != null ? v.sweptAt : v.takenAt != null ? v.takenAt : e;
        eqs.push({ type: "liq", sub: v.kind, dir: v.kind === "EQH" ? "up" : "down", level: v.level, top: v.level, bottom: v.level, start: v.a, end: stop,
          active: v.status === "open", status: v.status, src: v });
      } else if (v.kind === "SWP") {
        sweeps.push({ type: "liq", sub: "SWP", dir: v.dir, level: v.level, top: v.level, bottom: v.level, start: v.swingI, end: v.i, active: true, status: "done", src: v });
      }
    });
    var above = eqs.filter(function (z) { return z.active && z.level >= price; }).sort(function (a, b) { return a.level - b.level; });
    var below = eqs.filter(function (z) { return z.active && z.level < price; }).sort(function (a, b) { return b.level - a.level; });
    out = out.concat(above.slice(0, cap), below.slice(0, cap));
    if (o.history) out = out.concat(eqs.filter(function (z) { return !z.active; }).slice(-HISTORY_MAX));
    out = out.concat(sweeps.slice(o.density === "all" ? -12 : o.density === "few" ? -2 : -4));
    out.forEach(function (z) {
      z.id = "liq:" + z.src.id;
      z.side = z.level >= price ? "above" : "below";
      z.dist = Math.abs(z.level - price);
      z.distPct = price ? Math.round(z.dist / price * 10000) / 100 : 0;
    });
    return out;
  }

  /**
   * v5.1.0: liquidity labels that sit at (almost) the same price become ONE label ("EQH ×3"): same kind (EQH / EQL / SWP),
   * levels within tol of each other (chain of neighbours, sorted by price). Every member keeps its own line; the newest
   * member of a group carries the label: z.labelHere = true, z.labelN = number of members (others: labelHere = false).
   */
  function mergeLiquidity(list, tol) {
    var t = isFinite(tol) && tol > 0 ? tol : 0;
    ["EQH", "EQL", "SWP"].forEach(function (k) {
      var xs = list.filter(function (z) { return z.sub === k; }).sort(function (a, b) { return a.level - b.level; });
      var grp = [];
      var flush = function () {
        if (!grp.length) return;
        var rep = grp[0];
        grp.forEach(function (z) { if (z.end > rep.end || (z.end === rep.end && z.active && !rep.active)) rep = z; });
        grp.forEach(function (z) { z.labelHere = z === rep; z.labelN = grp.length; });
        grp = [];
      };
      xs.forEach(function (z) {
        if (grp.length && Math.abs(z.level - grp[grp.length - 1].level) > t) flush();
        grp.push(z);
      });
      flush();
    });
    return list;
  }
  /** Tolerance for "the same level": 0.1 % of the price, at least a quarter of the ATR(14) as of asOf. */
  function liqTolerance(candles, asOf) {
    var e = end(candles, asOf);
    if (e < 1) return 0;
    var sum = 0, n = 0;
    for (var i = Math.max(1, e - 13); i <= e; i++) {
      var c = candles[i], p = num(candles[i - 1].c), h = num(c.h), l = num(c.l);
      sum += Math.max(h - l, Math.abs(h - p), Math.abs(l - p)); n++;
    }
    var atr = n ? sum / n : 0;
    return Math.max(Math.abs(num(candles[e].c)) * 0.001, atr * 0.25);
  }

  /** Nearest open liquidity above / below the price: equal highs/lows first, else the nearest open swing. */
  function openLiquidity(candles, asOf, o) {
    var e = end(candles, asOf), price = num(candles[e].c), s = snap(candles, e, o);
    var pick = function (side) {
      var best = null;
      s.forEach(function (v) {
        var isEq = v.kind === (side === "above" ? "EQH" : "EQL") && v.status === "open";
        var isSw = v.kind === "swing" && v.type === (side === "above" ? "high" : "low") && v.sweptAt == null && v.takenAt == null;
        if (!isEq && !isSw) return;
        var lvl = isEq ? v.level : v.price;
        if (side === "above" ? lvl < price : lvl > price) return;
        var d = Math.abs(lvl - price), rank = isEq ? 0 : 1;
        if (!best || rank < best.rank || (rank === best.rank && d < best.d)) best = { rank: rank, d: d, kind: isEq ? v.kind : "swing", level: lvl, i: isEq ? v.b : v.i, id: v.id };
      });
      if (!best) return null;
      return { kind: best.kind, level: best.level, i: best.i, id: best.id, distPct: price ? Math.round(best.d / price * 10000) / 100 : 0 };
    };
    return { above: pick("above"), below: pick("below") };
  }

  /** Inducement markers as of asOf (newest few). */
  function inducements(candles, asOf, o) {
    var lim = o && o.density === "all" ? 12 : o && o.density === "few" ? 2 : 4;
    return snap(candles, asOf, o).filter(function (v) { return v.kind === "IDM"; }).slice(-lim)
      .map(function (v) { return { type: "idm", dir: v.dir, level: v.level, start: v.swingI, end: v.i, id: "idm:" + v.id, src: v }; });
  }

  /** Premium / discount as of asOf (null without a swing high and low). */
  function premiumDiscount(candles, asOf, o) {
    var e = end(candles, asOf);
    if (e < 4) return null;
    var pd = engine(candles, e, o).premiumDiscountAt(e);
    if (pd) { pd.type = "pd"; pd.id = "pd:" + pd.hiI + ":" + pd.loI; }
    return pd;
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
    ["fvg", "ob", "brk", "sd"].forEach(function (t) {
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
    var c = { total: list.length, active: 0, fvg: 0, ob: 0, brk: 0, sd: 0 };
    list.forEach(function (z) { c[z.type] += 1; if (z.active) c.active += 1; });
    return c;
  }

  /** Structure breaks with the swing that was broken. maxShow limits to the newest ones (e.g. 2 on a phone). */
  function breaks(candles, asOf, maxShow) {
    var list = structure(candles, asOf).breaks;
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
  function confRow(candles, ci) { return ci != null && candles[ci] ? { k: "confirmed", v: candles[ci].t, f: "time", i: ci } : null; }
  function withConf(ex, candles, ci) {
    var r = confRow(candles, ci);
    if (r) { ex.rows.push(r); ex.confirmedAt = ci; }
    return ex;
  }
  /** Find the SMC event for a course-shaped object (FVG of fvgAt, OB of findOrderBlocksAll, BOS of findStructureBreaks). */
  function eventFor(candles, e, kind, src) {
    if (src && src.kind && src.confirmedAt != null && src.id) return src;
    var key = kind === "fvg" ? "FVG:" + src.c1 : kind === "ob" ? "OB:" + src.i : kind === "brk" ? "BRK:" + src.i : null;
    if (!key) return null;
    return engine(candles, e).byId[key] || null;
  }
  function explain(candles, item, asOf) {
    var e = end(candles, asOf);
    if (!item) return null;
    var k = item.kind || item.type, src = item.src || item, rows = [], hl = [], notes = [], i;
    if (k === "fvg") {
      var f = { c1: src.c1, c2: src.c2, c3: src.c3, top: src.top, bottom: src.bottom, kind: src.kind || (src.dir === "up" ? "bull" : "bear") }, c1 = candles[f.c1], c2 = candles[f.c2], c3 = candles[f.c3];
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
      if (st.status === "partial") notes.push("fvgPartial");
      return withConf({ kind: "fvg", dir: f.kind === "bull" ? "up" : "down", rows: rows, hl: hl, lesson: LESSON.fvg, notes: notes,
        values: { c1: cnd(candles, f.c1), c2: cnd(candles, f.c2), c3: cnd(candles, f.c3), top: num(f.top), bottom: num(f.bottom), atr: atr, mult: mult, pct: st.pct, fillI: st.fillI, status: st.status } }, candles, f.c3);
    }
    if (k === "BOS" || k === "CHoCH" || k === "bos" || k === "choch") {
      var ev = { type: src.type || src.kind, dir: src.dir, i: src.i, level: src.level, swingI: src.swingI, trendBefore: src.trendBefore }, choch = String(ev.type).toLowerCase() === "choch";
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
      var swConf = ev.swingI + 2;
      var sEv = engine(candles, e).byId["swing:" + (ev.dir === "up" ? "high" : "low") + ev.swingI];
      if (sEv) swConf = sEv.confirmedAt;
      rows.splice(2, 0, { k: "swingConf", v: candles[swConf] ? candles[swConf].t : null, f: "time", i: swConf });
      return withConf({ kind: choch ? "choch" : "bos", dir: ev.dir, rows: rows, hl: hl, lesson: choch ? LESSON.choch : LESSON.bos, notes: notes,
        values: { level: num(ev.level), close: num(bc.c), high: num(bc.h), low: num(bc.l), swingI: ev.swingI, swingConf: swConf, i: ev.i, swings: inv } }, candles, ev.i);
    }
    if (k === "ob") {
      var sm = eventFor(candles, e, "ob", src);
      var ob = {
        i: src.i, kind: src.kind === "bull" || src.kind === "bear" ? src.kind : (src.dir === "up" ? "bull" : "bear"),
        top: src.top, bottom: src.bottom, bosI: src.bosI != null ? src.bosI : src.breakI, bosLevel: src.bosLevel != null ? src.bosLevel : src.breakLevel
      };
      var st0 = sm ? SMC.statusAt(sm, e).status : null;
      var mitAt = sm ? sm.mitigatedAt : src.mitigatedAt, invAt = sm ? sm.invalidAt : src.invalidAt;
      if (invAt != null && invAt > e) invAt = null;
      if (mitAt != null && mitAt > e) mitAt = null;
      var oc = candles[ob.i];
      rows.push(rowPx("obOpen", oc.o)); rows.push(rowPx("obHigh", oc.h)); rows.push(rowPx("obLow", oc.l)); rows.push(rowPx("obClose", oc.c));
      if (sm && sm.dispI != null) rows.push({ k: "dispCandle", v: Math.round(sm.dispMult * 10) / 10, f: "x", i: sm.dispI, vars: { body: body(candles[sm.dispI]) } });
      rows.push(rowPx("bosLevel", ob.bosLevel));
      rows.push(rowPx(ob.kind === "bull" ? "obInvalidBelow" : "obInvalidAbove", ob.kind === "bull" ? ob.bottom : ob.top));
      var ost = st0 || (invAt != null ? "invalid" : mitAt != null ? "mitigated" : "fresh");
      if (ost === "invalid") rows.push({ k: "stInvalid", v: candles[invAt].t, f: "time", i: invAt });
      else if (ost === "mitigated") rows.push({ k: "stMitigated", v: candles[mitAt].t, f: "time", i: mitAt });
      else rows.push({ k: "stFresh", v: null, f: "none" });
      for (i = ob.i; i <= ob.bosI; i++) hl.push(i);
      notes = [ob.kind === "bull" ? "obRuleUp" : "obRuleDown", "obDisp"];
      if (ost === "invalid") notes.push("obToBrk");
      return withConf({ kind: "ob", dir: ob.kind === "bull" ? "up" : "down", rows: rows, hl: hl, lesson: LESSON.ob, notes: notes,
        values: { ob: cnd(candles, ob.i), bosI: ob.bosI, bosLevel: num(ob.bosLevel), top: num(ob.top), bottom: num(ob.bottom), status: ost,
          dispI: sm ? sm.dispI : null, dispMult: sm ? sm.dispMult : null } }, candles, sm ? sm.confirmedAt : ob.bosI);
    }
    if (k === "brk") {
      var b = eventFor(candles, e, "brk", src) || src, ob2 = engine(candles, e).byId[b.fromOb];
      var bst = SMC.statusAt(b, e).status;
      var bc2 = candles[b.i];
      rows.push(rowPx("zoneHigh", b.top)); rows.push(rowPx("zoneLow", b.bottom));
      rows.push({ k: "obWas", v: ob2 ? ob2.dir : null, f: "dir" });
      rows.push({ k: "obInvalidAt", v: candles[b.obInvalidAt].t, f: "time", i: b.obInvalidAt });
      rows.push(rowPx("obInvalidClose", candles[b.obInvalidAt].c));
      rows.push({ k: "brkBreak", v: b.breakKind + " " + (b.dir === "up" ? "↑" : "↓"), f: "txt" });
      rows.push(rowPx("bosLevel", b.breakLevel));
      if (bst === "invalid") rows.push({ k: "stInvalid", v: candles[b.invalidAt].t, f: "time", i: b.invalidAt });
      else if (bst === "mitigated") rows.push({ k: "stRetest", v: candles[b.mitigatedAt].t, f: "time", i: b.mitigatedAt });
      else rows.push({ k: "stFresh", v: null, f: "none" });
      hl = [b.i, b.obInvalidAt, b.breakI].filter(function (x, n, a) { return a.indexOf(x) === n; }).sort(function (x, y) { return x - y; });
      notes = [b.dir === "up" ? "brkRuleUp" : "brkRuleDown"];
      return withConf({ kind: "brk", dir: b.dir, rows: rows, hl: hl, lesson: LESSON.brk, notes: notes,
        values: { ob: cnd(candles, b.i), top: b.top, bottom: b.bottom, obInvalidAt: b.obInvalidAt, breakI: b.breakI, breakLevel: b.breakLevel, status: bst } }, candles, b.confirmedAt);
    }
    if (k === "liq") {
      var v = src;
      if (v.kind === "SWP") {
        var sc2 = candles[v.i];
        rows.push(rowPx(v.dir === "down" ? "liqHigh" : "liqLow", v.level));
        rows.push({ k: "swingAt", v: candles[v.swingI].t, f: "time", i: v.swingI });
        if (v.eq) rows.push({ k: "eqLevel", v: v.eq.split(":")[0], f: "txt" });
        rows.push(rowPx(v.dir === "down" ? "wickHigh" : "wickLow", v.wick));
        rows.push(rowPx("sweepClose", sc2.c));
        rows.push({ k: "breakAt", v: sc2.t, f: "time", i: v.i });
        hl = [v.swingI, v.i];
        notes = [v.dir === "down" ? "swpRuleHigh" : "swpRuleLow", "swpNoSignal"];
        return withConf({ kind: "swp", dir: v.dir, rows: rows, hl: hl, lesson: LESSON.liq, notes: notes,
          values: { level: v.level, wick: v.wick, close: num(sc2.c), i: v.i, swingI: v.swingI } }, candles, v.confirmedAt);
      }
      var stq = v.sweptAt != null && v.sweptAt <= e ? "swept" : v.takenAt != null && v.takenAt <= e ? "taken" : "open";
      rows.push(rowPx(v.kind === "EQH" ? "eqA_H" : "eqA_L", v.pa));
      rows.push(rowPx(v.kind === "EQH" ? "eqB_H" : "eqB_L", v.pb));
      rows.push(rowPx("eqDiff", Math.abs(v.pa - v.pb)));
      rows.push({ k: v.tolMode === "atr" ? "eqTolAtr" : "eqTolPct", v: v.tol, f: "px" });
      rows.push(rowPx("eqLevel2", v.level));
      if (stq === "swept") rows.push({ k: "stSwept", v: candles[v.sweptAt].t, f: "time", i: v.sweptAt });
      else if (stq === "taken") rows.push({ k: "stTaken", v: candles[v.takenAt].t, f: "time", i: v.takenAt });
      else rows.push({ k: "stOpen", v: null, f: "none" });
      hl = [v.a, v.b];
      notes = [v.kind === "EQH" ? "eqhRule" : "eqlRule"];
      return withConf({ kind: v.kind.toLowerCase(), dir: v.kind === "EQH" ? "up" : "down", rows: rows, hl: hl, lesson: LESSON.liq, notes: notes,
        values: { a: v.a, b: v.b, pa: v.pa, pb: v.pb, level: v.level, tol: v.tol, status: stq } }, candles, v.confirmedAt);
    }
    if (k === "idm") {
      var d = src, ic = candles[d.i];
      rows.push(rowPx(d.dir === "up" ? "idmLow" : "idmHigh", d.level));
      rows.push({ k: "swingAt", v: candles[d.swingI].t, f: "time", i: d.swingI });
      rows.push(rowPx(d.dir === "up" ? "wickLow" : "wickHigh", d.wick));
      rows.push({ k: "idmZone", v: d.zoneKind + " " + (d.dir === "up" ? "↑" : "↓"), f: "txt" });
      rows.push(rowPx("zoneHigh", d.zoneTop)); rows.push(rowPx("zoneLow", d.zoneBottom));
      rows.push({ k: "idmReach", v: !!d.reachedZone, f: "yesno" });
      hl = [d.swingI, d.i];
      notes = ["idmRule"];
      return withConf({ kind: "idm", dir: d.dir, rows: rows, hl: hl, lesson: LESSON.idm, notes: notes,
        values: { level: d.level, wick: d.wick, i: d.i, swingI: d.swingI, zoneTop: d.zoneTop, zoneBottom: d.zoneBottom, close: num(ic.c) } }, candles, d.confirmedAt);
    }
    if (k === "pd") {
      var p = src.hi != null ? src : premiumDiscount(candles, e);
      if (!p) return null;
      rows.push(rowPx("pdHigh", p.hi)); rows.push(rowPx("pdLow", p.lo)); rows.push(rowPx("pdEq", p.eq));
      rows.push(rowPx("pdClose", p.close));
      rows.push({ k: "pdPos", v: Math.round(p.pos * 10) / 10, f: "pct" });
      rows.push({ k: "pdZone", v: p.zone, f: "zone" });
      rows.push({ k: "pdOte", v: p.ote[0], f: "range", v2: p.ote[1] });
      hl = [p.hiI, p.loI].sort(function (x, y) { return x - y; });
      notes = ["pdRule", "pdOteNote"];
      return withConf({ kind: "pd", dir: p.dir, rows: rows, hl: hl, lesson: LESSON.pd, notes: notes,
        values: { hi: p.hi, lo: p.lo, eq: p.eq, pos: p.pos, zone: p.zone, ote: p.ote.slice(), close: p.close } }, candles, p.confirmedAt);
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
    var an = structure(candles, e);
    var shown = lastSwings(an), hs = shown.highs, ls = shown.lows;
    var lastBreak = an.breaks.length ? an.breaks[an.breaks.length - 1] : null;
    var zs = zones(candles, e, { fvg: true, ob: true, brk: true, sd: true, density: "normal", price: price });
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
      asOf: e, price: price, trend: swingTrend(hs, ls), breakTrend: an.trend,
      highs: hs.map(function (s) { return { i: s.i, price: s.price, label: s.ref ? s.label : "" }; }),
      lows: ls.map(function (s) { return { i: s.i, price: s.price, label: s.ref ? s.label : "" }; }),
      lastBreak: lastBreak ? { type: lastBreak.type, dir: lastBreak.dir, level: lastBreak.level, i: lastBreak.i, t: candles[lastBreak.i].t } : null,
      above: zinfo(above), below: zinfo(below), long: long, short: short,
      pd: (function () { var p = premiumDiscount(candles, e); return p ? { hi: p.hi, lo: p.lo, eq: p.eq, pos: Math.round(p.pos * 10) / 10, zone: p.zone, ote: p.ote } : null; })(),
      liq: openLiquidity(candles, e)
    };
  }

  /** Step-by-step explain mode: the layers in teaching order with how many items each shows. */
  var STEPS = ["swings", "struct", "liq", "fvg", "ob", "pd", "sd"];
  function steps(candles, asOf) {
    var e = end(candles, asOf);
    var an = structure(candles, e);
    var zs = zones(candles, e, { fvg: true, ob: true, brk: true, sd: true, density: "normal" });
    var cnt = function (t) { return zs.filter(function (z) { return z.type === t; }).length; };
    var liqN = liquidity(candles, e, { density: "normal" }).length;
    var pd = premiumDiscount(candles, e);
    return STEPS.map(function (s) {
      var n = s === "swings" ? an.swings.length : s === "struct" ? an.breaks.length : s === "liq" ? liqN : s === "ob" ? cnt("ob") + cnt("brk") : s === "pd" ? (pd ? 1 : 0) : cnt(s);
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
    if (z.type === "brk") return "BRK " + a;
    if (z.type === "liq") return z.sub || "LIQ";
    if (z.type === "idm") return "IDM";
    if (z.type === "pd") return "P/D";
    return (z.src && z.src.type ? z.src.type : "S&D") + " " + a;
  }
  function colorOf(z) {
    if (z.type === "sd") return z.dir === "up" ? COLORS.demand : COLORS.supply;
    return COLORS[z.type] || COLORS.label;
  }
  function rgbOf(col) { return RGB[col] || "201,207,203";
  }

  var api = {
    COLORS: COLORS, RGB: RGB, LESSON: LESSON, DENSITY: DENSITY, STEPS: STEPS, smc: SMC, engine: engine, snapshot: snap,
    structure: structure, lastSwings: lastSwings, swingTrend: swingTrend, SHOW_SWINGS: SHOW_SWINGS, liquidity: liquidity, mergeLiquidity: mergeLiquidity, liqTolerance: liqTolerance, openLiquidity: openLiquidity, inducements: inducements, premiumDiscount: premiumDiscount, rgbOf: rgbOf,
    fvgState: fvgState, allFvgs: allFvgs, items: items, merge: merge, zones: zones, rawCounts: rawCounts,
    breaks: breaks, swingsBefore: swingsBefore, explain: explain, read: read, steps: steps,
    layoutLabels: layoutLabels, shortLabel: shortLabel, colorOf: colorOf, learnMath: LM
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseChartRead = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
