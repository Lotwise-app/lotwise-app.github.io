/* Teacher mode core: encode/decode roundtrip, strict validation, stable task ID,
 * every violation type, metrics, result checksum, text code, CSV. */
const path = require("path");
const root = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const T = require(path.join(root, "teacher-core.js"));

let passed = 0, failed = 0;
function ok(c, m) { if (c) passed++; else { failed++; console.error("FAIL:", m); } }
function eq(a, b, m) { ok(JSON.stringify(a) === JSON.stringify(b), m + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }

const NOW = Date.UTC(2026, 11, 1);
const base = {
  v: 1, title: "Breakout-Übung 🚀", instr: "Handle nur mit Stop-Loss.\nSchreibe zu jedem Trade eine Notiz. <b>kein HTML</b>",
  school: "Schule Ümit & Co", color: "violet", ex: "binance", sym: "BTCUSDT", tf: "1h",
  start: Date.UTC(2024, 2, 1), n: 100, cap: 10000, risk: 1, lev: 5, slReq: true, overlay: false, chapter: "2.3", due: "2026-12-24"
};
const opts = { now: NOW, exchanges: ["binance", "okx"], markets: () => ["BTCUSDT", "ETHUSDT"] };

// LZW + base64url roundtrip incl. long, repetitive and unicode text
["", "a", "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", "مرحبا بالعالم — Привет — Ğüşİ", "x".repeat(20000),
  Array.from({ length: 3000 }, (_, i) => String.fromCharCode(32 + (i * 7919) % 5000)).join("")].forEach((s, i) => {
  eq(T.unpack(T.pack(s), 1e6), s, "pack/unpack roundtrip #" + i);
});
ok(T.pack("ab".repeat(500)).length < 300, "LZW compresses repetitive text");

// Task roundtrip
const code = T.encodeTask(base, opts);
ok(/^1\.[A-Za-z0-9_-]+$/.test(code), "task code is version + base64url");
ok(code.length < 700, "task code is short (" + code.length + ")");
const dec = T.decodeTask(code, opts);
ok(dec.ok, "decode ok");
eq(dec.task, base, "roundtrip keeps every field");
ok(/^[0-9a-f]{10}$/.test(dec.id), "task ID is 10 hex chars");
eq(T.decodeTask(T.encodeTask(Object.assign({}, base), opts), opts).id, dec.id, "task ID is stable");
eq(T.taskId(Object.assign({ due: base.due }, base, { title: base.title })), dec.id, "task ID ignores key order");
ok(T.decodeTask(T.encodeTask(Object.assign({}, base, { n: 101 }), opts), opts).id !== dec.id, "different task → different ID");
const minimal = Object.assign({}, base); delete minimal.chapter; delete minimal.due; minimal.instr = ""; minimal.school = "";
ok(T.decodeTask(T.encodeTask(minimal, opts), opts).ok, "optional fields may be empty");

// Validation – each bad field is rejected with a clear code
const bad = [
  ["v", 2, "VERSION"], ["title", "", "TITLE"], ["title", "x".repeat(81), "TITLE"], ["instr", "x".repeat(501), "INSTR"],
  ["school", "x".repeat(41), "SCHOOL"], ["color", "pink", "COLOR"], ["ex", "kraken", "EXCHANGE"], ["ex", "BIN<>", "EXCHANGE"],
  ["sym", "DOGEUSDT", "MARKET"], ["sym", "btc/usdt", "MARKET"], ["tf", "7m", "TIMEFRAME"], ["start", "yesterday", "START"],
  ["start", NOW, "START_FUTURE"], ["n", 19, "CANDLES"], ["n", 501, "CANDLES"], ["n", 50.5, "CANDLES"], ["cap", 50, "CAPITAL"],
  ["risk", 0, "RISK"], ["risk", 11, "RISK"], ["lev", 126, "LEVERAGE"], ["lev", 0, "LEVERAGE"], ["slReq", "yes", "FORMAT"],
  ["overlay", 1, "FORMAT"], ["chapter", "8.1", "CHAPTER"], ["chapter", "<script>", "CHAPTER"], ["due", "24.12.2026", "DUE"],
  ["title", "a\u0000b", "TITLE"]
];
bad.forEach(([k, v, want]) => {
  const t = Object.assign({}, base, { [k]: v });
  eq(T.validateTask(t, opts).error, want, "reject " + k + "=" + JSON.stringify(v).slice(0, 20));
});
// v4.0.0: stage 9 and 10 chapters only with today's numbering (cv 2); old links (no cv) never point there
["9.1", "10.2", "10.6"].forEach(c => {
  ok(T.validateTask(Object.assign({}, base, { chapter: c, cv: 2 }), opts).ok, "chapter " + c + " with cv 2 is valid");
  eq(T.validateTask(Object.assign({}, base, { chapter: c, cv: undefined }), opts).error, "CHAPTER", "chapter " + c + " without cv is rejected");
});
eq(T.validateTask(Object.assign({}, base, { chapter: "11.1", cv: 2 }), opts).error, "CHAPTER", "chapter 11.1 does not exist");
eq(T.validateTask(Object.assign({}, base, { evil: 1 }), opts).error, "UNKNOWN_FIELD", "reject unknown fields");
eq(T.validateTask(null).error, "FORMAT", "reject null");
// Broken links never throw
["", "x", "2." + code.slice(2), "1.", "1.!!!!", "1." + code.slice(2, 20), code + "AAAA", "1." + T.pack('{"t":"x","zz":1}'),
  "1." + T.pack("[1,2]"), "1." + T.pack("not json"), "x".repeat(5000)].forEach((c, i) => {
  let r;
  try { r = T.decodeTask(c, opts); } catch (e) { r = { ok: true, threw: e.message }; }
  ok(r && r.ok === false && typeof r.error === "string", "broken link #" + i + " → error, no throw");
});
let threw = false;
try { T.encodeTask(Object.assign({}, base, { n: 5 }), opts); } catch (e) { threw = /CANDLES/.test(e.message); }
ok(threw, "encodeTask refuses invalid tasks");

// Violations
const task = dec.task; // risk 1 %, lev 5, slReq
eq(T.checkOrder(task, { side: "LONG", qty: 0.1, entry: 50000, sl: null, lev: 2 }, 10000), ["noSl"], "noSl");
eq(T.checkOrder(Object.assign({}, task, { slReq: false }), { side: "LONG", qty: 0.1, entry: 50000, sl: null, lev: 2 }, 10000), [], "no SL allowed when not required");
eq(T.checkOrder(task, { side: "LONG", qty: 0.1, entry: 50000, sl: 49000, lev: 2 }, 10000), [], "risk 1 % exactly is ok");
eq(T.checkOrder(task, { side: "LONG", qty: 0.2, entry: 50000, sl: 49000, lev: 2 }, 10000), ["riskOver"], "riskOver (2 %)");
eq(T.checkOrder(task, { side: "SHORT", qty: 0.1, entry: 50000, sl: 51500, lev: 2 }, 10000), ["riskOver"], "riskOver short");
eq(T.checkOrder(task, { side: "LONG", qty: 0.01, entry: 50000, sl: 49000, lev: 10 }, 10000), ["levOver"], "levOver");
eq(T.checkOrder(task, { side: "LONG", qty: 1, entry: 50000, sl: null, lev: 20 }, 10000), ["noSl", "levOver"], "several at once");
ok(T.stopWidened("LONG", 49000, 48000) === true, "slWidened long");
ok(T.stopWidened("LONG", 49000, 49500) === false, "tightening long is fine");
ok(T.stopWidened("SHORT", 51000, 52000) === true, "slWidened short");
ok(T.stopWidened("SHORT", 51000, 50500) === false, "tightening short is fine");
ok(T.stopWidened("LONG", 49000, null) === true, "removing SL counts as widening");
ok(T.stopWidened("LONG", null, 48000) === false, "adding SL is fine");
ok(Math.abs(T.riskPercent({ qty: 0.1, entry: 50000, sl: 49000 }, 10000) - 1) < 1e-9, "riskPercent");

// Metrics
const trades = [
  { side: "LONG", entry: "100", exit: "110", sl: "95", tp: "", qty: "10", lev: "1", net: 100, r: 2, note: "breakout", openTime: 1, closeTime: 2, reason: "TP" },
  { side: "SHORT", entry: "110", exit: "115", sl: null, tp: null, qty: "10", lev: "2", net: -50, r: null, note: "", openTime: 3, closeTime: 4, reason: "MANUAL" },
  { side: "LONG", entry: "100", exit: "97", sl: "97", tp: "", qty: "10", lev: "1", net: -30, r: -1, note: "stop", openTime: 5, closeTime: 6, reason: "SL" }
];
const m = T.metrics(trades, 1000);
eq(m.trades, 3, "metrics trades");
eq(m.winRate, 33.3333, "metrics win rate");
eq(m.avgR, 0.5, "metrics avg R (only trades with R)");
eq(m.profitFactor, 1.25, "metrics profit factor");
eq(m.net, 20, "metrics net");
eq(m.endCap, 1020, "metrics end capital");
eq(m.maxDd, 7.2727, "metrics max drawdown % (1100 → 1020)");
eq(T.metrics([], 1000), { trades: 0, winRate: null, avgR: null, profitFactor: null, net: 0, maxDd: 0, endCap: 1000 }, "empty metrics");

// Result + checksum
const res = T.buildResult({ taskId: dec.id, taskTitle: task.title, name: "Ayşe K.", startCap: 1000, trades,
  violations: [{ type: "noSl", trade: 2, at: 3 }, { type: "bogus" }], quiz: { correct: 3, total: 4 }, seen: 100, total: 100,
  finishedAt: "2026-12-01T10:00:00.000Z" });
eq(res.violations.map(v => v.type), ["noSl", "noNote"], "unknown violation dropped, missing note added");
eq(T.quizPct(res), 75, "quiz %");
ok(/^[0-9a-f]{16}$/.test(res.checksum), "checksum present");
const text = JSON.stringify(res, null, 2);
const p1 = T.parseResult(text);
ok(p1.ok && p1.checksumOk, "file parses, checksum ok");
const tampered = JSON.parse(text); tampered.trades[0].net = "9999";
const p2 = T.parseResult(JSON.stringify(tampered));
ok(p2.ok && !p2.checksumOk, "changed file → checksum mismatch");
eq(p2.result.metrics.net, 9999 - 50 - 30, "metrics recomputed from trades, not trusted");
const rc = T.resultCode(res);
ok(rc.indexOf("LWR1.") === 0, "text code prefix");
const p3 = T.parseResult(rc.replace(/(.{60})/g, "$1\n"));
ok(p3.ok && p3.checksumOk && p3.result.name === "Ayşe K.", "text code parses (even with line breaks)");
eq(T.resultFileName(res), "Ayse_K_Breakout-Ubung.lotwise-result.json", "file name");
["", "{}", "LWR1.@@@", '{"lotwise":"task-result","v":1,"taskId":"zz"}', "hello", JSON.stringify(Object.assign({}, res, { trades: [{ side: "UP" }] }))]
  .forEach((s, i) => { const r = T.parseResult(s); ok(r.ok === false, "bad result #" + i + " rejected"); });

// Class summary + CSV
const res2 = T.buildResult({ taskId: dec.id, taskTitle: task.title, name: "=SUM(A1)", startCap: 1000, trades: [trades[0]], violations: [], quiz: null, seen: 50, total: 100 });
const cs = T.classSummary([p1.result, T.parseResult(JSON.stringify(res2)).result]);
eq(cs.students, 2, "class students");
eq(cs.violations.noNote, 1, "class violation totals");
eq(cs.topViolations[0], "noSl", "most common violations listed");
eq(cs.quiz, 75, "class quiz average ignores missing quiz");
const hdr = ["Name", "Trades", "Win rate", "Avg R", "Net", "Max DD", "Violations", "Quiz %"];
const csvDe = T.buildCsv([p1.result, res2], hdr, "de");
ok(csvDe.split("\r\n")[0] === "﻿Name;Trades;Win rate;Avg R;Net;Max DD;Violations;Quiz %", "CSV de uses semicolon");
ok(csvDe.indexOf("Ayşe K.;3;33,3333;0,5;20;7,2727;2;75") > 0, "CSV de uses decimal comma");
ok(csvDe.indexOf("'=SUM(A1)") > 0, "CSV blocks formulas");
ok(T.buildCsv([p1.result], hdr, "en").indexOf("Ayşe K.,3,33.3333,0.5,20,7.2727,2,75") > 0, "CSV en uses comma");
eq(T.csvSep("tr"), ";", "tr uses semicolon");

// Task copy travels in the file (for the chart) but not in the short code; both keep a valid checksum
const resT = T.buildResult({ taskId: dec.id, taskTitle: task.title, name: "Tom", startCap: 1000, trades: [trades[0]], violations: [], task, seen: 10, total: 100 });
ok(resT.task && resT.task.ex === "binance", "file result carries the task");
const pf = T.parseResult(JSON.stringify(resT));
ok(pf.ok && pf.checksumOk && pf.result.task && pf.result.task.n === 100, "file with task: checksum ok, task kept");
const pc = T.parseResult(T.resultCode(resT));
ok(pc.ok && pc.checksumOk && !pc.result.task, "code without task: checksum ok");
ok(T.resultCode(resT).length < JSON.stringify(resT).length, "code is shorter than the file");
const wrongTask = JSON.parse(JSON.stringify(resT)); wrongTask.task.n = 99;
const pw = T.parseResult(JSON.stringify(wrongTask));
ok(pw.ok && !pw.result.task, "task copy that does not match the task ID is dropped");

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
