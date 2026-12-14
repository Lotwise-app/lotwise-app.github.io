/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  var LT = window.LotwiseTask, P = window.Paper;
  var $ = function(s) {
    return document.querySelector(s);
  };
  var LANG_PREFIX = lang === "en" ? "" : "/" + lang;
  var REVIEW_KEY = "lw_teacher_review", LAST_KEY = "lw_teacher_last";
  var nf2 = new Intl.NumberFormat(lang === "pt" ? "pt-BR" : lang, { maximumFractionDigits: 2 });
  var nfAny = new Intl.NumberFormat(lang === "pt" ? "pt-BR" : lang, { maximumFractionDigits: 8 });
  function fmt(x, unit) {
    return x === null || x === void 0 || !isFinite(x) ? "\u2013" : nf2.format(x) + (unit || "");
  }
  function fmtAny(x) {
    if (x === null || x === void 0 || x === "") return "\u2013";
    var n = Number(x);
    return isFinite(n) ? nfAny.format(n) : "\u2013";
  }
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function(k) {
      if (k === "class") e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    if (text !== void 0 && text !== null) e.textContent = String(text);
    return e;
  }
  function store(k, v) {
    try {
      if (v === void 0) return JSON.parse(localStorage.getItem(k) || "null");
      if (v === null) localStorage.removeItem(k);
      else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {
      return null;
    }
  }
  function replayExchanges() {
    return P.EXCHANGE_ORDER.filter(function(id) {
      var c = P.EXCHANGES[id].capabilities;
      return c && c.replay;
    });
  }
  var opts = { exchanges: replayExchanges(), markets: function(ex) {
    return P.symbolsForExchange(ex);
  } };
  var colorBox = $("#fColor");
  Object.keys(LT.COLORS).forEach(function(c, i) {
    var lab = el("label", { class: "sw" });
    var inp = el("input", { type: "radio", name: "color", value: c, "aria-label": t("color_" + c) });
    if (i === 0) inp.checked = true;
    var sp = el("span");
    sp.style.background = LT.COLORS[c];
    lab.appendChild(inp);
    lab.appendChild(sp);
    colorBox.appendChild(lab);
  });
  var exSel = $("#fEx"), symSel = $("#fSym"), tfSel = $("#fTf");
  opts.exchanges.forEach(function(id) {
    exSel.appendChild(el("option", { value: id }, P.EXCHANGES[id].name));
  });
  function fillSyms() {
    var cur = symSel.value || "BTC";
    symSel.textContent = "";
    P.symbolsForExchange(exSel.value).forEach(function(s) {
      symSel.appendChild(el("option", { value: s }, s + (P.marketById(s).category === "metals" ? "" : "/USDT")));
    });
    if (P.symbolsForExchange(exSel.value).indexOf(cur) >= 0) symSel.value = cur;
  }
  exSel.addEventListener("change", fillSyms);
  fillSyms();
  Object.keys(LT.TFS).forEach(function(k) {
    tfSel.appendChild(el("option", { value: k }, k));
  });
  tfSel.value = "1h";
  $("#fStart").value = "2024-03-01T00:00";
  var instr = $("#fInstr");
  function count() {
    $("#instrCount").textContent = instr.value.length + "/500";
  }
  instr.addEventListener("input", count);
  count();
  var chSel = $("#fChapter");
  var CH = [
    "1.1",
    "1.2",
    "1.3",
    "1.4",
    "1.5",
    "1.6",
    "1.7",
    "2.1",
    "2.2",
    "2.3",
    "2.4",
    "2.5",
    "2.6",
    "3.1",
    "3.2",
    "3.3",
    "3.4",
    "3.5",
    "3.6",
    "3.7",
    "4.1",
    "4.2",
    "4.3",
    "4.4",
    "4.5",
    "4.6",
    "4.7",
    "4.8",
    "4.9",
    "5.1",
    "5.2",
    "5.3",
    "5.4",
    "5.5",
    "5.6",
    "5.7",
    "6.1",
    "6.2",
    "6.3",
    "6.4",
    "7.1",
    "7.2",
    "7.3",
    "7.4",
    "7.5",
    "7.6",
    "7.7",
    "8.1",
    "8.2",
    "8.3",
    "8.4",
    "9.1",
    "9.2",
    "9.3",
    "9.4",
    "10.1",
    "10.2",
    "10.3",
    "10.4",
    "10.5",
    "10.6"
  ];
  CH.forEach(function(id) {
    chSel.appendChild(el("option", { value: id }, id));
  });
  function loadCourse(cb) {
    if (window.LotwiseLearnCourse) return cb(window.LotwiseLearnCourse);
    var s = document.createElement("script");
    s.src = "/learn/course-data.js";
    s.onload = function() {
      cb(window.LotwiseLearnCourse || null);
    };
    s.onerror = function() {
      cb(null);
    };
    document.head.appendChild(s);
  }
  loadCourse(function(C) {
    if (!C || !C.chapters) return;
    Array.prototype.forEach.call(chSel.options, function(o) {
      var ch = C.chapters[o.value];
      if (ch && ch.title) o.textContent = o.value + " " + (ch.title[lang] || ch.title.en);
    });
  });
  function utcMs(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(v || "");
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) : NaN;
  }
  $("#tplSd").addEventListener("click", function() {
    $("#fTitle").value = t("tplSdTitle");
    instr.value = t("tplSdInstr").slice(0, 500);
    count();
    if (Array.prototype.some.call(tfSel.options, function(o) {
      return o.value === "1h";
    })) tfSel.value = "1h";
    $("#fN").value = "150";
    $("#fOverlay").checked = false;
    chSel.value = "5.3";
    $("#fTitle").focus();
  });
  function tplPattern(kind) {
    $("#fTitle").value = t(kind === "chart" ? "tplPatTitle" : "tplCandleTitle");
    instr.value = t(kind === "chart" ? "tplPatInstr" : "tplCandleInstr").slice(0, 500);
    count();
    var tf = kind === "chart" ? "4h" : "1h";
    if (Array.prototype.some.call(tfSel.options, function(o) {
      return o.value === tf;
    })) tfSel.value = tf;
    $("#fN").value = kind === "chart" ? "200" : "150";
    $("#fOverlay").checked = false;
    chSel.value = kind === "chart" ? "10.2" : "10.4";
    $("#fTitle").focus();
  }
  var exBox = $("#exTeach");
  if (exBox && window.LotwiseExamplesUI && window.LotwiseExamples) {
    var two = function(n) {
      return (n < 10 ? "0" : "") + n;
    };
    window.LotwiseExamplesUI.teacher(exBox, lang, function(f) {
      var exId = f.exId && P.symbolsForExchange(f.exId) && P.symbolsForExchange(f.exId).indexOf(f.sym) >= 0 ? f.exId : Array.prototype.map.call(exSel.options, function(o) {
        return o.value;
      }).filter(function(id) {
        return P.symbolsForExchange(id).indexOf(f.sym) >= 0;
      })[0];
      if (!exId) return;
      exSel.value = exId;
      symSel.value = f.sym;
      fillSyms();
      symSel.value = f.sym;
      if (Array.prototype.some.call(tfSel.options, function(o) {
        return o.value === f.tf;
      })) tfSel.value = f.tf;
      var d2 = new Date(f.start);
      $("#fStart").value = d2.getUTCFullYear() + "-" + two(d2.getUTCMonth() + 1) + "-" + two(d2.getUTCDate()) + "T" + two(d2.getUTCHours()) + ":" + two(d2.getUTCMinutes());
      $("#fN").value = String(Math.max(50, Math.min(200, f.n)));
      var ch = String(f.ch || "").replace(/b$/, "");
      if (Array.prototype.some.call(chSel.options, function(o) {
        return o.value === ch;
      })) chSel.value = ch;
      $("#fTitle").value = String(f.title).slice(0, 80);
      $("#fOverlay").checked = false;
      var c = $("#create");
      if (c && c.scrollIntoView) c.scrollIntoView({ block: "start" });
      $("#fTitle").focus({ preventScroll: true });
    });
  }
  var tpP = $("#tplPat"), tpC = $("#tplCandle");
  if (tpP) tpP.addEventListener("click", function() {
    tplPattern("chart");
  });
  if (tpC) tpC.addEventListener("click", function() {
    tplPattern("candle");
  });
  var freeEx = $("#freeExBtn");
  if (freeEx) freeEx.addEventListener("click", function() {
    $("#tplSd").click();
    $("#fRisk").value = "1";
    $("#fSlReq").checked = true;
    var c = $("#create");
    if (c && c.scrollIntoView) c.scrollIntoView({ block: "start" });
    $("#fTitle").focus({ preventScroll: true });
  });
  var attached = null;
  function drawMsg(text) {
    $("#fDrawMsg").textContent = text || "";
    $("#fDrawRemove").hidden = !attached;
  }
  var fDraw = $("#fDraw");
  if (fDraw) {
    fDraw.addEventListener("change", function() {
      var f = this.files && this.files[0];
      if (!f) return;
      if (f.size > 2e6 || typeof LotwiseDraw === "undefined") {
        attached = null;
        drawMsg(t("drawBad"));
        return;
      }
      var rd = new FileReader();
      rd.onload = function() {
        var packed = [];
        try {
          packed = LT.packDrawings(LotwiseDraw.importJson(String(rd.result || "")).items);
        } catch (e) {
          packed = [];
        }
        attached = packed.length ? packed : null;
        drawMsg(attached ? t("drawOk").replace("{n}", attached.length) : t("drawBad"));
      };
      rd.readAsText(f);
    });
    $("#fDrawRemove").addEventListener("click", function() {
      attached = null;
      fDraw.value = "";
      drawMsg("");
    });
  }
  function readForm() {
    var color = (document.querySelector("input[name=color]:checked") || {}).value;
    var task = {
      v: 1,
      title: $("#fTitle").value.trim(),
      instr: instr.value.trim(),
      school: $("#fSchool").value.trim(),
      color,
      ex: exSel.value,
      sym: symSel.value,
      tf: tfSel.value,
      start: utcMs($("#fStart").value),
      n: Number($("#fN").value),
      cap: Number($("#fCap").value),
      risk: Number($("#fRisk").value),
      lev: Number($("#fLev").value),
      slReq: $("#fSlReq").checked,
      overlay: $("#fOverlay").checked
    };
    if (chSel.value) {
      task.chapter = chSel.value;
      task.cv = 2;
    }
    if ($("#fDue").value) task.due = $("#fDue").value;
    if (attached && attached.length) task.draw = attached;
    if (isFinite(task.start)) task.start = P.tfFloor ? P.tfFloor(task.start, task.tf) : Math.floor(task.start / LT.TFS[task.tf]) * LT.TFS[task.tf];
    return task;
  }
  var FIELD_INPUT = {
    title: "#fTitle",
    instr: "#fInstr",
    school: "#fSchool",
    ex: "#fEx",
    sym: "#fSym",
    tf: "#fTf",
    start: "#fStart",
    n: "#fN",
    cap: "#fCap",
    risk: "#fRisk",
    lev: "#fLev",
    chapter: "#fChapter",
    due: "#fDue"
  };
  function taskUrl(code) {
    return location.origin + LANG_PREFIX + "/trade/?task=" + code;
  }
  function showTask(code, id) {
    var url = taskUrl(code);
    $("#outLink").value = url;
    $("#openLink").href = url;
    $("#outId").textContent = id;
    $("#copyMsg").textContent = "";
    var qrBox = $("#qr");
    qrBox.textContent = "";
    qrBox.setAttribute("aria-label", t("qrAlt"));
    try {
      var q = window.qrcode(0, "L");
      q.addData(url);
      q.make();
      qrBox.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
      qrBox.hidden = false;
    } catch (e) {
      qrBox.hidden = true;
      $("#copyMsg").textContent = t("errQr");
    }
    $("#outBox").hidden = false;
  }
  $("#taskForm").addEventListener("submit", function(ev) {
    ev.preventDefault();
    var err = $("#formErr");
    err.textContent = "";
    document.querySelectorAll("[aria-invalid]").forEach(function(x) {
      x.removeAttribute("aria-invalid");
    });
    var task = readForm();
    var v = LT.validateTask(task, opts);
    if (!v.ok) {
      err.textContent = t("err" + v.error) !== "err" + v.error ? t("err" + v.error) : t("errFORMAT");
      var inp = v.field && FIELD_INPUT[v.field] && $(FIELD_INPUT[v.field]);
      if (inp) {
        inp.setAttribute("aria-invalid", "true");
        inp.focus();
      }
      return;
    }
    var code = LT.encodeTask(v.task, opts), id = LT.taskId(v.task);
    store(LAST_KEY, { code, id });
    showTask(code, id);
    try {
      window.LotwiseStats && LotwiseStats.event("teacher-task");
    } catch (e) {
    }
    if (!$("#revTask").value) {
      $("#revTask").value = taskUrl(code);
      setTaskRef();
    }
    $("#outBox").scrollIntoView({ block: "nearest" });
  });
  $("#copyBtn").addEventListener("click", function() {
    var txt = $("#outLink").value, msg = $("#copyMsg");
    function fallback() {
      var ta = $("#outLink");
      ta.focus();
      ta.select();
      try {
        msg.textContent = document.execCommand("copy") ? t("copied") : t("copyFail");
      } catch (e) {
        msg.textContent = t("copyFail");
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function() {
      msg.textContent = t("copied");
    }, fallback);
    else fallback();
  });
  var state = store(REVIEW_KEY) || { ref: "", results: [] };
  var ref = { id: null, task: null, fromFirst: false };
  var sortKey = "name", sortDir = 1, selected = null, warnings = [];
  function setTaskRef() {
    var raw = $("#revTask").value.trim();
    ref = { id: null, task: null, fromFirst: false };
    if (raw) {
      var m = /[?&]task=([^&#\s]+)/.exec(raw), code = m ? decodeURIComponent(m[1]) : raw;
      if (/^[0-9a-f]{10}$/.test(raw)) ref.id = raw;
      else {
        var d2 = LT.decodeTask(code, {});
        if (d2.ok) {
          ref.id = d2.id;
          ref.task = d2.task;
        } else {
          warnings = [{ text: t("warnTask"), bad: true }];
        }
      }
    }
    state.ref = raw;
    refreshAll();
  }
  $("#revTask").addEventListener("change", function() {
    warnings = [];
    setTaskRef();
  });
  function label(r, fallback) {
    return r && r.name || fallback || "?";
  }
  function addParsed(p, srcName) {
    if (!p.ok) {
      warnings.push({ text: t("warnBad").replace("%n", srcName), bad: true });
      return;
    }
    var r = p.result;
    if (!ref.id) {
      ref.id = r.taskId;
      ref.fromFirst = true;
      if (r.task) ref.task = r.task;
    }
    if (r.taskId !== ref.id) {
      warnings.push({ text: t("warnOther").replace("%n", label(r, srcName)).replace("%i", r.taskId), bad: true });
      return;
    }
    if (!ref.task && r.task) ref.task = r.task;
    if (!p.checksumOk) warnings.push({ text: t("warnChecksum").replace("%n", label(r, srcName)) });
    r._checksumOk = p.checksumOk;
    var dup = state.results.findIndex(function(x) {
      return x.name === r.name && x.finishedAt === r.finishedAt;
    });
    if (dup >= 0) {
      warnings.push({ text: t("warnDup").replace("%n", label(r, srcName)) });
      state.results[dup] = r;
    } else state.results.push(r);
  }
  $("#revFiles").addEventListener("change", function(ev) {
    var files = Array.prototype.slice.call(ev.target.files || []);
    warnings = [];
    Promise.all(files.map(function(f) {
      return (f.size > 5e6 ? Promise.resolve("") : f.text()).then(function(txt) {
        return { name: f.name, text: txt };
      });
    })).then(function(list) {
      list.forEach(function(x) {
        addParsed(LT.parseResult(x.text), x.name);
      });
      ev.target.value = "";
      refreshAll();
    });
  });
  $("#revAdd").addEventListener("click", function() {
    warnings = [];
    var raw = $("#revCodes").value.trim();
    if (!raw) return;
    raw.split(/(?=LWR1\.)/).map(function(s) {
      return s.trim();
    }).filter(Boolean).forEach(function(code, i) {
      addParsed(LT.parseResult(code), "#" + (i + 1));
    });
    $("#revCodes").value = "";
    refreshAll();
  });
  $("#revClear").addEventListener("click", function() {
    state.results = [];
    selected = null;
    warnings = [];
    if (ref.fromFirst) {
      ref = { id: null, task: null, fromFirst: false };
    }
    refreshAll();
  });
  $("#revPrint").addEventListener("click", function() {
    window.print();
  });
  var COLS = [
    { k: "name", l: "colName", get: function(r) {
      return r.name.toLocaleLowerCase();
    } },
    { k: "trades", l: "colTrades", num: true, get: function(r) {
      return r.metrics.trades;
    } },
    { k: "win", l: "colWin", num: true, get: function(r) {
      return r.metrics.winRate;
    }, f: function(r) {
      return fmt(r.metrics.winRate, " %");
    } },
    { k: "avgR", l: "colAvgR", num: true, get: function(r) {
      return r.metrics.avgR;
    }, f: function(r) {
      return fmt(r.metrics.avgR);
    } },
    { k: "net", l: "colNet", num: true, get: function(r) {
      return r.metrics.net;
    }, f: function(r) {
      return fmt(r.metrics.net);
    }, cls: function(r) {
      return r.metrics.net > 0 ? "pos" : r.metrics.net < 0 ? "neg" : "";
    } },
    { k: "dd", l: "colDd", num: true, get: function(r) {
      return r.metrics.maxDd;
    }, f: function(r) {
      return fmt(r.metrics.maxDd, " %");
    } },
    { k: "viol", l: "colViol", num: true, get: function(r) {
      return r.violations.length;
    } },
    { k: "quiz", l: "colQuiz", num: true, get: function(r) {
      return LT.quizPct(r);
    }, f: function(r) {
      var q = LT.quizPct(r);
      return q === null ? "\u2013" : q + " %";
    } }
  ];
  function sorted() {
    var col = COLS.filter(function(c) {
      return c.k === sortKey;
    })[0];
    return state.results.slice().sort(function(a, b) {
      var x = col.get(a), y = col.get(b);
      if (x === null || x === void 0) return 1;
      if (y === null || y === void 0) return -1;
      return (x < y ? -1 : x > y ? 1 : 0) * sortDir;
    });
  }
  function renderWarnings() {
    var ul = $("#revWarn");
    ul.textContent = "";
    warnings.forEach(function(w) {
      ul.appendChild(el("li", { class: w.bad ? "bad" : "" }, w.text));
    });
  }
  function renderInfo() {
    var p = $("#revTaskInfo");
    if (!ref.id) {
      p.textContent = "";
      return;
    }
    p.textContent = (ref.task ? t("taskInfo").replace("%t", ref.task.title) : t("taskInfoId")).replace("%i", ref.id) + (ref.fromFirst ? " " + t("taskFromFirst") : "");
  }
  function renderClass() {
    var box = $("#classBox");
    box.textContent = "";
    if (!state.results.length) {
      box.appendChild(el("p", { class: "muted" }, t("emptyTable")));
      return;
    }
    var s = LT.classSummary(state.results);
    var grid = el("div", { class: "stats" });
    function stat(v, l) {
      var d2 = el("div", { class: "stat" });
      d2.appendChild(el("b", null, v));
      d2.appendChild(el("span", null, l));
      grid.appendChild(d2);
    }
    stat(s.students, t("clsStudents"));
    stat(fmt(s.trades), t("colTrades") + " \xB7 " + t("clsAvg"));
    stat(fmt(s.winRate, " %"), t("colWin") + " \xB7 " + t("clsAvg"));
    stat(fmt(s.avgR), t("colAvgR") + " \xB7 " + t("clsAvg"));
    stat(fmt(s.net), t("colNet") + " \xB7 " + t("clsAvg"));
    stat(fmt(s.maxDd, " %"), t("colDd") + " \xB7 " + t("clsAvg"));
    stat(s.quiz === null ? "\u2013" : fmt(s.quiz, " %"), t("colQuiz") + " \xB7 " + t("clsAvg"));
    box.appendChild(grid);
    var h = el("p", { style: "margin:12px 0 4px;font-weight:600" }, t("clsTop"));
    box.appendChild(h);
    if (!s.topViolations.length) box.appendChild(el("p", { class: "muted" }, t("clsNone")));
    else {
      var ul = el("ul", { id: "topViol" });
      s.topViolations.forEach(function(k) {
        ul.appendChild(el("li", null, t("v_" + k) + ": " + s.violations[k]));
      });
      box.appendChild(ul);
    }
  }
  function renderTable() {
    var has = state.results.length > 0;
    $("#tableWrap").hidden = !has;
    $("#rowHint").hidden = !has;
    var head = $("#resTable thead tr");
    head.textContent = "";
    COLS.forEach(function(c) {
      var th = el("th", { class: c.num ? "num" : "", scope: "col" });
      if (c.k === sortKey) th.setAttribute("aria-sort", sortDir > 0 ? "ascending" : "descending");
      var b = el("button", { type: "button", "data-sort": c.k, "aria-label": t("sortBy").replace("%s", t(c.l)) }, t(c.l) + (c.k === sortKey ? sortDir > 0 ? " \u25B2" : " \u25BC" : ""));
      b.addEventListener("click", function() {
        if (sortKey === c.k) sortDir = -sortDir;
        else {
          sortKey = c.k;
          sortDir = c.k === "name" ? 1 : -1;
        }
        renderTable();
      });
      th.appendChild(b);
      head.appendChild(th);
    });
    var body = $("#resTable tbody");
    body.textContent = "";
    sorted().forEach(function(r) {
      var idx = state.results.indexOf(r);
      var tr = el("tr", { class: "pick", tabindex: "0", "data-idx": String(idx), "aria-selected": String(selected === idx) });
      COLS.forEach(function(c) {
        var td = el("td", { class: (c.num ? "num " : "") + (c.cls ? c.cls(r) : "") }, c.f ? c.f(r) : c.k === "name" ? r.name : c.get(r));
        tr.appendChild(td);
      });
      function pick() {
        selected = idx;
        renderTable();
        renderDetail();
      }
      tr.addEventListener("click", pick);
      tr.addEventListener("keydown", function(e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
      body.appendChild(tr);
    });
  }
  function renderDetail() {
    var box = $("#detail"), r = state.results[selected];
    if (!r) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    $("#dTitle").textContent = r.name;
    var st = $("#dStats");
    st.textContent = "";
    function stat(v, l) {
      var d2 = el("div", { class: "stat" });
      d2.appendChild(el("b", null, v));
      d2.appendChild(el("span", null, l));
      st.appendChild(d2);
    }
    var m = r.metrics;
    stat(m.trades, t("colTrades"));
    stat(fmt(m.winRate, " %"), t("colWin"));
    stat(fmt(m.avgR), t("colAvgR"));
    stat(m.profitFactor === null ? "\u2013" : fmt(m.profitFactor), t("dPf"));
    stat(fmt(m.net), t("colNet"));
    stat(fmt(m.maxDd, " %"), t("colDd"));
    stat(fmt(m.endCap), t("dEnd"));
    stat(r.candles.seen + " / " + r.candles.total, t("dCandles"));
    var qp = LT.quizPct(r);
    stat(qp === null ? "\u2013" : qp + " % (" + r.quiz.correct + "/" + r.quiz.total + ")", t("colQuiz"));
    var fin = new Date(r.finishedAt);
    stat(isNaN(fin) ? "\u2013" : fin.toLocaleString(lang === "pt" ? "pt-BR" : lang), t("dFinished"));
    stat(r._checksumOk === false ? t("checksumBad") : t("checksumOk"), t("dChecksum"));
    var vbox = $("#dViol");
    vbox.textContent = "";
    if (r.violations.length) {
      var p = el("p", { style: "margin:10px 0 0" });
      r.violations.forEach(function(v) {
        p.appendChild(el("span", { class: "tag" }, t("v_" + v.type) + (v.trade ? " \xB7 " + t("trade").replace("%s", v.trade) : "")));
      });
      vbox.appendChild(p);
    }
    var cols = ["#", "dSide", "dEntry", "dExit", "dSl", "dTp", "dQty", "dLev", "dNet", "dR", "dNote"];
    var thead = $("#dTable thead");
    thead.textContent = "";
    var hr = el("tr");
    cols.forEach(function(c) {
      hr.appendChild(el("th", { scope: "col", class: c === "dNote" || c === "dSide" || c === "#" ? "" : "num" }, c === "#" ? "#" : t(c)));
    });
    thead.appendChild(hr);
    var tb = $("#dTable tbody");
    tb.textContent = "";
    if (!r.trades.length) {
      var tr0 = el("tr");
      var td0 = el("td", { colspan: String(cols.length), class: "muted" }, t("noTrades"));
      tr0.appendChild(td0);
      tb.appendChild(tr0);
    }
    r.trades.forEach(function(tr, i) {
      var row = el("tr");
      [
        String(i + 1),
        tr.side === "SHORT" ? t("short") : t("long"),
        fmtAny(tr.entry),
        fmtAny(tr.exit),
        fmtAny(tr.sl),
        fmtAny(tr.tp),
        fmtAny(tr.qty),
        fmtAny(tr.lev) + "\xD7",
        fmtAny(tr.net),
        tr.r === null || tr.r === "" ? "\u2013" : fmt(Number(tr.r)),
        tr.note || "\u2013"
      ].forEach(function(v, j) {
        var cls = j === 0 || j === 1 || j === 10 ? "" : "num";
        if (j === 8) cls += Number(tr.net) > 0 ? " pos" : Number(tr.net) < 0 ? " neg" : "";
        var td = el("td", { class: cls }, v);
        if (j === 10) {
          td.style.whiteSpace = "normal";
          td.style.minWidth = "180px";
        }
        row.appendChild(td);
      });
      tb.appendChild(row);
    });
    drawChart(r);
  }
  var candleCache = {};
  function getJSON(req) {
    var url = typeof req === "string" ? req : req.url;
    var o = typeof req === "string" ? {} : { method: req.method || "GET", headers: req.headers || {}, body: req.body || void 0 };
    return fetch(url, o).then(function(res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    });
  }
  function fetchRange(task) {
    var E0 = P.EXCHANGES[task.ex], plan = P.tfPlan ? P.tfPlan(E0, task.sym, task.tf) : null;
    if (!plan || plan.native) return fetchRangeNative(task);
    var ms = LT.TFS[task.tf], from = task.start, to = task.start + (task.n + 1) * ms, sms = P.TF_MS[plan.tf];
    var small = { ex: task.ex, sym: task.sym, tf: plan.tf, start: from, n: Math.round((to - from) / sms) - 1 };
    return fetchRangeNative(small, sms).then(function(rows) {
      return P.aggregateCandles(rows, task.tf, plan.tf).filter(function(c) {
        return c.t >= from && c.t < to;
      }).map(function(c) {
        return { t: c.t, o: Number(c.o), h: Number(c.h), l: Number(c.l), c: Number(c.c) };
      });
    });
  }
  function fetchRangeNative(task, msOverride) {
    var key = task.ex + task.sym + task.tf + task.start + task.n;
    if (candleCache[key]) return Promise.resolve(candleCache[key]);
    var E = P.EXCHANGES[task.ex], ms = msOverride || LT.TFS[task.tf], from = task.start, to = task.start + (task.n + 1) * ms, out = [];
    var style = E.rangeStyle || (task.ex === "binance" ? "forward" : "backward");
    function done() {
      var seen = {};
      var list = out.filter(function(c) {
        return c.t >= from && c.t < to && !seen[c.t] && (seen[c.t] = 1);
      }).sort(function(a, b2) {
        return a.t - b2.t;
      }).map(function(c) {
        return { t: c.t, o: Number(c.o), h: Number(c.h), l: Number(c.l), c: Number(c.c) };
      });
      candleCache[key] = list;
      return list;
    }
    var guard = 0;
    if (style === "forward") {
      var s = from;
      var step = function() {
        if (s >= to || guard++ > 20) return Promise.resolve(done());
        return getJSON(E.klinesUrl(task.sym, task.tf, { start: s, end: to - 1, limit: E.maxPerRequest || 1500 })).then(function(raw) {
          var part = E.parseKlines(raw);
          if (!part.length) return done();
          part.forEach(function(c) {
            out.push(c);
          });
          s = part[part.length - 1].t + ms;
          return part.length < (E.maxPerRequest || 1500) ? done() : step();
        });
      };
      return step();
    }
    if (style === "hl_snapshot") {
      return getJSON(E.klinesUrl(task.sym, task.tf, { start: from, end: to, limit: 5e3 })).then(function(raw) {
        E.parseKlines(raw).forEach(function(c) {
          out.push(c);
        });
        return done();
      });
    }
    if (style === "end_limit") {
      var end = to;
      var stepE = function() {
        if (end <= from || guard++ > 40) return Promise.resolve(done());
        return getJSON(E.klinesUrl(task.sym, task.tf, { end: end - 1, limit: 200 })).then(function(raw) {
          var part = E.parseKlines(raw);
          if (!part.length) return done();
          part.forEach(function(c) {
            out.push(c);
          });
          end = part[0].t;
          return part.length < 50 ? done() : stepE();
        });
      };
      return stepE();
    }
    var b = Math.min(to, Date.now());
    var stepB = function() {
      if (b <= from || guard++ > 40) return Promise.resolve(done());
      return getJSON(E.klinesUrl(task.sym, task.tf, { history: true, before: b, limit: 100 })).then(function(raw) {
        var part = E.parseKlines(raw);
        if (!part.length) return done();
        part.forEach(function(c) {
          out.push(c);
        });
        b = part[0].t;
        return stepB();
      });
    };
    return stepB();
  }
  var chartToken = 0;
  var view = null, fsDone = false;
  function renderView() {
    var box = $("#dChart");
    if (!view) return;
    var win = view.cs.slice(view.a, view.a + view.n);
    var fsOn = box.classList.contains("lw-fs-grow-host");
    var wide = fsOn ? Math.max(600, Math.round(360 * (box.clientWidth || 900) / Math.max(200, (box.clientHeight || 360) - 24))) : 0;
    box.innerHTML = chartSvg(win, view.trades, view.task, wide);
    var svg = box.querySelector("svg");
    if (svg && box.classList.contains("lw-fs-grow-host")) svg.classList.add("lw-fs-grow");
  }
  function clampView() {
    var len = view.cs.length;
    view.n = Math.max(Math.min(10, len), Math.min(len, Math.round(view.n)));
    view.a = Math.max(0, Math.min(len - view.n, Math.round(view.a)));
  }
  function setupChartTouch() {
    if (fsDone || typeof LotwiseChartTouch === "undefined") return;
    fsDone = true;
    var box = $("#dChart"), CT = LotwiseChartTouch, panRest = 0;
    CT.gestures(box, {
      zoom: function(f, x) {
        if (!view) return;
        var w = box.clientWidth || 1, frac = Math.max(0, Math.min(1, x / w)), mid = view.a + view.n * frac;
        view.n = view.n / f;
        clampView();
        view.a = mid - view.n * frac;
        clampView();
        renderView();
      },
      pan: function(dx) {
        if (!view) return;
        var per = (box.clientWidth || 1) / view.n;
        panRest += dx / per;
        var step = Math.trunc(panRest);
        if (!step) return;
        panRest -= step;
        view.a -= step;
        clampView();
        renderView();
      },
      reset: function() {
        if (!view) return;
        view.a = 0;
        view.n = view.cs.length;
        renderView();
      }
    });
    box.addEventListener("wheel", function(e) {
      if (!view) return;
      e.preventDefault();
      var r = box.getBoundingClientRect(), frac = (e.clientX - r.left) / (r.width || 1), mid = view.a + view.n * frac;
      view.n = view.n * (e.deltaY < 0 ? 1 / 1.15 : 1.15);
      clampView();
      view.a = mid - view.n * frac;
      clampView();
      renderView();
    }, { passive: false });
    var frame = document.createElement("div");
    frame.className = "chart-frame";
    box.parentNode.insertBefore(frame, box);
    frame.appendChild(box);
    CT.fullscreen(frame, {
      host: frame,
      before: box,
      id: "dChartFs",
      reserve: 70,
      onChange: function(on) {
        box.classList.toggle("lw-fs-grow-host", on);
        renderView();
      }
    });
    CT.hint(frame.parentNode, frame.nextSibling);
  }
  function drawChart(r) {
    setupChartTouch();
    var box = $("#dChart"), task = r.task || ref.task, tok = ++chartToken;
    box.textContent = "";
    if (!task) {
      box.appendChild(el("p", { class: "muted", style: "padding:12px" }, t("chartNoTask")));
      return;
    }
    box.appendChild(el("p", { class: "muted", style: "padding:12px" }, t("chartLoading")));
    fetchRange(task).then(function(cs) {
      if (tok !== chartToken) return;
      if (!cs.length) throw new Error("NO_DATA");
      view = { cs, trades: r.trades, task, a: 0, n: cs.length };
      renderView();
    }).catch(function() {
      if (tok !== chartToken) return;
      box.textContent = "";
      box.appendChild(el("p", { class: "muted", style: "padding:12px" }, t("chartFail")));
    });
  }
  function chartSvg(cs, trades, task, wide) {
    var W = wide || 900, H = 360, padL = 8, padR = 64, padT = 12, padB = 22;
    var ms = LT.TFS[task.tf];
    var lo = Infinity, hi = -Infinity;
    cs.forEach(function(c) {
      lo = Math.min(lo, c.l);
      hi = Math.max(hi, c.h);
    });
    trades.forEach(function(tr) {
      [tr.sl, tr.entry, tr.exit].forEach(function(x2) {
        var n = Number(x2);
        if (x2 !== null && x2 !== "" && isFinite(n) && n > 0) {
          lo = Math.min(lo, n);
          hi = Math.max(hi, n);
        }
      });
    });
    var pad = (hi - lo) * 0.05 || hi * 0.01;
    lo -= pad;
    hi += pad;
    var cw = (W - padL - padR) / cs.length;
    function x(tm) {
      return padL + ((tm - cs[0].t) / ms + 0.5) * cw;
    }
    function y(p) {
      return padT + (hi - p) / (hi - lo) * (H - padT - padB);
    }
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + t("dChart").replace(/"/g, "") + '">';
    for (var g = 0; g <= 4; g++) {
      var pv = lo + (hi - lo) * g / 4, gy = y(pv);
      s += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + gy.toFixed(1) + '" y2="' + gy.toFixed(1) + '" stroke="#2A3630" stroke-width="1"/>';
      s += '<text x="' + (W - padR + 6) + '" y="' + (gy + 4).toFixed(1) + '" fill="#A1AAA3" font-size="11" direction="ltr">' + nfAny.format(Number(pv.toPrecision(6))) + "</text>";
    }
    cs.forEach(function(c, i) {
      var cx = padL + (i + 0.5) * cw, up = c.c >= c.o, col = up ? "#35C982" : "#F43F5E";
      s += '<line x1="' + cx.toFixed(1) + '" x2="' + cx.toFixed(1) + '" y1="' + y(c.h).toFixed(1) + '" y2="' + y(c.l).toFixed(1) + '" stroke="' + col + '" stroke-width="1"/>';
      var bt = y(Math.max(c.o, c.c)), bh = Math.max(1, Math.abs(y(c.o) - y(c.c)));
      s += '<rect x="' + (cx - Math.max(1, cw * 0.35)).toFixed(1) + '" y="' + bt.toFixed(1) + '" width="' + Math.max(1.5, cw * 0.7).toFixed(1) + '" height="' + bh.toFixed(1) + '" fill="' + col + '"/>';
    });
    trades.forEach(function(tr, i) {
      var x1 = x(tr.open), x2 = tr.close ? x(tr.close) : W - padR, ye = y(Number(tr.entry)), long = tr.side !== "SHORT";
      if (tr.sl !== null && tr.sl !== "" && isFinite(Number(tr.sl))) {
        s += '<line x1="' + x1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y1="' + y(Number(tr.sl)).toFixed(1) + '" y2="' + y(Number(tr.sl)).toFixed(1) + '" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="5 4"/>';
      }
      if (tr.exit !== null && isFinite(Number(tr.exit))) {
        var yx = y(Number(tr.exit));
        s += '<line x1="' + x1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y1="' + ye.toFixed(1) + '" y2="' + yx.toFixed(1) + '" stroke="#E4E8E5" stroke-width="1" stroke-dasharray="2 3"/>';
        s += '<circle cx="' + x2.toFixed(1) + '" cy="' + yx.toFixed(1) + '" r="5" fill="' + (Number(tr.net) >= 0 ? "#35C982" : "#F43F5E") + '" stroke="#fff" stroke-width="1.5"/>';
      }
      var tri = long ? "M" + x1 + "," + (ye - 1) + " l-7,12 l14,0 z" : "M" + x1 + "," + (ye + 1) + " l-7,-12 l14,0 z";
      s += '<path d="' + tri + '" fill="#35C982" stroke="#fff" stroke-width="1.5"/>';
      s += '<text x="' + (x1 + 8).toFixed(1) + '" y="' + (long ? ye + 22 : ye - 14).toFixed(1) + '" fill="#E4E8E5" font-size="12" font-weight="700">' + (i + 1) + "</text>";
    });
    var d0 = new Date(cs[0].t), d1 = new Date(cs[cs.length - 1].t);
    s += '<text x="' + padL + '" y="' + (H - 6) + '" fill="#A1AAA3" font-size="11" direction="ltr">' + d0.toISOString().slice(0, 16).replace("T", " ") + " UTC</text>";
    s += '<text x="' + (W - padR) + '" y="' + (H - 6) + '" fill="#A1AAA3" font-size="11" text-anchor="end" direction="ltr">' + d1.toISOString().slice(0, 16).replace("T", " ") + " UTC</text>";
    return s + "</svg>";
  }
  $("#revCsv").addEventListener("click", function() {
    if (!state.results.length) return;
    var csv = LT.buildCsv(sorted(), COLS.map(function(c) {
      return t(c.l);
    }), lang);
    var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    var a = el("a", { href: URL.createObjectURL(blob), download: t("csvFile") + "-" + (ref.id || "task") + ".csv" });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() {
      URL.revokeObjectURL(a.href);
    }, 2e3);
  });
  function persist() {
    var copy = { ref: state.ref, results: state.results };
    store(REVIEW_KEY, copy);
  }
  function refreshAll() {
    renderWarnings();
    renderInfo();
    renderClass();
    renderTable();
    if (selected !== null && !state.results[selected]) selected = null;
    renderDetail();
    persist();
  }
  var last = store(LAST_KEY);
  if (state.ref) $("#revTask").value = state.ref;
  else if (last && last.code) $("#revTask").value = taskUrl(last.code);
  var keep = state.results;
  state.results = [];
  setTaskRef();
  keep.forEach(function(r) {
    addParsed(LT.parseResult(JSON.stringify(stripLocal(r))), r.name);
  });
  warnings = warnings.filter(function(w) {
    return w.bad;
  });
  refreshAll();
  function stripLocal(r) {
    var c = JSON.parse(JSON.stringify(r));
    delete c._checksumOk;
    return c;
  }
  if (last && last.code) {
    var d = LT.decodeTask(last.code, opts);
    if (d.ok) showTask(last.code, d.id);
  }
})();
