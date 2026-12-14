/* Generated from src/ – do not edit, run npm run build */
var LotwiseChartPatterns = (function() {
  "use strict";
  var LM = typeof window !== "undefined" && window.LearnMath || (typeof require === "function" ? require("./learn-math.js") : null);
  var PIV = 3, ATR_LEN = 14, TOL = 0.6, VOL_LEN = 20, VOL_OK = 1.5, MAX_W = 150, RETEST_ATR = 0.25;
  var DEF = {
    doubleBottom: ["reversal", "up"],
    doubleTop: ["reversal", "down"],
    tripleBottom: ["reversal", "up"],
    tripleTop: ["reversal", "down"],
    inverseHeadShoulders: ["reversal", "up"],
    headShoulders: ["reversal", "down"],
    roundingBottom: ["reversal", "up"],
    roundingTop: ["reversal", "down"],
    fallingWedge: ["both", "up"],
    risingWedge: ["both", "down"],
    bullFlag: ["continuation", "up"],
    bearFlag: ["continuation", "down"],
    bullPennant: ["continuation", "up"],
    bearPennant: ["continuation", "down"],
    cupHandle: ["continuation", "up"],
    inverseCupHandle: ["continuation", "down"],
    rectangle: ["continuation", "both"],
    ascTriangle: ["both", "both"],
    descTriangle: ["both", "both"],
    symTriangle: ["both", "both"],
    expTriangle: ["both", "both"]
  };
  var MIRROR = {
    doubleBottom: "doubleTop",
    tripleBottom: "tripleTop",
    inverseHeadShoulders: "headShoulders",
    roundingBottom: "roundingTop",
    fallingWedge: "risingWedge",
    bullFlag: "bearFlag",
    bullPennant: "bearPennant",
    cupHandle: "inverseCupHandle",
    ascTriangle: "descTriangle"
  };
  var PAIRS = [];
  Object.keys(MIRROR).forEach(function(k) {
    PAIRS.push([k, MIRROR[k]]);
  });
  function num(x) {
    return Number(x);
  }
  function atrSeries(cs, end) {
    var out = new Array(end + 1), a = null, sum = 0;
    for (var i = 0; i <= end; i++) {
      var h = num(cs[i].h), l = num(cs[i].l), pc = i ? num(cs[i - 1].c) : null;
      var tr = i ? Math.max(h - l, Math.abs(h - pc), Math.abs(l - pc)) : h - l;
      if (i < ATR_LEN) {
        sum += tr;
        a = sum / (i + 1);
      } else a = (a * (ATR_LEN - 1) + tr) / ATR_LEN;
      out[i] = a;
    }
    return out;
  }
  function line(a, b) {
    var k = (b.p - a.p) / (b.i - a.i || 1);
    return { i0: a.i, p0: a.p, k, at: function(i) {
      return a.p + k * (i - a.i);
    } };
  }
  function par(l, pt) {
    return { i0: pt.i, p0: pt.p, k: l.k, at: function(i) {
      return pt.p + l.k * (i - pt.i);
    } };
  }
  function flat(p) {
    return { i0: 0, p0: p, k: 0, at: function() {
      return p;
    } };
  }
  function parab(cs, a, b, s) {
    var n = b - a + 1, S = [0, 0, 0, 0, 0], T = [0, 0, 0], ys = [];
    for (var i = a; i <= b; i++) {
      var x = (i - a) / (n - 1), y = s * num(cs[i].c);
      ys.push(y);
      S[0] += 1;
      S[1] += x;
      S[2] += x * x;
      S[3] += x * x * x;
      S[4] += x * x * x * x;
      T[0] += y;
      T[1] += x * y;
      T[2] += x * x * y;
    }
    var M = [[S[0], S[1], S[2], T[0]], [S[1], S[2], S[3], T[1]], [S[2], S[3], S[4], T[2]]];
    for (var c = 0; c < 3; c++) {
      var piv = M[c][c];
      if (Math.abs(piv) < 1e-12) return null;
      for (var r = 0; r < 3; r++) if (r !== c) {
        var f = M[r][c] / piv;
        for (var q = c; q < 4; q++) M[r][q] -= f * M[c][q];
      }
    }
    var c0 = M[0][3] / M[0][0], b1 = M[1][3] / M[1][1], a2 = M[2][3] / M[2][2];
    var mean = T[0] / n, ssT = 0, ssR = 0;
    for (var j = 0; j < n; j++) {
      var xx = j / (n - 1), fy = c0 + b1 * xx + a2 * xx * xx;
      ssT += (ys[j] - mean) * (ys[j] - mean);
      ssR += (ys[j] - fy) * (ys[j] - fy);
    }
    return { r2: ssT > 0 ? 1 - ssR / ssT : 0, a: a2, vx: a2 !== 0 ? -b1 / (2 * a2) : 0.5 };
  }
  function analyze(cs, asOf, opts) {
    opts = opts || {};
    var end = asOf == null ? cs.length - 1 : Math.min(asOf, cs.length - 1);
    if (end < 20) return [];
    var atr = atrSeries(cs, end), pv = [], found = [], keys = {};
    var only = opts.only ? new Set(opts.only) : null;
    function ctxAt(s) {
      var tr = "sideways", src = "structure";
      if (LM) tr = LM.inferTrend(LM.labelSwings(LM.findSwings(cs, s)));
      if (tr === "sideways") {
        var b0 = Math.max(0, s - 30), mv = (num(cs[s].c) - num(cs[b0].c)) / (atr[s] || 1);
        if (mv >= 3) {
          tr = "up";
          src = "move";
        } else if (mv <= -3) {
          tr = "down";
          src = "move";
        }
      }
      return { dir: tr === "up" ? "up" : tr === "down" ? "down" : "side", src };
    }
    function add(id, s, pts, o) {
      var realId = s > 0 ? id : MIRROR[id] || id;
      if (only && !only.has(realId)) return;
      var key = realId + ":" + pts.map(function(p) {
        return p.i;
      }).join(",");
      if (keys[key]) return;
      var first = pts[0].i, ctx = ctxAt(first);
      var kind = DEF[realId][0];
      if (kind === "reversal" && ctx.dir !== (s > 0 ? "down" : "up")) return;
      if (id === "cupHandle" && ctx.dir !== (s > 0 ? "up" : "down")) return;
      var type = kind;
      if (kind === "both") type = id === "fallingWedge" ? ctx.dir === (s > 0 ? "down" : "up") ? "reversal" : "continuation" : "bilateral";
      keys[key] = 1;
      var P = {
        id: realId,
        s,
        kind,
        type,
        dir: DEF[realId][1],
        two: !!o.two,
        pts: pts.map(function(p) {
          return { i: p.i, p: s * p.p };
        }),
        first,
        last: pts[pts.length - 1].i,
        foundAt: o.foundAt,
        upper: o.upper,
        lower: o.lower,
        trigger: o.trigger,
        stopLv: o.stop,
        height: o.height,
        base: o.base || null,
        atr: atr[o.foundAt],
        ctx: ctx.dir,
        ctxSrc: ctx.src,
        status: "candidate",
        breakDir: null,
        confirmedAt: null,
        endedAt: null,
        reason: null,
        wicks: 0,
        volRatio: null,
        retest: "none",
        target: null,
        entry: null,
        stop: null,
        expiry: o.expiry,
        wedgeStart: o.wedgeStart
      };
      found.push(P);
    }
    function templates(t2, s) {
      var A = pv.map(function(p) {
        return { i: p.i, p: s * p.p, t: s > 0 ? p.t : p.t === "H" ? "L" : "H" };
      });
      var n = A.length;
      if (n < 3) return;
      var z = A[n - 1], a = atr[t2], tol = TOL * a;
      var last = function(k) {
        return n >= k ? A.slice(n - k) : null;
      };
      var fo = { foundAt: t2 };
      function o(x) {
        for (var k in fo) x[k] = fo[k];
        return x;
      }
      var q = last(3);
      if (q && z.t === "L") {
        var L1 = q[0], H = q[1], L2 = q[2], lo = Math.min(L1.p, L2.p);
        if (Math.abs(L1.p - L2.p) <= tol && H.p - lo >= 2 * a && L2.i - L1.i >= 6 && L2.i - L1.i <= MAX_W)
          add("doubleBottom", s, q, o({ upper: flat(H.p), lower: flat(lo), trigger: flat(H.p), stop: lo, height: H.p - lo, expiry: L2.i + (L2.i - L1.i) }));
      }
      q = last(5);
      if (q && z.t === "L") {
        var l1 = q[0], h1 = q[1], l2 = q[2], h2 = q[3], l3 = q[4];
        var lows = [l1.p, l2.p, l3.p], lmin = Math.min.apply(null, lows), lmax = Math.max.apply(null, lows), nk = Math.max(h1.p, h2.p);
        if (lmax - lmin <= 1.5 * tol && nk - lmin >= 2 * a && l3.i - l1.i <= MAX_W)
          add("tripleBottom", s, q, o({ upper: flat(nk), lower: flat(lmin), trigger: flat(nk), stop: lmin, height: nk - lmin, expiry: l3.i + (l3.i - l1.i) / 2 }));
        var neck = line(h1, h2), depth = neck.at(l2.i) - l2.p, sym = (l2.i - l1.i) / (l3.i - l2.i || 1);
        if (l2.p < l1.p - tol && l2.p < l3.p - tol && depth >= 2 * a && Math.abs(l1.p - l3.p) <= Math.max(2 * tol, 0.5 * (Math.min(l1.p, l3.p) - l2.p)) && Math.abs(neck.k) * (h2.i - h1.i) <= depth * 0.6 && sym >= 1 / 3 && sym <= 3 && l3.i - l1.i <= MAX_W)
          add("inverseHeadShoulders", s, q, o({ upper: neck, lower: flat(l2.p), trigger: neck, stop: l3.p, height: depth, expiry: l3.i + (l3.i - l1.i) / 2 }));
      }
      function cup(Ha3, Hb2) {
        var w2 = Hb2.i - Ha3.i;
        if (w2 < 25 || w2 > MAX_W) return null;
        var rim = Math.min(Ha3.p, Hb2.p), lo2 = Infinity, li = -1;
        for (var j3 = Ha3.i; j3 <= Hb2.i; j3++) {
          var v = s > 0 ? num(cs[j3].l) : -num(cs[j3].h);
          if (v < lo2) {
            lo2 = v;
            li = j3;
          }
        }
        var d = rim - lo2;
        if (d < 4 * a || Math.abs(Ha3.p - Hb2.p) > 0.3 * d) return null;
        var f2 = parab(cs, Ha3.i, Hb2.i, s);
        if (!f2 || f2.a <= 0 || f2.r2 < 0.75 || f2.vx < 0.3 || f2.vx > 0.7) return null;
        var pos = (li - Ha3.i) / w2;
        if (pos < 0.25 || pos > 0.75) return null;
        return { depth: Math.max(Ha3.p, Hb2.p) - lo2, low: lo2, r2: f2.r2 };
      }
      function prevH(from) {
        for (var j3 = from; j3 >= 0; j3--) if (A[j3].t === "H") return j3;
        return -1;
      }
      if (z.t === "H") {
        for (var j = prevH(n - 2); j >= 0 && z.i - A[j].i <= MAX_W; j = prevH(j - 1)) {
          var Ha = A[j];
          if (Ha.p < z.p - TOL * a * 4) break;
          var cp = cup(Ha, z);
          if (cp) {
            var rimR = Math.max(Ha.p, z.p);
            add("roundingBottom", s, [Ha, { i: z.i - Math.round((z.i - Ha.i) / 2), p: cp.low }, z], o({ upper: flat(rimR), lower: flat(cp.low), trigger: flat(rimR), stop: cp.low + cp.depth / 2, height: cp.depth, r2: cp.r2, expiry: z.i + 20 }));
            break;
          }
        }
      }
      if (z.t === "L" && n >= 2 && A[n - 2].t === "H") {
        var Hb = A[n - 2];
        for (var j2 = prevH(n - 3); j2 >= 0 && Hb.i - A[j2].i <= MAX_W; j2 = prevH(j2 - 1)) {
          var Ha2 = A[j2];
          if (Ha2.p < Hb.p - TOL * a * 4) break;
          var cp2 = cup(Ha2, Hb);
          if (cp2) {
            var hd = Hb.p - z.p, hw = z.i - Hb.i, rim2 = Math.max(Ha2.p, Hb.p);
            if (hd >= 0.1 * cp2.depth && hd <= 0.5 * cp2.depth && hw >= 3 && hw <= 0.5 * (Hb.i - Ha2.i))
              add("cupHandle", s, [Ha2, { i: Ha2.i + Math.round((Hb.i - Ha2.i) / 2), p: cp2.low }, Hb, z], o({ upper: flat(rim2), lower: flat(cp2.low), trigger: flat(rim2), stop: z.p, height: cp2.depth, expiry: z.i + hw * 2 + 5 }));
            break;
          }
        }
      }
      function pole(Ls2, H02) {
        var h = H02.p - Ls2.p, b = H02.i - Ls2.i;
        return h >= 4 * a && b >= 2 && b <= 15 && h / b >= 0.5 * a ? h : 0;
      }
      q = last(4);
      if (q && z.t === "H" && q[0].t === "L") {
        var ph = pole(q[0], q[1]), H0 = q[1], F1 = q[2], F2 = q[3];
        if (ph && H0.p - F1.p <= 0.5 * ph && F2.p <= H0.p + 0.25 * a && F2.p >= F1.p + 0.5 * (H0.p - F1.p) && F2.i - H0.i <= 30) {
          var up = line(H0, F2);
          if (up.k <= 0.05 * a) add("bullFlag", s, q, o({ upper: up, lower: par(up, F1), trigger: up, stop: F1.p, height: ph, expiry: F2.i + 15 }));
        }
      }
      q = last(5);
      if (q && z.t === "L" && q[0].t === "L") {
        var ph2 = pole(q[0], q[1]), P0 = q[1], P1 = q[2], P2 = q[3], P3 = q[4];
        if (ph2 && P0.p - P1.p <= 0.5 * ph2 && P2.p < P0.p - 0.3 * a && P3.p > P1.p + 0.3 * a && P3.i - P0.i <= 30) {
          var u2 = line(P0, P2), l2b = line(P1, P3);
          add("bullPennant", s, q, o({ upper: u2, lower: l2b, trigger: u2, stop: P1.p, height: ph2, expiry: P3.i + 12 }));
        }
      }
      q = last(5);
      if (q) {
        var Hs = q.filter(function(p) {
          return p.t === "H";
        }), Ls = q.filter(function(p) {
          return p.t === "L";
        });
        if (Hs.length >= 2 && Ls.length >= 2) {
          var U = line(Hs[0], Hs[Hs.length - 1]), Lw = line(Ls[0], Ls[Ls.length - 1]);
          var i0 = q[0].i, i1 = q[4].i, w = i1 - i0;
          var inside = q.every(function(p) {
            return p.t === "H" ? Math.abs(p.p - U.at(p.i)) <= tol : Math.abs(p.p - Lw.at(p.i)) <= tol;
          });
          var g0 = U.at(i0) - Lw.at(i0), g1 = U.at(i1) - Lw.at(i1), du = U.k * w, dl = Lw.k * w;
          var isFlat = function(d) {
            return Math.abs(d) <= tol;
          };
          if (inside && w >= 8 && w <= MAX_W && g0 >= 1.5 * a && g1 > 0) {
            var base = { i: i0, top: U.at(i0), bottom: Lw.at(i0) };
            var two = { upper: U, lower: Lw, height: g0, base, two: true, expiry: i1 + Math.max(10, w / 2) };
            var conv = g1 < 0.85 * g0, div = g1 > 1.15 * g0;
            if (isFlat(du) && isFlat(dl)) {
              if (s > 0) add("rectangle", s, q, o(two));
            } else if (isFlat(du) && dl >= 0.5 * a && conv) add("ascTriangle", s, q, o(two));
            else if (du <= -0.5 * a && dl >= 0.5 * a && conv) {
              if (s > 0) add("symTriangle", s, q, o(two));
            } else if (du >= 0.5 * a && dl <= -0.5 * a && div) {
              if (s > 0) add("expTriangle", s, q, o(two));
            } else if (du < -tol && dl < -tol && conv && U.k < Lw.k)
              add("fallingWedge", s, q, o({ upper: U, lower: Lw, trigger: U, stop: Ls[Ls.length - 1].p, height: Hs[0].p - U.at(i1), wedgeStart: Hs[0].p, expiry: i1 + Math.max(10, w / 2) }));
          }
        }
      }
    }
    function avgVol(i) {
      var sm = 0, k = 0;
      for (var j = Math.max(0, i - VOL_LEN); j < i; j++) {
        var v = num(cs[j].v);
        if (isFinite(v)) {
          sm += v;
          k++;
        }
      }
      return k ? sm / k : null;
    }
    function step(P, i, noConfirm) {
      if (P.status === "invalid" || P.status === "target" || P.status === "expired") return;
      var s = P.s, c = cs[i], hi = s > 0 ? num(c.h) : -num(c.l), lo = s > 0 ? num(c.l) : -num(c.h), cl = s * num(c.c);
      var a = atr[i];
      if (P.status === "candidate") {
        if (P.two) {
          var up = P.upper.at(i), dn = P.lower.at(i);
          if ((cl > up || cl < dn) && noConfirm) P.wicks++;
          else if (cl > up || cl < dn) {
            var bu = cl > up;
            P.status = "confirmed";
            P.confirmedAt = i;
            P.breakDir = bu ? 1 : -1;
            P.trigLv = bu ? up : dn;
            P.entry = cl;
            P.stop = bu ? dn : up;
            P.target = bu ? up + P.height : dn - P.height;
          } else if (hi > up || lo < dn) P.wicks++;
          else if (i > P.expiry || up <= dn) {
            P.status = "expired";
            P.endedAt = i;
            P.reason = "expired";
          }
        } else {
          var tg = P.trigger.at(i);
          if (cl > tg && noConfirm) P.wicks++;
          else if (cl > tg) {
            P.status = "confirmed";
            P.confirmedAt = i;
            P.breakDir = 1;
            P.entry = cl;
            P.trigLv = tg;
            P.stop = P.stopLv;
            P.target = P.id === "fallingWedge" || P.id === "risingWedge" ? Math.max(P.wedgeStart, tg + 0.5 * a) : tg + P.height;
          } else if (hi > tg) P.wicks++;
          else if (cl < P.stopLv) {
            P.status = "invalid";
            P.endedAt = i;
            P.reason = "stop";
          } else if (i > P.expiry) {
            P.status = "expired";
            P.endedAt = i;
            P.reason = "expired";
          }
        }
        if (P.confirmedAt === i) {
          var av = avgVol(i), v = num(c.v);
          P.volRatio = av && isFinite(v) && av > 0 ? v / av : null;
        }
        return;
      }
      var d = P.breakDir;
      var H = d > 0 ? hi : -lo, L = d > 0 ? lo : -hi, C = d * cl, T = d * P.target, S = d * P.stop, E = d * P.trigLv;
      var O = d * s * num(c.o);
      if (L <= S || C < S) {
        P.status = "invalid";
        P.endedAt = i;
        P.reason = "stop";
        P.exitB = d * Math.min(O, S);
        return;
      }
      if (H >= T) {
        P.status = "target";
        P.endedAt = i;
        P.exitB = O > T ? d * O : P.target;
        return;
      }
      if (C < E && i - P.confirmedAt <= 3) {
        P.status = "invalid";
        P.endedAt = i;
        P.reason = "fakeout";
        P.exitB = d * C;
        if (P.retest === "none") P.retest = "failed";
        return;
      }
      if (P.retest === "none" && i - P.confirmedAt <= 15 && L <= E + RETEST_ATR * a) P.retest = C >= E ? "held" : "failed";
    }
    for (var t = 0; t <= end; t++) {
      for (var f = 0; f < found.length; f++) if (found[f].foundAt < t) step(found[f], t);
      var pi = t - PIV;
      if (pi < PIV || !LM) continue;
      var isH = LM.isSwingHigh(cs, pi, PIV), isL = LM.isSwingLow(cs, pi, PIV);
      [isH ? { i: pi, p: num(cs[pi].h), t: "H" } : null, isL ? { i: pi, p: num(cs[pi].l), t: "L" } : null].forEach(function(p) {
        if (!p) return;
        var prev = pv[pv.length - 1];
        if (prev && prev.t === p.t) {
          if (p.t === "H" && p.p > prev.p || p.t === "L" && p.p < prev.p) pv[pv.length - 1] = p;
          else return;
        } else pv.push(p);
        if (pv.length > 12) pv.shift();
        var before = found.length;
        templates(t, 1);
        templates(t, -1);
        for (var q2 = before; q2 < found.length; q2++) for (var j = found[q2].last + 1; j <= t; j++) step(found[q2], j, j < t);
      });
    }
    var out = found.filter(function(P) {
      if (P.id === "doubleBottom" || P.id === "doubleTop") return !found.some(function(Q) {
        return (Q.id === "tripleBottom" || Q.id === "tripleTop" || Q.id === "headShoulders" || Q.id === "inverseHeadShoulders") && Q.s === P.s && Q.last === P.last;
      });
      if (P.id === "bullFlag" || P.id === "bearFlag") return !found.some(function(Q) {
        return Q.id === (P.id === "bullFlag" ? "bullPennant" : "bearPennant") && Q.pts[0].i === P.pts[0].i && Q.pts[1].i === P.pts[1].i;
      });
      return true;
    });
    return out.map(function(P) {
      return publish(P, end);
    });
  }
  function publish(P, end) {
    var s = P.s, d = (P.breakDir || 1) * s;
    var to = P.confirmedAt != null ? P.confirmedAt : P.endedAt != null ? P.endedAt : end;
    var L = function(ln) {
      return ln ? { a: { i: P.first, p: s * ln.at(P.first) }, b: { i: to, p: s * ln.at(to) } } : null;
    };
    var neckAt = P.trigger ? s * P.trigger.at(P.confirmedAt != null ? P.confirmedAt : to) : null;
    return {
      id: P.id,
      kind: P.kind,
      type: P.type,
      dir: P.dir,
      status: P.status,
      reason: P.reason,
      from: P.first,
      last: P.last,
      foundAt: P.foundAt,
      confirmedAt: P.confirmedAt,
      endedAt: P.endedAt,
      breakDir: P.breakDir == null ? null : d > 0 ? "up" : "down",
      points: P.pts,
      upper: L(s > 0 ? P.upper : P.lower),
      lower: L(s > 0 ? P.lower : P.upper),
      trigger: neckAt,
      entry: P.entry == null ? null : s * P.entry,
      level: P.trigLv == null ? null : s * P.trigLv,
      stop: P.stop == null ? s * P.stopLv : s * P.stop,
      target: P.target == null ? null : s * P.target,
      height: P.height,
      base: P.base ? { i: P.base.i, top: s > 0 ? P.base.top : -P.base.bottom, bottom: s > 0 ? P.base.bottom : -P.base.top } : null,
      atr: P.atr,
      ctx: P.ctx,
      ctxSrc: P.ctxSrc,
      wicks: P.wicks,
      volRatio: P.volRatio,
      vol: P.volRatio == null ? null : P.volRatio >= VOL_OK ? "yes" : "no",
      retest: P.retest,
      exit: P.exitB == null ? null : s * P.exitB
    };
  }
  function plan(p, costs) {
    costs = costs || {};
    var fee = (costs.feePct || 0) / 100, slip = (costs.slipPct || 0) / 100;
    function rr(side, entry, stop, target) {
      var sg = side === "long" ? 1 : -1, risk = sg * (entry - stop), rew = sg * (target - entry), cost = entry * (fee + 2 * slip);
      if (!(risk > 0) || !(rew > 0)) return null;
      return {
        side,
        entry,
        stop,
        target,
        rr: rew / risk,
        rrNet: (rew - cost) / (risk + cost),
        rrBelow1: (rew - cost) / (risk + cost) < 1,
        costShare: rew > 0 ? cost / rew : null
      };
    }
    var buf = 0.1 * (p.atr || 0), out = { long: null, short: null };
    var up, dn;
    if (p.upper && p.lower) {
      var at = p.confirmedAt != null ? p.confirmedAt : p.foundAt;
      up = lerp(p.upper, at);
      dn = lerp(p.lower, at);
    }
    var h = p.height;
    var tb = p.dir;
    if (tb === "both" || p.id === "rectangle") {
      out.long = rr("long", up, dn - buf, up + h);
      out.short = rr("short", dn, up + buf, dn - h);
    } else if (tb === "up") {
      var e = p.entry != null ? p.entry : p.trigger, st = p.stop;
      out.long = rr("long", e, st - buf, p.target != null ? p.target : e + h);
      out.short = rr("short", st, e + buf, st - h);
    } else {
      var e2 = p.entry != null ? p.entry : p.trigger, st2 = p.stop;
      out.short = rr("short", e2, st2 + buf, p.target != null ? p.target : e2 - h);
      out.long = rr("long", st2, e2 - buf, st2 + h);
    }
    return out;
  }
  function lerp(ln, i) {
    var k = (ln.b.p - ln.a.p) / (ln.b.i - ln.a.i || 1);
    return ln.a.p + k * (i - ln.a.i);
  }
  function stats(list, costs) {
    costs = costs || {};
    var fee = (costs.feePct || 0) / 100, slip = (costs.slipPct || 0) / 100, MIN_N = 30;
    function blank() {
      return { found: 0, confirmed: 0, target: 0, stop: 0, fakeout: 0, open: 0, closed: 0, sumR: 0, avgR: null, hit: null, small: true };
    }
    function addTo(b, p) {
      b.found++;
      if (p.confirmedAt == null) return;
      b.confirmed++;
      if (p.exit == null) {
        b.open++;
        return;
      }
      var up = p.breakDir === "up", risk = up ? p.entry - p.stop : p.stop - p.entry;
      if (!(risk > 0)) return;
      var move = up ? p.exit - p.entry : p.entry - p.exit, cost = p.entry * (fee + 2 * slip);
      b.closed++;
      b.sumR += (move - cost) / risk;
      if (p.status === "target") b.target++;
      else if (p.reason === "fakeout") b.fakeout++;
      else b.stop++;
    }
    function fin(b) {
      b.avgR = b.closed ? b.sumR / b.closed : null;
      b.hit = b.closed ? b.target / b.closed : null;
      b.small = b.closed < MIN_N;
      delete b.sumR;
      return b;
    }
    var by = {}, all = blank();
    list.forEach(function(p) {
      var e = by[p.id] || (by[p.id] = { all: blank(), volYes: blank(), volNo: blank(), retestHeld: blank(), retestNone: blank() });
      addTo(e.all, p);
      addTo(all, p);
      if (p.vol === "yes") addTo(e.volYes, p);
      else if (p.vol === "no") addTo(e.volNo, p);
      if (p.retest === "held") addTo(e.retestHeld, p);
      else if (p.retest === "none") addTo(e.retestNone, p);
    });
    Object.keys(by).forEach(function(k) {
      Object.keys(by[k]).forEach(function(q) {
        fin(by[k][q]);
      });
    });
    return { by, all: fin(all), minN: MIN_N, costs: { feePct: costs.feePct || 0, slipPct: costs.slipPct || 0 } };
  }
  function mirror(cs, K) {
    return cs.map(function(c) {
      return { t: c.t, o: K - c.o, h: K - c.l, l: K - c.h, c: K - c.c, v: c.v };
    });
  }
  function pickActive(list, max) {
    var live = list.filter(function(p) {
      return p.status === "candidate" || p.status === "confirmed";
    });
    live.sort(function(a, b) {
      return (b.status === "confirmed") - (a.status === "confirmed") || b.foundAt - a.foundAt;
    });
    var out = [];
    live.forEach(function(p) {
      if (out.length >= (max || 2)) return;
      if (out.some(function(q) {
        return !(p.last < q.from || p.from > q.last);
      })) return;
      out.push(p);
    });
    return out;
  }
  var api = { DEF, MIRROR, PAIRS, PIV, TOL, VOL_OK, analyze, plan, stats, mirror, pickActive, atrSeries };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  return api;
})();
