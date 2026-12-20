// v4.3.0 order flow beyond Binance: public trade + order-book streams of OKX, Bybit, Bitget, Gate, Hyperliquid
// (and Binance) parsed into one shape; contract sizes converted to coins; no key, no login, CSP allows every host.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const F = require("../src/orderflow-feeds.js");
const OF = require("../src/orderflow.js");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m + " – got " + JSON.stringify(a) + ", want " + JSON.stringify(b));
const J = JSON.stringify;

eq(F.ids.sort(), ["binance", "bitget", "bybit", "gate", "hyperliquid", "okx"], "feeds for 6 exchanges");
ok(F.get("mexc") === null && F.get("bingx") === null, "MEXC / BingX: no feed (honest note instead)");

/* Binance (unchanged behaviour) */
{
  const f = F.get("binance");
  eq(f.url("BTC", "trade"), "wss://fstream.binance.com/ws/btcusdt@aggTrade", "Binance trade URL");
  eq(f.url("ETH", "book"), "wss://fstream.binance.com/ws/ethusdt@depth20@500ms", "Binance book URL");
  eq(f.trades(J({ e: "aggTrade", T: 1700000000000, p: "100.5", q: "2", m: true })), [{ T: 1700000000000, p: 100.5, q: 2, m: true }], "Binance aggTrade");
  eq(f.book(J({ b: [["99", "1"], ["100", "2"]], a: [["101", "3"]] })), { b: [[100, 2], [99, 1]], a: [[101, 3]] }, "Binance depth sorted");
}
/* OKX: contracts × ctVal, incremental book */
{
  const f = F.get("okx"), ctx = { contract: 0.01 };
  eq(f.url("BTC"), "wss://ws.okx.com:8443/ws/v5/public", "OKX public URL");
  eq(JSON.parse(f.sub("btc", "trade")), { op: "subscribe", args: [{ channel: "trades", instId: "BTC-USDT-SWAP" }] }, "OKX trades subscription");
  eq(JSON.parse(f.sub("ETH", "book")).args[0], { channel: "books", instId: "ETH-USDT-SWAP" }, "OKX books subscription");
  const tr = f.trades(J({ arg: { channel: "trades", instId: "BTC-USDT-SWAP" }, data: [{ instId: "BTC-USDT-SWAP", tradeId: "1", px: "65000.1", sz: "250", side: "sell", ts: "1700000000123" }, { px: "65000.2", sz: "5", side: "buy", ts: "1700000000200" }] }), ctx);
  eq(tr, [{ T: 1700000000123, p: 65000.1, q: 2.5, m: true }, { T: 1700000000200, p: 65000.2, q: 0.05, m: false }], "OKX trades: 250 contracts × 0.01 = 2.5 BTC, sell = seller aggressor");
  ok(f.trades("pong", ctx) === null && f.trades(J({ event: "subscribe", arg: { channel: "trades" } }), ctx) === null, "OKX: pong / ack ignored");
  const st = {};
  ok(f.book(J({ arg: { channel: "books" }, action: "update", data: [{ bids: [["1", "1", "0", "1"]], asks: [] }] }), ctx, st) === null, "OKX: update before snapshot ignored");
  let b = f.book(J({ arg: { channel: "books" }, action: "snapshot", data: [{ bids: [["100", "10", "0", "1"], ["99", "20", "0", "1"]], asks: [["101", "5", "0", "1"], ["102", "7", "0", "1"]] }] }), ctx, st);
  eq(b, { b: [[100, 0.1], [99, 0.2]], a: [[101, 0.05], [102, 0.07]] }, "OKX snapshot in coins");
  b = f.book(J({ arg: { channel: "books" }, action: "update", data: [{ bids: [["100", "0", "0", "0"], ["99.5", "30", "0", "2"]], asks: [["101", "8", "0", "1"]] }] }), ctx, st);
  eq(b, { b: [[99.5, 0.3], [99, 0.2]], a: [[101, 0.08], [102, 0.07]] }, "OKX update: size 0 removes, others replace");
}
/* Bybit */
{
  const f = F.get("bybit");
  eq(JSON.parse(f.sub("SOL", "trade")), { op: "subscribe", args: ["publicTrade.SOLUSDT"] }, "Bybit trade subscription");
  eq(f.trades(J({ topic: "publicTrade.SOLUSDT", data: [{ T: 1700000000001, S: "Buy", v: "3", p: "150" }] })), [{ T: 1700000000001, p: 150, q: 3, m: false }], "Bybit trade");
  const st = {};
  f.book(J({ topic: "orderbook.50.SOLUSDT", type: "snapshot", data: { b: [["149", "4"]], a: [["151", "2"]] } }), {}, st);
  eq(f.book(J({ topic: "orderbook.50.SOLUSDT", type: "delta", data: { b: [["149.5", "1"]], a: [["151", "0"], ["152", "6"]] } }), {}, st), { b: [[149.5, 1], [149, 4]], a: [[152, 6]] }, "Bybit delta merge");
}
/* Bitget */
{
  const f = F.get("bitget");
  eq(JSON.parse(f.sub("ETH", "book")).args[0], { instType: "USDT-FUTURES", channel: "books15", instId: "ETHUSDT" }, "Bitget books15 subscription");
  eq(f.trades(J({ action: "update", arg: { channel: "trade", instId: "ETHUSDT" }, data: [{ ts: "1700000000500", price: "3000", size: "1.5", side: "sell" }] })), [{ T: 1700000000500, p: 3000, q: 1.5, m: true }], "Bitget trade");
  eq(f.book(J({ arg: { channel: "books15" }, data: [{ bids: [["2999", "2"]], asks: [["3001", "1"]] }] })), { b: [[2999, 2]], a: [[3001, 1]] }, "Bitget book");
}
/* Gate: signed size in contracts × quanto multiplier */
{
  const f = F.get("gate"), ctx = { contract: 0.0001 };
  const s = JSON.parse(f.sub("BTC", "book"));
  eq([s.channel, s.event, s.payload], ["futures.order_book", "subscribe", ["BTC_USDT", "20", "0"]], "Gate order-book subscription");
  eq(f.trades(J({ channel: "futures.trades", event: "update", result: [{ size: -2000, price: "65000", create_time_ms: 1700000000999 }, { size: 500, price: "65001", create_time: 1700000001 }] }), ctx),
    [{ T: 1700000000999, p: 65000, q: 0.2, m: true }, { T: 1700000001000, p: 65001, q: 0.05, m: false }], "Gate trades: negative size = seller aggressor, contracts → BTC");
  eq(f.book(J({ channel: "futures.order_book", event: "all", result: { bids: [{ p: "64999", s: 10000 }], asks: [{ p: "65001", s: 30000 }] } }), ctx), { b: [[64999, 1]], a: [[65001, 3]] }, "Gate book in coins");
  ok(typeof f.ping.msg === "function" && JSON.parse(f.ping.msg()).channel === "futures.ping", "Gate application ping");
}
/* Hyperliquid */
{
  const f = F.get("hyperliquid");
  eq(JSON.parse(f.sub("BTC", "trade")), { method: "subscribe", subscription: { type: "trades", coin: "BTC" } }, "Hyperliquid trades subscription");
  eq(f.trades(J({ channel: "trades", data: [{ coin: "BTC", side: "A", px: "65000", sz: "0.5", time: 1700000000000 }] })), [{ T: 1700000000000, p: 65000, q: 0.5, m: true }], "Hyperliquid trade (A = sold)");
  eq(f.book(J({ channel: "l2Book", data: { coin: "BTC", levels: [[{ px: "64990", sz: "1", n: 1 }], [{ px: "65010", sz: "2", n: 1 }]] } })), { b: [[64990, 1]], a: [[65010, 2]] }, "Hyperliquid l2Book");
}
/* one shape → the same footprint / book maths for every exchange */
{
  const fp = OF.footprint(60000, 1);
  F.get("okx").trades(J({ arg: { channel: "trades" }, data: [{ px: "100", sz: "100", side: "buy", ts: "60000" }, { px: "100", sz: "50", side: "sell", ts: "60001" }] }), { contract: 0.01 }).filter(F.valid).forEach((t) => fp.add(t));
  const c = fp.cvd();
  eq([c.length, c[0].delta], [1, 0.5], "OKX trades feed the footprint: delta = 1 − 0.5 coins");
  const bk = F.get("gate").book(J({ channel: "futures.order_book", event: "all", result: { bids: [{ p: "99.9", s: 100 }], asks: [{ p: "100.1", s: 100 }] } }), { contract: 0.01 });
  const st = OF.bookStats(bk.b, bk.a, 1);
  ok(st && Math.abs(st.mid - 100) < 1e-9, "Gate book → bookStats mid 100");
  ok(!F.valid({ T: 1, p: 0, q: 1 }) && !F.valid({ T: 1, p: 1, q: NaN }) && F.valid({ T: 1, p: 1, q: 1 }), "invalid trades dropped");
}
/* v5.1: OKX REST book snapshot (fallback when the WebSocket book is silent) – contracts → coins, best first */
{
  const R = F.get("okx").rest;
  ok(R && R.book("btc") === "https://www.okx.com/api/v5/market/books?instId=BTC-USDT-SWAP&sz=20", "OKX REST book URL (public, no key)");
  const r = R.parse({ code: "0", data: [{ bids: [["99.8", "200", "0", "2"], ["99.9", "100", "0", "1"]], asks: [["100.2", "50", "0", "1"], ["100.1", "300", "0", "4"]] }] }, { contract: 0.01 });
  eq([r.b[0], r.a[0]], [[99.9, 1], [100.1, 3]], "OKX REST book: best bid / ask first, sizes in coins");
  ok(R.parse({ code: "51001", msg: "x", data: [] }, { contract: 0.01 }) === null && R.parse(null, { contract: 1 }) === null, "OKX REST error → null (honest 'collecting / not available')");
  const csp = fs.readFileSync(path.join(ROOT, "scripts/csp.mjs"), "utf8");
  ok(csp.includes("https://www.okx.com"), "CSP allows the OKX REST host");
}
/* security: no key, CSP allows every WebSocket host */
{
  const src = fs.readFileSync(path.join(ROOT, "src/orderflow-feeds.js"), "utf8");
  ok(!/api[_-]?key|secret|login|sign\(/i.test(src), "no key / login in the feeds");
  const csp = fs.readFileSync(path.join(ROOT, "scripts/csp.mjs"), "utf8");
  for (const id of F.ids) { const host = new URL(F.get(id).url("BTC", "trade")).origin; ok(csp.includes(host), "CSP allows " + host); }
}
console.log(`orderflow_feeds_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
