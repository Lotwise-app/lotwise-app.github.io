/* Lotwise v3.6.0 – phone controls for the Practice / Replay / student-task chart:
   double tap = reset zoom + position, full-screen button (landscape uses the full width),
   order form as a collapsible bar in full screen, ≥ 44 px tap targets. Pinch / swipe live in Chart(). */
(function () {
  "use strict";
  if (typeof LotwiseChartTouch === "undefined" || typeof chart === "undefined") return;
  var CT = LotwiseChartTouch;
  var box = document.querySelector(".chartbox"), wrap = box && box.querySelector(".chartwrap"), cv = document.getElementById("chart");
  if (!box || !wrap || !cv) return;
  function toolOn() {
    var s = window.LotwiseChartTools && window.LotwiseChartTools.state;
    return !!(s && s.tool && s.tool !== "move");
  }
  function reset() { chart.bw = 9; chart.offset = 0; chart.draw(); }
  CT.doubleTap(cv, reset, toolOn);
  cv.addEventListener("dblclick", function () { if (!toolOn()) reset(); });

  var order = document.getElementById("orderCard");
  var tog = document.createElement("button");
  tog.type = "button"; tog.id = "obarToggle"; tog.className = "obar-toggle";
  tog.setAttribute("aria-controls", "orderCard");
  function setCollapsed(c) {
    if (!order) return;
    order.classList.toggle("obar-collapsed", c);
    tog.setAttribute("aria-expanded", c ? "false" : "true");
    tog.textContent = CT.t("order") + (c ? " ▴" : " ▾");
  }
  if (order) {
    order.insertBefore(tog, order.firstChild);
    tog.addEventListener("click", function () { setCollapsed(!order.classList.contains("obar-collapsed")); });
    setCollapsed(false);
  }
  var home = null;
  var fs = CT.fullscreen(box, {
    host: wrap, corner: true, grow: cv, id: "chartFs",
    onChange: function (on) {
      if (order) {
        // the order card moves into the full-screen box (same stacking context) and back to its place afterwards
        if (on && order.parentNode !== box) { home = { parent: order.parentNode, next: order.nextSibling }; box.appendChild(order); }
        else if (!on && home) { home.parent.insertBefore(order, home.next); home = null; }
        order.classList.toggle("obar-fs", on); setCollapsed(on);
      }
      if (on) {
        var rb = box.querySelector(".rbar");
        var reserve = (order ? 56 : 0) + (rb && !rb.hidden ? rb.offsetHeight : 0) + 8;
        box.style.setProperty("--lw-fs-reserve", reserve + "px");
        box.scrollTop = 0;
      }
      setTimeout(function () { chart.draw(); }, 30);
    }
  });
  CT.hint(box, wrap.nextSibling);
  try { window.LotwiseChartMobile = { fullscreen: fs, reset: reset, setCollapsed: setCollapsed }; } catch (e) {}
  if (window.matchMedia) {
    var mq = window.matchMedia("(orientation: landscape)");
    var redraw = function () { setTimeout(function () { chart.draw(); }, 60); };
    if (mq.addEventListener) mq.addEventListener("change", redraw); else if (mq.addListener) mq.addListener(redraw);
  }
})();
