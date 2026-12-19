// Macro pipeline: CSV parsers, YoY, entries, strict schema. Fixtures in the real formats of FRED and ECB.
import { parseFredCsv, parseEcbCsv, yoy, buildEntry, validateMacro, SERIES, fetchUrl, parseBlsIcs, easternToUtc, EVENTS_PAGE } from "../scripts/macro/macro-lib.mjs";
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const throws = (f, m) => { try { f(); ok(false, m); } catch (e) { ok(true, m); } };

const fred = "observation_date,DGS10\n2025-01-02,4.57\n2025-01-03,.\n2025-01-06,4.62\n2025-01-07,\n";
const r = parseFredCsv(fred);
ok(r.length === 2 && r[1].value === 4.62 && r[1].date === "2025-01-06", "FRED: missing '.' and empty skipped");
ok(parseFredCsv("DATE,DFF\n2024-12-31,4.33\n").length === 1, "FRED: old DATE header");
throws(() => parseFredCsv("<html>blocked</html>\nx,y"), "FRED: HTML page rejected");

const ecb = 'KEY,FREQ,TIME_PERIOD,OBS_VALUE,TITLE\nFM.B.U2,B,2024-12-18,3.0,"Deposit facility, rate"\nFM.B.U2,B,2025-01-29,2.75,"Deposit facility, rate"\n';
const e = parseEcbCsv(ecb);
ok(e.length === 2 && e[1].value === 2.75, "ECB: quoted comma in title handled");
throws(() => parseEcbCsv("a,b\n1,2"), "ECB: wrong header rejected");

const cpi = [];
for (let m = 1; m <= 13; m++) { const y = m === 13 ? 2025 : 2024, mm = m === 13 ? 1 : m; cpi.push({ date: y + "-" + String(mm).padStart(2, "0") + "-01", value: m === 13 ? 103 : (m === 1 ? 100 : 101) }); }
const yy = yoy(cpi);
ok(yy.length === 1 && yy[0].date === "2025-01-01" && yy[0].value === 3, "YoY 100 → 103 = 3 %");

const at = "2025-02-01T06:17:00.000Z";
const d10 = SERIES.find((s) => s.id === "us10y");
const ent = buildEntry(d10, r, at);
ok(ent.value === 4.62 && ent.prev === 4.57 && ent.prevDate === "2025-01-02" && ent.source === "FRED (St. Louis Fed)", "entry latest + previous + source");
ok(buildEntry(d10, [], at) === null, "no rows → no entry (never invented)");
const one = buildEntry(d10, [r[0]], at);
ok(one.prev === null && one.prevDate === null, "single row → prev null");

const doc = { version: 1, generatedAt: at, series: [ent] };
ok(validateMacro(doc) === true, "valid document");
ok(validateMacro({ version: 1, generatedAt: null, series: [] }) === true, "empty document valid (shows 'unavailable')");
throws(() => validateMacro({ ...doc, extra: 1 }), "extra top key rejected");
throws(() => validateMacro({ ...doc, series: [{ ...ent, value: "4.6" }] }), "string value rejected");
throws(() => validateMacro({ ...doc, series: [{ ...ent, source: "x" }] }), "wrong source rejected");
throws(() => validateMacro({ ...doc, series: [{ ...ent, note: "<script>" }] }), "extra series key rejected");
throws(() => validateMacro({ ...doc, series: [ent, ent] }), "duplicate id rejected");
throws(() => validateMacro({ ...doc, series: [{ ...ent, id: "evil" }] }), "unknown id rejected");

ok(SERIES.every((s) => !/key=|api_key|token/i.test(fetchUrl(s))), "no API key in any URL");
ok(SERIES.every((s) => /^https:\/\//.test(fetchUrl(s)) && /^https:\/\//.test(s.url)), "https only");


// v4.0.0: BLS release calendar (iCalendar, US Eastern times → UTC)
ok(new Date(easternToUtc(2025, 1, 15, 8, 30)).toISOString() === "2025-01-15T13:30:00.000Z", "ET winter: 08:30 ET = 13:30 UTC");
ok(new Date(easternToUtc(2025, 7, 15, 8, 30)).toISOString() === "2025-07-15T12:30:00.000Z", "ET summer: 08:30 ET = 12:30 UTC");
ok(new Date(easternToUtc(2025, 3, 7, 8, 30)).toISOString() === "2025-03-07T13:30:00.000Z", "before DST start (9 Mar 2025)");
ok(new Date(easternToUtc(2025, 3, 10, 8, 30)).toISOString() === "2025-03-10T12:30:00.000Z", "after DST start");
ok(new Date(easternToUtc(2025, 11, 3, 8, 30)).toISOString() === "2025-11-03T13:30:00.000Z", "after DST end (2 Nov 2025)");
const ics = ["BEGIN:VCALENDAR", "VERSION:2.0",
  "BEGIN:VEVENT", "SUMMARY:Consumer Price Index for December 2024", "DTSTART;TZID=US-Eastern:20250115T083000", "END:VEVENT",
  "BEGIN:VEVENT", "SUMMARY:Employment Situation for Decem", " ber 2024", "DTSTART;TZID=US-Eastern:20250110T083000", "END:VEVENT",
  "BEGIN:VEVENT", "SUMMARY:Producer Price Index for December 2024", "DTSTART:20250114T133000Z", "END:VEVENT",
  "BEGIN:VEVENT", "SUMMARY:County Employment and Wages", "DTSTART;TZID=US-Eastern:20250112T100000", "END:VEVENT",
  "BEGIN:VEVENT", "SUMMARY:Consumer Price Index (all-day)", "DTSTART;VALUE=DATE:20250116", "END:VEVENT",
  "BEGIN:VEVENT", "SUMMARY:Consumer Price Index far future", "DTSTART;TZID=US-Eastern:20260115T083000", "END:VEVENT",
  "END:VCALENDAR"].join("\r\n");
const ev = parseBlsIcs(ics, Date.UTC(2025, 0, 9));
ok(ev.length === 3, "BLS: 3 key releases kept (other releases, all-day entries and far-future ones dropped) – got " + ev.length);
ok(ev[0].id === "nfp" && ev[0].time === "2025-01-10T13:30:00.000Z", "BLS: folded SUMMARY line read, NFP 08:30 ET → 13:30 UTC, sorted");
ok(ev[1].id === "ppi" && ev[1].time === "2025-01-14T13:30:00.000Z", "BLS: UTC time kept as is");
ok(ev[2].id === "cpi" && ev[2].source === "BLS" && ev[2].sourceUrl === EVENTS_PAGE, "BLS: source + link on every event");
ok(parseBlsIcs("<html>blocked</html>", Date.now()).length === 0 && parseBlsIcs("", Date.now()).length === 0, "BLS: broken/blocked file → no events");
const withEv = { version: 1, generatedAt: null, series: [], events: ev, eventsFetchedAt: "2025-01-09T06:17:00.000Z" };
ok(validateMacro(withEv) === true, "events: valid file passes");
throws(() => validateMacro(Object.assign({}, withEv, { events: [Object.assign({}, ev[0], { name: "<b>x</b>" })] })), "events: foreign name rejected");
throws(() => validateMacro(Object.assign({}, withEv, { events: [Object.assign({}, ev[0], { extra: 1 })] })), "events: extra key rejected");
throws(() => validateMacro({ version: 1, generatedAt: null, series: [], events: ev }), "events without eventsFetchedAt rejected");
import fs from "node:fs";
ok(validateMacro(JSON.parse(fs.readFileSync(new URL("../data/macro.json", import.meta.url), "utf8"))) === true, "committed data/macro.json valid");

/* v4.3.0: keyless alternatives when FRED refuses (403 in the Action logs) */
{
  const L = await import("../scripts/macro/macro-lib.mjs");
  const tcsv = "Date,1 Mo,2 Yr,10 Yr,30 Yr\n12/18/2026,4.30,4.81,4.95,5.10\n12/17/2026,4.31,4.71,4.90,5.05\n";
  const t2 = L.parseTreasuryCsv([tcsv], "2 Yr"), ts = L.parseTreasuryCsv([tcsv, "Date,2 Yr,10 Yr\n12/31/2025,4.2,4.5\n"], "10 Yr-2 Yr");
  ok(t2.length === 2 && t2[1].date === "2026-12-18" && t2[1].value === 4.81, "Treasury CSV: 2 Yr, US dates → ISO, sorted");
  ok(ts.length === 3 && ts[0].date === "2025-12-31" && Math.abs(ts[2].value - 0.14) < 1e-9, "Treasury: spread 10 Yr − 2 Yr over two yearly files");
  const ny = L.parseNyFed(JSON.stringify({ refRates: [{ effectiveDate: "2026-12-18", type: "EFFR", percentRate: 4.33 }, { effectiveDate: "2026-12-17", percentRate: 4.32 }] }));
  ok(ny.length === 2 && ny[1].value === 4.33, "NY Fed EFFR JSON");
  const vx = L.parseCboeCsv("DATE,OPEN,HIGH,LOW,CLOSE\n12/17/2026,15,16,14,15.5\n12/18/2026,15.5,17,15,16.2\n");
  ok(vx.length === 2 && vx[1].date === "2026-12-18" && vx[1].value === 16.2, "Cboe VIX history → close");
  const bl = L.parseBlsApi(JSON.stringify({ status: "REQUEST_SUCCEEDED", Results: { series: [{ seriesID: "LNS14000000", data: [{ year: "2026", period: "M11", value: "4.4" }, { year: "2026", period: "M13", value: "9" }, { year: "2026", period: "M10", value: "4.3" }] }] } }));
  ok(bl.length === 2 && bl[1].date === "2026-11-01" && bl[1].value === 4.4, "BLS API v1: monthly rows, annual M13 dropped");
  let threw = false; try { L.parseBlsApi(JSON.stringify({ status: "REQUEST_NOT_PROCESSED" })); } catch (e) { threw = true; }
  ok(threw, "BLS API refusal → error (series left out, never stale)");
  const def = L.SERIES.find((x) => x.id === "us2y"), alt = L.ALT.us2y;
  const e = L.buildEntry(def, t2, "2026-12-19T06:17:00.000Z", alt);
  ok(e.source === "U.S. Treasury" && e.sourceUrl === alt.url && e.value === 4.81, "entry from the alternative names its real source");
  ok(validateMacro({ version: 1, generatedAt: "2026-12-19T06:17:00.000Z", series: [e] }) === true, "alternative source passes the strict schema");
  throws(() => validateMacro({ version: 1, generatedAt: "2026-12-19T06:17:00.000Z", series: [Object.assign({}, e, { source: "Cboe" })] }), "a source not defined for the series is rejected");
  ok(L.altUrls(L.ALT.us10y, Date.UTC(2027, 0, 2)).length === 2 && /2027/.test(L.altUrls(L.ALT.us10y, Date.UTC(2027, 0, 2))[0]), "Treasury: this year + last year (early January)");
  ok(Object.keys(L.ALT).every((k) => L.SERIES.some((x) => x.id === k)) && !L.ALT.usdindex, "alternatives only for known series; dollar index has none (honestly left out)");
  const all = Object.values(L.ALT).flatMap((a) => L.altUrls(a, Date.now())).join(" ");
  ok(!/api_?key|token=|registrationkey/i.test(all), "alternatives need no key");
}

console.log(pass + " passed, " + fail + " failed");
if (fail) process.exit(1);
