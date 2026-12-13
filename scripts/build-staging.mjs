#!/usr/bin/env node
/**
 * v3.8.0: test copy of the built site under /staging/ (owner checks it before "OK live").
 * Usage: npm run build && node scripts/build-staging.mjs   → writes staging/ (delete the folder to remove it).
 *
 * - takes the published files (scripts/assemble-site.mjs allowlist) and rewrites root-absolute paths
 *   (/trade/, /engine.js, /de/…) to /staging/…; relative links (../trade/) already stay inside the copy;
 * - language switch + page detection see the path without the /staging prefix;
 * - every page: <meta name="robots" content="noindex,nofollow">, a "test page" bar, CSP recomputed (inline hashes);
 * - statistics are off on /staging/ (src/lotwise-stats.js), robots.txt at the root has "Disallow: /staging/";
 * - no sitemap / robots / Google verification file inside the copy.
 * Note: localStorage is per origin – the test copy sees the same Lotwise data as the live site on this device.
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { applyCsp } from "./csp.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "staging");
const BASE = "/staging";
const VERSION = (/const VERSION = "([\d.]+)"/.exec(fs.readFileSync(path.join(ROOT, "scripts", "gen-knowledge.mjs"), "utf8")) || [])[1] || "?";

const TOP = ["about", "brokers", "calculator", "datenschutz", "faq", "journal", "knowledge", "kontakt", "learn", "legal", "markets", "news",
  "pro", "storage", "teacher", "tools", "trade", "data", "fonts", "img", "vendor", "de", "tr", "ar", "es", "ru", "pt"];
const PATH_RE = new RegExp(`(["'(=\`])/((?:${TOP.join("|")})(?=[/"'?#\`)])|[\\w.-]+\\.(?:js|css|json|webmanifest|png|svg|ico|woff2|html)(?=[?"'#\`)]))`, "g");
const HOME_ATTR = /(\s(?:href|action|data-href)=["'])\/(["'#?])/g;

function rewritePaths(text) {
  return text.replace(PATH_RE, (_m, q, rest) => `${q}${BASE}/${rest}`).replace(HOME_ATTR, (_m, a, q) => `${a}${BASE}/${q}`);
}

const BAR = `<div id="lwStagingBar" role="note" style="position:sticky;top:0;z-index:9999;background:#FCD34D;color:#111;font:600 13px/1.4 system-ui,sans-serif;padding:6px 12px;text-align:center">` +
  `TESTSEITE v${VERSION} – nicht die Live-Seite · TEST PAGE – not the live site. ` +
  `<span style="font-weight:400">Daten auf diesem Gerät werden mit der Live-Seite geteilt · data on this device is shared with the live site.</span></div>`;

function stageHtml(html) {
  html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>\s*/i, "").replace(/<meta name="referrer"[^>]*>\s*/i, "");
  html = rewritePaths(html);
  html = html.replace(/<meta name="robots"[^>]*>\s*/gi, "");
  html = html.replace(/(<meta charset=[^>]*>\s*)/i, `$1<meta name="robots" content="noindex,nofollow">\n`);
  html = html.replace(/(<body[^>]*>)/i, `$1\n${BAR}`);
  return applyCsp(html);
}

function stageJs(name, js) {
  js = rewritePaths(js);
  if (name === "lotwise-lang.js") {
    js = js.replace('var p = (location.pathname || "/")', 'var p = (location.pathname || "/").replace(/^\\/staging(?=\\/)/, "")');
    js = js.replace("function urlFor(lang, enPath) {", `function urlFor(lang, enPath) { return "${BASE}" + urlFor0(lang, enPath); }\n  function urlFor0(lang, enPath) {`);
  }
  if (name === "lotwise-guide.js") js = js.split("location.pathname.replace(/^\\/(de|").join('location.pathname.replace(/^\\/staging(?=\\/)/, "").replace(/^\\/(de|');
  return js;
}

function stageManifest(text) {
  const m = JSON.parse(text);
  for (const k of ["start_url", "scope", "id"]) if (typeof m[k] === "string" && m[k].startsWith("/")) m[k] = BASE + m[k];
  for (const i of m.icons || []) if (i.src && i.src.startsWith("/")) i.src = BASE + i.src;
  m.name = (m.name || "Lotwise") + " (Test)";
  return JSON.stringify(m, null, 2);
}

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const f = path.join(dir, name);
    if (fs.statSync(f).isDirectory()) walk(f, out); else out.push(f);
  }
  return out;
}

// 1. assemble the published files into a temp dir (same allowlist as the Pages deploy), without an old staging copy
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lw-staging-"));
const hadStaging = fs.existsSync(OUT);
if (hadStaging) fs.renameSync(OUT, OUT + ".old");
try {
  const r = spawnSync(process.execPath, [path.join(ROOT, "scripts", "assemble-site.mjs"), tmp], { stdio: "inherit" });
  if (r.status !== 0) throw new Error("assemble-site failed");
} finally {
  if (hadStaging) fs.renameSync(OUT + ".old", OUT);
}
fs.rmSync(OUT, { recursive: true, force: true });

// 2. copy with rewrites
let n = 0;
for (const f of walk(tmp)) {
  const rel = path.relative(tmp, f).split(path.sep).join("/");
  if (/^(robots\.txt|sitemap\.xml|google[0-9a-f]+\.html|CNAME|\.nojekyll)$/i.test(rel)) continue;
  const dst = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  if (rel.endsWith(".html")) fs.writeFileSync(dst, stageHtml(fs.readFileSync(f, "utf8")));
  else if (rel.endsWith(".js")) fs.writeFileSync(dst, stageJs(path.basename(rel), fs.readFileSync(f, "utf8")));
  else if (rel.endsWith(".css")) fs.writeFileSync(dst, rewritePaths(fs.readFileSync(f, "utf8")));
  else if (rel.endsWith(".webmanifest")) fs.writeFileSync(dst, stageManifest(fs.readFileSync(f, "utf8")));
  else fs.copyFileSync(f, dst);
  n += 1;
}
fs.writeFileSync(path.join(OUT, "README.txt"), `Lotwise test copy v${VERSION} (generated by scripts/build-staging.mjs). Not indexed. Remove this folder after "OK live".\n`);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`staging: ${n} files → staging/ (v${VERSION})`);
