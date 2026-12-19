/**
 * v3.7.0 chart reading UI for /trade/ (Live and Replay):
 *  - settings "Few / Normal / All" + "Show history", legend with fixed colours
 *  - "Why?" panel on click / tap of a zone, BOS or CHoCH line (highlights the candles involved, links the lesson)
 *  - "Read the chart" box: structure, last break, nearest zones, ALWAYS a long AND a short reading,
 *    "Plan scenario in the calculator" fills entry / stop only – the learner confirms
 *  - explain mode "Step by step": swings → structure → liquidity → FVG → OB/breaker → premium/discount → zones
 *  v3.7.0 SMC: breaker, liquidity (EQH/EQL/SWP), inducement, premium/discount switches; "confirmed at candle" in every "Why?"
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
  function baseOn() { return !!(chart.learnStruct || chart.learnFvg || chart.learnOb || chart.learnSd || chart.learnBrk || chart.learnLiq || chart.learnPd || chart.learnIdm); }
  function anyOn() { return baseOn() || !!chart.lrStep; }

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
    [["learnBrkL", "ovBrk"], ["learnLiqL", "ovLiq"], ["learnPdL", "ovPd"], ["learnIdmL", "ovIdm"], ["learnMoreOvL", "ovMenu"]].forEach(function (x) {
      var el = document.getElementById(x[0]);
      if (el) el.textContent = x[0] === "learnMoreOvL" ? "＋ " + t(x[1]) : t(x[1]);
    });
  }

  /* ---------- legend ---------- */
  function sw(col, txt, line) {
    return '<span class="lr-lg"><i class="' + (line ? "lr-ln" : "lr-sq") + '" style="--c:' + col + '"></i>' + esc(txt) + "</span>";
  }
  function renderLegend() {
    var C = CR.COLORS, st = chart.lrStep, h = [];
    var f = st ? st === "fvg" : chart.learnFvg, o = st ? st === "ob" : chart.learnOb, d = st ? st === "sd" : chart.learnSd;
    var br = st ? st === "ob" : chart.learnBrk, lq = st ? st === "liq" : chart.learnLiq, pdOn = st ? st === "pd" : chart.learnPd, im = st ? false : chart.learnIdm;
    var s = st ? (st === "swings" || st === "struct" || st === "liq" || st === "pd") : chart.learnStruct, b = st ? st === "struct" : chart.learnStruct;
    if (f) { h.push(sw(C.fvg, t("lgFvg"))); }
    if (o) h.push(sw(C.ob, t("lgOb")));
    if (br) h.push(sw(C.brk, t("lgBrk")));
    if (d) { h.push(sw(C.demand, t("lgDemand"))); h.push(sw(C.supply, t("lgSupply"))); }
    if (b) { h.push(sw(C.bos, t("lgBos"), true)); h.push(sw(C.choch, t("lgChoch"), true)); }
    if (lq) h.push(sw(C.liq, t("lgLiq"), true));
    if (im) h.push(sw(C.idm, t("lgIdm"), true));
    // v4.3: the legend shows exactly what the chart draws – P/D is one 50 % line + the OTE strip, swings are the HH/HL/LH/LL labels
    var CU = window.LotwiseCleanUI;
    if (pdOn) { h.push(sw(C.eq, CU ? CU.t("lgPd") : t("lgEq"), true)); h.push('<span class="lr-lg"><i class="lr-strip" style="--c:' + C.ote + '" aria-hidden="true"></i>' + esc(CU ? CU.t("lgOte") : t("lgOte")) + "</span>"); }
    if (s) h.push('<span class="lr-lg"><i class="lr-txt" aria-hidden="true">HH</i>' + esc(CU ? CU.t("lgStruct") : t("lgSwing")) + "</span>");
    if (CU) h = h.concat(CU.legendItems());
    legend.hidden = !h.length;
    row2.hidden = !baseOn() && !st && !(CU && CU.anyOther());
    if (!h.length) { legend.innerHTML = ""; return; }
    var merged = (f || o || d || br) && CU ? '<span class="lr-lg lr-mute">' + esc(CU.t("lgMerged")) + "</span>" : "";
    var extra = merged + ((f || o || d || br) ? '<span class="lr-lg lr-mute">' + esc(t("lgArrow")) + "</span>" + (f ? '<span class="lr-lg lr-mute">' + esc(t("lgPartial")) + "</span>" : "") +
      (cfg.h ? '<span class="lr-lg lr-mute">' + esc(t("lgHist")) + "</span>" : "") : "");
    // v4.3: on a phone the legend is folded (title + number of entries) so the chart stays near the top
    var fold = window.innerWidth < 700;
    legend.innerHTML = (fold ? '<details class="lr-fold"><summary class="lr-lgt">' + esc(t("lgTitle")) + " (" + h.length + ")</summary>" : '<b class="lr-lgt">' + esc(t("lgTitle")) + "</b>") + h.join("") + extra + '<span class="lr-lg lr-mute">' + esc(t("lgTap")) + "</span>" +
      '<span class="lr-lg lr-mute">' + esc(t("noSignal")) + "</span>" +
      '<a class="learn-link lr-method" id="lrMethod" href="../learn/smc/">' + esc(t("method")) + "</a>" + (fold ? "</details>" : "");
  }

  window.LotwiseLegend = { render: function () { renderLegend(); } };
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
    else if (r.f === "zone") v = t(r.v === "premium" ? "vPremium" : r.v === "discount" ? "vDiscount" : "vEq");
    else if (r.f === "yesno") v = t(r.v ? "vYes" : "vNo");
    else if (r.f === "dir") v = r.v === "up" ? "↑ " + t("up") : r.v === "down" ? "↓ " + t("down") : "—";
    else if (r.f === "range") v = px(r.v) + " – " + px(r.v2);
    else v = String(r.v == null ? "—" : r.v);
    var k = t(r.k) + (r.vars && r.vars.label ? " (" + r.vars.label + ")" : "");
    return '<div class="lr-row" data-k="' + esc(r.k) + '"><span class="lr-k">' + esc(k) + '</span><span class="num lr-v">' + esc(v) + "</span></div>";
  }
  function openWhy(hit) {
    var asOf = Math.min(asOfNow(), chart.data.length - 1);
    var item = hit.ev ? { kind: hit.kind, src: hit.ev } : { kind: hit.kind, src: hit.z.src };
    if (hit.kind === "pd") item = { kind: "pd", src: hit.z.src };
    var ex = CR.explain(chart.data, item, asOf);
    if (!ex) return;
    cur = { hit: hit, ex: ex };
    chart.lrHighlight = { idx: ex.hl };
    chart.lrSel = hit.id;
    var col = hit.z ? CR.colorOf(hit.z) : CR.COLORS[hit.kind] || "#E4E8E5";
    if (hit.kind === "pd") col = CR.COLORS.eq;
    var rows = ex.rows.map(fmtRow).join("");
    if (hit.z && hit.z.members && hit.z.members.length > 1) rows += fmtRow({ k: "merged", v: t("mergedV", { n: hit.z.members.length }), f: "txt" });
    why.innerHTML =
      '<div class="lr-head"><b style="color:' + col + '">' + esc(t("whyTitle")) + " · " + esc(t("k_" + ex.kind)) + " " + (ex.kind === "pd" ? "" : ex.dir === "up" ? "↑" : "↓") + "</b>" +
      '<button type="button" class="btn lr-x" id="lrWhyClose" aria-label="' + esc(t("close")) + '">✕</button></div>' +
      '<div class="lr-rows">' + rows + "</div>" +
      ex.notes.map(function (k) { return '<p class="lr-note" data-note="' + esc(k) + '">' + esc(t(k)) + "</p>"; }).join("") +
      '<p class="lr-note lr-mute">' + esc(t("hlNote")) + " " + esc(t("noSignal")) + "</p>" +
      '<a class="learn-link lr-more" id="lrMore" href="../learn/' + esc(ex.lesson) + '">' + esc(t("more")) + "</a> " +
      '<a class="learn-link lr-more" href="../learn/smc/#' + esc(ex.kind) + '">' + esc(t("method")) + "</a>";
    why.hidden = false;
    why.setAttribute("data-kind", ex.kind);
    why.setAttribute("data-confirmed", ex.confirmedAt != null ? String(ex.confirmedAt) : "");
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
    var lineK = { bos: 1, choch: 1, liq: 1, idm: 1 };
    for (i = hs.length - 1; i >= 0; i--) if (lineK[hs[i].kind] && inR(hs[i], 4)) return hs[i];
    var best = null;
    for (i = 0; i < hs.length; i++) {
      var h = hs[i];
      if (h.label || lineK[h.kind] || h.pd || !inR(h, 2)) continue;
      // smaller / newer zone wins when zones overlap
      if (!best || h.w * h.h < best.w * best.h) best = h;
    }
    if (best) return best;
    for (i = 0; i < hs.length; i++) if (hs[i].pd && !hs[i].label && inR(hs[i], 0)) return hs[i];
    return null;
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
  function dec1(x) { return String(x).replace(".", I.lang() === "en" ? "." : ","); }
  function liqTxt(q, hl) {
    if (!q) return t("rNone");
    var name = q.kind === "swing" ? t(hl === "H" ? "liqSwingH" : "liqSwingL") : q.kind;
    return name + " " + px(q.level) + " · " + t("rDist", { d: dec1(q.distPct) });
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
      '<div class="lr-row" data-k="pd"><span class="lr-k">' + esc(t("rPd")) + '</span><span class="num lr-v">' + esc(r.pd ? t("rPdV", { z: t(r.pd.zone === "premium" ? "vPremium" : r.pd.zone === "discount" ? "vDiscount" : "vEq"), p: dec1(r.pd.pos) }) + " · 50 % " + px(r.pd.eq) : t("rNone")) + "</span></div>" +
      '<div class="lr-row" data-k="liqAbove"><span class="lr-k">' + esc(t("rLiqAbove")) + '</span><span class="num lr-v">' + esc(liqTxt(r.liq && r.liq.above, "H")) + "</span></div>" +
      '<div class="lr-row" data-k="liqBelow"><span class="lr-k">' + esc(t("rLiqBelow")) + '</span><span class="num lr-v">' + esc(liqTxt(r.liq && r.liq.below, "L")) + "</span></div>" +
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
  ["learnStruct", "learnFvg", "learnOb", "learnSd", "learnBrk", "learnLiq", "learnPd", "learnIdm"].forEach(function (id) {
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
    current: function () { return cur ? { kind: cur.ex.kind, hl: cur.ex.hl.slice(), confirmedAt: cur.ex.confirmedAt, rows: JSON.parse(JSON.stringify(cur.ex.rows)), values: JSON.parse(JSON.stringify(cur.ex.values)) } : null; },
    pd: function () { return chart._lrPd ? JSON.parse(JSON.stringify(chart._lrPd)) : null; },
    read: function () { return read._last ? JSON.parse(JSON.stringify(read._last)) : null; },
    toggleRead: toggleRead, startSteps: startSteps, stopSteps: stopSteps, step: function () { return chart.lrStep || null; }
  };
})();
