/**
 * Lotwise macro data – keyless public sources only (FRED CSV download, ECB Data Portal CSV).
 * Pure functions: parse → build → validate. No API keys anywhere.
 * The page shows every value with its source, observation date and fetch time; no interpretation.
 */

export const SERIES = [
  { id: "fedfunds", src: "fred", code: "DFF", unit: "pct", freq: "daily", url: "https://fred.stlouisfed.org/series/DFF" },
  { id: "us2y", src: "fred", code: "DGS2", unit: "pct", freq: "daily", url: "https://fred.stlouisfed.org/series/DGS2" },
  { id: "us10y", src: "fred", code: "DGS10", unit: "pct", freq: "daily", url: "https://fred.stlouisfed.org/series/DGS10" },
  { id: "spread10y2y", src: "fred", code: "T10Y2Y", unit: "pp", freq: "daily", url: "https://fred.stlouisfed.org/series/T10Y2Y" },
  { id: "uscpi", src: "fred", code: "CPIAUCSL", unit: "pct", freq: "monthly", yoy: true, url: "https://fred.stlouisfed.org/series/CPIAUCSL" },
  { id: "usunemp", src: "fred", code: "UNRATE", unit: "pct", freq: "monthly", url: "https://fred.stlouisfed.org/series/UNRATE" },
  { id: "usdindex", src: "fred", code: "DTWEXBGS", unit: "index", freq: "daily", url: "https://fred.stlouisfed.org/series/DTWEXBGS" },
  { id: "vix", src: "fred", code: "VIXCLS", unit: "index", freq: "daily", url: "https://fred.stlouisfed.org/series/VIXCLS" },
  { id: "ecbdfr", src: "ecb", code: "FM/B.U2.EUR.4F.KR.DFR.LEV", unit: "pct", freq: "event", url: "https://data.ecb.europa.eu/data/datasets/FM/FM.B.U2.EUR.4F.KR.DFR.LEV" }
];

export const SOURCE_NAMES = { fred: "FRED (St. Louis Fed)", ecb: "ECB Data Portal" };

export function fetchUrl(s) {
  if (s.src === "fred") return "https://fred.stlouisfed.org/graph/fredgraph.csv?id=" + encodeURIComponent(s.code);
  if (s.src === "ecb") return "https://data-api.ecb.europa.eu/service/data/" + s.code + "?format=csvdata&lastNObservations=30";
  throw new Error("unknown source " + s.src);
}

const DATE_RE = /^\d{4}-\d{2}(-\d{2})?$/;

function splitCsvLine(line) {
  const out = []; let cur = "", q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true;
    else if (ch === ",") { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim());
}

/** FRED fredgraph.csv: header "observation_date,CODE" (older: "DATE,CODE"); missing values are "." or empty. */
export function parseFredCsv(text) {
  const lines = String(text || "").replace(/^﻿/, "").split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];
  const head = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  if (head.length < 2 || !/date/.test(head[0])) throw new Error("FRED: unexpected header");
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const [d, v] = splitCsvLine(lines[i]);
    if (!DATE_RE.test(d || "") || v === "." || v === "" || v == null) continue;
    const n = Number(v);
    if (Number.isFinite(n)) rows.push({ date: d, value: n });
  }
  return rows.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}

/** ECB csvdata: header row with TIME_PERIOD and OBS_VALUE columns. */
export function parseEcbCsv(text) {
  const lines = String(text || "").replace(/^﻿/, "").split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];
  const head = splitCsvLine(lines[0]);
  const ti = head.indexOf("TIME_PERIOD"), vi = head.indexOf("OBS_VALUE");
  if (ti < 0 || vi < 0) throw new Error("ECB: unexpected header");
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const c = splitCsvLine(lines[i]);
    const n = Number(c[vi]);
    if (DATE_RE.test(c[ti] || "") && c[vi] !== "" && Number.isFinite(n)) rows.push({ date: c[ti], value: n });
  }
  return rows.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}

function round(v, d) { const p = Math.pow(10, d); return Math.round(v * p) / p; }

/** Year-over-year change in % for monthly index levels (needs the same month one year earlier). */
export function yoy(rows) {
  const by = new Map(rows.map((r) => [r.date.slice(0, 7), r.value]));
  const out = [];
  for (const r of rows) {
    const [y, m] = r.date.slice(0, 7).split("-");
    const prev = by.get(String(Number(y) - 1) + "-" + m);
    if (prev != null && prev !== 0) out.push({ date: r.date, value: round((r.value / prev - 1) * 100, 2) });
  }
  return out;
}

/** One series entry: latest observation + the one before (no interpretation, no "good/bad"). */
export function buildEntry(def, rows, fetchedAt) {
  const r = def.yoy ? yoy(rows) : rows;
  if (!r.length) return null;
  const last = r[r.length - 1], prev = r.length > 1 ? r[r.length - 2] : null;
  return {
    id: def.id, unit: def.unit, freq: def.freq, source: SOURCE_NAMES[def.src], sourceUrl: def.url,
    yoy: !!def.yoy, date: last.date, value: round(last.value, 4),
    prevDate: prev ? prev.date : null, prev: prev ? round(prev.value, 4) : null, fetchedAt
  };
}

export const IDS = SERIES.map((s) => s.id);

/** Strict schema check. Throws with a reason. Empty series list is allowed (honest "not available"). */
export function validateMacro(j) {
  if (!j || typeof j !== "object" || Array.isArray(j)) throw new Error("not an object");
  const keys = Object.keys(j).sort().join(",");
  if (keys !== "generatedAt,series,version") throw new Error("unexpected keys: " + keys);
  if (j.version !== 1) throw new Error("version");
  if (j.generatedAt !== null && !(typeof j.generatedAt === "string" && !isNaN(Date.parse(j.generatedAt)))) throw new Error("generatedAt");
  if (!Array.isArray(j.series) || j.series.length > IDS.length) throw new Error("series");
  const seen = new Set();
  const allowed = "date,fetchedAt,freq,id,prev,prevDate,source,sourceUrl,unit,value,yoy";
  for (const s of j.series) {
    if (!s || Object.keys(s).sort().join(",") !== allowed) throw new Error("series keys");
    if (!IDS.includes(s.id) || seen.has(s.id)) throw new Error("series id " + s.id);
    seen.add(s.id);
    const def = SERIES.find((d) => d.id === s.id);
    if (s.unit !== def.unit || s.freq !== def.freq || s.source !== SOURCE_NAMES[def.src] || s.sourceUrl !== def.url || s.yoy !== !!def.yoy) throw new Error("series meta " + s.id);
    if (!DATE_RE.test(s.date) || !Number.isFinite(s.value) || Math.abs(s.value) > 1e6) throw new Error("value " + s.id);
    if (s.prev !== null && (!Number.isFinite(s.prev) || !DATE_RE.test(s.prevDate))) throw new Error("prev " + s.id);
    if (s.prev === null && s.prevDate !== null) throw new Error("prevDate " + s.id);
    if (typeof s.fetchedAt !== "string" || isNaN(Date.parse(s.fetchedAt))) throw new Error("fetchedAt " + s.id);
  }
  return true;
}
