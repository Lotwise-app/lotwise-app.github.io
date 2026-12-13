/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;
  var LOCALES = ["de", "tr", "ar", "es", "ru", "pt"];
  var pop = null, current = null, lastFocus = null;
  function data() {
    return typeof LOTWISE_KNOWLEDGE !== "undefined" ? LOTWISE_KNOWLEDGE : null;
  }
  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    if (l.indexOf("pt") === 0) return "pt";
    l = l.slice(0, 2);
    return LOCALES.indexOf(l) >= 0 ? l : "en";
  }
  function tx(o) {
    return o ? o[lang()] || o.en || "" : "";
  }
  function lessonHref(slug) {
    var l = lang();
    return (l === "en" ? "" : "/" + l) + "/staging/knowledge/" + slug + "/";
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function focusables(root) {
    return Array.prototype.slice.call(root.querySelectorAll("a[href], button:not([disabled])"));
  }
  function isSheet() {
    return window.matchMedia && window.matchMedia("(max-width: 640px)").matches;
  }
  function ensurePop() {
    if (pop) return pop;
    var K = data();
    pop = el("div", "lw-term-pop");
    pop.id = "lwTermPop";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-modal", "true");
    pop.setAttribute("aria-labelledby", "lwTermPopT");
    pop.hidden = true;
    var head = el("div", "lw-term-head");
    var h = el("h2", "lw-term-title");
    h.id = "lwTermPopT";
    var close = el("button", "lw-term-close", "\xD7");
    close.type = "button";
    close.setAttribute("aria-label", tx(K.ui.close));
    close.addEventListener("click", function() {
      hide(true);
    });
    head.appendChild(h);
    head.appendChild(close);
    var p = el("p", "lw-term-def");
    var a = el("a", "lw-term-more");
    pop.appendChild(head);
    pop.appendChild(p);
    pop.appendChild(a);
    pop.addEventListener("keydown", function(e) {
      if (e.key === "Escape" || e.key === "Esc") {
        e.preventDefault();
        hide(true);
        return;
      }
      if (e.key !== "Tab") return;
      var f = focusables(pop);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
    document.body.appendChild(pop);
    document.addEventListener("pointerdown", function(e) {
      if (!pop || pop.hidden) return;
      if (pop.contains(e.target) || current && current.contains(e.target)) return;
      hide(false);
    }, true);
    window.addEventListener("resize", function() {
      if (pop && !pop.hidden) place();
    });
    return pop;
  }
  function place() {
    if (!current) return;
    pop.classList.toggle("is-sheet", isSheet());
    if (isSheet()) {
      pop.style.top = "";
      pop.style.left = "";
      return;
    }
    var r = current.getBoundingClientRect(), w = pop.offsetWidth, vw = document.documentElement.clientWidth;
    var rtl = (document.documentElement.getAttribute("dir") || "") === "rtl";
    var left = rtl ? r.right - w : r.left;
    left = Math.max(8, Math.min(left, vw - w - 8));
    pop.style.left = Math.round(left + window.pageXOffset) + "px";
    pop.style.top = Math.round(r.bottom + window.pageYOffset + 6) + "px";
  }
  function show(btn) {
    var K = data(), id = btn.getAttribute("data-term"), t = K && K.terms[id];
    if (!t) return;
    ensurePop();
    if (current && current !== btn) current.setAttribute("aria-expanded", "false");
    current = btn;
    lastFocus = btn;
    pop.querySelector(".lw-term-title").textContent = tx(t.t);
    pop.querySelector(".lw-term-def").textContent = tx(t.d);
    var a = pop.querySelector(".lw-term-more");
    a.textContent = tx(K.ui.fullLesson);
    a.href = lessonHref(t.slug);
    a.setAttribute("data-slug", t.slug);
    pop.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    place();
    pop.querySelector(".lw-term-close").focus();
  }
  function hide(returnFocus) {
    if (!pop || pop.hidden) return;
    pop.hidden = true;
    if (current) current.setAttribute("aria-expanded", "false");
    var back = lastFocus;
    current = null;
    if (returnFocus && back) back.focus();
  }
  function mount(host) {
    var K = data();
    if (!K || host.getAttribute("data-lw-terms-ready")) return;
    host.setAttribute("data-lw-terms-ready", "1");
    host.classList.add("lw-terms");
    var ids = (host.getAttribute("data-lw-terms") || "").split(",").map(function(s) {
      return s.trim();
    }).filter(function(s) {
      return !!K.terms[s];
    });
    if (!ids.length) return;
    var label = el("span", "lw-terms-label", tx(K.ui.terms));
    host.appendChild(label);
    ids.forEach(function(id) {
      var t = K.terms[id], b = el("button", "lw-term", tx(t.t));
      b.type = "button";
      b.setAttribute("data-term", id);
      b.setAttribute("aria-haspopup", "dialog");
      b.setAttribute("aria-expanded", "false");
      b.setAttribute("aria-controls", "lwTermPop");
      b.setAttribute("aria-label", tx(K.ui.explain).replace("{term}", tx(t.t)));
      b.addEventListener("click", function() {
        if (current === b && pop && !pop.hidden) hide(true);
        else show(b);
      });
      host.appendChild(b);
    });
  }
  function init() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-lw-terms]"), mount);
  }
  window.LotwiseTerms = { init, mount, close: function() {
    hide(false);
  } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
