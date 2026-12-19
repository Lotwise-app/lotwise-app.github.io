/**
 * Lotwise macro data – keyless public sources only (FRED CSV download, ECB Data Portal CSV; v4.3.0 alternatives when
 * FRED refuses: U.S. Treasury yield-curve CSV, New York Fed EFFR, Cboe VIX history, BLS public API v1).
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

export const SOURCE_NAMES = { fred: "FRED (St. Louis Fed)", ecb: "ECB Data Portal", treasury: "U.S. Treasury", nyfed: "New York Fed", cboe: "Cboe", bls: "BLS (U.S. Bureau of Labor Statistics)" };

/* v4.3.0: keyless alternatives when FRED refuses the job (HTTP 403 seen in the Action logs).
   Same economic series, other official publisher; the entry then names that publisher as its source. */
export const ALT = {
  fedfunds: { src: "nyfed", code: "effr", url: "https://www.newyorkfed.org/markets/reference-rates/effr" },
  us2y: { src: "treasury", code: "2 Yr", url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve" },
  us10y: { src: "treasury", code: "10 Yr", url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve" },
  spread10y2y: { src: "treasury", code: "10 Yr-2 Yr", url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve" },
  uscpi: { src: "bls", code: "CUSR0000SA0", url: "https://data.bls.gov/timeseries/CUSR0000SA0" },
  usunemp: { src: "bls", code: "LNS14000000", url: "https://data.bls.gov/timeseries/LNS14000000" },
  vix: { src: "cboe", code: "VIX", url: "https://www.cboe.com/tradable_products/vix/vix_historical_data/" }
};
/** fetch URLs of an alternative (Treasury: this year and the year before, for early January) */
export function altUrls(a, now) {
  const y = new Date(now || Date.now()).getUTCFullYear();
  if (a.src === "treasury") return [y, y - 1].map((yr) => "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/" + yr + "/all?type=daily_treasury_yield_curve&field_tdr_date_value=" + yr + "&page&_format=csv");
  if (a.src === "nyfed") return ["https://markets.newyorkfed.org/api/rates/unsecured/effr/last/10.json"];
  if (a.src === "cboe") return ["https://cdn.cboe.com/api/global/us_indices/daily_prices/VIX_History.csv"];
  if (a.src === "bls") return ["https://api.bls.gov/publicAPI/v1/timeseries/data/" + a.code];
  throw new Error("unknown alternative " + a.src);
}
function usDate(s) { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(s || "").trim()); return m ? m[3] + "-" + m[1] + "-" + m[2] : null; }
/** Treasury daily par yield curve CSV: "Date,1 Mo,…,2 Yr,…,10 Yr,…" (MM/DD/YYYY). code "10 Yr-2 Yr" = spread in pp. */
export function parseTreasuryCsv(texts, code) {
  const by = new Map();
  for (const text of [].concat(texts)) {
    const lines = String(text || "").replace(/^\uFEFF/, "").split(/\r?\n/).filter((l) => l.trim());
    if (lines.length < 2) continue;
    const head = splitCsvLine(lines[0]);
    if (!/date/i.test(head[0])) throw new Error("Treasury: unexpected header");
    const [a, b] = code.split("-"), ia = head.indexOf(a), ib = b ? head.indexOf(b) : -1;
    if (ia < 0 || (b && ib < 0)) throw new Error("Treasury: column missing");
    for (let i = 1; i < lines.length; i++) {
      const c = splitCsvLine(lines[i]), d = usDate(c[0]);
      const va = Number(c[ia]), vb = b ? Number(c[ib]) : 0;
      if (!d || c[ia] === "" || (b && c[ib] === "") || !Number.isFinite(va) || !Number.isFinite(vb)) continue;
      by.set(d, round(va - vb, 4));
    }
  }
  return [...by.entries()].map(([date, value]) => ({ date, value })).sort((x, y) => (x.date < y.date ? -1 : x.date > y.date ? 1 : 0));
}
/** New York Fed reference rates JSON: { refRates: [{ effectiveDate, percentRate }] } */
export function parseNyFed(text) {
  const j = JSON.parse(text);
  if (!j || !Array.isArray(j.refRates)) throw new Error("NY Fed: unexpected JSON");
  return j.refRates.filter((r) => DATE_RE.test(r.effectiveDate || "") && Number.isFinite(Number(r.percentRate)))
    .map((r) => ({ date: r.effectiveDate, value: Number(r.percentRate) })).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}
/** Cboe VIX_History.csv: "DATE,OPEN,HIGH,LOW,CLOSE" (MM/DD/YYYY) → close */
export function parseCboeCsv(text) {
  const lines = String(text || "").replace(/^\uFEFF/, "").split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];
  const head = splitCsvLine(lines[0]).map((h) => h.toUpperCase()), ic = head.indexOf("CLOSE");
  if (head[0] !== "DATE" || ic < 0) throw new Error("Cboe: unexpected header");
  const rows = [];
  for (let i = Math.max(1, lines.length - 400); i < lines.length; i++) {
    const c = splitCsvLine(lines[i]), d = usDate(c[0]), v = Number(c[ic]);
    if (d && c[ic] !== "" && Number.isFinite(v)) rows.push({ date: d, value: v });
  }
  return rows.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}
/** BLS public API v1 (keyless): Results.series[0].data [{ year, period "M01".."M12", value }] → monthly rows "YYYY-MM-01" */
export function parseBlsApi(text) {
  const j = JSON.parse(text);
  if (!j || j.status !== "REQUEST_SUCCEEDED" || !j.Results || !Array.isArray(j.Results.series) || !j.Results.series[0]) throw new Error("BLS: " + (j && j.status));
  return (j.Results.series[0].data || []).filter((r) => /^M(0[1-9]|1[0-2])$/.test(r.period) && /^\d{4}$/.test(r.year) && Number.isFinite(Number(r.value)))
    .map((r) => ({ date: r.year + "-" + r.period.slice(1) + "-01", value: Number(r.value) })).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}
export function parseAlt(a, texts) {
  if (a.src === "treasury") return parseTreasuryCsv(texts, a.code);
  if (a.src === "nyfed") return parseNyFed(texts[0]);
  if (a.src === "cboe") return parseCboeCsv(texts[0]);
  if (a.src === "bls") return parseBlsApi(texts[0]);
  throw new Error("unknown alternative " + a.src);
}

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
export function buildEntry(def, rows, fetchedAt, alt) {
  const r = def.yoy ? yoy(rows) : rows;
  if (!r.length) return null;
  const last = r[r.length - 1], prev = r.length > 1 ? r[r.length - 2] : null;
  return {
    id: def.id, unit: def.unit, freq: def.freq, source: SOURCE_NAMES[(alt || def).src], sourceUrl: (alt || def).url,
    yoy: !!def.yoy, date: last.date, value: round(last.value, 4),
    prevDate: prev ? prev.date : null, prev: prev ? round(prev.value, 4) : null, fetchedAt
  };
}

export const IDS = SERIES.map((s) => s.id);

/** Strict schema check. Throws with a reason. Empty series list is allowed (honest "not available"). */

/* v4.0.0: release calendar for the "News ±15 min" marks on the trade page.
   Source: the public BLS release schedule as iCalendar (keyless). Only a few key US releases are kept.
   Times in the file are US Eastern; they are converted to UTC here (US DST: 2nd Sunday of March – 1st Sunday of November). */
export const EVENTS_URL = "https://www.bls.gov/schedule/news_release/bls.ics";
export const EVENTS_PAGE = "https://www.bls.gov/schedule/news_release/";
export const EVENT_KINDS = [
  { id: "cpi", re: /^Consumer Price Index\b/i, name: "US CPI" },
  { id: "nfp", re: /^Employment Situation\b/i, name: "US jobs report (NFP)" },
  { id: "ppi", re: /^Producer Price Index\b/i, name: "US PPI" },
  { id: "jolts", re: /^Job Openings and Labor Turnover/i, name: "US JOLTS" },
  { id: "eci", re: /^Employment Cost Index\b/i, name: "US Employment Cost Index" }
];
const MAX_EVENTS = 60;
function nthSunday(y, m, n) { const d = new Date(Date.UTC(y, m, 1)); const first = (7 - d.getUTCDay()) % 7; return 1 + first + (n - 1) * 7; }
/** US Eastern wall time → UTC ms. */
export function easternToUtc(y, mo, d, h, mi) {
  const dstStart = Date.UTC(y, 2, nthSunday(y, 2, 2), 7);   // 2:00 EST = 07:00 UTC
  const dstEnd = Date.UTC(y, 10, nthSunday(y, 10, 1), 6);   // 2:00 EDT = 06:00 UTC
  const asEst = Date.UTC(y, mo - 1, d, h + 5, mi);
  return asEst >= dstStart && asEst < dstEnd ? asEst - 3600000 : asEst;
}
/** Parses the BLS iCalendar text → [{id, name, time, source, sourceUrl}] within [now − 7 days, now + 75 days]. */
export function parseBlsIcs(txt, nowMs) {
  const lines = String(txt || "").replace(/\r\n[ \t]/g, "").split(/\r?\n/);
  const out = []; let ev = null;
  for (const ln of lines) {
    if (ln === "BEGIN:VEVENT") ev = {};
    else if (ln === "END:VEVENT") { if (ev) out.push(ev); ev = null; }
    else if (ev) {
      const i = ln.indexOf(":"); if (i < 0) continue;
      const k = ln.slice(0, i).split(";")[0].toUpperCase(), v = ln.slice(i + 1);
      if (k === "SUMMARY") ev.summary = v.replace(/\\([,;\\])/g, "$1").trim();
      if (k === "DTSTART") ev.dt = v.trim(), ev.utc = /Z$/.test(v.trim());
    }
  }
  const res = [], seen = new Set();
  for (const e of out) {
    if (!e.summary || !e.dt) continue;
    const kind = EVENT_KINDS.find((k) => k.re.test(e.summary)); if (!kind) continue;
    const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?)?Z?$/.exec(e.dt); if (!m) continue;
    if (m[4] == null) continue; // all-day entry: no release time → not usable for a ±15 min mark
    const ms = e.utc ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) : easternToUtc(+m[1], +m[2], +m[3], +m[4], +m[5]);
    if (ms < nowMs - 7 * 864e5 || ms > nowMs + 75 * 864e5) continue;
    const key = kind.id + ms; if (seen.has(key)) continue; seen.add(key);
    res.push({ id: kind.id, name: kind.name, time: new Date(ms).toISOString(), source: "BLS", sourceUrl: EVENTS_PAGE });
  }
  res.sort((a, b) => Date.parse(a.time) - Date.parse(b.time));
  return res.slice(0, MAX_EVENTS);
}
function validateEvents(ev) {
  if (!Array.isArray(ev) || ev.length > MAX_EVENTS) throw new Error("events");
  for (const e of ev) {
    if (!e || Object.keys(e).sort().join(",") !== "id,name,source,sourceUrl,time") throw new Error("event keys");
    const k = EVENT_KINDS.find((x) => x.id === e.id);
    if (!k || e.name !== k.name || e.source !== "BLS" || e.sourceUrl !== EVENTS_PAGE) throw new Error("event meta " + e.id);
    if (typeof e.time !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00\.000Z$/.test(e.time)) throw new Error("event time");
  }
}

export function validateMacro(j) {
  if (!j || typeof j !== "object" || Array.isArray(j)) throw new Error("not an object");
  const keys = Object.keys(j).sort().join(",");
  if (keys !== "generatedAt,series,version" && keys !== "events,eventsFetchedAt,generatedAt,series,version") throw new Error("unexpected keys: " + keys);
  if (j.events !== undefined) {
    validateEvents(j.events);
    if (!(typeof j.eventsFetchedAt === "string" && !isNaN(Date.parse(j.eventsFetchedAt)))) throw new Error("eventsFetchedAt");
  }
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
    const alt = ALT[s.id], fromAlt = !!alt && s.source === SOURCE_NAMES[alt.src] && s.sourceUrl === alt.url;
    if (s.unit !== def.unit || s.freq !== def.freq || s.yoy !== !!def.yoy) throw new Error("series meta " + s.id);
    if (!fromAlt && (s.source !== SOURCE_NAMES[def.src] || s.sourceUrl !== def.url)) throw new Error("series source " + s.id);
    if (!DATE_RE.test(s.date) || !Number.isFinite(s.value) || Math.abs(s.value) > 1e6) throw new Error("value " + s.id);
    if (s.prev !== null && (!Number.isFinite(s.prev) || !DATE_RE.test(s.prevDate))) throw new Error("prev " + s.id);
    if (s.prev === null && s.prevDate !== null) throw new Error("prevDate " + s.id);
    if (typeof s.fetchedAt !== "string" || isNaN(Date.parse(s.fetchedAt))) throw new Error("fetchedAt " + s.id);
  }
  return true;
}
