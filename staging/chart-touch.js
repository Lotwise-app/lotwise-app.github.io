/* Generated from src/ – do not edit, run npm run build */
var LotwiseChartTouch = (function() {
  "use strict";
  var TXT = {
    en: { fs: "Full screen", exit: "Exit full screen", order: "Order", hint: "Pinch to zoom \xB7 swipe to move \xB7 double tap to reset" },
    de: { fs: "Vollbild", exit: "Vollbild beenden", order: "Order", hint: "Zwei Finger = Zoom \xB7 Wischen = Verschieben \xB7 Doppeltipp = Zur\xFCcksetzen" },
    tr: { fs: "Tam ekran", exit: "Tam ekrandan \xE7\u0131k", order: "Emir", hint: "\u0130ki parmak = yak\u0131nla\u015Ft\u0131r \xB7 kayd\u0131r = ta\u015F\u0131 \xB7 \xE7ift dokunma = s\u0131f\u0131rla" },
    ar: { fs: "\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629", exit: "\u0625\u0646\u0647\u0627\u0621 \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629", order: "\u0627\u0644\u0623\u0645\u0631", hint: "\u0625\u0635\u0628\u0639\u0627\u0646 = \u062A\u0643\u0628\u064A\u0631 \xB7 \u0633\u062D\u0628 = \u062A\u062D\u0631\u064A\u0643 \xB7 \u0646\u0642\u0631\u062A\u0627\u0646 = \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0636\u0628\u0637" },
    es: { fs: "Pantalla completa", exit: "Salir de pantalla completa", order: "Orden", hint: "Pellizca para zoom \xB7 desliza para mover \xB7 doble toque para restablecer" },
    ru: { fs: "\u0412\u043E \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D", exit: "\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0430", order: "\u041E\u0440\u0434\u0435\u0440", hint: "\u0414\u0432\u0430 \u043F\u0430\u043B\u044C\u0446\u0430 = \u043C\u0430\u0441\u0448\u0442\u0430\u0431 \xB7 \u0441\u0432\u0430\u0439\u043F = \u0441\u0434\u0432\u0438\u0433 \xB7 \u0434\u0432\u043E\u0439\u043D\u043E\u0435 \u043A\u0430\u0441\u0430\u043D\u0438\u0435 = \u0441\u0431\u0440\u043E\u0441" },
    pt: { fs: "Tela cheia", exit: "Sair da tela cheia", order: "Ordem", hint: "Pin\xE7a = zoom \xB7 deslize = mover \xB7 toque duplo = redefinir" }
  };
  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "en").slice(0, 2).toLowerCase();
    return TXT[l] ? l : "en";
  }
  function t(k) {
    return TXT[lang()][k] || TXT.en[k];
  }
  var CSS = ".lw-fs-btn{min-width:44px;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 10px;border-radius:10px;border:1px solid var(--line,#2A3630);background:var(--panel2,#1B2420);color:var(--ink,#E4E8E5);font:700 14px/1 Inter,system-ui,sans-serif;cursor:pointer}.lw-fs-btn[aria-pressed=true]{background:var(--accent,#35C982);border-color:var(--accent,#35C982);color:#101412}.lw-fs-corner{position:absolute;top:6px;right:6px;z-index:4}[dir=rtl] .lw-fs-corner{right:auto;left:6px}.lw-fs{position:fixed!important;inset:0!important;z-index:9000!important;margin:0!important;border-radius:0!important;width:100vw!important;max-width:none!important;height:100vh!important;height:100dvh!important;overflow:auto!important;background:var(--panel,#141A17)}html.lw-fs-on,html.lw-fs-on body{overflow:hidden!important}.lw-fs canvas.lw-fs-grow{height:calc(100dvh - var(--lw-fs-reserve,120px))!important;max-height:none!important}.lw-fs svg.lw-fs-grow{height:calc(100dvh - var(--lw-fs-reserve,120px))!important;width:100%!important}.lw-touch-hint{font-size:12px;color:var(--muted,#A1AAA3);margin:4px 8px}@media (pointer:coarse){.lw-touch-hint{display:block}}@media (pointer:fine){.lw-touch-hint{display:none}}";
  var cssDone = false;
  function ensureCss() {
    if (cssDone || typeof document === "undefined") return;
    cssDone = true;
    var s = document.createElement("style");
    s.setAttribute("data-lw", "chart-touch");
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  function gestures(el, h) {
    var one = null, two = null, lastTap = 0, lastX = 0, lastY = 0, moved = false;
    function dist(a, b) {
      var dx = a.clientX - b.clientX, dy = a.clientY - b.clientY;
      return Math.sqrt(dx * dx + dy * dy);
    }
    function rel(x) {
      var r = el.getBoundingClientRect();
      return x - r.left;
    }
    el.addEventListener("touchstart", function(e) {
      if (h.skip && h.skip(e)) {
        one = two = null;
        return;
      }
      if (e.touches.length === 1) {
        one = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        moved = false;
        two = null;
      } else if (e.touches.length === 2) {
        one = null;
        two = { d: Math.max(20, dist(e.touches[0], e.touches[1])), cx: rel((e.touches[0].clientX + e.touches[1].clientX) / 2) };
      }
    }, { passive: true });
    el.addEventListener("touchmove", function(e) {
      if (two && e.touches.length === 2) {
        e.preventDefault();
        var d = Math.max(20, dist(e.touches[0], e.touches[1]));
        if (h.zoom) h.zoom(d / two.d, two.cx);
        two.d = d;
      } else if (one && e.touches.length === 1) {
        var x = e.touches[0].clientX, y = e.touches[0].clientY, dx = x - one.x, dy = y - one.y;
        if (!moved && Math.abs(dy) > Math.abs(dx) * 1.5 && Math.abs(dy) > 10) {
          one = null;
          return;
        }
        if (Math.abs(dx) > 3) moved = true;
        if (moved) {
          e.preventDefault();
          if (h.pan) h.pan(dx);
          one.x = x;
          one.y = y;
        }
      }
    }, { passive: false });
    el.addEventListener("touchend", function(e) {
      var ct = e.changedTouches && e.changedTouches[0];
      if (one && !moved && ct && e.touches.length === 0) {
        var now = Date.now();
        if (now - lastTap < 320 && Math.abs(ct.clientX - lastX) < 30 && Math.abs(ct.clientY - lastY) < 30) {
          lastTap = 0;
          if (h.reset) h.reset();
          if (e.cancelable) e.preventDefault();
        } else {
          lastTap = now;
          lastX = ct.clientX;
          lastY = ct.clientY;
        }
      }
      if (e.touches.length === 0) {
        one = null;
        two = null;
      } else if (e.touches.length === 1) {
        two = null;
        one = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        moved = true;
      }
    });
    el.addEventListener("dblclick", function() {
      if (h.reset) h.reset();
    });
  }
  function doubleTap(el, fn, skip) {
    var lastTap = 0, lx = 0, ly = 0, sx = 0, sy = 0, multi = false;
    el.addEventListener("touchstart", function(e) {
      multi = e.touches.length > 1;
      if (e.touches[0]) {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }
    }, { passive: true });
    el.addEventListener("touchend", function(e) {
      var ct = e.changedTouches && e.changedTouches[0];
      if (!ct || multi || e.touches.length || skip && skip()) {
        if (!e.touches.length) multi = false;
        return;
      }
      if (Math.abs(ct.clientX - sx) > 12 || Math.abs(ct.clientY - sy) > 12) {
        lastTap = 0;
        return;
      }
      var now = Date.now();
      if (now - lastTap < 320 && Math.abs(ct.clientX - lx) < 30 && Math.abs(ct.clientY - ly) < 30) {
        lastTap = 0;
        fn();
      } else {
        lastTap = now;
        lx = ct.clientX;
        ly = ct.clientY;
      }
    });
  }
  var active = null;
  function fullscreen(container, opt) {
    opt = opt || {};
    ensureCss();
    if (container._lwFs) {
      var old = container._lwFs;
      old.opt.grow = opt.grow || old.opt.grow;
      if (old.opt.grow) old.opt.grow.classList.toggle("lw-fs-grow", old.isOn());
      var h0 = opt.host || container;
      if (!old.button.isConnected || old.button.parentNode !== h0) {
        if (opt.before && opt.before.parentNode) opt.before.parentNode.insertBefore(old.button, opt.before);
        else h0.appendChild(old.button);
      }
      return old;
    }
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lw-fs-btn" + (opt.corner ? " lw-fs-corner" : "");
    btn.setAttribute("aria-pressed", "false");
    if (opt.id) btn.id = opt.id;
    function label(on2) {
      var s = on2 ? t("exit") : t("fs");
      btn.textContent = on2 ? "\u2715" : "\u26F6";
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
      if (on && !container.contains(btn)) {
        btnHome = { parent: btn.parentNode, next: btn.nextSibling };
        container.insertBefore(btn, container.firstChild);
      } else if (!on && btnHome) {
        btnHome.parent.insertBefore(btn, btnHome.next);
        btnHome = null;
      }
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      label(on);
      active = on ? api : null;
      if (on && container.requestFullscreen && !document.fullscreenElement) {
        try {
          var p = container.requestFullscreen();
          if (p && p.catch) p.catch(function() {
          });
        } catch (e) {
        }
      } else if (!on && document.fullscreenElement && document.exitFullscreen) {
        try {
          var q = document.exitFullscreen();
          if (q && q.catch) q.catch(function() {
          });
        } catch (e) {
        }
      }
      if (opt.onChange) opt.onChange(on);
      try {
        window.dispatchEvent(new Event("resize"));
      } catch (e) {
      }
    }
    btn.addEventListener("click", function() {
      set(!on);
    });
    document.addEventListener("fullscreenchange", function() {
      if (!document.fullscreenElement && on) set(false);
    });
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape" && on) set(false);
    });
    var api = { button: btn, set, isOn: function() {
      return on;
    }, opt };
    container._lwFs = api;
    return api;
  }
  function hint(parent, before) {
    ensureCss();
    var p = document.createElement("p");
    p.className = "lw-touch-hint";
    p.textContent = t("hint");
    if (before && before.parentNode) before.parentNode.insertBefore(p, before);
    else parent.appendChild(p);
    return p;
  }
  return {
    gestures,
    doubleTap,
    fullscreen,
    hint,
    t,
    TXT,
    active: function() {
      return active;
    },
    ensureCss
  };
})();
if (typeof module !== "undefined") module.exports = LotwiseChartTouch;
