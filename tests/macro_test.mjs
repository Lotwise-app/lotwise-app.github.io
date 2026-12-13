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

console.log(pass + " passed, " + fail + " failed");
if (fail) process.exit(1);
