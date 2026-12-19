// v4.1.0 pair UI + engine wiring: 7 languages complete, no signal words, real pair rules reach the paper engine
// (Bybit / MEXC / BingX no longer use the 0.001 placeholder, Gate quanto multiplier, Bitget tick, Hyperliquid tick),
// added markets, rounding through the engine for Long and Short.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const S = require("../src/symbols-core.js");
globalThis.LotwiseSymbols = S;
const UI = require("../src/symbols-ui.js");
const Paper = require("../src/paper.js");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m + " – got " + JSON.stringify(a) + ", want " + JSON.stringify(b));
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];

/* 1 — 7 languages complete and different from English where it matters */
const keys = Object.keys(UI.T.en).sort(), catKeys = Object.keys(UI.T.en.cats).sort();
for (const l of LANGS) {
  eq(Object.keys(UI.T[l]).sort(), keys, l + ": all UI keys");
  eq(Object.keys(UI.T[l].cats).sort(), catKeys, l + ": all category names");
  for (const k of keys) if (k !== "cats") ok(typeof UI.T[l][k] === "string" && UI.T[l][k].trim().length > 0, l + "." + k + " not empty");
  ok(UI.TIP[l] && UI.TIP[l].length === 3 && UI.TIP[l].every((x) => x.length > 3), l + ": learn tip");
  for (const k of ["{n}", "{t}", "{ex}"]) {
    const en = Object.keys(UI.T.en).filter((x) => typeof UI.T.en[x] === "string" && UI.T.en[x].includes(k));
    for (const x of en) ok(UI.T[l][x].includes(k), l + "." + x + " keeps " + k);
  }
  if (l !== "en") {
    for (const k of ["search", "none", "lowVol", "new", "defNote", "noCoin", "model", "allPairs"]) ok(UI.T[l][k] !== UI.T.en[k], l + "." + k + " translated");
  }
}
eq(UI.T.de.wHigh + " " + UI.T.de.lowVol + " / " + UI.T.de.new, "Hohes Risiko: geringe Liquidität / neu gelistet", "German warning wording as specified");
eq(UI.warnText(["lowVol", "new"], UI.T.de), "Hohes Risiko: geringe Liquidität / neu gelistet", "warnText");
ok(UI.T.ar.perp !== "Perpetual" && UI.T.ar.spot !== "Spot", "Arabic market names");
const all = JSON.stringify(UI.T) + JSON.stringify(UI.TIP);
ok(!/\b(buy now|sell now|bullish|bearish|kaufen|verkaufen|bullisch|bärisch|al sinyali|sat sinyali|شراء|بيع)\b/i.test(all), "no buy/sell or bullish/bearish words");
ok(LANGS.every((l) => /1|مليون/.test(UI.T[l].defNote)), "default 1 million mentioned in every language");

/* 2 — real pair rules reach the paper engine */
const store = new S.Store({ version: 1, generatedAt: "2026-12-18T12:00:00Z", cols: S.COLS, exchanges: S.EXCHANGES,
  status: Object.fromEntries(S.EXCHANGES.map((e) => [e, { ok: true }])), rows: [
    [2, 1, "BTC", "USDT", null, "0.10", "0.001", "0.001", "1", 100, 9e9, 0, null, null],
    [2, 1, "WIF", "USDT", null, "0.0001", "1", "1", "1", 50, 5e7, 0.02, null, null],
    [5, 1, "SHIB", "USDT", null, "0.000000001", "1000", "1000", "1000", 200, 1e7, 0.01, null, null],
    [6, 1, "ETH", "USDT", null, "0.01", "0.01", "0.01", "1", null, 5e8, 0, null, null],
    [7, 1, "PEPE", "USDC", "kPEPE", "0.000001", "1", "1", "1", 10, 1e7, 0.02, null, null],
    [7, 1, "SOL", "USDC", null, "0.001", "0.01", "0.01", "1", 20, 3e8, 0.01, null, null],
  ] });
S._reset();
await S.load({ getJSON: (u) => { const k = (typeof u === "string" ? u : u.url).split("?")[0]; return k.endsWith("symbols.json") ? Promise.resolve(store.data) : Promise.reject(new Error("404")); }, now: Date.parse("2026-12-18T13:00:00Z") });
eq(Paper.EXCHANGES.bybit.parseSpec(null, "WIF").step, "1", "Bybit WIF: real step 1 (not 0.001)");
eq(Paper.EXCHANGES.mexc.parseSpec(null, "SHIB").step, "1000", "MEXC SHIB: step 1000 coins = 1 contract");
eq(Paper.EXCHANGES.mexc.parseSpec(null, "SHIB").contract, "1000", "MEXC contract size passed on");
eq(Paper.EXCHANGES.bingx.parseSpec(null, "ETH").step, "0.01", "BingX ETH: step 0.01");
ok(Paper.EXCHANGES.bybit.parseSpec(null, "NOPE").placeholder === true, "pair not in the list → old placeholder, marked as such");
eq(Paper.EXCHANGES.hyperliquid.parseSpec({ universe: [{ name: "SOL", szDecimals: 2 }] }, "SOL").tick, "0.001", "Hyperliquid tick from the list (not a fixed 0.1)");
eq(Paper.EXCHANGES.gate.parseSpec({ name: "DUSK_USDT", quanto_multiplier: "10", order_size_min: 1, order_price_round: "0.00001" }).step, "10", "Gate quanto 10 → step 10 coins");
eq(Paper.EXCHANGES.gate.parseSpec({ name: "BTC_USDT", quanto_multiplier: "0.0001", order_size_min: 1, order_price_round: "0.1" }).step, "0.0001", "Gate BTC → 0.0001 BTC (was 1 BTC)");
eq(Paper.EXCHANGES.bitget.parseSpec({ data: [{ symbol: "XUSDT", pricePlace: "7", priceEndStep: "1", sizeMultiplier: "1", minTradeNum: "1" }] }, "X").tick, "0.0000001", "Bitget tick exact (no 1e-7)");
eq(Paper.listSpec("hyperliquid", "PEPE"), null, "lower-case Hyperliquid name not offered as PEPE");

/* 3 — added markets + engine step check for Long and Short */
const m = Paper.addMarket("WIF", ["bybit", "okx"], "meme");
ok(m && m.added && Paper.marketById("WIF") === m && Paper.symbolsForExchange("bybit").includes("WIF"), "WIF added as market");
eq(Paper.addMarket("<x>", ["okx"]), null, "invalid id refused");
eq(Paper.addMarket("ZZZ", ["nowhere"]), null, "unknown exchange refused");
const nBefore = Paper.MARKETS.length; Paper.addMarket("WIF", ["bybit"]); eq(Paper.MARKETS.length, nBefore, "no duplicate market");
ok(Paper.MARKETS.slice(0, 10).map((x) => x.id).join() === "BTC,ETH,SOL,XRP,BNB,DOGE,ADA,LINK,XAU,XAG", "built-in markets unchanged");
const spec = Paper.EXCHANGES.mexc.parseSpec(null, "SHIB");
for (const side of ["LONG", "SHORT"]) {
  const acc = Paper.newAccount("1000");
  let code = null;
  try { Paper.checkOrder(acc, { side, qty: "1500", lev: "5", spec }, "0.0000085"); } catch (e) { code = e.message; }
  let code2 = "none";
  try { Paper.checkOrder(acc, { side, qty: "2000", lev: "5", spec }, "0.0000085"); } catch (e) { code2 = e.message; }
  ok(code === "STEP", side + ": 1500 SHIB is not a multiple of the 1000 contract → refused (" + code + ")");
  ok(code2 !== "STEP", side + ": 2000 SHIB = 2 contracts accepted by the step check (" + code2 + ")");
}
{
  const p = store.get("mexc|perp|SHIB_USDT");
  for (const side of ["LONG", "SHORT"]) {
    const s = S.sizeFor(p, { side, entry: "0.0000085", stop: side === "LONG" ? "0.0000081" : "0.0000089", risk: "40" });
    eq([s.qty, s.contracts], ["100000000", "100000"], side + ": MEXC SHIB 100 000 contracts × 1000");
  }
}

/* 4 — pages wire it in (no candles for closed pairs, list loaded lazily) */
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const trade = read("src/trade/index.html");
ok(/symbols-core\.js/.test(trade) && /symbols-ui\.js/.test(trade) && /id="allPairsBtn"/.test(trade), "trade page: all pairs button");
ok(/setTimeout\(\(\) => lwsymReady\(\)\.then\(lwsymHead\), 3500\)/.test(trade), "trade page: list (coin head) only after the page is idle");
ok(/symbols-core\.js" defer/.test(read("src/markets/index.html")) && /IntersectionObserver/.test(read("src/symbols-page.js")), "markets page: list only when the section is visible");
ok(/calcAllPairs/.test(read("src/calculator/index.html")) && /calcSymReady/.test(read("src/calculator/index.html")), "calculator: all pairs + real specs");
ok(/symbols-journal\.js/.test(read("src/journal/index.html")) && /addEventListener\("focus"/.test(read("src/symbols-journal.js")), "journal: list loads on first use of the market field");
ok(/proAllPairs/.test(read("src/pro/pro-app.js")) && /addMarket: addMarket/.test(read("src/pro-data.js")), "pro data: any coin from the list");
ok(/id="pairsTip"/.test(read("src/learn/index.html")), "learn: tip to the pair search");
ok(!/loadKlines|klinesUrl/.test(read("src/symbols-core.js") + read("src/symbols-ui.js") + read("src/symbols-page.js") + read("src/symbols-journal.js")), "pair search never loads candles");

console.log(`symbols_ui_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
