// v3.7.0: methodology page /learn/smc/ + docs/smc_methodik.md – every rule in 7 languages, parameters = engine defaults,
// an anchor for every "Why?" kind, no signal words. Run: node tests/smc_method_test.mjs
import fs from "node:fs";
import { createRequire } from "node:module";
import { LANGS, UI, CONCEPTS } from "../scripts/smc-method-content.mjs";
const require = createRequire(import.meta.url);
const S = require("../src/smc.js");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL", m); } };
const FORBIDDEN = /\b(bullisch|bärisch|bullish|bearish|kaufen|verkaufen|buy signal|sell signal|garantiert|guaranteed|Trefferquote|hit rate)\b/i;

ok(LANGS.length === 7, "7 languages");
for (const [id, label, lesson, params, T] of CONCEPTS) {
  for (const lg of LANGS) {
    const t = T[lg];
    ok(Array.isArray(t) && t.length === 3 && t.every((x, n) => typeof x === "string" && x.length > (n ? 10 : 2)), `${id} ${lg}: title, rule, conventions`);
    ok(!FORBIDDEN.test(t.join(" ")), `${id} ${lg}: no signal / rating words`);
  }
  ok(params.length >= 1, `${id}: lists its parameters`);
  for (const [k, v] of params) if (k in S.DEFAULTS) ok(String(v).split(" ")[0].replace("%", "") == String(S.DEFAULTS[k]).replace("true", "on").replace("false", "off").split(" ")[0] || String(v).startsWith(String(S.DEFAULTS[k])) ||
    (typeof S.DEFAULTS[k] === "boolean" && String(v).startsWith(S.DEFAULTS[k] ? "on" : "off")) ||
    (/%$/.test(String(v).trim()) && Math.abs(parseFloat(v) / 100 - S.DEFAULTS[k]) < 1e-9 && k !== "eqTolPct"), `${id}: ${k} default shown (${v}) = engine default (${S.DEFAULTS[k]})`);
}
for (const k of Object.keys(UI)) for (const lg of LANGS) ok(UI[k][lg], `UI ${k} ${lg}`);
const ids = new Set(CONCEPTS.map((c) => c[0]));
for (const need of ["swing", "bos", "choch", "disp", "fvg", "ob", "brk", "liq", "eq", "idm", "pd", "rt", "live"]) ok(ids.has(need), `concept ${need} described`);
for (const lg of ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]) {
  const f = new URL(`../${lg}learn/smc/index.html`, import.meta.url);
  ok(fs.existsSync(f), `/${lg}learn/smc/ built`);
  if (!fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, "utf8");
  for (const a of ["fvg", "ob", "brk", "swp", "eqh", "eql", "idm", "pd", "bos", "choch"]) ok(h.indexOf(`id="${a}"`) > 0, `/${lg}learn/smc/ has anchor #${a} for the "Why?" link`);
  ok(/Content-Security-Policy/.test(h), `/${lg}learn/smc/ has a CSP`);
  if (lg === "ar/") ok(/dir="rtl"/.test(h), "ar page is RTL");
}
const md = fs.readFileSync(new URL("../docs/smc_methodik.md", import.meta.url), "utf8");
for (const k of Object.keys(S.DEFAULTS)) ok(md.indexOf("`" + k + "`") > 0, `docs/smc_methodik.md lists ${k}`);
ok(/Lernhilfe – Lesart eines Modells/.test(md), "docs: learning-aid note");
const sm = fs.readFileSync(new URL("../src/sitemap.xml", import.meta.url), "utf8");
ok((sm.match(/learn\/smc\//g) || []).length === 7, "sitemap lists /learn/smc/ in 7 languages");
console.log(`smc_method_test: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
