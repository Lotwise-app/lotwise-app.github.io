/* Lotwise v4.3.0 – shared chart touch controls for every chart page (Practice, Replay, teacher, Markets today).
   Pinch = zoom, one-finger swipe = pan, double tap = reset, a full-screen button (≥ 44 px) that also uses the
   whole width in landscape. No library, no network. All visible text is set with textContent. */
var LotwiseChartTouch = (function () {
  "use strict";
  var TXT = {
    en: { fs: "Full screen", exit: "Exit full screen", order: "Order", hint: "Pinch to zoom · swipe to move · double tap to reset" },
    de: { fs: "Vollbild", exit: "Vollbild beenden", order: "Order", hint: "Zwei Finger = Zoom · Wischen = Verschieben · Doppeltipp = Zurücksetzen" },
    tr: { fs: "Tam ekran", exit: "Tam ekrandan çık", order: "Emir", hint: "İki parmak = yakınlaştır · kaydır = taşı · çift dokunma = sıfırla" },
    ar: { fs: "ملء الشاشة", exit: "إنهاء ملء الشاشة", order: "الأمر", hint: "إصبعان = تكبير · سحب = تحريك · نقرتان = إعادة الضبط" },
    es: { fs: "Pantalla completa", exit: "Salir de pantalla completa", order: "Orden", hint: "Pellizca para zoom · desliza para mover · doble toque para restablecer" },
    ru: { fs: "Во весь экран", exit: "Выйти из полноэкранного режима", order: "Ордер", hint: "Два пальца = масштаб · свайп = сдвиг · двойное касание = сброс" },
    pt: { fs: "Tela cheia", exit: "Sair da tela cheia", order: "Ordem", hint: "Pinça = zoom · deslize = mover · toque duplo = redefinir" }
  };
  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "en").slice(0, 2).toLowerCase();
    return TXT[l] ? l : "en";
  }
  function t(k) { return TXT[lang()][k] || TXT.en[k]; }

  var CSS =
    ".lw-fs-btn{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 10px;" +
    "border-radius:10px;border:1px solid var(--line,#2A3630);background:var(--panel2,#1B2420);color:var(--ink,#E4E8E5);font:700 14px/1 Inter,system-ui,sans-serif;cursor:pointer}" +
    ".lw-fs-btn[aria-pressed=true]{background:var(--accent,#35C982);border-color:var(--accent,#35C982);color:#101412}" +
    ".lw-fs-corner{position:absolute;top:6px;right:6px;z-index:4}" +
    "[dir=rtl] .lw-fs-corner{right:auto;left:6px}" +
    ".lw-fs{position:fixed!important;inset:0!important;z-index:9000!important;margin:0!important;border-radius:0!important;" +
    "width:100vw!important;max-width:none!important;height:100vh!important;height:100dvh!important;overflow:auto!important;background:var(--panel,#141A17)}" +
    "html.lw-fs-on,html.lw-fs-on body{overflow:hidden!important}" +
    ".lw-fs canvas.lw-fs-grow{height:calc(100dvh - var(--lw-fs-reserve,120px))!important;max-height:none!important}" +
    ".lw-fs svg.lw-fs-grow{height:calc(100dvh - var(--lw-fs-reserve,120px))!important;width:100%!important}" +
    ".lw-touch-hint{font-size:12px;color:var(--muted,#A1AAA3);margin:4px 8px}" +
    "@media (pointer:coarse){.lw-touch-hint{display:block}}@media (pointer:fine){.lw-touch-hint{display:none}}";
  var cssDone = false;
  function ensureCss() {
    if (cssDone || typeof document === "undefined") return;
    cssDone = true;
    var s = document.createElement("style");
    s.setAttribute("data-lw", "chart-touch");
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /**
   * Touch gestures on el. h = { zoom(factor, xInEl), pan(dxPx), reset(), skip(touchEvent) → true to ignore }.
   * Works with passive:false so the page does not scroll while the chart is moved.
   */
  function gestures(el, h) {
    var one = null, two = null, lastTap = 0, lastX = 0, lastY = 0, moved = false;
    function dist(a, b) { var dx = a.clientX - b.clientX, dy = a.clientY - b.clientY; return Math.sqrt(dx * dx + dy * dy); }
    function rel(x) { var r = el.getBoundingClientRect(); return x - r.left; }
    el.addEventListener("touchstart", function (e) {
      if (h.skip && h.skip(e)) { one = two = null; return; }
      if (e.touches.length === 1) { one = { x: e.touches[0].clientX, y: e.touches[0].clientY }; moved = false; two = null; }
      else if (e.touches.length === 2) {
        one = null;
        two = { d: Math.max(20, dist(e.touches[0], e.touches[1])), cx: rel((e.touches[0].clientX + e.touches[1].clientX) / 2) };
      }
    }, { passive: true });
    el.addEventListener("touchmove", function (e) {
      if (two && e.touches.length === 2) {
        e.preventDefault();
        var d = Math.max(20, dist(e.touches[0], e.touches[1]));
        if (h.zoom) h.zoom(d / two.d, two.cx);
        two.d = d;
      } else if (one && e.touches.length === 1) {
        var x = e.touches[0].clientX, y = e.touches[0].clientY, dx = x - one.x, dy = y - one.y;
        if (!moved && Math.abs(dy) > Math.abs(dx) * 1.5 && Math.abs(dy) > 10) { one = null; return; } // vertical: let the page scroll
        if (Math.abs(dx) > 3) moved = true;
        if (moved) { e.preventDefault(); if (h.pan) h.pan(dx); one.x = x; one.y = y; }
      }
    }, { passive: false });
    el.addEventListener("touchend", function (e) {
      var ct = e.changedTouches && e.changedTouches[0];
      if (one && !moved && ct && e.touches.length === 0) {
        var now = Date.now();
        if (now - lastTap < 320 && Math.abs(ct.clientX - lastX) < 30 && Math.abs(ct.clientY - lastY) < 30) {
          lastTap = 0;
          if (h.reset) h.reset();
          if (e.cancelable) e.preventDefault();
        } else { lastTap = now; lastX = ct.clientX; lastY = ct.clientY; }
      }
      if (e.touches.length === 0) { one = null; two = null; }
      else if (e.touches.length === 1) { two = null; one = { x: e.touches[0].clientX, y: e.touches[0].clientY }; moved = true; }
    });
    el.addEventListener("dblclick", function () { if (h.reset) h.reset(); });
  }

  /** Double-tap detector only (for charts that already handle pinch / pan themselves). */
  function doubleTap(el, fn, skip) {
    var lastTap = 0, lx = 0, ly = 0, sx = 0, sy = 0, multi = false;
    el.addEventListener("touchstart", function (e) {
      multi = e.touches.length > 1;
      if (e.touches[0]) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
    }, { passive: true });
    el.addEventListener("touchend", function (e) {
      var ct = e.changedTouches && e.changedTouches[0];
      if (!ct || multi || e.touches.length || (skip && skip())) { if (!e.touches.length) multi = false; return; }
      if (Math.abs(ct.clientX - sx) > 12 || Math.abs(ct.clientY - sy) > 12) { lastTap = 0; return; }
      var now = Date.now();
      if (now - lastTap < 320 && Math.abs(ct.clientX - lx) < 30 && Math.abs(ct.clientY - ly) < 30) { lastTap = 0; fn(); }
      else { lastTap = now; lx = ct.clientX; ly = ct.clientY; }
    });
  }

  var active = null;
  /**
   * Full-screen toggle for container. opt = { host (where the button goes), corner (absolute in the corner),
   * grow (element that takes the free height), reserve (px kept for bars), onChange(on) }.
   * Uses the browser's full-screen mode when it exists and always a fixed full-window layout (iPhone has no
   * element full screen), so landscape uses the whole width.
   */
  function fullscreen(container, opt) {
    opt = opt || {};
    ensureCss();
    if (container._lwFs) {
      // the container's content was re-rendered: put the same button back, keep one set of listeners
      var old = container._lwFs;
      old.opt.grow = opt.grow || old.opt.grow;
      if (old.opt.grow) old.opt.grow.classList.toggle("lw-fs-grow", old.isOn());
      var h0 = opt.host || container;
      if (!old.button.isConnected || old.button.parentNode !== h0) {
        if (opt.before && opt.before.parentNode) opt.before.parentNode.insertBefore(old.button, opt.before); else h0.appendChild(old.button);
      }
      return old;
    }
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lw-fs-btn" + (opt.corner ? " lw-fs-corner" : "");
    btn.setAttribute("aria-pressed", "false");
    if (opt.id) btn.id = opt.id;
    function label(on) {
      var s = on ? t("exit") : t("fs");
      btn.textContent = on ? "✕" : "⛶";
      btn.setAttribute("aria-label", s);
      btn.title = s;
    }
    label(false);
    var host = opt.host || container;
    if (opt.corner && getComputedStyle(host).position === "static") host.style.position = "relative";
    if (opt.before && opt.before.parentNode) opt.before.parentNode.insertBefore(btn, opt.before);
    else host.appendChild(btn);
    var on = false, btnHome = null;
    function set(v) {
      if (v === on) return;
      on = v;
      container.classList.toggle("lw-fs", on);
      document.documentElement.classList.toggle("lw-fs-on", on);
      if (opt.grow) opt.grow.classList.toggle("lw-fs-grow", on);
      if (opt.reserve != null) container.style.setProperty("--lw-fs-reserve", opt.reserve + "px");
      if (on && !container.contains(btn)) { btnHome = { parent: btn.parentNode, next: btn.nextSibling }; container.insertBefore(btn, container.firstChild); }
      else if (!on && btnHome) { btnHome.parent.insertBefore(btn, btnHome.next); btnHome = null; }
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      label(on);
      active = on ? api : null;
      if (on && container.requestFullscreen && !document.fullscreenElement) {
        try { var p = container.requestFullscreen(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
      } else if (!on && document.fullscreenElement && document.exitFullscreen) {
        try { var q = document.exitFullscreen(); if (q && q.catch) q.catch(function () {}); } catch (e) {}
      }
      if (opt.onChange) opt.onChange(on);
      try { window.dispatchEvent(new Event("resize")); } catch (e) {}
    }
    btn.addEventListener("click", function () { set(!on); });
    document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement && on) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && on) set(false); });
    var api = { button: btn, set: set, isOn: function () { return on; }, opt: opt };
    container._lwFs = api;
    return api;
  }

  /** A small grey hint line for touch devices (hidden with a mouse). */
  function hint(parent, before) {
    ensureCss();
    // v5.1: a page may already hold the hint (static, translated by the page) – reuse it
    var own = parent && parent.querySelector ? parent.querySelector(".lw-touch-hint") : null;
    if (own) return own;
    var p = document.createElement("p");
    p.className = "lw-touch-hint";
    p.textContent = t("hint");
    if (before && before.parentNode) before.parentNode.insertBefore(p, before); else parent.appendChild(p);
    return p;
  }

  return { gestures: gestures, doubleTap: doubleTap, fullscreen: fullscreen, hint: hint, t: t, TXT: TXT,
    active: function () { return active; }, ensureCss: ensureCss };
})();
if (typeof module !== "undefined") module.exports = LotwiseChartTouch;
