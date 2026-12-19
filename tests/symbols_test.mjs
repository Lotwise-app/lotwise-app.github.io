// v4.1.0 all tradable pairs: parsers on real-format fixtures of all 8 exchanges, compact file, rounding to the real
// step / contract size (Long AND Short), volume filter + risk warnings, exchange outage (honest stale, rest works),
// search speed, favourites / recently used, browser loading + live refresh of stale parts.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const S = require("../src/symbols-core.js");
const FIX = path.join(ROOT, "tests/fixtures/symbols");
const NOW = Date.parse("2026-12-18T12:00:00Z");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m + " – got " + JSON.stringify(a) + ", want " + JSON.stringify(b));

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lwsym-"));
const job = (args) => spawnSync(process.execPath, [path.join(ROOT, "scripts/symbols/fetch-symbols.mjs"), "--now", "2026-12-18T12:00:00Z", ...args], { encoding: "utf8" });

/* 1 — fixture run of the job: all 8 exchanges, only USDT/USDC spot + perpetual, file valid */
const out1 = path.join(tmp, "s1.json");
let r = job(["--fixtures", FIX, "--out", out1, "--prev", path.join(tmp, "none.json")]);
ok(r.status === 0, "job runs on fixtures: " + r.stderr);
const J = JSON.parse(fs.readFileSync(out1, "utf8"));
eq(S.validate(J), [], "file is valid");
const store = new S.Store(J);
const counts = store.counts();
eq(counts, { okx: { spot: 2, perp: 2 }, binance: { spot: 2, perp: 2 }, bybit: { spot: 1, perp: 2 }, bitget: { spot: 2, perp: 3 },
  gate: { spot: 2, perp: 2 }, mexc: { spot: 2, perp: 2 }, bingx: { spot: 1, perp: 2 }, hyperliquid: { spot: 2, perp: 2 } }, "pairs per exchange");
ok(S.EXCHANGES.every((ex) => J.status[ex].ok && !J.status[ex].stale), "all exchanges ok");
ok(!store.pairs.some((p) => p.quote !== "USDT" && p.quote !== "USDC"), "only USDT / USDC");
ok(!store.get("okx|spot|BTC-PLN") && !store.pairs.some((p) => p.sym === "BTC-USD-SWAP"), "OKX: PLN spot and inverse swap left out");
ok(!store.pairs.some((p) => /_\d{6}$|26DEC26/.test(p.sym)), "dated futures left out (perpetual only)");
ok(!store.get("gate|perp|GONE_USDT") && !store.get("gate|spot|DEAD_USDT") && !store.get("bingx|spot|YEPE-USDT") && !store.get("okx|spot|OLD-USDT"), "delisted / suspended left out");
ok(!store.get("hyperliquid|perp|OLDX"), "Hyperliquid delisted left out");
ok(J.rows.filter((x) => x[4] !== null).length <= 2, "compact: default symbol formats are not stored");
ok(fs.statSync(out1).size < 6000, "compact file");

/* 2 — real pair rules (tick, step in coins, contract size, max leverage, volume, listing) */
const P = (k) => store.get(k);
eq([P("okx|perp|BTC-USDT-SWAP").step, P("okx|perp|BTC-USDT-SWAP").contract, P("okx|perp|BTC-USDT-SWAP").maxLev], ["0.0001", "0.01", 100], "OKX: step = ctVal × lotSz, contract 0.01 BTC");
eq([P("okx|perp|XAU-USDT-SWAP").step, P("okx|perp|XAU-USDT-SWAP").contract], ["0.001", "0.001"], "OKX gold: 1 contract = 0.001 XAU");
eq(P("okx|perp|BTC-USDT-SWAP").vol, 2820000000, "OKX swap volume = base volume × last");
eq([P("gate|perp|DUSK_USDT").step, P("gate|perp|DUSK_USDT").contract, P("gate|perp|DUSK_USDT").minQty], ["10", "10", "10"], "Gate: quanto multiplier 10 → step 10 coins");
eq([P("gate|perp|BTC_USDT").step, P("gate|perp|BTC_USDT").contract], ["0.0001", "0.0001"], "Gate BTC: 1 contract = 0.0001 BTC (not 1 BTC)");
eq(P("bitget|perp|LINKUSDT").tick, "0.005", "Bitget: tick = priceEndStep × 10^-pricePlace");
eq(P("bitget|perp|BTCPERP").quote, "USDC", "Bitget USDC perpetual");
eq([P("mexc|perp|SHIB_USDT").step, P("mexc|perp|SHIB_USDT").contract, P("mexc|perp|SHIB_USDT").tick], ["1000", "1000", "0.000000001"], "MEXC: contract size 1000 SHIB, tick from 1e-9");
eq(P("mexc|perp|BTC_USDT").maxLev, 500, "MEXC max leverage (public)");
eq([P("bybit|perp|BTCUSDT").step, P("bybit|perp|BTCUSDT").maxLev], ["0.001", 100], "Bybit linear: qtyStep + max leverage");
eq([P("binance|perp|BTCUSDT").step, P("binance|perp|BTCUSDT").maxLev], ["0.001", null], "Binance perp: market lot step; max leverage not public → null");
eq(P("binance|spot|SHIBUSDT").tick, "0.00000001", "Binance spot tick");
eq([P("bingx|perp|BTC-USDT").step, P("bingx|perp|BTC-USDT").tick], ["0.0001", "0.1"], "BingX: step from quantityPrecision (not the old 0.001 placeholder)");
eq([P("bingx|spot|BTC-USDT").step, P("bingx|spot|BTC-USDT").minQty], ["0.000001", "0.00001"], "BingX spot numbers → exact strings");
eq([P("hyperliquid|perp|BTC").step, P("hyperliquid|perp|BTC").tick, P("hyperliquid|perp|BTC").maxLev], ["0.00001", "1", 40], "Hyperliquid: szDecimals 5, 5 significant figures");
eq([P("hyperliquid|spot|@1").base, P("hyperliquid|spot|@1").name], ["HFUN", "Hypurr Fun"], "Hyperliquid spot: token name, native @1 symbol kept");
eq(P("bybit|perp|NEWCOINUSDT").listed, NOW - 5 * 864e5, "listing time kept");
ok(store.perp("gate", "DUSK") === P("gate|perp|DUSK_USDT") && store.perp("hyperliquid", "BTC").quote === "USDC", "perp lookup in adapter format");
eq(store.exchangesFor("BTC"), ["okx", "binance", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"], "BTC tradable on all 8");
eq(store.exchangesFor("KPEPE"), ["hyperliquid"], "v4.3: Hyperliquid kPEPE found by base (adapter asks Hyperliquid for \"kPEPE\"), no USDT exchange");
eq(store.perp("hyperliquid", "KPEPE") && store.perp("hyperliquid", "KPEPE").sym, "kPEPE", "real Hyperliquid name kept for the adapter");

/* 3 — rounding to the real step / contract size, Long AND Short, several exchanges */
const cases = [
  ["okx|perp|BTC-USDT-SWAP", "47000", "46512.37", "100"],
  ["gate|perp|DUSK_USDT", "0.05846", "0.05612", "25"],
  ["gate|perp|BTC_USDT", "47000", "46000", "50"],
  ["mexc|perp|SHIB_USDT", "0.0000085", "0.0000081", "40"],
  ["bitget|perp|LINKUSDT", "8.013", "7.7771", "30"],
  ["binance|perp|1000PEPEUSDT", "0.0101", "0.0095", "20"],
  ["hyperliquid|perp|BTC", "47006", "46100.4", "75"],
  ["bingx|perp|ETH-USDT", "1567.92", "1520.111", "15"],
];
for (const [k, entry, stopL, risk] of cases) {
  const p = P(k);
  const dist = Number(entry) - Number(stopL);
  for (const side of ["LONG", "SHORT"]) {
    const stop = side === "LONG" ? stopL : String(Number(entry) + dist);
    const s = S.sizeFor(p, { side, entry, stop, risk });
    ok(s.ok, k + " " + side + " sized");
    ok(S.cmpDec(S.floorTo(s.qty, p.step), s.qty) === 0, k + " " + side + " qty is a multiple of the step " + p.step + " (" + s.qty + ")");
    ok(s.contracts != null && S.cmpDec(S.mulDec(s.contracts, p.contract), s.qty) === 0, k + " " + side + " contracts × contract size = qty");
    if (p.ex === "gate" || p.ex === "mexc") ok(/^\d+$/.test(s.contracts), k + " " + side + " whole contracts on " + p.ex);
    ok(Number(s.risk) <= Number(risk) + 1e-9, k + " " + side + " real risk " + s.risk + " ≤ planned " + risk);
    ok(Number(s.risk) + Number(S.mulDec(p.step, side === "LONG" ? S.subDec(s.entry, s.stop) : S.subDec(s.stop, s.entry))) > Number(risk), k + " " + side + " one step more would exceed the risk");
    ok(S.cmpDec(S.floorTo(s.stop, p.tick), s.stop) === 0, k + " " + side + " stop on the tick grid");
    ok(side === "LONG" ? Number(s.stop) <= Number(stop) : Number(s.stop) >= Number(stop), k + " " + side + " stop rounded away from the entry");
  }
}
{ // mirror image: same distance → same size
  const p = P("gate|perp|DUSK_USDT");
  const L = S.sizeFor(p, { side: "LONG", entry: "0.05846", stop: "0.05612", risk: "25" });
  const Sh = S.sizeFor(p, { side: "SHORT", entry: "0.05846", stop: "0.0608", risk: "25" });
  eq([L.qty, Sh.qty], ["10680", "10680"], "Gate DUSK Long/Short: 1068 contracts × 10 coins");
  const b = S.sizeFor(P("okx|perp|BTC-USDT-SWAP"), { side: "SHORT", entry: "47000", stop: "47500", risk: "100" });
  eq([b.qty, b.contracts, b.risk], ["0.2", "20", "100"], "OKX BTC Short: 20 contracts × 0.01");
  const t = S.sizeFor(P("okx|perp|BTC-USDT-SWAP"), { side: "LONG", entry: "47000", stop: "46000", risk: "0.05" });
  eq([t.qty, t.belowMin], ["0", true], "too small for one contract → 0 and below minimum (honest)");
  eq(S.sizeFor(P("okx|perp|BTC-USDT-SWAP"), { side: "LONG", entry: "47000", stop: "47100", risk: "5" }).error, "STOP_SIDE", "Long stop above entry refused");
  eq(S.roundQty(P("mexc|perp|SHIB_USDT"), "123456").qty, "123000", "MEXC SHIB: floor to 1000");
  eq(S.roundQty(P("binance|spot|BTCUSDT"), "0.123456789").qty, "0.12345", "Binance spot floor to 0.00001");
  eq([S.roundPrice(P("bitget|perp|LINKUSDT"), "8.0137", "down"), S.roundPrice(P("bitget|perp|LINKUSDT"), "8.0137", "up"), S.roundPrice(P("bitget|perp|LINKUSDT"), "8.0137", "near")], ["8.01", "8.015", "8.015"], "tick 0.005 rounding down / up / near");
}

/* 4 — volume filter (default ≥ 1 Mio. USD) and risk warnings */
const def = store.search("", {});
ok(def.length && def.every((p) => p.vol >= 1e6), "default: only pairs with ≥ 1 Mio. USD volume");
ok(!def.some((p) => p.base === "DUSK" || p.base === "NEWCOIN" || p.base === "RCVCO"), "illiquid pairs hidden by default");
ok(store.search("", { minVol: 0 }).length === store.pairs.length, "minVol 0 shows all");
ok(store.search("", { minVol: 50e6 }).every((p) => p.vol >= 50e6), "custom minimum volume");
eq(store.search("btc", { ex: "gate", type: "perp" }).map((p) => p.key), ["gate|perp|BTC_USDT"], "filter exchange + perpetual");
eq(store.search("", { type: "spot", ex: ["hyperliquid"], minVol: 0 }).map((p) => p.sym), ["PURR/USDC", "@1"], "filter spot on Hyperliquid");
eq(store.search("xau", {}).map((p) => p.cat), ["metals"], "XAU in category metals");
eq(store.search("", { cat: "metals", minVol: 0 }).map((p) => p.base), ["XAU"], "category filter");
const nw = S.warnings(P("bybit|perp|NEWCOINUSDT"), NOW);
eq(nw, ["lowVol", "spread", "new"], "new listing with low volume and wide spread → three warnings");
eq(S.warnings(P("bitget|spot|RCVCOUSDT"), NOW), ["lowVol", "spread"], "wide spread");
eq(S.warnings(P("okx|perp|BTC-USDT-SWAP"), NOW), [], "BTC: no warning");
eq(S.warnings(P("bybit|perp|NEWCOINUSDT"), NOW + 31 * 864e5), ["lowVol", "spread"], "after 30 days no longer new");
eq(S.warnings(Object.assign({}, P("okx|spot|BTC-USDT"), { vol: null }), NOW), ["noVol"], "unknown volume is a warning, not a guess");

/* 5 — search: name, ticker, exchange; exact ticker first; fast on 20 000 pairs */
eq(store.search("trump", {}).map((p) => p.ex), ["mexc", "gate"], "ticker search across exchanges (by volume)");
eq(store.search("official", {}).map((p) => p.key), ["mexc|spot|TRUMPUSDT"], "search by name");
eq(store.search("hyperliquid btc", {}).map((p) => p.key), ["hyperliquid|perp|BTC"], "search by exchange + ticker");
eq(store.search("btc/usdc", { minVol: 0 }).map((p) => p.key).sort(), ["bitget|perp|BTCPERP", "hyperliquid|perp|BTC"], "search BTC/USDC");
eq(store.search("shib", {})[0].base, "SHIB", "exact ticker first");
{
  const big = { ...J, rows: [] };
  for (let i = 0; i < 20000; i++) big.rows.push([i % 8, i % 2, "C" + i.toString(36).toUpperCase(), "USDT", null, "0.01", "1", "1", "1", null, (i * 7919) % 5e8, 0.1, null, null]);
  const t0 = performance.now(); const bs = new S.Store(big); const tb = performance.now() - t0;
  const qs = ["c1", "c2a", "zz", "okx c", "c9x"]; let worst = 0;
  for (const q of qs) { const t1 = performance.now(); bs.search(q, {}); bs.search(q, { minVol: 0, type: "perp" }); worst = Math.max(worst, (performance.now() - t1) / 2); }
  ok(worst < 50, "search on 20 000 pairs < 50 ms (" + worst.toFixed(1) + " ms)");
  ok(tb < 500, "index of 20 000 pairs built quickly (" + tb.toFixed(0) + " ms)");
}

/* 6 — favourites + recently used (localStorage only) */
{
  const mem = {}; globalThis.localStorage = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } };
  // core reads root.localStorage (globalThis in Node)
  ok(S.toggleFav("okx|perp|BTC-USDT-SWAP") === true && S.isFav("okx|perp|BTC-USDT-SWAP"), "favourite added");
  S.toggleFav("gate|perp|DUSK_USDT");
  eq(S.favourites(), ["gate|perp|DUSK_USDT", "okx|perp|BTC-USDT-SWAP"], "favourites list");
  ok(S.toggleFav("gate|perp|DUSK_USDT") === false && !S.isFav("gate|perp|DUSK_USDT"), "favourite removed");
  for (let i = 0; i < 15; i++) S.touch("k" + i);
  S.touch("k3");
  ok(S.recent().length === 12 && S.recent()[0] === "k3", "recently used: max 12, newest first, no duplicates");
  eq(store.search("", { only: S.favourites(), minVol: 0 }).map((p) => p.key), ["okx|perp|BTC-USDT-SWAP"], "search inside favourites");
  mem.lw_sym_fav = "{broken";
  eq(S.favourites(), [], "broken storage → empty list, no crash");
}

/* 7 — exchange outage: honest stale part, previous rows kept, rest works */
const fix2 = path.join(tmp, "fix2");
fs.mkdirSync(fix2);
for (const f of fs.readdirSync(FIX)) if (!/^bybit\.|^binance\.perp/.test(f)) fs.copyFileSync(path.join(FIX, f), path.join(fix2, f));
const out2 = path.join(tmp, "s2.json");
r = job(["--fixtures", fix2, "--out", out2, "--prev", out1]);
ok(r.status === 0, "job still writes when Bybit + Binance futures are down");
const J2 = JSON.parse(fs.readFileSync(out2, "utf8")), st2 = new S.Store(J2);
ok(J2.status.bybit.ok === false && J2.status.bybit.stale === true && /spot/.test(J2.status.bybit.errors[0]) && /perp/.test(J2.status.bybit.errors[1]), "Bybit marked stale with reasons");
ok(J2.status.binance.ok === false && J2.status.binance.at_spot === "2026-12-18T12:00:00Z" && J2.status.binance.errors.length === 1, "Binance: spot fresh, perp stale");
eq(st2.counts().bybit, { spot: 1, perp: 2 }, "Bybit: previous rows kept (not invented, not lost)");
ok(st2.get("bybit|perp|BTCUSDT").stale && S.warnings(st2.get("bybit|perp|BTCUSDT"), NOW).includes("stale"), "stale pairs carry a warning");
ok(J2.status.okx.ok && st2.counts().okx.perp === 2, "other exchanges unaffected");
ok(!st2.get("binance|spot|BTCUSDT").stale && st2.get("binance|perp|BTCUSDT").stale, "only the failed part (Binance perp) is stale, Binance spot is current");
ok(S.partStale(J2.status, "binance", 1) && !S.partStale(J2.status, "binance", 0) && !S.partStale(J2.status, "okx", 1), "partStale per exchange part");
r = job(["--fixtures", fix2, "--out", path.join(tmp, "s3.json"), "--prev", path.join(tmp, "none.json")]);
const J3 = JSON.parse(fs.readFileSync(path.join(tmp, "s3.json"), "utf8"));
eq(new S.Store(J3).counts().bybit, { spot: 0, perp: 0 }, "no previous file → Bybit empty (honest), not guessed");
const empty = path.join(tmp, "empty"); fs.mkdirSync(empty);
r = job(["--fixtures", empty, "--out", path.join(tmp, "s4.json"), "--prev", path.join(tmp, "none.json")]);
ok(r.status !== 0 && !fs.existsSync(path.join(tmp, "s4.json")), "all exchanges down → nothing written, job fails");
{ // a parser that sees a changed format fails closed for that part only
  const fx = path.join(tmp, "fix3"); fs.mkdirSync(fx);
  for (const f of fs.readdirSync(FIX)) fs.copyFileSync(path.join(FIX, f), path.join(fx, f));
  fs.writeFileSync(path.join(fx, "gate.perp.json"), JSON.stringify({ message: "changed format" }));
  r = job(["--fixtures", fx, "--out", path.join(tmp, "s5.json"), "--prev", out1]);
  const J5 = JSON.parse(fs.readFileSync(path.join(tmp, "s5.json"), "utf8"));
  ok(J5.status.gate.stale && /^perp/.test(J5.status.gate.errors[0]) && new S.Store(J5).counts().gate.perp === 2 && new S.Store(J5).counts().gate.spot === 2, "changed format → part stale, previous rows kept");
}
{ // validator rejects broken rows
  const bad = JSON.parse(JSON.stringify(J)); bad.rows[0][6] = "0";
  ok(S.validate(bad).some((e) => /bad rows/.test(e)), "step 0 rejected");
  const bad2 = JSON.parse(JSON.stringify(J)); bad2.rows[1][3] = "EUR";
  ok(S.validate(bad2).length > 0, "non-USDT/USDC rejected");
  const bad3 = JSON.parse(JSON.stringify(J)); delete bad3.status.gate;
  ok(S.validate(bad3).includes("status gate"), "missing exchange status rejected");
}

/* 8 — browser loading: file older than 24 h → reload; stale part → live refresh (only CSP hosts); outage honest */
{
  const files = { "/data/symbols.json": J2 };
  const fixJ = (f) => JSON.parse(fs.readFileSync(path.join(FIX, f + ".json"), "utf8"));
  const calls = [];
  const getJSON = (req) => {
    const url = typeof req === "string" ? req : req.url; calls.push(url);
    const u = url.split("?")[0];
    if (files[u]) return Promise.resolve(JSON.parse(JSON.stringify(files[u])));
    if (u === "/data/coins.json") return Promise.reject(new Error("HTTP 404"));
    if (/instruments-info/.test(url)) { const cat = /category=(\w+)/.exec(url)[1]; return Promise.resolve({ retCode: 0, result: { list: fixJ("bybit." + cat), nextPageCursor: "" } }); }
    if (/bybit.com\/v5\/market\/tickers/.test(url)) { const cat = /category=(\w+)/.exec(url)[1]; return Promise.resolve({ retCode: 0, result: { list: fixJ("bybit." + cat + "Tickers") } }); }
    if (/fapi\.binance\.com/.test(url)) return Promise.reject(new Error("HTTP 451"));
    return Promise.reject(new Error("unexpected " + url));
  };
  S._reset();
  const st = await S.load({ getJSON, now: NOW + 3600e3 });
  ok(st.pairs.length === J2.rows.length && S.current() === st, "browser loads data/symbols.json");
  ok(!calls.some((c) => /\?r=/.test(c)), "fresh file is not reloaded");
  const res = await S.refreshStale({ getJSON, now: NOW + 3600e3 });
  ok(res.bybit0 === "ok" && res.bybit1 === "ok", "Bybit refreshed live in the browser");
  ok(res.binance1 === "fail" && !("binance0" in res), "Binance futures blocked → fail (honest), spot was fresh → not loaded");
  ok(!calls.some((c) => /mexc|bingx|okx\.com|gateio|bitget|hyperliquid/.test(c)), "fresh exchanges are not loaded again");
  const s2 = S.current();
  ok(s2.status.bybit.live === true && s2.status.bybit.at_perp === new Date(NOW + 3600e3).toISOString(), "status shows the live refresh time");
  ok(s2.get("bybit|perp|NEWCOINUSDT") && s2.pairs.length === J2.rows.length, "live rows replace the stale part");
  // old file → reload with cache-busting
  S._reset(); calls.length = 0;
  await S.load({ getJSON, now: NOW + 30 * 3600e3 });
  ok(calls.some((c) => /symbols\.json\?r=/.test(c)), "file older than 24 h → reloaded");
  // file missing → load rejects (page shows "Daten gerade nicht verfügbar")
  S._reset();
  let failed = false;
  await S.load({ getJSON: () => Promise.reject(new Error("HTTP 404")) }).catch(() => { failed = true; });
  ok(failed && S.current() === null, "no file → honest error, nothing invented");
  S._reset();
  let failed2 = false;
  await S.load({ getJSON: () => Promise.resolve({ version: 1 }) }).catch(() => { failed2 = true; });
  ok(failed2, "invalid file refused");
}

/* 9 — the job file and workflow: no keys, only data/symbols.json changes */
{
  const wf = fs.readFileSync(path.join(ROOT, ".github/workflows/symbols.yml"), "utf8");
  ok(/schedule:/.test(wf) && /workflow_dispatch/.test(wf), "daily + manual");
  ok(!/secrets\./.test(wf), "pair job uses no secret");
  ok(/grep -v '\^data\/symbols\.json\$'/.test(wf), "only data/symbols.json may change");
  const src = fs.readFileSync(path.join(ROOT, "src/symbols-core.js"), "utf8");
  ok(!/api[_-]?key|apikey|x-cg-/i.test(src), "no key in the browser module");
}

/* 10 — v4.3.0: volume always USD quote volume, plausibility against BTC/ETH, tokenized stocks own category */
{
  eq(S.bitgetVol({ quoteVolume: "1000", baseVolume: "10", lastPr: "100" }), 1000, "Bitget: quoteVolume when it fits base × price");
  eq(S.bitgetVol({ quoteVolume: "78900000000", baseVolume: "1000", lastPr: "200" }), 200000, "Bitget: quoteVolume far above base × price → base × price");
  eq(S.bitgetVol({ baseVolume: "5", lastPr: "10" }), 50, "Bitget: no quoteVolume → base × price");
  eq(S.bitgetVol({ usdtVolume: "70" }), 70, "Bitget: usdtVolume fallback");
  const rows = [
    [3, 0, "BTC", "USDT", null, "0.01", "0.0001", "0.0001", "1", null, 300e6, 0.01, null, null],
    [3, 0, "ETH", "USDT", null, "0.01", "0.001", "0.001", "1", null, 150e6, 0.01, null, null],
    [3, 0, "DOGE", "USDT", null, "0.0001", "1", "1", "1", null, 900e6, 0.01, null, null],
    [3, 0, "SOL", "USDT", null, "0.01", "0.01", "0.01", "1", null, 80e6, 0.01, null, null],
    [3, 0, "RANT", "USDT", null, "0.01", "0.01", "0.01", "1", null, 78.9e9, 0.01, null, null],
    [3, 0, "RSPY", "USDT", null, "0.01", "0.01", "0.01", "1", null, 50e6, 0.01, null, null],
    [1, 0, "BTC", "USDT", null, "0.01", "0.0001", "0.0001", "1", null, 1e9, 0.01, null, null],
    [1, 0, "NVDAB", "USDT", null, "0.01", "0.01", "0.01", "1", null, 20e6, 0.01, null, null],
    ...Array.from({ length: 20 }, (_, i) => [3, 0, "RS" + String.fromCharCode(65 + i), "USDT", null, "0.01", "0.01", "0.01", "1", null, 1e6, 0.01, null, "Stock " + i + " Tokenized Stock (Reality)"]),
    [3, 0, "RNDR", "USDT", null, "0.01", "0.01", "0.01", "1", null, 1e6, 0.01, null, null],
    [1, 0, "NEW", "USDT", null, "0.01", "0.01", "0.01", "1", null, 5e6, 0.01, null, null]
  ];
  const coins = { map: { "binance|spot|NVDABUSDT": "nvdab", "bitget|spot|SOLUSDT": "solana", "binance|spot|BTCUSDT": "bitcoin" },
    coins: { nvdab: { name: "NVIDIA (bStocks Tokenized Stock)", cat: "rwa" }, solana: { name: "Solana", cat: "l1" }, bitcoin: { name: "Bitcoin", cat: "l1" } } };
  const st = new S.Store({ rows, status: {} }, coins);
  const G = (k) => st.get(k);
  eq(G("bitget|spot|RANTUSDT").cat, "stocks", "Bitget R-ticker without coin mapping = tokenized stock (Reality family known)");
  eq(new S.Store({ rows: rows.filter((r) => !r[13]), status: {} }, coins).get("bitget|spot|RANTUSDT").cat, null, "without a known Reality family an R-ticker is not guessed as stock");
  eq(G("binance|spot|NVDABUSDT").cat, "stocks", "bStocks by CoinGecko name = tokenized stock");
  eq(G("bitget|spot|SOLUSDT").cat, "l1", "real coin stays in its category");
  ok(G("bitget|spot|DOGEUSDT").vol === null && G("bitget|spot|DOGEUSDT").volBad, "coin above 2× BTC/ETH volume: hidden + marked");
  ok(G("bitget|spot|RANTUSDT").vol === null && G("bitget|spot|RSPYUSDT").vol === null, "stock group above 2× BTC/ETH: all stock volumes hidden");
  eq(S.warnings(G("bitget|spot|RANTUSDT"), NOW)[0], "volBad", "warning code volBad");
  eq(G("bitget|spot|BTCUSDT").vol, 300e6, "BTC reference unchanged");
  eq(G("binance|spot|NVDABUSDT").vol, 20e6, "plausible stock volume kept");
  eq(G("binance|spot|NEWUSDT").vol, 5e6, "plausible coin volume kept");
  const all = st.search("", { minVol: 0 }).map((p) => p.key);
  ok(!all.some((k) => st.get(k).cat === "stocks"), "\"all\" without search: no tokenized stocks");
  eq(st.search("", { cat: "stocks", minVol: 0 }).map((p) => p.key)[0], "binance|spot|NVDABUSDT", "own category lists them, plausible volume first");
  ok(st.search("nvdab", { minVol: 0 }).length === 1, "a search still finds a tokenized stock");
  ok(S.CATS.indexOf("stocks") >= 0, "category list has stocks");
  // real data: nothing above 2× the BTC/ETH reference of its exchange + market
  const real = new S.Store(JSON.parse(fs.readFileSync(path.join(ROOT, "data/symbols.json"), "utf8")), JSON.parse(fs.readFileSync(path.join(ROOT, "data/coins.json"), "utf8")));
  const ref = {};
  real.pairs.forEach((p) => { if ((p.base === "BTC" || p.base === "ETH") && p.vol > 0) ref[p.ex + p.type] = Math.max(ref[p.ex + p.type] || 0, p.vol); });
  const bad = real.pairs.filter((p) => p.vol != null && ref[p.ex + p.type] && p.base !== "BTC" && p.base !== "ETH" && p.vol > 2 * ref[p.ex + p.type]);
  eq(bad.map((p) => p.key), [], "real data: every shown volume plausible against BTC/ETH");
  const top = real.search("", {}).slice(0, 10);
  ok(top.every((p) => p.cat !== "stocks") && top.some((p) => p.base === "BTC"), "real data: top of \"all\" = crypto (BTC among top 10)");
}

/* 11 — v4.3.0: the Hyperliquid adapter asks for the real coin name (kPEPE), other coins unchanged */
{
  const real = new S.Store(JSON.parse(fs.readFileSync(path.join(ROOT, "data/symbols.json"), "utf8")));
  globalThis.LotwiseSymbols = { current: () => real };
  const P = require("../src/paper.js"), hl = P.EXCHANGES.hyperliquid;
  const body = (b) => JSON.parse(hl.klinesReq(b, "5m", { end: 1, start: 0 }).body).req.coin;
  eq([body("KPEPE"), body("BTC"), JSON.parse(hl.wsSubscribe("KPEPE", "5m")).subscription.coin], ["kPEPE", "BTC", "kPEPE"], "Hyperliquid: kPEPE in candle request + stream, BTC unchanged");
  delete globalThis.LotwiseSymbols;
  eq(body("KPEPE"), "KPEPE", "without the pair list the base is used as before");
}

console.log(`symbols_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
