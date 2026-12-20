/**
 * Lotwise v4.3.0 – a calm chart, even with every switch on. Pure functions, no DOM (unit-tested in tests/chart_clean_test.js).
 *
 *  - Priorities: every mark gets 1 (structure break, active zone near the price) … 5 (old / far details).
 *  - Budget: at most N labels and M zones in the visible area (detail level Few / Normal / All = 6 / 12 / 20 labels,
 *    3 / 6 / 10 zones). The rest is hidden and can be reached with hover / tap.
 *  - Label engine: one placement for ALL labels (SMC, patterns, candles, liquidity, day lines …): no overlaps, never on
 *    a candle body or another reserved box; a label that has to move gets a thin leader line, otherwise it is hidden.
 *  - Zones: overlapping zones (also of different types) become ONE zone with a combined label ("FVG + OB ↓"); only the
 *    nearest zones above / below the price.
 *  - Fixed colours: one colour per category; the legend uses the same colours and symbols as the chart.
 *  - Templates: Beginner, SMC, Supply & Demand, Patterns, Day trading, Order flow, Everything (tidy).
 * Learning aid – it only decides what is drawn, never what it means.
 */
(function (root) {
  "use strict";

  /** One colour per category (direction is shown with an arrow, never with a colour). */
  var COLORS = {
    struct: "#C9CFCB", bos: "#F59E0B", choch: "#E4E8E5", fvg: "#60A5FA", ob: "#C084FC", brk: "#F472B6",
    demand: "#35C982", supply: "#EF4444", liq: "#22D3EE", idm: "#A3E635", pd: "#C9CFCB", ote: "#FDBA74",
    pattern: "#2DD4BF", candle: "#E879F9", day: "#94A3B8", orb: "#A5B4FC", news: "#FB7185", vwap: "#FACC15",
    vp: "#94A3B8", poc: "#F8FAFC", asia: "#60A5FA", london: "#C084FC", newyork: "#F59E0B"
  };
  var RGB = {};
  Object.keys(COLORS).forEach(function (k) {
    var h = COLORS[k].slice(1);
    RGB[k] = [0, 2, 4].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }).join(",");
  });

  /** Detail level → how much is drawn at the same time. */
  var BUDGET = { few: { labels: 6, zones: 3 }, normal: { labels: 12, zones: 6 }, all: { labels: 20, zones: 10 } };
  /** small = phone-sized plot: two thirds of the budget (a narrow chart holds fewer marks) */
  function budget(level, small) {
    var b = BUDGET[level] || BUDGET.normal;
    return small ? { labels: Math.round(b.labels * 2 / 3), zones: Math.round(b.zones * 2 / 3) } : { labels: b.labels, zones: b.zones };
  }

  /** Uniform label font: readable on a phone. */
  function fontSize(plotWidth) { return plotWidth < 560 ? 12 : 11; }

  function overlap(a, b, pad) {
    var p = pad || 0;
    return a.x < b.x + b.w + p && a.x + a.w + p > b.x && a.y < b.y + b.h + p && a.y + a.h + p > b.y;
  }

  /** Sort key: priority first (1 = most important), then the newer / nearer mark (higher order wins). */
  function byPrio(a, b) { return (a.prio || 3) - (b.prio || 3) || (b.order || 0) - (a.order || 0); }

  /**
   * Place labels.
   * reqs: [{ text, w, h, bx, by (wanted top-left), ax, ay (anchor = the thing it describes), dir (-1 up / +1 down),
   *          prio 1..5, order, col, cat, … }]
   * area: { w, h } (the price area); obstacles: boxes that must stay free; blocked(box): extra test (candle bodies).
   * max: label budget. Returns { placed: [req + x, y, leader], hidden: [req] } – hidden = over budget or no free place.
   */
  function layout(reqs, area, obstacles, max, blocked) {
    var placed = [], hidden = [];
    var obs = (obstacles || []).filter(function (o) { return o && o.w > 0 && o.h > 0; });
    var list = (reqs || []).slice().sort(byPrio);
    var limit = max == null ? Infinity : max;
    list.forEach(function (r) {
      if (placed.length >= limit || r.w > area.w - 4) { hidden.push(r); return; }
      var dir = r.dir || -1, step = r.h + 2, ok = null;
      var dxs = [0, -(r.w / 2 + 4), r.w / 2 + 4, -(r.w + 8), r.w + 8];
      var dys = [];
      for (var k = 0; k <= 5; k++) dys.push(dir * k * step);
      for (var k2 = 1; k2 <= 3; k2++) dys.push(-dir * k2 * step);
      for (var a = 0; a < dys.length && !ok; a++) {
        for (var b = 0; b < dxs.length && !ok; b++) {
          var box = { x: Math.round(Math.max(2, Math.min(area.w - r.w - 2, r.bx + dxs[b]))), y: Math.round(r.by + dys[a]), w: r.w, h: r.h };
          if (box.y < 1 || box.y + box.h > area.h - 1) continue;
          if (placed.some(function (p) { return overlap(box, p, 2); })) continue;
          if (obs.some(function (o) { return overlap(box, o, 1); })) continue;
          if (blocked && blocked(box, r)) continue;
          ok = box;
        }
      }
      // important marks (priority 1–2): if no place near the anchor is free, the nearest free row of the price area
      // (the leader line shows where it belongs)
      if (!ok && (r.prio || 3) <= 2) {
        var best = null, bestD = Infinity;
        var ax = r.ax != null ? r.ax : r.bx + r.w / 2, ay = r.ay != null ? r.ay : r.by + r.h / 2;
        var xs = [r.bx, ax - r.w / 2, ax - r.w - 6, ax + 6, 2, area.w - r.w - 2];
        for (var yy = 1; yy + r.h <= area.h - 1; yy += r.h + 2) {
          for (var xi = 0; xi < xs.length; xi++) {
            var bx2 = { x: Math.round(Math.max(2, Math.min(area.w - r.w - 2, xs[xi]))), y: yy, w: r.w, h: r.h };
            var dd = Math.hypot(bx2.x + r.w / 2 - ax, bx2.y + r.h / 2 - ay);
            if (dd >= bestD) continue;
            if (placed.some(function (p) { return overlap(bx2, p, 2); })) continue;
            if (obs.some(function (o) { return overlap(bx2, o, 1); })) continue;
            if (blocked && blocked(bx2, r)) continue;
            best = bx2; bestD = dd;
          }
        }
        ok = best;
      }
      if (!ok) { hidden.push(r); return; }
      var p = {};
      for (var key in r) p[key] = r[key];
      p.x = ok.x; p.y = ok.y;
      // moved away from where it belongs → thin leader line from the box to the anchor
      if (r.ax != null && r.ay != null) {
        var cx = Math.max(p.x, Math.min(p.x + p.w, r.ax)), cy = Math.max(p.y, Math.min(p.y + p.h, r.ay));
        var dist = Math.hypot(cx - r.ax, cy - r.ay);
        p.leader = dist > 10 ? { x0: r.ax, y0: r.ay, x1: cx, y1: cy } : null;
      }
      placed.push(p);
    });
    return { placed: placed, hidden: hidden };
  }

  /** Hidden labels near a pointer (hover / tap) – nearest first, at most n. */
  function nearHidden(hidden, x, y, radius, n) {
    var R = radius || 28;
    return (hidden || []).map(function (r) {
      var ax = r.ax != null ? r.ax : r.bx + r.w / 2, ay = r.ay != null ? r.ay : r.by + r.h / 2;
      return { r: r, d: Math.hypot(ax - x, ay - y) };
    }).filter(function (o) { return o.d <= R; }).sort(function (a, b) { return a.d - b.d; }).slice(0, n || 3).map(function (o) { return o.r; });
  }

  var TYPE_RANK = { sd: 0, ob: 1, brk: 2, fvg: 3, orb: 4 };
  function rank(z) { return TYPE_RANK[z.type] != null ? TYPE_RANK[z.type] : 9; }
  var SHORT = { fvg: "FVG", ob: "OB", brk: "BRK", orb: "ORB" };
  function shortName(z) {
    if (z.type === "sd") return (z.src && z.src.type) || (z.dir === "up" ? "DZ" : "SZ");
    return SHORT[z.type] || String(z.type || "").toUpperCase();
  }
  /** Label of a (merged) zone: "FVG + OB ↓" (one direction) or "FVG ↑ + OB ↓" (mixed). */
  function zoneLabel(members) {
    var ms = members.slice().sort(function (a, b) { return rank(a) - rank(b) || a.start - b.start; });
    var dirs = {}; ms.forEach(function (m) { dirs[m.dir] = 1; });
    var names = [], seen = {};
    var one = Object.keys(dirs).length === 1;
    ms.forEach(function (m) {
      var nm = shortName(m) + (one ? "" : " " + (m.dir === "up" ? "↑" : "↓"));
      if (seen[nm]) return; seen[nm] = 1; names.push(nm);
    });
    return names.join(" + ") + (one ? " " + (ms[0].dir === "up" ? "↑" : "↓") : "");
  }

  /**
   * Merge zones that overlap in price AND time (also of different types) into one zone.
   * zones: [{ top, bottom, start, end, type, dir, active, … }]. Only zones of the same state (active / history) merge.
   * Returns [{ top, bottom, start, end, type (of the leading member), dir, active, members, label }].
   */
  function mergeZones(zones) {
    var list = (zones || []).map(function (z) {
      return { top: Math.max(z.top, z.bottom), bottom: Math.min(z.top, z.bottom), start: z.start, end: z.end, active: !!z.active, members: [z] };
    });
    var changed = true;
    while (changed) {
      changed = false;
      for (var i = 0; i < list.length && !changed; i++) {
        for (var j = i + 1; j < list.length && !changed; j++) {
          var a = list[i], b = list[j];
          if (a.active !== b.active) continue;
          var price = a.bottom <= b.top && b.bottom <= a.top;
          var time = a.start <= b.end && b.start <= a.end;
          if (!price || !time) continue;
          a.top = Math.max(a.top, b.top); a.bottom = Math.min(a.bottom, b.bottom);
          a.start = Math.min(a.start, b.start); a.end = Math.max(a.end, b.end);
          a.members = a.members.concat(b.members);
          list.splice(j, 1); changed = true;
        }
      }
    }
    return list.map(function (m) {
      var lead = m.members.slice().sort(function (a, b) { return rank(a) - rank(b); })[0];
      m.type = lead.type; m.dir = lead.dir; m.lead = lead; m.label = zoneLabel(m.members);
      m.id = m.members.map(function (z) { return z.id || z.type + ":" + z.start; }).join("|");
      return m;
    });
  }

  /**
   * Zones to draw: the nearest active zones above and below the price (alternating, nearest first); with "history"
   * (finished zones in the list) a third of the budget goes to the newest finished ones. max = zone budget.
   */
  function pickZones(zones, price, max) {
    var act = zones.filter(function (z) { return z.active; }), old = zones.filter(function (z) { return !z.active; });
    act.forEach(function (z) {
      z.dist = z.bottom > price ? z.bottom - price : z.top < price ? price - z.top : 0;
      z.side = z.bottom > price ? "above" : z.top < price ? "below" : "at";
    });
    var at = act.filter(function (z) { return z.side === "at"; });
    var up = act.filter(function (z) { return z.side === "above"; }).sort(function (a, b) { return a.dist - b.dist; });
    var dn = act.filter(function (z) { return z.side === "below"; }).sort(function (a, b) { return a.dist - b.dist; });
    // "history" on: a third of the budget is kept for the newest finished zones, so the switch always shows something
    var reserve = old.length ? Math.min(old.length, Math.max(1, Math.floor(max / 3))) : 0;
    var room = max - reserve;
    var out = at.slice(0, room);
    while (out.length < room && (up.length || dn.length)) {
      if (dn.length) out.push(dn.shift());
      if (out.length < room && up.length) out.push(up.shift());
    }
    old.sort(function (a, b) { return b.end - a.end; });
    while (out.length < max && old.length) out.push(old.shift());
    return out;
  }

  /** Templates: which switches are on. Keys: learn* = SMC switches, pat_* = patterns & day trading, of_* = order flow. */
  var TEMPLATES = {
    beginner: { density: "few", on: ["learnStruct", "learnSd"] },
    smc: { density: "normal", on: ["learnStruct", "learnFvg", "learnOb", "learnBrk", "learnLiq", "learnPd", "learnIdm"] },
    sd: { density: "normal", on: ["learnStruct", "learnSd"] },
    patterns: { density: "normal", on: ["learnStruct", "pat_chart", "pat_candle"] },
    day: { density: "normal", on: ["pat_day", "pat_ses", "pat_orb", "pat_mtf", "pat_news", "of_vwap"] },
    orderflow: { density: "normal", on: ["of_vp", "of_vwap", "of_fp", "of_cvd", "of_book"] },
    all: { density: "normal", on: ["learnStruct", "learnFvg", "learnOb", "learnSd", "learnBrk", "learnLiq", "learnPd", "learnIdm",
      "pat_chart", "pat_candle", "pat_day", "pat_ses", "pat_orb", "pat_mtf", "pat_liq", "pat_news", "pat_cost", "of_vp", "of_vwap", "of_fp", "of_cvd", "of_book"] }
  };
  var TEMPLATE_ORDER = ["beginner", "smc", "sd", "patterns", "day", "orderflow", "all"];
  /** Every switch a template can set (the others are left as they are). */
  var SWITCHES = TEMPLATES.all.on.slice();

  var api = {
    COLORS: COLORS, RGB: RGB, BUDGET: BUDGET, budget: budget, fontSize: fontSize, overlap: overlap, layout: layout,
    nearHidden: nearHidden, mergeZones: mergeZones, zoneLabel: zoneLabel, pickZones: pickZones,
    TEMPLATES: TEMPLATES, TEMPLATE_ORDER: TEMPLATE_ORDER, SWITCHES: SWITCHES
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseClean = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
