// v4.0.0 chart patterns: every pattern positive + near miss + Long↔Short mirror, context, status rules
// (close confirms, wick = possible fakeout), measured-move targets, learning plan with costs, no look-ahead, golden test
// on real Binance candles, speed.
import { createRequire } from "node:module";
import fs from "node:fs";
import { path, POS, MISS, UP } from "./fixtures/pattern-cases.mjs";
import { FIXTURES, load, golden } from "../scripts/gen-pattern-golden.mjs";
const require = createRequire(import.meta.url);
const CP = require("../src/chart-patterns.js");

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const near = (a, b, e) => Math.abs(a - b) <= (e || 1e-6);
const find = (cs, id) => CP.analyze(cs).filter(p => p.id === id);
const lastOf = (cs, id) => { const l = find(cs, id); return l[l.length - 1]; };

// —— 1. every pattern: found, near miss not found, mirrored = the opposite pattern ——
const covered = new Set();
for (const id of Object.keys(POS)) {
  const cs = path(POS[id]);
  const got = find(cs, id);
  ok(got.length > 0, `${id}: found – got ${CP.analyze(cs).map(p => p.id).join(",") || "none"}`);
  covered.add(id);
  ok(!find(path(MISS[id]), id).length, `${id}: near miss is NOT found`);
  const mid = CP.MIRROR[id] || id;
  const m = find(CP.mirror(cs, 400), mid);
  ok(m.length > 0, `${id}: mirrored price → ${mid}`);
  covered.add(mid);
  if (got.length && m.length) {
    const a = got[got.length - 1], b = m[m.length - 1];
    ok(a.from === b.from && a.last === b.last && a.status === b.status, `${id} ↔ ${mid}: same candles and status (${a.status}/${b.status})`);
    if (a.target != null && b.target != null) ok(near(a.target, 400 - b.target, 1e-6), `${id} ↔ ${mid}: mirrored target`);
  }
}
const missing = Object.keys(CP.DEF).filter(id => !covered.has(id));
ok(missing.length === 0, "every chart pattern has a positive test: missing " + missing.join(","));

// —— 2. context: reversal patterns need the opposite prior trend ——
const dbAfterRise = path([...UP, [40, 130], [48, 120.2], [58, 132], [66, 140]].map(([i, p], k) => [i, k === 6 ? 130 : k === 7 ? 120 : p]));
ok(!find(dbAfterRise, "doubleBottom").length, "context: a double-bottom shape after a RISE is not a double bottom (no fall to reverse)");
const db = lastOf(path(POS.doubleBottom), "doubleBottom");
ok(db.ctx === "down" && db.type === "reversal", `context: double bottom shows prior trend 'down' (${db.ctx}, ${db.ctxSrc})`);
const fw = lastOf(path(POS.fallingWedge), "fallingWedge");
ok(fw.type === "reversal" && fw.ctx === "down", "context: falling wedge after a fall = reversal");
const cup = lastOf(path(POS.cupHandle), "cupHandle");
ok(cup.ctx === "up" && cup.type === "continuation", "context: cup & handle after a rise = continuation");

// —— 3. measured-move targets (real prices) ——
ok(near(db.target - db.level, db.level - db.stop, 1e-6) && near(db.stop, Math.min(db.points[0].p, db.points[2].p)), `double bottom: target = neckline + height (e ${db.level} s ${db.stop} t ${db.target})`);
const hs = lastOf(CP.mirror(path(POS.inverseHeadShoulders), 400), "headShoulders");
{ const [, n1, head, n2] = hs.points; const k = (n2.p - n1.p) / (n2.i - n1.i), neckAtHead = n1.p + k * (head.i - n1.i);
  ok(near(hs.level - hs.target, head.p - neckAtHead, 1e-6), `head & shoulders: target = neckline − (head − neckline) (${(hs.level - hs.target).toFixed(2)} vs ${(head.p - neckAtHead).toFixed(2)})`); }
const tb = lastOf(path(POS.tripleBottom), "tripleBottom");
ok(near(tb.target - tb.level, tb.height, 1e-6) && tb.height > 0, "triple bottom: target = neckline + height");
for (const id of ["ascTriangle", "symTriangle", "expTriangle", "rectangle"]) {
  const p = find(path(POS[id]), id).find(x => x.confirmedAt != null);
  const baseH = p.base.top - p.base.bottom;
  ok(p && near(Math.abs(p.target - p.level), baseH, 1e-6), `${id}: target = HEIGHT of the base (${baseH.toFixed(2)}), not its width (break ${p.breakDir})`);
}
ok(find(path(POS.expTriangle), "expTriangle").some(p => p.breakDir === "down"), "expanding triangle: breaks either way (here down) – two-sided");
const desc = find(CP.mirror(path(POS.ascTriangle), 400), "descTriangle").find(p => p.confirmedAt != null);
ok(desc && desc.breakDir === "down" && near(desc.level - desc.target, desc.base.top - desc.base.bottom, 1e-6), "descending triangle (mirror): break down, target = base height");
ok(fw.target === Math.max(fw.points[0].p, fw.points[1].p) || near(fw.target, fw.points[0].p, 1e-6), `falling wedge: target = start of the wedge (${fw.target} vs ${fw.points[0].p})`);
const rw = lastOf(CP.mirror(path(POS.fallingWedge), 400), "risingWedge");
ok(near(rw.target, 400 - fw.target, 1e-6), "rising wedge: target = start of the wedge (mirror)");
const fl = lastOf(path(POS.bullFlag), "bullFlag");
ok(near(fl.target - fl.level, fl.points[1].p - fl.points[0].p, 1e-6), "bull flag: target = breakout + pole length");
const pn = lastOf(path(POS.bullPennant), "bullPennant");
ok(near(pn.target - pn.level, pn.points[1].p - pn.points[0].p, 1e-6), "pennant: target = breakout + pole length");
ok(!find(path(POS.bullPennant), "bullFlag").length, "a pennant is not also listed as a flag (same pole)");
ok(near(cup.target - cup.level, cup.height, 1e-6) && near(cup.height, cup.level - cup.points[1].p, 1e-6), "cup & handle: target = rim + cup depth");
const rb = lastOf(path(POS.roundingBottom), "roundingBottom");
ok(near(rb.target - rb.level, rb.height, 1e-6) && rb.height >= 4 * rb.atr, "rounding bottom: target = rim + depth");

// —— 4. status: a close confirms, a wick does not; fakeout; retest; volume ——
function dbUntil(extra, volAt) {
  const cs = path([...POS.doubleBottom.slice(0, 8), [58, 139.5]], volAt ? (i => i === volAt ? 400 : 100) : null);
  extra.forEach(([h, l, c, v]) => { const pr = cs[cs.length - 1].c; cs.push({ t: cs.length * 3600000, o: pr, h, l, c, v: v || 100 }); });
  return cs;
}
let p = lastOf(dbUntil([]), "doubleBottom");
ok(p.status === "candidate" && p.trigger != null, `before the break: candidate (${p.status})`);
const trig = p.trigger;
p = lastOf(dbUntil([[trig + 1.5, 139, trig - 0.2]]), "doubleBottom");
ok(p.status === "candidate" && p.wicks === 1, `wick above the neckline, close below → still candidate, possible fakeout (${p.status}, wicks ${p.wicks})`);
p = lastOf(dbUntil([[trig + 1.5, 139, trig + 0.8, 250]]), "doubleBottom");
ok(p.status === "confirmed" && near(p.level, trig), `close above the neckline → confirmed (${p.status})`);
ok(p.vol === "yes" && p.volRatio >= CP.VOL_OK, `break with 2.5× Ø20 volume → volume confirmed (${p.volRatio && p.volRatio.toFixed(2)})`);
p = lastOf(dbUntil([[trig + 1.5, 139, trig + 0.8]]), "doubleBottom");
ok(p.vol === "no", "break with normal volume → volume NOT confirmed");
p = lastOf(dbUntil([[trig + 1.5, 139, trig + 0.8], [trig + 1, trig - 1.2, trig - 0.8]]), "doubleBottom");
ok(p.status === "invalid" && p.reason === "fakeout", `close back below within 3 candles → fakeout (${p.status}/${p.reason})`);
p = lastOf(dbUntil([[trig + 1.5, 139, trig + 0.8], [trig + 2, trig + 0.6, trig + 1.6], [trig + 1.8, trig + 0.1, trig + 1.2]]), "doubleBottom");
ok(p.status === "confirmed" && p.retest === "held", `pull-back to the neckline that closes above → retest held (${p.retest})`);
p = lastOf(dbUntil([[trig + 1.5, 139, trig + 0.8], [trig + 13, trig + 0.6, trig + 12]]), "doubleBottom");
ok(p.status === "target", "high reaches the measured-move target → target reached");
p = lastOf(dbUntil([[trig - 0.5, 128, 128.6]]), "doubleBottom");
ok(p.status === "invalid" && p.reason === "stop", "close below the lows before the break → invalid");

// —— 5. learning plan: Long AND Short, R:R after costs, below 1 marked ——
const pl = CP.plan(db, { feePct: 0.1, slipPct: 0.05 });
ok(pl.long && pl.short, "plan: Long AND Short reading");
ok(pl.long.entry === db.entry && pl.long.target === db.target && pl.long.stop < db.stop, "plan long (textbook reading): entry = confirming close, stop below the lows − buffer, target measured move");
ok(pl.short.side === "short" && pl.short.entry === db.stop && pl.short.stop > db.entry, "plan short (opposite reading): only if price closes below the lows");
ok(pl.long.rrNet < pl.long.rr, `costs lower the R:R (${pl.long.rr.toFixed(2)} → ${pl.long.rrNet.toFixed(2)})`);
const bad = CP.plan(db, { feePct: 15 });
ok(bad.long.rrBelow1 === true && bad.long.costShare > 0.2, "plan: high costs → R:R below 1 marked, cost share > 20 %");
const tri = find(path(POS.symTriangle), "symTriangle").find(x => x.confirmedAt != null), tp = CP.plan(tri, {});
ok(tp.long && tp.short && near(tp.long.target - tp.long.entry, tri.base.top - tri.base.bottom, 1e-6) && near(tp.short.entry - tp.short.target, tri.base.top - tri.base.bottom, 1e-6), "plan triangle: both breaks, target = base height each way");

// —— 6. overlay: at most 2 active, no overlap ——
const real = load("btcusdt-1h-2024q1").slice(0, 1000);
for (let t = 200; t < 1000; t += 50) {
  const act = CP.pickActive(CP.analyze(real, t), 2);
  if (act.length > 2 || act.some((a, k) => act.some((b, j) => j !== k && !(a.last < b.from || a.from > b.last)))) { ok(false, "pickActive at " + t); break; }
}
ok(true, "overlay picks at most 2 active patterns that do not overlap");

// —— 7. no look-ahead: as-of a candle = the same with the future cut off or changed ——
let same = true;
for (const f of FIXTURES) {
  const cs = load(f).slice(0, 700);
  for (let t = 150; t < 700; t += 61) {
    const a = JSON.stringify(CP.analyze(cs, t));
    const b = JSON.stringify(CP.analyze(cs.slice(0, t + 1), t));
    const poisoned = cs.map((c, i) => i > t ? { t: c.t, o: c.o * 3, h: c.h * 5, l: c.l / 5, c: c.c / 2, v: 1e9 } : c);
    const c2 = JSON.stringify(CP.analyze(poisoned, t));
    if (a !== b || a !== c2) { same = false; console.log("look-ahead diff", f, t); break; }
  }
}
ok(same, "no look-ahead: result as of candle t ignores everything after t (cut off and changed future), Live = Replay");

// —— 7b. no backdated confirmation: a pattern is confirmed only on or after the candle it became known (foundAt),
// and cutting the data right after that candle gives the same confirmation (Live = Replay, entry = real close)
for (const f of FIXTURES) {
  const cs = load(f).slice(0, 1000), all = CP.analyze(cs);
  const bad = all.filter(p => p.confirmedAt != null && p.confirmedAt < p.foundAt);
  ok(bad.length === 0, `${f}: no confirmation before the pattern was known (${bad.length})`);
  const sample = all.filter(p => p.confirmedAt != null).slice(0, 25);
  const same = sample.filter(p => { const q = CP.analyze(cs.slice(0, p.confirmedAt + 1)).find(x => x.id === p.id && x.from === p.from && x.last === p.last); return q && q.confirmedAt === p.confirmedAt && Math.abs(q.entry - cs[p.confirmedAt].c) < 1e-9; });
  ok(sample.length > 5 && same.length === sample.length, `${f}: confirmation and entry (= close) identical with the future cut off (${same.length}/${sample.length})`);
}

// —— 8. golden test on real candles + speed ——
const G = JSON.parse(fs.readFileSync(new URL("./fixtures/real/golden-patterns.json", import.meta.url)));
for (const f of FIXTURES) {
  const g = golden(f);
  ok(JSON.stringify(g.chart) === JSON.stringify(G[f].chart), `golden ${f}: chart patterns unchanged (${g.chart.length})`);
  ok(JSON.stringify(g.candles) === JSON.stringify(G[f].candles), `golden ${f}: candle patterns unchanged (${g.candles.length})`);
  ok(g.chart.length >= 10 && g.chart.some(x => x[3] === "target") && g.chart.some(x => x[3] === "invalid"), `golden ${f}: real data has hits AND failures`);
}
const CA = require("../src/candle-patterns.js");
let worst = 0;
for (const f of FIXTURES) {
  const cs = load(f).slice(0, 1000), t0 = performance.now();
  CP.analyze(cs); CA.scan(cs, { gaps: true });
  worst = Math.max(worst, performance.now() - t0);
}
ok(worst < 150, `all chart + candle patterns on 1,000 real candles in ${worst.toFixed(1)} ms (< 150)`);

// —— 9. statistics: own backtest, R after costs, small-sample warning ——
const mkP = (id, st, reason, entry, stop, exit, vol, retest) => ({ id, status: st, reason, confirmedAt: st === "candidate" ? null : 1, breakDir: "up", entry, stop, exit, vol, retest });
const S = CP.stats([
  mkP("doubleBottom", "target", null, 100, 95, 110, "yes", "held"),
  mkP("doubleBottom", "invalid", "stop", 100, 95, 95, "no", "none"),
  mkP("doubleBottom", "invalid", "fakeout", 100, 95, 98, "no", "failed"),
  mkP("doubleBottom", "candidate", null, null, 95, null, null, "none")
], { feePct: 0.2, slipPct: 0 });
const sd = S.by.doubleBottom.all;
ok(sd.found === 4 && sd.confirmed === 3 && sd.target === 1 && sd.stop === 1 && sd.fakeout === 1 && sd.closed === 3, "stats: found / confirmed / target / stop / fakeout counted");
ok(near(sd.avgR, ((10 - 0.2) / 5 + (-5 - 0.2) / 5 + (-2 - 0.2) / 5) / 3, 1e-9), `stats: Ø R after fees (${sd.avgR.toFixed(3)})`);
ok(near(sd.hit, 1 / 3) && sd.small === true && S.minN === 30, "stats: target-before-stop share, fewer than 30 closed → small sample");
ok(S.by.doubleBottom.volYes.closed === 1 && S.by.doubleBottom.volNo.closed === 2 && S.by.doubleBottom.retestHeld.target === 1, "stats: split by volume confirmation and retest");
const realS = CP.stats(CP.analyze(load("btcusdt-1d-2022-2024")), { feePct: 0.1 });
ok(realS.all.closed > 0 && realS.all.closed === realS.all.target + realS.all.stop + realS.all.fakeout, `stats on real BTC 1d: ${realS.all.closed} closed, every one is target, stop or fakeout`);

console.log(`chart_patterns_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
