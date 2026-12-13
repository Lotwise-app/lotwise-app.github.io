/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var Dm = null;
  if (typeof D === "function") Dm = D;
  else if (typeof require === "function") {
    try {
      Dm = require("./engine.js").D;
    } catch (e) {
      Dm = null;
    }
  }
  var CURRENCIES = ["USD", "EUR", "TRY", "GBP", "CHF", "BRL", "AED", "SAR", "EGP", "RUB", "PLN", "INR"];
  var SOURCE_ORDER = ["binance", "okx", "ecb"];
  var BINANCE_PAIRS = {
    TRY: { symbol: "USDTTRY", invert: false },
    BRL: { symbol: "USDTBRL", invert: false },
    EUR: { symbol: "EURUSDT", invert: true },
    GBP: { symbol: "GBPUSDT", invert: true },
    PLN: { symbol: "USDTPLN", invert: false },
    RUB: { symbol: "USDTRUB", invert: false },
    AED: { symbol: "USDTAED", invert: false }
  };
  var OKX_PAIRS = { TRY: "USDT-TRY", BRL: "USDT-BRL", EUR: "USDT-EUR", AED: "USDT-AED", USD: "USDT-USD" };
  var ECB_CODES = ["USD", "EUR", "TRY", "GBP", "CHF", "BRL", "PLN", "INR"];
  var BINANCE_URL = "https://data-api.binance.vision/api/v3/ticker/price?symbols=";
  var OKX_URL = "https://www.okx.com/api/v5/market/ticker?instId=";
  var ECB_URL = "https://api.frankfurter.dev/v1/latest?from=USD&to=";
  var STALE_MS = 15 * 60 * 1e3;
  var OFF_MS = 24 * 60 * 60 * 1e3;
  var CACHE_MS = 10 * 60 * 1e3;
  var MIN_INTERVAL_MS = 60 * 1e3;
  var FETCH_TIMEOUT_MS = 7e3;
  var CACHE_KEY = "lw_fx_cache";
  var TRY_KEY = "lw_fx_last_try";
  var PICK_KEY = "lw_currency";
  var NOTICE_KEY = "lw_fx_notice_seen";
  var GRAMS_PER_OUNCE = "31.1034768";
  var RATE_PLACES = 10;
  var DECIMALS = { USDT: 2, USD: 2, EUR: 2, TRY: 2, GBP: 2, CHF: 2, BRL: 2, AED: 2, SAR: 2, EGP: 2, RUB: 2, PLN: 2, INR: 2 };
  var LOCALES = { en: "en-US", de: "de-DE", tr: "tr-TR", ar: "ar-u-nu-latn", es: "es-ES", ru: "ru-RU", pt: "pt-BR" };
  var I18N = {
    en: {
      pick: "My currency",
      usdtOnly: "Show USDT only",
      usdtShort: "USDT only",
      unavailable: "rate not available",
      stale: "Rate outdated",
      off: "Rate older than 24 h \u2013 showing USDT only",
      notice: "Conversion is approximate; your exchange calculates in USDT.",
      ok: "OK",
      assumed: "USDT \u2248 USD assumed",
      ecb: "ECB",
      choose: "Choose your currency for approximate conversions:",
      noRate: "{cur}: rate not available \u2013 USDT only",
      gram: "Gram of gold (calculated from XAU/USDT, not a jeweller or bank price)",
      inputIn: "Enter amounts in",
      showMarkets: "Also show prices in {cur}",
      lossStop: "Loss at stop",
      profitTp: "Profit at take-profit",
      posValue: "Position value",
      margin: "Margin",
      approx: "In {cur} (approx.)",
      stored: "Saved only in this browser (localStorage)."
    },
    de: {
      pick: "Meine W\xE4hrung",
      usdtOnly: "Nur USDT anzeigen",
      usdtShort: "Nur USDT",
      unavailable: "Kurs nicht verf\xFCgbar",
      stale: "Kurs veraltet",
      off: "Kurs \xE4lter als 24 h \u2013 nur USDT",
      notice: "Umrechnung ist ungef\xE4hr; deine B\xF6rse rechnet in USDT.",
      ok: "OK",
      assumed: "USDT \u2248 USD angenommen",
      ecb: "EZB",
      choose: "W\xE4hle deine W\xE4hrung f\xFCr ungef\xE4hre Umrechnungen:",
      noRate: "{cur}: Kurs nicht verf\xFCgbar \u2013 nur USDT",
      gram: "Gramm Gold (rechnerisch aus XAU/USDT, nicht Juwelier-/Bankpreis)",
      inputIn: "Betr\xE4ge eingeben in",
      showMarkets: "Preise auch in {cur} zeigen",
      lossStop: "Verlust beim Stop",
      profitTp: "Gewinn beim Take-Profit",
      posValue: "Positionswert",
      margin: "Margin",
      approx: "In {cur} (ungef\xE4hr)",
      stored: "Wird nur in diesem Browser gespeichert (localStorage)."
    },
    tr: {
      pick: "Para birimim",
      usdtOnly: "Yaln\u0131zca USDT g\xF6ster",
      usdtShort: "Yaln\u0131zca USDT",
      unavailable: "Kur mevcut de\u011Fil",
      stale: "Kur g\xFCncel de\u011Fil",
      off: "Kur 24 saatten eski \u2013 yaln\u0131zca USDT",
      notice: "\xC7evrim yakla\u015F\u0131kt\u0131r; borsan\u0131z USDT ile hesaplar.",
      ok: "Tamam",
      assumed: "USDT \u2248 USD varsay\u0131ld\u0131",
      ecb: "AMB",
      choose: "Yakla\u015F\u0131k \xE7evrimler i\xE7in para biriminizi se\xE7in:",
      noRate: "{cur}: kur mevcut de\u011Fil \u2013 yaln\u0131zca USDT",
      gram: "Gram alt\u0131n (XAU/USDT\u2019den hesaplan\u0131r, kuyumcu/banka fiyat\u0131 de\u011Fildir)",
      inputIn: "Tutar birimi",
      showMarkets: "Fiyatlar\u0131 {cur} olarak da g\xF6ster",
      lossStop: "Stop\u2019ta zarar",
      profitTp: "K\xE2r al\u2019da k\xE2r",
      posValue: "Pozisyon de\u011Feri",
      margin: "Teminat",
      approx: "{cur} cinsinden (yakla\u015F\u0131k)",
      stored: "Yaln\u0131zca bu taray\u0131c\u0131da saklan\u0131r (localStorage)."
    },
    ar: {
      pick: "\u0639\u0645\u0644\u062A\u064A",
      usdtOnly: "\u0639\u0631\u0636 USDT \u0641\u0642\u0637",
      usdtShort: "USDT \u0641\u0642\u0637",
      unavailable: "\u0627\u0644\u0633\u0639\u0631 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D",
      stale: "\u0627\u0644\u0633\u0639\u0631 \u0642\u062F\u064A\u0645",
      off: "\u0627\u0644\u0633\u0639\u0631 \u0623\u0642\u062F\u0645 \u0645\u0646 24 \u0633\u0627\u0639\u0629 \u2013 USDT \u0641\u0642\u0637",
      notice: "\u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u062A\u0642\u0631\u064A\u0628\u064A\u061B \u0645\u0646\u0635\u062A\u0643 \u062A\u062D\u0633\u0628 \u0628\u0640 USDT.",
      ok: "\u062D\u0633\u0646\u064B\u0627",
      assumed: "\u064A\u064F\u0641\u062A\u0631\u0636 \u0623\u0646 USDT \u2248 USD",
      ecb: "\u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0645\u0631\u0643\u0632\u064A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A",
      choose: "\u0627\u062E\u062A\u0631 \u0639\u0645\u0644\u062A\u0643 \u0644\u0644\u062A\u062D\u0648\u064A\u0644\u0627\u062A \u0627\u0644\u062A\u0642\u0631\u064A\u0628\u064A\u0629:",
      noRate: "{cur}: \u0627\u0644\u0633\u0639\u0631 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u2013 USDT \u0641\u0642\u0637",
      gram: "\u063A\u0631\u0627\u0645 \u0627\u0644\u0630\u0647\u0628 (\u0645\u062D\u0633\u0648\u0628 \u0645\u0646 XAU/USDT\u060C \u0648\u0644\u064A\u0633 \u0633\u0639\u0631 \u0627\u0644\u0635\u0627\u0626\u063A \u0623\u0648 \u0627\u0644\u0628\u0646\u0643)",
      inputIn: "\u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0645\u0628\u0627\u0644\u063A \u0628\u0640",
      showMarkets: "\u0639\u0631\u0636 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0623\u064A\u0636\u064B\u0627 \u0628\u0640 {cur}",
      lossStop: "\u0627\u0644\u062E\u0633\u0627\u0631\u0629 \u0639\u0646\u062F \u0648\u0642\u0641 \u0627\u0644\u062E\u0633\u0627\u0631\u0629",
      profitTp: "\u0627\u0644\u0631\u0628\u062D \u0639\u0646\u062F \u062C\u0646\u064A \u0627\u0644\u0623\u0631\u0628\u0627\u062D",
      posValue: "\u0642\u064A\u0645\u0629 \u0627\u0644\u0645\u0631\u0643\u0632",
      margin: "\u0627\u0644\u0647\u0627\u0645\u0634",
      approx: "\u0628\u0640 {cur} (\u062A\u0642\u0631\u064A\u0628\u064B\u0627)",
      stored: "\u064A\u064F\u062D\u0641\u0638 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0641\u0642\u0637 (localStorage)."
    },
    es: {
      pick: "Mi moneda",
      usdtOnly: "Mostrar solo USDT",
      usdtShort: "Solo USDT",
      unavailable: "tipo no disponible",
      stale: "Tipo desactualizado",
      off: "Tipo de m\xE1s de 24 h \u2013 solo USDT",
      notice: "La conversi\xF3n es aproximada; tu exchange calcula en USDT.",
      ok: "Entendido",
      assumed: "Se asume USDT \u2248 USD",
      ecb: "BCE",
      choose: "Elige tu moneda para conversiones aproximadas:",
      noRate: "{cur}: tipo no disponible \u2013 solo USDT",
      gram: "Gramo de oro (calculado a partir de XAU/USDT, no es precio de joyer\xEDa ni de banco)",
      inputIn: "Introducir importes en",
      showMarkets: "Mostrar precios tambi\xE9n en {cur}",
      lossStop: "P\xE9rdida en el stop",
      profitTp: "Ganancia en el take-profit",
      posValue: "Valor de la posici\xF3n",
      margin: "Margen",
      approx: "En {cur} (aprox.)",
      stored: "Se guarda solo en este navegador (localStorage)."
    },
    ru: {
      pick: "\u041C\u043E\u044F \u0432\u0430\u043B\u044E\u0442\u0430",
      usdtOnly: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E USDT",
      usdtShort: "\u0422\u043E\u043B\u044C\u043A\u043E USDT",
      unavailable: "\u043A\u0443\u0440\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
      stale: "\u041A\u0443\u0440\u0441 \u0443\u0441\u0442\u0430\u0440\u0435\u043B",
      off: "\u041A\u0443\u0440\u0441 \u0441\u0442\u0430\u0440\u0448\u0435 24 \u0447 \u2013 \u0442\u043E\u043B\u044C\u043A\u043E USDT",
      notice: "\u041F\u0435\u0440\u0435\u0441\u0447\u0451\u0442 \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439; \u0432\u0430\u0448\u0430 \u0431\u0438\u0440\u0436\u0430 \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u0432 USDT.",
      ok: "\u041F\u043E\u043D\u044F\u0442\u043D\u043E",
      assumed: "\u041F\u0440\u0438\u043D\u044F\u0442\u043E USDT \u2248 USD",
      ecb: "\u0415\u0426\u0411",
      choose: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0430\u043B\u044E\u0442\u0443 \u0434\u043B\u044F \u043F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0435\u0440\u0435\u0441\u0447\u0451\u0442\u0430:",
      noRate: "{cur}: \u043A\u0443\u0440\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u2013 \u0442\u043E\u043B\u044C\u043A\u043E USDT",
      gram: "\u0413\u0440\u0430\u043C\u043C \u0437\u043E\u043B\u043E\u0442\u0430 (\u0440\u0430\u0441\u0447\u0451\u0442 \u0438\u0437 XAU/USDT, \u043D\u0435 \u0446\u0435\u043D\u0430 \u044E\u0432\u0435\u043B\u0438\u0440\u0430 \u0438\u043B\u0438 \u0431\u0430\u043D\u043A\u0430)",
      inputIn: "\u0412\u0432\u043E\u0434\u0438\u0442\u044C \u0441\u0443\u043C\u043C\u044B \u0432",
      showMarkets: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0446\u0435\u043D\u044B \u0442\u0430\u043A\u0436\u0435 \u0432 {cur}",
      lossStop: "\u0423\u0431\u044B\u0442\u043E\u043A \u043D\u0430 \u0441\u0442\u043E\u043F\u0435",
      profitTp: "\u041F\u0440\u0438\u0431\u044B\u043B\u044C \u043D\u0430 \u0442\u0435\u0439\u043A-\u043F\u0440\u043E\u0444\u0438\u0442\u0435",
      posValue: "\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u043F\u043E\u0437\u0438\u0446\u0438\u0438",
      margin: "\u041C\u0430\u0440\u0436\u0430",
      approx: "\u0412 {cur} (\u043F\u0440\u0438\u043C\u0435\u0440\u043D\u043E)",
      stored: "\u0425\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 (localStorage)."
    },
    pt: {
      pick: "Minha moeda",
      usdtOnly: "Mostrar s\xF3 USDT",
      usdtShort: "S\xF3 USDT",
      unavailable: "cota\xE7\xE3o indispon\xEDvel",
      stale: "Cota\xE7\xE3o desatualizada",
      off: "Cota\xE7\xE3o com mais de 24 h \u2013 s\xF3 USDT",
      notice: "A convers\xE3o \xE9 aproximada; sua corretora calcula em USDT.",
      ok: "Entendi",
      assumed: "Assume-se USDT \u2248 USD",
      ecb: "BCE",
      choose: "Escolha sua moeda para convers\xF5es aproximadas:",
      noRate: "{cur}: cota\xE7\xE3o indispon\xEDvel \u2013 s\xF3 USDT",
      gram: "Grama de ouro (calculado a partir de XAU/USDT, n\xE3o \xE9 pre\xE7o de joalheria nem de banco)",
      inputIn: "Inserir valores em",
      showMarkets: "Mostrar pre\xE7os tamb\xE9m em {cur}",
      lossStop: "Perda no stop",
      profitTp: "Lucro no take-profit",
      posValue: "Valor da posi\xE7\xE3o",
      margin: "Margem",
      approx: "Em {cur} (aprox.)",
      stored: "Salvo apenas neste navegador (localStorage)."
    }
  };
  function isCurrency(code) {
    return CURRENCIES.indexOf(code) >= 0;
  }
  function hasAnySource(code) {
    return !!(BINANCE_PAIRS[code] || OKX_PAIRS[code] || ECB_CODES.indexOf(code) >= 0);
  }
  function decimalsFor(code) {
    return DECIMALS[code] != null ? DECIMALS[code] : 2;
  }
  function needDec() {
    if (!Dm) throw new Error("NO_DECIMAL_ENGINE");
    return Dm;
  }
  function positiveRate(raw) {
    var Dx = needDec();
    try {
      var d = Dx(String(raw));
      return d.gt("0") ? d : null;
    } catch (e) {
      return null;
    }
  }
  function normRate(raw, invert) {
    var d = positiveRate(raw);
    if (!d) return null;
    if (invert) d = needDec()("1").div(d);
    var s = d.toFixed(RATE_PLACES);
    s = s.indexOf(".") >= 0 ? s.replace(/0+$/, "").replace(/\.$/, "") : s;
    return positiveRate(s) ? s : null;
  }
  function parseBinance(json) {
    var out = {};
    if (!json || !json.length) return out;
    var bySymbol = {};
    for (var i = 0; i < json.length; i++) {
      if (json[i] && json[i].symbol) bySymbol[json[i].symbol] = json[i].price;
    }
    Object.keys(BINANCE_PAIRS).forEach(function(code) {
      var p = BINANCE_PAIRS[code];
      if (bySymbol[p.symbol] == null) return;
      var r = normRate(bySymbol[p.symbol], p.invert);
      if (r) out[code] = { rate: r, pair: p.symbol };
    });
    return out;
  }
  function parseOkx(code, json) {
    if (!json || String(json.code) !== "0" || !json.data || !json.data[0]) return null;
    var row = json.data[0];
    if (row.instId && row.instId !== OKX_PAIRS[code]) return null;
    var r = normRate(row.last, false);
    return r ? { rate: r, pair: OKX_PAIRS[code] } : null;
  }
  function parseEcb(json) {
    var out = {};
    if (!json || json.base !== "USD" || !json.rates) return out;
    out.USD = { rate: "1", pair: "USD", date: json.date || null };
    ECB_CODES.forEach(function(code) {
      if (code === "USD" || json.rates[code] == null) return;
      var r = normRate(json.rates[code], false);
      if (r) out[code] = { rate: r, pair: "USD/" + code, date: json.date || null };
    });
    return out;
  }
  function pickRates(results, ts) {
    var out = {};
    CURRENCIES.forEach(function(code) {
      for (var i = 0; i < SOURCE_ORDER.length; i++) {
        var src = SOURCE_ORDER[i];
        var got = results && results[src] && results[src][code];
        if (got && got.rate) {
          out[code] = { rate: got.rate, source: src, pair: got.pair, ts, assumed: src === "ecb" };
          if (got.date) out[code].date = got.date;
          return;
        }
      }
    });
    return out;
  }
  function mergeRates(prev, next) {
    var out = {};
    Object.keys(prev || {}).forEach(function(k) {
      out[k] = prev[k];
    });
    Object.keys(next || {}).forEach(function(k) {
      out[k] = next[k];
    });
    return out;
  }
  function rateState(entry, now2) {
    if (!entry || !entry.rate || !entry.ts) return "off";
    var age = now2 - entry.ts;
    if (!(age >= 0)) age = 0;
    if (age > OFF_MS) return "off";
    if (age > STALE_MS) return "stale";
    return "fresh";
  }
  function toFiat(usdt, rate) {
    var Dx = needDec();
    return Dx(usdt.toPlain ? usdt.toPlain() : String(usdt)).mul(Dx(String(rate)));
  }
  function toUsdt(fiat, rate) {
    var Dx = needDec();
    return Dx(fiat.toPlain ? fiat.toPlain() : String(fiat)).div(Dx(String(rate)));
  }
  function roundFor(code, value) {
    var Dx = needDec();
    return Dx(value.toPlain ? value.toPlain() : String(value)).toFixed(decimalsFor(code));
  }
  function gramPrice(ounceUsdt, rate) {
    var Dx = needDec();
    var g = Dx(ounceUsdt.toPlain ? ounceUsdt.toPlain() : String(ounceUsdt)).div(Dx(GRAMS_PER_OUNCE));
    return rate ? g.mul(Dx(String(rate))) : g;
  }
  function defaultCurrency(lang2, isAvailable) {
    var avail = typeof isAvailable === "function" ? isAvailable : function() {
      return true;
    };
    switch (lang2) {
      case "de":
        return "EUR";
      case "es":
        return "EUR";
      case "tr":
        return "TRY";
      case "pt":
        return "BRL";
      case "ru":
        return avail("RUB") ? "RUB" : "USD";
      case "ar":
        return null;
      default:
        return "USD";
    }
  }
  function localeFor(lang2) {
    return LOCALES[lang2] || LOCALES.en;
  }
  function plainNumber(s, lang2) {
    var neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    var parts = s.split(".");
    var th = lang2 === "en" || lang2 === "ar" ? "," : lang2 === "ru" ? "\xA0" : ".";
    var dp = lang2 === "en" || lang2 === "ar" ? "." : ",";
    var i = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, th);
    return (neg ? "\u2212" : "") + i + (parts[1] ? dp + parts[1] : "");
  }
  var nfCache = {};
  function moneyFormatter(code, lang2) {
    var key = code + "|" + lang2;
    if (nfCache[key] !== void 0) return nfCache[key];
    var nf = null;
    if (typeof Intl !== "undefined" && Intl.NumberFormat) {
      var dp = decimalsFor(code);
      var base = { style: "currency", currency: code, minimumFractionDigits: dp, maximumFractionDigits: dp };
      try {
        nf = new Intl.NumberFormat(localeFor(lang2), Object.assign({ currencyDisplay: "narrowSymbol" }, base));
      } catch (e) {
        try {
          nf = new Intl.NumberFormat(localeFor(lang2), base);
        } catch (e2) {
          nf = null;
        }
      }
    }
    nfCache[key] = nf;
    return nf;
  }
  function formatMoney(value, code, lang2) {
    var s = roundFor(code, value);
    if (code === "USDT") return plainNumber(s, lang2) + " USDT";
    var nf = moneyFormatter(code, lang2);
    if (!nf) return plainNumber(s, lang2) + " " + code;
    return nf.format(Number(s)).replace(/^-/, "\u2212");
  }
  function ratePlaces(rate) {
    var Dx = needDec();
    return Dx(String(rate)).lt("10") ? 4 : 2;
  }
  function formatRate(rate, lang2) {
    var Dx = needDec();
    return plainNumber(Dx(String(rate)).toFixed(ratePlaces(rate)), lang2);
  }
  function hhmm(ts) {
    var d = new Date(ts);
    var p = function(n) {
      return (n < 10 ? "0" : "") + n;
    };
    return p(d.getHours()) + ":" + p(d.getMinutes());
  }
  function sourceLabel(entry, lang2) {
    var L2 = I18N[lang2] || I18N.en;
    if (!entry) return "";
    if (entry.source === "binance") return "Binance";
    if (entry.source === "okx") return "OKX";
    return L2.ecb + " (Frankfurter)";
  }
  function rateLine(code, entry, lang2, now2) {
    var L2 = I18N[lang2] || I18N.en;
    var parts = ["1 USDT \u2248 " + formatRate(entry.rate, lang2) + " " + code, sourceLabel(entry, lang2), hhmm(entry.ts)];
    if (entry.assumed) parts.push(L2.assumed);
    var st = rateState(entry, now2);
    if (st === "stale") parts.push(L2.stale);
    return parts.join(" \xB7 ");
  }
  function readCache(storage) {
    try {
      var raw = storage && storage.getItem(CACHE_KEY);
      if (!raw) return null;
      var j = JSON.parse(raw);
      if (!j || j.v !== 1 || !j.rates || typeof j.at !== "number") return null;
      return j;
    } catch (e) {
      return null;
    }
  }
  function writeCache(storage, data) {
    try {
      if (storage) storage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch (e) {
    }
  }
  function lastTry(storage) {
    try {
      var v = Number(storage && storage.getItem(TRY_KEY));
      return isFinite(v) ? v : 0;
    } catch (e) {
      return 0;
    }
  }
  function shouldFetch(storage, now2, force) {
    var c = readCache(storage);
    if (!force && c && now2 - c.at >= 0 && now2 - c.at < CACHE_MS) return false;
    var lt = lastTry(storage);
    if (lt && now2 - lt >= 0 && now2 - lt < MIN_INTERVAL_MS) return false;
    return true;
  }
  function fetchJson(fetchFn, url) {
    var ctrl = null, timer = null;
    try {
      if (typeof AbortController !== "undefined") ctrl = new AbortController();
    } catch (e) {
      ctrl = null;
    }
    var p;
    try {
      p = Promise.resolve(fetchFn(url, ctrl ? { signal: ctrl.signal, cache: "no-store" } : { cache: "no-store" }));
    } catch (e) {
      p = Promise.reject(e);
    }
    p = p.then(function(res) {
      if (!res || !res.ok) throw new Error("HTTP");
      return res.json();
    });
    var timeout = new Promise(function(_, reject) {
      timer = setTimeout(function() {
        try {
          if (ctrl) ctrl.abort();
        } catch (e) {
        }
        reject(new Error("TIMEOUT"));
      }, FETCH_TIMEOUT_MS);
    });
    return Promise.race([p, timeout]).then(function(v) {
      clearTimeout(timer);
      return v;
    }, function(e) {
      clearTimeout(timer);
      throw e;
    });
  }
  function refresh(opts) {
    var storage = opts.storage, fetchFn = opts.fetch, now2 = opts.now || Date.now();
    var prev = readCache(storage);
    if (!fetchFn || !shouldFetch(storage, now2, opts.force)) {
      return Promise.resolve({ rates: prev ? prev.rates : {}, at: prev ? prev.at : 0, fetched: false, calls: [] });
    }
    try {
      storage.setItem(TRY_KEY, String(now2));
    } catch (e) {
    }
    var results = { binance: null, okx: {}, ecb: null };
    var calls = [];
    var symbols = Object.keys(BINANCE_PAIRS).map(function(c) {
      return BINANCE_PAIRS[c].symbol;
    });
    var binUrl = BINANCE_URL + encodeURIComponent(JSON.stringify(symbols));
    calls.push("binance");
    return fetchJson(fetchFn, binUrl).then(function(j) {
      results.binance = parseBinance(j);
    }, function() {
      results.binance = null;
    }).then(function() {
      var need = Object.keys(OKX_PAIRS).filter(function(c) {
        return !(results.binance && results.binance[c]);
      });
      return Promise.all(need.map(function(code) {
        calls.push("okx:" + code);
        return fetchJson(fetchFn, OKX_URL + OKX_PAIRS[code]).then(function(j) {
          var r = parseOkx(code, j);
          if (r) results.okx[code] = r;
        }, function() {
        });
      }));
    }).then(function() {
      var need = ECB_CODES.filter(function(c) {
        return !(results.binance && results.binance[c]) && !results.okx[c];
      });
      if (!need.length) return null;
      var to = need.filter(function(c) {
        return c !== "USD";
      });
      if (!to.length) to = ["EUR"];
      calls.push("ecb");
      return fetchJson(fetchFn, ECB_URL + to.join(",")).then(function(j) {
        results.ecb = parseEcb(j);
      }, function() {
      });
    }).then(function() {
      var fresh = pickRates(results, now2);
      var gotAny = Object.keys(fresh).length > 0;
      var rates = mergeRates(prev ? prev.rates : {}, fresh);
      var at = gotAny ? now2 : prev ? prev.at : 0;
      writeCache(storage, { v: 1, at, rates });
      return { rates, at, fetched: true, gotAny, calls };
    }).catch(function() {
      return { rates: prev ? prev.rates : {}, at: prev ? prev.at : 0, fetched: false, calls };
    });
  }
  var core = {
    CURRENCIES,
    SOURCE_ORDER,
    BINANCE_PAIRS,
    OKX_PAIRS,
    ECB_CODES,
    STALE_MS,
    OFF_MS,
    CACHE_MS,
    MIN_INTERVAL_MS,
    CACHE_KEY,
    TRY_KEY,
    PICK_KEY,
    NOTICE_KEY,
    GRAMS_PER_OUNCE,
    I18N,
    hasAnySource,
    decimalsFor,
    parseBinance,
    parseOkx,
    parseEcb,
    pickRates,
    mergeRates,
    rateState,
    toFiat,
    toUsdt,
    roundFor,
    gramPrice,
    defaultCurrency,
    localeFor,
    formatMoney,
    formatRate,
    rateLine,
    readCache,
    shouldFetch,
    refresh
  };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  if (typeof document === "undefined" || typeof window === "undefined") return;
  var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  lang = lang.indexOf("pt") === 0 ? "pt" : lang.slice(0, 2);
  if (!I18N[lang]) lang = "en";
  var L = I18N[lang];
  var ss = null, ls = null;
  try {
    ss = window.sessionStorage;
  } catch (e) {
    ss = null;
  }
  try {
    ls = window.localStorage;
  } catch (e) {
    ls = null;
  }
  var cached = readCache(ss);
  var state = { rates: cached ? cached.rates : {}, loaded: !!cached, listeners: [], sig: "" };
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function now() {
    return Date.now();
  }
  function available(code) {
    var e = state.rates[code];
    return !!e && rateState(e, now()) !== "off";
  }
  function stored() {
    try {
      var v = ls && ls.getItem(PICK_KEY);
      if (v === "USDT" || isCurrency(v)) return v;
    } catch (e) {
    }
    return null;
  }
  function selected() {
    var s = stored();
    if (s) return s;
    return defaultCurrency(lang, available);
  }
  function setSelected(code) {
    if (code !== "USDT" && !isCurrency(code)) return;
    try {
      if (ls) ls.setItem(PICK_KEY, code);
    } catch (e) {
    }
    emit(true);
    if (code !== "USDT") doRefresh(false);
  }
  function active() {
    if (!Dm) return null;
    var code = selected();
    if (!code || code === "USDT") return null;
    var e = state.rates[code];
    if (!e) return null;
    var st = rateState(e, now());
    if (st === "off") return null;
    return { code, rate: e.rate, source: e.source, ts: e.ts, assumed: !!e.assumed, stale: st === "stale", entry: e };
  }
  function status() {
    var code = selected();
    if (!code) return { code: null, reason: "none" };
    if (code === "USDT") return { code, reason: "usdt" };
    var e = state.rates[code];
    if (!e) return { code, reason: state.loaded ? "unavailable" : "loading" };
    var st = rateState(e, now());
    if (st === "off") return { code, reason: "off" };
    return { code, reason: st };
  }
  function signature() {
    var a = active();
    var st = status();
    return [st.code, st.reason, a ? a.rate : "", a ? a.ts : "", CURRENCIES.map(function(c) {
      return available(c) ? 1 : 0;
    }).join("")].join("|");
  }
  function emit(force) {
    var sig = signature();
    if (!force && sig === state.sig) return;
    state.sig = sig;
    syncPickers();
    for (var i = 0; i < state.listeners.length; i++) {
      try {
        state.listeners[i](active());
      } catch (e) {
      }
    }
  }
  function onChange(fn) {
    if (typeof fn === "function") state.listeners.push(fn);
  }
  function money(value, code) {
    return formatMoney(value, code, lang);
  }
  function moneyHtml(value, code) {
    return '<bdi dir="ltr">' + esc(money(value, code)) + "</bdi>";
  }
  function subHtml(usdt, cls) {
    var a = active();
    if (!a || usdt === null || usdt === void 0 || usdt === "") return "";
    try {
      return '<small class="lw-fx' + (cls ? " " + cls : "") + '">\u2248 ' + moneyHtml(toFiat(usdt, a.rate), a.code) + "</small>";
    } catch (e) {
      return "";
    }
  }
  function noticeSeen() {
    try {
      return !!(ls && ls.getItem(NOTICE_KEY) === "1");
    } catch (e) {
      return true;
    }
  }
  function noticeHtml() {
    if (noticeSeen()) return "";
    return '<div class="lw-fx-notice" role="note"><span>' + esc(L.notice) + '</span> <button type="button" data-lw-fx-ok>' + esc(L.ok) + "</button></div>";
  }
  function rateHtml() {
    var a = active();
    if (a) {
      return '<div class="lw-fx-rate' + (a.stale ? " stale" : "") + '" data-lw-fx-rate><bdi dir="ltr">' + esc(rateLine(a.code, a.entry, lang, now())) + "</bdi></div>" + noticeHtml();
    }
    var st = status();
    if (st.reason === "off") return '<div class="lw-fx-rate stale" data-lw-fx-rate>' + esc(L.off) + "</div>";
    if (st.reason === "unavailable") return '<div class="lw-fx-rate" data-lw-fx-rate>' + esc(L.noRate.replace("{cur}", st.code)) + "</div>";
    return "";
  }
  function t(key) {
    return L[key] != null ? L[key] : I18N.en[key] || key;
  }
  var pickers = [];
  function optionsHtml(short) {
    var cur = selected();
    var html = "";
    if (!cur) html += '<option value="" disabled selected>\u2014 ' + esc(L.pick) + "</option>";
    html += '<option value="USDT"' + (cur === "USDT" ? " selected" : "") + (short ? ' title="' + esc(L.usdtOnly) + '" aria-label="' + esc(L.usdtOnly) + '">USDT' : ">" + esc(L.usdtOnly)) + "</option>";
    CURRENCIES.forEach(function(code) {
      var off = !hasAnySource(code) || state.loaded && !available(code);
      var full = code + (off ? " \u2013 " + L.unavailable : "");
      var label = short ? code : full;
      html += '<option value="' + code + '"' + (code === cur ? " selected" : "") + (off ? " disabled" : "") + (label !== full ? ' title="' + esc(full) + '" aria-label="' + esc(full) + '"' : "") + ">" + esc(label) + "</option>";
    });
    return html;
  }
  function syncShortTitle(sel) {
    var cur = sel.value;
    var off = cur && cur !== "USDT" && (!hasAnySource(cur) || state.loaded && !available(cur));
    sel.title = L.pick + (cur ? ": " + (cur === "USDT" ? L.usdtOnly : cur + (off ? " \u2013 " + L.unavailable : "")) : "");
  }
  function syncPickers() {
    pickers = pickers.filter(function(p) {
      return p.el && p.el.isConnected !== false;
    });
    pickers.forEach(function(p) {
      var focused = document.activeElement === p.el;
      if (focused) return;
      p.el.innerHTML = optionsHtml(p.short);
      if (p.short) syncShortTitle(p.el);
    });
  }
  function bindSelect(sel, short) {
    sel.innerHTML = optionsHtml(short);
    sel.addEventListener("change", function() {
      if (sel.value) setSelected(sel.value);
    });
    sel.addEventListener("blur", function() {
      syncPickers();
    });
    if (short) {
      syncShortTitle(sel);
      sel.addEventListener("change", function() {
        syncShortTitle(sel);
      });
    }
    pickers.push({ el: sel, short });
    return sel;
  }
  function mountMenuPicker() {
    var langSel = document.getElementById("langSelect");
    if (!langSel || document.getElementById("curSelect")) return;
    var host = langSel.closest ? langSel.closest(".lang") : null;
    if (!host) return;
    var label = document.createElement("label");
    label.className = "lang-label lw-cur-label";
    var span = document.createElement("span");
    span.className = "visually-hidden";
    span.textContent = L.pick;
    var sel = document.createElement("select");
    sel.id = "curSelect";
    sel.className = "lang-select lw-cur-select";
    sel.setAttribute("aria-label", L.pick);
    sel.title = L.pick;
    label.appendChild(span);
    label.appendChild(sel);
    host.appendChild(label);
    if (host.classList) host.classList.add("lw-has-cur");
    bindSelect(sel, true);
  }
  function mountPicker(el, id) {
    if (!el) return null;
    el.innerHTML = '<label class="lw-cur-card"><span>' + esc(L.pick) + '</span><select class="lw-cur-full" id="' + esc(id || "curSelectData") + '"></select></label><p class="lw-fx-small">' + esc(L.stored) + "</p><div data-lw-fx-rate-host></div>";
    var sel = el.querySelector("select");
    bindSelect(sel, false);
    var host = el.querySelector("[data-lw-fx-rate-host]");
    var paint = function() {
      if (host.isConnected !== false) host.innerHTML = rateHtml();
    };
    paint();
    onChange(paint);
    return sel;
  }
  function promptEligible() {
    return lang === "ar" && !stored();
  }
  function activatePrompt(done) {
    var bar = document.createElement("div");
    bar.className = "lw-cur-prompt";
    bar.id = "lwCurPrompt";
    bar.setAttribute("role", "status");
    bar.innerHTML = "<span>" + esc(L.choose) + '</span> <select class="lw-cur-full" id="curSelectPrompt" aria-label="' + esc(L.pick) + '"></select>';
    var sel = bar.querySelector("select");
    bindSelect(sel, false);
    sel.addEventListener("change", function() {
      if (!sel.value) return;
      if (bar.parentNode) bar.parentNode.removeChild(bar);
      done();
    });
    document.body.insertBefore(bar, document.body.firstChild);
  }
  var CSS = ".lw-fx{display:block;font-size:12px;color:var(--muted,#A1AAA3);font-weight:400;line-height:1.35}.lw-fx-rate{font-size:12px;color:var(--muted,#A1AAA3);margin:8px 0 0;overflow-wrap:anywhere}.lw-fx-rate.stale{color:var(--warn,#F59E0B)}.lw-fx-notice{font-size:12px;color:var(--ink,#E4E8E5);background:var(--panel2,#1B2420);border:1px solid var(--line,#2A3630);border-radius:8px;padding:6px 8px;margin:6px 0 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.lw-fx-notice button{border:1px solid var(--line,#2A3630);background:var(--bg,#101412);color:var(--ink,#E4E8E5);border-radius:6px;padding:2px 10px;min-height:28px;cursor:pointer;font:600 12px Inter,system-ui,sans-serif}.lw-cur-label{margin-inline-start:6px}.lw-cur-select{max-width:96px}.lw-cur-card{display:flex;flex-direction:column;gap:6px;font-size:14px;color:var(--muted,#A1AAA3);max-width:360px}.lw-cur-full{background:var(--bg,#101412);border:1px solid var(--line,#2A3630);border-radius:9px;color:var(--ink,#E4E8E5);padding:8px 10px;min-height:44px;font:inherit;max-width:100%}.lw-fx-small{font-size:12px;color:var(--muted,#A1AAA3);margin:6px 0 0}.lw-cur-prompt{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 16px;background:#1B2420;border-bottom:1px solid #2A3630;color:#E4E8E5;font:14px/1.4 Inter,system-ui,sans-serif}.lw-cur-prompt select{flex:0 1 auto}";
  function injectCss() {
    if (document.getElementById("lwFxCss")) return;
    var st = document.createElement("style");
    st.id = "lwFxCss";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  function doRefresh(force) {
    if (typeof fetch !== "function") {
      state.loaded = true;
      emit();
      return Promise.resolve();
    }
    return refresh({ storage: ss, fetch: function(u, o) {
      return fetch(u, o);
    }, now: now(), force: !!force }).then(function(r) {
      state.rates = r.rates || {};
      state.loaded = true;
      emit();
    }, function() {
      state.loaded = true;
      emit();
    });
  }
  function boot() {
    injectCss();
    mountMenuPicker();
    document.addEventListener("click", function(ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest("[data-lw-fx-ok]") : null;
      if (!b) return;
      try {
        if (ls) ls.setItem(NOTICE_KEY, "1");
      } catch (e) {
      }
      var all = document.querySelectorAll(".lw-fx-notice");
      for (var i = 0; i < all.length; i++) all[i].parentNode.removeChild(all[i]);
    });
    if (window.LotwiseTopBanners) window.LotwiseTopBanners.register("currency", 2.5, promptEligible, activatePrompt);
    else if (promptEligible()) activatePrompt(function() {
    });
    if (selected() !== "USDT") doRefresh(false);
    else emit(true);
    setInterval(function() {
      if (document.hidden) return;
      if (selected() !== "USDT") doRefresh(false);
      emit();
    }, MIN_INTERVAL_MS);
  }
  root.LotwiseCurrency = {
    core,
    lang,
    t,
    selected,
    set: setSelected,
    active,
    status,
    available,
    onChange,
    refresh: doRefresh,
    toFiat,
    toUsdt,
    roundFor,
    gramPrice,
    money,
    moneyHtml,
    subHtml,
    rateHtml,
    noticeHtml,
    mountPicker,
    esc,
    _state: state
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(typeof window !== "undefined" ? window : this);
