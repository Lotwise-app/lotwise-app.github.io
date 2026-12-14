// v4.0.0: builds src/learn/pattern-lib-data.js – one REAL example per chart and candle pattern (Binance spot klines,
// public archive), plus Lotwise's own backtest statistics of exactly these rules per timeframe.
// Each example is kept only if the SAME detector finds the same pattern again in the stored window (tests re-check this).
// Input: a folder of unzipped monthly archive CSVs (SYMBOL-TF-YYYY-MM.csv) in LW_PATTERN_RAW. Run on purpose only:
//   LW_PATTERN_RAW=/path/to/csv node scripts/gen-pattern-lib.mjs
import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path";
const require = createRequire(import.meta.url);
const CP = require("../src/chart-patterns.js"), CA = require("../src/candle-patterns.js");
const RAW = process.env.LW_PATTERN_RAW;
if (!RAW) { console.error("set LW_PATTERN_RAW"); process.exit(1); }
const OUT = new URL("../src/learn/pattern-lib-data.js", import.meta.url);
const COSTS = { feePct: 0.1, slipPct: 0.05 };
const TF_MS = { "1h": 3600e3, "4h": 4 * 3600e3, "1d": 86400e3 };
// preferred order for examples: readable timeframes first
const ORDER = ["4h", "1d", "1h"], SYMS = ["BTCUSDT", "ETHUSDT", "SOLUSDT", "BNBUSDT", "XRPUSDT", "ADAUSDT", "LTCUSDT", "LINKUSDT", "DOGEUSDT", "AVAXUSDT"];
const Q = 20000;

function loadSeries() {
  const by = {};
  for (const f of fs.readdirSync(RAW).filter(f => f.endsWith(".csv")).sort()) {
    const [sym, tf] = f.split("-");
    if (!TF_MS[tf]) continue;
    (by[sym + " " + tf] ||= []).push(f);
  }
  const out = [];
  for (const tf of ORDER) for (const sym of SYMS) {
    const files = by[sym + " " + tf]; if (!files) continue;
    const cs = [];
    for (const f of files) for (const line of fs.readFileSync(path.join(RAW, f), "utf8").split("\n")) {
      if (!line) continue; const r = line.split(",");
      cs.push({ t: +r[0], o: +r[1], h: +r[2], l: +r[3], c: +r[4], v: +r[5] });
    }
    out.push({ sym, tf, cs, months: files.length, first: cs[0].t, last: cs[cs.length - 1].t });
  }
  return out;
}

/** Quantise a window to integers 0…Q over its own price range (scale-free rules → same detection, checked below). */
function encode(cs) {
  let lo = Infinity, hi = -Infinity;
  cs.forEach(c => { lo = Math.min(lo, c.l); hi = Math.max(hi, c.h); });
  const st = (hi - lo) / Q || 1, q = x => Math.round((x - lo) / st);
  const vmax = Math.max(...cs.map(c => c.v)) || 1;
  return { lo: +lo.toPrecision(8), st: +st.toPrecision(8), p: cs.map(c => [q(c.o), q(c.h), q(c.l), q(c.c), Math.round(c.v / vmax * 999)]) };
}
export function decode(w) {
  return w.p.map((r, k) => ({ t: w.t0 + k * w.tfMs, o: w.lo + r[0] * w.st, h: w.lo + r[1] * w.st, l: w.lo + r[2] * w.st, c: w.lo + r[3] * w.st, v: r[4] }));
}

const series = loadSeries();
const chartEx = {}, candleEx = {}, chartStats = {}, candleStats = {};
const cTry = {}, kTry = {}, cand = {};
/** How clearly a picture shows its pattern (higher = clearer). Only used to choose ONE example among real hits. */
function clarity(p) {
  const A = p.atr || 1, span = p.last - p.from;
  let sc = -Math.abs(span - 35) / 35;
  const dU = p.upper ? Math.abs(p.upper.b.p - p.upper.a.p) / A : 0, dL = p.lower ? Math.abs(p.lower.b.p - p.lower.a.p) / A : 0;
  if (p.id === "ascTriangle" || p.id === "descTriangle") sc += 2 * (Math.max(dU, dL) - 3 * Math.min(dU, dL));
  if (p.id === "symTriangle") sc += Math.min(dU, dL) - Math.abs(dU - dL);
  if (/Flag$|Pennant$/.test(p.id)) { const pole = Math.abs(p.points[1].p - p.points[0].p); const rest = p.points.slice(2).map(q => q.p); sc += 2 * pole / ((Math.max(...rest) - Math.min(...rest)) || A); }
  if (p.id === "rectangle") sc -= dU + dL;
  // a learning picture should show the rule cleanly: a fakeout/expired case teaches the exception, not the pattern.
  // The honest share of fakeouts, stops and targets is in the backtest table next to every picture.
  if (p.status === "invalid" || p.status === "expired") sc -= 3;
  else if (p.status === "target") sc += 1;
  return sc;
}

for (const S of series) {
  const cs = S.cs, tfMs = TF_MS[S.tf];
  // ——— chart patterns
  const list = CP.analyze(cs);
  const st = CP.stats(list, COSTS);
  for (const id of Object.keys(st.by)) {
    const e = ((chartStats[id] ||= {})[S.tf] ||= []);
    e.push(st.by[id].all);
  }
  for (const p of list) {
    if (p.confirmedAt == null) continue;
    const key = p.id + (CP.DEF[p.id][1] === "both" ? ":" + p.breakDir : "");
    if ((cand[key] || []).length >= 40) continue;
    const span = p.last - p.from;
    if (span < 12 || span > 70) continue;
    const a = Math.max(0, p.from - 45), end = p.exit != null && p.endedAt != null ? p.endedAt : p.confirmedAt + 12;
    const b = Math.min(cs.length - 1, Math.max(end, p.confirmedAt + 6) + 4);
    if (b - a > 150) continue;
    const win = cs.slice(a, b + 1), w = Object.assign({ sym: S.sym, tf: S.tf, t0: win[0].t, tfMs }, encode(win));
    const again = CP.analyze(decode(w)).find(q => q.id === p.id && q.from === p.from - a && q.last === p.last - a && q.confirmedAt === p.confirmedAt - a);
    if (!again || again.status !== p.status) continue;
    w.from = p.from - a; w.last = p.last - a; w.at = p.confirmedAt - a; w.status = p.status; w.breakDir = p.breakDir;
    (cand[key] ||= []).push({ w, score: clarity(again) });
  }
  // ——— candle patterns (gap patterns included here; the chart only runs them on markets with real gaps)
  const hits = CA.scan(cs, { gaps: true });
  const kst = CA.stats(cs, hits, COSTS);
  for (const id of Object.keys(kst.by)) ((candleStats[id] ||= {})[S.tf] ||= []).push(kst.by[id]);
  for (const p of hits) {
    const key = p.id + (p.dir ? "" : ":" + p.ctx);
    if (candleEx[key]) continue;
    if ((kTry[key] = (kTry[key] || 0) + 1) > 400) continue;
    const a = p.i - 44, b = Math.min(cs.length - 1, p.i + 6);
    if (a < 0 || b - p.i < 6) continue;
    const win = cs.slice(a, b + 1), w = Object.assign({ sym: S.sym, tf: S.tf, t0: win[0].t, tfMs }, encode(win));
    const again = CA.at(decode(w), p.i - a, { gaps: true });
    if (!again.some(q => q.id === p.id && q.ctx === p.ctx)) continue;
    w.from = p.from - a; w.at = p.i - a; w.ctx = p.ctx;
    candleEx[key] = w;
  }
}

for (const key of Object.keys(cand)) chartEx[key] = cand[key].sort((x, y) => y.score - x.score)[0].w;

function merge(arr) {
  const o = { found: 0, confirmed: 0, target: 0, stop: 0, closed: 0, sumR: 0 };
  for (const b of arr) { o.found += b.found; o.confirmed += b.confirmed; o.target += b.target; o.stop += b.stop + (b.fakeout || 0); o.closed += b.closed; o.sumR += (b.avgR || 0) * b.closed; }
  return [o.found, o.confirmed, o.target, o.stop, o.closed, o.closed ? +(o.sumR / o.closed).toFixed(3) : null];
}
// volume / retest split for chart patterns over all timeframes
const chartSplit = {};
for (const S of series) {
  const st = CP.stats(CP.analyze(S.cs), COSTS);
  for (const id of Object.keys(st.by)) for (const k of ["volYes", "volNo", "retestHeld", "retestNone"]) ((chartSplit[id] ||= {})[k] ||= []).push(st.by[id][k]);
}
const stats = { chart: {}, candle: {} };
for (const id of Object.keys(chartStats)) {
  stats.chart[id] = {};
  for (const tf of ORDER) if (chartStats[id][tf]) stats.chart[id][tf] = merge(chartStats[id][tf]);
  for (const k of ["volYes", "volNo", "retestHeld", "retestNone"]) stats.chart[id][k] = merge(chartSplit[id][k]);
}
for (const id of Object.keys(candleStats)) {
  stats.candle[id] = {};
  for (const tf of ORDER) if (candleStats[id][tf]) stats.candle[id][tf] = merge(candleStats[id][tf]);
}

const meta = {
  source: "Binance spot klines, public data archive (data.binance.vision)",
  symbols: SYMS.map(s => s.replace("USDT", "/USDT")), tfs: ORDER,
  from: new Date(Math.min(...series.map(s => s.first))).toISOString().slice(0, 10),
  to: new Date(Math.max(...series.map(s => s.last))).toISOString().slice(0, 10),
  candles: series.reduce((a, s) => a + s.cs.length, 0), costs: COSTS,
  statCols: ["found", "confirmed", "target", "stop", "closed", "avgR"], minN: 30
};
const data = { meta, chart: chartEx, candle: candleEx, stats };
const banner = "/* Generated by scripts/gen-pattern-lib.mjs – real examples (each re-checked by the same detector) and Lotwise's own backtest. Do not edit by hand. */\n";
fs.writeFileSync(OUT, banner + "(function (root) {\n  var D = " + JSON.stringify(data) + ";\n  if (typeof module !== 'undefined' && module.exports) module.exports = D;\n  root.LotwisePatLib = D;\n})(typeof globalThis !== 'undefined' ? globalThis : this);\n");
const missC = Object.keys(CP.DEF).filter(id => !Object.keys(chartEx).some(k => k.split(":")[0] === id));
const missK = CA.DEF.map(d => d.id).filter(id => !Object.keys(candleEx).some(k => k.split(":")[0] === id));
console.log("chart examples", Object.keys(chartEx).length, "missing", missC.join(",") || "–");
console.log("candle examples", Object.keys(candleEx).length, "missing", missK.join(",") || "–");
console.log("bytes", fs.statSync(OUT).size, "candles", meta.candles, meta.from, "–", meta.to);
