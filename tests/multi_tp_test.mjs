/* v5.4.0 several take-profits: planning (risk-coach.js) + the paper engine (paper.js).
   Run: node tests/multi_tp_test.mjs. Every expected number is worked out by hand in the comment next to it. */
import path from "node:path";
import fs from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const SRC = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src");
const ENG = require(path.join(SRC, "engine.js"));
const P = require(path.join(SRC, "paper.js"));
const R = require(path.join(SRC, "risk-coach.js"));
const D = ENG.D;
let passed = 0, failed = 0;
const plain = (x) => (x && typeof x === "object" && x.toPlain ? x.toPlain() : x);
function eq(a, b, msg) {
  a = plain(a);
  const ok = (a === null || b === null || a === undefined) ? a === b : D(String(a)).sub(String(b)).abs().le("1e-12");
  if (ok) passed++; else { failed++; console.log("FAIL " + msg + ": got " + a + ", expected " + b); }
}
function is(a, b, msg) { if (JSON.stringify(a) === JSON.stringify(b)) passed++; else { failed++; console.log("FAIL " + msg + ": got " + JSON.stringify(a) + ", expected " + JSON.stringify(b)); } }
function ok(c, msg) { if (c) passed++; else { failed++; console.log("FAIL " + msg); } }
function throwsCode(fn, code, msg) {
  try { fn(); failed++; console.log("FAIL " + msg + ": no error"); }
  catch (e) { if (e.message === code) passed++; else { failed++; console.log("FAIL " + msg + ": got " + e.message + ", expected " + code); } }
}
const NOFEE = { takerFee: "0", makerFee: "0", slipBps: "0", mmr: "0.5" };
const acc = (s) => P.newAccount("10000", s || NOFEE);
const C = (o, h, l, c) => ({ o: String(o), h: String(h), l: String(l), c: String(c) });
const TPS_L = [{ price: "50500", qty: "0.05" }, { price: "51000", qty: "0.03" }, { price: "52000", qty: "0.02" }];
const TPS_S = [{ price: "49500", qty: "0.05" }, { price: "49000", qty: "0.03" }, { price: "48000", qty: "0.02" }];

// 1 ── preview: Long 50,000, SL 49,500 (risk 50 USDT at 0.1 BTC), 50/30/20 → 25/30/40 USDT = 0.5/0.6/0.8 R, total 1.9 R
{ const pv = R.targetPreview({ side: "LONG", entry: "50000", sl: "49500", qty: "0.1", targets: TPS_L });
  eq(pv.risk0, "50", "start risk = 0.1 × 500");
  is(pv.rows.map((r) => plain(r.profit)), ["25", "30", "40"], "Long profit per target");
  is(pv.rows.map((r) => plain(r.r)), ["0.5", "0.6", "0.8"], "Long R per target");
  eq(pv.totalR, "1.9", "Long total 1.9 R");
  const ps = R.targetPreview({ side: "SHORT", entry: "50000", sl: "50500", qty: "0.1", targets: TPS_S });
  is(ps.rows.map((r) => plain(r.profit)), ["25", "30", "40"], "Short mirrored: profit per target");
  eq(ps.totalR, "1.9", "Short mirrored: total 1.9 R");
  eq(R.targetR("LONG", "50000", "49500", TPS_L.map((x) => x.price)), "4", "2R note uses the farthest target (52,000 = 4 R)");
  // with fees: target = maker, entry taker → profit TP1 = 25 − 0.05×50500×0.02 % − 0.05×50000×0.05 %
  const pf = R.targetPreview({ side: "LONG", entry: "50000", sl: "49500", qty: "0.1", targets: TPS_L, settings: { takerFee: "0.05", makerFee: "0.02", slipBps: "0" } });
  eq(pf.rows[0].profit, "23.245", "TP1 with fees: 25 − 0.505 − 1.25");
  eq(pf.risk0, "54.975", "start risk with fees: 50 + 0.1×49500×0.05 % + 0.1×50000×0.05 %");
  const pr = R.targetPreview({ side: "LONG", entry: "50000", sl: "49500", qty: "0.1", targets: [{ price: "50500", qty: "0.05" }, { price: null, qty: "0.05" }] });
  ok(pr.runner && pr.rows[1].profit === null && pr.rows[1].r === null, "'let the rest run' has no profit in the preview");
}

// 2 ── checks in the form: sum ≠ 100, wrong side, same price, sorting, rest needs a stop
{ const T = (p, s) => ({ price: p, share: s });
  is(R.checkTargets("LONG", "50000", [T("50500", "50"), T("51000", "30")], true).block, "TARGET_SUM", "50 + 30 ≠ 100 → refused");
  eq(R.checkTargets("LONG", "50000", [T("50500", "50"), T("51000", "30")], true).sum, "80", "sum shown: 80");
  is(R.checkTargets("LONG", "50000", [T("50500", "50"), T("51000", "60")], true).block, "TARGET_SUM", "110 % refused");
  const w = R.checkTargets("LONG", "50000", [T("50500", "50"), T("49900", "50")], true);
  is([w.block, w.idx], ["TP_LONG", 1], "Long target below the entry → refused, row 2 named");
  is(R.checkTargets("SHORT", "50000", [T("50100", "100")], true).block, "TP_SHORT", "Short target above the entry → refused");
  is(R.checkTargets("LONG", "50000", [T("51000", "50"), T("51000", "50")], true).block, "TARGET_SAME", "two targets at one price");
  is(R.checkTargets("LONG", "50000", [T("50500", "0"), T("51000", "100")], true).block, "TARGET_SHARE", "share 0 refused");
  const so = R.checkTargets("LONG", "50000", [T("52000", "20"), T("50500", "50"), T("51000", "30")], true);
  is([so.block, so.sorted.map((x) => x.price), so.sorted.map((x) => x.share)], [null, ["50500", "51000", "52000"], ["50", "30", "20"]], "Long sorted ascending, shares move along");
  const ss = R.checkTargets("SHORT", "50000", [T("49500", "50"), T("48000", "20"), T("49000", "30")], true);
  is(ss.sorted.map((x) => x.price), ["49500", "49000", "48000"], "Short sorted descending");
  const run = R.checkTargets("LONG", "50000", [T("", "50"), T("50500", "50")], true);
  is([run.block, run.sorted.map((x) => x.price)], [null, ["50500", null]], "'let the rest run' goes to the end");
  is(R.checkTargets("LONG", "50000", [T("50500", "50"), T("", "50")], false).block, "RUNNER_STOP", "rest without stop/trailing refused");
  is(R.checkTargets("LONG", "50000", [T("", "50"), T("", "50")], true).block, "RUNNER_ONE", "only one 'rest' target");
}

// 3 ── split: rounded down to the step, rounding rest to the last target, part below the minimum
{ const s1 = R.splitQty("0.1", ["50", "30", "20"], "0.001", "0.001");
  is([s1.block, s1.qtys.map(plain)], [null, ["0.05", "0.03", "0.02"]], "0.1 → 0.05 / 0.03 / 0.02");
  const s2 = R.splitQty("0.1", ["33", "33", "34"], "0.001", "0.001");
  is(s2.qtys.map(plain), ["0.033", "0.033", "0.034"], "33/33/34 of 0.1");
  const s3 = R.splitQty("0.007", ["33", "33", "34"], "0.001", "0.001");
  is(s3.qtys.map(plain), ["0.002", "0.002", "0.003"], "rounding rest: 0.00231 → 0.002 each, last gets 0.007 − 0.004 = 0.003");
  eq(s3.qtys.reduce((a, b) => a.add(b), D("0")), "0.007", "parts add up to the whole quantity");
  const s4 = R.splitQty("0.003", ["50", "30", "20"], "0.001", "0.001");
  is([s4.block, s4.idx], ["TARGET_MIN", 1], "0.003 × 30 % = 0.0009 → 0 → below the minimum, message for TP2");
  const s5 = R.splitQty("0.01", ["50", "50"], "0.001", "0.01");
  is(s5.block, "TARGET_MIN", "0.005 < minimum 0.01");
  is(R.evenShares(3), ["33", "33", "34"], "even shares for 3");
  is(R.evenShares(10), ["10", "10", "10", "10", "10", "10", "10", "10", "10", "10"], "even shares for 10");
  is(R.evenShares(6), ["16", "16", "16", "16", "16", "20"], "even shares for 6 add up to 100");
  ok(Object.keys(R.QUICK).length === 3 && R.QUICK["50/30/20"].join() === "50,30,20", "quick picks 50/50, 50/30/20, 33/33/34");
}

// 4 ── engine: all three targets hit, candle by candle, no fees → +95 = 1.9 R, ONE journal entry
{ const st = acc();
  const pos = P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: TPS_L }, "50000", 0);
  eq(pos.plannedRisk, "50", "start risk 50");
  is(pos.tps.map((x) => x.n), [1, 2, 3], "targets numbered");
  P.onCandle(st, C(50000, 50600, 49900, 50550), 1);
  ok(st.position && st.position.tps[0].hit && !st.position.tps[1].hit, "candle 1 reaches TP1 only");
  eq(st.position.qty, "0.05", "0.05 left after TP1");
  eq(st.position.margin, "250", "margin pro rata: 500 → 250");
  eq(st.cash, "9775", "cash: 10,000 − 500 margin + 250 back + 25 profit");
  P.onCandle(st, C(50550, 50900, 50400, 50800), 2);
  ok(st.position && !st.position.tps[1].hit, "candle 2 high 50,900 < TP2 – nothing");
  P.onCandle(st, C(50800, 52100, 50700, 52000), 3);
  ok(!st.position, "candle 3 reaches TP2 and TP3: closed");
  const tr = st.trades[0];
  is(st.trades.length, 1, "one trade, one journal entry");
  eq(tr.net, "95", "net = 25 + 30 + 40");
  eq(tr.r, "1.9", "total R = 95 / 50");
  eq(tr.qty, "0.1", "trade quantity = the whole position");
  is(tr.exits.map((x) => [x.target, x.price, x.qty, x.time]), [[1, "50500", "0.05", 1], [2, "51000", "0.03", 3], [3, "52000", "0.02", 3]], "partial fills: target, price, quantity, time");
  is(tr.targets, { hit: 3, n: 3 }, "targets reached 3/3");
  eq(tr.exit, D("0.05").mul("50500").add(D("0.03").mul("51000")).add(D("0.02").mul("52000")).div("0.1").toPlain(), "exit = quantity-weighted average");
  is(st.cash, "10095", "cash back + 95");
}

// 5 ── Short mirrored
{ const st = acc();
  P.marketOrder(st, { side: "SHORT", qty: "0.1", lev: "10", sl: "50500", tps: TPS_S }, "50000", 0);
  P.onCandle(st, C(50000, 50100, 47900, 48000), 1);
  const tr = st.trades[0];
  eq(tr.net, "95", "Short: 25 + 30 + 40");
  eq(tr.r, "1.9", "Short: 1.9 R");
}

// 6 ── TP1 hit, then the stop: result = partial profit + loss on the rest, R with the start risk
{ const st = acc();
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: TPS_L }, "50000", 0);
  P.onCandle(st, C(50000, 50550, 49900, 50400), 1);
  P.onCandle(st, C(50400, 50450, 49400, 49450), 2);
  const tr = st.trades[0];
  eq(tr.net, "0", "+25 on TP1, −25 on 0.05 at the stop = 0");
  eq(tr.r, "0", "0 R");
  is(tr.reason, "SL", "closed by the stop");
  is(tr.targets, { hit: 1, n: 3 }, "1/3 targets reached");
}

// 7 ── stop to entry after TP1: the rest closes at the entry → +25 = 0.5 R (start risk unchanged)
{ const st = acc();
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: TPS_L, tpOpts: { be: true } }, "50000", 0);
  P.onCandle(st, C(50000, 50550, 49900, 50400), 1);
  eq(st.position.sl, "50000", "after TP1 the stop is at the entry (no fees → exactly the entry)");
  eq(st.position.plannedRisk, "50", "start risk stays 50");
  P.onCandle(st, C(50400, 50450, 49800, 49850), 2);
  const tr = st.trades[0];
  eq(tr.net, "25", "+25 on TP1, 0 on the rest");
  eq(tr.r, "0.5", "R with the start risk: 25 / 50 = 0.5 (not 25 / 0)");
}
// 7b ── break-even includes the costs
{ const st = acc({ takerFee: "0.05", makerFee: "0.02", slipBps: "5", mmr: "0.5" });
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49000", tps: TPS_L, tpOpts: { be: true } }, "50000", 0);
  const e = D(st.position.entry);
  P.onCandle(st, C(50000, 50550, 49900, 50400), 1);
  ok(D(st.position.sl).gt(e), "break-even stop lies above the entry (fees + slippage)");
  // closing the rest at that stop (with slippage and taker fee) loses nothing on the rest
  const rest = D(st.position.qty), sl = D(st.position.sl), exit = sl.mul(D("1").sub(D("5").div("10000")));
  const restNet = exit.sub(e).mul(rest).sub(rest.mul(exit).mul("0.0005")).sub(rest.mul(e).mul("0.0005"));
  ok(restNet.abs().le("1e-9"), "rest at the break-even stop: ±0 after entry fee, exit fee and slippage (" + restNet.toPlain() + ")");
}

// 7c ── the break-even stop lies on the price grid (tick), rounded to the safe side
{ const S = { takerFee: "0.05", makerFee: "0.02", slipBps: "5", mmr: "0.5" };
  const st = acc(S);
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49000", tps: TPS_L, tpOpts: { be: true }, spec: { tick: "0.1" } }, "50000", 0);
  const raw = P.breakEvenStop(st, st.position);
  P.onCandle(st, C(50000, 50550, 49900, 50400), 1);
  ok(/^\d+(\.\d)?$/.test(st.position.sl) && D(st.position.sl).ge(raw) && D(st.position.sl).sub(raw).lt("0.1"), "Long: stop rounded UP to the tick (" + st.position.sl + " ≥ " + raw.toPlain() + ")");
  const ss = acc(S);
  P.marketOrder(ss, { side: "SHORT", qty: "0.1", lev: "10", sl: "51000", tps: TPS_S, tpOpts: { be: true }, spec: { tick: "0.1" } }, "50000", 0);
  const rs = P.breakEvenStop(ss, ss.position);
  P.onCandle(ss, C(50000, 50100, 49450, 49600), 1);
  ok(D(ss.position.sl).le(rs) && rs.sub(ss.position.sl).lt("0.1"), "Short: stop rounded DOWN to the tick (" + ss.position.sl + ")");
}

// 8 ── stop to the previous target: after TP2 the stop is at TP1
{ const st = acc();
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: TPS_L, tpOpts: { trail: true } }, "50000", 0);
  P.onCandle(st, C(50000, 50550, 49900, 50400), 1);
  eq(st.position.sl, "49500", "after TP1 alone the stop does not move with 'trail' (no previous target)");
  P.onCandle(st, C(50400, 51050, 50300, 50900), 2);
  eq(st.position.sl, "50500", "after TP2 the stop is at TP1");
  P.onCandle(st, C(50900, 50950, 50400, 50450), 3);
  const tr = st.trades[0];
  eq(tr.net, "65", "25 + 30 + 0.02 × 500 = 65");
  eq(tr.r, "1.3", "65 / start risk 50 = 1.3 R");
  is(tr.targets, { hit: 2, n: 3 }, "2/3");
}
// 8b ── both options: TP1 → entry, TP2 → TP1
{ const st = acc();
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: TPS_L, tpOpts: { be: true, trail: true } }, "50000", 0);
  P.onCandle(st, C(50000, 51050, 49900, 50900), 1);
  eq(st.position.sl, "50500", "TP1 and TP2 in one candle: the stop takes the better of entry and TP1");
}

// 9 ── replay without look-ahead: a stop and a target in the same candle → the stop (whole rest), marked uncertain
{ const st = acc();
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: TPS_L }, "50000", 0);
  P.onCandle(st, C(50000, 50600, 49400, 50000), 1);
  const tr = st.trades[0];
  is(tr.reason, "SL", "stop first");
  ok(tr.uncertain, "marked uncertain");
  eq(tr.net, "-50", "whole position at the stop: −50");
  is(tr.targets, { hit: 0, n: 3 }, "0/3");
  // the target fills only from the candle AFTER the fill
  const st2 = acc();
  const od = P.limitOrder(st2, { side: "LONG", qty: "0.1", lev: "10", price: "50000", sl: "49500", tps: TPS_L }, 0);
  ok(od.tps.length === 3, "a limit order keeps its targets");
  P.onCandle(st2, C(50100, 50600, 49950, 50500), 1);
  ok(st2.position && !st2.position.tps[0].hit, "fill candle: TP1 is not taken in the same candle (order inside unknown)");
  P.onCandle(st2, C(50500, 50600, 50400, 50550), 2);
  ok(st2.position.tps[0].hit, "next candle: TP1 hit");
  // gap: the open is already beyond TP1 and TP2 → both at the open (better than the target)
  const st3 = acc();
  P.marketOrder(st3, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: TPS_L }, "50000", 0);
  P.onCandle(st3, C(51200, 51300, 51100, 51200), 1);
  is(st3.position.exits.map((x) => [x.target, x.price]), [[1, "51200"], [2, "51200"]], "gap over TP1 and TP2: filled at the open");
  // replay class: future candles do not change what was filled
  const candles = [C(50000, 50010, 49990, 50000), C(50000, 50600, 49900, 50550), C(50550, 50700, 49400, 49500), C(49500, 53000, 49500, 52500)];
  const st4 = acc();
  P.marketOrder(st4, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: TPS_L }, "50000", 0);
  for (let i = 1; i < candles.length; i++) { P.onCandle(st4, candles[i], i); if (!st4.position) break; }
  eq(st4.trades[0].net, "0", "TP1 then stop; the later rally to 53,000 is never used");
}

// 9b ── the Replay class: step by step, a target only from the visible candle; back restores targets; events per target
{ const cs = [[50000, 50010, 49990, 50000], [50000, 50600, 49950, 50550], [50550, 51050, 50500, 51000], [51000, 51100, 50400, 50450]]
    .map((x, i) => ({ t: i * 60000, o: String(x[0]), h: String(x[1]), l: String(x[2]), c: String(x[3]) }));
  const rp = new P.Replay(cs, 0), st = acc();
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: TPS_L, tpOpts: { be: true, trail: true } }, "50000", 0);
  const e1 = rp.step(st, 60000);
  is(e1.filter((e) => e.type === "TARGET").map((e) => e.n), [1], "step 1: event TARGET 1");
  ok(e1.some((e) => e.type === "STOP_MOVED" && e.sl === "50000"), "step 1: event STOP_MOVED to the entry");
  ok(!st.position.tps[1].hit, "step 1: TP2 not seen yet (no look-ahead)");
  const e2 = rp.step(st, 60000);
  is(e2.filter((e) => e.type === "TARGET").map((e) => e.n), [2], "step 2: TP2");
  eq(st.position.sl, "50500", "step 2: stop to TP1");
  const back = rp.back();
  ok(back.position.tps[0].hit && !back.position.tps[1].hit && back.position.sl === "50000", "back: TP2 not reached again, stop at the entry");
  const st2 = back; rp.step(st2, 60000); const e3 = rp.step(st2, 60000);
  ok(e3.some((e) => e.type === "CLOSE") && st2.trades[0].targets.hit === 2, "step 3: the rest closes at the stop on TP1 – 2/3");
  eq(st2.trades[0].net, "65", "25 + 30 + 0.02 × 500");
  eq(st2.trades[0].r, "1.3", "R with the start risk");
}

// 10 ── engine checks on the order
{ throwsCode(() => P.marketOrder(acc(), { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: [{ price: "50500", qty: "0.05" }, { price: "51000", qty: "0.04" }] }, "50000", 0), "TARGET_SUM", "quantities must add up");
  throwsCode(() => P.marketOrder(acc(), { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: [{ price: "51000", qty: "0.05" }, { price: "50500", qty: "0.05" }] }, "50000", 0), "TARGET_ORDER", "not sorted → refused");
  throwsCode(() => P.marketOrder(acc(), { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: [{ price: "49900", qty: "0.1" }] }, "50000", 0), "TP_LONG", "wrong side");
  throwsCode(() => P.marketOrder(acc(), { side: "LONG", qty: "0.1", lev: "10", tps: [{ price: "50500", qty: "0.05" }, { price: null, qty: "0.05" }] }, "50000", 0), "RUNNER_STOP", "rest without a stop");
  const eleven = Array.from({ length: 11 }, (_, i) => ({ price: String(50100 + i * 100), qty: "0.01" }));
  throwsCode(() => P.marketOrder(acc(), { side: "LONG", qty: "0.11", lev: "10", sl: "49500", tps: eleven }, "50000", 0), "TARGETS", "more than 10 targets refused");
}

// 11 ── ten targets; remove one and add it again (setTargets on the open position)
{ const st = acc();
  const ten = Array.from({ length: 10 }, (_, i) => ({ price: String(50100 + i * 100), qty: "0.01" }));
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: ten }, "50000", 0);
  is(st.position.tps.length, 10, "10 targets");
  P.onCandle(st, C(50000, 50250, 49900, 50200), 1);
  is(st.position.tps.filter((x) => x.hit).length, 2, "TP1 and TP2 hit");
  // remove TP5 (its quantity goes to the last), then add it back
  const open = st.position.tps.filter((x) => !x.hit).map((x) => ({ price: x.price, qty: x.qty }));
  const without = open.filter((x) => x.price !== "50500"); without[without.length - 1].qty = "0.02";
  P.setTargets(st, without, "50200");
  is(st.position.tps.length, 9, "9 targets after removing one");
  is(st.position.tps.map((x) => x.n), [1, 2, 3, 4, 5, 6, 7, 8, 9], "renumbered, the reached ones keep their number");
  const back = without.slice(); back.splice(2, 0, { price: "50500", qty: "0.01" }); back[back.length - 1].qty = "0.01";
  P.setTargets(st, back, "50200");
  is(st.position.tps.length, 10, "10 targets again");
  throwsCode(() => P.setTargets(st, back.concat([{ price: "52000", qty: "0" }]), "50200"), "TARGETS", "an 11th target is refused");
  P.onCandle(st, C(50200, 51100, 50150, 51000), 2);
  ok(!st.position, "all reached");
  eq(st.trades[0].net, D("0").add("1").add("2").add("3").add("4").add("5").add("6").add("7").add("8").add("9").add("10").toPlain(), "net = Σ 0.01 × (100…1000)");
  is(st.trades[0].targets, { hit: 10, n: 10 }, "10/10");
}

// 12 ── manual partial close with targets: liquidation, margin, targets fitted to the rest
{ const st = acc();
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49500", tps: TPS_L }, "50000", 0);
  const liq0 = st.position.liq;
  P.closePart(st, "0.04", "50000", 1);
  eq(st.position.margin, "300", "margin 500 → 300");
  is(st.position.liq, liq0, "isolated: liquidation price recomputed (same price)");
  is(st.position.tps.map((x) => x.qty), ["0.05", "0.01", "0"], "targets shrink from the last one");
  P.onCandle(st, C(50000, 52100, 49900, 52000), 2);
  ok(!st.position, "closed by the targets");
}

// 13 ── CFD position with several targets
{ const st = acc();
  const cfd = { contract: "1", qc: "1", half: "0", slip: "0", commUnit: "0", commRate: "0", stopOut: "0.5", broker: "x", account: "y" };
  P.marketOrder(st, { side: "LONG", qty: "10", lev: "20", sl: "1990", tps: [{ price: "2010", qty: "5" }, { price: "2020", qty: "5" }], cfd: cfd }, "2000", 0);
  P.onCandle(st, C(2000, 2015, 1995, 2012), 1);
  ok(st.position && st.position.tps[0].hit, "CFD: TP1 hit");
  P.onCandle(st, C(2012, 2025, 2005, 2020), 2);
  eq(st.trades[0].net, "150", "CFD: 5 × 10 + 5 × 20");
  eq(st.trades[0].r, "1.5", "CFD: 150 / start risk 100");
}

// 14 ── old journal data (one TP, no targets) loads and shows "–"
{ const old = { version: 1, start: "10000", cash: "10010", seq: 2, settings: P.DEFAULT_SETTINGS, position: null, orders: [], equity: [],
    trades: [{ id: 1, side: "LONG", qty: "1", entry: "100", exit: "110", net: "10", r: "1", reason: "TP", tp: "110", sl: "90" }] };
  const a = P.sanitizeAccount(JSON.parse(JSON.stringify(old)));
  ok(P.validAccount(a), "old account valid");
  is(R.targetsHit(a.trades[0]), null, "old trade: no 'targets reached' (shown as –)");
  is(R.targetStats(a.trades), [], "no TP statistics from old trades");
  const st = P.newAccount("10000");
  const T0 = { side: "LONG", qty: "1", entry: "1", exit: "1", net: "0", gross: "0", fees: "0", funding: "0", r: null, reason: "TP" };
  st.trades = a.trades.concat([{ ...T0, tps: [{ n: 1, price: "1", hit: true }, { n: 2, price: "2", hit: false }, { n: 3, price: null, hit: false }], targets: { hit: 1, n: 2 } },
    { ...T0, tps: [{ n: 1, price: "1", hit: true }, { n: 2, price: "2", hit: true }], targets: { hit: 2, n: 2 } }]);
  is(R.targetStats(st.trades), [{ n: 1, hit: 2, of: 2 }, { n: 2, hit: 1, of: 2 }], "TP1 2 of 2, TP2 1 of 2 (the 'rest' is not counted)");
  is(R.targetsHit(st.trades[1]), { hit: 1, n: 2 }, "1/2");
  ok(P.stats(st).trades === 3, "stats still work with mixed trades");
}

// 15 ── texts in 7 languages
{ const X = require(path.join(SRC, "trade", "targets-i18n.js")).TEXT;
  const langs = ["en", "de", "tr", "ar", "es", "ru", "pt"], keys = Object.keys(X.en);
  langs.forEach((l) => { const miss = keys.filter((k) => !X[l] || !X[l][k]); is(miss, [], "targets texts complete: " + l); });
  langs.forEach((l) => { keys.forEach((k) => { const a = (X.en[k].match(/\{\w+\}/g) || []).sort().join(), b = (X[l][k].match(/\{\w+\}/g) || []).sort().join(); if (a !== b) { failed++; console.log("FAIL placeholders " + l + "." + k); } }); });
  const all = JSON.stringify(X).toLowerCase();
  ["bullish", "bearish", "bullisch", "bärisch", "kaufen sie", "buy now", "garant"].forEach((w) => ok(!all.includes(w), "no advice words: " + w));
}

console.log("multi_tp_test: " + passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
