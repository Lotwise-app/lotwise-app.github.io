/**
 * Central site settings from config/site.json (origin for canonical / hreflang / sitemap, GoatCounter code).
 * Moving to an own domain = change "origin" there + CNAME (docs/domain.md), then npm run build.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let raw = {};
try { raw = JSON.parse(fs.readFileSync(path.join(ROOT, "config", "site.json"), "utf8")); } catch (e) { raw = {}; }

/** The address all pages are written for in src/ (and the default). */
export const SOURCE_ORIGIN = "https://lotwise-app.github.io";
const o = String(raw.origin || SOURCE_ORIGIN).trim().replace(/\/+$/, "");
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(o)) throw new Error("config/site.json: origin must look like https://example.com (no path)");
export const ORIGIN = o;
export const HOST = new URL(o).hostname;
const gc = String(raw.goatcounter || "").trim().toLowerCase();
if (gc && !/^[a-z0-9-]{2,50}$/.test(gc)) throw new Error("config/site.json: goatcounter must be the site code only (letters, digits, -)");
export const GOATCOUNTER = gc;
export const GOATCOUNTER_HOST = gc ? `https://${gc}.goatcounter.com` : "";

/** Rewrite the source origin to the configured one (no-op while the site stays on lotwise-app.github.io). */
export function withOrigin(text) {
  return ORIGIN === SOURCE_ORIGIN ? text : text.split(SOURCE_ORIGIN).join(ORIGIN);
}
