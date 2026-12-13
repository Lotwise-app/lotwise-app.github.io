/**
 * Pure helpers for Learn overlay: swings, structure (BOS/CHoCH), FVGs.
 * Candle shape: { t, o, h, l, c }. All scans honor lastInclusive / asOf
 * and MUST NOT read candles after that index (Replay safety).
 */
(function (root) {
  "use strict";

  function clampAsOf(candles, asOf) {
    if (!candles || !candles.length) return -1;
    if (asOf == null || asOf === undefined) return candles.length - 1;
    var n = Math.floor(Number(asOf));
    if (!isFinite(n)) return candles.length - 1;
    if (n < 0) return -1;
    return Math.min(n, candles.length - 1);
  }

  function sliceTo(candles, asOf) {
    var end = clampAsOf(candles, asOf);
    if (end < 0) return [];
    return candles.slice(0, end + 1);
  }

  /** Swing high: High strictly higher than Highs of n (default 2, 2–5) left AND n right. */
  function isSwingHigh(candles, i, n) {
    var w = n == null ? 2 : Math.max(1, Math.min(5, Math.floor(n)));
    if (!candles || i < w || i > candles.length - 1 - w) return false;
    var h = Number(candles[i].h);
    if (!isFinite(h)) return false;
    for (var k = 1; k <= w; k++) {
      if (!(h > Number(candles[i - k].h))) return false;
      if (!(h > Number(candles[i + k].h))) return false;
    }
    return true;
  }

  /** Swing low: Low strictly lower than Lows of n (default 2, 2–5) left AND n right. */
  function isSwingLow(candles, i, n) {
    var w = n == null ? 2 : Math.max(1, Math.min(5, Math.floor(n)));
    if (!candles || i < w || i > candles.length - 1 - w) return false;
    var l = Number(candles[i].l);
    if (!isFinite(l)) return false;
    for (var k = 1; k <= w; k++) {
      if (!(l < Number(candles[i - k].l))) return false;
      if (!(l < Number(candles[i + k].l))) return false;
    }
    return true;
  }

  /**
   * Find confirmed swings up to lastInclusive (needs +2 bars after pivot).
   * Returns [{ i, type: 'high'|'low', price }…] sorted by index.
   */
  function findSwings(candles, lastInclusive) {
    var end = clampAsOf(candles, lastInclusive);
    var out = [];
    if (end < 4) return out;
    // Pivot i is confirmed only when i+2 <= end
    var maxPivot = end - 2;
    for (var i = 2; i <= maxPivot; i++) {
      if (isSwingHigh(candles, i)) {
        out.push({ i: i, type: "high", price: Number(candles[i].h) });
      }
      if (isSwingLow(candles, i)) {
        out.push({ i: i, type: "low", price: Number(candles[i].l) });
      }
    }
    out.sort(function (a, b) { return a.i - b.i || (a.type < b.type ? -1 : 1); });
    return out;
  }

  /**
   * Label successive highs/lows as HH/HL/LH/LL relative to previous same-type swing.
   */
  function labelSwings(swings) {
    var lastH = null, lastL = null;
    return (swings || []).map(function (s) {
      var label = null;
      var ref = false;
      if (s.type === "high") {
        ref = lastH != null;
        if (lastH == null) label = "HH";
        else label = s.price > lastH.price ? "HH" : "LH";
        lastH = s;
      } else if (s.type === "low") {
        ref = lastL != null;
        if (lastL == null) label = "HL";
        else label = s.price > lastL.price ? "HL" : "LL";
        lastL = s;
      }
      // ref=false: first swing of its type has nothing to compare with –
      // charts should not print its label (it would be a guess).
      return { i: s.i, type: s.type, price: s.price, label: label, ref: ref };
    });
  }

  /**
   * Infer trend from labeled swings: uptrend=HH+HL, downtrend=LH+LL, else sideways.
   * Uses the latest pair of consecutive labeled highs and lows when available.
   */
  function inferTrend(labeled) {
    if (!labeled || !labeled.length) return "sideways";
    var highs = labeled.filter(function (s) { return s.type === "high"; });
    var lows = labeled.filter(function (s) { return s.type === "low"; });
    if (highs.length < 2 || lows.length < 2) return "sideways";
    var h1 = highs[highs.length - 2], h2 = highs[highs.length - 1];
    var l1 = lows[lows.length - 2], l2 = lows[lows.length - 1];
    var hh = h2.price > h1.price;
    var hl = l2.price > l1.price;
    var lh = h2.price < h1.price;
    var ll = l2.price < l1.price;
    if (hh && hl) return "up";
    if (lh && ll) return "down";
    return "sideways";
  }

  /**
   * Wick beyond level but close not beyond → wick-only (NOT BOS).
   * dir: 'up' means break above level; 'down' below.
   */
  function isWickOnlyBreak(candle, level, dir) {
    if (!candle || level == null || !isFinite(Number(level))) return false;
    var lv = Number(level);
    var h = Number(candle.h), l = Number(candle.l), c = Number(candle.c);
    if (dir === "up") {
      return h > lv && !(c > lv);
    }
    if (dir === "down") {
      return l < lv && !(c < lv);
    }
    return false;
  }

  /**
   * Scan for BOS / CHoCH using candle CLOSE beyond the relevant swing.
   * Returns events: { type:'BOS'|'CHoCH', dir:'up'|'down', i, level, swingI, trendBefore }
   */
  function findStructureBreaks(candles, lastInclusive) {
    var end = clampAsOf(candles, lastInclusive);
    var events = [];
    if (end < 4) return events;

    var swings = findSwings(candles, end);
    if (!swings.length) return events;

    var labeled = labelSwings(swings);
    var lastSwingHigh = null;
    var lastSwingLow = null;
    var lastHL = null; // last real higher low (has a reference low)
    var lastLH = null; // last real lower high
    var trend = "sideways";
    var swingIdx = 0;
    // Each swing level can be broken only once (no repeated BOS on every
    // following close beyond the same level).
    var used = {};
    var lastBreakI = -1;

    function refreshLabelsUpTo(barI) {
      var changed = false;
      while (swingIdx < labeled.length && labeled[swingIdx].i <= barI) {
        var s = labeled[swingIdx];
        if (s.type === "high") {
          lastSwingHigh = s;
          if (s.label === "LH" && s.ref) lastLH = s;
        } else {
          lastSwingLow = s;
          if (s.label === "HL" && s.ref) lastHL = s;
        }
        swingIdx += 1;
        changed = true;
      }
      // After a break, only swings formed after it may change the trend read
      if (changed && labeled[swingIdx - 1].i > lastBreakI) {
        var known = labeled.filter(function (x) { return x.i <= barI; });
        var t = inferTrend(known);
        // Keep a trend set by a break until swings clearly say otherwise
        if (t !== "sideways") trend = t;
      }
    }

    function free(s) { return s && !used[s.type + s.i]; }
    function emit(type, dir, i, s, before) {
      used[s.type + s.i] = true;
      lastBreakI = i;
      events.push({ type: type, dir: dir, i: i, level: s.price, swingI: s.i, trendBefore: before });
    }

    for (var i = 4; i <= end; i++) {
      // Swings confirmed at bar i include pivots up to i-2
      refreshLabelsUpTo(i - 2);
      var close = Number(candles[i].c);
      if (!isFinite(close)) continue;

      if (trend === "up") {
        if (free(lastSwingHigh) && close > lastSwingHigh.price) {
          emit("BOS", "up", i, lastSwingHigh, trend);
        } else if (free(lastHL) && close < lastHL.price) {
          emit("CHoCH", "down", i, lastHL, trend);
          trend = "down";
        } else if (!lastHL && free(lastSwingLow) && close < lastSwingLow.price) {
          emit("CHoCH", "down", i, lastSwingLow, trend);
          trend = "down";
        }
      } else if (trend === "down") {
        if (free(lastSwingLow) && close < lastSwingLow.price) {
          emit("BOS", "down", i, lastSwingLow, trend);
        } else if (free(lastLH) && close > lastLH.price) {
          emit("CHoCH", "up", i, lastLH, trend);
          trend = "up";
        } else if (!lastLH && free(lastSwingHigh) && close > lastSwingHigh.price) {
          emit("CHoCH", "up", i, lastSwingHigh, trend);
          trend = "up";
        }
      } else {
        // Sideways / unset: a close beyond the last swing seeds structure as BOS
        if (free(lastSwingHigh) && close > lastSwingHigh.price) {
          emit("BOS", "up", i, lastSwingHigh, trend);
          trend = "up";
        } else if (free(lastSwingLow) && close < lastSwingLow.price) {
          emit("BOS", "down", i, lastSwingLow, trend);
          trend = "down";
        }
      }
    }
    return events;
  }

  /**
   * FVG at c1 index i (needs i+2). Returns null or
   * { i, kind:'bull'|'bear', top, bottom, c1, c2, c3 }.
   */
  function fvgAt(candles, i) {
    if (!candles || i < 0 || i + 2 >= candles.length) return null;
    var c1 = candles[i], c2 = candles[i + 1], c3 = candles[i + 2];
    var h1 = Number(c1.h), l1 = Number(c1.l);
    var h3 = Number(c3.h), l3 = Number(c3.l);
    if (![h1, l1, h3, l3].every(isFinite)) return null;
    // Bull FVG: High(c1) < Low(c3); zone High(c1) → Low(c3)
    if (h1 < l3) {
      return {
        i: i,
        kind: "bull",
        bottom: h1,
        top: l3,
        c1: i,
        c2: i + 1,
        c3: i + 2
      };
    }
    // Bear FVG: Low(c1) > High(c3); zone High(c3) → Low(c1)
    if (l1 > h3) {
      return {
        i: i,
        kind: "bear",
        bottom: h3,
        top: l1,
        c1: i,
        c2: i + 1,
        c3: i + 2
      };
    }
    return null;
  }

  /**
   * Filled = price has traded through the whole gap after candle 3 (through asOf), possibly over several candles:
   * bull gap → a later Low ≤ bottom, bear gap → a later High ≥ top (v3.7.0 rule, same as smc.js; partial fills in %).
   */
  function isFvgFilled(candles, fvg, asOf) {
    return fvgFillIndex(candles, fvg, asOf) != null;
  }

  /**
   * Open (unfilled) FVGs up to asOf, newest first, max 10.
   */
  function findOpenFvgs(candles, asOf, maxOpen) {
    var end = clampAsOf(candles, asOf);
    var cap = maxOpen == null ? 10 : Math.max(0, Math.floor(Number(maxOpen)) || 0);
    var open = [];
    if (end < 2) return open;
    // c1 can be at most end-2 so c3 exists
    for (var i = end - 2; i >= 0; i--) {
      var f = fvgAt(candles, i);
      if (!f) continue;
      // Only count FVGs whose c3 is within asOf
      if (f.c3 > end) continue;
      if (isFvgFilled(candles, f, end)) continue;
      open.push(f);
      if (open.length >= cap) break;
    }
    return open;
  }

  function isBullCandle(c) {
    return c && isFinite(Number(c.c)) && isFinite(Number(c.o)) && Number(c.c) >= Number(c.o);
  }
  function isBearCandle(c) {
    return c && isFinite(Number(c.c)) && isFinite(Number(c.o)) && Number(c.c) < Number(c.o);
  }

  /**
   * Order Block: last opposite-color candle before a displacement that leads to BOS.
   * Bull OB = last bearish candle before bullish impulse + BOS up.
   * Bear OB = last bullish candle before bearish impulse + BOS down.
   * Zone = High–Low of that candle. Invalid when a later Close trades beyond the zone
   * (bull: Close < Low; bear: Close > High). asOf-safe; deduped by origin index.
   */
  function findOrderBlocks(candles, lastInclusive, maxKeep) {
    var end = clampAsOf(candles, lastInclusive);
    var cap = maxKeep == null ? 10 : Math.max(0, Math.floor(Number(maxKeep)) || 0);
    var out = [];
    if (end < 6) return out;

    var breaks = findStructureBreaks(candles, end);
    // any structure break (BOS or CHoCH) after a displacement can leave an OB
    var bos = breaks;
    var seen = {};

    for (var bi = 0; bi < bos.length; bi++) {
      var ev = bos[bi];
      if (ev.i > end) continue;
      var kind = ev.dir === "up" ? "bull" : "bear";
      // Walk back from BOS bar to find start of same-direction impulse, then last opposite candle.
      var j = ev.i - 1;
      while (j >= 1) {
        var cj = candles[j];
        if (kind === "bull") {
          if (isBullCandle(cj)) { j -= 1; continue; }
          break;
        }
        if (isBearCandle(cj)) { j -= 1; continue; }
        break;
      }
      // j is first non-impulse (opposite or doji-ish). Prefer a true opposite candle.
      var obI = -1;
      for (var k = j; k >= 0 && k >= j - 3; k--) {
        if (kind === "bull" && isBearCandle(candles[k])) { obI = k; break; }
        if (kind === "bear" && isBullCandle(candles[k])) { obI = k; break; }
      }
      if (obI < 0) continue;
      if (seen[obI]) continue;
      seen[obI] = true;

      var ob = candles[obI];
      var top = Number(ob.h);
      var bottom = Number(ob.l);
      var bodyTop = Math.max(Number(ob.o), Number(ob.c));
      var bodyBottom = Math.min(Number(ob.o), Number(ob.c));
      if (![top, bottom, bodyTop, bodyBottom].every(isFinite)) continue;

      var valid = true;
      var invalidAt = null;
      for (var x = ev.i + 1; x <= end; x++) {
        var cl = Number(candles[x].c);
        if (!isFinite(cl)) continue;
        if (kind === "bull" && cl < bottom) { valid = false; invalidAt = x; break; }
        if (kind === "bear" && cl > top) { valid = false; invalidAt = x; break; }
      }

      var mitigatedAt = null;
      for (var mx = ev.i + 1; mx <= end; mx++) {
        if (kind === "bull" && Number(candles[mx].l) <= top) { mitigatedAt = mx; break; }
        if (kind === "bear" && Number(candles[mx].h) >= bottom) { mitigatedAt = mx; break; }
      }
      out.push({
        mitigatedAt: mitigatedAt,
        i: obI,
        kind: kind,
        top: top,
        bottom: bottom,
        bodyTop: bodyTop,
        bodyBottom: bodyBottom,
        bosI: ev.i,
        bosLevel: ev.level,
        valid: valid,
        invalidAt: invalidAt
      });
    }

    // Newest first, keep valid preferentially, then cap
    out.sort(function (a, b) { return b.i - a.i; });
    var kept = [];
    for (var n = 0; n < out.length; n++) {
      if (!out[n].valid) continue;
      kept.push(out[n]);
      if (kept.length >= cap) break;
    }
    // If fewer than cap valid, still expose recent invalid for tests via analyze.orderBlocksAll
    return kept;
  }

  function findOrderBlocksAll(candles, lastInclusive) {
    var end = clampAsOf(candles, lastInclusive);
    if (end < 6) return [];
    // Re-run without filtering invalid for callers that need history
    var breaks = findStructureBreaks(candles, end);
    // any structure break (BOS or CHoCH) after a displacement can leave an OB
    var bos = breaks;
    var seen = {};
    var out = [];
    for (var bi = 0; bi < bos.length; bi++) {
      var ev = bos[bi];
      if (ev.i > end) continue;
      var kind = ev.dir === "up" ? "bull" : "bear";
      var j = ev.i - 1;
      while (j >= 1) {
        var cj = candles[j];
        if (kind === "bull") {
          if (isBullCandle(cj)) { j -= 1; continue; }
          break;
        }
        if (isBearCandle(cj)) { j -= 1; continue; }
        break;
      }
      var obI = -1;
      for (var k = j; k >= 0 && k >= j - 3; k--) {
        if (kind === "bull" && isBearCandle(candles[k])) { obI = k; break; }
        if (kind === "bear" && isBullCandle(candles[k])) { obI = k; break; }
      }
      if (obI < 0 || seen[obI]) continue;
      seen[obI] = true;
      var ob = candles[obI];
      var top = Number(ob.h), bottom = Number(ob.l);
      var bodyTop = Math.max(Number(ob.o), Number(ob.c));
      var bodyBottom = Math.min(Number(ob.o), Number(ob.c));
      var valid = true, invalidAt = null;
      for (var x = ev.i + 1; x <= end; x++) {
        var cl = Number(candles[x].c);
        if (!isFinite(cl)) continue;
        if (kind === "bull" && cl < bottom) { valid = false; invalidAt = x; break; }
        if (kind === "bear" && cl > top) { valid = false; invalidAt = x; break; }
      }
      var mitAt = null;
      for (var my = ev.i + 1; my <= end; my++) {
        if (kind === "bull" && Number(candles[my].l) <= top) { mitAt = my; break; }
        if (kind === "bear" && Number(candles[my].h) >= bottom) { mitAt = my; break; }
      }
      out.push({
        mitigatedAt: mitAt,
        i: obI, kind: kind, top: top, bottom: bottom,
        bodyTop: bodyTop, bodyBottom: bodyBottom,
        bosI: ev.i, bosLevel: ev.level, valid: valid, invalidAt: invalidAt
      });
    }
    out.sort(function (a, b) { return b.i - a.i; });
    return out;
  }


  /**
   * Liquidity sweep: a later candle trades through a confirmed swing level
   * (or equal highs/lows) with its wick but CLOSES back inside.
   * Bull sweep (dir 'up'): Low < swing low level, Close > level.
   * Bear sweep (dir 'down'): High > swing high level, Close < level.
   * A level is used once; a close beyond it ends it (that is a break, not a sweep).
   * tol: relative tolerance for "equal" lows/highs (default 0.001 = 0.1 %).
   * Returns [{ i, dir, level, swingI, equal }]. asOf-safe.
   */
  function findSweeps(candles, lastInclusive, tol) {
    var end = clampAsOf(candles, lastInclusive);
    var out = [];
    if (end < 5) return out;
    var tolerance = tol == null ? 0.001 : Number(tol);
    var swings = findSwings(candles, end);
    swings.forEach(function (s, si) {
      // equal level: an earlier swing of the same type within tolerance
      var equal = false;
      var level = s.price;
      for (var k = si - 1; k >= 0; k--) {
        var p = swings[k];
        if (p.type !== s.type) continue;
        if (Math.abs(p.price - s.price) <= Math.abs(s.price) * tolerance) {
          equal = true;
          level = s.type === "low" ? Math.min(p.price, s.price) : Math.max(p.price, s.price);
        }
        break;
      }
      // first bar that may sweep: after confirmation (pivot + 2)
      for (var j = s.i + 3; j <= end; j++) {
        var c = candles[j];
        var h = Number(c.h), l = Number(c.l), cl = Number(c.c);
        if (s.type === "low") {
          if (cl < level) break; // closed below → broken, not swept
          if (l < level && cl > level) { out.push({ i: j, dir: "up", level: level, swingI: s.i, equal: equal }); break; }
        } else {
          if (cl > level) break;
          if (h > level && cl < level) { out.push({ i: j, dir: "down", level: level, swingI: s.i, equal: equal }); break; }
        }
      }
    });
    out.sort(function (a, b) { return a.i - b.i; });
    return out;
  }

  // ── Candle patterns (definitions used by Learn stage 2.3) ──
  function parts(c) {
    var o = Number(c.o), h = Number(c.h), l = Number(c.l), cl = Number(c.c);
    var range = h - l;
    var body = Math.abs(cl - o);
    return { o: o, h: h, l: l, c: cl, range: range, body: body,
      upper: h - Math.max(o, cl), lower: Math.min(o, cl) - l };
  }
  /** Doji: body at most 10 % of the range. */
  function isDoji(c) {
    if (!c) return false;
    var p = parts(c);
    return p.range > 0 && p.body <= p.range * 0.1;
  }
  /**
   * Pin bar: small body (≤ 1/3 of range), one wick ≥ 2× body and ≥ 60 % of range,
   * other wick ≤ 25 % of range. Returns 'bull' (long lower wick), 'bear' or null.
   */
  function pinBar(c) {
    if (!c) return null;
    var p = parts(c);
    if (!(p.range > 0) || p.body > p.range / 3) return null;
    if (p.lower >= 2 * p.body && p.lower >= p.range * 0.6 && p.upper <= p.range * 0.25) return "bull";
    if (p.upper >= 2 * p.body && p.upper >= p.range * 0.6 && p.lower <= p.range * 0.25) return "bear";
    return null;
  }
  /**
   * Engulfing: body of cur fully covers body of prev, opposite colours.
   * Returns 'bull' | 'bear' | null.
   */
  function engulfing(prev, cur) {
    if (!prev || !cur) return null;
    var a = parts(prev), b = parts(cur);
    if (!(b.body > a.body)) return null;
    if (a.c < a.o && b.c > b.o && b.o <= a.c && b.c >= a.o) return "bull";
    if (a.c > a.o && b.c < b.o && b.o >= a.c && b.c <= a.o) return "bear";
    return null;
  }
  /** Inside bar: High and Low of cur strictly inside the previous candle. */
  function isInsideBar(prev, cur) {
    if (!prev || !cur) return false;
    return Number(cur.h) < Number(prev.h) && Number(cur.l) > Number(prev.l);
  }
  /** All pattern names found ending at index i. */
  function candlePatternsAt(candles, i) {
    var out = [];
    var c = candles[i], p = i > 0 ? candles[i - 1] : null;
    if (!c) return out;
    var e = engulfing(p, c);
    if (e) out.push(e === "bull" ? "bullEngulfing" : "bearEngulfing");
    var pb = pinBar(c);
    if (pb) out.push(pb === "bull" ? "bullPin" : "bearPin");
    if (isDoji(c)) out.push("doji");
    if (isInsideBar(p, c)) out.push("insideBar");
    return out;
  }

  /** Index of the bar at which the FVG became fully filled (cumulative), or null (asOf-safe). */
  function fvgFillIndex(candles, fvg, asOf) {
    if (!fvg || !candles) return null;
    var end = clampAsOf(candles, asOf);
    var bull = fvg.kind ? fvg.kind === "bull" : fvg.dir === "up";
    for (var i = fvg.c3 + 1; i <= end; i++) {
      if (bull ? Number(candles[i].l) <= Number(fvg.bottom) : Number(candles[i].h) >= Number(fvg.top)) return i;
    }
    return null;
  }

  // ── Supply & demand zones (v3.3.0 knowledge lesson + Replay drawing exercise) ──
  // A reading, not a fact: the detector only applies the textbook geometry
  // leg-in → base (1–maxBase small-body candles) → strong leg-out.

  /** 'base' when the body is at most half of the range, otherwise 'up' / 'down' (leg candle). */
  function sdKind(c) {
    var p = parts(c);
    if (!(p.range > 0) || !isFinite(p.body)) return "base";
    if (p.body <= p.range * 0.5) return "base";
    return p.c > p.o ? "up" : "down";
  }

  /**
   * Zones up to lastInclusive. opts: { maxBase: 3, minDeparture: 2, maxLegOut: 5 }.
   * Demand (leg-out up): top = highest base body, bottom = lowest wick of the base and the first leg-out candle.
   * Supply mirrored. Departure = leg-out extreme beyond the proximal line ≥ minDeparture × zone height.
   * Returns [{ kind, type: DBR|RBR|RBD|DBD, legIn, baseStart, baseEnd, legOutStart, legOutEnd, top, bottom,
   *            fvg, bos, touches, firstTouch, broken, brokenAt, fresh, status }] ordered by baseStart.
   */
  function findSupplyDemandZones(candles, lastInclusive, opts) {
    var o = opts || {};
    var maxBase = o.maxBase == null ? 3 : o.maxBase;
    var minDep = o.minDeparture == null ? 2 : o.minDeparture;
    var maxLeg = o.maxLegOut == null ? 5 : o.maxLegOut;
    var end = clampAsOf(candles, lastInclusive);
    var out = [];
    if (end < 2) return out;
    var kinds = [];
    for (var k = 0; k <= end; k++) kinds.push(sdKind(candles[k]));
    var swings = findSwings(candles, end);
    for (var s = 1; s <= end; s++) {
      if (kinds[s] !== "base" || kinds[s - 1] === "base") continue;
      var n = 0;
      while (s + n <= end && kinds[s + n] === "base") n += 1;
      var lo = s + n;
      if (lo > end || n > maxBase) continue;
      var dir = kinds[lo];
      var le = lo;
      while (le + 1 <= end && kinds[le + 1] === dir && le + 1 - lo < maxLeg) le += 1;
      var demand = dir === "up";
      var top = -Infinity, bottom = Infinity, i;
      for (i = s; i < lo; i++) {
        var p = parts(candles[i]);
        if (demand) { top = Math.max(top, Math.max(p.o, p.c)); bottom = Math.min(bottom, p.l); }
        else { bottom = Math.min(bottom, Math.min(p.o, p.c)); top = Math.max(top, p.h); }
      }
      if (demand) bottom = Math.min(bottom, Number(candles[lo].l));
      else top = Math.max(top, Number(candles[lo].h));
      var height = top - bottom;
      if (!(height > 0)) continue;
      var ext = demand ? -Infinity : Infinity;
      for (i = lo; i <= le; i++) ext = demand ? Math.max(ext, Number(candles[i].h)) : Math.min(ext, Number(candles[i].l));
      var departure = demand ? ext - top : bottom - ext;
      if (!(departure >= minDep * height)) continue;
      var fvg = false;
      for (i = lo - 1; i <= le - 2; i++) {
        var f = fvgAt(candles, i);
        if (f && f.c3 <= end && f.kind === (demand ? "bull" : "bear")) { fvg = true; break; }
      }
      var ref = null;
      for (var w = swings.length - 1; w >= 0; w--) {
        var sw = swings[w];
        if (sw.i < s && sw.i + 2 <= le && sw.type === (demand ? "high" : "low")) { ref = sw; break; }
      }
      var bos = false;
      if (ref) {
        for (i = lo; i <= le; i++) {
          var cl = Number(candles[i].c);
          if (demand ? cl > ref.price : cl < ref.price) { bos = true; break; }
        }
      }
      var touches = 0, firstTouch = null, inside = false, brokenAt = null;
      for (i = le + 1; i <= end; i++) {
        var c = candles[i];
        var hit = demand ? Number(c.l) <= top : Number(c.h) >= bottom;
        if (hit && !inside) { touches += 1; if (firstTouch === null) firstTouch = i; }
        inside = hit;
        if (demand ? Number(c.c) < bottom : Number(c.c) > top) { brokenAt = i; break; }
      }
      var legInUp = kinds[s - 1] === "up";
      var type = demand ? (legInUp ? "RBR" : "DBR") : (legInUp ? "RBD" : "DBD");
      out.push({
        kind: demand ? "demand" : "supply", type: type, legIn: s - 1, baseStart: s, baseEnd: lo - 1,
        legOutStart: lo, legOutEnd: le, top: top, bottom: bottom, height: height, departure: departure,
        fvg: fvg, bos: bos, bosLevel: ref ? ref.price : null, touches: touches, firstTouch: firstTouch,
        broken: brokenAt !== null, brokenAt: brokenAt, fresh: touches === 0 && brokenAt === null,
        status: brokenAt !== null ? "broken" : touches === 0 ? "fresh" : touches === 1 ? "tested" : "used"
      });
      s = lo - 1;
    }
    return out;
  }

  // ── v3.5.0 Supply / Demand overlay + course stage 5 (one rule for the chart overlay and the learn figures) ──
  // Base = 1–3 candles whose body is at most half their range. Displacement = a leg-out candle (one of the first
  // three after the base) whose body is at least atrMult × ATR14 and which closes beyond the proximal edge.
  // Zone = high–low of the base candles. Demand: proximal = top, distal = bottom. Supply: proximal = bottom, distal = top.
  // Status: fresh (not touched since), tested (price came back to the proximal edge), invalid (a close beyond the distal edge).

  /** Average true range of the n candles ending at index j (fewer at the start of the data). Uses only candles ≤ j. */
  function atrAt(candles, j, n) {
    var len = n || 14, sum = 0, cnt = 0;
    for (var i = Math.max(0, j - len + 1); i <= j; i++) {
      var c = candles[i], h = Number(c.h), l = Number(c.l), tr = h - l;
      if (i > 0) { var pc = Number(candles[i - 1].c); tr = Math.max(tr, Math.abs(h - pc), Math.abs(l - pc)); }
      if (isFinite(tr)) { sum += tr; cnt += 1; }
    }
    return cnt ? sum / cnt : 0;
  }

  /**
   * opts: { maxBase: 3, atrMult: 1.5, atrLen: 14, maxLegOut: 3 }.
   * Returns [{ kind, type, legIn, baseStart, baseEnd, legOutStart, legOutEnd, dispI, top, bottom, proximal, distal,
   *            atr, dispBody, touches, firstTouch, status: fresh|tested|invalid, invalidAt, t }] ordered by baseStart.
   */
  function findSDZones(candles, lastInclusive, opts) {
    var o = opts || {};
    var maxBase = o.maxBase == null ? 3 : o.maxBase;
    var mult = o.atrMult == null ? 1.5 : o.atrMult;
    var atrLen = o.atrLen == null ? 14 : o.atrLen;
    var maxLeg = o.maxLegOut == null ? 3 : o.maxLegOut;
    var end = clampAsOf(candles, lastInclusive);
    var out = [];
    if (end < 2) return out;
    var kinds = [];
    for (var k = 0; k <= end; k++) kinds.push(sdKind(candles[k]));
    for (var s = 1; s <= end; s++) {
      if (kinds[s] !== "base" || kinds[s - 1] === "base") continue;
      var n = 0;
      while (s + n <= end && kinds[s + n] === "base") n += 1;
      var lo = s + n;
      if (lo > end || n > maxBase) { s = lo; continue; }
      var top = -Infinity, bottom = Infinity, i;
      for (i = s; i < lo; i++) { top = Math.max(top, Number(candles[i].h)); bottom = Math.min(bottom, Number(candles[i].l)); }
      if (!(top > bottom)) continue;
      var atr = atrAt(candles, lo - 1, atrLen);
      var dir = null, dispI = null, dispBody = 0, le = lo - 1;
      for (i = lo; i <= Math.min(end, lo + maxLeg - 1); i++) {
        var kd = kinds[i];
        if (kd === "base") break;
        if (dir && kd !== dir) break;
        dir = kd; le = i;
        var p = parts(candles[i]);
        var beyond = dir === "up" ? p.c > top : p.c < bottom;
        if (p.body >= mult * atr && beyond) { dispI = i; dispBody = p.body; break; }
      }
      if (dispI === null || !(atr > 0)) continue;
      while (le + 1 <= end && kinds[le + 1] === dir && le + 1 - lo < 5) le += 1;
      var demand = dir === "up";
      var legInUp = kinds[s - 1] === "up";
      var type = demand ? (legInUp ? "RBR" : "DBR") : (legInUp ? "RBD" : "DBD");
      var touches = 0, firstTouch = null, inside = false, invalidAt = null;
      for (i = le + 1; i <= end; i++) {
        var c = candles[i];
        var hit = demand ? Number(c.l) <= top : Number(c.h) >= bottom;
        if (demand ? Number(c.c) < bottom : Number(c.c) > top) { invalidAt = i; break; }
        if (hit && !inside) { touches += 1; if (firstTouch === null) firstTouch = i; }
        inside = hit;
      }
      out.push({
        kind: demand ? "demand" : "supply", type: type, legIn: s - 1, baseStart: s, baseEnd: lo - 1,
        legOutStart: lo, legOutEnd: le, dispI: dispI, top: top, bottom: bottom,
        proximal: demand ? top : bottom, distal: demand ? bottom : top,
        atr: atr, dispBody: dispBody, touches: touches, firstTouch: firstTouch,
        status: invalidAt !== null ? "invalid" : touches === 0 ? "fresh" : "tested", invalidAt: invalidAt,
        t: candles[s].t != null ? candles[s].t : null
      });
      s = lo - 1;
    }
    return out;
  }

  /**
   * Plan from a zone (learning aid, the user confirms): entry at the proximal edge, stop behind the distal edge
   * + buffer, optional target. Values as numbers; the calculator recomputes them exactly.
   */
  function sdPlan(zone, buffer, target) {
    if (!zone) return null;
    var dem = zone.kind === "demand", b = Number(buffer) || 0;
    // round away binary noise (prices have at most 10 decimals here); the calculator recomputes with exact decimals
    var q = function (x) { return Math.round(x * 1e10) / 1e10; };
    var entry = zone.proximal, stop = q(dem ? zone.distal - b : zone.distal + b);
    var risk = q(Math.abs(entry - stop));
    var plan = { side: dem ? "LONG" : "SHORT", entry: entry, stop: stop, risk: risk, tp: null, rr: null };
    if (target != null && isFinite(Number(target))) {
      plan.tp = Number(target);
      plan.reward = q(Math.abs(plan.tp - entry));
      plan.rr = risk > 0 ? q(plan.reward / risk) : null;
    }
    return plan;
  }

  /**
   * Order values for the chart "Plan" button, exact in tick units: entry = proximal edge, stop = distal edge ∓ buffer,
   * buffer = bufAtr × ATR14 of the zone rounded UP to whole ticks (at least 1 tick). decimals = price decimals of the market.
   * Returns strings so the order form gets exactly these digits: { side, entry, stop, buffer }.
   */
  function sdPlanOrder(zone, decimals, bufAtr) {
    if (!zone || !isFinite(zone.proximal) || !isFinite(zone.distal)) return null;
    var dec = Math.max(0, Math.min(8, Math.floor(Number(decimals)) || 0)), scale = Math.pow(10, dec);
    var k = bufAtr == null ? 0.1 : Number(bufAtr);
    var toInt = function (x) { return Math.round(Number(x) * scale); };
    var bufTicks = Math.max(1, Math.ceil(Math.round(k * Number(zone.atr || 0) * scale * 1e6) / 1e6));
    var dem = zone.kind === "demand";
    var stopInt = dem ? toInt(zone.distal) - bufTicks : toInt(zone.distal) + bufTicks;
    var str = function (i) { var neg = i < 0, a = Math.abs(i), w = Math.floor(a / scale), f = a - w * scale;
      return (neg ? "-" : "") + w + (dec ? "." + String(f + scale).slice(1) : ""); };
    return { side: dem ? "LONG" : "SHORT", entry: str(toInt(zone.proximal)), stop: str(stopInt), buffer: str(bufTicks) };
  }

  /** Overlap of two price ranges divided by their union (0…1). */
  function rangeIou(aTop, aBottom, bTop, bBottom) {
    var t1 = Math.max(aTop, aBottom), b1 = Math.min(aTop, aBottom);
    var t2 = Math.max(bTop, bBottom), b2 = Math.min(bTop, bBottom);
    var inter = Math.min(t1, t2) - Math.max(b1, b2);
    var union = Math.max(t1, t2) - Math.min(b1, b2);
    return inter > 0 && union > 0 ? inter / union : 0;
  }

  /**
   * Compare a drawn rectangle { top, bottom, i0?, i1? } (prices, optional candle index span)
   * with detected zones. opts.tol = minimum overlap/union for a match (default 0.5).
   * Result code: match | tooWide | tooNarrow | offset | miss | noZone.
   */
  function compareZone(user, zones, opts) {
    var tol = opts && opts.tol != null ? opts.tol : 0.5;
    var list = (zones || []).filter(function (z) { return z && !z.broken; });
    if (!user || !isFinite(user.top) || !isFinite(user.bottom) || user.top === user.bottom) return { code: "invalid", zone: null, iou: 0 };
    if (!list.length) return { code: "noZone", zone: null, iou: 0 };
    var uTop = Math.max(user.top, user.bottom), uBot = Math.min(user.top, user.bottom);
    if (isFinite(user.i0) && isFinite(user.i1)) {
      var a = Math.min(user.i0, user.i1) - 3, b = Math.max(user.i0, user.i1) + 3;
      var near = list.filter(function (z) { return z.baseEnd >= a && z.baseStart <= b; });
      if (near.length) list = near;
    }
    var best = null, bestIou = -1;
    list.forEach(function (z) {
      var v = rangeIou(uTop, uBot, z.top, z.bottom);
      var d = Math.abs((uTop + uBot) / 2 - (z.top + z.bottom) / 2);
      if (v > bestIou || (v === bestIou && best && d < Math.abs((uTop + uBot) / 2 - (best.top + best.bottom) / 2))) { best = z; bestIou = v; }
    });
    var uH = uTop - uBot, zH = best.top - best.bottom;
    var code;
    if (bestIou >= tol) code = "match";
    else if (uTop >= best.top && uBot <= best.bottom && uH > 2 * zH) code = "tooWide";
    else if (best.top >= uTop && best.bottom <= uBot && uH < 0.5 * zH) code = "tooNarrow";
    else if (bestIou > 0) code = "offset";
    else code = "miss";
    return { code: code, zone: best, iou: bestIou };
  }

  /**
   * Full analysis snapshot at asOf (inclusive). Never uses future bars.
   */
  function analyze(candles, asOf) {
    var end = clampAsOf(candles, asOf);
    var view = end < 0 ? [] : candles.slice(0, end + 1);
    var swings = findSwings(view, end);
    var labeled = labelSwings(swings);
    var trend = inferTrend(labeled);
    var breaks = findStructureBreaks(view, end);
    var openFvgs = findOpenFvgs(view, end, 10);
    var orderBlocks = findOrderBlocks(view, end, 10);
    return {
      asOf: end,
      swings: labeled,
      trend: trend,
      breaks: breaks,
      openFvgs: openFvgs,
      orderBlocks: orderBlocks
    };
  }

  var api = {
    clampAsOf: clampAsOf,
    sliceTo: sliceTo,
    isSwingHigh: isSwingHigh,
    isSwingLow: isSwingLow,
    findSwings: findSwings,
    labelSwings: labelSwings,
    inferTrend: inferTrend,
    isWickOnlyBreak: isWickOnlyBreak,
    findStructureBreaks: findStructureBreaks,
    fvgAt: fvgAt,
    isFvgFilled: isFvgFilled,
    findOpenFvgs: findOpenFvgs,
    findOrderBlocks: findOrderBlocks,
    findOrderBlocksAll: findOrderBlocksAll,
    analyze: analyze,
    findSweeps: findSweeps,
    isDoji: isDoji,
    pinBar: pinBar,
    engulfing: engulfing,
    isInsideBar: isInsideBar,
    candlePatternsAt: candlePatternsAt,
    fvgFillIndex: fvgFillIndex,
    sdKind: sdKind,
    findSupplyDemandZones: findSupplyDemandZones,
    atrAt: atrAt,
    findSDZones: findSDZones,
    sdPlan: sdPlan,
    sdPlanOrder: sdPlanOrder,
    rangeIou: rangeIou,
    compareZone: compareZone
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LearnMath = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
