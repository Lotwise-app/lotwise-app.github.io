/* v3.4.2: every lesson has its own practical exercise (no two identical, in every language), and the overlay preset
   of its Replay link fits the lesson's topic. Run: node tests/academy_ex_test.mjs */
import { createRequire } from "module";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ACAD = require(path.join(ROOT, "src/learn/academy-data.js"));
const EX = require(path.join(ROOT, "src/learn/academy-ex.js"));
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];

let pass = 0, failN = 0;
function ok(c, msg) { if (c) pass++; else { failN++; console.log("FAIL " + msg); } }

const chapters = [];
for (let i = 1; i <= 9; i++) {
  let mod;
  try { mod = await import(pathToFileURL(path.join(ROOT, "scripts/learn-content/stage" + i + ".mjs"))); } catch (e) { continue; }
  for (const c of mod.default) chapters.push(c);
}
ok(chapters.length >= 40, "chapters loaded (" + chapters.length + ")");
const withEx = chapters.filter((c) => ACAD.exercise(c.id));
ok(withEx.length >= 30, "lessons with an exercise (" + withEx.length + ")");

const norm = (s) => String(s).toLowerCase().replace(/\s+/g, " ").trim();

// 1) no two lessons with the same exercise text, in any language; never empty; never an English fallback in another language
for (const lang of LANGS) {
  const seen = new Map();
  for (const c of withEx) {
    const t = ACAD.exText(lang, c.id);
    ok(typeof t === "string" && t.length >= 40, `${lang} ${c.id}: exercise text present (${t && t.length})`);
    const k = norm(t);
    ok(!seen.has(k), `${lang} ${c.id}: exercise text differs from ${seen.get(k)}`);
    seen.set(k, c.id);
    if (lang !== "en") ok(norm(ACAD.exText("en", c.id)) !== k, `${lang} ${c.id}: translated, not the English text`);
  }
}
// every per-lesson entry has 7 languages
for (const id of Object.keys(EX.T)) ok(EX.T[id].length === 7 && EX.T[id].every((s) => s && s.length >= 40), `academy-ex ${id}: 7 languages`);
for (const id of Object.keys(EX.T)) ok(ACAD.MAP[id], `academy-ex ${id}: the lesson has an exercise slot`);

// 2) overlay preset fits the topic (from the lesson title) and what the exercise text asks to turn on
function needOv(c) {
  const t = c.en.t.toLowerCase();
  if (c.id === "4.9") return "sfo";
  let need = "";
  // v3.5.0 stage 5: every Supply & Demand lesson opens Replay with the S&D overlay (d)
  if (/supply|demand|zone|rbr|dbr|rbd|dbd/.test(t)) need += "d";
  // v3.7.0: the Breaker lesson opens Replay with OB + Breaker (b)
  if (/breaker/.test(t)) return need + "ob";
  if (/order block/.test(t)) return need + "o" + (/fvg/.test(t) ? "f" : "");
  if (/fvg|fair value gap|displacement|imbalance/.test(t)) return need + "f";
  if (/swing|bos|choch|structure|liquidity|sweep|premium|discount/.test(t)) return need + "s";
  return need;
}
for (const c of withEx) {
  const e = ACAD.exercise(c.id);
  if (e.journal) continue;
  const need = needOv(c), ov = e.ov || "";
  for (const ch of need) ok(ov.indexOf(ch) >= 0, `${c.id} (${c.en.t}): Replay overlay "${ov}" includes "${ch}"`);
  if (!need) ok(ov === "", `${c.id} (${c.en.t}): no SMC overlay preset for a non-SMC lesson ("${ov}")`);
  const en = ACAD.exText("en", c.id);
  if (/FVG overlay/i.test(en)) ok(ov.indexOf("f") >= 0, `${c.id}: text turns on FVG → ov has f`);
  if (/Structure overlay/i.test(en)) ok(ov.indexOf("s") >= 0, `${c.id}: text turns on Structure → ov has s`);
  if (/Order Block overlay/i.test(en)) ok(ov.indexOf("o") >= 0, `${c.id}: text turns on Order Block → ov has o`);
  if (/all three overlays/i.test(en)) ok(ov === "sfo", `${c.id}: text turns on all three → ov sfo`);
  if (/Supply\/Demand overlay/i.test(en)) ok(ov.indexOf("d") >= 0, `${c.id}: text turns on Supply/Demand → ov has d`);
  if (/overlay/i.test(en) && /leave the overlay off/i.test(en)) ok(ov.indexOf("d") >= 0, `${c.id}: compare step uses the S&D overlay`);
  // indicators the chart really offers (no MACD / Bollinger to switch on)
  ok(!/turn on (the )?(macd|bollinger)/i.test(en), `${c.id}: does not ask to turn on an indicator the chart lacks`);
  const q = ACAD.replayQuery(e);
  ok(q.indexOf("ov=" + (ov || "none")) >= 0 && q.indexOf("ch=" + encodeURIComponent(c.id)) >= 0, `${c.id}: Replay link carries ov=${ov || "none"} (${q})`);
}

// 3) lesson 4.5: its own FVG exercise (the owner's wording), not the 4.4 liquidity one
const de45 = ACAD.exText("de", "4.5");
ok(de45 === "Schalte das FVG-Overlay ein. Suche eine starke Bewegung aus 1–3 großen Kerzen. Prüfe: Hat sie eine FVG hinterlassen? Notiere, ob der Preis in den nächsten 20 Kerzen in die Lücke zurückkam – ohne es richtig oder falsch zu nennen.", "4.5 de: exact exercise wording");
ok(ACAD.exText("de", "4.4") !== de45 && ACAD.exText("en", "4.4") !== ACAD.exText("en", "4.5"), "4.5 differs from 4.4");
ok(ACAD.exercise("4.5").ov === "f" && /ov=f&/.test(ACAD.replayQuery(ACAD.exercise("4.5"))), "4.5: Replay link ov=f");

// 4) v3.5.0: Supply & Demand stage – 7 lessons, each with an own exercise and the S&D overlay in the Replay link
for (let i = 1; i <= 7; i++) {
  const e = ACAD.exercise("5." + i);
  ok(e && e.own && e.ov.indexOf("d") >= 0 && /ov=[sfo]*d/.test(ACAD.replayQuery(e)), "5." + i + ": own exercise, Replay ov includes d");
}
ok(ACAD.exercise("5.6").ov.indexOf("f") >= 0 && ACAD.exercise("5.6").ov.indexOf("o") >= 0, "5.6 (S&D vs OB vs FVG): Replay shows FVG and OB too");
for (const lang of LANGS) ok(ACAD.ui(lang, "ovD") && ACAD.ui(lang, "ovD") !== "ovD", lang + ": overlay label for Supply/Demand");
// progress migration (old stage 5–7 → 6–8)
const mp = ACAD.migrateProgress({ completed: { "4.9": true, "5.1": true, "6.2": true, "7.4": true }, stageTests: { "5": { passed: true }, "7": { passed: false } } });
ok(mp.changed && mp.progress.cv === 2 && mp.progress.completed["6.1"] && mp.progress.completed["7.2"] && mp.progress.completed["8.4"] && mp.progress.completed["4.9"] && !mp.progress.completed["5.1"], "migrate: chapters 5–7 move to 6–8");
ok(mp.progress.stageTests["6"].passed === true && mp.progress.stageTests["8"].passed === false && !mp.progress.stageTests["5"], "migrate: stage tests 5–7 move to 6–8");
const mp2 = ACAD.migrateProgress(mp.progress);
ok(!mp2.changed && JSON.stringify(mp2.progress) === JSON.stringify(mp.progress), "migrate: runs once (cv 2 is kept)");
ok(!ACAD.migrateProgress({ completed: { "5.6": true, "5.1": true } }).progress.completed["6.1"], "migrate: data that already has S&D-only ids is not moved");
ok(ACAD.migrateLast({ ch: "7.3", at: "x" }).last.ch === "8.3" && ACAD.migrateLast({ ch: "5.3", cv: 2 }).last.ch === "5.3", "migrate: last lesson");

console.log(`academy exercises: ${pass} passed, ${failN} failed`);
process.exit(failN ? 1 : 0);
