/* Lotwise v5.1.0 – phone layout of /trade/ (≤ 600 px): the chart comes first, every chart switch (template, learning
   aid, overlays, order flow, patterns, display, legend, drawing tools) sits behind ONE "⚙ Display" button that opens
   a bottom sheet. The controls are the same elements as on the desktop (#chartCtrls) – nothing is duplicated, every
   switch keeps saving itself. On wider screens the sheet is the normal control area above the chart. */
(function () {
  "use strict";
  if (typeof document === "undefined" || typeof window === "undefined") return;
  var ctrls = document.getElementById("chartCtrls"), head = document.getElementById("ccHead");
  var close = document.getElementById("ccClose"), title = document.getElementById("ccTitle");
  var bar = document.querySelector("main .bar");
  if (!ctrls || !head || !close || !bar || typeof LotwiseCleanI18n === "undefined" || !window.matchMedia) return;
  var t = LotwiseCleanI18n.t;
  var mq = window.matchMedia("(max-width: 600px)");
  var btn = document.createElement("button");
  btn.type = "button"; btn.id = "ccOpen"; btn.className = "btn cc-open";
  btn.setAttribute("aria-controls", "chartCtrls"); btn.setAttribute("aria-expanded", "false");
  bar.appendChild(btn);
  var back = document.createElement("div");
  back.className = "cc-back"; back.hidden = true;
  document.body.appendChild(back);
  var open = false, lastFocus = null;

  function texts() {
    btn.textContent = "";
    var ic = document.createElement("span"); ic.setAttribute("aria-hidden", "true"); ic.textContent = "⚙ ";
    btn.appendChild(ic); btn.appendChild(document.createTextNode(t("ccOpen")));
    title.textContent = t("ccTitle"); close.textContent = t("ccDone");
  }
  function focusables() {
    return Array.prototype.filter.call(ctrls.querySelectorAll("button, select, input, summary, a[href], [tabindex]:not([tabindex='-1'])"),
      function (e) { return !e.disabled && e.offsetParent !== null; });
  }
  function setOpen(o) {
    var want = !!o && mq.matches;
    if (want === open) return;
    open = want;
    ctrls.classList.toggle("cc-open", open);
    back.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    document.documentElement.classList.toggle("cc-lock", open);
    if (open) { lastFocus = document.activeElement; ctrls.scrollTop = 0; close.focus(); }
    else { var f = lastFocus; lastFocus = null; if (f && document.contains(f) && f.offsetParent !== null) f.focus(); else btn.focus(); }
    setTimeout(function () { if (typeof chart !== "undefined" && chart.draw) chart.draw(); }, 30);
  }
  function layout() {
    var p = mq.matches;
    head.hidden = !p;
    if (p) { ctrls.setAttribute("role", "dialog"); ctrls.setAttribute("aria-modal", "true"); ctrls.setAttribute("aria-labelledby", "ccTitle"); }
    else { ctrls.removeAttribute("role"); ctrls.removeAttribute("aria-modal"); ctrls.removeAttribute("aria-labelledby"); setOpen(false); }
  }
  btn.addEventListener("click", function () { setOpen(!open); });
  close.addEventListener("click", function () { setOpen(false); });
  back.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (!open) return;
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); return; }
    if (e.key === "Tab") {   // keep the focus inside the sheet while it is open
      var f = focusables(); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // a drawing tool or "Read the chart" / "Step by step" is used on the chart itself: close the sheet so it is visible
  ctrls.addEventListener("click", function (e) {
    if (!open) return;
    var b = e.target && e.target.closest ? e.target.closest("button[data-tool], .lr-btn") : null;
    if (b) setTimeout(function () { setOpen(false); }, 0);
  });
  if (mq.addEventListener) mq.addEventListener("change", layout); else if (mq.addListener) mq.addListener(layout);
  document.addEventListener("lw:langchange", texts);
  texts(); layout();
  window.LotwiseTradePhone = { open: function () { setOpen(true); }, close: function () { setOpen(false); }, isOpen: function () { return open; } };
})();
