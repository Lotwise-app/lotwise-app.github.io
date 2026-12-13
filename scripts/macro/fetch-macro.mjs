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
import { SERIES, fetchUrl, parseFredCsv, parseEcbCsv, buildEntry, validateMacro, EVENTS_URL, parseBlsIcs } from "./macro-lib.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "data", "macro.json");
const UA = "LotwiseMacroBot/1.0 (+https://lotwise-app.github.io; public data only)";

async function get(url) {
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
for (const def of SERIES) {
  try {
    const txt = await get(fetchUrl(def));
    const rows = def.src === "fred" ? parseFredCsv(txt) : parseEcbCsv(txt);
    const e = buildEntry(def, rows, now);
    if (e) series.push(e); else console.warn("no data:", def.id);
  } catch (e) {
    console.warn("skip", def.id, String(e && e.message || e));
  }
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
