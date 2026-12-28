/* Every published HTML page carries the build-time CSP; the policy matches its inline scripts. */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { cspFor, hardenLinks, CONNECT_HOSTS, chatEnabled } from "../scripts/csp.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let passed = 0, failed = 0;
function check(cond, msg) { if (cond) passed++; else { failed++; console.log("FAIL " + msg); } }

const SKIP_DIRS = new Set([".git", "node_modules", "src", "tests", "scripts", "apps", "docs", "store", "i18n", ".venv", "_site"]);
function pages(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) { if (!SKIP_DIRS.has(name)) pages(full, out); }
    else if (name.endsWith(".html") && !/^google[0-9a-f]+\.html$/.test(name)) out.push(full);
  }
  return out;
}

const all = pages(ROOT);
const site = all.filter((f) => !f.includes(path.sep + "redirect-old" + path.sep));
const redirect = all.filter((f) => f.includes(path.sep + "redirect-old" + path.sep));
check(site.length > 150, `site pages found (${site.length})`);

for (const f of site) {
  const rel = path.relative(ROOT, f);
  const html = fs.readFileSync(f, "utf8");
  const m = /<meta http-equiv="Content-Security-Policy" content="([^"]+)">/.exec(html);
  check(!!m, `${rel}: CSP meta present`);
  if (!m) continue;
  const csp = m[1];
  check(html.indexOf(m[0]) < html.search(/<script\b/i), `${rel}: CSP before the first script`);
  const priv = /<meta\s+name="lw-private"/.test(html);
  check(new RegExp(`<meta name="referrer" content="${priv ? "no-referrer" : "strict-origin-when-cross-origin"}">`).test(html), `${rel}: referrer meta`);
  check(!/unsafe-eval/.test(csp) && !/script-src[^;]*unsafe-inline/.test(csp), `${rel}: no unsafe-eval / script unsafe-inline`);
  // v5.2.0 /tiktok/: private like /tiktok-callback/, but may call the Lotwise helper (*.workers.dev), show a data: avatar, play own videos
  const tiktok = /<meta\s+name="lw-private"\s+content="tiktok"/.test(html);
  const need = tiktok ? ["default-src 'none'", "connect-src 'self' https://*.workers.dev;", "img-src 'self' data:;", "media-src 'self';", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-src 'none'"]
    : priv ? ["default-src 'none'", "connect-src 'none'", "img-src 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'none'"]
    : ["object-src 'none'", "base-uri 'self'", "form-action 'self'", "default-src 'self'"];
  for (const d of need) check(csp.includes(d), `${rel}: ${d}`);
  if (tiktok) check(!/<script\s+src=/i.test(html) && !/<link\b[^>]*rel="stylesheet"/i.test(html) && !/<(img|video|source|iframe)\b[^>]*\ssrc="https?:/i.test(html),
    `${rel}: TikTok page loads no external script, stylesheet or media`);
  if (priv && !tiktok) check(!/<script\s+src=/i.test(html) && !/<link\b[^>]*rel="stylesheet"/i.test(html) && !/https?:\/\//.test(html.replace(/<meta[^>]*>/g, "")),
    `${rel}: private page loads nothing (no script src, no stylesheet, no external URL)`);
  check(csp === cspFor(html.replace(m[0] + "\n", "")), `${rel}: CSP matches current inline scripts`);
  html.replace(/<script>([\s\S]*?)<\/script>/g, (_x, code) => {
    const h = "'sha256-" + crypto.createHash("sha256").update(code, "utf8").digest("base64") + "'";
    check(csp.includes(h), `${rel}: inline script hash listed`);
    return _x;
  });
  const outside = html.replace(/<script\b[\s\S]*?<\/script>/gi, "");
  check(!/<[a-z][^>]*\son[a-z]+\s*=/i.test(outside), `${rel}: no inline event handlers`);
  check(!/href\s*=\s*["']\s*javascript:/i.test(outside), `${rel}: no javascript: URLs`);
  check(hardenLinks(html) === html, `${rel}: external links have rel="noopener noreferrer"`);
  if (!chatEnabled()) check(!/tawk|jsdelivr/.test(csp), `${rel}: no chat hosts while chat is off`);
}

for (const f of redirect) {
  const rel = path.relative(ROOT, f);
  const html = fs.readFileSync(f, "utf8");
  check(/http-equiv="Content-Security-Policy" content="default-src 'none'/.test(html), `${rel}: strict CSP`);
  check(html.includes('if (location.hostname === "lotwise-app.github.io") { location.replace(NEW_ORIGIN + "/"); return; }'), `${rel}: inert on the Lotwise origin`);
}

for (const h of CONNECT_HOSTS) check(/^(https|wss):\/\/[a-z0-9.-]+(:\d+)?$/.test(h), `connect-src host ${h} is exact (no wildcard, no path)`);

console.log(passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
