/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var TOPICS = ["btc", "eth", "altcoins", "memecoins", "gold", "silver", "macro", "regulation", "exchanges"];
  function pageLang() {
    var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    if (lang.indexOf("pt") === 0) return "pt";
    lang = lang.slice(0, 2);
    return ["en", "de", "tr", "ar", "es", "ru", "pt"].indexOf(lang) >= 0 ? lang : "en";
  }
  function tNews(key) {
    var lang = pageLang();
    var dict = root.LOTWISE_NEWS_I18N && root.LOTWISE_NEWS_I18N[lang] || {};
    return dict[key] != null ? dict[key] : key;
  }
  function relTime(iso, nowMs) {
    if (!iso) return "";
    var t = Date.parse(iso);
    if (!Number.isFinite(t)) return "";
    var mins = Math.max(0, Math.floor(((nowMs || Date.now()) - t) / 6e4));
    if (mins < 1) return tNews("justNow");
    if (mins < 60) return tNews("minsAgo").replace("%s", String(mins));
    var hrs = Math.floor(mins / 60);
    if (hrs < 48) return tNews("hoursAgo").replace("%s", String(hrs));
    var days = Math.floor(hrs / 24);
    return tNews("daysAgo").replace("%s", String(days));
  }
  function isStale(fetchedAt, nowMs) {
    if (!fetchedAt) return true;
    var t = Date.parse(fetchedAt);
    if (!Number.isFinite(t)) return true;
    return (nowMs || Date.now()) - t > 2 * 60 * 60 * 1e3;
  }
  var MAX_AGE_MS = 14 * 24 * 60 * 60 * 1e3;
  function isFreshItem(it, nowMs) {
    if (!it) return false;
    if (!it.publishedAt) return true;
    var t = Date.parse(it.publishedAt);
    if (!Number.isFinite(t)) return true;
    return (nowMs || Date.now()) - t <= MAX_AGE_MS;
  }
  function isAcceptableWgcItem(it) {
    if (!it) return false;
    var link = String(it.link || "").toLowerCase();
    var title = String(it.title || "").trim();
    if (/\/invitations\//.test(link)) return false;
    if (/thanks?/.test(link.split("/").pop() || "")) return false;
    if (/^thank you\b/i.test(title)) return false;
    if (/^danke\b/i.test(title)) return false;
    return true;
  }
  function filterItems(items, opts) {
    opts = opts || {};
    var langs = opts.langs || [];
    var topic = opts.topic || "";
    var nowMs = opts.nowMs || Date.now();
    return (items || []).filter(function(it) {
      if (!isFreshItem(it, nowMs)) return false;
      if (it.sourceId === "world-gold-council" && !isAcceptableWgcItem(it)) return false;
      if (langs.length && langs.indexOf(it.lang) < 0) return false;
      if (topic && (!it.topics || it.topics.indexOf(topic) < 0)) return false;
      return true;
    });
  }
  function topicsForMarket(marketId) {
    var id = String(marketId || "").toUpperCase();
    if (id === "BTC") return ["btc"];
    if (id === "ETH") return ["eth"];
    if (id === "XAU") return ["gold"];
    if (id === "XAG") return ["silver"];
    return [];
  }
  function itemMatchesMarket(item, marketId) {
    var topics = item && item.topics || [];
    var id = String(marketId || "").toUpperCase();
    if (id === "XAU") return topics.indexOf("gold") >= 0;
    if (id === "XAG") return topics.indexOf("silver") >= 0;
    var want = topicsForMarket(id);
    for (var j = 0; j < want.length; j++) {
      if (topics.indexOf(want[j]) >= 0) return true;
    }
    return false;
  }
  function headlinesForMarket(items, marketId, limit, opts) {
    opts = opts || {};
    var langs = opts.langs || null;
    var nowMs = opts.nowMs || Date.now();
    var scored = (items || []).filter(function(it) {
      if (!isFreshItem(it, nowMs)) return false;
      if (it.sourceId === "world-gold-council" && !isAcceptableWgcItem(it)) return false;
      if (!it.topics || !it.topics.length) return false;
      if (langs && langs.length && langs.indexOf(it.lang) < 0) return false;
      return itemMatchesMarket(it, marketId);
    });
    return scored.slice(0, limit || 3);
  }
  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function safeUrl(u) {
    var s = String(u || "").trim();
    if (!/^https?:\/\/[^\s"'<>]+$/i.test(s)) return "";
    try {
      return /^https?:$/.test(new URL(s).protocol) ? s : "";
    } catch (e) {
      return "";
    }
  }
  function linkHtml(it) {
    var href = safeUrl(it.link);
    if (!href) return "<span>" + esc(it.title) + "</span>";
    return '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(it.title) + "</a>";
  }
  var ITEM_OLD_MS = 24 * 60 * 60 * 1e3;
  function isOldItem(it, nowMs) {
    var t = it && it.publishedAt ? Date.parse(it.publishedAt) : NaN;
    return Number.isFinite(t) && (nowMs || Date.now()) - t > ITEM_OLD_MS;
  }
  function absTime(iso) {
    var t = Date.parse(iso || "");
    if (!Number.isFinite(t)) return "";
    var lang = pageLang();
    try {
      return new Date(t).toLocaleString(lang === "pt" ? "pt-BR" : lang, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return new Date(t).toISOString().slice(0, 16).replace("T", " ");
    }
  }
  function stT(key, vars) {
    var ST = root.LotwiseState;
    return ST ? ST.t(key, vars) : "";
  }
  var EXT_ICON = '<svg class="lw-ext" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function itemHtml(it, nowMs, opts) {
    opts = opts || {};
    var old = isOldItem(it, nowMs);
    var rel = relTime(it.publishedAt, nowMs);
    var abs = absTime(it.publishedAt);
    var label = esc(it.title) + " \u2013 " + esc(stT("openOriginal", { src: it.source || "" }));
    var topics = opts.topics === false ? "" : (it.topics || []).map(function(tp) {
      return '<span class="ntag">' + esc(tNews("topic_" + tp) || tp) + "</span>";
    }).join(" ");
    return '<li class="ncard' + (old ? " is-old" : "") + '" data-old="' + (old ? "1" : "0") + '"><div class="nhead"><span class="nsrc">' + esc(it.source) + "</span>" + (old ? '<span class="lw-stale-badge nold">' + esc(stT("olderThan24") || "> 24 h") + "</span>" : "") + "</div>" + (safeUrl(it.link) ? '<a class="ntitle" href="' + esc(safeUrl(it.link)) + '" target="_blank" rel="noopener noreferrer" aria-label="' + label + '">' + esc(it.title) + EXT_ICON + "</a>" : '<span class="ntitle">' + esc(it.title) + "</span>") + '<div class="meta">' + (rel ? '<time datetime="' + esc(it.publishedAt) + '" title="' + esc(stT("published", { time: abs })) + '">' + esc(rel) + (abs ? " \xB7 " + esc(abs) : "") + "</time>" : "") + (topics ? " " + topics : "") + "</div></li>";
  }
  function renderList(el, items, nowMs) {
    if (!el) return;
    if (!items.length) {
      el.innerHTML = '<p class="muted">' + esc(tNews("empty")) + "</p>";
      return;
    }
    el.innerHTML = '<ul class="news-list">' + items.map(function(it) {
      return itemHtml(it, nowMs);
    }).join("") + "</ul>";
  }
  async function loadNews() {
    var ST = root.LotwiseState;
    var res = ST ? await ST.fetchTimeout("/staging/data/news.json", { cache: "no-store" }, 1e4) : await fetch("/staging/data/news.json", { cache: "no-store" });
    if (!res.ok) throw new Error("news fetch " + res.status);
    return res.json();
  }
  async function bootPage() {
    var listEl = document.getElementById("newsList");
    var staleEl = document.getElementById("newsStale");
    var errEl = document.getElementById("newsErr");
    if (!listEl) return;
    var lang = pageLang();
    var topicSel = document.getElementById("newsTopic");
    var langSel = document.getElementById("newsLangFilter");
    var payload = null;
    var ST = root.LotwiseState;
    if (errEl) errEl.hidden = true;
    if (ST) listEl.innerHTML = ST.loadingHtml(tNews("loading"));
    try {
      payload = await loadNews();
    } catch (e) {
      if (ST) {
        ST.show(listEl, "error", { onRetry: bootPage });
      } else {
        if (errEl) {
          errEl.hidden = false;
          errEl.textContent = tNews("loadFail");
        }
        listEl.innerHTML = "";
      }
      return;
    }
    if (staleEl) {
      var old = isStale(payload.fetchedAt);
      staleEl.hidden = !old;
      var ts = Date.parse(payload.fetchedAt);
      if (old && ST && isFinite(ts)) staleEl.textContent = tNews("stale") + " \xB7 " + ST.t("stale", { time: ST.fmtTime(ts) });
    }
    function refresh() {
      var topic = topicSel ? topicSel.value : "";
      var langs = [];
      if (langSel) {
        var v = langSel.value;
        if (v === "page_en") langs = [lang, "en"].filter(function(x, i, a) {
          return a.indexOf(x) === i;
        });
        else if (v === "all") langs = [];
        else langs = [v];
      } else {
        langs = [lang, "en"].filter(function(x, i, a) {
          return a.indexOf(x) === i;
        });
      }
      var items = filterItems(payload.items || [], { langs, topic });
      renderList(listEl, items, Date.now());
    }
    if (topicSel) topicSel.onchange = refresh;
    if (langSel) langSel.onchange = refresh;
    refresh();
  }
  root.LotwiseNews = {
    TOPICS,
    pageLang,
    relTime,
    isStale,
    isFreshItem,
    isAcceptableWgcItem,
    filterItems,
    topicsForMarket,
    itemMatchesMarket,
    headlinesForMarket,
    loadNews,
    tNews,
    esc,
    isOldItem,
    absTime,
    itemHtml,
    EXT_ICON,
    safeUrl,
    linkHtml,
    bootPage
  };
  if (document.getElementById("newsList")) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootPage);
    else bootPage();
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
