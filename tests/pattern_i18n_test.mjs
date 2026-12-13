// v4.0.0: every chart and candle pattern has a name (and chart patterns a rule sentence) in all 7 languages,
// names are unique per language, no signal or rating words ("bullish/bearish" are replaced by up / down).
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
globalThis.LotwiseCandles = require("../src/candle-patterns.js");
globalThis.LotwiseCandleRules = require("../src/candle-rules-i18n.js");
const R = globalThis.LotwiseCandleRules;
const I = require("../src/pattern-i18n.js"), CP = require("../src/chart-patterns.js"), CA = require("../src/candle-patterns.js");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const FORBID = /\b(bullish|bearish|bullisch|bärisch|bullische|bärische|kaufen|verkaufen|buy now|sell now|signal|garant|guarantee|Trefferquote|hit rate)\b|alcista|bajista|бычь|медвеж/i;
for (const l of I.LANGS) {
  const cn = Object.keys(CP.DEF).map(id => I.chartName(id, l)), kn = CA.DEF.map(d => I.candleName(d.id, l));
  ok(Object.keys(CP.DEF).every(id => I.CHART[id] && I.CHART[id][0][l] && I.CHART[id][1][l]), `${l}: name + rule for all ${cn.length} chart patterns`);
  ok(CA.DEF.every(d => I.CANDLE[d.id] && I.CANDLE[d.id][l]), `${l}: name for all ${kn.length} candle patterns`);
  ok(new Set(cn).size === cn.length, `${l}: chart pattern names unique`);
  ok(new Set(kn).size === kn.length, `${l}: candle pattern names unique (${kn.length - new Set(kn).size} duplicates)`);
  const all = cn.concat(kn, Object.keys(CP.DEF).map(id => I.chartRule(id, l))).join(" | ");
  ok(!FORBID.test(all), `${l}: no signal / rating words (${(all.match(FORBID) || [])[0]})`);
}

// candle rule texts: every pattern, every language, the same numbers as English (and as the detector), right context sentence
const nums = s => (s.match(/\d+(?:[.,]\d+)?/g) || []).map(x => x.replace(",", ".")).filter((x, i, a) => a.indexOf(x) === i).sort().join(" ");
for (const d of CA.DEF) {
  const en = I.candleRule(d.id, "en");
  ok(en && en.startsWith(R.CTX[d.ctx].en), `${d.id}: rule starts with its context (${d.ctx})`);
  for (const l of I.LANGS) {
    const t = I.candleRule(d.id, l);
    ok(t && t.length > 40, `${d.id} ${l}: rule text`);
    const body = t.replace(R.END[l], "");
    ok(!FORBID.test(body), `${d.id} ${l}: no signal / rating words (${(body.match(FORBID) || [])[0]})`);
    ok(t.endsWith(R.END[l]), `${d.id} ${l}: ends with "a model's reading – not a signal"`);
    if (l !== "en") ok(nums(t) === nums(en), `${d.id} ${l}: same numbers as en (${nums(t)} vs ${nums(en)})`);
  }
}
ok(Object.keys(R.MAP).length === CA.DEF.length && CA.DEF.every(d => R.MAP[d.id]), "rule map covers exactly the detector table");
// thresholds quoted in the text are the detector's: context 1 ATR over 10 candles
ok(CA.CTX_ATR === 1 && CA.CTX_LEN === 10, "context numbers in the text = detector constants");
ok(Object.keys(I.CANDLE).length === CA.DEF.length && Object.keys(I.CHART).length === Object.keys(CP.DEF).length, "no extra entries");
console.log(`pattern_i18n_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
