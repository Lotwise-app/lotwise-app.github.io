// v4.0.0 synthetic pattern shapes (waypoints → candles). Used by tests/chart_patterns_test.mjs; real candles: tests/fixtures/real/.
export function path(wps, vol) {
  // wps: [[i, price], ...] piecewise linear closes; candle i-1 closes on waypoint i. Wick 0.3, +0.2 on turning points.
  const cs = []; let prev = wps[0][1];
  for (let k = 0; k < wps.length - 1; k++) {
    const [i0, p0] = wps[k], [i1, p1] = wps[k + 1];
    for (let i = i0; i < i1; i++) {
      const c = p0 + (p1 - p0) * (i + 1 - i0) / (i1 - i0);
      const bar = { t: i * 3600000, o: prev, h: Math.max(prev, c) + 0.3, l: Math.min(prev, c) - 0.3, c, v: vol ? vol(i) : 100 };
      if (i === i1 - 1 && k + 2 < wps.length) {
        const nx = wps[k + 2][1];
        if (p1 > p0 && p1 > nx) bar.h += 0.2;
        if (p1 < p0 && p1 < nx) bar.l -= 0.2;
      }
      cs.push(bar); prev = c;
    }
  }
  return cs;
}
export const DOWN = [[0, 150], [8, 144], [12, 147], [20, 138], [24, 141], [32, 130]];
export const UP = [[0, 100], [8, 106], [12, 103], [20, 112], [24, 109], [32, 120]];
const sh = (w, d) => w.map(([i, p]) => [i, p + d]);
const curve = (i0, i1, rim, depth, bi) => { const o = []; for (let i = i0 + 4; i < i1; i += 4) { const x = (i - bi) / (i < bi ? bi - i0 : i1 - bi); o.push([i, rim - depth + depth * x * x]); } return o; };
// positive cases: [id, waypoints]  (bull versions; the mirror gives the bear id)
export const POS = {
  doubleBottom: [...DOWN, [40, 140], [48, 130.2], [58, 142], [66, 150]],
  tripleBottom: [...DOWN, [38, 137], [44, 130.3], [50, 137.5], [56, 130.1], [62, 141], [70, 148]],
  inverseHeadShoulders: [...DOWN, [38, 137], [46, 124], [54, 137.5], [60, 130.5], [66, 142], [74, 150]],
  roundingBottom: [...DOWN, [36, 134], ...curve(36, 76, 134, 14, 56), [76, 134], [80, 131.5], [90, 142]],
  cupHandle: [...UP, ...curve(32, 72, 120, 14, 52), [72, 120], [78, 116], [90, 130]],
  bullFlag: [[0, 100], [10, 103], [16, 101], [24, 104], [30, 100], [38, 112], [42, 108], [46, 110.5], [49, 107.5], [60, 125]],
  bullPennant: [[0, 100], [10, 103], [16, 101], [24, 104], [30, 100], [38, 112], [42, 107], [46, 110.5], [50, 108.5], [62, 125]],
  fallingWedge: [...DOWN, [40, 136], [44, 126], [50, 132], [56, 123.5], [62, 128], [66, 124], [76, 140]],
  ascTriangle: [...UP, [40, 130], [44, 120], [50, 130.1], [56, 123], [62, 129.9], [65, 125.5], [74, 140]],
  symTriangle: [...UP, [40, 130], [44, 120], [50, 128.2], [56, 122], [62, 126], [65, 123.5], [74, 136]],
  expTriangle: [...UP, [40, 128], [44, 122], [50, 129.5], [56, 120.5], [62, 131], [70, 116], [80, 108]],
  rectangle: [...UP, [40, 130], [44, 122], [50, 130.2], [56, 122.1], [62, 129.9], [65, 125], [74, 140]],
};
// near misses: one rule broken → that id must NOT be found
export const MISS = {
  doubleBottom: [...DOWN, [40, 140], [48, 133.5], [58, 142], [66, 150]],             // second low 3.5 higher than the first (> tolerance)
  tripleBottom: [...DOWN, [38, 137], [44, 130.3], [50, 137.5], [56, 126.5], [62, 141], [70, 148]], // third low far lower
  inverseHeadShoulders: [...DOWN, [38, 137], [46, 130.2], [54, 137.5], [60, 130.5], [66, 142], [74, 150]], // head not lower → triple
  roundingBottom: [...DOWN, [36, 134], [40, 120], [48, 124], [56, 127], [64, 130], [70, 132], [76, 134], [80, 131.5], [90, 142]], // low at the left edge (V/L, not U)
  cupHandle: [...UP, ...curve(32, 72, 120, 14, 52), [72, 120], [78, 109], [90, 130]],  // handle retraces 79 % of the cup
  bullFlag: [[0, 100], [10, 103], [16, 101], [24, 104], [30, 100], [38, 112], [42, 104.5], [46, 110.5], [49, 107.5], [60, 125]], // flag retraces > 50 % of the pole
  bullPennant: [[0, 100], [10, 103], [16, 101], [24, 104], [30, 100], [38, 112], [42, 107], [46, 110.5], [50, 106.5], [62, 125]], // lows not rising
  fallingWedge: [...DOWN, [40, 136], [44, 126], [50, 133], [56, 123], [62, 130], [66, 120], [76, 140]], // parallel channel, not converging
  ascTriangle: [...UP, [40, 130], [44, 120], [50, 130.1], [56, 120.2], [62, 129.9], [65, 125.5], [74, 140]], // lower line flat → rectangle
  symTriangle: [...UP, [40, 130], [44, 120], [50, 130.1], [56, 122], [62, 129.9], [65, 125.5], [74, 136]], // upper line flat → ascending
  expTriangle: [...UP, [40, 130], [44, 120], [50, 129], [56, 121.5], [62, 128], [70, 116], [80, 108]], // converging
  rectangle: [...UP, [40, 130], [44, 122], [50, 131.8], [56, 122.1], [62, 129.9], [65, 125], [74, 140]], // middle high 1.8 above the line (> tolerance)
};
