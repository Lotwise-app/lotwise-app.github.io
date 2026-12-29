// v5.0.0 launch check (static part): no dead internal links in any built page, every footer shows the app version,
// security.txt valid (RFC 9116), Google verification file present, no profit promises ("100 %", "garantiert", …)
// in user-visible texts, no keys in the code. Browser parts live in tests/browser_launch.py.
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };

const SKIP = new Set(["node_modules", "tests", "src", "scripts", ".git", ".github", "docs", "config", "data", "vendor"]);
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") && e.name !== ".well-known") continue;
    if (dir === ROOT && SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else if (e.name.endsWith(".html")) out.push(p);
  }
  return out;
}
const pages = walk(ROOT);
ok(pages.length > 300, "built pages found: " + pages.length);

/* 1 — dead internal links (href / src) */
const dead = [];
function exists(target) {
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return true;
  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) return fs.existsSync(path.join(target, "index.html"));
  return false;
}
for (const f of pages) {
  const html = fs.readFileSync(f, "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (m) => (/\bsrc=/.test(m.slice(0, m.indexOf(">"))) ? m.slice(0, m.indexOf(">") + 1) : ""));
  const re = /\s(?:href|src)\s*=\s*"([^"]*)"/g;
  let m;
  while ((m = re.exec(html))) {
    let u = m[1].trim();
    if (!u || u.startsWith("#") || /^(https?:|mailto:|tel:|data:|javascript:|blob:)/i.test(u) || u.includes("${")) continue;
    u = u.split("#")[0].split("?")[0];
    if (!u) continue;
    const target = u.startsWith("/") ? path.join(ROOT, decodeURIComponent(u)) : path.join(path.dirname(f), decodeURIComponent(u));
    if (!exists(target)) dead.push(path.relative(ROOT, f) + " → " + m[1]);
  }
}
ok(dead.length === 0, "no dead internal links (" + dead.length + "): " + dead.slice(0, 8).join(" | "));

/* 2 — footer version = app version on every page */
// one place for the version: package.json – the build stamps it into footers, guide and service worker
const VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).version;
ok(/^\d+\.\d+\.\d+$/.test(VERSION || ""), "package.json has a version (" + VERSION + ")");
ok(fs.readFileSync(path.join(ROOT, "lotwise-guide.js"), "utf8").includes(`var VERSION = "${VERSION}"`), "guide shows the package.json version");
ok(/## v(\d+\.\d+\.\d+)/.exec(fs.readFileSync(path.join(ROOT, "CHANGELOG.md"), "utf8"))[1] === VERSION, "newest CHANGELOG entry = package.json version");
const wrong = pages.filter((f) => { const v = /Lotwise v([0-9]+\.[0-9]+\.[0-9]+) ·/.exec(fs.readFileSync(f, "utf8")); return v && v[1] !== VERSION; });
ok(wrong.length === 0, "every footer shows v" + VERSION + " (" + wrong.slice(0, 5).map((f) => path.relative(ROOT, f)).join(", ") + ")");
ok(fs.readFileSync(path.join(ROOT, "sw.js"), "utf8").includes(`var CACHE = "lotwise-v${VERSION}"`), "service-worker cache = app version");

/* 3 — security.txt (RFC 9116): Contact, Expires in the future (< 1 year + a bit), Canonical */
const sec = fs.readFileSync(path.join(ROOT, ".well-known/security.txt"), "utf8");
const exp = Date.parse((/^Expires:\s*(.+)$/m.exec(sec) || [])[1]);
ok(/^Contact:\s*https:\/\//m.test(sec), "security.txt: Contact");
ok(exp > Date.now() && exp < Date.now() + 400 * 864e5, "security.txt: Expires in the future and within ~1 year (" + new Date(exp).toISOString() + ")");
ok(/^Canonical:\s*https:\/\/lotwise-app\.github\.io\/\.well-known\/security\.txt$/m.test(sec), "security.txt: Canonical");

/* 4 — Google verification file */
ok(fs.existsSync(path.join(ROOT, "google39e7b221d6f55c40.html")) && fs.existsSync(path.join(ROOT, "src", "google39e7b221d6f55c40.html")) || fs.existsSync(path.join(ROOT, "google39e7b221d6f55c40.html")), "google39e7b221d6f55c40.html present");

/* 4b — protected verification files: NEVER delete or move (Google Search Console, TikTok developer site check).
   Each must stay in the repo root, unchanged, and be published by the Pages deploy (assemble-site allowlist + check-site). */
const PROTECTED = [
  ["google39e7b221d6f55c40.html", /google-site-verification:\s*google39e7b221d6f55c40\.html/],
  ["tiktokdnAssxr9xSpWBuvABTFap1mxGAnRfgej.txt", /^tiktok-developers-site-verification=dnAssxr9xSpWBuvABTFap1mxGAnRfgej\s*$/],
];
const assemble = fs.readFileSync(path.join(ROOT, "scripts", "assemble-site.mjs"), "utf8");
const rootRe = new RegExp(/const ROOT_FILE = \/(.*)\/i;/.exec(assemble)[1], "i");
const checkSite = fs.readFileSync(path.join(ROOT, "scripts", "check-site.mjs"), "utf8");
for (const [name, body] of PROTECTED) {
  const f = path.join(ROOT, name);
  ok(fs.existsSync(f), `protected file ${name} present in the repo root (never delete or move)`);
  ok(fs.existsSync(f) && body.test(fs.readFileSync(f, "utf8")), `protected file ${name} content unchanged`);
  ok(rootRe.test(name), `protected file ${name} is published by the Pages deploy (assemble-site ROOT_FILE)`);
  ok(checkSite.includes(`"${name}"`), `protected file ${name} is required by check-site.mjs`);
}

/* 4d — v5.2.0 /tiktok/ (Lotwise Poster): one page EN + DE, not indexed, no statistics, connects only to the helper on *.workers.dev */
{
  const tp = fs.readFileSync(path.join(ROOT, "tiktok", "index.html"), "utf8");
  ok(/<meta name="robots" content="noindex/.test(tp), "tiktok: noindex");
  ok(/<meta name="lw-private" content="tiktok">/.test(tp) && /content="default-src 'none'[^"]*connect-src 'self' https:\/\/\*\.workers\.dev;/.test(tp), "tiktok: strict CSP, connects only to itself and the helper");
  ok(/<meta name="referrer" content="no-referrer">/.test(tp), "tiktok: no referrer");
  ok(!/lotwise-stats|goatcounter|<script src=|sendBeacon|console\./i.test(tp), "tiktok: no statistics, no external script, no logging");
  ok(!/client_secret|TIKTOK_CLIENT|refresh_token|access_token[^_]/.test(tp), "tiktok: no secret or token handling in the page");
  ok(/history\.replaceState/.test(tp), "tiktok: sign-in code removed from the address bar");
  ok(["de", "tr", "ar", "es", "ru", "pt"].every((l) => !fs.existsSync(path.join(ROOT, l, "tiktok"))), "tiktok: no locale copies");
  ok(!/\/tiktok\//.test(fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8")), "tiktok: not in the sitemap");
  ok(/indexOf\("\/tiktok\/"\) === 0 \|\| new URL\(req\.url\)\.pathname\.indexOf\("\/media\/"\) === 0\) return;/.test(fs.readFileSync(path.join(ROOT, "sw.js"), "utf8")), "tiktok: service worker never caches the page or the videos");
  const vids = JSON.parse(fs.readFileSync(path.join(ROOT, "media", "tiktok", "videos.json"), "utf8")).videos;
  ok(vids.length >= 1 && vids.every((v) => /^[a-z0-9-]+\.mp4$/.test(v.file) && fs.existsSync(path.join(ROOT, "media", "tiktok", v.file)) && v.duration >= 3 && v.title_en && v.title_de), "tiktok: every listed video exists (mp4, ≥ 3 s, EN + DE title)");
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "tiktok", "worker.json"), "utf8"));
  ok(cfg.url === "https://lotwise-tiktok.denizyaman752.workers.dev" && Object.keys(cfg).length === 1, "tiktok: worker.json holds only the helper address (live helper)");
  const ds = fs.readFileSync(path.join(ROOT, "datenschutz", "index.html"), "utf8");
  ok(/id="tiktok"/.test(ds) && /lw_tiktok_session/.test(ds) && /7 days/.test(ds) && /Disconnect/.test(ds), "privacy page: TikTok poster section (token, name, avatar, 7 days, Disconnect)");
  ok(/id="tiktok"/.test(fs.readFileSync(path.join(ROOT, "legal", "index.html"), "utf8")) && /Nutzungsbedingungen: Lotwise Poster/.test(fs.readFileSync(path.join(ROOT, "de", "legal", "index.html"), "utf8")), "legal page: terms of use for the TikTok poster (also German)");
}

/* 4c — /tiktok-callback/: one private page, no translations, no statistics, not indexed, not in the sitemap */
{
  const cb = fs.readFileSync(path.join(ROOT, "tiktok-callback", "index.html"), "utf8");
  ok(/<meta name="robots" content="noindex/.test(cb), "tiktok-callback: noindex");
  ok(/<meta name="lw-private" content="1">/.test(cb) && /content="default-src 'none'[^"]*connect-src 'none'/.test(cb), "tiktok-callback: strict CSP (nothing loads, nothing connects)");
  ok(/<meta name="referrer" content="no-referrer">/.test(cb), "tiktok-callback: no referrer");
  ok(!/lotwise-stats|goatcounter|<script src=|localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|sendBeacon|XMLHttpRequest|console\./i.test(cb), "tiktok-callback: no statistics, no storage, no sending, no logging");
  ok(/history\.replaceState/.test(cb), "tiktok-callback: code removed from the address bar / history entry");
  const locales = ["de", "tr", "ar", "es", "ru", "pt"].filter((l) => fs.existsSync(path.join(ROOT, l, "tiktok-callback")));
  ok(locales.length === 0, "tiktok-callback: no locale copies (" + locales.join(",") + ")");
  ok(!/tiktok-callback/.test(fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8")), "tiktok-callback: not in the sitemap");
  ok(/\/tiktok-callback"\) === 0\) return;/.test(fs.readFileSync(path.join(ROOT, "sw.js"), "utf8")), "tiktok-callback: service worker never caches it");
}

/* 5 — no profit promises in visible texts (all 7 languages) */
const PROMISE = /\b100\s?%\s?(sicher|garantiert|gewinn|profit|safe|guaranteed|win)|garantierte?n? gewinn|guaranteed (profit|return|win)|risikofrei(e[rn]?)? gewinn|risk[- ]free profit|sichere[rn]? gewinn|kesin kazanç|garantili kazanç|ربح مضمون|ganancia garantizada|гарантированн\S* прибыл|lucro garantido/i;
const hits = [];
for (const f of pages) {
  const txt = fs.readFileSync(f, "utf8").replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");
  const m = PROMISE.exec(txt);
  if (m) hits.push(path.relative(ROOT, f) + ": " + txt.slice(Math.max(0, m.index - 40), m.index + 60).replace(/\s+/g, " "));
}
ok(hits.length === 0, "no profit promises (" + hits.slice(0, 4).join(" | ") + ")");

/* 6 — first-visit tour names the real order buttons (point 6: the tour step must match the page, all 7 languages) */
const tradeHtml = fs.readFileSync(path.join(ROOT, "src/trade/index.html"), "utf8");
const sizeBtns = [...tradeHtml.matchAll(/^\s*sizeBtn: "([^"]+)",/gm)].map((m) => m[1]);
const tours = [...fs.readFileSync(path.join(ROOT, "src/lotwise-guide-i18n.js"), "utf8").matchAll(/tp4p: "((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
ok(sizeBtns.length === 7 && tours.length === 7, "7 order-button labels and 7 tour texts found (" + sizeBtns.length + "/" + tours.length + ")");
sizeBtns.forEach((b, i) => ok(tours[i] && tours[i].includes(b), "tour step 'place an order' names the button \"" + b + "\""));

/* 7 — every page with a footer carries the "learning aid, not a signal" line in its own language */
const NOTE = { en: "Learning aid, not a signal", de: "Lernhilfe, kein Signal", tr: "sinyal değildir", ar: "وليست إشارة", es: "no una señal", ru: "а не сигнал", pt: "não um sinal" };
const noNote = [];
for (const f of pages) {
  const h = fs.readFileSync(f, "utf8");
  if (!h.includes("<footer")) continue;
  const lang = ((/<html[^>]*\blang="([a-z]{2})/.exec(h) || [])[1]) || "en";
  const m = /<p class="lw-foot-note"[^>]*>([^<]*)<\/p>/.exec(h);
  if (!m || !m[1].includes(NOTE[lang] || NOTE.en)) noNote.push(path.relative(ROOT, f) + " (" + lang + ")");
}
ok(noNote.length === 0, "every footer says 'learning aid, not a signal' in the page language (" + noNote.length + ": " + noNote.slice(0, 4).join(", ") + ")");

/* 8 — operator privacy: no private name, address or e-mail anywhere on the site; contact only via TikTok @lotwise_official */
const op = JSON.parse(fs.readFileSync(path.join(ROOT, "config/operator.json"), "utf8"));
ok(!op.address && !op.email && !op.phone, "config/operator.json publishes no address, e-mail or phone");
// The private words are not stored in this file, only SHA-256 hashes of them (lower case).
// Every word of every site and doc file is hashed and compared; any @gmail address fails too.
const PRIV_SHA = new Set(["96483e3b0100ef6aadb80649f4b5029502ea1b8bfa3c7d1fcbb6c8405d33b55d", "58e7168eba6502e3998baec8b6e5d0adff73e8520051e6ab757b1e6223a9e22b", "39bcca97d3028e48beac03a9a3ccc4c32e9dad727aec538062ff4ade63bf9f3c", "21a769c8863c48abff1e8e0f0010bd85798dd91812dfde693fabe151881635a3", "cd81348c3a62fe7cee0ea1f9a6701ae16f746a9fe56288efc125d99317a577eb", "e34b65fb3d018cd5e4c7c02f32441899299db878c45e9bfad30bf4028da66c35", "ad79bf41a5c3312768954bae831f0ab0a1a159ee4373c410e7449bf3378b5bb4"]);
const sha = (w) => crypto.createHash("sha256").update(w).digest("hex");
const privHits = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) { if (![".git", "node_modules", "tests", "apps", ".venv"].includes(e.name)) walk(f); continue; }
    if (!/\.(html|js|mjs|json|xml|txt|md|webmanifest|css|svg|yml)$/i.test(e.name)) continue;
    const words = new Set(fs.readFileSync(f, "utf8").toLowerCase().split(/[^\p{L}\p{N}@._-]+/u).flatMap((w) => [w, w.replace(/^[._-]+|[._-]+$/g, "")]));
    let hit = /@gmail\./.test([...words].join(" "));
    for (const w of words) if (w && PRIV_SHA.has(sha(w))) { hit = true; break; }
    if (hit) privHits.push(path.relative(ROOT, f));
  }
})(ROOT);
ok(privHits.length === 0, "no private name, address or e-mail in any site/doc file (" + privHits.slice(0, 6).join(", ") + ")");
const TT = "https://www.tiktok.com/@lotwise_official";
const ctrlMiss = [];
for (const l of ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]) {
  const lg = fs.readFileSync(path.join(ROOT, l + "legal/index.html"), "utf8");
  const ds = fs.readFileSync(path.join(ROOT, l + "datenschutz/index.html"), "utf8");
  const kt = fs.readFileSync(path.join(ROOT, l + "kontakt/index.html"), "utf8");
  if (!lg.includes(TT) || !lg.includes("<!-- VOLLSTÄNDIGES IMPRESSUM VOR MONETARISIERUNG EINTRAGEN -->")) ctrlMiss.push(l + "legal");
  if (!ds.includes(`href="${TT}"`) || !/data-controller="tiktok"/.test(ds)) ctrlMiss.push(l + "datenschutz");
  if (!kt.includes(`href="${TT}"`) || /mailto:|<form/i.test(kt)) ctrlMiss.push(l + "kontakt");
}
ok(ctrlMiss.length === 0, "imprint, privacy and contact page: TikTok @lotwise_official as the only contact, imprint placeholder comment, 7 languages (" + ctrlMiss.join(", ") + ")");
const deDs = fs.readFileSync(path.join(ROOT, "de/datenschutz/index.html"), "utf8");
ok(deDs.includes("Lotwise – privates, nicht-kommerzielles Lernprojekt. Kontakt: per Direktnachricht auf TikTok"), "de privacy: controller text as specified");

console.log(`launch_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
