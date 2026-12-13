// v3.9.0: order flow, volume and quant helpers (src/orderflow.js) – every expected value is computed by hand
// in the comments. Long AND Short, no look-ahead in the strategy tester.
import { createRequire } from "node:module";
const OF = createRequire(import.meta.url)("../src/orderflow.js");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL " + m); } };
const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));

/* ---- volume profile: A 100–104 v4 → 1 per bin; B 102–104 v2 → bins 2,3 +1 → [1,1,2,2]
   POC = bin 2 (first maximum) → 102.5; value area 70 % of 6 = 4.2: start bin2 (2), up → bin3 (4), down → bin1 (5)
   → VAL 101, VAH 104 */
{
  const vp = OF.volumeProfile([{ t: 0, o: 100, h: 104, l: 100, c: 103, v: 4 }, { t: 1, o: 103, h: 104, l: 102, c: 102, v: 2 }], 0, 1, 4);
  ok(vp.bins.map(b => b.v).join() === "1,1,2,2", "VP bins " + vp.bins.map(b => b.v));
  ok(vp.poc === 2 && near(vp.pocPrice, 102.5), "VP POC 102.5");
  ok(near(vp.val, 101) && near(vp.vah, 104), `VP value area 101–104 (${vp.val}–${vp.vah})`);
  ok(near(vp.total, 6), "VP total volume 6");
  ok(near(vp.bins.reduce((s, b) => s + b.v, 0), 6), "VP volume is conserved");
  const flat = OF.volumeProfile([{ t: 0, o: 5, h: 5, l: 5, c: 5, v: 3 }], 0, 0, 4);
  ok(near(flat.total, 3) && near(flat.bins.reduce((s, b) => s + b.v, 0), 3), "VP candle with high = low keeps its volume");
}

/* ---- VWAP: tp1 = 10 (v1), tp2 = 20 (v3) → (10 + 60) / 4 = 17.5; E[tp²] = (100 + 1200) / 4 = 325 → sd = √18.75
   next UTC day restarts: tp 30 → VWAP 30, sd 0. Anchored at candle 1 → 20. */
{
  const D = 86400000;
  const c = [{ t: 0, h: 12, l: 8, c: 10, v: 1 }, { t: 3600000, h: 22, l: 18, c: 20, v: 3 }, { t: D, h: 31, l: 29, c: 30, v: 2 }];
  const w = OF.vwap(c);
  ok(near(w[0].vwap, 10) && near(w[1].vwap, 17.5), "VWAP 10 → 17.5");
  ok(near(w[1].sd, Math.sqrt(18.75)) && near(w[1].up1, 17.5 + Math.sqrt(18.75)) && near(w[1].dn2, 17.5 - 2 * Math.sqrt(18.75)), "VWAP bands ±1σ/±2σ");
  ok(near(w[2].vwap, 30) && near(w[2].sd, 0), "session VWAP restarts at 00:00 UTC");
  const a = OF.vwap(c, { anchor: 1 });
  ok(a[0] === null && near(a[1].vwap, 20) && near(a[2].vwap, (60 + 60) / 5), "anchored VWAP from candle 1 (20, then 24)");
  // no look-ahead: VWAP of a prefix equals the full run
  const pre = OF.vwap(c.slice(0, 2));
  ok(near(pre[1].vwap, w[1].vwap), "VWAP prefix = full run");
}

/* ---- footprint: tick 1, 1-minute candles
   buy 3 @100.4, sell 1 @100.2, buy 6 @101.5, sell 2 @99.9 → levels 99: s2 | 100: b3 s1 | 101: b6
   delta = 9 − 3 = 6, POC 101; buy imbalance at 101 (6 ≥ 3 × sell@100 = 3); none at 100 (3 < 3 × 2) */
{
  const fp = OF.footprint(60000, 1);
  [{ T: 1000, p: "100.4", q: "3", m: false }, { T: 2000, p: "100.2", q: "1", m: true }, { T: 3000, p: "101.5", q: "6", m: false }, { T: 4000, p: "99.9", q: "2", m: true }].forEach(fp.add);
  const k = fp.candle(0);
  ok(k.levels.map(l => `${l.p}:${l.buy}/${l.sell}`).join(" ") === "99:0/2 100:3/1 101:6/0", "footprint levels " + k.levels.map(l => `${l.p}:${l.buy}/${l.sell}`).join(" "));
  ok(k.delta === 6 && k.buy === 9 && k.sell === 3 && k.poc === 101 && k.trades === 4, "footprint delta 6, POC 101");
  ok(k.levels[2].buyImb && !k.levels[1].buyImb && !k.levels[0].sellImb && !k.levels[1].sellImb, "footprint diagonal imbalances");
  fp.add({ T: 61000, p: 100, q: 5, m: true });
  const cv = fp.cvd();
  ok(cv.length === 2 && cv[1].delta === -5 && cv[1].cvd === 1, "CVD 6 → 1 (Short pressure in candle 2)");
  ok(fp.add({ T: 1, p: 0, q: 1, m: false }) === null && fp.add({ T: 1, p: 100, q: 0, m: false }) === null, "invalid trades ignored");
  fp.trim(1);
  ok(fp.list().length === 1 && fp.list()[0].t === 60000, "trim keeps the newest candles");
  ok(OF.bucket(0.30000000000000004, 0.1) === 0.3 && OF.bucket(99.99, 0.5) === 99.5, "price buckets without float noise");
}

/* ---- order book: mid 100, band 2 % → 98…102; bids in band 2 + 1 = 3, asks 1 + 3 = 4 → imbalance −1/7
   qty sorted 1,1,1,2,3,10 → median 2 → wall ≥ 6: bid 10 @ 90 */
{
  const b = OF.bookStats([["99", "2"], ["90", "10"], ["98", "1"]], [["102", "3"], ["101", "1"], ["110", "1"]], 2);
  ok(b.bestBid === 99 && b.bestAsk === 101 && b.mid === 100 && b.spread === 2 && near(b.spreadBps, 200), "book best bid/ask, spread 200 bps");
  ok(b.bidQty === 3 && b.askQty === 4 && near(b.imbalance, -1 / 7), "book depth in ±2 % and imbalance −1/7");
  ok(b.walls.length === 1 && b.walls[0].price === 90 && b.walls[0].side === "bid", "book wall 10 @ 90 (bid)");
  ok(b.cumBids.map(x => x[1]).join() === "2,3,13" && b.cumAsks.map(x => x[1]).join() === "1,4,5", "book cumulative depth");
  ok(OF.bookStats([], [["1", "1"]]) === null, "empty side → null (shown as not available)");
}

/* ---- options: max pain at S = 90k: puts 15×10k + 5×20k = 250k; 100k: calls 10×10k + puts 5×10k = 150k;
   110k: calls 10×20k + 20×10k = 400k → 100k. PCR = 20 / 30. ATM 100k: IV (45 + 47) / 2 = 46 */
{
  const now = Date.UTC(2024, 11, 1);
  const it = [
    { instrument_name: "BTC-27DEC24-90000-C", open_interest: 10, mark_iv: 50, underlying_price: 100000 },
    { instrument_name: "BTC-27DEC24-100000-C", open_interest: 20, mark_iv: 45, underlying_price: 100000 },
    { instrument_name: "BTC-27DEC24-100000-P", open_interest: 15, mark_iv: 47, underlying_price: 100000 },
    { instrument_name: "BTC-27DEC24-110000-P", open_interest: 5, mark_iv: 52, underlying_price: 100000 },
    { instrument_name: "BTC-29NOV24-100000-C", open_interest: 99, mark_iv: 40, underlying_price: 100000 },
    { instrument_name: "garbage", open_interest: 1 }];
  const s = OF.optionsSummary(it, now);
  ok(s.expiries.length === 1, "expired and unknown instruments are skipped");
  const e = s.expiries[0];
  ok(e.maxPain === 100000, "max pain 100,000 (" + e.maxPain + ")");
  ok(near(e.pcr, 20 / 30) && near(s.pcr, 20 / 30), "put/call OI ratio 0.667");
  ok(e.atmStrike === 100000 && near(e.atmIv, 46), "ATM IV 46");
  ok(e.expiry === Date.UTC(2024, 11, 27, 8) && near(e.days, 26 + 8 / 24), "expiry 27 Dec 2024 08:00 UTC");
  const p = OF.parseInstrument("ETH-28MAR25-3500-P");
  ok(p && p.cur === "ETH" && p.strike === 3500 && p.type === "put" && p.expiry === Date.UTC(2025, 2, 28, 8), "parse ETH put");
  ok(OF.parseInstrument("BTC-PERPETUAL") === null, "perpetual is not an option");
}

/* ---- strategy tester, breakout(2), ATR(2), stop 1 × ATR, target 2 R, no fees, risk 1 % of 10,000
   candle 2 closes 12.5 > 11 → LONG signal; ATR(2) at 2 = (2 + 3) / 2 = 2.5 → entry 12 (open of 3), stop 9.5, target 17,
   qty 100 / 2.5 = 40; candle 4 high 17.5 → target: +200 (+2 R). Candle 4 closes 17 > 13 → LONG; ATR at 4 = (2 + 4.7) / 2
   = 3.35 → entry 17, stop 13.65, risk 102 → candle 5 low 13 → stop: −102 (−1 R). Equity 10,098, max DD 102 / 10,200 = 1 %. */
const H = 3600000;
const base = [[10, 11, 9, 10], [10, 11, 9, 10], [10, 13, 10, 12.5], [12, 13, 11.5, 12.8], [13, 17.5, 12.9, 17], [17, 17.2, 13, 13.5]]
  .map((x, i) => ({ t: i * H, o: x[0], h: x[1], l: x[2], c: x[3], v: 1 }));
const O = { atr: 2, atrMult: 1, rr: 2, feePct: 0, slipPct: 0, riskPct: 1, equity: 10000 };
{
  const r = OF.backtest(base, { type: "breakout", n: 2 }, O);
  const [a, b] = r.trades;
  ok(r.trades.length === 2, "2 trades");
  ok(a.side === "LONG" && a.signalAt === 2 && a.entryAt === 3 && near(a.entry, 12) && near(a.stop, 9.5) && near(a.target, 17) && near(a.qty, 40), "trade 1: entry at the next open 12, stop 9.5, target 17, qty 40");
  ok(a.reason === "target" && near(a.net, 200) && near(a.r, 2), "trade 1: target +200 = +2 R");
  ok(b.entryAt === 5 && near(b.entry, 17) && near(b.stop, 13.65) && b.reason === "stop" && near(b.net, -102) && near(b.r, -1), "trade 2: stop 13.65 hit in the entry candle −102 = −1 R");
  ok(near(r.stats.net, 98) && near(r.stats.winRate, 0.5) && near(r.stats.avgR, 0.5) && near(r.stats.profitFactor, 200 / 102) && near(r.stats.maxDDPct, 1), "stats: +98, 50 %, Ø 0.5 R, PF 1.96, max DD 1 %");
  // Short mirror: price → 200 − price gives the same R
  const mir = base.map(c => ({ t: c.t, o: 200 - c.o, h: 200 - c.l, l: 200 - c.h, c: 200 - c.c, v: 1 }));
  const s = OF.backtest(mir, { type: "breakout", n: 2 }, O);
  ok(s.trades.length === 2 && s.trades.every(x => x.side === "SHORT"), "Short mirror: 2 SHORT trades");
  ok(near(s.trades[0].entry, 188) && near(s.trades[0].target, 183) && near(s.trades[0].r, 2) && near(s.trades[1].r, -1), "Short mirror: entry 188, target 183, +2 R then −1 R");
  ok(OF.backtest(base, { type: "breakout", n: 2 }, Object.assign({}, O, { side: "short" })).trades.length === 0, "side = short ignores the Long signals");
  // fees 0.1 % per side on trade 1: (12 + 17) × 40 × 0.001 = 1.16 → 198.84
  const f = OF.backtest(base, { type: "breakout", n: 2 }, Object.assign({}, O, { feePct: 0.1 }));
  ok(near(f.trades[0].fees, 1.16) && near(f.trades[0].net, 198.84), "fees 1.16 → net 198.84");
  // slippage 1 % against the trader: entry 12.12; stop exit 13.65 × 0.99 on trade 2
  const sl = OF.backtest(base, { type: "breakout", n: 2 }, Object.assign({}, O, { slipPct: 1 }));
  ok(near(sl.trades[0].entry, 12.12) && near(sl.trades[1].exit, sl.trades[1].stop * 0.99), "slippage against the trader on entry and stop");
  // stop and target in one candle → stop counts, marked uncertain
  const both = base.slice(0, 4).concat([{ t: 4 * H, o: 12.5, h: 18, l: 9, c: 12, v: 1 }]);
  const u = OF.backtest(both, { type: "breakout", n: 2 }, O);
  ok(u.trades[0].reason === "stop" && u.trades[0].uncertain && u.stats.uncertain === 1, "stop + target in one candle → stop, uncertain");
  // gap through the stop after the entry candle → exit at the open
  const gap = base.slice(0, 4).concat([{ t: 4 * H, o: 9, h: 9.2, l: 8, c: 8.5, v: 1 }]);
  ok(near(OF.backtest(gap, { type: "breakout", n: 2 }, O).trades[0].exit, 9), "gap below the stop → exit at the open 9");
  ok(OF.backtest(base.slice(0, 4), { type: "breakout", n: 2 }, O).trades[0].reason === "end", "open trade closed at the last close (end)");
  let threw = false; try { OF.backtest(base, { type: "magic" }, O); } catch (e) { threw = e.message === "RULE"; }
  ok(threw, "unknown rule → error RULE");
}

/* ---- no look-ahead: on a seeded random walk, every trade closed before candle k is identical in a run on candles 0…k */
{
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const c = []; let p = 100;
  for (let i = 0; i < 1200; i++) { const o = p; p = Math.max(1, p * (1 + (rnd() - 0.5) * 0.02)); const h = Math.max(o, p) * (1 + rnd() * 0.004), l = Math.min(o, p) * (1 - rnd() * 0.004); c.push({ t: i * H, o, h, l, c: p, v: 1 + rnd() * 10 }); }
  for (const rule of [{ type: "ma", fast: 10, slow: 30 }, { type: "breakout", n: 20 }, { type: "vwap" }]) {
    const full = OF.backtest(c, rule, { feePct: 0.05, slipPct: 0.02 });
    ok(full.trades.length > 5 && full.stats.long > 0 && full.stats.short > 0, `${rule.type}: Long and Short trades on the random walk (${full.trades.length})`);
    let same = true;
    for (const k of [200, 450, 777, 1000]) {
      const part = OF.backtest(c.slice(0, k + 1), rule, { feePct: 0.05, slipPct: 0.02 });
      const a = full.trades.filter(x => x.exitAt < k), b = part.trades.filter(x => x.exitAt < k);
      if (JSON.stringify(a) !== JSON.stringify(b)) same = false;
    }
    ok(same, `${rule.type}: no look-ahead (prefix runs give the same closed trades)`);
  }
  const vp = OF.volumeProfile(c, 0, 999, 40);
  ok(near(vp.total, c.slice(0, 1000).reduce((a, x) => a + x.v, 0), 1e-9), "VP on 1,000 candles keeps the total volume");
  const t0 = process.hrtime.bigint();
  for (let r = 0; r < 10; r++) { OF.volumeProfile(c, 0, 1199, 60); OF.vwap(c); OF.backtest(c, { type: "ma", fast: 20, slow: 50 }); }
  const ms = Number(process.hrtime.bigint() - t0) / 1e6 / 10;
  ok(ms < 100, `performance: VP + VWAP + backtest on 1,200 candles in ${ms.toFixed(1)} ms (< 100 ms)`);
}

console.log(`orderflow_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
