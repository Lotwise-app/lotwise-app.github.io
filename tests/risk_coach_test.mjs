/* v5.3.0 risk coach for Practice: size from risk, stop checks, target in R, liquidation, journal hints.
   Run: node tests/risk_coach_test.mjs   (prints "N passed, 0 failed") */
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const SRC = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src");
const R = require(path.join(SRC, "risk-coach.js"));
const P = require(path.join(SRC, "paper.js"));
const { D } = require(path.join(SRC, "engine.js"));

let passed = 0, failed = 0;
const ok = (c, m) => { if (c) passed++; else { failed++; console.log("FAIL " + m); } };
const eq = (a, b, m) => ok(a !== null && a !== undefined && D(String(a.toPlain ? a.toPlain() : a)).cmp(D(String(b))) === 0, m + ": got " + (a && a.toPlain ? a.toPlain() : a) + ", expected " + b);
const NOFEE = { takerFee: "0", makerFee: "0", slipBps: "0", mmr: "0.5" };
const FEES = { takerFee: "0.05", makerFee: "0.02", slipBps: "5", mmr: "0.5" };
const base = (x) => Object.assign({ side: "LONG", equity: "10000", cash: "10000", riskPct: "0.5", entry: "50000", sl: "49500", lev: "20",
  type: "market", settings: NOFEE, spec: { step: "0.001", minQty: "0.001" } }, x);

// 1 ── Long: account 10 000, 0.5 %, entry 50 000, SL 49 500, no fees → risk 50 USDT, 0.1 BTC
{ const p = R.plan(base());
  ok(p.block === null, "long: no block (" + p.block + ")");
  eq(p.riskBudget, "50", "long: risk budget 10 000 × 0.5 %");
  eq(p.qty, "0.1", "long: 50 / 500 = 0.1 BTC");
  eq(p.loss, "50", "long: loss at SL 50 USDT");
  eq(p.lossPct, "0.5", "long: loss 0.5 %");
  eq(p.notional, "5000", "long: position value 0.1 × 50 000");
  eq(p.margin, "250", "long: margin at 20x"); }

// 2 ── Short mirrored: SL 50 500 → 0.1 BTC
{ const p = R.plan(base({ side: "SHORT", sl: "50500" }));
  ok(p.block === null, "short: no block");
  eq(p.qty, "0.1", "short: 0.1 BTC");
  eq(p.loss, "50", "short: loss 50"); }

// 3 ── Limit: uses the limit price (here 49 800 → stop distance 300 → 50/300 = 0.1666 → 0.166)
{ const p = R.plan(base({ type: "limit", entry: "49800" }));
  eq(p.qty, "0.166", "limit long: rounded down to step 0.001");
  ok(p.loss.le("50"), "limit long: loss ≤ risk");
  const s = R.plan(base({ type: "limit", side: "SHORT", entry: "50200", sl: "50500" }));
  eq(s.qty, "0.166", "limit short: rounded down"); }

// 4 ── With fees + slippage: the loss at the stop is never above the chosen risk (many cases), and the simulation agrees
{ let worst = D("0");
  for (const [side, entry, sl, pctRisk] of [["LONG", "50000", "49500", "0.5"], ["SHORT", "50000", "50500", "0.5"], ["LONG", "1234.56", "1200.1", "1"],
    ["SHORT", "0.5123", "0.5301", "0.25"], ["LONG", "65000", "64990", "1"], ["SHORT", "3000", "3100", "2"]]) {
    for (const type of ["market", "limit"]) {
      const p = R.plan(base({ side, entry, sl, riskPct: pctRisk, settings: FEES, type, lev: "2", spec: { step: "0.0001" }, cash: "1000000" }));
      ok(p.block === null, `fees ${side} ${entry} ${type}: no block (${p.block})`);
      ok(p.loss.le(p.riskBudget), `fees ${side} ${entry} ${type}: loss ${p.loss.toPlain()} ≤ budget ${p.riskBudget.toPlain()}`);
      // open the position in the simulation and let the stop fill: the real loss stays within the budget
      const st = P.newAccount("10000", FEES); st.cash = "1000000";
      const o = { side, qty: p.qty.toPlain(), lev: "2", sl };
      if (type === "market") P.marketOrder(st, o, entry, 1);
      else { P.limitOrder(st, Object.assign({ price: entry }, o), 1); P.onCandle(st, { o: entry, h: entry, l: entry, c: entry }, 2); }
      const far = side === "LONG" ? D(sl).mul("0.9999").toPlain() : D(sl).mul("1.0001").toPlain();
      const ev = P.onCandle(st, { o: entry, h: side === "LONG" ? entry : far, l: side === "LONG" ? far : entry, c: far }, 3);
      const tr = st.trades[0];
      ok(tr && tr.reason === "SL", `sim ${side} ${entry} ${type}: closed at the stop`);
      const loss = D(tr.net).neg();
      ok(loss.le(p.riskBudget), `sim ${side} ${entry} ${type}: real loss ${loss.toPlain()} ≤ budget ${p.riskBudget.toPlain()}`);
      if (loss.gt(worst)) worst = loss;
    }
  }
  ok(worst.gt("0"), "fees: the simulation produced losses"); }

// 5 ── Rounding down, too small, too little cash
{ const p = R.plan(base({ equity: "10003", spec: { step: "0.01" } }));      // 50.015 / 500 = 0.10003 → 0.1 (never 0.11)
  eq(p.qty, "0.1", "rounded down to step 0.01");
  const tiny = R.plan(base({ equity: "100", spec: { step: "0.001", minQty: "0.001" } }));   // 0.5 / 500 = 0.001 ok
  eq(tiny.qty, "0.001", "exactly the minimum is allowed");
  const small = R.plan(base({ equity: "50", spec: { step: "0.001", minQty: "0.001" } }));  // 0.25 / 500 = 0.0005 → 0
  ok(small.block === "QTY_ZERO" || small.block === "MIN_QTY", "smallest size too big for the risk → block (" + small.block + ")");
  ok(small.qty === null, "no quantity when blocked by size");
  const mn = R.plan(base({ equity: "1000", spec: { step: "0.0001", minQty: "0.002" } }));  // 5/500 = 0.01 ≥ 0.002 ok
  ok(mn.block === null, "min qty below size → ok");
  const mq = R.plan(base({ equity: "100", spec: { step: "0.0001", minQty: "0.002" } }));   // 0.5/500 = 0.001 < 0.002
  ok(mq.block === "MIN_QTY", "below min qty → MIN_QTY");
  const cash = R.plan(base({ cash: "200", lev: "20" }));                                  // margin 250 > 200
  ok(cash.block === "CASH", "too little cash for the margin → CASH");
  eq(cash.need, "250", "CASH: needed amount");
  eq(cash.free, "200", "CASH: free amount");
  eq(cash.qty, "0.1", "CASH: the size is NOT changed silently"); }

// 6 ── No SL, SL on the wrong side, SL = entry (no division by zero)
{ ok(R.plan(base({ sl: "" })).block === "NO_SL", "risk way: no SL → NO_SL");
  ok(R.plan(base({ sl: null })).block === "NO_SL", "risk way: null SL → NO_SL");
  ok(R.plan(base({ sl: "50100" })).block === "SL_LONG", "long SL above entry → SL_LONG");
  ok(R.plan(base({ side: "SHORT", sl: "49900" })).block === "SL_SHORT", "short SL below entry → SL_SHORT");
  ok(R.plan(base({ sl: "50000" })).block === "SL_EQ", "SL = entry → SL_EQ");
  ok(R.plan(base({ side: "SHORT", sl: "50000" })).block === "SL_EQ", "short SL = entry → SL_EQ");
  ok(R.targetR("LONG", "50000", "50000", "51000") === null, "targetR with SL = entry → null, no division by zero");
  const m = R.manualCheck(base({ sl: "" }));
  ok(m.block === null && m.confirm.indexOf("NO_SL") >= 0, "manual way: no SL → ask first");
  ok(R.manualCheck(base({ sl: "50100" })).block === "SL_LONG", "manual way: wrong side → always refused");
  ok(R.manualCheck(base({ sl: "50000" })).block === "SL_EQ", "manual way: SL = entry → refused");
  ok(R.manualCheck(base()).confirm.length === 0, "manual way: good stop, 20x → nothing to ask"); }

// 7 ── Target in R and the 2R note
{ const p = R.plan(base({ tp: "50900" }));       // 900 / 500 = 1.8 R
  eq(p.r, "1.8", "target 1.8 R"); ok(p.lowR === true, "1.8 R < 2 → note");
  const q = R.plan(base({ tp: "51000" }));       // exactly 2 R → no note
  eq(q.r, "2", "target 2 R"); ok(q.lowR === false, "2 R → no note");
  ok(R.plan(base()).r === null && R.plan(base()).lowR === false, "no TP → no note");
  eq(R.targetR("LONG", "50000", "49500", ["50500", "51500", "50800"]), "3", "several targets → the farthest (3 R)");
  eq(R.targetR("SHORT", "50000", "50500", ["49000", "49500"]), "2", "short several targets → farthest (2 R)");
  ok(R.plan(base({ tp: "50900", sl: "" })).lowR === false, "no stop → no R note"); }

// 8 ── Liquidation behind the stop: Long 50 000, SL 49 500, 100x → warning; 20x → ok. Short mirrored.
{ const l100 = R.liqCheck("LONG", "50000", "49500", "100", "0.5");      // liq = 50 000 × (1 − 0.01 + 0.005) = 49 750
  eq(l100.liq, "49750", "liq long 100x"); ok(l100.state === "beyond", "long 100x: liquidated before the stop");
  const l20 = R.liqCheck("LONG", "50000", "49500", "20", "0.5");        // liq = 50 000 × (1 − 0.05 + 0.005) = 47 750
  eq(l20.liq, "47750", "liq long 20x"); ok(l20.state === "ok", "long 20x: ok");
  const s100 = R.liqCheck("SHORT", "50000", "50500", "100", "0.5");     // 50 250
  eq(s100.liq, "50250", "liq short 100x"); ok(s100.state === "beyond", "short 100x: warning");
  ok(R.liqCheck("SHORT", "50000", "50500", "20", "0.5").state === "ok", "short 20x: ok");
  // too close: gap < half the stop distance. Long 50 000 / 49 500 at 60x: liq = 50 000 × (1 − 1/60 + 0.005) = 49 416.67 → gap 83 < 250
  ok(R.liqCheck("LONG", "50000", "49500", "60", "0.5").state === "near", "long 60x: too close");
  ok(R.liqCheck("SHORT", "50000", "50500", "60", "0.5").state === "near", "short 60x: too close");
  const pl = R.plan(base({ lev: "100" }));
  ok(pl.block === "LIQ" && pl.liqState === "beyond", "risk way 100x → blocked (LIQ)");
  ok(R.plan(base({ lev: "20" })).block === null, "risk way 20x → ok");
  ok(R.plan(base({ side: "SHORT", sl: "50500", lev: "100" })).block === "LIQ", "risk way short 100x → blocked");
  const mc = R.manualCheck(base({ lev: "100" }));
  ok(mc.block === null && mc.confirm.indexOf("LIQ") >= 0, "manual way 100x → ask first");
  // the leverage does not change the risk: same quantity and loss at 2x and 20x
  const a = R.plan(base({ lev: "2", cash: "1e9" })), b = R.plan(base({ lev: "20" }));
  ok(a.qty.cmp(b.qty) === 0 && a.loss.cmp(b.loss) === 0, "leverage changes the margin only, not the risk");
  ok(a.margin.gt(b.margin), "more leverage → less margin"); }

// 9 ── Start risk stays when the stop is moved; R uses it
{ const st = P.newAccount("10000", NOFEE);
  P.marketOrder(st, { side: "LONG", qty: "0.1", lev: "10", sl: "49500" }, "50000", 1);
  eq(st.position.plannedRisk, "50", "start risk 50");
  eq(st.position.eq0, "10000", "account at the open stored");
  P.setStops(st, "50200", null, "51000");               // stop moved up to 50 200
  eq(st.position.plannedRisk, "50", "moved stop: start risk unchanged");
  P.onCandle(st, { o: "51000", h: "51000", l: "50100", c: "50100" }, 2);
  const tr = st.trades[0];
  eq(tr.net, "20", "closed at the moved stop: +20");
  eq(tr.r, "0.4", "R = 20 / start risk 50 (not / the new stop distance)");
  eq(tr.risk0, "50", "trade keeps the start risk");
  eq(tr.eq0, "10000", "trade keeps the account at the open");
  eq(R.tradeRiskPct(tr), "0.5", "risk % = 50 / 10 000");
  // trailing stop: the same
  const s2 = P.newAccount("10000", NOFEE);
  P.marketOrder(s2, { side: "SHORT", qty: "0.1", lev: "10", sl: "50500", trail: { mode: "price", dist: "500" } }, "50000", 1);
  P.onCandle(s2, { o: "50000", h: "50000", l: "49000", c: "49000" }, 2);   // best 49 000 → stop 49 500
  eq(s2.position.sl, "49500", "trailing stop moved");
  eq(s2.position.plannedRisk, "50", "trailing: start risk unchanged");
  P.onCandle(s2, { o: "49000", h: "49600", l: "49000", c: "49600" }, 3);
  eq(s2.trades[0].r, "1", "trailing exit +50 → 1 R"); }

// 10 ── Journal hints exactly at their limits
const T = (net, r, risk0, eq0) => ({ net: String(net), r: r === null ? null : String(r), risk0: risk0 == null ? undefined : String(risk0), eq0: eq0 == null ? undefined : String(eq0) });
{ // one trade = exactly 50 % of the profit → no hint; 50.01 % → hint
  const five = [T(50, 1, 50, 10000), T(20, 0.4, 50, 10000), T(20, 0.4, 50, 10000), T(10, 0.2, 50, 10000), T(0, 0, 50, 10000)];   // total 100, max 50
  ok(!R.insights(five).hints.some(h => h.code === "ONE_TRADE"), "exactly 50 % → no hint");
  const more = [T(50.01, 1, 50, 10000), T(20, 0.4, 50, 10000), T(20, 0.4, 50, 10000), T(10, 0.2, 50, 10000), T(-0.01, 0, 50, 10000)];
  const h = R.insights(more).hints.find(x => x.code === "ONE_TRADE");
  ok(!!h, "above 50 % → hint"); eq(h.pct, "50.01", "hint: share"); eq(h.rest, "49.99", "hint: without it");
  const four = more.slice(0, 4);
  ok(!R.insights(four).hints.some(x => x.code === "ONE_TRADE"), "only 4 trades → no hint");
  const loss = [T(60, 1, 50, 10000), T(-30, -1, 50, 10000), T(-30, -1, 50, 10000), T(-10, -1, 50, 10000), T(-5, -1, 50, 10000)];
  ok(!R.insights(loss).hints.some(x => x.code === "ONE_TRADE"), "total ≤ 0 → no hint"); }
{ // size spread: median 0.5 %; max exactly 1.5 % (3×) → none; 1.51 % → hint
  const mk = (top) => [T(1, 1, 50, 10000), T(1, 1, 50, 10000), T(1, 1, top, 10000)];
  ok(!R.insights(mk(150)).hints.some(h => h.code === "SIZE_SPREAD"), "exactly 3 × median → no hint");
  ok(R.insights(mk(151)).hints.some(h => h.code === "SIZE_SPREAD"), "above 3 × median → hint");
  ok(!R.insights([T(1, 1, 50, 10000), T(1, 1, 500, 10000)]).hints.some(h => h.code === "SIZE_SPREAD"), "fewer than 3 risk values → no hint"); }
{ // sample size: 29 → "1 left"; 30 → none; 0 → none
  const many = (n) => Array.from({ length: n }, () => T(1, 0.1, 50, 10000));
  const h29 = R.insights(many(29)).hints.find(h => h.code === "SAMPLE");
  ok(h29 && h29.left === 1, "29 trades → 1 left");
  ok(!R.insights(many(30)).hints.some(h => h.code === "SAMPLE"), "30 trades → no sample hint");
  ok(R.insights([]).hints.length === 0, "no trades → no hint"); }
{ // at most two hints, in a fixed order
  const all = [T(100, 2, 50, 10000), T(1, 0.02, 50, 10000), T(1, 0.02, 50, 10000), T(1, 0.02, 50, 10000), T(1, 0.02, 500, 10000)];
  const hs = R.insights(all).hints.map(h => h.code);
  ok(hs.length === 2 && hs[0] === "ONE_TRADE" && hs[1] === "SIZE_SPREAD", "max 2 hints: " + hs.join(",")); }
{ // total in R and trades without a stop
  const x = R.insights([T(50, 1, 50, 10000), T(-50, -1, 50, 10000), T(30, null), T(20, 0.5, 40, 10000)]);
  eq(x.totalR, "0.5", "total in R = 1 − 1 + 0.5 (trade without stop not counted)");
  ok(x.noStop === 1 && x.rCount === 3, "1 trade without stop");
  ok(R.insights([T(5, null)]).totalR === null, "no measurable trade → total in R –"); }

// 11 ── Old journal data without the new fields loads and works
{ const old = { version: 1, start: "10000", cash: "10100", seq: 2, settings: FEES, position: null, orders: [], equity: [],
    trades: [{ id: 1, symbol: "BTC", exchange: "binance", side: "LONG", qty: "0.1", lev: "5", entry: "50000", exit: "51000", net: "100", r: null, reason: "TP", fees: "0", gross: "100", funding: "0" },
      { id: 2, symbol: "BTC", exchange: "binance", side: "SHORT", qty: "0.1", lev: "5", entry: "50000", exit: "50000", net: "0", reason: "MANUAL", fees: "0", gross: "0", funding: "0" }] };
  let threw = false, x, s;
  try { x = R.insights(old.trades); s = P.stats(old); } catch (e) { threw = true; console.log(e); }
  ok(!threw, "old trades: no error");
  ok(R.tradeRiskPct(old.trades[0]) === null, "old trade: risk % → null (shown as –)");
  ok(x.noStop === 2 && x.totalR === null, "old trades: not in R, nothing guessed");
  ok(s.trades === 2, "old trades: statistics still count them");
  ok(old.trades.length === 2 && !("risk0" in old.trades[0]), "old trades: nothing added, nothing deleted"); }

// 12 ── texts: all 7 languages, same keys, same {placeholders}, nothing empty, no advice words
{ const X = require(path.join(SRC, "trade", "risk-i18n.js")).TEXT;
  const langs = ["en", "de", "tr", "ar", "es", "ru", "pt"], keys = Object.keys(X.en);
  ok(langs.every(l => X[l]), "7 languages present");
  const ph = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join(",");
  langs.forEach(l => keys.forEach(k => {
    ok(typeof X[l][k] === "string" && X[l][k].trim() !== "", `${l}.${k} present`);
    ok(ph(X[l][k]) === ph(X.en[k]), `${l}.${k} placeholders ${ph(X[l][k])} = ${ph(X.en[k])}`);
  }));
  ok(Object.keys(X).every(l => Object.keys(X[l]).length === keys.length), "no extra keys");
  const all = JSON.stringify(X).toLowerCase();
  ok(!/\b(buy now|sell now|kaufen jetzt|signal|bullish|bearish|bullisch|bärisch)\b/.test(all), "no signals / buy-sell words"); }

console.log(`risk_coach_test: ${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
