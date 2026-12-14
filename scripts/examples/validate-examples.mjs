#!/usr/bin/env node
/**
 * Strict check of data/examples (run by the weekly job before committing, and by the tests).
 * For every published example: schema, file names, and – most important – the detector run again on the STORED
 * candles must return exactly the values that are drawn (plan, marks, result). Exit 1 on any problem.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
globalThis.LearnMath = require(path.join(ROOT, "src/learn-math.js"));
const X = require(path.join(ROOT, "src/learn/examples-core.js"));

/** deep equality with a tiny numeric tolerance (JSON round trip) */
export function same(a, b) {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return a === b;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a).filter((k) => a[k] !== undefined), kb = Object.keys(b).filter((k) => b[k] !== undefined);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => same(a[k], b[k]));
}

/** One example file → null if fine, else the reason. */
export function checkExample(ex) {
  if (!ex || ex.v !== 1 || !X.allKeys().includes(ex.key)) return "header";
  if (!["long", "short", "both"].includes(ex.side) || ex.x.side !== ex.side) return "side";
  if (!ex.w || !Array.isArray(ex.w.p) || !(ex.w.tfMs > 0) || !Number.isFinite(ex.w.t0)) return "window";
  if (!/^[A-Z]{2,6}(USD)?$/.test(ex.sym) || !/^(5m|15m|1h|4h|1d)$/.test(ex.tf)) return "market";
  const win = X.decode(ex.w);
  const y = X.redetect(win, ex.x, 0);
  if (!y) return "detector does not find it again on the stored candles";
  const strip = (o) => JSON.parse(JSON.stringify(o));
  if (!same(strip(y), strip(ex.x))) return "drawn values differ from the detector values";
  const q = X.quality(y, win);
  if (q) return "quality: " + q;
  // order-flow descriptions have no confirmation: they pause on their last candle
  if (ex.x.pause !== (ex.family === "of" ? ex.x.at : ex.x.at - 1)) return "pause point is not the candle before the confirmation";
  return null;
}

export function validateDir(dir) {
  const errs = [];
  const ix = JSON.parse(fs.readFileSync(path.join(dir, "index.json"), "utf8"));
  if (ix.version !== 1 || !ix.items) return ["index header"];
  for (const [k, it] of Object.entries(ix.items)) {
    for (const e of [...it.current, ...it.archive]) {
      if (!/^[a-z]+-[A-Za-z0-9]+\/\d{4}-\d{2}-\d{2}-(long|short|both)\.json$/.test(e.file)) { errs.push(k + ": file name " + e.file); continue; }
      const f = path.join(dir, e.file);
      if (!fs.existsSync(f)) { errs.push(k + ": missing " + e.file); continue; }
      if (!fs.existsSync(path.join(dir, e.svg))) errs.push(k + ": missing " + e.svg);
      const ex = JSON.parse(fs.readFileSync(f, "utf8"));
      if (ex.key !== k) errs.push(k + ": key mismatch in " + e.file);
      const why = checkExample(ex);
      if (why) errs.push(k + " " + e.file + ": " + why);
      if (ex.x.result !== e.result) errs.push(k + ": index result differs " + e.file);
    }
  }
  if (ix.featured && !(ix.items[ix.featured.key] || { current: [] }).current.some((c) => c.side === ix.featured.side)) errs.push("featured is not a current example");
  return errs;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2] || path.join(ROOT, "data", "examples");
  if (!fs.existsSync(path.join(dir, "index.json"))) { console.log("no data/examples/index.json yet – nothing to check"); process.exit(0); }
  const errs = validateDir(dir);
  if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
  console.log("data/examples ok");
}
