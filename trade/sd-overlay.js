/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  if (typeof chart === "undefined" || typeof LearnMath === "undefined" || !LearnMath.sdPlanOrder) return;
  var cv = chart.cv || document.getElementById("chart");
  var wrap = cv && cv.parentNode;
  if (!cv || !wrap) return;
  var TX = {
    en: {
      demand: "Demand zone",
      supply: "Supply zone",
      time: "Base from",
      prox: "Proximal (entry edge)",
      dist: "Distal (far edge)",
      status: "Status",
      fresh: "fresh \u2013 not tested yet",
      tested: "tested {n}\xD7",
      plan: "Plan",
      close: "Close",
      planned: "Plan loaded: {side} limit {entry}, stop {stop} (distal \xB1 buffer {buf}). Check the values, then place the practice order yourself.",
      note: "Learning aid, not a signal."
    },
    de: {
      demand: "Nachfragezone",
      supply: "Angebotszone",
      time: "Basis ab",
      prox: "Proximal (Einstiegskante)",
      dist: "Distal (ferne Kante)",
      status: "Status",
      fresh: "frisch \u2013 noch nicht getestet",
      tested: "{n}\xD7 getestet",
      plan: "Planen",
      close: "Schlie\xDFen",
      planned: "Plan \xFCbernommen: {side} Limit {entry}, Stop {stop} (distal \xB1 Puffer {buf}). Pr\xFCfe die Werte und gib die \xDCbungsorder selbst auf.",
      note: "Lernhilfe, kein Signal."
    },
    tr: {
      demand: "Talep b\xF6lgesi",
      supply: "Arz b\xF6lgesi",
      time: "Taban ba\u015Flang\u0131c\u0131",
      prox: "Proksimal (giri\u015F kenar\u0131)",
      dist: "Distal (uzak kenar)",
      status: "Durum",
      fresh: "taze \u2013 hen\xFCz test edilmedi",
      tested: "{n}\xD7 test edildi",
      plan: "Planla",
      close: "Kapat",
      planned: "Plan aktar\u0131ld\u0131: {side} limit {entry}, stop {stop} (distal \xB1 tampon {buf}). De\u011Ferleri kontrol et, pratik emri kendin ver.",
      note: "\xD6\u011Frenme arac\u0131, sinyal de\u011Fil."
    },
    ar: {
      demand: "\u0645\u0646\u0637\u0642\u0629 \u0637\u0644\u0628",
      supply: "\u0645\u0646\u0637\u0642\u0629 \u0639\u0631\u0636",
      time: "\u0627\u0644\u0642\u0627\u0639\u062F\u0629 \u0645\u0646\u0630",
      prox: "\u0627\u0644\u0642\u0631\u064A\u0628\u0629 (\u062D\u0627\u0641\u0629 \u0627\u0644\u062F\u062E\u0648\u0644)",
      dist: "\u0627\u0644\u0628\u0639\u064A\u062F\u0629 (\u0627\u0644\u062D\u0627\u0641\u0629 \u0627\u0644\u0623\u062E\u0631\u0649)",
      status: "\u0627\u0644\u062D\u0627\u0644\u0629",
      fresh: "\u062C\u062F\u064A\u062F\u0629 \u2013 \u0644\u0645 \u062A\u064F\u062E\u062A\u0628\u0631 \u0628\u0639\u062F",
      tested: "\u0645\u064F\u062E\u062A\u0628\u0631\u0629 {n} \u0645\u0631\u0629",
      plan: "\u062E\u0637\u0651\u0637",
      close: "\u0625\u063A\u0644\u0627\u0642",
      planned: "\u062A\u0645 \u0646\u0642\u0644 \u0627\u0644\u062E\u0637\u0629: {side} Limit {entry}\u060C \u0648\u0642\u0641 {stop} (\u0627\u0644\u0628\u0639\u064A\u062F\u0629 \xB1 \u0647\u0627\u0645\u0634 {buf}). \u0631\u0627\u062C\u0639 \u0627\u0644\u0642\u064A\u0645 \u062B\u0645 \u0636\u0639 \u0627\u0644\u0623\u0645\u0631 \u0627\u0644\u062A\u062F\u0631\u064A\u0628\u064A \u0628\u0646\u0641\u0633\u0643.",
      note: "\u0623\u062F\u0627\u0629 \u062A\u0639\u0644\u0651\u0645 \u0648\u0644\u064A\u0633\u062A \u0625\u0634\u0627\u0631\u0629."
    },
    es: {
      demand: "Zona de demanda",
      supply: "Zona de oferta",
      time: "Base desde",
      prox: "Proximal (borde de entrada)",
      dist: "Distal (borde lejano)",
      status: "Estado",
      fresh: "fresca \u2013 a\xFAn sin probar",
      tested: "probada {n}\xD7",
      plan: "Planificar",
      close: "Cerrar",
      planned: "Plan cargado: {side} l\xEDmite {entry}, stop {stop} (distal \xB1 margen {buf}). Revisa los valores y env\xEDa t\xFA la orden de pr\xE1ctica.",
      note: "Ayuda para aprender, no una se\xF1al."
    },
    ru: {
      demand: "\u0417\u043E\u043D\u0430 \u0441\u043F\u0440\u043E\u0441\u0430",
      supply: "\u0417\u043E\u043D\u0430 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F",
      time: "\u0411\u0430\u0437\u0430 \u0441",
      prox: "\u0411\u043B\u0438\u0436\u043D\u044F\u044F (\u0433\u0440\u0430\u043D\u0438\u0446\u0430 \u0432\u0445\u043E\u0434\u0430)",
      dist: "\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0433\u0440\u0430\u043D\u0438\u0446\u0430",
      status: "\u0421\u0442\u0430\u0442\u0443\u0441",
      fresh: "\u0441\u0432\u0435\u0436\u0430\u044F \u2013 \u0435\u0449\u0451 \u043D\u0435 \u0442\u0435\u0441\u0442\u0438\u0440\u043E\u0432\u0430\u043B\u0430\u0441\u044C",
      tested: "\u0442\u0435\u0441\u0442 {n}\xD7",
      plan: "\u041F\u043B\u0430\u043D",
      close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
      planned: "\u041F\u043B\u0430\u043D \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0451\u043D: {side} \u043B\u0438\u043C\u0438\u0442 {entry}, \u0441\u0442\u043E\u043F {stop} (\u0434\u0430\u043B\u044C\u043D\u044F\u044F \xB1 \u0437\u0430\u043F\u0430\u0441 {buf}). \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0438 \u0432\u044B\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0443\u0447\u0435\u0431\u043D\u044B\u0439 \u043E\u0440\u0434\u0435\u0440 \u0441\u0430\u043C\u0438.",
      note: "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430, \u043D\u0435 \u0441\u0438\u0433\u043D\u0430\u043B."
    },
    pt: {
      demand: "Zona de demanda",
      supply: "Zona de oferta",
      time: "Base desde",
      prox: "Proximal (borda de entrada)",
      dist: "Distal (borda distante)",
      status: "Status",
      fresh: "fresca \u2013 ainda n\xE3o testada",
      tested: "testada {n}\xD7",
      plan: "Planejar",
      close: "Fechar",
      planned: "Plano carregado: {side} limite {entry}, stop {stop} (distal \xB1 folga {buf}). Confira os valores e envie voc\xEA a ordem de pr\xE1tica.",
      note: "Ajuda de estudo, n\xE3o um sinal."
    }
  };
  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase().slice(0, 2);
    return TX[l] ? l : "en";
  }
  function tr(k, v) {
    var s = (TX[lang()] || TX.en)[k] || TX.en[k] || k;
    return String(s).replace(/\{(\w+)\}/g, function(_, n) {
      return v && v[n] != null ? v[n] : "";
    });
  }
  function decs() {
    try {
      return typeof pd === "function" ? pd() : 2;
    } catch (e) {
      return 2;
    }
  }
  function fmtPx(x) {
    return Number(x).toFixed(decs());
  }
  var tip = document.createElement("div");
  tip.className = "sd-tip";
  tip.id = "sdTip";
  tip.setAttribute("role", "dialog");
  tip.hidden = true;
  wrap.appendChild(tip);
  var shown = null, pinned = false;
  function hit(p) {
    var rects = chart._sdRects || [];
    for (var i = rects.length - 1; i >= 0; i--) {
      var r = rects[i];
      if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y - 3 && p.y <= r.y + r.h + 3) return r.z;
    }
    return null;
  }
  function row(k, v, cls) {
    return '<div class="sd-row"><span class="sd-k">' + esc(k) + '</span><span class="num' + (cls ? " " + cls : "") + '">' + esc(v) + "</span></div>";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function show(z, p) {
    shown = z;
    var dem = z.kind === "demand";
    var when = z.t != null && typeof fmtTime === "function" ? fmtTime(Number(z.t), true) : "\u2014";
    tip.innerHTML = '<b class="' + (dem ? "sd-demand" : "sd-supply") + '">' + esc(tr(dem ? "demand" : "supply")) + " \xB7 " + esc(z.type) + "</b>" + row(tr("time"), when) + row(tr("prox"), fmtPx(z.proximal)) + row(tr("dist"), fmtPx(z.distal)) + row(tr("status"), z.status === "fresh" ? tr("fresh") : tr("tested", { n: z.touches })) + '<div class="sd-actions"><button type="button" class="btn primary" id="sdPlan">' + esc(tr("plan")) + '</button><button type="button" class="btn" id="sdClose">' + esc(tr("close")) + '</button></div><p class="sd-note">' + esc(tr("note")) + "</p>";
    tip.hidden = false;
    var W = wrap.clientWidth, H = wrap.clientHeight, tw = tip.offsetWidth, th = tip.offsetHeight;
    var x = Math.min(Math.max(4, p.x + 12), Math.max(4, W - tw - 4));
    var y = p.y + 12 + th > H ? Math.max(4, p.y - th - 12) : p.y + 12;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
    document.getElementById("sdPlan").onclick = function() {
      plan(z);
    };
    document.getElementById("sdClose").onclick = hide;
  }
  function same(a, b) {
    return !!(a && b && a.kind === b.kind && a.baseStart === b.baseStart && a.top === b.top);
  }
  function hide() {
    tip.hidden = true;
    shown = null;
    pinned = false;
  }
  function plan(z) {
    var o = LearnMath.sdPlanOrder(z, decs(), 0.1);
    if (!o) return;
    var sb = document.querySelector('#orderCard .side button[data-side="' + o.side + '"]');
    if (sb) sb.click();
    var lb = document.querySelector('[data-otype="limit"]');
    if (lb) lb.click();
    var px = document.getElementById("oprice"), sl = document.getElementById("osl");
    if (px) px.value = o.entry;
    if (sl) sl.value = o.stop;
    try {
      if (typeof sizeByRisk === "function") sizeByRisk();
    } catch (e) {
    }
    try {
      if (typeof renderSummary === "function") renderSummary();
    } catch (e) {
    }
    var txt = tr("planned", { side: o.side, entry: o.entry, stop: o.stop, buf: o.buffer });
    try {
      if (typeof message === "function") message(txt, true);
    } catch (e) {
    }
    chart._sdPlanned = { side: o.side, entry: o.entry, stop: o.stop };
    hide();
    var card = document.getElementById("orderCard");
    if (card && card.scrollIntoView) card.scrollIntoView({ block: "nearest", behavior: "smooth" });
    if (px) try {
      px.focus({ preventScroll: true });
    } catch (e) {
      px.focus();
    }
  }
  function pt(e) {
    var r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  var down = null;
  cv.addEventListener("pointerdown", function(e) {
    down = { x: e.clientX, y: e.clientY, at: Date.now() };
  });
  cv.addEventListener("pointerup", function(e) {
    if (!down || !chart.learnSd) {
      down = null;
      return;
    }
    var moved = Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y), quick = Date.now() - down.at < 600;
    down = null;
    if (moved > 8 || !quick) return;
    var p = pt(e), z = hit(p);
    if (z) {
      pinned = true;
      show(z, p);
    } else if (pinned) hide();
  });
  cv.addEventListener("pointermove", function(e) {
    if (e.pointerType !== "mouse" || pinned || !chart.learnSd || e.buttons) return;
    var p = pt(e), z = hit(p);
    if (z) {
      clearTimeout(hideT);
      hideT = 0;
      if (!same(z, shown)) show(z, p);
    } else if (shown && !hideT) hideT = setTimeout(function() {
      hideT = 0;
      if (!pinned) hide();
    }, 450);
  });
  var hideT = 0;
  tip.addEventListener("pointerenter", function() {
    clearTimeout(hideT);
    hideT = 0;
    if (shown) pinned = true;
  });
  cv.addEventListener("pointerleave", function(e) {
    if (e.pointerType !== "mouse" || pinned || e.relatedTarget && tip.contains(e.relatedTarget)) return;
    if (shown && !hideT) hideT = setTimeout(function() {
      hideT = 0;
      if (!pinned) hide();
    }, 450);
  });
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && !tip.hidden) hide();
  });
  var box = document.getElementById("learnSd");
  if (box) box.addEventListener("change", function() {
    if (!box.checked) hide();
  });
  window.LotwiseSdOverlay = {
    zones: function() {
      return (chart._sdRects || []).map(function(r) {
        return JSON.parse(JSON.stringify(r.z));
      });
    },
    plan: function(i) {
      var r = (chart._sdRects || [])[i];
      if (r) plan(r.z);
      return !!r;
    },
    show: function(i) {
      var r = (chart._sdRects || [])[i];
      if (r) {
        pinned = true;
        show(r.z, { x: r.x + 4, y: r.y + 2 });
      }
      return !!r;
    }
  };
})();
