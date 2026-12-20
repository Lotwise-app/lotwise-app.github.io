/* v3.7.0 chart reading (src/chart-read.js): fixed candles, Long AND Short (mirrored series).
   FVG open / partly filled / filled, BOS only on a close, CHoCH, OB valid / invalid, merging, hiding filled zones,
   density limits, label layout without overlap, "Why?" numbers = candle values, same detector library as the course.
   Run: node tests/chart_read_test.mjs */
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LM = require(path.join(ROOT, "src/learn-math.js"));
globalThis.LearnMath = LM;
const CR = require(path.join(ROOT, "src/chart-read.js"));

let pass = 0, failN = 0;
function ok(c, msg) { if (c) pass++; else { failN++; console.log("FAIL " + msg); } }
function is(a, b, msg) { ok(a === b, msg + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }
function near(a, b, msg, eps = 1e-9) { ok(Math.abs(a - b) <= eps, msg + " (got " + a + ", want " + b + ")"); }

const T0 = Date.UTC(2026, 0, 5);
const mk = (rows) => rows.map(([o, h, l, c], i) => ({ t: T0 + i * 3600e3, o, h, l, c, v: 1 }));
// Short side = the same series mirrored at 200 (highs become lows)
const mirror = (cs) => cs.map((k) => ({ t: k.t, o: 200 - k.o, h: 200 - k.l, l: 200 - k.h, c: 200 - k.c, v: 1 }));

// ---------------------------------------------------------------- same library as the course
{
  ok(CR.learnMath === LM, "chart-read uses the learn-math.js detectors (same object)");
  const trade = fs.readFileSync(path.join(ROOT, "src/trade/index.html"), "utf8");
  const learn = fs.readFileSync(path.join(ROOT, "src/learn/index.html"), "utf8");
  ok(/learn-math\.js/.test(learn), "course page loads learn-math.js");
  ok(/learn-math\.js/.test(trade), "trade page loads learn-math.js");
  const a = trade.indexOf("learn-math.js"), b = trade.indexOf("chart-read.js");
  ok(b > a && a > 0, "trade page loads chart-read.js after learn-math.js");
  const src = fs.readFileSync(path.join(ROOT, "src/chart-read.js"), "utf8");
  ok(!/function\s+(fvgAt|findSwings|findStructureBreaks|findOrderBlocks|findSDZones)\b/.test(src), "chart-read has no own detector copies");
}

// ---------------------------------------------------------------- FVG: open → partly filled → filled (Long + Short)
const FVG_ROWS = [
  [100, 101, 99, 100], [100, 101.2, 99.2, 100.4], [100.4, 101, 99.5, 99.8], [99.8, 100.8, 99.1, 100.2], [100.2, 100.9, 99.4, 100],
  [100, 101, 99.5, 100.5],      // 5 c1 (high 101)
  [100.5, 108, 100.4, 107.5],   // 6 c2 impulse
  [107.5, 109, 103, 108],       // 7 c3 (low 103) → gap 101–103
  [108, 110, 105, 109],         // 8 stays above
  [109, 109.5, 102, 104],       // 9 low 102 → 50 %
  [104, 104.5, 100.5, 101]      // 10 trades through 101–103 → filled
];
for (const side of ["long", "short"]) {
  const cs = side === "long" ? mk(FVG_ROWS) : mirror(mk(FVG_ROWS));
  const kind = side === "long" ? "bull" : "bear";
  const f = LM.fvgAt(cs, 5);
  ok(f && f.kind === kind, side + ": FVG found at c1=5 (" + kind + ")");
  near(f.top - f.bottom, 2, side + ": gap height 2");
  let st = CR.fvgState(cs, f, 8);
  is(st.status, "open", side + ": FVG open at bar 8");
  is(st.pct, 0, side + ": 0 % filled at bar 8");
  st = CR.fvgState(cs, f, 9);
  is(st.status, "partial", side + ": FVG partly filled at bar 9");
  is(st.pct, 50, side + ": 50 % filled at bar 9");
  st = CR.fvgState(cs, f, 10);
  is(st.status, "filled", side + ": FVG filled at bar 10");
  is(st.fillI, 10, side + ": fill candle = 10");
  // agrees with the course rule
  is(LM.isFvgFilled(cs, f, 9), false, side + ": course rule – not filled at 9");
  is(LM.isFvgFilled(cs, f, 10), true, side + ": course rule – filled at 10");
  // hiding filled zones / history
  const z9 = CR.zones(cs, 9, { fvg: true, density: "all" }).filter((z) => z.start === 5);
  is(z9.length, 1, side + ": open FVG is shown at bar 9");
  is(z9[0].active, true, side + ": … as active zone");
  const z10 = CR.zones(cs, 10, { fvg: true, density: "all" }).filter((z) => z.start === 5);
  is(z10.length, 0, side + ": filled FVG is hidden by default");
  const h10 = CR.zones(cs, 10, { fvg: true, density: "all", history: true }).filter((z) => z.start === 5);
  is(h10.length, 1, side + ": filled FVG shown with history on");
  is(h10[0].end, 10, side + ": filled FVG box ends at the fill candle");
  is(h10[0].status, "filled", side + ": history status filled");
  // Why? panel numbers = candle values
  const ex = CR.explain(cs, { kind: "fvg", src: f }, 9);
  const row = (k) => ex.rows.find((r) => r.k === k);
  if (side === "long") { is(row("c1High").v, cs[5].h, "long: panel c1 high = candle"); is(row("c3Low").v, cs[7].l, "long: panel c3 low = candle"); }
  else { is(row("c1Low").v, cs[5].l, "short: panel c1 low = candle"); is(row("c3High").v, cs[7].h, "short: panel c3 high = candle"); }
  near(row("gap").v, Math.abs(cs[7][side === "long" ? "l" : "h"] - cs[5][side === "long" ? "h" : "l"]), side + ": panel gap = |c3 − c1|");
  const atr = LM.atrAt(cs, 5, 14);
  near(row("impulse").v, Math.round(Math.abs(cs[6].c - cs[6].o) / atr * 10) / 10, side + ": impulse = body(c2) / ATR14");
  is(row("stPartial").v, 50, side + ": panel shows 50 %");
  is(ex.hl.join(","), "5,6,7", side + ": candles 1–3 highlighted");
  is(ex.lesson, "4/#ch-4-6", side + ": FVG links to lesson 4.6");
  const ex10 = CR.explain(cs, { kind: "fvg", src: f }, 10);
  is(ex10.rows.find((r) => r.k === "stFilled").v, cs[10].t, side + ": filled date = time of candle 10");
}

// ---------------------------------------------------------------- BOS only on a close, CHoCH, OB valid/invalid
const STRUCT_ROWS = [
  [100, 101, 99, 100], [100, 102, 99.5, 101], [101, 104, 100.5, 103], [103, 106, 102, 105],
  [105, 110, 104, 107],        // 4 swing high 110
  [107, 108, 103, 104], [104, 105, 101, 102], // 6 swing low 101
  [102, 104, 101.5, 103.5], [103.5, 106, 103, 105],
  [105, 112, 104, 109],        // 9 wick above 110, close 109 → no BOS
  [109, 112.5, 106, 107],      // 10 bearish candle before the push (OB)
  [107, 113, 106.5, 111],      // 11 close 111 > 110 → BOS up
  [111, 114, 110, 113],        // 12 swing high 114
  [113, 113.5, 108, 109], [109, 110, 105, 106], // 14 swing low 105 (HL)
  [106, 109, 105.5, 108], [108, 111, 107, 110], [110, 111, 107.5, 108],
  [108, 108.5, 103, 103.5]     // 18 close 103.5 < 105 → CHoCH down; also below OB low 106 → OB invalid
];
for (const side of ["long", "short"]) {
  const cs = side === "long" ? mk(STRUCT_ROWS) : mirror(mk(STRUCT_ROWS));
  const up = side === "long" ? "up" : "down", down = side === "long" ? "down" : "up";
  const lvl = (x) => (side === "long" ? x : 200 - x);
  ok(LM.isWickOnlyBreak(cs[9], lvl(110), up), side + ": candle 9 is a wick-only break");
  const b10 = CR.breaks(cs, 10);
  is(b10.length, 0, side + ": no BOS from a wick (as of bar 10)");
  const b11 = CR.breaks(cs, 11);
  is(b11.length, 1, side + ": BOS after the close beyond the swing");
  is(b11[0].type, "BOS", side + ": type BOS");
  is(b11[0].dir, up, side + ": BOS direction");
  is(b11[0].i, 11, side + ": BOS candle 11");
  is(b11[0].swingI, 4, side + ": broken swing 4");
  is(b11[0].level, lvl(110), side + ": BOS level");
  const exB = CR.explain(cs, { kind: "bos", src: b11[0] }, 11);
  is(exB.rows.find((r) => r.k === (up === "up" ? "brokenHigh" : "brokenLow")).v, lvl(110), side + ": panel level = swing price");
  is(exB.rows.find((r) => r.k === "breakClose").v, cs[11].c, side + ": panel close = candle 11 close");
  ok(exB.notes.indexOf("wickNo") >= 0, side + ": panel says a wick alone does not count");
  is(exB.hl.join(","), "4,11", side + ": swing + break candle highlighted");
  const all = CR.breaks(cs, 18);
  const ch = all[all.length - 1];
  is(ch.type, "CHoCH", side + ": CHoCH at the end");
  is(ch.dir, down, side + ": CHoCH direction");
  is(ch.i, 18, side + ": CHoCH candle 18");
  is(ch.swingI, 14, side + ": CHoCH breaks the higher/lower low at 14");
  const exC = CR.explain(cs, { kind: "choch", src: ch }, 18);
  ok(exC.hl.indexOf(14) >= 0 && exC.hl.indexOf(12) >= 0 && exC.hl.indexOf(18) >= 0, side + ": CHoCH highlights the swings involved");
  is(exC.rows.find((r) => r.k === "trendBefore").v, up, side + ": trend before CHoCH");
  is(exC.lesson, "4/#ch-4-3", side + ": CHoCH lesson link");
  // OB = last opposite candle (10) before the push; valid until a close beyond, then invalid
  const ob17 = LM.findOrderBlocksAll(cs, 17).find((o) => o.i === 10);
  ok(ob17 && ob17.valid, side + ": OB at candle 10 valid as of bar 17");
  const ob18 = LM.findOrderBlocksAll(cs, 18).find((o) => o.i === 10);
  ok(ob18 && !ob18.valid && ob18.invalidAt === 18, side + ": OB invalid after the close beyond at 18");
  const exO = CR.explain(cs, { kind: "ob", src: ob17 }, 17);
  is(exO.rows.find((r) => r.k === "obHigh").v, cs[10].h, side + ": OB panel high = candle 10");
  is(exO.rows.find((r) => r.k === "obLow").v, cs[10].l, side + ": OB panel low = candle 10");
  is(exO.hl[0], 10, side + ": OB candle highlighted first");
  is(exO.hl[exO.hl.length - 1], 11, side + ": … up to the break candle");
  const exO18 = CR.explain(cs, { kind: "ob", src: ob18 }, 18);
  is(exO18.values.status, "invalid", side + ": OB panel status invalid");
  // hidden by default, visible with history
  // v3.7 rule: an OB needs a displacement candle (body ≥ 1.5 × ATR) in the push – candle 11 is not one
  ok(!CR.zones(cs, 17, { ob: true, density: "all", history: true }).some((z) => z.start === 10), side + ": no OB without displacement (default rule)");
  const noDisp = { obNeedsDisp: false };
  ok(CR.zones(cs, 17, { ob: true, density: "all", smc: noDisp }).some((z) => z.start === 10 && z.active === false && z.status === "mitigated") ||
     CR.zones(cs, 17, { ob: true, density: "all", history: true, smc: noDisp }).some((z) => z.start === 10), side + ": with the displacement rule off the OB at 10 is found");
  ok(!CR.zones(cs, 18, { ob: true, density: "all", smc: noDisp }).some((z) => z.start === 10), side + ": invalid OB hidden");
  const hz = CR.zones(cs, 18, { ob: true, density: "all", history: true, smc: noDisp }).find((z) => z.start === 10);
  ok(hz && !hz.active && hz.status === "invalid", side + ": invalid OB shown with history");
}

// ---------------------------------------------------------------- merge + density limits
{
  const a = { type: "fvg", dir: "up", top: 103, bottom: 101, start: 5, end: 20, active: true, status: "open", src: { id: "a" } };
  const b = { type: "fvg", dir: "up", top: 104, bottom: 102.5, start: 8, end: 20, active: true, status: "partial", src: { id: "b" } };
  const c = { type: "fvg", dir: "up", top: 110, bottom: 109, start: 9, end: 20, active: true, status: "open", src: { id: "c" } };
  const d = { type: "fvg", dir: "down", top: 103.5, bottom: 102, start: 7, end: 20, active: true, status: "open", src: { id: "d" } };
  const e = { type: "ob", dir: "up", top: 103.5, bottom: 102, start: 6, end: 20, active: true, status: "fresh", src: { id: "e" } };
  const m = CR.merge([a, b, c, d, e]);
  is(m.length, 4, "overlapping same-type zones merge (5 → 4)");
  const ab = m.find((z) => z.type === "fvg" && z.dir === "up" && z.bottom === 101);
  ok(ab && ab.top === 104 && ab.start === 5 && ab.members.length === 2, "merged range = union, earliest start, 2 members");
  is(ab.src.id, "b", "merged zone is explained by its newest member");
  ok(m.some((z) => z.dir === "down"), "opposite direction is not merged");
  ok(m.some((z) => z.type === "ob"), "different type is not merged");
  const touch = CR.merge([{ ...a }, { ...a, bottom: 103, top: 105, start: 6, src: { id: "t" } }]);
  is(touch.length, 2, "zones that only touch stay separate");

  // random walk: limits per type and side
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const rows = []; let p = 100;
  for (let i = 0; i < 400; i++) { const o = p, c2 = o + (rnd() - 0.5) * 4 * (rnd() < 0.1 ? 4 : 1); const h = Math.max(o, c2) + rnd(), l = Math.min(o, c2) - rnd(); rows.push([o, h, l, c2]); p = c2; }
  const cs = mk(rows), asOf = cs.length - 1;
  const raw = CR.rawCounts(cs, asOf);
  for (const [dens, cap] of [["few", 1], ["normal", 2]]) {
    const zs = CR.zones(cs, asOf, { fvg: true, ob: true, sd: true, density: dens });
    for (const t of ["fvg", "ob", "sd"]) for (const s of ["above", "below"]) {
      const n = zs.filter((z) => z.type === t && (z.side === s || (z.side === "at" && (s === "below" ? z.dir === "up" : z.dir === "down")))).length;
      ok(n <= cap, `${dens}: ${t} ${s} ≤ ${cap} (got ${n})`);
    }
    ok(zs.every((z) => z.active), dens + ": only active zones without history");
    ok(zs.length < raw.total, dens + ": fewer zones than the raw detector output (" + zs.length + " < " + raw.total + ")");
  }
  const allZ = CR.zones(cs, asOf, { fvg: true, ob: true, sd: true, density: "all" });
  const nrm = CR.zones(cs, asOf, { fvg: true, ob: true, sd: true, density: "normal" });
  ok(allZ.length >= nrm.length, "'all' shows at least as many as 'normal'");
  ok(!allZ.some((z) => z.type === "fvg" && z.status === "filled"), "no filled FVG without history");
  // merged zones never overlap within one type + direction
  const bad = allZ.some((z, i) => allZ.some((w, j) => j > i && w.type === z.type && w.dir === z.dir && w.active === z.active && w.bottom < z.top && z.bottom < w.top));
  ok(!bad, "no overlapping zones of the same type and direction after merging");
  // nearest zones: distance % from the last close
  const r = CR.read(cs, asOf);
  ok(r && (r.trend === "up" || r.trend === "down" || r.trend === "sideways"), "read: structure value");
  ok(r.highs.length <= CR.SHOW_SWINGS && r.lows.length <= CR.SHOW_SWINGS, "read: last highs and lows (same count the chart labels)");
  if (r.above) ok(r.above.bottom >= r.price || r.above.dir === "down", "read: zone above is above the price");
  if (r.below) ok(r.below.top <= r.price || r.below.dir === "up", "read: zone below is below the price");
  if (r.long.entry != null) ok(r.long.entry > r.long.stop, "read: long scenario stop below entry");
  if (r.short.entry != null) ok(r.short.entry < r.short.stop, "read: short scenario stop above entry");
  ok(r.long && r.short, "read: always both readings");
  // asOf safety: reading at bar 200 never uses later candles
  const cut = CR.zones(cs.slice(0, 201), 200, { fvg: true, ob: true, sd: true, density: "all", history: true });
  const full = CR.zones(cs, 200, { fvg: true, ob: true, sd: true, density: "all", history: true });
  is(JSON.stringify(cut.map((z) => z.id)), JSON.stringify(full.map((z) => z.id)), "zones as of bar 200 ignore later candles");
  const st = CR.steps(cs, asOf);
  is(st.map((s) => s.id).join(","), "swings,struct,liq,fvg,ob,pd,sd", "explain mode order: swings → structure → liquidity → FVG → OB/breaker → premium/discount → zones");
}

// ---------------------------------------------------------------- v3.7: breaker, liquidity, inducement, premium/discount – "Why?" numbers = candle values
{
  const fromCloses = (cl, w = 0.3, start = 100) => { let p = start; return cl.map((c, i) => { const o = p; p = c; return c >= o ? { t: T0 + i * 3600e3, o, h: c + w, l: o - w / 3, c } : { t: T0 + i * 3600e3, o, h: o + w / 3, l: c - w, c }; }); };
  const B = fromCloses([100, 100.8, 101.5, 102.5, 101.8, 101, 100.2, 99.5, 98.8, 99.5, 100.2, 100.9, 100.0, 104.0, 104.6, 105.0, 104.3, 103.4, 102.4, 101.0, 99.0, 98.0, 98.6, 99.4, 100.3, 99.2]);
  for (const side of ["long", "short"]) {
    const cs = side === "long" ? B : mirror(B);
    const up = side === "long" ? "up" : "down", down = side === "long" ? "down" : "up";
    // OB: fresh at 18, invalid at 20 → breaker after the CHoCH at 21
    const ob = CR.zones(cs, 18, { ob: true, density: "all" }).find((z) => z.start === 12);
    ok(ob && ob.active && ob.dir === up, side + ": OB at 12 active at 18");
    const exO = CR.explain(cs, { kind: "ob", src: ob.src }, 18);
    const dRow = exO.rows.find((r) => r.k === "dispCandle");
    ok(dRow && dRow.i === 13 && Math.abs(dRow.v - Math.round(Math.abs(cs[13].c - cs[13].o) / CR.engine(cs, 18).atr[12] * 10) / 10) < 1e-9, side + ": OB panel shows the displacement candle 13 as body / ATR");
    is(exO.confirmedAt, 13, side + ": OB confirmed at the break candle 13");
    is(exO.rows[exO.rows.length - 1].k, "confirmed", side + ": every panel ends with 'confirmed at candle …'");
    ok(!CR.zones(cs, 20, { brk: true, density: "all", history: true }).some((z) => z.type === "brk"), side + ": no breaker before the structure break");
    const brk = CR.zones(cs, 21, { brk: true, density: "all" }).find((z) => z.type === "brk");
    ok(brk && brk.start === 12 && brk.dir === down && brk.active, side + ": breaker from the invalid OB at 21, opposite role");
    const exB = CR.explain(cs, { kind: "brk", src: brk.src }, 21);
    is(exB.rows.find((r) => r.k === "obInvalidClose").v, cs[20].c, side + ": breaker panel – close that broke the OB = candle 20");
    is(exB.rows.find((r) => r.k === "zoneHigh").v, cs[12].h, side + ": breaker zone high = OB candle high");
    is(exB.hl.join(","), "12,20,21", side + ": breaker highlights OB, invalidation and break candle");
    is(exB.lesson, "4/#ch-4-7b", side + ": breaker links its lesson");
    is(CR.shortLabel(brk), "BRK " + (down === "up" ? "↑" : "↓"), side + ": label BRK");
    // premium / discount
    const pd = CR.premiumDiscount(cs, 25);
    const exP = CR.explain(cs, { kind: "pd", src: pd }, 25);
    is(exP.rows.find((r) => r.k === "pdClose").v, cs[25].c, side + ": P/D panel close = last candle");
    near(exP.rows.find((r) => r.k === "pdEq").v, (pd.hi + pd.lo) / 2, side + ": P/D 50 % line = (high + low) / 2");
    is(exP.lesson, "4/#ch-4-8", side + ": P/D links lesson 4.8");
    const r = CR.read(cs, 25);
    ok(r.pd && r.pd.zone === pd.zone && r.long && r.short, side + ": read box shows P/D and both readings");
  }
  // equal highs + sweep
  const D = fromCloses([100, 100.6, 101.2, 102.0, 101.3, 100.5, 99.8, 100.5, 101.2, 102.05, 101.4, 100.6, 100.0, 100.9, 101.8, 102.0]);
  D.push({ t: T0 + 16 * 3600e3, o: 102.0, h: 102.6, l: 101.7, c: 101.9 });
  for (const side of ["long", "short"]) {
    const cs = side === "long" ? D : mirror(D);
    const q = CR.liquidity(cs, 15, { density: "all" }).find((z) => z.sub === (side === "long" ? "EQH" : "EQL"));
    ok(q && q.active, side + ": open equal level as of 15");
    const ex = CR.explain(cs, { kind: "liq", src: q.src }, 15);
    is(ex.rows.find((r) => r.k.startsWith("eqA_")).v, side === "long" ? cs[3].h : cs[3].l, side + ": EQ panel first swing = candle 3");
    is(ex.rows.find((r) => r.k.startsWith("eqB_")).v, side === "long" ? cs[9].h : cs[9].l, side + ": EQ panel second swing = candle 9");
    const o15 = CR.openLiquidity(cs, 15)[side === "long" ? "above" : "below"];
    ok(o15 && o15.kind === (side === "long" ? "EQH" : "EQL"), side + ": read box – nearest open liquidity = the equal level");
    const sw = CR.liquidity(cs, 16, { density: "all" }).find((z) => z.sub === "SWP" && z.end === 16);
    ok(sw, side + ": sweep at 16");
    const exS = CR.explain(cs, { kind: "liq", src: sw.src }, 16);
    is(exS.rows.find((r) => r.k === "sweepClose").v, cs[16].c, side + ": sweep panel close = candle 16");
    is(exS.rows.find((r) => r.k.startsWith("wick")).v, side === "long" ? cs[16].h : cs[16].l, side + ": sweep panel wick = candle 16");
    ok(!CR.liquidity(cs, 16, { density: "all" }).some((z) => z.sub !== "SWP" && z.active && z.src.b === 9), side + ": swept equal level no longer open");
  }
  // inducement
  const I = fromCloses([100, 100.8, 101.5, 102.5, 101.8, 101, 100.2, 99.5, 98.8, 99.5, 100.2, 100.9, 100.0, 104.0, 105.5, 106.0, 105.2, 105.9, 104.5, 103.5]);
  for (const side of ["long", "short"]) {
    const cs = side === "long" ? I : mirror(I);
    const d = CR.inducements(cs, 19).find((x) => x.src.zoneKind === "OB");
    ok(d && d.end === 18, side + ": inducement before the OB at 18");
    const ex = CR.explain(cs, { kind: "idm", src: d.src }, 19);
    is(ex.rows.find((r) => r.k.startsWith("idm") && r.f === "px").v, side === "long" ? cs[16].l : cs[16].h, side + ": IDM level = internal swing candle 16");
    is(ex.rows.find((r) => r.k.startsWith("wick")).v, side === "long" ? cs[18].l : cs[18].h, side + ": IDM wick = candle 18");
  }
  // same engine for course detectors: structure() = LearnMath on the same candles
  const st = CR.structure(B, 25);
  is(JSON.stringify(st.breaks.map((b) => [b.type, b.i, b.level])), JSON.stringify(LM.findStructureBreaks(B, 25).map((b) => [b.type, b.i, b.level])), "structure() breaks = course detector");
  is(JSON.stringify(st.swings.map((x) => [x.i, x.type])), JSON.stringify(LM.findSwings(B, 25).map((x) => [x.i, x.type])), "structure() swings = course detector");
}

// ---------------------------------------------------------------- S&D panel
{
  const rows = [[100, 101, 99, 100.5], [100.5, 101, 99.5, 100], [100, 100.6, 97, 97.4], [97.4, 98, 96.8, 97.5], [97.5, 97.9, 97, 97.3],
    [97.3, 103, 97.2, 102.8], [102.8, 104, 102.5, 103.8], [103.8, 105, 103.5, 104.5], [104.5, 105, 98, 98.5]];
  const cs = mk(rows);
  const z = LM.findSDZones(cs, cs.length - 1).find((x) => x.kind === "demand");
  ok(z, "demand zone found");
  if (z) {
    const ex = CR.explain(cs, { kind: "sd", src: z }, cs.length - 1);
    is(ex.rows.find((r) => r.k === "pattern").v, z.type, "S&D panel pattern = detector type");
    is(ex.rows.find((r) => r.k === "baseCandles").v, z.baseEnd - z.baseStart + 1, "S&D panel base candles");
    is(ex.rows.find((r) => r.k === "tests").v, z.touches, "S&D panel tests = touches");
    near(ex.rows.find((r) => r.k === "legOut").v, Math.round(z.dispBody / z.atr * 10) / 10, "S&D panel leg-out = body / ATR");
    is(ex.lesson, "5/#ch-5-1", "S&D lesson link");
  }
}

// ---------------------------------------------------------------- labels without overlap
{
  const reqs = [];
  for (let i = 0; i < 40; i++) reqs.push({ text: "L" + i, w: 40, h: 14, x: 100 + (i % 3) * 10, y: 100, dir: i % 2 ? 1 : -1, prio: i % 5 });
  const out = CR.layoutLabels(reqs, { w: 390, h: 300 });
  const pl = out.placed;
  let overlap = false;
  for (let i = 0; i < pl.length; i++) for (let j = i + 1; j < pl.length; j++) {
    const a = pl[i], b = pl[j];
    if (a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y) overlap = true;
  }
  ok(!overlap, "label layout: no overlapping boxes");
  ok(pl.every((p) => p.x >= 0 && p.x + p.w <= 390 && p.y >= 0 && p.y + p.h <= 300), "label layout: inside the chart");
  is(pl.length + out.dropped, 40, "label layout: every label placed or dropped");
  ok(pl.length > 10, "label layout: places many labels (" + pl.length + ")");
  const hi = CR.layoutLabels([{ text: "low", w: 50, h: 14, x: 10, y: 10, prio: 0 }, { text: "high", w: 50, h: 14, x: 10, y: 10, prio: 9 }], { w: 70, h: 40 });
  is(hi.placed[0].text, "high", "label layout: higher priority wins the spot");
  const av = CR.layoutLabels([{ text: "a", w: 30, h: 14, x: 10, y: 10, dir: 1, prio: 1 }], { w: 200, h: 200 }, [{ x: 0, y: 0, w: 120, h: 40 }]);
  ok(av.placed.length === 1 && (av.placed[0].y >= 41 || av.placed[0].x >= 121), "label layout: keeps the OHLC legend box free");
  is(CR.shortLabel({ type: "fvg", dir: "up" }), "FVG ↑", "label text FVG ↑");
  is(CR.shortLabel({ type: "ob", dir: "down" }), "OB ↓", "label text OB ↓");
  is(CR.colorOf({ type: "sd", dir: "up" }), CR.COLORS.demand, "demand colour");
}

// v4.2: structure text from exactly the listed swings; list = chart labels (same set)
{
  const H = (a, b) => [{ type: "high", price: a }, { type: "high", price: b }], L = (a, b) => [{ type: "low", price: a }, { type: "low", price: b }];
  is(CR.swingTrend(H(10, 12), L(5, 6)), "up", "HH + HL = up");
  is(CR.swingTrend(H(12, 10), L(6, 5)), "down", "LH + LL = down");
  is(CR.swingTrend(H(12, 10), L(5, 6)), "sideways", "LH + HL = mixed / sideways");
  is(CR.swingTrend(H(10, 12), L(6, 5)), "sideways", "HH + LL = mixed / sideways");
  is(CR.swingTrend(H(10, 12), [{ type: "low", price: 5 }]), "sideways", "one low only = not clear");
  // the reported case: lows 46934.8 (HL) → 46940.0 (HL) can never read "down"
  is(CR.swingTrend(H(47100, 47050), L(46934.8, 46940.0)), "sideways", "HL → HL with a lower high = mixed, never down");
  const raw = JSON.parse(fs.readFileSync(path.join(ROOT, "tests/fixtures/real/btcusdt-1h-2024q1.json"), "utf8")).candles;
  const cs = raw.slice(0, 700).map(([t, o, h, l, c, v]) => ({ t, o, h, l, c, v }));
  let checked = 0, bad = [], seen = { up: 0, down: 0, sideways: 0 };
  for (let a = 120; a < cs.length; a += 7) {
    const r = CR.read(cs, a); if (!r) continue;
    const sh = CR.lastSwings(CR.structure(cs, a)); // what the chart labels
    const same = (x, y) => x.length === y.length && x.every((s, k) => s.i === y[k].i && s.price === y[k].price);
    if (!same(r.highs, sh.highs) || !same(r.lows, sh.lows)) bad.push(a + ": list ≠ chart labels");
    if (r.trend !== CR.swingTrend(r.highs, r.lows)) bad.push(a + ": trend not from listed swings");
    const lh = r.highs[r.highs.length - 1], ll = r.lows[r.lows.length - 1];
    if (r.trend === "down" && ((lh.label && lh.label !== "LH") || (ll.label && ll.label !== "LL"))) bad.push(a + ": down but labels " + lh.label + "/" + ll.label);
    if (r.trend === "up" && ((lh.label && lh.label !== "HH") || (ll.label && ll.label !== "HL"))) bad.push(a + ": up but labels " + lh.label + "/" + ll.label);
    if (r.highs.length > CR.SHOW_SWINGS || r.lows.length > CR.SHOW_SWINGS) bad.push(a + ": too many swings");
    seen[r.trend]++; checked++;
  }
  ok(checked > 60 && !bad.length, "real BTC 1h: list = chart labels and structure text = listed swings (" + checked + " points) " + bad.slice(0, 3).join("; "));
  ok(seen.up > 0 && seen.down > 0 && seen.sideways > 0, "real data reaches all three readings " + JSON.stringify(seen));
  const trade = fs.readFileSync(path.join(ROOT, "src/trade/index.html"), "utf8");
  ok(/LotwiseChartRead\.lastSwings\(an\)/.test(trade), "chart labels use the same lastSwings() as the list");
}

/* v5.1.0: equal levels share one label ("EQH ×3"), different kinds / far levels stay apart */
{
  const L = [
    { sub: "EQH", level: 100.00, end: 10, active: true }, { sub: "EQH", level: 100.05, end: 14, active: true },
    { sub: "EQH", level: 100.09, end: 12, active: true }, { sub: "EQH", level: 101.0, end: 20, active: true },
    { sub: "EQL", level: 100.02, end: 30, active: true }, { sub: "SWP", level: 99.0, end: 5, active: true }, { sub: "SWP", level: 99.04, end: 8, active: true }
  ];
  CR.mergeLiquidity(L, 0.1);
  const lab = L.filter((z) => z.labelHere);
  ok(lab.length === 4, "mergeLiquidity: 7 marks → 4 labels (" + lab.length + ")");
  ok(L[1].labelHere && L[1].labelN === 3 && !L[0].labelHere && !L[2].labelHere, "mergeLiquidity: 3 EQH within 0.1 → one label 'EQH ×3' on the newest");
  ok(L[3].labelHere && L[3].labelN === 1, "mergeLiquidity: far EQH keeps its own label");
  ok(L[4].labelHere && L[4].labelN === 1, "mergeLiquidity: EQL never merged with EQH");
  ok(L[6].labelHere && L[6].labelN === 2 && !L[5].labelHere, "mergeLiquidity: sweeps at the same price → 'SWP ×2'");
  const cs = Array.from({ length: 30 }, (_, i) => ({ o: 100, h: 101, l: 99, c: 100 }));
  const tol = CR.liqTolerance(cs, 29);
  ok(Math.abs(tol - 0.5) < 1e-9, "liqTolerance: max(0.1 % of price, ATR/4) = 0.5 for ATR 2 (" + tol + ")");
  ok(Math.abs(CR.liqTolerance(cs.map((c) => ({ o: 100, h: 100.01, l: 99.99, c: 100 })), 29) - 0.1) < 1e-9, "liqTolerance: at least 0.1 % of the price");
}

console.log(`chart_read_test: ${pass} passed, ${failN} failed`);
if (failN) process.exit(1);
