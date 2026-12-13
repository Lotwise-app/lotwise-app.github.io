/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  if (typeof document === "undefined" || typeof LotwiseProviderStatus === "undefined" || typeof LotwiseBrokers === "undefined" || typeof LotwiseCfdI18n === "undefined") return;
  var PS = LotwiseProviderStatus, B = LotwiseBrokers, I = LotwiseCfdI18n;
  var lang = I.pageLang();
  function ct(k, v) {
    return I.t(k, v, lang);
  }
  function pt(k) {
    return typeof t === "function" ? t(k) : k;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(id) {
    return document.getElementById(id);
  }
  var ICON = { ok: "\u2705", warn: "\u26A0\uFE0F", no: "\u274C", na: "\u2014" };
  function fmtDate(iso) {
    if (!iso) return "\u2013";
    var d2 = new Date(iso);
    if (!isFinite(d2.getTime())) return String(iso);
    try {
      return new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : lang, { dateStyle: "medium", timeZone: "UTC" }).format(d2);
    } catch (e) {
      return String(iso).slice(0, 10);
    }
  }
  function reasonText(r) {
    var v = {};
    Object.keys(r.vars || {}).forEach(function(k) {
      v[k] = r.vars[k];
    });
    var s = ct("ps_r_" + r.key, v);
    return s === "ps_r_" + r.key ? r.key : s;
  }
  function renderTable() {
    var feats = PS.features;
    var h = '<thead><tr><th scope="col">' + esc(pt("colProvider")) + "</th>";
    feats.forEach(function(f) {
      h += '<th scope="col">' + esc(ct("ps_col_" + f)) + "</th>";
    });
    h += "</tr></thead><tbody>";
    var notes = [];
    [["crypto", ct("exGroupCrypto")], ["cfd", ct("exGroupCfd")]].forEach(function(g) {
      h += '<tr class="grp"><th colspan="' + (feats.length + 1) + '" scope="rowgroup">' + esc(g[1]) + "</th></tr>";
      PS.providers.filter(function(p) {
        return p.kind === g[0];
      }).forEach(function(p) {
        h += '<tr data-provider="' + esc(p.id) + '"><th scope="row">' + esc(p.name) + "<small>" + esc(p.source) + "</small></th>";
        feats.forEach(function(f) {
          var c = p.cells[f], label = ct("ps_" + c.s), why = c.r.map(reasonText).join(" ");
          h += '<td data-feat="' + f + '" data-status="' + c.s + '" title="' + esc(label + (why ? " \u2013 " + why : "")) + '"><span class="ic" aria-hidden="true">' + ICON[c.s] + '</span><span class="visually-hidden">' + esc(label) + "</span></td>";
          if ((c.s === "warn" || c.s === "no") && c.r.length) notes.push({ p: p.name, f, s: c.s, text: why });
        });
        h += "</tr>";
      });
    });
    h += "</tbody>";
    $("compatTable").innerHTML = h;
    $("compatNotes").innerHTML = notes.map(function(n) {
      return '<li data-status="' + n.s + '">' + ICON[n.s] + " <b>" + esc(n.p) + " \xB7 " + esc(ct("ps_col_" + n.f)) + ":</b> " + esc(n.text) + "</li>";
    }).join("");
    $("testedLine").textContent = pt("tested").replace("{d}", fmtDate(PS.tested)).replace("{l}", fmtDate(PS.live));
  }
  function renderSources() {
    if (typeof LotwiseRef === "undefined") return;
    var h = "";
    Object.keys(LotwiseRef.SOURCES).forEach(function(k) {
      var s = LotwiseRef.SOURCES[k];
      var desc = ct("srcDesc_" + k);
      h += '<div class="card"><h3>' + esc(s.name) + "</h3><p>" + esc(desc === "srcDesc_" + k ? s.desc : desc) + '</p><p><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.url) + "</a></p>" + (s.depth ? "<p>" + esc(ct("srcDepth", { n: String(s.depth) })) + "</p>" : "") + "</div>";
    });
    $("sources").innerHTML = h;
  }
  function src(id) {
    var s = id && B.SOURCES[id];
    return s ? ' <a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + "</a> <small>(" + esc(ct("checkedOn", { date: s.checked })) + ")</small>" : "";
  }
  function val(o, fmt) {
    if (!o) return '<span class="nv">' + esc(ct("notVerified")) + "</span>";
    if (o.v === null || o.v === void 0 || o.v === "") return '<span class="nv">' + esc(ct("notVerified")) + (o.nv && lang === "en" ? " \u2013 " + esc(o.nv) : "") + "</span>";
    return esc(fmt ? fmt(o.v) : Array.isArray(o.v) ? o.v.join(", ") : o.v) + (o.note && lang === "en" ? " <small>(" + esc(o.note) + ")</small>" : "") + (o.nv ? ' <span class="nv">(' + esc(ct("notVerified")) + ")</span>" : src(o.s));
  }
  function commText(c, noSrc) {
    if (!c || c.v === null || c.v === void 0) return '<span class="nv">' + esc(ct("notVerified")) + "</span>";
    var s = c.per === "usd100k_side" ? ct("commNotional", { v: c.v, ccy: c.ccy || "USD" }) : Number(c.v) === 0 ? ct("commZero") : ct("commInfo", { v: c.v, ccy: c.ccy || "USD" });
    if (c.byCcy) s += " (" + Object.keys(c.byCcy).map(function(k) {
      return c.byCcy[k] + " " + k;
    }).join(" / ") + ")";
    if (c.only) s += " \u2013 " + c.only;
    return esc(s) + (noSrc ? "" : src(c.s));
  }
  function renderProfiles() {
    var h = "";
    B.BROKERS.forEach(function(br) {
      var row = PS.providers.filter(function(p) {
        return p.id === br.id;
      })[0];
      var sum = row ? PS.features.map(function(f) {
        return ICON[row.cells[f].s];
      }).join("") : "";
      h += '<details class="pf" id="pf_' + esc(br.id) + '"><summary><span>' + esc(br.name) + '</span><small aria-hidden="true">' + sum + '</small></summary><div class="pfbody"><dl>';
      h += "<dt>" + esc(pt("pfAccounts")) + "</dt><dd>" + br.accounts.map(function(a) {
        var seen = {}, links = [];
        var items = B.GROUPS.map(function(g) {
          var c = a.comm && a.comm[g];
          if (c && c.s && !seen[c.s]) {
            seen[c.s] = 1;
            links.push(src(c.s));
          }
          return "<li>" + esc(ct("g_" + g)) + ": " + commText(c, true) + "</li>";
        }).join("");
        return '<div class="acct"><b>' + esc(a.name) + "</b><ul>" + items + "</ul>" + (links.length ? '<p class="srcl">' + links.join(" \xB7") + "</p>" : "") + "</div>";
      }).join("") + "</dd>";
      h += "<dt>" + esc(pt("pfCurrencies")) + "</dt><dd>" + val(br.currencies) + "</dd>";
      h += "<dt>" + esc(pt("pfLeverage")) + "</dt><dd>" + val(br.leverage, function(v) {
        return "1:" + v;
      }) + "</dd>";
      h += "<dt>" + esc(pt("pfStopOut")) + "</dt><dd>" + val(br.stopOut, function(v) {
        return v + " %";
      }) + "</dd>";
      h += "<dt>" + esc(pt("pfContract")) + "</dt><dd>" + B.GROUPS.map(function(g) {
        var c = br.grp[g] && br.grp[g].contract;
        var v = c && typeof c.v === "object" && c.v ? Object.keys(c.v).map(function(k) {
          return k + " " + c.v[k];
        }).join(", ") : null;
        return esc(ct("g_" + g)) + ": " + (v ? esc(v) + src(c.s) : val(c));
      }).join("<br>") + "</dd>";
      var sp = Object.keys(br.sym).filter(function(id) {
        return br.sym[id].spread;
      }).map(function(id) {
        var s = B.symbol(id), unit = s && s.group === "fx" ? ct("unit_pip") : ct("unit_point");
        var spr = br.sym[id].spread;
        return "<b>" + esc(id) + "</b> " + Object.keys(spr).map(function(acc) {
          var a = acc === "*" ? "" : ((B.account(br, acc) || {}).name || acc) + " ";
          return esc(a + spr[acc].v + " " + unit + " (" + ct("kind_" + spr[acc].kind) + ")") + src(spr[acc].s);
        }).join("; ");
      });
      h += "<dt>" + esc(pt("pfSpreads")) + "</dt><dd>" + (sp.length ? sp.join("<br>") : '<span class="nv">' + esc(ct("notVerified")) + "</span>") + "</dd>";
      h += "<dt>" + esc(pt("pfSwap")) + "</dt><dd>" + esc(ct("swapNote")) + (br.swap && br.swap.s ? src(br.swap.s) : "") + "</dd>";
      h += "</dl></div></details>";
    });
    $("profilesList").innerHTML = h;
    $("notAdded").innerHTML = (PS.notAdded || []).map(function(n) {
      var r = ct("nadd_" + n.code);
      return "<li><b>" + esc(n.name) + ":</b> " + esc(r === "nadd_" + n.code ? n.reason : r) + "</li>";
    }).join("");
    $("missingSyms").textContent = ct("missingIdx");
  }
  renderTable();
  renderSources();
  renderProfiles();
  if (location.hash && location.hash.indexOf("#pf_") === 0) {
    var d = document.querySelector(location.hash);
    if (d) d.open = true;
  }
})();
