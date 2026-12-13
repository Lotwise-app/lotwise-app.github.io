/* v3.7.0 order types in the paper engine: stop entry, trailing stop, OCO (SL + TP), partial close.
   Run: node paper_orders_test.js <folder with engine.js and paper.js>
   Every expected number is worked out by hand in the comment next to it.
   Account settings: taker 0.05 %, maker 0.02 %, slippage 5 bp. */
const path = require("path");
const dir = path.resolve(process.argv[2] || ".");
const P = require(path.join(dir, "paper.js"));
const ENG = require(path.join(dir, "engine.js"));
const D = ENG.D;
let failed = 0, passed = 0;
function eq(actual, expected, msg) {
  if (actual && typeof actual === "object" && actual.toPlain) actual = actual.toPlain();
  const ok = (actual === null || expected === null || actual === undefined) ? actual === expected : D(String(actual)).sub(String(expected)).abs().le("1e-20");
  if (ok) passed++; else { failed++; console.log("FAIL " + msg + ": got " + actual + ", expected " + expected); }
}
function is(actual, expected, msg) { if (JSON.stringify(actual) === JSON.stringify(expected)) passed++; else { failed++; console.log("FAIL " + msg + ": got " + JSON.stringify(actual) + ", expected " + JSON.stringify(expected)); } }
function throwsCode(fn, code, msg) {
  try { fn(); failed++; console.log("FAIL " + msg + ": no error"); }
  catch (e) { if (e.message === code) passed++; else { failed++; console.log("FAIL " + msg + ": got " + e.message + ", expected " + code); } }
}
const acc = (s) => P.newAccount(s || "10000");
const C = (o, h, l, c) => ({ o: String(o), h: String(h), l: String(l), c: String(c) });

// 1 ── Stop entry LONG, reached inside a candle
{ const st = acc();
  const od = P.stopOrder(st, { side: "LONG", qty: "1", lev: "10", price: "105", sl: "100", tp: "115" }, "100", 0);
  is(od.type, "stop", "stop order stored");
  eq(od.reserved, "10.5525", "reserved = 105/10 + 105 × 0.05 %");
  eq(st.cash, "9989.4475", "cash = 10000 − 10.5525");
  is(P.onCandle(st, C(101, 104, 100.5, 103), 1).length, 0, "high 104 < stop 105: nothing happens");
  is(st.orders.length, 1, "still waiting");
  const ev = P.onCandle(st, C(103, 107, 102, 106), 2);
  is(ev[0].type, "FILL", "filled when the high reaches 105");
  eq(st.position.entry, "105.0525", "fill = 105 × 1.0005 (slippage, stop = market)");
  eq(st.position.entryFee, "0.05252625", "taker fee = 105.0525 × 0.05 %");
  eq(st.cash, "9989.44222375", "cash = 10000 − 10.50525 − 0.05252625");
}
// 2 ── Stop entry SHORT, gap through the stop → the open
{ const st = acc();
  P.stopOrder(st, { side: "SHORT", qty: "2", lev: "5", price: "95" }, "100", 0);
  P.onCandle(st, C(93, 94, 90, 91), 1);
  eq(st.position.entry, "92.9535", "gap: fill = open 93 × 0.9995, not the stop 95");
  throwsCode(() => P.stopOrder(acc(), { side: "LONG", qty: "1", lev: "1", price: "99" }, "100", 0), "STOP_LONG", "Long stop must lie above the price");
  throwsCode(() => P.stopOrder(acc(), { side: "SHORT", qty: "1", lev: "1", price: "101" }, "100", 0), "STOP_SHORT", "Short stop must lie below the price");
}
// 3 ── Stop entry rejected when a gap makes it unaffordable
{ const st = acc("100");
  P.stopOrder(st, { side: "LONG", qty: "1", lev: "1", price: "50" }, "40", 0);
  eq(st.cash, "49.975", "reserved 50 + 0.025");
  const ev = P.onCandle(st, C(120, 121, 119, 120), 1);
  is(ev[0].type, "REJECT", "fill 120.06 needs 120.12003 > 100 → rejected");
  is(st.position, null, "no position");
  eq(st.cash, "100", "reservation returned");
}
// 4 ── Trailing stop LONG in %
{ const st = acc();
  P.marketOrder(st, { side: "LONG", qty: "1", lev: "10" }, "100", 0);
  P.setTrail(st, { mode: "pct", dist: "2" }, "100");
  eq(st.position.sl, "98", "first stop = 100 × 0.98");
  const e1 = P.onCandle(st, C(100, 105, 99, 104), 1);
  is(e1.map(e => e.type), ["TRAIL"], "low 99 > 98: no exit; new high 105 moves the stop");
  eq(st.position.sl, "102.9", "stop = 105 × 0.98");
  is(P.onCandle(st, C(104, 104.5, 103.5, 104), 2).length, 0, "no new high: stop stays");
  const t = P.onCandle(st, C(103, 103.5, 102, 102.5), 3)[0].trade;
  is(t.reason, "SL", "trailing stop hit");
  eq(t.exit, "102.84855", "exit = 102.9 × 0.9995");
  eq(t.gross, "2.79855", "gross = 102.84855 − 100.05");
  eq(t.fees, "0.101449275", "fees = 0.050025 + 102.84855 × 0.05 %");
  eq(t.net, "2.697100725", "net");
  is(t.trail, { mode: "pct", dist: "2" }, "journal keeps the trailing setting");
}
// 5 ── Trailing stop: the candle that makes the new high is checked against the OLD stop (no look-ahead)
{ const st = acc();
  P.marketOrder(st, { side: "LONG", qty: "1", lev: "10" }, "100", 0);
  P.setTrail(st, { mode: "price", dist: "3" }, "100");
  eq(st.position.sl, "97", "stop = 100 − 3");
  P.onCandle(st, C(100, 110, 97.5, 98), 1);
  is(st.position !== null, true, "low 97.5 does not reach the old stop 97 – still open");
  eq(st.position.sl, "107", "stop moved to 110 − 3 after the candle");
  const t = P.onCandle(st, C(98, 99, 97, 98), 2)[0].trade;
  eq(t.exit, "97.951", "next candle opens below the stop: fill at the open 98 × 0.9995");
}
// 6 ── Trailing stop SHORT in price
{ const st = acc();
  P.marketOrder(st, { side: "SHORT", qty: "1", lev: "10" }, "100", 0);
  eq(st.position.entry, "99.95", "short entry = 100 × 0.9995");
  P.setTrail(st, { mode: "price", dist: "2" }, "100");
  eq(st.position.sl, "102", "stop = 100 + 2");
  P.onCandle(st, C(100, 101, 95, 96), 1);
  eq(st.position.sl, "97", "new low 95 → stop 97");
  const t = P.onCandle(st, C(96, 97.5, 95.5, 97), 2)[0].trade;
  eq(t.exit, "97.0485", "exit = 97 × 1.0005");
  eq(t.gross, "2.9015", "gross = 99.95 − 97.0485");
  throwsCode(() => P.setTrail(st, { mode: "pct", dist: "1" }, "100"), "NO_POSITION", "no position, no trail");
  const s2 = acc(); P.marketOrder(s2, { side: "LONG", qty: "1", lev: "10" }, "100", 0);
  throwsCode(() => P.setTrail(s2, { mode: "pct", dist: "0" }, "100"), "TRAIL", "distance 0 refused");
  throwsCode(() => P.setTrail(s2, { mode: "pct", dist: "100" }, "100"), "TRAIL", "100 % refused");
  throwsCode(() => P.setTrail(s2, { mode: "price", dist: "20" }, "100"), "SL_BEYOND_LIQ", "stop behind the liquidation price refused");
}
// 7 ── Trailing stop sent with a limit order starts at the fill
{ const st = acc();
  P.limitOrder(st, { side: "LONG", qty: "1", lev: "10", price: "100", trail: { mode: "pct", dist: "1" } }, 0);
  P.onCandle(st, C(101, 101.5, 99.5, 100.5), 1);
  eq(st.position.entry, "100", "limit fill at 100");
  eq(st.position.sl, "99", "stop = 100 × 0.99 – the fill candle's high 101.5 does not move it (it may have come before the fill)");
  eq(st.position.plannedRisk, "1.14897525", "planned risk: (100 − 98.9505) + 98.9505 × 0.05 % + 100 × 0.05 %");
}
// 8 ── OCO: stop-loss and take-profit – the first to fill removes the other
{ const st = acc();
  P.marketOrder(st, { side: "LONG", qty: "1", lev: "10", sl: "95", tp: "110" }, "100", 0);
  const t = P.onCandle(st, C(101, 111, 100, 109), 1)[0].trade;
  is(t.reason, "TP", "take-profit filled");
  is(st.position, null, "stop-loss gone with the position");
  is(P.onCandle(st, C(109, 109, 90, 92), 2).length, 0, "a later drop to 90 does nothing");
}
// 9 ── Partial close LONG: 25 %, 50 % of the rest, then the rest; average exit price
{ const st = acc();
  P.marketOrder(st, { side: "LONG", qty: "2", lev: "10" }, "100", 0);
  eq(st.cash, "9979.88995", "cash = 10000 − 20.01 − 0.10005");
  eq(P.partQty(st, "25", "0.001"), "0.5", "25 % of 2");
  const x1 = P.closePart(st, "0.5", "110", 1);
  eq(x1.price, "109.945", "exit = 110 × 0.9995");
  eq(x1.gross, "4.9475", "(109.945 − 100.05) × 0.5");
  eq(x1.fee, "0.02748625", "0.5 × 109.945 × 0.05 %");
  eq(st.cash, "9989.81246375", "cash + 5.0025 margin + 4.9475 − 0.02748625");
  eq(st.position.qty, "1.5", "1.5 left");
  eq(st.position.margin, "15.0075", "margin 20.01 × 1.5 / 2");
  eq(P.partQty(st, "50", "0.001"), "0.75", "50 % of 1.5");
  P.closePart(st, "0.75", "120", 2);
  const t = P.closePosition(st, "90", 3, "MANUAL");
  eq(t.qty, "2", "trade shows the whole quantity");
  is(t.exits.length, 3, "three exits");
  eq(t.exit, "106.196875", "average exit = (0.5 × 109.945 + 0.75 × 119.94 + 0.75 × 89.955) / 2");
  eq(t.gross, "12.29375", "4.9475 + 14.9175 − 7.57125");
  eq(t.fees, "0.206246875", "0.10005 + 0.02748625 + 0.0449775 + 0.033733125");
  eq(t.net, "12.087503125", "net");
  eq(st.cash, "10012.087503125", "cash = start + net");
  const s2 = acc(); P.marketOrder(s2, { side: "LONG", qty: "1", lev: "10" }, "100", 0);
  throwsCode(() => P.closePart(s2, "0", "100", 1), "PART", "0 refused");
  throwsCode(() => P.closePart(s2, "1", "100", 1), "PART", "the whole quantity is a normal close");
  eq(P.partQty(s2, "33", "0.1"), "0.3", "33 % of 1 rounded down to the step 0.1");
}
// 10 ── Partial close SHORT, then the take-profit closes the rest
{ const st = acc();
  P.marketOrder(st, { side: "SHORT", qty: "1", lev: "10" }, "100", 0);
  const x = P.closePart(st, "0.4", "90", 1);
  eq(x.price, "90.045", "exit = 90 × 1.0005");
  eq(x.gross, "3.962", "(99.95 − 90.045) × 0.4");
  P.setStops(st, null, "85", "90");
  const t = P.onCandle(st, C(89, 89.5, 84, 86), 2)[0].trade;
  is(t.reason, "TP", "take-profit closes the rest");
  eq(t.exit, "87.018", "average exit = 0.4 × 90.045 + 0.6 × 85");
  eq(t.gross, "12.932", "3.962 + (99.95 − 85) × 0.6");
  eq(t.fees, "0.078184", "0.049975 + 0.018009 + 0.6 × 85 × 0.02 %");
  eq(t.net, "12.853816", "net");
  eq(st.cash, "10012.853816", "cash = start + net");
}
console.log("paper orders: " + passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
