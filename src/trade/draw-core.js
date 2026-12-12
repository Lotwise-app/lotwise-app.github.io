/* Lotwise v3.6 drawing core – pure logic for the chart drawing tools (no DOM):
   drawing model + validation, storage per market with migration of the old lw_draw_* keys,
   undo/redo history, magnet (snap to OHLC), Fibonacci levels, measuring, the Long/Short position tool
   (computed with the same exact engine as the calculator: positionSize + riskReward), JSON export/import.
   Nothing here is a signal: the position tool only computes what the learner drew. */
(function (root) {
  "use strict";
  /* global D, positionSize, riskReward */
  var ENG = typeof module !== "undefined" && typeof require === "function" ? require("../engine.js")
    : { D: typeof D === "function" ? D : null, positionSize: typeof positionSize === "function" ? positionSize : null,
      riskReward: typeof riskReward === "function" ? riskReward : null };
  var Dx = ENG.D;

  var TYPES = ["trend", "ray", "xline", "vline", "hline", "hray", "channel", "arrow", "rect", "ellipse", "brush",
    "fib", "fibext", "measure", "long", "short", "text", "note", "plabel"];
  /** points the user places: 1 = one tap, 2 = drag / two clicks, 3 = three clicks, "free" = brush */
  var POINTS = { hline: 1, vline: 1, hray: 1, text: 1, note: 1, plabel: 1, trend: 2, ray: 2, xline: 2, arrow: 2, rect: 2, ellipse: 2,
    fib: 2, measure: 2, long: 2, short: 2, channel: 3, fibext: 3, brush: "free" };
  var GROUPS = [
    { id: "lines", key: "d_gLines", tools: ["trend", "ray", "xline", "hline", "hray", "vline", "channel", "arrow"] },
    { id: "shapes", key: "d_gShapes", tools: ["rect", "ellipse", "brush"] },
    { id: "fib", key: "d_gFib", tools: ["fib", "fibext"] },
    { id: "measure", key: "d_gMeasure", tools: ["measure"] },
    { id: "position", key: "d_gPosition", tools: ["long", "short"] },
    { id: "text", key: "d_gText", tools: ["text", "note", "plabel"] }
  ];
  var FIB_RET = [0, 0.236, 0.382, 0.5, 0.618, 0.705, 0.786, 1, 1.272, 1.618];
  var FIB_RET_ON = [true, true, true, true, true, false, true, true, false, false];
  var FIB_EXT = [0, 0.382, 0.618, 1, 1.272, 1.618, 2, 2.618];
  var FIB_EXT_ON = [true, false, true, true, true, true, false, false];
  var DASHES = ["solid", "dashed", "dotted"];
  var MAX_ITEMS = 500, MAX_BRUSH = 600, MAX_TEXT = 200;
  var DEFAULT_STYLE = { color: "#F59E0B", width: 1.5, dash: "solid", opacity: 1, fontSize: 13 };

  function num(x) { var n = Number(x); return isFinite(n) ? n : null; }
  function pt(o) {
    if (!o || typeof o !== "object") return null;
    var t = num(o.t), p = num(o.p);
    return t == null || p == null ? null : { t: Math.round(t), p: p };
  }
  function clamp(x, lo, hi, def) { var n = num(x); return n == null ? def : Math.max(lo, Math.min(hi, n)); }
  function str(s, max) { return typeof s === "string" ? s.slice(0, max) : ""; }
  function cleanStyle(s, legacyColor) {
    s = s && typeof s === "object" ? s : {};
    var color = typeof s.color === "string" && /^#[0-9a-fA-F]{6}$/.test(s.color) ? s.color
      : (typeof legacyColor === "string" && /^#[0-9a-fA-F]{6}$/.test(legacyColor) ? legacyColor : DEFAULT_STYLE.color);
    return {
      color: color,
      width: clamp(s.width, 1, 6, DEFAULT_STYLE.width),
      dash: DASHES.indexOf(s.dash) >= 0 ? s.dash : "solid",
      opacity: clamp(s.opacity, 0.1, 1, 1),
      fontSize: clamp(s.fontSize, 10, 28, DEFAULT_STYLE.fontSize)
    };
  }
  function defaultLevels(type) {
    var r = type === "fibext" ? FIB_EXT : FIB_RET, on = type === "fibext" ? FIB_EXT_ON : FIB_RET_ON;
    return r.map(function (x, i) { return { r: x, on: on[i] }; });
  }
  var uid = 0;
  function newId() { uid += 1; return "d" + Date.now().toString(36) + uid.toString(36) + Math.floor(Math.random() * 1296).toString(36); }

  /** Normalise one drawing; returns a clean copy or null. Never keeps unknown keys (stored data may be hostile). */
  function validate(d) {
    if (!d || typeof d !== "object" || TYPES.indexOf(d.type) < 0) return null;
    var a = pt(d.a);
    if (!a) return null;
    var o = { id: typeof d.id === "string" && /^[\w-]{1,40}$/.test(d.id) ? d.id : newId(), type: d.type, a: a,
      style: cleanStyle(d.style, d.color), tf: typeof d.tf === "string" && /^\d{1,3}[mhdw]$/.test(d.tf) ? d.tf : null,
      allTf: !!d.allTf, locked: !!d.locked, hidden: !!d.hidden };
    var n = POINTS[d.type];
    if (n === 2 || n === 3) { o.b = pt(d.b); if (!o.b) return null; }
    if (n === 3) { o.c = pt(d.c); if (!o.c) return null; }
    if (n === "free") {
      var pts = Array.isArray(d.pts) ? d.pts.slice(0, MAX_BRUSH).map(pt).filter(Boolean) : [];
      if (pts.length < 2) return null;
      o.pts = pts; o.a = pts[0];
    }
    if (d.type === "text" || d.type === "note") { o.text = str(d.text, MAX_TEXT).trim(); if (!o.text) return null; }
    if (d.type === "rect") o.extend = !!d.extend;
    if (d.type === "fib" || d.type === "fibext") {
      var def = defaultLevels(d.type);
      o.levels = Array.isArray(d.levels) && d.levels.length === def.length
        ? def.map(function (x, i) { return { r: x.r, on: !!(d.levels[i] && d.levels[i].on) }; }) : def;
    }
    if (d.type === "long" || d.type === "short") {
      o.tp = num(d.tp);
      if (o.tp == null) return null;
      // entry a.p, stop b.p, target tp must be on the right sides
      var L = d.type === "long";
      if (L ? !(o.b.p < o.a.p && o.tp > o.a.p) : !(o.b.p > o.a.p && o.tp < o.a.p)) return null;
    }
    return o;
  }
  function validateList(arr) {
    if (!Array.isArray(arr)) return [];
    var out = [], seen = {};
    for (var i = 0; i < arr.length && out.length < MAX_ITEMS; i++) {
      var v = validate(arr[i]);
      if (!v) continue;
      if (seen[v.id]) v.id = newId();
      seen[v.id] = 1;
      out.push(v);
    }
    return out;
  }

  // --------------------------------------------------------------- storage
  function storeKey(ex, base) { return "lw_drawings_" + ex + "_" + base; }
  function oldPrefix(ex, base) { return "lw_draw_" + ex + "_" + base + "_"; }
  /** Old v2.0 drawings (lw_draw_<ex>_<base>_<tf>, an array per timeframe) → items with tf. */
  function migrateOld(store, ex, base) {
    var pre = oldPrefix(ex, base), out = [], keys = [];
    for (var i = 0; i < store.length; i++) { var k = store.key(i); if (k && k.indexOf(pre) === 0) keys.push(k); }
    keys.sort().forEach(function (k) {
      var tf = k.slice(pre.length), arr;
      try { arr = JSON.parse(store.getItem(k)); } catch (e) { arr = null; }
      if (!Array.isArray(arr)) return;
      arr.forEach(function (d) {
        if (!d || typeof d !== "object") return;
        var c = { id: d.id, type: d.type, a: d.a, b: d.b, text: d.text, style: { color: d.color }, tf: tf };
        var v = validate(c);
        if (v) out.push(v);
      });
    });
    return { items: out, keys: keys };
  }
  /** Load the drawings of a market; migrates old keys once (they are kept as a backup until a save succeeds). */
  function load(store, ex, base) {
    var raw = null;
    try { raw = JSON.parse(store.getItem(storeKey(ex, base))); } catch (e) { raw = null; }
    if (raw && typeof raw === "object" && raw.v === 2) return { items: validateList(raw.items), migrated: 0 };
    var m = migrateOld(store, ex, base);
    if (!m.keys.length) return { items: [], migrated: 0 };
    var items = validateList(m.items);
    if (save(store, ex, base, items)) m.keys.forEach(function (k) { try { store.removeItem(k); } catch (e) {} });
    return { items: items, migrated: items.length };
  }
  function save(store, ex, base, items) {
    try { store.setItem(storeKey(ex, base), JSON.stringify({ v: 2, items: items })); return true; } catch (e) { return false; }
  }
  function visibleOn(d, tf) { return !d.hidden && (d.allTf || !d.tf || d.tf === tf); }

  // --------------------------------------------------------------- history
  function History(limit) { this.limit = limit || 100; this.past = []; this.future = []; }
  History.prototype.record = function (state) {
    this.past.push(JSON.stringify(state));
    if (this.past.length > this.limit) this.past.shift();
    this.future = [];
  };
  History.prototype.undo = function (current) {
    if (!this.past.length) return null;
    this.future.push(JSON.stringify(current));
    return JSON.parse(this.past.pop());
  };
  History.prototype.redo = function (current) {
    if (!this.future.length) return null;
    this.past.push(JSON.stringify(current));
    return JSON.parse(this.future.pop());
  };
  History.prototype.canUndo = function () { return this.past.length > 0; };
  History.prototype.canRedo = function () { return this.future.length > 0; };
  History.prototype.clear = function () { this.past = []; this.future = []; };

  // ----------------------------------------------------------------- magnet
  /** Snap a price to the candle's O/H/L/C. mode "off" | "weak" | "strong"; weak snaps only within tol (price units). */
  function snap(p, candle, mode, tol) {
    if (!candle || mode === "off" || !mode) return { p: p, snapped: null };
    var best = null, bd = Infinity;
    [["o", candle.o], ["h", candle.h], ["l", candle.l], ["c", candle.c]].forEach(function (k) {
      var v = Number(k[1]), d = Math.abs(v - p);
      if (isFinite(v) && d < bd) { bd = d; best = { k: k[0], v: v }; }
    });
    if (!best) return { p: p, snapped: null };
    if (mode === "weak" && !(bd <= tol)) return { p: p, snapped: null };
    return { p: best.v, snapped: best.k };
  }

  // ------------------------------------------------------------- Fibonacci
  /** Retracement: level r sits at b − (b − a)·r (0 = end point b, 1 = start a), like the old tool. */
  function fibPrices(d) {
    var lv = d.levels || defaultLevels(d.type), out = [];
    lv.forEach(function (x) {
      if (!x.on) return;
      var price = d.type === "fibext" ? d.c.p + (d.b.p - d.a.p) * x.r : d.b.p + (d.a.p - d.b.p) * x.r;
      out.push({ r: x.r, price: price });
    });
    return out;
  }

  // ---------------------------------------------------------------- measure
  /** Δ price, Δ %, number of candles and duration between two points – exact decimals, rounded to dec places. */
  function measure(a, b, tfMs, dec) {
    var dp = Math.max(0, Math.min(10, dec == null ? 2 : dec));
    var pa = Dx(Number(a.p).toFixed(dp)), pb = Dx(Number(b.p).toFixed(dp));
    var diff = pb.sub(pa);
    var pct = pa.isZero() ? null : diff.div(pa).mul(Dx("100"));
    var ms = Math.abs(Math.round(b.t) - Math.round(a.t));
    var bars = tfMs > 0 ? Math.round(ms / tfMs) : 0;
    return { dPrice: diff.toFixed(dp), dPct: pct == null ? null : pct.toFixed(2), bars: bars, ms: ms, up: diff.cmp(Dx("0")) >= 0 };
  }
  function duration(ms) {
    var m = Math.round(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mi = m % 60;
    return (d ? d + "d " : "") + (d || h ? h + "h " : "") + (d ? "" : mi + "m");
  }

  // ---------------------------------------------------------- position tool
  /** Same numbers as the calculator / order form: positionSize (quantity, risk with fees + slippage) and
      riskReward (CRV). In: side, entry, stop, tp, equity, riskPct, feePct (taker %, per side), slipBps, step, minQty,
      minNotional, dec (price decimals). All money values are USDT strings. */
  function position(o) {
    var dec = Math.max(0, Math.min(10, o.dec == null ? 2 : o.dec));
    var f = function (x) { return Dx(Number(x).toFixed(dec)).toFixed(dec); };
    var entry = f(o.entry), stop = f(o.stop), tp = f(o.tp), side = o.side === "SHORT" ? "SHORT" : "LONG";
    var fee = o.feePct == null || o.feePct === "" ? null : Dx(String(o.feePct)).div(Dx("100")).toPlain();
    var costs = { entryFee: fee, exitFee: fee, slippageBps: o.slipBps == null || o.slipBps === "" ? null : String(o.slipBps) };
    var ps = ENG.positionSize({ side: side, equity: String(o.equity), riskPercent: String(o.riskPct), entry: entry, stop: stop,
      qtyStep: o.step || null, minQty: o.minQty || null, minNotional: o.minNotional || null, costs: costs });
    var rr = ENG.riskReward({ side: side, entry: entry, stop: stop, takeProfit: tp, costs: costs });
    var E = Dx(entry), H = Dx("100");
    var slDist = E.sub(Dx(stop)).abs(), tpDist = Dx(tp).sub(E).abs();
    var q = ps.quantity;
    var reward = q.mul(rr.netRewardPU);
    return {
      side: side, entry: entry, stop: stop, tp: tp,
      qty: q.toPlain(), notional: ps.notional.toFixed(2),
      riskBudget: ps.riskBudget.toFixed(2), risk: ps.netRisk.toFixed(2), reward: reward.toFixed(2),
      fees: ps.fees.toFixed(2), slippage: ps.slippage.toFixed(2),
      crv: rr.grossRR.toFixed(2), crvNet: rr.netRR == null ? null : rr.netRR.toFixed(2),
      slDist: slDist.toFixed(dec), slPct: slDist.div(E).mul(H).toFixed(2),
      tpDist: tpDist.toFixed(dec), tpPct: tpDist.div(E).mul(H).toFixed(2),
      warnings: ps.warnings.concat(rr.warnings.filter(function (w) { return ps.warnings.indexOf(w) < 0; }))
    };
  }
  /** Default stop / target for a new position box from two points: entry = a, stop = b, target = 2 × distance. */
  function newPosition(type, a, b) {
    var L = type === "long", dist = Math.abs(b.p - a.p) || Math.abs(a.p) * 0.01;
    var stop = L ? a.p - dist : a.p + dist, tp = L ? a.p + 2 * dist : a.p - 2 * dist;
    return { type: type, a: { t: a.t, p: a.p }, b: { t: Math.max(b.t, a.t + 1), p: stop }, tp: tp };
  }

  // ------------------------------------------------------------ export / import
  function exportJson(items, meta) {
    return JSON.stringify({ app: "lotwise", kind: "drawings", v: 2, ex: meta && meta.ex || "", base: meta && meta.base || "",
      exported: new Date().toISOString(), items: validateList(items) }, null, 1);
  }
  /** Parse an exported file; returns { items, ex, base } with fresh ids, or throws Error("DRAW_FILE"). */
  function importJson(text) {
    var j;
    try { j = JSON.parse(String(text).slice(0, 2e6)); } catch (e) { throw new Error("DRAW_FILE"); }
    var arr = Array.isArray(j) ? j : (j && j.kind === "drawings" && Array.isArray(j.items) ? j.items : null);
    if (!arr) throw new Error("DRAW_FILE");
    var items = validateList(arr).map(function (d) { d.id = newId(); return d; });
    return { items: items, ex: j && typeof j.ex === "string" ? j.ex.slice(0, 20) : "", base: j && typeof j.base === "string" ? j.base.slice(0, 20) : "" };
  }

  // ------------------------------------------------------------------ editing
  function clone(d) { return JSON.parse(JSON.stringify(d)); }
  /** Copy shifted by dt / dp with a new id (duplicate and paste). */
  function shifted(d, dt, dp) {
    var c = clone(d);
    c.id = newId(); c.locked = false;
    ["a", "b", "c"].forEach(function (k) { if (c[k]) { c[k].t += dt; c[k].p += dp; } });
    if (c.pts) c.pts.forEach(function (q) { q.t += dt; q.p += dp; });
    if (c.tp != null) c.tp += dp;
    return c;
  }
  function moveLayer(items, id, dir) {
    var i = -1;
    for (var k = 0; k < items.length; k++) if (items[k].id === id) i = k;
    if (i < 0) return false;
    var j = dir > 0 ? i + 1 : i - 1;
    if (j < 0 || j >= items.length) return false;
    var x = items[i]; items[i] = items[j]; items[j] = x;
    return true;
  }

  var api = { TYPES: TYPES, POINTS: POINTS, GROUPS: GROUPS, DASHES: DASHES, DEFAULT_STYLE: DEFAULT_STYLE, MAX_ITEMS: MAX_ITEMS,
    validate: validate, validateList: validateList, storeKey: storeKey, migrateOld: migrateOld, load: load, save: save,
    visibleOn: visibleOn, History: History, snap: snap, fibPrices: fibPrices, defaultLevels: defaultLevels,
    measure: measure, duration: duration, position: position, newPosition: newPosition,
    exportJson: exportJson, importJson: importJson, shifted: shifted, moveLayer: moveLayer, clone: clone, newId: newId, cleanStyle: cleanStyle };
  root.LotwiseDraw = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : this);
