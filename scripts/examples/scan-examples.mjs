#!/usr/bin/env node
/**
 * Weekly job: current real examples for every pattern lesson → data/examples/.
 *
 * Candles (keyless, public): Binance spot via data-api.binance.vision (BTC, ETH, SOL, XRP, BNB) and Hyperliquid "xyz"
 * (XAU = xyz:GOLD, XAG = xyz:SILVER); timeframes 5m, 15m, 1h, 4h, 1d; the last 30 days; closed candles only.
 * Detection, quality gate and figures: src/learn/examples-core.js – the SAME detectors as the chart and the lessons.
 *
 *   node scripts/examples/scan-examples.mjs                       live run (GitHub Action)
 *   node scripts/examples/scan-examples.mjs --fixtures DIR --now MS --out DIR   offline run (tests)
 *
 * Selection per pattern and reading (Long / Short): highest clarity score among examples that pass the quality gate.
 * The score NEVER looks at the result – winners and losers are chosen the same way and the result is shown.
 * Fails closed: nothing is replaced unless the whole output validates. Old examples stay 12 weeks (archive).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
globalThis.LearnMath = require(path.join(ROOT, "src/learn-math.js"));
const X = require(path.join(ROOT, "src/learn/examples-core.js"));

const args = process.argv.slice(2);
const arg = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const FIX = arg("--fixtures"), OUT = path.resolve(arg("--out") || path.join(ROOT, "data", "examples"));
const NOW = Number(arg("--now")) || Date.now();
const DAY = 864e5, KEEP_DAYS = 84, LOOKBACK = 30 * DAY;
const UA = "LotwiseExamplesBot/1.0 (+https://lotwise-app.github.io; public data only)";
const TFS = { "5m": 3e5, "15m": 9e5, "1h": 36e5, "4h": 144e5, "1d": 864e5 };
export const MARKETS = [
  { market: "BTC/USDT", sym: "BTC", exId: "binance", exchange: "Binance", src: "binance", code: "BTCUSDT" },
  { market: "ETH/USDT", sym: "ETH", exId: "binance", exchange: "Binance", src: "binance", code: "ETHUSDT" },
  { market: "SOL/USDT", sym: "SOL", exId: "binance", exchange: "Binance", src: "binance", code: "SOLUSDT" },
  { market: "XRP/USDT", sym: "XRP", exId: "binance", exchange: "Binance", src: "binance", code: "XRPUSDT" },
  { market: "BNB/USDT", sym: "BNB", exId: "binance", exchange: "Binance", src: "binance", code: "BNBUSDT" },
  { market: "XAU/USD", sym: "XAUUSD", exId: "", exchange: "Hyperliquid xyz", src: "hlxyz", code: "xyz:GOLD" },
  { market: "XAG/USD", sym: "XAGUSD", exId: "", exchange: "Hyperliquid xyz", src: "hlxyz", code: "xyz:SILVER" }
];

async function http(url, init) {
  const ctrl = new AbortController(), to = setTimeout(() => ctrl.abort(), 25000);
  try {
    const r = await fetch(url, Object.assign({ signal: ctrl.signal }, init || {}, { headers: Object.assign({ "User-Agent": UA }, (init && init.headers) || {}) }));
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.json();
  } finally { clearTimeout(to); }
}
async function fetchBinance(code, tf, from, to) {
  const out = [];
  let s = from;
  for (let n = 0; n < 20 && s < to; n++) {
    const j = await http(`https://data-api.binance.vision/api/v3/klines?symbol=${code}&interval=${tf}&startTime=${s}&endTime=${to}&limit=1000`);
    if (!Array.isArray(j) || !j.length) break;
    j.forEach((r) => { if (r[6] < to) out.push({ t: r[0], o: +r[1], h: +r[2], l: +r[3], c: +r[4], v: +r[5] }); });
    s = j[j.length - 1][0] + TFS[tf];
    if (j.length < 1000) break;
  }
  return out;
}
async function fetchHl(code, tf, from, to) {
  const out = [];
  let s = from;
  for (let n = 0; n < 6 && s < to; n++) {
    const j = await http("https://api.hyperliquid.xyz/info", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "candleSnapshot", req: { coin: code, interval: tf, startTime: s, endTime: to } }) });
    if (!Array.isArray(j) || !j.length) break;
    j.forEach((r) => { if (r.T < to) out.push({ t: r.t, o: +r.o, h: +r.h, l: +r.l, c: +r.c, v: +r.v }); });
    const last = j[j.length - 1].t + TFS[tf];
    if (last <= s) break;
    s = last;
    if (j.length < 4000) break;
  }
  return out;
}
function clean(cs, tfMs) {
  const m = new Map();
  cs.forEach((c) => { if ([c.t, c.o, c.h, c.l, c.c].every(Number.isFinite) && c.h >= c.l && c.t % tfMs === 0) m.set(c.t, c); });
  return [...m.values()].sort((a, b) => a.t - b.t);
}
async function load(mk, tf) {
  if (FIX) {
    const f = path.join(FIX, `${mk.sym}-${tf}.json`);
    if (!fs.existsSync(f)) return null;
    return clean(JSON.parse(fs.readFileSync(f, "utf8")).candles.map((r) => ({ t: r[0], o: r[1], h: r[2], l: r[3], c: r[4], v: r[5] })), TFS[tf]);
  }
  // 30 days + 200 candles of history so the detectors have context (ATR, trend before the pattern)
  const from = NOW - LOOKBACK - 200 * TFS[tf];
  const cs = mk.src === "binance" ? await fetchBinance(mk.code, tf, from, NOW) : await fetchHl(mk.code, tf, from, NOW);
  return clean(cs, TFS[tf]);
}

const slug = (key) => key.replace(":", "-");
const isoDay = (ms) => new Date(ms).toISOString().slice(0, 10);

export async function run() {
  const report = { found: 0, passed: 0, rejected: {}, sources: [], perKey: {} };
  const best = new Map(); // key|side → candidate
  for (const mk of MARKETS) for (const tf of Object.keys(TFS)) {
    let cs;
    try { cs = await load(mk, tf); } catch (e) { report.sources.push(`${mk.market} ${tf}: unavailable (${String(e.message || e)})`); continue; }
    if (!cs) continue;
    if (cs.length < 80) { report.sources.push(`${mk.market} ${tf}: too few candles (${cs.length})`); continue; }
    report.sources.push(`${mk.market} ${tf}: ${cs.length} candles ${isoDay(cs[0].t)} – ${isoDay(cs[cs.length - 1].t)}`);
    const tfMs = TFS[tf];
    for (const x of X.detect(cs)) {
      if (x.t < NOW - LOOKBACK) continue;           // only the last 30 days
      report.found++;
      const pk = (report.perKey[x.key] ||= { found: 0, passed: 0, reasons: {} });
      pk.found++;
      const [a, b] = X.windowFor(x, cs.length);
      const win = cs.slice(a, b + 1), enc = X.encode(win);
      const w = Object.assign({ t0: win[0].t, tfMs }, enc), dec = X.decode(w);
      const y = X.redetect(dec, x, a);
      const why = !y ? "not reproducible in its own window (detector values ≠ drawn values)" : X.quality(y, dec);
      if (why) { report.rejected[why] = (report.rejected[why] || 0) + 1; pk.reasons[why] = (pk.reasons[why] || 0) + 1; continue; }
      pk.passed++; report.passed++;
      const id = x.key + "|" + x.side, cur = best.get(id);
      // choice: clarity score, then the more recent one – never the result
      if (!cur || y.score > cur.y.score + 1e-9 || (Math.abs(y.score - cur.y.score) <= 1e-9 && x.t > cur.t)) best.set(id, { mk, tf, w, y, t: x.t });
    }
  }
  return { best, report };
}

function writeAll(best, report) {
  fs.mkdirSync(OUT, { recursive: true });
  const idxFile = path.join(OUT, "index.json");
  const prev = fs.existsSync(idxFile) ? JSON.parse(fs.readFileSync(idxFile, "utf8")) : { items: {} };
  const day = isoDay(NOW), items = {};
  const keys = X.allKeys();
  const written = new Set();
  for (const key of keys) {
    const old = (prev.items && prev.items[key]) || { current: [], archive: [] };
    const archive = [...(old.current || []), ...(old.archive || [])].filter((e) => NOW - Date.parse(e.found) <= KEEP_DAYS * DAY);
    const current = [];
    for (const side of ["long", "short", "both"]) {
      const b = best.get(key + "|" + side);
      if (!b) continue;
      const file = `${slug(key)}/${day}-${side}.json`, svg = file.replace(/\.json$/, ".svg");
      const ex = { v: 1, key, family: b.y.family, id: b.y.id, side, market: b.mk.market, exchange: b.mk.exchange, exId: b.mk.exId, sym: b.mk.sym, tf: b.tf,
        found: new Date(NOW).toISOString(), w: b.w, x: b.y };
      fs.mkdirSync(path.join(OUT, slug(key)), { recursive: true });
      fs.writeFileSync(path.join(OUT, file), JSON.stringify(ex) + "\n");
      fs.writeFileSync(path.join(OUT, svg), X.figure(ex, "en") + "\n");
      written.add(file); written.add(svg);
      current.push({ side, file, svg, found: ex.found, at: b.w.t0 + b.y.at * b.w.tfMs, result: b.y.result, market: ex.market, exchange: ex.exchange, tf: ex.tf, score: Math.round(b.y.score * 1000) / 1000 });
    }
    const arch = archive.filter((e) => !current.some((c) => c.file === e.file));
    items[key] = { current, archive: arch.slice(0, 24) };
  }
  // "Pattern of the week": the family rotates by week, the clearest current example of that family (whatever its result)
  const FEATURE_DAYS = 7;
  const order = ["chart", "candle", "smc", "sd"], wk = Math.floor(NOW / (7 * DAY));
  let featured = null;
  for (let k = 0; k < order.length && !featured; k++) {
    const fam = order[(wk + k) % order.length];
    const pool = [];
    // v4.2: only examples from the last 7 days – otherwise honestly "no clear example this week" (featured = null)
    Object.keys(items).forEach((key) => { if (key.startsWith(fam + ":")) items[key].current.forEach((c) => { if (c.at >= NOW - FEATURE_DAYS * DAY) pool.push({ key, side: c.side, score: c.score, at: c.at }); }); });
    pool.sort((p, q) => q.score - p.score || q.at - p.at);
    if (pool.length) {
      const k0 = pool[0].key, c0 = items[k0].current.find((c) => c.side === pool[0].side), les = X.lessonOf(k0);
      // texts in 7 languages so the light tile on the home / learn page needs no detector code
      const text = {};
      X.LANGS.forEach((l) => { text[l] = { potw: X.t(l, "potw"), name: X.name(k0, l), result: X.resultText({ result: c0.result }, l), auto: X.t(l, "auto"),
        side: c0.side === "both" ? "" : X.t(l, "side", { side: X.t(l, c0.side) }), note: X.t(l, "note") }; });
      featured = { key: k0, side: c0.side, file: c0.file, market: c0.market, exchange: c0.exchange, tf: c0.tf, at: c0.at, result: c0.result,
        lesson: les ? les.href : "/learn/", ch: les ? les.ch : "", text };
    }
  }
  const index = { version: 1, generatedAt: new Date(NOW).toISOString(), lookbackDays: 30, keepDays: KEEP_DAYS,
    markets: MARKETS.map((m) => m.market), timeframes: Object.keys(TFS), featured, items,
    missing: keys.filter((k) => !items[k].current.length) };
  validateIndex(index, OUT, written);
  // delete files no longer referenced (older than 12 weeks)
  const keep = new Set();
  Object.values(index.items).forEach((it) => [...it.current, ...it.archive].forEach((e) => { keep.add(e.file); keep.add(e.svg); }));
  for (const dir of fs.readdirSync(OUT, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    for (const f of fs.readdirSync(path.join(OUT, dir.name))) {
      const rel = dir.name + "/" + f;
      if (!keep.has(rel)) fs.unlinkSync(path.join(OUT, rel));
    }
    if (!fs.readdirSync(path.join(OUT, dir.name)).length) fs.rmdirSync(path.join(OUT, dir.name));
  }
  fs.writeFileSync(idxFile, JSON.stringify(index, null, 1) + "\n");
  fs.writeFileSync(path.join(OUT, "report.md"), reportMd(index, report));
  return index;
}

export function validateIndex(ix, outDir, written) {
  const keys = X.allKeys();
  if (ix.version !== 1 || isNaN(Date.parse(ix.generatedAt))) throw new Error("index header");
  for (const k of Object.keys(ix.items)) {
    if (!keys.includes(k)) throw new Error("unknown key " + k);
    for (const e of [...ix.items[k].current, ...ix.items[k].archive]) {
      if (!/^[a-z]+-[A-Za-z0-9]+\/\d{4}-\d{2}-\d{2}-(long|short|both)\.json$/.test(e.file)) throw new Error("file name " + e.file);
      if (!["target", "stop", "open", "fakeout", "info", "desc"].includes(e.result)) throw new Error("result " + e.result);
      if (written && ix.items[k].current.includes(e) && !written.has(e.file)) throw new Error("missing file " + e.file);
      if (outDir && !written?.has(e.file) && !fs.existsSync(path.join(outDir, e.file))) throw new Error("archive file gone " + e.file);
    }
  }
  return true;
}

function reportMd(ix, r) {
  const L = [];
  L.push("# Current examples – weekly report", "", `Generated: ${ix.generatedAt} · window: last ${ix.lookbackDays} days · markets: ${ix.markets.join(", ")} · timeframes: ${ix.timeframes.join(", ")}`, "");
  L.push("Same detectors as the chart and the lessons. The choice never looks at the result; every result is shown.", "");
  L.push(`Found: ${r.found} · passed the quality gate: ${r.passed} · published: ${Object.values(ix.items).reduce((s, it) => s + it.current.length, 0)}`, "");
  L.push("## Sources", "", ...r.sources.map((s) => "- " + s), "");
  L.push("## Rejected (reason → count)", "", ...(Object.keys(r.rejected).length ? Object.entries(r.rejected).sort((a, b) => b[1] - a[1]).map(([k, v]) => `- ${k}: ${v}`) : ["- none"]), "");
  L.push("## Per pattern", "", "| pattern | found | passed | published | results |", "|---|---|---|---|---|");
  for (const k of X.allKeys()) {
    const p = r.perKey[k] || { found: 0, passed: 0, reasons: {} }, cur = ix.items[k].current;
    L.push(`| ${k} | ${p.found} | ${p.passed} | ${cur.map((c) => c.side).join(", ") || "– (standard picture only)"} | ${cur.map((c) => c.result).join(", ")} |`);
  }
  L.push("", `Pattern of the week: ${ix.featured ? ix.featured.key + " (" + ix.featured.side + ")" : "none"}`, "");
  L.push("Learning aid – not a signal. One example says nothing about the future.", "");
  return L.join("\n");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { best, report } = await run();
  if (!FIX && report.found === 0) { console.error("no candles from any source – nothing replaced"); fs.mkdirSync(OUT, { recursive: true }); process.exit(0); }
  const ix = writeAll(best, report);
  console.log("published", Object.values(ix.items).reduce((s, it) => s + it.current.length, 0), "missing", ix.missing.length, "found", report.found, "passed", report.passed);
}
