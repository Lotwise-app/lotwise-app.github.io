#!/usr/bin/env node
/**
 * Fetch keyless macro series → data/macro.json. Runs in GitHub Actions (no API key needed;
 * if a source ever needs one, it must come from a GitHub Secret, never from the code or the browser).
 * A source that fails is left out – its previous value is NOT kept, so the page never shows stale data
 * as current. Fails closed: if the result does not validate, nothing is written (exit 1).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SERIES, ALT, altUrls, parseAlt, fetchUrl, parseFredCsv, parseEcbCsv, buildEntry, validateMacro, EVENTS_URL, parseBlsIcs } from "./macro-lib.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "data", "macro.json");
const UA = "LotwiseMacroBot/1.0 (+https://lotwise-app.github.io; public data only)";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** v4.3.0: FRED / BLS answered single requests with HTTP 403 (rate limit for shared CI addresses) → wait + retry. */
async function get(url) {
  let last;
  for (const wait of [0, 4000, 12000]) {
    if (wait) await sleep(wait);
    try { return await get1(url); } catch (e) { last = e; if (!/HTTP (403|429|5\d\d)|abort|fetch failed/i.test(String(e && e.message || e))) break; }
  }
  throw last;
}
async function get1(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20000);
  try {
    const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/csv,*/*" }, signal: ctrl.signal });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const txt = await r.text();
    if (txt.length > 5_000_000) throw new Error("too large");
    return txt;
  } finally { clearTimeout(t); }
}

const now = new Date().toISOString();
const series = [];
const altCache = new Map();
for (const def of SERIES) {
  let e = null;
  try {
    const txt = await get(fetchUrl(def));
    const rows = def.src === "fred" ? parseFredCsv(txt) : parseEcbCsv(txt);
    e = buildEntry(def, rows, now);
    if (!e) console.warn("no data:", def.id);
  } catch (err) {
    console.warn("primary failed", def.id, String(err && err.message || err));
  }
  const alt = ALT[def.id];
  if (!e && alt) {
    try {
      const urls = altUrls(alt, Date.now());
      const texts = [];
      for (const u of urls) {
        if (!altCache.has(u)) { try { altCache.set(u, await get(u)); } catch (err) { altCache.set(u, null); console.warn("alternative failed", def.id, u.split("?")[0], String(err && err.message || err)); } }
        if (altCache.get(u) != null) texts.push(altCache.get(u));
      }
      if (texts.length) e = buildEntry(def, parseAlt(alt, texts), now, alt);
      if (e) console.log("alternative used", def.id, alt.src);
    } catch (err) { console.warn("alternative failed", def.id, String(err && err.message || err)); }
  }
  if (e) series.push(e); else console.warn("skip", def.id);
  await sleep(1500); // be gentle with the public endpoints
}
const out = { version: 1, generatedAt: series.length ? now : null, series };
// v4.0.0: release calendar (keyless BLS iCalendar). If it fails, no events are written → the page says "data currently unavailable".
try {
  const events = parseBlsIcs(await get(EVENTS_URL), Date.now());
  if (events.length) { out.events = events; out.eventsFetchedAt = now; } else console.warn("no events");
} catch (e) {
  console.warn("skip events", String(e && e.message || e));
}
validateMacro(out);
if (process.argv.includes("--dry-run")) { console.log(JSON.stringify(out, null, 2)); process.exit(0); }
fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
console.log("wrote", OUT, series.length, "series");
