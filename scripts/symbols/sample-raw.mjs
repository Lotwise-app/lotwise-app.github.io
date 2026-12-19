#!/usr/bin/env node
// Prints the shape of saved raw exchange responses (first items) – for checking the parsers against real formats.
import fs from "node:fs";
import path from "node:path";
const dir = process.argv[2];
const first = (j) => {
  if (Array.isArray(j)) return { len: j.length, head: j.slice(0, 2).map(first) };
  if (j && typeof j === "object") {
    const o = {};
    for (const [k, v] of Object.entries(j)) o[k] = Array.isArray(v) ? { len: v.length, head: v.slice(0, 2).map(first) } : (v && typeof v === "object" ? first(v) : v);
    return o;
  }
  return j;
};
for (const f of fs.readdirSync(dir).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  console.log("=== " + f + " " + JSON.stringify(first(j)).slice(0, 6000));
}
