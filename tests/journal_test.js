/* Journal metrics & rule-break cost tests. Run: node tests/journal_test.js */
const path = require("path");
const J = require(path.join(__dirname, "..", "src", "journal.js"));
const ENG = require(path.join(__dirname, "..", "src", "engine.js"));
const D = ENG.D;

let failed = 0, passed = 0;
function eq(actual, expected, msg) {
  if (actual && typeof actual === "object" && actual.toPlain) actual = actual.toPlain();
  const ok = (actual === null || expected === null)
    ? actual === expected
    : D(String(actual)).sub(String(expected)).abs().le("1e-12");
  if (ok) passed++; else { failed++; console.log("FAIL " + msg + ": got " + actual + ", expected " + expected); }
}
function is(actual, expected, msg) {
  if (actual === expected) passed++; else { failed++; console.log("FAIL " + msg + ": got " + JSON.stringify(actual) + ", expected " + JSON.stringify(expected)); }
}

/* Gold Short example (hand-calculated, fees 0.05 %, no slippage in journal prices):
   Entry 3769.8, SL 3783.2, qty 0.094 XAU, lev 20, equity 10000, TP 3740, exit = SL.
   stopDist = 3783.2 − 3769.8 = 13.4
   grossRisk = 13.4 × 0.094 = 1.2596
   feeRisk = 3769.8×0.094×0.0005 + 3783.2×0.094×0.0005
           = 0.1771806 + 0.1778104 = 0.354991
   riskUsdt = 1.2596 + 0.354991 = 1.614591
   risk% = 1.614591 / 10000 × 100 = 0.01614591
   Liq Short: 3769.8 × (1 + 1/20 − 0.005) = 3769.8 × 1.045 = 3939.441  (SL 3783.2 < liq → OK)
   Result at exit=SL via tradePnl = −1.614591 USDT = −1 R (initialRisk = riskUsdt)
   Planned CRV gross with TP 3740:
     rewardDist = 3769.8 − 3740 = 29.8 ; grossRR = 29.8 / 13.4 ≈ 2.223880597…
*/
{
  const m = J.computeMetrics({
    side: "SHORT", entry: "3769.8", stop: "3783.2", tp: "3740", exit: "3783.2",
    qty: "0.094", lev: "20", feeIn: "0.05", feeOut: "0.05", equity: "10000", mmr: "0.5"
  });
  eq(m.stopDistance, "13.4", "XAU journal: stop distance");
  eq(m.riskUsdt, "1.614591", "XAU journal: risk USDT incl. fees");
  eq(m.riskPercent, "0.01614591", "XAU journal: risk % of 10k");
  eq(m.liq, "3939.441", "XAU journal: liq price");
  is(m.liqBeforeSl, false, "XAU journal: SL is before liquidation (short)");
  eq(m.resultUsdt, "-1.614591", "XAU journal: result at SL");
  eq(m.resultR, "-1", "XAU journal: result in R vs planned risk");
  eq(m.plannedRR, "2.223880597014925373134328358208", "XAU journal: planned gross CRV");
}

/* Liquidation before SL warning (very high leverage) */
{
  const m = J.computeMetrics({
    side: "SHORT", entry: "3769.8", stop: "3783.2", qty: "0.094", lev: "125",
    feeIn: "0.05", feeOut: "0.05", equity: "10000", mmr: "0.5"
  });
  // liq = 3769.8 × (1 + 1/125 − 0.005) = 3769.8 × 1.003 = 3781.1094 ; SL 3783.2 >= liq → warn
  is(m.liqBeforeSl, true, "high lev: liquidation before SL warned");
}

/* Cost of rule breaks – sample book */
{
  const trades = [
    { resultUsdt: "10", resultR: "1", ruleBreaks: [] },
    { resultUsdt: "-8", resultR: "-1", ruleBreaks: ["highLev"] },
    { resultUsdt: "6", resultR: "0.8", ruleBreaks: [] },
    { resultUsdt: "-12", resultR: "-1.5", ruleBreaks: ["highLev", "chase"] }
  ];
  /* actual total = 10 − 8 + 6 − 12 = −4
     without highLev trades: 10 + 6 = 16
     with highLev sum = −8 + −12 = −20 ; avgR = (−1 + −1.5)/2 = −1.25 */
  const c = J.ruleBreakCost(trades, "highLev");
  eq(c.actualTotal, "-4", "rule-break: actual total");
  eq(c.withSum, "-20", "rule-break: sum WITH highLev");
  eq(c.withoutSum, "16", "rule-break: sum WITHOUT highLev (= counterfactual)");
  eq(c.counterfactualTotal, "16", "rule-break: counterfactual total");
  eq(c.withAvgR, "-1.25", "rule-break: avg R with highLev");
  eq(c.withoutAvgR, "0.9", "rule-break: avg R without highLev");
  is(c.withCount, 2, "rule-break: two trades with highLev");
}

/* Checklist fidelity */
{
  const checklist = J.DEFAULT_CHECKLIST;
  const full = { resultUsdt: "5", resultR: "1", checklist: {} };
  checklist.forEach(c => { full.checklist[c.id] = true; });
  const part = { resultUsdt: "-3", resultR: "-1", checklist: { trend: true } };
  const f = J.checklistFidelity([full, part], checklist);
  eq(f.full.total, "5", "checklist full total");
  eq(f.partial.total, "-3", "checklist partial total");
  is(f.full.count, 1, "one full checklist trade");
}

/* Backup reminder: ≥5 trades AND backup missing/old */
{
  const store = J.emptyStore();
  is(J.needsBackupReminder(store), false, "backup: 0 trades → no banner");
  store.trades = [{}, {}, {}, {}];
  is(J.needsBackupReminder(store), false, "backup: 4 trades → no banner");
  store.trades.push({});
  is(J.needsBackupReminder(store), true, "backup: 5 trades, no backup → banner");
  J.markBackup(store, Date.now());
  is(J.needsBackupReminder(store, Date.now()), false, "backup: fresh backup → no banner");
  store.lastBackupAt = Date.now() - 8 * 86400000;
  is(J.needsBackupReminder(store, Date.now()), true, "backup: 8 days old → banner");
}

/* Custom setups */
{
  const store = J.emptyStore();
  const row = J.addCustomSetup(store, "  My Sweep  ");
  is(!!row && row.name === "My Sweep", true, "custom setup created");
  is(J.setupName(store, row.id), "My Sweep", "custom setup name lookup");
  store.trades.push({ setup: row.id, resultUsdt: "1" });
  is(J.removeCustomSetup(store, row.id).ok, false, "custom setup in use → cannot delete");
  store.trades = [];
  is(J.removeCustomSetup(store, row.id).ok, true, "custom setup unused → deleted");
  is((store.customSetups || []).length, 0, "custom setups empty after delete");
}

/* v3.2.0 dashboard metrics on a hand-calculated set.
   Equity 1000 → 1020 (peak) → 1010 → 1000 → 1005 → 995.
   Max drawdown vs equity = (1020 − 995) / 1020 × 100 = 2.450980392…%  (the old formula vs peak profit gave 125 %).
   PF = 25 / 30; avg R = (2 − 1 − 1 + 0.5 − 1) / 5 = −0.1; cumulative R 2,1,0,0.5,−0.5 → R drawdown 2.5. */
function seeded(withEquity) {
  const mk = (i, usdt, r, setup, extra) => Object.assign({
    id: i, openedAt: "2026-01-0" + i + "T10:00:00.000Z", closedAt: "2026-01-0" + i + "T12:00:00.000Z",
    side: "LONG", market: "BTC", setup: setup, feeling: "calm", ruleBreaks: [], note: "",
    equity: withEquity && i === 1 ? "1000" : null, resultUsdt: String(usdt), resultR: String(r)
  }, extra || {});
  return [
    mk(3, -10, -1, "bos", { ruleBreaks: ["movedSl"], tags: ["revenge"] }),
    mk(1, 20, 2, "fvg"),
    mk(2, -10, -1, "fvg", { feeling: "fomo", ruleBreaks: ["chase"] }),
    mk(4, 5, 0.5, "bos", { note: "waited too long #hesitation" }),
    mk(5, -10, -1, "fvg", { ruleBreaks: ["movedSl"] }),
    { id: 6, openedAt: "2026-01-06T10:00:00.000Z", resultUsdt: null, resultR: null, setup: "fvg" }
  ];
}
{
  const st = J.overallStats(seeded(true));
  is(st.trades, 5, "dash: open trade ignored");
  eq(st.winRate, "40", "dash: win rate");
  eq(st.profitFactor, D("25").div("30").toPlain(), "dash: profit factor 25/30");
  eq(st.avgR, "-0.1", "dash: avg R");
  eq(st.total, "-5", "dash: total");
  eq(st.startBalance, "1000", "dash: start balance from first trade");
  eq(st.endBalance, "995", "dash: end balance");
  eq(st.maxDrawdown, D("25").div("1020").mul("100").toPlain(), "dash: max drawdown vs equity peak 1020");
  eq(st.maxDrawdownUsdt, "25", "dash: max drawdown in USDT");
  eq(st.maxDrawdownR, "2.5", "dash: R drawdown");
  is(st.drawdownBasis, "equity", "dash: drawdown basis equity");
  is(st.equityCurve.map(p => p.eq).join(","), "1020,1010,1000,1005,995", "dash: equity curve points");
  eq(st.equityCurve[4].ddPct, D("25").div("1020").mul("100").toPlain(), "dash: last point drawdown %");
  is(Number(st.maxDrawdown) < 100, true, "dash: drawdown never measured vs peak profit");

  const noBal = J.overallStats(seeded(false));
  is(noBal.maxDrawdown, null, "dash: no account size → no % drawdown");
  eq(noBal.maxDrawdownR, "2.5", "dash: no account size → R drawdown");
  is(noBal.drawdownBasis, "r", "dash: basis r");

  const deep = J.overallStats([
    { openedAt: "1", equity: "100", resultUsdt: "-150", resultR: "-3" }
  ]);
  eq(deep.maxDrawdown, "100", "dash: drawdown capped at 100 %");

  const strat = J.strategyStats(seeded(true), t => t.setup);
  is(strat.map(s => s.key).join(","), "fvg,bos", "strategy: sorted by trades");
  is(strat[0].trades, 3, "strategy fvg: trades");
  eq(strat[0].winRate, D("100").div("3").toPlain(), "strategy fvg: win rate 1/3");
  eq(strat[0].avgR, "0", "strategy fvg: avg R");
  eq(strat[0].profitFactor, "1", "strategy fvg: PF 20/20");
  eq(strat[0].net, "0", "strategy fvg: net");
  eq(strat[1].winRate, "50", "strategy bos: win rate");
  eq(strat[1].avgR, "-0.25", "strategy bos: avg R");
  eq(strat[1].profitFactor, "0.5", "strategy bos: PF 5/10");
  eq(strat[1].net, "-5", "strategy bos: net");

  const rb = J.ruleBreakSummary(seeded(true));
  is(rb.tradesWithBreak, 3, "rule breaks: trades with a break");
  is(rb.instances, 3, "rule breaks: instances");
  eq(rb.cleanAvgR, "1.25", "rule breaks: avg R without breaks");
  is(rb.rows.map(r => r.id + ":" + r.count).join(","), "movedSl:2,chase:1", "rule breaks: rows");
  eq(rb.rows[0].sumR, "-2", "rule breaks movedSl: sum R");
  eq(rb.rows[0].impactR, "-4.5", "rule breaks movedSl: impact −2 − 2×1.25");
  eq(rb.rows[1].impactR, "-2.25", "rule breaks chase: impact −1 − 1.25");
  eq(rb.impactR, "-6.75", "rule breaks: total impact");

  const ps = J.psychologyStats(seeded(true));
  is(ps.rows.map(r => r.tag + ":" + r.count).join(","), "movedStop:2,fomo:1,revenge:1,hesitation:1", "psychology: tags from tags/feeling/breaks/#note");
  eq(ps.rows[0].avgR, "-1", "psychology movedStop: avg R");
  eq(ps.rows[3].winRate, "100", "psychology hesitation: win rate");
  is(ps.tagged, 4, "psychology: tagged trades");
  eq(ps.untaggedAvgR, "2", "psychology: untagged avg R");
  is(J.tradeTags({ feeling: "fomo", ruleBreaks: ["chase"], tags: ["fomo", "bogus"] }).join(","), "fomo", "tags: deduplicated, unknown dropped");
}

/* Sample data of v2.1+ (24 trades, account 1000): drawdown is a plausible % (was 423.5 %). */
{
  const G = require(path.join(__dirname, "..", "src", "lotwise-guide-core.js"));
  const s = G.sampleJournal(Date.UTC(2026, 11, 11));
  const st = J.overallStats(s.trades);
  is(st.drawdownBasis, "equity", "sample: drawdown vs equity");
  is(Number(st.maxDrawdown) > 0 && Number(st.maxDrawdown) < 20, true, "sample: max drawdown " + Number(st.maxDrawdown).toFixed(2) + " % (old formula 423.5 %)");
}
{
  const csv = J.toCSV([{ id: 1, note: "=HYPERLINK(\"http://x\")", market: "+cmd", setup: "@x", resultUsdt: "-12.5" }]);
  const row = csv.split("\n")[1];
  is(/"'=HYPERLINK/.test(row), true, "CSV: formula in note is neutralised");
  is(row.indexOf(",'+cmd,") >= 0, true, "CSV: leading + neutralised");
  is(row.indexOf(",-12.5,") >= 0, true, "CSV: negative numbers stay numbers");
}

/* v3.2.1 security: imported / stored journal data is normalised before any rendering. */
{
  const evil = {
    version: 1, seq: "x",
    trades: [
      { id: '1"><img src=x onerror=alert(1)>', side: "<b>", ruleBreaks: ["chase", "x\"><img>", "__proto__"], tags: ["fomo", "<svg>"],
        feeling: "constructor", checklist: [1, 2], note: "n".repeat(5000), setup: "fvg", resultR: "1", resultUsdt: "10", openedAt: "2026-01-01T00:00:00.000Z" },
      { id: 7, side: "SHORT", ruleBreaks: "nope", __proto__x: 1, resultR: "-1", resultUsdt: "-5", openedAt: "2026-01-02T00:00:00.000Z" },
      "not a trade", null
    ],
    checklist: [{ id: 'a"><img>', key: "x" }, { id: "trend", key: "chkTrend" }],
    customSetups: [{ id: "custom_ok", name: "Mine" }, { id: "<b>", name: "bad" }]
  };
  const polluted = JSON.parse('{"version":1,"trades":[{"id":3,"__proto__":{"polluted":1},"constructor":{"prototype":{"polluted":1}}}]}');
  const s = J.sanitizeStore(evil);
  is(s.trades.length, 2, "sanitize: non-object trades dropped");
  is(typeof s.trades[0].id, "number", "sanitize: unsafe id replaced by a number");
  is(s.trades[0].id !== s.trades[1].id, true, "sanitize: replacement id is unique");
  is(s.trades[0].side, "LONG", "sanitize: side forced to LONG/SHORT");
  is(s.trades[1].side, "SHORT", "sanitize: SHORT kept");
  is(s.trades[0].ruleBreaks.join(","), "chase", "sanitize: only known rule breaks");
  is(s.trades[0].tags.join(","), "fomo", "sanitize: only known psych tags");
  is(s.trades[0].feeling, "", "sanitize: unknown feeling cleared");
  is(s.trades[0].note.length, 4000, "sanitize: long strings capped");
  is(Array.isArray(s.trades[1].ruleBreaks) && s.trades[1].ruleBreaks.length === 0, true, "sanitize: non-array ruleBreaks → []");
  is(s.checklist.map(c => c.id).join(","), "trend", "sanitize: unsafe checklist ids dropped");
  is(s.customSetups.map(c => c.id).join(","), "custom_ok", "sanitize: unsafe custom setup ids dropped");
  is(s.seq >= 7, true, "sanitize: seq ≥ highest id");
  const p = J.sanitizeStore(polluted);
  is(Object.prototype.hasOwnProperty.call(p.trades[0], "__proto__"), false, "sanitize: __proto__ key dropped");
  is(({}).polluted, undefined, "sanitize: no prototype pollution");
  is(J.sanitizeStore("x").trades.length, 0, "sanitize: non-object → empty store");
  const rb = J.ruleBreakSummary([{ resultR: "1", resultUsdt: "5", ruleBreaks: ["__proto__", "constructor"] }]);
  is(rb.rows.map(r => r.id).join(","), "__proto__,constructor", "ruleBreakSummary: prototype-named ids counted, no crash");
  is(J.tradeTags({ feeling: "constructor", ruleBreaks: ["toString"], note: "#constructor" }).length, 0, "tradeTags: prototype keys ignored");
  is(J.groupStats([{ setup: "__proto__", resultR: "1", resultUsdt: "5" }], t => t.setup).length >= 0, true, "groupStats: __proto__ key does not crash");
}

/* ── v3.7.0: several exits, average exit price, CSV round trip, backup time kept ── */
{
  // Long 2 @ 100: 0.5 @ 110 + 1.5 @ 105 → average (55 + 157.5) / 2 = 106.25
  is(J.avgExit([{ qty: "0.5", price: "110" }, { qty: "1.5", price: "105" }], "2"), "106.25", "avgExit: quantity-weighted average");
  let bad = false; try { J.avgExit([{ qty: "0.5", price: "110" }], "2"); } catch (e) { bad = e.message === "EXITS_QTY"; }
  is(bad, true, "avgExit: exits must add up to the quantity");
  bad = false; try { J.avgExit([{ qty: "x", price: "110" }], null); } catch (e) { bad = e.message === "EXITS"; }
  is(bad, true, "avgExit: invalid numbers refused");
  // the result with several exits equals the result at the average exit (no fees): (106.25 − 100) × 2 = 12.5
  const m = J.computeMetrics({ side: "LONG", entry: "100", stop: "95", qty: "2", exits: [{ qty: "0.5", price: "110" }, { qty: "1.5", price: "105" }] });
  is(m.resultUsdt, "12.5", "computeMetrics: result from the partial exits");
  is(m.resultR, "1.25", "computeMetrics: 12.5 / risk 10 = 1.25 R");
  const ms = J.computeMetrics({ side: "SHORT", entry: "100", stop: "105", qty: "1", exits: [{ qty: "0.4", price: "90" }, { qty: "0.6", price: "95" }] });
  is(ms.resultUsdt, "7", "Short: (100 − 93) × 1 with average 0.4 × 90 + 0.6 × 95 = 93");
  const rows = [{ id: 7, openedAt: "2026-11-01T10:00:00.000Z", exchange: "OKX", market: "BTC", side: "LONG", entry: "100", stop: "95", qty: "2", exit: "106.25",
    exits: [{ qty: "0.5", price: "110" }, { qty: "1.5", price: "105" }], note: 'a, "b"\nc', ruleBreaks: [], tags: [] },
    { id: 8, market: "=HYPERLINK(1)", side: "SHORT", entry: "50", stop: "55", qty: "1", ruleBreaks: [], tags: [] }];
  const back = J.fromCSV(J.toCSV(rows));
  is(back.trades.length, 2, "CSV round trip: both rows back");
  is(back.skipped, 0, "CSV round trip: nothing skipped");
  is(JSON.stringify(back.trades[0].exits), JSON.stringify(rows[0].exits), "CSV round trip: exits kept");
  is(back.trades[0].note, rows[0].note, "CSV round trip: comma, quotes and line break in a note kept");
  is(back.trades[1].market, "=HYPERLINK(1)", "CSV round trip: formula guard removed again on import (text, never run)");
  is(back.trades[0].id, undefined, "CSV import: ids are given new");
  const st = J.emptyStore(); st.trades.push({ id: 1, side: "LONG", entry: "1", ruleBreaks: [], tags: [] }); st.seq = 1;
  J.appendTrades(st, back.trades);
  is(st.trades.length, 3, "CSV import adds, nothing is replaced");
  is(st.trades[2].id, 3, "new ids continue the sequence");
  let csvBad = false; try { J.fromCSV("hello,world\n1,2"); } catch (e) { csvBad = e.message === "CSV"; }
  is(csvBad, true, "a foreign CSV is refused");
  const b = J.markBackup(J.emptyStore(), 1790000000000);
  is(J.sanitizeStore(b).lastBackupAt, 1790000000000, "the last backup time survives loading (was dropped before v3.7.0)");
}

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
