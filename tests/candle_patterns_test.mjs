// v4.0.0 candlestick patterns: hand-built candle sequences per pattern.
// Each case: positive (found), near miss (must NOT be found), Long ↔ Short mirror, context cases, no look-ahead, speed.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const CP = require("../src/candle-patterns.js");

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };

// Prefixes: 20 candles, range 2 each (ATR ≈ 2), move of 1 per candle → context ±10 ATR-ish; side = zigzag.
function prefix(kind) {
  const out = [];
  for (let k = 0; k < 20; k++) {
    let o, c;
    if (kind === "down") { o = 100 - k; c = 99 - k; }
    else if (kind === "up") { o = 100 + k; c = 101 + k; }
    else { o = k % 2 ? 101 : 100; c = k % 2 ? 100 : 101; }
    out.push({ t: k, o, h: Math.max(o, c) + 0.5, l: Math.min(o, c) - 0.5, c, v: 1 });
  }
  return out;
}
// Pattern candles as [o, h, l, c] offsets from the last prefix close.
function seq(kind, rows) {
  const p = prefix(kind), L = p[p.length - 1].c;
  rows.forEach((r, j) => p.push({ t: 20 + j, o: L + r[0], h: L + r[1], l: L + r[2], c: L + r[3], v: 1 }));
  return p;
}
const ids = (cs, opts) => CP.at(cs, cs.length - 1, opts || {}).map(p => p.id);
const has = (cs, id, opts) => ids(cs, opts).includes(id);

// [id, context, rows, gaps?, mirror id, near-miss rows]
const CASES = [
  ["hammer", "down", [[0, 0.55, -3, 0.5]], false, "shootingStar", [[0, 1.1, -3, 0.5]]],
  ["invertedHammer", "down", [[0, 3.5, -0.05, 0.5]], false, "hangingMan", [[0, 3.5, -0.8, 0.5]]],
  ["doji", "side", [[0, 0.8, -0.8, 0.05]], false, "doji", [[0, 0.8, -0.8, 0.4]]],
  ["dragonflyDoji", "side", [[0, 0.05, -2, 0.02]], false, "gravestoneDoji", [[0, 0.5, -2, 0.02]]],
  ["gravestoneDoji", "side", [[0, 2, -0.05, 0.02]], false, "dragonflyDoji", [[0, 2, -0.5, 0.02]]],
  ["longLeggedDoji", "side", [[0, 1.5, -1.5, 0.05]], false, "longLeggedDoji", [[0, 1.5, -1.5, 0.5]]],
  ["spinningTop", "side", [[0, 1.2, -1.2, 0.5]], false, "spinningTop", [[0, 1.2, -1.2, 1.0]]],
  ["bullMarubozu", "side", [[0, 3, 0, 3]], false, "bearMarubozu", [[0, 3.4, 0, 3]]],
  ["bullBeltHold", "down", [[0, 3.5, 0, 3]], false, "bearBeltHold", [[0, 3.5, -0.4, 3]]],
  ["bullEngulfing", "down", [[0.2, 0.4, -1.2, -1], [-1.1, 0.8, -1.3, 0.6]], false, "bearEngulfing", [[0.2, 0.4, -1.2, -1], [-0.9, 0.8, -1.3, 0.6]]],
  ["bullHarami", "down", [[0, 0.1, -3.1, -3], [-2.2, -1.3, -2.4, -1.5]], false, "bearHarami", [[0, 0.1, -3.1, -3], [-2.2, 0.5, -2.4, 0.2]]],
  ["bullHaramiCross", "down", [[0, 0.1, -3.1, -3], [-2, -1.5, -2.5, -1.98]], false, "bearHaramiCross", [[0, 0.1, -1.1, -1], [-0.6, -0.4, -0.8, -0.58]]],
  ["piercingLine", "down", [[0, 0.1, -3.1, -3], [-3.05, -1.1, -3.2, -1.2]], false, "darkCloudCover", [[0, 0.1, -3.1, -3], [-3.05, -1.6, -3.2, -1.7]]],
  ["tweezerBottom", "down", [[0, 0.1, -2, -1.5], [-1.5, 0.1, -2.05, 0]], false, "tweezerTop", [[0, 0.1, -2, -1.5], [-1.5, 0.1, -2.6, 0]]],
  ["bullKicker", "side", [[0, 0.1, -2.6, -2.5], [0.5, 3.1, 0.4, 3]], true, "bearKicker", [[0, 0.1, -2.6, -2.5], [-0.5, 2.1, -0.6, 2]]],
  ["matchingLow", "down", [[0, 0.1, -3.1, -3], [-2, -1.9, -3.2, -3.05]], false, null, [[0, 0.1, -3.1, -3], [-2, -1.9, -3.6, -3.5]]],
  ["onNeck", "down", [[0, 0.1, -3.2, -3], [-3.6, -3.1, -3.7, -3.19]], true, null, [[0, 0.1, -3.2, -3], [-3.6, -2.5, -3.7, -2.6]]],
  ["inNeck", "down", [[0, 0.1, -3.2, -3], [-3.6, -2.8, -3.7, -2.9]], true, null, [[0, 0.1, -3.2, -3], [-3.6, -1.9, -3.7, -2.0]]],
  ["bullSeparatingLines", "up", [[0, 0.1, -1.3, -1.2], [0.02, 2.6, -0.05, 2.5]], false, "bearSeparatingLines", [[0, 0.1, -1.3, -1.2], [0.5, 2.6, 0.4, 2.5]]],
  ["morningStar", "down", [[0, 0.1, -3.1, -3], [-3.1, -2.9, -3.6, -3.4], [-3.3, -0.9, -3.4, -1]], false, "eveningStar", [[0, 0.1, -3.1, -3], [-3.1, -2.9, -3.6, -3.4], [-3.3, -1.8, -3.4, -1.9]]],
  ["morningDojiStar", "down", [[0, 0.1, -3.1, -3], [-3.2, -2.9, -3.5, -3.21], [-3.3, -0.9, -3.4, -1]], false, "eveningDojiStar", [[0, 0.1, -3.1, -3], [-3.2, -2.9, -3.5, -3.21], [-3.3, -2.1, -3.4, -2.2]]],
  ["bullAbandonedBaby", "down", [[0, 0.1, -3.1, -3], [-3.6, -3.5, -3.8, -3.61], [-3.3, -0.9, -3.4, -1]], true, "bearAbandonedBaby", [[0, 0.1, -3.1, -3], [-3.3, -3.0, -3.8, -3.31], [-3.3, -0.9, -3.4, -1]]],
  ["threeWhiteSoldiers", "down", [[0, 1.6, -0.1, 1.5], [1.0, 2.7, 0.9, 2.6], [2.1, 3.8, 2.0, 3.7]], false, "threeBlackCrows", [[0, 1.6, -0.1, 1.5], [1.0, 2.7, 0.9, 2.6], [2.1, 4.6, 2.0, 3.7]]],
  ["threeInsideUp", "down", [[0, 0.1, -3.1, -3], [-2.2, -1.3, -2.4, -1.5], [-1.5, 0.6, -1.6, 0.5]], false, "threeInsideDown", [[0, 0.1, -3.1, -3], [-2.2, -1.3, -2.4, -1.5], [-1.5, -0.4, -1.6, -0.5]]],
  ["threeOutsideUp", "down", [[0.2, 0.4, -1.2, -1], [-1.1, 0.8, -1.3, 0.6], [0.6, 1.6, 0.5, 1.5]], false, "threeOutsideDown", [[0.2, 0.4, -1.2, -1], [-1.1, 0.8, -1.3, 0.6], [0.6, 0.7, 0.3, 0.4]]],
  ["bullThreeLineStrike", "up", [[0, 1.1, -0.1, 1], [1, 2.1, 0.9, 2], [2, 3.1, 1.9, 3], [3.1, 3.2, -0.3, -0.2]], false, "bearThreeLineStrike", [[0, 1.1, -0.1, 1], [1, 2.1, 0.9, 2], [2, 3.1, 1.9, 3], [3.1, 3.2, 0.4, 0.5]]],
  ["risingThreeMethods", "up", [[0, 3.1, -0.1, 3], [2.8, 2.9, 2.2, 2.3], [2.3, 2.4, 1.8, 1.9], [1.9, 2.0, 1.4, 1.5], [1.6, 3.7, 1.5, 3.6]], false, "fallingThreeMethods", [[0, 3.1, -0.1, 3], [2.8, 2.9, 2.2, 2.3], [2.3, 3.4, 1.8, 1.9], [1.9, 2.0, 1.4, 1.5], [1.6, 3.7, 1.5, 3.6]]],
  ["matHold", "up", [[0, 3.1, -0.1, 3], [3.6, 3.7, 3.2, 3.3], [3.3, 3.4, 2.9, 3.0], [3.0, 3.1, 2.6, 2.7], [2.8, 4.6, 2.7, 4.5]], true, null, [[0, 3.1, -0.1, 3], [3.6, 3.7, 3.2, 3.3], [3.3, 3.4, 2.9, 3.0], [3.0, 3.1, 2.6, 2.7], [2.8, 3.6, 2.7, 3.5]]],
  ["upsideTasukiGap", "up", [[0, 2.1, -0.1, 2], [2.5, 4.1, 2.4, 4], [3.5, 3.6, 2.2, 2.3]], true, "downsideTasukiGap", [[0, 2.1, -0.1, 2], [2.5, 4.1, 2.4, 4], [3.5, 3.6, 1.9, 2.0]]],
  ["bullIslandReversal", "down", [[0, 0.1, -1.1, -1], [-1.6, -1.5, -2.1, -2], [-2, -1.6, -2.2, -1.7], [-0.9, -0.1, -1.0, -0.2]], true, "bearIslandReversal", [[0, 0.1, -1.1, -1], [-1.6, -1.5, -2.1, -2], [-2, -1.6, -2.2, -1.7], [-1.4, -0.1, -1.6, -0.2]]],
  ["advanceBlock", "up", [[0, 2.1, -0.1, 2], [1.5, 3.3, 1.4, 2.9], [2.5, 4.0, 2.4, 3.3]], false, null, [[0, 2.1, -0.1, 2], [1.5, 3.3, 1.4, 2.9], [2.5, 3.4, 2.4, 3.3]]],
  ["deliberation", "up", [[0, 2.1, -0.1, 2], [1.9, 4.1, 1.8, 4], [4, 4.7, 3.9, 4.5]], false, null, [[0, 2.1, -0.1, 2], [1.9, 4.1, 1.8, 4], [4, 5.6, 3.9, 5.5]]],
  ["stickSandwich", "down", [[0, 0.1, -1.6, -1.5], [-1.3, 0.4, -1.4, 0.3], [0.2, 0.3, -1.6, -1.52]], false, null, [[0, 0.1, -1.6, -1.5], [-1.3, 0.4, -1.4, 0.3], [0.2, 0.3, -1.9, -1.8]]],
  ["bullTriStar", "down", [[0, 0.4, -0.4, 0.02], [-0.8, -0.5, -1.1, -0.79], [-0.1, 0.3, -0.5, -0.08]], false, "bearTriStar", [[0, 0.4, -0.4, 0.02], [-0.1, 0.2, -0.4, -0.09], [-0.1, 0.3, -0.5, -0.08]]],
  ["uniqueThreeRiver", "down", [[0, 0.1, -3.1, -3], [-1.5, -1.4, -3.5, -2], [-2.3, -2.0, -2.4, -2.1]], false, null, [[0, 0.1, -3.1, -3], [-1.5, -1.4, -3.0, -2], [-2.3, -2.0, -2.4, -2.1]]],
  ["ladderBottom", "down", [[0, 0.1, -1.1, -1], [-0.5, -0.4, -1.7, -1.6], [-1.1, -1, -2.3, -2.2], [-1.9, -0.8, -2.6, -2.5], [-1.7, -1.1, -1.8, -1.2]], false, null, [[0, 0.1, -1.1, -1], [-0.5, -0.4, -1.7, -1.6], [-1.1, -1, -2.3, -2.2], [-1.9, -0.8, -2.6, -2.5], [-2.2, -1.1, -2.3, -2.0]]],
  ["homingPigeon", "down", [[0, 0.1, -3.1, -3], [-1, -0.9, -2.1, -2]], false, null, [[0, 0.1, -3.1, -3], [-0.5, -0.4, -2.6, -2.5]]],
  ["upsideGapTwoCrows", "up", [[0, 2.6, -0.1, 2.5], [3.5, 3.6, 2.9, 3], [3.7, 3.8, 2.7, 2.8]], true, null, [[0, 2.6, -0.1, 2.5], [3.5, 3.6, 2.9, 3], [3.7, 3.8, 2.3, 2.4]]],
  ["concealingBabySwallow", "down", [[0, 0, -1.5, -1.5], [-1.5, -1.5, -3, -3], [-3.3, -2.8, -3.7, -3.6], [-2.7, -2.7, -3.9, -3.9]], true, null, [[0, 0, -1.5, -1.5], [-1.5, -1.5, -3, -3], [-3.3, -2.8, -3.7, -3.6], [-3.0, -3.0, -3.9, -3.9]]],
  ["bullBreakaway", "down", [[0, 0.1, -3.1, -3], [-3.4, -3.3, -3.9, -3.8], [-3.8, -3.7, -4.2, -4.1], [-4.1, -4, -4.5, -4.4], [-5.2, -3.1, -5.3, -3.2]], true, "bearBreakaway", [[0, 0.1, -3.1, -3], [-3.4, -3.3, -3.9, -3.8], [-3.8, -3.7, -4.2, -4.1], [-4.1, -4, -4.5, -4.4], [-5.2, -2.6, -5.3, -2.7]]],
];
// Identical three crows: built as the mirror of "identical soldiers".
const IDENT = seq("down", [[0, 1.6, -0.1, 1.5], [1.5, 3.1, 1.4, 3.0], [3, 4.6, 2.9, 4.5]]);

const covered = new Set();
for (const [id, kind, rows, gaps, mid, miss] of CASES) {
  const opts = { gaps };
  const cs = seq(kind, rows);
  ok(has(cs, id, opts), `${id}: found (${kind}) – got ${ids(cs, opts).join(",") || "none"}`);
  covered.add(id);
  const p = CP.at(cs, cs.length - 1, opts).find(x => x.id === id);
  if (p) ok(p.from === cs.length - rows.length && p.k === rows.length && p.ctx === kind, `${id}: span ${p.from}–${p.i}, context ${p.ctx}`);
  // near miss: one value outside the rule
  ok(!has(seq(kind, miss), id, opts), `${id}: near miss is NOT found`);
  // Long ↔ Short mirror
  if (mid) {
    const m = CP.mirror(cs, 400);
    ok(has(m, mid, opts), `${id}: mirrored → ${mid} – got ${ids(m, opts).join(",") || "none"}`);
    covered.add(mid);
  }
  // gap patterns stay off without real gaps
  if (gaps) ok(!has(cs, id, { gaps: false }), `${id}: off when the market has no gaps (crypto)`);
}
ok(has(CP.mirror(IDENT, 400), "identicalThreeCrows") && has(CP.mirror(IDENT, 400), "threeBlackCrows"), "identicalThreeCrows (and threeBlackCrows) on the mirrored identical soldiers");
covered.add("identicalThreeCrows");
const missing = CP.DEF.map(d => d.id).filter(id => !covered.has(id));
ok(missing.length === 0, "every defined pattern has a positive test: missing " + missing.join(","));

// Context decides the name: same candle, different trend before it.
const hamRow = [[0, 0.55, -3, 0.5]];
ok(has(seq("down", hamRow), "hammer") && !has(seq("down", hamRow), "hangingMan"), "context: after a fall the shape is a hammer");
ok(has(seq("up", hamRow), "hangingMan") && !has(seq("up", hamRow), "hammer"), "context: after a rise the same shape is a hanging man");
ok(!has(seq("side", hamRow), "hammer") && !has(seq("side", hamRow), "hangingMan"), "context: sideways → neither hammer nor hanging man");
const invRow = [[0, 3.5, -0.05, 0.5]];
ok(has(seq("up", invRow), "shootingStar") && !has(seq("up", invRow), "invertedHammer"), "context: inverted shape after a rise = shooting star");
ok(!has(seq("up", CASES.find(c => c[0] === "bullEngulfing")[2]), "bullEngulfing"), "context: bullish engulfing needs a fall before it");
ok(CP.context(prefix("down"), 20, CP.atrSeries(prefix("down"))).dir === "down" && CP.context(prefix("side"), 20, CP.atrSeries(prefix("side"))).dir === "side", "context helper: down / side");

// No look-ahead: scanning everything equals asking each candle with only the past.
const big = [];
let px = 100, seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let k = 0; k < 1000; k++) {
  const o = px, c = o + (rnd() - 0.5) * 4, h = Math.max(o, c) + rnd() * 2, l = Math.min(o, c) - rnd() * 2;
  big.push({ t: k, o, h, l, c, v: 1 }); px = c;
}
const all = CP.scan(big, { gaps: true });
let same = true;
for (let i = 0; i < big.length; i += 37) {
  const a = all.filter(p => p.i === i).map(p => p.id).join(",");
  const b = CP.at(big.slice(0, i + 1), i, { gaps: true }).map(p => p.id).join(",");
  if (a !== b) { same = false; console.log("look-ahead diff at", i, a, "|", b); break; }
}
ok(same, "no look-ahead: scan() = at() on the prefix only, every 37th candle");
ok(all.every(p => p.from <= p.i && p.i - p.from + 1 === p.k), "every pattern ends at its own candle");
ok(all.length > 20, "random walk produces some patterns (" + all.length + ")");

// Speed: all patterns on 1,000 candles < 150 ms.
const t0 = performance.now();
for (let r = 0; r < 3; r++) CP.scan(big, { gaps: true });
const ms = (performance.now() - t0) / 3;
ok(ms < 150, "all candle patterns on 1,000 candles in " + ms.toFixed(1) + " ms (< 150)");


// outcome(): confirmation by close within 3 candles, measured-move target, stop at the other end – Long AND Short
{
  const base = [];
  for (let k = 0; k < 20; k++) base.push({ t: k, o: 100, h: 101, l: 99, c: 100 });
  const pat = { id: "x", dir: "bull", from: 18, i: 19 };        // pattern high 101, low 99, height 2
  const run = rows => base.concat(rows.map((r, k) => ({ t: 20 + k, o: r[0], h: r[1], l: r[2], c: r[3] })));
  let o = CP.outcome(run([[100, 101.5, 99.8, 101.4], [101.4, 103.6, 101, 103.5]]), pat);
  ok(o.confirmedAt === 20 && o.entry === 101.4 && o.target === 103.4 && o.stop === 99 && o.status === "target", "long: close above 101 confirms, target = entry + 2 reached");
  o = CP.outcome(run([[100, 101.5, 99.8, 101.4], [101.4, 101.5, 98.5, 99]]), pat);
  ok(o.status === "stop" && o.exit === 99, "long: low through 99 = stop");
  o = CP.outcome(run([[100, 101.5, 99.8, 101.4], [101, 104, 98, 100]]), pat);
  ok(o.status === "stop", "long: stop and target in one candle counts as stop (conservative)");
  o = CP.outcome(run([[100, 101.2, 99.5, 100.8], [100.8, 101, 99.5, 100.2], [100, 100.9, 99.4, 100]]), pat);
  ok(o.status === "expired" && o.confirmedAt == null, "long: no close beyond the trigger in 3 candles = expired, never confirmed");
  o = CP.outcome(run([[100, 100.5, 98.9, 100]]), pat);
  ok(o.status === "invalid", "long: stop touched before confirmation = invalid");
  const M = CP.mirror(run([[100, 101.5, 99.8, 101.4], [101.4, 103.6, 101, 103.5]]), 300);
  o = CP.outcome(M, { id: "x", dir: "bear", from: 18, i: 19 });
  ok(o.status === "target" && Math.abs(o.entry - 198.6) < 1e-9 && Math.abs(o.target - 196.6) < 1e-9, "short (mirror): close below confirms, target = entry − height");
  ok(CP.outcome(run([]), { id: "doji", dir: null, from: 19, i: 19 }) === null, "neutral patterns have no outcome");
  const st = CP.stats(run([[100, 101.5, 99.8, 101.4], [101.4, 103.6, 101, 103.5]]), [pat], { feePct: 0.1, slipPct: 0.05 });
  ok(st.by.x.found === 1 && st.by.x.target === 1 && st.by.x.small === true && st.by.x.avgR < 2 / 2.4 && st.by.x.avgR > 0.7, "stats: R after costs below the gross 0.83 R, small-sample flag (" + st.by.x.avgR + ")");
}
console.log(`candle_patterns_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
