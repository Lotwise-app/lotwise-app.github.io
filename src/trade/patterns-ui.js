/* Lotwise v4.3.0 – "Patterns & day trading" on /trade/ (Live and Replay). Everything is off by default.
   - Chart patterns (src/chart-patterns.js): at most 2 active, lines + label + status, tap → "Why?" card with the rule card,
     a learning plan Long AND Short (R:R after costs), "Plan in the calculator" and Lotwise's own statistics on these candles.
   - Candle patterns (src/candle-patterns.js): small symbols; filter at zones (default) / reversal / continuation / all; tap → rule + values.
   - Day-trading tools (src/daytrade.js): day lines, sessions (DST), ORB 15/30/60, higher-timeframe filter, liquidity window,
     news marks (data/macro.json, ±15 min), cost check.
   Everything is read as of the last closed candle (Live) or the Replay candle – the same code as the tests, no look-ahead.
   Learning aid – a model's reading, never a signal. */
(function () {
  "use strict";
  if (typeof chart === "undefined" || typeof LotwiseChartPatterns === "undefined" || typeof LotwiseCandles === "undefined" ||
      typeof LotwiseDaytrade === "undefined" || typeof LotwisePatUI18n === "undefined" || typeof LotwisePatI18n === "undefined") return;
  var CP = LotwiseChartPatterns, CA = LotwiseCandles, DT = LotwiseDaytrade, N = LotwisePatI18n, t = LotwisePatUI18n.t;
  var LM = window.LearnMath || null;
  var cv = chart.cv || document.getElementById("chart");
  var box = cv && cv.closest ? cv.closest(".chartbox") : null;
  var wrapEl = cv && cv.parentNode;
  if (!cv || !box || !wrapEl) return;

  var KEYS = ["chart", "candle", "day", "ses", "orb", "mtf", "liq", "news", "cost"];
  var cfg = { chart: false, phist: false, candle: false, cfilter: "zones", day: false, ses: false, orb: false, orbM: 30, mtf: false, liq: false, news: false, cost: false, fee: 0.1, slip: 0.05 };
  try { var raw = JSON.parse(localStorage.getItem("lw_pat") || "null"); if (raw && typeof raw === "object") Object.keys(cfg).forEach(function (k) { if (raw[k] != null && typeof raw[k] === typeof cfg[k]) cfg[k] = raw[k]; }); } catch (e) {}
  if (["zones", "reversal", "continuation", "all"].indexOf(cfg.cfilter) < 0) cfg.cfilter = "zones";
  if ([15, 30, 60].indexOf(cfg.orbM) < 0) cfg.orbM = 30;
  var visitOnly = {};
  // v4.0.0: ?from=learn&pat=chart|candle|day (pattern library card / course) turns that layer on for this visit only – the saved choice is not changed
  try {
    var qp = new URLSearchParams(location.search);
    var pk = qp.get("pat");
    if (qp.get("from") === "learn" && /^(chart|candle|day)$/.test(pk || "")) {
      (pk === "day" ? ["day", "ses"] : [pk]).forEach(function (k) { visitOnly[k] = cfg[k]; cfg[k] = true; });
      if (pk === "candle") { visitOnly.cfilter = cfg.cfilter; cfg.cfilter = "all"; }
    }
  } catch (e) {}
  function save() {
    var out = {}; Object.keys(cfg).forEach(function (k) { out[k] = Object.prototype.hasOwnProperty.call(visitOnly, k) ? visitOnly[k] : cfg[k]; });
    try { localStorage.setItem("lw_pat", JSON.stringify(out)); } catch (e) {}
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function L() { return LotwisePatUI18n.lang(); }
  function liveMode() { return typeof mode === "undefined" || mode === "live"; }
  function tfName() { try { return tf(); } catch (e) { return "1h"; } }
  function tfMs() { try { return Paper.TF_MS[tf()] || 3600000; } catch (e) { return 3600000; } }
  function dec() { try { return typeof pd === "function" ? pd() : 2; } catch (e) { return 2; } }
  function fx(x, d) { return x == null || !isFinite(x) ? "—" : Number(x).toLocaleString(document.documentElement.lang || "en", { minimumFractionDigits: d == null ? dec() : d, maximumFractionDigits: d == null ? dec() : d }); }
  function when(ms, withDate) { try { return typeof fmtTime === "function" ? fmtTime(ms, withDate !== false) : new Date(ms).toISOString().slice(0, 16).replace("T", " "); } catch (e) { return "—"; } }
  function symbol() { try { return base(); } catch (e) { var s = document.getElementById("sym"); return s ? s.value : ""; } }
  function prefix() { var l = L(); return l === "en" ? "/" : "/" + l + "/"; }

  /* ---------------------------------------------------------------- menu */
  var menu = document.createElement("details");
  menu.className = "of-menu pat-menu"; menu.id = "patMenu";
  menu.innerHTML = '<summary id="patMenuL"></summary><div class="of-list">' +
    KEYS.map(function (k) {
      var extra = k === "chart" ? ' <label class="learn-toggle pat-hist"><input type="checkbox" id="pat_phist"> <span id="pat_phistL"></span></label>'
        : k === "candle" ? ' <select id="pat_cfilter" aria-labelledby="pat_candleL"><option value="zones"></option><option value="reversal"></option><option value="continuation"></option><option value="all"></option></select>'
        : k === "orb" ? ' <select id="pat_orbM" aria-labelledby="pat_orbL"><option value="15">15</option><option value="30">30</option><option value="60">60</option></select>' : "";
      return '<span class="pat-row"><label class="learn-toggle"><input type="checkbox" id="pat_' + k + '" data-pat="' + k + '"> <span id="pat_' + k + 'L"></span></label>' + extra + '</span>';
    }).join("") +
    '<span class="pat-row pat-costs" id="patCosts"><label><span id="patFeeL"></span> <input id="pat_fee" type="number" step="0.01" min="0" max="5" inputmode="decimal"></label>' +
    ' <label><span id="patSlipL"></span> <input id="pat_slip" type="number" step="0.01" min="0" max="5" inputmode="decimal"></label></span>' +
    '<p class="hint of-note" id="patNote"></p></div>';
  var anchor = document.getElementById("ofMenu") || document.querySelector(".learn-bar");
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(menu, anchor.nextSibling); else box.insertBefore(menu, wrapEl);
  var msg = document.createElement("p"); msg.className = "hint pat-msg"; msg.id = "patMsg"; msg.hidden = true;
  var liqBox = document.createElement("div"); liqBox.className = "pat-liq"; liqBox.id = "patLiq"; liqBox.hidden = true;
  var why = document.createElement("section"); why.className = "pat-why"; why.id = "patWhy"; why.hidden = true; why.setAttribute("aria-live", "polite");
  wrapEl.parentNode.insertBefore(msg, wrapEl.nextSibling);
  wrapEl.parentNode.insertBefore(liqBox, msg.nextSibling);
  wrapEl.parentNode.insertBefore(why, liqBox.nextSibling);

  function texts() {
    document.getElementById("patMenuL").textContent = t("menu");
    KEYS.forEach(function (k) { document.getElementById("pat_" + k + "L").textContent = t(k); });
    var f = document.getElementById("pat_cfilter").options;
    f[0].textContent = t("fZones"); f[1].textContent = t("fRev"); f[2].textContent = t("fCont"); f[3].textContent = t("fAll");
    document.getElementById("patFeeL").textContent = t("feeL"); document.getElementById("patSlipL").textContent = t("slipL");
    document.getElementById("patNote").textContent = t("note");
    document.getElementById("pat_phistL").textContent = t("hist");
    if (typeof newsSwitch === "function") newsSwitch();
  }
  KEYS.forEach(function (k) {
    var el = document.getElementById("pat_" + k);
    el.checked = !!cfg[k];
    el.addEventListener("change", function () { cfg[k] = el.checked; delete visitOnly[k]; save(); if (k === "news" && el.checked) loadNews(); if (!cfg.chart) closeWhy(); chart.draw(); });
  });
  var ph = document.getElementById("pat_phist"); ph.checked = !!cfg.phist;
  ph.addEventListener("change", function () { cfg.phist = ph.checked; save(); chart.draw(); });
  var cf = document.getElementById("pat_cfilter"); cf.value = cfg.cfilter;
  cf.addEventListener("change", function () { cfg.cfilter = cf.value; delete visitOnly.cfilter; save(); chart.draw(); });
  var om = document.getElementById("pat_orbM"); om.value = String(cfg.orbM);
  om.addEventListener("change", function () { cfg.orbM = +om.value; save(); chart.draw(); });
  [["pat_fee", "fee"], ["pat_slip", "slip"]].forEach(function (p) {
    var el = document.getElementById(p[0]); el.value = String(cfg[p[1]]);
    el.addEventListener("change", function () { var v = parseFloat(String(el.value).replace(",", ".")); if (isFinite(v) && v >= 0 && v <= 5) { cfg[p[1]] = v; save(); if (open) renderWhy(); } else el.value = String(cfg[p[1]]); });
  });
  function say(s) { msg.textContent = s || ""; msg.hidden = !s; }

  /* ---------------------------------------------------------------- data as of the last closed candle */
  var cache = { key: "", pats: [], candles: [], zones: [], htf: null, stats: null };
  function asOfIndex(n) { return liveMode() ? n - 2 : n - 1; }
  function hasRealGaps(d) {
    if (typeof cfdOn === "function") { try { if (cfdOn()) return true; } catch (e) {} }
    var ms = tfMs(), k = 0;
    for (var i = Math.max(1, d.length - 400); i < d.length; i++) if (d[i].t - d[i - 1].t > Math.max(1.5 * ms, 12 * 3600000) && ms <= 86400000) k++;
    return k > 0; // closed sessions (weekend) → the market can gap
  }
  /** higher timeframe from the loaded candles (closed buckets only) */
  var HTF = { "1m": ["15m", 15], "3m": ["1h", 20], "5m": ["1h", 12], "15m": ["1h", 4], "30m": ["4h", 8], "1h": ["4h", 4], "2h": ["1d", 12], "4h": ["1d", 6], "6h": ["1d", 4], "12h": ["1w", 14], "1d": ["1w", 7] };
  function htfCandles(d, e) {
    var h = HTF[tfName()]; if (!h) return null;
    var size = tfMs() * h[1], out = [], cur = null;
    for (var i = 0; i <= e; i++) {
      var c = d[i], b = Math.floor(c.t / size) * size;
      if (!cur || cur.t !== b) { if (cur) out.push(cur); cur = { t: b, o: c.o, h: c.h, l: c.l, c: c.c, v: c.v || 0, n: 1 }; }
      else { cur.h = Math.max(cur.h, c.h); cur.l = Math.min(cur.l, c.l); cur.c = c.c; cur.v += c.v || 0; cur.n++; }
    }
    if (cur && cur.n >= h[1]) out.push(cur); // the running bucket is not closed yet
    return { tf: h[0], candles: out };
  }
  function compute() {
    var d = chart.data || [], n = d.length;
    if (n < 30) return null;
    var e = asOfIndex(n);
    var key = [symbol(), tfName(), mode, n, d[e] && d[e].t, d[e] && d[e].c, cfg.cfilter, cfg.fee, cfg.slip].join("|");
    if (key === cache.key) return cache;
    var cs = d.slice(0, e + 1);
    cache = { key: key, e: e, cs: cs, gaps: hasRealGaps(cs) };
    if (cfg.chart || cfg.candle) {
      cache.pats = cfg.chart ? CP.analyze(cs, e) : [];
      if (cfg.candle) {
        var from = Math.max(0, e - 300);
        cache.candles = CA.scan(cs, { gaps: cache.gaps }, from, e);
        cache.zones = zonesAt(cs, e);
      } else cache.candles = [];
    }
    if (cfg.mtf || cfg.chart) {
      var hc = htfCandles(d, e);
      cache.htf = hc ? { tf: hc.tf, trend: DT.htfTrend(hc.candles, d[e].t + tfMs()) } : null;
    }
    return cache;
  }
  /** zones for the candle filter: S/D zones, open FVGs, order blocks, recent swing levels (± 0.25 ATR) */
  function zonesAt(cs, e) {
    var z = [];
    if (!LM) return z;
    try { LM.findSDZones(cs, e).forEach(function (q) { if (q.status !== "invalid") z.push([q.bottom, q.top]); }); } catch (x) {}
    try { (LM.findOpenFvgs(cs, e) || []).forEach(function (q) { z.push([Math.min(q.bottom, q.top), Math.max(q.bottom, q.top)]); }); } catch (x) {}
    try { (LM.findOrderBlocks(cs, e) || []).forEach(function (q) { if (q.top != null) z.push([q.bottom, q.top]); }); } catch (x) {}
    try {
      var atr = CA.atrSeries(cs)[e] || 0;
      LM.findSwings(cs, e).slice(-12).forEach(function (s) { z.push([s.price - 0.25 * atr, s.price + 0.25 * atr]); });
    } catch (x) {}
    return z;
  }
  function candleShown(p, cs, zones) {
    if (cfg.cfilter === "reversal") return p.type === "reversal";
    if (cfg.cfilter === "continuation") return p.type === "continuation";
    if (cfg.cfilter === "all") return true;
    var lo = Infinity, hi = -Infinity;
    for (var i = p.from; i <= p.i; i++) { lo = Math.min(lo, cs[i].l); hi = Math.max(hi, cs[i].h); }
    return zones.some(function (z) { return lo <= z[1] && hi >= z[0]; });
  }

  /* ---------------------------------------------------------------- drawing */
  var STATUS_COL = { candidate: "#93C5FD", confirmed: "#FBBF24", target: "#7FE0B0", invalid: "#FCA5A5", expired: "#94A3B8" };
  // v4.3: one colour per category on the chart (the status is in the label text); STATUS_COL stays for the "Why?" card
  var CLC = (window.LotwiseClean && LotwiseClean.COLORS) || { pattern: "#2DD4BF", candle: "#E879F9", day: "#94A3B8", orb: "#A5B4FC", news: "#FB7185", asia: "#60A5FA", london: "#C084FC", newyork: "#F59E0B" };
  function addLabel(geo, o) { if (geo && geo.label) geo.label(o); }
  var hits = [];
  function line(g, geo, a, b, col, dash, w) {
    g.save(); g.strokeStyle = col; g.lineWidth = w || 1.6; if (dash) g.setLineDash(dash);
    g.beginPath(); g.moveTo(geo.xOf(a.i), geo.y(a.p)); g.lineTo(geo.xOf(b.i), geo.y(b.p)); g.stroke(); g.restore();
  }
  /** thin dashed line; its label goes through the shared label engine (opt: prio, cat, atRight = label at the right edge) */
  function hline(g, geo, p, x0, x1, col, dash, lbl, opt) {
    var y = Math.round(geo.y(p)) + 0.5, pb = geo.priceBottom || geo.ph; if (y < 0 || y > pb || x1 < 0 || x0 > geo.pw) return;
    var o = opt || {};
    g.save(); g.strokeStyle = col; g.globalAlpha = o.alpha || 0.8; g.setLineDash(dash || [4, 4]); g.lineWidth = 1;
    g.beginPath(); g.moveTo(Math.max(0, x0), y); g.lineTo(Math.min(geo.pw, x1), y); g.stroke();
    g.restore();
    if (lbl) {
      var xr = Math.min(geo.pw, x1);
      addLabel(geo, o.atRight
        ? { text: lbl, bx: xr - 8 - lbl.length * (geo.fs || 11) * 0.62, by: y - (geo.lh || 16) - 1, ax: xr - 4, ay: y, dir: -1, prio: o.prio || 4, order: o.order || 0, col: col, cat: o.cat || "pattern" }
        : { text: lbl, bx: Math.max(4, x0 + 4), by: y - (geo.lh || 16) - 1, ax: Math.max(2, x0 + 4), ay: y, dir: -1, prio: o.prio || 4, order: o.order || 0, col: col, cat: o.cat || "pattern" });
    }
  }
  function idxAt(d, tm) { var lo = 0, hi = d.length - 1; while (lo < hi) { var m = (lo + hi) >> 1; if (d[m].t < tm) lo = m + 1; else hi = m; } return lo; }
  function layer(g, geo) {
    hits = [];
    var any = KEYS.some(function (k) { return cfg[k]; });
    if (!any) { say(""); liqBox.hidden = true; return; }
    var C = compute(); if (!C) return;
    var d = chart.data, e = C.e, notes = [];
    // v4.2: patterns stay in the price area, never over the volume bars (sessions / news lines are time marks and may)
    var pb = geo.priceBottom || (geo.ph - (geo.volH || 0));
    if (cfg.ses) drawSessions(g, geo, d, e);
    g.save(); g.beginPath(); g.rect(0, 0, geo.pw, geo.ph); g.clip();
    if (cfg.news) { var nn = drawNews(g, geo, d, e); if (nn) notes.push(nn); }
    g.save(); g.beginPath(); g.rect(0, 0, geo.pw, pb); g.clip();
    if (cfg.day) drawDayLines(g, geo, C, d, e);
    if (cfg.orb) { var on = drawOrb(g, geo, d, e); if (on) notes.unshift(on); }
    if (cfg.chart) drawPatterns(g, geo, C);
    if (cfg.candle) { drawCandles(g, geo, C); if (!C.gaps) notes.push(t("gapNote")); notes.push(t("candleTap")); }
    g.restore();
    if (cfg.mtf && C.htf) notes.push(t("htf", { tf: C.htf.tf }) + ": " + t(C.htf.trend === "up" ? "up" : C.htf.trend === "down" ? "down" : "side"));
    g.restore();
    if (cfg.liq) drawLiq(C); else liqBox.hidden = true;
    say(notes.join(" · "));
    chart._patHits = hits.length;
  }
  /* v4.3: sessions = a narrow colour band at the time axis (no areas behind the candles); the legend names the colours */
  function drawSessions(g, geo, d, e) {
    var first = d[Math.max(0, geo.first)], last = d[Math.min(e + 1, d.length - 1)];
    if (!first || !last || tfMs() >= 86400000) return;
    var bands = [];
    g.save(); g.beginPath(); g.rect(0, geo.ph, geo.pw, 6); g.clip();
    for (var day = Math.floor(first.t / 864e5) * 864e5; day <= last.t; day += 864e5) {
      DT.sessionsForDay(day).forEach(function (s, k) {
        if (s.end < first.t || s.start > last.t) return;
        var i0 = idxAt(d, s.start), i1 = idxAt(d, s.end) - 1;
        if (i1 < i0) return;
        var x0 = geo.xOf(i0) - chart.bw / 2, x1 = geo.xOf(Math.min(i1, e + 1)) + chart.bw / 2;
        var col = CLC[s.id] || "#94A3B8";
        // overlapping sessions (London / New York) share the band: one half each
        var y0 = geo.ph + 1 + (s.id === "newyork" ? 2 : 0), hh = s.id === "london" || s.id === "newyork" ? 2 : 4;
        g.globalAlpha = 0.85; g.fillStyle = col; g.fillRect(x0, y0, x1 - x0, hh);
        bands.push({ id: s.id, x0: x0, x1: x1 });
      });
    }
    g.restore();
    chart._sesBands = bands;
  }
  function drawDayLines(g, geo, C, d, e) {
    // v4.3: thin dashed lines, the label only at the right edge
    DT.dayLines(C.cs, e).forEach(function (l) {
      var x0 = l.from == null ? 0 : geo.xOf(idxAt(d, l.from)) - chart.bw / 2;
      var main = l.id === "pdh" || l.id === "pdl";
      hline(g, geo, l.price, x0, geo.pw, CLC.day, l.id === "round" ? [1, 5] : [4, 4], t(l.id) + " " + fx(l.price),
        { atRight: true, prio: main ? 3 : 4, cat: "day", alpha: l.id === "round" ? 0.45 : 0.75, order: e });
    });
  }
  function drawOrb(g, geo, d, e) {
    var ms = tfMs(), cur = d[e]; if (!cur) return "";
    if (ms > cfg.orbM * 60000) return t("orbNo", { m: cfg.orbM });
    var day = Math.floor(cur.t / 864e5) * 864e5, out = "";
    DT.sessionsForDay(day).filter(function (s) { return s.id !== "asia" && s.start <= cur.t; }).forEach(function (s) {
      var r = DT.orb(C2(d, e), e, s.start, cfg.orbM, ms);
      if (!r.ok) return;
      var i0 = idxAt(d, s.start), x0 = geo.xOf(i0) - chart.bw / 2, x1 = geo.xOf(r.breakAt != null ? r.breakAt : e) + chart.bw / 2;
      var y0 = geo.y(r.top), y1 = geo.y(r.bottom);
      if (x1 < 0 || x0 > geo.pw) return;
      if (geo.clipBox) { var vb = geo.clipBox({ x: x0, y: Math.min(y0, y1), w: x1 - x0, h: Math.abs(y1 - y0) }); if (vb.w < 1 || vb.h < 1) return; }
      // v4.3: the ORB box counts against the shared zone budget
      if (geo.zoneSlot && !geo.zoneSlot()) return;
      var rgb = (window.LotwiseClean && LotwiseClean.RGB.orb) || "165,180,252";
      g.save(); g.fillStyle = "rgba(" + rgb + ",.06)"; g.strokeStyle = "rgba(" + rgb + ",.6)"; g.setLineDash(r.complete ? [] : [3, 3]);
      g.fillRect(x0, y0, x1 - x0, y1 - y0); g.strokeRect(Math.round(x0) + .5, Math.round(y0) + .5, Math.round(x1 - x0), Math.round(y1 - y0));
      g.restore();
      if (chart._frame) { var zb = { x: x0, y: Math.min(y0, y1), w: x1 - x0, h: Math.abs(y1 - y0), label: "ORB" }; chart._frame.zoneBoxes.push(geo.clipBox ? geo.clipBox(zb) : zb); }
      addLabel(geo, { text: t("orbBox", { m: cfg.orbM }) + " · " + t(s.id) + (r.dir ? " · " + t(r.dir) : ""), bx: Math.max(2, x0 + 2), by: Math.min(y0, y1) - (geo.lh || 16) - 2,
        ax: Math.max(2, x0 + 4), ay: Math.min(y0, y1), dir: -1, prio: 3, order: e, col: CLC.orb, cat: "orb" });
      if (r.wicks) out = t("wicks", { n: r.wicks });
    });
    return out;
  }
  function C2(d, e) { return d.slice(0, e + 1); }
  var news = null, newsState = "idle";
  function loadNews() {
    if (newsState !== "idle") return;
    newsState = "loading";
    fetch("/data/macro.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      // v4.3: a calendar older than 10 days counts as unavailable (never old dates shown as current)
      var fresh = j && Date.parse(j.eventsFetchedAt) > Date.now() - 10 * 864e5;
      news = fresh && Array.isArray(j.events) ? j.events.filter(function (x) { return x && isFinite(Date.parse(x.time)); }).map(function (x) { return { t: Date.parse(x.time), name: (x.name || x.id) + (x.source ? " · " + x.source : ""), id: x.id, source: x.source }; }) : [];
      newsState = "done"; newsSwitch(); chart.draw();
    }).catch(function () { news = []; newsState = "done"; newsSwitch(); chart.draw(); });
  }
  /** v4.3: no release calendar → the switch is disabled with an honest note instead of staying silently empty */
  function newsSwitch() {
    var el = document.getElementById("pat_news"), lab = document.getElementById("pat_newsL");
    if (!el || !lab) return;
    var off = newsState === "done" && !(news && news.length);
    el.disabled = off;
    if (off) { el.checked = false; cfg.news = false; }
    lab.textContent = t("news") + (off ? " – " + t("newsOff") : "");
    var row = el.closest ? el.closest("label") : null; if (row) row.classList.toggle("is-off", off);
  }
  // the switch state is known before the user opens the menu (small same-origin file, after the page is ready)
  setTimeout(loadNews, 2500);
  function drawNews(g, geo, d, e) {
    if (newsState === "idle") loadNews();
    if (!news || !news.length) return newsState === "done" ? t("newsNone") : "";
    var first = d[Math.max(0, geo.first)], last = d[d.length - 1];
    news.forEach(function (ev) {
      if (ev.t < first.t || ev.t > last.t + tfMs()) return;
      var x = geo.xOf(idxAt(d, ev.t)) - chart.bw / 2;
      if (x < 0 || x > geo.pw) return;
      g.save(); g.strokeStyle = CLC.news; g.globalAlpha = 0.7; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(x, 0); g.lineTo(x, geo.priceBottom || geo.ph); g.stroke(); g.restore();
      var pb = geo.priceBottom || geo.ph;
      addLabel(geo, { text: ev.name, bx: x + 3, by: pb - (geo.lh || 16) - 3, ax: x, ay: pb - 8, dir: -1, prio: 4, order: idxAt(d, ev.t), col: CLC.news, cat: "news" });
    });
    var now = liveMode() ? Date.now() : d[e].t + tfMs(), w = DT.newsWarn(news, now, 15);
    if (w.near.length) return t("newsSoon", { when: when(w.near[0].t), name: w.near[0].name });
    return w.next ? t("newsNext", { name: w.next.name, when: when(w.next.t) }) : "";
  }
  /* v4.2: a pattern is finished when it hit its target / stop, became invalid or expired, or was confirmed more than
     OLD_BARS candles ago. Finished patterns are hidden unless "History" is on; then their lines end where the pattern
     ended – nothing runs on to the right edge. */
  var OLD_BARS = 60;
  function endOf(p, e) {
    if (p.endedAt != null) return p.endedAt;
    if (p.status === "confirmed" && p.confirmedAt != null && e - p.confirmedAt > OLD_BARS) return p.confirmedAt + OLD_BARS;
    return null;
  }
  function drawPatterns(g, geo, C) {
    var small = geo.pw < 560;
    var fresh = C.pats.filter(function (p) { return endOf(p, C.e) == null; });
    var act = CP.pickActive(fresh, 2);
    chart._patDrawn = [];
    if (cfg.phist) {
      var done = C.pats.filter(function (p) { return endOf(p, C.e) != null && p.confirmedAt != null && endOf(p, C.e) >= geo.first; });
      done.sort(function (a, b) { return endOf(b, C.e) - endOf(a, C.e); });
      var hist = [];
      done.forEach(function (p) {
        if (hist.length >= (small ? 2 : 4)) return;
        if (act.concat(hist).some(function (q) { return !(p.last < q.from || p.from > q.last); })) return;
        hist.push(p);
      });
      g.save(); g.globalAlpha = 0.6;
      hist.forEach(function (p) { drawOne(g, geo, C, p, endOf(p, C.e), small, true); });
      g.restore();
    }
    act.forEach(function (p) { drawOne(g, geo, C, p, null, small, false); });
    if (fresh.filter(function (p) { return p.status === "candidate" || p.status === "confirmed"; }).length > 2) say(t("maxNote"));
  }
  function drawOne(g, geo, C, p, endI, small, done) {
    {
      var col = CLC.pattern;
      if (p.upper) line(g, geo, p.upper.a, p.upper.b, col, null, 1.6);
      if (p.lower) line(g, geo, p.lower.a, p.lower.b, col, null, 1.6);
      p.points.forEach(function (q) { g.fillStyle = col; g.beginPath(); g.arc(geo.xOf(q.i), geo.y(q.p), 3, 0, 6.3); g.fill(); });
      // running pattern: to the current candle; finished pattern: only to the candle where it ended
      var xe = endI != null ? geo.xOf(Math.min(endI, chart.data.length - 1)) + chart.bw / 2 : geo.xOf(Math.min(C.e + 1, chart.data.length - 1)) + chart.bw;
      chart._patDrawn.push({ id: p.id, status: p.status, done: !!done, endI: endI, xe: xe, x0: geo.xOf(p.confirmedAt != null ? p.confirmedAt : p.from) });
      if (p.target != null) hline(g, geo, p.target, geo.xOf(p.confirmedAt), xe, col, [2, 3], t("tgt") + " " + fx(p.target), { prio: done ? 5 : 4, order: p.last });
      if (p.stop != null && p.confirmedAt != null) hline(g, geo, p.stop, geo.xOf(p.confirmedAt), xe, col, [6, 3], t("stop") + " " + fx(p.stop), { prio: done ? 5 : 4, order: p.last });
      // label above the highest point of the pattern – through the shared label engine (no overlaps, leader line if moved)
      var top = Math.max.apply(null, p.points.map(function (q) { return q.p; })), ax = geo.xOf(p.points[0].i), ay = geo.y(top);
      var stTxt = p.status === "confirmed" && endI != null ? t("older", { n: OLD_BARS }) : t(p.reason === "fakeout" ? "fakeout" : p.status);
      // v5.1.0 phone: short form only ("Double top?" = candidate, ✓ confirmed, ✗ invalid / fakeout) – the card has the rest
      var shortMark = p.status === "candidate" ? "?" : p.status === "confirmed" && endI == null ? " ✓" : (p.status === "invalid" || p.reason === "fakeout") ? " ✗" : "";
      var txt = small ? N.chartName(p.id, L()) + shortMark : N.chartName(p.id, L()) + " · " + stTxt + " · " + t("why");
      var rec = chart._patDrawn[chart._patDrawn.length - 1];
      addLabel(geo, { text: txt, bx: Math.max(2, ax), by: ay - (geo.lh || 16) - 6, ax: ax, ay: ay, dir: -1, prio: done ? 5 : 1, order: p.last, col: col, cat: "pattern",
        onPlace: function (box) { hits.push({ kind: "chart", x: box.x, y: box.y + box.h, w: box.w, h: box.h, p: p }); rec.lab = box; } });
    }
  }
  function drawCandles(g, geo, C) {
    // v4.3: ONE small symbol per candle (the card lists every pattern of that candle), only the newest 5 candles
    var cs = C.cs, shown = C.candles.filter(function (p) { var x = geo.xOf(p.i); return p.i >= geo.first && x >= 6 && x <= geo.pw - 6 && candleShown(p, cs, C.zones); });
    var per = {}, idx = [];
    shown.forEach(function (p) { if (!per[p.i]) { per[p.i] = p; idx.push(p.i); } });
    idx.sort(function (a, b) { return b - a; });
    var keep = {}; idx.slice(0, 5).forEach(function (i) { keep[i] = 1; });
    chart._candleMarks = 0;
    idx.forEach(function (i) {
      if (!keep[i]) return;
      var p = per[i], c = cs[p.i]; chart._candleMarks++;
      var x = geo.xOf(p.i), upDir = p.dir === "bull", y = upDir ? geo.y(c.l) + 9 : geo.y(c.h) - 9;
      var col = CLC.candle;
      g.fillStyle = col; g.beginPath();
      if (p.dir == null) { g.moveTo(x, y - 4); g.lineTo(x + 4, y); g.lineTo(x, y + 4); g.lineTo(x - 4, y); }
      else if (upDir) { g.moveTo(x, y - 5); g.lineTo(x + 4.5, y + 3); g.lineTo(x - 4.5, y + 3); }
      else { g.moveTo(x, y + 5); g.lineTo(x + 4.5, y - 3); g.lineTo(x - 4.5, y - 3); }
      g.closePath(); g.fill();
      hits.push({ kind: "candle", x: x - 11, y: y + 11, w: 22, h: 22, i: p.i });
    });
  }
  function drawLiq(C) {
    var lq = DT.liquidity(C.cs, C.e, 30), off = -new Date().getTimezoneOffset() / 60;
    var bars = [];
    for (var h = 0; h < 24; h++) { var u = ((h - off) % 24 + 24) % 24; bars.push({ h: h, r: lq.rel[Math.round(u) % 24] }); }
    if (!bars.some(function (b) { return b.r != null; })) { liqBox.hidden = true; return; }
    var W = 24 * 12, H = 40;
    liqBox.innerHTML = '<div class="hint">' + esc(t("liqTitle")) + '</div><svg viewBox="0 0 ' + W + ' ' + (H + 12) + '" width="' + W + '" height="' + (H + 12) + '" role="img" aria-label="' + esc(t("liqTitle")) + '">' +
      bars.map(function (b) { var bh = b.r == null ? 0 : Math.max(1, b.r * H); return '<rect x="' + (b.h * 12 + 1) + '" y="' + (H - bh) + '" width="10" height="' + bh + '" fill="#22D3EE" opacity="' + (0.35 + 0.65 * (b.r || 0)) + '"><title>' + b.h + ':00 · ' + Math.round((b.r || 0) * 100) + ' %</title></rect>'; }).join("") +
      [0, 6, 12, 18].map(function (h) { return '<text x="' + (h * 12 + 1) + '" y="' + (H + 11) + '" font-size="9" fill="#94A3B8">' + h + ':00</text>'; }).join("") + '</svg>';
    liqBox.hidden = false;
  }
  chart.layers = chart.layers || [];
  chart.layers.push(layer);

  /* ---------------------------------------------------------------- tap → "Why?" card */
  var open = null;
  cv.addEventListener("click", function (ev) {
    if (!hits.length) return;
    var r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
    for (var k = hits.length - 1; k >= 0; k--) {
      var h = hits[k];
      if (x >= h.x && x <= h.x + h.w && y <= h.y && y >= h.y - h.h) { open = h.kind === "chart" ? { kind: "chart", p: h.p } : { kind: "candle", i: h.i }; renderWhy(); return; }
    }
  });
  function closeWhy() { open = null; why.hidden = true; why.innerHTML = ""; }
  function row(k, v) { return '<div class="pat-kv"><span>' + esc(k) + '</span><b>' + v + '</b></div>'; }
  function ctxTxt(dir, src) { return esc(t(dir === "up" ? "up" : dir === "down" ? "down" : "side")) + ' <small>' + esc(t(src === "move" ? "fromMove" : "fromStruct")) + '</small>'; }
  function planHtml(pl) {
    var costs = { feePct: cfg.fee * 2, slipPct: cfg.slip };
    return ["long", "short"].map(function (side) {
      var x = pl[side]; if (!x) return "";
      var cc = DT.costCheck({ entry: x.entry, target: x.target, feePct: costs.feePct, slipPct: costs.slipPct });
      var href = prefix() + "calculator/?pair=" + encodeURIComponent(symbol()) + "&entry=" + encodeURIComponent(+x.entry.toFixed(dec())) + "&stop=" + encodeURIComponent(+x.stop.toFixed(dec())) +
        "&tp=" + encodeURIComponent(+x.target.toFixed(dec())) + "&side=" + (side === "long" ? "LONG" : "SHORT") + "&from=pattern";
      return '<div class="pat-plan pat-' + side + '"><h4>' + esc(t(side)) + ' · <small>' + esc(t(x.reading)) + '</small></h4>' +
        row(t("entry"), fx(x.entry)) + row(t("stop"), fx(x.stop)) + row(t("tgt"), fx(x.target)) +
        row(t("rr"), x.rr.toFixed(2) + ' · ' + esc(t("rrNet")) + ' <span class="' + (x.rrBelow1 ? "pat-bad" : "") + '">' + x.rrNet.toFixed(2) + '</span>') +
        (x.rrBelow1 ? '<p class="pat-bad">' + esc(t("below1")) + '</p>' : "") +
        (cfg.cost && cc && cc.warn ? '<p class="pat-bad">' + esc(t("costWarn", { x: Math.round(cc.share * 100) })) + '</p>' : "") +
        '<a class="btn pat-calc" href="' + esc(href) + '">' + esc(t("toCalc")) + '</a></div>';
    }).join("");
  }
  function statsHtml(C, id) {
    var S = CP.stats(C.pats, { feePct: cfg.fee * 2, slipPct: cfg.slip }), b = S.by[id];
    var cs = C.cs, head = '<p class="hint">' + esc(t("statsLead", { n: cs.length, tf: tfName(), from: when(cs[0].t), to: when(cs[cs.length - 1].t), fee: (cfg.fee * 2).toFixed(2), slip: cfg.slip.toFixed(2) })) + '</p>';
    if (!b) return head;
    var rowS = function (lab, x) {
      return '<tr><th scope="row">' + esc(lab) + '</th><td>' + x.found + '</td><td>' + x.confirmed + '</td><td>' + x.target + '</td><td>' + x.stop + '</td><td>' + x.fakeout + '</td><td>' + (x.avgR == null ? "—" : x.avgR.toFixed(2)) + '</td></tr>';
    };
    return head + '<div class="tbl-wrap"><table class="pat-stats"><thead><tr><th></th><th>' + esc(t("sFound")) + '</th><th>' + esc(t("sConf")) + '</th><th>' + esc(t("sTarget")) + '</th><th>' + esc(t("sStop")) + '</th><th>' + esc(t("sFake")) + '</th><th>' + esc(t("sAvgR")) + '</th></tr></thead><tbody>' +
      rowS(N.chartName(id, L()), b.all) + rowS(t("volume") + ": " + t("volYes", { x: "≥ " + CP.VOL_OK }).split("(")[0], b.volYes) + rowS(t("volume") + ": " + t("volNo", { x: "<" + CP.VOL_OK }).split("(")[0], b.volNo) +
      rowS(t("retest") + ": " + t("held"), b.retestHeld) + '</tbody></table></div>' +
      (b.all.small ? '<p class="pat-bad">' + esc(t("small", { n: b.all.closed })) + '</p>' : "");
  }
  function renderWhy() {
    if (!open) return;
    var C = compute(); if (!C) return;
    var h = "", lesson = prefix() + "learn/10/";
    if (open.kind === "chart") {
      var p = C.pats.filter(function (q) { return q.id === open.p.id && q.from === open.p.from && q.last === open.p.last; })[0] || open.p;
      var pl = CP.plan(p, { feePct: cfg.fee * 2, slipPct: cfg.slip });
      var two = p.dir === "both" || p.id === "rectangle";
      if (pl.long) pl.long.reading = two ? "textbook" : (p.dir === "up" ? "textbook" : "opposite");
      if (pl.short) pl.short.reading = two ? "textbook" : (p.dir === "down" ? "textbook" : "opposite");
      var vol = p.volRatio == null ? (p.confirmedAt == null ? "—" : t("volNone")) : t(p.vol === "yes" ? "volYes" : "volNo", { x: p.volRatio.toFixed(2) });
      var htf = C.htf ? t("htf", { tf: C.htf.tf }) : null, htfTxt = "";
      if (C.htf) {
        var bd = p.breakDir || (p.dir === "both" ? null : p.dir);
        htfTxt = C.htf.trend === "sideways" || !bd ? t("htfSide") : (C.htf.trend === bd ? t("htfWith") : t("htfAgainst"));
      }
      h = '<header><h3>' + esc(N.chartName(p.id, L())) + ' · <span style="color:' + (STATUS_COL[p.status] || "#fff") + '">' + esc(t(p.reason === "fakeout" ? "fakeout" : p.status)) + '</span></h3>' +
        '<button type="button" class="btn ghost" id="patWhyClose">' + esc(t("close")) + '</button></header>' +
        '<p>' + esc(N.chartRule(p.id, L())) + '</p>' +
        row(t("prior"), ctxTxt(p.ctx, p.ctxSrc)) +
        row(t("trigger"), p.trigger == null ? "—" : fx(p.trigger) + (p.breakDir ? " · " + esc(t(p.breakDir)) : "")) +
        row(t("confirm"), esc(t("confirmTxt")) + (p.wicks ? '<br><small>' + esc(t("wicks", { n: p.wicks })) + '</small>' : "")) +
        row(t("stopL"), fx(p.stop)) + row(t("targetL"), p.target == null ? "—" : fx(p.target)) +
        row(t("retest"), esc(t(p.retest === "held" ? "held" : p.retest === "failed" ? "failed" : "none"))) +
        row(t("volume"), esc(vol) + '<br><small>' + esc(t("volCrypto")) + '</small>') +
        (htf ? row(htf, esc(htfTxt)) : "") +
        '<h4>' + esc(t("plan")) + '</h4><div class="pat-plans">' + planHtml(pl) + '</div>' +
        '<details class="pat-statbox"><summary>' + esc(t("stats")) + '</summary>' + statsHtml(C, p.id) + '</details>' +
        '<p class="hint">' + esc(t("disclaimer")) + ' <a href="' + esc(lesson) + '">' + esc(t("lesson")) + '</a></p>';
    } else {
      var list = C.candles.filter(function (q) { return q.i === open.i; });
      h = '<header><h3>' + esc(when(C.cs[open.i].t)) + '</h3><button type="button" class="btn ghost" id="patWhyClose">' + esc(t("close")) + '</button></header>' +
        list.map(function (q) {
          var vals = Object.keys(q.values || {}).map(function (k) { var v = q.values[k]; return esc(k) + " " + (Array.isArray(v) ? v.map(function (z) { return (+z).toFixed(2); }).join("/") : typeof v === "number" ? v.toFixed(2) : esc(v)); }).join(" · ");
          return '<div class="pat-candle"><h4>' + esc(N.candleName(q.id, L())) + ' <small>(' + esc(t(q.type === "reversal" ? "fRev" : q.type === "continuation" ? "fCont" : "fAll")) + ')</small></h4>' +
            (N.candleRule ? '<p>' + esc(N.candleRule(q.id, L())) + '</p>' : "") +
            row(t("context"), esc(t(q.ctx === "up" ? "up" : q.ctx === "down" ? "down" : "side")) + (q.ctxMove != null ? " (" + q.ctxMove.toFixed(1) + " ATR)" : "")) +
            row(t("values"), vals || "—") + '</div>';
        }).join("") + '<p class="hint">' + esc(t("disclaimer")) + ' <a href="' + esc(lesson) + '">' + esc(t("lesson")) + '</a></p>';
    }
    why.innerHTML = h; why.hidden = false;
    var cb = document.getElementById("patWhyClose"); if (cb) cb.addEventListener("click", closeWhy);
  }

  texts();
  document.addEventListener("lw:langchange", function () { texts(); if (open) renderWhy(); chart.draw(); });
  window.LotwisePatUI = { cfg: cfg, compute: compute, hits: function () { return hits.slice(); }, open: function (h) { open = h; renderWhy(); }, close: closeWhy };
  if (cfg.news) loadNews();
  chart.draw();
})();
