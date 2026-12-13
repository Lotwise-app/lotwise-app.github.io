// v4.0.0: every chart and candle pattern has a name (and chart patterns a rule sentence) in all 7 languages,
// names are unique per language, no signal or rating words ("bullish/bearish" are replaced by up / down).
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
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
ok(Object.keys(I.CANDLE).length === CA.DEF.length && Object.keys(I.CHART).length === Object.keys(CP.DEF).length, "no extra entries");
console.log(`pattern_i18n_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
