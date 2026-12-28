#!/usr/bin/env node
/**
 * Help assistant unit tests in node:vm with a stub document (readyState=loading)
 * so UI mount is deferred and LotwiseHelp.ask stays callable.
 */
const fs = require("fs");
const path = require("path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");

let failed = 0;
let passed = 0;

function ok(cond, msg) {
  if (cond) passed += 1;
  else {
    failed += 1;
    console.log("FAIL " + msg);
  }
}

function stubEl(tag) {
  const kids = [];
  const el = {
    tagName: String(tag || "div").toUpperCase(),
    style: {},
    children: kids,
    childNodes: kids,
    attributes: {},
    hidden: false,
    textContent: "",
    innerHTML: "",
    className: "",
    id: "",
    value: "",
    dataset: {},
    appendChild: function (c) { kids.push(c); return c; },
    querySelector: function () { return stubEl("div"); },
    querySelectorAll: function () { return []; },
    addEventListener: function () {},
    setAttribute: function (k, v) { this.attributes[k] = v; if (k === "id") this.id = v; },
    getAttribute: function (k) { return this.attributes[k] || null; },
    removeAttribute: function (k) { delete this.attributes[k]; }
  };
  return el;
}

function loadHelp(lang, opts) {
  opts = opts || {};
  const head = stubEl("head");
  const body = stubEl("body");
  const doc = {
    readyState: "loading",
    documentElement: {
      getAttribute: function (k) { return k === "lang" ? lang : null; },
      setAttribute: function () {}
    },
    head: head,
    body: body,
    createElement: function (tag) { return stubEl(tag); },
    addEventListener: function () {},
    getElementById: function () { return null; },
    querySelector: function () { return null; }
  };
  const ctx = {
    console: console,
    Math: Math,
    Number: Number,
    String: String,
    Array: Array,
    Object: Object,
    Boolean: Boolean,
    JSON: JSON,
    Error: Error,
    RegExp: RegExp,
    Date: Date,
    parseInt: parseInt,
    parseFloat: parseFloat,
    isNaN: isNaN,
    isFinite: isFinite,
    Infinity: Infinity,
    NaN: NaN,
    undefined: undefined,
    document: doc,
    window: {},
    LOTWISE_HELP_DATA: undefined,
    LOTWISE_CONFIG: { TAWK_PROPERTY_ID: "", TAWK_ID: "" }
  };
  ctx.window = ctx;
  if (opts.tawkId) {
    ctx.__LW_TAWK_ID = opts.tawkId;
    ctx.window.__LW_TAWK_ID = opts.tawkId;
  }
  vm.createContext(ctx);
  function run(rel) {
    const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
    vm.runInContext(code, ctx, { filename: rel });
  }
  run("src/lotwise-config.js");
  run("src/help-data.js");
  run("src/lotwise-chat.js");
  run("src/lotwise-help.js");
  return ctx;
}

{
  const ctx = loadHelp("de");
  ok(typeof ctx.LotwiseHelp === "object", "LotwiseHelp exported");
  ok(typeof ctx.LotwiseHelp.ask === "function", "ask is function");
  ok(typeof ctx.LotwiseHelp.isChatQuery === "function", "isChatQuery exposed");
  ok(ctx.LotwiseHelp.isChatQuery("Live-Chat"), "isChatQuery Live-Chat");
  ok(ctx.LotwiseHelp.isChatQuery("sohbet"), "isChatQuery sohbet");
  ok(ctx.LotwiseHelp.isChatQuery("دردشة"), "isChatQuery Arabic");
  ok(!ctx.LotwiseChat.available(), "chat not configured by default");

  const live = ctx.LotwiseHelp.ask("Live-Chat");
  ok(live && live.type === "chatUnavailable", "Live-Chat → chatUnavailable when unset");
  ok(!!(live && live.answer && String(live.answer).trim()), "Live-Chat answer non-empty");
  ok(live.answer === "Ein Live-Chat ist gerade nicht verfügbar. Schreib eine Direktnachricht auf TikTok (@lotwise_official).",
    "DE unavailable sentence exact");
  ok(live.link && /kontakt/i.test(live.link.href), "unavailable has kontakt link");
  ok(live.link && live.link.label, "unavailable has contact label");

  const chat = ctx.LotwiseHelp.ask("chat");
  ok(chat.type === "chatUnavailable" && chat.answer && chat.answer.trim(), "chat query non-empty");

  const blank = ctx.LotwiseHelp.ask("   ");
  ok(blank.type === "empty" && blank.answer && blank.answer.trim(), "blank query never-empty fallback");
  ok(blank.link && /kontakt/i.test(blank.link.href), "blank fallback contact link");

  const unknown = ctx.LotwiseHelp.ask("qxvzwplmbfkjhytg");
  ok(unknown.type === "empty" && unknown.answer && unknown.answer.trim(), "unknown never-empty fallback");
  ok(unknown.link && /kontakt/i.test(unknown.link.href), "unknown fallback contact link");

  // Hit path always has answer text
  const hit = ctx.LotwiseHelp.ask("Was ist Liquidation?");
  ok(hit.type === "hit" && hit.answer && hit.answer.trim(), "known hit has answer");
}

{
  const ctx = loadHelp("en", { tawkId: "testprop/testwidget" });
  ok(ctx.LotwiseChat.available(), "configured with __LW_TAWK_ID");
  const live = ctx.LotwiseHelp.ask("Live chat please");
  ok(live.type === "chat", "configured → chat type");
  ok(live.action && live.action.kind === "liveChat", "configured → liveChat action");
  ok(live.answer && live.answer.trim(), "configured chat answer non-empty");
}

{
  const ctx = loadHelp("en");
  const en = ctx.LotwiseHelp.ask("live chat");
  ok(en.answer === "Live chat is not available right now. Send a direct message on TikTok (@lotwise_official).",
    "EN unavailable sentence exact");
}

{
  const ctx = loadHelp("en");
  const fvg = ctx.LotwiseHelp.ask("What is an FVG?");
  ok(fvg.type === "hit" && /Fair Value Gap|3-candle/i.test(fvg.answer || ""), "FVG help hit");
  ok(fvg.link && /learn|#ch-7/i.test(fvg.link.href || ""), "FVG help links to learn ch-7");
  const buy = ctx.LotwiseHelp.ask("Should I buy the FVG?");
  ok((buy.type === "hit" || buy.type === "refuse") &&
    /does not give|no.*signal|not.*recommend|recommendations or signals/i.test(buy.answer || ""),
    "refuses buy-the-FVG as signals");
  const bos = ctx.LotwiseHelp.ask("What is BOS?");
  ok(bos.type === "hit" && /Close/i.test(bos.answer || ""), "BOS help mentions Close");
}

// v2.1: every feature is known, answered in steps, with a button link
{
  const cases = [
    ["en", "How does Teacher mode work?", "teacher-mode", "/teacher/"],
    ["en", "What does the Pro page show? open interest", "pro-data", "/pro/"],
    ["en", "How do I draw a rectangle on the chart?", "chart-tools", "/trade/"],
    ["en", "pro calculator partial take profits", "pro-calculator", "/calculator/#pro"],
    ["en", "How do I import a CSV from my exchange?", "csv-import", "/journal/#pro"],
    ["en", "guided tour", "guided-tours", "/trade/?tour=1"],
    ["en", "How do I back up all my data?", "my-data", "/#my-data"],
    ["en", "remove sample data", "sample-data", "/journal/"],
    ["en", "weekly review", "weekly-review", "/journal/#review"],
    ["en", "What are the insights in my statistics?", "insights", "/journal/#stats"],
    ["en", "How do I search?", "global-search", "/learn/"],
    ["en", "try in practice from calculator", "connect-features", "/calculator/"],
    ["de", "Wochenrückblick", "weekly-review", "/de/journal/#review"],
    ["de", "Beispieldaten entfernen", "sample-data", "/de/journal/"],
    ["tr", "yedek", "my-data", "/tr/#my-data"],
    ["de", "Backup auf neues Gerät", "my-data", "/de/#my-data"],
    ["en", "Can I see amounts in my own currency?", "own-currency", "/#my-data"],
    ["de", "Beträge in Euro umrechnen", "own-currency", "/de/#my-data"],
    ["tr", "para birimi TL", "own-currency", "/tr/#my-data"],
    ["ar", "currency", "own-currency", "/ar/#my-data"]
  ];
  for (const [lang, q, id, href] of cases) {
    const ctx = loadHelp(lang);
    const r = ctx.LotwiseHelp.ask(q);
    ok(r.type === "hit" && r.entry && r.entry.id === id, lang + " '" + q + "' → " + id + " (got " + (r.entry && r.entry.id) + ")");
    ok(r.link && r.link.href === href && r.link.label, lang + " '" + q + "' link " + href + " (got " + (r.link && r.link.href) + ")");
    ok(/1\)[\s\S]*2\)/.test(r.answer || ""), lang + " '" + q + "' answer has steps");
  }
}

// v3.1: CFD / broker answers (no signals, link to the right page)
{
  const cases = [
    ["en", "Are the prices from my broker?", "cfd-brokers", "/brokers/"],
    ["en", "how many lots for forex", "cfd-lots", "/calculator/#cfd"],
    ["en", "swap commission spread", "cfd-costs", "/trade/?ex=icmarkets&sym=EURUSD"],
    ["de", "Welche Broker unterstützt Lotwise?", "cfd-brokers", "/de/brokers/"],
    ["de", "Handelszeiten CFD geschlossen", "cfd-hours", "/de/brokers/"],
    ["tr", "lot pip değeri", "cfd-lots", "/tr/calculator/#cfd"],
    ["ar", "trading hours weekend", "cfd-hours", "/ar/brokers/"]
  ];
  for (const [lang, q, id, href] of cases) {
    const ctx = loadHelp(lang);
    const r = ctx.LotwiseHelp.ask(q);
    ok(r.type === "hit" && r.entry && r.entry.id === id, lang + " '" + q + "' → " + id + " (got " + (r.entry && r.entry.id) + ")");
    ok(r.link && r.link.href === href && r.link.label, lang + " '" + q + "' link " + href + " (got " + (r.link && r.link.href) + ")");
    ok(!/\b(buy|sell) now\b|guarantee|bullish|bearish/i.test(r.answer || ""), lang + " '" + q + "' no signal wording");
  }
}

// v3.2: native-language questions in all 7 languages (synonyms, Arabic letter variants, question words)
{
  const cases = [
    ["en", "How do I calculate position size?", "position-size"],
    ["de", "Wie berechne ich die Positionsgröße?", "position-size"],
    ["tr", "Pozisyon büyüklüğünü nasıl hesaplarım?", "position-size"],
    ["ar", "كيف أحسب حجم المركز؟", "position-size"],
    ["ar", "ما هي التصفية؟", "liquidation"],
    ["ar", "الرافعة المالية", "leverage-vs-risk"],
    ["ar", "أين تُحفظ بياناتي؟", "privacy-local"],
    ["ar", "نسخة احتياطية", "my-data"],
    ["es", "¿Cómo calculo el tamaño de la posición?", "position-size"],
    ["es", "qué es la liquidación", "liquidation"],
    ["es", "apalancamiento", "leverage-vs-risk"],
    ["es", "copia de seguridad de mis datos", "my-data"],
    ["es", "modo profesor", "teacher-mode"],
    ["es", "horario de trading fin de semana", "cfd-hours"],
    ["ru", "как рассчитать размер позиции", "position-size"],
    ["ru", "что такое ликвидация", "liquidation"],
    ["ru", "плечо", "leverage-vs-risk"],
    ["ru", "резервная копия", "my-data"],
    ["ru", "режим учителя", "teacher-mode"],
    ["pt", "como calcular o tamanho da posição", "position-size"],
    ["pt", "o que é liquidação", "liquidation"],
    ["pt", "alavancagem", "leverage-vs-risk"],
    ["pt", "backup dos meus dados", "my-data"],
    ["pt", "modo professor", "teacher-mode"]
  ];
  for (const [lang, q, id] of cases) {
    const r = loadHelp(lang).LotwiseHelp.ask(q);
    ok(r.type === "hit" && r.entry && r.entry.id === id, "v3.2 " + lang + " '" + q + "' → " + id + " (got " + (r.entry && r.entry.id) + ")");
    ok(!r.link || r.link.href.indexOf(lang === "en" ? "/" : "/" + lang + "/") === 0, "v3.2 " + lang + " '" + q + "' link stays in " + lang);
  }
  const refuse = [
    ["ar", "هل يجب أن أشتري البيتكوين؟"], ["ar", "أعطني إشارة"], ["es", "¿Debo comprar bitcoin?"], ["es", "dame una señal"],
    ["ru", "стоит ли купить биткоин"], ["ru", "дай сигнал"], ["pt", "devo comprar bitcoin?"], ["pt", "me dá um sinal"]
  ];
  for (const [lang, q] of refuse) {
    const r = loadHelp(lang).LotwiseHelp.ask(q);
    ok(r.type === "refuse" && r.answer && r.answer.trim(), "v3.2 refuse " + lang + " '" + q + "' (got " + r.type + ")");
  }
  ok(loadHelp("ru").LotwiseHelp.ask("сигнализация").type !== "refuse", "v3.2 ru: a longer word containing сигнал is not a signal request");
}

// v3.3: knowledge-centre lessons are indexed in every language
{
  const cases = [
    ["en", "supply and demand zones", "kn-supply-demand-zones"],
    ["de", "Angebots- und Nachfragezonen", "kn-supply-demand-zones"],
    ["tr", "arz ve talep bölgeleri", "kn-supply-demand-zones"],
    ["ar", "مناطق العرض والطلب", "kn-supply-demand-zones"],
    ["es", "zonas de oferta y demanda", "kn-supply-demand-zones"],
    ["ru", "зоны спроса и предложения", "kn-supply-demand-zones"],
    ["pt", "zonas de oferta e demanda", "kn-supply-demand-zones"],
    ["en", "market price and order types", "kn-market-price-order-types"],
    ["de", "Marktpreis und Orderarten", "kn-market-price-order-types"],
  ];
  for (const [lang, q, id] of cases) {
    const r = loadHelp(lang).LotwiseHelp.ask(q);
    ok(r.type === "hit" && r.entry && r.entry.id === id, "v3.3 " + lang + " '" + q + "' → " + id + " (got " + (r.entry && r.entry.id) + ")");
    ok(r.link && r.link.href.indexOf((lang === "en" ? "" : "/" + lang) + "/knowledge/") === 0, "v3.3 " + lang + " '" + q + "' links to the lesson");
  }
}

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
