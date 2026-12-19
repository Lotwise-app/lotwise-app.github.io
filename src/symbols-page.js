/* Lotwise v4.3.0 – "All tradable pairs & coin info" on the markets page. Loads the pair list only when the section
   comes into view (or is linked with #pairs / ?pair=). No candles are loaded here. */
(function () {
  "use strict";
  if (typeof document === "undefined") return;
  var sec = document.getElementById("pairs");
  if (!sec || typeof LotwiseSymbolsUI === "undefined" || typeof LotwiseSymbols === "undefined") return;
  var lang = (document.documentElement.lang || "en").slice(0, 2), T = LotwiseSymbolsUI.L(lang);
  var HEAD = { en: "All tradable pairs & coin info", de: "Alle handelbaren Paare & Coin-Infos", tr: "Tüm işlem pariteleri ve coin bilgileri",
    ar: "كل الأزواج القابلة للتداول ومعلومات العملات", es: "Todos los pares negociables e información de monedas", ru: "Все торговые пары и информация о монетах",
    pt: "Todos os pares negociáveis e informações das moedas" };
  document.getElementById("pairsHeading").textContent = HEAD[lang] || HEAD.en;
  var box = document.getElementById("pairsBox"), coin = document.getElementById("coinBox"), started = false;
  function q(k) { try { return new URLSearchParams(location.search).get(k); } catch (e) { return null; } }
  function show(p, store, focus) {
    var perp = store.perp(p.ex, p.base) || (store.exchangesFor(p.base).length ? store.perp(store.exchangesFor(p.base)[0], p.base) : null);
    LotwiseSymbolsUI.card(coin, p, store, {
      lang: lang,
      tradeHref: perp ? "../trade/?from=markets&ex=" + encodeURIComponent(perp.ex) + "&sym=" + encodeURIComponent(perp.base) : null,
      calcHref: perp ? "../calculator/?ex=" + encodeURIComponent(perp.ex) + "&pair=" + encodeURIComponent(perp.base) : null
    });
    try { history.replaceState(null, "", location.pathname + "?pair=" + encodeURIComponent(p.key) + "#pairs"); } catch (e) {}
    if (focus) { coin.setAttribute("tabindex", "-1"); coin.focus({ preventScroll: true }); coin.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
  }
  function start() {
    if (started) return; started = true;
    var pk = LotwiseSymbolsUI.picker(box, { lang: lang, idPrefix: "mksym", onPick: function (p) { var st = LotwiseSymbols.current(); if (st) show(p, st, true); } });
    pk.ready.then(function (st) {
      var key = q("pair");
      if (st && key && st.get(key)) show(st.get(key), st, false);
    });
  }
  if (q("pair") || location.hash === "#pairs" || !("IntersectionObserver" in window)) start();
  else {
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); start(); } }, { rootMargin: "300px" });
    io.observe(sec);
  }
})();
