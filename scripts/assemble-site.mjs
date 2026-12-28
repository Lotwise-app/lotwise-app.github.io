#!/usr/bin/env node
/**
 * Copies the published website (allowlist) from the repo root into <outDir> for the
 * GitHub Actions Pages deploy. Sources, tests, tooling, native projects and docs stay out.
 * New top-level page folders must be added to SITE_DIRS (check-site.mjs fails otherwise).
 *
 * Usage: node scripts/assemble-site.mjs [outDir=_site]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES } from "./localize.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.resolve(process.argv[2] || path.join(ROOT, "_site"));

export const SITE_DIRS = [
  "about", "brokers", "calculator", "datenschutz", "faq", "journal", "knowledge", "kontakt", "learn", "legal",
  "markets", "news", "pro", "storage", "teacher", "tools", "trade", "tiktok-callback", "tiktok", "media",
  "data", "fonts", "img", "vendor", ".well-known",
  ...LOCALES,
];
const ROOT_FILE = /\.(html|js|css|ico|webmanifest)$|^robots\.txt$|^tiktok[A-Za-z0-9]+\.txt$|^sitemap\.xml$|^\.nojekyll$/i;
const SKIP_FILE = /\.md$|^news-sources\.json$/i;

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const name of fs.readdirSync(from)) {
    const src = path.join(from, name);
    const dst = path.join(to, name);
    if (fs.statSync(src).isDirectory()) copyDir(src, dst);
    else if (!SKIP_FILE.test(name)) fs.copyFileSync(src, dst);
  }
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const d of SITE_DIRS) {
  const src = path.join(ROOT, d);
  if (!fs.existsSync(src)) throw new Error(`site folder missing: ${d}`);
  copyDir(src, path.join(OUT, d));
}
// optional test copy (scripts/build-staging.mjs) – served under /staging/ until the owner says "OK live"
if (fs.existsSync(path.join(ROOT, "staging"))) copyDir(path.join(ROOT, "staging"), path.join(OUT, "staging"));
for (const name of fs.readdirSync(ROOT)) {
  const src = path.join(ROOT, name);
  if (fs.statSync(src).isFile() && ROOT_FILE.test(name)) fs.copyFileSync(src, path.join(OUT, name));
}
console.log(`Assembled site in ${path.relative(ROOT, OUT) || OUT}`);
