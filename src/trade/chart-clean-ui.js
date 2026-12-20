/* Lotwise v4.3.0 – chart templates + unified legend + "N marks hidden" note on /trade/.
   - Template select: Beginner, SMC, Supply & Demand, Patterns, Day trading, Order flow, Everything (tidy). It only sets
     the existing switches (each one saves itself); the chosen template is stored locally (lw_tpl).
   - Legend: only the active elements, every symbol drawn like on the chart (chart-read-ui renders it, this file adds the
     items of the patterns and order-flow menus).
   - Note under the chart: how many marks the budget hid; hover / tap shows them. */
(function () {
  "use strict";
  if (typeof chart === "undefined" || typeof LotwiseClean === "undefined" || typeof LotwiseCleanI18n === "undefined") return;
  var CL = LotwiseClean, t = LotwiseCleanI18n.t, COL = CL.COLORS;
  var bar = document.querySelector(".learn-bar");
  var wrapEl = chart.cv && chart.cv.parentNode;
  if (!bar || !wrapEl) return;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------------------------------------------------------------- template select */
  var lab = document.createElement("label");
  lab.className = "cl-tpl";
  lab.innerHTML = '<span id="clTplL"></span> <select id="clTpl"><option value=""></option>' +
    CL.TEMPLATE_ORDER.map(function (k) { return '<option value="' + k + '"></option>'; }).join("") + "</select>";
  bar.insertBefore(lab, bar.firstChild);
  var sel = document.getElementById("clTpl");
  var saved = "";
  try { saved = localStorage.getItem("lw_tpl") || ""; } catch (e) {}
  if (!CL.TEMPLATES[saved]) saved = "";
  function state(id) { var el = document.getElementById(id); return !!(el && el.checked); }
  /** the template that matches the current switches exactly (else "own selection") */
  function matching() {
    for (var i = 0; i < CL.TEMPLATE_ORDER.length; i++) {
      var k = CL.TEMPLATE_ORDER[i], on = CL.TEMPLATES[k].on;
      var d = document.getElementById("lrDensity");
      if (d && CL.TEMPLATES[k].density && d.value !== CL.TEMPLATES[k].density) continue;
      if (CL.SWITCHES.every(function (id) { var el = document.getElementById(id); return !el || el.disabled || state(id) === (on.indexOf(id) >= 0); })) return k;
    }
    return "";
  }
  var applying = false;
  function apply(k) {
    var T = CL.TEMPLATES[k]; if (!T) return;
    applying = true;
    CL.SWITCHES.forEach(function (id) {
      var el = document.getElementById(id); if (!el || el.disabled) return; // e.g. news without macro data
      var want = T.on.indexOf(id) >= 0;
      if (el.checked !== want) { el.checked = want; el.dispatchEvent(new Event("change", { bubbles: true })); }
    });
    var d = document.getElementById("lrDensity");
    if (d && T.density && d.value !== T.density) { d.value = T.density; d.dispatchEvent(new Event("change", { bubbles: true })); }
    applying = false;
    try { localStorage.setItem("lw_tpl", k); } catch (e) {}
    sync();
  }
  sel.addEventListener("change", function () {
    if (sel.value) apply(sel.value);
    else { try { localStorage.setItem("lw_tpl", ""); } catch (e) {} }
  });
  function sync() {
    var m = matching();
    sel.value = m;
    if (window.LotwiseLegend) window.LotwiseLegend.render();
    info();
  }
  document.addEventListener("change", function (e) {
    var id = e.target && e.target.id;
    if (applying || !id) return;
    if (CL.SWITCHES.indexOf(id) >= 0 || id === "lrDensity") {
      var m = matching();
      sel.value = m;
      try { localStorage.setItem("lw_tpl", m); } catch (x) {}
      if (window.LotwiseLegend) window.LotwiseLegend.render();
    }
  });

  /* ---------------------------------------------------------------- legend items of the other menus */
  function sw(cls, col, txt, inner) {
    return '<span class="lr-lg"><i class="' + cls + '" style="--c:' + col + '" aria-hidden="true">' + (inner || "") + "</i>" + esc(txt) + "</span>";
  }
  function extraItems() {
    var P = (window.LotwisePatUI && LotwisePatUI.cfg) || {}, O = (window.LotwiseOFUI && LotwiseOFUI.cfg) || {}, h = [];
    if (P.chart) h.push(sw("lr-ln lr-solid", COL.pattern, t("lgPattern")));
    if (P.candle) h.push(sw("lr-tri2", COL.candle, t("lgCandle"), "▲"));
    if (P.day) h.push(sw("lr-ln", COL.day, t("lgDay")));
    if (P.orb) h.push(sw("lr-sq", COL.orb, t("lgOrb")));
    if (P.news) h.push(sw("lr-vl", COL.news, t("lgNews")));
    if (P.ses) h.push('<span class="lr-lg">' + esc(t("lgSes")) + "</span>" + sw("lr-band", COL.asia, t("lgAsia")) + sw("lr-band", COL.london, t("lgLondon")) + sw("lr-band", COL.newyork, t("lgNy")));
    if (O.vwap) h.push(sw("lr-ln lr-solid", COL.vwap, t("lgVwap")));
    if (O.vp) h.push(sw("lr-vp", COL.vp, t("lgVp")));
    return h;
  }
  function anyOther() { return extraItems().length > 0; }

  /* ---------------------------------------------------------------- note: hidden marks */
  var note = document.createElement("p");
  note.className = "hint cl-info"; note.id = "clInfo"; note.hidden = true; note.setAttribute("aria-live", "polite");
  wrapEl.parentNode.insertBefore(note, wrapEl.nextSibling);
  var lastTxt = null;
  function info() {
    var c = chart._clean, txt = "";
    if (c && c.hidden && c.hidden.length) txt = t("hidden", { n: c.hidden.length }) + " " + t("budget", { l: c.budget.labels, z: c.budget.zones });
    if (txt === lastTxt) return;
    lastTxt = txt; note.textContent = txt; note.hidden = !txt;
  }
  var orig = chart.draw;
  var pending = false;
  chart.draw = function () {
    var r = orig.apply(this, arguments);
    if (!pending) { pending = true; setTimeout(function () { pending = false; info(); }, 120); }
    return r;
  };

  function texts() {
    document.getElementById("clTplL").textContent = t("tpl");
    sel.options[0].textContent = t("custom");
    CL.TEMPLATE_ORDER.forEach(function (k, i) { sel.options[i + 1].textContent = t(k); });
    lastTxt = null; info();
  }
  window.LotwiseCleanUI = { apply: apply, matching: matching, legendItems: extraItems, anyOther: anyOther, t: t };
  texts();
  document.addEventListener("lw:langchange", function () { texts(); if (window.LotwiseLegend) window.LotwiseLegend.render(); });
  // v5.1.0: a new visitor (no saved template, overlay or display choice; not opened from a lesson / task link) starts
  // with the template "Beginner"; every saved choice is kept as it is
  var fresh = false;
  try { fresh = localStorage.getItem("lw_tpl") === null && localStorage.getItem("lw_learn_overlay") === null && localStorage.getItem("lw_chart_read") === null && localStorage.getItem("lw_of") === null; } catch (e) {}
  if (fresh && !/[?&](from|learn|task|ov)=/.test(location.search || "")) apply("beginner");
  // first visit with a stored template: the switches already restored themselves – only show which template that is
  sel.value = matching() || "";
  if (window.LotwiseLegend) window.LotwiseLegend.render();
  chart.draw();
})();
