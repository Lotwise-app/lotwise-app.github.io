/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  var COURSE = typeof LotwiseLearnCourse !== "undefined" ? LotwiseLearnCourse : null;
  var PROGRESS_KEY = "lw_learn_progress";
  var PLAN_KEY = "lw_learn_plan";
  var LAST_KEY = "lw_learn_last";
  var ACAD = typeof LotwiseAcademy !== "undefined" ? LotwiseAcademy : null;
  function pageLang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    if (l.indexOf("pt") === 0) return "pt";
    l = l.slice(0, 2);
    return l || "en";
  }
  function tt(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    var lang = pageLang();
    return obj[lang] != null ? obj[lang] : obj.en != null ? obj.en : "";
  }
  function ui(key) {
    if (!COURSE || !COURSE.ui) return key;
    var pack = COURSE.ui[pageLang()] || COURSE.ui.en;
    return pack && pack[key] != null ? pack[key] : COURSE.ui.en && COURSE.ui.en[key] || key;
  }
  function A(key, vars) {
    return ACAD ? ACAD.ui(pageLang(), key, vars) : key;
  }
  function loadLast() {
    try {
      var j = JSON.parse(localStorage.getItem(LAST_KEY) || "null");
      if (j && ACAD && ACAD.migrateLast) {
        var ml = ACAD.migrateLast(j);
        j = ml.last;
        if (ml.changed && j) localStorage.setItem(LAST_KEY, JSON.stringify(j));
      }
      return j && typeof j.ch === "string" && COURSE && COURSE.chapters[j.ch] ? j : null;
    } catch (e) {
      return null;
    }
  }
  function saveLast(id) {
    try {
      localStorage.setItem(LAST_KEY, JSON.stringify({ ch: id, at: (/* @__PURE__ */ new Date()).toISOString(), cv: 2 }));
    } catch (e) {
    }
  }
  function stageOfChapter(id) {
    return parseInt(String(id).split(".")[0], 10);
  }
  function chapterHref(id) {
    return learnRoot() + stageOfChapter(id) + "/#ch-" + id.replace(".", "-");
  }
  function continueTarget(prog) {
    var ids = allChapterIds();
    var last = loadLast();
    var open = ids.filter(function(id) {
      return !prog.completed[id];
    });
    if (!open.length) return { id: null, fresh: false, last };
    if (last && !prog.completed[last.ch]) return { id: last.ch, fresh: false, last };
    if (last) {
      var after = ids.slice(ids.indexOf(last.ch) + 1).filter(function(id) {
        return !prog.completed[id];
      });
      if (after.length) return { id: after[0], fresh: false, last };
    }
    var any = ids.some(function(id) {
      return prog.completed[id];
    });
    return { id: open[0], fresh: !any && !last, last };
  }
  function ringHtml(pct, cls) {
    pct = Math.max(0, Math.min(100, Math.round(pct)));
    return '<span class="ac-ring' + (cls ? " " + cls : "") + '" style="--p:' + pct + '" role="img" aria-label="' + pct + ' %" data-pct="' + pct + '"><span>' + pct + "%</span></span>";
  }
  function stageCounts(st, prog) {
    var d = 0;
    (st.chapters || []).forEach(function(id) {
      if (prog.completed[id]) d += 1;
    });
    return { x: d, y: (st.chapters || []).length };
  }
  function stageStatus(st, prog) {
    var c = stageCounts(st, prog);
    var test = prog.stageTests[String(st.n)];
    if (test && test.passed) return "test";
    if (c.x >= c.y && c.y) return "done";
    return c.x ? "progress" : "new";
  }
  function exerciseHtml(ch) {
    if (!ACAD) return "";
    var e = ACAD.exercise(ch.id);
    if (!e) return "";
    var html = '<section class="ac-ex" data-ex="' + esc(e.kind) + '"><h3>' + esc(A("exTitle")) + "</h3>";
    html += '<p class="ac-ex-task">' + esc(ACAD.exText ? ACAD.exText(pageLang(), ch.id) : A("ex_" + e.kind)) + "</p>";
    if (e.journal) {
      html += '<div class="actions"><a class="btn primary ac-ex-btn" href="' + basePrefix() + 'journal/">' + esc(A("exJournalBtn")) + "</a></div>";
    } else {
      var ov = [];
      if (e.ov.indexOf("s") >= 0) ov.push(A("ovS"));
      if (e.ov.indexOf("f") >= 0) ov.push(A("ovF"));
      if (e.ov.indexOf("o") >= 0) ov.push(A("ovO"));
      if (e.ov.indexOf("d") >= 0) ov.push(A("ovD"));
      html += '<p class="ac-preset"><span>' + esc(A("exPreset", { sym: e.sym, tf: e.tf })) + "</span>" + (ov.length ? '<span class="ac-preset-ov">' + esc(A("exOv", { list: ov.join(", ") })) + "</span>" : "") + "</p>";
      html += '<div class="actions"><a class="btn primary ac-ex-btn" data-ex-ch="' + esc(ch.id) + '" href="' + basePrefix() + "trade/?" + ACAD.replayQuery(e) + '">' + esc(A("exBtn")) + "</a></div>";
    }
    html += '<p class="ac-note">' + esc(A("exNote")) + "</p></section>";
    return html;
  }
  function comprehensionHtml(ch) {
    if (!ACAD || !ch.mistake) return "";
    var id = esc(ch.id);
    return '<section class="ac-comp" data-cid="' + id + '"><h3>' + esc(A("comprehension")) + '</h3><p class="ac-comp-q">' + esc(A("compQ")) + "</p><blockquote>" + esc(tt(ch.mistake)) + '</blockquote><div class="actions"><button type="button" class="btn ac-comp-btn" data-cid="' + id + '" data-ans="yes">' + esc(A("compYes")) + '</button><button type="button" class="btn ac-comp-btn" data-cid="' + id + '" data-ans="no">' + esc(A("compNo")) + '</button></div><p class="qmsg ac-comp-msg" aria-live="polite"></p></section>';
  }
  function wireComprehension(root) {
    root.querySelectorAll(".ac-comp-btn").forEach(function(btn) {
      btn.addEventListener("click", function() {
        var cid = btn.getAttribute("data-cid");
        var ch = COURSE.chapters[cid];
        var box = btn.closest(".ac-comp");
        if (!ch || !box) return;
        var ok = btn.getAttribute("data-ans") === "no";
        box.querySelectorAll(".ac-comp-btn").forEach(function(b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        var msg = box.querySelector(".ac-comp-msg");
        msg.className = "qmsg ac-comp-msg " + (ok ? "ok" : "bad");
        msg.textContent = A(ok ? "compRight" : "compWrong") + " " + tt(ch.takeaway);
      });
    });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(tpl, map) {
    return String(tpl).replace(/\{(\w+)\}/g, function(_, k) {
      return map[k] != null ? map[k] : "";
    });
  }
  function loadProgress() {
    try {
      var raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return { cv: 2, completed: {}, stageTests: {} };
      var j = JSON.parse(raw);
      if (!j || typeof j !== "object") return { cv: 2, completed: {}, stageTests: {} };
      if (ACAD && ACAD.migrateProgress) {
        var mp = ACAD.migrateProgress(j);
        j = mp.progress;
        if (mp.changed) localStorage.setItem(PROGRESS_KEY, JSON.stringify({ cv: j.cv, completed: plainFlags(j.completed), stageTests: plainFlags(j.stageTests) }));
      }
      return {
        cv: 2,
        completed: plainFlags(j.completed),
        stageTests: plainFlags(j.stageTests)
      };
    } catch (e) {
      return { cv: 2, completed: {}, stageTests: {} };
    }
  }
  function saveProgress(p) {
    try {
      p.cv = 2;
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
    } catch (e) {
    }
  }
  function allChapterIds() {
    var ids = [];
    if (!COURSE) return ids;
    COURSE.stages.forEach(function(st) {
      (st.chapters || []).forEach(function(id) {
        ids.push(id);
      });
    });
    return ids;
  }
  function progressCounts(p) {
    var ids = allChapterIds();
    var done = 0;
    ids.forEach(function(id) {
      if (p.completed[id]) done += 1;
    });
    return { x: done, y: ids.length };
  }
  function basePrefix() {
    var page = document.body.getAttribute("data-learn-page");
    if (page === "stage") return "../../";
    return "../";
  }
  var LEX_LESSON = {
    "Commission": "commission",
    "Contract size": "lot-contract-size",
    "Drawdown": "drawdown-risk-of-ruin",
    "Funding": "funding",
    "Liquidation": "liquidation",
    "Lot": "lot-contract-size",
    "Margin": "margin",
    "Mark vs Last": "market-price-order-types",
    "Pip": "pip-tick",
    "R:R": "risk-reward",
    "Supply Zone": "supply-demand-zones",
    "Demand Zone": "supply-demand-zones",
    "RBR": "supply-demand-zones",
    "DBR": "supply-demand-zones",
    "RBD": "supply-demand-zones",
    "DBD": "supply-demand-zones",
    "Proximal": "supply-demand-zones",
    "Distal": "supply-demand-zones",
    "Spread": "spread",
    "Swap": "swap-overnight"
  };
  var KN_UI = {
    en: { t: "Knowledge centre", p: "24 full lessons: trading basics, risk, costs and supply & demand zones \u2013 with charts, calculators and quizzes.", go: "Open the knowledge centre", deep: "Go deeper in the knowledge centre:", sdT: "Supply and demand zones", lesson: "Full lesson \u2192" },
    de: { t: "Wissenszentrum", p: "24 ausf\xFChrliche Lektionen: Trading-Grundlagen, Risiko, Kosten und Angebots-/Nachfragezonen \u2013 mit Charts, Rechnern und Quiz.", go: "Wissenszentrum \xF6ffnen", deep: "Mehr im Wissenszentrum:", sdT: "Angebots- und Nachfragezonen", lesson: "Ganze Lektion \u2192" },
    tr: { t: "Bilgi Merkezi", p: "24 kapsaml\u0131 ders: trading temelleri, risk, maliyetler ve arz/talep b\xF6lgeleri \u2013 grafikler, hesaplay\u0131c\u0131lar ve testlerle.", go: "Bilgi Merkezini a\xE7", deep: "Bilgi Merkezinde daha fazlas\u0131:", sdT: "Arz ve talep b\xF6lgeleri", lesson: "Dersin tamam\u0131 \u2192" },
    ar: { t: "\u0645\u0631\u0643\u0632 \u0627\u0644\u0645\u0639\u0631\u0641\u0629", p: "24 \u062F\u0631\u0633\u064B\u0627 \u0643\u0627\u0645\u0644\u064B\u0627: \u0623\u0633\u0627\u0633\u064A\u0627\u062A \u0627\u0644\u062A\u062F\u0627\u0648\u0644 \u0648\u0627\u0644\u0645\u062E\u0627\u0637\u0631\u0629 \u0648\u0627\u0644\u062A\u0643\u0627\u0644\u064A\u0641 \u0648\u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0639\u0631\u0636 \u0648\u0627\u0644\u0637\u0644\u0628 \u2013 \u0645\u0639 \u0631\u0633\u0648\u0645 \u0648\u062D\u0627\u0633\u0628\u0627\u062A \u0648\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A.", go: "\u0627\u0641\u062A\u062D \u0645\u0631\u0643\u0632 \u0627\u0644\u0645\u0639\u0631\u0641\u0629", deep: "\u0627\u0644\u0645\u0632\u064A\u062F \u0641\u064A \u0645\u0631\u0643\u0632 \u0627\u0644\u0645\u0639\u0631\u0641\u0629:", sdT: "\u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0639\u0631\u0636 \u0648\u0627\u0644\u0637\u0644\u0628", lesson: "\u0627\u0644\u062F\u0631\u0633 \u0643\u0627\u0645\u0644\u064B\u0627 \u2190" },
    es: { t: "Centro de conocimiento", p: "24 lecciones completas: bases del trading, riesgo, costes y zonas de oferta y demanda, con gr\xE1ficos, calculadoras y tests.", go: "Abrir el centro de conocimiento", deep: "M\xE1s en el centro de conocimiento:", sdT: "Zonas de oferta y demanda", lesson: "Lecci\xF3n completa \u2192" },
    ru: { t: "\u0411\u0430\u0437\u0430 \u0437\u043D\u0430\u043D\u0438\u0439", p: "24 \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u044B\u0445 \u0443\u0440\u043E\u043A\u0430: \u043E\u0441\u043D\u043E\u0432\u044B \u0442\u0440\u0435\u0439\u0434\u0438\u043D\u0433\u0430, \u0440\u0438\u0441\u043A, \u0438\u0437\u0434\u0435\u0440\u0436\u043A\u0438 \u0438 \u0437\u043E\u043D\u044B \u0441\u043F\u0440\u043E\u0441\u0430 \u0438 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u2013 \u0441 \u0433\u0440\u0430\u0444\u0438\u043A\u0430\u043C\u0438, \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0430\u043C\u0438 \u0438 \u0442\u0435\u0441\u0442\u0430\u043C\u0438.", go: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u0430\u0437\u0443 \u0437\u043D\u0430\u043D\u0438\u0439", deep: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u0432 \u0431\u0430\u0437\u0435 \u0437\u043D\u0430\u043D\u0438\u0439:", sdT: "\u0417\u043E\u043D\u044B \u0441\u043F\u0440\u043E\u0441\u0430 \u0438 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F", lesson: "\u0412\u0435\u0441\u044C \u0443\u0440\u043E\u043A \u2192" },
    pt: { t: "Central de conhecimento", p: "24 li\xE7\xF5es completas: bases do trading, risco, custos e zonas de oferta e demanda \u2013 com gr\xE1ficos, calculadoras e quizzes.", go: "Abrir a central de conhecimento", deep: "Mais na central de conhecimento:", sdT: "Zonas de oferta e demanda", lesson: "Li\xE7\xE3o completa \u2192" }
  };
  var STAGE_LESSON = { 5: { slug: "supply-demand-zones", key: "sdT" } };
  function kn(key) {
    var p = KN_UI[pageLang()] || KN_UI.en;
    return p[key];
  }
  function learnRoot() {
    var page = document.body.getAttribute("data-learn-page");
    return page === "stage" || page === "patterns" ? "../" : "./";
  }
  function tradeHref() {
    return basePrefix() + "trade/?mode=replay&learn=1";
  }
  function calcHref() {
    return basePrefix();
  }
  function candle(x, o, h, l, c, w) {
    w = w || 10;
    var up = c < o;
    var col = up ? "#35C982" : "#EF4444";
    var top = Math.min(o, c), bot = Math.max(o, c);
    return '<line x1="' + x + '" y1="' + h + '" x2="' + x + '" y2="' + l + '" stroke="' + col + '" stroke-width="1.5" stroke-linecap="round"/><rect x="' + (x - w / 2) + '" y="' + top + '" width="' + w + '" height="' + Math.max(2, bot - top) + '" fill="' + col + '" rx="1"/>';
  }
  function svgFrame(inner, aria) {
    return '<svg viewBox="0 0 280 140" role="img" aria-label="' + esc(aria || "") + '" direction="ltr" style="direction:ltr"><rect width="280" height="140" fill="#101412"/><line x1="16" y1="120" x2="264" y2="120" stroke="#2A3630"/><line x1="16" y1="20" x2="16" y2="120" stroke="#2A3630"/>' + inner + "</svg>";
  }
  var FIGTXT = {
    en: { noBos: "No BOS", noBosCap: "No BOS: wick above, close below the swing high", engulf: "Bullish Engulfing: body covers the previous body", pin: "Pin Bar: long wick, small body", doji: "Doji: open \u2248 close", inside: "Inside Bar: inside the previous range" },
    de: { noBos: "Kein BOS", noBosCap: "Kein BOS: Docht dar\xFCber, Schlusskurs unter dem Swing-Hoch", engulf: "Bullish Engulfing: K\xF6rper umschlie\xDFt den vorigen K\xF6rper", pin: "Pin Bar: langer Docht, kleiner K\xF6rper", doji: "Doji: Er\xF6ffnung \u2248 Schlusskurs", inside: "Inside Bar: innerhalb der vorigen Kerze" },
    tr: { noBos: "BOS yok", noBosCap: "BOS yok: fitil yukar\u0131da, kapan\u0131\u015F swing tepesinin alt\u0131nda", engulf: "Bullish Engulfing: g\xF6vde \xF6nceki g\xF6vdeyi tamamen kapsar", pin: "Pin Bar: uzun fitil, k\xFC\xE7\xFCk g\xF6vde", doji: "Doji: a\xE7\u0131l\u0131\u015F \u2248 kapan\u0131\u015F", inside: "Inside Bar: \xF6nceki mumun aral\u0131\u011F\u0131 i\xE7inde" },
    ar: { noBos: "\u0644\u064A\u0633 BOS", noBosCap: "\u0644\u064A\u0633 BOS: \u0627\u0644\u0630\u064A\u0644 \u0641\u0648\u0642 \u0627\u0644\u0642\u0645\u0629 \u0648\u0627\u0644\u0625\u063A\u0644\u0627\u0642 \u062A\u062D\u062A \u0642\u0645\u0629 \u0627\u0644\u0633\u0648\u064A\u0646\u063A", engulf: "Bullish Engulfing: \u0627\u0644\u062C\u0633\u0645 \u064A\u063A\u0637\u064A \u0627\u0644\u062C\u0633\u0645 \u0627\u0644\u0633\u0627\u0628\u0642", pin: "Pin Bar: \u0630\u064A\u0644 \u0637\u0648\u064A\u0644 \u0648\u062C\u0633\u0645 \u0635\u063A\u064A\u0631", doji: "Doji: \u0627\u0644\u0627\u0641\u062A\u062A\u0627\u062D \u2248 \u0627\u0644\u0625\u063A\u0644\u0627\u0642", inside: "Inside Bar: \u062F\u0627\u062E\u0644 \u0646\u0637\u0627\u0642 \u0627\u0644\u0634\u0645\u0639\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629" },
    es: { noBos: "No es BOS", noBosCap: "No es BOS: mecha por encima, cierre por debajo del m\xE1ximo de swing", engulf: "Bullish Engulfing: el cuerpo cubre el cuerpo anterior", pin: "Pin Bar: mecha larga, cuerpo peque\xF1o", doji: "Doji: apertura \u2248 cierre", inside: "Inside Bar: dentro del rango anterior" },
    ru: { noBos: "\u041D\u0435 BOS", noBosCap: "\u041D\u0435 BOS: \u0442\u0435\u043D\u044C \u0432\u044B\u0448\u0435, \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435 \u043D\u0438\u0436\u0435 swing-\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0430", engulf: "Bullish Engulfing: \u0442\u0435\u043B\u043E \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u0442\u0435\u043B\u043E", pin: "Pin Bar: \u0434\u043B\u0438\u043D\u043D\u0430\u044F \u0442\u0435\u043D\u044C, \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u043E\u0435 \u0442\u0435\u043B\u043E", doji: "Doji: \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435 \u2248 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435", inside: "Inside Bar: \u0432\u043D\u0443\u0442\u0440\u0438 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 \u043F\u0440\u043E\u0448\u043B\u043E\u0439 \u0441\u0432\u0435\u0447\u0438" },
    pt: { noBos: "N\xE3o \xE9 BOS", noBosCap: "N\xE3o \xE9 BOS: pavio acima, fechamento abaixo da m\xE1xima do swing", engulf: "Bullish Engulfing: o corpo cobre o corpo anterior", pin: "Pin Bar: pavio longo, corpo pequeno", doji: "Doji: abertura \u2248 fechamento", inside: "Inside Bar: dentro do range anterior" }
  };
  function figTxt(k) {
    var t = FIGTXT[pageLang()] || FIGTXT.en;
    return t[k] || FIGTXT.en[k] || "";
  }
  var DATA_FIGS = {
    bos: "bos",
    choch: "choch",
    swings: "swings",
    liq: "liq",
    fvg: "fvg",
    disp: "disp",
    ob: "ob",
    brk: "brk",
    flow: "flow",
    candles: "candle",
    sd5Dbr: "sd5Dbr",
    sd5Draw: "sd5Draw",
    sd5Quality: "sd5Quality",
    sd5Plan: "sd5Plan",
    sd5All: "sd5All",
    sd5Bad: "sd5Bad",
    sd5Patterns: "sd5Dbr"
  };
  function dataFigHtml(fig, longL, shortL) {
    var LF = window.LearnFigs;
    if (!LF) return null;
    function one(name2, side, cap, extra) {
      var svg = LF.render(name2, side, { aria: cap, lang: pageLang(), labels: { noBos: figTxt("noBos") } });
      return '<div class="fig" data-fig="' + esc(name2 + "-" + side) + '"' + (extra || "") + ">" + svg + '<p class="fig-cap">' + esc(cap) + "</p></div>";
    }
    if (fig === "patterns") {
      return '<div class="quad">' + one("bullEngulfing", "long", figTxt("engulf")) + one("bullPin", "long", figTxt("pin")) + one("doji", "long", figTxt("doji")) + one("insideBar", "long", figTxt("inside")) + "</div>";
    }
    if (fig === "sd5Patterns" && LF.sd5Label) {
      var lg = pageLang(), D = LF.sd5Label(lg, "demand"), S = LF.sd5Label(lg, "supply");
      return '<div class="quad">' + one("sd5Dbr", "long", "DBR \xB7 " + D) + one("sd5Rbr", "long", "RBR \xB7 " + D) + one("sd5Dbr", "short", "RBD \xB7 " + S) + one("sd5Rbr", "short", "DBD \xB7 " + S) + "</div>";
    }
    var name = DATA_FIGS[fig];
    if (!name) return null;
    if (fig === "bos") {
      return '<div class="trio">' + one("bos", "long", longL) + one("bos", "short", shortL) + one("noBos", "long", figTxt("noBosCap")) + "</div>";
    }
    return '<div class="duo">' + one(name, "long", longL) + one(name, "short", shortL) + "</div>";
  }
  function quizFigHtml(spec) {
    if (!spec) return "";
    var LF = window.LearnFigs;
    var QF = window.LearnQuizFigs;
    var svg = null;
    if (spec.fig === "patlib" && window.LotwisePatLibUI) {
      var pf = window.LotwisePatLibUI.figure(spec.kind, spec.id, spec.side || "long", { lang: pageLang(), bare: spec.bare !== false });
      svg = pf && pf.svg;
    } else if (QF && QF[spec.fig]) svg = QF[spec.fig](spec, pageLang());
    else if (LF) svg = LF.render(spec.fig, spec.side || "long", { bare: spec.bare !== false, letters: spec.letters, lang: pageLang(), labels: { noBos: figTxt("noBos") } });
    return svg ? '<div class="fig qfig">' + svg + "</div>" : "";
  }
  function patlibFig(fig, longL, shortL) {
    var U = window.LotwisePatLibUI, m = /^patlib:(chart|candle):(\w+)$/.exec(fig || "");
    if (!U || !m) return null;
    var L = U.figure(m[1], m[2], "long", { lang: pageLang() }), S = U.figure(m[1], m[2], "short", { lang: pageLang() });
    if (!L || !S) return null;
    return '<div class="duo"><div class="fig" data-fig="' + esc(m[2]) + '-long">' + L.svg + '<p class="fig-cap">' + esc(longL) + "<br><small>" + esc(L.caption) + '</small></p></div><div class="fig" data-fig="' + esc(m[2]) + '-short">' + S.svg + '<p class="fig-cap">' + esc(shortL) + "<br><small>" + esc(S.caption) + "</small></p></div></div>";
  }
  function figFor(fig, longL, shortL) {
    var pl = patlibFig(fig, longL, shortL);
    if (pl) return pl;
    var dataHtml = dataFigHtml(fig, longL, shortL);
    if (dataHtml) return dataHtml;
    var QF = window.LearnQuizFigs;
    var qL = QF && QF.chapterFig(fig, "long", pageLang());
    var qS = QF && QF.chapterFig(fig, "short", pageLang());
    if (qL && qS) {
      return '<div class="duo"><div class="fig" data-fig="' + esc(fig) + '-long">' + qL + '<p class="fig-cap">' + esc(longL) + '</p></div><div class="fig" data-fig="' + esc(fig) + '-short">' + qS + '<p class="fig-cap">' + esc(shortL) + "</p></div></div>";
    }
    var longInner = "";
    var shortInner = "";
    var f = fig || "generic";
    if (f === "candles" || f === "spotFutures" || f === "longShort") {
      longInner = candle(70, 80, 40, 110, 55) + '<text x="100" y="50" fill="#A1AAA3" font-size="11">O H L C</text>';
      shortInner = candle(70, 50, 35, 105, 85) + '<text x="100" y="50" fill="#A1AAA3" font-size="11">O H L C</text>';
    } else if (f === "swings") {
      longInner = '<path d="M30 100 L70 70 L110 85 L150 45 L190 60 L230 30" fill="none" stroke="#35C982" stroke-width="2"/><text x="150" y="28" fill="#7FE0B0" font-size="11">HH \xB7 HL</text>';
      shortInner = '<path d="M30 30 L70 55 L110 40 L150 80 L190 65 L230 105" fill="none" stroke="#EF4444" stroke-width="2"/><text x="150" y="122" fill="#FCA5A5" font-size="11">LH \xB7 LL</text>';
    } else if (f === "bos") {
      longInner = candle(50, 90, 70, 100, 80) + candle(90, 75, 40, 85, 50) + candle(130, 55, 35, 70, 45) + '<line x1="90" y1="40" x2="170" y2="40" stroke="#F59E0B" stroke-dasharray="4 3"/><text x="175" y="44" fill="#F59E0B" font-size="11">BOS</text>';
      shortInner = candle(50, 50, 40, 70, 60) + candle(90, 65, 55, 100, 90) + candle(130, 85, 75, 110, 100) + '<line x1="90" y1="100" x2="170" y2="100" stroke="#F59E0B" stroke-dasharray="4 3"/><text x="175" y="104" fill="#F59E0B" font-size="11">BOS</text>';
    } else if (f === "choch") {
      longInner = '<path d="M30 100 L80 50 L120 70 L160 40" fill="none" stroke="#35C982" stroke-width="2"/><line x1="120" y1="70" x2="210" y2="70" stroke="#F59E0B" stroke-dasharray="4 3"/><text x="150" y="60" fill="#F59E0B" font-size="11">CHoCH</text>';
      shortInner = '<path d="M30 40 L80 90 L120 70 L160 100" fill="none" stroke="#EF4444" stroke-width="2"/><line x1="120" y1="70" x2="210" y2="70" stroke="#F59E0B" stroke-dasharray="4 3"/><text x="150" y="60" fill="#F59E0B" font-size="11">CHoCH</text>';
    } else if (f === "liq") {
      longInner = candle(50, 70, 55, 85, 75) + candle(90, 75, 60, 90, 80) + candle(130, 80, 50, 110, 70) + '<text x="100" y="122" fill="#FCA5A5" font-size="11">Sweep</text>';
      shortInner = candle(50, 70, 55, 85, 65) + candle(90, 60, 50, 75, 55) + candle(130, 55, 30, 90, 60) + '<text x="100" y="28" fill="#FCA5A5" font-size="11">Sweep</text>';
    } else if (f === "fvg" || f === "disp") {
      longInner = candle(50, 95, 85, 105, 90) + candle(100, 85, 40, 90, 50) + candle(150, 55, 35, 70, 45) + '<rect x="55" y="70" width="95" height="15" fill="rgba(53,201,130,.25)" stroke="#35C982"/><text x="70" y="82" fill="#7FE0B0" font-size="10">FVG</text>';
      shortInner = candle(50, 45, 35, 55, 50) + candle(100, 55, 50, 100, 90) + candle(150, 85, 75, 100, 95) + '<rect x="55" y="55" width="95" height="20" fill="rgba(239,68,68,.25)" stroke="#EF4444"/><text x="70" y="70" fill="#FCA5A5" font-size="10">FVG</text>';
    } else if (f === "ob") {
      longInner = candle(50, 80, 55, 95, 70) + candle(100, 72, 40, 78, 48) + candle(150, 50, 28, 58, 36) + '<rect x="40" y="70" width="20" height="25" fill="rgba(239,68,68,.25)" stroke="#EF4444"/><text x="70" y="48" fill="#7FE0B0" font-size="10">OB</text>';
      shortInner = candle(50, 55, 45, 70, 65) + candle(100, 68, 60, 100, 92) + candle(150, 90, 80, 110, 102) + '<rect x="40" y="45" width="20" height="25" fill="rgba(53,201,130,.25)" stroke="#35C982"/><text x="70" y="40" fill="#7FE0B0" font-size="10">OB</text>';
    } else if (f === "pd") {
      longInner = '<rect x="40" y="70" width="200" height="40" fill="rgba(53,201,130,.15)" stroke="#35C982"/><text x="100" y="95" fill="#7FE0B0" font-size="12">Discount</text>';
      shortInner = '<rect x="40" y="30" width="200" height="40" fill="rgba(239,68,68,.15)" stroke="#EF4444"/><text x="105" y="55" fill="#FCA5A5" font-size="12">Premium</text>';
    } else if (f === "flow") {
      longInner = '<text x="30" y="40" fill="#7FE0B0" font-size="11">1 Sweep</text><text x="30" y="60" fill="#7FE0B0" font-size="11">2 CHoCH</text><text x="30" y="80" fill="#7FE0B0" font-size="11">3 Retest FVG/OB</text><text x="30" y="100" fill="#A1AAA3" font-size="11">4 Stop \xB7 size</text>';
      shortInner = '<text x="30" y="40" fill="#FCA5A5" font-size="11">1 Sweep</text><text x="30" y="60" fill="#FCA5A5" font-size="11">2 CHoCH</text><text x="30" y="80" fill="#FCA5A5" font-size="11">3 Retest FVG/OB</text><text x="30" y="100" fill="#A1AAA3" font-size="11">4 Stop \xB7 size</text>';
    } else if (f === "orders" || f === "fees" || f === "book" || f === "margin" || f === "funding") {
      longInner = '<text x="30" y="50" fill="#7FE0B0" font-size="12">' + esc(longL) + "</text>" + candle(200, 80, 50, 100, 60);
      shortInner = '<text x="30" y="50" fill="#FCA5A5" font-size="12">' + esc(shortL) + "</text>" + candle(200, 50, 40, 100, 85);
    } else if (f === "patterns") {
      longInner = candle(60, 90, 70, 100, 80) + candle(110, 85, 40, 100, 50) + '<text x="140" y="50" fill="#7FE0B0" font-size="11">Engulf</text>';
      shortInner = candle(80, 70, 35, 110, 75) + '<text x="140" y="50" fill="#FCA5A5" font-size="11">Pin</text>';
    } else if (f === "rsi" || f === "macd" || f === "ma" || f === "vwap" || f === "atr" || f === "bb" || f === "lag") {
      longInner = '<path d="M30 90 L70 70 L110 75 L150 50 L190 55 L230 40" fill="none" stroke="#35C982" stroke-width="2"/><text x="40" y="30" fill="#A1AAA3" font-size="11">' + esc(longL) + "</text>";
      shortInner = '<path d="M30 40 L70 55 L110 50 L150 80 L190 75 L230 100" fill="none" stroke="#A1AAA3" stroke-width="2"/><text x="40" y="120" fill="#A1AAA3" font-size="11">' + esc(shortL) + "</text>";
    } else {
      longInner = candle(90, 80, 45, 105, 55) + '<text x="140" y="50" fill="#7FE0B0" font-size="11">' + esc(longL) + "</text>";
      shortInner = candle(90, 55, 40, 105, 90) + '<text x="140" y="50" fill="#FCA5A5" font-size="11">' + esc(shortL) + "</text>";
    }
    var html = '<div class="duo">';
    html += '<div class="fig">' + svgFrame(longInner, longL) + '<p class="fig-cap">' + esc(longL) + "</p></div>";
    html += '<div class="fig">' + svgFrame(shortInner, shortL) + '<p class="fig-cap">' + esc(shortL) + "</p></div>";
    html += "</div>";
    return html;
  }
  function quizHtml(chId, quiz, prefix) {
    if (!quiz || !quiz.length) return "";
    var blocks = "";
    quiz.forEach(function(item, qi) {
      var name = (prefix || "q") + "_" + chId.replace(".", "_") + "_" + qi;
      var opts = "";
      (item.a || []).forEach(function(opt, ai) {
        opts += '<label><input type="radio" name="' + name + '" value="' + ai + '"> <span>' + esc(tt(opt)) + "</span></label>";
      });
      blocks += '<div class="qblock" data-cid="' + esc(chId) + '" data-qi="' + qi + '"><p>' + esc(tt(item.q)) + "</p>" + quizFigHtml(item.fig) + '<div class="qopts">' + opts + '</div><button type="button" class="btn qcheck" data-cid="' + esc(chId) + '" data-qi="' + qi + '">' + esc(ui("check")) + '</button><p class="qmsg" id="qm_' + name + '"></p></div>';
    });
    return '<div class="quiz"><h3>' + esc(ui("quiz")) + "</h3>" + blocks + "</div>";
  }
  function wireQuizzes(root, chapterMap) {
    root.querySelectorAll(".qcheck").forEach(function(btn) {
      btn.addEventListener("click", function() {
        var cid = btn.getAttribute("data-cid");
        var qi = parseInt(btn.getAttribute("data-qi"), 10);
        var ch = chapterMap[cid];
        if (!ch || !ch.quiz || !ch.quiz[qi]) return;
        var item = ch.quiz[qi];
        var name = "q_" + cid.replace(".", "_") + "_" + qi;
        var picked = root.querySelector('input[name="' + name + '"]:checked');
        var msg = document.getElementById("qm_" + name);
        if (!msg) return;
        if (!picked) {
          msg.className = "qmsg bad";
          msg.textContent = ui("wrong");
          return;
        }
        var ok = parseInt(picked.value, 10) === item.c;
        msg.className = "qmsg " + (ok ? "ok" : "bad");
        msg.textContent = (ok ? ui("correct") : ui("wrong")) + " " + tt(item.x);
      });
    });
  }
  function chapterArticle(ch, prog) {
    var anchor = "ch-" + ch.id.replace(".", "-");
    var done = !!(prog.completed && prog.completed[ch.id]);
    var html = '<article class="chapter ac-lesson" id="' + anchor + '" data-ch="' + esc(ch.id) + '">';
    if (ACAD) {
      html += '<div class="ac-lhead"><span class="ac-kicker">' + esc(A("lessonOf", { id: ch.id })) + '</span><span class="ac-status ' + (done ? "is-done" : "") + '" data-status>' + esc(done ? A("chDone") : A("chOpen")) + "</span></div>";
    }
    html += "<h2>" + esc(ch.id + " \xB7 " + tt(ch.title)) + (done ? ' <span class="done-mark" title="' + esc(ui("done")) + '">\u2713</span>' : "") + "</h2>";
    if (ACAD) html += '<h3 class="ac-sec">' + esc(A("secExplain")) + "</h3>";
    html += '<p class="ch-lead">' + esc(tt(ch.lead)) + "</p>";
    html += '<p class="ch-body">' + esc(tt(ch.body)) + "</p>";
    html += figFor(ch.fig, tt(ch.longLbl), tt(ch.shortLbl));
    if (window.LotwiseExamplesUI) html += window.LotwiseExamplesUI.chapterHtml(ch.id);
    html += '<div class="call"><strong>' + esc(ui("takeaway")) + "</strong>" + esc(tt(ch.takeaway)) + "</div>";
    html += '<div class="call mistake"><strong>' + esc(ui("mistake")) + "</strong>" + esc(tt(ch.mistake)) + "</div>";
    html += comprehensionHtml(ch);
    html += quizHtml(ch.id, ch.quiz);
    html += exerciseHtml(ch);
    if (window.LotwisePatLibUI) html += window.LotwisePatLibUI.chapterHtml(ch.id, pageLang());
    html += '<div class="actions">';
    var exr = ACAD && ACAD.exercise(ch.id);
    if (ch.practice !== false && !(exr && !exr.journal)) {
      html += '<a class="btn primary" href="' + tradeHref() + '">' + esc(ui("practice")) + "</a>";
    }
    if (ch.calc) {
      html += '<a class="btn" href="' + calcHref() + '">' + esc(ui("calcPos")) + "</a>";
    }
    html += '<button type="button" class="btn mark-done" data-ch="' + esc(ch.id) + '">' + esc(done ? ui("done") : ui("markDone")) + "</button>";
    html += "</div>";
    html += '<p class="ch-lead" style="font-size:13px">' + esc(ui("overlayHint")) + "</p>";
    if (ch.id === "7.3") {
      html += planWidget();
    }
    html += "</article>";
    return html;
  }
  function planWidget() {
    var html = '<div class="plan-box"><h3>' + esc(ui("planTitle")) + "</h3>";
    html += '<textarea id="learnPlan" rows="8" maxlength="8000" placeholder="Markets / sessions / max risk % / setups / invalidation / review\u2026"></textarea>';
    html += '<div class="actions"><button type="button" class="btn" id="planSave">' + esc(ui("planSave")) + '</button><button type="button" class="btn" id="planExport">' + esc(ui("planExport")) + "</button></div></div>";
    return html;
  }
  function wirePlan() {
    var ta = document.getElementById("learnPlan");
    if (!ta) return;
    try {
      ta.value = localStorage.getItem(PLAN_KEY) || "";
    } catch (e) {
    }
    var save = document.getElementById("planSave");
    var exp = document.getElementById("planExport");
    if (save) save.onclick = function() {
      try {
        localStorage.setItem(PLAN_KEY, ta.value || "");
      } catch (e) {
      }
    };
    if (exp) exp.onclick = function() {
      var blob = new Blob([JSON.stringify({ lotwise: "learn-plan", version: "4.0.0", plan: ta.value || "" }, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "lotwise-learn-plan.json";
      a.click();
    };
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }
  function stageTestHtml(stageN, prog) {
    var qs = COURSE.stageTests && COURSE.stageTests[stageN] || [];
    if (!qs.length) return "";
    var prev = prog.stageTests[String(stageN)];
    var html = '<section class="stage-test" id="stage-test"><h2>' + esc(ui("stageTest")) + "</h2>";
    html += '<p class="ch-lead">' + esc(ui("shuffleHint")) + " " + esc(ui("passNeed")) + "</p>";
    if (prev) {
      html += '<p class="score-line ' + (prev.passed ? "ok" : "bad") + '">' + esc(fmt(ui("yourScore"), { score: prev.score })) + " \xB7 " + esc(prev.passed ? ui("passed") : ui("failed")) + "</p>";
    }
    html += '<div id="stageTestQs"></div>';
    html += '<button type="button" class="btn primary" id="submitStageTest">' + esc(ui("submitTest")) + "</button>";
    html += '<div id="stageTestResult" class="quiz" style="margin-top:12px"></div></section>';
    return html;
  }
  function renderStageTest(stageN, prog) {
    var wrap = document.getElementById("stageTestQs");
    if (!wrap) return;
    var qs = shuffle(COURSE.stageTests && COURSE.stageTests[stageN] || []);
    wrap._qs = qs;
    var html = "";
    qs.forEach(function(item, i) {
      var name = "st_" + i;
      var opts = "";
      (item.a || []).forEach(function(opt, ai) {
        opts += '<label><input type="radio" name="' + name + '" value="' + ai + '"> <span>' + esc(tt(opt)) + "</span></label>";
      });
      html += '<div class="qblock"><p>' + (i + 1) + ". " + esc(tt(item.q)) + "</p>" + quizFigHtml(item.fig) + '<div class="qopts">' + opts + "</div></div>";
    });
    wrap.innerHTML = html;
    var btn = document.getElementById("submitStageTest");
    if (!btn) return;
    btn.onclick = function() {
      var correct = 0;
      var explain = "";
      qs.forEach(function(item, i) {
        var picked = wrap.querySelector('input[name="st_' + i + '"]:checked');
        var ok = picked && parseInt(picked.value, 10) === item.c;
        if (ok) correct += 1;
        explain += '<div class="qblock"><p>' + esc(tt(item.q)) + '</p><p class="qmsg ' + (ok ? "ok" : "bad") + '">' + esc(ok ? ui("correct") : ui("wrong")) + " " + esc(tt(item.x)) + "</p></div>";
      });
      var score = qs.length ? Math.round(correct / qs.length * 100) : 0;
      var passed = score >= 80;
      prog.stageTests[String(stageN)] = { score, passed, at: (/* @__PURE__ */ new Date()).toISOString() };
      saveProgress(prog);
      var res = document.getElementById("stageTestResult");
      res.innerHTML = '<p class="score-line ' + (passed ? "ok" : "bad") + '">' + esc(fmt(ui("yourScore"), { score })) + " \xB7 " + esc(passed ? ui("passed") : ui("failed")) + "</p>" + explain;
    };
  }
  function updateProgressBar(prog) {
    var el = document.getElementById("learnProgress");
    if (!el) return;
    var c = progressCounts(prog);
    el.textContent = fmt(ui("progress"), c);
    var bar = document.getElementById("learnProgressBar");
    if (bar) {
      var pct = c.y ? Math.round(c.x / c.y * 100) : 0;
      bar.style.width = pct + "%";
    }
  }
  function wireMarkDone(root, prog) {
    root.querySelectorAll(".mark-done").forEach(function(btn) {
      btn.addEventListener("click", function() {
        var id = btn.getAttribute("data-ch");
        var was = !!prog.completed[id];
        prog.completed[id] = true;
        saveProgress(prog);
        try {
          if (!was) window.LotwiseStats && LotwiseStats.event("lesson-done");
        } catch (e) {
        }
        btn.textContent = ui("done");
        updateProgressBar(prog);
        var art = root.querySelector('article[data-ch="' + id + '"] h2');
        if (art && !art.querySelector(".done-mark")) {
          art.insertAdjacentHTML("beforeend", ' <span class="done-mark">\u2713</span>');
        }
        var chip = root.querySelector('article[data-ch="' + id + '"] [data-status]');
        if (chip) {
          chip.textContent = A("chDone");
          chip.classList.add("is-done");
        }
        var toc = root.querySelector('.toc a[data-toc="' + id + '"]');
        if (toc) toc.classList.add("is-done");
        updateStageRing(prog);
        saveLast(id);
      });
    });
  }
  function exportProgress(prog) {
    var payload = {
      lotwise: "journal",
      version: 1,
      exported: (/* @__PURE__ */ new Date()).toISOString(),
      learn: prog,
      data: { trades: [], note: "learn-progress-export" }
    };
    try {
      var jraw = localStorage.getItem("lw_journal");
      if (jraw) {
        var j = JSON.parse(jraw);
        if (j && Array.isArray(j.trades)) payload.data = j;
      }
    } catch (e) {
    }
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "lotwise-learn-progress.json";
    a.click();
  }
  function plainFlags(o) {
    var out = {};
    if (!o || typeof o !== "object" || Array.isArray(o)) return out;
    Object.keys(o).forEach(function(k) {
      if (/^[A-Za-z0-9_.:-]{1,80}$/.test(k) && k !== "__proto__" && k !== "constructor" && k !== "prototype") {
        var v = o[k];
        if (typeof v === "boolean" || typeof v === "number" || typeof v === "string" && v.length <= 200) out[k] = v;
        else if (v && typeof v === "object" && !Array.isArray(v)) out[k] = plainFlags(v);
      }
    });
    return out;
  }
  function importProgressFile(file, prog, cb) {
    if (file && file.size > 10 * 1024 * 1024) {
      alert(ui("importBad"));
      return;
    }
    var r = new FileReader();
    r.onload = function() {
      try {
        var j = JSON.parse(r.result);
        var learn = null;
        if (j && j.learn && typeof j.learn === "object") learn = j.learn;
        else if (j && j.completed) learn = j;
        if (!learn) {
          alert(ui("importBad"));
          return;
        }
        prog.completed = plainFlags(learn.completed);
        prog.stageTests = plainFlags(learn.stageTests);
        saveProgress(prog);
        if (cb) cb();
        alert(ui("importOk"));
      } catch (e) {
        alert(ui("importBad"));
      }
    };
    r.readAsText(file);
  }
  function renderOverview() {
    var prog = loadProgress();
    var root = document.getElementById("learnRoot");
    if (!root || !COURSE) return;
    var c = progressCounts(prog);
    var html = "";
    var target = continueTarget(prog);
    var recStage = target.id ? stageOfChapter(target.id) : null;
    if (ACAD) {
      var passed = 0;
      COURSE.stages.forEach(function(st) {
        var t = prog.stageTests[String(st.n)];
        if (t && t.passed) passed += 1;
      });
      html += '<section class="ac-hero"><div class="ac-overall">' + ringHtml(c.y ? c.x / c.y * 100 : 0, "ac-ring-lg") + "<div><h2>" + esc(A("overall")) + '</h2><p id="acDone">' + esc(A("chaptersDone", { x: c.x, y: c.y })) + "</p><p>" + esc(A("testsPassed", { x: passed, y: COURSE.stages.length })) + "</p></div></div>";
      html += '<div class="ac-continue"><h2>' + esc(A("continueTitle")) + "</h2>";
      if (target.id) {
        var tch = COURSE.chapters[target.id];
        html += '<a class="btn primary" id="acContinue" data-ch="' + esc(target.id) + '" href="' + chapterHref(target.id) + '">' + esc(target.fresh ? A("startBtn") : A("continueBtn", { ch: target.id + " " + tt(tch.title) })) + "</a>";
      } else {
        html += '<p id="acContinue" data-ch="">' + esc(A("allDone")) + "</p>";
      }
      html += "</div>";
      html += '<p class="ac-path">' + esc(A("beginnerPath")) + "</p></section>";
    }
    if (ui("planTitle") && ui("planTitle") !== "planTitle") {
      var rootP = learnRoot();
      html += '<section class="ac-plan4" id="plan4"><h2>' + esc(ui("planTitle")) + '</h2><ol><li><a href="' + rootP + '10/">' + esc(ui("plan1")) + '</a></li><li><a href="' + rootP + 'patterns/#recog">' + esc(ui("plan2")) + '</a></li><li><a href="' + rootP + 'patterns/#fifty">' + esc(ui("plan3")) + "</a></li><li>" + esc(ui("plan4")) + '</li></ol><p><a class="btn" href="' + rootP + 'patterns/">' + esc(ui("planSheet")) + "</a></p></section>";
    }
    html += '<div class="progress-wrap"><div class="progress-label" id="learnProgress">' + esc(fmt(ui("progress"), c)) + '</div><div class="progress-track"><div class="progress-bar" id="learnProgressBar" style="width:' + (c.y ? Math.round(c.x / c.y * 100) : 0) + '%"></div></div>';
    html += '<div class="actions"><button type="button" class="btn" id="exportProg">' + esc(ui("exportProg")) + '</button><button type="button" class="btn" id="importProg">' + esc(ui("importProg")) + '</button><input id="importProgFile" type="file" accept="application/json,.json" hidden></div></div>';
    html += "<h2>" + esc(ui("stages")) + '</h2><div class="stage-grid">';
    COURSE.stages.forEach(function(st) {
      var doneCh = 0;
      (st.chapters || []).forEach(function(id) {
        if (prog.completed[id]) doneCh += 1;
      });
      var test = prog.stageTests[String(st.n)];
      var status = stageStatus(st, prog);
      var top = "";
      if (ACAD) {
        top = '<span class="ac-stage-top">' + ringHtml(st.chapters.length ? doneCh / st.chapters.length * 100 : 0) + '<span class="ac-chip ac-st-' + status + '">' + esc(A({ "new": "stNew", progress: "stProgress", done: "stDone", test: "stTest" }[status])) + "</span>" + (recStage === st.n ? '<span class="ac-chip ac-rec">' + esc(A("recommended")) + "</span>" : "") + "</span>";
      }
      html += '<a class="stage-card' + (recStage === st.n ? " is-rec" : "") + '" data-stage="' + st.n + '" data-status="' + status + '" href="' + learnRoot() + st.n + '/">' + top + '<span class="stage-n">' + esc(fmt(ui("stageOf"), { n: st.n })) + "</span><strong>" + esc(tt(st.title)) + '</strong><span class="stage-lead">' + esc(tt(st.lead)) + '</span><span class="stage-meta">' + doneCh + "/" + st.chapters.length + (test && test.passed ? " \xB7 \u2713" : "") + "</span></a>";
    });
    html += "</div>";
    html += '<section class="kn-learn-card" id="knowledgeCard"><h2>' + esc(kn("t")) + "</h2><p>" + esc(kn("p")) + '</p><a class="btn primary" href="' + learnRoot() + '../knowledge/">' + esc(kn("go")) + "</a></section>";
    html += '<section class="lexicon-sec"><h2>' + esc(ui("lexicon")) + "</h2>";
    html += '<input type="search" id="lexSearch" class="lex-search" placeholder="' + esc(ui("lexiconSearch")) + '" autocomplete="off">';
    html += '<ul class="glossary" id="lexList">';
    (COURSE.lexicon || []).forEach(function(row) {
      var slug = row.term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      var les = LEX_LESSON[row.term];
      html += '<li id="lex-' + slug + '" data-term="' + esc(row.term.toLowerCase()) + '"><b>' + esc(row.term) + "</b> \u2014 " + esc(tt(row.def)) + (les ? ' <a class="lex-lesson" href="' + learnRoot() + "../knowledge/" + les + '/">' + esc(kn("lesson")) + "</a>" : "") + "</li>";
    });
    html += "</ul></section>";
    root.innerHTML = html;
    document.getElementById("exportProg").onclick = function() {
      exportProgress(prog);
    };
    document.getElementById("importProg").onclick = function() {
      document.getElementById("importProgFile").click();
    };
    document.getElementById("importProgFile").onchange = function() {
      var f = this.files && this.files[0];
      if (!f) return;
      importProgressFile(f, prog, function() {
        renderOverview();
      });
    };
    document.getElementById("lexSearch").oninput = function() {
      var q = (this.value || "").toLowerCase().trim();
      document.querySelectorAll("#lexList li").forEach(function(li) {
        var t = li.getAttribute("data-term") || "";
        var text = (li.textContent || "").toLowerCase();
        li.hidden = q && t.indexOf(q) < 0 && text.indexOf(q) < 0;
      });
    };
    var hash = (location.hash || "").slice(1);
    if (/^lex-[a-z0-9-]+$/.test(hash)) {
      var target = document.getElementById(hash);
      if (target) {
        target.classList.add("lex-hit");
        setTimeout(function() {
          target.scrollIntoView({ block: "center" });
        }, 0);
      }
    }
  }
  function renderStage() {
    var stageN = parseInt(document.body.getAttribute("data-stage"), 10);
    var prog = loadProgress();
    var root = document.getElementById("learnRoot");
    if (!root || !COURSE) return;
    var st = COURSE.stages.find(function(s) {
      return s.n === stageN;
    });
    if (!st) {
      root.innerHTML = "<p>Stage not found.</p>";
      return;
    }
    var c = progressCounts(prog);
    var html = '<div class="progress-wrap"><div class="progress-label" id="learnProgress">' + esc(fmt(ui("progress"), c)) + '</div><div class="progress-track"><div class="progress-bar" id="learnProgressBar" style="width:' + (c.y ? Math.round(c.x / c.y * 100) : 0) + '%"></div></div></div>';
    html += '<p><a class="btn" href="' + learnRoot() + '">' + esc(ui("overview")) + "</a></p>";
    var deep = STAGE_LESSON[stageN];
    if (deep) html += '<p class="kn-stage-link" id="stageLesson">' + esc(kn("deep")) + ' <a href="' + learnRoot() + "../knowledge/" + deep.slug + '/">' + esc(kn(deep.key)) + " \u2192</a></p>";
    var sc = stageCounts(st, prog);
    var last = loadLast();
    if (ACAD) html += '<div class="ac-stagehead">' + ringHtml(sc.y ? sc.x / sc.y * 100 : 0, "ac-ring-lg") + "<div>";
    html += "<h1>" + esc(fmt(ui("stageOf"), { n: st.n }) + " \xB7 " + tt(st.title)) + "</h1>";
    if (ACAD) html += '<p class="ac-stage-count" id="acStageCount">' + esc(A("stageLessons", sc)) + "</p></div></div>";
    html += '<p class="lead">' + esc(tt(st.lead)) + "</p>";
    if (stageN === 10 && ui("planSheet") !== "planSheet") html += '<p><a class="btn" id="plSheetLink" href="' + learnRoot() + 'patterns/">' + esc(ui("planSheet")) + "</a></p>";
    if (ACAD) html += '<h2 class="ac-toc-h">' + esc(A("chapterList")) + "</h2>";
    html += '<nav class="toc' + (ACAD ? " ac-toc" : "") + '">';
    st.chapters.forEach(function(id) {
      var ch = COURSE.chapters[id];
      var cls = (prog.completed[id] ? "is-done" : "") + (last && last.ch === id ? " is-last" : "");
      html += '<a href="#ch-' + id.replace(".", "-") + '" data-toc="' + esc(id) + '" class="' + cls.trim() + '" title="' + esc(last && last.ch === id ? A("chLast") : "") + '"><span class="ac-dot" aria-hidden="true"></span>' + esc(id + " " + tt(ch && ch.title)) + "</a>";
    });
    html += '</nav><div id="chapters">';
    var map = {};
    st.chapters.forEach(function(id) {
      var ch = COURSE.chapters[id];
      if (!ch) return;
      map[id] = ch;
      html += chapterArticle(ch, prog);
    });
    html += "</div>";
    html += stageTestHtml(stageN, prog);
    html += '<div class="actions stage-nav">';
    if (stageN > 1) html += '<a class="btn" href="' + learnRoot() + (stageN - 1) + '/">' + esc(ui("prevStage")) + "</a>";
    if (stageN < COURSE.stages.length) html += '<a class="btn primary" href="' + learnRoot() + (stageN + 1) + '/">' + esc(ui("nextStage")) + "</a>";
    html += "</div>";
    root.innerHTML = html;
    wireQuizzes(root, map);
    wireComprehension(root);
    if (window.LotwisePatLibUI) root.querySelectorAll(".pl-lib").forEach(function(el) {
      window.LotwisePatLibUI.mount(el, pageLang(), el.getAttribute("data-pl-ch"));
    });
    if (window.LotwiseExamplesUI) window.LotwiseExamplesUI.fillAll(root, pageLang());
    wireMarkDone(root, prog);
    wireLastSeen(root, st);
    wirePlan();
    renderStageTest(stageN, prog);
  }
  function updateStageRing(prog) {
    var stageN = parseInt(document.body.getAttribute("data-stage"), 10);
    var st = COURSE.stages.find(function(s) {
      return s.n === stageN;
    });
    var ring = document.querySelector(".ac-stagehead .ac-ring");
    if (!st || !ring) return;
    var sc = stageCounts(st, prog);
    var pct = sc.y ? Math.round(sc.x / sc.y * 100) : 0;
    ring.style.setProperty("--p", pct);
    ring.setAttribute("data-pct", pct);
    ring.setAttribute("aria-label", pct + " %");
    ring.firstChild.textContent = pct + "%";
    var cnt = document.getElementById("acStageCount");
    if (cnt) cnt.textContent = A("stageLessons", sc);
  }
  function markLast(root, id) {
    saveLast(id);
    root.querySelectorAll(".toc a.is-last").forEach(function(a2) {
      a2.classList.remove("is-last");
      a2.title = "";
    });
    var a = root.querySelector('.toc a[data-toc="' + id + '"]');
    if (a) {
      a.classList.add("is-last");
      a.title = A("chLast");
    }
  }
  function wireLastSeen(root, st) {
    var m = /^#ch-(\d+)-(\d+)$/.exec(location.hash || "");
    if (m && st.chapters.indexOf(m[1] + "." + m[2]) >= 0) markLast(root, m[1] + "." + m[2]);
    root.addEventListener("click", function(e) {
      var art = e.target && e.target.closest ? e.target.closest("article[data-ch]") : null;
      if (art) markLast(root, art.getAttribute("data-ch"));
    });
    if (typeof IntersectionObserver === "undefined") return;
    var timer = null;
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(en) {
        if (!en.isIntersecting) return;
        var id = en.target.getAttribute("data-ch");
        clearTimeout(timer);
        timer = setTimeout(function() {
          markLast(root, id);
        }, 1200);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    root.querySelectorAll("article[data-ch]").forEach(function(a) {
      io.observe(a);
    });
  }
  function applyChromeI18n() {
    var page = document.body.getAttribute("data-learn-page");
    document.querySelectorAll("[data-learn-ui]").forEach(function(el) {
      var k = el.getAttribute("data-learn-ui");
      if ((page === "stage" || page === "patterns") && (k === "title" || k === "lead")) {
        el.hidden = true;
        return;
      }
      el.textContent = ui(k);
    });
  }
  function boot() {
    if (!COURSE) return;
    applyChromeI18n();
    var page = document.body.getAttribute("data-learn-page");
    if (page === "overview") renderOverview();
    else if (page === "stage") renderStage();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
