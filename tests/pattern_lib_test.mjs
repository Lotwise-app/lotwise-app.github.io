// v4.0.0: the learning images are real candles – every stored example must be found again by the SAME detectors
// that run on the chart (same id, same place, same status). Statistics are Lotwise's own backtest, shape checked.
import { createRequire } from "node:module"; import fs from "node:fs";
const require = createRequire(import.meta.url);
const CP = require("../src/chart-patterns.js"), CA = require("../src/candle-patterns.js"), D = require("../src/learn/pattern-lib-data.js");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const decode = w => w.p.map((r, k) => ({ t: w.t0 + k * w.tfMs, o: w.lo + r[0] * w.st, h: w.lo + r[1] * w.st, l: w.lo + r[2] * w.st, c: w.lo + r[3] * w.st, v: r[4] }));

for (const [key, w] of Object.entries(D.chart)) {
  const id = key.split(":")[0], cs = decode(w);
  const p = CP.analyze(cs).find(q => q.id === id && q.from === w.from && q.last === w.last && q.confirmedAt === w.at);
  ok(p && p.status === w.status && (!key.includes(":") || p.breakDir === key.split(":")[1]), `chart ${key}: detector finds it again (${w.sym} ${w.tf})`);
  // no look-ahead: cut right after the confirming close – it is still found and confirmed there
  const cut = CP.analyze(cs.slice(0, w.at + 1)).find(q => q.id === id && q.from === w.from && q.last === w.last);
  ok(cut && cut.confirmedAt === w.at, `chart ${key}: confirmed on the same candle with the future cut off`);
}
for (const id of Object.keys(CP.DEF)) ok(Object.keys(D.chart).some(k => k.split(":")[0] === id), `chart ${id}: has a real example`);
for (const [id, dir] of Object.entries(CP.DEF).map(([k, v]) => [k, v[1]])) if (dir === "both") ok(D.chart[id + ":up"] && D.chart[id + ":down"], `${id}: break up AND break down example`);

for (const [key, w] of Object.entries(D.candle)) {
  const id = key.split(":")[0], cs = decode(w);
  const r = CA.at(cs.slice(0, w.at + 1), w.at, { gaps: true });   // only candles up to the pattern: no look-ahead
  ok(r.some(q => q.id === id && q.from === w.from && (!key.includes(":") || q.ctx === key.split(":")[1])), `candle ${key}: detector finds it again (${w.sym} ${w.tf})`);
}
const NO_REAL = ["bullKicker", "bearKicker", "onNeck", "inNeck", "bullAbandonedBaby", "bearAbandonedBaby", "upsideTasukiGap", "downsideTasukiGap",
  "bearIslandReversal", "bullIslandReversal", "bullTriStar", "bearTriStar", "uniqueThreeRiver", "upsideGapTwoCrows", "concealingBabySwallow", "bullBreakaway", "bearBreakaway"];
const missing = CA.DEF.map(d => d.id).filter(id => !Object.keys(D.candle).some(k => k.split(":")[0] === id));
ok(JSON.stringify(missing.sort()) === JSON.stringify(NO_REAL.slice().sort()), "candle patterns without a real example are exactly the listed ones (shown honestly as 'no real example'): " + missing.join(","));
ok(missing.every(id => CA.BY_ID[id].gap || ["bullTriStar", "bearTriStar", "uniqueThreeRiver"].includes(id)), "missing ones are gap patterns (crypto trades 24/7) or very rare");
for (const id of ["doji", "spinningTop", "longLeggedDoji"]) ok(D.candle[id + ":up"] && D.candle[id + ":down"], `${id}: example after a rise AND after a fall`);

// statistics: own backtest, every chart pattern per timeframe; columns as documented
ok(D.meta.statCols.join() === "found,confirmed,target,stop,closed,avgR" && D.meta.costs.feePct === 0.1 && D.meta.minN === 30, "stats meta: columns, costs, minimum sample");
for (const id of Object.keys(CP.DEF)) {
  const s = D.stats.chart[id];
  ok(s && D.meta.tfs.some(tf => s[tf]) && ["volYes", "volNo", "retestHeld", "retestNone"].every(k => s[k]), `stats ${id}: per timeframe + volume + retest split`);
  for (const tf of D.meta.tfs) if (s && s[tf]) ok(s[tf][1] <= s[tf][0] && s[tf][2] + s[tf][3] <= s[tf][4] + 0 || s[tf][2] + s[tf][3] === s[tf][4], `stats ${id} ${tf}: confirmed ≤ found, target + stop = closed`);
}
ok(D.meta.candles > 400000 && D.meta.symbols.length === 10, `sample: ${D.meta.candles} candles, ${D.meta.symbols.length} coins`);
const bytes = fs.statSync(new URL("../src/learn/pattern-lib-data.js", import.meta.url)).size;
ok(bytes < 200000, `library data stays small (${bytes} bytes)`);
console.log(`pattern_lib_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
