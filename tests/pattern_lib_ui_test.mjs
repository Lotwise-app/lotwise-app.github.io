// v4.0.0: learning figures of the pattern library – every pattern gets a Long AND a Short picture from real candles
// (or the honest "no real example" note), lines/status come from the same detector, quiz answers are valid, 7 languages.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const G = globalThis;
G.LearnMath = require("../src/learn-math.js");
G.LotwiseChartPatterns = require("../src/chart-patterns.js"); G.LotwiseCandles = require("../src/candle-patterns.js");
G.LotwiseCandleRules = require("../src/candle-rules-i18n.js"); G.LotwisePatI18n = require("../src/pattern-i18n.js");
G.LotwisePatLibI18n = require("../src/learn/pattern-lib-i18n.js"); G.LotwisePatLib = require("../src/learn/pattern-lib-data.js");
const U = require("../src/learn/pattern-lib.js"), CP = G.LotwiseChartPatterns, CA = G.LotwiseCandles, I = G.LotwisePatLibI18n;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];

for (const id of Object.keys(CP.DEF)) {
  const L = U.figure("chart", id, "long", { lang: "de" }), S = U.figure("chart", id, "short", { lang: "de" });
  ok(L && S, `chart ${id}: Long AND Short picture`);
  for (const f of [L, S]) if (f) {
    ok(!/NaN|undefined/.test(f.svg) && f.svg.startsWith("<svg"), `chart ${id}: clean svg`);
    ok(f.pattern && f.pattern.confirmedAt != null && /Binance/.test(f.caption), `chart ${id}: drawn from the detector's own result, source in caption`);
  }
  if (L && S && CP.DEF[id][1] !== "both") ok(L.pattern.dir === "up" || L.pattern.breakDir === "up", `chart ${id}: Long picture shows the upward reading`);
  if (L && S && CP.DEF[id][1] === "both") ok(L.pattern.breakDir === "up" && S.pattern.breakDir === "down", `chart ${id}: break up (Long) and break down (Short)`);
}
let real = 0, none = 0, mirrored = 0;
for (const d of CA.DEF) {
  const L = U.figure("candle", d.id, "long", { lang: "en" }), S = U.figure("candle", d.id, "short", { lang: "en" });
  if (L || S) real++; else none++;
  for (const f of [L, S]) if (f) {
    ok(!/NaN|undefined/.test(f.svg), `candle ${d.id}: clean svg`);
    if (f.pick.mir) { mirrored++; ok(/mirrored/.test(f.caption), `candle ${d.id}: mirrored picture is marked`); }
    // the unmirrored candles of the example are a real detector hit
    const cs = U.decode(f.pick.w, false);
    ok(CA.at(cs.slice(0, f.pick.w.at + 1), f.pick.w.at, { gaps: true }).some(q => q.id === f.pick.id), `candle ${d.id}: example is a detector hit`);
  }
  if (d.dir === "bull" && L) ok(L.pick.id === d.id, `candle ${d.id}: Long picture is the pattern itself`);
  if (d.dir === "bear" && S) ok(S.pick.id === d.id, `candle ${d.id}: Short picture is the pattern itself`);
  const html = U.cardBody("candle", d.id, "de", "10.5");
  ok(html.includes(L || S ? "Binance" : "kein erfundenes Bild"), `candle ${d.id}: card has real picture or the honest note`);
}
ok(real === 47 && none === 17, `candle patterns: ${real} with real pictures, ${none} with the honest note`);
ok(mirrored > 0, `one-sided patterns shown mirrored and marked (${mirrored})`);
// hammer ↔ hanging man: same shape, different place
const hm = U.figure("candle", "hammer", "short", { lang: "en" });
ok(hm && hm.pick.id === "hangingMan", "hammer card: the Short picture is a real hanging man (same shape after a rise)");

// quiz: 2 questions, valid answer index, the right name among the options, all languages
for (const l of LANGS) for (const [kind, ids] of [["chart", Object.keys(CP.DEF)], ["candle", CA.DEF.map(d => d.id)]]) for (const id of ids) {
  const q = U.quiz(kind, id, l);
  ok(q.length === 2 && q.every(x => x.a.length === 3 && x.c >= 0 && x.c < 3 && new Set(x.a).size === 3 && x.a.every(a => typeof a === "string" && a.trim().length > 0)), `${l} ${kind} ${id}: 2 quiz questions with 3 different, non-empty options`);
}
// learning plan: Long AND Short, after-cost R:R, < 1 flagged
const f = U.figure("chart", "doubleBottom", "long", { lang: "en" }), pl = CP.plan(f.pattern, { feePct: 0.1, slipPct: 0.05 });
ok(pl.long && pl.short && typeof pl.long.rrNet === "number", "chart plan: Long and Short reading with R:R after costs");
const cf = U.figure("candle", "bullEngulfing", "long", { lang: "en" }), cpl = U.candlePlan(cf.candles, cf.pick.w);
ok(cpl.long.rr === 1 && cpl.long.rrBelow1 && cpl.short.rrBelow1, "candle plan: measured move = 1 R gross, below 1 after costs and flagged");
// every UI string in every language
for (const l of LANGS) ok(Object.keys(I.T.en).every(k => I.T[l][k] != null), `${l}: all library words`);
// replay link opens Binance replay at the example (before the pattern)
const rh = U.replayHref(f.pick, "10.2");
ok(/from=learn/.test(rh) && /mode=replay/.test(rh) && /at=\d+/.test(rh) && /tf=(1h|4h|1d)/.test(rh), "replay link with market, timeframe and start time");
// no signal / rating words in any text
const FORBID = /\b(bullish|bearish|bullisch|bärisch|buy now|sell now|guarantee|garantiert)\b/i;
for (const l of LANGS) ok(!FORBID.test(JSON.stringify(I.T[l])), `${l}: no signal / rating words`);
console.log(`pattern_lib_ui_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
