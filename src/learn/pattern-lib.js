/**
 * Lotwise v4.3.0 – pattern library: learning images from REAL candles (src/learn/pattern-lib-data.js), drawn with the
 * lines and status of the SAME detectors as the chart (LotwiseChartPatterns / LotwiseCandles). Used by course stage 10,
 * the cheat sheet and the practice modes. Every picture: Long reading AND Short reading. Never a signal.
 */
var LotwisePatLibUI = (function (root) {
  "use strict";
  var D = root.LotwisePatLib, CP = root.LotwiseChartPatterns, CA = root.LotwiseCandles;
  var N = root.LotwisePatI18n, R = root.LotwiseCandleRules, I = root.LotwisePatLibI18n;
  var W = 320, H = 168;
  var GREEN = "#22C55E", RED = "#EF4444", DOJI = "#CBD5E1", AMBER = "#F59E0B", BLUE = "#60A5FA", MUTED = "#94A3B8";
  var COSTS = { feePct: 0.1, slipPct: 0.05 };

  /* candle pairs (Long picture ↔ Short picture); one-sided patterns use the same real candles mirrored */
  var CPAIR = { hammer: "hangingMan", invertedHammer: "shootingStar", bullMarubozu: "bearMarubozu", bullBeltHold: "bearBeltHold",
    bullEngulfing: "bearEngulfing", bullHarami: "bearHarami", bullHaramiCross: "bearHaramiCross", piercingLine: "darkCloudCover",
    tweezerBottom: "tweezerTop", bullKicker: "bearKicker", bullSeparatingLines: "bearSeparatingLines", morningStar: "eveningStar",
    morningDojiStar: "eveningDojiStar", bullAbandonedBaby: "bearAbandonedBaby", threeWhiteSoldiers: "threeBlackCrows",
    threeInsideUp: "threeInsideDown", threeOutsideUp: "threeOutsideDown", bullThreeLineStrike: "bearThreeLineStrike",
    risingThreeMethods: "fallingThreeMethods", upsideTasukiGap: "downsideTasukiGap", bullIslandReversal: "bearIslandReversal",
    bullTriStar: "bearTriStar", bullBreakaway: "bearBreakaway", dragonflyDoji: "gravestoneDoji" };
  var CMATE = {}; Object.keys(CPAIR).forEach(function (k) { CMATE[k] = CPAIR[k]; CMATE[CPAIR[k]] = k; });
  var GMATE = {}; if (CP) Object.keys(CP.MIRROR).forEach(function (k) { GMATE[k] = CP.MIRROR[k]; GMATE[CP.MIRROR[k]] = k; });

  /* chapter → patterns (stage 10) */
  var GROUPS = {
    chartRev: ["doubleBottom", "doubleTop", "tripleBottom", "tripleTop", "inverseHeadShoulders", "headShoulders", "roundingBottom", "roundingTop", "cupHandle", "inverseCupHandle"],
    chartCont: ["bullFlag", "bearFlag", "bullPennant", "bearPennant", "ascTriangle", "descTriangle", "symTriangle", "expTriangle", "rectangle", "fallingWedge", "risingWedge"],
    candleOne: ["hammer", "hangingMan", "invertedHammer", "shootingStar", "doji", "dragonflyDoji", "gravestoneDoji", "longLeggedDoji", "spinningTop", "bullMarubozu", "bearMarubozu", "bullBeltHold", "bearBeltHold"],
    candleMulti: null // all others, filled below
  };
  if (CA) {
    var one = {}; GROUPS.candleOne.forEach(function (k) { one[k] = 1; });
    GROUPS.candleMulti = CA.DEF.map(function (d) { return d.id; }).filter(function (k) { return !one[k]; });
  }
  var CHAPTER = { "10.2": ["chart", "chartRev"], "10.3": ["chart", "chartCont"], "10.4": ["candle", "candleOne"], "10.5": ["candle", "candleMulti"] };
  /* v4.2: one lesson per pattern (pair) – the cards live in their own lesson (10.7 …); the overview chapters 10.2–10.5
     link to those lessons and keep only the cards of the rarer patterns that have no lesson of their own. */
  var PL = root.LotwisePatLessons || null, OVERVIEW = {};
  if (PL) {
    var inLesson = { chart: {}, candle: {} };
    PL.LIST.forEach(function (x) {
      GROUPS["L" + x[0]] = x[2]; CHAPTER[x[0]] = [x[1], "L" + x[0]];
      x[2].forEach(function (id) { inLesson[x[1]][id] = x[0]; });
    });
    Object.keys(PL.OVERVIEW).forEach(function (ch) {
      var g = CHAPTER[ch]; if (!g) return;
      var rest = (GROUPS[g[1]] || []).filter(function (id) { return !inLesson[g[0]][id]; });
      GROUPS["O" + ch] = rest; CHAPTER[ch] = [g[0], "O" + ch]; OVERVIEW[ch] = PL.OVERVIEW[ch];
    });
  }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function n1(x) { return Math.round(x * 10) / 10; }
  function t(l, k, v) { return I.t(l, k, v); }

  function decode(w, mir) {
    var cs = w.p.map(function (r, k) { return { t: w.t0 + k * w.tfMs, o: w.lo + r[0] * w.st, h: w.lo + r[1] * w.st, l: w.lo + r[2] * w.st, c: w.lo + r[3] * w.st, v: r[4] }; });
    if (!mir) return cs;
    var K = 2 * w.lo + 20000 * w.st; // mirror inside the same price band
    return cs.map(function (c) { return { t: c.t, o: K - c.o, h: K - c.l, l: K - c.h, c: K - c.c, v: c.v }; });
  }

  /** Which real example to draw for pattern `id` and reading side ("long" | "short"). */
  function pick(kind, id, side) {
    if (!D) return null;
    if (kind === "chart") {
      var def = CP.DEF[id]; if (!def) return null;
      var dir = def[1];
      if (dir === "both") { var w2 = D.chart[id + ":" + (side === "long" ? "up" : "down")]; return w2 ? { id: id, w: w2, mir: false } : null; }
      var own = (dir === "up") === (side === "long");
      var pid = own ? id : GMATE[id] || id;
      var w = D.chart[pid];
      return w ? { id: pid, w: w, mir: false } : null;
    }
    var d = CA.BY_ID[id]; if (!d) return null;
    if (!d.dir) { var k = id + ":" + (side === "long" ? "down" : "up"); var wn = D.candle[k] || D.candle[id + ":side"]; return wn ? { id: id, w: wn, mir: false, ctx: wn.ctx } : null; }
    var ownC = (d.dir === "bull") === (side === "long");
    if (ownC) return D.candle[id] ? { id: id, w: D.candle[id], mir: false } : null;
    var mate = CMATE[id];
    if (mate && D.candle[mate]) return { id: mate, w: D.candle[mate], mir: false };
    return D.candle[id] ? { id: id, w: D.candle[id], mir: true } : null;  // one-sided: same real candles mirrored
  }

  function scale(cs, extra) {
    var lo = Infinity, hi = -Infinity;
    cs.forEach(function (c) { lo = Math.min(lo, c.l); hi = Math.max(hi, c.h); });
    (extra || []).forEach(function (p) { if (p != null && isFinite(p)) { lo = Math.min(lo, p); hi = Math.max(hi, p); } });
    var pad = (hi - lo) * 0.06 || 1, top = 22, bot = H - 22;
    var step = (W - 16) / cs.length;
    return { x: function (i) { return n1(8 + step * (i + 0.5)); }, y: function (p) { return n1(bot - (p - (lo - pad)) / ((hi + pad) - (lo - pad)) * (bot - top)); },
      w: Math.max(1.6, Math.min(9, step * 0.64)), step: step };
  }
  function candles(cs, sc, dimFrom) {
    var s = "";
    cs.forEach(function (c, i) {
      var col = c.c > c.o ? GREEN : c.c < c.o ? RED : DOJI, x = sc.x(i), yt = sc.y(Math.max(c.o, c.c)), yb = sc.y(Math.min(c.o, c.c));
      var op = dimFrom != null && i > dimFrom ? ' opacity="0.45"' : "";
      s += '<g' + op + '><line x1="' + x + '" y1="' + sc.y(c.h) + '" x2="' + x + '" y2="' + sc.y(c.l) + '" stroke="' + col + '" stroke-width="1"/>' +
        '<rect x="' + n1(x - sc.w / 2) + '" y="' + yt + '" width="' + n1(sc.w) + '" height="' + Math.max(1, n1(yb - yt)) + '" fill="' + col + '"/></g>';
    });
    return s;
  }
  function line(x1, y1, x2, y2, col, dash, w) {
    return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + col + '" stroke-width="' + (w || 1.4) + '"' + (dash ? ' stroke-dasharray="4 3"' : "") + "/>";
  }
  function text(x, y, s, col, size, anchor) {
    return '<text x="' + n1(x) + '" y="' + n1(y) + '" fill="' + col + '" font-size="' + (size || 10) + '" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + esc(s) + "</text>";
  }
  function frame(inner, aria) {
    return '<svg class="pl-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(aria) + '" direction="ltr" style="direction:ltr">' +
      '<rect width="' + W + '" height="' + H + '" fill="#0B1220" rx="6"/>' + inner + "</svg>";
  }
  function fmtDate(ms) { var d = new Date(ms); return d.toISOString().slice(0, 10); }
  function sym(s) { return s.replace("USDT", "/USDT"); }

  /** Analyse the drawn window with the chart detector (same engine as the chart) and return the matching pattern. */
  function chartFind(cs, pk) {
    var w = pk.w, id = pk.id;
    var list = CP.analyze(cs);
    return list.filter(function (q) { return q.id === id && q.from === w.from && q.last === w.last; })[0] || null;
  }

  /**
   * One learning figure. opts: { lang, bare (no labels: quiz) }. Returns { svg, caption, pattern, pick } or null.
   */
  function figure(kind, id, side, opts) {
    opts = opts || {};
    var l = opts.lang || "en", pk = pick(kind, id, side);
    if (!pk) return null;
    var full = decode(pk.w, pk.mir), out = "", cap, pat = null, name;
    if (kind === "chart") {
      pat = chartFind(full, pk);
      if (!pat) return null;
      var a = Math.max(0, pat.from - 18), b = full.length - 1;
      var cs = full.slice(a, b + 1);
      var sc = scale(cs, [pat.stop, pat.target]);
      var X = function (i) { return sc.x(i - a); };
      out += candles(cs, sc, null);
      if (!opts.bare) {
        [pat.upper, pat.lower].forEach(function (ln) { if (ln) out += line(X(ln.a.i), sc.y(ln.a.p), X(ln.b.i), sc.y(ln.b.p), BLUE, false, 1.6); });
        if (pat.trigger != null && !(pat.upper && pat.lower && CP.DEF[pat.id][1] === "both")) out += line(X(pat.from), sc.y(pat.trigger), X(pat.confirmedAt), sc.y(pat.trigger), AMBER, false, 1.4);
        var c0 = pat.confirmedAt, xe = X(full.length - 1);
        if (pat.stop != null) out += line(X(c0), sc.y(pat.stop), xe, sc.y(pat.stop), RED, true) + text(xe, sc.y(pat.stop) - 3, t(l, "stop"), "#FCA5A5", 8, "end");
        if (pat.target != null) out += line(X(c0), sc.y(pat.target), xe, sc.y(pat.target), GREEN, true) + text(xe, sc.y(pat.target) - 3, t(l, "target"), "#86EFAC", 8, "end");
        out += '<circle cx="' + X(c0) + '" cy="' + sc.y(full[c0].c) + '" r="3.2" fill="none" stroke="' + AMBER + '" stroke-width="1.4"/>';
        name = N.chartName(pat.id, l);
        var st = pat.status === "invalid" ? (pat.reason === "fakeout" ? "Fakeout" : t(l, "st_invalid")) : t(l, "st_" + pat.status);
        out += text(8, 14, name + " · " + st, "#E4E8E5", 10);
      }
      cap = t(l, "src", { sym: sym(pk.w.sym), tf: pk.w.tf, date: fmtDate(full[pat.from].t) });
    } else {
      var at = pk.w.at, from = pk.w.from, a2 = Math.max(0, from - 16), cs2 = full.slice(a2);
      var sc2 = scale(cs2);
      var X2 = function (i) { return sc2.x(i - a2); };
      out += candles(cs2, sc2, at - a2);
      if (!opts.bare) {
        var hi = -Infinity, lo = Infinity;
        for (var k = from; k <= at; k++) { hi = Math.max(hi, full[k].h); lo = Math.min(lo, full[k].l); }
        var x1 = X2(from) - sc2.step * 0.6, x2 = X2(at) + sc2.step * 0.6;
        out += '<rect x="' + n1(x1) + '" y="' + sc2.y(hi) + '" width="' + n1(x2 - x1) + '" height="' + n1(sc2.y(lo) - sc2.y(hi)) + '" fill="rgba(245,158,11,0.12)" stroke="' + AMBER + '" stroke-width="1.2" rx="2"/>';
        name = N.candleName(pk.id, l) + (pk.mir ? " (" + t(l, "mirrored") + ")" : "");
        out += text(8, 14, name, "#E4E8E5", 10);
        out += line(X2(at) + sc2.step * 0.6, 20, X2(at) + sc2.step * 0.6, H - 20, MUTED, true, 0.8);
      }
      cap = t(l, "src", { sym: sym(pk.w.sym), tf: pk.w.tf, date: fmtDate(full[at].t) }) + (pk.mir ? " · " + t(l, "mirrored") : "");
    }
    var aria = (kind === "chart" ? N.chartName(pk.id, l) : N.candleName(pk.id, l)) + " – " + cap;
    return { svg: frame(out, opts.bare ? t(l, "q1") : aria), caption: cap, pattern: pat, pick: pk, candles: full };
  }

  /* ———————————————— learning plan (Long AND Short) from the real example ———————————————— */
  function fmtP(x) { var a = Math.abs(x); return a >= 1000 ? x.toFixed(1) : a >= 10 ? x.toFixed(2) : a >= 1 ? x.toFixed(3) : x.toPrecision(4); }
  function candlePlan(full, w) {
    var hi = -Infinity, lo = Infinity;
    for (var k = w.from; k <= w.at; k++) { hi = Math.max(hi, full[k].h); lo = Math.min(lo, full[k].l); }
    var h = hi - lo, fee = COSTS.feePct / 100, slip = COSTS.slipPct / 100;
    function rr(side, e, s, tg) { var g = side === "long" ? 1 : -1, risk = g * (e - s), rew = g * (tg - e), cost = e * (fee + 2 * slip); return { side: side, entry: e, stop: s, target: tg, rr: rew / risk, rrNet: (rew - cost) / (risk + cost), rrBelow1: (rew - cost) / (risk + cost) < 1 }; }
    return { long: rr("long", hi, lo, hi + h), short: rr("short", lo, hi, lo - h) };
  }
  function planHtml(pl, l, symb) {
    var rows = ["long", "short"].map(function (s) {
      var p = pl[s]; if (!p) return "";
      var href = "/calculator/?pair=" + encodeURIComponent(symb) + "&entry=" + fmtP(p.entry) + "&stop=" + fmtP(p.stop) + "&tp=" + fmtP(p.target) + "&side=" + s.toUpperCase() + "&from=pattern";
      return '<div class="pl-plan ' + s + '"><b>' + esc(t(l, s === "long" ? "longR" : "shortR")) + "</b>" +
        "<span>" + esc(t(l, "entry")) + " " + fmtP(p.entry) + "</span><span>" + esc(t(l, "stop")) + " " + fmtP(p.stop) + "</span><span>" + esc(t(l, "target")) + " " + fmtP(p.target) + "</span>" +
        '<span class="' + (p.rrBelow1 ? "bad" : "") + '">' + esc(t(l, "rr")) + " " + p.rrNet.toFixed(2) + (p.rrBelow1 ? " · " + esc(t(l, "rrLow")) : "") + "</span>" +
        '<a class="btn ghost" href="' + esc(href) + '">' + esc(t(l, "calc")) + "</a></div>";
    }).join("");
    return rows + '<p class="hint">' + esc(t(l, "planNote")) + "</p>";
  }

  /* ———————————————— own statistics ———————————————— */
  function statRow(label, r, l) {
    if (!r) return "";
    var small = r[4] < D.meta.minN;
    return "<tr><th>" + esc(label) + "</th><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + "</td><td>" +
      (r[5] == null ? "—" : (r[5] >= 0 ? "+" : "") + r[5].toFixed(2) + " R") + (small ? ' <small class="warn">' + esc(t(l, "small")) + "</small>" : "") + "</td></tr>";
  }
  function statsHtml(kind, id, l) {
    var s = D && D.stats[kind][id];
    if (kind === "candle" && !CA.BY_ID[id].dir) return '<p class="hint">' + esc(t(l, "noStats")) + "</p>";
    if (!s) return "";
    var m = D.meta;
    var head = "<tr><th>" + esc(t(l, "tf")) + "</th><th>" + esc(t(l, "found")) + "</th><th>" + esc(t(l, "confd")) + "</th><th>" + esc(t(l, "tgt")) + "</th><th>" + esc(t(l, "stp")) + "</th><th>" + esc(t(l, "avgR")) + "</th></tr>";
    var body = m.tfs.map(function (tf) { return statRow(tf, s[tf], l); }).join("");
    if (kind === "chart") body += statRow(t(l, "volYes"), s.volYes, l) + statRow(t(l, "volNo"), s.volNo, l) + statRow(t(l, "retHeld"), s.retHeld || s.retestHeld, l) + statRow(t(l, "retNone"), s.retNone || s.retestNone, l);
    return '<p class="hint">' + esc(t(l, "statsLead", { n: m.candles.toLocaleString(l), syms: m.symbols.length + " Coins", from: m.from, to: m.to })) + "</p>" +
      '<div class="pl-tablewrap"><table class="pl-stats">' + head + body + "</table></div>" + (kind === "chart" ? '<p class="hint">' + esc(t(l, "retNote")) + "</p>" : "");
  }

  /* ———————————————— rule card texts ———————————————— */
  var LINE = { doubleBottom: "neck", doubleTop: "neck", tripleBottom: "neck", tripleTop: "neck", headShoulders: "neck", inverseHeadShoulders: "neck",
    roundingBottom: "rim", roundingTop: "rim", cupHandle: "rim", inverseCupHandle: "rim" };
  function mistakeKey(kind, id) {
    if (kind === "chart") {
      if (/Wedge$/.test(id)) return "m_wedge";
      if (/Triangle$|^rectangle$/.test(id)) return "m_tri";
      if (/Flag$|Pennant$/.test(id)) return "m_cont";
      return "m_rev";
    }
    var d = CA.BY_ID[id];
    return d.type === "indecision" ? "m_ind" : d.type === "continuation" ? "m_contC" : "m_ctx";
  }
  function recog(kind, id, l) { return kind === "chart" ? N.chartRule(id, l) : R.rule(id, l, CA.BY_ID[id].ctx); }
  function name(kind, id, l) { return kind === "chart" ? N.chartName(id, l) : N.candleName(id, l); }

  /* ———————————————— quiz: 2 questions per pattern ———————————————— */
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function quiz(kind, id, l) {
    var pool = kind === "chart" ? Object.keys(CP.DEF) : CA.DEF.map(function (d) { return d.id; });
    var mate = kind === "chart" ? GMATE[id] : CMATE[id];
    var others = pool.filter(function (k) { return k !== id && k !== mate; });
    var h = hash(id), d1 = others[h % others.length], d2 = others[(h >>> 5) % others.length];
    if (d2 === d1) d2 = others[(h % others.length + 1) % others.length];
    var opts = [id, d1, d2], rot = h % 3;
    opts = opts.slice(rot).concat(opts.slice(0, rot));
    var q1 = { q: t(l, "q1"), fig: true, a: opts.map(function (k) { return name(kind, k, l); }), c: opts.indexOf(id) };
    var q2;
    if (kind === "chart") {
      var o2 = t(l, "q2c").slice(), r2 = (h >>> 3) % 3; o2 = o2.slice(r2).concat(o2.slice(0, r2));
      q2 = { q: t(l, "q2chart"), a: o2, c: o2.indexOf(t(l, "q2c")[0]) };
    } else {
      var ctx = CA.BY_ID[id].ctx, co = t(l, "ctxOpt");
      var keys = ["down", "up", "any"]; if (keys.indexOf(ctx) < 0) keys = [ctx, ctx.indexOf("down") === 0 ? "up" : "down", "any"];
      var r3 = (h >>> 3) % 3; keys = keys.slice(r3).concat(keys.slice(0, r3));
      q2 = { q: t(l, "q2candle"), a: keys.map(function (k) { return co[k]; }), c: keys.indexOf(ctx) };
    }
    return [q1, q2];
  }

  function replayHref(pk, ch) {
    var w = pk.w, base = w.sym.replace("USDT", "");
    var start = w.t0 + Math.max(0, w.from) * w.tfMs; // the trade page starts Replay 40 candles before this
    return "/trade/?from=learn&ch=" + encodeURIComponent(ch || "10") + "&ex=binance&sym=" + encodeURIComponent(base) + "&tf=" + encodeURIComponent(w.tf) +
      "&at=" + start + "&ov=none&pat=" + (pk.w.status != null ? "chart" : "candle") + "&mode=replay";
  }

  /** Full card body for one pattern (rendered when the card is opened). */
  function cardBody(kind, id, l, ch) {
    var figs = ["long", "short"].map(function (s) { return { side: s, f: figure(kind, id, s, { lang: l }) }; });
    var h = "";
    if (!figs[0].f && !figs[1].f) {
      h += '<p class="pl-noreal">' + esc(t(l, "noReal", { n: D.meta.candles.toLocaleString(l) })) + "</p>";
    } else {
      h += '<div class="duo pl-duo">' + figs.map(function (x) {
        if (!x.f) return '<div class="fig"><p class="pl-noreal">' + esc(t(l, "noReal", { n: D.meta.candles.toLocaleString(l) })) + "</p></div>";
        return '<div class="fig" data-pl-fig="' + esc(id + "-" + x.side) + '">' + x.f.svg + '<p class="fig-cap"><b>' + esc(t(l, x.side === "long" ? "longR" : "shortR")) + "</b> · " +
          esc(kind === "chart" ? N.chartName(x.f.pick.id, l) : N.candleName(x.f.pick.id, l) + (!CA.BY_ID[id].dir ? " · " + t(l, x.side === "long" ? "afterFall" : "afterRise") : "")) +
          "<br><small>" + esc(x.f.caption) + "</small></p></div>";
      }).join("") + "</div>";
      if (figs.some(function (x) { return x.f && x.f.pick.mir; })) h += '<p class="hint">' + esc(t(l, "oneSide")) + "</p>";
    }
    h += "<h4>" + esc(t(l, "recog")) + "</h4><p>" + esc(recog(kind, id, l)) + "</p>";
    h += "<h4>" + esc(t(l, "confirm")) + "</h4><p>" + esc(kind === "chart" ? t(l, "confChart", { line: t(l, "line_" + (LINE[id] || "side")) }) : t(l, "confCandle")) + "</p>";
    h += "<h4>" + esc(t(l, "invalid")) + "</h4><p>" + esc(kind === "chart" ? t(l, "invChart") : t(l, "invCandle")) + "</p>";
    h += "<h4>" + esc(t(l, "mistake")) + "</h4><p>" + esc(t(l, mistakeKey(kind, id))) + "</p>";
    if (kind === "candle" && CA.BY_ID[id].gap) h += '<p class="hint">' + esc(t(l, "gapNote")) + "</p>";
    var f0 = figs[0].f || figs[1].f;
    var hasDir = kind === "chart" || !!CA.BY_ID[id].dir;
    if (f0 && hasDir) {
      var pl = kind === "chart" ? CP.plan(f0.pattern, COSTS) : candlePlan(f0.candles, f0.pick.w);
      h += "<h4>" + esc(t(l, "plan")) + "</h4>" + planHtml(pl, l, f0.pick.w.sym);
    }
    h += '<details class="pl-statbox"><summary>' + esc(t(l, "stats")) + "</summary>" + statsHtml(kind, id, l) + "</details>";
    h += '<div class="pl-quiz"><h4>' + esc(t(l, "quiz")) + "</h4>" + quiz(kind, id, l).map(function (q, qi) {
      var qf = q.fig && f0 ? figure(kind, f0.pick.id === id ? id : id, figs[0].f ? "long" : "short", { lang: l, bare: true }) : null;
      return '<div class="pl-q" data-c="' + q.c + '">' + (qf ? '<div class="fig qfig">' + qf.svg + "</div>" : "") + "<p>" + esc(q.q) + "</p>" +
        q.a.map(function (a, ai) { return '<button type="button" class="btn ghost pl-a" data-a="' + ai + '">' + esc(a) + "</button>"; }).join(" ") +
        '<p class="qmsg pl-msg" aria-live="polite"></p></div>';
    }).join("") + "</div>";
    if (f0) h += '<div class="actions"><a class="btn primary" href="' + esc(replayHref(f0.pick, ch)) + '">' + esc(t(l, "replay")) + "</a></div>";
    h += '<p class="hint">' + esc(t(l, "disclaimer")) + "</p>";
    return h;
  }

  function wireQuiz(el, l) {
    el.querySelectorAll(".pl-a").forEach(function (b) {
      b.addEventListener("click", function () {
        var q = b.closest(".pl-q"), ok = +b.getAttribute("data-a") === +q.getAttribute("data-c");
        q.querySelectorAll(".pl-a").forEach(function (x) { x.classList.remove("ok", "no"); });
        b.classList.add(ok ? "ok" : "no");
        q.querySelector(".pl-msg").textContent = t(l, ok ? "right" : "wrong");
      });
    });
  }

  /** Library section for a chapter: one closed card per pattern, body built on first open (fast on phones). */
  function chapterHtml(ch, l) {
    var g = CHAPTER[ch]; if (!g || !D) return "";
    var kind = g[0], ids = GROUPS[g[1]] || [];
    var links = "";
    if (OVERVIEW[ch]) {
      links = '<nav class="pl-lessons" aria-label="' + esc(t(l, "lessons")) + '"><h4>' + esc(t(l, "lessons")) + "</h4><ul>" + OVERVIEW[ch].map(function (id) {
        var x = PL.BY_ID[id];
        return '<li><a href="#ch-' + id.replace(".", "-") + '">' + esc(id + " · " + x.ids.slice(0, 2).map(function (k) { return name(x.kind, k, l); }).join(" & ")) + "</a></li>";
      }).join("") + "</ul></nav>" + (ids.length ? "<h4>" + esc(t(l, "moreCards")) + "</h4>" : "");
    }
    return '<section class="pl-lib" data-pl-ch="' + esc(ch) + '">' + links + ids.map(function (id) {
      var has = !!(pick(kind, id, "long") || pick(kind, id, "short"));
      return '<details class="pl-card" id="pat-' + esc(id) + '" data-kind="' + kind + '" data-id="' + esc(id) + '"><summary>' + esc(name(kind, id, l)) +
        (has ? "" : ' <small class="muted">· ' + esc(t(l, "noReal").split(".")[0]) + "</small>") + "</summary><div class=\"pl-body\"></div></details>";
    }).join("") + "</section>";
  }
  function mount(root, l, ch) {
    root.querySelectorAll(".pl-card").forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (!d.open) return;
        var b = d.querySelector(".pl-body");
        if (b.getAttribute("data-done")) return;
        b.innerHTML = cardBody(d.getAttribute("data-kind"), d.getAttribute("data-id"), l, ch);
        // v4.0.0: current real example of this pattern (weekly job, same detectors) below the checked standard picture
        var EU = typeof LotwiseExamplesUI !== "undefined" ? LotwiseExamplesUI : null;
        if (EU) { var sl = document.createElement("div"); sl.innerHTML = EU.slotHtml([d.getAttribute("data-kind") + ":" + d.getAttribute("data-id")], ch); var acts = b.querySelector(".actions"); if (acts) acts.parentNode.insertBefore(sl.firstChild, acts); else b.appendChild(sl.firstChild); EU.fill(b.querySelector(".ex-slot"), l, ch); }
        b.setAttribute("data-done", "1");
        wireQuiz(b, l);
      });
      if (location.hash === "#" + d.id) d.open = true;
    });
  }

  return { GROUPS: GROUPS, CHAPTER: CHAPTER, CMATE: CMATE, pick: pick, figure: figure, decode: decode, cardBody: cardBody, chapterHtml: chapterHtml,
    mount: mount, quiz: quiz, candlePlan: candlePlan, statsHtml: statsHtml, replayHref: replayHref };
})(typeof globalThis !== "undefined" ? globalThis : this);
if (typeof module !== "undefined") module.exports = LotwisePatLibUI;
