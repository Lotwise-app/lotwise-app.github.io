/* Lotwise /pro/ – funding, open interest, long/short ratio, liquidations, basis, volatility, correlation.
   Public endpoints only, everything in the browser. No signals. */
(function () {
  "use strict";
  if (typeof ProData === "undefined" || typeof LotwisePro === "undefined") return;
  var P = LotwisePro, D = ProData, M = LotwiseProMath, C = ProCharts;
  var t = P.t, L = P.lang();
  var REFRESH = 60000;
  var EX_COLORS = { okx: "#E4E8E5", bybit: "#F59E0B", binance: "#FACC15", bitget: "#22D3EE", gate: "#A1AAA3", hyperliquid: "#35C982" };
  var LEARN = (L === "en" ? "/" : "/" + L + "/") + "learn/#lex-";
  var HELP = {
    funding: { text: "fundExplain", lex: "funding", lex2: "annualized-funding" },
    oi: { text: "oiExplain", lex: "open-interest" },
    ls: { text: "lsExplain", lex: "long-short-ratio" },
    liq: { text: "liqExplain", lex: "liquidation" },
    basis: { text: "basisExplain", lex: "basis" },
    vol: { text: "volExplain", lex: "atr", lex2: "realized-volatility" },
    corr: { text: "corrExplain", lex: "correlation" }
  };

  var state = { market: "BTC", corrDays: 30, corrSel: null, busy: false, nextAt: 0, funding: {}, daily: {} };
  try {
    var saved = localStorage.getItem("lw_pro_market");
    if (saved && D.market(saved)) state.market = saved;
  } catch (e) {}

  function $(id) { return document.getElementById(id); }
  function esc(s) { return P.esc(s); }
  function unavailable() {
    var retry = window.LotwiseState ? ' <button type="button" class="lw-btn lw-btn-secondary lw-btn-sm" data-pro-retry>' + esc(window.LotwiseState.t("retry")) + "</button>" : "";
    return '<div class="unav lw-state lw-state-error" role="status" data-lw-state="error"><span class="lw-state-msg">' + esc(t("unavailable")) + "</span>" + retry + "</div>";
  }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-pro-retry]") : null;
    if (b) refresh(true);
  });
  function src(source, ts) {
    return '<p class="src" title="' + esc(P.fmtUtc(ts)) + '">' + esc(t("source", { src: source, time: P.fmtTime(ts, true) })) + " " + esc(t("yourTime")) + "</p>";
  }
  function mName(id) { return id === "XAU" ? "XAU · " + t("gold") : id === "XAG" ? "XAG · " + t("silver") : id; }
  function cls(v) { return v == null ? "" : v > 0 ? "pos" : v < 0 ? "neg" : ""; }
  function pct(v, d, sign) { return P.fmtPct(v, d, L, sign); }

  // ------------------------------------------------------------- help buttons
  document.querySelectorAll("section[data-help]").forEach(function (sec) {
    var key = sec.getAttribute("data-help"), h = HELP[key], h2 = sec.querySelector("h2");
    if (!h || !h2) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "qbtn"; b.textContent = "?";
    b.setAttribute("aria-label", t("help")); b.title = t("help");
    b.setAttribute("aria-expanded", "false");
    var box = document.createElement("div");
    box.className = "help"; box.hidden = true; box.id = "help_" + key;
    b.setAttribute("aria-controls", box.id);
    var links = '<a href="' + LEARN + h.lex + '">' + esc(t("learnLink")) + "</a>";
    box.innerHTML = "<p>" + esc(t(h.text)) + "</p><p>" + links + "</p>";
    b.addEventListener("click", function () {
      box.hidden = !box.hidden;
      b.setAttribute("aria-expanded", box.hidden ? "false" : "true");
    });
    h2.appendChild(b);
    h2.parentNode.insertBefore(box, h2.nextSibling);
  });

  // ------------------------------------------------------------ market picker
  var mk = $("mkts");
  function addTab(m) {
    var b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "tab"); b.dataset.m = m.id;
    b.textContent = m.id;
    if (m.id === "XAU") b.title = t("gold");
    if (m.id === "XAG") b.title = t("silver");
    b.addEventListener("click", function () {
      state.market = m.id;
      try { localStorage.setItem("lw_pro_market", m.id); } catch (e) {}
      markTabs();
      renderMarket(false);
    });
    mk.appendChild(b);
    return b;
  }
  D.MARKETS.forEach(addTab);
  /* v4.1.0: any coin of the daily pair list (all exchanges) */
  if (typeof LotwiseSymbols !== "undefined" && typeof LotwiseSymbolsUI !== "undefined" && D.addMarket) {
    var TS = LotwiseSymbolsUI.L(L), symPicker = null;
    var allBtn = document.createElement("button");
    allBtn.type = "button"; allBtn.className = "btn ghost lwsym-btn"; allBtn.id = "proAllPairs";
    allBtn.textContent = TS.allPairs; allBtn.setAttribute("aria-expanded", "false"); allBtn.setAttribute("aria-controls", "proPairsPop");
    mk.parentNode.insertBefore(allBtn, mk.nextSibling);
    var pop = document.createElement("div");
    pop.id = "proPairsPop"; pop.className = "lwsym-pop"; pop.hidden = true; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-labelledby", "proPairsTitle");
    pop.innerHTML = '<div class="lwsym-pop-head"><h2 id="proPairsTitle">' + esc(TS.allPairs) + '</h2><button type="button" class="btn ghost" id="proPairsClose">' + esc(TS.close) + '</button></div><div id="proPairsBox"></div><p class="lwsym-msg" id="proPairsMsg" role="status" hidden></p>';
    allBtn.parentNode.insertBefore(pop, allBtn.nextSibling);
    var selectAdded = function (id) {
      var b = mk.querySelector('button[data-m="' + id + '"]');
      if (b) b.click();
    };
    var togglePop = function (open) {
      open = open == null ? pop.hidden : open;
      pop.hidden = !open; allBtn.setAttribute("aria-expanded", String(open));
      if (!open) { allBtn.focus(); return; }
      if (!symPicker) symPicker = LotwiseSymbolsUI.picker($("proPairsBox"), { lang: L, type: "perp", idPrefix: "prosym", onPick: function (p) {
        var m = D.addMarket(LotwiseSymbols.current(), p.base);
        if (!m) { var msg = $("proPairsMsg"); msg.textContent = TS.perpOnly.replace("{ex}", p.exName); msg.hidden = false; return; }
        if (!mk.querySelector('button[data-m="' + m.id + '"]')) addTab(m);
        pop.hidden = true; allBtn.setAttribute("aria-expanded", "false");
        selectAdded(m.id);
      } });
      setTimeout(function () { if (symPicker) symPicker.input.focus(); }, 0);
    };
    allBtn.addEventListener("click", function () { togglePop(); });
    pop.addEventListener("click", function (e) { if (e.target.id === "proPairsClose") togglePop(false); });
    pop.addEventListener("keydown", function (e) { if (e.key === "Escape") togglePop(false); });
    // a remembered coin from the full list: add it once the list is there
    try {
      var want = localStorage.getItem("lw_pro_market");
      if (want && !D.market(want)) LotwiseSymbols.load().then(function (st) { var m = D.addMarket(st, want); if (m) { addTab(m); selectAdded(m.id); } }, function () {});
    } catch (e) {}
  }
  function markTabs() {
    mk.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.m === state.market ? "true" : "false"); });
  }
  markTabs();
  $("autoNote").textContent = t("autoUpdate");
  $("refresh").textContent = t("updateNow");

  // ------------------------------------------------------------------ funding
  function loadFunding(force) {
    return Promise.all(D.EXCHANGES.map(function (ex) {
      return D.funding(ex, force).then(function (r) { state.funding[ex] = r; }, function () { state.funding[ex] = { error: true }; });
    }));
  }
  function ivText(row) {
    if (!row.intervalH) return { txt: "—", note: t("iv_unknown") };
    var note = row.intervalSrc === "standard" ? t("iv_standard") : row.intervalSrc === "doc" ? t("iv_doc") : t("iv_api");
    return { txt: t("hours", { h: P.fmtNum(row.intervalH, row.intervalH % 1 ? 2 : 0, L) }), note: note };
  }
  function renderFunding() {
    var id = state.market;
    var h = '<div class="tablewrap"><table><thead><tr><th>' + esc(t("colExchange")) + "</th><th>" + esc(t("colRate")) + "</th><th>" +
      esc(t("colInterval")) + "</th><th>" + esc(t("colAnnual")) + "</th><th>" + esc(t("colNext")) + "</th><th>" + esc(t("colAsOf")) + "</th></tr></thead><tbody>";
    D.EXCHANGES.forEach(function (ex) {
      var f = state.funding[ex];
      var name = esc(D.EX_NAMES[ex]);
      if (!f) { h += "<tr><td>" + name + '</td><td colspan="5">' + esc(t("loading")) + "</td></tr>"; return; }
      if (f.error) { h += '<tr data-ex="' + ex + '"><td>' + name + '</td><td colspan="5" class="unav">' + esc(t("unavailable")) + "</td></tr>"; return; }
      var row = f.data[id];
      if (!row || row.rate == null) { h += '<tr data-ex="' + ex + '"><td>' + name + '</td><td colspan="4"><small>' + esc(t("notListed")) + "</small></td><td><small>" + esc(P.fmtTime(f.ts)) + "</small></td></tr>"; return; }
      var iv = ivText(row);
      var ann = M.annualizeFunding(row.rate, row.intervalH);
      h += '<tr data-ex="' + ex + '"><td>' + name + '</td><td class="num ' + cls(row.rate) + '">' + pct(row.rate * 100, 4, true) +
        '</td><td class="num" title="' + esc(iv.note) + '">' + esc(iv.txt) + "<br><small>" + esc(iv.note) + "</small></td>" +
        '<td class="num ' + cls(ann) + '">' + pct(ann, 2, true) + "</td>" +
        '<td class="num" title="' + esc(row.next ? P.fmtUtc(row.next) : "") + '">' + esc(row.next ? P.fmtTime(row.next, true) : "—") + "</td>" +
        '<td class="num" title="' + esc(P.fmtUtc(f.ts)) + '">' + esc(P.fmtTime(f.ts)) + "</td></tr>";
    });
    h += "</tbody></table></div>";
    h += '<p class="note">' + esc(t("annualNote")) + " " + esc(t("yourTime")) + "</p>";
    $("fundingBody").innerHTML = h;
    renderFundingAll();
  }
  function renderFundingAll() {
    var h = '<h3 style="font-size:15px;margin:16px 0 6px">' + esc(t("allMarkets")) + '</h3><div class="tablewrap"><table><thead><tr><th></th>';
    D.EXCHANGES.forEach(function (ex) { h += "<th>" + esc(D.EX_NAMES[ex]) + "</th>"; });
    h += "</tr></thead><tbody>";
    D.MARKETS.forEach(function (m) {
      h += "<tr><td>" + esc(mName(m.id)) + "</td>";
      D.EXCHANGES.forEach(function (ex) {
        var f = state.funding[ex];
        if (!f) { h += "<td>…</td>"; return; }
        if (f.error) { h += '<td title="' + esc(t("unavailable")) + '"><small>—</small></td>'; return; }
        var row = f.data[m.id];
        var ann = row ? M.annualizeFunding(row.rate, row.intervalH) : null;
        h += ann == null ? "<td><small>" + (row ? "—" : esc(t("notListed"))) + "</small></td>" : '<td class="num ' + cls(ann) + '">' + pct(ann, 1, true) + "</td>";
      });
      h += "</tr>";
    });
    h += "</tbody></table></div>";
    var ts = D.EXCHANGES.map(function (ex) { var f = state.funding[ex]; return f && !f.error ? f.ts : 0; }).filter(Boolean);
    if (ts.length) h += src(D.EXCHANGES.filter(function (ex) { var f = state.funding[ex]; return f && !f.error; }).map(function (ex) { return D.EX_NAMES[ex]; }).join(", "), Math.min.apply(null, ts));
    $("fundAll").innerHTML = h;
  }
  function loadFundingHistory() {
    var id = state.market, out = [];
    return Promise.all(D.EXCHANGES.map(function (ex) {
      var f = state.funding[ex];
      if (!f || f.error || !f.data[id]) return null;
      return D.fundingHistory(ex, id).then(function (r) { if (r.data.length > 1) out.push({ ex: ex, r: r }); }, function () {});
    })).then(function () {
      if (id !== state.market) return;
      var cv = $("fundHist");
      var series = out.map(function (o) { return { color: EX_COLORS[o.ex], pts: o.r.data.map(function (p) { return { t: p.t, v: p.rate * 100 }; }) }; });
      $("fundLegend").innerHTML = '<span>' + esc(t("fundHist")) + "</span>" + out.map(function (o) {
        return '<span><i style="background:' + EX_COLORS[o.ex] + '"></i>' + esc(D.EX_NAMES[o.ex]) + "</span>";
      }).join("");
      if (!series.length || !C.line(cv, series, { zero: true, left: 70, fmtY: function (v) { return P.fmtNum(v, 4, L) + "%"; }, fmtX: function (x) { return P.fmtTime(x, true); } })) C.message(cv, t("unavailable"));
    });
  }

  // -------------------------------------------------------------- open interest
  function renderOi(force) {
    var id = state.market, el = $("oiBody");
    return D.openInterest(id, force).then(function (d) {
      if (id !== state.market) return;
      var h = "";
      if (d.cur) {
        h += '<p class="note">' + esc(t("oiNow")) + '</p><div class="kv">' +
          "<div><span>" + esc(t("oiContracts")) + '</span><b class="num">' + P.fmtNum(d.cur.oi, 0, L) + "</b></div>" +
          "<div><span>" + esc(t("oiCoin")) + '</span><b class="num">' + P.fmtNum(d.cur.oiCcy, 2, L) + " " + esc(id) + "</b></div>" +
          "<div><span>" + esc(t("oiUsd")) + '</span><b class="num">' + P.fmtUsd(d.cur.oiUsd, L) + " $</b></div></div>" + src("OKX", d.cur.t || d.curTs);
      } else {
        h += '<p class="note">' + esc(t("oiNow")) + "</p>" + unavailable();
      }
      if (d.hist) {
        var pts = d.hist.filter(function (p) { return p.oi != null; }).map(function (p) { return { t: p.t, v: p.oi }; });
        var c1 = M.changeOver(pts, 1), c24 = M.changeOver(pts, 24);
        h += '<div class="kv"><div><span>' + esc(t("ch1h")) + '</span><b class="num ' + cls(c1) + '">' + pct(c1, 2, true) + "</b></div>" +
          "<div><span>" + esc(t("ch24h")) + '</span><b class="num ' + cls(c24) + '">' + pct(c24, 2, true) + "</b></div></div>" +
          '<canvas class="mini" id="oiChart" aria-label="' + esc(t("oi7d")) + '"></canvas><p class="note">' + esc(t("oi7d")) + "</p>" +
          src("Gate", pts.length ? pts[pts.length - 1].t : d.histTs) + '<p class="note">' + esc(t("corsNote")) + "</p>";
        el.innerHTML = h;
        if (!C.line($("oiChart"), [{ color: "#35C982", fill: "rgba(53,201,130,.12)", pts: pts }], { fmtY: function (v) { return P.fmtUsd(v, L); }, fmtX: function (x) { return P.fmtTime(x, true); } })) C.message($("oiChart"), t("unavailable"));
      } else {
        el.innerHTML = h + '<p class="note">' + esc(t("ch24h")) + "</p>" + unavailable();
      }
    }, function () { if (id === state.market) el.innerHTML = unavailable(); });
  }

  // ----------------------------------------------------------- long/short ratio
  function renderLs(force) {
    var id = state.market, el = $("lsBody");
    return D.longShort(id, force).then(function (r) {
      if (id !== state.market) return;
      var d = r.data, last = d[d.length - 1];
      var longShare = last.v / (1 + last.v) * 100;
      el.innerHTML = '<div class="kv"><div><span>' + esc(t("lsNow")) + '</span><b class="num">' + P.fmtNum(last.v, 2, L) + "</b></div></div>" +
        '<p class="note">' + esc(t("lsShare", { l: P.fmtNum(longShare, 0, L), s: P.fmtNum(100 - longShare, 0, L) })) + "</p>" +
        src(r.source, last.t) + '<canvas class="mini" id="lsChart"></canvas><p class="note">' + esc(t("lsChart", { d: Math.max(1, Math.round(d.length / 24)) })) + "</p>" +
        '<p class="note">' + esc(t("corsNote")) + "</p>";
      C.line($("lsChart"), [{ color: "#A1AAA3", pts: d }], { fmtY: function (v) { return P.fmtNum(v, 2, L); }, fmtX: function (x) { return P.fmtTime(x, true); } });
    }, function () { if (id === state.market) el.innerHTML = unavailable(); });
  }

  // ---------------------------------------------------------------- liquidations
  function renderLiq(force) {
    var id = state.market, el = $("liqBody");
    var okx = null, gate = null;
    return Promise.all([
      D.liquidations(id, force).then(function (r) { okx = r; }, function () {}),
      D.gateStats(id, force).then(function (r) { gate = r; }, function () {})
    ]).then(function () {
      if (id !== state.market) return;
      var now = Date.now(), h = "";
      function pair(label, L1, S1, extra) {
        return "<div><span>" + esc(label) + '</span><b class="num">' + esc(t("liqLong")) + ": " + P.fmtUsd(L1, L) + ' $</b><br><b class="num">' +
          esc(t("liqShort")) + ": " + P.fmtUsd(S1, L) + " $</b>" + (extra || "") + "</div>";
      }
      h += '<h3 style="font-size:15px;margin:4px 0 6px">' + esc(t("liqOkxList")) + "</h3>";
      if (okx) {
        var d = okx.data;
        var sums = M.liqSums(d.list, now, d.coveredFrom);
        var inc = function (w) { return w.complete ? "" : '<br><small>' + esc(t("liqIncomplete", { time: d.coveredFrom ? P.fmtTime(d.coveredFrom, true) : "—" })) + "</small>"; };
        h += '<div class="kv">' + pair(t("liq1h"), sums.h1.long, sums.h1.short, inc(sums.h1)) + pair(t("liq24h"), sums.h24.long, sums.h24.short, inc(sums.h24)) + "</div>";
        var top = d.list.filter(function (q) { return q.t >= now - 86400000; }).slice().sort(function (a, b) { return b.usd - a.usd; }).slice(0, 8);
        if (top.length) {
          h += '<p class="note">' + esc(t("liqLatest")) + '</p><div class="tablewrap"><table><thead><tr><th>' + esc(t("colTime")) + "</th><th>" +
            esc(t("colSide")) + "</th><th>" + esc(t("colPrice")) + "</th><th>" + esc(t("colSizeUsd")) + "</th></tr></thead><tbody>";
          top.forEach(function (q) {
            h += '<tr><td class="num" title="' + esc(P.fmtUtc(q.t)) + '">' + esc(P.fmtTime(q.t, true)) + "</td><td>" + esc(q.side === "long" ? t("liqLong") : t("liqShort")) +
              '</td><td class="num">' + P.fmtPrice(q.px, L) + '</td><td class="num">' + P.fmtUsd(q.usd, L) + " $</td></tr>";
          });
          h += "</tbody></table></div>";
        } else {
          h += '<p class="note">' + esc(t("liqNone")) + "</p>";
        }
        h += src("OKX", okx.ts) + '<p class="note">' + esc(t("liqCoverage", { time: d.coveredFrom ? P.fmtTime(d.coveredFrom, true) : "—" })) + "</p>";
      } else {
        h += unavailable();
      }
      h += '<h3 style="font-size:15px;margin:14px 0 6px">' + esc(t("liqGate")) + "</h3>";
      if (gate && gate.data.length) {
        var rows = gate.data, lastRow = rows[rows.length - 1], day = rows.slice(-24);
        var sumL = 0, sumS = 0;
        day.forEach(function (x) { sumL += x.longLiq || 0; sumS += x.shortLiq || 0; });
        h += '<div class="kv">' + pair(t("liqHour", { time: P.fmtTime(lastRow.t, true) }), lastRow.longLiq || 0, lastRow.shortLiq || 0) +
          pair(t("liq24hFrom", { time: P.fmtTime(day[0].t, true) }), sumL, sumS) + "</div>" + src("Gate", gate.ts);
      } else {
        h += unavailable();
      }
      h += '<p class="note">' + esc(t("liqLimits")) + "</p>";
      el.innerHTML = h;
    });
  }

  // ----------------------------------------------------------------------- basis
  function renderBasis(force) {
    var id = state.market, el = $("basisBody");
    return D.basis(id, force).then(function (r) {
      if (id !== state.market) return;
      var d = r.data, now = Date.now(), h = '<div class="kv">';
      var b = M.basisPct(d.perp, d.spot);
      if (b != null) {
        h += "<div><span>" + esc(t("basisPerp")) + '</span><b class="num ' + cls(b) + '">' + pct(b, 3, true) + "</b><br><small class=\"num\">" +
          P.fmtPrice(d.perp, L) + " / " + P.fmtPrice(d.spot, L) + "</small></div>";
      }
      d.futures.forEach(function (f) {
        var bq = M.basisPct(f.last, d.index), aq = M.annualizedBasis(f.last, d.index, f.exp, now);
        var days = Math.max(0, Math.round((f.exp - now) / 86400000));
        h += "<div><span>" + esc(t("basisQuarter")) + " · " + esc(f.instId) + '</span><b class="num ' + cls(bq) + '">' + pct(bq, 3, true) + "</b><br><small>" +
          esc(t("basisAnnual", { v: pct(aq, 2, true) })) + "<br>" + esc(t("basisExpiry", { date: P.fmtTime(f.exp, true), d: days })) + "</small></div>";
      });
      h += "</div>";
      if (b == null) h += '<p class="note">' + esc(t("basisNoSpot")) + "</p>";
      if (!d.futures.length) h += '<p class="note">' + esc(t("basisNoFut")) + "</p>";
      h += src(r.source, r.ts);
      el.innerHTML = h;
    }, function () { if (id === state.market) el.innerHTML = unavailable(); });
  }

  // ------------------------------------------------------------------ volatility
  function renderVol() {
    var id = state.market, el = $("volBody");
    var tfs = ["1h", "4h", "1d"], res = {};
    return Promise.all(tfs.map(function (tf) {
      return D.candles(id, tf, 100).then(function (r) { res[tf] = r; }, function () { res[tf] = null; });
    })).then(function () {
      if (id !== state.market) return;
      if (!res["1h"] && !res["4h"] && !res["1d"]) { el.innerHTML = unavailable(); return; }
      var h = '<div class="tablewrap"><table><thead><tr><th>' + esc(t("volTf")) + "</th><th>" + esc(t("volAtr")) + "</th><th>" + esc(t("volAtrPct")) + "</th></tr></thead><tbody>";
      var srcs = [], tsMin = Infinity;
      tfs.forEach(function (tf) {
        var r = res[tf];
        if (!r) { h += "<tr><td>" + tf + '</td><td colspan="2" class="unav">' + esc(t("unavailable")) + "</td></tr>"; return; }
        var a = M.atr(r.data, 14), last = r.data[r.data.length - 1].c;
        h += "<tr><td>" + tf + '</td><td class="num">' + P.fmtPrice(a, L) + '</td><td class="num">' + pct(a != null && last ? a / last * 100 : null, 2) + "</td></tr>";
        if (srcs.indexOf(r.source) < 0) srcs.push(r.source);
        tsMin = Math.min(tsMin, r.ts);
      });
      h += "</tbody></table></div>";
      if (res["1d"]) {
        var closes = res["1d"].data.map(function (c) { return c.c; });
        var rv7 = M.realizedVol(closes, 7), rv30 = M.realizedVol(closes, 30);
        h += '<div class="kv" style="margin-top:10px"><div><span>' + esc(t("volRv7")) + '</span><b class="num">' + esc(t("volPerYear", { v: pct(rv7, 1) })) + "</b></div>" +
          "<div><span>" + esc(t("volRv30")) + '</span><b class="num">' + esc(t("volPerYear", { v: pct(rv30, 1) })) + "</b></div></div>";
      }
      h += src(srcs.join(", "), tsMin);
      el.innerHTML = h;
    });
  }

  // ----------------------------------------------------------------- correlation
  function loadDaily() {
    var ids = D.MARKETS.map(function (m) { return m.id; });
    return Promise.all(ids.map(function (id) {
      return D.candles(id, "1d", 100).then(function (r) { state.daily[id] = r; }, function () { state.daily[id] = null; });
    }));
  }
  function corrColor(r) {
    if (r == null) return "#2A3630";
    var a = Math.min(1, Math.abs(r));
    return r >= 0 ? "rgba(53,201,130," + (0.18 + a * 0.82).toFixed(2) + ")" : "rgba(245,158,11," + (0.18 + a * 0.82).toFixed(2) + ")";
  }
  function renderCorr() {
    var ids = D.MARKETS.map(function (m) { return m.id; });
    var series = {}, srcs = [], tsMin = Infinity;
    ids.forEach(function (id) {
      var r = state.daily[id];
      if (r) { series[id] = r.data; if (srcs.indexOf(r.source) < 0) srcs.push(r.source); tsMin = Math.min(tsMin, r.ts); }
    });
    var el = $("corrBody");
    if (!Object.keys(series).length) { el.innerHTML = unavailable(); return; }
    var cm = M.correlationMatrix(series, ids, state.corrDays);
    var h = '<div class="tablewrap" style="border:0"><table class="corr"><thead><tr><th></th>';
    ids.forEach(function (id) { h += "<th>" + esc(id) + "</th>"; });
    h += "</tr></thead><tbody>";
    ids.forEach(function (a, i) {
      h += "<tr><th>" + esc(a) + "</th>";
      ids.forEach(function (b, j) {
        var r = cm.m[i][j];
        var txt = r == null ? "—" : P.fmtNum(r, 2, L);
        var sel = state.corrSel && state.corrSel[0] === a && state.corrSel[1] === b;
        var lbl = a + " / " + b + ": " + (r == null ? t("corrNa") : txt);
        h += '<td><button type="button" data-a="' + a + '" data-b="' + b + '" aria-pressed="' + (sel ? "true" : "false") + '" aria-label="' + esc(lbl) + '" title="' + esc(lbl) +
          '" style="background:' + corrColor(r) + ";color:" + (r != null && Math.abs(r) > 0.45 ? "#101412" : "#E4E8E5") + '"' + (i === j || r == null ? " disabled" : "") + ">" + txt + "</button></td>";
      });
      h += "</tr>";
    });
    h += "</tbody></table></div>";
    h += '<p class="note">XAU = ' + esc(t("gold")) + " · XAG = " + esc(t("silver")) + " · " + esc(t(state.corrDays === 30 ? "corr30" : "corr90")) + "</p>";
    h += src(srcs.join(", "), tsMin);
    el.innerHTML = h;
    el.querySelectorAll("button[data-a]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.corrSel = [b.dataset.a, b.dataset.b];
        renderCorr();
      });
    });
    renderScatter(series);
  }
  function renderScatter(series) {
    var cv = $("corrScatter"), cap = $("corrCap");
    if (!state.corrSel) { cv.hidden = true; cap.textContent = t("corrPick"); return; }
    var a = state.corrSel[0], b = state.corrSel[1];
    if (!series[a] || !series[b]) { cv.hidden = true; cap.textContent = t("corrPick"); return; }
    var al = M.alignedReturns(series[a], series[b], state.corrDays);
    var r = M.pearson(al.x, al.y);
    cv.hidden = false;
    var pts = al.x.map(function (x, i) { return { x: x * 100, y: al.y[i] * 100 }; });
    var f = function (v) { return P.fmtNum(v, 1, L) + "%"; };
    C.scatter(cv, pts, { fmtX: f, fmtY: f });
    cap.textContent = t("corrScatter", { a: a, b: b, n: al.x.length, r: r == null ? "—" : P.fmtNum(r, 2, L) });
  }
  document.querySelectorAll("#corr .seg button").forEach(function (b) {
    b.addEventListener("click", function () {
      state.corrDays = Number(b.dataset.days);
      document.querySelectorAll("#corr .seg button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      renderCorr();
    });
  });
  document.querySelectorAll("#corr .seg button")[0].textContent = t("corr30");
  document.querySelectorAll("#corr .seg button")[1].textContent = t("corr90");

  // ------------------------------------------------------------------ orchestration
  function renderMarket(force) {
    renderFunding();
    var jobs = [loadFundingHistory(), renderOi(force), renderLs(force), renderBasis(force), renderVol(), renderLiq(force)];
    if (state.daily.BTC !== undefined) renderCorr();
    return Promise.all(jobs);
  }
  function refresh(force) {
    if (state.busy) return Promise.resolve();
    state.busy = true;
    state.nextAt = Date.now() + REFRESH;
    var fund = loadFunding(force).then(function () { renderFunding(); return loadFundingHistory(); });
    var per = Promise.all([renderOi(force), renderLs(force), renderBasis(force), renderVol(), renderLiq(force)]);
    var corr = loadDaily().then(renderCorr);
    setTimeout(function () {
      document.querySelectorAll("main .lw-state-loading").forEach(function (e) { e.outerHTML = unavailable(); });
    }, 15000);
    return Promise.all([fund, per, corr]).then(function () {
      state.busy = false;
      tick();
      document.body.setAttribute("data-pro-ready", "1");
    }, function () { state.busy = false; tick(); });
  }
  $("refresh").addEventListener("click", function () { refresh(true); });
  function tick() {
    var s = Math.max(0, Math.ceil((state.nextAt - Date.now()) / 1000));
    $("nextUp").textContent = state.busy ? t("loading") : t("nextUpdate", { s: s });
  }
  setInterval(function () {
    tick();
    if (!state.busy && Date.now() >= state.nextAt && !document.hidden) refresh(true);
  }, 1000);
  window.addEventListener("resize", function () {
    clearTimeout(window.__proRz);
    window.__proRz = setTimeout(function () { renderMarket(false); }, 250);
  });
  window.LotwiseProPage = { state: state, refresh: refresh };
  refresh(false);
})();
