// v4.0.0 day-trading tools: sessions with DST, day lines, round numbers, ORB box + close breakout + fakeout wick,
// liquidity window, news ±15 min, cost check (> 20 %), MTF trend, no look-ahead.
import { createRequire } from "node:module";
import { load } from "../scripts/gen-pattern-golden.mjs";
const require = createRequire(import.meta.url);
const T = require("../src/daytrade.js");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const hm = t => new Date(t).toISOString().slice(11, 16);
const ses = (d, id) => T.sessionsForDay(Date.parse(d)).find(s => s.id === id);

// sessions: real local hours, each with its own DST date
ok(hm(ses("2024-03-08", "newyork").start) === "14:30", "NY 09:30 EST = 14:30 UTC before US DST (8 Mar 2024)");
ok(hm(ses("2024-03-11", "newyork").start) === "13:30", "NY 09:30 EDT = 13:30 UTC after US DST (11 Mar 2024)");
ok(hm(ses("2024-03-29", "london").start) === "08:00", "London 08:00 GMT = 08:00 UTC before UK DST (29 Mar 2024, US already switched)");
ok(hm(ses("2024-04-02", "london").start) === "07:00", "London 08:00 BST = 07:00 UTC after UK DST (2 Apr 2024)");
ok(hm(ses("2024-10-28", "london").start) === "08:00" && hm(ses("2024-10-28", "newyork").start) === "13:30", "late October: UK back on GMT, US still on EDT");
ok(hm(ses("2024-11-04", "newyork").start) === "14:30", "NY back on EST (4 Nov 2024)");
ok(hm(ses("2024-07-01", "asia").start) === "00:00" && hm(ses("2024-12-02", "asia").start) === "00:00", "Tokyo 09:00 = 00:00 UTC all year (no DST)");
ok(hm(ses("2024-07-01", "newyork").end) === "20:00" && hm(ses("2024-07-01", "london").end) === "15:30", "session ends: NY 16:00 local, London 16:30 local");
ok(T.sessionsForDay(Date.parse("2024-07-06")).length === 0, "weekend: no exchange sessions");
ok(T.zonedToUtc("America/New_York", 2024, 3, 10, 3, 0) === Date.parse("2024-03-10T07:00:00Z"), "zonedToUtc on the DST switch day");

// day lines on real BTC 1h candles
const cs = load("btcusdt-1h-2024q1");
const i = cs.findIndex(c => c.t === Date.parse("2024-01-10T15:00:00Z"));
const L = Object.fromEntries(T.dayLines(cs, i).filter(x => x.id !== "round").map(x => [x.id, x.price]));
const prevDay = cs.filter(c => c.t >= Date.parse("2024-01-09") && c.t < Date.parse("2024-01-10"));
ok(L.pdh === Math.max(...prevDay.map(c => c.h)) && L.pdl === Math.min(...prevDay.map(c => c.l)), "previous-day high/low = max/min of the UTC day before");
ok(L.dayOpen === cs.find(c => c.t === Date.parse("2024-01-10T00:00:00Z")).o, "daily open = open of the 00:00 UTC candle");
ok(L.weekOpen === cs.find(c => c.t === Date.parse("2024-01-08T00:00:00Z")).o, "weekly open = open of Monday 00:00 UTC");
ok(T.roundStep(60000) === 1000 && T.roundStep(3700) === 50 && T.roundStep(2650) === 50, "round-number steps: BTC 1,000, ETH 50, gold 50");
ok(JSON.stringify(T.roundNumbers(46420, 2)) === JSON.stringify([45000, 46000, 47000, 48000]), "round numbers around 46,420");
const poisoned = cs.map((c, k) => k > i ? { ...c, h: c.h * 9, l: c.l / 9 } : c);
ok(JSON.stringify(T.dayLines(poisoned, i)) === JSON.stringify(T.dayLines(cs, i)), "day lines ignore candles after asOf");

// ORB: 15-min candles, NY open box 30 min
const s0 = Date.parse("2024-03-12T13:30:00Z"), q = 900000;
const mk = (k, o, h, l, c) => ({ t: s0 + k * q, o, h, l, c, v: 1 });
const orbC = [mk(-1, 99, 100, 98, 99), mk(0, 100, 102, 99, 101), mk(1, 101, 103, 100, 102), mk(2, 102, 103.5, 101, 102.5), mk(3, 102.5, 104, 102, 103.6)];
let r = T.orb(orbC, 2, s0, 30, q);
ok(r.ok && r.top === 103 && r.bottom === 99 && r.complete, `ORB 30: box = high/low of the first two 15-min candles (${r.top}/${r.bottom})`);
r = T.orb(orbC, 3, s0, 30, q);
ok(r.dir === null && r.wicks === 1, "ORB: wick above the box without a close → no breakout, possible fakeout");
r = T.orb(orbC, 4, s0, 30, q);
ok(r.dir === "up" && r.breakAt === 4, "ORB: first close above the box = breakout up");
ok(!T.orb(orbC, 1, s0, 30, q).complete, "ORB: box not complete before the 30 minutes are over (no look-ahead)");
ok(T.orb(orbC, 4, s0, 15, 3600000).reason === "interval", "ORB 15 on 1h candles: refused (interval longer than the box)");
r = T.orb(orbC, 4, s0, 60, q);
ok(r.top === 104 && !r.breakAt, "ORB 60: four candles in the box, no breakout yet");

// liquidity window
const lq = T.liquidity(cs, cs.length - 1, 30);
ok(lq.avg.length === 24 && lq.avg.every(x => x > 0) && Math.max(...lq.rel) === 1, "liquidity: Ø volume for all 24 UTC hours over 30 days, relative to the busiest hour");
const hBusy = lq.rel.indexOf(1);
ok(hBusy >= 12 && hBusy <= 21, `liquidity: busiest UTC hour of BTC in Q1 2024 is during the US session (${hBusy}:00)`);

// news ±15 min
const ev = [{ t: Date.parse("2024-03-12T12:30:00Z"), id: "uscpi" }, { t: Date.parse("2024-03-20T18:00:00Z"), id: "fomc" }];
let n = T.newsWarn(ev, Date.parse("2024-03-12T12:20:00Z"), 15);
ok(n.near.length === 1 && n.near[0].id === "uscpi", "news: 10 min before CPI → warning");
n = T.newsWarn(ev, Date.parse("2024-03-12T12:50:00Z"), 15);
ok(n.near.length === 0 && n.next.id === "fomc", "news: 20 min after → no warning, next = FOMC");

// cost check
let cc = T.costCheck({ entry: 100, target: 101, feePct: 0.1, slipPct: 0.05 });
ok(near(cc.cost, 0.2) && near(cc.share, 0.2) && !cc.warn, "cost check: 0.2 of a 1.0 move = 20 % → no warning yet");
cc = T.costCheck({ entry: 100, target: 100.8, feePct: 0.1, slipPct: 0.05, spread: 0.02 });
ok(cc.warn && cc.share > 0.2, `cost check: costs > 20 % of the target → warning (${(cc.share * 100).toFixed(0)} %)`);
function near(a, b) { return Math.abs(a - b) < 1e-9; }

// MTF: higher-timeframe trend uses only closed higher-TF candles
const d1 = load("btcusdt-1d-2022-2024");
const at = Date.parse("2024-03-10T00:00:00Z");
ok(T.htfTrend(d1, at) === "up", "MTF: daily structure up on 10 Mar 2024");
ok(T.htfTrend(d1, Date.parse("2022-06-20T00:00:00Z")) === "down", "MTF: daily structure down in June 2022");
const k = d1.findIndex(c => c.t === at), pz = d1.map((c, j) => j >= k ? { ...c, h: c.h * 3, l: c.l / 3, c: c.c / 3 } : c);
ok(T.htfTrend(pz, at) === T.htfTrend(d1, at), "MTF: the daily candle that is still running (and later ones) are not used");

console.log(`daytrade_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
