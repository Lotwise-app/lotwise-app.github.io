// v3.8.0 anonymous statistics: source mapping, return category, opt-out / DNT / staging / no code, no personal data in the beacon.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
let pass = 0, fail = 0;
const eq = (a, b, m) => { if (JSON.stringify(a) === JSON.stringify(b)) pass++; else { fail++; console.log("FAIL", m, "got", a, "want", b); } };
const store = {};
const beacons = [];
Object.assign(globalThis, {
  document: { currentScript: null, title: "Lotwise – Rechner", referrer: "https://www.tiktok.com/@x/video/1?secret=1", documentElement: { getAttribute: () => "de" }, readyState: "complete" },
  location: { hostname: "lotwise-app.github.io", pathname: "/de/calculator/", search: "?entry=123&name=max" },
  localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
  screen: { width: 390 },
  LOTWISE_GC_CODE: "lotwise-test",
});
Object.defineProperty(globalThis, "navigator", { value: { sendBeacon: (u) => { beacons.push(u); return true; } }, configurable: true });
const S = require("../src/lotwise-stats.js");
// sources
eq(S._source("https://www.tiktok.com/@a", ""), "tiktok", "tiktok");
eq(S._source("https://www.google.de/search?q=x", ""), "google", "google");
eq(S._source("https://discord.com/channels/1", ""), "discord", "discord");
eq(S._source("", "?ref=coach-ali"), "coach-ali", "ref param");
eq(S._source("", "?utm_source=YouTube"), "youtube", "utm");
eq(S._source("https://lotwise-app.github.io/de/", ""), "", "own site");
eq(S._source("https://example.org/path?token=abc", ""), "example.org", "host only, no path/query");
// return categories
const d = new Date(2026, 11, 13);
eq(S._returnCategory(null, d), "new", "new");
eq(S._returnCategory("2026-12-13", d), "today", "today");
eq(S._returnCategory("2026-12-08", d), "7d", "7d");
eq(S._returnCategory("2026-11-20", d), "30d", "30d");
eq(S._returnCategory("2026-01-01", d), "older", "older");
eq(S._returnCategory("garbage", d), "new", "invalid date");
eq(S._cleanPath("/de/calculator/?entry=1#x"), "/de/calculator/", "clean path");
// on
eq(S.reason(), "", "on with code");
eq(S.pageview(), true, "pageview sent");
eq(beacons.length, 2, "pageview + visit-new");
const pv = beacons[0];
eq(pv.startsWith("https://lotwise-test.goatcounter.com/count?"), true, "goatcounter host");
eq(/entry|name=max|secret|token/.test(pv), false, "no query string / personal data in beacon");
eq(pv.includes("r=tiktok") && pv.includes("p=%2Fde%2Fcalculator%2F"), true, "path + source");
eq(beacons[1].includes("p=visit-new"), true, "visit category");
eq(/^\d{4}-\d{2}-\d{2}$/.test(store.lw_last_use), true, "only a date is stored");
// events
eq(S.event("calc", true), true, "calc event");
eq(S.event("calc", true), false, "once per page view");
eq(S.event("unknown"), false, "unknown event refused");
eq(beacons[beacons.length - 1].includes("p=event-calc") && beacons[beacons.length - 1].includes("e=true"), true, "event beacon");
// opt-out
S.setOptOut(true);
eq([S.reason(), S.optedOut(), store.lw_stats_optout], ["optout", true, "1"], "opt-out");
const n = beacons.length;
eq([S.pageview(), S.event("paper-open")], [false, false], "nothing sent when opted out");
eq(beacons.length, n, "no beacon after opt-out");
S.setOptOut(false);
eq(S.reason(), "", "opt back in");
// DNT / GPC
navigator.globalPrivacyControl = true; eq(S.reason(), "dnt", "GPC"); delete navigator.globalPrivacyControl;
navigator.doNotTrack = "1"; eq(S.reason(), "dnt", "DNT"); delete navigator.doNotTrack;
// staging + local
location.pathname = "/staging/de/"; eq(S.reason(), "staging", "staging"); location.pathname = "/de/";
location.hostname = "localhost"; eq(S.reason(), "local", "local"); location.hostname = "lotwise-app.github.io";
// cookies: the script never touches document.cookie
const src = require("node:fs").readFileSync(new URL("../src/lotwise-stats.js", import.meta.url), "utf8");
eq(/document\.cookie|\.cookie\s*=/.test(src), false, "no cookie code");
console.log(`stats_test: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
