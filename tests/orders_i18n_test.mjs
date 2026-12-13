// v3.7.0: the order-type texts exist in all 7 languages with the same keys and placeholders, and use no signal words.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const X = require("../src/trade/orders-i18n.js").TEXT;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL " + m); } };
const langs = ["en", "de", "tr", "ar", "es", "ru", "pt"];
const keys = o => Object.keys(o).filter(k => k !== "err").sort().join(",");
const vars = s => (String(s).match(/\{[a-z]+\}/g) || []).sort().join(",");
for (const l of langs) {
  ok(!!X[l], `${l}: present`);
  ok(keys(X[l]) === keys(X.en), `${l}: same keys as en`);
  ok(Object.keys(X[l].err).sort().join() === Object.keys(X.en.err).sort().join(), `${l}: same error codes`);
  for (const k of Object.keys(X.en)) if (k !== "err") ok(vars(X[l][k]) === vars(X.en[k]), `${l}.${k}: same placeholders`);
  const all = JSON.stringify(X[l]).toLowerCase();
  ok(!/bullish|bearish|bullisch|bärisch|kaufsignal|verkaufssignal|garant/.test(all), `${l}: no signal words`);
}
const T = { en: {}, de: { oStop: "keep" } };
require("../src/trade/orders-i18n.js").merge(T);
ok(T.de.oStop === "keep" && T.en.oStop === "Stop" && T.en.err.STOP_LONG, "merge adds keys and never overwrites existing ones");
console.log(`orders_i18n_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
