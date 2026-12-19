#!/usr/bin/env node
/**
 * Lotwise v4.1.0 – daily job: load the public lists of all USDT/USDC spot + perpetual pairs of OKX, Binance, Bybit,
 * Bitget, Gate, MEXC, BingX and Hyperliquid (no keys) and write data/symbols.json.
 *
 * Fail-closed per part: if one exchange (or its spot/perp part) can not be loaded or parsed, the rows of the previous
 * file for that part are kept and marked stale (status[ex].stale = true, with the reason). Nothing is invented.
 *
 *   node scripts/symbols/fetch-symbols.mjs [--out data/symbols.json] [--prev data/symbols.json]
 *        [--raw DIR]        save every raw response (for checking the parsers)
 *        [--fixtures DIR]   read raw responses from DIR/<ex>.<key>.json instead of the network (tests)
 *        [--now ISO]        fixed time (tests)
 */
import fs from "node:fs";
import path from "node:path";
import { EXCHANGES, COLS, PARSERS, clean, validate } from "./symbols-lib.mjs";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const OUT = opt("--out", "data/symbols.json");
const PREV = opt("--prev", OUT);
const RAW = opt("--raw", null);
const FIX = opt("--fixtures", null);
const NOW = opt("--now", null);
const UA = { "user-agent": "lotwise-symbols/1.0 (+https://lotwise-app.github.io)", accept: "application/json" };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function http(url, body) {
  let last;
  for (let i = 0; i < 3; i++) {
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), 30000);
    try {
      const res = await fetch(url, body
        ? { method: "POST", headers: { ...UA, "content-type": "application/json" }, body: JSON.stringify(body), signal: ac.signal }
        : { headers: UA, signal: ac.signal });
      if (res.status === 429 || res.status >= 500) throw new Error("HTTP " + res.status);
      if (!res.ok) { const e = new Error("HTTP " + res.status); e.final = true; throw e; }
      return await res.json();
    } catch (e) {
      last = e;
      if (e.final) break;
      await sleep(1500 * (i + 1));
    } finally { clearTimeout(t); }
  }
  throw last;
}
/* Bybit v5 pagination (cursor) */
async function bybitAll(cat) {
  let cursor = "", list = [];
  for (let n = 0; n < 20; n++) {
    const j = await http(`https://api.bybit.com/v5/market/instruments-info?category=${cat}&limit=1000${cursor ? "&cursor=" + encodeURIComponent(cursor) : ""}`);
    if (j.retCode !== 0) throw new Error("bybit retCode " + j.retCode);
    list = list.concat(j.result.list || []);
    cursor = j.result.nextPageCursor;
    if (!cursor) break;
    await sleep(300);
  }
  return list;
}
const bybitTickers = async (cat) => { const j = await http("https://api.bybit.com/v5/market/tickers?category=" + cat); if (j.retCode !== 0) throw new Error("bybit retCode " + j.retCode); return j.result.list; };
const okxOk = (j) => { if (j.code !== "0") throw new Error("okx code " + j.code); return j; };
const bitgetOk = (j) => { if (j.code !== "00000") throw new Error("bitget code " + j.code); return j; };
const bingxOk = (j) => { if (j.code !== 0) throw new Error("bingx code " + j.code); return j; };
const mexcOk = (j) => { if (j.success === false) throw new Error("mexc code " + j.code); return j; };

/* per exchange: two groups (0 spot, 1 perp); a group counts only if all its parts loaded */
const SOURCES = {
  okx: [
    { spot: () => http("https://www.okx.com/api/v5/public/instruments?instType=SPOT").then(okxOk), spotTickers: () => http("https://www.okx.com/api/v5/market/tickers?instType=SPOT").then(okxOk) },
    { swap: () => http("https://www.okx.com/api/v5/public/instruments?instType=SWAP").then(okxOk), swapTickers: () => http("https://www.okx.com/api/v5/market/tickers?instType=SWAP").then(okxOk) },
  ],
  binance: [
    { spot: () => http("https://data-api.binance.vision/api/v3/exchangeInfo?permissions=SPOT&symbolStatus=TRADING"), spotTickers: () => http("https://data-api.binance.vision/api/v3/ticker/24hr") },
    { perp: () => http("https://fapi.binance.com/fapi/v1/exchangeInfo"), perpTickers: () => http("https://fapi.binance.com/fapi/v1/ticker/24hr"), perpBook: () => http("https://fapi.binance.com/fapi/v1/ticker/bookTicker") },
  ],
  bybit: [
    { spot: () => bybitAll("spot"), spotTickers: () => bybitTickers("spot") },
    { linear: () => bybitAll("linear"), linearTickers: () => bybitTickers("linear") },
  ],
  bitget: [
    { spot: () => http("https://api.bitget.com/api/v2/spot/public/symbols").then(bitgetOk), spotTickers: () => http("https://api.bitget.com/api/v2/spot/market/tickers").then(bitgetOk) },
    {
      usdt: () => http("https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES").then(bitgetOk),
      usdtTickers: () => http("https://api.bitget.com/api/v2/mix/market/tickers?productType=USDT-FUTURES").then(bitgetOk),
      usdc: () => http("https://api.bitget.com/api/v2/mix/market/contracts?productType=USDC-FUTURES").then(bitgetOk),
      usdcTickers: () => http("https://api.bitget.com/api/v2/mix/market/tickers?productType=USDC-FUTURES").then(bitgetOk),
    },
  ],
  gate: [
    { spot: () => http("https://api.gateio.ws/api/v4/spot/currency_pairs"), spotTickers: () => http("https://api.gateio.ws/api/v4/spot/tickers") },
    { perp: () => http("https://api.gateio.ws/api/v4/futures/usdt/contracts"), perpTickers: () => http("https://api.gateio.ws/api/v4/futures/usdt/tickers") },
  ],
  mexc: [
    { spot: () => http("https://api.mexc.com/api/v3/exchangeInfo"), spotTickers: () => http("https://api.mexc.com/api/v3/ticker/24hr") },
    { perp: () => http("https://contract.mexc.com/api/v1/contract/detail").then(mexcOk), perpTickers: () => http("https://contract.mexc.com/api/v1/contract/ticker").then(mexcOk) },
  ],
  bingx: [
    { spot: () => http("https://open-api.bingx.com/openApi/spot/v1/common/symbols").then(bingxOk), spotTickers: () => http("https://open-api.bingx.com/openApi/spot/v1/ticker/24hr?timestamp=" + Date.now()).then(bingxOk) },
    { perp: () => http("https://open-api.bingx.com/openApi/swap/v2/quote/contracts").then(bingxOk), perpTickers: () => http("https://open-api.bingx.com/openApi/swap/v2/quote/ticker").then(bingxOk) },
  ],
  hyperliquid: [
    { spot: () => http("https://api.hyperliquid.xyz/info", { type: "spotMetaAndAssetCtxs" }) },
    { perp: () => http("https://api.hyperliquid.xyz/info", { type: "metaAndAssetCtxs" }) },
  ],
};

async function load(ex, key, fn) {
  if (FIX) {
    const f = path.join(FIX, `${ex}.${key}.json`);
    if (!fs.existsSync(f)) throw new Error("no fixture " + path.basename(f));
    return JSON.parse(fs.readFileSync(f, "utf8"));
  }
  const j = await fn();
  if (RAW) { fs.mkdirSync(RAW, { recursive: true }); fs.writeFileSync(path.join(RAW, `${ex}.${key}.json`), JSON.stringify(j)); }
  await sleep(250);
  return j;
}

function readPrev() {
  try {
    const j = JSON.parse(fs.readFileSync(PREV, "utf8"));
    return validate(j).length ? null : j;
  } catch { return null; }
}

export async function run() {
  const prev = readPrev();
  const now = NOW || new Date().toISOString();
  const rows = [], status = {}, report = [];
  for (const ex of EXCHANGES) {
    const ei = EXCHANGES.indexOf(ex);
    const st = { ok: true, at: now, spot: 0, perp: 0 };
    for (let type = 0; type < 2; type++) {
      const group = SOURCES[ex][type], raw = {};
      let err = null;
      for (const [key, fn] of Object.entries(group)) {
        try { raw[key] = await load(ex, key, fn); } catch (e) { err = key + ": " + (e && e.message || e); break; }
      }
      let got = [];
      if (!err) {
        try {
          got = clean(PARSERS[ex](raw).filter((r) => r[1] === type)).rows;
          if (!got.length) err = "0 pairs parsed";
        } catch (e) { err = "parse: " + e.message; }
      }
      const tname = type ? "perp" : "spot";
      if (err) {
        const old = prev ? prev.rows.filter((r) => r[0] === ei && r[1] === type) : [];
        got = old;
        st.ok = false; st.stale = true;
        st.errors = (st.errors || []).concat(tname + " – " + err);
        const pst = prev && prev.status && prev.status[ex];
        st["at_" + tname] = (pst && (pst["at_" + tname] || pst.at)) || null;
      } else st["at_" + tname] = now;
      st[tname] = got.length;
      rows.push(...got);
    }
    status[ex] = st;
    report.push(`${ex.padEnd(12)} spot ${String(st.spot).padStart(5)}  perp ${String(st.perp).padStart(5)}  ${st.ok ? "ok" : "STALE: " + st.errors.join("; ")}`);
  }
  rows.sort((a, b) => (b[10] || 0) - (a[10] || 0) || a[0] - b[0] || a[1] - b[1] || (a[4] < b[4] ? -1 : 1));
  const out = { version: 1, generatedAt: now, source: "Public exchange APIs (no key)", cols: COLS, exchanges: EXCHANGES, status, rows };
  const errs = validate(out);
  return { out, errs, report };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { out, errs, report } = await run();
  console.log(report.join("\n"));
  console.log("total", out.rows.length);
  if (errs.length) { console.error("INVALID – not written:", errs.join(", ")); process.exit(1); }
  if (!EXCHANGES.some((ex) => out.status[ex].ok)) { console.error("No exchange loaded – not written"); process.exit(1); }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out));
  console.log("wrote", OUT, (fs.statSync(OUT).size / 1024).toFixed(0) + " KB");
}
