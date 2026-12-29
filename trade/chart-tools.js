/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  if (typeof chart === "undefined" || typeof LotwisePro === "undefined" || typeof LotwiseProMath === "undefined" || typeof LotwiseDraw === "undefined") return;
  var P = LotwisePro, M = LotwiseProMath, t = P.t, DC = LotwiseDraw;
  var DI = window.LotwiseDrawI18n;
  function dt(k, v) {
    return DI ? DI.t(k, v) : k;
  }
  var COLORS = ["#F59E0B", "#3B82F6", "#22C55E", "#EF4444", "#E6ECF7", "#A78BFA"];
  var IND = [
    { id: "ema20", label: "EMA 20", color: "#F59E0B" },
    { id: "ema50", label: "EMA 50", color: "#3B82F6" },
    { id: "ema200", label: "EMA 200", color: "#A78BFA" },
    { id: "vwap", label: "VWAP", color: "#22D3EE" },
    { id: "rsi", label: "RSI 14", color: "#FCA5A5" },
    { id: "atr", label: "ATR 14", color: "#FDE68A" }
  ];
  var ICON = {
    move: "↖",
    trend: "╱",
    ray: "↗",
    xline: "⤢",
    vline: "│",
    hline: "―",
    hray: "→",
    channel: "⫽",
    arrow: "➚",
    rect: "▭",
    ellipse: "◯",
    brush: "✎",
    fib: "Fib",
    fibext: "Ext",
    measure: "⇕",
    long: "L▲",
    short: "S▼",
    text: "T",
    note: "N",
    plabel: "$"
  };
  var MENUS = [
    { id: "lines", key: "g_lines", tools: ["trend", "ray", "xline", "hline", "hray", "vline", "channel", "arrow"] },
    { id: "shapes", key: "g_shapes", tools: ["rect", "ellipse", "brush"] },
    { id: "fib", key: "g_fib", tools: ["fib", "fibext"] },
    { id: "text", key: "g_text", tools: ["text", "note", "plabel"] }
  ];
  var BAR_ORDER = ["move", "@lines", "@shapes", "@fib", "measure", "long", "short", "@text"];
  function ls(k, def) {
    try {
      var v = JSON.parse(localStorage.getItem(k));
      return v == null ? def : v;
    } catch (e) {
      return def;
    }
  }
  function lsSet(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {
    }
  }
  var S = {
    tool: null,
    style: DC.cleanStyle(ls("lw_chart_style", null)),
    drawings: [],
    key: null,
    ex: null,
    base: null,
    sel: null,
    draft: null,
    hoverPt: null,
    moving: null,
    slDrag: null,
    pendingStops: null,
    ind: ls("lw_chart_ind", {}),
    tf2: ls("lw_chart_tf2", ""),
    magnet: ls("lw_chart_magnet", "off"),
    clip: null,
    taskDrawings: [],
    hist: new DC.History(100),
    touchAt: 0,
    press: null
  };
  if (["off", "weak", "strong"].indexOf(S.magnet) < 0) S.magnet = "off";
  Object.defineProperty(S, "color", { get: function() {
    return S.style.color;
  }, set: function(c) {
    S.style.color = c;
  } });
  if (typeof S.ind !== "object" || !S.ind) S.ind = {};
  function meta() {
    if (typeof mode !== "undefined" && mode === "replay" && typeof replayMeta !== "undefined" && replayMeta) return replayMeta;
    return { ex: $("#ex").value, base: base(), tf: tf() };
  }
  function curTf() {
    return meta().tf;
  }
  function ensureLoaded() {
    var m = meta(), k = m.ex + "|" + m.base;
    if (k === S.key) return;
    S.key = k;
    S.ex = m.ex;
    S.base = m.base;
    var r = DC.load(localStorage, m.ex, m.base);
    S.drawings = r.items;
    S.sel = null;
    S.draft = null;
    S.moving = null;
    S.hist.clear();
    if (r.migrated && typeof message === "function") message(dt("migrated", { n: r.migrated }), true);
    updateUi();
  }
  function persist() {
    if (S.ex != null) DC.save(localStorage, S.ex, S.base, S.drawings);
    renderList();
  }
  function byId(id) {
    for (var i = 0; i < S.drawings.length; i++) if (S.drawings[i].id === id) return S.drawings[i];
    return null;
  }
  function selected() {
    return S.sel ? byId(S.sel) : null;
  }
  function shown(d) {
    return DC.visibleOn(d, curTf());
  }
  function mutate(fn) {
    S.hist.record(S.drawings);
    fn();
    persist();
    updateUi();
    chart.draw();
  }
  function undo() {
    var prev = S.hist.undo(S.drawings);
    if (!prev) return;
    S.drawings = prev;
    if (S.sel && !byId(S.sel)) S.sel = null;
    persist();
    updateUi();
    chart.draw();
  }
  function redo() {
    var nxt = S.hist.redo(S.drawings);
    if (!nxt) return;
    S.drawings = nxt;
    if (S.sel && !byId(S.sel)) S.sel = null;
    persist();
    updateUi();
    chart.draw();
  }
  function tfNow() {
    return chart.tf || 6e4;
  }
  function idxOfT(tm) {
    var d = chart.data, n = d.length, ms = tfNow();
    if (!n) return null;
    if (tm >= d[n - 1].t) return n - 1 + (tm - d[n - 1].t) / ms;
    if (tm <= d[0].t) return (tm - d[0].t) / ms;
    var lo = 0, hi = n - 1;
    while (hi - lo > 1) {
      var mid = lo + hi >> 1;
      if (d[mid].t <= tm) lo = mid;
      else hi = mid;
    }
    return lo + (tm - d[lo].t) / Math.max(1, d[hi].t - d[lo].t);
  }
  function X(tm, g) {
    var i = idxOfT(tm);
    return i == null ? 0 : g.xOf(i);
  }
  function Y(p, g) {
    return g.y(p);
  }
  function tOfX(x, g) {
    var d = chart.data, n = d.length, ms = tfNow();
    var i = n - 1 - chart.offset - (g.pw - chart.rightPad() - x) / chart.bw;
    if (i >= n - 1) return Math.round(d[n - 1].t + (i - (n - 1)) * ms);
    if (i <= 0) return Math.round(d[0].t + i * ms);
    var k = Math.floor(i);
    return Math.round(d[k].t + (i - k) * (d[k + 1].t - d[k].t));
  }
  function pOfY(yy, g) {
    return g.hi - (yy - g.top) / g.h * (g.hi - g.lo);
  }
  function dec() {
    return Math.max(0, Math.min(8, typeof pd === "function" ? pd() : 2));
  }
  function fmtP(p) {
    return Number(p).toFixed(dec());
  }
  function snapPt(p, g) {
    var raw = { t: tOfX(p.x, g), p: pOfY(p.y, g) };
    if (S.magnet === "off" || !chart.data.length) return raw;
    var i = Math.round(idxOfT(raw.t));
    if (i < 0 || i >= chart.data.length) return raw;
    var c = chart.data[i], tol = 14 * (g.hi - g.lo) / g.h;
    var r = DC.snap(raw.p, { o: +c.o, h: +c.h, l: +c.l, c: +c.c }, S.magnet, tol);
    return r.snapped ? { t: c.t, p: r.p } : raw;
  }
  function distSeg(px, py, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy;
    var u = L ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / L)) : 0;
    var cx = x1 + u * dx, cy = y1 + u * dy;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
  }
  function far(x1, y1, x2, y2, k) {
    return [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];
  }
  function lineP(d, tm) {
    return d.b.t === d.a.t ? d.a.p : d.a.p + (d.b.p - d.a.p) * (tm - d.a.t) / (d.b.t - d.a.t);
  }
  function chanOff(d) {
    return d.c ? d.c.p - lineP(d, d.c.t) : 0;
  }
  function screen(d, g) {
    var o = { xa: X(d.a.t, g), ya: Y(d.a.p, g) };
    if (d.b) {
      o.xb = X(d.b.t, g);
      o.yb = Y(d.b.p, g);
    }
    if (d.c) {
      o.xc = X(d.c.t, g);
      o.yc = Y(d.c.p, g);
    }
    return o;
  }
  function textBox(d, g) {
    var fs = d.style.fontSize, s = screen(d, g), txt = d.type === "plabel" ? fmtP(d.a.p) : String(d.text || "");
    var lines = d.type === "note" ? wrapText(txt, 26) : [txt];
    var w = 8 + Math.max.apply(null, lines.map(function(l) {
      return l.length;
    })) * fs * 0.58, h2 = lines.length * (fs + 4) + 6;
    if (d.type === "text") return { x: s.xa - 3, y: s.ya - fs - 2, w, h: fs + 8, lines };
    return { x: s.xa + (d.type === "plabel" ? 8 : 0), y: s.ya - h2 / 2, w: w + 6, h: h2, lines };
  }
  function wrapText(s, n) {
    var out = [], line = "";
    s.split(/\s+/).forEach(function(w) {
      if ((line + " " + w).trim().length > n && line) {
        out.push(line);
        line = w;
      } else line = (line + " " + w).trim();
    });
    if (line) out.push(line);
    return out.slice(0, 8);
  }
  function posBox(d, g) {
    var s = screen(d, g), x1 = Math.min(s.xa, s.xb), x2 = Math.max(s.xa, s.xb, x1 + 40);
    return { x1, x2, yE: s.ya, yS: Y(d.b.p, g), yT: Y(d.tp, g) };
  }
  function fibX(d, g) {
    var s = screen(d, g);
    if (d.type === "fibext") {
      var w = Math.max(60, Math.abs(s.xb - s.xa));
      return [s.xc, s.xc + w];
    }
    var x1 = Math.min(s.xa, s.xb);
    return [x1, Math.max(s.xa, s.xb, x1 + 60)];
  }
  function hitOne(d, p, g, tol) {
    var s = screen(d, g), i, x1, x2, y1, y2;
    switch (d.type) {
      case "hline":
        return Math.abs(p.y - s.ya) <= tol;
      case "hray":
        return p.x >= s.xa - tol && Math.abs(p.y - s.ya) <= tol;
      case "vline":
        return Math.abs(p.x - s.xa) <= tol;
      case "trend":
      case "arrow":
      case "measure-line":
        return distSeg(p.x, p.y, s.xa, s.ya, s.xb, s.yb) <= tol;
      case "ray": {
        var f = far(s.xa, s.ya, s.xb, s.yb, 400);
        return distSeg(p.x, p.y, s.xa, s.ya, f[0], f[1]) <= tol;
      }
      case "xline": {
        var f1 = far(s.xa, s.ya, s.xb, s.yb, 400), f0 = far(s.xa, s.ya, s.xb, s.yb, -400);
        return distSeg(p.x, p.y, f0[0], f0[1], f1[0], f1[1]) <= tol;
      }
      case "channel": {
        var off = chanOff(d), ya2 = Y(d.a.p + off, g), yb2 = Y(d.b.p + off, g);
        if (distSeg(p.x, p.y, s.xa, s.ya, s.xb, s.yb) <= tol || distSeg(p.x, p.y, s.xa, ya2, s.xb, yb2) <= tol) return true;
        if (p.x < Math.min(s.xa, s.xb) || p.x > Math.max(s.xa, s.xb)) return false;
        var u = (p.x - s.xa) / (s.xb - s.xa || 1), yl = s.ya + (s.yb - s.ya) * u, yh = ya2 + (yb2 - ya2) * u;
        return p.y >= Math.min(yl, yh) && p.y <= Math.max(yl, yh);
      }
      case "rect":
      case "measure":
        x1 = Math.min(s.xa, s.xb);
        x2 = d.extend ? g.pw : Math.max(s.xa, s.xb);
        y1 = Math.min(s.ya, s.yb);
        y2 = Math.max(s.ya, s.yb);
        return p.x >= x1 - tol && p.x <= x2 + tol && p.y >= y1 - tol && p.y <= y2 + tol;
      case "ellipse": {
        var cx = (s.xa + s.xb) / 2, cy = (s.ya + s.yb) / 2, rx = Math.max(4, Math.abs(s.xb - s.xa) / 2), ry = Math.max(4, Math.abs(s.yb - s.ya) / 2);
        var q = Math.pow((p.x - cx) / (rx + tol), 2) + Math.pow((p.y - cy) / (ry + tol), 2);
        return q <= 1;
      }
      case "brush":
        for (i = 1; i < d.pts.length; i++) if (distSeg(p.x, p.y, X(d.pts[i - 1].t, g), Y(d.pts[i - 1].p, g), X(d.pts[i].t, g), Y(d.pts[i].p, g)) <= tol) return true;
        return false;
      case "fib":
      case "fibext": {
        var fx = fibX(d, g);
        if (p.x < fx[0] - tol || p.x > fx[1] + tol) return false;
        var lv = DC.fibPrices(d);
        for (i = 0; i < lv.length; i++) if (Math.abs(p.y - Y(lv[i].price, g)) <= tol) return true;
        return false;
      }
      case "long":
      case "short": {
        var b = posBox(d, g);
        return p.x >= b.x1 - tol && p.x <= b.x2 + tol && p.y >= Math.min(b.yS, b.yT) - tol && p.y <= Math.max(b.yS, b.yT) + tol;
      }
      case "text":
      case "note":
      case "plabel": {
        var tb = textBox(d, g);
        return p.x >= tb.x - tol / 2 && p.x <= tb.x + tb.w + tol / 2 && p.y >= tb.y - tol / 2 && p.y <= tb.y + tb.h + tol / 2;
      }
    }
    return false;
  }
  function hitDrawing(p, g, tol) {
    for (var i = S.drawings.length - 1; i >= 0; i--) {
      var d = S.drawings[i];
      if (shown(d) && hitOne(d, p, g, tol)) return d;
    }
    return null;
  }
  function handles(d, g) {
    var s = screen(d, g), h2 = [];
    if (d.type === "long" || d.type === "short") {
      var b = posBox(d, g);
      return [{ k: "entry", x: b.x1, y: b.yE }, { k: "stop", x: b.x1, y: b.yS }, { k: "tp", x: b.x1, y: b.yT }, { k: "right", x: b.x2, y: b.yE }];
    }
    if (d.type === "hline") return [{ k: "a", x: g.pw / 2, y: s.ya }];
    if (d.type === "vline") return [{ k: "a", x: s.xa, y: g.ph / 2 }];
    if (d.type === "brush") return [];
    if (d.type === "text" || d.type === "note" || d.type === "plabel") return [{ k: "a", x: s.xa, y: s.ya }];
    h2.push({ k: "a", x: s.xa, y: s.ya });
    if (d.b) h2.push({ k: "b", x: s.xb, y: s.yb });
    if (d.c) h2.push({ k: "c", x: s.xc, y: s.yc });
    return h2;
  }
  function hitHandle(d, p, g, tol) {
    var hs = handles(d, g), best = null, bd = tol + 1;
    hs.forEach(function(q) {
      var dd = Math.hypot(p.x - q.x, p.y - q.y);
      if (dd <= tol && dd < bd) {
        best = q;
        bd = dd;
      }
    });
    return best;
  }
  function stopLines() {
    return (chart.lines || []).filter(function(l) {
      return /^(SL|TP\d*)$/.test(l.label) && !(l.dash && l.dash[0] === 2);
    });
  }
  function hitStop(p, g, tol) {
    var best = null, bd = tol + 1;
    stopLines().forEach(function(l) {
      var dy = Math.abs(p.y - Y(l.price, g));
      if (dy <= tol && dy < bd) {
        best = l;
        bd = dy;
      }
    });
    return best;
  }
  function qtyShow(q) {
    var m = /^(-?\d+)(?:\.(\d+))?$/.exec(String(q));
    if (!m || !m[2] || m[2].length <= 8) return String(q);
    var f = m[2].slice(0, 8).replace(/0+$/, "");
    return m[1] + (f ? "." + f : "");
  }
  var posCache = { key: "", val: null };
  function posCalc(d) {
    var side = d.type === "long" ? "LONG" : "SHORT";
    var a = typeof A === "function" ? A() : null;
    var risk = ($("#orisk") && $("#orisk").value || "1").trim().replace(",", ".") || "1";
    var key = [
      side,
      d.a.p,
      d.b.p,
      d.tp,
      risk,
      dec(),
      a ? a.cash : "",
      a && a.settings ? a.settings.takerFee + "/" + a.settings.slipBps : "",
      typeof cfdOn === "function" && cfdOn() ? "cfd" + $("#ex").value : "",
      typeof spec !== "undefined" && spec ? spec.step : ""
    ].join("|");
    if (key === posCache.key) return posCache.val;
    var val;
    try {
      var entry = Number(d.a.p).toFixed(dec());
      var eq = a ? Paper.equity(a, entry).toPlain() : "10000";
      val = DC.position({
        side,
        entry: d.a.p,
        stop: d.b.p,
        tp: d.tp,
        equity: eq,
        riskPct: risk,
        feePct: a && a.settings ? a.settings.takerFee : null,
        slipBps: a && a.settings ? a.settings.slipBps : null,
        step: typeof spec !== "undefined" && spec ? spec.step : null,
        minQty: typeof spec !== "undefined" && spec ? spec.minQty : null,
        minNotional: typeof spec !== "undefined" && spec ? spec.minNotional : null,
        dec: dec()
      });
      if (typeof cfdOn === "function" && cfdOn() && typeof LotwiseCfd !== "undefined") {
        var r = LotwiseCfd.size({
          broker: $("#ex").value,
          account: cfdAcctId(),
          symbol: base(),
          accCcy: "USD",
          balance: Paper.equity(a, d.a.p).toPlain(),
          riskPct: risk,
          side,
          entry: val.entry,
          stop: val.stop,
          rates: cfdRatesNow(d.a.p),
          levMode: "custom",
          lev: ($("#olev").value || "1").trim() || "1"
        });
        val.qty = r.lots.toPlain();
        val.lots = true;
        val.risk = Number(r.riskTarget.toPlain ? r.riskTarget.toPlain() : r.riskTarget).toFixed(2);
        val.reward = null;
      }
    } catch (e) {
      val = { error: typeof errText === "function" ? errText(e) : String(e && e.message || e) };
    }
    posCache = { key, val };
    return val;
  }
  function dashFor(st) {
    var w = st.width;
    return st.dash === "dashed" ? [6 + w * 2, 4 + w] : st.dash === "dotted" ? [Math.max(1.5, w), 3 + w] : [];
  }
  function labelBox(g, txt, x, y, color, fs, align) {
    g.font = "600 " + fs + "px Inter,system-ui,sans-serif";
    var w = g.measureText(txt).width + 10, h2 = fs + 8;
    var bx = align === "right" ? x - w : align === "center" ? x - w / 2 : x;
    g.globalAlpha = 0.92;
    g.fillStyle = "#101412";
    g.fillRect(bx, y - h2 / 2, w, h2);
    g.globalAlpha = 1;
    g.strokeStyle = color;
    g.lineWidth = 1;
    g.setLineDash([]);
    g.strokeRect(bx + 0.5, y - h2 / 2 + 0.5, w - 1, h2 - 1);
    g.fillStyle = color;
    g.textAlign = "left";
    g.textBaseline = "middle";
    g.fillText(txt, bx + 5, y + 0.5);
    g.textBaseline = "alphabetic";
    return { x: bx, y: y - h2 / 2, w, h: h2 };
  }
  function arrowHead(g, x1, y1, x2, y2, size) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    g.beginPath();
    g.moveTo(x2, y2);
    g.lineTo(x2 - size * Math.cos(a - 0.45), y2 - size * Math.sin(a - 0.45));
    g.lineTo(x2 - size * Math.cos(a + 0.45), y2 - size * Math.sin(a + 0.45));
    g.closePath();
    g.fill();
  }
  var touchUi = false;
  try {
    touchUi = window.matchMedia && window.matchMedia("(pointer:coarse)").matches;
  } catch (e) {
  }
  function fsLabel() {
    return touchUi ? 12 : 11;
  }
  function drawOne(g, geo, d, isSel, preview) {
    var st = d.style || DC.cleanStyle(null, d.color), col = st.color;
    var s = screen(d, geo), fs = fsLabel();
    g.save();
    g.globalAlpha = st.opacity;
    g.strokeStyle = col;
    g.fillStyle = col;
    g.lineWidth = st.width + (isSel ? 0.8 : 0);
    g.setLineDash(preview ? [5, 4] : dashFor(st));
    var x1, x2, y1, y2, i;
    switch (d.type) {
      case "hline":
        g.beginPath();
        g.moveTo(0, Math.round(s.ya) + 0.5);
        g.lineTo(geo.pw, Math.round(s.ya) + 0.5);
        g.stroke();
        g.globalAlpha = 1;
        labelBox(g, fmtP(d.a.p), geo.pw - 4, s.ya, col, fs, "right");
        break;
      case "hray":
        g.beginPath();
        g.moveTo(s.xa, Math.round(s.ya) + 0.5);
        g.lineTo(geo.pw, Math.round(s.ya) + 0.5);
        g.stroke();
        g.globalAlpha = 1;
        labelBox(g, fmtP(d.a.p), geo.pw - 4, s.ya, col, fs, "right");
        break;
      case "vline":
        g.beginPath();
        g.moveTo(Math.round(s.xa) + 0.5, 0);
        g.lineTo(Math.round(s.xa) + 0.5, geo.ph);
        g.stroke();
        g.globalAlpha = 1;
        labelBox(g, typeof fmtTime === "function" ? fmtTime(d.a.t, true) : new Date(d.a.t).toISOString().slice(5, 16), s.xa, geo.ph - fs - 4, col, fs, "center");
        break;
      case "trend":
      case "arrow":
        g.beginPath();
        g.moveTo(s.xa, s.ya);
        g.lineTo(s.xb, s.yb);
        g.stroke();
        if (d.type === "arrow") {
          g.setLineDash([]);
          arrowHead(g, s.xa, s.ya, s.xb, s.yb, 8 + st.width * 2);
        }
        break;
      case "ray": {
        var f = far(s.xa, s.ya, s.xb, s.yb, 400);
        g.beginPath();
        g.moveTo(s.xa, s.ya);
        g.lineTo(f[0], f[1]);
        g.stroke();
        break;
      }
      case "xline": {
        var f1 = far(s.xa, s.ya, s.xb, s.yb, 400), f0 = far(s.xa, s.ya, s.xb, s.yb, -400);
        g.beginPath();
        g.moveTo(f0[0], f0[1]);
        g.lineTo(f1[0], f1[1]);
        g.stroke();
        break;
      }
      case "channel": {
        var off = chanOff(d), ya2 = Y(d.a.p + off, geo), yb2 = Y(d.b.p + off, geo);
        g.beginPath();
        g.moveTo(s.xa, s.ya);
        g.lineTo(s.xb, s.yb);
        g.stroke();
        if (d.c) {
          g.beginPath();
          g.moveTo(s.xa, ya2);
          g.lineTo(s.xb, yb2);
          g.stroke();
          g.globalAlpha = st.opacity * 0.12;
          g.beginPath();
          g.moveTo(s.xa, s.ya);
          g.lineTo(s.xb, s.yb);
          g.lineTo(s.xb, yb2);
          g.lineTo(s.xa, ya2);
          g.closePath();
          g.fill();
          g.globalAlpha = st.opacity * 0.6;
          g.setLineDash([4, 4]);
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(s.xa, (s.ya + ya2) / 2);
          g.lineTo(s.xb, (s.yb + yb2) / 2);
          g.stroke();
        }
        break;
      }
      case "rect":
        x1 = Math.min(s.xa, s.xb);
        x2 = d.extend ? geo.pw : Math.max(s.xa, s.xb);
        y1 = Math.min(s.ya, s.yb);
        y2 = Math.max(s.ya, s.yb);
        g.globalAlpha = st.opacity * 0.16;
        g.fillRect(x1, y1, x2 - x1, y2 - y1);
        g.globalAlpha = st.opacity;
        g.strokeRect(x1, y1, x2 - x1, y2 - y1);
        break;
      case "ellipse": {
        var cx = (s.xa + s.xb) / 2, cy = (s.ya + s.yb) / 2, rx = Math.max(1, Math.abs(s.xb - s.xa) / 2), ry = Math.max(1, Math.abs(s.yb - s.ya) / 2);
        g.beginPath();
        g.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        g.globalAlpha = st.opacity * 0.14;
        g.fill();
        g.globalAlpha = st.opacity;
        g.stroke();
        break;
      }
      case "brush":
        g.lineJoin = "round";
        g.lineCap = "round";
        g.beginPath();
        for (i = 0; i < d.pts.length; i++) {
          var bx = X(d.pts[i].t, geo), by = Y(d.pts[i].p, geo);
          if (i) g.lineTo(bx, by);
          else g.moveTo(bx, by);
        }
        g.stroke();
        break;
      case "fib":
      case "fibext": {
        var fx = fibX(d, geo);
        DC.fibPrices(d).forEach(function(lv) {
          var yy = Math.round(Y(lv.price, geo)) + 0.5;
          g.globalAlpha = st.opacity * (lv.r === 0 || lv.r === 1 ? 1 : 0.8);
          g.beginPath();
          g.moveTo(fx[0], yy);
          g.lineTo(fx[1], yy);
          g.stroke();
          g.globalAlpha = st.opacity;
          g.font = fs + "px ui-monospace,Menlo,monospace";
          g.textAlign = "left";
          g.fillText(String(lv.r) + " · " + fmtP(lv.price), fx[0] + 3, yy - 4);
        });
        g.globalAlpha = st.opacity * 0.7;
        g.setLineDash([2, 3]);
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(s.xa, s.ya);
        g.lineTo(s.xb, s.yb);
        if (d.c) g.lineTo(s.xc, s.yc);
        g.stroke();
        break;
      }
      case "measure": {
        var m = DC.measure(d.a, d.b, tfNow(), dec()), up = m.up, mc = up ? "#35C982" : "#EF4444";
        x1 = Math.min(s.xa, s.xb);
        x2 = Math.max(s.xa, s.xb);
        y1 = Math.min(s.ya, s.yb);
        y2 = Math.max(s.ya, s.yb);
        g.fillStyle = mc;
        g.strokeStyle = mc;
        g.globalAlpha = 0.16;
        g.fillRect(x1, y1, x2 - x1, y2 - y1);
        g.globalAlpha = 0.9;
        g.setLineDash([]);
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo((x1 + x2) / 2, s.ya);
        g.lineTo((x1 + x2) / 2, s.yb);
        g.stroke();
        arrowHead(g, (x1 + x2) / 2, s.ya, (x1 + x2) / 2, s.yb, 7);
        g.globalAlpha = 1;
        var txt = (up ? "+" : "") + m.dPrice + " (" + (m.dPct == null ? "—" : (up ? "+" : "") + m.dPct + " %") + ") · " + m.bars + " " + dt("bars") + " · " + DC.duration(m.ms);
        labelBox(g, txt, (x1 + x2) / 2, up ? y1 - fs - 2 : y2 + fs + 2, mc, fs, "center");
        break;
      }
      case "long":
      case "short": {
        var b = posBox(d, geo), w = b.x2 - b.x1;
        g.setLineDash([]);
        g.globalAlpha = 0.2 * st.opacity + 0.05;
        g.fillStyle = "#EF4444";
        g.fillRect(b.x1, Math.min(b.yE, b.yS), w, Math.abs(b.yS - b.yE));
        g.fillStyle = "#35C982";
        g.fillRect(b.x1, Math.min(b.yE, b.yT), w, Math.abs(b.yT - b.yE));
        g.globalAlpha = 1;
        g.lineWidth = 1.2;
        [[b.yE, "#A1AAA3"], [b.yS, "#EF4444"], [b.yT, "#35C982"]].forEach(function(q) {
          g.strokeStyle = q[1];
          g.beginPath();
          g.moveTo(b.x1, q[0]);
          g.lineTo(b.x2, q[0]);
          g.stroke();
        });
        if (!preview) {
          var r = posCalc(d);
          var cxm = b.x1 + w / 2;
          if (r && !r.error) {
            labelBox(g, dt("target") + " " + r.tp + " · " + r.tpDist + " (" + r.tpPct + " %)" + (r.reward ? " · " + r.reward + " USDT" : ""), cxm, b.yT + (b.yT < b.yE ? -fs - 2 : fs + 2), "#35C982", fs, "center");
            labelBox(g, dt("stop") + " " + r.stop + " · " + r.slDist + " (" + r.slPct + " %) · " + dt("risk") + " " + r.risk + " " + (r.lots ? "USD" : "USDT"), cxm, b.yS + (b.yS > b.yE ? fs + 2 : -fs - 2), "#EF4444", fs, "center");
            labelBox(g, dt("crv") + " " + r.crv + " · " + dt("qty") + " " + qtyShow(r.qty) + (r.lots ? " lots" : ""), b.x2 + 14, b.yE, "#E6ECF7", fs, "left");
          } else if (r) labelBox(g, dt("posErr", { e: r.error }), cxm, b.yE, "#F59E0B", fs, "center");
        }
        break;
      }
      case "text":
        g.font = "600 " + st.fontSize + "px Inter,system-ui,sans-serif";
        g.textAlign = "left";
        g.textBaseline = "alphabetic";
        g.fillText(String(d.text || ""), s.xa, s.ya);
        if (isSel) {
          var tb = textBox(d, geo);
          g.setLineDash([3, 3]);
          g.lineWidth = 1;
          g.strokeRect(tb.x, tb.y, tb.w, tb.h);
        }
        break;
      case "note": {
        var nb = textBox(d, geo);
        g.setLineDash([]);
        g.globalAlpha = 0.92;
        g.fillStyle = "#1B2420";
        g.fillRect(nb.x, nb.y, nb.w, nb.h);
        g.globalAlpha = st.opacity;
        g.strokeStyle = col;
        g.lineWidth = isSel ? 2 : 1.2;
        g.strokeRect(nb.x + 0.5, nb.y + 0.5, nb.w - 1, nb.h - 1);
        g.fillStyle = col;
        g.font = st.fontSize + "px Inter,system-ui,sans-serif";
        g.textAlign = "left";
        g.textBaseline = "top";
        nb.lines.forEach(function(l, k) {
          g.fillText(l, nb.x + 6, nb.y + 4 + k * (st.fontSize + 4));
        });
        g.textBaseline = "alphabetic";
        break;
      }
      case "plabel": {
        g.setLineDash([]);
        g.beginPath();
        g.arc(s.xa, s.ya, 3, 0, Math.PI * 2);
        g.fill();
        g.globalAlpha = 1;
        labelBox(g, fmtP(d.a.p), s.xa + 8, s.ya, col, st.fontSize, "left");
        break;
      }
    }
    if (isSel && !preview) {
      g.globalAlpha = 1;
      g.setLineDash([]);
      var rad = touchUi ? 9 : 4.5;
      handles(d, geo).forEach(function(q) {
        g.fillStyle = "#101412";
        g.strokeStyle = d.locked ? "#A1AAA3" : col;
        g.lineWidth = 2;
        g.beginPath();
        g.arc(q.x, q.y, rad, 0, Math.PI * 2);
        g.fill();
        g.stroke();
      });
      if (d.locked) {
        g.fillStyle = "#A1AAA3";
        g.font = "12px Inter,system-ui,sans-serif";
        g.fillText("🔒", s.xa + 8, s.ya - 8);
      }
    }
    g.restore();
  }
  function seriesLine(g, geo, vals, color, dash) {
    g.save();
    g.strokeStyle = color;
    g.lineWidth = 1.3;
    if (dash) g.setLineDash(dash);
    g.beginPath();
    var started = false;
    for (var i = geo.first; i <= Math.min(geo.n - 1, geo.last); i++) {
      var v = vals[i];
      if (v == null || !isFinite(v)) {
        started = false;
        continue;
      }
      var x = geo.xOf(i), yy = geo.y(v);
      if (!started) {
        g.moveTo(x, yy);
        started = true;
      } else g.lineTo(x, yy);
    }
    g.stroke();
    g.restore();
  }
  function strip(g, geo, vals, y0, hgt, color, label, fixed) {
    var lo = Infinity, hi = -Infinity, i;
    for (i = geo.first; i <= Math.min(geo.n - 1, geo.last); i++) {
      var v = vals[i];
      if (v != null && isFinite(v)) {
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
    }
    if (fixed) {
      lo = fixed[0];
      hi = fixed[1];
    }
    if (!isFinite(lo) || hi <= lo) {
      hi = (isFinite(hi) ? hi : 1) + 1;
      lo = (isFinite(lo) ? lo : 0) - 1;
    }
    g.save();
    g.fillStyle = "rgba(16,20,18,.88)";
    g.fillRect(0, y0, geo.pw, hgt);
    g.strokeStyle = "#2A3630";
    g.beginPath();
    g.moveTo(0, y0 + 0.5);
    g.lineTo(geo.pw, y0 + 0.5);
    g.stroke();
    var yv = function(v2) {
      return y0 + 3 + (hi - v2) / (hi - lo) * (hgt - 6);
    };
    if (fixed) {
      g.setLineDash([3, 3]);
      g.strokeStyle = "rgba(161,170,163,.45)";
      [30, 70].forEach(function(lv) {
        var yy = Math.round(yv(lv)) + 0.5;
        g.beginPath();
        g.moveTo(0, yy);
        g.lineTo(geo.pw, yy);
        g.stroke();
      });
      g.setLineDash([]);
    }
    g.strokeStyle = color;
    g.lineWidth = 1.2;
    g.beginPath();
    var started = false;
    for (i = geo.first; i <= Math.min(geo.n - 1, geo.last); i++) {
      var w = vals[i];
      if (w == null || !isFinite(w)) {
        started = false;
        continue;
      }
      var x = geo.xOf(i), yy2 = yv(w);
      if (!started) {
        g.moveTo(x, yy2);
        started = true;
      } else g.lineTo(x, yy2);
    }
    g.stroke();
    g.fillStyle = color;
    g.font = "10px ui-monospace,Menlo,monospace";
    g.textAlign = "left";
    g.fillText(label, 4, y0 + 9);
    g.restore();
  }
  var indCache = { key: "", vals: {} };
  function indicatorValues() {
    var d = chart.data, n = d.length;
    var key = n + ":" + (n ? d[0].t + ":" + d[n - 1].t + ":" + d[n - 1].c + ":" + d[n - 1].h + ":" + d[n - 1].l : "");
    if (key === indCache.key) return indCache.vals;
    var closes = d.map(function(c) {
      return Number(c.c);
    });
    var v = {};
    if (S.ind.ema20) v.ema20 = M.ema(closes, 20);
    if (S.ind.ema50) v.ema50 = M.ema(closes, 50);
    if (S.ind.ema200) v.ema200 = M.ema(closes, 200);
    if (S.ind.vwap) v.vwap = M.vwap(d);
    if (S.ind.rsi) v.rsi = M.rsi(closes, 14);
    if (S.ind.atr) v.atr = M.atrSeries(d, 14);
    indCache = { key: key + JSON.stringify(S.ind), vals: v };
    indCache.key = key;
    return v;
  }
  function draftDrawing(geo) {
    var dr = S.draft;
    if (!dr || !S.hoverPt) return null;
    var hp = dr.type === "brush" ? null : snapPt(S.hoverPt, geo);
    var pts = dr.pts.concat(hp ? [hp] : []);
    var o = { id: "draft", type: dr.type, a: pts[0], style: S.style, tf: null };
    if (dr.type === "brush") {
      if (dr.pts.length < 2) return null;
      o.pts = dr.pts;
      return o;
    }
    if (pts.length < 2) return null;
    o.b = pts[1];
    if (dr.type === "long" || dr.type === "short") {
      var np = DC.newPosition(dr.type, pts[0], pts[1]);
      o.b = np.b;
      o.tp = np.tp;
    }
    if (dr.type === "channel" || dr.type === "fibext") {
      if (pts.length < 3) {
        o.type = dr.type === "channel" ? "trend" : "trend";
      } else o.c = pts[2];
    }
    if (dr.type === "fib" || dr.type === "fibext") o.levels = DC.defaultLevels(dr.type);
    return o;
  }
  chart.afterDraw = function(g, geo) {
    ensureLoaded();
    var extra = [];
    var anyInd = IND.some(function(x) {
      return S.ind[x.id];
    });
    var vals = anyInd ? indicatorValues() : {};
    g.save();
    g.beginPath();
    g.rect(0, 0, geo.pw, geo.ph);
    g.clip();
    ["ema20", "ema50", "ema200"].forEach(function(id) {
      if (vals[id]) seriesLine(g, geo, vals[id], IND.filter(function(x) {
        return x.id === id;
      })[0].color);
    });
    if (vals.vwap) seriesLine(g, geo, vals.vwap, "#22D3EE", [6, 3]);
    S.taskDrawings.forEach(function(d) {
      drawOne(g, geo, d, false, false);
    });
    S.drawings.forEach(function(d) {
      if (shown(d)) drawOne(g, geo, d, d.id === S.sel, false);
    });
    var dd = draftDrawing(geo);
    if (dd) drawOne(g, geo, dd, false, true);
    var pend = [];
    if (S.slDrag) pend.push({ label: S.slDrag.label, price: S.slDrag.price });
    if (S.pendingStops) Object.keys(S.pendingStops).forEach(function(k) {
      if (S.pendingStops[k] != null && !(S.slDrag && S.slDrag.label === k)) pend.push({ label: k, price: S.pendingStops[k] });
    });
    pend.forEach(function(q) {
      var yy = Math.round(geo.y(q.price)) + 0.5;
      g.save();
      g.strokeStyle = q.label === "SL" ? "#FCA5A5" : "#7FE0B0";
      g.setLineDash([8, 4]);
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(0, yy);
      g.lineTo(geo.pw, yy);
      g.stroke();
      g.fillStyle = g.strokeStyle;
      g.font = "11px ui-monospace,Menlo,monospace";
      g.textAlign = "left";
      g.fillText(q.label + " → " + fmtP(q.price), 6, yy - 8);
      g.restore();
    });
    g.restore();
    var stripH = Math.max(36, geo.volH);
    var y0 = geo.ph - stripH;
    if (vals.rsi) {
      strip(g, geo, vals.rsi, y0, stripH, "#FCA5A5", "RSI 14", [0, 100]);
      y0 -= stripH;
    }
    if (vals.atr) strip(g, geo, vals.atr, y0, stripH, "#FDE68A", "ATR 14", null);
    var hi = chart.hover && chart.hover.i != null && chart.hover.i >= 0 && chart.hover.i < geo.n ? chart.hover.i : geo.n - 1;
    IND.forEach(function(x) {
      if (!vals[x.id]) return;
      var v = vals[x.id][hi];
      extra.push('<span style="color:' + x.color + '">' + x.label + " " + (v == null ? "—" : x.id === "rsi" ? Number(v).toFixed(1) : fmtP(v)) + "</span>");
    });
    if (S.ind.vwap) extra.push("<small>" + P.esc(t("c_vwapNote")) + "</small>");
    chart.legendExtra = extra.join(" · ");
    if (loupe.on) requestLoupe();
  };
  function needPts(type) {
    var n = DC.POINTS[type];
    return n === "free" ? 0 : n;
  }
  function finishDraft() {
    var dr = S.draft;
    S.draft = null;
    if (!dr) return;
    var o = { type: dr.type, a: dr.pts[0], style: DC.cleanStyle(S.style), tf: curTf() };
    if (dr.type === "brush") o.pts = dr.pts;
    else {
      o.b = dr.pts[1];
      if (dr.pts[2]) o.c = dr.pts[2];
    }
    if (dr.type === "long" || dr.type === "short") {
      var b = dr.pts[1];
      if (!(b.t > dr.pts[0].t)) b = { t: dr.pts[0].t + 20 * tfNow(), p: b.p };
      var np = DC.newPosition(dr.type, dr.pts[0], b);
      o.a = np.a;
      o.b = np.b;
      o.tp = np.tp;
      o.tp = Number(fmtP(o.tp));
      o.b.p = Number(fmtP(o.b.p));
    }
    placeNew(o);
  }
  function placeNew(o) {
    var v = DC.validate(o);
    if (!v) {
      chart.draw();
      return;
    }
    mutate(function() {
      S.drawings.push(v);
    });
    S.sel = v.id;
    setTool("move");
  }
  function placeOne(type, q) {
    var o = { type, a: q, style: DC.cleanStyle(S.style), tf: curTf() };
    if (type === "text" || type === "note") {
      var txt = window.prompt(type === "note" ? dt("notePrompt") : t("c_textPrompt"), "");
      if (!txt || !txt.trim()) return;
      o.text = txt.trim().slice(0, 200);
    }
    placeNew(o);
  }
  function clampPos(d) {
    var L = d.type === "long", tick = Math.pow(10, -dec());
    if (L) {
      d.b.p = Math.min(d.b.p, d.a.p - tick);
      d.tp = Math.max(d.tp, d.a.p + tick);
    } else {
      d.b.p = Math.max(d.b.p, d.a.p + tick);
      d.tp = Math.min(d.tp, d.a.p - tick);
    }
    if (d.b.t <= d.a.t) d.b.t = d.a.t + tfNow();
  }
  function applyHandle(d, k, q, o) {
    if (d.type === "long" || d.type === "short") {
      if (k === "entry") {
        var dp = q.p - o.a.p, dtm = q.t - o.a.t;
        d.a = { t: q.t, p: q.p };
        d.b = { t: o.b.t + dtm, p: o.b.p + dp };
        d.tp = o.tp + dp;
      } else if (k === "stop") d.b = { t: d.b.t, p: q.p };
      else if (k === "tp") d.tp = q.p;
      else if (k === "right") d.b = { t: q.t, p: d.b.p };
      clampPos(d);
      return;
    }
    if (d.type === "hline") {
      d.a = { t: d.a.t, p: q.p };
      return;
    }
    if (d.type === "vline") {
      d.a = { t: q.t, p: d.a.p };
      return;
    }
    d[k] = { t: q.t, p: q.p };
  }
  function moveBody(d, o, dtm, dp) {
    ["a", "b", "c"].forEach(function(k) {
      if (o[k]) d[k] = { t: o[k].t + dtm, p: o[k].p + dp };
    });
    if (o.pts) d.pts = o.pts.map(function(q) {
      return { t: q.t + dtm, p: q.p + dp };
    });
    if (o.tp != null) d.tp = o.tp + dp;
  }
  function isTouch(e) {
    return !!(e && /^touch|^pointer/.test(e.type) && (e.touches || e.pointerType === "touch"));
  }
  function compatMouse(e) {
    return e && /^mouse/.test(e.type) && Date.now() - S.touchAt < 800;
  }
  chart.tools = {
    down: function(p, e) {
      var geo = chart.geo;
      if (compatMouse(e)) return true;
      var touch = isTouch(e);
      if (touch) S.touchAt = Date.now();
      if (!geo || !chart.data.length || p.x > geo.pw || p.y > geo.ph) return false;
      ensureLoaded();
      closeMenu();
      var tol = touch ? 22 : 7;
      if (S.tool && S.tool !== "move") {
        var q = snapPt(p, geo), n = needPts(S.tool);
        S.hoverPt = p;
        if (touch) showLoupe(p);
        if (n === 1) {
          placeOne(S.tool, q);
          chart.draw();
          return true;
        }
        if (S.tool === "brush") {
          S.draft = { type: "brush", pts: [q], dragging: true };
          chart.draw();
          return true;
        }
        if (!S.draft || S.draft.type !== S.tool) S.draft = { type: S.tool, pts: [q], down: p, dragging: true };
        else {
          S.draft.pts.push(q);
          S.draft.down = p;
          S.draft.dragging = true;
          if (S.draft.pts.length >= n) finishDraft();
        }
        chart.draw();
        return true;
      }
      var sl = hitStop(p, geo, tol);
      if (sl && !S.sel) {
        S.slDrag = { label: sl.label, price: sl.price };
        chart.draw();
        return true;
      }
      var cur = selected();
      var hh = cur && shown(cur) && !cur.locked ? hitHandle(cur, p, geo, touch ? 24 : 9) : null;
      if (hh) {
        S.moving = { id: cur.id, handle: hh.k, o: DC.clone(cur), before: DC.clone(S.drawings), moved: false, down: p };
        if (touch) showLoupe(p);
        startPress(p, touch);
        return true;
      }
      var hit = hitDrawing(p, geo, tol);
      if (hit) {
        S.sel = hit.id;
        updateUi();
        var raw = { t: tOfX(p.x, geo), p: pOfY(p.y, geo) };
        if (!hit.locked) S.moving = { id: hit.id, o: DC.clone(hit), start: raw, before: DC.clone(S.drawings), moved: false, down: p };
        startPress(p, touch);
        chart.draw();
        return true;
      }
      if (sl) {
        S.slDrag = { label: sl.label, price: sl.price };
        chart.draw();
        return true;
      }
      if (S.sel) {
        S.sel = null;
        updateUi();
        chart.draw();
      }
      return false;
    },
    move: function(p, dragging) {
      S.hoverPt = p;
      var geo = chart.geo;
      if (!geo) return;
      if (S.press && Math.hypot(p.x - S.press.p.x, p.y - S.press.p.y) > 8) cancelPress();
      if (S.slDrag && dragging) S.slDrag.price = pOfY(p.y, geo);
      else if (S.draft && dragging) {
        if (S.draft.type === "brush") {
          var last = S.draft.pts[S.draft.pts.length - 1], q = { t: tOfX(p.x, geo), p: pOfY(p.y, geo) };
          if (Math.hypot(X(last.t, geo) - p.x, Y(last.p, geo) - p.y) >= 3 && S.draft.pts.length < 600) S.draft.pts.push(q);
        } else if (S.draft.down && Math.hypot(p.x - S.draft.down.x, p.y - S.draft.down.y) > 6) S.draft.dragged = true;
        if (loupe.on) moveLoupe(p);
      } else if (S.moving && dragging) {
        var d = byId(S.moving.id);
        if (!d) return;
        if (!S.moving.moved) {
          if (Math.hypot(p.x - S.moving.down.x, p.y - S.moving.down.y) < 3) return;
          S.moving.moved = true;
          S.hist.record(S.moving.before);
        }
        if (S.moving.handle) applyHandle(d, S.moving.handle, snapPt(p, geo), S.moving.o);
        else {
          var dtm = tOfX(p.x, geo) - S.moving.start.t, dp = pOfY(p.y, geo) - S.moving.start.p;
          moveBody(d, S.moving.o, dtm, dp);
        }
        if (loupe.on) moveLoupe(p);
      }
      var cv = chart.cv;
      if (cv && !dragging) {
        var hov = !S.tool && hitStop(p, geo, 6);
        cv.style.cursor = hov ? "ns-resize" : S.tool && S.tool !== "move" ? "crosshair" : hitDrawing(p, geo, 7) ? "move" : "crosshair";
      }
    },
    up: function(p, e) {
      if (compatMouse(e)) return;
      cancelPress();
      hideLoupe();
      var geo = chart.geo;
      if (S.slDrag) {
        var k = S.slDrag.label;
        S.pendingStops = S.pendingStops || {};
        S.pendingStops[k] = Number(fmtP(S.slDrag.price));
        S.slDrag = null;
        renderPending();
      }
      if (S.draft) {
        S.draft.dragging = false;
        if (S.draft.type === "brush") {
          if (S.draft.pts.length >= 2) finishDraft();
          else S.draft = null;
        } else if (S.draft.dragged && p && geo) {
          S.draft.dragged = false;
          S.draft.pts.push(snapPt(p, geo));
          if (S.draft.pts.length >= needPts(S.draft.type)) finishDraft();
        }
      }
      if (S.moving) {
        if (S.moving.moved) {
          persist();
          updateUi();
        }
        S.moving = null;
      }
      chart.draw();
    }
  };
  chart.cv.addEventListener("touchend", function() {
    S.touchAt = Date.now();
    if (S.menuGuard) {
      S.menuGuard = false;
      S.menuGuardUntil = Date.now() + 450;
    }
  }, { passive: true });
  function menuGuarded() {
    return !!S.menuGuard || Date.now() < (S.menuGuardUntil || 0);
  }
  chart.cv.addEventListener("touchstart", function() {
    S.touchAt = Date.now();
  }, { passive: true });
  window.addEventListener("mouseup", function() {
  });
  function startPress(p, touch) {
    cancelPress();
    if (!touch) return;
    S.press = { p, timer: setTimeout(function() {
      S.press = null;
      if (S.moving && S.moving.moved) return;
      S.moving = null;
      S.menuGuard = true;
      openMenu(p);
    }, 550) };
  }
  function cancelPress() {
    if (S.press) {
      clearTimeout(S.press.timer);
      S.press = null;
    }
  }
  chart.cv.addEventListener("contextmenu", function(e) {
    var geo = chart.geo;
    if (!geo) return;
    var r = chart.cv.getBoundingClientRect(), p = { x: e.clientX - r.left, y: e.clientY - r.top };
    var hit = hitDrawing(p, geo, 8);
    if (!hit) return;
    e.preventDefault();
    S.sel = hit.id;
    updateUi();
    chart.draw();
    openMenu(p);
  });
  var loupe = { on: false, p: null, raf: 0 };
  var loupeCv = document.createElement("canvas");
  loupeCv.id = "ctLoupe";
  loupeCv.className = "ct-loupe";
  loupeCv.hidden = true;
  loupeCv.setAttribute("aria-hidden", "true");
  function showLoupe(p) {
    loupe.on = true;
    loupe.p = p;
    loupeCv.hidden = false;
    requestLoupe();
  }
  function moveLoupe(p) {
    loupe.p = p;
    requestLoupe();
  }
  function hideLoupe() {
    loupe.on = false;
    loupeCv.hidden = true;
  }
  function requestLoupe() {
    if (loupe.raf) return;
    loupe.raf = requestAnimationFrame(function() {
      loupe.raf = 0;
      paintLoupe();
    });
  }
  function paintLoupe() {
    if (!loupe.on || !loupe.p) return;
    var cv = chart.cv, dpr = cv.width / Math.max(1, cv.clientWidth), size = 120, zoom = 2, src = size / zoom;
    loupeCv.width = size * dpr;
    loupeCv.height = size * dpr;
    loupeCv.style.width = size + "px";
    loupeCv.style.height = size + "px";
    var left = loupe.p.x < cv.clientWidth / 2;
    loupeCv.style.left = left ? "" : "8px";
    loupeCv.style.right = left ? "8px" : "";
    var g = loupeCv.getContext("2d");
    g.fillStyle = "#101412";
    g.fillRect(0, 0, loupeCv.width, loupeCv.height);
    try {
      g.drawImage(cv, (loupe.p.x - src / 2) * dpr, (loupe.p.y - src / 2) * dpr, src * dpr, src * dpr, 0, 0, loupeCv.width, loupeCv.height);
    } catch (e) {
    }
    g.strokeStyle = "#35C982";
    g.lineWidth = dpr;
    g.beginPath();
    g.moveTo(loupeCv.width / 2, 0);
    g.lineTo(loupeCv.width / 2, loupeCv.height);
    g.moveTo(0, loupeCv.height / 2);
    g.lineTo(loupeCv.width, loupeCv.height / 2);
    g.stroke();
    var geo = chart.geo;
    if (geo) {
      var q = snapPt(loupe.p, geo);
      g.fillStyle = "#E6ECF7";
      g.font = 11 * dpr + "px ui-monospace,Menlo,monospace";
      g.textAlign = "left";
      g.fillText(fmtP(q.p), 4 * dpr, loupeCv.height - 6 * dpr);
    }
  }
  function renderPending() {
    var box2 = $("#ctPending");
    if (!box2) return;
    var ps = S.pendingStops;
    var keys2 = ps ? Object.keys(ps).filter(function(k) {
      return ps[k] != null;
    }) : [];
    if (!keys2.length) {
      box2.hidden = true;
      box2.innerHTML = "";
      return;
    }
    var what = keys2.map(function(k) {
      return k + " " + fmtP(ps[k]);
    });
    box2.hidden = false;
    box2.innerHTML = "<span>" + P.esc(t("c_pending", { what: what.join(" · ") })) + '</span> <button type="button" class="btn primary" id="ctApply">' + P.esc(t("c_apply")) + '</button> <button type="button" class="btn" id="ctDiscard">' + P.esc(t("c_discard")) + "</button>";
    $("#ctApply").onclick = applyStops;
    $("#ctDiscard").onclick = function() {
      S.pendingStops = null;
      renderPending();
      chart.draw();
    };
  }
  function tgKeys(ps) {
    return Object.keys(ps).map(function(k) {
      var m = /^TP(\d+)$/.exec(k);
      return m && ps[k] != null ? Number(m[1]) : 0;
    }).filter(Boolean);
  }
  function applyStops() {
    var ps = S.pendingStops;
    if (!ps) return;
    var a = A();
    if (a.position && sameMarket(a)) {
      var sl = ps.SL != null ? fmtP(ps.SL) : a.position.sl || null;
      var tp = ps.TP != null ? fmtP(ps.TP) : a.position.tp || null;
      try {
        Paper.setStops(a, sl, tp, lastPrice);
        tgKeys(ps).forEach(function(n) {
          if (window.LW_TG) window.LW_TG.movePos(n, fmtP(ps["TP" + n]));
        });
        save();
        message(t("c_applied"), true);
      } catch (e) {
        message(errText(e));
      }
    } else {
      if (ps.SL != null) $("#osl").value = fmtP(ps.SL);
      if (ps.TP != null) $("#otp").value = fmtP(ps.TP);
      tgKeys(ps).forEach(function(n) {
        if (window.LW_TG) window.LW_TG.moveForm(n, fmtP(ps["TP" + n]));
      });
      message(t("c_applied"), true);
    }
    S.pendingStops = null;
    renderPending();
    renderAll();
  }
  var css = document.createElement("style");
  css.textContent = ".ct-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 8px;position:relative}.ct-bar .ctb,.ct-style .ctb,.ct-menu .ctb{min-width:36px;min-height:36px;padding:0 8px;border-radius:8px;border:1px solid var(--line,#2A3630);background:var(--panel2,#1B2420);color:var(--ink,#E4E8E5);font:700 13px/1 Inter,system-ui,sans-serif;cursor:pointer}.ct-bar .ctb[aria-pressed=true],.ct-pop .ctb[aria-pressed=true]{background:var(--accent,#35C982);border-color:var(--accent,#35C982);color:#101412}.ct-bar .ctb:disabled,.ct-style .ctb:disabled{opacity:.45;cursor:default}.ct-sw{width:24px;height:24px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0}.ct-sw[aria-pressed=true]{border-color:#fff}.ct-sep{width:1px;height:24px;background:var(--line,#2A3630)}.ct-grp{position:relative;display:inline-flex}.ct-pop{position:absolute;z-index:30;top:calc(100% + 4px);inset-inline-start:0;display:flex;flex-direction:column;gap:4px;padding:6px;min-width:190px;background:var(--panel,#141A17);border:1px solid var(--line,#2A3630);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.4)}.ct-pop .ctb{display:flex;gap:8px;align-items:center;justify-content:flex-start;text-align:start;font-weight:600;width:100%}.ct-pop .ctb span{min-width:28px;text-align:center}.ct-opts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px;font-size:13px;color:var(--muted,#A1AAA3)}.ct-opts details{border:1px solid var(--line,#2A3630);border-radius:8px;padding:4px 8px}.ct-opts summary{cursor:pointer;color:var(--ink,#E4E8E5);font-weight:600}.ct-opts label{display:inline-flex;gap:4px;align-items:center;margin:4px 8px 0 0}.ct-opts select,.ct-style select{background:var(--panel2,#1B2420);color:var(--ink,#E4E8E5);border:1px solid var(--line,#2A3630);border-radius:8px;min-height:36px;padding:0 6px}.ct-list ul{list-style:none;margin:6px 0 0;padding:0;max-height:260px;overflow:auto}.ct-list li{display:flex;gap:6px;align-items:center;padding:3px 0;border-top:1px solid var(--line,#2A3630)}.ct-list li.off{opacity:.55}.ct-list .ct-li-name{flex:1;min-width:0;text-align:start;background:none;border:0;color:var(--ink,#E4E8E5);cursor:pointer;padding:6px 2px;font:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ct-list li[aria-current=true] .ct-li-name{color:var(--accent,#35C982);font-weight:700}.ct-style{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0 0;padding:8px 10px;border:1px solid var(--line,#2A3630);border-radius:10px;background:var(--panel2,#1B2420);font-size:13px}.ct-style label{display:inline-flex;gap:4px;align-items:center}.ct-style .ct-lv{display:flex;flex-wrap:wrap;gap:4px 10px;width:100%}.ct-pos{width:100%;font-size:13px;line-height:1.5}.ct-pos .num{font-variant-numeric:tabular-nums}.ct-pos small{color:var(--muted,#A1AAA3)}.ct-menu{position:absolute;z-index:40;display:flex;flex-direction:column;gap:4px;padding:6px;background:var(--panel,#141A17);border:1px solid var(--line,#2A3630);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.5);min-width:180px}.ct-menu .ctb{text-align:start;font-weight:600}.ct-loupe{position:absolute;top:8px;z-index:35;border:2px solid var(--accent,#35C982);border-radius:50%;pointer-events:none;box-shadow:0 6px 18px rgba(0,0,0,.5)}.ct-hint{position:absolute;z-index:20;top:6px;left:50%;transform:translateX(-50%);max-width:calc(100% - 150px);padding:4px 10px;border-radius:8px;background:rgba(16,20,18,.88);border:1px solid var(--accent,#35C982);color:var(--ink,#E4E8E5);font-size:12px;line-height:1.35;text-align:center;pointer-events:none}.ct-tip{font-size:12px;color:var(--muted,#A1AAA3);margin:0 0 6px}.ct-pending{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0;padding:8px 10px;border:1px solid var(--warn,#F59E0B);border-radius:10px;background:rgba(245,158,11,.08);font-size:13px}.ct-keys{margin:8px 0;padding:10px 12px;border:1px solid var(--line,#2A3630);border-radius:10px;background:var(--panel2,#1B2420);font-size:13px}.ct-keys ul{margin:6px 0;padding-inline-start:18px}.ct-keys kbd{font:700 12px ui-monospace,Menlo,monospace;background:#101412;border:1px solid var(--line,#2A3630);border-radius:4px;padding:1px 5px}.ct-second{margin-top:10px}.ct-second canvas{display:block;width:100%;height:200px;touch-action:none}.ct-note{font-size:12px;color:var(--muted,#A1AAA3);margin:4px 0 0}.chartwrap.ct-drawing canvas{touch-action:none}@media (pointer:coarse){.ct-bar .ctb,.ct-style .ctb,.ct-menu .ctb,.ct-pop .ctb{min-width:44px;min-height:44px;font-size:15px}.ct-sw{width:44px;height:44px}.ct-opts select,.ct-style select{min-height:44px}.ct-opts label,.ct-style label{min-height:44px}.ct-opts input[type=checkbox],.ct-style input[type=checkbox]{width:22px;height:22px}.ct-opts summary{min-height:44px;display:flex;align-items:center}.ct-list .ct-li-name{min-height:44px}.ct-style input[type=range]{min-height:44px}}";
  document.head.appendChild(css);
  var box = document.querySelector(".chartbox"), wrap = box && box.querySelector(".chartwrap");
  if (!box || !wrap) return;
  wrap.appendChild(loupeCv);
  var esc = P.esc;
  function toolBtn(id, inMenu) {
    var lab = esc(dt("t_" + id));
    return '<button type="button" class="ctb" data-tool="' + id + '" aria-pressed="false" title="' + lab + '" aria-label="' + lab + '"' + (inMenu ? ' role="menuitemradio"' : "") + ">" + (inMenu ? "<span>" + ICON[id] + "</span>" + lab : ICON[id]) + "</button>";
  }
  var bar = document.createElement("div");
  bar.className = "ct-bar";
  bar.setAttribute("role", "toolbar");
  bar.id = "ctBar";
  bar.setAttribute("aria-label", t("c_tools"));
  var h = "";
  var grpLast = ls("lw_chart_grp", {});
  function grpTool(m) {
    return m.tools.indexOf(grpLast[m.id]) >= 0 ? grpLast[m.id] : m.tools[0];
  }
  BAR_ORDER.forEach(function(x) {
    if (x.charAt(0) !== "@") {
      h += toolBtn(x);
      return;
    }
    MENUS.forEach(function(m) {
      if ("@" + m.id === x) h += menuHtml(m);
    });
  });
  function menuHtml(m) {
    var lab = esc(dt(m.key));
    var s = '<span class="ct-grp"><button type="button" class="ctb" id="ctMenu_' + m.id + '" data-group="' + m.id + '" aria-haspopup="menu" aria-expanded="false" aria-pressed="false" aria-controls="ctPop_' + m.id + '" title="' + lab + '" aria-label="' + lab + '"><span class="ct-gi">' + ICON[grpTool(m)] + '</span>▾</button><span class="ct-pop" id="ctPop_' + m.id + '" role="menu" aria-label="' + lab + '" hidden>';
    m.tools.forEach(function(id) {
      s += toolBtn(id, true);
    });
    return s + "</span></span>";
  }
  h += '<span class="ct-sep" aria-hidden="true"></span>';
  h += '<button type="button" class="ctb" id="ctUndo" disabled title="' + esc(dt("undo")) + ' (Ctrl/⌘+Z)" aria-label="' + esc(dt("undo")) + '">↶</button>';
  h += '<button type="button" class="ctb" id="ctRedo" disabled title="' + esc(dt("redo")) + ' (Ctrl/⌘+Shift+Z)" aria-label="' + esc(dt("redo")) + '">↷</button>';
  h += '<label class="ct-mag" title="' + esc(dt("magnet")) + '"><span aria-hidden="true">🧲</span><select id="ctMag" aria-label="' + esc(dt("magnet")) + '">' + ["off", "weak", "strong"].map(function(m) {
    return '<option value="' + m + '"' + (S.magnet === m ? " selected" : "") + ">" + esc(dt("magnet") + ": " + dt("m" + m.charAt(0).toUpperCase() + m.slice(1))) + "</option>";
  }).join("") + "</select></label>";
  h += '<span class="ct-sep" aria-hidden="true"></span>';
  h += '<button type="button" class="ctb" id="ctDel" disabled title="' + esc(dt("del")) + '">' + esc(t("c_delete")) + "</button>";
  h += '<button type="button" class="ctb" id="ctClear" title="' + esc(dt("clearAll")) + '">' + esc(t("c_clear")) + "</button>";
  h += '<button type="button" class="ctb" id="ctKeysBtn" aria-expanded="false" aria-controls="ctKeys" title="' + esc(t("c_keys")) + '" aria-label="' + esc(t("c_keys")) + '">?</button>';
  bar.innerHTML = h;
  var opts = document.createElement("div");
  opts.className = "ct-opts";
  var oh = '<details id="ctInd"><summary>' + esc(t("c_indicators")) + "</summary>";
  IND.forEach(function(x) {
    oh += '<label><input type="checkbox" data-ind="' + x.id + '"' + (S.ind[x.id] ? " checked" : "") + '> <span style="color:' + x.color + '">' + x.label + "</span></label>";
  });
  oh += '<p class="ct-note">' + esc(t("c_indNote")) + " " + esc(t("c_vwapNote")) + "</p></details>";
  oh += '<details id="ctList" class="ct-list"><summary id="ctListSum">' + esc(dt("list")) + '</summary><ul id="ctListUl"></ul><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px"><button type="button" class="ctb btn" id="ctExport">' + esc(dt("export")) + '</button><button type="button" class="ctb btn" id="ctImport">' + esc(dt("import")) + '</button><input type="file" id="ctFile" accept="application/json,.json" hidden></div></details>';
  oh += "<label>" + esc(t("c_second")) + ' <select id="ctTf2"></select></label>';
  opts.innerHTML = oh;
  var styleBox = document.createElement("div");
  styleBox.className = "ct-style";
  styleBox.id = "ctStyle";
  styleBox.hidden = true;
  styleBox.setAttribute("role", "group");
  styleBox.setAttribute("aria-label", dt("style"));
  var tip = document.createElement("p");
  tip.className = "ct-tip";
  tip.id = "ctTip";
  var baseTip = t("c_tip") + " " + t("c_dragHint");
  tip.textContent = baseTip;
  var keys = document.createElement("div");
  keys.className = "ct-keys";
  keys.id = "ctKeys";
  keys.hidden = true;
  keys.innerHTML = "<b>" + esc(t("c_keys")) + "</b><ul>" + [["B", "c_keyB"], ["S", "c_keyS"], ["Space", "c_keySpace"], ["→", "c_keyRight"], ["Esc", "c_keyEsc"], ["H", "c_keyH"], ["?", "c_keyQ"]].map(function(k) {
    return "<li><kbd>" + k[0] + "</kbd> " + esc(t(k[1])) + "</li>";
  }).join("") + ["Ctrl/⌘ Z|" + dt("undo"), "Ctrl/⌘ Shift Z|" + dt("redo"), "Ctrl/⌘ C|" + dt("copy"), "Ctrl/⌘ V|" + dt("paste"), "Ctrl/⌘ D|" + dt("dup"), "Del|" + dt("del")].map(function(k) {
    var x = k.split("|");
    return "<li><kbd>" + esc(x[0]) + "</kbd> " + esc(x[1]) + "</li>";
  }).join("") + '</ul><p class="ct-note">' + esc(t("c_keysNote")) + "</p>";
  var pending = document.createElement("div");
  pending.className = "ct-pending";
  pending.id = "ctPending";
  pending.hidden = true;
  pending.setAttribute("role", "status");
  var menu = document.createElement("div");
  menu.className = "ct-menu";
  menu.id = "ctMenu";
  menu.hidden = true;
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", dt("menu"));
  wrap.appendChild(menu);
  var hint = document.createElement("div");
  hint.className = "ct-hint";
  hint.id = "ctHint";
  hint.hidden = true;
  hint.setAttribute("role", "status");
  wrap.appendChild(hint);
  var ctrls = document.getElementById("chartCtrls");
  [bar, opts, tip, keys].forEach(function(el) {
    if (ctrls && ctrls.parentNode === box) ctrls.appendChild(el);
    else box.insertBefore(el, wrap);
  });
  if (wrap.nextSibling) box.insertBefore(pending, wrap.nextSibling);
  else box.appendChild(pending);
  box.insertBefore(styleBox, pending);
  function closePops(except) {
    bar.querySelectorAll(".ct-pop").forEach(function(pp) {
      if (pp === except) return;
      pp.hidden = true;
      var b = document.getElementById(pp.id.replace("ctPop_", "ctMenu_"));
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }
  function fitPop(pp) {
    pp.style.transform = "";
    var lo = 0, hi = document.documentElement.clientWidth, el = pp.parentElement;
    for (; el && el !== document.body; el = el.parentElement) {
      if (getComputedStyle(el).overflowX !== "visible") {
        var er = el.getBoundingClientRect();
        lo = Math.max(lo, er.left);
        hi = Math.min(hi, er.right);
      }
    }
    var r = pp.getBoundingClientRect(), dx = 0;
    if (r.right > hi - 4) dx = hi - 4 - r.right;
    if (r.left + dx < lo + 4) dx = lo + 4 - r.left;
    if (dx) pp.style.transform = "translateX(" + Math.round(dx) + "px)";
  }
  MENUS.forEach(function(m) {
    var b = document.getElementById("ctMenu_" + m.id), pp = document.getElementById("ctPop_" + m.id);
    b.addEventListener("click", function(e) {
      e.stopPropagation();
      var open = pp.hidden;
      closePops(pp);
      pp.hidden = !open;
      b.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        fitPop(pp);
        var f = pp.querySelector(".ctb");
        if (f) f.focus();
      }
    });
  });
  document.addEventListener("click", function(e) {
    if (!bar.contains(e.target)) closePops();
    if (!menu.contains(e.target) && e.target !== chart.cv && !menuGuarded()) closeMenu();
  });
  function setTool(id) {
    S.tool = S.tool === id && id !== "move" ? null : id;
    if (!S.tool || S.tool === "move" || !S.draft || S.draft.type !== S.tool) S.draft = null;
    closePops();
    wrap.classList.toggle("ct-drawing", !!(S.tool && S.tool !== "move"));
    if (S.tool && S.tool !== "move") {
      hint.textContent = dt("placeHint", { tool: dt("t_" + S.tool) }) + (touchUi && !document.fullscreenElement && !document.body.classList.contains("chart-fs") ? " " + dt("fsTip") : "");
      hint.hidden = false;
    } else hint.hidden = true;
    updateUi();
    chart.draw();
  }
  function updateUi() {
    bar.querySelectorAll("[data-tool]").forEach(function(b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-tool") === S.tool ? "true" : "false");
    });
    MENUS.forEach(function(m) {
      var b = document.getElementById("ctMenu_" + m.id), on = m.tools.indexOf(S.tool) >= 0;
      if (!b) return;
      if (on && grpLast[m.id] !== S.tool) {
        grpLast[m.id] = S.tool;
        lsSet("lw_chart_grp", grpLast);
      }
      b.setAttribute("aria-pressed", on ? "true" : "false");
      var gi = b.querySelector(".ct-gi");
      if (gi) gi.textContent = ICON[grpTool(m)];
      var lab = dt(m.key) + " · " + dt("t_" + grpTool(m));
      b.title = lab;
    });
    var del = $("#ctDel");
    if (del) del.disabled = !S.sel;
    var u = $("#ctUndo"), r = $("#ctRedo");
    if (u) u.disabled = !S.hist.canUndo();
    if (r) r.disabled = !S.hist.canRedo();
    renderStyle();
    renderList();
  }
  bar.querySelectorAll("[data-tool]").forEach(function(b) {
    b.addEventListener("click", function() {
      setTool(b.getAttribute("data-tool"));
    });
  });
  $("#ctUndo").addEventListener("click", undo);
  $("#ctRedo").addEventListener("click", redo);
  $("#ctMag").addEventListener("change", function() {
    S.magnet = this.value;
    lsSet("lw_chart_magnet", S.magnet);
  });
  var TEXTY = { text: 1, note: 1, plabel: 1 };
  function renderStyle() {
    var d = selected();
    var active = d || (S.tool && S.tool !== "move" ? { type: S.tool, style: S.style } : null);
    if (!active) {
      styleBox.hidden = true;
      styleBox.innerHTML = "";
      return;
    }
    var st = active.style, isD = !!d, h2 = "";
    h2 += "<b>" + esc(dt("t_" + active.type)) + "</b>";
    h2 += '<span role="group" aria-label="' + esc(dt("color")) + '" style="display:inline-flex;gap:4px">';
    COLORS.forEach(function(c, i) {
      h2 += '<button type="button" class="ct-sw" data-color="' + c + '" style="background:' + c + '" aria-pressed="' + (st.color === c) + '" title="' + esc(dt("color")) + " " + (i + 1) + '" aria-label="' + esc(dt("color")) + " " + (i + 1) + '"></button>';
    });
    h2 += "</span>";
    if (!TEXTY[active.type] || active.type === "plabel") {
      h2 += "<label>" + esc(dt("width")) + ' <select id="ctW">' + [1, 1.5, 2, 3, 4].map(function(w2) {
        return '<option value="' + w2 + '"' + (st.width === w2 ? " selected" : "") + ">" + w2 + "</option>";
      }).join("") + "</select></label>";
      h2 += "<label>" + esc(dt("dash")) + ' <select id="ctDash">' + DC.DASHES.map(function(x) {
        return '<option value="' + x + '"' + (st.dash === x ? " selected" : "") + ">" + esc(dt(x)) + "</option>";
      }).join("") + "</select></label>";
    }
    h2 += "<label>" + esc(dt("opacity")) + ' <input type="range" id="ctOp" min="10" max="100" step="5" value="' + Math.round(st.opacity * 100) + '" aria-label="' + esc(dt("opacity")) + '"></label>';
    if (TEXTY[active.type]) h2 += "<label>" + esc(dt("fontSize")) + ' <select id="ctFs">' + [11, 13, 16, 20, 24].map(function(w2) {
      return '<option value="' + w2 + '"' + (st.fontSize === w2 ? " selected" : "") + ">" + w2 + "</option>";
    }).join("") + "</select></label>";
    if (isD) {
      if (d.type === "rect") h2 += '<label><input type="checkbox" id="ctExt"' + (d.extend ? " checked" : "") + "> " + esc(dt("extend")) + "</label>";
      h2 += '<label><input type="checkbox" id="ctAllTf"' + (d.allTf ? " checked" : "") + "> " + esc(dt("allTf")) + "</label>";
      if (d.levels) {
        h2 += '<span class="ct-lv" role="group" aria-label="' + esc(dt("levels")) + '"><b>' + esc(dt("levels")) + ":</b> " + d.levels.map(function(lv, i) {
          return '<label><input type="checkbox" data-lv="' + i + '"' + (lv.on ? " checked" : "") + "> " + lv.r + "</label>";
        }).join("") + "</span>";
      }
      h2 += '<button type="button" class="ctb" id="ctLock" aria-pressed="' + d.locked + '">' + esc(dt(d.locked ? "unlock" : "lock")) + "</button>";
      h2 += '<button type="button" class="ctb" id="ctHide">' + esc(dt(d.hidden ? "show" : "hide")) + "</button>";
      h2 += '<button type="button" class="ctb" id="ctDup">' + esc(dt("dup")) + "</button>";
      h2 += '<button type="button" class="ctb" id="ctFront" title="' + esc(dt("front")) + '" aria-label="' + esc(dt("front")) + '">⤒</button>';
      h2 += '<button type="button" class="ctb" id="ctBack" title="' + esc(dt("back")) + '" aria-label="' + esc(dt("back")) + '">⤓</button>';
      if (d.type === "long" || d.type === "short") h2 += posHtml(d);
    }
    styleBox.innerHTML = h2;
    styleBox.hidden = false;
    styleBox.querySelectorAll("[data-color]").forEach(function(b) {
      b.addEventListener("click", function() {
        setStyle({ color: b.getAttribute("data-color") });
      });
    });
    var w = $("#ctW");
    if (w) w.addEventListener("change", function() {
      setStyle({ width: Number(this.value) });
    });
    var ds = $("#ctDash");
    if (ds) ds.addEventListener("change", function() {
      setStyle({ dash: this.value });
    });
    var op = $("#ctOp");
    if (op) op.addEventListener("change", function() {
      setStyle({ opacity: Number(this.value) / 100 });
    });
    var fsz = $("#ctFs");
    if (fsz) fsz.addEventListener("change", function() {
      setStyle({ fontSize: Number(this.value) });
    });
    if (!isD) return;
    var ex = $("#ctExt");
    if (ex) ex.addEventListener("change", function() {
      var v = this.checked;
      editSel(function(x) {
        x.extend = v;
      });
    });
    $("#ctAllTf").addEventListener("change", function() {
      var v = this.checked;
      editSel(function(x) {
        x.allTf = v;
      });
    });
    styleBox.querySelectorAll("[data-lv]").forEach(function(cb) {
      cb.addEventListener("change", function() {
        var i = +cb.getAttribute("data-lv"), v = cb.checked;
        editSel(function(x) {
          x.levels[i].on = v;
        });
      });
    });
    $("#ctLock").addEventListener("click", function() {
      act("lock");
    });
    $("#ctHide").addEventListener("click", function() {
      act("hide");
    });
    $("#ctDup").addEventListener("click", function() {
      act("dup");
    });
    $("#ctFront").addEventListener("click", function() {
      act("front");
    });
    $("#ctBack").addEventListener("click", function() {
      act("back");
    });
    var tk = $("#ctTake");
    if (tk) tk.addEventListener("click", function() {
      takeOrder(selected());
    });
  }
  function posHtml(d) {
    var r = posCalc(d), x = '<div class="ct-pos" id="ctPos" role="status">';
    if (!r || r.error) return x + esc(dt("posErr", { e: r ? r.error : "—" })) + "</div>";
    var fx = function(v) {
      return typeof fxSub === "function" && v != null ? fxSub(v) : "";
    };
    var cur = r.lots ? "USD" : "USDT";
    x += "<div><b>" + esc(dt("t_" + d.type)) + "</b> · " + esc(dt("entry")) + ' <span class="num">' + esc(r.entry) + "</span> · " + esc(dt("stop")) + ' <span class="num">' + esc(r.stop) + "</span> (" + esc(r.slDist) + " / " + esc(r.slPct) + " %) · " + esc(dt("target")) + ' <span class="num">' + esc(r.tp) + "</span> (" + esc(r.tpDist) + " / " + esc(r.tpPct) + " %)</div>";
    x += "<div>" + esc(dt("qty")) + ' <b class="num" id="ctPosQty" data-exact="' + esc(r.qty) + '">' + esc(qtyShow(r.qty)) + "</b>" + (r.lots ? " lots" : "") + " · " + esc(dt("risk")) + ' <b class="num" id="ctPosRisk">' + esc(r.risk) + " " + cur + "</b>" + fx(r.risk) + (r.reward ? " · " + esc(dt("reward")) + ' <span class="num">' + esc(r.reward) + " " + cur + "</span>" : "") + " · " + esc(dt("crv")) + ' <b class="num" id="ctPosCrv">' + esc(r.crv) + "</b>" + (r.crvNet ? " (" + esc(dt("net", { v: r.crvNet })) + ")" : "") + "</div>";
    x += '<div><button type="button" class="btn primary ctb" id="ctTake">' + esc(dt("takeOrder")) + "</button></div>";
    x += "<small>" + esc(dt("posNote")) + "</small></div>";
    return x;
  }
  function setStyle(patch) {
    Object.keys(patch).forEach(function(k) {
      S.style[k] = patch[k];
    });
    S.style = DC.cleanStyle(S.style);
    lsSet("lw_chart_style", S.style);
    var d = selected();
    if (d) editSel(function(x) {
      Object.keys(patch).forEach(function(k) {
        x.style[k] = patch[k];
      });
      x.style = DC.cleanStyle(x.style);
    });
    else {
      renderStyle();
      chart.draw();
    }
  }
  function editSel(fn) {
    var d = selected();
    if (!d) return;
    mutate(function() {
      fn(d);
    });
  }
  function act(what) {
    var d = selected();
    if (!d) return;
    if (what === "lock") editSel(function(x) {
      x.locked = !x.locked;
    });
    else if (what === "hide") editSel(function(x) {
      x.hidden = !x.hidden;
    });
    else if (what === "del") deleteSelected();
    else if (what === "front" || what === "back") mutate(function() {
      DC.moveLayer(S.drawings, d.id, what === "front" ? 1 : -1);
    });
    else if (what === "copy") S.clip = DC.clone(d);
    else if (what === "dup") pasteFrom(d);
    closeMenu();
  }
  function pasteFrom(src) {
    if (!src) return;
    var c = DC.shifted(src, 3 * tfNow(), 0);
    c.tf = curTf();
    c.hidden = false;
    var v = DC.validate(c);
    if (!v) return;
    mutate(function() {
      S.drawings.push(v);
    });
    S.sel = v.id;
    updateUi();
    chart.draw();
  }
  function deleteSelected() {
    if (!S.sel) return;
    var id = S.sel;
    S.sel = null;
    mutate(function() {
      S.drawings = S.drawings.filter(function(d) {
        return d.id !== id;
      });
    });
  }
  $("#ctDel").addEventListener("click", deleteSelected);
  $("#ctClear").addEventListener("click", function() {
    ensureLoaded();
    if (!S.drawings.length || !window.confirm(dt("clearConfirm"))) return;
    S.sel = null;
    mutate(function() {
      S.drawings = [];
    });
  });
  function openMenu(p) {
    var d = selected();
    if (!d) return;
    var items = [["dup", "dup"], ["copy", "copy"], ["lock", d.locked ? "unlock" : "lock"], ["hide", d.hidden ? "show" : "hide"], ["front", "front"], ["back", "back"], ["del", "del"]];
    menu.innerHTML = items.map(function(x) {
      return '<button type="button" class="ctb" role="menuitem" data-act="' + x[0] + '">' + esc(dt(x[1])) + "</button>";
    }).join("") + '<button type="button" class="ctb" role="menuitem" data-act="close">' + esc(dt("close")) + "</button>";
    menu.hidden = false;
    var W = wrap.clientWidth, H = wrap.clientHeight;
    menu.style.left = Math.max(4, Math.min(p.x, W - menu.offsetWidth - 4)) + "px";
    menu.style.top = Math.max(4, Math.min(p.y, H - menu.offsetHeight - 4)) + "px";
    menu.querySelectorAll("[data-act]").forEach(function(b) {
      b.addEventListener("click", function(e) {
        e.stopPropagation();
        if (menuGuarded()) return;
        var a = b.getAttribute("data-act");
        if (a === "close") closeMenu();
        else act(a);
      });
    });
    var f = menu.querySelector(".ctb");
    if (f) f.focus();
  }
  function closeMenu() {
    if (!menu.hidden) {
      menu.hidden = true;
      menu.innerHTML = "";
    }
  }
  function renderList() {
    var ul = $("#ctListUl"), sum = $("#ctListSum");
    if (!ul) return;
    var tfc = S.ex != null ? curTf() : "";
    sum.textContent = dt("list") + " (" + S.drawings.length + ")";
    if (!S.drawings.length) {
      ul.innerHTML = '<li class="ct-note">' + esc(dt("listEmpty")) + "</li>";
      return;
    }
    var hh = "";
    S.drawings.slice().reverse().forEach(function(d) {
      var name = dt("t_" + d.type) + (d.text ? " „" + d.text.slice(0, 18) + "“" : "") + " · " + (d.allTf ? "∀" : d.tf || "—");
      var vis = DC.visibleOn(d, tfc);
      hh += '<li data-id="' + esc(d.id) + '"' + (vis ? "" : ' class="off"') + (d.id === S.sel ? ' aria-current="true"' : "") + '><span aria-hidden="true" style="color:' + esc(d.style.color) + '">●</span><button type="button" class="ct-li-name" data-lsel="' + esc(d.id) + '">' + esc(name) + (d.locked ? " 🔒" : "") + '</button><button type="button" class="ctb" data-leye="' + esc(d.id) + '" aria-label="' + esc(dt(d.hidden ? "show" : "hide") + ": " + name) + '" title="' + esc(dt(d.hidden ? "show" : "hide")) + '">' + (d.hidden ? "◌" : "◉") + '</button><button type="button" class="ctb" data-ldel="' + esc(d.id) + '" aria-label="' + esc(dt("del") + ": " + name) + '" title="' + esc(dt("del")) + '">✕</button></li>';
    });
    ul.innerHTML = hh;
  }
  $("#ctListUl").addEventListener("click", function(e) {
    var b = e.target.closest("button");
    if (!b) return;
    var id = b.getAttribute("data-lsel") || b.getAttribute("data-leye") || b.getAttribute("data-ldel");
    var d = byId(id);
    if (!d) return;
    if (b.hasAttribute("data-lsel")) {
      S.sel = id;
      updateUi();
      chart.draw();
    } else if (b.hasAttribute("data-leye")) mutate(function() {
      d.hidden = !d.hidden;
    });
    else {
      if (S.sel === id) S.sel = null;
      mutate(function() {
        S.drawings = S.drawings.filter(function(x) {
          return x.id !== id;
        });
      });
    }
  });
  $("#ctExport").addEventListener("click", function() {
    ensureLoaded();
    var blob = new Blob([DC.exportJson(S.drawings, { ex: S.ex, base: S.base })], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "lotwise-drawings-" + String(S.ex).replace(/[^\w-]/g, "") + "-" + String(S.base).replace(/[^\w-]/g, "") + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() {
      URL.revokeObjectURL(a.href);
    }, 2e3);
  });
  $("#ctImport").addEventListener("click", function() {
    $("#ctFile").click();
  });
  $("#ctFile").addEventListener("change", function() {
    var f = this.files && this.files[0];
    this.value = "";
    if (!f) return;
    if (f.size > 2e6) {
      message(dt("importBad"));
      return;
    }
    var rd = new FileReader();
    rd.onload = function() {
      importText(String(rd.result || ""));
    };
    rd.readAsText(f);
  });
  function importText(text) {
    var r;
    try {
      r = DC.importJson(text);
    } catch (e) {
      message(dt("importBad"));
      return 0;
    }
    if (!r.items.length) {
      message(dt("importBad"));
      return 0;
    }
    ensureLoaded();
    var tfc = curTf();
    mutate(function() {
      r.items.forEach(function(d) {
        if (!d.tf) d.tf = tfc;
        S.drawings.push(d);
      });
      if (S.drawings.length > DC.MAX_ITEMS) S.drawings = S.drawings.slice(-DC.MAX_ITEMS);
    });
    message(dt("importOk", { n: r.items.length }), true);
    return r.items.length;
  }
  function takeOrder(d) {
    if (!d || d.type !== "long" && d.type !== "short") return;
    var r = posCalc(d);
    if (!r || r.error) {
      message(dt("posErr", { e: r ? r.error : "—" }));
      return;
    }
    var sb = document.querySelector('#orderCard .side button[data-side="' + r.side + '"]');
    if (sb) sb.click();
    var lb = document.querySelector('[data-otype="limit"]');
    if (lb) lb.click();
    $("#oprice").value = r.entry;
    $("#osl").value = r.stop;
    $("#otp").value = r.tp;
    $("#oqty").value = r.qty;
    try {
      if (typeof renderSummary === "function") renderSummary();
    } catch (e) {
    }
    message(dt("takeMsg", { side: r.side, entry: r.entry, stop: r.stop, tp: r.tp, qty: qtyShow(r.qty) }), true);
    var card = document.getElementById("orderCard");
    if (card && card.scrollIntoView) card.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  $("#orisk") && $("#orisk").addEventListener("input", function() {
    posCache.key = "";
    if (selected()) renderStyle();
    chart.draw();
  });
  function toggleKeys(force) {
    keys.hidden = force != null ? !force : !keys.hidden;
    $("#ctKeysBtn").setAttribute("aria-expanded", keys.hidden ? "false" : "true");
  }
  $("#ctKeysBtn").addEventListener("click", function() {
    toggleKeys();
  });
  opts.querySelectorAll("[data-ind]").forEach(function(cb) {
    cb.addEventListener("change", function() {
      S.ind[cb.getAttribute("data-ind")] = cb.checked;
      lsSet("lw_chart_ind", S.ind);
      indCache.key = "";
      chart.draw();
    });
  });
  document.addEventListener("keydown", function(e) {
    var tg = e.target, tag = tg && tg.tagName || "";
    if (/INPUT|SELECT|TEXTAREA/.test(tag) || tg && tg.isContentEditable) return;
    var k = e.key;
    if ((e.ctrlKey || e.metaKey) && !e.altKey) {
      var lk = String(k).toLowerCase();
      if (lk === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if (lk === "z" && e.shiftKey || lk === "y") {
        e.preventDefault();
        redo();
      } else if (lk === "c" && S.sel) {
        S.clip = DC.clone(selected());
      } else if (lk === "v" && S.clip) {
        e.preventDefault();
        pasteFrom(S.clip);
      } else if (lk === "d" && S.sel) {
        e.preventDefault();
        pasteFrom(selected());
      }
      return;
    }
    if (e.altKey) return;
    if (k === "b" || k === "B") {
      var lb = document.querySelector('[data-side="LONG"]');
      if (lb) lb.click();
    } else if (k === "s" || k === "S") {
      var sb = document.querySelector('[data-side="SHORT"]');
      if (sb) sb.click();
    } else if (k === "h" || k === "H") setTool("hline");
    else if (k === "?") {
      e.preventDefault();
      toggleKeys();
    } else if (k === "Escape") {
      if (!menu.hidden) closeMenu();
      else if (!keys.hidden) toggleKeys(false);
      else if (S.draft) S.draft = null;
      else if (S.slDrag) S.slDrag = null;
      else {
        S.tool = null;
        S.sel = null;
        wrap.classList.remove("ct-drawing");
        hint.hidden = true;
      }
      closePops();
      updateUi();
      chart.draw();
    } else if ((k === "Delete" || k === "Backspace") && S.sel) {
      e.preventDefault();
      deleteSelected();
    }
  });
  var sec = document.createElement("div");
  sec.className = "ct-second";
  sec.id = "ctSecond";
  sec.hidden = true;
  sec.innerHTML = '<div class="chartwrap"><canvas id="chart2" aria-label="Second chart"></canvas><div class="legend num" id="legend2"></div></div><p class="ct-note" id="ctSecondNote"></p>';
  var rbar = box.querySelector(".rbar");
  if (rbar && rbar.nextSibling) box.insertBefore(sec, rbar.nextSibling);
  else box.appendChild(sec);
  var chart2 = new Chart($("#chart2"), $("#legend2"));
  var S2 = { key: "", higher: [], loadedFrom: 0, loadedTo: 0, fetchedAt: 0, loading: false, failed: false };
  try {
    window.chart2 = chart2;
    window.LotwiseChartTools = {
      state: S,
      second: S2,
      setTool,
      undo,
      redo,
      select: function(id) {
        S.sel = id;
        updateUi();
        chart.draw();
      },
      act,
      importText,
      exportJson: function() {
        ensureLoaded();
        return DC.exportJson(S.drawings, { ex: S.ex, base: S.base });
      },
      takeOrder: function(id) {
        takeOrder(byId(id));
      },
      posCalc: function(id) {
        var d = byId(id);
        return d ? posCalc(d) : null;
      },
      openMenu,
      hitAt: function(x, y) {
        var d = chart.geo ? hitDrawing({ x, y }, chart.geo, 7) : null;
        return d ? d.id : null;
      },
      setTaskDrawings: function(arr) {
        S.taskDrawings = DC.validateList(arr).map(function(d) {
          d.locked = true;
          d.allTf = true;
          return d;
        });
        chart.draw();
      },
      handles: function(id) {
        var d = byId(id);
        return d && chart.geo ? handles(d, chart.geo) : [];
      },
      reload: function() {
        S.key = null;
        ensureLoaded();
        chart.draw();
      }
    };
  } catch (e) {
  }
  function tf2Options() {
    var main = Paper.TF_MS[meta().tf] || tfNow();
    return (Paper.TF_LIST || ["15m", "1h", "4h", "1d"]).filter(function(x) {
      return Paper.TF_MS[x] > main;
    });
  }
  function fillTf2() {
    var sel = $("#ctTf2"), list = tf2Options();
    var cur = list.indexOf(S.tf2) >= 0 ? S.tf2 : "";
    var html = '<option value="">' + P.esc(t("c_secondOff")) + "</option>";
    list.forEach(function(x) {
      html += '<option value="' + x + '"' + (x === cur ? " selected" : "") + ">" + x + "</option>";
    });
    if (sel.innerHTML !== html) sel.innerHTML = html;
    sel.value = cur;
    return cur;
  }
  $("#ctTf2").addEventListener("change", function() {
    S.tf2 = this.value;
    lsSet("lw_chart_tf2", S.tf2);
    S2.key = "";
    refreshSecond();
  });
  function showSecond(on) {
    sec.hidden = !on;
    if (on) chart2.draw();
  }
  function liveMerge(rows, ms2) {
    var out = rows.map(function(c) {
      return { t: c.t, o: Number(c.o), h: Number(c.h), l: Number(c.l), c: Number(c.c), v: Number(c.v) || 0 };
    });
    var d = chart.data;
    if (!d.length || !out.length) return out;
    var lastMain = d[d.length - 1], bucket = M.bucketStart(lastMain.t, ms2);
    var last = out[out.length - 1];
    if (last.t === bucket) {
      d.forEach(function(c) {
        if (c.t >= bucket) {
          last.h = Math.max(last.h, Number(c.h));
          last.l = Math.min(last.l, Number(c.l));
        }
      });
      last.c = Number(lastMain.c);
    } else if (bucket > last.t) {
      var part = M.aggregate(d.filter(function(c) {
        return c.t >= bucket;
      }), ms2, null);
      if (part.length) out.push(part[part.length - 1]);
    }
    return out;
  }
  function refreshSecond() {
    var cur = fillTf2();
    if (!cur) {
      showSecond(false);
      return;
    }
    var m = meta(), ms2 = Paper.TF_MS[cur];
    var isReplay = typeof mode !== "undefined" && mode === "replay";
    if (isReplay && (typeof replay === "undefined" || !replay)) {
      showSecond(false);
      return;
    }
    var d = chart.data;
    if (!d.length) {
      showSecond(false);
      return;
    }
    showSecond(true);
    $("#ctSecondNote").textContent = isReplay ? t("c_secondNote") : "";
    chart2.title = m.base + " · " + cur + (isReplay ? " · Replay" : "");
    var key = [m.ex, m.base, cur, isReplay ? "r" : "l"].join("|");
    var asOf = d[d.length - 1].t + tfNow();
    var needFrom = (isReplay ? asOf : Date.now()) - 120 * ms2;
    var needTo = isReplay ? Math.max(asOf, replayMeta && replayMeta.loadedTo || asOf) : Date.now();
    var stale = !isReplay && Date.now() - S2.fetchedAt > 6e4;
    var covered = S2.key === key && S2.loadedFrom <= needFrom && S2.loadedTo >= Math.min(needTo, asOf);
    if (covered && !stale) return renderSecond(isReplay, ms2, asOf);
    if (S2.key === key && S2.failed && Date.now() - S2.fetchedAt < 6e4) return renderSecond(isReplay, ms2, asOf);
    if (S2.loading) return renderSecond(isReplay, ms2, asOf);
    S2.loading = true;
    var from = needFrom - 30 * ms2, to = needTo;
    fetchRange(from, to, { ex: m.ex, base: m.base, tf: cur }).then(function(rows) {
      S2.loading = false;
      S2.fetchedAt = Date.now();
      S2.key = key;
      S2.higher = (rows || []).map(function(c) {
        return { t: Number(c.t), o: Number(c.o), h: Number(c.h), l: Number(c.l), c: Number(c.c), v: Number(c.v) || 0 };
      });
      S2.loadedFrom = from;
      S2.loadedTo = to;
      S2.failed = !S2.higher.length;
      refreshSecondSoon();
    }, function() {
      S2.loading = false;
      S2.fetchedAt = Date.now();
      S2.key = key;
      S2.higher = [];
      S2.failed = true;
      renderSecond(isReplay, ms2, asOf);
    });
    renderSecond(isReplay, ms2, asOf);
  }
  function renderSecond(isReplay, ms2, asOf) {
    if (S2.failed && !S2.higher.length) {
      chart2.setData([], ms2);
      $("#ctSecondNote").textContent = t("unavailable");
      return;
    }
    var rows;
    if (isReplay) rows = M.syncedCandles(S2.higher, ms2, chart.data, asOf);
    else rows = liveMerge(S2.higher, ms2);
    chart2.setData(rows, ms2);
  }
  var soon = null;
  function refreshSecondSoon() {
    if (soon) return;
    soon = setTimeout(function() {
      soon = null;
      refreshSecond();
    }, 30);
  }
  var lastLiveSecond = 0;
  var _setData = chart.setData;
  chart.setData = function(arr, tfv) {
    var out = _setData.call(this, arr, tfv);
    refreshSecondSoon();
    return out;
  };
  var _upd = chart.updateFromLive;
  chart.updateFromLive = function(candle) {
    var out = _upd.call(this, candle);
    if (!sec.hidden && Date.now() - lastLiveSecond > 1e3) {
      lastLiveSecond = Date.now();
      refreshSecondSoon();
    }
    return out;
  };
  setInterval(function() {
    if (!sec.hidden && typeof mode !== "undefined" && mode === "live") refreshSecond();
  }, 6e4);
  $("#tf").addEventListener("change", function() {
    S2.key = "";
    refreshSecondSoon();
  });
  updateUi();
  refreshSecondSoon();
  chart.draw();
})();
