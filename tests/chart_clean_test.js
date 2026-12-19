// v4.3.0 chart cleanliness – unit tests for src/chart-clean.js (budget, label layout, zone merge, nearest zones, templates)
const CL = require("../src/chart-clean.js");
let pass = 0, fail = 0;
function ok(c, m) { if (c) pass++; else { fail++; console.log("FAIL " + m); } }

// budget per detail level (+ phone two thirds)
ok(CL.budget("few").labels === 6 && CL.budget("normal").labels === 12 && CL.budget("all").labels === 20, "label budget 6 / 12 / 20");
ok(CL.budget("normal").zones === 6 && CL.budget("few").zones === 3 && CL.budget("all").zones === 10, "zone budget 3 / 6 / 10");
ok(CL.budget("normal", true).labels === 8 && CL.budget("normal", true).zones === 4, "phone: two thirds");
ok(CL.budget("x").labels === 12, "unknown level → normal");
ok(CL.fontSize(400) === 12 && CL.fontSize(900) === 11, "one font size, 12 px on a phone");

// layout: priority first, budget, no overlaps, obstacles + blocked boxes respected, leader lines
const mk = (i, prio, x, y) => ({ text: "L" + i, w: 40, h: 16, bx: x, by: y, ax: x + 20, ay: y + 20, dir: -1, prio, order: i });
let reqs = [];
for (let i = 0; i < 40; i++) reqs.push(mk(i, (i % 5) + 1, 100 + (i % 4) * 10, 100 + (i % 3) * 5));
let lay = CL.layout(reqs, { w: 600, h: 400 }, [{ x: 0, y: 0, w: 200, h: 40 }], 12, (b) => b.x > 500);
ok(lay.placed.length <= 12, "never more than the budget (" + lay.placed.length + ")");
ok(lay.placed.length + lay.hidden.length === 40, "every label is placed or hidden");
let over = 0;
lay.placed.forEach((a, i) => lay.placed.forEach((b, j) => { if (i < j && CL.overlap(a, b)) over++; }));
ok(over === 0, "no overlapping label boxes");
ok(lay.placed.every(p => !CL.overlap(p, { x: 0, y: 0, w: 200, h: 40 })), "obstacle (chart header) stays free");
ok(lay.placed.every(p => p.x + p.w <= 500 || p.x <= 500), "blocked area respected");
ok(lay.placed.every(p => !(p.x > 500)), "no label inside the blocked area");
const maxPrioPlaced = Math.max(...lay.placed.map(p => p.prio)), minPrioHidden = Math.min(...lay.hidden.map(p => p.prio));
ok(maxPrioPlaced <= minPrioHidden || lay.hidden.every(h => h.prio >= 2), "important labels win (placed prio ≤ " + maxPrioPlaced + ", hidden from " + minPrioHidden + ")");
ok(lay.placed.every(p => p.x >= 2 && p.y >= 1 && p.x + p.w <= 598 && p.y + p.h <= 399), "inside the price area");
ok(lay.placed.some(p => p.leader), "moved labels get a leader line");
ok(lay.placed.filter(p => !p.leader).every(p => Math.hypot(Math.max(p.x, Math.min(p.x + p.w, p.ax)) - p.ax, Math.max(p.y, Math.min(p.y + p.h, p.ay)) - p.ay) <= 10), "labels without a leader line sit at their anchor");
// hidden near the pointer
const nh = CL.nearHidden(lay.hidden, lay.hidden[0].ax, lay.hidden[0].ay, 30, 3);
ok(nh.length >= 1 && nh.length <= 3, "hover / tap shows up to 3 hidden labels nearby");

// zone merge: overlapping in price and time → one zone, combined label; different state does not merge
const Z = (type, dir, bottom, top, start, end, active = true, src) => ({ type, dir, bottom, top, start, end, active, src, id: type + start });
let m = CL.mergeZones([Z("fvg", "down", 100, 105, 10, 50), Z("ob", "down", 103, 108, 20, 60), Z("fvg", "up", 90, 92, 10, 50)]);
ok(m.length === 2, "two overlapping zones merge (3 → 2)");
const big = m.find(z => z.members.length === 2);
ok(big && big.label === "OB + FVG ↓" && big.top === 108 && big.bottom === 100 && big.start === 10 && big.end === 60, "merged zone: union + label 'OB + FVG ↓' (" + (big && big.label) + ")");
m = CL.mergeZones([Z("fvg", "up", 100, 105, 10, 50), Z("sd", "down", 103, 108, 20, 60, true, { type: "RBD" })]);
ok(m.length === 1 && m[0].label === "RBD ↓ + FVG ↑" && m[0].type === "sd", "mixed directions: arrow per type, S&D leads (" + m[0].label + ")");
m = CL.mergeZones([Z("fvg", "up", 100, 105, 10, 50), Z("ob", "up", 103, 108, 60, 70)]);
ok(m.length === 2, "no time overlap → no merge");
m = CL.mergeZones([Z("fvg", "up", 100, 105, 10, 50), Z("ob", "up", 103, 108, 20, 60, false)]);
ok(m.length === 2, "active and finished zones stay apart");
m = CL.mergeZones([Z("fvg", "up", 100, 101, 0, 9), Z("ob", "up", 100.5, 102, 5, 12), Z("sd", "up", 101.5, 103, 11, 20, true, { type: "DBR" })]);
ok(m.length === 1 && m[0].members.length === 3, "chains merge transitively");

// nearest zones above / below within the budget
const zs = [];
for (let i = 1; i <= 8; i++) { zs.push({ top: 100 + i * 2 + 1, bottom: 100 + i * 2, start: i, end: 99, active: true }); zs.push({ top: 100 - i * 2, bottom: 100 - i * 2 - 1, start: i, end: 99, active: true }); }
const pick = CL.pickZones(zs, 100, 6);
ok(pick.length === 6, "zone budget respected");
ok(pick.filter(z => z.side === "above").length === 3 && pick.filter(z => z.side === "below").length === 3, "nearest above and below, alternating");
ok(Math.max(...pick.filter(z => z.side === "above").map(z => z.bottom)) === 106, "only the nearest above (≤ 106)");
ok(!pick.some(z => !z.active), "no finished zones without history");
zs.push({ top: 50, bottom: 49, start: 1, end: 5, active: false }, { top: 52, bottom: 51, start: 1, end: 7, active: false });
const pickH = CL.pickZones(zs, 100, 6);
ok(pickH.length === 6 && pickH.filter(z => !z.active).length === 2 && pickH[pickH.length - 1].end === 5, "history: a third of the budget for the newest finished zones");
ok(CL.pickZones([{ top: 1, bottom: 0, start: 1, end: 2, active: false }], 100, 6).length === 1, "history zone shown when there is room");

// colours: one per category, all distinct
const cats = ["fvg", "ob", "brk", "demand", "supply", "liq", "idm", "bos", "pattern", "candle", "orb", "news", "vwap"];
ok(new Set(cats.map(k => CL.COLORS[k])).size === cats.length, "one distinct colour per overlay category");

// templates
ok(CL.TEMPLATE_ORDER.length === 7 && CL.TEMPLATE_ORDER.every(k => CL.TEMPLATES[k]), "7 templates");
ok(CL.TEMPLATES.beginner.on.indexOf("learnStruct") >= 0 && CL.TEMPLATES.beginner.density === "few", "Beginner = structure + nearest zones, few details");
ok(CL.TEMPLATE_ORDER.every(k => CL.TEMPLATES[k].on.every(id => CL.SWITCHES.indexOf(id) >= 0)), "templates only use known switches");
ok(CL.TEMPLATES.orderflow.on.indexOf("of_vp") >= 0 && CL.TEMPLATES.day.on.indexOf("pat_ses") >= 0 && CL.TEMPLATES.patterns.on.indexOf("pat_candle") >= 0, "templates cover their topic");

console.log(`chart_clean_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
