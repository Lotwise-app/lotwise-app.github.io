// v4.0.0 "current real examples": weekly scanner on fixed fixtures (real Binance archive candles, Dec 2024).
// Finds the expected examples, rejects bad ones with a reason, no look-ahead, every result shown (no cherry-picking),
// 12-week archive, drawn values = detector values, labels in 7 languages, phone-readable figures, Replay pause link.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
globalThis.LearnMath = require("../src/learn-math.js");
globalThis.LotwisePatI18n = require("../src/pattern-i18n.js");
const X = require("../src/learn/examples-core.js");
const V = await import("../scripts/examples/validate-examples.mjs");
const FIX = path.join(ROOT, "tests/fixtures/examples");
const NOW = Date.UTC(2025, 0, 1), DAY = 864e5;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL:", m); } };
const TFMS = { "5m": 3e5, "15m": 9e5, "1h": 36e5, "4h": 144e5, "1d": 864e5 };

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lwex-"));
const out = path.join(tmp, "examples");
const scan = (now) => execFileSync(process.execPath, [path.join(ROOT, "scripts/examples/scan-examples.mjs"), "--fixtures", FIX, "--now", String(now), "--out", out], { encoding: "utf8" });

/* 1 — fixture run: expected examples found, bad sources reported */
const t0 = Date.now();
scan(NOW);
ok(Date.now() - t0 < 30000, "fixture scan runs fast");
const ix = JSON.parse(fs.readFileSync(path.join(out, "index.json"), "utf8"));
const cur = Object.entries(ix.items).flatMap(([k, it]) => it.current.map((c) => ({ k, ...c })));
ok(cur.length >= 30, `publishes many examples (${cur.length})`);
for (const [k, side] of [["chart:inverseHeadShoulders", "long"], ["candle:bullEngulfing", "long"], ["candle:bearEngulfing", "short"], ["smc:FVG", "long"], ["smc:FVG", "short"],
  ["smc:BOS", "long"], ["smc:CHoCH", "short"], ["sd:RBD", "short"], ["sd:RBR", "long"], ["of:vp", "both"], ["of:vwap", "both"]]) {
  ok(cur.some((c) => c.k === k && c.side === side), `expected example found: ${k} ${side}`);
}
ok(Object.keys(ix.items).length === X.allKeys().length, "index lists every pattern key");
ok(ix.missing.length > 0 && ix.missing.every((k) => ix.items[k].current.length === 0), "patterns without a clean example are listed as missing (standard picture only)");
const results = new Set(cur.map((c) => c.result));
ok(results.has("target") && results.has("stop"), "no cherry-picking: published examples include 'target reached' AND 'stop hit'");
ok(cur.some((c) => c.result === "fakeout" || c.result === "open"), "fakeouts / still-open examples are published too");
const rep = fs.readFileSync(path.join(out, "report.md"), "utf8");
ok(/XAU\/USD 1h: too few candles/.test(rep), "report: source with too few candles is named");
ok(/XAG\/USD 1d: too few candles/.test(rep), "report: corrupt rows (high < low, off-grid time) are dropped, not drawn");
ok(/## Rejected/.test(rep) && /too small vs ATR: \d+/.test(rep) && /labels would overlap: \d+/.test(rep), "report lists rejected examples with reasons");
ok(/\| chart:doubleBottom \| \d+ \| \d+ \| – \(standard picture only\)/.test(rep), "report: pattern without clean example → standard picture only");
ok(ix.featured && ix.items[ix.featured.key].current.some((c) => c.side === ix.featured.side), "pattern of the week is a current example");
ok(X.LANGS.every((l) => ix.featured.text[l] && ix.featured.text[l].name && ix.featured.text[l].potw && ix.featured.text[l].result), "pattern of the week texts in 7 languages");
ok(/^\/learn\/\d+\/#[\w-]+$/.test(ix.featured.lesson), "pattern of the week links to its lesson");
ok(NOW - ix.featured.at <= 7 * 864e5, "v4.2: pattern of the week is from the last 7 days");
{ // v4.2: no example in the last 7 days → featured null (honest "no clear example this week"); the browser checks freshness too
  const out2 = path.join(tmp, "examples-late");
  execFileSync(process.execPath, [path.join(ROOT, "scripts/examples/scan-examples.mjs"), "--fixtures", FIX, "--now", String(NOW + 20 * 864e5), "--out", out2], { encoding: "utf8" });
  const ix2 = JSON.parse(fs.readFileSync(path.join(out2, "index.json"), "utf8"));
  ok(ix2.featured === null, "no example from the last 7 days → no pattern of the week (got " + (ix2.featured && ix2.featured.key) + ")");
  const UI = require(path.join(ROOT, "src/learn/examples-ui.js"));
  ok(UI.potwFresh(ix, NOW + 864e5) === true, "browser: fresh index → tile shows the example");
  ok(UI.potwFresh(ix, NOW + 20 * 864e5) === false, "browser: index 20 days old → 'no clear example this week'");
  ok(UI.potwFresh(ix2, NOW + 20 * 864e5) === false, "browser: featured null → 'no clear example this week'");
}

/* 2 — every published example: validator (drawn = detector, quality gate) */
const errs = V.validateDir(out);
ok(errs.length === 0, "validator: all published examples pass (" + errs.slice(0, 3).join("; ") + ")");

/* 3 — the gate rejects bad examples */
const anyFile = cur.find((c) => c.k === "smc:FVG").file;
const good = JSON.parse(fs.readFileSync(path.join(out, anyFile), "utf8"));
ok(V.checkExample(good) === null, "a published example passes the check");
const bad1 = JSON.parse(JSON.stringify(good)); bad1.x.plan.target *= 1.05;
ok(/differ/.test(V.checkExample(bad1) || ""), "rejected: a drawn target that is not the detector's value");
const bad2 = JSON.parse(JSON.stringify(good)); bad2.x.result = bad2.x.result === "target" ? "stop" : "target";
ok(V.checkExample(bad2) !== null, "rejected: a result label that the detector does not give");
const bad3 = JSON.parse(JSON.stringify(good)); bad3.w.p = bad3.w.p.map((r) => [r[0], r[0], r[0], r[0], r[4]]);
ok(V.checkExample(bad3) !== null, "rejected: candles that do not contain the pattern");
const bad4 = JSON.parse(JSON.stringify(good)); bad4.x.pause = bad4.x.at;
ok(/pause|differ/.test(V.checkExample(bad4) || ""), "rejected: a Replay pause that would show the confirmation candle");
const chartEx = cur.find((c) => c.k.startsWith("chart:"));
const big = JSON.parse(fs.readFileSync(path.join(out, chartEx.file), "utf8"));
const yb = X.redetect(X.decode(big.w), big.x, 0);
ok(X.quality(Object.assign({}, yb, { size: 0.5 }), X.decode(big.w)) === "too small vs ATR", "quality: a chart pattern smaller than 1.2 ATR is rejected");
ok(X.quality(Object.assign({}, yb, { overlap: true }), X.decode(big.w)) === "overlaps another chart pattern", "quality: overlapping chart patterns are rejected");
ok(X.quality(Object.assign({}, yb, { at: X.decode(big.w).length - 2 }), X.decode(big.w)) === "too close to the end (not complete)", "quality: examples without candles after the confirmation are rejected");

/* 4 — no look-ahead: each example is already confirmed when the series is cut right after its confirmation candle */
const series = {};
const loadFix = (sym, tf) => series[sym + tf] || (series[sym + tf] = JSON.parse(fs.readFileSync(path.join(FIX, `${sym}-${tf}.json`), "utf8")).candles.map((r) => ({ t: r[0], o: r[1], h: r[2], l: r[3], c: r[4], v: r[5] })));
let la = 0;
for (const c of cur) {
  const ex = JSON.parse(fs.readFileSync(path.join(out, c.file), "utf8"));
  if (ex.family === "of") continue;
  const cs = loadFix(ex.sym, ex.tf), tAt = ex.w.t0 + ex.x.at * ex.w.tfMs, g = cs.findIndex((k) => k.t === tAt);
  ok(g >= 0, `${c.k}: confirmation candle is in the source series`);
  const cut = cs.slice(0, g + 1), fam = {}; fam[ex.family] = 1;
  const off = g - ex.x.at;
  const hit = X.detect(cut, { families: fam }).find((y) => y.key === ex.key && y.side === ex.side && y.at === g && y.from === ex.x.from + off);
  ok(!!hit, `${c.k} ${c.side}: confirmed with candles up to the confirmation only (no look-ahead)`);
  const pauseT = ex.w.t0 + ex.x.pause * ex.w.tfMs;
  ok(pauseT === tAt - ex.w.tfMs, `${c.k}: Replay pause = candle before the confirmation`);
  const href = X.replayHref(ex, "10.2");
  ok(href.includes("&at=" + pauseT + "&pause=1") && href.includes("&tf=" + ex.tf) && href.startsWith("/trade/?from=learn&ch=10.2&"), `${c.k}: Replay link pauses before the confirmation`);
  la++;
}
ok(la >= 25, `look-ahead check covered ${la} examples`);

/* 5 — 7 languages, phone-readable figures */
const sample = cur.filter((c, i) => i % 3 === 0).map((c) => JSON.parse(fs.readFileSync(path.join(out, c.file), "utf8")));
for (const ex of sample) for (const l of X.LANGS) {
  const svg = X.figure(ex, l), cap = X.caption(ex, l, "UTC");
  ok(!/undefined|NaN|null/.test(svg) && !/undefined|NaN/.test(cap), `${ex.key} ${l}: no broken values in figure / caption`);
  ok(svg.includes('viewBox="0 0 360 200"'), `${ex.key} ${l}: fixed 360×200 figure (scales to phone width)`);
  const sizes = [...svg.matchAll(/font-size="([\d.]+)"/g)].map((m) => +m[1]);
  ok(sizes.length > 0 && Math.min(...sizes) >= 9, `${ex.key} ${l}: text at least 9 px in a 360 px figure`);
  ok(cap.includes(X.t(l, "auto")) && cap.includes(ex.market) && cap.includes(ex.exchange) && cap.includes(ex.tf), `${ex.key} ${l}: caption = market · exchange · timeframe · time · "real chart – detected automatically"`);
  ok(svg.includes(esc(X.resultText(ex.x, l))), `${ex.key} ${l}: result label in the figure`);
  if (ex.x.plan) ok(svg.includes(esc(X.t(l, "entry"))) && svg.includes(esc(X.t(l, "stopW"))), `${ex.key} ${l}: plan labels translated`);
  if (ex.family !== "of") ok(svg.includes(esc(X.t(l, "pause"))), `${ex.key} ${l}: Replay pause marked`);
}
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }
for (const l of X.LANGS) for (const k of ["week", "none", "replay", "archive", "potw", "send", "unavailable", "note", "updated"]) ok(X.TX[l][k] && X.TX[l][k] !== X.TX.en[k] || l === "en" || k === "replay", `TX ${l}.${k} translated`);

/* 6 — 12-week archive, then deleted */
const firstFiles = cur.map((c) => c.file);
scan(NOW + 7 * DAY);
const ix2 = JSON.parse(fs.readFileSync(path.join(out, "index.json"), "utf8"));
const arch2 = Object.values(ix2.items).flatMap((it) => it.archive);
ok(arch2.length > 0 && firstFiles.some((f) => arch2.some((a) => a.file === f)), "a week later: last week's examples move to 'earlier examples'");
ok(firstFiles.every((f) => fs.existsSync(path.join(out, f))), "archived files are kept");
ok(V.validateDir(out).length === 0, "validator ok with archive");
scan(NOW + 100 * DAY);
const ix3 = JSON.parse(fs.readFileSync(path.join(out, "index.json"), "utf8"));
ok(Object.values(ix3.items).every((it) => it.current.length === 0), "no candles in the last 30 days → no current example (no stale example shown as current)");
ok(Object.values(ix3.items).every((it) => it.archive.every((a) => NOW + 100 * DAY - Date.parse(a.found) <= 84 * DAY)), "archive keeps at most 12 weeks");
ok(firstFiles.every((f) => !fs.existsSync(path.join(out, f))), "examples older than 12 weeks are deleted");
ok(V.validateDir(out).length === 0, "validator ok after clean-up");

/* 7 — lessons: every lesson key exists, lesson links */
for (const [ch, keys] of Object.entries(X.LESSONS)) for (const k of keys) ok(X.allKeys().includes(k), `lesson ${ch}: key ${k} is scanned`);
ok(X.lessonOf("chart:headShoulders").href === "/learn/10/#pat-headShoulders" && X.lessonOf("chart:bullFlag").ch === "10.3", "lesson link: chart patterns → stage 10 cards");
ok(X.lessonOf("candle:hammer").ch === "10.4" && X.lessonOf("candle:bullEngulfing").ch === "10.5", "lesson link: candle patterns → 10.4 / 10.5");
ok(X.lessonOf("smc:BRK").href === "/learn/4/#ch-4-7b" && X.lessonOf("of:vwap").ch === "9.2" && X.lessonOf("sd:DBR").ch === "5.2", "lesson link: SMC / S&D / order flow chapters");

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`examples_test: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
