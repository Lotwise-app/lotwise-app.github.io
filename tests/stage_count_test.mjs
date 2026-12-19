// v4.2: the number of course stages must be the same everywhere it is written (7 languages, all pages).
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const C = require(path.join(ROOT, "src/learn/course-data.js"));
const N = C.stages.length;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL " + m); } };

ok(N === 10, "course has 10 stages (got " + N + ")");
// every folder /learn/1 … /learn/N exists, no stage folder beyond N
for (let k = 1; k <= N; k++) ok(fs.existsSync(path.join(ROOT, "src/learn", String(k))), "src/learn/" + k + " exists");
ok(!fs.existsSync(path.join(ROOT, "src/learn", String(N + 1))), "no src/learn/" + (N + 1));

// texts that state the stage count: "N stages" in 7 languages and the beginner path "1 → N" / "من 1 إلى N"
const WORDS = "stages|Stufen|aşama|etapas|ступеней|ступени|مراحل";
const COUNT = new RegExp("(\\d+) (?:" + WORDS + ")(?![\\p{L}])", "gu");
const PATH = /(?:1 → (\d+)|من 1 إلى (\d+))/g;
const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p); else if (/\.(js|html|json|mjs)$/.test(f.name)) files.push(p);
  }
})(path.join(ROOT, "src"));
files.push(...fs.readdirSync(path.join(ROOT, "scripts/learn-content")).map((f) => path.join(ROOT, "scripts/learn-content", f)));
const bad = [];
let seenCount = 0, seenPath = 0;
for (const f of files) {
  const s = fs.readFileSync(f, "utf8"), rel = path.relative(ROOT, f);
  for (const m of s.matchAll(COUNT)) {
    // "20 Stufen" etc. in unrelated contexts (e.g. a ladder of 20 steps) would be caught here: only small numbers near N count
    const n = +m[1]; if (n < 5 || n > 15) continue;
    // the teacher-core comment documents the old 7/8-stage numbering on purpose
    if (/teacher-core\.js$/.test(rel)) continue;
    seenCount++; if (n !== N) bad.push(rel + ": “" + m[0] + "”");
  }
  if (/academy-data\.js$/.test(rel)) for (const m of s.matchAll(PATH)) { seenPath++; const n = +(m[1] || m[2]); if (n !== N) bad.push(rel + ": “" + m[0] + "”"); }
}
ok(seenCount >= 14, "stage count found in many texts (" + seenCount + ")");
ok(seenPath === 7, "beginner path “1 → " + N + "” in all 7 languages (" + seenPath + ")");
ok(!bad.length, "every stated stage count is " + N + ": " + bad.join("; "));

console.log(`stage_count_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
