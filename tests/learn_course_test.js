/* Learn course data: every chapter, quiz, stage test and lexicon entry exists in all
 * 7 languages (no silent English fallback), stage tests have their own 8–10 questions
 * with ≥3 image questions, all image questions render, and German avoids Denglisch. */
const path = require("path");
const root = path.resolve(process.argv[2] || path.join(__dirname, ".."));
globalThis.LearnMath = require(path.join(root, "learn-math.js"));
globalThis.LearnFigs = require(path.join(root, "learn-figs.js"));
const QF = require(path.join(root, "learn-quiz-figs.js"));
// v4.0.0: stage 10 test pictures come from the pattern library (real candles, same detectors)
globalThis.LotwiseChartPatterns = require(path.join(root, "chart-patterns.js"));
globalThis.LotwiseCandles = require(path.join(root, "candle-patterns.js"));
globalThis.LotwiseCandleRules = require(path.join(root, "candle-rules-i18n.js"));
globalThis.LotwisePatI18n = require(path.join(root, "pattern-i18n.js"));
globalThis.LotwisePatLibI18n = require(path.join(root, "learn", "pattern-lib-i18n.js"));
globalThis.LotwisePatLib = require(path.join(root, "learn", "pattern-lib-data.js"));
const PL = require(path.join(root, "learn", "pattern-lib.js"));
const C = require(path.join(root, "learn", "course-data.js"));
const LF = globalThis.LearnFigs;

const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
let passed = 0, failed = 0;
function ok(c, m) { if (c) passed++; else { failed++; console.error("FAIL:", m); } }

function allLangs(map, where, opts) {
  LANGS.forEach(l => ok(map && typeof map[l] === "string" && map[l].trim().length > 0, where + " has " + l));
  if (opts && opts.translated) {
    // Long texts must not be the English text copied into other languages
    ["de", "tr", "ar", "es", "ru", "pt"].forEach(l => ok(map[l] !== map.en, where + " is translated for " + l));
  }
}

// Stages and chapters
ok(C.version === "1.8.1", "course version 1.8.1");
const s10 = C.stages.find(s => s.n === 10 || s.id === 10) || C.stages[9];
ok(s10 && s10.chapters.length === 28 && s10.chapters[27] === "10.28", "stage 10 has 10.1–10.28 (v4.2.0: one lesson per chart and important candle pattern)");
ok(C.stages.length === 10, "10 stages (v3.5.0: Supply & Demand is stage 5; v3.9.0: Order flow & volume is stage 9; v4.0.0: chart & candle patterns is stage 10)");
const s9 = C.stages.find(s => s.n === 9);
ok(s9 && s9.title.de === "Order Flow & Volumen" && s9.chapters.join(",") === "9.1,9.2,9.3,9.4,9.5,9.6,9.7,9.8,9.9,9.10,9.11,9.12", "stage 9 = Order flow & volume, 9.1–9.12 (v4.2.0: 8 more lessons)");
s9.chapters.forEach(id => ok(C.chapters[id] && /^of9/.test(C.chapters[id].fig), id + ": own order-flow figure"));
const s5 = C.stages.find(s => s.n === 5);
ok(s5 && s5.title.en === "Supply & Demand" && s5.chapters.join(",") === "5.1,5.2,5.3,5.4,5.5,5.6,5.7", "stage 5 = Supply & Demand, 5.1–5.7");
const s7 = C.stages.find(s => s.n === 7);
ok(s7 && s7.chapters.length === 7 && s7.chapters[6] === "7.7", "stage 7 (risk, plan & psychology) has 7.1–7.7");
ok(C.stages.map(s => s.n).join(",") === "1,2,3,4,5,6,7,8,9,10", "stages numbered 1–10");
["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7"].forEach(id => ok(C.chapters[id] && /^sd5/.test(C.chapters[id].fig), id + ": S&D figure from candle data"));
let total = 0;
C.stages.forEach(st => {
  allLangs(st.title, "stage " + st.n + " title");
  allLangs(st.lead, "stage " + st.n + " lead");
  st.chapters.forEach(id => {
    total++;
    const ch = C.chapters[id];
    ok(!!ch, "chapter " + id + " exists");
    if (!ch) return;
    ["title", "lead", "body", "takeaway", "mistake", "longLbl", "shortLbl"].forEach(k =>
      allLangs(ch[k], id + " " + k, { translated: k === "body" || k === "lead" || k === "takeaway" }));
    ok(ch.quiz.length >= 2, id + " has ≥2 quiz questions");
    ch.quiz.forEach((q, i) => {
      allLangs(q.q, id + " q" + i, { translated: true });
      allLangs(q.x, id + " q" + i + " explanation");
      ok(q.a.length === 3, id + " q" + i + " has 3 answers");
      q.a.forEach((a, j) => allLangs(a, id + " q" + i + " a" + j));
      ok(q.c >= 0 && q.c < 3, id + " q" + i + " valid correct index");
    });
  });
});
ok(total === Object.keys(C.chapters).length && total === 92, "92 chapters in total – v3.7.0 adds 4.7b Breaker Block, v3.9.0 adds 9.1–9.4, v4.0.0 adds 10.1–10.6, v4.2.0 adds 9.5–9.12 and 10.7–10.28 (got " + total + ")");

// Stage tests: own questions, 8–10, ≥3 image questions, figures render
const chapterQs = new Set();
Object.values(C.chapters).forEach(ch => ch.quiz.forEach(q => chapterQs.add(q.q.en)));
C.stages.forEach(st => {
  const t = C.stageTests[st.n] || [];
  ok(t.length >= 8 && t.length <= 10, "stage " + st.n + " test has 8–10 questions");
  ok(t.filter(q => q.fig).length >= 3, "stage " + st.n + " test has ≥3 image questions");
  const counts = [0, 0, 0];
  t.forEach((q, i) => {
    const w = "stage " + st.n + " test q" + i;
    ok(!chapterQs.has(q.q.en), w + " is not a copy of a chapter quiz question");
    allLangs(q.q, w, { translated: true });
    allLangs(q.x, w + " explanation");
    q.a.forEach((a, j) => allLangs(a, w + " a" + j));
    ok(q.c >= 0 && q.c < 3, w + " valid correct index");
    counts[q.c]++;
    if (q.fig) {
      LANGS.forEach(l => {
        const svg = q.fig.fig === "patlib" ? (PL.figure(q.fig.kind, q.fig.id, q.fig.side || "long", { lang: l, bare: true }) || {}).svg : QF[q.fig.fig] ? QF[q.fig.fig](q.fig, l) : LF.render(q.fig.fig, q.fig.side || "long", { bare: true, letters: q.fig.letters });
        ok(typeof svg === "string" && svg.indexOf("<svg") === 0 && /<(path|rect|line|text)/.test(svg.slice(200)), w + " figure renders (" + l + ")");
        ok(!/NaN|undefined/.test(svg || ""), w + " figure has no NaN/undefined (" + l + ")");
      });
    }
  });
  ok(Math.max.apply(null, counts) <= Math.ceil(t.length * 0.6), "stage " + st.n + " correct answers are not all in one position");
});

// No joke distractors
const JOKE = /Sprachpaket|language pack|Gold bars|Goldbarren|only on Fridays|nur freitags|Tweeted|Getweetet/i;
function scan(fn) {
  Object.values(C.chapters).forEach(ch => ch.quiz.forEach(q => q.a.forEach(a => fn(a.en, ch.id))));
  Object.keys(C.stageTests).forEach(n => C.stageTests[n].forEach(q => q.a.forEach(a => fn(a.en, "test " + n))));
}
scan((txt, where) => ok(!JOKE.test(txt), where + " answer is not a joke answer: " + txt));

// German: no Denglisch phrases that were reported
const DENGLISCH = /Close jenseits|Trendidee|Stops clustern|Practice-Flow|\bDein Score\b|als erledigt"|\bSizen\b|\bgesized\b/;
function deTexts() {
  const out = [];
  Object.values(C.chapters).forEach(ch => {
    ["title", "lead", "body", "takeaway", "mistake", "longLbl", "shortLbl"].forEach(k => out.push([ch.id + " " + k, ch[k].de]));
    ch.quiz.forEach((q, i) => { out.push([ch.id + " q" + i, q.q.de]); out.push([ch.id + " x" + i, q.x.de]); q.a.forEach(a => out.push([ch.id + " a", a.de])); });
  });
  Object.keys(C.stageTests).forEach(n => C.stageTests[n].forEach((q, i) => { out.push(["test " + n + " q" + i, q.q.de]); q.a.forEach(a => out.push(["test " + n + " a", a.de])); }));
  C.lexicon.forEach(e => out.push(["lexicon " + e.term, e.def.de]));
  Object.keys(C.ui.de).forEach(k => out.push(["ui " + k, C.ui.de[k]]));
  return out;
}
deTexts().forEach(([w, t]) => ok(!DENGLISCH.test(t), "German without Denglisch: " + w + " → " + t));

// No signal / profit-promise language
const PROMISE = /guaranteed profit|sicherer Gewinn|garantierter Gewinn|buy now|jetzt kaufen/i;
Object.values(C.chapters).forEach(ch => LANGS.forEach(l => ok(!PROMISE.test(ch.body[l]), ch.id + " body has no promise (" + l + ")")));

// Lexicon
ok(C.lexicon.length >= 29, "lexicon has ≥29 terms");
C.lexicon.forEach(e => allLangs(e.def, "lexicon " + e.term, { translated: true }));
const ind = C.lexicon.find(e => e.term === "Inducement");
ok(ind && /kleine Liquidität vor der eigentlichen Zone, die zuerst geholt wird/i.test(ind.def.de), "Inducement definition (de)");

// Chapter figures for non-candle chapters render
["rr", "size", "rsi", "sessions", "events", "btcCorr", "scams", "api", "book", "margin"].forEach(fig => {
  ["long", "short"].forEach(side => {
    const svg = QF.chapterFig(fig, side, "de");
    ok(typeof svg === "string" && svg.indexOf("<svg") === 0 && !/NaN/.test(svg), "chapter figure " + fig + "/" + side + " renders");
  });
});

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
