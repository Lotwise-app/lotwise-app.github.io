/* v3.5.0 Supply/Demand overlay + Learn stage 5: LearnMath.findSDZones with fixed candle data
   (RBR, DBR, RBD, DBD, tested, invalid), ATR, plan values (sdPlan / sdPlanOrder) and the stage-5 figures.
   Run: node tests/sd_zones_test.mjs */
import { createRequire } from "module";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LM = require(path.join(ROOT, "src/learn-math.js"));
const LF = require(path.join(ROOT, "src/learn-figs.js"));

let pass = 0, failN = 0;
function ok(c, msg) { if (c) pass++; else { failN++; console.log("FAIL " + msg); } }
function is(a, b, msg) { ok(a === b, msg + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }

const K = (o, h, l, c) => ({ o, h, l, c });
const T0 = Date.UTC(2026, 0, 5, 0, 0);
const withT = (arr) => arr.map((c, i) => Object.assign({ t: T0 + i * 3600000 }, c));
function mirror(arr) {
  let hi = -Infinity, lo = Infinity;
  arr.forEach((c) => { hi = Math.max(hi, c.h); lo = Math.min(lo, c.l); });
  const P = hi + lo, r = (x) => Math.round(x * 1000) / 1000;
  return arr.map((c) => Object.assign({}, c, { o: r(P - c.o), h: r(P - c.l), l: r(P - c.h), c: r(P - c.c) }));
}
const zonesOf = (cs) => LM.findSDZones(cs, cs.length - 1);

// —— fixed data ——
const DBR = withT([K(106, 106.3, 105.1, 105.3), K(105.3, 105.5, 104.3, 104.5), K(104.5, 104.7, 103.4, 103.6), K(103.6, 104, 103.1, 103.8),
  K(103.8, 104.1, 103.2, 103.5), K(103.5, 106.6, 103.4, 106.4), K(106.4, 107.9, 106.2, 107.7), K(107.7, 108, 106.9, 107.1),
  K(107.1, 107.3, 105.9, 106.1), K(106.1, 106.3, 104.9, 105.1), K(105.1, 105.2, 103.9, 104.2), K(104.2, 105.6, 104, 105.4),
  K(105.4, 106.6, 105.2, 106.4)]);
const RBR = withT([K(100, 100.9, 99.8, 100.7), K(100.7, 101.7, 100.5, 101.5), K(101.5, 102.6, 101.3, 102.4), K(102.4, 102.8, 101.9, 102.2),
  K(102.2, 102.7, 101.8, 102.5), K(102.5, 105.6, 102.4, 105.4), K(105.4, 106.8, 105.2, 106.6), K(106.6, 106.9, 105.8, 106),
  K(106, 106.2, 104.9, 105.1), K(105.1, 105.4, 104, 104.3), K(104.3, 105.5, 104.1, 105.3)]);
const BAD = withT([K(106, 106.3, 105.1, 105.3), K(105.3, 105.5, 104.3, 104.5), K(104.5, 104.7, 103.4, 103.6), K(103.6, 104, 103.1, 103.8),
  K(103.8, 104.1, 103.2, 103.5), K(103.5, 106.6, 103.4, 106.4), K(106.4, 107.9, 106.2, 107.7), K(107.7, 108, 106.9, 107.1),
  K(107.1, 107.3, 105.9, 106.1), K(106.1, 106.3, 104.9, 105.1), K(105.1, 105.2, 103.9, 104.2), K(104.2, 104.3, 102.4, 102.6),
  K(102.6, 102.9, 101.7, 101.9)]);
// a slow drift away from the base (body < 1.5 × ATR) → no zone
const WEAK = withT([K(106, 106.3, 105.1, 105.3), K(105.3, 105.5, 104.3, 104.5), K(104.5, 104.7, 103.4, 103.6), K(103.6, 104, 103.1, 103.8),
  K(103.8, 104.1, 103.2, 103.5), K(103.5, 104.6, 103.4, 104.4), K(104.4, 105.4, 104.2, 105.2), K(105.2, 106.2, 105, 106)]);

// DBR (tested)
let z = zonesOf(DBR);
is(z.length, 1, "DBR: one zone");
is(z[0].kind, "demand", "DBR: demand");
is(z[0].type, "DBR", "DBR: type");
is(z[0].baseStart + "-" + z[0].baseEnd, "3-4", "DBR: base = 2 candles");
is(z[0].top, 104.1, "DBR: top = highest high of the base");
is(z[0].bottom, 103.1, "DBR: bottom = lowest low of the base");
is(z[0].proximal, 104.1, "DBR: proximal = top");
is(z[0].distal, 103.1, "DBR: distal = bottom");
is(z[0].dispI, 5, "DBR: displacement candle");
ok(z[0].dispBody >= 1.5 * z[0].atr, "DBR: displacement body ≥ 1.5 × ATR14");
is(z[0].status, "tested", "DBR: status tested");
is(z[0].touches, 1, "DBR: one test");
is(z[0].firstTouch, 10, "DBR: first return at #10");
is(z[0].t, DBR[3].t, "DBR: time = base start");

// RBD = DBR mirrored
z = zonesOf(mirror(DBR));
is(z.length, 1, "RBD: one zone");
is(z[0].kind + " " + z[0].type + " " + z[0].status, "supply RBD tested", "RBD: supply, tested");
is(z[0].proximal, z[0].bottom, "RBD: proximal = bottom");
is(z[0].distal, z[0].top, "RBD: distal = top");

// RBR (fresh)
z = zonesOf(RBR);
is(z.length, 1, "RBR: one zone");
is(z[0].kind + " " + z[0].type + " " + z[0].status, "demand RBR fresh", "RBR: demand, fresh");
is(z[0].touches, 0, "RBR: no test");
is(z[0].top + "/" + z[0].bottom, "102.8/101.8", "RBR: edges");

// DBD = RBR mirrored
z = zonesOf(mirror(RBR));
is(z[0].kind + " " + z[0].type + " " + z[0].status, "supply DBD fresh", "DBD: supply, fresh");

// invalid: close below distal
z = zonesOf(BAD);
is(z[0].status, "invalid", "invalid: status");
is(z[0].invalidAt, 11, "invalid: the candle that closed below the distal edge");
ok(BAD[11].c < z[0].distal, "invalid: close < distal");
z = zonesOf(mirror(BAD));
is(z[0].type + " " + z[0].status, "RBD invalid", "invalid supply (mirror)");

// a wick through the zone that closes inside is a test, not an invalidation
const WICK = DBR.slice(0, 10).concat(withT([K(105.1, 105.2, 102.9, 103.6), K(103.6, 105.6, 103.5, 105.4)]).map((c, i) => Object.assign({}, c, { t: T0 + (10 + i) * 3600000 })));
z = zonesOf(WICK);
is(z[0].status, "tested", "wick below distal, close inside → still valid (tested)");

// slow move away → no zone
is(zonesOf(WEAK).length, 0, "no displacement (body < 1.5 × ATR) → no zone");

// no look-ahead: the zone does not exist before its displacement candle has closed
is(LM.findSDZones(DBR, 4).length, 0, "as-of #4: no zone yet (Replay shows no future)");
is(LM.findSDZones(DBR, 5).length, 1, "as-of #5: zone after the displacement close");
is(LM.findSDZones(DBR, 9)[0].status, "fresh", "as-of #9: still fresh");

// ATR14 (fewer candles at the start)
is(Math.round(LM.atrAt(DBR, 4, 14) * 1e6) / 1e6, 1.1, "ATR at the base end = 1.1");
ok(LM.atrAt([K(10, 11, 9, 10)], 0, 14) === 2, "ATR of one candle = its range");

// plan (learning aid): entry proximal, stop distal ± buffer, target, CRV
const PLAN = LF.candles("sd5Plan", "long");
z = zonesOf(PLAN);
is(z.map((q) => q.type).join(","), "RBD,DBR", "plan data: supply first, then demand");
let p = LM.sdPlan(z[1], 0.25, z[0].proximal);
is(JSON.stringify([p.side, p.entry, p.stop, p.risk, p.tp, p.reward, p.rr]), JSON.stringify(["LONG", 104, 102.75, 1.25, 107.75, 3.75, 3]), "plan Long: 104 / 102.75 / 107.75, CRV 3");
const PS = LF.candles("sd5Plan", "short");
const zs = zonesOf(PS);
p = LM.sdPlan(zs[1], 0.25, zs[0].proximal);
is(JSON.stringify([p.side, p.risk, p.reward, p.rr]), JSON.stringify(["SHORT", 1.25, 3.75, 3]), "plan Short (mirror): same risk, reward, CRV");
ok(p.stop > p.entry && p.tp < p.entry, "plan Short: stop above, target below");

// order values for the "Plan" button: exact strings in tick units
let o = LM.sdPlanOrder({ kind: "demand", proximal: 104, distal: 103, atr: 1.1 }, 2, 0.1);
is(JSON.stringify(o), JSON.stringify({ side: "LONG", entry: "104.00", stop: "102.89", buffer: "0.11" }), "order Long: stop = distal − ceil(0.1×ATR) ticks");
o = LM.sdPlanOrder({ kind: "supply", proximal: 107.75, distal: 108.75, atr: 1.315 }, 2, 0.1);
is(JSON.stringify(o), JSON.stringify({ side: "SHORT", entry: "107.75", stop: "108.89", buffer: "0.14" }), "order Short: stop = distal + buffer (rounded up)");
o = LM.sdPlanOrder({ kind: "demand", proximal: 0.1, distal: 0.09, atr: 0 }, 4, 0.1);
is(o.stop, "0.0899", "order: at least one tick buffer");
o = LM.sdPlanOrder({ kind: "demand", proximal: 64250.5, distal: 64100.1, atr: 310.37 }, 1, 0.1);
is(o.stop, "64069.0", "order: BTC prices without float noise");
o = LM.sdPlanOrder({ kind: "supply", proximal: 0.0005, distal: 0.00052, atr: 0.0000004 }, 8, 0.1);
is(o.stop, "0.00052004", "order: 8 decimals");

// stage-5 figures use the same detector (zones in the SVG = findSDZones on the figure candles)
const FIGS = { sd5Dbr: ["DBR:tested", "RBD:tested"], sd5Rbr: ["RBR:fresh", "DBD:fresh"], sd5Bad: ["DBR:invalid", "RBD:invalid"],
  sd5Plan: ["RBD:tested,DBR:tested", "DBR:tested,RBD:tested"], sd5All: ["DBR:tested", "RBD:tested"] };
for (const [name, want] of Object.entries(FIGS)) {
  ["long", "short"].forEach((side, k) => {
    const an = LF.analyzeFig(name, side);
    is(an.sdz.map((q) => q.type + ":" + q.status).join(","), want[k], name + " " + side + ": zones from findSDZones");
    const svg = LF.render(name, side, { lang: "de" });
    ok(/<svg/.test(svg) && svg.indexOf("NaN") < 0, name + " " + side + ": SVG renders");
    const bare = LF.render(name, side, { bare: true });
    ok(!/(DBR|RBR|RBD|DBD)</.test(bare), name + " " + side + ": bare figure (image question) does not print the answer");
  });
}
const allL = LF.analyzeFig("sd5All", "long");
ok(allL.ob.length >= 1 && allL.fvgIn && allL.sdz.length === 1, "sd5All: S&D zone, OB and FVG from the same move");
const qa = LF.analyzeFig("sd5Quality", "long");
is(qa.room.dist, 3.75, "sd5Quality: room demand proximal → supply proximal = 3.75");
for (const lang of ["en", "de", "tr", "ar", "es", "ru", "pt"]) {
  ["demand", "supply", "base", "prox", "dist", "fresh", "tested", "invalid", "testedN"].forEach((k) => ok(typeof LF.sd5Label(lang, k) === "string" && LF.sd5Label(lang, k).length > 1 && (lang === "en" || k === "base" || LF.sd5Label(lang, k) !== LF.sd5Label("en", k) || /^(prox|dist)/.test(k)), lang + " label " + k));
  ok(LF.render("sd5Plan", "long", { lang }).indexOf(LF.sd5Label(lang, "entry")) >= 0, lang + ": plan figure is translated");
}

console.log("sd zones: " + pass + " passed, " + failN + " failed");
