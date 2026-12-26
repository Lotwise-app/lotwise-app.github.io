/**
 * Supply/Demand overlay (v3.5.0) for /trade/ – Live and Replay.
 * The zones are drawn by chart.draw() (index.html) with LearnMath.findSDZones; this file adds the tooltip
 * (hover on desktop, tap on touch: pattern, time, edges, status) and the "Plan" button. "Plan" only fills the order
 * form (side, limit price = proximal edge, stop = distal edge ± buffer) – the learner checks and confirms the order.
 * Learning aid, not a signal. Replay never shows future candles, so the zones only use candles up to now.
 */
(function () {
  "use strict";
  if (typeof chart === "undefined" || typeof LearnMath === "undefined" || !LearnMath.sdPlanOrder) return;
  var cv = chart.cv || document.getElementById("chart");
  var wrap = cv && cv.parentNode;
  if (!cv || !wrap) return;

  var TX = {
    en: { demand: "Demand zone", supply: "Supply zone", time: "Base from", prox: "Proximal (entry edge)", dist: "Distal (far edge)",
      status: "Status", fresh: "fresh – not tested yet", tested: "tested {n}×", plan: "Plan", close: "Close",
      planned: "Plan loaded: {side} limit {entry}, stop {stop} (distal ± buffer {buf}). Check the values, then place the practice order yourself.",
      note: "Learning aid, not a signal." },
    de: { demand: "Nachfragezone", supply: "Angebotszone", time: "Basis ab", prox: "Proximal (Einstiegskante)", dist: "Distal (ferne Kante)",
      status: "Status", fresh: "frisch – noch nicht getestet", tested: "{n}× getestet", plan: "Planen", close: "Schließen",
      planned: "Plan übernommen: {side} Limit {entry}, Stop {stop} (distal ± Puffer {buf}). Prüfe die Werte und gib die Übungsorder selbst auf.",
      note: "Lernhilfe, kein Signal." },
    tr: { demand: "Talep bölgesi", supply: "Arz bölgesi", time: "Taban başlangıcı", prox: "Proksimal (giriş kenarı)", dist: "Distal (uzak kenar)",
      status: "Durum", fresh: "taze – henüz test edilmedi", tested: "{n}× test edildi", plan: "Planla", close: "Kapat",
      planned: "Plan aktarıldı: {side} limit {entry}, stop {stop} (distal ± tampon {buf}). Değerleri kontrol et, pratik emri kendin ver.",
      note: "Öğrenme aracı, sinyal değil." },
    ar: { demand: "منطقة طلب", supply: "منطقة عرض", time: "القاعدة منذ", prox: "القريبة (حافة الدخول)", dist: "البعيدة (الحافة الأخرى)",
      status: "الحالة", fresh: "جديدة – لم تُختبر بعد", tested: "مُختبرة {n} مرة", plan: "خطّط", close: "إغلاق",
      planned: "تم نقل الخطة: {side} Limit {entry}، وقف {stop} (البعيدة ± هامش {buf}). راجع القيم ثم ضع الأمر التدريبي بنفسك.",
      note: "أداة تعلّم وليست إشارة." },
    es: { demand: "Zona de demanda", supply: "Zona de oferta", time: "Base desde", prox: "Proximal (borde de entrada)", dist: "Distal (borde lejano)",
      status: "Estado", fresh: "fresca – aún sin probar", tested: "probada {n}×", plan: "Planificar", close: "Cerrar",
      planned: "Plan cargado: {side} límite {entry}, stop {stop} (distal ± margen {buf}). Revisa los valores y envía tú la orden de práctica.",
      note: "Ayuda para aprender, no una señal." },
    ru: { demand: "Зона спроса", supply: "Зона предложения", time: "База с", prox: "Ближняя (граница входа)", dist: "Дальняя граница",
      status: "Статус", fresh: "свежая – ещё не тестировалась", tested: "тест {n}×", plan: "План", close: "Закрыть",
      planned: "План перенесён: {side} лимит {entry}, стоп {stop} (дальняя ± запас {buf}). Проверьте значения и выставьте учебный ордер сами.",
      note: "Учебная подсказка, не сигнал." },
    pt: { demand: "Zona de demanda", supply: "Zona de oferta", time: "Base desde", prox: "Proximal (borda de entrada)", dist: "Distal (borda distante)",
      status: "Status", fresh: "fresca – ainda não testada", tested: "testada {n}×", plan: "Planejar", close: "Fechar",
      planned: "Plano carregado: {side} limite {entry}, stop {stop} (distal ± folga {buf}). Confira os valores e envie você a ordem de prática.",
      note: "Ajuda de estudo, não um sinal." }
  };
  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase().slice(0, 2);
    return TX[l] ? l : "en";
  }
  function tr(k, v) {
    var s = (TX[lang()] || TX.en)[k] || TX.en[k] || k;
    return String(s).replace(/\{(\w+)\}/g, function (_, n) { return v && v[n] != null ? v[n] : ""; });
  }
  function decs() {
    try { return typeof pd === "function" ? pd() : 2; } catch (e) { return 2; }
  }
  function fmtPx(x) { return Number(x).toFixed(decs()); }

  var tip = document.createElement("div");
  tip.className = "sd-tip";
  tip.id = "sdTip";
  tip.setAttribute("role", "dialog");
  tip.hidden = true;
  wrap.appendChild(tip);
  var shown = null, pinned = false;

  function hit(p) {
    var rects = chart._sdRects || [];
    // newest zone first when zones overlap
    for (var i = rects.length - 1; i >= 0; i--) {
      var r = rects[i];
      if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y - 3 && p.y <= r.y + r.h + 3) return r.z;
    }
    return null;
  }
  function row(k, v, cls) {
    return '<div class="sd-row"><span class="sd-k">' + esc(k) + '</span><span class="num' + (cls ? " " + cls : "") + '">' + esc(v) + "</span></div>";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function show(z, p) {
    if (drawing()) return;
    shown = z;
    var dem = z.kind === "demand";
    var when = z.t != null && typeof fmtTime === "function" ? fmtTime(Number(z.t), true) : "—";
    tip.innerHTML = '<b class="' + (dem ? "sd-demand" : "sd-supply") + '">' + esc(tr(dem ? "demand" : "supply")) + " · " + esc(z.type) + "</b>" +
      row(tr("time"), when) + row(tr("prox"), fmtPx(z.proximal)) + row(tr("dist"), fmtPx(z.distal)) +
      row(tr("status"), z.status === "fresh" ? tr("fresh") : tr("tested", { n: z.touches })) +
      '<div class="sd-actions"><button type="button" class="btn primary" id="sdPlan">' + esc(tr("plan")) + "</button>" +
      '<button type="button" class="btn" id="sdClose">' + esc(tr("close")) + "</button></div>" +
      '<p class="sd-note">' + esc(tr("note")) + "</p>";
    tip.hidden = false;
    var W = wrap.clientWidth, H = wrap.clientHeight, tw = tip.offsetWidth, th = tip.offsetHeight;
    var x = Math.min(Math.max(4, p.x + 12), Math.max(4, W - tw - 4));
    var y = p.y + 12 + th > H ? Math.max(4, p.y - th - 12) : p.y + 12;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
    document.getElementById("sdPlan").onclick = function () { plan(z); };
    document.getElementById("sdClose").onclick = hide;
  }
  function same(a, b) { return !!(a && b && a.kind === b.kind && a.baseStart === b.baseStart && a.top === b.top); }
  function hide() { tip.hidden = true; shown = null; pinned = false; }
  // v5.1.2: picking a drawing tool closes an open (also pinned) zone card – it would sit over the chart and catch the clicks
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-tool]") : null;
    if (b && b.getAttribute("data-tool") !== "move" && !tip.hidden) hide();
  }, true);
  document.addEventListener("keydown", function () { setTimeout(function () { if (!tip.hidden && drawing()) hide(); }, 0); });

  /** Fill the order form – nothing is placed. */
  function plan(z) {
    var o = LearnMath.sdPlanOrder(z, decs(), 0.1);
    if (!o) return;
    var sb = document.querySelector('#orderCard .side button[data-side="' + o.side + '"]');
    if (sb) sb.click();
    var lb = document.querySelector('[data-otype="limit"]');
    if (lb) lb.click();
    var px = document.getElementById("oprice"), sl = document.getElementById("osl");
    if (px) px.value = o.entry;
    if (sl) sl.value = o.stop;
    try { if (typeof sizeByRisk === "function") sizeByRisk(); } catch (e) {}
    try { if (typeof renderSummary === "function") renderSummary(); } catch (e) {}
    var txt = tr("planned", { side: o.side, entry: o.entry, stop: o.stop, buf: o.buffer });
    try { if (typeof message === "function") message(txt, true); } catch (e) {}
    chart._sdPlanned = { side: o.side, entry: o.entry, stop: o.stop };
    hide();
    var card = document.getElementById("orderCard");
    if (card && card.scrollIntoView) card.scrollIntoView({ block: "nearest", behavior: "smooth" });
    if (px) try { px.focus({ preventScroll: true }); } catch (e) { px.focus(); }
  }

  function pt(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  /** v5.1.1: while a drawing tool is active the zone card stays closed – it would sit over the chart and catch the drawing clicks. */
  function drawing() {
    var T = window.LotwiseChartTools, st = T && T.state;
    return !!(st && st.tool && st.tool !== "move");
  }
  var down = null;
  cv.addEventListener("pointerdown", function (e) { down = { x: e.clientX, y: e.clientY, at: Date.now() }; });
  cv.addEventListener("pointerup", function (e) {
    if (!down || !chart.learnSd || drawing()) { down = null; if (drawing() && !tip.hidden) hide(); return; }
    var moved = Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y), quick = Date.now() - down.at < 600;
    down = null;
    if (moved > 8 || !quick) return;
    var p = pt(e), z = hit(p);
    if (z) { pinned = true; show(z, p); } else if (pinned) hide();
  });
  cv.addEventListener("pointermove", function (e) {
    if (drawing()) { if (!tip.hidden) hide(); return; }
    if (e.pointerType !== "mouse" || pinned || !chart.learnSd || e.buttons) return;
    var p = pt(e), z = hit(p);
    if (z) { clearTimeout(hideT); hideT = 0; if (!same(z, shown)) show(z, p); }
    else if (shown && !hideT) hideT = setTimeout(function () { hideT = 0; if (!pinned) hide(); }, 450);
  });
  // moving the mouse onto the tooltip keeps it open so "Plan" can be clicked
  var hideT = 0;
  tip.addEventListener("pointerenter", function () { clearTimeout(hideT); hideT = 0; if (shown) pinned = true; });
  cv.addEventListener("pointerleave", function (e) {
    if (e.pointerType !== "mouse" || pinned || (e.relatedTarget && tip.contains(e.relatedTarget))) return;
    if (shown && !hideT) hideT = setTimeout(function () { hideT = 0; if (!pinned) hide(); }, 450);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !tip.hidden) hide(); });
  var box = document.getElementById("learnSd");
  if (box) box.addEventListener("change", function () { if (!box.checked) hide(); });
  // test hook: zones the chart currently shows (read-only copies)
  window.LotwiseSdOverlay = {
    zones: function () { return (chart._sdRects || []).map(function (r) { return JSON.parse(JSON.stringify(r.z)); }); },
    plan: function (i) { var r = (chart._sdRects || [])[i]; if (r) plan(r.z); return !!r; },
    show: function (i) { var r = (chart._sdRects || [])[i]; if (r) { pinned = true; show(r.z, { x: r.x + 4, y: r.y + 2 }); } return !!r; }
  };
})();
