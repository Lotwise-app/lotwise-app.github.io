#!/usr/bin/env node
/**
 * Lotwise v4.1.0 – daily job: coin infos from CoinGecko (name, logo, market cap, rank, circulating supply, category,
 * ATH / ATL with date) for the listed pairs → data/coins.json.
 *
 * The free CoinGecko demo key is read ONLY from the environment (GitHub secret COINGECKO_API_KEY). It is never written
 * to a file, a log or the browser. Without a key the job does nothing (the app then hides coin infos).
 * Rate limit: demo keys allow ~30 calls / minute → one call every 2.5 s, back off on 429. About 140 calls per run.
 *
 *   node scripts/coins/fetch-coins.mjs [--symbols data/symbols.json] [--out data/coins.json] [--fixtures DIR] [--now ISO]
 */
import fs from "node:fs";
import path from "node:path";
import { pickExchanges, mapPairs, coinRecords, validateCoins, CATEGORIES } from "./coins-lib.mjs";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const SYMBOLS = opt("--symbols", "data/symbols.json");
const OUT = opt("--out", "data/coins.json");
const FIX = opt("--fixtures", null);
const NOW = opt("--now", null);
const KEY = process.env.COINGECKO_API_KEY || "";
const API = "https://api.coingecko.com/api/v3";
const PAGES = 15;     // tickers per exchange: the 1500 most traded (illiquid rest → no info)
const GAP = 2500;     // ms between calls (≤ 30 / min)

if (!KEY && !FIX) { console.log("COINGECKO_API_KEY not set – coin infos skipped (the app hides them). See docs/coingecko_setup.md"); process.exit(0); }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let calls = 0;
async function cg(p) {
  if (FIX) {
    const f = path.join(FIX, p.replace(/^\//, "").replace(/[/?&=,]/g, "_") + ".json");
    if (!fs.existsSync(f)) { const e = new Error("HTTP 404"); e.status = 404; throw e; }
    return JSON.parse(fs.readFileSync(f, "utf8"));
  }
  for (let i = 0; i < 4; i++) {
    await sleep(GAP); calls++;
    let res;
    try { res = await fetch(API + p, { headers: { accept: "application/json", "x-cg-demo-api-key": KEY } }); }
    catch (e) { if (i === 3) throw new Error("network"); continue; }
    if (res.status === 429) { await sleep(61000); continue; }
    if (res.status >= 500) { await sleep(5000); continue; }
    if (!res.ok) { const e = new Error("HTTP " + res.status); e.status = res.status; throw e; } // message never contains the key
    return res.json();
  }
  throw new Error("rate limit");
}

const symbols = JSON.parse(fs.readFileSync(SYMBOLS, "utf8"));
const report = [];
const exIds = pickExchanges(await cg("/exchanges/list"));
const tickers = {};
for (const [ex, id] of Object.entries(exIds)) {
  if (!id) { tickers[ex] = null; report.push(`${ex}: not on CoinGecko`); continue; }
  const list = [];
  try {
    for (let page = 1; page <= PAGES; page++) {
      const j = await cg(`/exchanges/${id}/tickers?page=${page}&order=volume_desc`);
      const t = (j && j.tickers) || [];
      list.push(...t.map((x) => ({ base: x.base, target: x.target, coin_id: x.coin_id })));
      if (t.length < 100) break;
    }
    tickers[ex] = list;
    report.push(`${ex} (${id}): ${list.length} tickers`);
  } catch (e) {
    tickers[ex] = list.length ? list : null;
    report.push(`${ex} (${id}): ${e.message}${list.length ? " after " + list.length + " tickers" : " – no data"}`);
  }
}
const { map, ids, ambiguous } = mapPairs(symbols, tickers);
const markets = [];
for (let i = 0; i < ids.length; i += 100) {
  const part = ids.slice(i, i + 100);
  markets.push(...(await cg(`/coins/markets?vs_currency=usd&ids=${part.join(",")}&per_page=100&page=1`)) || []);
}
const cats = {};
for (const [c] of CATEGORIES) {
  try { cats[c] = ((await cg(`/coins/markets?vs_currency=usd&category=${c}&per_page=250&page=1`)) || []).map((m) => m.id); }
  catch (e) { report.push(`category ${c}: ${e.message}`); }
}
const coins = coinRecords(markets, cats);
for (const k of Object.keys(map)) if (!coins[map[k]]) delete map[k]; // never point to a coin without data
const out = {
  version: 1, generatedAt: NOW || new Date().toISOString(), source: "CoinGecko", url: "https://www.coingecko.com",
  attribution: "Daten von CoinGecko", exchanges: exIds, map, coins,
};
const errs = validateCoins(out);
report.push(`pairs with coin info: ${Object.keys(map).length} of ${symbols.rows.length}; coins: ${Object.keys(coins).length}; ambiguous (no info): ${ambiguous.length}; API calls: ${calls}`);
console.log(report.join("\n"));
if (errs.length) { console.error("INVALID – not written:", errs.slice(0, 5).join(", ")); process.exit(1); }
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out));
console.log("wrote", OUT, (fs.statSync(OUT).size / 1024).toFixed(0) + " KB");
