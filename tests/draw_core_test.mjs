/* v3.6.0 drawing tools core (src/trade/draw-core.js):
   position tool = calculator (Long + Short, fees + slippage, exact), magnet, undo/redo, Fibonacci, measure,
   migration of old lw_draw_* drawings, export/import and hostile input.
   Run: node tests/draw_core_test.mjs */
import { createRequire } from "module";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DC = require(path.join(ROOT, "src/trade/draw-core.js"));
const ENG = require(path.join(ROOT, "src/engine.js"));
const Paper = require(path.join(ROOT, "src/paper.js"));

let pass = 0, failN = 0;
function ok(c, msg) { if (c) pass++; else { failN++; console.log("FAIL " + msg); } }
function is(a, b, msg) { ok(a === b, msg + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }

function memStore(init) {
  const m = new Map(Object.entries(init || {}));
  return { get length() { return m.size; }, key: (i) => [...m.keys()][i] ?? null, getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), _m: m };
}
const T0 = Date.UTC(2026, 0, 5);

// ---------------------------------------------------------------- position tool = calculator
{
  const cases = [
    { side: "LONG", entry: 100, stop: 98, tp: 106, equity: "10000", riskPct: "1", feePct: "0.05", slipBps: "5", step: "0.001", dec: 2 },
    { side: "SHORT", entry: 100, stop: 102.5, tp: 95, equity: "10000", riskPct: "1", feePct: "0.05", slipBps: "5", step: "0.001", dec: 2 },
    { side: "LONG", entry: 64250.5, stop: 63800, tp: 65500.25, equity: "2500.75", riskPct: "0.5", feePct: "0.04", slipBps: "2", step: "0.0001", dec: 1 },
    { side: "SHORT", entry: 1.08754, stop: 1.09012, tp: 1.08123, equity: "1000", riskPct: "2", feePct: "0.1", slipBps: "0", step: "1", dec: 5 },
    { side: "LONG", entry: 0.4567, stop: 0.4401, tp: 0.5, equity: "500", riskPct: "1", feePct: null, slipBps: null, step: null, dec: 4 },
  ];
  for (const c of cases) {
    const r = DC.position(c);
    const f = (x) => Number(x).toFixed(c.dec);
    const fee = c.feePct == null ? null : ENG.D(c.feePct).div(ENG.D("100")).toPlain();
    const costs = { entryFee: fee, exitFee: fee, slippageBps: c.slipBps };
    const ps = ENG.positionSize({ side: c.side, equity: c.equity, riskPercent: c.riskPct, entry: f(c.entry), stop: f(c.stop), qtyStep: c.step, costs });
    const rr = ENG.riskReward({ side: c.side, entry: f(c.entry), stop: f(c.stop), takeProfit: f(c.tp), costs });
    const tag = c.side + " " + c.entry;
    is(r.qty, ps.quantity.toPlain(), tag + ": quantity = calculator positionSize");
    is(r.risk, ps.netRisk.toFixed(2), tag + ": risk incl. fees + slippage = calculator");
    is(r.riskBudget, ps.riskBudget.toFixed(2), tag + ": risk budget = equity × risk %");
    is(r.crv, rr.grossRR.toFixed(2), tag + ": CRV = calculator riskReward");
    is(r.crvNet, rr.netRR == null ? null : rr.netRR.toFixed(2), tag + ": net CRV = calculator");
    is(r.slDist, ENG.D(f(c.entry)).sub(ENG.D(f(c.stop))).abs().toFixed(c.dec), tag + ": stop distance");
    is(r.slPct, ENG.D(f(c.entry)).sub(ENG.D(f(c.stop))).abs().div(ENG.D(f(c.entry))).mul(ENG.D("100")).toFixed(2), tag + ": stop distance %");
    // same as the paper order form (Paper.sizeByRisk with the account's taker fee + slippage)
    if (c.feePct != null) {
      const st = { cash: c.equity, position: null, positions: [], orders: [], settings: { takerFee: c.feePct, slipBps: c.slipBps } };
      let q2 = null;
      try { q2 = Paper.sizeByRisk(st, c.side, f(c.entry), f(c.stop), c.riskPct, { step: c.step }); } catch (e) { q2 = "ERR " + e.message; }
      is(r.qty, q2, tag + ": quantity = paper order form sizeByRisk");
    }
  }
  // exact: 10000 × 1 % = 100 USDT risk budget, Long 100 → 98, no costs: 50 units exactly
  const ex = DC.position({ side: "LONG", entry: 100, stop: 98, tp: 104, equity: "10000", riskPct: "1", feePct: "0", slipBps: "0", dec: 2 });
  is(ex.qty, "50", "exact Long: 100 USDT / 2 = 50 units");
  is(ex.risk, "100.00", "exact Long: risk 100.00");
  is(ex.reward, "200.00", "exact Long: reward 200.00");
  is(ex.crv, "2.00", "exact Long: CRV 2.00");
  const es = DC.position({ side: "SHORT", entry: 100, stop: 104, tp: 90, equity: "10000", riskPct: "1", feePct: "0", slipBps: "0", dec: 2 });
  is(es.qty, "25", "exact Short: 100 USDT / 4 = 25 units");
  is(es.crv, "2.50", "exact Short: CRV 2.50");
  is(es.tpPct, "10.00", "exact Short: target distance 10 %");
  let threw = false;
  try { DC.position({ side: "LONG", entry: 100, stop: 101, tp: 104, equity: "1000", riskPct: "1", dec: 2 }); } catch (e) { threw = true; }
  ok(threw, "Long with stop above entry is refused (same rule as the calculator)");
  const np = DC.newPosition("short", { t: T0, p: 100 }, { t: T0 + 3600000 * 5, p: 103 });
  is(ex.entry, "100.00", "prices keep the market's decimals");
  ok(np.b.p === 103 && np.tp === 94, "new Short box: stop at the drag point, target 2× the distance");
  ok(DC.validate(Object.assign({ id: "x" }, np)) !== null, "new Short box is valid");
  ok(DC.validate({ type: "long", a: { t: T0, p: 100 }, b: { t: T0 + 1, p: 101 }, tp: 105 }) === null, "Long with stop above entry is not stored");
}

// ---------------------------------------------------------------- magnet
{
  const c = { o: 100, h: 105, l: 98, c: 103 };
  is(DC.snap(104.2, c, "strong", 0).p, 105, "strong magnet: nearest OHLC (high)");
  is(DC.snap(100.9, c, "strong", 0).snapped, "o", "strong magnet: open");
  is(DC.snap(101.4, c, "strong", 0).p, 100, "strong magnet: always snaps (open is nearest)");
  is(DC.snap(104.2, c, "weak", 0.5).p, 104.2, "weak magnet: too far → no snap");
  is(DC.snap(104.7, c, "weak", 0.5).p, 105, "weak magnet: within tolerance → high");
  is(DC.snap(98.2, c, "weak", 0.5).snapped, "l", "weak magnet: low");
  is(DC.snap(104.2, c, "off", 9).p, 104.2, "magnet off");
  is(DC.snap(104.2, null, "strong", 9).p, 104.2, "no candle → no snap");
}

// ---------------------------------------------------------------- undo / redo
{
  const h = new DC.History(3);
  let s = [];
  h.record(s); s = [{ id: "a" }];
  h.record(s); s = [{ id: "a" }, { id: "b" }];
  h.record(s); s = [{ id: "b" }];
  ok(h.canUndo() && !h.canRedo(), "history: undo available");
  s = h.undo(s); is(s.length, 2, "undo → 2 drawings");
  s = h.undo(s); is(s.length, 1, "undo → 1 drawing");
  s = h.redo(s); is(s.length, 2, "redo → 2 drawings");
  h.record(s); s = [];
  ok(!h.canRedo(), "a new change clears redo");
  h.record(s); h.record(s); h.record(s); h.record(s);
  is(h.past.length, 3, "history keeps at most its limit");
  ok(h.undo([]) !== null && h.redo([]) !== null, "undo then redo works after trimming");
}

// ---------------------------------------------------------------- Fibonacci + measure
{
  const f = DC.validate({ type: "fib", a: { t: T0, p: 100 }, b: { t: T0 + 1, p: 200 } });
  const pr = DC.fibPrices(f);
  ok(pr.some((x) => x.r === 0 && x.price === 200) && pr.some((x) => x.r === 1 && x.price === 100), "fib: 0 at end, 1 at start (like the old tool)");
  ok(pr.some((x) => x.r === 0.5 && x.price === 150), "fib: 0.5 in the middle");
  is(pr.length, f.levels.filter((x) => x.on).length, "fib: only switched-on levels");
  f.levels.forEach((x) => { x.on = x.r === 0.618; });
  is(DC.fibPrices(f).length, 1, "fib: levels can be switched off");
  is(DC.fibPrices(f)[0].price, 200 - 100 * 0.618, "fib: 0.618 level price");
  const e = DC.validate({ type: "fibext", a: { t: T0, p: 100 }, b: { t: T0 + 1, p: 150 }, c: { t: T0 + 2, p: 120 } });
  ok(DC.fibPrices(e).some((x) => x.r === 1 && x.price === 170), "fib extension: 1.0 = C + (B − A)");
  ok(DC.fibPrices(e).some((x) => x.r === 1.618 && Math.abs(x.price - 200.9) < 1e-9), "fib extension: 1.618");
  const m = DC.measure({ t: T0, p: 100 }, { t: T0 + 5 * 3600000, p: 103.5 }, 3600000, 2);
  ok(m.dPrice === "3.50" && m.dPct === "3.50" && m.bars === 5 && m.ms === 18000000 && m.up, "measure up: Δ 3.50, 3.50 %, 5 candles, 5 h");
  const m2 = DC.measure({ t: T0, p: 64000 }, { t: T0 + 90 * 60000, p: 63200 }, 900000, 1);
  ok(m2.dPrice === "-800.0" && m2.dPct === "-1.25" && m2.bars === 6 && !m2.up, "measure down: −800, −1.25 %, 6 candles");
  is(DC.duration(18000000), "5h 0m", "duration 5 h");
  is(DC.duration(2 * 86400000 + 3 * 3600000), "2d 3h ", "duration 2 days 3 h");
}

// ---------------------------------------------------------------- migration of old drawings
{
  const old = [{ id: "k1", type: "hline", a: { t: T0, p: 100 }, color: "#3B82F6" },
    { id: "k2", type: "trend", a: { t: T0, p: 100 }, b: { t: T0 + 3600000, p: 110 }, color: "#22C55E" },
    { id: "k3", type: "text", a: { t: T0, p: 105 }, text: "Notiz" }, { type: "bogus" }];
  const store = memStore({
    lw_draw_okx_BTC_1h: JSON.stringify(old),
    lw_draw_okx_BTC_4h: JSON.stringify([{ id: "k4", type: "rect", a: { t: T0, p: 90 }, b: { t: T0 + 14400000, p: 95 } }]),
    lw_draw_okx_ETH_1h: JSON.stringify([{ id: "e1", type: "hline", a: { t: T0, p: 3000 } }]),
    lw_draw_okx_BTC_15m: "{not json",
  });
  const r = DC.load(store, "okx", "BTC");
  is(r.items.length, 4, "migration: 4 valid old drawings of BTC moved (bogus dropped)");
  is(r.migrated, 4, "migration: reports the count");
  ok(r.items.find((d) => d.id === "k1").tf === "1h" && r.items.find((d) => d.id === "k4").tf === "4h", "migration: timeframe kept per drawing");
  is(r.items.find((d) => d.id === "k1").style.color, "#3B82F6", "migration: colour kept");
  is(r.items.find((d) => d.id === "k3").text, "Notiz", "migration: text kept");
  ok(store.getItem("lw_draw_okx_BTC_1h") === null && store.getItem("lw_draw_okx_BTC_4h") === null, "migration: old keys removed after a successful save");
  ok(store.getItem("lw_draw_okx_ETH_1h") !== null, "migration: other markets untouched");
  const again = DC.load(store, "okx", "BTC");
  is(again.items.length, 4, "migration: second load reads the new store");
  is(again.migrated, 0, "migration: runs once");
  // failed save keeps the old keys
  const ro = memStore({ lw_draw_okx_SOL_1h: JSON.stringify([old[0]]) });
  ro.setItem = () => { throw new Error("quota"); };
  const r3 = DC.load(ro, "okx", "SOL");
  ok(r3.items.length === 1 && ro.getItem("lw_draw_okx_SOL_1h") !== null, "migration: storage full → old drawings stay");
  ok(DC.visibleOn({ tf: "1h" }, "1h") && !DC.visibleOn({ tf: "1h" }, "4h") && DC.visibleOn({ tf: "1h", allTf: true }, "4h") && !DC.visibleOn({ tf: "1h", hidden: true }, "1h"),
    "show on all timeframes / hide");
}

// ---------------------------------------------------------------- export / import, hostile input
{
  const items = DC.validateList([
    { type: "rect", a: { t: T0, p: 1 }, b: { t: T0 + 1, p: 2 }, extend: true, style: { color: "#EF4444", width: 3, dash: "dotted", opacity: 0.4 } },
    { type: "brush", a: { t: T0, p: 1 }, pts: [{ t: T0, p: 1 }, { t: T0 + 5, p: 2 }, { t: T0 + 9, p: 1.5 }] },
    { type: "channel", a: { t: T0, p: 1 }, b: { t: T0 + 9, p: 2 }, c: { t: T0, p: 1.5 } },
    { type: "note", a: { t: T0, p: 1 }, text: "Basis" },
  ]);
  is(items.length, 4, "export: 4 drawings valid");
  const json = DC.exportJson(items, { ex: "okx", base: "BTC" });
  const back = DC.importJson(json);
  is(back.items.length, 4, "import: same number of drawings");
  ok(back.base === "BTC" && back.items[0].extend === true && back.items[0].style.dash === "dotted" && back.items[0].style.opacity === 0.4, "import: style + extend kept");
  ok(back.items.every((d, i) => d.id !== items[i].id), "import: fresh ids");
  let bad = 0;
  for (const t of ["", "null", "{}", "[1,2]", '{"kind":"x"}']) { try { const r = DC.importJson(t); if (r.items.length) bad++; } catch (e) { /* refused */ } }
  is(bad, 0, "import: junk files give no drawings");
  const hostile = DC.validate({ type: "text", a: { t: T0, p: 1 }, text: "<img src=x onerror=alert(1)>".repeat(40), __proto__: { x: 1 }, onclick: "x",
    style: { color: "red;background:url(x)", width: 999, dash: "javascript:", fontSize: -5 } });
  ok(hostile && hostile.text.length === 200 && !("onclick" in hostile), "hostile: text capped, unknown keys dropped");
  ok(hostile.style.color === "#F59E0B" && hostile.style.width === 6 && hostile.style.dash === "solid" && hostile.style.fontSize === 10, "hostile: style clamped to safe values");
  ok(DC.validate({ type: "trend", a: { t: "x", p: 1 }, b: { t: 1, p: 2 } }) === null, "invalid point refused");
  ok(DC.validate({ type: "eval", a: { t: 1, p: 1 } }) === null, "unknown type refused");
  const many = DC.validateList(Array.from({ length: 900 }, () => ({ type: "hline", a: { t: T0, p: 1 } })));
  is(many.length, DC.MAX_ITEMS, "at most " + DC.MAX_ITEMS + " drawings");
  const ids = new Set(DC.validateList([{ id: "same", type: "hline", a: { t: 1, p: 1 } }, { id: "same", type: "hline", a: { t: 1, p: 2 } }]).map((d) => d.id));
  is(ids.size, 2, "duplicate ids are renamed");
  const d1 = DC.shifted(items[0], 3600000, 5);
  ok(d1.id !== items[0].id && d1.a.p === items[0].a.p + 5 && d1.b.t === items[0].b.t + 3600000, "duplicate: shifted copy with new id");
  const arr = [{ id: "a" }, { id: "b" }, { id: "c" }];
  DC.moveLayer(arr, "a", 1);
  is(arr.map((x) => x.id).join(""), "bac", "layer forward");
  DC.moveLayer(arr, "c", -1);
  is(arr.map((x) => x.id).join(""), "bca", "layer back");
  ok(!DC.moveLayer(arr, "a", 1), "top layer cannot go further");
}

console.log(`draw_core_test: ${pass} passed, ${failN} failed`);
if (failN) process.exit(1);
