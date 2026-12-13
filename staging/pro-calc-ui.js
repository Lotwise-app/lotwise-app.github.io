/* Generated from src/ – do not edit, run npm run build */
var LotwiseProCalcUI = (function() {
  "use strict";
  if (typeof document === "undefined" || typeof ProCalc === "undefined" || typeof LotwisePro === "undefined") return null;
  var P = LotwisePro, t = P.t, esc = P.esc;
  var KEY = "lw_pro_calc";
  var DEF = {
    tp: { side: "LONG", entry: "100", stop: "95", qty: "10", feeIn: "0.05", feeOut: "0.05", legs: [{ price: "105", share: "50" }, { price: "110", share: "30" }, { price: "115", share: "20" }] },
    sc: { side: "LONG", stop: "90", risk: "50", feeIn: "0.05", feeOut: "0.05", legs: [{ price: "100", share: "50" }, { price: "96", share: "50" }] },
    atr: { side: "LONG", entry: "100", atr: "2", mult: "1.5", market: "BTC", tf: "4h" },
    pf: { account: "10000", positions: [{ market: "BTC", side: "LONG", entry: "100000", stop: "97000", qty: "0.02" }, { market: "ETH", side: "LONG", entry: "3500", stop: "3350", qty: "0.5" }] }
  };
  function load() {
    try {
      var j = JSON.parse(localStorage.getItem(KEY));
      if (j && j.tp && j.sc && j.atr && j.pf) return j;
    } catch (e) {
    }
    return JSON.parse(JSON.stringify(DEF));
  }
  var S = load();
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {
    }
  }
  var root = null, corrState = { key: "", data: null, ts: null, src: "", loading: false, failed: false };
  function n(s, d) {
    return P.fmtNum(Number(s), d == null ? 2 : d);
  }
  function px(s) {
    return P.fmtPrice(Number(s));
  }
  function errMsg(e) {
    var code = e && e.code;
    var k = "e_" + code;
    var msg = t(k);
    if (msg === k) msg = t("e_INVALID");
    if (code === "SHARE_SUM" && e.sum) msg += " (" + t("k_shareSum", { s: n(e.sum, 2) }) + ")";
    return '<p class="pc-err" role="alert">' + esc(msg) + "</p>";
  }
  function field(sec, key, label, val) {
    return '<label class="f"><span>' + esc(label) + '</span><input inputmode="decimal" data-sec="' + sec + '" data-k="' + key + '" value="' + esc(val) + '"></label>';
  }
  function sideSel(sec, val) {
    return '<label class="f"><span>' + esc(t("k_side")) + '</span><select data-sec="' + sec + '" data-k="side"><option value="LONG"' + (val === "LONG" ? " selected" : "") + '>LONG</option><option value="SHORT"' + (val === "SHORT" ? " selected" : "") + ">SHORT</option></select></label>";
  }
  function legRows(sec, legs, labelKey) {
    var h = '<div class="pc-legs">';
    legs.forEach(function(l, i) {
      h += '<div class="pc-leg"><label class="f"><span>' + esc(t(labelKey, { n: i + 1 })) + '</span><input inputmode="decimal" data-sec="' + sec + '" data-leg="' + i + '" data-k="price" value="' + esc(l.price) + '"></label><label class="f"><span>' + esc(t("k_share")) + '</span><input inputmode="decimal" data-sec="' + sec + '" data-leg="' + i + '" data-k="share" value="' + esc(l.share) + '"></label>' + (legs.length > 1 ? '<button type="button" class="tbtn pc-x" data-sec="' + sec + '" data-del="' + i + '" aria-label="' + esc(t("k_remove")) + '" title="' + esc(t("k_remove")) + '">\xD7</button>' : "") + "</div>";
    });
    h += "</div>";
    if (legs.length < ProCalc.MAX_LEGS) h += '<button type="button" class="tbtn" data-sec="' + sec + '" data-add="1">' + esc(t("k_add")) + "</button>";
    var sum = 0;
    legs.forEach(function(l) {
      sum += Number(String(l.share).replace(",", ".")) || 0;
    });
    h += ' <span class="pc-sum' + (Math.abs(sum - 100) > 1e-9 ? " bad" : "") + '">' + esc(t("k_shareSum", { s: n(sum, 2) })) + "</span>";
    return h;
  }
  function kv(label, val, cls, usdt) {
    return "<div><span>" + esc(label) + '</span><b class="num' + (cls ? " " + cls : "") + '">' + val + "</b>" + fxSub(usdt) + "</div>";
  }
  function fx() {
    return typeof LotwiseCurrency !== "undefined" && LotwiseCurrency.active() ? LotwiseCurrency : null;
  }
  function fxSub(usdt) {
    var F = fx();
    return F && usdt != null && usdt !== "" ? F.subHtml(usdt) : "";
  }
  function fxRate() {
    var F = fx();
    return F ? F.rateHtml() : "";
  }
  function marketOptions(sel, withOther) {
    var list = typeof ProData !== "undefined" ? ProData.MARKETS.map(function(m) {
      return m.id;
    }) : ["BTC", "ETH"];
    var h = "";
    list.forEach(function(id) {
      h += '<option value="' + id + '"' + (id === sel ? " selected" : "") + ">" + id + "</option>";
    });
    if (withOther && list.indexOf(sel) < 0 && sel) h += '<option value="' + esc(sel) + '" selected>' + esc(sel) + "</option>";
    return h;
  }
  function render() {
    if (!root) return;
    var h = '<p class="pc-lead">' + esc(t("k_lead")) + '</p><div class="pc-grid">';
    h += '<section class="card pc-card" id="pcTp"><h3>' + esc(t("k_tpTitle")) + '</h3><p class="pc-note">' + esc(t("k_tpLead")) + '</p><div class="pc-fields">' + sideSel("tp", S.tp.side) + field("tp", "entry", t("k_entry"), S.tp.entry) + field("tp", "stop", t("k_stop"), S.tp.stop) + field("tp", "qty", t("k_qty"), S.tp.qty) + field("tp", "feeIn", t("k_feeIn"), S.tp.feeIn) + field("tp", "feeOut", t("k_feeOut"), S.tp.feeOut) + "</div>" + legRows("tp", S.tp.legs, "k_tpPrice") + '<div class="pc-out" id="pcTpOut"></div></section>';
    h += '<section class="card pc-card" id="pcSc"><h3>' + esc(t("k_scTitle")) + '</h3><p class="pc-note">' + esc(t("k_scLead")) + '</p><div class="pc-fields">' + sideSel("sc", S.sc.side) + field("sc", "stop", t("k_stop"), S.sc.stop) + field("sc", "risk", t("k_risk"), S.sc.risk) + field("sc", "feeIn", t("k_feeIn"), S.sc.feeIn) + field("sc", "feeOut", t("k_feeOut"), S.sc.feeOut) + "</div>" + legRows("sc", S.sc.legs, "k_level") + '<div class="pc-out" id="pcScOut"></div></section>';
    h += '<section class="card pc-card" id="pcAtr"><h3>' + esc(t("k_atrTitle")) + '</h3><p class="pc-note">' + esc(t("k_atrLead")) + '</p><div class="pc-fields">' + sideSel("atr", S.atr.side) + field("atr", "entry", t("k_entry"), S.atr.entry) + '<label class="f"><span>' + esc(t("k_market")) + '</span><select data-sec="atr" data-k="market">' + marketOptions(S.atr.market) + '</select></label><label class="f"><span>' + esc(t("k_tf")) + '</span><select data-sec="atr" data-k="tf">' + ["1h", "4h", "1d"].map(function(x) {
      return "<option" + (x === S.atr.tf ? " selected" : "") + ">" + x + "</option>";
    }).join("") + "</select></label>" + field("atr", "atr", t("k_atr"), S.atr.atr) + field("atr", "mult", t("k_mult"), S.atr.mult) + '</div><button type="button" class="tbtn" id="pcLoadAtr">' + esc(t("k_loadAtr")) + '</button><p class="pc-note" id="pcAtrSrc" aria-live="polite"></p><div class="pc-out" id="pcAtrOut"></div></section>';
    h += '<section class="card pc-card" id="pcPf"><h3>' + esc(t("k_pfTitle")) + '</h3><p class="pc-note">' + esc(t("k_pfLead")) + '</p><div class="pc-fields">' + field("pf", "account", t("k_account"), S.pf.account) + '</div><div class="pc-legs">';
    S.pf.positions.forEach(function(p, i) {
      h += '<div class="pc-pos"><label class="f"><span>' + esc(t("k_market")) + '</span><select data-sec="pf" data-pos="' + i + '" data-k="market">' + marketOptions(p.market, true) + '</select></label><label class="f"><span>' + esc(t("k_side")) + '</span><select data-sec="pf" data-pos="' + i + '" data-k="side"><option' + (p.side === "LONG" ? " selected" : "") + ">LONG</option><option" + (p.side === "SHORT" ? " selected" : "") + '>SHORT</option></select></label><label class="f"><span>' + esc(t("k_entry")) + '</span><input inputmode="decimal" data-sec="pf" data-pos="' + i + '" data-k="entry" value="' + esc(p.entry) + '"></label><label class="f"><span>' + esc(t("k_stop")) + '</span><input inputmode="decimal" data-sec="pf" data-pos="' + i + '" data-k="stop" value="' + esc(p.stop) + '"></label><label class="f"><span>' + esc(t("k_qty")) + '</span><input inputmode="decimal" data-sec="pf" data-pos="' + i + '" data-k="qty" value="' + esc(p.qty) + '"></label><button type="button" class="tbtn pc-x" data-sec="pf" data-delpos="' + i + '" aria-label="' + esc(t("k_remove")) + '" title="' + esc(t("k_remove")) + '">\xD7</button></div>';
    });
    h += '</div><button type="button" class="tbtn" data-sec="pf" data-addpos="1">' + esc(t("k_addPos")) + '</button><div class="pc-out" id="pcPfOut"></div></section>';
    h += "</div>";
    root.innerHTML = h;
    wire();
    computeAll();
  }
  function wire() {
    root.querySelectorAll("input[data-sec], select[data-sec]").forEach(function(el) {
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", function() {
        var sec = el.getAttribute("data-sec"), k = el.getAttribute("data-k");
        if (el.hasAttribute("data-leg")) S[sec].legs[Number(el.getAttribute("data-leg"))][k] = el.value;
        else if (el.hasAttribute("data-pos")) S.pf.positions[Number(el.getAttribute("data-pos"))][k] = el.value;
        else S[sec][k] = el.value;
        save();
        if (sec === "tp" || sec === "sc") updateSum(sec);
        computeAll();
      });
    });
    root.querySelectorAll("[data-add]").forEach(function(b) {
      b.addEventListener("click", function() {
        var sec = b.getAttribute("data-sec");
        if (S[sec].legs.length < ProCalc.MAX_LEGS) S[sec].legs.push({ price: "", share: "" });
        save();
        render();
      });
    });
    root.querySelectorAll("[data-del]").forEach(function(b) {
      b.addEventListener("click", function() {
        var sec = b.getAttribute("data-sec");
        S[sec].legs.splice(Number(b.getAttribute("data-del")), 1);
        save();
        render();
      });
    });
    root.querySelectorAll("[data-addpos]").forEach(function(b) {
      b.addEventListener("click", function() {
        S.pf.positions.push({ market: "SOL", side: "LONG", entry: "", stop: "", qty: "" });
        save();
        render();
      });
    });
    root.querySelectorAll("[data-delpos]").forEach(function(b) {
      b.addEventListener("click", function() {
        S.pf.positions.splice(Number(b.getAttribute("data-delpos")), 1);
        save();
        render();
      });
    });
    var la = root.querySelector("#pcLoadAtr");
    if (la) la.addEventListener("click", loadAtr);
  }
  function updateSum(sec) {
    var sum = 0;
    S[sec].legs.forEach(function(l) {
      sum += Number(String(l.share).replace(",", ".")) || 0;
    });
    var el = root.querySelector("#" + (sec === "tp" ? "pcTp" : "pcSc") + " .pc-sum");
    if (el) {
      el.textContent = t("k_shareSum", { s: n(sum, 2) });
      el.className = "pc-sum" + (Math.abs(sum - 100) > 1e-9 ? " bad" : "");
    }
  }
  function computeAll() {
    computeTp();
    computeSc();
    computeAtr();
    computePf();
  }
  function computeTp() {
    var out = root.querySelector("#pcTpOut");
    try {
      var r = ProCalc.takeProfits({ side: S.tp.side, entry: S.tp.entry, stop: S.tp.stop, qty: S.tp.qty, feeInPct: S.tp.feeIn, feeOutPct: S.tp.feeOut, tps: S.tp.legs });
      var h = '<div class="tablewrap"><table><thead><tr><th>' + esc(t("k_colTp")) + "</th><th>" + esc(t("k_colShare")) + "</th><th>" + esc(t("k_colQty")) + "</th><th>" + esc(t("k_colNet")) + "</th><th>" + esc(t("k_colR")) + "</th></tr></thead><tbody>";
      r.rows.forEach(function(x, i) {
        h += "<tr><td>" + (i + 1) + " \xB7 " + px(x.price) + '</td><td class="num">' + n(x.share, 2) + ' %</td><td class="num">' + n(x.qty, 6) + '</td><td class="num">' + n(x.net, 2) + '</td><td class="num">' + n(x.r, 2) + "</td></tr>";
      });
      h += '</tbody></table></div><div class="pc-kv">' + kv(t("k_wR"), "1 : " + n(r.weightedR, 2)) + kv(t("k_netRR"), r.netRR == null ? "\u2014" : "1 : " + n(r.netRR, 2)) + kv(t("k_loss"), n(r.lossAtStop, 2), "neg", r.lossAtStop) + kv(t("k_totalNet"), n(r.totalNet, 2), Number(r.totalNet) >= 0 ? "pos" : "neg", r.totalNet) + "</div>" + fxRate();
      out.innerHTML = h;
    } catch (e) {
      out.innerHTML = errMsg(e);
    }
  }
  function computeSc() {
    var out = root.querySelector("#pcScOut");
    try {
      var r = ProCalc.scaledEntries({ side: S.sc.side, stop: S.sc.stop, risk: S.sc.risk, feeInPct: S.sc.feeIn, feeOutPct: S.sc.feeOut, levels: S.sc.legs, qtyStep: "0.000001" });
      var h = '<div class="tablewrap"><table><thead><tr><th>' + esc(t("k_colEntry")) + "</th><th>" + esc(t("k_colShare")) + "</th><th>" + esc(t("k_colQty")) + "</th><th>" + esc(t("k_notional")) + "</th><th>" + esc(t("k_colRisk")) + "</th></tr></thead><tbody>";
      r.rows.forEach(function(x) {
        h += "<tr><td>" + px(x.price) + '</td><td class="num">' + n(x.share, 2) + ' %</td><td class="num">' + n(x.qty, 6) + '</td><td class="num">' + n(x.notional, 2) + '</td><td class="num">' + n(x.risk, 2) + "</td></tr>";
      });
      h += '</tbody></table></div><div class="pc-kv">' + kv(t("k_avg"), px(r.avgPrice)) + kv(t("k_totalQty"), n(r.totalQty, 6)) + kv(t("k_notional"), n(r.notional, 2), "", r.notional) + kv(t("k_totalRisk"), n(r.totalRisk, 2), "neg", r.totalRisk) + "</div>" + fxRate();
      out.innerHTML = h;
    } catch (e) {
      out.innerHTML = errMsg(e);
    }
  }
  function computeAtr() {
    var out = root.querySelector("#pcAtrOut");
    try {
      var r = ProCalc.atrStop({ side: S.atr.side, entry: S.atr.entry, atr: S.atr.atr, mult: S.atr.mult });
      out.innerHTML = '<p class="pc-big num">' + esc(t("k_atrStop", { v: px(r.stop), p: n(r.pct, 2) })) + "</p>";
    } catch (e) {
      out.innerHTML = errMsg(e);
    }
  }
  function loadAtr() {
    var srcEl = root.querySelector("#pcAtrSrc");
    if (typeof ProData === "undefined" || typeof LotwiseProMath === "undefined") return;
    srcEl.textContent = t("loading");
    var id = S.atr.market, tf = S.atr.tf;
    ProData.candles(id, tf, 100).then(function(r) {
      var a = LotwiseProMath.atr(r.data, 14);
      if (a == null) throw new Error("NO_DATA");
      var dec = a >= 100 ? 2 : a >= 1 ? 4 : 6;
      S.atr.atr = a.toFixed(dec);
      var last = r.data[r.data.length - 1];
      if (!S.atr.entry || S.atr.entry === DEF.atr.entry) S.atr.entry = String(last.c);
      save();
      var inp = root.querySelector('input[data-sec="atr"][data-k="atr"]');
      if (inp) inp.value = S.atr.atr;
      var en = root.querySelector('input[data-sec="atr"][data-k="entry"]');
      if (en) en.value = S.atr.entry;
      srcEl.textContent = t("k_atrLoaded", { tf, v: P.fmtPrice(a), src: r.source, time: P.fmtTime(r.ts, true) });
      computeAtr();
    }, function() {
      srcEl.textContent = t("unavailable");
    });
  }
  function loadCorr(ids) {
    var key = ids.slice().sort().join(",");
    if (corrState.key === key && (corrState.data || corrState.loading || corrState.failed)) return;
    corrState = { key, data: null, ts: null, src: "", loading: true, failed: false };
    var series = {}, srcs = [], tsMin = Infinity;
    Promise.all(ids.map(function(id) {
      return ProData.candles(id, "1d", 100).then(function(r) {
        series[id] = r.data;
        tsMin = Math.min(tsMin, r.ts);
        if (srcs.indexOf(r.source) < 0) srcs.push(r.source);
      }, function() {
      });
    })).then(function() {
      if (corrState.key !== key) return;
      var got = Object.keys(series);
      corrState.loading = false;
      if (got.length < 2) {
        corrState.failed = true;
        computePf();
        return;
      }
      var cm = LotwiseProMath.correlationMatrix(series, got, 90), map = {};
      for (var i = 0; i < got.length; i++) for (var j = i + 1; j < got.length; j++) if (cm.m[i][j] != null) map[ProCalc.pairKey(got[i], got[j])] = cm.m[i][j];
      corrState.data = map;
      corrState.ts = tsMin;
      corrState.src = srcs.join(", ");
      computePf();
    });
  }
  function computePf() {
    var out = root.querySelector("#pcPfOut");
    var known = typeof ProData !== "undefined" ? ProData.MARKETS.map(function(m) {
      return m.id;
    }) : [];
    var ids = [];
    S.pf.positions.forEach(function(p) {
      var m = String(p.market || "").toUpperCase();
      if (known.indexOf(m) >= 0 && ids.indexOf(m) < 0) ids.push(m);
    });
    if (ids.length >= 2 && typeof ProData !== "undefined") loadCorr(ids);
    try {
      var r = ProCalc.portfolioRisk({ account: S.pf.account, positions: S.pf.positions, corr: corrState.data || {} });
      var h = '<div class="tablewrap"><table><thead><tr><th>' + esc(t("k_market")) + "</th><th>" + esc(t("k_side")) + "</th><th>" + esc(t("k_colRisk")) + "</th><th>%</th></tr></thead><tbody>";
      r.rows.forEach(function(x) {
        h += "<tr><td>" + esc(x.market) + "</td><td>" + esc(x.side) + '</td><td class="num">' + (x.risk == null ? "\u2014" : n(x.risk, 2)) + '</td><td class="num">' + (x.pct == null ? "\u2014" : n(x.pct, 2) + " %") + "</td></tr>";
      });
      h += '</tbody></table></div><div class="pc-kv">' + kv(t("k_pfTotal"), n(r.total, 2), "neg", r.total) + kv(t("k_pfShare"), n(r.pct, 2) + " %") + "</div>" + fxRate();
      if (r.noStop.length) h += '<p class="pc-warn">' + esc(t("k_pfNoStop", { n: r.noStop.length })) + "</p>";
      r.warnings.forEach(function(w) {
        h += '<p class="pc-warn" role="note">' + esc(t("k_pfWarn", { a: w.a, b: w.b, side: w.side, r: n(w.corr, 2) })) + "</p>";
      });
      if (ids.length >= 2) {
        if (corrState.loading) h += '<p class="pc-note">' + esc(t("k_pfCorrLoading")) + "</p>";
        else if (corrState.failed) h += '<p class="pc-note">' + esc(t("k_pfCorrNa")) + "</p>";
        else if (corrState.data) h += '<p class="pc-note">' + esc(t("k_pfCorrSrc", { src: corrState.src, time: P.fmtTime(corrState.ts, true) })) + "</p>";
      }
      out.innerHTML = h;
    } catch (e) {
      out.innerHTML = errMsg(e);
    }
  }
  var css = document.createElement("style");
  css.textContent = ".pc-lead{color:var(--muted);margin:0 0 14px;max-width:820px}.pc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px}.pc-card h3{margin:0 0 4px;font-size:17px}.pc-note{color:var(--muted);font-size:13px;margin:0 0 10px}.pc-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px 10px;margin-bottom:10px}.pc-fields .f,.pc-leg .f,.pc-pos .f{margin:0}.pc-legs{display:grid;gap:8px;margin-bottom:8px}.pc-leg{display:grid;grid-template-columns:1fr 90px auto;gap:8px;align-items:end}.pc-pos{display:grid;grid-template-columns:repeat(5,minmax(0,1fr)) auto;gap:6px;align-items:end;border-bottom:1px solid var(--line);padding-bottom:8px}@media(max-width:560px){.pc-pos{grid-template-columns:repeat(2,minmax(0,1fr))}.pc-pos .pc-x{grid-column:span 2}}.pc-x{min-width:44px;min-height:44px}.pc-sum{font-size:13px;color:var(--muted)}.pc-sum.bad{color:var(--warn)}.pc-out{margin-top:12px}.pc-out table{width:100%;border-collapse:collapse;font-size:13px}.pc-out th,.pc-out td{padding:6px 8px;border-bottom:1px solid var(--line);text-align:end;white-space:nowrap}.pc-out th:first-child,.pc-out td:first-child{text-align:start}.pc-out th{color:var(--muted);font-weight:600}.pc-out .tablewrap{overflow-x:auto}.pc-kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px}.pc-kv div{background:var(--panel2);border:1px solid var(--line);border-radius:10px;padding:8px 10px}.pc-kv span{display:block;color:var(--muted);font-size:12px}.pc-kv .pos{color:var(--good)}.pc-kv .neg{color:var(--bad)}.pc-err{color:#FCA5A5;font-weight:600;font-size:14px;margin:0}.pc-warn{background:rgba(245,158,11,.1);border:1px solid var(--warn);color:#FDE68A;border-radius:10px;padding:8px 10px;font-size:13px}.pc-big{font-size:18px;font-weight:700;margin:6px 0 0}";
  document.head.appendChild(css);
  var fxBound = false;
  function show() {
    root = document.getElementById("proPanel");
    if (!root) return;
    render();
    if (!fxBound && typeof LotwiseCurrency !== "undefined") {
      fxBound = true;
      LotwiseCurrency.onChange(function() {
        if (root && root.isConnected !== false && root.querySelector("#pcTpOut")) computeAll();
      });
    }
  }
  return { show, state: S };
})();
