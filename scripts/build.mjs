#!/usr/bin/env node
/**
 * Build Lotwise for GitHub Pages / old Safari (iOS 11+).
 * Transforms modern JS (??, ?., …) with esbuild; copies static assets as-is.
 * Never touches the verification files in the repo root (google*.html, tiktok*.txt) – never delete or move them.
 * Adds ?v=<content-hash> to local <script src="…engine.js|paper.js"> so browsers
 * fetch the new file after every content change.
 */
import * as esbuild from "esbuild";
import vm from "node:vm";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { LOCALES, PAGE_SPECS, localizeHtml, localeOutRel } from "./localize.mjs";
import { applyChrome } from "./chrome.mjs";
import { writeSearchData } from "./gen-search-index.mjs";
import { generateTrustPages } from "./gen-trust-pages.mjs";
import { applyCsp } from "./csp.mjs";
import { withOrigin, GOATCOUNTER, HOST as SITE_HOST } from "./site-config.mjs";
import { generateKnowledge, knowledgePages } from "./gen-knowledge.mjs";
import { generateLanding, landingPages } from "./gen-landing.mjs";
import { generateSmcMethod, smcMethodPages } from "./gen-smc-method.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

/* The one place for the app version: package.json "version". The build writes it into every footer
   ("Lotwise vX.Y.Z ·"), the guide (var VERSION) and the service-worker cache name – never edit those by hand. */
export const APP_VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).version;
function stampVersion(text) {
  return text
    .replace(/Lotwise v\d+\.\d+\.\d+(?= ·)/g, "Lotwise v" + APP_VERSION)
    .replace(/var VERSION = "\d+\.\d+\.\d+";/g, 'var VERSION = "' + APP_VERSION + '";')
    .replace(/var CACHE = "lotwise-v\d+\.\d+\.\d+";/g, 'var CACHE = "lotwise-v' + APP_VERSION + '";');
}

const BANNER_JS = "/* Generated from src/ – do not edit, run npm run build */\n";
const BANNER_HTML = "<!-- Generated from src/ – do not edit, run npm run build -->\n";

const TRANSFORM = {
  target: "safari11",
  loader: "js",
  supported: { destructuring: true },
  // v4.2.0: keep UTF-8 text as is (escaping every non-ASCII letter as \uXXXX made the course data 65 % larger)
  charset: "utf8",
};

/** basename → short sha256 of the built file contents */
const jsHashes = new Map();

function lower(code) {
  return esbuild.transformSync(code, TRANSFORM).code;
}

function shortHash(text) {
  return crypto.createHash("sha256").update(text).digest("hex").slice(0, 8);
}

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir).sort()) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function ensureDir(file) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
}

/** v3.8.0: anonymous statistics on every page (next to lotwise-nav.js), configured origin. */
function finishHtml(html) {
  html = withOrigin(html);
  if (/<meta\s+name=["']lw-private["']/i.test(html)) return html; // private page (/tiktok-callback/): no statistics, nothing added
  if (!/lotwise-stats\.js/.test(html)) {
    const tag = `<script src="/lotwise-stats.js" data-gc="${GOATCOUNTER}"></script>`;
    if (/<script src="[^"]*lotwise-nav\.js[^"]*"><\/script>/.test(html)) html = html.replace(/(<script src="[^"]*lotwise-nav\.js[^"]*"><\/script>)/, tag + "\n$1");
    else if (/<\/body>/i.test(html) && /<script src=/.test(html)) html = html.replace(/<\/body>/i, tag + "\n</body>");
  }
  return html;
}

function bustLocalScripts(html) {
  html = finishHtml(html);
  return html.replace(/<script\b([^>]*)>/gi, (tag, attrs) => {
    if (!/\bsrc\s*=/i.test(attrs)) return tag;
    const next = attrs.replace(/\bsrc\s*=\s*(["'])([^"']+)\1/i, (m, q, src) => {
      if (/^(https?:)?\/\//i.test(src) || src.startsWith("data:")) return m;
      const clean = src.split("?")[0].split("#")[0];
      if (!/\.js$/i.test(clean)) return m;
      const hash = jsHashes.get(path.basename(clean));
      if (!hash) {
        throw new Error(`No content hash for local script: ${src}`);
      }
      return `src=${q}${clean}?v=${hash}${q}`;
    });
    return `<script${next}>`;
  }).replace(/<link\b([^>]*)>/gi, (tag, attrs) => {
    if (!/\brel\s*=\s*["']stylesheet["']/i.test(attrs)) return tag;
    const next = attrs.replace(/\bhref\s*=\s*(["'])([^"']+)\1/i, (m, q, href) => {
      if (/^(https?:)?\/\//i.test(href) || href.startsWith("data:")) return m;
      const clean = href.split("?")[0].split("#")[0];
      if (!/\.css$/i.test(clean)) return m;
      const hash = jsHashes.get(path.basename(clean));
      if (!hash) throw new Error(`No content hash for local stylesheet: ${href}`);
      return `href=${q}${clean}?v=${hash}${q}`;
    });
    return `<link${next}>`;
  });
}

function buildJs(srcFile) {
  const rel = path.relative(SRC, srcFile);
  const outFile = path.join(ROOT, rel);
  ensureDir(outFile);
  const code = BANNER_JS + lower(withOrigin(stampVersion(fs.readFileSync(srcFile, "utf8"))));
  fs.writeFileSync(outFile, code);
  jsHashes.set(path.basename(rel), shortHash(code));
}


/* v4.2.0: stage pages get their real title + lead in the HTML (per language), so the first paint shows them without
   waiting for the large course data; learn-app.js keeps these two elements instead of drawing them again. */
let COURSE_CACHE = null;
function courseData() {
  if (COURSE_CACHE) return COURSE_CACHE;
    const ctx = { globalThis: {}, module: undefined };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(SRC, "learn/course-data.js"), "utf8"), ctx);
  COURSE_CACHE = ctx.LotwiseLearnCourse;
  return COURSE_CACHE;
}
function escHtml(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function prerenderStageHead(html, rel, lang) {
  const m = /^learn[\\/](\d+)[\\/]index\.html$/.exec(rel);
  if (!m) return html;
  const C = courseData(), n = Number(m[1]);
  const st = C && C.stages.find((x) => x.n === n);
  if (!st) return html;
  const ui = (C.ui[lang] || C.ui.en), tt = (o) => (o && (o[lang] || o.en)) || "";
  const title = String(ui.stageOf || "Stage {n}").replace("{n}", n) + " · " + tt(st.title);
  return html
    .replace(/<h1 data-learn-ui="title">[^<]*<\/h1>/, '<h1 data-learn-ui="title" data-stage-head="1">' + escHtml(title) + "</h1>")
    .replace(/<p class="lead" data-learn-ui="lead">[^<]*<\/p>/, '<p class="lead" data-learn-ui="lead" data-stage-head="1">' + escHtml(tt(st.lead)) + "</p>");
}

function buildHtml(srcFile) {
  const rel = path.relative(SRC, srcFile);
  const outFile = path.join(ROOT, rel);

  if (/^google[0-9a-f]+\.html$/i.test(path.basename(outFile))) {
    throw new Error(`Refusing to overwrite verification file: ${rel}`);
  }

  ensureDir(outFile);
  let text = fs.readFileSync(srcFile, "utf8");
  text = text.replace(/<script>([\s\S]*?)<\/script>/g, (_m, code) => {
    return "<script>\n" + lower(code) + "</script>";
  });
  text = prerenderStageHead(text, rel, "en");
  const spec = PAGE_SPECS.find((p) => p.src === rel);
  text = applyChrome(text, spec
    ? { key: spec.key, srcRel: spec.src, enPath: spec.enPath, lang: "en" }
    : { key: "", srcRel: rel, enPath: "/" + rel.replace(/index\.html$/, "").split(path.sep).join("/"), lang: "en" });
  text = applyCsp(bustLocalScripts(stampVersion(text)));
  fs.writeFileSync(outFile, BANNER_HTML + text);
}

function buildCopy(srcFile) {
  const rel = path.relative(SRC, srcFile);
  const outFile = path.join(ROOT, rel);
  if (/^(google[0-9a-f]+\.html|tiktok[A-Za-z0-9]+\.txt)$/i.test(path.basename(outFile))) {
    throw new Error(`Refusing to overwrite verification file: ${rel}`);
  }
  ensureDir(outFile);
  if (/\.(xml|txt|webmanifest|json)$/i.test(srcFile)) fs.writeFileSync(outFile, withOrigin(fs.readFileSync(srcFile, "utf8")));
  else fs.copyFileSync(srcFile, outFile);
}

if (!fs.existsSync(SRC)) {
  console.error("src/ missing – nothing to build");
  process.exit(1);
}

// Merge locale JSON into page T / help-data before transforming HTML
{
  const inj = path.join(__dirname, "inject-locales.mjs");
  if (fs.existsSync(inj)) {
    const r = spawnSync(process.execPath, [inj], { cwd: ROOT, encoding: "utf8" });
    if (r.status !== 0) {
      process.stdout.write(r.stdout || "");
      process.stderr.write(r.stderr || "");
      console.error("inject-locales failed");
      process.exit(1);
    }
    if (r.stdout) process.stdout.write(r.stdout);
  }
}

generateTrustPages();
const knowledgeModel = await generateKnowledge();
generateLanding();
generateSmcMethod();
writeSearchData(knowledgeModel);

const files = walk(SRC);
// JS first so HTML can stamp ?v= from the built content hashes
const jsFiles = files.filter((f) => f.endsWith(".js"));
const htmlFiles = files.filter((f) => f.endsWith(".html"));
const otherFiles = files.filter((f) => !f.endsWith(".js") && !f.endsWith(".html"));

for (const f of jsFiles) buildJs(f);
for (const f of otherFiles) if (f.endsWith(".css")) jsHashes.set(path.basename(f), shortHash(fs.readFileSync(f, "utf8")));
for (const f of htmlFiles) buildHtml(f);
for (const f of otherFiles) buildCopy(f);

// Stamp content hashes into the service-worker precache list so offline
// loads match the ?v= busted script URLs in HTML.
{
  const swOut = path.join(ROOT, "sw.js");
  if (fs.existsSync(swOut)) {
    let sw = fs.readFileSync(swOut, "utf8");
    for (const [base, hash] of jsHashes) {
      if (base === "sw.js") continue;
      const bare = `/${base}`;
      const stamped = `/${base}?v=${hash}`;
      sw = sw.split(`"${bare}"`).join(`"${stamped}"`);
      sw = sw.split(`'${bare}'`).join(`'${stamped}'`);
    }
    fs.writeFileSync(swOut, sw);
    jsHashes.set("sw.js", shortHash(sw));
  }
}

// Locale mirrors (/de/…, /tr/…) from English sources – after JS hashes exist for ?v=
let localeCount = 0;
for (const spec of PAGE_SPECS) {
  const srcFile = path.join(SRC, spec.src);
  if (!fs.existsSync(srcFile)) {
    throw new Error(`Locale source missing: ${spec.src}`);
  }
  const raw = fs.readFileSync(srcFile, "utf8");
  for (const lang of LOCALES) {
    let html = prerenderStageHead(localizeHtml(raw, spec, lang), spec.src, lang);
    html = html.replace(/<script>([\s\S]*?)<\/script>/g, (_m, code) => {
      return "<script>\n" + lower(code) + "</script>";
    });
    html = applyCsp(bustLocalScripts(stampVersion(html)));
    const outRel = localeOutRel(lang, spec.src);
    const outFile = path.join(ROOT, outRel);
    ensureDir(outFile);
    fs.writeFileSync(outFile, BANNER_HTML + html);
    localeCount += 1;
  }
}

// Knowledge pages render every language directly from the content modules (no T dictionary to localize).
for (const pg of knowledgePages(knowledgeModel).concat(landingPages()).concat(smcMethodPages())) {
  for (const lang of LOCALES) {
    let html = pg.render(lang).replace(/<script>([\s\S]*?)<\/script>/g, (_m, code) => "<script>\n" + lower(code) + "</script>");
    html = applyCsp(bustLocalScripts(stampVersion(html)));
    const outFile = path.join(ROOT, localeOutRel(lang, pg.srcRel));
    ensureDir(outFile);
    fs.writeFileSync(outFile, BANNER_HTML + html);
    localeCount += 1;
  }
}

// Own domain (config/site.json origin not on github.io) → CNAME for GitHub Pages; see docs/domain.md
{
  const cname = path.join(ROOT, "CNAME");
  if (!/\.github\.io$/i.test(SITE_HOST)) fs.writeFileSync(cname, SITE_HOST + "\n");
}

console.log(`Built ${files.length} file(s) from src/ → repo root (+ ${localeCount} locale pages)`);
