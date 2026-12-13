// v3.8.0 trade card: values Long + Short, hiding, no personal data.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const C = require("../src/trade-card.js");
let pass = 0, fail = 0;
const eq = (a, b, m) => { if (JSON.stringify(a) === JSON.stringify(b)) pass++; else { fail++; console.log("FAIL", m, "got", a, "want", b); } };
// Long: entry 100, stop 95, tp 115 -> CRV 3; exit 110 -> +2 R
let v = C.values({ market: "BTC/USDT", exchange: "Binance", side: "LONG", entry: "100", stop: "95", tp: "115", exit: "110" });
eq(v.side, "LONG", "long side"); eq(v.crv, "3.00", "long crv"); eq(v.r, "2.00", "long r"); eq(v.rText, "+2.00 R", "long rtext");
eq([v.entry, v.stop, v.tp, v.exit], ["100", "95", "115", "110"], "long levels");
// Short: entry 100, stop 104, tp 92 -> CRV 2; exit 106 -> -1.5 R
v = C.values({ market: "ETH/USDT", side: "short", entry: "100", stop: "104", tp: "92", exit: "106" });
eq(v.side, "SHORT", "short side"); eq(v.crv, "2.00", "short crv"); eq(v.r, "-1.50", "short r"); eq(v.rText, "−1.50 R", "short rtext");
// Short win: exit 92 -> +2 R
eq(C.values({ side: "SHORT", entry: "100", stop: "104", tp: "92", exit: "92" }).r, "2.00", "short win r");
// given r wins over price r (paper net R incl. fees)
eq(C.values({ side: "LONG", entry: "100", stop: "95", tp: "115", exit: "110", r: 1.9312 }).r, "1.93", "given r");
// open trade / plan: no result
v = C.values({ side: "LONG", entry: "100", stop: "95", tp: "110", kind: "calc" });
eq([v.closed, v.r, v.crv], [false, null, "2.00"], "plan");
// hide prices keeps R and CRV
v = C.values({ side: "LONG", entry: "100", stop: "95", tp: "115", exit: "110", pnl: "42.5" }, { hidePrices: true, showMoney: true });
eq([v.entry, v.stop, v.tp, v.exit, v.money, v.r, v.crv], [null, null, null, null, null, "2.00", "3.00"], "hidden");
// money only on request
eq(C.values({ side: "LONG", entry: "100", stop: "95", exit: "110", pnl: "42.5" }).money, null, "money off by default");
eq(C.values({ side: "LONG", entry: "100", stop: "95", exit: "110", pnl: "42.5", ccy: "USDT" }, { showMoney: true }).money, "+42.50 USDT", "money on");
// no personal data passes through
v = C.values({ side: "LONG", entry: "1", stop: "0.5", market: "<img src=x>", name: "Max", note: "secret", balance: 10000 });
eq(Object.keys(v).includes("name") || Object.keys(v).includes("note") || Object.keys(v).includes("balance"), false, "no personal fields");
eq(/[<>]/.test(v.market), false, "market sanitised");
// stop on wrong side -> no R
eq(C.priceR("LONG", "100", "105", "110"), null, "bad stop");
// decimals
eq(C.values({ side: "LONG", entry: "0.123456", stop: "0.12", exit: "0.13", dec: 4 }).entry, "0.1235", "dec");
// 7 languages complete
const keys = Object.keys(C.TX.en);
for (const l of ["de", "tr", "ar", "es", "ru", "pt"]) eq(keys.filter((k) => !C.TX[l][k]), [], "lang " + l);
console.log(`trade_card_test: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
