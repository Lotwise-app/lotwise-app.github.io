/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  if (typeof document === "undefined") return;
  var sec = document.getElementById("pairs");
  if (!sec || typeof LotwiseSymbolsUI === "undefined" || typeof LotwiseSymbols === "undefined") return;
  var lang = (document.documentElement.lang || "en").slice(0, 2), T = LotwiseSymbolsUI.L(lang);
  var HEAD = {
    en: "All tradable pairs & coin info",
    de: "Alle handelbaren Paare & Coin-Infos",
    tr: "T\xFCm i\u015Flem pariteleri ve coin bilgileri",
    ar: "\u0643\u0644 \u0627\u0644\u0623\u0632\u0648\u0627\u062C \u0627\u0644\u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u062F\u0627\u0648\u0644 \u0648\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0639\u0645\u0644\u0627\u062A",
    es: "Todos los pares negociables e informaci\xF3n de monedas",
    ru: "\u0412\u0441\u0435 \u0442\u043E\u0440\u0433\u043E\u0432\u044B\u0435 \u043F\u0430\u0440\u044B \u0438 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E \u043C\u043E\u043D\u0435\u0442\u0430\u0445",
    pt: "Todos os pares negoci\xE1veis e informa\xE7\xF5es das moedas"
  };
  document.getElementById("pairsHeading").textContent = HEAD[lang] || HEAD.en;
  var box = document.getElementById("pairsBox"), coin = document.getElementById("coinBox"), started = false;
  function q(k) {
    try {
      return new URLSearchParams(location.search).get(k);
    } catch (e) {
      return null;
    }
  }
  function show(p, store, focus) {
    var perp = store.perp(p.ex, p.base) || (store.exchangesFor(p.base).length ? store.perp(store.exchangesFor(p.base)[0], p.base) : null);
    LotwiseSymbolsUI.card(coin, p, store, {
      lang,
      tradeHref: perp ? "../trade/?from=markets&ex=" + encodeURIComponent(perp.ex) + "&sym=" + encodeURIComponent(perp.base) : null,
      calcHref: perp ? "../calculator/?ex=" + encodeURIComponent(perp.ex) + "&pair=" + encodeURIComponent(perp.base) : null
    });
    try {
      history.replaceState(null, "", location.pathname + "?pair=" + encodeURIComponent(p.key) + "#pairs");
    } catch (e) {
    }
    if (focus) {
      coin.setAttribute("tabindex", "-1");
      coin.focus({ preventScroll: true });
      coin.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }
  function start() {
    if (started) return;
    started = true;
    var pk = LotwiseSymbolsUI.picker(box, { lang, idPrefix: "mksym", onPick: function(p) {
      var st = LotwiseSymbols.current();
      if (st) show(p, st, true);
    } });
    pk.ready.then(function(st) {
      var key = q("pair");
      if (st && key && st.get(key)) show(st.get(key), st, false);
    });
  }
  if (q("pair") || location.hash === "#pairs" || !("IntersectionObserver" in window)) start();
  else {
    var io = new IntersectionObserver(function(es) {
      if (es.some(function(e) {
        return e.isIntersecting;
      })) {
        io.disconnect();
        start();
      }
    }, { rootMargin: "300px" });
    io.observe(sec);
  }
})();
