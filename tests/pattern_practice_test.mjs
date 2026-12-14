// v4.0.0: pattern cheat sheet + practice modes ("Recognise patterns", "50 patterns").
// Pool = real, not mirrored library examples; answers graded against the rule card (name + reading); 7 languages.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const G = globalThis;
G.LearnMath = require("../src/learn-math.js");
G.LotwiseChartPatterns = require("../src/chart-patterns.js"); G.LotwiseCandles = require("../src/candle-patterns.js");
G.LotwiseCandleRules = require("../src/candle-rules-i18n.js"); G.LotwisePatI18n = require("../src/pattern-i18n.js");
G.LotwisePatLibI18n = require("../src/learn/pattern-lib-i18n.js"); G.LotwisePatLib = require("../src/learn/pattern-lib-data.js");
G.LotwisePatLibUI = require("../src/learn/pattern-lib.js");
const P = require("../src/learn/pattern-practice.js"), CP = G.LotwiseChartPatterns, CA = G.LotwiseCandles, U = G.LotwisePatLibUI;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];

const pool = P.pool();
ok(pool.length >= P.ROUND, `pool has at least ${P.ROUND} real examples (got ${pool.length})`);
ok(pool.some(x => x.kind === "chart") && pool.some(x => x.kind === "candle"), "pool mixes chart and candle patterns");
ok(pool.some(x => x.read === "long") && pool.some(x => x.read === "short") && pool.some(x => x.read === "none"), "pool has Long, Short and no-direction readings");
const seen = new Set();
for (const it of pool) {
  const f = U.figure(it.kind, it.id, it.side, { lang: "en" });
  ok(f && !f.pick.mir && f.pick.id === it.id, `${it.kind} ${it.id}: real candles, not mirrored, exact pattern`);
  ok(!seen.has(f.pick.w), `${it.kind} ${it.id} ${it.side}: each example only once`); seen.add(f.pick.w);
  // the reading follows the rule card / the detector's own result
  if (it.kind === "candle") {
    const d = CA.BY_ID[it.id].dir;
    ok(it.read === (d === "bull" ? "long" : d === "bear" ? "short" : "none"), `candle ${it.id}: reading from its rule (${d})`);
  } else {
    const bd = f.pattern.breakDir || f.pattern.dir;
    ok(it.read === (bd === "up" ? "long" : "short"), `chart ${it.id}: reading = break direction of the detected pattern`);
  }
  for (const l of ["en", "de", "ar"]) {
    const o = P.nameOptions(it, l);
    ok(o.length === 3 && o.includes(it.id) && new Set(o).size === 3, `${l} ${it.id}: 3 different name options incl. the right one`);
  }
}
// grading
const it0 = pool[0];
ok(P.grade(it0, it0.id, it0.read).points === 2, "right name + right reading = 2 points");
ok(P.grade(it0, "x", it0.read).points === 1 && P.grade(it0, it0.id, "zzz").points === 1, "one wrong part = 1 point");
ok(P.grade(it0, "x", "zzz").points === 0, "both wrong = 0 points");
// examples: hammer = Long reading, hanging man = Short reading, doji = no direction
ok(P.reading("candle", "hammer") === "long" && P.reading("candle", "hangingMan") === "short" && P.reading("candle", "doji") === "none", "hammer Long, hanging man Short, doji no direction");
// cheat sheet: every detector pattern exactly once, own reading side
const items = P.sheetItems();
ok(items.length === Object.keys(CP.DEF).length + CA.DEF.length, "cheat sheet lists every chart and candle pattern");
ok(P.ownSide("chart", "headShoulders") === "short" && P.ownSide("chart", "doubleBottom") === "long" && P.ownSide("candle", "shootingStar") === "short", "sheet picture shows the pattern's own reading");
for (const l of LANGS) {
  const h = P.sheetHtml(l);
  ok((h.match(/class="ps-item"/g) || []).length === items.length, `${l}: sheet renders all ${items.length} patterns`);
  ok(!/NaN|undefined/.test(h), `${l}: sheet has no NaN/undefined`);
  ok(Object.keys(P.TX.en).every(k => typeof P.TX[l][k] === "string" && P.TX[l][k].length > 0), `${l}: all practice texts translated`);
}
const FORBID = /\b(bullish|bearish|bullisch|bärisch|buy now|sell now|guarantee|garantiert)\b/i;
for (const l of LANGS) ok(!FORBID.test(JSON.stringify(P.TX[l])), `${l}: no signal / rating words`);
ok(/not a signal/.test(P.TX.en.src) && /kein Signal/.test(P.TX.de.src), "source + 'not a signal' note");
// a full round of 50 never repeats an example
const round = P.shuffle(pool).slice(0, P.ROUND);
ok(new Set(round.map(x => x.kind + x.id + x.side)).size === P.ROUND, "a round of 50 has 50 different examples");

console.log(`pattern_practice_test: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
