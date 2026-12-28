/**
 * Content-Security-Policy for GitHub Pages (no response headers) → <meta http-equiv>.
 * Inline <script> blocks are allowed by their sha256 hash, so injected markup
 * (onerror=…, <script> from data) cannot run. frame-ancestors / report-uri are
 * ignored in <meta> and need a proxy in front of the site.
 * style-src keeps 'unsafe-inline': pages and scripts use many style="" attributes.
 */
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { HOST, GOATCOUNTER_HOST } from "./site-config.mjs";

const require = createRequire(import.meta.url);

/** Every origin the site fetches from or opens a WebSocket to (exchanges + FX rates). */
export const CONNECT_HOSTS = [
  "https://fapi.binance.com", "wss://fstream.binance.com", "https://data-api.binance.vision",
  "https://www.okx.com", "wss://ws.okx.com:8443",
  "https://api.bybit.com", "wss://stream.bybit.com",
  "https://api.bitget.com", "wss://ws.bitget.com",
  "https://api.gateio.ws", "wss://fx-ws.gateio.ws",
  "wss://contract.mexc.com",
  "wss://open-api-swap.bingx.com",
  "https://api.hyperliquid.xyz", "wss://api.hyperliquid.xyz",
  "https://api.kraken.com", "wss://ws.kraken.com",
  "https://api.frankfurter.dev",
  "https://www.deribit.com",
];

/** v4.1.0: coin logos from CoinGecko (coin info, chart head) – images only, loaded lazily without referrer. */
export const IMG_HOSTS = ["https://coin-images.coingecko.com", "https://assets.coingecko.com"];

const SITE_HOST = HOST;
/** GoatCounter (cookieless statistics) is only allowed once a code is set in config/site.json. */
const STATS = GOATCOUNTER_HOST ? [GOATCOUNTER_HOST] : [];

/** tawk.to hosts are only allowed once a property id is configured in src/lotwise-config.js. */
export function chatEnabled() {
  try {
    const cfg = require("../src/lotwise-config.js");
    const id = String(cfg.TAWK_PROPERTY_ID || cfg.TAWK_ID || "").trim();
    return !!id && id !== "BITTE_EINTRAGEN";
  } catch (e) {
    return false;
  }
}

const TAWK = { script: ["https://embed.tawk.to", "https://cdn.jsdelivr.net"], other: ["https://*.tawk.to"], ws: ["wss://*.tawk.to"] };

export function inlineScriptHashes(html) {
  const out = [];
  html.replace(/<script>([\s\S]*?)<\/script>/g, (_m, code) => {
    out.push("'sha256-" + crypto.createHash("sha256").update(code, "utf8").digest("base64") + "'");
    return _m;
  });
  return [...new Set(out)];
}

/** Private pages (<meta name="lw-private">, e.g. /tiktok-callback/): nothing loads, nothing connects, no referrer. */
export function isPrivatePage(html) {
  return /<meta\s+name=["']lw-private["']/i.test(html);
}

/** /tiktok/ (<meta name="lw-private" content="tiktok">): like a private page, but it may call the Lotwise helper
 * (a Cloudflare Worker on *.workers.dev), show the avatar as data: image and play our own videos. */
export function isTikTokPage(html) {
  return /<meta\s+name=["']lw-private["']\s+content=["']tiktok["']/i.test(html);
}

export function cspFor(html, opts = {}) {
  if (isTikTokPage(html)) {
    return ["default-src 'none'", "script-src " + inlineScriptHashes(html).join(" "), "style-src 'unsafe-inline'", "img-src 'self' data:",
      "media-src 'self'", "connect-src 'self' https://*.workers.dev", "frame-src 'none'", "worker-src 'none'", "manifest-src 'none'",
      "object-src 'none'", "base-uri 'none'", "form-action 'none'"].join("; ");
  }
  if (isPrivatePage(html)) {
    return ["default-src 'none'", "script-src " + inlineScriptHashes(html).join(" "), "style-src 'unsafe-inline'", "img-src 'none'",
      "connect-src 'none'", "frame-src 'none'", "worker-src 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'none'"].join("; ");
  }
  const chat = opts.chat != null ? opts.chat : chatEnabled();
  const t = chat ? TAWK : { script: [], other: [], ws: [] };
  const dir = (name, ...vals) => [name, ...vals].join(" ");
  return [
    "default-src 'self'",
    dir("script-src 'self'", ...inlineScriptHashes(html), ...t.script),
    "style-src 'self' 'unsafe-inline'",
    dir("img-src 'self' data: blob:", ...IMG_HOSTS, ...STATS, ...t.other, ...(chat ? ["https://cdn.jsdelivr.net"] : [])),
    dir("font-src 'self'", ...t.other),
    dir("connect-src 'self'", ...CONNECT_HOSTS, ...STATS, ...t.other, ...t.ws),
    chat ? dir("frame-src", ...t.other) : "frame-src 'none'",
    dir("media-src 'self'", ...t.other),
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

/** Static external links: never pass window.opener or the referrer. */
export function hardenLinks(html) {
  return html.split(/(<script\b[\s\S]*?<\/script>)/i).map((part, i) => (i % 2 ? part : hardenMarkup(part))).join("");
}

function hardenMarkup(html) {
  return html.replace(/<a\b([^>]*)>/gi, (tag, attrs) => {
    const href = /\bhref\s*=\s*"([^"]*)"/i.exec(attrs);
    if (!href || !/^https?:\/\//i.test(href[1])) return tag;
    try {
      if (new URL(href[1]).hostname === SITE_HOST) return tag;
    } catch (e) {
      return tag;
    }
    const rel = /\brel\s*=\s*"([^"]*)"/i.exec(attrs);
    if (!rel) return `<a${attrs} rel="noopener noreferrer">`;
    const parts = new Set(rel[1].split(/\s+/).filter(Boolean));
    parts.add("noopener");
    parts.add("noreferrer");
    return `<a${attrs.replace(rel[0], `rel="${[...parts].join(" ")}"`)}>`;
  });
}

/** Insert CSP + referrer meta right after <meta charset>, before any script. Idempotent. */
export function applyCsp(html) {
  html = hardenLinks(html);
  if (/http-equiv=["']Content-Security-Policy["']/i.test(html)) return html;
  const tags = `<meta http-equiv="Content-Security-Policy" content="${cspFor(html)}">\n` +
    `<meta name="referrer" content="${isPrivatePage(html) ? "no-referrer" : "strict-origin-when-cross-origin"}">\n`;
  const m = /<meta\s+charset=["']?[\w-]+["']?\s*\/?>\s*/i.exec(html);
  if (m) return html.slice(0, m.index + m[0].length) + tags + html.slice(m.index + m[0].length);
  return html.replace(/<head([^>]*)>/i, (h) => h + "\n" + tags);
}
