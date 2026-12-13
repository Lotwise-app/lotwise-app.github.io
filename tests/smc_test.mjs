// v3.7.0 SMC engine: handcrafted candle sequences for every concept, LONG and SHORT (mirrored), edge cases,
// no look-ahead (incremental = complete), same detectors as the course (LearnMath), performance.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const LM = require("../src/learn-math.js");
globalThis.LearnMath = LM;
const S = require("../src/smc.js");

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL", m); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m} (got ${JSON.stringify(a)}, want ${JSON.stringify(b)})`);
const near = (a, b, m) => ok(Math.abs(a - b) < 1e-9, `${m} (got ${a}, want ${b})`);
const C = (o, h, l, c) => ({ o, h, l, c });
const fromCloses = (cl, w = 0.3, start = 100) => { let p = start; return cl.map((c) => { const o = p; p = c; return c >= o ? { o, h: c + w, l: o - w / 3, c } : { o, h: o + w / 3, l: c - w, c }; }); };
const K = 400; // mirror: price p → K − p turns every LONG case into the same SHORT case
const mirror = (cs) => cs.map((x) => ({ o: K - x.o, h: K - x.l, l: K - x.h, c: K - x.c }));
const flip = (d) => ({ up: "down", down: "up", high: "low", low: "high" }[d] || d);
const find = (eng, kind, pred) => eng.events.filter((e) => e.kind === kind && (!pred || pred(e)));

function bothSides(name, cs, check) {
  check(S.run(cs), { side: "LONG", P: (p) => p, D: (d) => d, H: "high", L: "low" }, name + " LONG");
  check(S.run(mirror(cs)), { side: "SHORT", P: (p) => K - p, D: flip, H: "low", L: "high" }, name + " SHORT");
}

/* ---------- A: swing, wick-only break (sweep, no BOS), BOS on the close ---------- */
const A = [C(10, 11, 9, 10.5), C(10.5, 12, 10, 11.5), C(11.5, 14, 11, 13), C(13, 13.5, 12, 12.5), C(12.5, 13, 11.5, 12), C(12, 12.5, 10.5, 11), C(11, 11.8, 10, 10.5),
  C(10.5, 12, 10.4, 11.8), C(11.8, 13, 11.5, 12.8), C(12.8, 14.5, 12.6, 13.9), C(13.9, 15.5, 13.8, 15.2)];
bothSides("A", A, (e, s, n) => {
  const sw = find(e, "swing", (x) => x.type === s.H)[0];
  ok(sw && sw.i === 2 && sw.confirmedAt === 4 && Math.abs(sw.price - s.P(14)) < 1e-9, n + ": swing at candle 2 confirmed after 2 right candles (candle 4)");
  ok(e.snapshot(3).every((x) => x.kind !== "swing"), n + ": swing not visible at candle 3 (not yet confirmed)");
  ok(find(e, "BOS").every((x) => x.i !== 9) && find(e, "CHoCH").length === 0, n + ": wick beyond the swing without a close beyond is NOT a BOS");
  const swp = find(e, "SWP")[0];
  ok(swp && swp.i === 9 && Math.abs(swp.level - s.P(14)) < 1e-9 && swp.dir === s.D("down"), n + ": wick beyond + close back inside = sweep (candle 9)");
  const bos = find(e, "BOS")[0];
  ok(bos && bos.i === 10 && bos.confirmedAt === 10 && bos.dir === s.D("up") && bos.swingI === 2 && Math.abs(bos.level - s.P(14)) < 1e-9 && Math.abs(bos.close - s.P(15.2)) < 1e-9,
    n + ": BOS at the close of candle 10, level = swing 2, close recorded");
  ok(e.snapshot(9).every((x) => x.kind !== "BOS"), n + ": BOS not visible before its close");
});

/* ---------- B: displacement → OB → mitigated → invalid → CHoCH → breaker; retest; premium/discount ---------- */
const B = fromCloses([100, 100.8, 101.5, 102.5, 101.8, 101, 100.2, 99.5, 98.8, 99.5, 100.2, 100.9, 100.0, 104.0, 104.6, 105.0, 104.3, 103.4, 102.4, 101.0, 99.0, 98.0, 98.6, 99.4, 100.3, 99.2]);
bothSides("B", B, (e, s, n) => {
  const d = find(e, "DISP", (x) => x.i === 13)[0];
  ok(d && d.dir === s.D("up") && d.mult >= 1.5 && d.wickPct <= 35, n + `: candle 13 is a displacement (body ${d && d.mult.toFixed(2)} × ATR ≥ 1.5, small wicks)`);
  const ob = find(e, "OB")[0];
  ok(ob && ob.i === 12 && ob.confirmedAt === 13 && ob.dispI === 13 && ob.breakKind === "BOS" && ob.dir === s.D("up"), n + ": OB = last opposite candle (12) before the displacement that broke structure");
  ok(ob && Math.abs(Math.max(ob.top, ob.bottom) - Math.max(s.P(101), s.P(99.7))) < 1e-9 && Math.abs(Math.min(ob.top, ob.bottom) - Math.min(s.P(101), s.P(99.7))) < 1e-9, n + ": OB zone = high–low of candle 12");
  ok(ob && ob.mitigatedAt === 19 && ob.invalidAt === 20, n + ": OB mitigated at 19 (first touch), invalid at 20 (close beyond)");
  const st = (k) => e.snapshot(k).find((x) => x.id === ob.id).status;
  eq([st(13), st(18), st(19), st(20)], ["fresh", "fresh", "mitigated", "invalid"], n + ": OB status over time");
  const ch = find(e, "CHoCH")[0];
  ok(ch && ch.i === 21 && ch.dir === s.D("down") && ch.trendBefore === s.D("up"), n + ": CHoCH = first close against the structure (candle 21)");
  const brk = find(e, "BRK")[0];
  ok(brk && brk.fromOb === ob.id && brk.confirmedAt === 21 && brk.dir === s.D("down") && brk.obInvalidAt === 20 && brk.breakKind === "CHoCH", n + ": invalid OB + structure break → breaker in the opposite role");
  ok(brk && brk.mitigatedAt === 23 && e.snapshot(20).every((x) => x.kind !== "BRK"), n + ": breaker not before the structure break, mitigated at 23");
  const rt = find(e, "RT", (x) => x.breakI === 13)[0];
  ok(rt && rt.i === 18 && rt.held === false, n + ": retest of the broken level at 18 (closed back through it → held = false)");
  const pd = e.premiumDiscount();
  ok(pd && Math.abs(pd.eq - (pd.hi + pd.lo) / 2) < 1e-9 && pd.zone === (s.side === "LONG" ? "discount" : "premium"), n + `: premium/discount from the last swing range (${pd && pd.zone}, ${pd && pd.pos.toFixed(1)} %)`);
});

// breaker only with a structure break: same data, but the drop stops above the swing low → OB invalid, NO breaker
const B2 = fromCloses([100, 100.8, 101.5, 102.5, 101.8, 101, 100.2, 99.5, 98.8, 99.5, 100.2, 100.9, 100.0, 104.0, 104.6, 105.0, 104.3, 103.4, 102.4, 101.0, 99.0, 99.3, 99.9, 100.5]);
bothSides("B2", B2, (e, s, n) => {
  ok(find(e, "OB")[0].invalidAt === 20 && find(e, "BRK").length === 0, n + ": OB invalid without a structure break → no breaker");
});

/* ---------- C: inducement (internal swing swept before the zone) ---------- */
const Ci = fromCloses([100, 100.8, 101.5, 102.5, 101.8, 101, 100.2, 99.5, 98.8, 99.5, 100.2, 100.9, 100.0, 104.0, 105.5, 106.0, 105.2, 105.9, 104.5, 103.5]);
bothSides("C", Ci, (e, s, n) => {
  const idm = find(e, "IDM", (x) => x.zoneKind === "OB")[0];
  ok(idm && idm.i === 18 && idm.swingI === 16 && Math.abs(idm.level - s.P(104.9)) < 1e-9 && idm.reachedZone === false, n + ": inducement = internal low 16 swept at 18 before the OB is reached");
  ok(e.snapshot(17).every((x) => x.kind !== "IDM"), n + ": no inducement before the sweep");
});

/* ---------- D: equal highs (tolerance) + sweep of the equal level ---------- */
const Dq = fromCloses([100, 100.6, 101.2, 102.0, 101.3, 100.5, 99.8, 100.5, 101.2, 102.05, 101.4, 100.6, 100.0, 100.9, 101.8, 102.0]);
Dq.push({ o: 102.0, h: 102.6, l: 101.7, c: 101.9 });
bothSides("D", Dq, (e, s, n) => {
  const q = find(e, s.side === "LONG" ? "EQH" : "EQL")[0];
  ok(q && q.a === 3 && q.b === 9 && q.confirmedAt === 11 && Math.abs(q.level - s.P(102.35)) < 1e-9, n + ": equal highs/lows = swings 3 and 9 within 0.1 %, level = the extreme");
  const sw = find(e, "SWP", (x) => x.eq === (q && q.id))[0];
  ok(sw && sw.i === 16 && Math.abs(sw.close - s.P(101.9)) < 1e-9, n + ": sweep of the equal level at 16 (wick beyond, close back inside)");
});
// tolerance boundary: 0.1 % of 102.35 = 0.10235 → 102.35 vs 102.24 (diff 0.11) is NOT equal; ATR mode
{
  const cs = fromCloses([100, 100.6, 101.2, 102.0, 101.3, 100.5, 99.8, 100.5, 101.2, 101.94, 101.4, 100.6, 100.0]);
  ok(find(S.run(cs), "EQH").length === 1, "D tolerance: highs 102.3 / 102.24 (0.06 apart, limit 0.1 % = 0.102) → equal");
}
{
  const cs = fromCloses([100, 100.6, 101.2, 102.0, 101.3, 100.5, 99.8, 100.5, 101.2, 101.89, 101.4, 100.6, 100.0]);
  const e = S.run(cs);
  const h = find(e, "swing", (x) => x.type === "high").map((x) => x.price);
  ok(h.length === 2 && Math.abs(h[0] - h[1]) > h[1] * 0.001 && find(e, "EQH").length === 0, `D tolerance: ${h.join(" / ")} differ by more than 0.1 % → not equal`);
  const e2 = S.run(cs, { eqTolAtr: 1 });
  ok(find(e2, "EQH").length === 1 && find(e2, "EQH")[0].tolMode === "atr", "D tolerance: same highs equal with 1 × ATR tolerance");
}
{ // exactly at the limit counts as equal
  const a = 100, b = a * 1.001;
  const cs = [C(99, 99.5, 98.5, 99), C(99, 99.6, 98.6, 99.2), C(99.2, a, 99, 99.5), C(99.5, 99.7, 98.8, 99), C(99, 99.4, 98.5, 98.8), C(98.8, 99.5, 98.4, 99.3), C(99.3, b, 99, 99.6), C(99.6, 99.8, 98.9, 99.1), C(99.1, 99.4, 98.7, 98.9)];
  const e = S.run(cs);
  ok(find(e, "EQH").length === 1, "D tolerance: difference exactly 0.1 % counts as equal (≤)");
}

/* ---------- E: ties – equal neighbour highs are not a swing (strict) ---------- */
{
  const cs = [C(9, 10, 8, 9.5), C(9.5, 11, 9, 10.5), C(10.5, 12, 10, 11), C(11, 12, 10.2, 10.8), C(10.8, 11, 9.8, 10), C(10, 10.5, 9, 9.2), C(9.2, 9.8, 8.5, 9)];
  ok(find(S.run(cs), "swing", (x) => x.type === "high").length === 0, "E: two equal highs side by side → no swing high (strictly higher required)");
  ok(find(S.run(mirror(cs)), "swing", (x) => x.type === "low").length === 0, "E: two equal lows side by side → no swing low");
}

/* ---------- F: FVG open → partially filled (%) → filled (time), LONG + SHORT ---------- */
{
  const cs = [C(10, 10.5, 9.5, 10.2), C(10.2, 10.6, 9.9, 10.4), C(10.4, 11, 10.3, 10.9), // FVG c1 = 2? no: build explicitly
    C(10.9, 11.0, 10.8, 10.95), C(10.95, 12.5, 10.9, 12.4), C(12.4, 13, 12.0, 12.8), C(12.8, 13.1, 12.5, 12.9), C(12.9, 13.0, 11.5, 11.6), C(11.6, 12.2, 10.95, 12.0)];
  bothSides("F", cs, (e, s, n) => {
    const f = find(e, "FVG", (x) => x.i === 3)[0];
    ok(f && f.c3 === 5 && f.confirmedAt === 5 && Math.abs(Math.min(f.top, f.bottom) - Math.min(s.P(11.0), s.P(12.0))) < 1e-9, n + ": FVG candle 1 high 11.0 / candle 3 low 12.0 → gap 11.0–12.0, known at candle 3's close");
    ok(e.snapshot(4).every((x) => x.id !== (f && f.id)), n + ": FVG not visible before candle 3 closed");
    const at = (k) => e.snapshot(k).find((x) => x.id === f.id);
    eq([at(5).status, at(6).status], ["open", "open"], n + ": open while price stays away");
    ok(at(7).status === "partial" && Math.abs(at(7).fill - 50) < 1e-9, n + `: candle 7 reaches 11.5 → partially filled ${at(7).fill.toFixed(1)} %`);
    ok(at(8).status === "filled" && f.filledAt === 8, n + ": candle 8 reaches 10.95 → fully filled at candle 8");
    ok(LM.fvgFillIndex(s.side === "LONG" ? cs : mirror(cs), { c3: 5, kind: s.side === "LONG" ? "bull" : "bear", top: f.top, bottom: f.bottom }) === 8, n + ": same fill candle as the course library");
  });
}

/* ---------- G: BOS vs CHoCH are distinct (continuation vs first break against the structure) ---------- */
bothSides("G", B, (e, s, n) => {
  const bos = find(e, "BOS"), ch = find(e, "CHoCH");
  ok(bos.every((x) => x.trendBefore !== flip(x.dir) || x.trendBefore === "sideways") && ch.every((x) => x.trendBefore === flip(x.dir)), n + ": BOS goes with the structure, CHoCH against it");
});

/* ---------- H: options – swing length 2–5, OB body zone, FVG minimum size ---------- */
{
  const e3 = S.run(B, { swingLen: 3 });
  ok(find(e3, "swing").every((x) => x.confirmedAt === x.i + 3), "H: swing length 3 → confirmed 3 candles after the pivot");
  const eb = S.run(B, { obBody: true });
  const ob = find(eb, "OB")[0];
  ok(ob && ob.top === Math.max(B[12].o, B[12].c) && ob.bottom === Math.min(B[12].o, B[12].c), "H: OB body option uses open/close");
  const big = S.run(B, { fvgMinAtr: 1 });
  ok(find(big, "FVG").every((x) => x.top - x.bottom >= big.atr[x.c3] - 1e-12) && find(big, "FVG").length < find(S.run(B), "FVG").length, "H: FVG minimum size in ATR filters small gaps");
  ok(find(S.run(B, { obNeedsDisp: false }), "OB").length >= find(S.run(B), "OB").length, "H: without the displacement rule at least as many OBs");
}

/* ---------- I: random walks – no look-ahead + same detectors as the course ---------- */
function walk(seed, n) {
  let x = seed * 9301 + 49297, p = 100;
  const rnd = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
  const out = [];
  for (let i = 0; i < n; i++) {
    const o = p, c = o * (1 + (rnd() - 0.5) * 0.02 * (rnd() < 0.08 ? 4 : 1));
    out.push({ t: i * 60000, o, h: Math.max(o, c) * (1 + rnd() * 0.004), l: Math.min(o, c) * (1 - rnd() * 0.004), c });
    p = c;
  }
  return out;
}
const strip = (list) => list.map((e) => JSON.stringify(e));
let laOk = true, laMsg = "";
for (const seed of [1, 2, 3]) for (const len of [2, 3, 5]) {
  const cs = walk(seed, 400), full = S.run(cs, { swingLen: len });
  for (const k of [20, 57, 133, 250, 399]) {
    const part = S.run(cs.slice(0, k + 1), { swingLen: len });
    const a = strip(full.snapshot(k)), b = strip(part.snapshot(k));
    if (a.length !== b.length || a.some((v, j) => v !== b[j])) { laOk = false; laMsg = `seed ${seed} len ${len} k ${k}`; }
    if (full.snapshot(k).some((e) => e.confirmedAt > k || e.i > k)) { laOk = false; laMsg = "future marking"; }
  }
}
ok(laOk, "I: incremental (candles up to k) = complete run seen at k, for swing 2/3/5 and 3 data sets – no look-ahead " + laMsg);
{
  let same = true, msg = "";
  for (const seed of [4, 5, 6, 7]) {
    const cs = walk(seed, 500), e = S.run(cs);
    const sw = find(e, "swing").map((x) => [x.i, x.type, x.price]).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1));
    const lw = LM.findSwings(cs).map((x) => [x.i, x.type, x.price]);
    const br = e.events.filter((x) => x.kind === "BOS" || x.kind === "CHoCH").map((x) => [x.kind, x.dir, x.i, x.level, x.swingI]);
    const lb = LM.findStructureBreaks(cs).map((x) => [x.type, x.dir, x.i, x.level, x.swingI]);
    const fv = find(e, "FVG").map((x) => [x.i, x.top, x.bottom]).sort((a, b) => a[0] - b[0]);
    const lf = []; for (let i = 0; i + 2 < cs.length; i++) { const f = LM.fvgAt(cs, i); if (f) lf.push([f.i, f.top, f.bottom]); }
    const so = LM.findSweeps(cs).map((x) => [x.i, x.dir, x.level]);
    const ss = find(e, "SWP").map((x) => [x.i, x.dir, x.level]).sort((a, b) => a[0] - b[0]);
    if (JSON.stringify(sw) !== JSON.stringify(lw)) { same = false; msg = "swings " + seed; }
    if (JSON.stringify(br) !== JSON.stringify(lb)) { same = false; msg = "breaks " + seed; }
    if (JSON.stringify(fv) !== JSON.stringify(lf)) { same = false; msg = "fvg " + seed; }
    if (JSON.stringify(ss) !== JSON.stringify(so)) { same = false; msg = "sweeps " + seed; }
    // OB candle choice = the course rule, plus the displacement condition
    const lo = new Set(LM.findOrderBlocksAll(cs).map((x) => x.i));
    if (find(e, "OB").some((x) => !lo.has(x.i))) { same = false; msg = "ob " + seed; }
  }
  ok(same, "I: swings, BOS/CHoCH, FVGs, sweeps = LearnMath (course figures + lexicon); OBs ⊆ course OBs (+ displacement) " + msg);
}
ok(S.LM === LM, "I: the engine uses the course library object itself");

// I2: market-shaped series (BTC-, ETH-, XAU-like price level and volatility) on 5m / 15m / 1h / 4h.
// The sandbox has no exchange access, so these are generated – real fixtures are listed as open in QA_REPORT.
// Live path = candle-by-candle push(); replay/full path = one run over all candles; both must agree at every k.
function market(sym, tfMin, n) {
  const P = { BTC: [97000, 0.0042], ETH: [3600, 0.0055], XAU: [2650, 0.0016] }[sym];
  let x = (sym.charCodeAt(0) * 131 + tfMin * 7) % 233280, p = P[0], drift = 0;
  const rnd = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
  const vol = P[1] * Math.sqrt(tfMin / 60), out = [];
  for (let i = 0; i < n; i++) {
    if (i % 60 === 0) drift = (rnd() - 0.5) * vol * 0.5;
    const v = vol * (rnd() < 0.07 ? 2.6 : 1) * (0.6 + rnd() * 0.8);
    const o = p, c = o * (1 + drift + (rnd() - 0.5) * 2 * v);
    out.push({ t: 1.7e12 + i * tfMin * 60000, o, h: Math.max(o, c) * (1 + rnd() * v * 0.5), l: Math.min(o, c) * (1 - rnd() * v * 0.5), c });
    p = c;
  }
  return out;
}
{
  let okAll = true, msg = "", cases = 0;
  for (const sym of ["BTC", "ETH", "XAU"]) for (const tf of [5, 15, 60, 240]) {
    const cs = market(sym, tf, 600), full = S.run(cs);
    const live = new S.Engine();
    for (let k = 0; k < cs.length; k++) {
      live.push(cs[k]);
      if (k % 37 === 0 || k === cs.length - 1) {
        cases++;
        const a = strip(full.snapshot(k)), b = strip(live.snapshot(k));
        if (a.length !== b.length || a.some((v, j) => v !== b[j])) { okAll = false; msg = `${sym} ${tf}m k ${k}`; break; }
        if (live.snapshot(k).some((e) => e.confirmedAt > k || e.i > k)) { okAll = false; msg = `${sym} ${tf}m future mark at ${k}`; break; }
        const pa = JSON.stringify(full.premiumDiscountAt(k)), pb = JSON.stringify(live.premiumDiscountAt(k));
        if (pa !== pb) { okAll = false; msg = `${sym} ${tf}m P/D k ${k}`; break; }
      }
    }
  }
  ok(okAll && cases > 150, `I2: live (push per candle) = replay (full run) for BTC/ETH/XAU-like data on 5m/15m/1h/4h (${cases} checkpoints) ${msg}`);
}

/* ---------- K: premium/discount as of a candle; shared engine per candle array ---------- */
{
  const e = S.run(B);
  const pd = e.premiumDiscountAt(25);
  ok(pd && Math.abs(pd.hi - 105.3) < 1e-9 && Math.abs(pd.lo - 97.7) < 1e-9 && Math.abs(pd.eq - 101.5) < 1e-9 && pd.dir === "down", "K: P/D from the last confirmed swing high 105.3 / low 97.7, 50 % = 101.5, direction of the last break");
  ok(Math.abs(pd.pos - (B[25].c - 97.7) / 7.6 * 100) < 1e-9 && pd.zone === "discount", `K: position ${pd.pos.toFixed(2)} % of the range → discount`);
  ok(Math.abs(pd.ote[0] - (97.7 + 7.6 * 0.62)) < 1e-9 && Math.abs(pd.ote[1] - (97.7 + 7.6 * 0.79)) < 1e-9, "K: OTE 62–79 % of the leg");
  const p15 = e.premiumDiscountAt(15);
  ok(p15 && p15.dir === "up" && p15.lo === 98.5 && p15.hi === 102.8 && p15.confirmedAt <= 15, "K: at candle 15 only swings confirmed by then (102.8 / 98.5) – no look-ahead");
  const cs = walk(21, 300);
  const a = S.forCandles(cs, 150), b = S.forCandles(cs, 299);
  ok(a === b && b.c.length === 300, "K: one engine per candle array, extended when k grows (Replay step)");
  eq(strip(S.forCandles(cs, 100).snapshot(100)), strip(S.run(cs.slice(0, 101)).snapshot(100)), "K: shared engine seen at an earlier candle = fresh engine");
  const cs2 = cs.slice(); cs2[299] = Object.assign({}, cs[299], { c: cs[299].c * 1.01 });
  const live = cs.slice(0, 299).concat([cs[299]]);
  const e1 = S.forCandles(live, 299); live[299] = cs2[299];
  ok(S.forCandles(live, 299) !== e1, "K: changed last candle → engine rebuilt (no stale state)");
}

/* ---------- L: one library – course figures, lexicon, chart, "Why?" use the same engine ---------- */
{
  const fs = await import("node:fs");
  const read = (f) => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
  globalThis.LotwiseSMC = S;
  const F = require("../src/learn-figs.js");
  const CR = require("../src/chart-read.js");
  for (const side of ["long", "short"]) {
    const a = F.analyzeFig("brk", side), cs = a.candles, last = cs.length - 1;
    const snap = S.run(cs).snapshot(last);
    const brk = snap.find((e) => e.kind === "BRK"), ob = snap.find((e) => e.kind === "OB");
    ok(a.smcBrk && brk && a.smcBrk.id === brk.id && a.smcBrk.top === brk.top && a.smcBrk.bottom === brk.bottom, `L ${side}: lesson 4.7b figure breaker = engine breaker`);
    ok(a.smcOb && ob && a.smcOb.invalidAt === ob.invalidAt && ob.invalidAt < brk.confirmedAt, `L ${side}: figure shows OB → invalid → breaker in this order`);
    const z = CR.zones(cs, last, { brk: true, density: "all", history: true }).find((x) => x.type === "brk");
    ok(z && z.top === brk.top && z.bottom === brk.bottom && z.dir === brk.dir, `L ${side}: chart overlay breaker on the figure candles = the figure's breaker`);
    ok(brk.dir === (side === "long" ? "up" : "down"), `L ${side}: long figure = BRK ↑, short figure = BRK ↓`);
    const svg = F.render("brk", side, {});
    ok(svg.indexOf("BRK " + (side === "long" ? "↑" : "↓")) > 0 && svg.indexOf("OB " + (side === "long" ? "↓" : "↑")) > 0, `L ${side}: SVG labels OB and BRK`);
  }
  const src = { chart: read("src/chart-read.js"), figs: read("src/learn-figs.js"), smc: read("src/smc.js") };
  ok(/LotwiseSMC/.test(src.chart) && /LotwiseSMC/.test(src.figs) && /LearnMath/.test(src.smc), "L: chart-read and learn-figs use LotwiseSMC, smc.js uses LearnMath");
  ok(!/function\s+(fvgAt|isSwingHigh|isSwingLow|findStructureBreaks|atrAt)\b/.test(src.smc + src.chart + src.figs), "L: no detector copies outside learn-math.js");
  const trade = read("src/trade/index.html"), learn4 = read("src/learn/4/index.html");
  ok(trade.indexOf("learn-math.js") < trade.indexOf("smc.js") && trade.indexOf("smc.js") < trade.indexOf("chart-read.js"), "L: trade page loads learn-math → smc → chart-read");
  ok(learn4.indexOf("learn-math.js") < learn4.indexOf("smc.js") && learn4.indexOf("smc.js") < learn4.indexOf("learn-figs.js"), "L: course page loads learn-math → smc → learn-figs");
  // lesson + lexicon content
  const vm = await import("node:vm");
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(read("src/learn/course-data.js") + ";this.C=LotwiseLearnCourse;", ctx);
  const C = ctx.C, ch = C.chapters["4.7b"];
  const st4 = C.stages.find((x) => x.chapters.indexOf("4.7b") >= 0);
  ok(st4 && st4.chapters.indexOf("4.7b") === st4.chapters.indexOf("4.7") + 1, "L: Breaker lesson sits right after the Order Block lesson (stage 4)");
  ok(ch && ch.fig === "brk", "L: lesson 4.7b uses the candle figure 'brk' (long + short)");
  for (const lg of ["en", "de", "tr", "ar", "es", "ru", "pt"]) {
    const t = (k) => ch[k] && (ch[k][lg] || (typeof ch[k] === "string" ? ch[k] : null));
    const q = ch.quiz && (ch.quiz[lg] || ch.quiz);
    ok(t("title") && t("body") && t("takeaway") && t("mistake") && Array.isArray(q) && q.length === 2, `L ${lg}: breaker lesson has text, Merksatz, common mistake and 2 quiz questions`);
  }
  const lex = C.lexicon || [];
  const names = lex.map((x) => x.term || x[0] || x.t);
  for (const w of ["Breaker Block", "Mitigation", "Retest", "Equal Highs/Lows"]) ok(JSON.stringify(lex).indexOf(w) >= 0, `L: lexicon has '${w}'`);
  const ACADEX = require("../src/learn/academy-ex.js");
  ok(ACADEX.P["4.7b"] && /b/.test(ACADEX.P["4.7b"].ov) && ACADEX.T["4.7b"] && ACADEX.T["4.7b"].length === 7, "L: Replay exercise for 4.7b with the Breaker overlay, 7 languages");
  ok(/l/.test(ACADEX.P["4.4"].ov) && /p/.test(ACADEX.P["4.8"].ov), "L: lesson 4.4 opens the Liquidity overlay, 4.8 the Premium/Discount overlay");
}

/* ---------- J: performance – 1,000 candles, everything on ---------- */
{
  const cs = walk(11, 1000);
  S.run(cs);
  const t0 = performance.now();
  for (let r = 0; r < 5; r++) { const e = S.run(cs); e.snapshot(); e.premiumDiscount(); }
  const ms = (performance.now() - t0) / 5;
  ok(ms < 100, `J: 1,000 candles, all detectors + snapshot in ${ms.toFixed(1)} ms (< 100 ms)`);
  console.log(`  perf: ${ms.toFixed(1)} ms per 1,000 candles`);
}

console.log(`smc_test: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
