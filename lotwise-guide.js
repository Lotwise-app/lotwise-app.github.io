/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (typeof LOTWISE_GUIDE_I18N === "undefined" || typeof LotwiseGuideCore === "undefined") return;
  var C = LotwiseGuideCore;
  var VERSION = "5.1.2";
  var lang = lwgLang();
  var RTL = lang === "ar";
  var ROOT = lang === "en" ? "/" : "/" + lang + "/";
  var LS = (function() {
    try {
      var s = window.localStorage;
      s.getItem("lw_x");
      return s;
    } catch (e) {
      return null;
    }
  })();
  function T(k, v) {
    return lwgT(k, v, lang);
  }
  function get(k) {
    try {
      return LS ? LS.getItem(k) : null;
    } catch (e) {
      return null;
    }
  }
  function set(k, v) {
    try {
      if (LS) LS.setItem(k, v);
    } catch (e) {
    }
  }
  function del(k) {
    try {
      if (LS) LS.removeItem(k);
    } catch (e) {
    }
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(s, r) {
    return (r || document).querySelector(s);
  }
  function $$(s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function(k) {
      if (attrs[k] !== null && attrs[k] !== void 0) e.setAttribute(k, attrs[k]);
    });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function href(rel) {
    return ROOT + (rel || "");
  }
  function now() {
    return Date.now();
  }
  var page = (function() {
    var p = location.pathname.replace(/^\/(de|tr|ar|es|ru|pt)(\/|$)/, "/");
    if (p === "/" || p === "/index.html") return "home";
    var m = /^\/(calculator|trade|journal|markets|news|pro|teacher|learn|kontakt|datenschutz|brokers)\//.exec(p);
    if (!m) return "other";
    return { calculator: "calc", trade: "practice", kontakt: "contact", datenschutz: "privacy" }[m[1]] || m[1];
  })();
  if (!get("lw_first_seen")) set("lw_first_seen", String(now()));
  var css = [
    ".lwg-bar{display:inline-flex;gap:6px;align-items:center}",
    ".lwg-icon{display:inline-grid;place-items:center;width:36px;height:36px;min-height:36px;padding:0;border-radius:8px;border:1px solid var(--line,#2A3630);background:var(--panel2,#1B2420);color:var(--ink,#E4E8E5);cursor:pointer}",
    ".lwg-icon:hover{border-color:var(--accent,#35C982)}",
    ".lwg-icon svg{width:18px;height:18px}",
    ".lwg-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}",
    ".lwg-modal-wrap{position:fixed;inset:0;z-index:10001;background:rgba(8,10,9,.72);display:flex;align-items:flex-start;justify-content:center;padding:6vh 12px 12px;overflow:auto}",
    ".lwg-modal{width:min(560px,100%);background:var(--panel,#151B18);color:var(--ink,#E4E8E5);border:1px solid var(--line,#2A3630);border-radius:14px;box-shadow:0 18px 48px rgba(0,0,0,.5);font:15px/1.5 Inter,system-ui,sans-serif}",
    ".lwg-modal-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line,#2A3630)}",
    ".lwg-modal-head h2{margin:0;font-size:18px}",
    ".lwg-modal-body{padding:14px 16px 18px}",
    ".lwg-x{border:1px solid var(--line,#2A3630);background:transparent;color:var(--muted,#A1AAA3);border-radius:8px;min-height:36px;padding:0 12px;cursor:pointer;font:600 13px Inter,system-ui,sans-serif}",
    ".lwg-btn,.lwg-row .btn,.lwg-empty .btn,.lwg-connect .btn,.lwg-notice .btn,.lwg-offer .btn,.lwg-sample-banner .btn{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:8px 14px;border-radius:10px;border:1px solid var(--line,#2A3630);background:var(--panel2,#1B2420);color:var(--ink,#E4E8E5);font:600 14px/1.2 Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer;white-space:normal;text-align:center}",
    ".lwg-btn.primary,.lwg-row .btn.primary,.lwg-empty .btn.primary{background:var(--accent,#35C982);border-color:var(--accent,#35C982);color:#101412}",
    ".lwg-btn.danger{border-color:rgba(239,68,68,.55);color:#FCA5A5}.lwg-btn.danger:hover{background:rgba(239,68,68,.12)}.lwg-md-del{margin-top:14px;padding-top:12px;border-top:1px solid var(--line,#2A3630)}",
    ".lwg-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}",
    ".lwg-muted{color:var(--muted,#A1AAA3);font-size:14px}",
    ".lwg-search-in{width:100%;min-height:44px;border-radius:10px;border:1px solid var(--line,#2A3630);background:#101412;color:var(--ink,#E4E8E5);padding:8px 12px;font:16px Inter,system-ui,sans-serif}",
    ".lwg-results{list-style:none;margin:12px 0 0;padding:0;max-height:60vh;overflow:auto}",
    ".lwg-results h3{margin:12px 0 4px;font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--muted,#A1AAA3)}",
    ".lwg-results a{display:block;padding:8px 10px;border-radius:10px;color:var(--ink,#E4E8E5);text-decoration:none;border:1px solid transparent}",
    ".lwg-results a:hover,.lwg-results a:focus{background:var(--panel2,#1B2420);border-color:var(--line,#2A3630);outline:none}",
    ".lwg-results a b{display:block;font-size:15px}.lwg-results a span{display:block;font-size:13px;color:var(--muted,#A1AAA3);overflow:hidden;text-overflow:ellipsis}",
    ".lwg-md-list{margin:8px 0;padding-inline-start:18px;font-size:14px}",
    ".lwg-md-cur{border:1px solid var(--line,#2A3630);border-radius:10px;padding:10px 12px;margin:10px 0}",
    ".lwg-md-lead{background:rgba(53,201,130,.1);border:1px solid rgba(53,201,130,.35);border-radius:10px;padding:10px 12px;margin:0 0 12px}",
    ".lwg-home{padding-top:18px}",
    ".lwg-card0{background:var(--panel,#151B18);border:1px solid var(--line,#2A3630);border-radius:14px;padding:16px 18px;margin:0 0 14px}",
    ".lwg-card0 h2{margin:0 0 6px;font-size:18px}",
    ".lwg-exp{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:10px}",
    ".lwg-exp button{display:block;text-align:start;min-height:64px;padding:10px 12px;border-radius:12px;border:1px solid var(--line,#2A3630);background:var(--panel2,#1B2420);color:var(--ink,#E4E8E5);cursor:pointer;font:inherit}",
    ".lwg-exp button b{display:block;font-size:16px}.lwg-exp button span{display:block;color:var(--muted,#A1AAA3);font-size:13px}",
    ".lwg-exp button:hover,.lwg-exp button[aria-pressed=true]{border-color:var(--accent,#35C982)}",
    ".lwg-level{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:14px;color:var(--muted,#A1AAA3);margin:0 0 10px}",
    ".lwg-level button{background:none;border:0;color:#7FE0B0;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;padding:6px 2px;min-height:32px}",
    ".lwg-cl-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center}",
    ".lwg-track{height:6px;border-radius:6px;background:var(--panel2,#1B2420);margin:8px 0 10px;overflow:hidden}.lwg-track i{display:block;height:100%;background:var(--long,#35C982)}",
    ".lwg-cl{list-style:none;margin:0;padding:0;display:grid;gap:6px}",
    ".lwg-cl li{display:flex;gap:10px;align-items:center;min-height:36px}",
    ".lwg-cl .tk{flex:0 0 22px;width:22px;height:22px;border-radius:50%;border:2px solid var(--line,#2A3630);display:grid;place-items:center;font-size:13px;color:#fff}",
    ".lwg-cl li.done .tk{background:var(--long,#35C982);border-color:var(--long,#35C982)}",
    ".lwg-cl li.done a{color:var(--muted,#A1AAA3);text-decoration:line-through}",
    ".lwg-cl a{color:var(--ink,#E4E8E5)}",
    ".lwg-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:8px}",
    ".lwg-cards a{display:block;padding:14px 16px;border-radius:14px;border:1px solid var(--line,#2A3630);background:var(--panel,#151B18);color:var(--ink,#E4E8E5);text-decoration:none}",
    ".lwg-cards a:hover{border-color:var(--accent,#35C982)}.lwg-cards b{display:block;font-size:16px;margin-bottom:4px}.lwg-cards span{color:var(--muted,#A1AAA3);font-size:14px}",
    ".lwg-cards-sec{padding-top:28px}.lwg-cards-sec h2{font-size:20px;margin:0 0 6px}",
    ".lwg-connect{margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}",
    ".lwg-connect[hidden]{display:none}",
    ".lwg-connect p{flex:1 1 100%;margin:0;color:var(--muted,#A1AAA3);font-size:13px}",
    ".lwg-note{background:rgba(53,201,130,.1);border:1px solid rgba(53,201,130,.35);border-radius:10px;padding:10px 12px;margin:0 0 12px;font-size:14px}",
    ".lwg-notice{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.4);border-radius:12px;padding:10px 12px;margin:12px 0;font-size:14px}",
    ".lwg-notice p{margin:0;flex:1 1 240px}",
    ".lwg-sample-banner{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;background:repeating-linear-gradient(135deg,rgba(161,170,163,.14) 0 12px,rgba(161,170,163,.06) 12px 24px);border:1px dashed #A1AAA3;border-radius:12px;padding:10px 12px;margin:10px 0;font-size:14px}",
    ".lwg-sample-banner[hidden]{display:none}",
    ".lwg-empty{border:1px dashed var(--line,#2A3630);border-radius:12px;padding:14px 16px;margin:10px 0;background:rgba(21,27,24,.6)}",
    ".lwg-empty[hidden]{display:none}.lwg-empty p{margin:0}",
    ".lwg-filter{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 12px;font-size:14px;color:var(--muted,#A1AAA3)}",
    ".lwg-filter[hidden]{display:none}",
    ".lwg-filter .btn{min-height:36px;padding:6px 12px}.lwg-filter .btn[aria-pressed=true]{border-color:var(--accent,#35C982);color:var(--ink,#E4E8E5);background:rgba(53,201,130,.18)}",
    ".lwg-insights h2{margin:0 0 4px}.lwg-insights[hidden]{display:none}",
    ".lwg-ins{margin:8px 0 0;padding-inline-start:18px}.lwg-ins li{margin:0 0 8px}",
    ".lwg-learn{display:inline-block;color:#7FE0B0;font-size:13px;font-weight:600;text-decoration:none;margin-inline-end:10px}",
    ".lwg-learn:hover{text-decoration:underline}",
    ".lwg-learns{margin:6px 0}",
    ".lwg-tag{display:inline-block;font-size:11px;font-weight:700;padding:2px 6px;border-radius:6px;background:rgba(161,170,163,.2);color:#D5DAD6;vertical-align:middle}",
    ".lwg-review h2{margin:0;font-size:17px;text-align:center;flex:1 1 auto}",
    ".lwg-wr-nav{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:12px}.lwg-wr-nav h2{flex:1 1 100%;order:-1;margin:0;font-size:18px}",
    ".lwg-kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin:8px 0 14px}",
    ".lwg-kv>div{background:var(--panel2,#1B2420);border:1px solid var(--line,#2A3630);border-radius:10px;padding:8px 10px}",
    ".lwg-kv span{display:block;color:var(--muted,#A1AAA3);font-size:12px}.lwg-kv small{display:block;color:var(--muted,#A1AAA3);font-size:12px;margin-top:4px}",
    ".lwg-kv .pos{color:#7FE0B0}.lwg-kv .neg{color:#FCA5A5}",
    ".lwg-take{display:block}.lwg-take textarea{width:100%;min-height:80px}",
    ".lwg-tojournal{margin-inline-start:6px;min-height:32px!important;padding:4px 10px!important;font-size:12px!important}",
    ".lwg-tourbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 12px}",
    ".lwg-pill{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:6px 12px;border-radius:999px;border:1px solid var(--line,#2A3630);background:var(--panel2,#1B2420);color:var(--ink,#E4E8E5);font:600 13px Inter,system-ui,sans-serif;cursor:pointer}",
    ".lwg-pill:hover{border-color:var(--accent,#35C982)}",
    ".lwg-offer{position:fixed;left:0;right:0;bottom:0;z-index:999;display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;justify-content:center;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));padding-inline-end:70px;background:var(--panel2,#1B2420);border-top:1px solid var(--line,#2A3630);box-shadow:0 -8px 24px rgba(0,0,0,.35);font-size:14px;color:var(--ink,#E4E8E5)}",
    ".lwg-offer>span{flex:1 1 220px}",
    ".lwg-offer .btn{min-height:44px;padding:6px 14px}",
    ".lwg-hl{position:fixed;z-index:10002;border-radius:10px;box-shadow:0 0 0 3px #35C982,0 0 0 9999px rgba(8,10,9,.6);pointer-events:none;transition:all .15s ease}",
    ".lwg-pop{position:fixed;z-index:10003;width:min(360px,calc(100vw - 16px));background:var(--panel,#151B18);color:var(--ink,#E4E8E5);border:1px solid #35C982;border-radius:14px;padding:14px 16px;box-shadow:0 18px 48px rgba(0,0,0,.55);font:14px/1.5 Inter,system-ui,sans-serif}",
    ".lwg-pop h3{margin:2px 0 6px;font-size:16px;outline:none}.lwg-pop p{margin:0}.lwg-pop .lwg-step{font-size:12px;color:var(--muted,#A1AAA3)}",
    ".lwg-pop .lwg-row{justify-content:space-between}.lwg-pop .lwg-row .btn{min-height:38px}",
    ".lwg-sample-table{width:100%;border-collapse:collapse;font-size:13px}.lwg-sample-table td,.lwg-sample-table th{padding:6px 8px;border-bottom:1px solid var(--line,#2A3630);text-align:start;white-space:nowrap}",
    ".lwg-sample-wrap{overflow-x:auto;max-width:100%}",
    "html[dir=rtl] .lwg-exp button{text-align:right}"
  ].join("");
  document.head.appendChild(el("style", { id: "lwgStyle" }, css));
  function applyTexts(root) {
    $$("[data-lwg]", root || document).forEach(function(n) {
      n.textContent = T(n.getAttribute("data-lwg"));
    });
    $$("[data-lwg-aria]", root || document).forEach(function(n) {
      n.setAttribute("aria-label", T(n.getAttribute("data-lwg-aria")));
    });
  }
  var openModal = null;
  function modal(id, title, bodyHtml) {
    closeModal();
    var opener = document.activeElement;
    var wrap = el("div", { class: "lwg-modal-wrap", id: id + "Wrap" });
    var box = el("div", { class: "lwg-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": id + "Title", id });
    box.innerHTML = '<div class="lwg-modal-head"><h2 id="' + id + 'Title">' + esc(title) + '</h2><button type="button" class="lwg-x" data-close="1">' + esc(T("close")) + '</button></div><div class="lwg-modal-body">' + bodyHtml + "</div>";
    wrap.appendChild(box);
    document.body.appendChild(wrap);
    function close() {
      if (!wrap.parentNode) return;
      wrap.parentNode.removeChild(wrap);
      document.removeEventListener("keydown", onKey, true);
      openModal = null;
      if (opener && opener.focus) {
        try {
          opener.focus();
        } catch (e) {
        }
      }
    }
    function onKey(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      var f = $$('a[href],button:not([disabled]),input,textarea,select,[tabindex="0"]', box).filter(function(n) {
        return n.offsetParent !== null || n === document.activeElement;
      });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey, true);
    wrap.addEventListener("click", function(e) {
      if (e.target === wrap || e.target.getAttribute && e.target.getAttribute("data-close")) close();
    });
    openModal = { id, close, box };
    return openModal;
  }
  function closeModal() {
    if (openModal) openModal.close();
  }
  var ICON_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';
  var ICON_DATA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="7" ry="2.5"/><path d="M5 5.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6"/><path d="M5 11.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6"/></svg>';
  function buildBar() {
    var host = $("#lwTools") || $("header .lang") || $("header .top");
    if (!host || $("#lwgBar")) return;
    var bar = el("span", { class: "lwg-bar", id: "lwgBar" });
    bar.innerHTML = '<button type="button" class="lwg-icon" id="lwgSearchBtn" aria-haspopup="dialog" aria-keyshortcuts="/" aria-label="' + esc(T("searchBtn")) + '" title="' + esc(T("searchBtn") + " (/)") + '">' + ICON_SEARCH + '</button><button type="button" class="lwg-icon" id="lwgDataBtn" aria-haspopup="dialog" aria-label="' + esc(T("myData")) + '" title="' + esc(T("myData")) + '">' + ICON_DATA + "</button>";
    host.insertBefore(bar, host.firstChild);
    $("#lwgSearchBtn").addEventListener("click", openSearch);
    $("#lwgDataBtn").addEventListener("click", openMyData);
  }
  var PAGES = [
    ["calc", "calculator/"],
    ["trade", "trade/"],
    ["journal", "journal/"],
    ["learn", "learn/"],
    ["markets", "markets/"],
    ["news", "news/"],
    ["pro", "pro/"],
    ["teacher", "teacher/"],
    ["contact", "kontakt/"],
    ["privacy", "datenschutz/"],
    ["brokers", "brokers/"],
    ["knowledge", "knowledge/"]
  ];
  var FEATURES = [
    ["posSize", "calculator/"],
    ["proCalc", "calculator/#pro"],
    ["cfdCalc", "calculator/#cfd"],
    ["cfdPractice", "trade/?ex=icmarkets&sym=EURUSD"],
    ["replay", "trade/#replay"],
    ["chartTools", "trade/"],
    ["overlay", "trade/?mode=replay&learn=1"],
    ["stats", "journal/#stats"],
    ["insights", "journal/#stats"],
    ["weekly", "journal/#review"],
    ["ruleBreaks", "journal/#stats"],
    ["csvImport", "journal/#pro"],
    ["funding", "pro/#funding"],
    ["oi", "pro/#oi"],
    ["corr", "pro/#corr"],
    ["calendar", "markets/#calHeading"],
    ["sessions", "markets/"],
    ["teacherTask", "teacher/#create"],
    ["teacherReview", "teacher/#review"],
    ["plan", "learn/7/#ch-7-3"],
    ["lexicon", "learn/#lexSearch"],
    ["tours", "calculator/?tour=1"],
    ["myData", "#my-data"],
    ["currency", "#my-data"],
    ["sample", "journal/#stats"],
    ["checklist", "?steps=1"]
  ];
  var searchIndex = null;
  function searchEntries() {
    var en = function(k) {
      return lwgT(k, null, "en");
    };
    var out = [];
    PAGES.forEach(function(p) {
      out.push({ group: "page", title: T("pg_" + p[0]), text: T("pd_" + p[0]), kw: en("pg_" + p[0]) + " " + en("pd_" + p[0]), url: href(p[1]) });
    });
    FEATURES.forEach(function(f) {
      out.push({ group: "feature", title: T("f_" + f[0]), text: "", kw: en("f_" + f[0]), url: f[1] === "#my-data" ? "#my-data" : href(f[1]) });
    });
    if (typeof LOTWISE_SEARCH_DATA !== "undefined") {
      LOTWISE_SEARCH_DATA.chapters.forEach(function(c) {
        out.push({ group: "chapter", title: c.id + " " + (c.t[lang] || c.t.en), text: c.d[lang] || c.d.en, kw: c.t.en, url: href("learn/" + c.stage + "/#ch-" + c.id.replace(".", "-")) });
      });
      (LOTWISE_SEARCH_DATA.lessons || []).forEach(function(x) {
        out.push({ group: "lesson", title: x.t[lang] || x.t.en, text: x.d[lang] || x.d.en, kw: x.t.en + " " + (x.k ? x.k[lang] || "" : ""), url: href("knowledge/" + x.slug + "/") });
      });
      LOTWISE_SEARCH_DATA.lexicon.forEach(function(x) {
        out.push({ group: "lexicon", title: x.term, text: x.d[lang] || x.d.en, kw: "", url: href("learn/#lex-" + x.slug) });
      });
    }
    return out;
  }
  function openSearch() {
    if (!searchIndex || searchIndex.partial && typeof LOTWISE_SEARCH_DATA !== "undefined") {
      searchIndex = C.buildIndex(searchEntries());
      searchIndex.partial = typeof LOTWISE_SEARCH_DATA === "undefined";
    }
    var m = modal(
      "lwgSearch",
      T("searchTitle"),
      '<label class="lwg-sr" for="lwgQ">' + esc(T("searchTitle")) + '</label><input type="search" id="lwgQ" class="lwg-search-in" autocomplete="off" placeholder="' + esc(T("searchPh")) + '"><p class="lwg-muted" id="lwgSearchHint" style="margin:8px 0 0">' + esc(T("searchHint")) + '</p><p class="lwg-sr" id="lwgSearchStatus" aria-live="polite"></p><div class="lwg-results" id="lwgResults"></div>'
    );
    var q = $("#lwgQ", m.box), res = $("#lwgResults", m.box);
    function render() {
      var hits = C.search(searchIndex, q.value, 14);
      $("#lwgSearchHint", m.box).hidden = !!q.value.trim();
      $("#lwgSearchStatus", m.box).textContent = q.value.trim() ? String(hits.length) : "";
      if (!q.value.trim()) {
        res.innerHTML = "";
        return;
      }
      if (!hits.length) {
        res.innerHTML = '<p class="lwg-muted">' + esc(T("searchNone")) + "</p>";
        return;
      }
      var groups = { page: "gPage", feature: "gFeature", lesson: "gLesson", chapter: "gChapter", lexicon: "gLexicon" }, h = "", lastG = "";
      var order = ["page", "feature", "lesson", "chapter", "lexicon"];
      hits.slice().sort(function(a, b) {
        return order.indexOf(a.group) - order.indexOf(b.group);
      }).forEach(function(r) {
        if (r.group !== lastG) {
          if (lastG) h += "</ul>";
          h += "<h3>" + esc(T(groups[r.group])) + '</h3><ul style="list-style:none;margin:0;padding:0">';
          lastG = r.group;
        }
        h += '<li><a href="' + esc(r.url) + '" data-group="' + r.group + '"><b>' + esc(r.title) + "</b>" + (r.text ? "<span>" + esc(r.text) + "</span>" : "") + "</a></li>";
      });
      res.innerHTML = h + "</ul>";
    }
    q.addEventListener("input", render);
    q.addEventListener("keydown", function(e) {
      var links = $$("a", res);
      if (e.key === "Enter" && links.length) {
        e.preventDefault();
        links[0].click();
      } else if (e.key === "ArrowDown" && links.length) {
        e.preventDefault();
        links[0].focus();
      }
    });
    res.addEventListener("keydown", function(e) {
      var links = $$("a", res), i = links.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && i >= 0) {
        e.preventDefault();
        (links[i + 1] || links[i]).focus();
      } else if (e.key === "ArrowUp" && i >= 0) {
        e.preventDefault();
        if (i === 0) q.focus();
        else links[i - 1].focus();
      }
    });
    res.addEventListener("click", function(e) {
      var a = e.target.closest ? e.target.closest("a") : null;
      if (!a) return;
      var u = a.getAttribute("href");
      if (u === "#my-data") {
        e.preventDefault();
        closeModal();
        openMyData();
        return;
      }
      var here = location.pathname + location.search;
      var target = u.split("#")[0];
      if (target === here || target === location.pathname && !/\?/.test(u)) {
        closeModal();
        if (u.indexOf("?tour=1") >= 0) {
          e.preventDefault();
          startTour();
        } else if (u.indexOf("?steps=1") >= 0) {
          e.preventDefault();
          showChecklistAgain();
        } else setTimeout(function() {
          window.dispatchEvent(new Event("hashchange"));
        }, 0);
      }
    });
    setTimeout(function() {
      q.focus();
    }, 0);
  }
  document.addEventListener("keydown", function(e) {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || openModal) return;
    var t = e.target, tag = t && t.tagName || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || t && t.isContentEditable) return;
    e.preventDefault();
    openSearch();
  });
  function fmtDate(ms) {
    try {
      return new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : lang, { dateStyle: "medium", timeStyle: "short" }).format(new Date(ms));
    } catch (e) {
      return new Date(ms).toISOString().slice(0, 16).replace("T", " ");
    }
  }
  function download(name, text) {
    var blob = new Blob([text], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() {
      URL.revokeObjectURL(a.href);
    }, 1500);
  }
  function exportAll() {
    if (!LS) return "";
    var t = now();
    set("lw_backup_at", String(t));
    var obj = C.collect(LS, t, VERSION);
    var name = "lotwise-backup-" + new Date(t).toISOString().slice(0, 10) + ".json";
    download(name, JSON.stringify(obj, null, 1));
    var n = $("#lwgBackupNotice");
    if (n) n.remove();
    renderHome();
    return name;
  }
  function levelName(l) {
    return T({ beginner: "expBeginner", intermediate: "expInter", pro: "expPro" }[l] || "expBeginner");
  }
  function openMyData() {
    var keys = LS ? C.collect(LS, now(), VERSION).keys : {};
    var sum = C.summarize(keys), total = Object.keys(keys).length;
    var last = LS ? C.lastBackupAt(LS) : null;
    var cats = Object.keys(sum).filter(function(k) {
      return sum[k] > 0;
    }).map(function(k) {
      return "<li>" + esc(T("cat_" + k)) + ": " + sum[k] + "</li>";
    }).join("");
    var lvl = get("lw_experience");
    var cl = LS ? C.checklist(LS) : { hidden: false };
    var body = '<p class="lwg-md-lead">' + esc(T("mdLead")) + "</p><p><b>" + esc(T("mdCount", { n: total })) + "</b></p>" + (cats ? '<ul class="lwg-md-list">' + cats + "</ul>" : "") + '<p class="lwg-muted" id="lwgMdLast">' + esc(last ? T("mdLast", { date: fmtDate(last) }) : T("mdNever")) + '</p><label class="lwg-row" style="gap:8px;align-items:center"><input type="checkbox" id="lwgMdRemind"' + (LS && C.backupReminderOff(LS) ? "" : " checked") + "> " + esc(T("mdRemindOpt")) + "</label>" + (typeof LotwiseCurrency !== "undefined" ? '<div class="lwg-md-cur" id="lwgMdCurrency"></div>' : "") + '<div class="lwg-row"><button type="button" class="lwg-btn primary" id="lwgExport">' + esc(T("mdExport")) + '</button><button type="button" class="lwg-btn" id="lwgImport">' + esc(T("mdImport")) + '</button><input type="file" id="lwgImportFile" accept="application/json,.json" hidden></div><p class="lwg-muted">' + esc(T("mdImportHint")) + '</p><p id="lwgMdMsg" aria-live="polite" style="margin:6px 0 0;font-weight:600"></p><div class="lwg-row">' + (lvl ? '<span class="lwg-muted">' + esc(T("mdLevel", { level: levelName(lvl) })) + "</span>" : "") + '<a class="lwg-btn" href="' + esc(href("?level=1")) + '">' + esc(T("expChange")) + "</a>" + (cl.hidden ? '<a class="lwg-btn" id="lwgMdSteps" href="' + esc(href("?steps=1")) + '">' + esc(T("mdShowChecklist")) + "</a>" : "") + '</div><div class="lwg-row lwg-md-del"><button type="button" class="lwg-btn danger" id="lwgMdDelete">' + esc(T("mdDelete")) + '</button><span class="lwg-muted">' + esc(T("mdDeleteHint")) + "</span></div>" + (LS && C.hasSample(LS) ? '<div class="lwg-sample-banner"><span>' + esc(T("mdSample")) + '</span><button type="button" class="btn" id="lwgMdRmSample">' + esc(T("sampleRemove")) + "</button></div>" : "");
    var m = modal("lwgMyData", T("mdTitle"), body);
    var msg = $("#lwgMdMsg", m.box);
    $("#lwgMdRemind", m.box).addEventListener("change", function() {
      if (this.checked) {
        try {
          LS.removeItem("lw_backup_remind");
        } catch (e) {
        }
      } else set("lw_backup_remind", "off");
    });
    var curHost = $("#lwgMdCurrency", m.box);
    if (curHost) LotwiseCurrency.mountPicker(curHost, "curSelectMyData");
    $("#lwgExport", m.box).addEventListener("click", function() {
      var name = exportAll();
      msg.textContent = T("mdExported", { file: name });
      $("#lwgMdLast", m.box).textContent = T("mdLast", { date: fmtDate(now()) });
    });
    $("#lwgImport", m.box).addEventListener("click", function() {
      $("#lwgImportFile", m.box).click();
    });
    $("#lwgImportFile", m.box).addEventListener("change", function() {
      var f = this.files && this.files[0];
      if (!f) return;
      if (f.size > 10 * 1024 * 1024) {
        msg.textContent = T("mdBad");
        this.value = "";
        return;
      }
      var rd = new FileReader();
      rd.onload = function() {
        var res = importText(String(rd.result || ""));
        if (res === null) return;
        msg.textContent = res.ok ? T("mdOk", { n: res.written }) : T("mdBad");
        if (res.ok) setTimeout(function() {
          location.reload();
        }, 900);
      };
      rd.readAsText(f);
      this.value = "";
    });
    var rm = $("#lwgMdRmSample", m.box);
    if (rm) rm.addEventListener("click", function() {
      C.removeSample(LS);
      msg.textContent = T("sampleRemoved");
      setTimeout(function() {
        location.reload();
      }, 600);
    });
    $("#lwgMdDelete", m.box).addEventListener("click", function() {
      if (!LS || !window.confirm(T("mdDeleteConfirm"))) return;
      var n = C.wipeAll(LS);
      msg.textContent = T("mdDeleted", { n });
      setTimeout(function() {
        location.reload();
      }, 900);
    });
    var st = $("#lwgMdSteps", m.box);
    if (st) st.addEventListener("click", function() {
      C.setHidden(LS, false);
    });
  }
  function importText(text) {
    var obj = null;
    try {
      obj = JSON.parse(text);
    } catch (e) {
      return { ok: false, written: 0 };
    }
    if (!LS) return { ok: false, written: 0 };
    if (typeof LotwiseMigrate !== "undefined" && LotwiseMigrate.isMigrateBundle && LotwiseMigrate.isMigrateBundle(obj)) {
      try {
        LotwiseMigrate.applyImport(obj, LS);
        return { ok: true, written: Object.keys(obj.keys || obj.data || {}).length || 1 };
      } catch (e) {
        return { ok: false, written: 0 };
      }
    }
    var kind = C.detectKind(obj);
    if (!kind) return { ok: false, written: 0 };
    if (kind === "backup" && !window.confirm(T("mdConfirm"))) return null;
    return C.restore(obj, LS);
  }
  function noticeHost() {
    return $("main") || document.body;
  }
  function backupReminder() {
    if (!LS || !C.backupReminderDue(LS, now())) return;
    var old = $("#backupBanner");
    if (old && !old.hidden) return;
    var last = C.lastBackupAt(LS);
    var text = last === null ? T("mdRemindNever") : T("mdRemind", { d: C.daysSince(last, now()) });
    var n = el(
      "div",
      { class: "lwg-notice", id: "lwgBackupNotice", role: "status" },
      "<p>" + esc(text) + '</p><span class="lwg-row" style="margin:0"><button type="button" class="btn primary" id="lwgBkNow">' + esc(T("mdRemindBtn")) + '</button><button type="button" class="btn" id="lwgBkLater">' + esc(T("mdLater")) + '</button><button type="button" class="btn" id="lwgBkOff">' + esc(T("mdRemindOff")) + "</button></span>"
    );
    var host = noticeHost();
    host.insertBefore(n, host.firstChild);
    $("#lwgBkNow").addEventListener("click", function() {
      exportAll();
    });
    $("#lwgBkLater").addEventListener("click", function() {
      set("lw_backup_snooze", String(now() + 3 * 864e5));
      n.remove();
    });
    $("#lwgBkOff").addEventListener("click", function() {
      set("lw_backup_remind", "off");
      n.remove();
    });
  }
  function realJournalTrades() {
    try {
      var j = JSON.parse(get("lw_journal"));
      return j && Array.isArray(j.trades) ? j.trades : [];
    } catch (e) {
      return [];
    }
  }
  function reviewNotice() {
    var trades = realJournalTrades();
    var lastWeek = C.weekStart(C.addDays(C.weekStart(now()), -7));
    if (!C.reviewNoticeDue(trades, now(), get("lw_review_seen"))) return;
    if (!C.weekly(trades, lastWeek).trades) return;
    var key = C.weekKey(lastWeek);
    var n = el(
      "div",
      { class: "lwg-notice", id: "lwgReviewNotice", role: "status" },
      "<p>" + esc(T("wrNotice")) + '</p><span class="lwg-row" style="margin:0"><a class="btn primary" id="lwgWrOpen" href="' + esc(href("journal/#review")) + '">' + esc(T("wrOpen")) + '</a><button type="button" class="btn" id="lwgWrLater">' + esc(T("wrDismiss")) + "</button></span>"
    );
    var host = noticeHost();
    host.insertBefore(n, host.firstChild);
    $("#lwgWrOpen").addEventListener("click", function() {
      set("lw_review_seen", key);
      if (page === "journal") {
        var b = $('.tabs [data-tab="review"]');
        if (b) b.click();
        n.remove();
      }
    });
    $("#lwgWrLater").addEventListener("click", function() {
      set("lw_review_seen", key);
      n.remove();
    });
  }
  var STEP_LINK = { calc: "calculator/", practice: "trade/", journal: "journal/", stats: "journal/#stats", learn: "learn/", plan: "learn/7/#ch-7-3", backup: "#my-data" };
  var CARD = { learn: ["cLearn", "learn/"], practice: ["cPractice", "trade/"], journal: ["cJournal", "journal/"], markets: ["cMarkets", "markets/"], pro: ["cPro", "pro/"], teacher: ["cTeacher", "teacher/"] };
  var ORDER = {
    beginner: ["learn", "practice", "journal", "markets", "teacher", "pro"],
    intermediate: ["practice", "journal", "markets", "learn", "pro", "teacher"],
    pro: ["pro", "journal", "practice", "markets", "teacher", "learn"]
  };
  var pickingLevel = false;
  function renderHome() {
    if (page !== "home") return;
    var mount = $("#lwgHomeMount");
    if (!mount) return;
    var home = $("#lwgHome");
    if (!home) {
      home = el("section", { class: "lwg-home", id: "lwgHome", "aria-label": T("clTitle") });
      mount.appendChild(home);
    }
    var lvl = get("lw_experience");
    if (!ORDER[lvl]) lvl = null;
    if (!lvl || pickingLevel) {
      home.innerHTML = '<div class="lwg-card0" id="lwgExpCard"><h2 id="lwgExpQ">' + esc(T("expQ")) + '</h2><p class="lwg-muted" style="margin:0">' + esc(T("expLead")) + '</p><div class="lwg-exp" role="group" aria-labelledby="lwgExpQ">' + [["beginner", "expBeginner", "expBeginnerSub"], ["intermediate", "expInter", "expInterSub"], ["pro", "expPro", "expProSub"]].map(function(o) {
        return '<button type="button" data-level="' + o[0] + '" aria-pressed="' + (lvl === o[0]) + '"><b>' + esc(T(o[1])) + "</b><span>" + esc(T(o[2])) + "</span></button>";
      }).join("") + "</div></div>";
      $$("[data-level]", home).forEach(function(b) {
        b.addEventListener("click", function() {
          set("lw_experience", b.getAttribute("data-level"));
          pickingLevel = false;
          renderHome();
          var cl = $("#lwgChecklist");
          if (cl) {
            var h2 = $("h2", cl);
            if (h2) {
              h2.setAttribute("tabindex", "-1");
              h2.focus();
            }
          }
        });
      });
      orderHome(lvl || "beginner");
      return;
    }
    var st = LS ? C.checklist(LS) : { steps: [], done: 0, total: 7, hidden: true };
    var h = '<p class="lwg-level"><span>' + esc(T("expYour", { level: levelName(lvl) })) + '</span><button type="button" id="lwgLvlChange">' + esc(T("expChange")) + "</button>" + (st.hidden ? '<button type="button" id="lwgClShow">' + esc(T("clShow")) + "</button>" : "") + "</p>";
    if (!st.hidden) {
      var pct = Math.round(st.done / st.total * 100);
      h += '<div class="lwg-card0" id="lwgChecklist"><div class="lwg-cl-head"><h2>' + esc(T("clTitle")) + '</h2><span class="lwg-muted" id="lwgClProgress">' + esc(T("clProgress", { x: st.done, y: st.total })) + '</span></div><div class="lwg-track" role="progressbar" aria-valuemin="0" aria-valuemax="' + st.total + '" aria-valuenow="' + st.done + '" aria-label="' + esc(T("clTitle")) + '"><i style="width:' + pct + '%"></i></div>' + (st.done === st.total ? '<p style="margin:0 0 8px">' + esc(T("clAllDone")) + "</p>" : "") + '<ol class="lwg-cl">' + st.steps.map(function(s) {
        var link = STEP_LINK[s.id];
        var u = link.charAt(0) === "#" ? link : href(link);
        return '<li class="' + (s.done ? "done" : "") + '" data-step="' + s.id + '"><span class="tk" aria-hidden="true">' + (s.done ? "✓" : "") + '</span><a href="' + esc(u) + '" data-step-link="' + s.id + '">' + esc(T("st_" + s.id)) + "</a>" + (s.done ? '<span class="lwg-sr">(' + esc(T("clDone")) + ")</span>" : "") + "</li>";
      }).join("") + '</ol><div class="lwg-row"><span class="lwg-muted">' + esc(T("clAuto")) + '</span><button type="button" class="lwg-btn" id="lwgClHide">' + esc(T("clHide")) + "</button></div></div>";
    }
    home.innerHTML = h;
    $("#lwgLvlChange").addEventListener("click", function() {
      pickingLevel = true;
      renderHome();
      var b = $("#lwgExpCard button");
      if (b) b.focus();
    });
    var sh = $("#lwgClShow");
    if (sh) sh.addEventListener("click", function() {
      C.setHidden(LS, false);
      renderHome();
    });
    var hd = $("#lwgClHide");
    if (hd) hd.addEventListener("click", function() {
      C.setHidden(LS, true);
      renderHome();
      var b = $("#lwgClShow");
      if (b) b.focus();
    });
    $$("[data-step-link]", home).forEach(function(a) {
      a.addEventListener("click", function(e) {
        var id = a.getAttribute("data-step-link");
        if (id === "backup") {
          e.preventDefault();
          openMyData();
        } else if (id === "calc") {
          var f = $("#fields input");
          if (f) {
            e.preventDefault();
            f.scrollIntoView({ block: "center" });
            f.focus();
          }
        }
      });
    });
    orderHome(lvl);
  }
  function orderHome(lvl) {
    var home = $("#lwgHome");
    var sec = $("#lwgCards");
    if (!home) return;
    if (!sec) {
      sec = el("section", { class: "lwg-cards-sec", id: "lwgCards" });
      home.parentNode.insertBefore(sec, home.nextSibling);
    }
    sec.innerHTML = "<h2>" + esc(T("cardsTitle")) + '</h2><div class="lwg-cards">' + ORDER[lvl].map(function(k) {
      return '<a href="' + esc(href(CARD[k][1])) + '" data-card="' + k + '"><b>' + esc(T(CARD[k][0] + "T")) + "</b><span>" + esc(T(CARD[k][0] + "P")) + "</span></a>";
    }).join("") + "</div>";
    var proCard = $("#homePro"), learn = $("#homeLearn");
    if (proCard && learn) {
      if (lvl === "pro") learn.parentNode.insertBefore(proCard, learn);
      else proCard.parentNode.insertBefore(learn, proCard);
    }
  }
  function showChecklistAgain() {
    if (LS) C.setHidden(LS, false);
    if (page === "home") {
      renderHome();
      var c = $("#lwgHome");
      if (c) c.scrollIntoView({ block: "start" });
    } else location.href = href("?steps=1");
  }
  var EX_NAME = { binance: "Binance", okx: "OKX", bybit: "Bybit", bitget: "Bitget", gate: "Gate", mexc: "MEXC", bingx: "BingX", hyperliquid: "Hyperliquid" };
  function exName(id) {
    if (EX_NAME[id]) return EX_NAME[id];
    if (typeof Paper !== "undefined" && Paper.EXCHANGES && Paper.EXCHANGES[id]) return Paper.EXCHANGES[id].name;
    return id ? String(id).charAt(0).toUpperCase() + String(id).slice(1) : "";
  }
  function setupCalc() {
    var box = $("#lwgCalcConnect");
    if (!box) return;
    box.innerHTML = '<button type="button" class="btn primary" id="lwgToPractice">' + esc(T("toPractice")) + '</button><button type="button" class="btn" id="lwgToJournal">' + esc(T("toJournal")) + "</button><p>" + esc(T("calcConnectNote")) + "</p>";
    function sync() {
      box.hidden = !(window.lwgCalc && window.lwgCalc.ok);
    }
    sync();
    var out = $("#out");
    if (out && window.MutationObserver) new MutationObserver(sync).observe(out, { childList: true });
    $("#lwgToPractice").addEventListener("click", function() {
      var c = window.lwgCalc;
      if (!c) return;
      if (LS) C.tick(LS, "calc");
      location.href = href("trade/?" + C.qs({ from: "calc", ex: c.exchange, sym: c.pair, side: c.side, sl: c.stop, tp: c.tp, qty: c.qty, lev: c.lev, entry: c.entry }));
    });
    $("#lwgToJournal").addEventListener("click", function() {
      var c = window.lwgCalc;
      if (!c) return;
      if (LS) C.tick(LS, "calc");
      set("lw_journal_draft", JSON.stringify({
        source: "real",
        exchange: exName(c.exchange),
        market: c.pair,
        side: c.side,
        entry: c.entry,
        stop: c.stop,
        tp: c.tp,
        qty: c.qty,
        lev: c.lev,
        feeIn: c.feeIn,
        feeOut: c.feeOut,
        equity: c.equity,
        openedAt: (/* @__PURE__ */ new Date()).toISOString()
      }));
      location.href = href("journal/?draft=1");
    });
    var form = $("#panel");
    if (form) {
      var tickSoon = function() {
        setTimeout(function() {
          if (window.lwgCalc && window.lwgCalc.ok && window.lwgCalc.edited && LS && C.tick(LS, "calc")) renderHome();
        }, 50);
      };
      form.addEventListener("input", tickSoon);
      form.addEventListener("change", tickSoon);
    }
  }
  function practiceNotices() {
    var info = window.lwgTrade || {};
    if (info.from === "calc") {
      var oc = $("#orderCard");
      if (oc) oc.insertBefore(el("p", { class: "lwg-note", id: "lwgFromCalc" }, esc(T("fromCalc", { entry: info.entry || "–" }))), oc.firstChild);
    } else if (info.from === "journal") {
      var cb = $(".chartbox");
      if (cb) cb.insertBefore(el("p", { class: "lwg-note", id: "lwgFromJournal" }, esc(T("fromJournal")) + (info.exSwapped ? " " + esc(T("noReplayEx", { ex: info.exSwapped })) : "")), cb.firstChild);
    }
    document.addEventListener("click", function(e) {
      var b = e.target.closest ? e.target.closest("[data-lwg-tojournal]") : null;
      if (!b || typeof A !== "function") return;
      var id = b.getAttribute("data-lwg-tojournal");
      var tr = A().trades.filter(function(x) {
        return String(x.id) === id;
      })[0];
      if (!tr) return;
      set("lw_journal_draft", JSON.stringify({
        source: "practice",
        exchange: exName(tr.exchange),
        market: tr.symbol,
        side: tr.side,
        entry: tr.entry,
        stop: tr.sl,
        tp: tr.tp,
        exit: tr.exit,
        exits: tr.exits ? tr.exits.map(function(x) {
          return { qty: x.qty, price: x.price };
        }) : null,
        qty: tr.qty,
        lev: tr.lev,
        openedAt: tr.openTime ? new Date(Number(tr.openTime)).toISOString() : null,
        note: tr.note || ""
      }));
      location.href = href("journal/?draft=1");
    });
  }
  var practiceN = -1;
  function onPracticeJournal(n) {
    if (page !== "practice") return;
    practiceN = n;
    applyTexts($("#jt"));
    var wrap = $(".journal .tablewrap");
    if (!wrap) return;
    var box = $("#lwgPracticeEmpty");
    if (!box) {
      box = el("div", { id: "lwgPracticeEmpty" });
      wrap.parentNode.insertBefore(box, wrap);
    }
    if (n > 0) {
      box.innerHTML = "";
      box.hidden = true;
      return;
    }
    box.hidden = false;
    var sample = null;
    try {
      sample = JSON.parse(get(C.SAMPLE.practice));
    } catch (e) {
    }
    if (Array.isArray(sample) && sample.length) {
      box.innerHTML = '<div class="lwg-sample-banner"><span>' + esc(T("sampleBanner")) + '</span><button type="button" class="btn" id="lwgPrRm">' + esc(T("sampleRemove")) + '</button></div><div class="lwg-sample-wrap"><table class="lwg-sample-table" id="lwgPracticeSample"><tbody>' + sample.slice().reverse().map(function(tr) {
        var r = Number(tr.r);
        return "<tr><td>" + esc(new Date(tr.closeTime).toISOString().slice(0, 16).replace("T", " ")) + "</td><td>" + esc(exName(tr.exchange) + " " + tr.symbol) + "</td><td>" + esc(tr.side) + '</td><td class="num">' + (r > 0 ? "+" : "") + r.toFixed(2) + ' R</td><td><span class="lwg-tag">' + esc(T("sampleTag")) + "</span></td></tr>";
      }).join("") + "</tbody></table></div>";
      $("#lwgPrRm").addEventListener("click", function() {
        C.removeSample(LS);
        onPracticeJournal(practiceN);
      });
    } else {
      box.innerHTML = '<div class="lwg-empty"><p>' + esc(T("emPractice")) + '</p><div class="lwg-row"><button type="button" class="btn primary" id="lwgPrFirst">' + esc(T("emPracticeBtn")) + '</button><button type="button" class="btn" id="lwgPrSample">' + esc(T("sampleLoad")) + "</button></div></div>";
      $("#lwgPrFirst").addEventListener("click", function() {
        var o = $("#orderCard"), s = $("#osl");
        if (o) o.scrollIntoView({ block: "start" });
        if (s) s.focus();
      });
      $("#lwgPrSample").addEventListener("click", function() {
        if (LS) C.loadSample(LS, now());
        onPracticeJournal(practiceN);
      });
    }
  }
  function setupPro() {
    var box = $("#lwgProConnect");
    if (!box) return;
    function render() {
      var m = get("lw_pro_market") || "BTC";
      box.innerHTML = '<span class="lwg-muted">' + esc(T("selMarket", { m })) + '</span><a class="btn" id="lwgProCalc" href="' + esc(href("calculator/?pair=" + encodeURIComponent(m))) + '">' + esc(T("openCalc")) + '</a><a class="btn" id="lwgProPractice" href="' + esc(href("trade/?from=pro&sym=" + encodeURIComponent(m))) + '">' + esc(T("practiceChart")) + "</a>";
    }
    render();
    var mk = $("#mkts");
    if (mk) mk.addEventListener("click", function() {
      setTimeout(render, 0);
    });
  }
  var SAMPLE_CLASS = [
    ["Ana", 12, 58.3, 0.42, 312.5, 4.1, 0, 80],
    ["Ben", 9, 44.4, -0.11, -95.2, 7.8, 2, 60],
    ["Cem", 15, 53.3, 0.27, 188, 5.2, 1, 100],
    ["Dana", 7, 42.9, -0.35, -140.7, 9.6, 3, 40],
    ["Emre", 11, 63.6, 0.61, 402.9, 3.3, 0, 80]
  ];
  function setupTeacher() {
    var tw = $("#tableWrap"), rev = $("#review");
    if (!tw || !rev) return;
    var box = el("div", { id: "lwgTeacherEmpty" });
    var lead = $("#review .note") || $("#review h2");
    lead.parentNode.insertBefore(box, lead.nextSibling);
    function heads() {
      return $$("#resTable thead th").map(function(th) {
        return th.textContent.replace(/[▲▼]/g, "").trim();
      });
    }
    function render() {
      if (!tw.hidden) {
        box.hidden = true;
        box.innerHTML = "";
        return;
      }
      box.hidden = false;
      if (get(C.SAMPLE.teacher)) {
        var hs = heads();
        box.innerHTML = '<div class="lwg-sample-banner"><span>' + esc(T("sampleBanner")) + '</span><button type="button" class="btn" id="lwgTeRm">' + esc(T("sampleRemove")) + '</button></div><div class="lwg-sample-wrap"><table class="lwg-sample-table" id="lwgTeacherSample">' + (hs.length ? "<thead><tr>" + hs.map(function(x) {
          return "<th>" + esc(x) + "</th>";
        }).join("") + "</tr></thead>" : "") + "<tbody>" + SAMPLE_CLASS.map(function(r) {
          return "<tr><td>" + esc(r[0]) + ' <span class="lwg-tag">' + esc(T("sampleTag")) + '</span></td><td class="num">' + r[1] + '</td><td class="num">' + r[2].toFixed(1) + ' %</td><td class="num">' + r[3].toFixed(2) + '</td><td class="num">' + r[4].toFixed(2) + '</td><td class="num">' + r[5].toFixed(1) + ' %</td><td class="num">' + r[6] + '</td><td class="num">' + r[7] + " %</td></tr>";
        }).join("") + "</tbody></table></div>";
        $("#lwgTeRm").addEventListener("click", function() {
          C.removeSample(LS);
          render();
        });
      } else {
        box.innerHTML = '<div class="lwg-empty"><p>' + esc(T("emTeacher")) + '</p><div class="lwg-row"><a class="btn primary" href="#create" id="lwgTeFirst">' + esc(T("emTeacherBtn")) + '</a><button type="button" class="btn" id="lwgTeSample">' + esc(T("sampleLoad")) + "</button></div></div>";
        $("#lwgTeFirst").addEventListener("click", function() {
          setTimeout(function() {
            var f = $("#fTitle");
            if (f) f.focus();
          }, 50);
        });
        $("#lwgTeSample").addEventListener("click", function() {
          if (LS) C.loadSample(LS, now());
          render();
        });
      }
    }
    render();
    if (window.MutationObserver) new MutationObserver(render).observe(tw, { attributes: true, attributeFilter: ["hidden"] });
  }
  function setupLearn() {
    var root = $("#learnRoot");
    if (!root) return;
    function add() {
      $$("article.chapter[data-ch]", root).forEach(function(art) {
        var act = null;
        for (var i = 0; i < art.children.length; i++) if (art.children[i].classList && art.children[i].classList.contains("actions")) {
          act = art.children[i];
          break;
        }
        if (!act || $(".lwg-apply", act)) return;
        var feat = C.APPLY[art.getAttribute("data-ch")];
        if (!feat || C.FEATURE_PATH[feat] === void 0) return;
        var a = el("a", { class: "btn lwg-apply", href: href(C.FEATURE_PATH[feat]), "data-apply": feat }, esc(T("applyNow")));
        act.insertBefore(a, act.firstChild);
      });
    }
    add();
    if (window.MutationObserver) new MutationObserver(add).observe(root, { childList: true, subtree: true });
  }
  var TOURS = {
    calc: [["#form .side", "c1"], ["#fields", "c2"], [".ticket", "c3"], ["#lwgCalcConnect, .ticket .copyrow", "c4"], ["#tab_pro", "c5"]],
    practice: [[".modes", "p1"], [".bar", "p2"], [".chartbox", "p3"], ["#orderCard", "p4"], ["#posCard, #accCard", "p5"], [".journal", "p6"]],
    journal: [[".tabs", "j1"], ["#form", "j2"], ["#checklist", "j3"], ['.tabs [data-tab="stats"]', "j4"], ['.tabs [data-tab="review"]', "j5"]],
    markets: [[".grid .mcard", "m1"], [".mcard .lwg-row, .mcard .btn, .grid", "m2"], ["#corrBox", "m3"], ["#calBox", "m4"]],
    news: [[".filters", "n1"], ["#newsList", "n2"], ["main .disclaimer", "n3"], ["#lwgSearchBtn", "n4"]],
    pro: [["#mkts", "r1"], ["#lwgProConnect", "r2"], ["#funding", "r3"], ["main .status", "r4"], ["#corr", "r5"]],
    teacher: [["#create", "t1"], ["#createBtn", "t2"], ["#review", "t3"], ["main .note", "t4"]],
    learn: [[".stage-grid, .toc", "l1"], [".progress-wrap", "l2"], [".lexicon-sec, article.chapter > .actions", "l3"], ["#lwgSearchBtn", "l4"]]
  };
  function visible(n) {
    if (!n) return false;
    var r = n.getBoundingClientRect();
    return (r.width > 0 || r.height > 0) && n.offsetParent !== null || n.getClientRects && n.getClientRects().length > 0 && getComputedStyle(n).position === "fixed";
  }
  function findTarget(sel) {
    var parts = sel.split(",");
    for (var i = 0; i < parts.length; i++) {
      var list = $$(parts[i].trim());
      for (var j = 0; j < list.length; j++) if (visible(list[j])) return list[j];
    }
    return null;
  }
  var tour = null;
  function tourSeen(v) {
    if (v) set("lw_tour_" + page, v);
    return get("lw_tour_" + page);
  }
  function startTour() {
    var steps = TOURS[page];
    if (!steps) {
      location.href = href("calculator/?tour=1");
      return;
    }
    endTour(true);
    var offer = $("#lwgOffer");
    if (offer) offer.remove();
    var hl = el("div", { class: "lwg-hl", id: "lwgHl", "aria-hidden": "true" });
    var pop = el("div", { class: "lwg-pop", id: "lwgPop", role: "dialog", "aria-modal": "false", "aria-labelledby": "lwgPopH" });
    document.body.appendChild(hl);
    document.body.appendChild(pop);
    tour = { steps, i: 0, hl, pop, opener: document.activeElement };
    document.addEventListener("keydown", tourKey, true);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", placeSoon, true);
    show(0, 1);
  }
  function show(i, dir) {
    var steps = tour.steps;
    while (i >= 0 && i < steps.length && !findTarget(steps[i][0])) i += dir;
    if (i < 0) {
      i = 0;
      while (i < steps.length && !findTarget(steps[i][0])) i += 1;
    }
    if (i >= steps.length) {
      endTour();
      return;
    }
    tour.i = i;
    var code = steps[i][1], first = firstVisible(), last = lastVisible();
    tour.pop.innerHTML = '<div class="lwg-step">' + esc(T("stepOf", { n: i + 1, m: steps.length })) + '</div><h3 id="lwgPopH" tabindex="-1">' + esc(T("t" + code + "h")) + "</h3><p>" + esc(T("t" + code + "p")) + '</p><div class="lwg-row"><button type="button" class="btn" id="lwgTourEnd">' + esc(T("end")) + '</button><span style="display:flex;gap:8px">' + (i > first ? '<button type="button" class="btn" id="lwgTourBack">' + esc(T("back")) + "</button>" : "") + '<button type="button" class="btn primary" id="lwgTourNext">' + esc(i >= last ? T("finish") : T("next")) + "</button></span></div>";
    tour.pop.setAttribute("data-step", String(i + 1));
    $("#lwgTourEnd").addEventListener("click", function() {
      endTour();
    });
    var bk = $("#lwgTourBack");
    if (bk) bk.addEventListener("click", function() {
      show(tour.i - 1, -1);
    });
    $("#lwgTourNext").addEventListener("click", function() {
      if (tour.i >= lastVisible()) {
        tourSeen("done");
        endTour();
      } else show(tour.i + 1, 1);
    });
    var target = findTarget(steps[i][0]);
    tour.target = target;
    var vh = window.innerHeight;
    var tall = target.getBoundingClientRect().height > vh - 260;
    try {
      target.scrollIntoView({ block: tall ? "start" : "center" });
    } catch (e) {
      target.scrollIntoView();
    }
    place();
    var hh = $("#lwgPopH");
    if (hh) hh.focus({ preventScroll: true });
  }
  function firstVisible() {
    for (var i = 0; i < tour.steps.length; i++) if (findTarget(tour.steps[i][0])) return i;
    return 0;
  }
  function lastVisible() {
    for (var i = tour.steps.length - 1; i >= 0; i--) if (findTarget(tour.steps[i][0])) return i;
    return 0;
  }
  var placeTimer = null;
  function placeSoon() {
    if (placeTimer) return;
    placeTimer = setTimeout(function() {
      placeTimer = null;
      place();
    }, 30);
  }
  function place() {
    if (!tour || !tour.target) return;
    var vw = document.documentElement.clientWidth, vh = window.innerHeight, gap = 10;
    var r = tour.target.getBoundingClientRect();
    var pop = tour.pop, pw = pop.offsetWidth, ph = pop.offsetHeight;
    var top, left, band = null;
    var alignLeft = RTL ? r.right - pw : r.left;
    if (vh - r.bottom >= ph + gap * 2) {
      top = r.bottom + gap;
      left = alignLeft;
    } else if (r.top >= ph + gap * 2) {
      top = r.top - ph - gap;
      left = alignLeft;
    } else if (vw >= 900 && (RTL ? r.left : vw - r.right) >= pw + gap * 2) {
      top = Math.max(8, Math.min(r.top, vh - ph - 8));
      left = RTL ? r.left - pw - gap : r.right + gap;
    } else if (r.top + r.height / 2 < vh / 2) {
      band = "bottom";
      top = vh - ph - 8;
      left = alignLeft;
    } else {
      band = "top";
      top = 8;
      left = alignLeft;
    }
    left = Math.max(8, Math.min(left, vw - pw - 8));
    pop.style.top = Math.round(top) + "px";
    pop.style.left = Math.round(left) + "px";
    var ht = Math.max(r.top - 4, 2), hb = Math.min(r.bottom + 4, vh - 2), hl = Math.max(r.left - 4, 2), hr = Math.min(r.right + 4, vw - 2);
    if (band === "bottom") hb = Math.min(hb, top - gap);
    if (band === "top") ht = Math.max(ht, top + ph + gap);
    if (!band && left < hr && left + pw > hl && top < hb && top + ph > ht) {
      if (top >= r.bottom) ht = Math.min(ht, top - gap);
      else hb = Math.min(hb, top - gap);
    }
    var s = tour.hl.style;
    s.top = Math.round(ht) + "px";
    s.left = Math.round(hl) + "px";
    s.width = Math.max(0, Math.round(hr - hl)) + "px";
    s.height = Math.max(0, Math.round(hb - ht)) + "px";
  }
  function tourKey(e) {
    if (!tour) return;
    if (e.key === "Escape") {
      e.preventDefault();
      endTour();
      return;
    }
    var tag = e.target && e.target.tagName || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    var fwd = RTL ? "ArrowLeft" : "ArrowRight", bwd = RTL ? "ArrowRight" : "ArrowLeft";
    if (e.key === fwd) {
      e.preventDefault();
      e.stopPropagation();
      if (tour.i >= lastVisible()) {
        tourSeen("done");
        endTour();
      } else show(tour.i + 1, 1);
    } else if (e.key === bwd) {
      e.preventDefault();
      e.stopPropagation();
      if (tour.i > firstVisible()) show(tour.i - 1, -1);
    }
  }
  function endTour(silent) {
    if (!tour) return;
    var opener = tour.opener;
    tour.hl.remove();
    tour.pop.remove();
    document.removeEventListener("keydown", tourKey, true);
    window.removeEventListener("resize", place);
    window.removeEventListener("scroll", placeSoon, true);
    tour = null;
    if (!silent) {
      if (!tourSeen()) tourSeen("done");
      var pill = $("#lwgTourBtn");
      if (pill) pill.focus();
      else if (opener && opener.focus) {
        try {
          opener.focus();
        } catch (e) {
        }
      }
    }
  }
  function setupTourBar() {
    if (!TOURS[page]) return;
    var main = $("main");
    if (!main) return;
    var bar = $("#lwgTourBar") || el("div", { class: "lwg-tourbar", id: "lwgTourBar" });
    bar.innerHTML = '<button type="button" class="lwg-pill" id="lwgTourBtn"><span aria-hidden="true">?</span> ' + esc(T("tourBtn")) + "</button>";
    if (!tourSeen()) {
      bar.innerHTML += '<span class="lwg-offer" id="lwgOffer"><span>' + esc(T("tourOffer")) + '</span><button type="button" class="btn primary" id="lwgOfferYes">' + esc(T("tourStart")) + '</button><button type="button" class="btn" id="lwgOfferNo">' + esc(T("tourNo")) + "</button></span>";
    }
    var h1 = null;
    for (var i = 0; i < main.children.length; i++) if (main.children[i].tagName === "H1") {
      h1 = main.children[i];
      break;
    }
    if (!bar.parentNode) {
      if (h1) main.insertBefore(bar, h1.nextSibling);
      else main.insertBefore(bar, main.firstChild);
    }
    $("#lwgTourBtn").addEventListener("click", startTour);
    var y = $("#lwgOfferYes"), n = $("#lwgOfferNo");
    if (y) y.addEventListener("click", startTour);
    if (n) n.addEventListener("click", function() {
      tourSeen("no");
      var o = $("#lwgOffer");
      if (o) o.remove();
      $("#lwgTourBtn").focus();
    });
  }
  buildBar();
  applyTexts(document);
  if (page === "home") {
    var qp = location.search;
    if (/[?&]level=1/.test(qp)) pickingLevel = true;
    if (/[?&]steps=1/.test(qp) && LS) C.setHidden(LS, false);
    renderHome();
  }
  if (page === "calc") setupCalc();
  if (page === "practice") {
    practiceNotices();
    if (typeof A === "function") {
      try {
        onPracticeJournal(A().trades.length);
      } catch (e) {
      }
    }
  }
  if (page === "pro") setupPro();
  if (page === "teacher") setupTeacher();
  if (page === "learn") setupLearn();
  setupTourBar();
  reviewNotice();
  backupReminder();
  if (location.hash === "#my-data") setTimeout(openMyData, 0);
  window.addEventListener("hashchange", function() {
    if (location.hash === "#my-data") openMyData();
  });
  if (/[?&]tour=1/.test(location.search) && TOURS[page]) setTimeout(startTour, 300);
  window.LotwiseGuide = {
    version: VERSION,
    page,
    lang,
    applyTexts,
    onPracticeJournal,
    openSearch,
    openMyData,
    startTour,
    endTour,
    exportAll,
    importText,
    tours: TOURS
  };
})();
