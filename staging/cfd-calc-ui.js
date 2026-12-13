/* Generated from src/ – do not edit, run npm run build */
var LotwiseCfdCalcUI = (function() {
  "use strict";
  if (typeof document === "undefined" || typeof LotwiseCfd === "undefined" || typeof LotwiseBrokers === "undefined" || typeof LotwiseCfdI18n === "undefined") return null;
  var B = LotwiseBrokers, C = LotwiseCfd, I = LotwiseCfdI18n;
  var KEY = "lw_cfd_calc";
  var CCYS = ["USD", "EUR", "GBP", "CHF", "JPY", "AUD", "CAD"];
  var DEF = {
    broker: "icmarkets",
    account: "raw",
    symbol: "EURUSD",
    accCcy: "USD",
    balance: "10000",
    riskPct: "1",
    side: "LONG",
    entry: "1.08500",
    stop: "1.08300",
    tp: "1.08900",
    levMode: "esma",
    lev: "",
    includeCosts: true,
    ovContract: "",
    ovSpread: "",
    ovComm: ""
  };
  var EXAMPLES = { fx: ["1.08500", "1.08300", "1.08900"], jpy: ["150.000", "149.700", "150.600"] };
  var S = load(), root = null, rates = null, ratesSrc = [], ratesState = "idle", priceMsg = "";
  function load() {
    var o = JSON.parse(JSON.stringify(DEF));
    try {
      var j = JSON.parse(localStorage.getItem(KEY));
      if (j && typeof j === "object") Object.keys(DEF).forEach(function(k) {
        if (j[k] !== void 0 && typeof j[k] === typeof DEF[k]) o[k] = j[k];
      });
    } catch (e) {
    }
    if (!B.broker(o.broker)) o.broker = DEF.broker;
    if (!B.symbol(o.symbol)) o.symbol = DEF.symbol;
    return o;
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {
    }
  }
  function lang() {
    return I.pageLang();
  }
  function t(k, v) {
    return I.t(k, v, lang());
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function locale() {
    var l = lang();
    return l === "en" ? "en-US" : l === "ar" ? "ar-u-nu-latn" : l;
  }
  function nf(v, min, max) {
    var n = Number(typeof v === "object" && v && v.toPlain ? v.toPlain() : v);
    if (!isFinite(n)) return "\u2013";
    try {
      return new Intl.NumberFormat(locale(), { minimumFractionDigits: min, maximumFractionDigits: max == null ? min : max }).format(n);
    } catch (e) {
      return n.toFixed(min);
    }
  }
  function money(v, ccy) {
    return nf(v, 2) + " " + ccy;
  }
  function plain(v) {
    return v && v.toPlain ? v.toPlain() : String(v);
  }
  function digitsOf(s) {
    var p = String(s).split(".");
    return p[1] ? p[1].length : 0;
  }
  function num(s) {
    var x = String(s == null ? "" : s).trim().replace(/\s/g, "").replace(",", ".");
    return /^\d+(\.\d+)?$/.test(x) ? x : null;
  }
  function brokers() {
    return B.BROKERS.map(function(b) {
      return b.id;
    });
  }
  function sourceLink(id) {
    var s = id && B.SOURCES[id];
    return s ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + "</a> (" + esc(t("checkedOn", { date: s.checked })) + ")" : "";
  }
  function field(key, label2, val, attrs) {
    return '<div class="f"><label for="cfd_' + key + '">' + esc(label2) + '</label><input id="cfd_' + key + '" data-k="' + key + '" inputmode="decimal" autocomplete="off" value="' + esc(val) + '"' + (attrs || "") + "></div>";
  }
  function select(key, label2, opts) {
    return '<div class="f"><label for="cfd_' + key + '">' + esc(label2) + '</label><select id="cfd_' + key + '" data-k="' + key + '">' + opts + "</select></div>";
  }
  function opt(v, label2, sel) {
    return '<option value="' + esc(v) + '"' + (v === sel ? " selected" : "") + ">" + esc(label2) + "</option>";
  }
  function symbolOptions(br) {
    var h = "";
    B.GROUPS.forEach(function(g) {
      var list = B.SYMBOLS.filter(function(s) {
        return s.group === g;
      });
      if (!list.length) return;
      h += '<optgroup label="' + esc(t("g_" + g)) + '">';
      list.forEach(function(s) {
        var alias = br.sym[s.id] && br.sym[s.id].alias && br.sym[s.id].alias !== s.id ? " (" + br.sym[s.id].alias + ")" : "";
        h += opt(s.id, (s.group === "fx" ? s.id : s.id + " \u2013 " + I.symName(s, lang())) + alias, S.symbol);
      });
      h += "</optgroup>";
    });
    return h;
  }
  function ccyOptions(br) {
    var list = Array.isArray(br.currencies && br.currencies.v) ? br.currencies.v.slice() : CCYS.slice();
    if (list.indexOf("USD") < 0) list.unshift("USD");
    if (list.indexOf(S.accCcy) < 0) S.accCcy = "USD";
    return list.map(function(c) {
      return opt(c, c, S.accCcy);
    }).join("");
  }
  function levOptions(spec) {
    var h = opt("esma", t("lev_esma", { n: spec.esma }), S.levMode);
    if (spec.brokerLev && spec.brokerLev.v) h += opt("broker", t("lev_broker", { n: spec.brokerLev.v }), S.levMode);
    else if (S.levMode === "broker") S.levMode = "esma";
    return h + opt("custom", t("lev_custom"), S.levMode);
  }
  function overrides() {
    var o = {};
    if (num(S.ovContract)) o.contract = num(S.ovContract);
    if (num(S.ovSpread)) o.spread = num(S.ovSpread);
    if (num(S.ovComm)) o.comm = num(S.ovComm);
    return o;
  }
  function render() {
    if (!root) return;
    var br = B.broker(S.broker);
    if (!B.account(br, S.account) || B.account(br, S.account).id !== S.account) S.account = br.accounts[0].id;
    var spec = C.resolve(S.broker, S.account, S.symbol, { accCcy: S.accCcy, overrides: overrides() });
    var unit = t("unit_" + spec.unitName);
    var h = '<p class="cfd-lead"><b>' + esc(t("calcTitle")) + "</b><br>" + esc(t("calcIntro")) + "</p>";
    h += '<div class="grid"><form class="card" id="cfdForm" autocomplete="off">';
    h += '<div class="side" role="group"><button type="button" data-cside="LONG" aria-pressed="' + (S.side === "LONG") + '">LONG</button><button type="button" data-cside="SHORT" aria-pressed="' + (S.side === "SHORT") + '">SHORT</button></div>';
    h += '<div class="fields">';
    h += select("broker", t("broker"), brokers().map(function(id) {
      return opt(id, B.broker(id).name, S.broker);
    }).join(""));
    h += select("account", t("account"), br.accounts.map(function(a) {
      return opt(a.id, a.name, S.account);
    }).join(""));
    h += select("symbol", t("symbol"), symbolOptions(br));
    h += select("accCcy", t("accCcy"), ccyOptions(br));
    h += field("balance", t("balance") + " (" + S.accCcy + ")", S.balance);
    h += field("riskPct", t("riskPct"), S.riskPct);
    h += '<div class="f cfd-entry"><label for="cfd_entry">' + esc(t("entry")) + '</label><div class="entryrow"><input id="cfd_entry" data-k="entry" inputmode="decimal" autocomplete="off" value="' + esc(S.entry) + '"><button type="button" class="tbtn" id="cfdLive">' + esc(t("useLive")) + "</button></div></div>";
    h += field("stop", t("stop"), S.stop);
    h += field("tp", t("tp"), S.tp);
    h += select("levMode", t("leverage"), levOptions(spec));
    if (S.levMode === "custom") h += field("lev", t("customLev"), S.lev);
    h += '<label class="cfd-check"><input type="checkbox" id="cfd_includeCosts"' + (S.includeCosts ? " checked" : "") + "> " + esc(t("includeCosts")) + "</label>";
    h += "</div>";
    h += '<details class="details"' + (S.ovContract || S.ovSpread || S.ovComm ? " open" : "") + '><summary><span class="chev" aria-hidden="true"></span>' + esc(t("overrides")) + '</summary><div class="fields">' + field("ovContract", t("ovContract"), S.ovContract, ' placeholder="' + esc(spec.contract.v || "") + '"') + field("ovSpread", t("ovSpread", { unit }), S.ovSpread, ' placeholder="' + esc(spec.spread.basis === "broker" ? spec.spread.v : t("ownSpreadPh")) + '"') + field("ovComm", t("ovComm", { ccy: S.accCcy }), S.ovComm, ' placeholder="' + esc(spec.comm.basis === "broker" ? spec.comm.v : "") + '"') + "</div></details>";
    h += '<p class="cfd-msg" id="cfdPriceMsg" role="status">' + esc(priceMsg) + "</p>";
    h += '</form><section class="card ticket" aria-live="polite" id="cfdOut"></section></div>';
    root.innerHTML = h;
    compute();
  }
  function needRates(spec) {
    return spec.sym.quote !== S.accCcy || spec.comm.ccy && spec.comm.ccy !== S.accCcy || spec.comm.per === "usd100k_side";
  }
  function ensureRates() {
    if (rates || ratesState === "loading" || typeof LotwiseRef === "undefined") return;
    ratesState = "loading";
    LotwiseRef.loadRates(fetchJSON).then(function(r) {
      rates = r.rates;
      ratesSrc = r.sources;
      ratesState = Object.keys(rates).length ? "ok" : "failed";
      if (ratesState === "failed") rates = null;
      compute();
    });
  }
  function fetchJSON(req) {
    var url = typeof req === "string" ? req : req.url;
    var o = typeof req === "string" ? {} : { method: req.method || "GET", headers: req.headers || {}, body: req.body };
    return fetch(url, o).then(function(r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }
  function errText(e) {
    var k = "e_" + (e && e.code ? e.code : "INVALID");
    var m = t(k);
    return m === k ? t("e_INVALID") : m;
  }
  function row(label2, val, sub) {
    return '<div class="row"><span>' + esc(label2) + '</span><span class="num">' + val + (sub ? "<small>" + sub + "</small>" : "") + "</span></div>";
  }
  function compute() {
    var out = root && root.querySelector("#cfdOut");
    if (!out) return;
    var spec;
    try {
      spec = C.resolve(S.broker, S.account, S.symbol, { accCcy: S.accCcy, overrides: overrides() });
    } catch (e) {
      out.innerHTML = '<div class="err">' + esc(errText(e)) + "</div>";
      return;
    }
    if (needRates(spec)) ensureRates();
    var bad = ["balance", "riskPct", "entry", "stop"].filter(function(k) {
      return !num(S[k]);
    });
    if (S.tp && !num(S.tp)) bad.push("tp");
    if (S.levMode === "custom" && !num(S.lev)) bad.push("lev");
    root.querySelectorAll(".f").forEach(function(f) {
      var i = f.querySelector("[data-k]");
      f.classList.toggle("bad", !!(i && bad.indexOf(i.dataset.k) >= 0));
    });
    if (bad.length) {
      out.innerHTML = '<div class="err">' + esc(t("e_INVALID")) + "</div>";
      return;
    }
    var r;
    try {
      r = C.size({
        broker: S.broker,
        account: S.account,
        symbol: S.symbol,
        accCcy: S.accCcy,
        balance: num(S.balance),
        riskPct: num(S.riskPct),
        side: S.side,
        entry: num(S.entry),
        stop: num(S.stop),
        tp: num(S.tp) || null,
        levMode: S.levMode,
        lev: num(S.lev),
        includeCosts: S.includeCosts,
        rates: rates || {},
        overrides: overrides()
      });
    } catch (e) {
      var msg = e && e.code === "NO_RATE" ? ratesState === "loading" ? "\u2026" : t("ratesMissing", { ccy: spec.sym.quote }) : errText(e);
      out.innerHTML = '<div class="err" role="alert">' + esc(msg) + "</div>" + notes(spec);
      window.lwgCfdCalc = null;
      return;
    }
    var ccy = S.accCcy, unit = t("unit_" + r.unitName), d = digitsOf(spec.tick);
    var h = '<div class="label">' + esc(t("resLots")) + '</div><div class="big" id="cfdLots">' + esc(plain(r.lots)) + " " + esc(t("lots")) + "</div>";
    h += '<div class="sub">' + esc(t("resRaw", { v: nf(r.rawLots, 4, 4) })) + " \xB7 " + esc(t("lotIs", { n: nf(spec.contract.v, 0, 4), sym: spec.alias })) + "</div>";
    if (r.belowMin) h += '<div class="hirisk">' + esc(t("resBelowMin", { min: r.minLot, risk: money(r.minLotRisk, ccy) })) + "</div>";
    else if (!r.roundingDiff.isZero()) h += '<p class="say">' + esc(t("resRounding", { step: r.step, diff: money(r.roundingDiff, ccy), pct: nf(r.roundingDiff.div(num(S.balance)).mul("100"), 2, 3) })) + "</p>";
    h += '<div class="rows">';
    h += row(t("resRisk"), esc(money(r.actualRisk, ccy)), esc(nf(r.actualRiskPct, 2, 3) + " %"));
    h += row(t("resStopDist"), esc(nf(r.distanceUnits, 1, 2) + " " + unit), esc(nf(r.distance, d, d)));
    h += row(t("pipValue", { unit: t("unitOne_" + r.unitName) }), esc(money(r.pipValue, ccy)), esc(t("perLot", { v: money(r.pipValuePerLot, ccy) })));
    h += row(t("units"), esc(nf(r.units, 0, 2)));
    h += row(t("resNotional"), esc(money(r.notional, ccy)));
    h += row(t("margin") + " (1:" + r.leverage + ")", esc(money(r.margin, ccy)), esc(nf(r.marginPct, 1, 2) + " %"));
    h += row(t("spreadCost"), esc(money(r.spreadCost, ccy)), r.spreadR ? esc(nf(r.spreadR, 2, 3) + " R") : "");
    h += row(t("commission") + " (2\xD7)", esc(money(r.commission, ccy)), r.commissionR ? esc(nf(r.commissionR, 2, 3) + " R") : "");
    h += row(t("costR"), esc(r.costR ? nf(r.costR, 2, 3) + " R" : "\u2013"));
    h += '<div class="row total"><span>' + esc(t("lossAtStop")) + '</span><span class="num">' + esc(money(r.totalRisk, ccy)) + "</span></div>";
    if (r.rr) {
      h += row(t("resRR"), esc("1 : " + nf(r.rr, 2, 2)));
      h += row(t("resReward"), esc(money(r.rewardNet, ccy)));
    }
    var so = spec.stopOut && spec.stopOut.v != null && spec.stopOut.v !== "";
    h += row(t("stopOut"), esc(t("stopOutLevel", { n: so ? nf(spec.stopOut.v, 0, 2) : "50" }) + (so ? "" : " (" + t("notVerified") + ")")));
    h += "</div>";
    if (r.quoteToAcc !== "1") h += '<p class="sub">' + esc(t("rateUsed", { from: spec.sym.quote, rate: nf(r.quoteToAcc, 4, 6), to: ccy })) + (ratesSrc.length ? " \xB7 " + esc(t("rateSrc", { src: ratesSrc.join(", ") })) : "") + "</p>";
    var warn = r.warnings.filter(function(w, i, a) {
      return a.indexOf(w) === i;
    }).map(function(w) {
      var m = t("w_" + w);
      return m === "w_" + w ? null : "<li>" + esc(m) + "</li>";
    }).filter(Boolean);
    if (warn.length) h += '<ul class="warn">' + warn.join("") + "</ul>";
    h += notes(spec);
    var q = { from: "calc", ex: S.broker, sym: S.symbol, acct: S.account, side: S.side, sl: num(S.stop), tp: num(S.tp) || "", qty: plain(r.lots), lev: r.leverage };
    var qs = Object.keys(q).filter(function(k) {
      return q[k] !== "" && q[k] != null;
    }).map(function(k) {
      return k + "=" + encodeURIComponent(q[k]);
    }).join("&");
    h += '<p class="cfd-links"><a class="tbtn" id="cfdOpenTrade" href="../trade/?' + qs + '">' + esc(t("openTrade")) + '</a> <a href="../brokers/">' + esc(t("brokersLink")) + "</a></p>";
    out.innerHTML = h;
    window.lwgCfdCalc = { broker: S.broker, account: S.account, symbol: S.symbol, lots: plain(r.lots), spreadCost: plain(r.spreadCost), commission: plain(r.commission), margin: plain(r.margin), pipValue: plain(r.pipValue) };
  }
  function notes(spec) {
    var src = [];
    [["contract", spec.contract.s], ["spread", spec.spread.s], ["comm", spec.comm.s]].forEach(function(p) {
      if (p[1] && src.indexOf(p[1]) < 0) src.push(p[1]);
    });
    var h = '<div class="cfd-notes">';
    var sp = spec.spread;
    h += "<p>" + esc(sp.basis === "user" ? t("ownSpreadUsed", { v: sp.v, unit: t("unit_" + spec.unitName) }) : sp.basis === "missing" ? t("w_SPREAD_NOT_VERIFIED") : t("spreadInfo", { v: sp.v, unit: t("unit_" + spec.unitName), kind: t("kind_" + sp.kind) })) + "</p>";
    h += "<p>" + esc(t("swapNote")) + "</p>";
    if (S.symbol === "NAS100") h += "<p>" + esc(t("nasProxy")) + "</p>";
    if (src.length) h += "<p>" + esc(t("sources")) + ": " + src.map(sourceLink).filter(Boolean).join(" \xB7 ") + "</p>";
    h += "<p>" + esc(t("missingIdx")) + "</p><p>" + esc(t("notAffiliated")) + "</p></div>";
    return h;
  }
  function onInput(e) {
    var el = e.target, k = el && el.dataset ? el.dataset.k : null;
    if (!k) return;
    S[k] = el.value;
    if (k === "broker" || k === "account" || k === "symbol" || k === "accCcy" || k === "levMode") {
      if (k === "symbol") applyExample();
      save();
      render();
      return;
    }
    save();
    compute();
  }
  function applyExample() {
    var s = B.symbol(S.symbol);
    if (!s) return;
    if (s.group === "fx") {
      var ex = s.quote === "JPY" ? EXAMPLES.jpy : EXAMPLES.fx;
      S.entry = ex[0];
      S.stop = ex[1];
      S.tp = ex[2];
    }
    priceMsg = "";
    loadPrice(true);
  }
  function loadPrice(examples) {
    if (typeof LotwiseRef === "undefined") return;
    var s = B.symbol(S.symbol), A = LotwiseRef.adapter, want = S.symbol;
    priceMsg = "\u2026";
    var m = root && root.querySelector("#cfdPriceMsg");
    if (m) m.textContent = priceMsg;
    fetchJSON(A.tickerUrl(want)).then(function(j) {
      if (S.symbol !== want) return;
      var p = D(A.parseTicker(j, want).price), dp = s.digits;
      var step = D("1").div(D("1" + new Array(dp + 1).join("0")));
      var dist = p.mul(s.group === "fx" ? "0.002" : "0.004").floorToStep(step);
      if (dist.isZero()) dist = step;
      S.entry = p.floorToStep(step).toFixed(dp);
      if (examples !== false) {
        var long = S.side === "LONG";
        S.stop = (long ? p.sub(dist) : p.add(dist)).floorToStep(step).toFixed(dp);
        S.tp = (long ? p.add(dist.mul("2")) : p.sub(dist.mul("2"))).floorToStep(step).toFixed(dp);
      }
      var src = A.source(want);
      priceMsg = t("refLabel", { src: src ? src.name : "\u2013" });
      save();
      render();
    }).catch(function() {
      priceMsg = t("priceFail");
      var m2 = root && root.querySelector("#cfdPriceMsg");
      if (m2) m2.textContent = priceMsg;
    });
  }
  function bind() {
    root.addEventListener("input", function(e) {
      if (e.target.tagName === "INPUT" && e.target.type !== "checkbox") onInput(e);
    });
    root.addEventListener("change", function(e) {
      if (e.target.id === "cfd_includeCosts") {
        S.includeCosts = e.target.checked;
        save();
        compute();
        return;
      }
      if (e.target.tagName === "SELECT") onInput(e);
    });
    root.addEventListener("click", function(e) {
      var b = e.target.closest ? e.target.closest("[data-cside]") : null;
      if (b) {
        var nside = b.dataset.cside;
        if (nside !== S.side) {
          var E = num(S.entry), Sl = num(S.stop), T = num(S.tp);
          if (E && Sl) S.stop = D(E).mul("2").sub(Sl).toPlain();
          if (E && T) S.tp = D(E).mul("2").sub(T).toPlain();
          S.side = nside;
          save();
          render();
        }
        return;
      }
      if (e.target.id === "cfdLive") loadPrice(false);
    });
  }
  function fromUrl() {
    var q = {};
    try {
      new URLSearchParams(location.search).forEach(function(v, k) {
        q[k] = v;
      });
    } catch (e) {
    }
    if (q.broker && B.broker(q.broker)) S.broker = q.broker;
    if (q.acct) S.account = q.acct;
    if (q.sym && B.symbol(q.sym)) S.symbol = q.sym;
    ["entry", "stop", "tp", "balance"].forEach(function(k) {
      if (num(q[k])) S[k] = num(q[k]);
    });
    if (num(q.risk)) S.riskPct = num(q.risk);
    if (q.side === "LONG" || q.side === "SHORT") S.side = q.side;
  }
  var bound = false, urlRead = false;
  function show() {
    root = document.getElementById("cfdPanel");
    if (!root) return;
    if (!urlRead) {
      urlRead = true;
      fromUrl();
    }
    if (!bound) {
      bound = true;
      bind();
    }
    render();
  }
  function label() {
    return t("tabCfd");
  }
  return { show, state: S, label, compute };
})();
