/* Generated from src/ – do not edit, run npm run build */
var ProCharts = (function() {
  "use strict";
  var GRID = "#2A3630", MUTED = "#A1AAA3", INK = "#E4E8E5";
  function setup(cv) {
    var dpr = window.devicePixelRatio || 1;
    var w = cv.clientWidth || 300, h = cv.clientHeight || 150;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    var ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.font = "11px Inter, system-ui, sans-serif";
    return { ctx, w, h };
  }
  function range(vals, zero) {
    var lo = Infinity, hi = -Infinity;
    vals.forEach(function(v) {
      if (v != null && isFinite(v)) {
        if (v < lo) lo = v;
        if (v > hi) hi = v;
      }
    });
    if (!isFinite(lo)) return null;
    if (zero) {
      lo = Math.min(lo, 0);
      hi = Math.max(hi, 0);
    }
    if (hi === lo) {
      hi += Math.abs(hi) * 0.01 || 1;
      lo -= Math.abs(lo) * 0.01 || 1;
    }
    var pad = (hi - lo) * 0.08;
    return { lo: lo - pad, hi: hi + pad };
  }
  function axisLabels(g, r, left, top, ph, fmt) {
    var ctx = g.ctx;
    ctx.fillStyle = MUTED;
    ctx.textAlign = "left";
    [r.hi, (r.hi + r.lo) / 2, r.lo].forEach(function(v, i) {
      var y = top + ph * i / 2;
      ctx.strokeStyle = GRID;
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(g.w - 4, y);
      ctx.stroke();
      ctx.fillText(fmt(v), 4, Math.min(g.h - 4, Math.max(10, y + 4)));
    });
  }
  function line(cv, series, opts) {
    var o = opts || {};
    var g = setup(cv);
    var all = [], tmin = Infinity, tmax = -Infinity;
    series.forEach(function(s) {
      s.pts.forEach(function(p) {
        all.push(p.v);
        if (p.t < tmin) tmin = p.t;
        if (p.t > tmax) tmax = p.t;
      });
    });
    var r = range(all, o.zero);
    if (!r || tmax <= tmin) return false;
    var left = o.left || 64, top = 8, pw = g.w - left - 8, ph = g.h - top - (o.fmtX ? 22 : 10);
    var fmt = o.fmtY || function(v) {
      return String(Math.round(v * 100) / 100);
    };
    axisLabels(g, r, left, top, ph, fmt);
    var ctx = g.ctx;
    if (o.zero && r.lo < 0 && r.hi > 0) {
      var zy = top + ph * (r.hi / (r.hi - r.lo));
      ctx.strokeStyle = MUTED;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(left, zy);
      ctx.lineTo(g.w - 4, zy);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    series.forEach(function(s) {
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      s.pts.forEach(function(p, i) {
        var x = left + (p.t - tmin) / (tmax - tmin) * pw;
        var y = top + (r.hi - p.v) / (r.hi - r.lo) * ph;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      if (s.fill) {
        ctx.lineTo(left + pw, top + ph);
        ctx.lineTo(left, top + ph);
        ctx.closePath();
        ctx.fillStyle = s.fill;
        ctx.fill();
      }
    });
    if (o.fmtX) {
      ctx.fillStyle = MUTED;
      ctx.textAlign = "left";
      ctx.fillText(o.fmtX(tmin), left, g.h - 6);
      ctx.textAlign = "right";
      ctx.fillText(o.fmtX(tmax), g.w - 6, g.h - 6);
    }
    return true;
  }
  function bars(cv, list, opts) {
    var o = opts || {};
    var g = setup(cv);
    var r = range(list.map(function(b) {
      return b.v;
    }), true);
    if (!r || !list.length) return false;
    var left = 40, top = 8, pw = g.w - left - 6, ph = g.h - top - 22;
    axisLabels(g, r, left, top, ph, o.fmtY || function(v) {
      return String(Math.round(v));
    });
    var ctx = g.ctx, bw = pw / list.length;
    var zy = top + ph * (r.hi / (r.hi - r.lo));
    list.forEach(function(b, i) {
      var y = top + (r.hi - b.v) / (r.hi - r.lo) * ph;
      ctx.fillStyle = b.color || "#35C982";
      ctx.fillRect(left + i * bw + 1, Math.min(y, zy), Math.max(1, bw - 2), Math.max(1, Math.abs(zy - y)));
    });
    ctx.fillStyle = MUTED;
    ctx.textAlign = "center";
    var every = Math.max(1, Math.ceil(list.length / Math.max(1, Math.floor(pw / 34))));
    list.forEach(function(b, i) {
      if (i % every === 0) ctx.fillText(b.label, left + i * bw + bw / 2, g.h - 6);
    });
    return true;
  }
  function scatter(cv, pts, opts) {
    var o = opts || {};
    var g = setup(cv);
    var rx = range(pts.map(function(p) {
      return p.x;
    }), true), ry = range(pts.map(function(p) {
      return p.y;
    }), true);
    if (!rx || !ry) return false;
    var left = 52, top = 8, pw = g.w - left - 8, ph = g.h - top - 22;
    var fx = o.fmtX || String, fy = o.fmtY || String;
    axisLabels(g, ry, left, top, ph, fy);
    var ctx = g.ctx;
    var X = function(v) {
      return left + (v - rx.lo) / (rx.hi - rx.lo) * pw;
    };
    var Y = function(v) {
      return top + (ry.hi - v) / (ry.hi - ry.lo) * ph;
    };
    ctx.strokeStyle = MUTED;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(X(0), top);
    ctx.lineTo(X(0), top + ph);
    ctx.moveTo(left, Y(0));
    ctx.lineTo(left + pw, Y(0));
    ctx.stroke();
    ctx.setLineDash([]);
    pts.forEach(function(p) {
      ctx.fillStyle = p.color || "rgba(53,201,130,.75)";
      ctx.beginPath();
      ctx.arc(X(p.x), Y(p.y), 3, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = MUTED;
    ctx.textAlign = "left";
    ctx.fillText(fx(rx.lo), left, g.h - 6);
    ctx.textAlign = "right";
    ctx.fillText(fx(rx.hi), g.w - 6, g.h - 6);
    return true;
  }
  function message(cv, text) {
    var g = setup(cv);
    g.ctx.fillStyle = INK;
    g.ctx.textAlign = "center";
    g.ctx.fillText(text, g.w / 2, g.h / 2);
  }
  return { line, bars, scatter, message };
})();
