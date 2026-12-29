#!/usr/bin/env node
/**
 * Fail if any locale page is missing a translation key present in EN,
 * or if a data-i18n attribute has no value for that locale.
 * Also: comma/dot input parse parity; glossary has source URLs.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const LANGS = ["de", "tr", "ar", "es", "ru", "pt"];
const PAGES = [
  "index.html",
  path.join("calculator", "index.html"),
  path.join("trade", "index.html"),
  path.join("journal", "index.html"),
  path.join("markets", "index.html"),
  path.join("learn", "index.html"),
  path.join("news", "index.html"),
  path.join("kontakt", "index.html"),
  path.join("datenschutz", "index.html"),
  path.join("pro", "index.html"),
  path.join("about", "index.html"),
  path.join("faq", "index.html"),
  path.join("storage", "index.html"),
  path.join("legal", "index.html"),
];

let failed = 0;
function check(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    failed += 1;
  }
}

function extractT(html) {
  const start = html.search(/const T\s*=\s*\{/);
  if (start < 0) return null;
  const braceAt = html.indexOf("{", start);
  let depth = 0;
  let i = braceAt;
  for (; i < html.length; i++) {
    const c = html[i];
    if (c === '"' || c === "'" || c === "`") {
      const q = c;
      i += 1;
      while (i < html.length) {
        if (html[i] === "\\") {
          i += 2;
          continue;
        }
        if (html[i] === q) break;
        i += 1;
      }
      continue;
    }
    if (c === "{") depth += 1;
    else if (c === "}") {
      depth -= 1;
      if (depth === 0) {
        const block = html.slice(braceAt, i + 1);
        return vm.runInNewContext("(" + block + ")", Object.create(null), { timeout: 10000 });
      }
    }
  }
  return null;
}

function leafKeys(obj, prefix = "") {
  const out = [];
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? prefix + "." + k : k;
    if (v && typeof v === "object" && !Array.isArray(v)) out.push(...leafKeys(v, p));
    else out.push(p);
  }
  return out;
}

function hasPath(obj, dotted) {
  const parts = dotted.split(".");
  let cur = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== "object" || !(p in cur)) return false;
    cur = cur[p];
  }
  return cur !== undefined && cur !== null && cur !== "";
}

for (const rel of PAGES) {
  const html = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const T = extractT(html);
  // v3.7.0: /trade/ merges the order-type texts from orders-i18n.js into T at load (same as in the browser)
  if (T && /src="\/trade\/orders-i18n\.js[?"]/.test(html)) createRequire(import.meta.url)(path.join(ROOT, "src", "trade", "orders-i18n.js")).merge(T);
  if (T && /src="\/trade\/risk-i18n\.js[?"]/.test(html)) createRequire(import.meta.url)(path.join(ROOT, "src", "trade", "risk-i18n.js")).merge(T);
  if (T && /src="\/trade\/targets-i18n\.js[?"]/.test(html)) createRequire(import.meta.url)(path.join(ROOT, "src", "trade", "targets-i18n.js")).merge(T);
  check(!!T && T.en, `${rel}: T.en missing`);
  if (!T || !T.en) continue;
  const enKeys = leafKeys(T.en);
  for (const lang of LANGS) {
    check(!!T[lang], `${rel}: T.${lang} missing`);
    if (!T[lang]) continue;
    for (const k of enKeys) {
      check(hasPath(T[lang], k), `${rel}: T.${lang} missing key ${k}`);
    }
    const i18nKeys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
    for (const k of i18nKeys) {
      // nested keys not used in data-i18n
      check(T[lang][k] != null && T[lang][k] !== "", `${rel}: data-i18n="${k}" empty for ${lang}`);
    }
  }
  // built locale mirrors
  for (const lang of LANGS) {
    const built = path.join(ROOT, lang, rel);
    check(fs.existsSync(built), `built missing ${lang}/${rel}`);
    if (!fs.existsSync(built)) continue;
    const bhtml = fs.readFileSync(built, "utf8");
    const i18nKeys = [...bhtml.matchAll(/data-i18n="([^"]+)"/g)].map((m) => m[1]);
    for (const k of i18nKeys) {
      // After localize, text is inlined; still require T in source had the key (checked above).
      // Ensure no leftover obvious English-only placeholders for nav on non-en when DE was translated historically.
      check(!/data-i18n="[^"]+">\s*TODO\s*</.test(bhtml), `${lang}/${rel}: TODO placeholder`);
    }
    if (lang === "ar") {
      check(/dir="rtl"/.test(bhtml), `ar/${rel}: dir=rtl`);
      check(/lang="ar"/.test(bhtml), `ar/${rel}: lang=ar`);
    }
    if (lang === "pt") check(/lang="pt-BR"/.test(bhtml), `pt/${rel}: lang=pt-BR`);
  }
}

// Comma/dot input parity (calc fromInputNum semantics)
function fromInputNum(raw) {
  return String(raw == null ? "" : raw).trim().replace(/,/g, ".");
}
check(fromInputNum("1,5") === fromInputNum("1.5"), "comma/dot parse equal");
check(Number(fromInputNum("12.34")) === Number(fromInputNum("12,34")), "comma/dot numeric equal");

// Glossary source URLs
const gloss = fs.readFileSync(path.join(ROOT, "glossary.js"), "utf8");
const gctx = {};
vm.runInNewContext(gloss, gctx);
const G = gctx.LOTWISE_GLOSSARY;
check(!!G, "glossary present");
if (G) {
  for (const [term, row] of Object.entries(G)) {
    check(Array.isArray(row.sources) && row.sources.length > 0, `glossary ${term}: sources`);
    for (const s of row.sources || []) {
      check(/^https:\/\//.test(s.url || ""), `glossary ${term}: source url`);
    }
  }
}

console.log(failed === 0 ? "0 failed" : `${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
