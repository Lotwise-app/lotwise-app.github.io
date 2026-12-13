/**
 * v3.7.0 chart reading UI for /trade/ (Live and Replay):
 *  - settings "Few / Normal / All" + "Show history", legend with fixed colours
 *  - "Why?" panel on click / tap of a zone, BOS or CHoCH line (highlights the candles involved, links the lesson)
 *  - "Read the chart" box: structure, last break, nearest zones, ALWAYS a long AND a short reading,
 *    "Plan scenario in the calculator" fills entry / stop only – the learner confirms
 *  - explain mode "Step by step": swings → structure/BOS → FVG → OB → zones
 * Uses chart-read.js (same detectors as the course). Learning aid – no signal, no rating.
 */
(function () {
  "use strict";
  if (typeof chart === "undefined" || typeof LotwiseChartRead === "undefined" || typeof LotwiseChartReadI18n === "undefined") return;
  var CR = LotwiseChartRead, I = LotwiseChartReadI18n, t = I.t;
  var cv = chart.cv || document.getElementById("chart");
  var box = cv && cv.closest ? cv.closest(".chartbox") : null;
  var wrapEl = cv && cv.parentNode;
  var bar = document.querySelector(".learn-bar");
  if (!cv || !box || !bar || !wrapEl) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function decs() { try { return typeof pd === "function" ? pd() : 2; } catch (e) { return 2; } }
  function px(x) { return x == null || !isFinite(x) ? "—" : Number(x).toFixed(decs()); }
  function when(ms) { try { return typeof fmtTime === "function" ? fmtTime(Number(ms), true) : new Date(ms).toISOString(); } catch (e) { return "—"; } }
  function asOfNow() {
    var n = chart.data ? chart.data.length : 0;
    return (typeof mode !== "undefined" && mode === "live") ? n - 2 : n - 1;
  }
  function anyOn() { return !!(chart.learnStruct || chart.learnFvg || chart.learnOb || chart.learnSd || chart.lrStep); }

  /* ---------- settings (density + history), stored locally ---------- */
  var cfg = { d: "normal", h: false };
  try { var raw = JSON.parse(localStorage.getItem("lw_chart_read") || "null"); if (raw && typeof raw === "object") { if (CR.DENSITY[raw.d] != null) cfg.d = raw.d; cfg.h = !!raw.h; } } catch (e) {}
  function saveCfg() { try { localStorage.setItem("lw_chart_read", JSON.stringify(cfg)); } catch (e) {} }
  chart.lrDensity = cfg.d; chart.lrHistory = cfg.h;

  var row2 = document.createElement("div");
  row2.className = "lr-bar";
  row2.id = "lrBar";
  row2.innerHTML =
    '<label class="lr-dens"><span id="lrDensL"></span> <select id="lrDensity"><option value="few"></option><option value="normal"></option><option value="all"></option></select></label>' +
    '<label class="learn-toggle"><input type="checkbox" id="lrHist"> <span id="lrHistL"></span></label>' +
    '<button type="button" class="btn lr-btn" id="lrReadBtn" aria-expanded="false" aria-controls="lrRead"></button>' +
    '<button type="button" class="btn lr-btn" id="lrStepBtn" aria-controls="lrSteps"></button>';
  bar.parentNode.insertBefore(row2, bar.nextSibling);
  var legend = document.createElement("div");
  legend.className = "lr-legend"; legend.id = "lrLegend"; legend.setAttribute("aria-live", "polite");
  row2.parentNode.insertBefore(legend, row2.nextSibling);

  var after = wrapEl.nextSibling;
  function addBelow(el) { box.insertBefore(el, after); }
  var steps = document.createElement("div"); steps.className = "lr-card lr-steps"; steps.id = "lrSteps"; steps.hidden = true; addBelow(steps);
  var why = document.createElement("div"); why.className = "lr-card lr-why"; why.id = "lrWhy"; why.hidden = true; why.setAttribute("role", "region"); addBelow(why);
  var read = document.createElement("div"); read.className = "lr-card lr-read"; read.id = "lrRead"; read.hidden = true; read.setAttribute("role", "region"); addBelow(read);

  var sel = document.getElementById("lrDensity"), hist = document.getElementById("lrHist");
  sel.value = cfg.d; hist.checked = cfg.h;
  sel.addEventListener("change", function () { cfg.d = CR.DENSITY[sel.value] != null ? sel.value : "normal"; chart.lrDensity = cfg.d; saveCfg(); redraw(); });
  hist.addEventListener("change", function () { cfg.h = !!hist.checked; chart.lrHistory = cfg.h; saveCfg(); redraw(); });

  function texts() {
    document.getElementById("lrDensL").textContent = t("dens");
    sel.options[0].textContent = t("few"); sel.options[1].textContent = t("normal"); sel.options[2].textContent = t("all");
    document.getElementById("lrHistL").textContent = t("hist");
    document.getElementById("lrReadBtn").textContent = t("readBtn");
    document.getElementById("lrStepBtn").textContent = t("stepBtn");
  }

  /* ---------- legend ---------- */
  function sw(col, txt, line) {
    return '<span class="lr-lg"><i class="' + (line ? "lr-ln" : "lr-sq") + '" style="--c:' + col + '"></i>' + esc(txt) + "</span>";
  }
  function renderLegend() {
    var C = CR.COLORS, st = chart.lrStep, h = [];
    var f = st ? st === "fvg" : chart.learnFvg, o = st ? st === "ob" : chart.learnOb, d = st ? st === "sd" : chart.learnSd;
    var s = st ? (st === "swings" || st === "struct") : chart.learnStruct, b = st ? st === "struct" : chart.learnStruct;
    if (f) h.push(sw(C.fvg, t("lgFvg")));
    if (o) h.push(sw(C.ob, t("lgOb")));
    if (d) { h.push(sw(C.demand, t("lgDemand"))); h.push(sw(C.supply, t("lgSupply"))); }
    if (b) { h.push(sw(C.bos, t("lgBos"), true)); h.push(sw(C.choch, t("lgChoch"), true)); }
    if (s) h.push('<span class="lr-lg"><i class="lr-tri" aria-hidden="true">▲▼</i>' + esc(t("lgSwing")) + "</span>");
    legend.hidden = !h.length;
    row2.hidden = !(chart.learnStruct || chart.learnFvg || chart.learnOb || chart.learnSd) && !st;
    if (!h.length) { legend.innerHTML = ""; return; }
    var extra = (f || o || d) ? '<span class="lr-lg lr-mute">' + esc(t("lgArrow")) + "</span>" + (cfg.h ? '<span class="lr-lg lr-mute">' + esc(t("lgHist")) + "</span>" : "") : "";
    legend.innerHTML = '<b class="lr-lgt">' + esc(t("lgTitle")) + "</b>" + h.join("") + extra + '<span class="lr-lg lr-mute">' + esc(t("lgTap")) + "</span>";
  }

  function redraw() {
    chart._lrKey = null; chart._sdKey = null;
    renderLegend();
    chart.draw();
    if (!read.hidden) renderRead();
    if (!steps.hidden) renderSteps();
  }

  /* ---------- "Why?" panel ---------- */
  var cur = null;
  function fmtRow(r) {
    var v;
    if (r.f === "px") v = px(r.v);
    else if (r.f === "pct") v = String(r.v).replace(".", I.lang() === "en" ? "." : ",") + " %";
    else if (r.f === "x") v = r.v == null ? "—" : String(r.v) + " × ATR";
    else if (r.f === "time") v = when(r.v);
    else if (r.f === "trend") v = t(r.v === "up" ? "tUp" : r.v === "down" ? "tDown" : "tSide");
    else if (r.f === "none") v = t(r.k === "stOpen" ? "vOpen" : "vFresh");
    else v = String(r.v == null ? "—" : r.v);
    var k = t(r.k) + (r.vars && r.vars.label ? " (" + r.vars.label + ")" : "");
    return '<div class="lr-row" data-k="' + esc(r.k) + '"><span class="lr-k">' + esc(k) + '</span><span class="num lr-v">' + esc(v) + "</span></div>";
  }
  function openWhy(hit) {
    var asOf = Math.min(asOfNow(), chart.data.length - 1);
    var item = hit.ev ? { kind: hit.kind, src: hit.ev } : { kind: hit.kind, src: hit.z.src };
    var ex = CR.explain(chart.data, item, asOf);
    if (!ex) return;
    cur = { hit: hit, ex: ex };
    chart.lrHighlight = { idx: ex.hl };
    chart.lrSel = hit.id;
    var col = hit.z ? CR.colorOf(hit.z) : CR.COLORS[hit.kind] || "#E4E8E5";
    var rows = ex.rows.map(fmtRow).join("");
    if (hit.z && hit.z.members && hit.z.members.length > 1) rows += fmtRow({ k: "merged", v: t("mergedV", { n: hit.z.members.length }), f: "txt" });
    why.innerHTML =
      '<div class="lr-head"><b style="color:' + col + '">' + esc(t("whyTitle")) + " · " + esc(t("k_" + ex.kind)) + " " + (ex.dir === "up" ? "↑" : "↓") + "</b>" +
      '<button type="button" class="btn lr-x" id="lrWhyClose" aria-label="' + esc(t("close")) + '">✕</button></div>' +
      '<div class="lr-rows">' + rows + "</div>" +
      ex.notes.map(function (k) { return '<p class="lr-note" data-note="' + esc(k) + '">' + esc(t(k)) + "</p>"; }).join("") +
      '<p class="lr-note lr-mute">' + esc(t("hlNote")) + " " + esc(t("noSignal")) + "</p>" +
      '<a class="learn-link lr-more" id="lrMore" href="../learn/' + esc(ex.lesson) + '">' + esc(t("more")) + "</a>";
    why.hidden = false;
    why.setAttribute("data-kind", ex.kind);
    document.getElementById("lrWhyClose").onclick = closeWhy;
    chart.draw();
    if (why.scrollIntoView && window.innerWidth < 700) try { why.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
  }
  function closeWhy() {
    why.hidden = true; cur = null; chart.lrHighlight = null; chart.lrSel = null; chart.draw();
  }

  function hitAt(p) {
    var hs = chart._lrHits || [];
    var inR = function (h, pad) { return p.x >= h.x - pad && p.x <= h.x + h.w + pad && p.y >= h.y - pad && p.y <= h.y + h.h + pad; };
    var i;
    for (i = hs.length - 1; i >= 0; i--) if (hs[i].label && inR(hs[i], 2)) return hs[i];
    for (i = hs.length - 1; i >= 0; i--) if ((hs[i].kind === "bos" || hs[i].kind === "choch") && inR(hs[i], 4)) return hs[i];
    var best = null;
    for (i = 0; i < hs.length; i++) {
      var h = hs[i];
      if (h.label || h.kind === "bos" || h.kind === "choch" || !inR(h, 2)) continue;
      // smaller / newer zone wins when zones overlap
      if (!best || h.w * h.h < best.w * best.h) best = h;
    }
    return best;
  }
  function toolBusy(p) {
    var T = window.LotwiseChartTools;
    if (!T || !T.state) return false;
    if (T.state.tool && T.state.tool !== "move") return true;
    try { if (T.hitAt && T.hitAt(p.x, p.y)) return true; } catch (e) {}
    return false;
  }
  function pt(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  var down = null;
  cv.addEventListener("pointerdown", function (e) { down = { x: e.clientX, y: e.clientY, at: Date.now() }; });
  cv.addEventListener("pointerup", function (e) {
    if (!down || !anyOn()) { down = null; return; }
    var moved = Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y), quick = Date.now() - down.at < 600;
    down = null;
    if (moved > 8 || !quick) return;
    var p = pt(e);
    if (toolBusy(p)) return;
    var h = hitAt(p);
    if (h) openWhy(h);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !why.hidden) closeWhy(); });

  /* ---------- "Read the chart" ---------- */
  function zoneTxt(z) {
    if (!z) return t("rNone");
    var name = z.type === "fvg" ? "FVG" : z.type === "ob" ? "OB" : (z.dir === "up" ? t("lgDemand") : t("lgSupply"));
    return name + " " + (z.dir === "up" ? "↑" : "↓") + " " + px(z.bottom) + "–" + px(z.top);
  }
  function distTxt(z) { if (z && !z.distPct) return " · " + t("rIn"); return z ? " · " + t("rDist", { d: String(z.distPct).replace(".", I.lang() === "en" ? "." : ",") }) : ""; }
  function renderRead() {
    var asOf = Math.min(asOfNow(), chart.data.length - 1);
    var r = asOf >= 6 ? CR.read(chart.data, asOf) : null;
    read._last = r;
    if (!r) {
      read.innerHTML = '<div class="lr-head"><b>' + esc(t("readTitle")) + '</b><button type="button" class="btn lr-x" id="lrReadClose" aria-label="' + esc(t("close")) + '">✕</button></div><p class="lr-note">' + esc(t("readNoData")) + "</p>";
      document.getElementById("lrReadClose").onclick = toggleRead;
      return;
    }
    var sw = function (list) { return list.length ? list.map(function (s) { return px(s.price) + (s.label ? " (" + s.label + ")" : ""); }).join(" → ") : t("rNone"); };
    var lb = r.lastBreak ? r.lastBreak.type + " " + (r.lastBreak.dir === "up" ? "↑" : "↓") + " " + px(r.lastBreak.level) + " · " + when(r.lastBreak.t) : t("rNone");
    var L = r.long, S = r.short;
    var longTxt = L.zone ? t("longTxt", { z: zoneTxt(L.zone), t: px(L.trigger) }) : t("longTxtNoZone", { t: px(L.trigger) });
    var shortTxt = S.zone ? t("shortTxt", { z: zoneTxt(S.zone), t: px(S.trigger) }) : t("shortTxtNoZone", { t: px(S.trigger) });
    read.innerHTML =
      '<div class="lr-head"><b>' + esc(t("readTitle")) + '</b><button type="button" class="btn lr-x" id="lrReadClose" aria-label="' + esc(t("close")) + '">✕</button></div>' +
      '<div class="lr-rows">' +
      '<div class="lr-row" data-k="struct"><span class="lr-k">' + esc(t("rStruct")) + '</span><span class="lr-v">' + esc(t(r.trend === "up" ? "tUp" : r.trend === "down" ? "tDown" : "tSide")) + "</span></div>" +
      '<div class="lr-row" data-k="highs"><span class="lr-k">' + esc(t("rHighs")) + '</span><span class="num lr-v">' + esc(sw(r.highs)) + "</span></div>" +
      '<div class="lr-row" data-k="lows"><span class="lr-k">' + esc(t("rLows")) + '</span><span class="num lr-v">' + esc(sw(r.lows)) + "</span></div>" +
      '<div class="lr-row" data-k="last"><span class="lr-k">' + esc(t("rLast")) + '</span><span class="num lr-v">' + esc(lb) + "</span></div>" +
      '<div class="lr-row" data-k="above"><span class="lr-k">' + esc(t("rAbove")) + '</span><span class="num lr-v">' + esc(zoneTxt(r.above) + distTxt(r.above)) + "</span></div>" +
      '<div class="lr-row" data-k="below"><span class="lr-k">' + esc(t("rBelow")) + '</span><span class="num lr-v">' + esc(zoneTxt(r.below) + distTxt(r.below)) + "</span></div>" +
      "</div>" +
      '<div class="lr-two">' +
      '<div class="lr-side lr-long" id="lrLong"><b>' + esc(t("rLong")) + "</b><p>" + esc(longTxt) + '</p><p class="lr-inv">' + esc(t("longInv", { v: px(L.invalid) })) + "</p>" +
      '<button type="button" class="btn lr-plan" id="lrPlanLong"' + (L.entry == null ? " disabled" : "") + ">" + esc(t("planLong")) + "</button></div>" +
      '<div class="lr-side lr-short" id="lrShort"><b>' + esc(t("rShort")) + "</b><p>" + esc(shortTxt) + '</p><p class="lr-inv">' + esc(t("shortInv", { v: px(S.invalid) })) + "</p>" +
      '<button type="button" class="btn lr-plan" id="lrPlanShort"' + (S.entry == null ? " disabled" : "") + ">" + esc(t("planShort")) + "</button></div>" +
      "</div>" +
      '<p class="lr-note lr-nosig"><b>' + esc(t("noSignal")) + "</b></p>";
    document.getElementById("lrReadClose").onclick = toggleRead;
    document.getElementById("lrPlanLong").onclick = function () { plan("LONG", L); };
    document.getElementById("lrPlanShort").onclick = function () { plan("SHORT", S); };
  }
  function toggleRead() {
    read.hidden = !read.hidden;
    document.getElementById("lrReadBtn").setAttribute("aria-expanded", read.hidden ? "false" : "true");
    if (!read.hidden) { renderRead(); if (window.innerWidth < 700 && read.scrollIntoView) try { read.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {} }
  }
  document.getElementById("lrReadBtn").addEventListener("click", toggleRead);

  /** Fill the order form with the scenario (limit entry + stop). Nothing is placed – the learner confirms. */
  function plan(side, sc) {
    if (!sc || sc.entry == null || sc.stop == null) { try { message(t("noPlan"), false); } catch (e) {} return; }
    var d = decs(), entry = Number(sc.entry).toFixed(d), stop = Number(sc.stop).toFixed(d);
    var sb = document.querySelector('#orderCard .side button[data-side="' + side + '"]');
    if (sb) sb.click();
    var lb = document.querySelector('[data-otype="limit"]');
    if (lb) lb.click();
    var pxEl = document.getElementById("oprice"), sl = document.getElementById("osl");
    if (pxEl) pxEl.value = entry;
    if (sl) sl.value = stop;
    try { if (typeof sizeByRisk === "function") sizeByRisk(); } catch (e) {}
    try { if (typeof renderSummary === "function") renderSummary(); } catch (e) {}
    try { if (typeof message === "function") message(t("planned", { side: side, entry: entry, stop: stop }), true); } catch (e) {}
    chart._lrPlanned = { side: side, entry: entry, stop: stop };
    var card = document.getElementById("orderCard");
    if (card && card.scrollIntoView) try { card.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
  }

  /* ---------- explain mode "Step by step" ---------- */
  var stepI = -1;
  function renderSteps() {
    if (stepI < 0) return;
    var asOf = Math.min(asOfNow(), chart.data.length - 1);
    var list = asOf >= 4 ? CR.steps(chart.data, asOf) : CR.STEPS.map(function (s) { return { id: s, count: 0, lesson: "" }; });
    var s = list[stepI], n = list.length;
    steps.innerHTML =
      '<div class="lr-head"><b>' + esc(t("stepOf", { i: stepI + 1, n: n })) + " · " + esc(t("s_" + s.id)) + "</b>" +
      '<span class="lr-count num">' + esc(s.count ? t("count", { n: s.count }) : "") + "</span></div>" +
      "<p>" + esc(t("s_" + s.id + "T")) + "</p>" + (s.count ? "" : '<p class="lr-note lr-mute">' + esc(t("empty")) + "</p>") +
      '<div class="lr-nav"><button type="button" class="btn lr-big" id="lrPrev"' + (stepI === 0 ? " disabled" : "") + ">" + esc(t("prev")) + "</button>" +
      '<button type="button" class="btn primary lr-big" id="lrNext">' + esc(stepI === n - 1 ? t("done") : t("next")) + "</button>" +
      (s.lesson ? '<a class="learn-link" href="../learn/' + esc(s.lesson) + '">' + esc(t("more")) + "</a>" : "") + "</div>";
    steps.setAttribute("data-step", s.id);
    document.getElementById("lrPrev").onclick = function () { if (stepI > 0) { stepI -= 1; applyStep(); } };
    document.getElementById("lrNext").onclick = function () { if (stepI < n - 1) { stepI += 1; applyStep(); } else stopSteps(); };
  }
  function applyStep() {
    chart.lrStep = CR.STEPS[stepI];
    if (!why.hidden) closeWhy();
    steps.hidden = false;
    redraw();
  }
  function startSteps() { stepI = 0; applyStep(); if (window.innerWidth < 700 && steps.scrollIntoView) try { steps.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {} }
  function stopSteps() { stepI = -1; chart.lrStep = null; steps.hidden = true; steps.innerHTML = ""; redraw(); }
  document.getElementById("lrStepBtn").addEventListener("click", function () { if (stepI >= 0) stopSteps(); else startSteps(); });

  /* ---------- keep in sync ---------- */
  ["learnStruct", "learnFvg", "learnOb", "learnSd"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("change", function () { if (!anyOn() && !why.hidden) closeWhy(); setTimeout(redraw, 0); });
  });
  // new candles (live) or replay steps: refresh open boxes, drop a highlight that points past the data
  var lastLen = -1, lastT = null;
  setInterval(function () {
    var n = chart.data ? chart.data.length : 0, lt = n ? chart.data[n - 1].t : null;
    if (n === lastLen && lt === lastT) return;
    var shrink = n < lastLen;
    lastLen = n; lastT = lt;
    if (cur && (shrink || (cur.ex.hl.some(function (i) { return i >= n; })))) closeWhy();
    if (!read.hidden) renderRead();
    if (!steps.hidden) renderSteps();
  }, 700);
  document.addEventListener("lw:langchange", function () { texts(); renderLegend(); if (cur) openWhy(cur.hit); if (!read.hidden) renderRead(); if (!steps.hidden) renderSteps(); });

  texts();
  renderLegend();

  // test hook (read-only views + the same actions the buttons run)
  window.LotwiseChartReadUI = {
    hits: function () { return (chart._lrHits || []).map(function (h) { return { kind: h.kind, id: h.id, x: h.x, y: h.y, w: h.w, h: h.h, label: !!h.label }; }); },
    labels: function () { return (chart._lrLabels || []).slice(); },
    zones: function () { return (chart._lrZones || []).map(function (z) { return { id: z.id, type: z.type, dir: z.dir, top: z.top, bottom: z.bottom, start: z.start, end: z.end, active: z.active, status: z.status, side: z.side, distPct: z.distPct, members: z.members.length }; }); },
    open: function (id) { var h = (chart._lrHits || []).filter(function (x) { return x.id === id && !x.label; })[0]; if (h) openWhy(h); return !!h; },
    current: function () { return cur ? { kind: cur.ex.kind, hl: cur.ex.hl.slice(), values: JSON.parse(JSON.stringify(cur.ex.values)) } : null; },
    read: function () { return read._last ? JSON.parse(JSON.stringify(read._last)) : null; },
    toggleRead: toggleRead, startSteps: startSteps, stopSteps: stopSteps, step: function () { return chart.lrStep || null; }
  };
})();
