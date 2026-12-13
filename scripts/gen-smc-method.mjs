#!/usr/bin/env node
/**
 * v3.7.0 "How Lotwise detects SMC": learn page /learn/smc/ (7 languages) and docs/smc_methodik.md (German),
 * both from scripts/smc-method-content.mjs. The English page is written to src/learn/smc/index.html; build.mjs renders
 * the other languages with smcMethodPages(). Parameters shown come from src/smc.js DEFAULTS.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { pageShell, localePrefix } from "./gen-knowledge.mjs";
import { LANGS, UI, CONCEPTS } from "./smc-method-content.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
const require = createRequire(import.meta.url);
const SMC = require(path.join(SRC, "smc.js"));
const SITE = "https://lotwise-app.github.io";

function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
const EXTRA_ANCHORS = { liq: ["swp"], eq: ["eqh", "eql"], live: ["confirmed"] };
const REPLAY_OV = { swing: "s", bos: "s", choch: "s", disp: "so", fvg: "f", ob: "so", brk: "sob", liq: "sl", eq: "sl", idm: "sfoi", pd: "sp", rt: "s", live: "sfo" };

function body(lang) {
  const toc = CONCEPTS.map(([id, , , , T]) => `<li><a href="#${id}">${esc(T[lang][0])}</a></li>`).join("");
  const secs = CONCEPTS.map(([id, label, lesson, params, T]) => {
    const [title, rule, conv] = T[lang];
    const extra = (EXTRA_ANCHORS[id] || []).map((a) => `<span id="${a}"></span>`).join("");
    const rows = params.map(([k, v]) => `<tr><td><code>${esc(k)}</code></td><td>${esc(v)}</td></tr>`).join("");
    const rp = `../../trade/?from=learn&amp;sym=BTC&amp;tf=1h&amp;ov=${REPLAY_OV[id] || "sfo"}&amp;mode=replay`;
    return `<section class="kn-sec smc-m" id="${id}">${extra}
<h2>${esc(title)}</h2>
<p><b>${esc(UI.rule[lang])}:</b> ${esc(rule)}</p>
<table class="kn-table"><caption>${esc(UI.params[lang])}</caption><tbody>${rows}</tbody></table>
<p class="kn-small"><b>${esc(UI.conv[lang])}:</b> ${esc(conv)}</p>
<p class="kn-small">${label !== "—" ? `<b>${esc(UI.chart[lang])}:</b> <code>${esc(label)}</code> · ` : ""}<a href="../${esc(lesson)}">${esc(UI.lesson[lang])} ${esc(lesson.split("#ch-")[1].replace("-", "."))} →</a> · <a href="${rp}">${esc(UI.practice[lang])}</a></p>
</section>`;
  }).join("\n");
  return `<article class="kn-art" data-smc-method="1">
<h1>${esc(UI.title[lang])}</h1>
<p class="kn-lead">${esc(UI.lead[lang])}</p>
<nav class="kn-toc" aria-label="${esc(UI.toc[lang])}"><b>${esc(UI.toc[lang])}</b><ol>${toc}</ol></nav>
${secs}
<p class="kn-small"><b>${esc(UI.lead[lang].split(". ").slice(-1)[0])}</b></p>
</article>`;
}

function render(lang) {
  return pageShell({ lang, enPath: "/learn/smc/", srcRel: "learn/smc/index.html", title: UI.title[lang] + " – Lotwise", desc: UI.desc[lang],
    body: body(lang), bodyAttrs: 'class="kn-page" data-page="smc-method"', scripts: [] });
}

export function smcMethodPages() {
  return [{ srcRel: "learn/smc/index.html", enPath: "/learn/smc/", render }];
}

/** German methodology document (docs/smc_methodik.md) from the same content. */
export function methodMarkdown() {
  const D = SMC.DEFAULTS;
  const lines = ["# SMC-Methodik – so erkennt Lotwise", "", "_Erzeugt von `scripts/gen-smc-method.mjs` aus `scripts/smc-method-content.mjs` – Inhalt dort ändern._", "",
    UI.lead.de, "", "Bibliothek: `src/smc.js` (Engine, inkrementell) auf Basis von `src/learn-math.js` (Swing-, BOS/CHoCH-, FVG- und ATR-Primitive). " +
    "Kurs-Abbildungen (`src/learn-figs.js`), Chart-Overlay (`src/chart-read.js`), „Warum?“-Panel und Replay nutzen dieselbe Engine; " +
    "Lexikon, Lektionen und diese Seite beschreiben dieselben Regeln – geprüft in `tests/smc_test.mjs` (Abschnitte I und L) und `tests/smc_method_test.mjs`.", "",
    "## Standardwerte (`LotwiseSMC.DEFAULTS`)", "", "| Parameter | Standard |", "|---|---|"];
  for (const [k, v] of Object.entries(D)) lines.push(`| \`${k}\` | ${v} |`);
  lines.push("");
  for (const [id, label, lesson, params, T] of CONCEPTS) {
    const [title, rule, conv] = T.de;
    lines.push(`## ${title}`, "", `**Regel:** ${rule}`, "", "| Parameter | Standard |", "|---|---|");
    for (const [k, v] of params) lines.push(`| \`${k}\` | ${v} |`);
    lines.push("", `**Andere Konventionen:** ${conv}`, "", `Im Chart: \`${label}\` · Lektion: \`/learn/${lesson}\` · Seite: \`/learn/smc/#${id}\``, "");
  }
  lines.push("## Hinweis", "", "Lernhilfe – Lesart eines Modells, kein Signal. Keine Kauf-/Verkaufsempfehlung, keine Trefferquoten.", "");
  return lines.join("\n");
}

function writeIfChanged(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) fs.writeFileSync(file, text);
}

function updateSitemap() {
  const file = path.join(SRC, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const lines = LANGS.map((l) => `  <url><loc>${SITE}/${localePrefix(l)}learn/smc/</loc><lastmod>2026-12-13</lastmod></url>`);
  const block = "  <!-- smc-method:start (generated by scripts/gen-smc-method.mjs) -->\n" + lines.join("\n") + "\n  <!-- smc-method:end -->\n";
  if (/<!-- smc-method:start[\s\S]*?smc-method:end -->\n/.test(xml)) xml = xml.replace(/  <!-- smc-method:start[\s\S]*?smc-method:end -->\n/, block);
  else xml = xml.replace("</urlset>", block + "</urlset>");
  writeIfChanged(file, xml);
}

export function generateSmcMethod() {
  writeIfChanged(path.join(SRC, "learn", "smc", "index.html"), render("en"));
  writeIfChanged(path.join(ROOT, "docs", "smc_methodik.md"), methodMarkdown());
  updateSitemap();
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) { generateSmcMethod(); console.log("smc method page + docs/smc_methodik.md written"); }
