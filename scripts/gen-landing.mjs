/**
 * v3.8.0 SEO landing pages (/tools/<slug>/ in 7 languages) from scripts/landing-content.mjs.
 * Example numbers come from src/engine.js (the same engine as the calculator), formatted per locale.
 * Each page: title/description per language, canonical + hreflang (via pageShell), JSON-LD WebApplication +
 * FAQPage + BreadcrumbList, a link to the tool, FAQ, links to the other landing pages. Sitemap block generated.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { pageShell, localePrefix } from "./gen-knowledge.mjs";
import { LANGS } from "./knowledge-content/lib.mjs";
import { ORIGIN as SITE } from "./site-config.mjs";
import { PAGES, UI, EXAMPLES } from "./landing-content.mjs";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(__dirname, "..", "src");
const ENG = require("../src/engine.js");
const SITEMAP_DATE = "2026-12-13";

function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function nf(lang, max, min = 0) { return new Intl.NumberFormat(lang === "pt" ? "pt-BR" : lang, { maximumFractionDigits: max, minimumFractionDigits: min }); }
function n(lang, v, max, min) { return nf(lang, max, min).format(Number(v)); }

/** Example outputs (raw strings from the engine) – exported for the unit test. */
export function exampleValues(slug) {
  const ex = EXAMPLES[slug];
  if (ex.kind === "ps") {
    const r = ENG.positionSize({ side: ex.side, equity: ex.equity, riskPercent: ex.riskPercent, entry: ex.entry, stop: ex.stop });
    const dist = ENG.D(ex.entry).sub(ENG.D(ex.stop)).abs();
    return { entry: ex.entry, stop: ex.stop, riskCash: r.riskBudget.toFixed(2), dist: dist.toFixed(2), qty: r.quantity.toFixed(6), notional: r.notional.toFixed(2) };
  }
  if (ex.kind === "rr") {
    const rr = ENG.riskReward({ side: ex.side, entry: ex.entry, stop: ex.stop, takeProfit: ex.tp });
    const E = ENG.D(ex.entry), S = ENG.D(ex.stop), T = ENG.D(ex.tp);
    const riskPU = E.sub(S).abs(), rewardPU = T.sub(E).abs();
    return { entry: ex.entry, stop: ex.stop, tp: ex.tp, risk: ex.risk, riskPU: riskPU.toFixed(2), rewardPU: rewardPU.toFixed(2), crv: rr.grossRR.toFixed(2), gain: ENG.D(ex.risk).mul(rr.grossRR).toFixed(2) };
  }
  const total = ex.wins + ex.losses;
  const sum = ENG.D(ex.winR).mul(ex.wins).sub(ENG.D(ex.lossR).mul(ex.losses));
  return { winR: ex.winR, lossR: ex.lossR, winRate: ENG.D(ex.wins).mul(100).div(total).toFixed(0), sumR: sum.toFixed(1), exp: sum.div(total).toFixed(2) };
}
function formatted(slug, lang) {
  const v = exampleValues(slug), o = {};
  for (const [k, x] of Object.entries(v)) {
    if (k === "qty") o[k] = n(lang, x, 6);
    else if (k === "crv" || k === "exp") o[k] = n(lang, x, 2, 1);
    else if (k === "sumR") o[k] = (Number(x) > 0 ? "+" : "") + n(lang, x, 1, 1);
    else o[k] = n(lang, x, 2);
  }
  return o;
}
function fill(s, vars) { return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : "{" + k + "}")); }

function ld(obj) { return '<script type="application/ld+json">' + JSON.stringify(obj).replace(/</g, "\\u003c") + "</script>\n"; }

export function renderLanding(pg, lang) {
  const T = pg.t[lang], U = UI[lang];
  const enPath = `/tools/${pg.slug}/`, srcRel = `tools/${pg.slug}/index.html`;
  const url = SITE + "/" + localePrefix(lang) + enPath.replace(/^\//, "");
  const toolUrl = SITE + "/" + localePrefix(lang) + pg.tool;
  const vars = formatted(pg.slug, lang);
  const others = PAGES.filter((p) => p !== pg);
  const head = ld({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Lotwise – " + T.h1, url: toolUrl, applicationCategory: pg.app, operatingSystem: "Any (web browser)", browserRequirements: "Requires JavaScript",
        inLanguage: lang === "pt" ? "pt-BR" : lang, isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, description: T.desc },
      { "@type": "FAQPage", inLanguage: lang === "pt" ? "pt-BR" : lang, mainEntity: T.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: U.home, item: SITE + "/" + localePrefix(lang) },
        { "@type": "ListItem", position: 2, name: T.h1, item: url }] }
    ]
  });
  const body = `<article class="lp" data-landing="${esc(pg.slug)}">
<p class="lp-kw">${esc(U.free)}</p>
<h1>${esc(T.h1)}</h1>
<p class="lp-lead">${esc(T.lead)}</p>
<p><a class="btn primary lp-cta" href="../../${esc(pg.tool)}" data-lp-tool>${esc(U.open)} →</a></p>
<section class="card lp-card" aria-labelledby="lpHow"><h2 id="lpHow">${esc(U.how)}</h2>
<ol class="lp-steps">${T.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></section>
<section class="card lp-card lp-ex" aria-labelledby="lpEx"><h2 id="lpEx">${esc(U.ex)}</h2>
<h3>${esc(fill(T.ex.title, vars))}</h3>
<p class="num" data-lp-example>${esc(fill(T.ex.text, vars))}</p></section>
<section class="card lp-card" aria-labelledby="lpFaq"><h2 id="lpFaq">${esc(U.faq)}</h2>
${T.faq.map(([q, a]) => `<details class="lp-faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n")}</section>
<p><a class="btn primary lp-cta" href="../../${esc(pg.tool)}">${esc(U.open)} →</a></p>
<nav class="lp-more" aria-labelledby="lpMore"><h2 id="lpMore">${esc(U.more)}</h2><ul>
${others.map((o) => `<li><a href="../${o.slug}/">${esc(o.t[lang].h1)}</a></li>`).join("")}</ul></nav>
<p class="lp-disc">${esc(U.disc)}</p>
</article>`;
  return pageShell({ lang, enPath, srcRel, title: T.title, desc: T.desc, body, bodyAttrs: 'class="lp-page"', scripts: [], head, ogType: "website" });
}

export function landingPages() {
  return PAGES.map((pg) => ({ srcRel: `tools/${pg.slug}/index.html`, enPath: `/tools/${pg.slug}/`, render: (l) => renderLanding(pg, l) }));
}

function writeIfChanged(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) fs.writeFileSync(file, text);
}
function updateSitemap() {
  const file = path.join(SRC, "sitemap.xml");
  let xml = fs.readFileSync(file, "utf8");
  const lines = [];
  for (const pg of PAGES) for (const l of LANGS) {
    const alts = LANGS.map((a) => `<xhtml:link rel="alternate" hreflang="${a === "pt" ? "pt-BR" : a}" href="${SITE}/${localePrefix(a)}tools/${pg.slug}/"/>`).join("");
    lines.push(`  <url><loc>${SITE}/${localePrefix(l)}tools/${pg.slug}/</loc><lastmod>${SITEMAP_DATE}</lastmod>${alts}</url>`);
  }
  const block = "  <!-- landing:start (generated by scripts/gen-landing.mjs) -->\n" + lines.join("\n") + "\n  <!-- landing:end -->\n";
  if (/<!-- landing:start[\s\S]*?landing:end -->\n/.test(xml)) xml = xml.replace(/  <!-- landing:start[\s\S]*?landing:end -->\n/, block);
  else xml = xml.replace("</urlset>", block + "</urlset>");
  if (!/xmlns:xhtml=/.test(xml)) xml = xml.replace("<urlset ", '<urlset xmlns:xhtml="http://www.w3.org/1999/xhtml" ');
  writeIfChanged(file, xml);
}

/** Called by build.mjs: writes the English sources (for the src/ walk) and the sitemap block. */
export function generateLanding() {
  for (const pg of landingPages()) writeIfChanged(path.join(SRC, pg.srcRel), pg.render("en"));
  updateSitemap();
  return PAGES.length;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) console.log(`landing: ${generateLanding()} pages × ${LANGS.length} languages`);
