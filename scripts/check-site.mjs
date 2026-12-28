#!/usr/bin/env node
/**
 * Checks an assembled Pages artifact (pages.yml builds it from an allowlist):
 * every page built from src/ is present, every local script/style/icon/manifest
 * reference resolves, and nothing outside the allowlist is published.
 *
 * Usage: node scripts/check-site.mjs <siteDir>
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES } from "./localize.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = path.resolve(process.argv[2] || "_site");
const FORBIDDEN = [/^src\//, /^tests\//, /^scripts\//, /^apps\//, /^redirect-old\//, /^docs\//, /^store\//,
  /^node_modules\//, /^\.git\//, /^\.github\//, /^i18n\//, /\.md$/i, /^package(-lock)?\.json$/, /^\.gitignore$/,
  /\.(aab|apk|jks|keystore|py|mjs)$/i];

function walk(dir, base = dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, base, out);
    else out.push(path.relative(base, full).split(path.sep).join("/"));
  }
  return out;
}

const errors = [];
const files = walk(SITE);
const have = new Set(files);

for (const f of files) if (FORBIDDEN.some((re) => re.test(f))) errors.push(`published but not allowed: ${f}`);

const pages = walk(path.join(ROOT, "src")).filter((f) => /(^|\/)index\.html$/.test(f) || f === "404.html");
const langs = (LOCALES || []).filter((l) => l !== "en");
for (const p of pages) {
  if (!have.has(p)) errors.push(`missing page: ${p}`);
}
for (const l of langs) {
  if (!have.has(`${l}/index.html`)) errors.push(`missing locale home: ${l}/index.html`);
}
for (const must of ["sw.js", "manifest.webmanifest", "robots.txt", "sitemap.xml", "google39e7b221d6f55c40.html", "tiktokdnAssxr9xSpWBuvABTFap1mxGAnRfgej.txt", ".nojekyll",
  ".well-known/assetlinks.json", "data/news.json", "data/macro.json", "tiktok/index.html", "tiktok/worker.json", "media/tiktok/videos.json",
  "media/tiktok/position-size.mp4", "media/tiktok/long-short.mp4"]) {
  if (!have.has(must)) errors.push(`missing: ${must}`);
}

if (have.has("sw.js")) {
  const sw = fs.readFileSync(path.join(SITE, "sw.js"), "utf8");
  const list = /PRECACHE\s*=\s*\[([\s\S]*?)\]/.exec(sw);
  for (const m of (list ? list[1] : "").matchAll(/"([^"]+)"/g)) {
    const p = m[1].split("?")[0].replace(/^\//, "");
    const target = p === "" || p.endsWith("/") ? p + "index.html" : p;
    if (!have.has(target)) errors.push(`sw.js precaches missing file: ${m[1]}`);
  }
}

for (const f of files.filter((x) => x.endsWith(".html"))) {
  const html = fs.readFileSync(path.join(SITE, f), "utf8");
  const refs = [];
  html.replace(/<script\b[^>]*\bsrc="([^"]+)"/gi, (_m, u) => refs.push(u));
  html.replace(/<link\b[^>]*\bhref="([^"]+)"[^>]*>/gi, (m, u) => {
    if (/rel="(stylesheet|icon|apple-touch-icon|manifest)"/i.test(m)) refs.push(u);
  });
  for (const u of refs) {
    if (/^(https?:|data:|\/\/)/i.test(u)) continue;
    const clean = u.split("#")[0].split("?")[0];
    const target = clean.startsWith("/") ? clean.slice(1) : path.posix.normalize(path.posix.join(path.posix.dirname(f), clean));
    if (!have.has(target)) errors.push(`${f}: broken local reference ${u}`);
  }
}

if (errors.length) {
  console.error(`Site check FAILED (${errors.length}):`);
  errors.slice(0, 80).forEach((e) => console.error("  " + e));
  process.exit(1);
}
console.log(`Site check OK: ${files.length} files, ${pages.length} source pages, ${langs.length} locales`);
