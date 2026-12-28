#!/usr/bin/env node
/**
 * v3.2.0: renders the trust pages (/about/, /faq/, /storage/, /legal/) from scripts/trust-content.mjs
 * into src/<dir>/index.html. Called by build.mjs after inject-locales (footer/chrome keys are copied
 * from the contact page, which already holds them in all 7 languages).
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { PAGES, UI, LANGS } from "./trust-content.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(__dirname, "..", "src");
import { ORIGIN as SITE } from "./site-config.mjs";
// app version = lotwise-guide.js VERSION (also the service-worker cache name) – never a fixed number here
const APP_VERSION = /var VERSION = "([0-9.]+)"/.exec(fs.readFileSync(path.join(__dirname, "..", "src", "lotwise-guide.js"), "utf8"))[1];
const HREFLANG = [["en", ""], ["de", "de/"], ["tr", "tr/"], ["ar", "ar/"], ["es", "es/"], ["ru", "ru/"], ["pt-BR", "pt/"], ["x-default", ""]];
const SHARED = ["navCalc", "navTrade", "navJournal", "navLearn", "navMarkets", "navContact", "navPrivacy", "navTeacher", "navNews", "navPro",
  "langAria", "bug", "reportTranslation", "free", "changes", "langSuggest", "langKeep", "langSwitch", "safetyNoSignals", "safetyVirtual",
  "safetyNoOrders", "install", "later", "banner", "update", "iosTitle", "iosBody", "close", "ask", "askShort", "helpTitle", "placeholder",
  "send", "empty", "refuse"];
const EXT = '<svg class="lw-ext" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** config/operator.json – optional operator details. Only non-empty fields are published; nothing is invented. */
const OP_FIELDS = ["address", "email", "phone"];
function operatorData() {
  const f = path.resolve(__dirname, "..", "config", "operator.json");
  try {
    const j = JSON.parse(fs.readFileSync(f, "utf8"));
    const out = {};
    OP_FIELDS.forEach((k) => { if (typeof j[k] === "string" && j[k].trim()) out[k] = j[k].trim(); });
    return out;
  } catch (e) { return {}; }
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function contactT() {
  const html = fs.readFileSync(path.join(SRC, "kontakt", "index.html"), "utf8");
  const m = /const T = (\{[\s\S]*?\n\});/.exec(html);
  if (!m) throw new Error("gen-trust-pages: no T in kontakt/index.html");
  return vm.runInNewContext("(" + m[1] + ")");
}

function renderPage(page, chrome) {
  const T = {};
  LANGS.forEach((l) => {
    T[l] = {};
    SHARED.forEach((k) => { const v = (chrome[l] && chrome[l][k]) || (chrome.en && chrome.en[k]); if (v != null) T[l][k] = v; });
  });
  const put = (key, obj) => {
    LANGS.forEach((l) => {
      const v = obj[l];
      if (typeof v !== "string" || !v) throw new Error(`gen-trust-pages: ${page.key}.${key} missing ${l}`);
      T[l][key] = v;
    });
    return key;
  };
  const txt = (tag, key, obj, attrs) => `<${tag}${attrs ? " " + attrs : ""} data-i18n="${put(key, obj)}">${esc(obj.en)}</${tag}>`;
  const linkHtml = (href, key, label, cls) => {
    const ext = /^https?:/.test(href);
    const h = ext || href.startsWith("/") ? href : "../" + href; // "/x/" = page without locale copies (e.g. /tiktok/)
    return `<a class="${cls || "btn"}" href="${esc(h)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}><span data-i18n="${put(key, label)}">${esc(label.en)}</span>${ext ? EXT : ""}</a>`;
  };
  put("title", page.title);
  put("lead", page.lead);
  Object.keys(UI).forEach((k) => put(k, UI[k]));

  let toc = "";
  let body = "";
  page.sections.forEach((sec) => {
    const hk = `${sec.id}_h`;
    toc += `<a href="#${sec.id}" data-i18n="${put(hk, sec.h)}">${esc(sec.h.en)}</a>`;
    body += `\n  <section class="card" id="${sec.id}" aria-labelledby="${sec.id}H">\n    <h2 id="${sec.id}H" data-i18n="${hk}">${esc(sec.h.en)}</h2>`;
    sec.blocks.forEach((b, bi) => {
      const base = `${sec.id}_${bi}`;
      if (b.comment) body += `\n    <!-- ${String(b.comment).replace(/--/g, "")} -->`;
      else if (b.p) body += "\n    " + txt("p", base, b.p);
      else if (b.ul) body += "\n    <ul class=\"tl\">" + b.ul.map((it, i) => txt("li", `${base}_${i}`, it)).join("") + "</ul>";
      else if (b.operator) {
        // v3.4.0: further operator details only when they are filled in config/operator.json (empty = not shown)
        const op = operatorData();
        const rows = OP_FIELDS.filter((f) => op[f]).map((f) => `<p class="op-${f}"><span data-i18n="op_${f}">${esc(UI["op_" + f].en)}</span>: <span dir="auto">${esc(op[f])}</span></p>`);
        if (rows.length) body += "\n    <div class=\"op-extra\" data-operator-extra>" + rows.join("") + "</div>";
      } else if (b.placeholder) {
        body += `\n    <div class="ph" role="note" data-placeholder><strong data-i18n="phLabel">${esc(UI.phLabel.en)}</strong>${txt("p", base, b.placeholder)}</div>`;
      } else if (b.keys) {
        body += "\n    <div class=\"tbl-wrap\"><table class=\"keys\"><thead><tr><th scope=\"col\" data-i18n=\"thFeature\">" + esc(UI.thFeature.en) +
          "</th><th scope=\"col\" data-i18n=\"thKeys\">" + esc(UI.thKeys.en) + "</th><th scope=\"col\" data-i18n=\"thWhat\">" + esc(UI.thWhat.en) + "</th></tr></thead><tbody>" +
          b.keys.map(([feat, keys, what], i) => `<tr data-keys="${esc(keys)}">${txt("th", `${base}_${i}_f`, feat, 'scope="row"')}<td class="k"><code dir="ltr">${esc(keys)}</code></td>${txt("td", `${base}_${i}_w`, what)}</tr>`).join("") +
          "</tbody></table></div>";
      } else if (b.links) {
        body += "\n    <div class=\"links\">" + b.links.map(([href, label], i) => linkHtml(href, `${base}_${i}`, label)).join("") + "</div>";
      } else if (b.qa) {
        body += b.qa.map((item, i) => `\n    <details class="qa"${bi === 0 && i === 0 ? " open" : ""}>${txt("summary", `${base}_${i}_q`, item.q)}${txt("p", `${base}_${i}_a`, item.a)}</details>`).join("");
      } else if (b.live) {
        body += `\n    <p class="live" id="lwLiveCount" aria-live="polite"></p>\n    <div class="links"><button type="button" class="btn primary" id="lwOpenMyData"><span data-i18n="openMyData">${esc(UI.openMyData.en)}</span></button></div>`;
      } else if (b.help) {
        body += `\n    <div class="links"><button type="button" class="btn primary" id="lwOpenHelp"><span data-i18n="openHelp">${esc(UI.openHelp.en)}</span></button></div>`;
      } else throw new Error("gen-trust-pages: unknown block in " + page.key);
    });
    body += "\n  </section>";
  });

  const enPath = `/${page.dir}/`;
  const head = HREFLANG.map(([h, p]) => `<link rel="alternate" hreflang="${h}" href="${SITE}/${p}${page.dir}/">`).join("\n");
  const tJson = "{\n" + LANGS.map((l) => `  ${l}: ${JSON.stringify(T[l], null, 2).replace(/\n/g, "\n  ")}`).join(",\n") + "\n}";
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<script>if(location.pathname.indexOf("/src/")===0){try{window.stop()}catch(e){}location.replace("/")}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.meta.en.title)}</title>
<meta name="description" content="${esc(page.meta.en.description)}">
<meta property="og:title" content="${esc(page.meta.en.title)}">
<meta property="og:description" content="${esc(page.meta.en.description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${enPath}">
<meta property="og:image" content="${SITE}/img/lotwise.png">
<link rel="canonical" href="${SITE}${enPath}">
${head}
<style>
:root{--bg:#101412;--panel:#151B18;--panel2:#1B2420;--line:#2A3630;--ink:#E4E8E5;--muted:#A1AAA3;--accent:#35C982;--warn:#F59E0B}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;overflow-x:clip}
.wrap{max-width:760px;margin:0 auto;padding:0 max(4vw,16px)}
main{padding:36px 0 48px}
h1{font-size:clamp(28px,4vw,40px);margin:0 0 12px;letter-spacing:-.01em}
.lead{color:var(--muted);margin:0 0 20px}
.toc{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 20px}
.toc a{display:inline-flex;align-items:center;min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--muted);font-size:14px;font-weight:600;text-decoration:none}
.toc a:hover{color:var(--ink);border-color:var(--accent)}
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:20px;margin-bottom:14px;scroll-margin-top:16px}
.card h2{margin:0 0 10px;font-size:19px}
.card p{margin:0 0 12px;color:var(--muted)}
.tl{margin:0 0 12px;padding-inline-start:20px;color:var(--muted)}
.tl li{margin:0 0 8px}
.links{display:flex;flex-wrap:wrap;gap:10px;margin:6px 0 12px}
.links:last-child{margin-bottom:0}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:8px 16px;line-height:1.3;text-align:center;border-radius:10px;border:1px solid var(--line);background:var(--panel2);color:var(--ink);font:600 15px Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#101412}
.btn:hover{border-color:var(--accent)}
.ph{margin:0 0 12px;padding:12px 14px;border:1px dashed var(--warn);border-radius:12px;background:rgba(245,158,11,.08)}
.ph strong{display:block;margin-bottom:4px;color:#FDE68A;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.ph p{margin:0;color:var(--ink)}
.qa{border-top:1px solid var(--line);padding:4px 0}
.qa:first-of-type{border-top:0}
.qa summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:600;color:var(--ink);list-style-position:inside}
.qa p{margin:0 0 12px}
.live{font-weight:600;color:var(--ink)!important}
.tbl-wrap{margin:0 0 12px}
.keys{width:100%;border-collapse:collapse;font-size:14px}
.keys th,.keys td{text-align:start;vertical-align:top;padding:10px 8px;border-bottom:1px solid var(--line)}
.keys thead th{color:var(--muted);font-size:12px;text-transform:uppercase;letter-spacing:.04em}
.keys tbody th{color:var(--ink);font-weight:600;white-space:nowrap}
.keys td{color:var(--muted)}
.keys code{font:12.5px/1.5 "JetBrains Mono",ui-monospace,Menlo,monospace;color:#C9CFCB;overflow-wrap:anywhere;word-break:break-word;unicode-bidi:isolate}
@media(max-width:640px){.keys thead{display:none}.keys,.keys tbody,.keys tr,.keys th,.keys td{display:block;width:100%}
.keys tr{padding:10px 0;border-bottom:1px solid var(--line)}.keys th,.keys td{border:0;padding:2px 0}.keys tbody th{white-space:normal}}
footer{border-top:1px solid var(--line);padding:22px 0 40px;color:var(--muted);font-size:14px}
footer a{color:var(--ink)}
</style>
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#101412">
<link rel="icon" type="image/svg+xml" href="/img/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/img/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/img/icon-192.png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="stylesheet" href="../lotwise-fonts.css">
<link rel="stylesheet" href="../lotwise-rtl.css">
<link rel="stylesheet" href="../lotwise-chrome.css">
<link rel="stylesheet" href="../lotwise-theme.css">
<style>.lang-select{appearance:none;background:var(--panel2,#1B2420);border:1px solid var(--line,#2A3630);border-radius:8px;color:var(--ink,#E4E8E5);padding:6px 28px 6px 10px;font:600 13px/1.2 Inter,system-ui,sans-serif;min-height:36px;cursor:pointer}.lang{background:transparent;border:0;padding:0}.visually-hidden{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0}</style>
</head>
<body data-trust="${page.key}">
<!-- Generated by scripts/gen-trust-pages.mjs from scripts/trust-content.mjs – edit the content module, not this file -->
<header>
  <div class="wrap lw-hwrap"><!--LW_HEADER--></div>
</header>
<main class="wrap">
  <h1 data-i18n="title">${esc(page.title.en)}</h1>
  <p class="lead" data-i18n="lead">${esc(page.lead.en)}</p>
  <nav class="toc" aria-label="${esc(page.title.en)}">${toc}</nav>${body}
  <!--LW_TRUSTNAV-->
</main>
<footer>
  <div class="wrap">
    <div>Lotwise v${APP_VERSION} · <a href="../calculator/" data-i18n="navCalc">Calculator</a> · <a href="../trade/" data-i18n="navTrade">Practice</a> · <a href="../journal/" data-i18n="navJournal">Journal</a> · <a href="../learn/" data-i18n="navLearn">Learn</a> · <a href="../markets/" data-i18n="navMarkets">Markets today</a> · <a href="../news/" data-i18n="navNews">News</a> · <a href="../pro/" data-i18n="navPro">Pro data</a> · <!--LW_BROKERS--><a href="../teacher/" data-i18n="navTeacher">For teachers</a> · <a href="../kontakt/" data-i18n="navContact">Contact</a> · <a href="../datenschutz/" data-i18n="navPrivacy">Privacy</a> · <a href="https://github.com/Lotwise-app/lotwise-app.github.io">GitHub</a> · <a href="https://github.com/Lotwise-app/lotwise-app.github.io/issues" data-i18n="bug">Report a bug</a> · <a href="https://github.com/Lotwise-app/lotwise-app.github.io/issues/new?template=translation.yml" data-i18n="reportTranslation">Report a translation issue</a></div>
  </div>
</footer>
<script>
const T = ${tJson};
let pageLang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
if (pageLang.indexOf("pt") === 0) pageLang = "pt"; else pageLang = pageLang.slice(0, 2);
let lang = T[pageLang] ? pageLang : "en";
try { localStorage.setItem("tc_lang", lang); } catch (e) {}
const t = k => T[lang][k] || T.en[k] || k;
document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
(function () {
  var live = document.getElementById("lwLiveCount");
  function countKeys() {
    var n = 0;
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && /^(lw_|tc_)/.test(k)) n += 1; } } catch (e) {}
    return n;
  }
  if (live) live.textContent = t("liveCount").replace("{n}", String(countKeys()));
  var md = document.getElementById("lwOpenMyData");
  if (md) md.addEventListener("click", function () {
    if (window.LotwiseGuide && LotwiseGuide.openMyData) LotwiseGuide.openMyData();
    else { var b = document.getElementById("lwgDataBtn"); if (b) b.click(); }
  });
  var hb = document.getElementById("lwOpenHelp");
  if (hb) hb.addEventListener("click", function () { var b = document.getElementById("lwHelpBtn"); if (b) b.click(); });
  window.addEventListener("storage", function () { if (live) live.textContent = t("liveCount").replace("{n}", String(countKeys())); });
})();
</script>
<script src="../lotwise-lang.js"></script>
<script src="../lotwise-currency.js"></script>
<script src="../migrate.js"></script>
<script src="../lotwise-pwa.js"></script>
<script src="../lotwise-native.js"></script>
<script src="../lotwise-config.js"></script>
<script src="../help-data.js"></script>
<script src="../lotwise-chat.js"></script>
<script src="../lotwise-help.js"></script>
<script src="/lotwise-guide-i18n.js"></script>
<script src="/lotwise-guide-core.js"></script>
<script src="/search-data.js"></script>
<script src="/lotwise-guide.js"></script>
<script src="/lotwise-nav.js"></script>
</body>
</html>
`;
}

export function generateTrustPages() {
  const chrome = contactT();
  const out = [];
  for (const page of PAGES) {
    const file = path.join(SRC, page.dir, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const html = renderPage(page, chrome);
    if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== html) fs.writeFileSync(file, html);
    out.push(page.dir);
  }
  return out;
}

/** PAGE_SPECS entries for scripts/localize.mjs */
export const TRUST_SPECS = PAGES.map((p) => ({ src: path.join(p.dir, "index.html"), key: p.key, enPath: `/${p.dir}/`, meta: p.meta }));

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) console.log("trust pages:", generateTrustPages().join(", "));
