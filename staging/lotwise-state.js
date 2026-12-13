/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var T = {
    en: {
      loading: "Loading data\u2026",
      down: "Data currently unavailable \u2013 {src} is not responding.",
      downAny: "Data currently unavailable \u2013 the data source is not responding.",
      offline: "You seem to be offline. Check your internet connection.",
      retry: "Try again",
      stale: "Last update {time} \u2013 data may be outdated.",
      updated: "Updated {time}",
      source: "Source: {src}",
      staleBadge: "Possibly outdated",
      noNewPrice: "No new price since {time} \u2013 the market may be closed or the source paused.",
      unavailable: "Unavailable",
      refNote: "Reference price, not your broker's feed.",
      refKraken: "Kraken spot rate.",
      refHl: "Perpetual-contract price on Hyperliquid (market \u201Cxyz\u201D). It tracks the underlying closely but is not an official index quote.",
      openOriginal: "Open the original article on {src} (new tab)",
      olderThan24: "Older than 24 h",
      published: "Published {time}"
    },
    de: {
      loading: "Daten werden geladen\u2026",
      down: "Daten gerade nicht verf\xFCgbar \u2013 {src} antwortet nicht.",
      downAny: "Daten gerade nicht verf\xFCgbar \u2013 die Datenquelle antwortet nicht.",
      offline: "Du scheinst offline zu sein. Pr\xFCfe deine Internetverbindung.",
      retry: "Erneut versuchen",
      stale: "Letzte Aktualisierung {time} \u2013 Daten k\xF6nnen veraltet sein.",
      updated: "Aktualisiert {time}",
      source: "Quelle: {src}",
      staleBadge: "Evtl. veraltet",
      noNewPrice: "Kein neuer Preis seit {time} \u2013 der Markt ist evtl. geschlossen oder die Quelle pausiert.",
      unavailable: "Nicht verf\xFCgbar",
      refNote: "Referenzpreis, nicht der Kurs deines Brokers.",
      refKraken: "Kraken-Spotkurs.",
      refHl: "Preis eines Perpetual-Kontrakts auf Hyperliquid (Markt \u201Exyz\u201C). Er folgt dem Basiswert eng, ist aber kein offizieller Indexkurs.",
      openOriginal: "Originalartikel bei {src} \xF6ffnen (neuer Tab)",
      olderThan24: "\xC4lter als 24 Std.",
      published: "Ver\xF6ffentlicht {time}"
    },
    tr: {
      loading: "Veriler y\xFCkleniyor\u2026",
      down: "Veriler \u015Fu anda kullan\u0131lam\u0131yor \u2013 {src} yan\u0131t vermiyor.",
      downAny: "Veriler \u015Fu anda kullan\u0131lam\u0131yor \u2013 veri kayna\u011F\u0131 yan\u0131t vermiyor.",
      offline: "\xC7evrimd\u0131\u015F\u0131 g\xF6r\xFCn\xFCyorsun. \u0130nternet ba\u011Flant\u0131n\u0131 kontrol et.",
      retry: "Tekrar dene",
      stale: "Son g\xFCncelleme {time} \u2013 veriler g\xFCncel olmayabilir.",
      updated: "G\xFCncellendi {time}",
      source: "Kaynak: {src}",
      staleBadge: "G\xFCncel olmayabilir",
      noNewPrice: "{time} saatinden beri yeni fiyat yok \u2013 piyasa kapal\u0131 olabilir veya kaynak duraklam\u0131\u015F olabilir.",
      unavailable: "Kullan\u0131lam\u0131yor",
      refNote: "Referans fiyat, broker'\u0131n\u0131n fiyat ak\u0131\u015F\u0131 de\u011Fil.",
      refKraken: "Kraken spot kuru.",
      refHl: "Hyperliquid'de (\u201Cxyz\u201D piyasas\u0131) bir perpetual kontrat fiyat\u0131. Dayanak varl\u0131\u011F\u0131 yak\u0131ndan izler ama resmi endeks fiyat\u0131 de\u011Fildir.",
      openOriginal: "Orijinal haberi {src} sitesinde a\xE7 (yeni sekme)",
      olderThan24: "24 saatten eski",
      published: "Yay\u0131nland\u0131 {time}"
    },
    ar: {
      loading: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A\u2026",
      down: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u064B\u0627 \u2013 {src} \u0644\u0627 \u064A\u0633\u062A\u062C\u064A\u0628.",
      downAny: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u064B\u0627 \u2013 \u0645\u0635\u062F\u0631 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0644\u0627 \u064A\u0633\u062A\u062C\u064A\u0628.",
      offline: "\u064A\u0628\u062F\u0648 \u0623\u0646\u0643 \u063A\u064A\u0631 \u0645\u062A\u0635\u0644. \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0627\u062A\u0635\u0627\u0644\u0643 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A.",
      retry: "\u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",
      stale: "\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B {time} \u2013 \u0642\u062F \u062A\u0643\u0648\u0646 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0642\u062F\u064A\u0645\u0629.",
      updated: "\u062A\u0645 \u0627\u0644\u062A\u062D\u062F\u064A\u062B {time}",
      source: "\u0627\u0644\u0645\u0635\u062F\u0631: {src}",
      staleBadge: "\u0642\u062F \u062A\u0643\u0648\u0646 \u0642\u062F\u064A\u0645\u0629",
      noNewPrice: "\u0644\u0627 \u0633\u0639\u0631 \u062C\u062F\u064A\u062F \u0645\u0646\u0630 {time} \u2013 \u0642\u062F \u064A\u0643\u0648\u0646 \u0627\u0644\u0633\u0648\u0642 \u0645\u063A\u0644\u0642\u064B\u0627 \u0623\u0648 \u0627\u0644\u0645\u0635\u062F\u0631 \u0645\u062A\u0648\u0642\u0641\u064B\u0627 \u0645\u0624\u0642\u062A\u064B\u0627.",
      unavailable: "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D",
      refNote: "\u0633\u0639\u0631 \u0645\u0631\u062C\u0639\u064A\u060C \u0648\u0644\u064A\u0633 \u0633\u0639\u0631 \u0627\u0644\u0648\u0633\u064A\u0637 \u0627\u0644\u062E\u0627\u0635 \u0628\u0643.",
      refKraken: "\u0633\u0639\u0631 Kraken \u0627\u0644\u0641\u0648\u0631\u064A.",
      refHl: "\u0633\u0639\u0631 \u0639\u0642\u062F \u062F\u0627\u0626\u0645 (Perpetual) \u0639\u0644\u0649 Hyperliquid (\u0633\u0648\u0642 \u201Cxyz\u201D). \u064A\u062A\u0628\u0639 \u0627\u0644\u0623\u0635\u0644 \u0627\u0644\u0623\u0633\u0627\u0633\u064A \u0639\u0646 \u0642\u0631\u0628 \u0644\u0643\u0646\u0647 \u0644\u064A\u0633 \u0633\u0639\u0631 \u0645\u0624\u0634\u0631 \u0631\u0633\u0645\u064A\u064B\u0627.",
      openOriginal: "\u0627\u0641\u062A\u062D \u0627\u0644\u0645\u0642\u0627\u0644 \u0627\u0644\u0623\u0635\u0644\u064A \u0639\u0644\u0649 {src} (\u0639\u0644\u0627\u0645\u0629 \u062A\u0628\u0648\u064A\u0628 \u062C\u062F\u064A\u062F\u0629)",
      olderThan24: "\u0623\u0642\u062F\u0645 \u0645\u0646 24 \u0633\u0627\u0639\u0629",
      published: "\u0646\u064F\u0634\u0631 {time}"
    },
    es: {
      loading: "Cargando datos\u2026",
      down: "Datos no disponibles ahora \u2013 {src} no responde.",
      downAny: "Datos no disponibles ahora \u2013 la fuente de datos no responde.",
      offline: "Parece que no tienes conexi\xF3n. Revisa tu internet.",
      retry: "Reintentar",
      stale: "\xDAltima actualizaci\xF3n {time} \u2013 los datos pueden estar desactualizados.",
      updated: "Actualizado {time}",
      source: "Fuente: {src}",
      staleBadge: "Posiblemente desactualizado",
      noNewPrice: "Sin precio nuevo desde {time}: el mercado puede estar cerrado o la fuente en pausa.",
      unavailable: "No disponible",
      refNote: "Precio de referencia, no la cotizaci\xF3n de tu br\xF3ker.",
      refKraken: "Tipo spot de Kraken.",
      refHl: "Precio de un contrato perpetuo en Hyperliquid (mercado \xABxyz\xBB). Sigue de cerca al subyacente, pero no es una cotizaci\xF3n oficial del \xEDndice.",
      openOriginal: "Abrir el art\xEDculo original en {src} (pesta\xF1a nueva)",
      olderThan24: "M\xE1s de 24 h",
      published: "Publicado {time}"
    },
    ru: {
      loading: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0434\u0430\u043D\u043D\u044B\u0445\u2026",
      down: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u2013 {src} \u043D\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442.",
      downAny: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u2013 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0434\u0430\u043D\u043D\u044B\u0445 \u043D\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442.",
      offline: "\u041F\u043E\u0445\u043E\u0436\u0435, \u0432\u044B \u043E\u0444\u043B\u0430\u0439\u043D. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0443.",
      retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
      stale: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 {time} \u2013 \u0434\u0430\u043D\u043D\u044B\u0435 \u043C\u043E\u0433\u0443\u0442 \u0431\u044B\u0442\u044C \u0443\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0438\u043C\u0438.",
      updated: "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E {time}",
      source: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: {src}",
      staleBadge: "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u043E",
      noNewPrice: "\u041D\u0435\u0442 \u043D\u043E\u0432\u043E\u0439 \u0446\u0435\u043D\u044B \u0441 {time} \u2013 \u0440\u044B\u043D\u043E\u043A \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0437\u0430\u043A\u0440\u044B\u0442 \u0438\u043B\u0438 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u043D\u0430 \u043F\u0430\u0443\u0437\u0435.",
      unavailable: "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
      refNote: "\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0430\u044F \u0446\u0435\u043D\u0430, \u0430 \u043D\u0435 \u043A\u043E\u0442\u0438\u0440\u043E\u0432\u043A\u0430 \u0432\u0430\u0448\u0435\u0433\u043E \u0431\u0440\u043E\u043A\u0435\u0440\u0430.",
      refKraken: "\u0421\u043F\u043E\u0442-\u043A\u0443\u0440\u0441 Kraken.",
      refHl: "\u0426\u0435\u043D\u0430 \u0431\u0435\u0441\u0441\u0440\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430 (perpetual) \u043D\u0430 Hyperliquid (\u0440\u044B\u043D\u043E\u043A \xABxyz\xBB). \u041E\u043D\u0430 \u0431\u043B\u0438\u0437\u043A\u043E \u0441\u043B\u0435\u0434\u0443\u0435\u0442 \u0437\u0430 \u0431\u0430\u0437\u043E\u0432\u044B\u043C \u0430\u043A\u0442\u0438\u0432\u043E\u043C, \u043D\u043E \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u0442\u0438\u0440\u043E\u0432\u043A\u043E\u0439 \u0438\u043D\u0434\u0435\u043A\u0441\u0430.",
      openOriginal: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B \u0441\u0442\u0430\u0442\u044C\u0438 \u043D\u0430 {src} (\u043D\u043E\u0432\u0430\u044F \u0432\u043A\u043B\u0430\u0434\u043A\u0430)",
      olderThan24: "\u0421\u0442\u0430\u0440\u0448\u0435 24 \u0447",
      published: "\u041E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043E {time}"
    },
    pt: {
      loading: "Carregando dados\u2026",
      down: "Dados indispon\xEDveis no momento \u2013 {src} n\xE3o responde.",
      downAny: "Dados indispon\xEDveis no momento \u2013 a fonte de dados n\xE3o responde.",
      offline: "Parece que voc\xEA est\xE1 offline. Verifique sua conex\xE3o.",
      retry: "Tentar novamente",
      stale: "\xDAltima atualiza\xE7\xE3o {time} \u2013 os dados podem estar desatualizados.",
      updated: "Atualizado {time}",
      source: "Fonte: {src}",
      staleBadge: "Possivelmente desatualizado",
      noNewPrice: "Nenhum pre\xE7o novo desde {time} \u2013 o mercado pode estar fechado ou a fonte pausada.",
      unavailable: "Indispon\xEDvel",
      refNote: "Pre\xE7o de refer\xEAncia, n\xE3o a cota\xE7\xE3o da sua corretora.",
      refKraken: "Cota\xE7\xE3o spot da Kraken.",
      refHl: "Pre\xE7o de um contrato perp\xE9tuo na Hyperliquid (mercado \u201Cxyz\u201D). Acompanha de perto o ativo subjacente, mas n\xE3o \xE9 uma cota\xE7\xE3o oficial do \xEDndice.",
      openOriginal: "Abrir o artigo original em {src} (nova aba)",
      olderThan24: "Mais de 24 h",
      published: "Publicado {time}"
    }
  };
  var TIMEOUT_MS = 1e4;
  function lang() {
    var l = (root.document && document.documentElement.getAttribute("lang") || "en").toLowerCase().slice(0, 2);
    return T[l] ? l : "en";
  }
  function t(key, vars) {
    var s = (T[lang()] || T.en)[key] || T.en[key] || key;
    if (vars) Object.keys(vars).forEach(function(k) {
      s = s.split("{" + k + "}").join(vars[k]);
    });
    return s;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtTime(ms) {
    var d = new Date(ms);
    try {
      var sameDay = (/* @__PURE__ */ new Date()).toDateString() === d.toDateString();
      var o = sameDay ? { hour: "2-digit", minute: "2-digit" } : { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" };
      return d.toLocaleString(lang() === "ar" ? "ar" : lang(), o);
    } catch (e) {
      return d.toISOString().slice(0, 16).replace("T", " ");
    }
  }
  function isOffline() {
    return !!(root.navigator && root.navigator.onLine === false);
  }
  function loadingHtml(text) {
    return '<div class="lw-state lw-state-loading" role="status" aria-live="polite" data-lw-state="loading"><span class="lw-spin" aria-hidden="true"></span><span>' + esc(text || t("loading")) + "</span></div>";
  }
  function errorHtml(opts) {
    opts = opts || {};
    var msg = opts.message || (isOffline() ? t("offline") : opts.source ? t("down", { src: opts.source }) : t("downAny"));
    return '<div class="lw-state lw-state-error" role="alert" data-lw-state="error"><span class="lw-state-msg">' + esc(msg) + "</span>" + (opts.retry === false ? "" : '<button type="button" class="lw-btn lw-btn-secondary lw-btn-sm" data-lw-retry>' + esc(t("retry")) + "</button>") + "</div>";
  }
  function metaHtml(opts) {
    opts = opts || {};
    var at = opts.updated || Date.now();
    return '<p class="lw-meta" data-lw-meta data-updated="' + at + '">' + (opts.source ? '<span class="lw-meta-src">' + esc(t("source", { src: opts.source })) + "</span>" : "") + '<span class="lw-meta-upd">' + esc(t("updated", { time: fmtTime(at) })) + '</span><span class="lw-stale-badge" data-lw-stale hidden>' + esc(t("staleBadge")) + "</span></p>";
  }
  function staleHtml(ms) {
    return '<div class="lw-state lw-state-stale" role="status" data-lw-state="stale"><span>' + esc(t("stale", { time: fmtTime(ms) })) + "</span></div>";
  }
  function show(el, state, opts) {
    if (!el) return;
    opts = opts || {};
    if (state === "loading") el.innerHTML = loadingHtml(opts.text);
    else if (state === "error") el.innerHTML = errorHtml(opts);
    else if (state === "stale") el.innerHTML = staleHtml(opts.time);
    else el.innerHTML = "";
    var btn = el.querySelector("[data-lw-retry]");
    if (btn && typeof opts.onRetry === "function") {
      btn.addEventListener("click", function() {
        opts.onRetry();
      });
    }
  }
  function withTimeout(promise, ms) {
    var timer = null;
    var guard = new Promise(function(_, reject) {
      timer = setTimeout(function() {
        reject(new Error("TIMEOUT"));
      }, ms || TIMEOUT_MS);
    });
    return Promise.race([promise, guard]).then(
      function(v) {
        clearTimeout(timer);
        return v;
      },
      function(e) {
        clearTimeout(timer);
        throw e;
      }
    );
  }
  function fetchTimeout(url, opts, ms) {
    opts = opts || {};
    var ctrl = null;
    try {
      if (typeof AbortController !== "undefined") ctrl = new AbortController();
    } catch (e) {
      ctrl = null;
    }
    var o = {};
    Object.keys(opts).forEach(function(k) {
      o[k] = opts[k];
    });
    if (ctrl) o.signal = ctrl.signal;
    var timer = setTimeout(function() {
      if (ctrl) ctrl.abort();
    }, ms || TIMEOUT_MS);
    return withTimeout(fetch(url, o), (ms || TIMEOUT_MS) + 50).then(
      function(r) {
        clearTimeout(timer);
        return r;
      },
      function(e) {
        clearTimeout(timer);
        throw e;
      }
    );
  }
  root.LotwiseState = {
    T,
    TIMEOUT_MS,
    t,
    fmtTime,
    loadingHtml,
    errorHtml,
    staleHtml,
    metaHtml,
    esc,
    show,
    withTimeout,
    fetchTimeout
  };
})(typeof window !== "undefined" ? window : this);
