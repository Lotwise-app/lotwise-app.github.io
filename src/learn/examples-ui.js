/**
 * Lotwise v4.1.0 – current real examples in the browser.
 * - Lessons: "Current example this week" next to the checked standard picture (chapter slots + stage 10 pattern cards).
 * - "Pattern of the week" tile (home + learn overview) from data/examples/index.json – light, no detector code needed.
 * - Teacher: list of current examples, "Send as a task" fills the task form.
 * Data: data/examples/ (weekly GitHub job, same detectors). Fetch fails → honest "data currently unavailable".
 * Figures are drawn here in the page language from the stored candles (no image with foreign words).
 */
var LotwiseExamplesUI = (function (root) {
  "use strict";
  var BASE = "/data/examples/";
  var idxP = null, cache = {};
  var X = function () { return root.LotwiseExamples || null; };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function getJSON(u) { return fetch(u, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }); }
  function index() {
    if (!idxP) idxP = getJSON(BASE + "index.json").then(function (j) { return j && j.version === 1 && j.items && j.generatedAt ? j : null; /* generatedAt null = the job has not run yet */ }).catch(function () { idxP = null; return null; });
    return idxP;
  }
  function load(file) {
    if (!/^[a-z]+-[A-Za-z0-9]+\/\d{4}-\d{2}-\d{2}-(long|short|both)\.json$/.test(file)) return Promise.reject(new Error("bad file"));
    if (!cache[file]) cache[file] = getJSON(BASE + file).catch(function (e) { delete cache[file]; throw e; });
    return cache[file];
  }
  function fmtDate(ms, l) {
    try { return new Date(ms).toLocaleDateString(l === "pt" ? "pt-BR" : l, { year: "numeric", month: "2-digit", day: "2-digit" }); }
    catch (e) { return new Date(ms).toISOString().slice(0, 10); }
  }
  function t(l, k, v) { var x = X(); return x ? x.t(l, k, v) : k; }

  /** Placeholder for a lesson; filled after the page is built. */
  function slotHtml(keys, ch) { return '<section class="ex-slot" data-ex-keys="' + esc(keys.join(" ")) + '"' + (ch ? ' data-ex-ch="' + esc(ch) + '"' : "") + "></section>"; }
  function chapterHtml(ch) { var x = X(); var k = x && x.LESSONS[ch]; return k ? slotHtml(k, ch) : ""; }

  function exCard(ex, l, ch) {
    var x = X();
    var at = ex.w.t0 + ex.x.at * ex.w.tfMs;
    var h = '<figure class="ex-fig" data-ex-key="' + esc(ex.key) + '" data-ex-side="' + esc(ex.side) + '">';
    h += '<div class="ex-svg">' + x.figure(ex, l) + "</div>";
    h += '<figcaption><span class="ex-cap">' + esc(x.caption(ex, l)) + "</span>";
    h += '<span class="ex-meta">' + (ex.side === "both" ? "" : esc(t(l, "side", { side: t(l, ex.side) })) + " · ") + esc(t(l, "found", { date: fmtDate(at, l) })) +
      ' · <strong class="ex-res ex-' + esc(ex.x.result) + '">' + esc(x.resultText(ex.x, l)) + "</strong></span></figcaption>";
    h += '<p class="ex-act"><a class="btn" href="' + esc(x.replayHref(ex, ch)) + '">' + esc(t(l, "replay")) + "</a></p></figure>";
    return h;
  }

  /** Fill one slot: current examples (all results shown), archive, or the honest "no clear example". */
  function fill(el, l, ch) {
    var x = X();
    if (!el || !x || el.getAttribute("data-ex-done")) return Promise.resolve();
    el.setAttribute("data-ex-done", "1");
    var keys = (el.getAttribute("data-ex-keys") || "").split(/\s+/).filter(Boolean);
    ch = ch || el.getAttribute("data-ex-ch") || "";
    el.innerHTML = '<h3 class="ex-h">' + esc(t(l, "week")) + '</h3><p class="muted ex-load">' + esc(t(l, "loading")) + "</p>";
    return index().then(function (ix) {
      if (!ix) { el.innerHTML = '<h3 class="ex-h">' + esc(t(l, "week")) + '</h3><p class="muted ex-na">' + esc(t(l, "unavailable")) + "</p>"; return; }
      var cur = [], arch = [];
      keys.forEach(function (k) { var it = ix.items[k]; if (!it) return; it.current.forEach(function (c) { cur.push(c); }); it.archive.forEach(function (a) { arch.push(a); }); });
      var head = '<h3 class="ex-h">' + esc(t(l, "week")) + '</h3><p class="muted ex-upd">' + esc(t(l, "updated", { date: fmtDate(Date.parse(ix.generatedAt), l) })) + "</p>";
      if (!cur.length) {
        el.innerHTML = head + '<p class="ex-none">' + esc(t(l, "none")) + "</p>" + archiveHtml(arch, l);
        wireArchive(el, l, ch);
        return;
      }
      return Promise.all(cur.map(function (c) { return load(c.file).catch(function () { return null; }); })).then(function (exs) {
        var ok = exs.filter(Boolean);
        el.innerHTML = head + (ok.length ? '<div class="ex-grid">' + ok.map(function (e) { return exCard(e, l, ch); }).join("") + "</div>" : '<p class="muted ex-na">' + esc(t(l, "unavailable")) + "</p>") +
          '<p class="hint ex-note">' + esc(t(l, "note")) + "</p>" + archiveHtml(arch, l);
        wireArchive(el, l, ch);
      });
    });
  }
  function archiveHtml(arch, l) {
    if (!arch.length) return "";
    var x = X();
    arch = arch.slice().sort(function (a, b) { return Date.parse(b.found) - Date.parse(a.found); }).slice(0, 12);
    return '<details class="ex-arch"><summary>' + esc(t(l, "archive")) + " (" + arch.length + ")</summary><ul>" + arch.map(function (a) {
      return '<li><button type="button" class="linkish" data-ex-file="' + esc(a.file) + '">' + esc(fmtDate(a.at, l) + " · " + a.market + " · " + a.tf + " · " +
        (a.side === "both" ? "" : t(l, a.side) + " · ") + x.resultText(a, l)) + '</button><div class="ex-arch-fig"></div></li>';
    }).join("") + "</ul></details>";
  }
  function wireArchive(el, l, ch) {
    el.querySelectorAll("[data-ex-file]").forEach(function (b) {
      b.addEventListener("click", function () {
        var box = b.nextElementSibling;
        if (box.innerHTML) { box.innerHTML = ""; return; }
        load(b.getAttribute("data-ex-file")).then(function (ex) { box.innerHTML = exCard(ex, l, ch); }).catch(function () { box.textContent = t(l, "unavailable"); });
      });
    });
  }
  function fillAll(scope, l, ch) {
    var els = (scope || document).querySelectorAll(".ex-slot");
    // lazy: a slot is filled when it comes near the screen (phones load only what is read)
    if (typeof IntersectionObserver === "function" && !root.LW_EX_EAGER) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fill(e.target, l, ch); } }); }, { rootMargin: "600px 0px" });
      els.forEach(function (el) { io.observe(el); });
      return Promise.resolve();
    }
    var ps = []; els.forEach(function (el) { ps.push(fill(el, l, ch)); });
    return Promise.all(ps);
  }

  /** "Pattern of the week" tile: only the stored 7-language texts, no detector code (light on the home page). */
  var POTW_NA = { en: "Pattern of the week: data currently unavailable.", de: "Muster der Woche: Daten gerade nicht verfügbar.", tr: "Haftanın formasyonu: veriler şu anda kullanılamıyor.",
    ar: "نمط الأسبوع: البيانات غير متاحة حاليًا.", es: "Patrón de la semana: datos no disponibles ahora.", ru: "Паттерн недели: данные сейчас недоступны.", pt: "Padrão da semana: dados indisponíveis no momento." };
  // v4.2: the tile only shows an example from the last 7 days (and only from an index at most 9 days old);
  // otherwise it says so honestly, with the date of the last scan.
  var POTW_NONE = { en: "Pattern of the week: no clear example this week.", de: "Muster der Woche: Diese Woche kein klares Beispiel.",
    tr: "Haftanın formasyonu: bu hafta net bir örnek yok.", ar: "نمط الأسبوع: لا يوجد مثال واضح هذا الأسبوع.",
    es: "Patrón de la semana: esta semana no hay un ejemplo claro.", ru: "Паттерн недели: на этой неделе нет чёткого примера.",
    pt: "Padrão da semana: nenhum exemplo claro esta semana." };
  var POTW_ASOF = { en: "Last scan: {d}", de: "Letzter Scan: {d}", tr: "Son tarama: {d}", ar: "آخر فحص: {d}", es: "Último análisis: {d}", ru: "Последняя проверка: {d}", pt: "Última análise: {d}" };
  var WEEK = 7 * 864e5;
  function potwFresh(ix, now) {
    var f = ix && ix.featured, g = ix && Date.parse(ix.generatedAt);
    return !!(f && isFinite(f.at) && isFinite(g) && now - g <= 9 * 864e5 && g - f.at <= WEEK && now - f.at <= WEEK + 2 * 864e5);
  }
  function potw(el, l, nowMs) {
    if (!el) return Promise.resolve();
    var L = POTW_NA[l] ? l : "en";
    return index().then(function (ix) {
      var now = nowMs || Date.now();
      if (!ix) { el.innerHTML = '<p class="muted">' + esc(POTW_NA[L]) + "</p>"; el.hidden = false; return; }
      var asof = ""; try { asof = new Date(Date.parse(ix.generatedAt)).toLocaleDateString(L === "pt" ? "pt-BR" : L, { year: "numeric", month: "2-digit", day: "2-digit" }); } catch (e) { asof = String(ix.generatedAt).slice(0, 10); }
      var f = potwFresh(ix, now) ? ix.featured : null, tx = f && f.text && (f.text[L] || f.text.en);
      if (!tx) { el.innerHTML = '<p class="muted potw-none">' + esc(POTW_NONE[L]) + ' <span class="potw-asof">' + esc(POTW_ASOF[L].replace("{d}", asof)) + "</span></p>"; el.hidden = false; return; }
      var when; try { when = new Date(f.at).toLocaleString(L === "pt" ? "pt-BR" : L, { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }); } catch (e) { when = new Date(f.at).toISOString(); }
      var href = /^\/learn\/\d+\/(#[\w-]+)?$/.test(f.lesson) ? f.lesson : "/learn/";
      el.innerHTML = '<a class="potw-card" href="' + esc(href) + '"><span class="potw-k">' + esc(tx.potw) + '</span><strong class="potw-n">' + esc(tx.name) + "</strong>" +
        '<span class="potw-m">' + esc(f.market + " · " + f.exchange + " · " + f.tf + " · " + when) + "</span>" +
        '<span class="potw-r">' + esc((tx.side ? tx.side + " · " : "") + tx.result) + '</span><span class="potw-a muted">' + esc(tx.auto) + " · " + esc(POTW_ASOF[L].replace("{d}", asof)) + "</span></a>";
      el.hidden = false;
    });
  }

  /** Teacher: current examples → "Send as a task" fills the task form (market, timeframe, start 30 candles before the pattern, chapter). */
  function teacher(el, l, form) {
    var x = X();
    if (!el || !x) return Promise.resolve();
    return index().then(function (ix) {
      if (!ix) { el.innerHTML = '<p class="muted">' + esc(t(l, "unavailable")) + "</p>"; return; }
      var rows = [];
      Object.keys(ix.items).forEach(function (k) { ix.items[k].current.forEach(function (c) { rows.push({ key: k, c: c }); }); });
      rows.sort(function (a, b) { return b.c.at - a.c.at; });
      if (!rows.length) { el.innerHTML = '<p class="muted">' + esc(t(l, "none")) + "</p>"; return; }
      el.innerHTML = '<ul class="ex-tlist">' + rows.slice(0, 40).map(function (r, i) {
        return '<li><span>' + esc(x.name(r.key, l) + " · " + r.c.market + " · " + r.c.tf + " · " + fmtDate(r.c.at, l) + " · " + (r.c.side === "both" ? "" : t(l, r.c.side) + " · ") + x.resultText(r.c, l)) +
          '</span> <button type="button" class="btn" data-ex-i="' + i + '">' + esc(t(l, "send")) + "</button></li>";
      }).join("") + "</ul>";
      el.querySelectorAll("[data-ex-i]").forEach(function (b) {
        b.addEventListener("click", function () {
          var r = rows[+b.getAttribute("data-ex-i")];
          load(r.c.file).then(function (ex) {
            var les = x.lessonOf(r.key);
            form({ title: t(l, "open2", { name: x.name(r.key, l) }), sym: ex.sym, exId: ex.exId, tf: ex.tf, start: ex.w.t0, ch: les ? les.ch : "", n: Math.min(200, ex.w.p.length + 20) });
          }).catch(function () { b.disabled = true; });
        });
      });
    });
  }

  // the tile mounts itself where the page has <div id="potw">
  if (typeof document !== "undefined") {
    var boot = function () { var el = document.getElementById("potw"); if (el) potw(el, (document.documentElement.lang || "en").slice(0, 2)); };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  }

  return { BASE: BASE, index: index, load: load, slotHtml: slotHtml, chapterHtml: chapterHtml, fill: fill, fillAll: fillAll, potw: potw, potwFresh: potwFresh, teacher: teacher, exCard: exCard };
})(typeof window !== "undefined" ? window : globalThis);
if (typeof module !== "undefined" && module.exports) module.exports = LotwiseExamplesUI;
