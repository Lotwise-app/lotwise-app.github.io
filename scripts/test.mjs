#!/usr/bin/env node
/**
 * Lotwise test suite:
 *  1. npm run build
 *  2. paper engine unit tests (must report "0 failed")
 *  3. no ?? / ?. left as JS syntax in built output
 *  4. build is deterministic (second build → identical files)
 *  Includes tests/currency_test.js (own-currency conversion, v1.10.0) and tests/knowledge_test.mjs (v3.3.0 lessons).
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

const BUILT = [
  "index.html",
  path.join("calculator", "index.html"),
  "lotwise-nav.js",
  "lotwise-state.js",
  "engine.js",
  "paper.js",
  "journal.js",
  "lotwise-currency.js",
  "markets.js",
  path.join("trade", "index.html"),
  path.join("journal", "index.html"),
  path.join("pro", "index.html"),
  path.join("pro", "pro-app.js"),
  path.join("pro", "pro-extra.js"),
  "pro-i18n.js",
  "pro-math.js",
  "pro-data.js",
  "pro-charts.js",
  "pro-calc.js",
  "pro-calc-ui.js",
  "pro-journal.js",
  path.join("journal", "pro-journal-ui.js"),
  path.join("trade", "chart-tools.js"),
  path.join("trade", "draw-core.js"),
  path.join("trade", "draw-i18n.js"),
  "lotwise-guide.js",
  "lotwise-guide-core.js",
  "lotwise-guide-i18n.js",
  "search-data.js",
  "markets.js",
  "knowledge-calc.js",
  "knowledge-app.js",
  "knowledge-terms.js",
  "lotwise-terms.js",
  path.join("trade", "sd-exercise.js"),
  path.join("trade", "sd-overlay.js"),
  path.join("trade", "chart-read-i18n.js"),
  path.join("trade", "orders-i18n.js"),
  path.join("trade", "risk-i18n.js"),
  path.join("trade", "targets-i18n.js"),
  "risk-coach.js",
  path.join("trade", "chart-read-ui.js"),
  "chart-read.js",
  "chart-clean.js",
  "trade-card.js",
  "lotwise-stats.js",
  "smc.js",
  "orderflow.js",
  "orderflow-feeds.js",
  path.join("trade", "orderflow-i18n.js"),
  path.join("trade", "orderflow-ui.js"),
  "candle-patterns.js",
  "chart-patterns.js",
  "daytrade.js",
  "candle-rules-i18n.js",
  "pattern-i18n.js",
  path.join("learn", "pattern-lib-i18n.js"),
  path.join("learn", "pattern-lessons.js"),
  path.join("learn", "pattern-lib.js"),
  path.join("learn", "pattern-lib-data.js"),
  path.join("learn", "10", "index.html"),
  path.join("learn", "pattern-practice.js"),
  path.join("learn", "examples-core.js"),
  path.join("learn", "examples-ui.js"),
  "symbols-core.js",
  "symbols-ui.js",
  "symbols-page.js",
  "symbols-journal.js",
  path.join("learn", "patterns", "index.html"),
  path.join("trade", "patterns-i18n.js"),
  path.join("trade", "patterns-ui.js"),
  path.join("trade", "chart-clean-i18n.js"),
  path.join("trade", "chart-clean-ui.js"),
  path.join("knowledge", "index.html"),
  path.join("knowledge", "supply-demand-zones", "index.html"),
  path.join("ar", "knowledge", "supply-demand-zones", "index.html"),
];

function fail(msg) {
  console.error("FAIL:", msg);
  process.exit(1);
}

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    ...opts,
  });
  if (r.status !== 0) {
    process.stdout.write(r.stdout || "");
    process.stderr.write(r.stderr || "");
    fail(`${cmd} ${args.join(" ")} exited ${r.status}`);
  }
  return r;
}

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function hashFile(p) {
  return crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
}

function snapshotBuilt() {
  const map = {};
  for (const rel of walk(SRC).map((f) => path.relative(SRC, f))) {
    // google verification is never built; everything else from src lands at root
    if (/^google[0-9a-f]+\.html$/i.test(path.basename(rel))) continue;
    const out = path.join(ROOT, rel);
    if (!fs.existsSync(out)) fail(`built file missing: ${rel}`);
    map[rel] = hashFile(out);
  }
  // Locale mirrors are generated at build time (not authored under src/)
  for (const lang of ["de", "tr", "ar", "es", "ru", "pt"]) {
    const subs = [
      "index.html",
      path.join("calculator", "index.html"),
      path.join("trade", "index.html"),
      path.join("journal", "index.html"),
      path.join("learn", "index.html"),
      path.join("learn", "1", "index.html"),
      path.join("learn", "2", "index.html"),
      path.join("learn", "3", "index.html"),
      path.join("learn", "4", "index.html"),
      path.join("learn", "5", "index.html"),
      path.join("learn", "6", "index.html"),
      path.join("learn", "7", "index.html"),
      path.join("markets", "index.html"),
      path.join("news", "index.html"),
      path.join("kontakt", "index.html"),
      path.join("datenschutz", "index.html"),
      path.join("pro", "index.html"),
      path.join("brokers", "index.html"),
      path.join("about", "index.html"),
      path.join("faq", "index.html"),
      path.join("storage", "index.html"),
      path.join("legal", "index.html"),
      path.join("knowledge", "index.html"),
      path.join("knowledge", "supply-demand-zones", "index.html"),
      path.join("knowledge", "pip-tick", "index.html"),
    ];
    for (const sub of subs) {
      const rel = path.join(lang, sub);
      const out = path.join(ROOT, rel);
      if (!fs.existsSync(out)) fail(`built locale missing: ${rel}`);
      map[rel] = hashFile(out);
    }
  }
  return map;
}

function jsChunksFromBuilt() {
  const chunks = [];
  for (const rel of BUILT) {
    const full = path.join(ROOT, rel);
    const text = fs.readFileSync(full, "utf8");
    if (rel.endsWith(".js")) {
      chunks.push({ file: rel, code: text });
    } else {
      const re = /<script>([\s\S]*?)<\/script>/g;
      let m;
      let i = 0;
      while ((m = re.exec(text))) {
        i += 1;
        chunks.push({ file: `${rel}#script${i}`, code: m[1] });
      }
    }
  }
  return chunks;
}

function checkNoModernSyntax() {
  // Nullish coalescing / optional chaining as operators (not in strings is hard;
  // after safari11 transform these tokens must not remain in emitted JS at all).
  const bad = [];
  for (const { file, code } of jsChunksFromBuilt()) {
    if (code.includes("??")) bad.push(`${file}: contains ??`);
    if (/\?\./.test(code)) bad.push(`${file}: contains ?.`);
  }
  if (bad.length) fail("modern JS syntax still present:\n  " + bad.join("\n  "));
  console.log("OK: no ?? or ?. in built JavaScript");
}

function checkCacheBust() {
  const htmlFiles = [
    "index.html",
    path.join("calculator", "index.html"),
    path.join("de", "calculator", "index.html"),
    path.join("trade", "index.html"),
    path.join("journal", "index.html"),
    path.join("de", "index.html"),
    path.join("de", "trade", "index.html"),
    path.join("tr", "journal", "index.html"),
  ];
  for (const rel of htmlFiles) {
    const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
    const re = /<script\b[^>]*\bsrc\s*=\s*(["'])([^"']+)\1/gi;
    let m;
    let found = 0;
    while ((m = re.exec(text))) {
      const src = m[2];
      if (/^(https?:)?\/\//i.test(src) || src.startsWith("data:")) continue;
      if (!/\.js(\?|$)/i.test(src)) continue;
      found += 1;
      if (!/\?v=[0-9a-f]{8,}/i.test(src)) {
        fail(`${rel}: local script missing content-hash ?v=: ${src}`);
      }
    }
    if (found === 0) fail(`${rel}: expected local <script src="…js?v=…"> tags`);
    const css = text.match(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi) || [];
    css.forEach((tag) => {
      const href = (tag.match(/href=["']([^"']+)["']/i) || [])[1] || "";
      if (/^(https?:)?\/\//i.test(href)) fail(`${rel}: remote stylesheet ${href}`);
      else if (!/\.css\?v=[0-9a-f]{8,}$/i.test(href)) fail(`${rel}: local stylesheet missing ?v=: ${href}`);
    });
    if (!/lotwise-theme\.css\?v=/.test(text)) fail(`${rel}: lotwise-theme.css missing`);
  }
  console.log("OK: built HTML local scripts and stylesheets have ?v= cache-busting");
}

function checkLocalePages() {
  const need = [
    path.join("calculator", "index.html"),
    path.join("de", "calculator", "index.html"),
    path.join("ar", "calculator", "index.html"),
    path.join("markets", "index.html"),
    path.join("learn", "index.html"),
    path.join("de", "learn", "index.html"),
    path.join("ar", "learn", "index.html"),
    path.join("de", "markets", "index.html"),
    path.join("tr", "markets", "index.html"),
    path.join("ar", "markets", "index.html"),
    path.join("ar", "news", "index.html"),
    path.join("de", "news", "index.html"),
    path.join("es", "index.html"),
    path.join("ru", "trade", "index.html"),
    path.join("pt", "journal", "index.html"),
    path.join("de", "index.html"),
    path.join("tr", "trade", "index.html"),
    path.join("de", "journal", "index.html"),
    path.join("kontakt", "index.html"),
    path.join("datenschutz", "index.html"),
    path.join("de", "kontakt", "index.html"),
    path.join("tr", "datenschutz", "index.html"),
    path.join("ar", "datenschutz", "index.html"),
    path.join("pt", "kontakt", "index.html"),
    path.join("pro", "index.html"),
    path.join("de", "pro", "index.html"),
    path.join("ar", "pro", "index.html"),
    path.join("pt", "pro", "index.html"),
    path.join("brokers", "index.html"),
    path.join("de", "brokers", "index.html"),
    path.join("ar", "brokers", "index.html"),
    path.join("tr", "brokers", "index.html"),
    path.join("about", "index.html"),
    path.join("de", "about", "index.html"),
    path.join("ar", "about", "index.html"),
    path.join("pt", "about", "index.html"),
    path.join("faq", "index.html"),
    path.join("de", "faq", "index.html"),
    path.join("ar", "faq", "index.html"),
    path.join("pt", "faq", "index.html"),
    path.join("storage", "index.html"),
    path.join("de", "storage", "index.html"),
    path.join("ar", "storage", "index.html"),
    path.join("pt", "storage", "index.html"),
    path.join("legal", "index.html"),
    path.join("de", "legal", "index.html"),
    path.join("ar", "legal", "index.html"),
    path.join("pt", "legal", "index.html"),
  ];
  for (const rel of need) {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) fail(`locale/legal page missing: ${rel}`);
    const text = fs.readFileSync(full, "utf8");
    if (!/hreflang="x-default"/.test(text)) fail(`${rel}: missing hreflang x-default`);
    if (!/hreflang="pt-BR"/.test(text)) fail(`${rel}: missing hreflang pt-BR`);
    if (!/hreflang="ar"/.test(text)) fail(`${rel}: missing hreflang ar`);
  }
  const de = fs.readFileSync(path.join(ROOT, "de", "index.html"), "utf8");
  if (!/lang="de"/.test(de)) fail("de/index.html: html lang not de");
  if (!/Risikomanagement|Positionsgröße|Hebel/.test(de)) fail("de/index.html: expected German body text");
  if (!/Trading lernen\. Ohne echtes Geld zu riskieren\./.test(de)) fail("de/index.html: expected new homepage hero");
  const deCalc = fs.readFileSync(path.join(ROOT, "de", "calculator", "index.html"), "utf8");
  if (!/Hebel/.test(deCalc) || !/id="fields"/.test(deCalc)) fail("de/calculator/index.html: expected German calculator");
  const ar = fs.readFileSync(path.join(ROOT, "ar", "index.html"), "utf8");
  if (!/lang="ar"/.test(ar) || !/dir="rtl"/.test(ar)) fail("ar/index.html: expected lang=ar dir=rtl");
  const pt = fs.readFileSync(path.join(ROOT, "pt", "index.html"), "utf8");
  if (!/lang="pt-BR"/.test(pt)) fail("pt/index.html: expected lang=pt-BR");
  console.log("OK: locale and legal pages present with hreflang");
}

function checkI18nKeys() {
  const unit = run(process.execPath, [path.join("tests", "i18n_test.js")]);
  process.stdout.write(unit.stdout);
  if (unit.stderr) process.stderr.write(unit.stderr);
  if (!/\b0 failed\b/.test(unit.stdout)) fail('i18n_test.js did not report "0 failed"');
  console.log('OK: i18n_test.js reported "0 failed"');
}

// --- 1. build ---
console.log("→ build");
run(process.execPath, [path.join("scripts", "build.mjs")]);

const first = snapshotBuilt();

// --- 2. paper engine tests ---
console.log("→ paper_engine_test.js");
const unit = run(process.execPath, [path.join("tests", "paper_engine_test.js"), "."]);
process.stdout.write(unit.stdout);
if (unit.stderr) process.stderr.write(unit.stderr);
if (!/\b0 failed\b/.test(unit.stdout)) fail('paper_engine_test.js did not report "0 failed"');
console.log('OK: paper_engine_test.js reported "0 failed"');
console.log("→ paper_orders_test.js");
const orders = run(process.execPath, [path.join("tests", "paper_orders_test.js"), "."]);
process.stdout.write(orders.stdout);
if (orders.stderr) process.stderr.write(orders.stderr);
if (!/\b0 failed\b/.test(orders.stdout)) fail('paper_orders_test.js did not report "0 failed"');

console.log("→ journal_test.js");
const journal = run(process.execPath, [path.join("tests", "journal_test.js")]);
process.stdout.write(journal.stdout);
if (journal.stderr) process.stderr.write(journal.stderr);
if (!/\b0 failed\b/.test(journal.stdout)) fail('journal_test.js did not report "0 failed"');
console.log('OK: journal_test.js reported "0 failed"');

console.log("→ markets_math_test.js");
const markets = run(process.execPath, [path.join("tests", "markets_math_test.js"), "."]);
process.stdout.write(markets.stdout);
if (markets.stderr) process.stderr.write(markets.stderr);
if (!/\b0 failed\b/.test(markets.stdout)) fail('markets_math_test.js did not report "0 failed"');
console.log('OK: markets_math_test.js reported "0 failed"');

console.log("→ learn_math_test.js");
const learnMath = run(process.execPath, [path.join("tests", "learn_math_test.js"), "."]);
process.stdout.write(learnMath.stdout);
if (learnMath.stderr) process.stderr.write(learnMath.stderr);
if (!/\b0 failed\b/.test(learnMath.stdout)) fail('learn_math_test.js did not report "0 failed"');
console.log('OK: learn_math_test.js reported "0 failed"');

console.log("→ learn_figs_test.js");
const learnFigs = run(process.execPath, [path.join("tests", "learn_figs_test.js"), "."]);
process.stdout.write(learnFigs.stdout.split("\n").slice(-2).join("\n"));
if (learnFigs.stderr) process.stderr.write(learnFigs.stderr);
if (!/\b0 failed\b/.test(learnFigs.stdout)) fail('learn_figs_test.js did not report "0 failed"');
console.log('OK: learn_figs_test.js reported "0 failed"');

console.log("→ learn_course_test.js");
const learnCourse = run(process.execPath, [path.join("tests", "learn_course_test.js"), "."]);
process.stdout.write(learnCourse.stdout.split("\n").slice(-2).join("\n"));
if (learnCourse.stderr) process.stderr.write(learnCourse.stderr);
if (!/\b0 failed\b/.test(learnCourse.stdout)) fail('learn_course_test.js did not report "0 failed"');
console.log('OK: learn_course_test.js reported "0 failed"');

console.log("→ teacher_core_test.js");
const teacherCore = run(process.execPath, [path.join("tests", "teacher_core_test.js"), "."]);
process.stdout.write(teacherCore.stdout.split("\n").slice(-2).join("\n"));
if (teacherCore.stderr) process.stderr.write(teacherCore.stderr);
if (!/\b0 failed\b/.test(teacherCore.stdout)) fail('teacher_core_test.js did not report "0 failed"');
console.log('OK: teacher_core_test.js reported "0 failed"');

console.log("→ currency_test.js");
const currency = run(process.execPath, [path.join("tests", "currency_test.js"), "."]);
process.stdout.write(currency.stdout);
if (currency.stderr) process.stderr.write(currency.stderr);
if (!/\b0 failed\b/.test(currency.stdout)) fail('currency_test.js did not report "0 failed"');
console.log('OK: currency_test.js reported "0 failed"');

console.log("→ markets_i18n_test.js");
const marketsI18n = run(process.execPath, [path.join("tests", "markets_i18n_test.js")]);
process.stdout.write(marketsI18n.stdout);
if (marketsI18n.stderr) process.stderr.write(marketsI18n.stderr);
if (!/\b0 failed\b/.test(marketsI18n.stdout)) fail('markets_i18n_test.js did not report "0 failed"');
console.log('OK: markets_i18n_test.js reported "0 failed"');

console.log("→ news_test.js");
const news = run(process.execPath, [path.join("tests", "news_test.js")]);
process.stdout.write(news.stdout);
if (news.stderr) process.stderr.write(news.stderr);
if (!/\b0 failed\b/.test(news.stdout)) fail('news_test.js did not report "0 failed"');
console.log('OK: news_test.js reported "0 failed"');

console.log("→ migrate_test.js");
const migrate = run(process.execPath, [path.join("tests", "migrate_test.js")]);
process.stdout.write(migrate.stdout);
if (migrate.stderr) process.stderr.write(migrate.stderr);
if (!/\b0 failed\b/.test(migrate.stdout)) fail('migrate_test.js did not report "0 failed"');
console.log('OK: migrate_test.js reported "0 failed"');

console.log("→ no_en_ui_test.js");
const noEn = run(process.execPath, [path.join("tests", "no_en_ui_test.js")]);
process.stdout.write(noEn.stdout);
if (noEn.stderr) process.stderr.write(noEn.stderr);
if (!/\b0 failed\b/.test(noEn.stdout)) fail('no_en_ui_test.js did not report "0 failed"');
console.log('OK: no_en_ui_test.js reported "0 failed"');

console.log("→ browser_vm_test.js");
const browserVm = run(process.execPath, [path.join("tests", "browser_vm_test.js")]);
process.stdout.write(browserVm.stdout);
if (browserVm.stderr) process.stderr.write(browserVm.stderr);
if (!/\b0 failed\b/.test(browserVm.stdout)) fail('browser_vm_test.js did not report "0 failed"');
console.log('OK: browser_vm_test.js reported "0 failed"');

console.log("→ help_test.js");
const help = run(process.execPath, [path.join("tests", "help_test.js")]);
process.stdout.write(help.stdout);
if (help.stderr) process.stderr.write(help.stderr);
if (!/\b0 failed\b/.test(help.stdout)) fail('help_test.js did not report "0 failed"');
console.log('OK: help_test.js reported "0 failed"');

for (const name of ["pro_math_test.js", "pro_calc_test.js", "pro_journal_test.js", "pro_i18n_test.js", "guide_core_test.js", "guide_i18n_test.js", "brokers_data_test.js", "cfd_math_test.js", "cfd_paper_test.js", "refdata_test.js", "timeframe_test.js", "academy_ex_test.mjs", "sd_zones_test.mjs", "draw_core_test.mjs", "chart_read_test.mjs", "smc_test.mjs", "smc_method_test.mjs", "no_affiliate_test.mjs", "orders_i18n_test.mjs", "trade_card_test.mjs", "stats_test.mjs", "landing_test.mjs", "macro_test.mjs", "orderflow_test.mjs", "candle_patterns_test.mjs", "chart_patterns_test.mjs", "daytrade_test.mjs", "pattern_i18n_test.mjs", "pattern_lib_test.mjs", "pattern_lib_ui_test.mjs", "pattern_practice_test.mjs", "examples_test.mjs", "symbols_test.mjs", "coins_test.mjs", "symbols_ui_test.mjs", "stage_count_test.mjs", "chart_clean_test.js", "orderflow_feeds_test.mjs", "launch_test.mjs", "tiktok_worker_test.mjs", "tiktok_deploy_test.mjs", "risk_coach_test.mjs", "multi_tp_test.mjs"]) {
  console.log("→ " + name);
  const r = run(process.execPath, [path.join("tests", name), "."]);
  process.stdout.write(r.stdout.split("\n").slice(-2).join("\n"));
  if (r.stderr) process.stderr.write(r.stderr);
  if (!/\b0 failed\b/.test(r.stdout)) fail(name + ' did not report "0 failed"');
  console.log("OK: " + name + ' reported "0 failed"');
}

console.log("→ csp_test.mjs");
{
  const r = run(process.execPath, [path.join("tests", "csp_test.mjs")]);
  process.stdout.write(r.stdout.split("\n").slice(-2).join("\n"));
  if (r.stderr) process.stderr.write(r.stderr);
  if (!/\b0 failed\b/.test(r.stdout)) fail('csp_test.mjs did not report "0 failed"');
  console.log('OK: csp_test.mjs reported "0 failed"');
}

console.log("→ knowledge_test.mjs");
{
  const r = run(process.execPath, [path.join("tests", "knowledge_test.mjs")]);
  process.stdout.write(r.stdout.split("\n").slice(-2).join("\n"));
  if (r.stderr) process.stderr.write(r.stderr);
  if (!/\b0 failed\b/.test(r.stdout)) fail('knowledge_test.mjs did not report "0 failed"');
  console.log('OK: knowledge_test.mjs reported "0 failed"');
}

console.log("→ provider_status_test.mjs");
{
  const r = run(process.execPath, [path.join("tests", "provider_status_test.mjs")]);
  process.stdout.write(r.stdout.split("\n").slice(-2).join("\n"));
  if (r.stderr) process.stderr.write(r.stderr);
  if (!/\b0 failed\b/.test(r.stdout)) fail('provider_status_test.mjs did not report "0 failed"');
  console.log('OK: provider_status_test.mjs reported "0 failed"');
}

console.log("→ secret-scan.mjs");
{
  const r = run(process.execPath, [path.join("scripts", "secret-scan.mjs")]);
  process.stdout.write(r.stdout);
  if (r.stderr) process.stderr.write(r.stderr);
  if (r.status !== 0) fail("secret scan found possible credentials");
}

// --- 3. no ?? / ?. ---
checkNoModernSyntax();

// --- 4. cache-busting on local scripts ---
checkCacheBust();

// --- 4b. locale / legal pages ---
checkLocalePages();

// --- 4c. translation key coverage ---
checkI18nKeys();

// --- 5. deterministic build ---
console.log("→ second build (determinism)");
run(process.execPath, [path.join("scripts", "build.mjs")]);
const second = snapshotBuilt();
const keys = Object.keys(first).sort();
for (const k of keys) {
  if (first[k] !== second[k]) fail(`non-deterministic build: ${k}`);
}
if (Object.keys(second).length !== keys.length) fail("built file set changed between builds");
console.log(`OK: second build identical (${keys.length} files)`);

console.log("All tests passed.");
