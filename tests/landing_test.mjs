// v3.8.0 SEO landing pages: 4 topics × 7 languages, JSON-LD (WebApplication + FAQPage), hreflang, example = engine, no forbidden wording.
import { PAGES, UI } from "../scripts/landing-content.mjs";
import { renderLanding, exampleValues } from "../scripts/gen-landing.mjs";
import { FORBIDDEN } from "../scripts/gen-knowledge.mjs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const ENG = require("../src/engine.js");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.log("FAIL", m); } };
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
const EXTRA_FORBIDDEN = ["bullish", "bearish", "bullisch", "bärisch", "buy now", "jetzt kaufen", "signal service"];
ok(PAGES.length === 4, "4 landing topics");
for (const l of LANGS) ok(UI[l] && Object.keys(UI[l]).length === Object.keys(UI.en).length, "UI complete " + l);
for (const pg of PAGES) {
  const titles = new Set();
  for (const l of LANGS) {
    const T = pg.t[l];
    ok(T && T.title && T.desc && T.h1 && T.lead && T.steps.length === 3 && T.faq.length >= 4 && T.ex.title && T.ex.text, `${pg.slug} ${l}: all fields`);
    ok(T.title.length <= 75, `${pg.slug} ${l}: title ≤ 75 chars (${T.title.length})`);
    ok(T.desc.length >= 110 && T.desc.length <= 200, `${pg.slug} ${l}: description 110–200 chars (${T.desc.length})`);
    titles.add(T.title);
    const html = renderLanding(pg, l);
    const low = html.toLowerCase();
    for (const w of FORBIDDEN.concat(EXTRA_FORBIDDEN)) ok(!low.includes(w), `${pg.slug} ${l}: no "${w}"`);
    ok(!/\{\w+\}/.test(html.replace(/<script[\s\S]*?<\/script>/g, "")), `${pg.slug} ${l}: no unfilled placeholder`);
    const m = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html);
    let data = null; try { data = JSON.parse(m[1]); } catch (e) {}
    ok(data && data["@graph"].some((g) => g["@type"] === "WebApplication" && g.offers.price === "0") && data["@graph"].some((g) => g["@type"] === "FAQPage" && g.mainEntity.length === T.faq.length),
      `${pg.slug} ${l}: JSON-LD WebApplication + FAQPage`);
    ok((html.match(/<link rel="alternate" hreflang="/g) || []).length === 8, `${pg.slug} ${l}: 8 hreflang links`);
    ok(html.includes(`<link rel="canonical" href="https://lotwise-app.github.io/${l === "en" ? "" : l + "/"}tools/${pg.slug}/">`), `${pg.slug} ${l}: canonical`);
    ok(html.includes(`lang="${l === "pt" ? "pt-BR" : l}"`) && (l !== "ar" || html.includes('dir="rtl"')), `${pg.slug} ${l}: lang/dir`);
    ok(html.includes(`href="../../${pg.tool.replace(/&/g, "&amp;")}"`), `${pg.slug} ${l}: tool link`);
  }
  ok(titles.size === 7, `${pg.slug}: 7 different titles`);
}
// example numbers = engine
const ps = exampleValues("position-size-calculator");
const r = ENG.positionSize({ side: "LONG", equity: "1000", riskPercent: "1", entry: "60000", stop: "59400" });
ok(ps.qty === r.quantity.toFixed(6) && ps.riskCash === "10.00", "position size example = engine (" + ps.qty + ")");
ok(Math.abs(Number(ps.qty) - 10 / 600) < 1e-6, "position size = risk ÷ stop distance");
const pp = exampleValues("paper-trading"), rp = exampleValues("replay-trading");
ok(pp.crv === "2.00" && pp.gain === "20.00", "paper long CRV 2, +20 USDT");
ok(rp.crv === "2.00" && rp.gain === "40.00", "replay short CRV 2, +40 USDT");
const jr = exampleValues("trading-journal");
ok(jr.winRate === "40" && jr.exp === "0.20" && jr.sumR === "2.0", "journal expectancy +0.20 R");
console.log(`landing_test: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
