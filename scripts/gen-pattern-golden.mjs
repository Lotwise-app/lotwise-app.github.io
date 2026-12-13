// v4.0.0: writes tests/fixtures/real/golden-patterns.json – what both pattern detectors find on the first 1,000 real candles
// of each fixture. Run only on purpose after a rule change (then explain the change in docs/muster_methodik.md).
import { createRequire } from "node:module"; import fs from "node:fs";
const require = createRequire(import.meta.url);
const CP = require("../src/chart-patterns.js"), CA = require("../src/candle-patterns.js");
export const FIXTURES = ["btcusdt-1h-2024q1", "ethusdt-4h-2024", "btcusdt-1d-2022-2024"];
export function load(name) {
  const d = JSON.parse(fs.readFileSync(new URL(`../tests/fixtures/real/${name}.json`, import.meta.url)));
  return d.candles.map(r => ({ t: r[0], o: r[1], h: r[2], l: r[3], c: r[4], v: r[5] }));
}
export function golden(name) {
  const cs = load(name).slice(0, 1000);
  return {
    chart: CP.analyze(cs).map(p => [p.id, p.from, p.last, p.status, p.confirmedAt]),
    candles: CA.scan(cs, {}).map(p => [p.id, p.i])
  };
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  const out = {}; FIXTURES.forEach(f => { out[f] = golden(f); });
  fs.writeFileSync(new URL("../tests/fixtures/real/golden-patterns.json", import.meta.url), JSON.stringify(out) + "\n");
  console.log("golden written", FIXTURES.map(f => `${f}: ${out[f].chart.length} chart / ${out[f].candles.length} candle`).join(", "));
}
