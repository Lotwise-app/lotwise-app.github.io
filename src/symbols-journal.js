/* Lotwise v4.1.0 – journal: market suggestions from all pairs of all exchanges (favourites + recently used first) and
   the beginner risk warning for illiquid / newly listed pairs. The list loads only when the market field is used. */
(function () {
  "use strict";
  if (typeof document === "undefined") return;
  var inp = document.getElementById("market"), dl = document.getElementById("mktList"), warn = document.getElementById("marketWarn");
  var exSel = document.getElementById("exchange");
  if (!inp || !dl || typeof LotwiseSymbols === "undefined" || typeof LotwiseSymbolsUI === "undefined") return;
  var base = dl.innerHTML, store = null, loading = null, lang = (document.documentElement.lang || "en").slice(0, 2);
  function exId() { var v = (exSel && exSel.value || "").toLowerCase(); return LotwiseSymbols.EXCHANGES.indexOf(v) >= 0 ? v : ""; }
  function load() {
    if (!loading) loading = LotwiseSymbols.load().then(function (s) { store = s; return s; }, function () { loading = null; return null; });
    return loading;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function suggest() {
    if (!store) return;
    var q = inp.value.trim(), ex = exId(), seen = {}, opts = [];
    var mine = store.search("", { only: LotwiseSymbols.favourites().concat(LotwiseSymbols.recent()), minVol: 0, limit: 12 });
    var hits = q ? store.search(q, { ex: ex || null, minVol: 0, limit: 30 }) : [];
    mine.concat(hits).forEach(function (p) {
      if (seen[p.base]) return; seen[p.base] = 1;
      opts.push('<option value="' + esc(p.base) + '">' + esc(p.base + "/" + p.quote + " · " + p.exName + (p.name ? " · " + p.name : "")) + "</option>");
    });
    dl.innerHTML = opts.join("") + base;
    check();
  }
  function check() {
    if (!store || !warn) return;
    var b = inp.value.trim().toUpperCase().split(/[\/\s-]/)[0], ex = exId();
    var p = ex ? store.perp(ex, b) || store.search(b, { ex: ex, minVol: 0, limit: 1 }).filter(function (x) { return x.base === b; })[0] : null;
    var w = p ? LotwiseSymbols.warnings(p) : [];
    warn.textContent = w.length ? "⚠ " + LotwiseSymbolsUI.warnText(w, LotwiseSymbolsUI.L(lang)) : "";
    warn.hidden = !w.length;
  }
  inp.addEventListener("focus", function () { load().then(suggest); });
  var tm = null;
  inp.addEventListener("input", function () { clearTimeout(tm); tm = setTimeout(function () { load().then(suggest); }, 60); });
  inp.addEventListener("change", function () { load().then(check); });
  if (exSel) exSel.addEventListener("change", function () { if (store) check(); });
})();
