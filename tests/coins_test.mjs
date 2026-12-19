// v4.1.0 CoinGecko coin infos: ticker mapping per exchange (same ticker ≠ same coin), ambiguous → no info,
// perpetual prefix (1000PEPE), CoinGecko outage per exchange, no key → skipped (app hides infos), key never written,
// attribution + date, coin info card and chart head.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const S = require("../src/symbols-core.js");
globalThis.LotwiseSymbols = S;
const UI = require("../src/symbols-ui.js");
const C = await import("../scripts/coins/coins-lib.mjs");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m + " – got " + JSON.stringify(a) + ", want " + JSON.stringify(b));

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lwcoin-"));
const symFile = path.join(tmp, "symbols.json");
let r = spawnSync(process.execPath, [path.join(ROOT, "scripts/symbols/fetch-symbols.mjs"), "--fixtures", path.join(ROOT, "tests/fixtures/symbols"), "--out", symFile, "--prev", path.join(tmp, "x.json"), "--now", "2026-12-18T12:00:00Z"], { encoding: "utf8" });
ok(r.status === 0, "symbols fixture file");
const SYM = JSON.parse(fs.readFileSync(symFile, "utf8"));

/* 1 — mapping rules */
const tk = (base, coin_id, target = "USDT") => ({ base, target, coin_id });
const TICKERS = {
  okx: [tk("BTC", "bitcoin"), tk("ETH", "ethereum", "USDC"), tk("BTC", "bitcoin", "EUR")],
  gate: [tk("BTC", "bitcoin"), tk("TRUMP", "maga"), tk("DUSK", "dusk-network"), tk("ALEPH", "aleph")],
  mexc: [tk("BTC", "bitcoin"), tk("TRUMP", "official-trump"), tk("SHIB", "shiba-inu"), tk("NEX", "nex-a"), tk("NEX", "nex-b")],
  binance: [tk("BTC", "bitcoin"), tk("SHIB", "shiba-inu"), tk("PEPE", "pepe")],
  bybit: null, bitget: null, bingx: null, hyperliquid: null,
};
const M = C.mapPairs(SYM, TICKERS);
eq(M.map["gate|spot|TRUMP_USDT"], "maga", "Gate TRUMP = MAGA (per exchange)");
eq(M.map["mexc|spot|TRUMPUSDT"], "official-trump", "MEXC TRUMP = OFFICIAL TRUMP – same ticker, other coin");
ok(!("mexc|spot|NEXUSDT" in M.map) && M.ambiguous.includes("mexc|NEX"), "ambiguous ticker on one exchange → no info");
eq(M.map["binance|perp|1000PEPEUSDT"], "pepe", "1000PEPE perpetual → PEPE on the same exchange");
eq(M.map["gate|perp|DUSK_USDT"], "dusk-network", "perpetual uses the exchange's CoinGecko ticker");
eq(M.map["bybit|perp|BTCUSDT"], "bitcoin", "exchange without CoinGecko data: fallback only when ≥ 2 exchanges agree");
ok(!("bybit|perp|NEWCOINUSDT" in M.map), "unknown coin → no info");
ok(!("okx|perp|XAU-USDT-SWAP" in M.map), "gold perpetual without CoinGecko match → no info");
eq(M.map["okx|spot|ETH-USDC"], "ethereum", "USDC pair mapped");
ok(!("hyperliquid|spot|PURR/USDC" in M.map), "Hyperliquid without data and no agreement → no info");
{ // fallback refused when two exchanges disagree
  const sym2 = { exchanges: S.EXCHANGES, rows: [[6, 1, "TRUMP", "USDT", null, "0.001", "1", "1", "1", null, 5e6, 0.1, null, null]] };
  const m2 = C.mapPairs(sym2, { gate: [tk("TRUMP", "maga")], mexc: [tk("TRUMP", "official-trump")], bingx: null });
  eq(m2.map, {}, "BingX TRUMP: Gate and MEXC disagree → no info instead of a wrong coin");
  const m3 = C.mapPairs(sym2, { gate: [tk("TRUMP", "official-trump")], bingx: null });
  eq(m3.map, {}, "only one exchange knows the ticker → no fallback");
  const m4 = C.mapPairs({ exchanges: S.EXCHANGES, rows: [[4, 0, "XYZ", "USDT", null, "0.1", "1", "1", "1", null, 5e6, 0.1, null, null]] }, { gate: [tk("ABC", "abc")], mexc: [tk("XYZ", "xyz")], okx: [tk("XYZ", "xyz")] });
  eq(m4.map, {}, "CoinGecko knows the exchange but not this spot pair → no info (no cross-exchange guess)");
}
eq(C.stripPrefix("1000PEPE"), "PEPE", "prefix 1000"); eq(C.stripPrefix("1000000MOG"), "MOG", "prefix 1000000"); eq(C.stripPrefix("KAVA"), "KAVA", "KAVA is not K + AVA"); eq(C.stripPrefix("1000X"), "1000X", "too short to strip");
eq(C.stripPrefix("BTC"), "BTC", "no prefix"); eq(C.stripPrefix("1INCH"), "1INCH", "1INCH stays");
eq(C.pickExchanges([{ id: "okex", name: "OKX" }, { id: "mxc", name: "MEXC" }, { id: "gate", name: "Gate" }, { id: "bybit_spot", name: "Bybit" }, { id: "bingx", name: "BingX" }]).mexc, "mxc", "CoinGecko exchange ids");

/* 2 — job in fixture mode: tickers per exchange, markets, categories; outage of single exchanges */
const FIX = path.join(tmp, "cg");
fs.mkdirSync(FIX);
const fname = (p) => path.join(FIX, p.replace(/^\//, "").replace(/[/?&=,]/g, "_") + ".json");
const put = (p, j) => fs.writeFileSync(fname(p), JSON.stringify(j));
put("/exchanges/list", [{ id: "okex", name: "OKX" }, { id: "binance", name: "Binance" }, { id: "gate", name: "Gate" }, { id: "mxc", name: "MEXC" }, { id: "bybit_spot", name: "Bybit" }, { id: "bitget", name: "Bitget" }]);
for (const [ex, id] of [["okx", "okex"], ["gate", "gate"], ["mexc", "mxc"], ["binance", "binance"]]) put(`/exchanges/${id}/tickers?page=1&order=volume_desc`, { tickers: TICKERS[ex] });
// bybit_spot + bitget: no file → HTTP 404 → that exchange has no CoinGecko data (honest), rest continues
const ids = M.ids;
const mk = (id, name, symbol, rank, extra = {}) => ({ id, name, symbol, image: `https://coin-images.coingecko.com/coins/images/1/large/${id}.png`, market_cap_rank: rank, market_cap: 1e9 / rank,
  total_volume: 5e7, current_price: 2, circulating_supply: 1e9, ath: 4, ath_date: "2024-12-05T00:00:00.000Z", atl: 0.5, atl_date: "2021-01-01T00:00:00.000Z", last_updated: "2026-12-18T11:58:00.000Z", ...extra });
put(`/coins/markets?vs_currency=usd&ids=${ids.join(",")}&per_page=100&page=1`, [
  mk("bitcoin", "Bitcoin", "btc", 1, { current_price: 94000, ath: 126000 }), mk("ethereum", "Ethereum", "eth", 2), mk("maga", "MAGA", "trump", 900),
  mk("official-trump", "Official Trump", "trump", 60), mk("shiba-inu", "Shiba Inu", "shib", 20), mk("pepe", "Pepe", "pepe", 30), mk("dusk-network", "Dusk", "dusk", 300),
  mk("aleph", "Aleph.im", "aleph", 800, { image: "https://evil.example/x.png" }),
]);
put("/coins/markets?vs_currency=usd&category=meme-token&per_page=250&page=1", [{ id: "pepe" }, { id: "shiba-inu" }, { id: "maga" }, { id: "official-trump" }]);
put("/coins/markets?vs_currency=usd&category=layer-1&per_page=250&page=1", [{ id: "bitcoin" }, { id: "ethereum" }]);
const coinsFile = path.join(tmp, "coins.json");
const job = (env, args) => spawnSync(process.execPath, [path.join(ROOT, "scripts/coins/fetch-coins.mjs"), "--symbols", symFile, "--out", coinsFile, ...args], { encoding: "utf8", env: { ...process.env, COINGECKO_API_KEY: "", ...env } });
r = job({ COINGECKO_API_KEY: "secret-demo-key-123" }, ["--fixtures", FIX, "--now", "2026-12-18T12:00:00Z"]);
ok(r.status === 0, "coin job runs on fixtures: " + r.stderr);
ok(/bybit \(bybit_spot\): HTTP 404 – no data/.test(r.stdout), "CoinGecko outage for one exchange reported honestly");
ok(!/secret-demo-key-123/.test(r.stdout + r.stderr) && !fs.readFileSync(coinsFile, "utf8").includes("secret-demo-key-123"), "key never in log or file");
const CJ = JSON.parse(fs.readFileSync(coinsFile, "utf8"));
eq(C.validateCoins(CJ), [], "coins.json valid");
ok(CJ.source === "CoinGecko" && CJ.attribution === "Daten von CoinGecko" && CJ.url === "https://www.coingecko.com", "attribution stored");
eq(CJ.coins.bitcoin.img, "https://coin-images.coingecko.com/coins/images/1/small/bitcoin.png", "logo from CoinGecko image host");
eq(CJ.coins.aleph.img, null, "logo from another host refused");
eq([CJ.coins.pepe.cat, CJ.coins.bitcoin.cat, CJ.coins["dusk-network"].cat], ["meme", "l1", null], "categories (first match), unknown → null");
eq([CJ.coins.bitcoin.athDate, CJ.coins.bitcoin.atlDate], ["2024-12-05", "2021-01-01"], "ATH / ATL with date");
ok(!("mexc|spot|NEXUSDT" in CJ.map), "ambiguous pair has no info in the file");

/* 3 — no key → skipped, nothing written; the app hides coin infos */
fs.rmSync(coinsFile);
r = job({}, []);
ok(r.status === 0 && /not set – coin infos skipped/.test(r.stdout) && !fs.existsSync(coinsFile), "no key → job skips, no file, no failure");
{
  const wf = fs.readFileSync(path.join(ROOT, ".github/workflows/coins.yml"), "utf8");
  ok(/COINGECKO_API_KEY: \$\{\{ secrets\.COINGECKO_API_KEY \}\}/.test(wf), "key only from the GitHub secret");
  ok(/grep -v '\^data\/coins\.json\$'/.test(wf), "only data/coins.json may change");
  ok(fs.existsSync(path.join(ROOT, "docs/coingecko_setup.md")), "setup guide for the owner");
  for (const f of ["src/symbols-core.js", "src/symbols-ui.js", "src/symbols-page.js", "src/trade/index.html", "src/markets/index.html"]) ok(!/x-cg-demo-api-key|COINGECKO_API_KEY/.test(fs.readFileSync(path.join(ROOT, f), "utf8")), "no key name in browser code: " + f);
}

/* 4 — browser: pairs carry the coin, search by coin name, card with source + date, no coins → infos hidden */
const st = new S.Store(SYM, CJ);
const pg = st.get("gate|spot|TRUMP_USDT"), pm = st.get("mexc|spot|TRUMPUSDT");
eq([pg.coin, pg.name, pm.coin, pm.name], ["maga", "MAGA", "official-trump", "Official Trump"], "each TRUMP pair shows its own coin");
eq(st.search("official trump", {}).map((p) => p.key), ["mexc|spot|TRUMPUSDT"], "search by CoinGecko name");
eq(st.search("", { cat: "meme", minVol: 0 }).map((p) => p.coin).sort(), ["maga", "official-trump", "pepe", "shiba-inu", "shiba-inu"], "category filter from CoinGecko");
eq(UI.athDist(Object.assign({}, CJ.coins.bitcoin)), -25.4, "ATH distance in %");
const el = { innerHTML: "", hidden: true };
UI.card(el, st.get("okx|perp|BTC-USDT-SWAP"), st, { lang: "de" });
ok(el.innerHTML.includes("Daten von CoinGecko") && el.innerHTML.includes('href="https://www.coingecko.com/en/coins/bitcoin"'), "card: attribution with link");
ok(/Rang<\/dt><dd dir="ltr">#1/.test(el.innerHTML) && el.innerHTML.includes("Abstand zum Allzeithoch") && /[−-]25,4/.test(el.innerHTML), "card: rank + ATH distance");
ok(/Stand 18\. Dez\. 2026/.test(el.innerHTML), "card: date of the coin data");
ok(el.innerHTML.includes("Kontraktgröße") && el.innerHTML.includes("0.01 BTC") && el.innerHTML.includes("Quelle: OKX (BTC-USDT-SWAP)"), "card: pair rules with exchange source");
ok(el.innerHTML.includes("Lernhilfe") && !/kaufen|verkaufen|bullisch|bärisch|Signal:/i.test(el.innerHTML.replace("Kein Signal", "")), "card: learning aid, no signal words");
UI.card(el, st.get("mexc|spot|NEXUSDT"), st, { lang: "de" });
ok(el.innerHTML.includes("Keine Coin-Infos") && el.innerHTML.includes("lieber keine Infos als falsche"), "ambiguous: honest 'no info'");
const st0 = new S.Store(SYM, null);
UI.card(el, st0.get("okx|perp|BTC-USDT-SWAP"), st0, { lang: "de" });
ok(!el.innerHTML.includes("CoinGecko") && el.innerHTML.includes("Regeln des Paares"), "no coins.json → coin infos hidden, rest works");
UI.card(el, st.get("bybit|perp|NEWCOINUSDT"), st, { lang: "ar" });
ok(el.innerHTML.includes("مخاطرة عالية") && el.innerHTML.includes("مدرج حديثًا"), "warning in Arabic");
{
  S._reset();
  const files = { "/data/symbols.json": SYM, "/data/coins.json": CJ };
  const gj = (u) => { u = typeof u === "string" ? u : u.url; const k = u.split("?")[0]; return files[k] ? Promise.resolve(JSON.parse(JSON.stringify(files[k]))) : Promise.reject(new Error("404")); };
  await S.load({ getJSON: gj, now: Date.parse("2026-12-18T13:00:00Z") });
  const head = { innerHTML: "", hidden: true };
  await UI.chartHead(head, "okx", "BTC", { lang: "en" });
  ok(!head.hidden && head.innerHTML.includes("Bitcoin") && head.innerHTML.includes("Data from CoinGecko") && head.innerHTML.includes("Rank #1"), "chart head with coin info + attribution");
  await UI.chartHead(head, "bybit", "NEWCOIN", { lang: "en" });
  ok(head.hidden && head.innerHTML === "", "chart head hidden without coin info");
  S._reset();
  delete files["/data/coins.json"];
  await S.load({ getJSON: gj, now: Date.parse("2026-12-18T13:00:00Z") });
  ok(S.current().coins === null, "coins.json missing → store without coins, pairs still work");
  await UI.chartHead(head, "okx", "BTC", { lang: "en" });
  ok(head.hidden, "chart head hidden when CoinGecko data is missing");
  S._reset();
  files["/data/coins.json"] = JSON.parse(fs.readFileSync(new URL("../data/coins.json", import.meta.url), "utf8"));
  await S.load({ getJSON: gj, now: Date.parse("2026-12-18T13:00:00Z") });
  {
    const committed = files["/data/coins.json"];
    const real = committed && committed.coins && Object.keys(committed.coins).length > 0;
    if (real) {
      // the daily job has filled the file: it must load, carry source + time, and map pairs to coin ids
      const c = S.current().coins;
      ok(c && typeof c === "object", "committed coins.json (filled by the job) → coin infos load");
      ok(committed.source === "CoinGecko" && !isNaN(Date.parse(committed.generatedAt)), "committed coins.json has source + time");
      ok(committed.map && Object.keys(committed.map).length > 0, "committed coins.json maps pairs to coin ids");
      ok(!/x_cg_|api[_-]?key/i.test(JSON.stringify(committed)), "committed coins.json contains no API key");
    } else {
      ok(S.current().coins === null, "committed placeholder coins.json (no key yet) → no coin infos, no 404");
    }
  }
}

console.log(`coins_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
