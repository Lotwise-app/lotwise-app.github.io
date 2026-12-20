/**
 * Language select (7 locales), remember choice, suggest browser language (no auto-redirect).
 * Also owns the top-banner queue so only one of migrate / language / install shows at a time.
 */
(function () {
  if (typeof document === "undefined") return;

  /* Clickjacking guard: GitHub Pages cannot send frame-ancestors / X-Frame-Options, and no Lotwise page is meant to be framed. */
  try {
    if (window.self !== window.top) document.documentElement.style.setProperty("display", "none", "important");
  } catch (e) {
    document.documentElement.style.setProperty("display", "none", "important");
  }

  var SITE = "https://lotwise-app.github.io";
  var LANGS = [
    { id: "en", hreflang: "en", native: "English" },
    { id: "de", hreflang: "de", native: "Deutsch" },
    { id: "tr", hreflang: "tr", native: "Türkçe" },
    { id: "ar", hreflang: "ar", native: "العربية" },
    { id: "es", hreflang: "es", native: "Español" },
    { id: "ru", hreflang: "ru", native: "Русский" },
    { id: "pt", hreflang: "pt-BR", native: "Português (Brasil)" }
  ];
  var CHOSEN_KEY = "tc_lang_chosen";
  var LANG_KEY = "tc_lang";

  var SUGGEST = {
    en: { suggest: "Prefer %s?", keep: "Stay on this language", switch: "Switch" },
    de: { suggest: "%s bevorzugen?", keep: "Bei dieser Sprache bleiben", switch: "Wechseln" },
    tr: { suggest: "%s tercih edilsin mi?", keep: "Bu dilde kal", switch: "Değiştir" },
    ar: { suggest: "تفضّل %s؟", keep: "البقاء على هذه اللغة", switch: "تبديل" },
    es: { suggest: "¿Prefieres %s?", keep: "Quedarse en este idioma", switch: "Cambiar" },
    ru: { suggest: "Предпочитаете %s?", keep: "Остаться на этом языке", switch: "Сменить" },
    pt: { suggest: "Prefere %s?", keep: "Ficar neste idioma", switch: "Mudar" }
  };

  /**
   * Priority queue for top banners (mobile + desktop).
   * Lower priority number wins. Only one active; next starts after release().
   * Priority: migrate (1) > language (2) > install (3).
   */
  var bannerQueue = (function () {
    var items = [];
    var activeId = null;
    var started = false;
    function register(id, priority, eligible, activate) {
      for (var i = 0; i < items.length; i++) {
        if (items[i].id === id) {
          items[i] = { id: id, priority: priority, eligible: eligible, activate: activate };
          items.sort(function (a, b) { return a.priority - b.priority; });
          if (started) kick();
          return;
        }
      }
      items.push({ id: id, priority: priority, eligible: eligible, activate: activate });
      items.sort(function (a, b) { return a.priority - b.priority; });
      if (started) kick();
    }
    function release(id) {
      if (activeId === id) {
        activeId = null;
        kick();
      }
    }
    function kick() {
      if (activeId) return;
      for (var i = 0; i < items.length; i++) {
        var it = items[i];
        var ok = false;
        try { ok = !!it.eligible(); } catch (e) { ok = false; }
        if (!ok) continue;
        activeId = it.id;
        try {
          it.activate(function () { release(it.id); });
        } catch (e) {
          activeId = null;
          continue;
        }
        return;
      }
    }
    function start() {
      started = true;
      kick();
    }
    function isActive(id) { return activeId === id; }
    return { register: register, release: release, kick: kick, start: start, isActive: isActive };
  })();
  window.LotwiseTopBanners = bannerQueue;

  function pageLang() {
    var raw = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    if (raw.indexOf("pt") === 0) return "pt";
    return raw.slice(0, 2);
  }

  function enPathFromLocation() {
    var p = (location.pathname || "/").replace(/\/{2,}/g, "/");
    // strip leading /{lang}/ 
    var m = p.match(/^\/(de|tr|ar|es|ru|pt)(\/|$)/);
    if (m) {
      p = p.slice(m[1].length + 1) || "/";
      if (p.charAt(0) !== "/") p = "/" + p;
    }
    if (!p || p === "/") return "/";
    if (!/\/$/.test(p) && !/\.[a-z0-9]+$/i.test(p)) p += "/";
    return p;
  }

  function urlFor(lang, enPath) {
    enPath = enPath || enPathFromLocation();
    if (lang === "en") return enPath === "/" ? "/" : enPath;
    if (enPath === "/") return "/" + lang + "/";
    return "/" + lang + enPath;
  }

  function navLang() {
    var n = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    n = String(n).toLowerCase();
    if (n.indexOf("pt") === 0) return "pt";
    var two = n.slice(0, 2);
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].id === two) return two;
    return null;
  }

  function markChosen(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
      localStorage.setItem(CHOSEN_KEY, "1");
    } catch (e) {}
  }

  function wireSelect(sel) {
    if (!sel) return;
    var cur = pageLang();
    sel.value = cur;
    sel.addEventListener("change", function () {
      var next = sel.value;
      markChosen(next);
      var enPath = sel.getAttribute("data-en-path") || enPathFromLocation();
      location.href = urlFor(next, enPath);
    });
  }

  function langSuggestEligible() {
    try {
      if (localStorage.getItem(CHOSEN_KEY) === "1") return false;
    } catch (e) {}
    var want = navLang();
    var cur = pageLang();
    if (!want || want === cur) return false;
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].id === want) return true;
    return false;
  }

  function activateLangSuggest(done) {
    var want = navLang();
    var cur = pageLang();
    var meta = null;
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].id === want) meta = LANGS[i];
    if (!meta) { done(); return; }
    var copy = SUGGEST[cur] || SUGGEST.en;
    var bar = document.createElement("div");
    bar.className = "lw-lang-suggest";
    bar.id = "lwLangBanner";
    bar.setAttribute("role", "status");
    // v5.0.0: a bottom sheet over the page instead of a bar above it – appearing after load it must not push the page down (CLS)
    bar.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;" +
      "padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));padding-inline-end:70px;box-shadow:0 -8px 24px rgba(0,0,0,.35);" +
      "background:#1B2420;border-top:1px solid #2A3630;color:#E4E8E5;font:14px/1.4 Inter,system-ui,sans-serif";
    var msg = document.createElement("span");
    msg.style.flex = "1";
    msg.textContent = copy.suggest.replace("%s", meta.native);
    var keep = document.createElement("button");
    keep.type = "button";
    keep.textContent = copy.keep;
    keep.style.cssText = "min-height:44px;padding:6px 14px;border-radius:10px;border:1px solid #2A3630;background:#101412;color:#E4E8E5;cursor:pointer;font:600 13px Inter,system-ui,sans-serif";
    var go = document.createElement("button");
    go.type = "button";
    go.textContent = copy.switch + " · " + meta.native;
    go.style.cssText = "min-height:44px;padding:6px 14px;border-radius:10px;border:1px solid #35C982;background:#35C982;color:#101412;cursor:pointer;font:600 13px Inter,system-ui,sans-serif";
    function finish() {
      if (bar.parentNode) bar.remove();
      done();
    }
    keep.addEventListener("click", function () {
      markChosen(cur);
      finish();
    });
    go.addEventListener("click", function () {
      markChosen(want);
      location.href = urlFor(want, enPathFromLocation());
    });
    bar.appendChild(msg);
    bar.appendChild(keep);
    bar.appendChild(go);
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  ready(function () {
    var nodes = document.querySelectorAll("#langSelect, select.lang-select");
    for (var i = 0; i < nodes.length; i++) wireSelect(nodes[i]);
    bannerQueue.register("lang", 2, langSuggestEligible, activateLangSuggest);
    // PWA registers migrate/install then calls start(); if PWA absent, start alone.
    setTimeout(function () {
      if (!window.__lwBannerQueueStarted) bannerQueue.start();
    }, 0);
  });

  window.LotwiseLang = {
    langs: LANGS,
    urlFor: urlFor,
    pageLang: pageLang,
    enPathFromLocation: enPathFromLocation,
    markChosen: markChosen,
    SITE: SITE
  };
})();
