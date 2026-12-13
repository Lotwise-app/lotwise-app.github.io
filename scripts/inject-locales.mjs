#!/usr/bin/env node
/**
 * Merge src/i18n/*.json into page T dictionaries and help-data.js.
 * Run before npm run build (from build.mjs).
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
const I18N = path.join(SRC, "i18n");
const LANGS = ["ar", "es", "ru", "pt"];

/** Keys from common.json that belong on every page (not markets-only). */
const SHARED_COMMON = new Set([
  "navCalc", "navTrade", "navJournal", "navLearn", "navMarkets", "navContact", "navPrivacy", "navTeacher",
  "free", "bug", "changes", "reportTranslation",
  "langSuggest", "langKeep", "langSwitch",
  "safetyNoSignals", "safetyVirtual", "safetyNoOrders",
  "install", "later", "banner", "update", "iosTitle", "iosBody", "close",
  "ask", "askShort", "helpTitle", "placeholder", "send", "empty", "refuse",
  "langAria", "navNews", "navPro"
]);

/** Markets page keys from common.json (plus shared). */
const MARKETS_EXTRA = new Set([
  "brokersCta", "title", "lead", "disclaimer", "loading", "loadFail", "sinceUtc", "dataFrom",
  "prevDay", "thisWeek", "thisMonth", "sessions", "sess_asia", "sess_london", "sess_newyork",
  "sessAsia", "sessLondon", "sessNewYork", "yourTime",
  "liveSession", "funding", "nextFunding", "openCalc",
  "lblHigh", "lblLow", "lblClose", "lblCurrent",
  "linePrevH", "linePrevL", "lineWeekH", "lineWeekL",
  "calTitle", "calDisclaimer", "nextEvent", "today", "thisWeekCal",
  "noneToday", "noneWeek", "now",
  "metalGold", "metalSilver", "imp_high", "imp_medium", "cd_d", "cd_h", "cd_m", "langAria",
  "newsDisclaimer", "newsStale", "headlines", "moreNews", "justNow", "minsAgo", "hoursAgo", "daysAgo", "navNews", "navPro",
  "corrTitle", "corrExplain", "corr30", "corr90", "corrStrong", "corrMedium", "corrWeak",
  "beta30", "betaMoved", "betaStronger", "betaSimilar", "betaWeaker", "onBtcUp", "onBtcDown", "scatterCaption", "barsCaption",
  "yourTime", "noGoldNews", "noCryptoNews"
]);

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(I18N, name), "utf8"));
}

function pick(obj, keys) {
  const out = {};
  for (const k of keys) if (obj && obj[k] != null) out[k] = obj[k];
  return out;
}

function extractT(html) {
  const start = html.search(/const T\s*=\s*\{/);
  if (start < 0) throw new Error("No T dictionary");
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
        const end = i + 1 + (html[i + 1] === ";" ? 1 : 0);
        const block = html.slice(braceAt, i + 1);
        return {
          start,
          end,
          block,
          T: vm.runInNewContext("(" + block + ")"),
        };
      }
    }
  }
  throw new Error("Unclosed T dictionary");
}

function replaceT(html, T) {
  const { start, end } = extractT(html);
  return html.slice(0, start) + "const T = " + serializeT(T) + ";" + html.slice(end);
}

function serializeT(T) {
  return JSON.stringify(T, null, 2)
    .replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g, "$1:");
}

const FOOTER_SHARED = {
  en: { reportTranslation: "Report a translation issue" },
  de: { reportTranslation: "Übersetzungsfehler melden" },
  tr: { reportTranslation: "Çeviri hatası bildir" },
};

function ensureFooterKeys(T) {
  for (const lang of Object.keys(FOOTER_SHARED)) {
    if (!T[lang]) continue;
    Object.assign(T[lang], FOOTER_SHARED[lang]);
  }
}

function mergePage(rel, jsonName, common) {
  const file = path.join(SRC, rel);
  let html = fs.readFileSync(file, "utf8");
  const { T } = extractT(html);
  const pack = readJson(jsonName);
  ensureFooterKeys(T);
  for (const lang of LANGS) {
    const shared = pick(common[lang] || {}, SHARED_COMMON);
    T[lang] = Object.assign({}, T.en, shared, pack[lang] || {});
  }
  if (!T.de || !T.tr) throw new Error(rel + " missing de/tr");
  fs.writeFileSync(file, replaceT(html, T));
  console.log("merged", rel, "→", Object.keys(T).join(","));
}

function mergeMarkets(common) {
  const file = path.join(SRC, "markets", "index.html");
  let html = fs.readFileSync(file, "utf8");
  const { T } = extractT(html);
  ensureFooterKeys(T);
  for (const lang of LANGS) {
    const shared = pick(common[lang] || {}, SHARED_COMMON);
    const markets = pick(common[lang] || {}, MARKETS_EXTRA);
    T[lang] = Object.assign({}, T.en, shared, markets);
  }
  fs.writeFileSync(file, replaceT(html, T));
  console.log("merged markets/index.html");
}

function kwFromText(q) {
  return String(q || "")
    .toLowerCase()
    .split(/[^\p{L}\p{N}%:+.\-]+/u)
    .filter((w) => w.length > 1)
    .slice(0, 10);
}

function mergeHelp(extra) {
  const file = path.join(SRC, "help-data.js");
  const code = fs.readFileSync(file, "utf8");
  const ctx = {};
  vm.runInNewContext(code, ctx);
  const data = ctx.LOTWISE_HELP_DATA;
  for (const e of data) {
    const x = extra[e.id];
    if (!x) continue;
    for (const lang of LANGS) {
      if (x[lang]?.q) e.q[lang] = x[lang].q;
      if (x[lang]?.a) e.a[lang] = x[lang].a;
      if (!e.keywords[lang]) e.keywords[lang] = kwFromText(e.q[lang] || e.q.en);
      if (e.link && e.link.label) {
        if (!e.link.label[lang]) e.link.label[lang] = e.link.label.en;
      }
    }
  }
  const out =
    "/**\n * Offline help knowledge base (EN/DE/TR/AR/ES/RU/PT). No network, no AI.\n" +
    " * Each entry: id, q/a per language, keywords, link href+label, related ids.\n */\n" +
    "var LOTWISE_HELP_DATA = " +
    JSON.stringify(data, null, 2) +
    ";\n";
  fs.writeFileSync(file, out);
  console.log("merged help-data.js entries", data.length);
}

function mergeLearn(common) {
  // v1.8+ Learn shells keep chrome T only; chapter copy lives in course-data.js.
  const files = [path.join("learn", "index.html")];
  for (let n = 1; n <= 9; n++) files.push(path.join("learn", String(n), "index.html"));
  const allLangs = ["en", "de", "tr", "ar", "es", "ru", "pt"];
  for (const rel of files) {
    const file = path.join(SRC, rel);
    if (!fs.existsSync(file)) {
      console.log("skip", rel, "(missing)");
      continue;
    }
    let html = fs.readFileSync(file, "utf8");
    const { T } = extractT(html);
    ensureFooterKeys(T);
    for (const lang of allLangs) {
      const shared = pick(common[lang] || {}, SHARED_COMMON);
      T[lang] = Object.assign({}, T.en || {}, T[lang] || {}, shared);
    }
    if (!T.de || !T.tr) throw new Error(rel + " missing de/tr after merge");
    fs.writeFileSync(file, replaceT(html, T));
    console.log("merged", rel, "→", Object.keys(T).join(","));
  }
}

const common = readJson("common.json");
const helpExtra = readJson("help-extra.json");
mergePage(path.join("calculator", "index.html"), "calc.json", common);
mergePage(path.join("trade", "index.html"), "trade.json", common);
mergePage(path.join("journal", "index.html"), "journal.json", common);
mergePage(path.join("kontakt", "index.html"), "kontakt.json", common);
mergePage(path.join("datenschutz", "index.html"), "datenschutz.json", common);
mergePage(path.join("teacher", "index.html"), "teacher.json", common);
mergeMarkets(common);
mergeLearn(common);
mergeHelp(helpExtra);
console.log("inject-locales done");
