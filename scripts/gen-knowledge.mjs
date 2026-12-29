#!/usr/bin/env node
/**
 * v3.3.0 knowledge centre: validates scripts/knowledge-content/*, computes every numeric example with
 * engine.js (src/knowledge-calc.js) and renders
 *   src/knowledge/index.html + src/knowledge/<slug>/index.html   (English source pages, committed)
 *   <lang>/knowledge/…                                            (locale pages, written by build.mjs)
 *   src/knowledge-terms.js                                        (term popovers, 7 languages)
 * and the knowledge parts of src/sitemap.xml and src/help-data.js.
 * Every locale page contains only its own language (no 7-language dictionary per page).
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { applyChrome, NAV_I18N } from "./chrome.mjs";
import { contactT } from "./gen-trust-pages.mjs";
import { LANGS } from "./knowledge-content/lib.mjs";
import { HUB, AREAS, LEVELS, SECTIONS, UI, WL, FIGL } from "./knowledge-content/ui.mjs";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
import { ORIGIN as SITE } from "./site-config.mjs";
const VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).version;   // one place: package.json
const SITEMAP_DATE = "2026-12-11";

globalThis.LearnMath = require("../src/learn-math.js");
const LearnFigs = require("../src/learn-figs.js");
const KC = require("../src/knowledge-calc.js");

const AREA_ORDER = ["basics", "risk", "costs", "sd"];
const SECTION_ORDER = ["def", "core", "types", "chart", "steps", "examples", "phases", "combine", "mistakes", "risks", "sources"];
const REQUIRED = ["def", "core", "examples", "mistakes", "risks", "sources"];
const LEVEL_ORDER = ["beginner", "intermediate", "expert"];
/** Phrases that must never appear (claims, promises, unprovable "facts"). Checked in every language, case-insensitive. */
export const FORBIDDEN = [
  "guaranteed", "guarantees profit", "risk-free profit", "sure profit", "can't lose", "cannot lose", "institutional orders are", "institutional orders sit",
  "proves institutional", "trade with the banks", "much higher win rate", "win rate of 9", "always works",
  "garantiert", "sicherer gewinn", "sichere rendite", "risikoloser gewinn", "institutionelle orders liegen", "mit den banken traden",
  "garantili", "kesin kazanç", "risksiz kazanç",
  "مضمون", "ربح مؤكد", "ربح مضمون",
  "garantizado", "garantizada", "ganancia segura", "beneficio seguro",
  "гарантирован", "гарантированн", "верная прибыль", "без риска прибыль",
  "garantido", "garantida", "lucro certo", "lucro garantido",
];

/* ───────────────────────── load + validate ───────────────────────── */

async function loadContent() {
  const dir = path.join(__dirname, "knowledge-content");
  const imp = async (n) => (await import(pathToFileURL(path.join(dir, n)).href));
  const lessons = [];
  for (const f of ["basics.mjs", "risk.mjs", "costs.mjs", "sd.mjs"]) lessons.push(...(await imp(f)).default);
  const quizzes = (await imp("quizzes.mjs")).default;
  const terms = (await imp("terms.mjs")).default;
  return { lessons, quizzes, terms };
}

function isL(o) {
  return o && typeof o === "object" && LANGS.every((l) => typeof o[l] === "string");
}
function placeholders(s) {
  return (String(s).match(/\{[a-zA-Z0-9_]+\}/g) || []).sort().join(",");
}

export function validate(model) {
  const errs = [];
  const seenTexts = [];
  const checkL = (o, where) => {
    if (!isL(o)) { errs.push(`${where}: not a 7-language string`); return; }
    const ph = placeholders(o.en);
    for (const l of LANGS) {
      const v = o[l];
      if (!v || !v.trim()) errs.push(`${where}: empty ${l}`);
      if (placeholders(v) !== ph) errs.push(`${where}: placeholders differ in ${l} (${placeholders(v)} vs ${ph})`);
      seenTexts.push([where + "." + l, v]);
    }
  };
  const slugs = new Set(model.lessons.map((x) => x.slug));
  if (slugs.size !== model.lessons.length) errs.push("duplicate lesson slug");
  for (const les of model.lessons) {
    const w = `lesson ${les.slug}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(les.slug)) errs.push(`${w}: bad slug`);
    if (!AREAS[les.area]) errs.push(`${w}: unknown area ${les.area}`);
    if (!LEVELS[les.level]) errs.push(`${w}: unknown level ${les.level}`);
    checkL(les.title, w + ".title");
    checkL(les.summary, w + ".summary");
    checkL(les.short, w + ".short");
    const keys = les.sections.map((s) => s.k);
    const need = les.area === "sd" ? SECTION_ORDER : REQUIRED;
    for (const k of need) if (!keys.includes(k)) errs.push(`${w}: missing section ${k}`);
    keys.forEach((k, i) => { if (!SECTION_ORDER.includes(k)) errs.push(`${w}: unknown section ${k}`); if (i && SECTION_ORDER.indexOf(k) <= SECTION_ORDER.indexOf(keys[i - 1])) errs.push(`${w}: section order ${k}`); });
    for (const sec of les.sections) {
      const ws = `${w}.${sec.k}`;
      if (sec.k === "sources") {
        if (!Array.isArray(sec.src) || !sec.src.length) errs.push(`${ws}: sources list empty`);
        (sec.src || []).forEach((s, i) => {
          if (!/^https:\/\/[^\s"<>]+$/.test(s.url || "")) errs.push(`${ws}[${i}]: bad url`);
          if (!s.label || (typeof s.label !== "string" && !isL(s.label))) errs.push(`${ws}[${i}]: label`);
          if (!s.org) errs.push(`${ws}[${i}]: org`);
        });
        continue;
      }
      if (!Array.isArray(sec.b) || !sec.b.length) { errs.push(`${ws}: no blocks`); continue; }
      sec.b.forEach((b, i) => {
        const wb = `${ws}[${i}]`;
        if (b.p) checkL(b.p, wb);
        else if (b.note) checkL(b.note, wb);
        else if (b.ul || b.ol) (b.ul || b.ol).forEach((x, j) => checkL(x, `${wb}.${j}`));
        else if (b.table) {
          b.table.head.forEach((x, j) => { if (typeof x !== "string") checkL(x, `${wb}.h${j}`); });
          b.table.rows.forEach((r, ri) => {
            if (r.length !== b.table.head.length) errs.push(`${wb}: row ${ri} has ${r.length} cells`);
            r.forEach((x, j) => { if (typeof x !== "string") checkL(x, `${wb}.r${ri}c${j}`); });
          });
        } else if (b.fig) {
          if (!LearnFigs.DATA[b.fig]) errs.push(`${wb}: unknown figure ${b.fig}`);
          checkL(b.cap, `${wb}.cap`);
        } else if (b.ex) {
          checkL(b.ex.t, `${wb}.t`);
          try { exampleValues(b.ex); } catch (e) { errs.push(`${wb}: ${e.message}`); }
        } else if (b.widget) {
          const r = KC.run(b.widget.fn, widgetArgs(b.widget));
          if (!r.ok) errs.push(`${wb}: widget ${b.widget.fn} fails with defaults (${r.error})`);
          else b.widget.outputs.forEach(([k, , lk]) => { if (!(k in r.out)) errs.push(`${wb}: widget output ${k} missing`); if (!WL[lk || "o_" + k]) errs.push(`${wb}: no label for ${k}`); });
          b.widget.inputs.forEach(([k]) => { if (!WL[k]) errs.push(`${wb}: no label for input ${k}`); });
        } else errs.push(`${wb}: unknown block`);
      });
    }
    (les.related || []).forEach((r) => { if (!slugs.has(r)) errs.push(`${w}: related ${r} missing`); });
    [].concat(les.practice || []).forEach((p, i) => {
      if (!p.ex || !p.sym || !p.tf) errs.push(`${w}: practice[${i}] needs ex/sym/tf`);
      if (p.note) checkL(p.note, `${w}.practice[${i}].note`);
    });
  }
  for (const area of AREA_ORDER) {
    const q = model.quizzes[area];
    if (!Array.isArray(q) || q.length < 5) { errs.push(`quiz ${area}: needs ≥ 5 questions`); continue; }
    if (q.filter((x) => x.fig).length < 2) errs.push(`quiz ${area}: needs ≥ 2 image questions`);
    q.forEach((x, i) => {
      checkL(x.q, `quiz ${area}[${i}].q`); checkL(x.x, `quiz ${area}[${i}].x`);
      if (!Array.isArray(x.a) || x.a.length < 3) errs.push(`quiz ${area}[${i}]: needs 3 answers`);
      (x.a || []).forEach((a, j) => checkL(a, `quiz ${area}[${i}].a${j}`));
      if (!(x.c >= 0 && x.c < (x.a || []).length)) errs.push(`quiz ${area}[${i}]: bad correct index`);
      if (x.fig && !LearnFigs.DATA[x.fig.name]) errs.push(`quiz ${area}[${i}]: unknown figure`);
    });
  }
  for (const [id, term] of Object.entries(model.terms)) {
    if (!slugs.has(term.slug)) errs.push(`term ${id}: lesson ${term.slug} missing`);
    checkL(term.t, `term ${id}.t`); checkL(term.d, `term ${id}.d`);
  }
  for (const [where, v] of seenTexts) {
    const low = v.toLowerCase();
    for (const bad of FORBIDDEN) if (low.includes(bad)) errs.push(`${where}: forbidden phrase "${bad}"`);
  }
  return errs;
}

/* ───────────────────────── numbers ───────────────────────── */

function widgetArgs(w) {
  const a = Object.assign({}, w.fixed || {});
  w.inputs.forEach(([k, v]) => { a[k] = v; });
  if (w.side) a.side = w.side;
  return a;
}

/** Computes an example and checks it against the expected strings written in the content. */
export function exampleValues(ex) {
  const r = KC.run(ex.fn, ex.args);
  if (!r.ok) throw new Error(`example ${ex.fn} failed: ${r.error}`);
  const vals = {};
  for (const [k, spec] of Object.entries(ex.out)) {
    const v = r.out[spec.from || k];
    if (v === undefined) throw new Error(`example ${ex.fn}: no output ${spec.from || k}`);
    const s = typeof v === "boolean" ? String(v) : v.toFixed(spec.d);
    if (s !== spec.v) throw new Error(`example ${ex.fn}.${k}: computed ${s}, content says ${spec.v}`);
    vals[k] = group(s);
  }
  for (const [k, v] of Object.entries(ex.args)) if (!(k in vals)) vals[k] = group(String(v));
  return vals;
}

/** 1234567.5 → 1,234,567.5 (thin grouping keeps numbers readable in every language). */
function group(s) {
  const m = /^(-?)(\d+)(\.\d+)?$/.exec(s);
  if (!m) return s;
  return m[1] + m[2].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (m[3] || "");
}

/* ───────────────────────── rendering helpers ───────────────────────── */

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const tx = (o, lang) => (typeof o === "string" ? o : o[lang]);
function fill(s, vars) {
  return String(s).replace(/\{([a-zA-Z0-9_]+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}
/** Escape, then allow **bold** and `code` (numbers / symbols stay LTR). */
function rich(s) {
  return esc(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, '<code dir="ltr">$1</code>');
}
export function localePrefix(lang) {
  return lang === "en" ? "" : lang + "/";
}
function htmlLang(lang) {
  return lang === "pt" ? "pt-BR" : lang;
}
const HREFLANG = [["en", "en"], ["de", "de"], ["tr", "tr"], ["ar", "ar"], ["es", "es"], ["ru", "ru"], ["pt-BR", "pt"], ["x-default", "en"]];
function headLinks(enPath) {
  return HREFLANG.map(([h, l]) => `<link rel="alternate" hreflang="${h}" href="${SITE}/${localePrefix(l)}${enPath.replace(/^\//, "")}">`).join("\n");
}

function figHtml(name, side, cap, lang, opts) {
  const labels = {};
  Object.keys(FIGL).forEach((k) => { labels[k] = FIGL[k][lang]; });
  const svg = LearnFigs.render(name, side || "long", Object.assign({ labels, aria: tx(cap, lang) }, opts || {}));
  return `<figure class="kn-fig" data-fig="${esc(name)}" data-side="${esc(side || "long")}">${svg}<figcaption>${rich(tx(cap, lang))}</figcaption></figure>`;
}

function fmtOut(v, d, lang) {
  if (typeof v === "boolean") return UI[v ? "yes" : "no"][lang];
  return group(KC.fmt(v, d));
}

function widgetHtml(w, lang, id) {
  const args = widgetArgs(w);
  const r = KC.run(w.fn, args);
  let h = `<form class="kn-widget" data-widget="${esc(w.fn)}" id="${id}" novalidate><h3>${esc(UI.widget[lang])}</h3>`;
  if (w.fixed) h += `<input type="hidden" data-fixed="${esc(JSON.stringify(w.fixed))}">`;
  h += '<div class="kn-wgrid">';
  if (w.sides) {
    h += `<label><span>${esc(WL.side[lang])}</span><select data-k="side"><option value="LONG"${w.side !== "SHORT" ? " selected" : ""}>${esc(WL.long[lang])}</option><option value="SHORT"${w.side === "SHORT" ? " selected" : ""}>${esc(WL.short[lang])}</option></select></label>`;
  }
  w.inputs.forEach(([k, v]) => {
    h += `<label><span>${esc(WL[k][lang])}</span><input type="text" inputmode="decimal" dir="ltr" autocomplete="off" data-k="${k}" value="${esc(v)}"></label>`;
  });
  h += '</div><dl class="kn-wout" aria-live="polite">';
  w.outputs.forEach(([k, d, lk]) => {
    const label = WL[lk || "o_" + k][lang];
    h += `<div><dt>${esc(label)}</dt><dd dir="ltr" data-o="${k}" data-d="${d}">${esc(fmtOut(r.out[k], d, lang))}</dd></div>`;
  });
  h += `</dl><p class="kn-werr" data-err hidden>${esc(UI.invalid[lang])}</p><p class="kn-small">${esc(UI.widgetNote[lang])}</p></form>`;
  return h;
}

function blockHtml(b, lang, ctx) {
  if (b.p) return `<p>${rich(b.p[lang])}</p>`;
  if (b.note) return `<p class="kn-note">${rich(b.note[lang])}</p>`;
  if (b.ul) return `<ul>${b.ul.map((x) => `<li>${rich(x[lang])}</li>`).join("")}</ul>`;
  if (b.ol) return `<ol>${b.ol.map((x) => `<li>${rich(x[lang])}</li>`).join("")}</ol>`;
  if (b.table) {
    return `<div class="kn-tbl"><table><thead><tr>${b.table.head.map((x) => `<th scope="col">${rich(tx(x, lang))}</th>`).join("")}</tr></thead><tbody>` +
      b.table.rows.map((r) => `<tr>${r.map((x, i) => (i === 0 ? `<th scope="row">${rich(tx(x, lang))}</th>` : `<td data-h="${esc(tx(b.table.head[i], lang).replace(/\*\*|`/g, ""))}">${rich(tx(x, lang))}</td>`)).join("")}</tr>`).join("") +
      "</tbody></table></div>";
  }
  if (b.fig) return figHtml(b.fig, b.side, b.cap, lang);
  if (b.ex) {
    const vals = exampleValues(b.ex);
    return `<div class="kn-ex"><strong>${esc(UI.example[lang])}</strong><p>${rich(fill(b.ex.t[lang], vals))}</p></div>`;
  }
  if (b.widget) { ctx.w += 1; return widgetHtml(b.widget, lang, `kw-${ctx.slug}-${ctx.w}`); }
  throw new Error("unknown block");
}

function sourcesHtml(sec, lang) {
  return `<ul class="kn-src">${sec.src.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(tx(s.label, lang))}</a> <span>(${esc(s.org)})</span></li>`).join("")}</ul>` +
    `<p class="kn-small">${esc(UI.sourcesNote[lang])}</p>`;
}

function practiceHref(p) {
  const q = ["from=learn", "kn=1", "ex=" + encodeURIComponent(p.ex), "sym=" + encodeURIComponent(p.sym), "tf=" + encodeURIComponent(p.tf), "mode=replay"];
  if (p.ov != null) q.push("ov=" + encodeURIComponent(p.ov || "none"));
  if (p.sdx) q.push("sdx=1");
  return "../../trade/?" + q.join("&amp;");
}

let CHROME = null;
function chromeT() {
  if (!CHROME) CHROME = contactT();
  return CHROME;
}

export function pageShell({ lang, enPath, srcRel, title, desc, body, bodyAttrs, scripts, head = "", ogType = "article" }) {
  const L = NAV_I18N[lang];
  const C = chromeT()[lang] || chromeT().en;
  const url = SITE + "/" + localePrefix(lang) + enPath.replace(/^\//, "");
  const depth = srcRel.split("/").length - 1;
  const up = "../".repeat(depth);
  const footer = `<footer>
  <div class="wrap">
    <div>Lotwise v${VERSION} · <a href="${up}calculator/">${esc(L.calc)}</a> · <a href="${up}trade/">${esc(C.navTrade || L.trade)}</a> · <a href="${up}journal/">${esc(L.journal)}</a> · <a href="${up}learn/">${esc(L.learn)}</a> · <a href="${up}markets/">${esc(L.markets)}</a> · <a href="${up}news/">${esc(L.news)}</a> · <a href="${up}pro/">${esc(L.pro)}</a> · <!--LW_BROKERS--><a href="${up}teacher/">${esc(L.teacher)}</a> · <a href="${up}kontakt/">${esc(L.contact)}</a> · <a href="${up}datenschutz/">${esc(L.privacy)}</a> · <a href="https://github.com/Lotwise-app/lotwise-app.github.io">GitHub</a> · <a href="https://github.com/Lotwise-app/lotwise-app.github.io/issues">${esc(C.bug)}</a> · <a href="https://github.com/Lotwise-app/lotwise-app.github.io/issues/new?template=translation.yml">${esc(C.reportTranslation)}</a></div>
  </div>
</footer>`;
  const html = `<!DOCTYPE html>
<html lang="${htmlLang(lang)}" dir="${lang === "ar" ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<script>if(location.pathname.indexOf("/src/")===0){try{window.stop()}catch(e){}location.replace("/")}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${ogType}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/img/lotwise.png">
<link rel="canonical" href="${url}">
${headLinks(enPath)}
${head}<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#101412">
<link rel="icon" type="image/svg+xml" href="/img/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/img/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/img/icon-192.png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="stylesheet" href="/lotwise-fonts.css">
<link rel="stylesheet" href="/lotwise-rtl.css">
<link rel="stylesheet" href="/lotwise-chrome.css">
<link rel="stylesheet" href="/lotwise-theme.css">
<link rel="stylesheet" href="/knowledge/knowledge.css">
</head>
<body ${bodyAttrs}>
<!-- Generated by scripts/gen-knowledge.mjs from scripts/knowledge-content/ – edit the content modules, not this file -->
<header>
  <div class="wrap lw-hwrap"><!--LW_HEADER--></div>
</header>
<main class="wrap kn-main">
${body}
</main>
${footer}
${scripts.map((s) => `<script src="${s}"></script>`).join("\n")}
<script src="/lotwise-lang.js"></script>
<script src="/lotwise-currency.js"></script>
<script src="/migrate.js"></script>
<script src="/lotwise-pwa.js"></script>
<script src="/lotwise-native.js"></script>
<script src="/lotwise-config.js"></script>
<script src="/help-data.js"></script>
<script src="/lotwise-chat.js"></script>
<script src="/lotwise-help.js"></script>
<script src="/lotwise-guide-i18n.js"></script>
<script src="/lotwise-guide-core.js"></script>
<script src="/search-data.js"></script>
<script src="/lotwise-guide.js"></script>
<script src="/lotwise-nav.js"></script>
</body>
</html>
`;
  return applyChrome(html, { key: "knowledge", srcRel, enPath, lang });
}

const RUNTIME = ["/engine.js", "/knowledge-calc.js", "/knowledge-app.js"];

function chips(les, lang) {
  return `<span class="kn-chip kn-lv-${les.level}">${esc(LEVELS[les.level][lang])}</span><span class="kn-chip">${esc(AREAS[les.area].t[lang])}</span>`;
}

function quizHtml(area, list, lang) {
  let h = `<section class="kn-quiz card" id="quiz-${area}" data-quiz="${area}" aria-labelledby="quiz-${area}-h"><h3 id="quiz-${area}-h">${esc(fill(UI.quizOf[lang], { area: AREAS[area].t[lang] }))}</h3><p class="kn-small" data-best hidden></p><ol class="kn-qlist">`;
  list.forEach((q, i) => {
    const name = `q-${area}-${i}`;
    h += `<li class="kn-q" data-c="${q.c}"><fieldset><legend>${rich(q.q[lang])}</legend>`;
    if (q.fig) h += figHtml(q.fig.name, q.fig.side, q.fig.cap || q.q, lang, { bare: !!q.fig.bare });
    q.a.forEach((a, j) => { h += `<label class="kn-opt"><input type="radio" name="${name}" value="${j}"> <span>${rich(a[lang])}</span></label>`; });
    h += `<p class="kn-qx" hidden><span data-verdict></span> ${rich(q.x[lang])}</p></fieldset></li>`;
  });
  h += `</ol><div class="kn-actions"><button type="button" class="btn primary" data-check>${esc(UI.check[lang])}</button><p class="kn-score" data-score aria-live="polite"></p></div></section>`;
  return h;
}

function uiJson(lang) {
  const keys = ["done", "markDone", "score", "best", "correct", "wrong", "pick", "invalid", "progress", "yes", "no"];
  const o = {};
  keys.forEach((k) => { o[k] = (UI[k] || HUB[k])[lang]; });
  return esc(JSON.stringify(o));
}

export function renderLesson(model, les, lang) {
  const enPath = `/knowledge/${les.slug}/`;
  const ctx = { slug: les.slug, w: 0 };
  const present = les.sections.map((s) => s.k);
  let body = `<p class="kn-crumb"><a href="../">${esc(UI.back[lang])}</a></p>
<article class="kn-lesson" data-slug="${les.slug}" data-area="${les.area}" data-level="${les.level}">
<header class="kn-head"><div class="kn-chips">${chips(les, lang)}<span class="kn-status" data-status></span></div>
<h1>${esc(les.title[lang])}</h1>
<p class="kn-lead">${rich(les.summary[lang])}</p></header>`;
  if (les.area === "sd" || les.area === "risk") body += `<p class="kn-disc" role="note">${esc(HUB.disclaimer[lang])}</p>`;
  body += `<nav class="kn-toc" aria-label="${esc(UI.toc[lang])}"><strong>${esc(UI.toc[lang])}</strong>${present.map((k) => `<a href="#${k}">${esc(SECTIONS[k][lang])}</a>`).join("")}</nav>`;
  les.sections.forEach((sec, i) => {
    body += `\n<section class="kn-sec card" id="${sec.k}" aria-labelledby="${sec.k}-h"><h2 id="${sec.k}-h"><span class="kn-n">${i + 1}</span>${esc(SECTIONS[sec.k][lang])}</h2>`;
    body += sec.k === "sources" ? sourcesHtml(sec, lang) : sec.b.map((b) => blockHtml(b, lang, ctx)).join("\n");
    body += "</section>";
  });
  const practice = [].concat(les.practice || []);
  if (practice.length) {
    body += `\n<section class="kn-practice card" id="practice" aria-labelledby="practice-h"><h2 id="practice-h">${esc(UI.practiceTitle[lang])}</h2>`;
    practice.forEach((p) => {
      body += `<div class="kn-pitem">` + (p.note ? `<p>${rich(p.note[lang])}</p>` : "") +
        `<p class="kn-small">${esc(fill(UI.preset[lang], { sym: p.label || p.sym, tf: p.tf }))}</p>` +
        `<a class="btn primary" data-practice href="${practiceHref(p)}">${esc(UI.practice[lang])}</a></div>`;
    });
    body += "</section>";
  }
  if (les.learnStage) {
    // v3.5.0: link to the matching stage of the beginner course (the stage links back here)
    const ls = les.learnStage;
    body += `\n<section class="kn-practice card" id="learn-stage" aria-labelledby="learn-stage-h"><h2 id="learn-stage-h">${esc(UI.learnStageTitle[lang])}</h2>` +
      `<p>${esc(fill(UI.learnStageText[lang], { n: ls.n, t: ls.t[lang] }))}</p>` +
      `<a class="btn" data-learn-stage="${ls.n}" href="../../learn/${ls.n}/">${esc(fill(UI.learnStageGo[lang], { n: ls.n }))}</a></section>`;
  }
  body += `\n<div class="kn-actions kn-end"><button type="button" class="btn" data-done="${les.slug}">${esc(UI.markDone[lang])}</button>` +
    `<a class="btn" href="../#quiz-${les.area}">${esc(fill(UI.quizLink[lang], { area: AREAS[les.area].t[lang] }))}</a></div>`;
  if (les.related && les.related.length) {
    const by = Object.fromEntries(model.lessons.map((x) => [x.slug, x]));
    body += `\n<nav class="kn-related" aria-labelledby="rel-h"><h2 id="rel-h">${esc(UI.related[lang])}</h2><ul>` +
      les.related.map((r) => `<li><a href="../${r}/">${esc(by[r].title[lang])}</a></li>`).join("") + "</ul></nav>";
  }
  body += `\n<p class="kn-disc kn-small">${esc(HUB.disclaimer[lang])}</p></article>`;
  return pageShell({
    lang, enPath, srcRel: `knowledge/${les.slug}/index.html`,
    title: `${les.title[lang]} – Lotwise ${HUB.title[lang]}`, desc: les.summary[lang].replace(/\*\*|`/g, ""),
    body, bodyAttrs: `data-page="knowledge-lesson" data-kn-ui="${uiJson(lang)}"`, scripts: RUNTIME,
  });
}

export function renderHub(model, lang) {
  const total = model.lessons.length;
  let body = `<header class="kn-head"><h1>${esc(HUB.title[lang])}</h1><p class="kn-lead">${esc(HUB.lead[lang])}</p></header>
<p class="kn-disc" role="note">${esc(HUB.disclaimer[lang])}</p>
<div class="kn-progress card"><p id="knProgress" data-total="${total}">${esc(fill(HUB.progress[lang], { x: 0, y: total }))}</p><div class="kn-bar"><span id="knProgressBar"></span></div></div>
<div class="kn-filter" role="group" aria-label="${esc(HUB.filter[lang])}"><span>${esc(HUB.filter[lang])}:</span>` +
    `<button type="button" class="kn-fbtn" data-filter="all" aria-pressed="true">${esc(HUB.all[lang])}</button>` +
    LEVEL_ORDER.map((lv) => `<button type="button" class="kn-fbtn" data-filter="${lv}" aria-pressed="false">${esc(LEVELS[lv][lang])}</button>`).join("") + "</div>";
  for (const area of AREA_ORDER) {
    const list = model.lessons.filter((x) => x.area === area);
    body += `\n<section class="kn-area" id="area-${area}" aria-labelledby="area-${area}-h"><h2 id="area-${area}-h">${esc(AREAS[area].t[lang])} <small>${list.length} ${esc(HUB.lessons[lang])}</small></h2><p class="kn-small">${esc(AREAS[area].d[lang])}</p><ul class="kn-cards">`;
    list.forEach((les) => {
      body += `<li class="kn-card" data-level="${les.level}" data-slug="${les.slug}"><a href="${les.slug}/"><span class="kn-chips">${chips(les, lang)}<span class="kn-status" data-status></span></span><strong>${esc(les.title[lang])}</strong><span class="kn-cdesc">${rich(les.summary[lang])}</span></a></li>`;
    });
    body += "</ul></section>";
  }
  body += `\n<section class="kn-quizzes" id="quizzes" aria-labelledby="quizzes-h"><h2 id="quizzes-h">${esc(HUB.quizzes[lang])}</h2><p class="kn-small">${esc(HUB.quizzesLead[lang])}</p>`;
  for (const area of AREA_ORDER) body += quizHtml(area, model.quizzes[area], lang);
  body += `</section>\n<p class="kn-actions"><a class="btn" href="../learn/">${esc(HUB.learnLink[lang])}</a></p>`;
  return pageShell({
    lang, enPath: "/knowledge/", srcRel: "knowledge/index.html", title: HUB.metaTitle[lang], desc: HUB.metaDesc[lang],
    body, bodyAttrs: `data-page="knowledge-hub" data-kn-ui="${uiJson(lang)}"`, scripts: RUNTIME,
  });
}

/* ───────────────────────── outputs ───────────────────────── */

export async function loadModel() {
  const model = await loadContent();
  const errs = validate(model);
  if (errs.length) throw new Error("knowledge content invalid:\n  " + errs.slice(0, 60).join("\n  ") + (errs.length > 60 ? `\n  … ${errs.length - 60} more` : ""));
  return model;
}

/** All knowledge pages: [{ srcRel, enPath, render(lang) }]. */
export function knowledgePages(model) {
  return [{ srcRel: "knowledge/index.html", enPath: "/knowledge/", render: (l) => renderHub(model, l) }]
    .concat(model.lessons.map((les) => ({ srcRel: `knowledge/${les.slug}/index.html`, enPath: `/knowledge/${les.slug}/`, render: (l) => renderLesson(model, les, l) })));
}

function writeIfChanged(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) fs.writeFileSync(file, text);
}

function termsJs(model) {
  const data = { v: VERSION, terms: {}, lessons: {}, ui: {} };
  for (const [id, t] of Object.entries(model.terms)) data.terms[id] = { slug: t.slug, t: t.t, d: t.d };
  for (const les of model.lessons) data.lessons[les.slug] = { t: les.title, area: les.area, level: les.level };
  ["fullLesson", "terms", "close", "explain"].forEach((k) => { data.ui[k] = UI[k]; });
  data.ui.hub = HUB.title;
  return "/* Generated by scripts/gen-knowledge.mjs – do not edit */\nvar LOTWISE_KNOWLEDGE = " + JSON.stringify(data) + ";\n" +
    'if (typeof module !== "undefined" && module.exports) module.exports = LOTWISE_KNOWLEDGE;\n';
}

function updateSitemap(model) {
  const file = path.join(SRC, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const paths = ["knowledge/"].concat(model.lessons.map((x) => `knowledge/${x.slug}/`));
  const lines = [];
  for (const p of paths) for (const l of LANGS) lines.push(`  <url><loc>${SITE}/${localePrefix(l)}${p}</loc><lastmod>${SITEMAP_DATE}</lastmod></url>`);
  const block = "  <!-- knowledge:start (generated by scripts/gen-knowledge.mjs) -->\n" + lines.join("\n") + "\n  <!-- knowledge:end -->\n";
  if (/<!-- knowledge:start[\s\S]*?knowledge:end -->\n/.test(xml)) xml = xml.replace(/  <!-- knowledge:start[\s\S]*?knowledge:end -->\n/, block);
  else xml = xml.replace("</urlset>", block + "</urlset>");
  writeIfChanged(file, xml);
}

function updateHelp(model) {
  const file = path.join(SRC, "help-data.js");
  const ctx = {};
  const vm = require("node:vm");
  vm.runInNewContext(fs.readFileSync(file, "utf8"), ctx);
  const data = ctx.LOTWISE_HELP_DATA.filter((e) => !/^kn-/.test(e.id));
  const stop = /^(the|and|for|with|what|is|a|an|of|to|in|der|die|das|und|was|ist|ein|eine|bir|ve|ne|el|la|los|las|que|de|и|в|что|o|os|as|um|uma|e)$/i;
  for (const les of model.lessons) {
    const q = {}, a = {}, kw = {}, label = {};
    for (const l of LANGS) {
      q[l] = les.title[l];
      a[l] = les.short[l];
      const words = (les.title[l] + " " + (les.keywords ? les.keywords[l] || "" : "")).toLowerCase().replace(/[()&,.:;/–—-]+/g, " ").split(/\s+/).filter((w) => w.length > 1 && !stop.test(w));
      kw[l] = Array.from(new Set(words)).slice(0, 12);
      label[l] = fill(UI.fullLesson[l], {});
    }
    data.push({ id: "kn-" + les.slug, weight: 0.35, q, a, keywords: kw, link: { path: `/knowledge/${les.slug}/`, label }, related: (les.related || []).slice(0, 3).map((r) => "kn-" + r) });
  }
  const out = "/**\n * Offline help knowledge base (EN/DE/TR/AR/ES/RU/PT). No network, no AI.\n" +
    " * Each entry: id, q/a per language, keywords, link href+label, related ids.\n */\n" +
    "var LOTWISE_HELP_DATA = " + JSON.stringify(data, null, 2) + ";\n";
  writeIfChanged(file, out);
}

/** Called by build.mjs before src/ is built. */
export async function generateKnowledge() {
  const model = await loadModel();
  for (const pg of knowledgePages(model)) writeIfChanged(path.join(SRC, pg.srcRel), pg.render("en"));
  writeIfChanged(path.join(SRC, "knowledge-terms.js"), termsJs(model));
  updateSitemap(model);
  updateHelp(model);
  return model;
}

/** Search entries for scripts/gen-search-index.mjs. */
export function searchEntries(model) {
  return model.lessons.map((les) => ({ slug: les.slug, area: les.area, level: les.level, t: les.title, d: les.summary, k: les.keywords || null }));
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  generateKnowledge().then((m) => console.log(`knowledge: ${m.lessons.length} lessons, ${Object.keys(m.terms).length} terms`)).catch((e) => { console.error(e.message); process.exit(1); });
}
