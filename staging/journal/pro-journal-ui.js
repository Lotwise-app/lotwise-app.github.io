/* Generated from src/ – do not edit, run npm run build */
var LotwiseProJournalUI = (function() {
  "use strict";
  if (typeof document === "undefined" || typeof ProJournal === "undefined" || typeof LotwisePro === "undefined") return null;
  var P = LotwisePro, J = ProJournal, t = P.t, esc = P.esc;
  var store = (function() {
    try {
      return window.localStorage;
    } catch (e) {
      return null;
    }
  })();
  var data = store ? J.load(store) : { trades: [], riskUnit: "10", start: "1000" };
  var imp = null, root = null, mae = {};
  var lang = P.lang();
  var SAMPLE_KEY = "lw_sample_pro_journal", sampleMode = false;
  var sampleStore = {
    getItem: function(k) {
      return k === J.STORAGE_KEY && store ? store.getItem(SAMPLE_KEY) : null;
    },
    setItem: function(k, v) {
      if (k === J.STORAGE_KEY && store) store.setItem(SAMPLE_KEY, v);
    }
  };
  function persist() {
    if (store) J.save(data, sampleMode ? sampleStore : store);
  }
  function g(k) {
    return typeof lwgT === "function" ? lwgT(k) : "";
  }
  function topBox() {
    if (typeof lwgT !== "function") return "";
    if (sampleMode) return '<div class="lwg-sample-banner" id="pjSample"><span>' + esc(g("sampleBanner")) + '</span> <button type="button" class="btn" id="pjSampleRm">' + esc(g("sampleRemove")) + "</button></div>";
    if (data.trades.length) return "";
    return '<div class="lwg-empty" id="pjEmpty"><p>' + esc(g("emPro")) + '</p><div class="lwg-row"><button type="button" class="btn primary" id="pjPick">' + esc(g("emProBtn")) + '</button><button type="button" class="btn" id="pjLoadSample">' + esc(g("sampleLoad")) + "</button></div></div>";
  }
  function wireTop() {
    var rm = root.querySelector("#pjSampleRm"), pick = root.querySelector("#pjPick"), ls = root.querySelector("#pjLoadSample");
    if (rm) rm.addEventListener("click", function() {
      if (typeof LotwiseGuideCore !== "undefined" && store) LotwiseGuideCore.removeSample(store);
      sampleMode = false;
      show();
      if (typeof window.lwgJournalReload === "function") window.lwgJournalReload();
    });
    if (pick) pick.addEventListener("click", function() {
      root.querySelector("#pjFile").click();
    });
    if (ls) ls.addEventListener("click", function() {
      if (typeof LotwiseGuideCore !== "undefined" && store) LotwiseGuideCore.loadSample(store, Date.now());
      show();
      if (typeof window.lwgJournalReload === "function") window.lwgJournalReload();
    });
  }
  function n(v, d) {
    return P.fmtNum(Number(v), d == null ? 2 : d);
  }
  function utc(ms) {
    return ms == null ? "\u2014" : new Date(ms).toISOString().slice(0, 16).replace("T", " ");
  }
  function render() {
    if (!root) return;
    var h = topBox() + '<section class="card pj-card"><h2>' + esc(t("j_importTitle")) + '</h2><p class="pj-note">' + esc(t("j_importLead")) + '</p><ul class="pj-how"><li>' + esc(t("j_howBinance")) + "</li><li>" + esc(t("j_howBybit")) + "</li><li>" + esc(t("j_howOkx")) + '</li></ul><div class="pj-row"><label class="f"><span>' + esc(t("j_format")) + '</span><select id="pjPreset"><option value="auto">' + esc(t("j_auto")) + "</option>" + Object.keys(J.PRESETS).map(function(k) {
      return '<option value="' + k + '">' + esc(J.PRESETS[k].name) + "</option>";
    }).join("") + '<option value="manual">' + esc(t("j_manual")) + '</option></select></label><label class="f"><span>' + esc(t("j_file")) + '</span><input type="file" id="pjFile" accept=".csv,text/csv,text/plain"></label></div><div id="pjImport" aria-live="polite"></div></section>';
    h += '<section class="card pj-card"><h2>' + esc(t("j_aTitle")) + '</h2><div class="pj-row"><label class="f"><span>' + esc(t("j_riskUnit")) + '</span><input id="pjRisk" inputmode="decimal" value="' + esc(data.riskUnit) + '"></label><label class="f"><span>' + esc(t("j_start")) + '</span><input id="pjStart" inputmode="decimal" value="' + esc(data.start) + '"></label></div><p class="pj-note">' + esc(t("j_riskHint")) + '</p><div id="pjAnalyses"></div></section>';
    h += '<section class="card pj-card"><h2>' + esc(t("j_list")) + '</h2><div class="pj-row"><button type="button" class="btn" id="pjExport">' + esc(t("j_export")) + '</button> <button type="button" class="btn" id="pjClear">' + esc(t("j_clear")) + '</button></div><div id="pjList"></div></section>';
    root.innerHTML = h;
    wireTop();
    root.querySelector("#pjFile").addEventListener("change", onFile);
    root.querySelector("#pjPreset").addEventListener("change", function() {
      if (imp && imp.text) runImport();
    });
    root.querySelector("#pjRisk").addEventListener("input", function() {
      data.riskUnit = this.value.replace(",", ".");
      persist();
      renderAnalyses();
      renderList();
    });
    root.querySelector("#pjStart").addEventListener("input", function() {
      data.start = this.value.replace(",", ".");
      persist();
      renderAnalyses();
    });
    root.querySelector("#pjExport").addEventListener("click", exportCsv);
    root.querySelector("#pjClear").addEventListener("click", function() {
      if (!data.trades.length || !window.confirm(t("j_clearConfirm"))) return;
      data.trades = [];
      mae = {};
      persist();
      renderAnalyses();
      renderList();
    });
    renderAnalyses();
    renderList();
  }
  function onFile() {
    var f = this.files && this.files[0];
    if (!f) return;
    if (sampleMode) {
      sampleMode = false;
      data = { trades: [], riskUnit: data.riskUnit, start: data.start };
      var sb = root.querySelector("#pjSample");
      if (sb) sb.remove();
    }
    if (f.size > 10 * 1024 * 1024) return;
    var rd = new FileReader();
    rd.onload = function() {
      imp = { text: String(rd.result || ""), name: f.name };
      runImport();
    };
    rd.readAsText(f);
  }
  function runImport(mapping) {
    var box = root.querySelector("#pjImport");
    var preset = root.querySelector("#pjPreset").value;
    var res = mapping ? J.importText(imp.text, { mapping, kind: "closed", exchange: "CSV" }) : J.importText(imp.text, { preset });
    imp.res = res;
    if (res.error === "EMPTY") {
      box.innerHTML = '<p class="pj-err">' + esc(t("j_nothing")) + "</p>";
      return;
    }
    if (res.error === "UNKNOWN_FORMAT") {
      renderMapping(res.headers);
      return;
    }
    var h = '<p class="pj-ok">' + esc(t("j_detected", { ex: res.preset ? J.PRESETS[res.preset].name : t("j_manual"), n: res.trades.length, o: res.opening, s: res.skipped })) + "</p>";
    if (res.preset === "binance") h += '<p class="pj-note">' + esc(t("j_derived")) + "</p>";
    if (res.trades.length) {
      h += "<h3>" + esc(t("j_preview")) + "</h3>" + tradeTable(res.trades.slice(0, 8), true);
      h += '<button type="button" class="btn primary" id="pjDoImport">' + esc(t("j_import", { n: res.trades.length })) + "</button>";
    } else h += '<p class="pj-err">' + esc(t("j_nothing")) + "</p>";
    if (!mapping) h += ' <button type="button" class="btn" id="pjToManual">' + esc(t("j_manual")) + "</button>";
    box.innerHTML = h;
    var b = box.querySelector("#pjDoImport");
    if (b) b.addEventListener("click", function() {
      var m = J.merge(data.trades, res.trades);
      data.trades = m.merged;
      persist();
      root.querySelector("#pjFile").value = "";
      box.innerHTML = '<p class="pj-ok" role="status">' + esc(t("j_imported", { a: m.added, d: m.duplicates })) + "</p>";
      renderAnalyses();
      renderList();
    });
    var mm = box.querySelector("#pjToManual");
    if (mm) mm.addEventListener("click", function() {
      renderMapping(res.headers, res.mapping);
    });
  }
  function renderMapping(headers, preset) {
    var box = root.querySelector("#pjImport");
    var h = '<p class="pj-warn">' + esc(t("j_unknown")) + '</p><div class="pj-map">';
    J.FIELDS.forEach(function(f) {
      var cur = preset && preset[f] != null ? preset[f] : guess(headers, f);
      h += '<label class="f"><span>' + esc(t("f_" + f)) + (J.REQUIRED.indexOf(f) >= 0 ? " *" : "") + '</span><select data-map="' + f + '"><option value="-1">' + esc(t("j_none")) + "</option>" + headers.map(function(hd, i) {
        return '<option value="' + i + '"' + (i === cur ? " selected" : "") + ">" + esc(hd) + "</option>";
      }).join("") + "</select></label>";
    });
    h += '</div><button type="button" class="btn primary" id="pjApplyMap">' + esc(t("j_apply")) + "</button>";
    box.innerHTML = h;
    box.querySelector("#pjApplyMap").addEventListener("click", function() {
      var mp = {};
      box.querySelectorAll("[data-map]").forEach(function(s) {
        mp[s.getAttribute("data-map")] = Number(s.value);
      });
      var missing = J.REQUIRED.filter(function(f) {
        return !(mp[f] >= 0);
      });
      if (missing.length) {
        box.querySelector("#pjApplyMap").insertAdjacentHTML("afterend", '<p class="pj-err">' + esc(missing.map(function(f) {
          return t("f_" + f);
        }).join(", ")) + "</p>");
        return;
      }
      runImport(mp);
    });
  }
  var GUESS = {
    market: /markt|market|symbol|pair|coin|instrument|sembol|par|рынок|símbolo|mercado/i,
    side: /richtung|side|direction|seite|yön|направ|lado|dire/i,
    closeTime: /schluss|close|exit.?time|geschlossen|kapan|закры|cierre|fecha|fech|data/i,
    openTime: /eröffn|open|açıl|откры|apert/i,
    entry: /einstieg|entry|giriş|вход|entrada/i,
    exit: /ausstieg|exit|çıkış|выход|salida|saída/i,
    qty: /menge|qty|quantity|size|amount|miktar|объём|cantidad|quantidade/i,
    pnl: /gewinn|pnl|p&l|profit|kâr|прибыль|ganancia|lucro|ergebnis/i,
    fee: /gebühr|fee|komisyon|комис|comisión|taxa/i
  };
  function guess(headers, f) {
    for (var i = 0; i < headers.length; i++) {
      var hd = String(headers[i]);
      if (f === "closeTime" && /open|eröffn/i.test(hd)) continue;
      if (f === "entry" && /time|zeit/i.test(hd)) continue;
      if (GUESS[f].test(hd)) return i;
    }
    return -1;
  }
  function tradeTable(list, preview) {
    var h = '<div class="tablewrap"><table class="pj-table"><thead><tr><th>' + esc(t("j_colClose")) + "</th><th>" + esc(t("j_colMarket")) + "</th><th>" + esc(t("j_colSide")) + "</th><th>" + esc(t("j_colEntry")) + "</th><th>" + esc(t("j_colExit")) + "</th><th>" + esc(t("j_colQty")) + "</th><th>" + esc(t("j_colPnl")) + "</th><th>R</th>" + (preview ? "" : "<th>" + esc(t("j_colEx")) + "</th>") + "</tr></thead><tbody>";
    list.forEach(function(tr) {
      var r = J.rOf(tr, data.riskUnit);
      h += '<tr><td class="num">' + esc(utc(tr.closeTime)) + "</td><td>" + esc(tr.market) + "</td><td>" + esc(tr.side) + '</td><td class="num">' + P.fmtPrice(Number(tr.entry)) + '</td><td class="num">' + P.fmtPrice(Number(tr.exit)) + '</td><td class="num">' + esc(String(tr.qty)) + '</td><td class="num ' + (Number(tr.pnl) >= 0 ? "pos" : "neg") + '">' + n(tr.pnl, 2) + '</td><td class="num">' + (r == null ? "\u2014" : n(r, 2)) + "</td>" + (preview ? "" : "<td>" + esc(tr.exchange || "") + "</td>") + "</tr>";
    });
    return h + "</tbody></table></div>";
  }
  function kv(label, val, cls) {
    return "<div><span>" + esc(label) + '</span><b class="num' + (cls ? " " + cls : "") + '">' + val + "</b></div>";
  }
  function renderAnalyses() {
    var box = root && root.querySelector("#pjAnalyses");
    if (!box) return;
    var tr = data.trades;
    if (!tr.length) {
      box.innerHTML = '<p class="pj-note">' + esc(t("j_empty")) + "</p>";
      return;
    }
    var s = J.summary(tr, data.riskUnit), st = J.streaks(tr), eq = J.equityCurve(tr, data.start);
    var h = '<div class="pj-kv">' + kv(t("j_trades"), String(s.trades)) + kv(t("j_winRate"), s.winRate == null ? "\u2014" : n(s.winRate, 1) + " %") + kv(t("j_pnl"), n(s.pnl, 2), s.pnl >= 0 ? "pos" : "neg") + kv(t("j_avgR"), s.avgR == null ? "\u2014" : n(s.avgR, 2)) + kv(t("j_pf"), s.profitFactor == null ? "\u2014" : n(s.profitFactor, 2)) + kv(t("j_maxDd"), n(eq.maxDd, 2) + " (" + n(eq.maxDdPct, 1) + " %)", "neg") + kv(t("j_streakWin"), String(st.win)) + kv(t("j_streakLoss"), String(st.loss)) + "</div>";
    h += '<div class="pj-grid"><div><h3>' + esc(t("j_rHist")) + '</h3><canvas class="pj-cv" id="pjHist"></canvas></div><div><h3>' + esc(t("j_eqTitle")) + '</h3><canvas class="pj-cv" id="pjEq"></canvas><canvas class="pj-cv pj-dd" id="pjDd"></canvas></div></div>';
    h += "<h3>" + esc(t("j_heat")) + "</h3>" + heatTable(J.heatmap(tr, data.riskUnit));
    h += '<div class="pj-grid"><div><h3>' + esc(t("j_bySide")) + "</h3>" + groupTable(J.groupBy(tr, function(x) {
      return x.side;
    }, data.riskUnit)) + "</div><div><h3>" + esc(t("j_byMarket")) + "</h3>" + groupTable(J.groupBy(tr, function(x) {
      return x.market;
    }, data.riskUnit)) + "</div></div>";
    h += "<h3>" + esc(t("j_maeTitle")) + '</h3><p class="pj-note">' + esc(t("j_maeLead")) + '</p><button type="button" class="btn" id="pjMae">' + esc(t("j_maeLoad")) + '</button> <span id="pjMaeSt" class="pj-note" aria-live="polite"></span><canvas class="pj-cv" id="pjMaeCv" hidden></canvas><div id="pjMaeTable"></div>';
    box.innerHTML = h;
    var bins = J.rHistogram(tr, data.riskUnit, 0.5, -3, 5);
    if (typeof ProCharts !== "undefined") {
      ProCharts.bars(box.querySelector("#pjHist"), bins.map(function(b) {
        return { label: (b.from <= -3 ? "\u2264" : "") + n(b.from, 1), v: b.count, color: b.from >= 0 ? "#35C982" : "#EF4444" };
      }), { fmtY: function(v) {
        return String(Math.round(v));
      } });
      var pts = eq.points.map(function(p, i) {
        return { t: i, v: p.eq };
      });
      ProCharts.line(box.querySelector("#pjEq"), [{ color: "#35C982", fill: "rgba(53,201,130,.12)", pts }], { fmtY: function(v) {
        return n(v, 0);
      } });
      ProCharts.line(box.querySelector("#pjDd"), [{ color: "#EF4444", fill: "rgba(239,68,68,.15)", pts: eq.points.map(function(p, i) {
        return { t: i, v: -p.dd };
      }) }], { zero: true, fmtY: function(v) {
        return n(v, 0);
      } });
    }
    box.querySelector("#pjMae").addEventListener("click", loadMae);
    renderMae();
  }
  function heatTable(m) {
    var days = t("j_days");
    var maxAbs = 0;
    m.forEach(function(row) {
      row.forEach(function(c) {
        if (c.count) maxAbs = Math.max(maxAbs, Math.abs(c.sumR));
      });
    });
    var h = '<div class="tablewrap"><table class="pj-heat"><thead><tr><th></th>';
    for (var hr = 0; hr < 24; hr++) h += "<th>" + hr + "</th>";
    h += "</tr></thead><tbody>";
    m.forEach(function(row, d) {
      h += "<tr><th>" + esc(days[d]) + "</th>";
      row.forEach(function(c) {
        if (!c.count) {
          h += "<td></td>";
          return;
        }
        var a = maxAbs ? Math.min(1, Math.abs(c.sumR) / maxAbs) : 0;
        var bg = c.sumR >= 0 ? "rgba(53,201,130," + (0.2 + a * 0.7).toFixed(2) + ")" : "rgba(239,68,68," + (0.2 + a * 0.7).toFixed(2) + ")";
        var tip = t("j_heatCell", { n: c.count, r: n(c.sumR, 2) });
        h += '<td style="background:' + bg + '" title="' + esc(tip) + '" aria-label="' + esc(tip) + '">' + c.count + "</td>";
      });
      h += "</tr>";
    });
    return h + "</tbody></table></div>";
  }
  function groupTable(rows) {
    var h = '<div class="tablewrap"><table class="pj-table"><thead><tr><th>' + esc(t("j_colGroup")) + "</th><th>" + esc(t("j_trades")) + "</th><th>" + esc(t("j_winRate")) + "</th><th>" + esc(t("j_pnl")) + "</th><th>" + esc(t("j_avgR")) + "</th></tr></thead><tbody>";
    rows.forEach(function(g2) {
      h += "<tr><td>" + esc(g2.key) + '</td><td class="num">' + g2.count + '</td><td class="num">' + (g2.winRate == null ? "\u2014" : n(g2.winRate, 1) + " %") + '</td><td class="num ' + (g2.pnl >= 0 ? "pos" : "neg") + '">' + n(g2.pnl, 2) + '</td><td class="num">' + (g2.avgR == null ? "\u2014" : n(g2.avgR, 2)) + "</td></tr>";
    });
    return h + "</tbody></table></div>";
  }
  function loadMae() {
    if (typeof ProData === "undefined") return;
    var btn = root.querySelector("#pjMae"), stEl = root.querySelector("#pjMaeSt");
    var list = data.trades.slice(-30);
    btn.disabled = true;
    var i = 0, ok = 0, miss = 0;
    function next() {
      if (i >= list.length) {
        btn.disabled = false;
        stEl.textContent = t("j_maeDone", { n: ok, m: miss });
        renderMae();
        return;
      }
      var tr = list[i++];
      stEl.textContent = t("j_maeProgress", { i, n: list.length });
      if (tr.openTime == null) {
        miss++;
        return next();
      }
      ProData.candlesRange(tr.market, tr.openTime, tr.closeTime).then(function(r) {
        var res = J.maeMfe(tr, r.data.candles, data.riskUnit, r.data.tfMs);
        if (res) {
          mae[tr.id] = res;
          ok++;
        } else miss++;
      }, function() {
        miss++;
      }).then(next);
    }
    next();
  }
  function renderMae() {
    var ids = Object.keys(mae);
    var cv = root.querySelector("#pjMaeCv"), tb = root.querySelector("#pjMaeTable");
    if (!cv || !tb) return;
    var rows = data.trades.filter(function(tr) {
      return mae[tr.id];
    });
    if (!ids.length || !rows.length) {
      cv.hidden = true;
      tb.innerHTML = "";
      return;
    }
    cv.hidden = false;
    if (typeof ProCharts !== "undefined") {
      ProCharts.scatter(
        cv,
        rows.map(function(tr) {
          return { x: mae[tr.id].mae, y: mae[tr.id].mfe, color: Number(tr.pnl) >= 0 ? "rgba(53,201,130,.85)" : "rgba(239,68,68,.85)" };
        }),
        { fmtX: function(v) {
          return "MAE " + n(v, 1) + "R";
        }, fmtY: function(v) {
          return n(v, 1) + "R";
        } }
      );
    }
    var h = '<div class="tablewrap"><table class="pj-table"><thead><tr><th>' + esc(t("j_colClose")) + "</th><th>" + esc(t("j_colMarket")) + "</th><th>" + esc(t("j_colSide")) + "</th><th>" + esc(t("j_colPnl")) + "</th><th>" + esc(t("j_colMae")) + "</th><th>" + esc(t("j_colMfe")) + "</th></tr></thead><tbody>";
    rows.slice(-30).forEach(function(tr) {
      h += '<tr><td class="num">' + esc(utc(tr.closeTime)) + "</td><td>" + esc(tr.market) + "</td><td>" + esc(tr.side) + '</td><td class="num">' + n(tr.pnl, 2) + '</td><td class="num">' + n(mae[tr.id].mae, 2) + '</td><td class="num">' + n(mae[tr.id].mfe, 2) + "</td></tr>";
    });
    tb.innerHTML = h + '</tbody></table></div><p class="pj-note">' + esc(t("source", { src: "OKX", time: P.fmtTime(Date.now(), true) })) + "</p>";
  }
  function renderList() {
    var box = root && root.querySelector("#pjList");
    if (!box) return;
    if (!data.trades.length) {
      box.innerHTML = '<p class="pj-note">' + esc(t("j_empty")) + "</p>";
      return;
    }
    box.innerHTML = tradeTable(data.trades.slice(-50).reverse(), false);
  }
  function exportCsv() {
    if (!data.trades.length) return;
    var csv = J.toCSV(data.trades, data.riskUnit, lang === "de" || lang === "tr" || lang === "es" || lang === "ru" || lang === "pt");
    var blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "lotwise-pro-journal-" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(function() {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 500);
  }
  var css = document.createElement("style");
  css.textContent = ".pj-card{margin-bottom:16px}.pj-card h2{font-size:18px;margin:0 0 6px}.pj-card h3{font-size:15px;margin:14px 0 6px}.pj-note{color:var(--muted);font-size:13px;margin:4px 0 8px}.pj-how{color:var(--muted);font-size:13px;margin:0 0 10px;padding-inline-start:18px}.pj-row{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-bottom:8px}.pj-row .f{flex:1 1 200px;margin:0}.pj-map{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin:8px 0}.pj-ok{color:#7FE0B0;font-weight:600}.pj-err{color:#FCA5A5;font-weight:600}.pj-warn{color:#FDE68A}.pj-kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:8px 0}.pj-kv div{background:var(--panel2);border:1px solid var(--line);border-radius:10px;padding:8px 10px}.pj-kv span{display:block;color:var(--muted);font-size:12px}.pj-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}.pj-cv{display:block;width:100%;height:180px;border:1px solid var(--line);border-radius:10px;background:#101412}.pj-dd{height:100px;margin-top:6px}.pj-table{width:100%;border-collapse:collapse;font-size:13px}.pj-table th,.pj-table td{padding:6px 8px;border-bottom:1px solid var(--line);white-space:nowrap;text-align:start}.pj-table .pos,.pj-kv .pos{color:var(--good,#35C982)}.pj-table .neg,.pj-kv .neg{color:var(--bad,#EF4444)}.pj-heat{border-collapse:separate;border-spacing:2px;font-size:10px}.pj-heat th{color:var(--muted);font-weight:600;padding:0 2px}.pj-heat td{width:20px;height:20px;text-align:center;border-radius:3px;background:rgba(42,54,48,.35);color:#101412;font-weight:700}";
  document.head.appendChild(css);
  function show() {
    root = document.getElementById("panel_pro");
    if (!root) return;
    data = store ? J.load(store) : data;
    sampleMode = false;
    if (store && !data.trades.length && store.getItem(SAMPLE_KEY)) {
      var sd = J.load(sampleStore);
      if (sd.trades.length) {
        data = sd;
        sampleMode = true;
      }
    }
    render();
  }
  return { show, data: function() {
    return data;
  } };
})();
