/**
 * Lotwise v4.1.0 – candlestick pattern detection (pure functions, browser + Node).
 *
 * Rules use numbers relative to the candle range and to ATR(14); every pattern checks the trend BEFORE it
 * (context), because the same shape gets a different name in a different place (hammer vs. hanging man).
 * A pattern at index i uses only candles ≤ i (no look-ahead): it is known on the close of candle i.
 * Patterns that need a real price gap (open beyond the previous candle) only run when opts.gaps is true –
 * crypto trades 24/7 and nearly never gaps; CFD / gold have weekend gaps.
 * Readings of a model – not signals. Method and every threshold: docs/muster_methodik.md.
 */
var LotwiseCandles = (function () {
  "use strict";

  var ATR_LEN = 14, CTX_LEN = 10, CTX_ATR = 1.0;

  function n(x) { return Number(x); }
  function P(c) {
    var o = n(c.o), h = n(c.h), l = n(c.l), cl = n(c.c), r = h - l, b = Math.abs(cl - o);
    return { o: o, h: h, l: l, c: cl, r: r, b: b, top: Math.max(o, cl), bot: Math.min(o, cl), us: h - Math.max(o, cl), ls: Math.min(o, cl) - l,
      bull: cl > o, bear: cl < o, mid: (o + cl) / 2 };
  }

  /** Wilder ATR; null until enough candles. */
  function atrSeries(cs, len) {
    len = len || ATR_LEN;
    var out = new Array(cs.length), a = null, sum = 0;
    for (var i = 0; i < cs.length; i++) {
      var h = n(cs[i].h), l = n(cs[i].l), pc = i ? n(cs[i - 1].c) : null;
      var tr = i ? Math.max(h - l, Math.abs(h - pc), Math.abs(l - pc)) : h - l;
      if (i < len) { sum += tr; out[i] = i === len - 1 ? (a = sum / len) : null; }
      else { a = (a * (len - 1) + tr) / len; out[i] = a; }
    }
    return out;
  }

  /** Trend before index s (the first candle of a pattern): close[s-1] − close[s-1-CTX_LEN] in ATR. */
  function context(cs, s, atr) {
    var e = s - 1, b0 = e - CTX_LEN;
    if (b0 < 0 || atr[e] == null || !(atr[e] > 0)) return { dir: "none", move: null };
    var mv = (n(cs[e].c) - n(cs[b0].c)) / atr[e];
    return { dir: mv >= CTX_ATR ? "up" : mv <= -CTX_ATR ? "down" : "side", move: mv };
  }

  /* Pattern table. k = number of candles; type = reversal | continuation | indecision; dir = bull | bear | null.
     ctx = required context ("down", "up", "down|side", …); gap = needs a real gap.
     test(x, a, cs, i) gets x = [P(candle i-k+1) … P(candle i)], a = ATR at i; returns values for the Why? panel or null. */
  var DEF = [];
  function def(id, k, type, dir, ctx, test, gap) { DEF.push({ id: id, k: k, type: type, dir: dir, ctx: ctx, test: test, gap: !!gap }); }

  // ---------------------------------------------------------------- single candles
  function isDoji(p, a) { return p.r > 0 && p.b <= 0.1 * p.r && p.r >= 0.3 * a; }
  function hammerShape(p, a) { return p.r >= 0.5 * a && p.b > 0 && p.ls >= 2 * p.b && p.us <= 0.1 * p.r && p.b <= 0.35 * p.r; }
  function invShape(p, a) { return p.r >= 0.5 * a && p.b > 0 && p.us >= 2 * p.b && p.ls <= 0.1 * p.r && p.b <= 0.35 * p.r; }
  function long(p, a) { return p.b >= 0.6 * p.r && p.b >= 0.8 * a; }
  function small(p, ref) { return p.b <= 0.3 * ref; }
  function vals(p) { return { bodyPct: p.r ? p.b / p.r : 0, upperPct: p.r ? p.us / p.r : 0, lowerPct: p.r ? p.ls / p.r : 0 }; }

  def("hammer", 1, "reversal", "bull", "down", function (x, a) { return hammerShape(x[0], a) ? vals(x[0]) : null; });
  def("hangingMan", 1, "reversal", "bear", "up", function (x, a) { return hammerShape(x[0], a) ? vals(x[0]) : null; });
  def("invertedHammer", 1, "reversal", "bull", "down", function (x, a) { return invShape(x[0], a) ? vals(x[0]) : null; });
  def("shootingStar", 1, "reversal", "bear", "up", function (x, a) { return invShape(x[0], a) ? vals(x[0]) : null; });
  def("dragonflyDoji", 1, "indecision", null, "any", function (x, a) { var p = x[0]; return isDoji(p, a) && p.us <= 0.1 * p.r && p.ls >= 0.6 * p.r ? vals(p) : null; });
  def("gravestoneDoji", 1, "indecision", null, "any", function (x, a) { var p = x[0]; return isDoji(p, a) && p.ls <= 0.1 * p.r && p.us >= 0.6 * p.r ? vals(p) : null; });
  def("longLeggedDoji", 1, "indecision", null, "any", function (x, a) { var p = x[0]; return isDoji(p, a) && p.us >= 0.3 * p.r && p.ls >= 0.3 * p.r && p.r >= 1.0 * a ? vals(p) : null; });
  def("doji", 1, "indecision", null, "any", function (x, a) {
    var p = x[0];
    if (!isDoji(p, a)) return null;
    // standard doji = none of the special forms
    if ((p.us <= 0.1 * p.r && p.ls >= 0.6 * p.r) || (p.ls <= 0.1 * p.r && p.us >= 0.6 * p.r) || (p.us >= 0.3 * p.r && p.ls >= 0.3 * p.r && p.r >= 1.0 * a)) return null;
    return vals(p);
  });
  def("spinningTop", 1, "indecision", null, "any", function (x, a) {
    var p = x[0];
    return p.r >= 0.5 * a && p.b > 0.1 * p.r && p.b <= 0.3 * p.r && p.us >= p.b && p.ls >= p.b ? vals(p) : null;
  });
  def("bullMarubozu", 1, "continuation", "bull", "any", function (x, a) { var p = x[0]; return p.bull && p.b >= 0.95 * p.r && p.r >= 1.0 * a ? vals(p) : null; });
  def("bearMarubozu", 1, "continuation", "bear", "any", function (x, a) { var p = x[0]; return p.bear && p.b >= 0.95 * p.r && p.r >= 1.0 * a ? vals(p) : null; });
  def("bullBeltHold", 1, "reversal", "bull", "down", function (x, a) { var p = x[0]; return p.bull && p.ls <= 0.02 * p.r && p.b >= 0.6 * p.r && p.r >= 1.0 * a && p.b < 0.95 * p.r ? vals(p) : null; });
  def("bearBeltHold", 1, "reversal", "bear", "up", function (x, a) { var p = x[0]; return p.bear && p.us <= 0.02 * p.r && p.b >= 0.6 * p.r && p.r >= 1.0 * a && p.b < 0.95 * p.r ? vals(p) : null; });

  // ---------------------------------------------------------------- two candles
  function engulf(p1, p2) { return p2.bot <= p1.bot && p2.top >= p1.top && p2.b > p1.b; }
  function inside(p1, p2) { return p2.top <= p1.top && p2.bot >= p1.bot; }

  def("bullEngulfing", 2, "reversal", "bull", "down", function (x) { return x[0].bear && x[1].bull && engulf(x[0], x[1]) ? { ratio: x[1].b / (x[0].b || 1) } : null; });
  def("bearEngulfing", 2, "reversal", "bear", "up", function (x) { return x[0].bull && x[1].bear && engulf(x[0], x[1]) ? { ratio: x[1].b / (x[0].b || 1) } : null; });
  def("bullHarami", 2, "reversal", "bull", "down", function (x, a) { return x[0].bear && long(x[0], a) && x[1].bull && inside(x[0], x[1]) && x[1].b <= 0.5 * x[0].b && !isDoji(x[1], 0) ? { ratio: x[1].b / x[0].b } : null; });
  def("bearHarami", 2, "reversal", "bear", "up", function (x, a) { return x[0].bull && long(x[0], a) && x[1].bear && inside(x[0], x[1]) && x[1].b <= 0.5 * x[0].b && !isDoji(x[1], 0) ? { ratio: x[1].b / x[0].b } : null; });
  def("bullHaramiCross", 2, "reversal", "bull", "down", function (x, a) { return x[0].bear && long(x[0], a) && inside(x[0], x[1]) && x[1].b <= 0.1 * x[1].r ? { ratio: x[1].b / x[0].b } : null; });
  def("bearHaramiCross", 2, "reversal", "bear", "up", function (x, a) { return x[0].bull && long(x[0], a) && inside(x[0], x[1]) && x[1].b <= 0.1 * x[1].r ? { ratio: x[1].b / x[0].b } : null; });
  def("piercingLine", 2, "reversal", "bull", "down", function (x, a) {
    var p1 = x[0], p2 = x[1];
    return p1.bear && long(p1, a) && p2.bull && p2.o <= p1.c && p2.c > p1.mid && p2.c < p1.o ? { pierce: (p2.c - p1.c) / p1.b } : null;
  });
  def("darkCloudCover", 2, "reversal", "bear", "up", function (x, a) {
    var p1 = x[0], p2 = x[1];
    return p1.bull && long(p1, a) && p2.bear && p2.o >= p1.c && p2.c < p1.mid && p2.c > p1.o ? { pierce: (p1.c - p2.c) / p1.b } : null;
  });
  def("tweezerBottom", 2, "reversal", "bull", "down", function (x, a) { return x[0].bear && x[1].bull && Math.abs(x[0].l - x[1].l) <= 0.1 * a && x[0].r >= 0.5 * a ? { diff: Math.abs(x[0].l - x[1].l) / a } : null; });
  def("tweezerTop", 2, "reversal", "bear", "up", function (x, a) { return x[0].bull && x[1].bear && Math.abs(x[0].h - x[1].h) <= 0.1 * a && x[0].r >= 0.5 * a ? { diff: Math.abs(x[0].h - x[1].h) / a } : null; });
  def("bullKicker", 2, "reversal", "bull", "any", function (x, a) { return x[0].bear && x[1].bull && long(x[0], a) && long(x[1], a) && x[1].o > x[0].o ? { gap: (x[1].o - x[0].o) / a } : null; }, true);
  def("bearKicker", 2, "reversal", "bear", "any", function (x, a) { return x[0].bull && x[1].bear && long(x[0], a) && long(x[1], a) && x[1].o < x[0].o ? { gap: (x[0].o - x[1].o) / a } : null; }, true);
  def("matchingLow", 2, "reversal", "bull", "down", function (x, a) { return x[0].bear && long(x[0], a) && x[1].bear && Math.abs(x[0].c - x[1].c) <= 0.05 * a ? { diff: Math.abs(x[0].c - x[1].c) / a } : null; });
  def("onNeck", 2, "continuation", "bear", "down", function (x, a) { return x[0].bear && long(x[0], a) && x[1].bull && x[1].o < x[0].l && Math.abs(x[1].c - x[0].l) <= 0.05 * a ? { diff: (x[1].c - x[0].l) / a } : null; }, true);
  def("inNeck", 2, "continuation", "bear", "down", function (x, a) { return x[0].bear && long(x[0], a) && x[1].bull && x[1].o < x[0].l && x[1].c >= x[0].c && x[1].c <= x[0].c + 0.1 * x[0].b ? { into: (x[1].c - x[0].c) / x[0].b } : null; }, true);
  def("bullSeparatingLines", 2, "continuation", "bull", "up", function (x, a) { return x[0].bear && x[1].bull && Math.abs(x[0].o - x[1].o) <= 0.05 * a && x[1].b >= 0.6 * x[1].r && x[1].b >= 0.8 * a ? { diff: Math.abs(x[0].o - x[1].o) / a } : null; });
  def("bearSeparatingLines", 2, "continuation", "bear", "down", function (x, a) { return x[0].bull && x[1].bear && Math.abs(x[0].o - x[1].o) <= 0.05 * a && x[1].b >= 0.6 * x[1].r && x[1].b >= 0.8 * a ? { diff: Math.abs(x[0].o - x[1].o) / a } : null; });

  // ---------------------------------------------------------------- three and more
  function star(x, a, bull, doji) {
    var p1 = x[0], p2 = x[1], p3 = x[2];
    if (!long(p1, a) || (bull ? !p1.bear : !p1.bull)) return null;
    if (doji ? !(p2.b <= 0.1 * p2.r) : !(small(p2, p1.b) && p2.b > 0.1 * p2.r)) return null;
    // the star sits beyond the first close (24/7 markets: touching is enough, 0.1 × body tolerance)
    if (bull ? p2.top > p1.c + 0.1 * p1.b : p2.bot < p1.c - 0.1 * p1.b) return null;
    if (bull ? !(p3.bull && p3.c > p1.mid) : !(p3.bear && p3.c < p1.mid)) return null;
    return { starBody: p2.b / p1.b, close3: bull ? (p3.c - p1.c) / p1.b : (p1.c - p3.c) / p1.b };
  }
  def("morningStar", 3, "reversal", "bull", "down", function (x, a) { return star(x, a, true, false); });
  def("eveningStar", 3, "reversal", "bear", "up", function (x, a) { return star(x, a, false, false); });
  def("morningDojiStar", 3, "reversal", "bull", "down", function (x, a) { return star(x, a, true, true); });
  def("eveningDojiStar", 3, "reversal", "bear", "up", function (x, a) { return star(x, a, false, true); });
  def("bullAbandonedBaby", 3, "reversal", "bull", "down", function (x, a) { var s = star(x, a, true, true); return s && x[1].h < x[0].l && x[1].h < x[2].l ? s : null; }, true);
  def("bearAbandonedBaby", 3, "reversal", "bear", "up", function (x, a) { var s = star(x, a, false, true); return s && x[1].l > x[0].h && x[1].l > x[2].h ? s : null; }, true);

  function soldiers(x, a, bull) {
    for (var k = 0; k < 3; k++) {
      var p = x[k];
      if (bull ? !p.bull : !p.bear) return null;
      if (p.b < 0.6 * p.r || p.b < 0.5 * a) return null;
      if ((bull ? p.us : p.ls) > 0.25 * p.r) return null;
      if (k) {
        var q = x[k - 1];
        if (bull ? !(p.c > q.c && p.o >= q.bot && p.o <= q.top) : !(p.c < q.c && p.o <= q.top && p.o >= q.bot)) return null;
      }
    }
    return { bodies: [x[0].b / a, x[1].b / a, x[2].b / a] };
  }
  def("threeWhiteSoldiers", 3, "reversal", "bull", "down|side", function (x, a) { return soldiers(x, a, true); });
  def("threeBlackCrows", 3, "reversal", "bear", "up|side", function (x, a) { return soldiers(x, a, false); });
  def("identicalThreeCrows", 3, "reversal", "bear", "up", function (x, a) {
    var s = soldiers(x, a, false);
    return s && Math.abs(x[1].o - x[0].c) <= 0.05 * a && Math.abs(x[2].o - x[1].c) <= 0.05 * a ? s : null;
  });
  def("threeInsideUp", 3, "reversal", "bull", "down", function (x, a) { return x[0].bear && long(x[0], a) && x[1].bull && inside(x[0], x[1]) && x[1].b <= 0.5 * x[0].b && x[2].bull && x[2].c > x[0].o ? { close3: (x[2].c - x[0].o) / a } : null; });
  def("threeInsideDown", 3, "reversal", "bear", "up", function (x, a) { return x[0].bull && long(x[0], a) && x[1].bear && inside(x[0], x[1]) && x[1].b <= 0.5 * x[0].b && x[2].bear && x[2].c < x[0].o ? { close3: (x[0].o - x[2].c) / a } : null; });
  def("threeOutsideUp", 3, "reversal", "bull", "down", function (x) { return x[0].bear && x[1].bull && engulf(x[0], x[1]) && x[2].bull && x[2].c > x[1].c ? { close3: x[2].c - x[1].c } : null; });
  def("threeOutsideDown", 3, "reversal", "bear", "up", function (x) { return x[0].bull && x[1].bear && engulf(x[0], x[1]) && x[2].bear && x[2].c < x[1].c ? { close3: x[1].c - x[2].c } : null; });
  def("bullThreeLineStrike", 4, "continuation", "bull", "up", function (x, a) {
    if (!(x[0].bull && x[1].bull && x[2].bull && x[1].c > x[0].c && x[2].c > x[1].c)) return null;
    return x[3].bear && x[3].o >= x[2].c && x[3].c <= x[0].o && x[3].b >= 1.0 * a ? { strike: x[3].b / a } : null;
  });
  def("bearThreeLineStrike", 4, "continuation", "bear", "down", function (x, a) {
    if (!(x[0].bear && x[1].bear && x[2].bear && x[1].c < x[0].c && x[2].c < x[1].c)) return null;
    return x[3].bull && x[3].o <= x[2].c && x[3].c >= x[0].o && x[3].b >= 1.0 * a ? { strike: x[3].b / a } : null;
  });
  function threeMethods(x, a, bull) {
    var p1 = x[0], p5 = x[4];
    if (!long(p1, a) || (bull ? !p1.bull : !p1.bear)) return null;
    for (var k = 1; k <= 3; k++) { var p = x[k]; if (p.b > 0.5 * p1.b || p.h > p1.h || p.l < p1.l) return null; }
    if (bull ? !(x[3].c < x[1].o) : !(x[3].c > x[1].o)) return null; // the small candles drift against the move
    if (!long(p5, a) || (bull ? !(p5.bull && p5.c > p1.c) : !(p5.bear && p5.c < p1.c))) return null;
    return { inside: 3, close5: bull ? (p5.c - p1.c) / a : (p1.c - p5.c) / a };
  }
  def("risingThreeMethods", 5, "continuation", "bull", "up", function (x, a) { return threeMethods(x, a, true); });
  def("fallingThreeMethods", 5, "continuation", "bear", "down", function (x, a) { return threeMethods(x, a, false); });
  def("matHold", 5, "continuation", "bull", "up", function (x, a) {
    var p1 = x[0], p5 = x[4];
    if (!(p1.bull && long(p1, a) && x[1].bot > p1.c)) return null; // small candle gaps up
    for (var k = 1; k <= 3; k++) if (x[k].b > 0.5 * p1.b || x[k].l < p1.bot + 0.5 * p1.b) return null;
    var hi = Math.max(x[1].h, x[2].h, x[3].h);
    return p5.bull && p5.c > hi ? { close5: (p5.c - hi) / a } : null;
  }, true);
  def("upsideTasukiGap", 3, "continuation", "bull", "up", function (x) {
    return x[0].bull && x[1].bull && x[1].o > x[0].h && x[2].bear && x[2].o > x[1].bot && x[2].o < x[1].top && x[2].c > x[0].h && x[2].c < x[1].o ? { gap: x[1].o - x[0].h } : null;
  }, true);
  def("downsideTasukiGap", 3, "continuation", "bear", "down", function (x) {
    return x[0].bear && x[1].bear && x[1].o < x[0].l && x[2].bull && x[2].o < x[1].top && x[2].o > x[1].bot && x[2].c < x[0].l && x[2].c > x[1].o ? { gap: x[0].l - x[1].o } : null;
  }, true);
  def("bearIslandReversal", 4, "reversal", "bear", "up", function (x) {
    // gap up after candle 1, island of 2 candles, gap down before candle 4
    var islandLo = Math.min(x[1].l, x[2].l), islandHi = Math.max(x[1].h, x[2].h);
    return islandLo > x[0].h && islandLo > x[3].h ? { gapUp: islandLo - x[0].h, gapDown: islandLo - x[3].h, island: islandHi - islandLo } : null;
  }, true);
  def("bullIslandReversal", 4, "reversal", "bull", "down", function (x) {
    var islandHi = Math.max(x[1].h, x[2].h), islandLo = Math.min(x[1].l, x[2].l);
    return islandHi < x[0].l && islandHi < x[3].l ? { gapDown: x[0].l - islandHi, gapUp: x[3].l - islandHi, island: islandHi - islandLo } : null;
  }, true);
  def("advanceBlock", 3, "reversal", "bear", "up", function (x, a) {
    if (!(x[0].bull && x[1].bull && x[2].bull && x[1].c > x[0].c && x[2].c > x[1].c)) return null;
    if (!(x[0].b >= 0.6 * a && x[1].b < x[0].b && x[2].b < x[1].b)) return null;
    if (!(x[1].o >= x[0].bot && x[1].o <= x[0].top && x[2].o >= x[1].bot && x[2].o <= x[1].top)) return null;
    return x[2].us > x[1].us && x[2].us >= 0.5 * x[2].b ? { shrink: x[2].b / x[0].b } : null;
  });
  def("deliberation", 3, "reversal", "bear", "up", function (x, a) {
    return x[0].bull && x[1].bull && long(x[0], a) && long(x[1], a) && x[1].c > x[0].c && x[2].bull && x[2].b <= 0.4 * x[1].b && x[2].o >= x[1].c - 0.1 * a ? { stall: x[2].b / x[1].b } : null;
  });
  def("stickSandwich", 3, "reversal", "bull", "down", function (x, a) {
    return x[0].bear && x[1].bull && x[2].bear && x[1].c > x[0].o && x[1].l >= x[0].c - 0.1 * a && Math.abs(x[2].c - x[0].c) <= 0.05 * a ? { diff: Math.abs(x[2].c - x[0].c) / a } : null;
  });
  def("bullTriStar", 3, "reversal", "bull", "down", function (x, a) {
    if (!(isDoji(x[0], a * 0.5) && isDoji(x[1], a * 0.5) && isDoji(x[2], a * 0.5))) return null;
    return x[1].top < x[0].bot && x[1].top < x[2].bot ? { mid: x[1].mid } : null;
  });
  def("bearTriStar", 3, "reversal", "bear", "up", function (x, a) {
    if (!(isDoji(x[0], a * 0.5) && isDoji(x[1], a * 0.5) && isDoji(x[2], a * 0.5))) return null;
    return x[1].bot > x[0].top && x[1].bot > x[2].top ? { mid: x[1].mid } : null;
  });
  def("uniqueThreeRiver", 3, "reversal", "bull", "down", function (x, a) {
    var p1 = x[0], p2 = x[1], p3 = x[2];
    return p1.bear && long(p1, a) && p2.bear && inside(p1, p2) && p2.l < p1.l && p2.ls >= 2 * p2.b && p3.bull && p3.b <= 0.5 * p2.b + 1e-12 && p3.top <= p2.c ? { newLow: (p1.l - p2.l) / a } : null;
  });
  def("ladderBottom", 5, "reversal", "bull", "down", function (x, a) {
    for (var k = 0; k < 4; k++) if (!x[k].bear) return null;
    if (!(x[1].o < x[0].o && x[1].c < x[0].c && x[2].o < x[1].o && x[2].c < x[1].c && x[3].c < x[2].c)) return null;
    if (!(x[3].us >= x[3].b)) return null;
    return x[4].bull && x[4].o > x[3].top && x[4].c > x[3].o ? { close5: (x[4].c - x[3].o) / a } : null;
  });
  def("homingPigeon", 2, "reversal", "bull", "down", function (x, a) { return x[0].bear && long(x[0], a) && x[1].bear && inside(x[0], x[1]) && x[1].b <= 0.6 * x[0].b ? { ratio: x[1].b / x[0].b } : null; });
  def("upsideGapTwoCrows", 3, "reversal", "bear", "up", function (x, a) {
    return x[0].bull && long(x[0], a) && x[1].bear && x[1].bot > x[0].c && x[2].bear && x[2].o > x[1].o && x[2].c < x[1].c && x[2].c > x[0].c ? { gap: x[1].bot - x[0].c } : null;
  }, true);
  def("concealingBabySwallow", 4, "reversal", "bull", "down", function (x, a) {
    var m = function (p) { return p.bear && p.b >= 0.95 * p.r && p.r >= 0.5 * a; };
    if (!(m(x[0]) && m(x[1]) && x[1].c < x[0].c)) return null;
    if (!(x[2].bear && x[2].o < x[1].c && x[2].h > x[1].c)) return null;
    return x[3].bear && x[3].h >= x[2].h && x[3].l <= x[2].l && x[3].o >= x[2].h ? { engulf: 1 } : null;
  }, true);
  def("bullBreakaway", 5, "reversal", "bull", "down", function (x, a) {
    if (!(x[0].bear && long(x[0], a) && x[1].bear && x[1].top < x[0].c)) return null;
    if (!(x[2].c < x[1].c && x[3].c < x[2].c)) return null;
    return x[4].bull && long(x[4], a) && x[4].c > x[1].top && x[4].c < x[0].c ? { into: (x[4].c - x[1].top) / a } : null;
  }, true);
  def("bearBreakaway", 5, "reversal", "bear", "up", function (x, a) {
    if (!(x[0].bull && long(x[0], a) && x[1].bull && x[1].bot > x[0].c)) return null;
    if (!(x[2].c > x[1].c && x[3].c > x[2].c)) return null;
    return x[4].bear && long(x[4], a) && x[4].c < x[1].bot && x[4].c > x[0].c ? { into: (x[1].bot - x[4].c) / a } : null;
  }, true);

  var BY_ID = {};
  DEF.forEach(function (d) { BY_ID[d.id] = d; });

  function ctxOk(want, have) {
    if (want === "any") return have !== "none";
    return want.split("|").indexOf(have) >= 0;
  }

  /**
   * Patterns that END at candle i (known on its close). opts: { gaps: bool, only: [ids] }.
   * Returns [{ id, i, from, k, type, dir, ctx, values }].
   */
  function at(cs, i, opts, atrArr) {
    opts = opts || {};
    var atr = atrArr || atrSeries(cs.slice(0, i + 1));
    var a = atr[i];
    if (a == null || !(a > 0)) return [];
    var out = [];
    for (var d = 0; d < DEF.length; d++) {
      var D = DEF[d];
      if (D.gap && !opts.gaps) continue;
      if (opts.only && opts.only.indexOf(D.id) < 0) continue;
      var s = i - D.k + 1;
      if (s < 1) continue;
      var c = context(cs, s, atr);
      if (!ctxOk(D.ctx, c.dir)) continue;
      var x = [];
      for (var k = s; k <= i; k++) x.push(P(cs[k]));
      var v = D.test(x, a, cs, i);
      if (v) out.push({ id: D.id, i: i, from: s, k: D.k, type: D.type, dir: D.dir, ctx: c.dir, ctxMove: c.move, atr: a, values: v });
    }
    return out;
  }

  /** All patterns from `from` to `to` (inclusive). Uses one ATR series; equal to calling at() per candle. */
  function scan(cs, opts, from, to) {
    var atr = atrSeries(cs);
    var out = [];
    var a0 = from == null ? 0 : from, a1 = to == null ? cs.length - 1 : Math.min(to, cs.length - 1);
    for (var i = a0; i <= a1; i++) {
      var r = at(cs, i, opts, atr);
      for (var j = 0; j < r.length; j++) out.push(r[j]);
    }
    return out;
  }

  /** Mirror candles around price K (Long ↔ Short): o' = K − o, h' = K − l, l' = K − h, c' = K − c. */
  function mirror(cs, K) {
    return cs.map(function (c) { return { t: c.t, o: K - n(c.o), h: K - n(c.l), l: K - n(c.h), c: K - n(c.c), v: c.v }; });
  }


  /**
   * What happened AFTER a pattern (for statistics and the course only – never used to find a pattern, so no look-ahead).
   * Directional patterns only (dir bull / bear). Trigger = pattern high (bull) / low (bear); confirmed = a CLOSE beyond the
   * trigger within CONFIRM_N candles; entry = that close; stop = the other end of the pattern; target = entry ± pattern height
   * (measured move). Then candle by candle: stop or target by wick; both in one candle counts as stop (conservative);
   * after MAX_HOLD candles the trade is closed at that close ("expired").
   */
  var CONFIRM_N = 3, MAX_HOLD = 50, MIN_N = 30;
  function outcome(cs, p) {
    if (p.dir !== "bull" && p.dir !== "bear") return null;
    var up = p.dir === "bull", hi = -Infinity, lo = Infinity;
    for (var k = p.from; k <= p.i; k++) { hi = Math.max(hi, n(cs[k].h)); lo = Math.min(lo, n(cs[k].l)); }
    var trig = up ? hi : lo, stop = up ? lo : hi, height = hi - lo;
    var o = { trigger: trig, stop: stop, height: height, confirmedAt: null, entry: null, target: null, exit: null, exitAt: null, status: "candidate" };
    for (var j = p.i + 1; j <= Math.min(cs.length - 1, p.i + CONFIRM_N); j++) {
      var c = n(cs[j].c);
      if (up ? n(cs[j].l) <= stop : n(cs[j].h) >= stop) { o.status = "invalid"; o.exitAt = j; return o; }
      if (up ? c > trig : c < trig) { o.confirmedAt = j; o.entry = c; o.target = up ? c + height : c - height; break; }
    }
    if (o.confirmedAt == null) { if (p.i + CONFIRM_N <= cs.length - 1) o.status = "expired"; return o; }
    o.status = "confirmed";
    for (var m = o.confirmedAt + 1; m < cs.length; m++) {
      var h = n(cs[m].h), l = n(cs[m].l);
      var hitS = up ? l <= stop : h >= stop, hitT = up ? h >= o.target : l <= o.target;
      if (hitS) { o.status = "stop"; o.exit = stop; o.exitAt = m; return o; }
      if (hitT) { o.status = "target"; o.exit = o.target; o.exitAt = m; return o; }
      if (m - o.confirmedAt >= MAX_HOLD) { o.status = "expired"; o.exit = n(cs[m].c); o.exitAt = m; return o; }
    }
    return o;
  }

  /** Per pattern id: found, confirmed, target before stop, stop, expired, open, Ø R after costs; small = fewer than 30 closed. */
  function stats(cs, hits, costs) {
    costs = costs || {};
    var fee = (costs.feePct || 0) / 100, slip = (costs.slipPct || 0) / 100;
    function blank() { return { found: 0, confirmed: 0, target: 0, stop: 0, expired: 0, open: 0, closed: 0, sumR: 0, avgR: null, hit: null, small: true }; }
    var by = {}, all = blank();
    function addTo(b, p, o) {
      b.found++;
      if (!o || o.confirmedAt == null) return;
      b.confirmed++;
      if (o.exit == null) { b.open++; return; }
      var up = p.dir === "bull", risk = up ? o.entry - o.stop : o.stop - o.entry;
      if (!(risk > 0)) return;
      var move = up ? o.exit - o.entry : o.entry - o.exit, cost = o.entry * (fee + 2 * slip);
      b.closed++; b.sumR += (move - cost) / risk;
      if (o.status === "target") b.target++; else if (o.status === "stop") b.stop++; else b.expired++;
    }
    hits.forEach(function (p) {
      if (p.dir !== "bull" && p.dir !== "bear") return;
      var o = outcome(cs, p), e = by[p.id] || (by[p.id] = blank());
      addTo(e, p, o); addTo(all, p, o);
    });
    function fin(b) { b.avgR = b.closed ? b.sumR / b.closed : null; b.hit = b.closed ? b.target / b.closed : null; b.small = b.closed < MIN_N; delete b.sumR; return b; }
    Object.keys(by).forEach(function (k) { fin(by[k]); });
    return { by: by, all: fin(all), minN: MIN_N, costs: { feePct: costs.feePct || 0, slipPct: costs.slipPct || 0 } };
  }

  var PAIRS = { hammer: "hangingMan", invertedHammer: "shootingStar" };

  return {
    DEF: DEF, BY_ID: BY_ID, ATR_LEN: ATR_LEN, CTX_LEN: CTX_LEN, CTX_ATR: CTX_ATR, PAIRS: PAIRS,
    atrSeries: atrSeries, context: context, at: at, scan: scan, mirror: mirror, parts: P,
    outcome: outcome, stats: stats, CONFIRM_N: CONFIRM_N, MAX_HOLD: MAX_HOLD
  };
})();
if (typeof module !== "undefined") module.exports = LotwiseCandles;
