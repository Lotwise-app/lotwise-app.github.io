#!/usr/bin/env node
/**
 * v3.4.0: secret scan – fails when a tracked file looks like it contains a credential
 * (API keys, tokens, private keys, passwords in URLs). Lotwise uses no API keys at all.
 * Usage: node scripts/secret-scan.mjs   (scans `git ls-files`, falls back to a directory walk)
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RULES = [
  ["private key", /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----/],
  ["AWS access key", /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ["GitHub token", /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36,}\b|\bgithub_pat_[A-Za-z0-9_]{60,}\b/],
  ["Slack token", /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/],
  ["Stripe key", /\b(?:sk|rk)_live_[0-9A-Za-z]{20,}\b/],
  // real keys are random: mixed case + digits. Lowercase word slugs such as the CoinGecko id
  // "sk-hynix-ondo-tokenized" (data/coins.json) are not keys.
  ["OpenAI / Anthropic key", /\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{32,}\b/g, (m) => /[A-Z]/.test(m) && /[0-9]/.test(m) && /[a-z]/.test(m)],
  ["password in URL", /\b[a-z][a-z0-9+.-]*:\/\/[^\s:/@"'<>]+:[^\s@/"'<>]{6,}@[^\s"'<>]+/i],
  ["assigned secret", /\b(?:api[_-]?key|apikey|secret|access[_-]?token|auth[_-]?token|client[_-]?secret|password)\b["']?\s*[:=]\s*["'][A-Za-z0-9_\-+/=]{20,}["']/i],
];
const SKIP = /(^|\/)(node_modules|\.git|tests\/_shots|tests\/_results|tests\/_live)\//;
const BIN = /\.(png|jpe?g|gif|webp|ico|woff2?|ttf|otf|pdf|zip|gz|mp4)$/i;

function files() {
  try {
    return execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 << 20 }).split("\0").filter(Boolean);
  } catch (e) {
    const out = [];
    (function walk(d) {
      for (const n of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
        const r = d ? d + "/" + n.name : n.name;
        if (SKIP.test(r + "/")) continue;
        if (n.isDirectory()) walk(r); else out.push(r);
      }
    })("");
    return out;
  }
}

// self-check: the rules still catch made-up keys and do not flag lowercase slugs
{
  const fake = ["sk-ant-api03-" + "Ab3dEf6hIj9kLm2nOp5qRs8tUv1wXy4zAb7dEf0h", "sk-proj-" + "Q1w2E3r4T5y6U7i8O9p0A1s2D3f4G5h6J7k8"];
  const slug = "graniteshares-2x-short-sk-hynix-daily-etf-bbstocks-tokenized-etf";
  const [, re, real] = RULES.find((r) => r[0] === "OpenAI / Anthropic key");
  for (const k of fake) if (!(k.match(re) || []).some(real)) { console.error("FAIL: secret scan self-check misses " + k.slice(0, 12)); process.exit(1); }
  if ((slug.match(re) || []).some(real)) { console.error("FAIL: secret scan self-check flags a slug"); process.exit(1); }
}
const hits = [];
let scanned = 0;
for (const f of files()) {
  if (SKIP.test(f) || BIN.test(f)) continue;
  let txt;
  try { txt = fs.readFileSync(path.join(ROOT, f), "utf8"); } catch (e) { continue; }
  if (txt.length > 8 << 20) continue;
  scanned++;
  const lines = txt.split("\n");
  lines.forEach((line, i) => {
    for (const [name, re, real] of RULES) {
      if (!real) { if (re.test(line)) hits.push(`${f}:${i + 1}: ${name}`); continue; }
      if ((line.match(re) || []).some(real)) hits.push(`${f}:${i + 1}: ${name}`);
    }
  });
}
if (hits.length) {
  console.error("FAIL: possible secrets found:\n  " + hits.slice(0, 40).join("\n  "));
  process.exit(1);
}
console.log(`OK: secret scan – ${scanned} files, no credentials found`);
