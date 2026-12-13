/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var LM = root.LearnMath || (typeof require === "function" ? require("./learn-math.js") : null);
  var DEFAULTS = {
    swingLen: 2,
    // fractal n/n, 2–5; a swing is confirmed after n candles to its right have closed
    internalLen: 1,
    // internal (minor) swings for inducement
    atrLen: 14,
    dispAtr: 1.5,
    // displacement: body ≥ dispAtr × ATR(14) of the previous candle
    dispWickMax: 0.35,
    // … and wicks ≤ 35 % of the range
    fvgMinAtr: 0,
    // optional minimum FVG size in ATR (0 = off)
    fvgMinPct: 0,
    // optional minimum FVG size in % of price (0 = off)
    obBody: false,
    // order block zone = high–low (false) or body (true)
    obNeedsDisp: true,
    // order block only if the leg to the break contains a displacement candle
    breakerWindow: 10,
    // invalidation and opposite structure break must be ≤ n candles apart
    eqTolPct: 0.1,
    // equal highs/lows tolerance in % of price …
    eqTolAtr: 0,
    // … or in ATR (if > 0 this is used instead)
    retestMaxBars: 200,
    keep: 300
    // active levels/zones kept (oldest dropped) – memory + speed on phones
  };
  function N(x) {
    return Number(x);
  }
  function num(c) {
    return { o: N(c.o), h: N(c.h), l: N(c.l), c: N(c.c), t: c.t };
  }
  function Engine(opts) {
    var o = {};
    for (var k in DEFAULTS) o[k] = DEFAULTS[k];
    for (var k2 in opts || {}) if (opts[k2] != null && k2 in DEFAULTS) o[k2] = opts[k2];
    o.swingLen = Math.max(2, Math.min(5, Math.floor(o.swingLen)));
    this.o = o;
    this.c = [];
    this.atr = [];
    this.events = [];
    this.byId = {};
    this.swings = [];
    this.lastH = null;
    this.lastL = null;
    this.highs = [];
    this.lows = [];
    this.lastSwingHigh = null;
    this.lastSwingLow = null;
    this.lastHL = null;
    this.lastLH = null;
    this.trend = "sideways";
    this.used = {};
    this.lastBreakI = -1;
    this.liq = [];
    this.fvgs = [];
    this.obs = [];
    this.pendingBrk = [];
    this.retests = [];
    this.internal = [];
  }
  Engine.prototype._add = function(e) {
    e.id = e.kind + ":" + (e.key != null ? e.key : e.i);
    if (this.byId[e.id]) return this.byId[e.id];
    this.events.push(e);
    this.byId[e.id] = e;
    return e;
  };
  Engine.prototype.tol = function(price, i) {
    return this.o.eqTolAtr > 0 ? this.o.eqTolAtr * (this.atr[i] || 0) : Math.abs(price) * this.o.eqTolPct / 100;
  };
  Engine.prototype.push = function(candle) {
    var i = this.c.length, c = num(candle);
    this.c.push(c);
    this.atr.push(LM.atrAt(this.c, i, this.o.atrLen));
    this._statusUpdates(i);
    this._swings(i);
    var brk = this._structure(i);
    this._displacement(i);
    this._fvg(i);
    if (brk) {
      this._orderBlock(brk);
      this._breakers(brk);
      this._retestStart(brk);
    }
    this._internal(i);
    return this;
  };
  Engine.prototype.feed = function(candles, upTo) {
    var end = upTo == null ? candles.length - 1 : Math.min(upTo, candles.length - 1);
    for (var i = this.c.length; i <= end; i++) this.push(candles[i]);
    return this;
  };
  Engine.prototype._swings = function(i) {
    var n = this.o.swingLen, p = i - n;
    if (p < n) return;
    var raw = this.c;
    var hi = LM.isSwingHigh(raw, p, n), lo = LM.isSwingLow(raw, p, n);
    if (hi) this._swing(p, "high", raw[p].h, i);
    if (lo) this._swing(p, "low", raw[p].l, i);
  };
  Engine.prototype._swing = function(p, type, price, i) {
    var prev = type === "high" ? this.lastH : this.lastL;
    var label = type === "high" ? prev == null || price > prev.price ? "HH" : "LH" : prev == null || price > prev.price ? "HL" : "LL";
    var s = this._add({ kind: "swing", key: type + p, i: p, type, price, label, ref: prev != null, confirmedAt: i, t: this.c[p].t });
    this.swings.push(s);
    if (type === "high") {
      this.lastH = s;
      this.highs.push(s);
    } else {
      this.lastL = s;
      this.lows.push(s);
    }
    if (type === "high") {
      this.lastSwingHigh = s;
      if (s.label === "LH" && s.ref) this.lastLH = s;
    } else {
      this.lastSwingLow = s;
      if (s.label === "HL" && s.ref) this.lastHL = s;
    }
    if (s.i > this.lastBreakI) {
      var t = this._trendRead();
      if (t !== "sideways") this.trend = t;
    }
    var same2 = type === "high" ? this.highs : this.lows, eq = null, level = price;
    if (same2.length >= 2) {
      var q = same2[same2.length - 2];
      if (Math.abs(q.price - price) <= this.tol(price, i)) {
        level = type === "low" ? Math.min(q.price, price) : Math.max(q.price, price);
        eq = this._add({
          kind: type === "high" ? "EQH" : "EQL",
          key: q.i + "-" + p,
          i: p,
          a: q.i,
          b: p,
          level,
          pa: q.price,
          pb: price,
          tol: this.tol(price, i),
          tolMode: this.o.eqTolAtr > 0 ? "atr" : "pct",
          confirmedAt: i,
          t: this.c[p].t
        });
      }
    }
    this.liq.push({ swing: s, type, level, eq, from: i + 1 });
    if (this.liq.length > this.o.keep) this.liq.shift();
  };
  Engine.prototype._trendRead = function() {
    var H = this.highs, L = this.lows;
    if (H.length < 2 || L.length < 2) return "sideways";
    var h1 = H[H.length - 2].price, h2 = H[H.length - 1].price, l1 = L[L.length - 2].price, l2 = L[L.length - 1].price;
    if (h2 > h1 && l2 > l1) return "up";
    if (h2 < h1 && l2 < l1) return "down";
    return "sideways";
  };
  Engine.prototype._structure = function(i) {
    if (i < 4) return null;
    var close = this.c[i].c, me = this, tr = this.trend;
    if (!isFinite(close)) return null;
    function free(s) {
      return s && !me.used[s.type + s.i];
    }
    function emit(type, dir, s) {
      me.used[s.type + s.i] = true;
      me.lastBreakI = i;
      return me._add({
        kind: type,
        key: i,
        i,
        dir,
        level: s.price,
        swingI: s.i,
        swingT: me.c[s.i].t,
        close,
        trendBefore: tr,
        confirmedAt: i,
        t: me.c[i].t
      });
    }
    var ev = null;
    if (tr === "up") {
      if (free(this.lastSwingHigh) && close > this.lastSwingHigh.price) ev = emit("BOS", "up", this.lastSwingHigh);
      else if (free(this.lastHL) && close < this.lastHL.price) {
        ev = emit("CHoCH", "down", this.lastHL);
        this.trend = "down";
      } else if (!this.lastHL && free(this.lastSwingLow) && close < this.lastSwingLow.price) {
        ev = emit("CHoCH", "down", this.lastSwingLow);
        this.trend = "down";
      }
    } else if (tr === "down") {
      if (free(this.lastSwingLow) && close < this.lastSwingLow.price) ev = emit("BOS", "down", this.lastSwingLow);
      else if (free(this.lastLH) && close > this.lastLH.price) {
        ev = emit("CHoCH", "up", this.lastLH);
        this.trend = "up";
      } else if (!this.lastLH && free(this.lastSwingHigh) && close > this.lastSwingHigh.price) {
        ev = emit("CHoCH", "up", this.lastSwingHigh);
        this.trend = "up";
      }
    } else {
      if (free(this.lastSwingHigh) && close > this.lastSwingHigh.price) {
        ev = emit("BOS", "up", this.lastSwingHigh);
        this.trend = "up";
      } else if (free(this.lastSwingLow) && close < this.lastSwingLow.price) {
        ev = emit("BOS", "down", this.lastSwingLow);
        this.trend = "down";
      }
    }
    return ev;
  };
  Engine.prototype.isDisplacement = function(j) {
    var c = this.c[j], a = j >= 5 ? this.atr[j - 1] : 0;
    if (!c || !(a > 0)) return null;
    var body = Math.abs(c.c - c.o), range = c.h - c.l;
    if (!(range > 0) || body < this.o.dispAtr * a || (range - body) / range > this.o.dispWickMax) return null;
    return { dir: c.c > c.o ? "up" : "down", body, atr: a, mult: body / a, wickPct: (range - body) / range * 100 };
  };
  Engine.prototype._displacement = function(i) {
    var d = this.isDisplacement(i);
    if (d) this._add({ kind: "DISP", key: i, i, dir: d.dir, body: d.body, atr: d.atr, mult: d.mult, wickPct: d.wickPct, confirmedAt: i, t: this.c[i].t });
  };
  Engine.prototype._fvg = function(i) {
    if (i < 2) return;
    var f = LM.fvgAt(this.c, i - 2);
    if (!f) return;
    var size = f.top - f.bottom, a = this.atr[i];
    if (this.o.fvgMinAtr > 0 && size < this.o.fvgMinAtr * a) return;
    if (this.o.fvgMinPct > 0 && size < Math.abs(f.top) * this.o.fvgMinPct / 100) return;
    var mid = this.c[i - 1], d = this.isDisplacement(i - 1);
    var e = this._add({
      kind: "FVG",
      key: i - 2,
      i: i - 2,
      dir: f.kind === "bull" ? "up" : "down",
      top: f.top,
      bottom: f.bottom,
      c1: i - 2,
      c2: i - 1,
      c3: i,
      h1: this.c[i - 2].h,
      l1: this.c[i - 2].l,
      h3: this.c[i].h,
      l3: this.c[i].l,
      impulseBody: Math.abs(mid.c - mid.o),
      impulseAtr: this.atr[i - 2] > 0 ? Math.abs(mid.c - mid.o) / this.atr[i - 2] : null,
      disp: !!d,
      fill: 0,
      fillHist: [],
      filledAt: null,
      confirmedAt: i,
      t: this.c[i - 2].t
    });
    this.fvgs.push(e);
    if (this.fvgs.length > this.o.keep) this.fvgs.shift();
  };
  Engine.prototype._orderBlock = function(brk) {
    var kind = brk.dir === "up" ? "bull" : "bear", c = this.c, j = brk.i - 1;
    var isBull = function(x2) {
      return x2.c >= x2.o;
    }, isBear = function(x2) {
      return x2.c < x2.o;
    };
    while (j >= 1 && (kind === "bull" ? isBull(c[j]) : isBear(c[j]))) j -= 1;
    var ob = -1;
    for (var k = j; k >= 0 && k >= j - 3; k--) {
      if (kind === "bull" ? isBear(c[k]) : isBull(c[k])) {
        ob = k;
        break;
      }
    }
    if (ob < 0 || this.byId["OB:" + ob]) return;
    var disp = null;
    for (var d = ob + 1; d <= brk.i; d++) {
      var dd = this.isDisplacement(d);
      if (dd && dd.dir === brk.dir) {
        disp = { i: d, mult: dd.mult };
        break;
      }
    }
    if (this.o.obNeedsDisp && !disp) return;
    var x = c[ob];
    var top = this.o.obBody ? Math.max(x.o, x.c) : x.h, bottom = this.o.obBody ? Math.min(x.o, x.c) : x.l;
    var e = this._add({
      kind: "OB",
      key: ob,
      i: ob,
      dir: brk.dir,
      top,
      bottom,
      o: x.o,
      h: x.h,
      l: x.l,
      c: x.c,
      dispI: disp ? disp.i : null,
      dispMult: disp ? disp.mult : null,
      breakId: brk.id,
      breakKind: brk.kind,
      breakI: brk.i,
      breakLevel: brk.level,
      invalidLevel: brk.dir === "up" ? bottom : top,
      status: "fresh",
      mitigatedAt: null,
      invalidAt: null,
      confirmedAt: brk.i,
      t: x.t
    });
    this.obs.push(e);
    if (this.obs.length > this.o.keep) this.obs.shift();
  };
  Engine.prototype._breakers = function(brk) {
    var keep = [];
    for (var n = 0; n < this.pendingBrk.length; n++) {
      var ob = this.pendingBrk[n];
      if (brk.i - ob.invalidAt > this.o.breakerWindow) continue;
      if (brk.dir === ob.dir) {
        keep.push(ob);
        continue;
      }
      var dir = ob.dir === "up" ? "down" : "up";
      var e = this._add({
        kind: "BRK",
        key: ob.i,
        i: ob.i,
        dir,
        top: ob.top,
        bottom: ob.bottom,
        fromOb: ob.id,
        obInvalidAt: ob.invalidAt,
        breakId: brk.id,
        breakKind: brk.kind,
        breakI: brk.i,
        breakLevel: brk.level,
        invalidLevel: dir === "up" ? ob.bottom : ob.top,
        status: "fresh",
        mitigatedAt: null,
        invalidAt: null,
        confirmedAt: brk.i,
        t: ob.t
      });
      this.obs.push(e);
    }
    this.pendingBrk = keep;
  };
  Engine.prototype._retestStart = function(brk) {
    this.retests.push({ brk, until: brk.i + this.o.retestMaxBars });
  };
  Engine.prototype._internal = function(i) {
    var n = this.o.internalLen, p = i - n;
    if (p < n) return;
    if (LM.isSwingHigh(this.c, p, n)) this.internal.push({ i: p, type: "high", price: this.c[p].h, at: i });
    if (LM.isSwingLow(this.c, p, n)) this.internal.push({ i: p, type: "low", price: this.c[p].l, at: i });
    if (this.internal.length > this.o.keep) this.internal.shift();
  };
  Engine.prototype._statusUpdates = function(i) {
    var x = this.c[i], me = this;
    this.fvgs = this.fvgs.filter(function(f) {
      if (i <= f.c3) return true;
      var size = f.top - f.bottom, depth = f.dir === "up" ? f.top - Math.max(f.bottom, x.l) : Math.min(f.top, x.h) - f.bottom;
      var pct = size > 0 ? Math.max(0, Math.min(100, depth / size * 100)) : 100;
      if (pct > f.fill) {
        f.fill = pct;
        f.fillHist.push([i, pct]);
      }
      if (f.fill >= 100) {
        f.filledAt = i;
        return false;
      }
      return true;
    });
    var still = [];
    for (var n = 0; n < this.obs.length; n++) {
      var z = this.obs[n];
      if (i <= z.confirmedAt) {
        still.push(z);
        continue;
      }
      var up = z.dir === "up";
      if (z.mitigatedAt == null && (up ? x.l <= z.top : x.h >= z.bottom)) {
        z.mitigatedAt = i;
        z.status = "mitigated";
      }
      if (up ? x.c < z.bottom : x.c > z.top) {
        z.invalidAt = i;
        z.status = "invalid";
        if (z.kind === "OB") this.pendingBrk.push(z);
        continue;
      }
      still.push(z);
    }
    this.obs = still;
    this.liq = this.liq.filter(function(L) {
      if (i < L.from) return true;
      if (L.type === "high") {
        if (x.c > L.level) {
          L.swing.takenAt = i;
          if (L.eq) L.eq.takenAt = i;
          return false;
        }
        if (x.h > L.level && x.c < L.level) {
          me._sweep(L, i, "down");
          return false;
        }
      } else {
        if (x.c < L.level) {
          L.swing.takenAt = i;
          if (L.eq) L.eq.takenAt = i;
          return false;
        }
        if (x.l < L.level && x.c > L.level) {
          me._sweep(L, i, "up");
          return false;
        }
      }
      return true;
    });
    this._inducement(i);
    this.retests = this.retests.filter(function(R) {
      if (i > R.until) return false;
      if (i <= R.brk.i) return true;
      var b = R.brk, hit = b.dir === "up" ? x.l <= b.level : x.h >= b.level;
      if (!hit) return true;
      var held = b.dir === "up" ? x.c >= b.level : x.c <= b.level;
      me._add({ kind: "RT", key: b.i, i, dir: b.dir, level: b.level, breakId: b.id, breakI: b.i, held, low: x.l, high: x.h, close: x.c, confirmedAt: i, t: x.t });
      return false;
    });
  };
  Engine.prototype._sweep = function(L, i, dir) {
    var x = this.c[i];
    L.swing.sweptAt = i;
    if (L.eq) L.eq.sweptAt = i;
    this._add({
      kind: "SWP",
      key: L.swing.i + L.type,
      i,
      dir,
      level: L.level,
      swingI: L.swing.i,
      swingT: L.swing.t,
      swingPrice: L.swing.price,
      eq: L.eq ? L.eq.id : null,
      wick: dir === "down" ? x.h : x.l,
      close: x.c,
      confirmedAt: i,
      t: x.t
    });
  };
  Engine.prototype._inducement = function(i) {
    var x = this.c[i], zones = this.fvgs.concat(this.obs);
    for (var n = 0; n < zones.length; n++) {
      var z = zones[n];
      if (z.idm || i <= z.confirmedAt || z.mitigatedAt != null || z.kind === "FVG" && z.fill > 0) continue;
      var up = z.dir === "up", best = null;
      for (var k = this.internal.length - 1; k >= 0; k--) {
        var s = this.internal[k];
        if (s.at > i - 1 || s.i <= z.confirmedAt - 0) continue;
        if (up && s.type === "low" && s.price > z.top && x.l < s.price) {
          best = s;
          break;
        }
        if (!up && s.type === "high" && s.price < z.bottom && x.h > s.price) {
          best = s;
          break;
        }
      }
      if (!best) continue;
      z.idm = this._add({
        kind: "IDM",
        key: z.id,
        i,
        dir: z.dir,
        level: best.price,
        swingI: best.i,
        zoneId: z.id,
        zoneKind: z.kind,
        zoneTop: z.top,
        zoneBottom: z.bottom,
        wick: up ? x.l : x.h,
        reachedZone: up ? x.l <= z.top : x.h >= z.bottom,
        confirmedAt: i,
        t: x.t
      }).id;
    }
  };
  Engine.prototype.premiumDiscountAt = function(k) {
    var end = k == null ? this.c.length - 1 : Math.min(k, this.c.length - 1), H = null, L = null, B = null;
    for (var n = this.events.length - 1; n >= 0 && (!H || !L || !B); n--) {
      var e = this.events[n];
      if (e.confirmedAt > end) continue;
      if (e.kind === "swing") {
        if (e.type === "high" && !H) H = e;
        if (e.type === "low" && !L) L = e;
      } else if ((e.kind === "BOS" || e.kind === "CHoCH") && !B) B = e;
    }
    var last = this.c[end];
    if (!H || !L || !last || !(H.price > L.price)) return null;
    var range = H.price - L.price, eq = L.price + range / 2, up = !B || B.dir === "up";
    var pos = (last.c - L.price) / range * 100;
    return {
      hi: H.price,
      hiI: H.i,
      hiAt: H.confirmedAt,
      lo: L.price,
      loI: L.i,
      loAt: L.confirmedAt,
      eq,
      pos,
      close: last.c,
      k: end,
      zone: last.c > eq ? "premium" : last.c < eq ? "discount" : "eq",
      breakId: B ? B.id : null,
      ote: up ? [H.price - range * 0.79, H.price - range * 0.62] : [L.price + range * 0.62, L.price + range * 0.79],
      dir: up ? "up" : "down",
      confirmedAt: Math.max(H.confirmedAt, L.confirmedAt)
    };
  };
  Engine.prototype.premiumDiscount = function() {
    return this.premiumDiscountAt();
  };
  function statusAt(e, k) {
    if (e.kind === "FVG") {
      if (e.filledAt != null && e.filledAt <= k) return { status: "filled", fill: 100 };
      var f = 0;
      for (var n = 0; n < e.fillHist.length; n++) if (e.fillHist[n][0] <= k) f = e.fillHist[n][1];
      return { status: f > 0 ? "partial" : "open", fill: f };
    }
    if (e.kind === "OB" || e.kind === "BRK") {
      if (e.invalidAt != null && e.invalidAt <= k) return { status: "invalid" };
      if (e.mitigatedAt != null && e.mitigatedAt <= k) return { status: "mitigated" };
      return { status: "fresh" };
    }
    return { status: "done" };
  }
  Engine.prototype.snapshot = function(k) {
    var end = k == null ? this.c.length - 1 : k, out = [];
    for (var n = 0; n < this.events.length; n++) {
      var e = this.events[n];
      if (e.confirmedAt > end) continue;
      var s = statusAt(e, end), v = {};
      for (var key in e) if (key !== "fillHist" && key !== "idm") v[key] = e[key];
      v.status = s.status;
      if (s.fill != null) v.fill = s.fill;
      if (v.filledAt != null && v.filledAt > end) v.filledAt = null;
      if (v.mitigatedAt != null && v.mitigatedAt > end) v.mitigatedAt = null;
      if (v.invalidAt != null && v.invalidAt > end) v.invalidAt = null;
      if (v.sweptAt != null && v.sweptAt > end) delete v.sweptAt;
      if (v.takenAt != null && v.takenAt > end) delete v.takenAt;
      if (v.kind === "EQH" || v.kind === "EQL") v.status = v.sweptAt != null ? "swept" : v.takenAt != null ? "taken" : "open";
      out.push(v);
    }
    return out;
  };
  function run(candles, opts, upTo) {
    return new Engine(opts).feed(candles, upTo);
  }
  var cache = typeof WeakMap !== "undefined" ? /* @__PURE__ */ new WeakMap() : null;
  function same(a, b) {
    return !!(a && b) && a.t === b.t && N(a.o) === b.o && N(a.h) === b.h && N(a.l) === b.l && N(a.c) === b.c;
  }
  function forCandles(candles, k, opts) {
    var end = Math.min(k == null ? candles.length - 1 : k, candles.length - 1), key = JSON.stringify(opts || {});
    var ent = cache ? cache.get(candles) : null, eng = ent ? ent[key] : null;
    if (eng) {
      var m = eng.c.length - 1;
      if (m >= 0 && (!same(candles[0], eng.c[0]) || !same(candles[m], eng.c[m]) || m > 0 && !same(candles[m >> 1], eng.c[m >> 1]))) eng = null;
    }
    if (!eng) eng = new Engine(opts);
    if (eng.c.length - 1 < end) eng.feed(candles, end);
    if (cache) {
      if (!ent) {
        ent = {};
        cache.set(candles, ent);
      }
      ent[key] = eng;
    }
    return eng;
  }
  var GROUPS = {
    structure: ["swing", "BOS", "CHoCH"],
    fvg: ["FVG"],
    ob: ["OB"],
    breaker: ["BRK"],
    liquidity: ["SWP", "EQH", "EQL"],
    pd: ["PD"],
    idm: ["IDM"],
    disp: ["DISP"],
    retest: ["RT"]
  };
  var api = { Engine, run, forCandles, statusAt, DEFAULTS, GROUPS, LM };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseSMC = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
