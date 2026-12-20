/**
 * Lotwise "My currency" – approximate display/input conversion only.
 * All calculations stay in USDT with the exact Dec engine; a fiat amount is
 * only converted at the input/display edge.
 *
 * Rate = fiat units per 1 USDT, stored as a decimal string.
 * Sources (public, no API key), tried in this order per currency:
 *   1. Binance spot via data-api.binance.vision (one batched request):
 *      USDTTRY, USDTBRL, EURUSDT (inverted), GBPUSDT (inverted), USDTPLN, USDTRUB, USDTAED
 *   2. OKX spot /api/v5/market/ticker:
 *      USDT-TRY, USDT-BRL, USDT-EUR, USDT-AED, USDT-USD
 *   3. ECB reference rates via api.frankfurter.dev/v1 (USD base, USDT ≈ USD assumed):
 *      USD, EUR, TRY, GBP, CHF, BRL, PLN, INR
 * SAR and EGP have no public USDT or ECB source → shown as "rate not available".
 */
(function (root) {
  "use strict";

  var Dm = null;
  if (typeof D === "function") Dm = D;
  else if (typeof require === "function") {
    try { Dm = require("./engine.js").D; } catch (e) { Dm = null; }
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

  var STALE_MS = 15 * 60 * 1000;
  var OFF_MS = 24 * 60 * 60 * 1000;
  var CACHE_MS = 10 * 60 * 1000;
  var MIN_INTERVAL_MS = 60 * 1000;
  var FETCH_TIMEOUT_MS = 7000;
  var CACHE_KEY = "lw_fx_cache";
  var TRY_KEY = "lw_fx_last_try";
  var PICK_KEY = "lw_currency";
  var NOTICE_KEY = "lw_fx_notice_seen";
  var GRAMS_PER_OUNCE = "31.1034768";
  var RATE_PLACES = 10;

  /** ISO 4217 minor units for the offered currencies (USDT shown with 2). */
  var DECIMALS = { USDT: 2, USD: 2, EUR: 2, TRY: 2, GBP: 2, CHF: 2, BRL: 2, AED: 2, SAR: 2, EGP: 2, RUB: 2, PLN: 2, INR: 2 };

  var LOCALES = { en: "en-US", de: "de-DE", tr: "tr-TR", ar: "ar-u-nu-latn", es: "es-ES", ru: "ru-RU", pt: "pt-BR" };

  var I18N = {
    en: {
      pick: "My currency", usdtOnly: "Show USDT only", usdtShort: "USDT only", unavailable: "rate not available",
      stale: "Rate outdated", off: "Rate older than 24 h – showing USDT only",
      notice: "Conversion is approximate; your exchange calculates in USDT.", ok: "OK",
      assumed: "USDT ≈ USD assumed", ecb: "ECB", choose: "Choose your currency for approximate conversions:",
      noRate: "{cur}: rate not available – USDT only",
      gram: "Gram of gold (calculated from XAU/USDT, not a jeweller or bank price)",
      inputIn: "Enter amounts in", showMarkets: "Also show prices in {cur}",
      lossStop: "Loss at stop", profitTp: "Profit at take-profit", posValue: "Position value", margin: "Margin",
      approx: "In {cur} (approx.)", stored: "Saved only in this browser (localStorage)."
    },
    de: {
      pick: "Meine Währung", usdtOnly: "Nur USDT anzeigen", usdtShort: "Nur USDT", unavailable: "Kurs nicht verfügbar",
      stale: "Kurs veraltet", off: "Kurs älter als 24 h – nur USDT",
      notice: "Umrechnung ist ungefähr; deine Börse rechnet in USDT.", ok: "OK",
      assumed: "USDT ≈ USD angenommen", ecb: "EZB", choose: "Wähle deine Währung für ungefähre Umrechnungen:",
      noRate: "{cur}: Kurs nicht verfügbar – nur USDT",
      gram: "Gramm Gold (rechnerisch aus XAU/USDT, nicht Juwelier-/Bankpreis)",
      inputIn: "Beträge eingeben in", showMarkets: "Preise auch in {cur} zeigen",
      lossStop: "Verlust beim Stop", profitTp: "Gewinn beim Take-Profit", posValue: "Positionswert", margin: "Margin",
      approx: "In {cur} (ungefähr)", stored: "Wird nur in diesem Browser gespeichert (localStorage)."
    },
    tr: {
      pick: "Para birimim", usdtOnly: "Yalnızca USDT göster", usdtShort: "Yalnızca USDT", unavailable: "Kur mevcut değil",
      stale: "Kur güncel değil", off: "Kur 24 saatten eski – yalnızca USDT",
      notice: "Çevrim yaklaşıktır; borsanız USDT ile hesaplar.", ok: "Tamam",
      assumed: "USDT ≈ USD varsayıldı", ecb: "AMB", choose: "Yaklaşık çevrimler için para biriminizi seçin:",
      noRate: "{cur}: kur mevcut değil – yalnızca USDT",
      gram: "Gram altın (XAU/USDT’den hesaplanır, kuyumcu/banka fiyatı değildir)",
      inputIn: "Tutar birimi", showMarkets: "Fiyatları {cur} olarak da göster",
      lossStop: "Stop’ta zarar", profitTp: "Kâr al’da kâr", posValue: "Pozisyon değeri", margin: "Teminat",
      approx: "{cur} cinsinden (yaklaşık)", stored: "Yalnızca bu tarayıcıda saklanır (localStorage)."
    },
    ar: {
      pick: "عملتي", usdtOnly: "عرض USDT فقط", usdtShort: "USDT فقط", unavailable: "السعر غير متاح",
      stale: "السعر قديم", off: "السعر أقدم من 24 ساعة – USDT فقط",
      notice: "التحويل تقريبي؛ منصتك تحسب بـ USDT.", ok: "حسنًا",
      assumed: "يُفترض أن USDT ≈ USD", ecb: "البنك المركزي الأوروبي", choose: "اختر عملتك للتحويلات التقريبية:",
      noRate: "{cur}: السعر غير متاح – USDT فقط",
      gram: "غرام الذهب (محسوب من XAU/USDT، وليس سعر الصائغ أو البنك)",
      inputIn: "إدخال المبالغ بـ", showMarkets: "عرض الأسعار أيضًا بـ {cur}",
      lossStop: "الخسارة عند وقف الخسارة", profitTp: "الربح عند جني الأرباح", posValue: "قيمة المركز", margin: "الهامش",
      approx: "بـ {cur} (تقريبًا)", stored: "يُحفظ في هذا المتصفح فقط (localStorage)."
    },
    es: {
      pick: "Mi moneda", usdtOnly: "Mostrar solo USDT", usdtShort: "Solo USDT", unavailable: "tipo no disponible",
      stale: "Tipo desactualizado", off: "Tipo de más de 24 h – solo USDT",
      notice: "La conversión es aproximada; tu exchange calcula en USDT.", ok: "Entendido",
      assumed: "Se asume USDT ≈ USD", ecb: "BCE", choose: "Elige tu moneda para conversiones aproximadas:",
      noRate: "{cur}: tipo no disponible – solo USDT",
      gram: "Gramo de oro (calculado a partir de XAU/USDT, no es precio de joyería ni de banco)",
      inputIn: "Introducir importes en", showMarkets: "Mostrar precios también en {cur}",
      lossStop: "Pérdida en el stop", profitTp: "Ganancia en el take-profit", posValue: "Valor de la posición", margin: "Margen",
      approx: "En {cur} (aprox.)", stored: "Se guarda solo en este navegador (localStorage)."
    },
    ru: {
      pick: "Моя валюта", usdtOnly: "Показывать только USDT", usdtShort: "Только USDT", unavailable: "курс недоступен",
      stale: "Курс устарел", off: "Курс старше 24 ч – только USDT",
      notice: "Пересчёт приблизительный; ваша биржа считает в USDT.", ok: "Понятно",
      assumed: "Принято USDT ≈ USD", ecb: "ЕЦБ", choose: "Выберите валюту для приблизительного пересчёта:",
      noRate: "{cur}: курс недоступен – только USDT",
      gram: "Грамм золота (расчёт из XAU/USDT, не цена ювелира или банка)",
      inputIn: "Вводить суммы в", showMarkets: "Показывать цены также в {cur}",
      lossStop: "Убыток на стопе", profitTp: "Прибыль на тейк-профите", posValue: "Стоимость позиции", margin: "Маржа",
      approx: "В {cur} (примерно)", stored: "Хранится только в этом браузере (localStorage)."
    },
    pt: {
      pick: "Minha moeda", usdtOnly: "Mostrar só USDT", usdtShort: "Só USDT", unavailable: "cotação indisponível",
      stale: "Cotação desatualizada", off: "Cotação com mais de 24 h – só USDT",
      notice: "A conversão é aproximada; sua corretora calcula em USDT.", ok: "Entendi",
      assumed: "Assume-se USDT ≈ USD", ecb: "BCE", choose: "Escolha sua moeda para conversões aproximadas:",
      noRate: "{cur}: cotação indisponível – só USDT",
      gram: "Grama de ouro (calculado a partir de XAU/USDT, não é preço de joalheria nem de banco)",
      inputIn: "Inserir valores em", showMarkets: "Mostrar preços também em {cur}",
      lossStop: "Perda no stop", profitTp: "Lucro no take-profit", posValue: "Valor da posição", margin: "Margem",
      approx: "Em {cur} (aprox.)", stored: "Salvo apenas neste navegador (localStorage)."
    }
  };

  /* ------------------------------------------------------------------ core ----- */

  function isCurrency(code) { return CURRENCIES.indexOf(code) >= 0; }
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
    } catch (e) { return null; }
  }
  /** Normalise "fiat per 1 USDT" from a pair price; invert for EURUSDT-style pairs. */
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
    Object.keys(BINANCE_PAIRS).forEach(function (code) {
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
    ECB_CODES.forEach(function (code) {
      if (code === "USD" || json.rates[code] == null) return;
      var r = normRate(json.rates[code], false);
      if (r) out[code] = { rate: r, pair: "USD/" + code, date: json.date || null };
    });
    return out;
  }

  /** Pick one rate per currency in SOURCE_ORDER; ts = when we received it. */
  function pickRates(results, ts) {
    var out = {};
    CURRENCIES.forEach(function (code) {
      for (var i = 0; i < SOURCE_ORDER.length; i++) {
        var src = SOURCE_ORDER[i];
        var got = results && results[src] && results[src][code];
        if (got && got.rate) {
          out[code] = { rate: got.rate, source: src, pair: got.pair, ts: ts, assumed: src === "ecb" };
          if (got.date) out[code].date = got.date;
          return;
        }
      }
    });
    return out;
  }
  /** Keep previous entries for currencies the new round could not refresh. */
  function mergeRates(prev, next) {
    var out = {};
    Object.keys(prev || {}).forEach(function (k) { out[k] = prev[k]; });
    Object.keys(next || {}).forEach(function (k) { out[k] = next[k]; });
    return out;
  }

  /** "fresh" ≤ 15 min, "stale" ≤ 24 h, else "off" (never shown as current). */
  function rateState(entry, now) {
    if (!entry || !entry.rate || !entry.ts) return "off";
    var age = now - entry.ts;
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
  /** XAU/USDT is quoted per troy ounce. */
  function gramPrice(ounceUsdt, rate) {
    var Dx = needDec();
    var g = Dx(ounceUsdt.toPlain ? ounceUsdt.toPlain() : String(ounceUsdt)).div(Dx(GRAMS_PER_OUNCE));
    return rate ? g.mul(Dx(String(rate))) : g;
  }

  /** Default on first visit; ar returns null so the page asks instead of guessing. */
  function defaultCurrency(lang, isAvailable) {
    var avail = typeof isAvailable === "function" ? isAvailable : function () { return true; };
    switch (lang) {
      case "de": return "EUR";
      case "es": return "EUR";
      case "tr": return "TRY";
      case "pt": return "BRL";
      case "ru": return avail("RUB") ? "RUB" : "USD";
      case "ar": return null;
      default: return "USD";
    }
  }

  function localeFor(lang) { return LOCALES[lang] || LOCALES.en; }

  function plainNumber(s, lang) {
    var neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    var parts = s.split(".");
    var th = (lang === "en" || lang === "ar") ? "," : (lang === "ru" ? "\u00a0" : ".");
    var dp = (lang === "en" || lang === "ar") ? "." : ",";
    var i = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, th);
    return (neg ? "−" : "") + i + (parts[1] ? dp + parts[1] : "");
  }

  var nfCache = {};
  function moneyFormatter(code, lang) {
    var key = code + "|" + lang;
    if (nfCache[key] !== undefined) return nfCache[key];
    var nf = null;
    if (typeof Intl !== "undefined" && Intl.NumberFormat) {
      var dp = decimalsFor(code);
      var base = { style: "currency", currency: code, minimumFractionDigits: dp, maximumFractionDigits: dp };
      try {
        nf = new Intl.NumberFormat(localeFor(lang), Object.assign({ currencyDisplay: "narrowSymbol" }, base));
      } catch (e) {
        try { nf = new Intl.NumberFormat(localeFor(lang), base); } catch (e2) { nf = null; }
      }
    }
    nfCache[key] = nf;
    return nf;
  }
  /** Currency text per locale, e.g. de TRY "1.234,56 ₺", en EUR "€1,234.56". Rounded half-up first. */
  function formatMoney(value, code, lang) {
    var s = roundFor(code, value);
    if (code === "USDT") return plainNumber(s, lang) + " USDT";
    var nf = moneyFormatter(code, lang);
    if (!nf) return plainNumber(s, lang) + " " + code;
    return nf.format(Number(s)).replace(/^-/, "−");
  }
  function ratePlaces(rate) {
    var Dx = needDec();
    return Dx(String(rate)).lt("10") ? 4 : 2;
  }
  function formatRate(rate, lang) {
    var Dx = needDec();
    return plainNumber(Dx(String(rate)).toFixed(ratePlaces(rate)), lang);
  }
  function hhmm(ts) {
    var d = new Date(ts);
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return p(d.getHours()) + ":" + p(d.getMinutes());
  }
  function sourceLabel(entry, lang) {
    var L = I18N[lang] || I18N.en;
    if (!entry) return "";
    if (entry.source === "binance") return "Binance";
    if (entry.source === "okx") return "OKX";
    return L.ecb + " (Frankfurter)";
  }
  /** "1 USDT ≈ 34,12 TRY · Binance · 10:42" (+ assumption / stale note). */
  function rateLine(code, entry, lang, now) {
    var L = I18N[lang] || I18N.en;
    var parts = ["1 USDT ≈ " + formatRate(entry.rate, lang) + " " + code, sourceLabel(entry, lang), hhmm(entry.ts)];
    if (entry.assumed) parts.push(L.assumed);
    var st = rateState(entry, now);
    if (st === "stale") parts.push(L.stale);
    return parts.join(" · ");
  }

  /* ------------------------------------------------------- cache + fetching ----- */

  function readCache(storage) {
    try {
      var raw = storage && storage.getItem(CACHE_KEY);
      if (!raw) return null;
      var j = JSON.parse(raw);
      if (!j || j.v !== 1 || !j.rates || typeof j.at !== "number") return null;
      return j;
    } catch (e) { return null; }
  }
  function writeCache(storage, data) {
    try { if (storage) storage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) {}
  }
  function lastTry(storage) {
    try { var v = Number(storage && storage.getItem(TRY_KEY)); return isFinite(v) ? v : 0; } catch (e) { return 0; }
  }
  /** At most one refresh round per minute; a fresh cache (≤ 10 min) needs none. */
  function shouldFetch(storage, now, force) {
    var c = readCache(storage);
    if (!force && c && now - c.at >= 0 && now - c.at < CACHE_MS) return false;
    var lt = lastTry(storage);
    if (lt && now - lt >= 0 && now - lt < MIN_INTERVAL_MS) return false;
    return true;
  }

  function fetchJson(fetchFn, url) {
    var ctrl = null, timer = null;
    try { if (typeof AbortController !== "undefined") ctrl = new AbortController(); } catch (e) { ctrl = null; }
    var p;
    try {
      p = Promise.resolve(fetchFn(url, ctrl ? { signal: ctrl.signal, cache: "no-store" } : { cache: "no-store" }));
    } catch (e) {
      p = Promise.reject(e);
    }
    p = p.then(function (res) {
      if (!res || !res.ok) throw new Error("HTTP");
      return res.json();
    });
    var timeout = new Promise(function (_, reject) {
      timer = setTimeout(function () {
        try { if (ctrl) ctrl.abort(); } catch (e) {}
        reject(new Error("TIMEOUT"));
      }, FETCH_TIMEOUT_MS);
    });
    return Promise.race([p, timeout]).then(function (v) { clearTimeout(timer); return v; }, function (e) { clearTimeout(timer); throw e; });
  }

  /**
   * One refresh round: Binance (batched) → OKX for what is still missing → ECB for the rest.
   * Never throws; on total failure the previous (aging) rates are kept.
   */
  function refresh(opts) {
    var storage = opts.storage, fetchFn = opts.fetch, now = opts.now || Date.now();
    var prev = readCache(storage);
    if (!fetchFn || !shouldFetch(storage, now, opts.force)) {
      return Promise.resolve({ rates: prev ? prev.rates : {}, at: prev ? prev.at : 0, fetched: false, calls: [] });
    }
    try { storage.setItem(TRY_KEY, String(now)); } catch (e) {}
    var results = { binance: null, okx: {}, ecb: null };
    var calls = [];
    var symbols = Object.keys(BINANCE_PAIRS).map(function (c) { return BINANCE_PAIRS[c].symbol; });
    var binUrl = BINANCE_URL + encodeURIComponent(JSON.stringify(symbols));
    calls.push("binance");
    return fetchJson(fetchFn, binUrl).then(function (j) { results.binance = parseBinance(j); }, function () { results.binance = null; })
      .then(function () {
        var need = Object.keys(OKX_PAIRS).filter(function (c) { return !(results.binance && results.binance[c]); });
        return Promise.all(need.map(function (code) {
          calls.push("okx:" + code);
          return fetchJson(fetchFn, OKX_URL + OKX_PAIRS[code]).then(function (j) {
            var r = parseOkx(code, j);
            if (r) results.okx[code] = r;
          }, function () {});
        }));
      })
      .then(function () {
        var need = ECB_CODES.filter(function (c) {
          return !(results.binance && results.binance[c]) && !results.okx[c];
        });
        if (!need.length) return null;
        var to = need.filter(function (c) { return c !== "USD"; });
        if (!to.length) to = ["EUR"];
        calls.push("ecb");
        return fetchJson(fetchFn, ECB_URL + to.join(",")).then(function (j) { results.ecb = parseEcb(j); }, function () {});
      })
      .then(function () {
        var fresh = pickRates(results, now);
        var gotAny = Object.keys(fresh).length > 0;
        var rates = mergeRates(prev ? prev.rates : {}, fresh);
        var at = gotAny ? now : (prev ? prev.at : 0);
        writeCache(storage, { v: 1, at: at, rates: rates });
        return { rates: rates, at: at, fetched: true, gotAny: gotAny, calls: calls };
      })
      .catch(function () {
        return { rates: prev ? prev.rates : {}, at: prev ? prev.at : 0, fetched: false, calls: calls };
      });
  }

  var core = {
    CURRENCIES: CURRENCIES, SOURCE_ORDER: SOURCE_ORDER, BINANCE_PAIRS: BINANCE_PAIRS, OKX_PAIRS: OKX_PAIRS, ECB_CODES: ECB_CODES,
    STALE_MS: STALE_MS, OFF_MS: OFF_MS, CACHE_MS: CACHE_MS, MIN_INTERVAL_MS: MIN_INTERVAL_MS,
    CACHE_KEY: CACHE_KEY, TRY_KEY: TRY_KEY, PICK_KEY: PICK_KEY, NOTICE_KEY: NOTICE_KEY, GRAMS_PER_OUNCE: GRAMS_PER_OUNCE,
    I18N: I18N, hasAnySource: hasAnySource, decimalsFor: decimalsFor,
    parseBinance: parseBinance, parseOkx: parseOkx, parseEcb: parseEcb, pickRates: pickRates, mergeRates: mergeRates,
    rateState: rateState, toFiat: toFiat, toUsdt: toUsdt, roundFor: roundFor, gramPrice: gramPrice,
    defaultCurrency: defaultCurrency, localeFor: localeFor, formatMoney: formatMoney, formatRate: formatRate,
    rateLine: rateLine, readCache: readCache, shouldFetch: shouldFetch, refresh: refresh
  };

  if (typeof module !== "undefined" && module.exports) module.exports = core;
  if (typeof document === "undefined" || typeof window === "undefined") return;

  /* --------------------------------------------------------------- browser ----- */

  var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  lang = lang.indexOf("pt") === 0 ? "pt" : lang.slice(0, 2);
  if (!I18N[lang]) lang = "en";
  var L = I18N[lang];
  var ss = null, ls = null;
  try { ss = window.sessionStorage; } catch (e) { ss = null; }
  try { ls = window.localStorage; } catch (e) { ls = null; }

  var cached = readCache(ss);
  var state = { rates: cached ? cached.rates : {}, loaded: !!cached, listeners: [], sig: "" };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function now() { return Date.now(); }
  function available(code) {
    var e = state.rates[code];
    return !!e && rateState(e, now()) !== "off";
  }
  function stored() {
    try {
      var v = ls && ls.getItem(PICK_KEY);
      if (v === "USDT" || isCurrency(v)) return v;
    } catch (e) {}
    return null;
  }
  /** Chosen code, "USDT" for USDT only, or null (not chosen yet and no default, e.g. ar). */
  function selected() {
    var s = stored();
    if (s) return s;
    return defaultCurrency(lang, available);
  }
  function setSelected(code) {
    if (code !== "USDT" && !isCurrency(code)) return;
    try { if (ls) ls.setItem(PICK_KEY, code); } catch (e) {}
    emit(true);
    if (code !== "USDT") doRefresh(false);
  }
  /** Usable conversion right now, or null → show USDT only. */
  function active() {
    if (!Dm) return null;
    var code = selected();
    if (!code || code === "USDT") return null;
    var e = state.rates[code];
    if (!e) return null;
    var st = rateState(e, now());
    if (st === "off") return null;
    return { code: code, rate: e.rate, source: e.source, ts: e.ts, assumed: !!e.assumed, stale: st === "stale", entry: e };
  }
  function status() {
    var code = selected();
    if (!code) return { code: null, reason: "none" };
    if (code === "USDT") return { code: code, reason: "usdt" };
    var e = state.rates[code];
    if (!e) return { code: code, reason: state.loaded ? "unavailable" : "loading" };
    var st = rateState(e, now());
    if (st === "off") return { code: code, reason: "off" };
    return { code: code, reason: st };
  }
  function signature() {
    var a = active();
    var st = status();
    return [st.code, st.reason, a ? a.rate : "", a ? a.ts : "", CURRENCIES.map(function (c) { return available(c) ? 1 : 0; }).join("")].join("|");
  }
  function emit(force) {
    var sig = signature();
    if (!force && sig === state.sig) return;
    state.sig = sig;
    syncPickers();
    for (var i = 0; i < state.listeners.length; i++) {
      try { state.listeners[i](active()); } catch (e) {}
    }
  }
  function onChange(fn) { if (typeof fn === "function") state.listeners.push(fn); }

  function money(value, code) { return formatMoney(value, code, lang); }
  /** Escaped money HTML, isolated as LTR so RTL pages keep digits and symbol in order. */
  function moneyHtml(value, code) {
    return "<bdi dir=\"ltr\">" + esc(money(value, code)) + "</bdi>";
  }
  /** Small second line "≈ 1.234,56 ₺" for a USDT value, or "" when no conversion is active. */
  function subHtml(usdt, cls) {
    var a = active();
    if (!a || usdt === null || usdt === undefined || usdt === "") return "";
    try {
      return "<small class=\"lw-fx" + (cls ? " " + cls : "") + "\">≈ " + moneyHtml(toFiat(usdt, a.rate), a.code) + "</small>";
    } catch (e) { return ""; }
  }
  function noticeSeen() {
    try { return !!(ls && ls.getItem(NOTICE_KEY) === "1"); } catch (e) { return true; }
  }
  function noticeHtml() {
    if (noticeSeen()) return "";
    return "<div class=\"lw-fx-notice\" role=\"note\"><span>" + esc(L.notice) + "</span> <button type=\"button\" data-lw-fx-ok>" + esc(L.ok) + "</button></div>";
  }
  /** Rate/source/time line (+ one-time notice). Hint text when the chosen currency has no usable rate. */
  function rateHtml() {
    var a = active();
    if (a) {
      return "<div class=\"lw-fx-rate" + (a.stale ? " stale" : "") + "\" data-lw-fx-rate><bdi dir=\"ltr\">" + esc(rateLine(a.code, a.entry, lang, now())) + "</bdi></div>" + noticeHtml();
    }
    var st = status();
    if (st.reason === "off") return "<div class=\"lw-fx-rate stale\" data-lw-fx-rate>" + esc(L.off) + "</div>";
    if (st.reason === "unavailable") return "<div class=\"lw-fx-rate\" data-lw-fx-rate>" + esc(L.noRate.replace("{cur}", st.code)) + "</div>";
    return "";
  }
  function t(key) { return L[key] != null ? L[key] : (I18N.en[key] || key); }

  /* ---------- pickers ---------- */

  var pickers = [];
  function optionsHtml(short) {
    var cur = selected();
    var html = "";
    // v5.1: the short header select is never empty – without a choice (ar) it shows what is in use: USDT only
    if (!cur && !short) html += "<option value=\"\" disabled selected>— " + esc(L.pick) + "</option>";
    html += "<option value=\"USDT\"" + (cur === "USDT" || (!cur && short) ? " selected" : "") + (short ? " title=\"" + esc(L.usdtOnly) + "\" aria-label=\"" + esc(L.usdtOnly) + "\">USDT" : ">" + esc(L.usdtOnly)) + "</option>";
    CURRENCIES.forEach(function (code) {
      var off = !hasAnySource(code) || (state.loaded && !available(code));
      var full = code + (off ? " – " + L.unavailable : "");
      var label = short ? code : full;
      html += "<option value=\"" + code + "\"" + (code === cur ? " selected" : "") + (off ? " disabled" : "") +
        (label !== full ? " title=\"" + esc(full) + "\" aria-label=\"" + esc(full) + "\"" : "") + ">" + esc(label) + "</option>";
    });
    return html;
  }
  /** Short header select: tooltip carries the full state ("TRY – rate not available"). */
  function syncShortTitle(sel) {
    var cur = sel.value;
    var off = cur && cur !== "USDT" && (!hasAnySource(cur) || (state.loaded && !available(cur)));
    sel.title = L.pick + (cur ? ": " + (cur === "USDT" ? L.usdtOnly : cur + (off ? " – " + L.unavailable : "")) : "");
  }
  function syncPickers() {
    pickers = pickers.filter(function (p) { return p.el && p.el.isConnected !== false; });
    pickers.forEach(function (p) {
      var focused = document.activeElement === p.el;
      if (focused) return;
      p.el.innerHTML = optionsHtml(p.short);
      if (p.short) syncShortTitle(p.el);
    });
  }
  function bindSelect(sel, short) {
    sel.innerHTML = optionsHtml(short);
    sel.addEventListener("change", function () {
      if (sel.value) setSelected(sel.value);
    });
    sel.addEventListener("blur", function () { syncPickers(); });
    if (short) { syncShortTitle(sel); sel.addEventListener("change", function () { syncShortTitle(sel); }); }
    pickers.push({ el: sel, short: short });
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
  /** Full picker card (e.g. in the "My data" panel). */
  function mountPicker(el, id) {
    if (!el) return null;
    el.innerHTML = "<label class=\"lw-cur-card\"><span>" + esc(L.pick) + "</span><select class=\"lw-cur-full\" id=\"" + esc(id || "curSelectData") + "\"></select></label>" +
      "<p class=\"lw-fx-small\">" + esc(L.stored) + "</p><div data-lw-fx-rate-host></div>";
    var sel = el.querySelector("select");
    bindSelect(sel, false);
    var host = el.querySelector("[data-lw-fx-rate-host]");
    var paint = function () { if (host.isConnected !== false) host.innerHTML = rateHtml(); };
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
    bar.innerHTML = "<span>" + esc(L.choose) + "</span> <select class=\"lw-cur-full\" id=\"curSelectPrompt\" aria-label=\"" + esc(L.pick) + "\"></select>";
    var sel = bar.querySelector("select");
    bindSelect(sel, false);
    sel.addEventListener("change", function () {
      if (!sel.value) return;
      if (bar.parentNode) bar.parentNode.removeChild(bar);
      done();
    });
    document.body.insertBefore(bar, document.body.firstChild);
  }

  var CSS = ".lw-fx{display:block;font-size:12px;color:var(--muted,#A1AAA3);font-weight:400;line-height:1.35}" +
    ".lw-fx-rate{font-size:12px;color:var(--muted,#A1AAA3);margin:8px 0 0;overflow-wrap:anywhere}" +
    ".lw-fx-rate.stale{color:var(--warn,#F59E0B)}" +
    ".lw-fx-notice{font-size:12px;color:var(--ink,#E4E8E5);background:var(--panel2,#1B2420);border:1px solid var(--line,#2A3630);border-radius:8px;padding:6px 8px;margin:6px 0 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap}" +
    ".lw-fx-notice button{border:1px solid var(--line,#2A3630);background:var(--bg,#101412);color:var(--ink,#E4E8E5);border-radius:6px;padding:2px 10px;min-height:28px;cursor:pointer;font:600 12px Inter,system-ui,sans-serif}" +
    ".lw-cur-label{margin-inline-start:6px}" +
    ".lw-cur-select{max-width:96px}" +

    ".lw-cur-card{display:flex;flex-direction:column;gap:6px;font-size:14px;color:var(--muted,#A1AAA3);max-width:360px}" +
    ".lw-cur-full{background:var(--bg,#101412);border:1px solid var(--line,#2A3630);border-radius:9px;color:var(--ink,#E4E8E5);padding:8px 10px;min-height:44px;font:inherit;max-width:100%}" +
    ".lw-fx-small{font-size:12px;color:var(--muted,#A1AAA3);margin:6px 0 0}" +
    ".lw-cur-prompt{position:fixed;left:0;right:0;bottom:0;z-index:1000;box-shadow:0 -8px 24px rgba(0,0,0,.35);display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));padding-inline-end:70px;background:#1B2420;border-top:1px solid #2A3630;color:#E4E8E5;font:14px/1.4 Inter,system-ui,sans-serif}" +
    ".lw-cur-prompt select{flex:0 1 auto;min-height:44px}";
  function injectCss() {
    if (document.getElementById("lwFxCss")) return;
    var st = document.createElement("style");
    st.id = "lwFxCss";
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function doRefresh(force) {
    if (typeof fetch !== "function") { state.loaded = true; emit(); return Promise.resolve(); }
    return refresh({ storage: ss, fetch: function (u, o) { return fetch(u, o); }, now: now(), force: !!force }).then(function (r) {
      state.rates = r.rates || {};
      state.loaded = true;
      emit();
    }, function () { state.loaded = true; emit(); });
  }

  function boot() {
    injectCss();
    mountMenuPicker();
    document.addEventListener("click", function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest("[data-lw-fx-ok]") : null;
      if (!b) return;
      try { if (ls) ls.setItem(NOTICE_KEY, "1"); } catch (e) {}
      var all = document.querySelectorAll(".lw-fx-notice");
      for (var i = 0; i < all.length; i++) all[i].parentNode.removeChild(all[i]);
    });
    if (window.LotwiseTopBanners) window.LotwiseTopBanners.register("currency", 2.5, promptEligible, activatePrompt);
    else if (promptEligible()) activatePrompt(function () {});
    if (selected() !== "USDT") doRefresh(false);
    else emit(true);
    setInterval(function () {
      if (document.hidden) return;
      if (selected() !== "USDT") doRefresh(false);
      emit();
    }, MIN_INTERVAL_MS);
  }

  root.LotwiseCurrency = {
    core: core, lang: lang, t: t,
    selected: selected, set: setSelected, active: active, status: status, available: available,
    onChange: onChange, refresh: doRefresh,
    toFiat: toFiat, toUsdt: toUsdt, roundFor: roundFor, gramPrice: gramPrice,
    money: money, moneyHtml: moneyHtml, subHtml: subHtml, rateHtml: rateHtml, noticeHtml: noticeHtml,
    mountPicker: mountPicker, esc: esc,
    _state: state
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(typeof window !== "undefined" ? window : this);
