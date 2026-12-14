/* Generated from src/ – do not edit, run npm run build */
var LotwiseExamples = (function(root) {
  "use strict";
  var req = typeof require === "function" ? require : null;
  function dep(name2, file) {
    return root[name2] || (req ? req(file) : null);
  }
  var LM = dep("LearnMath", "../learn-math.js");
  if (LM && !root.LearnMath) root.LearnMath = LM;
  var CP = dep("LotwiseChartPatterns", "../chart-patterns.js");
  var CA = dep("LotwiseCandles", "../candle-patterns.js");
  var SMC = dep("LotwiseSMC", "../smc.js");
  var OF = dep("LotwiseOrderflow", "../orderflow.js");
  var N = dep("LotwisePatI18n", "../pattern-i18n.js");
  var Q = 2e4;
  var WIN_MAX = 170;
  var AFTER = 6;
  var ZONE_MAX = 120;
  var BUF_ATR = 0.1;
  var LABEL_GAP = 9;
  var W = 360, H = 200;
  var LESSONS = {
    "4.2": ["smc:BOS"],
    "4.3": ["smc:CHoCH"],
    "4.4": ["smc:SWP"],
    "4.5": ["smc:DISP"],
    "4.6": ["smc:FVG"],
    "4.7": ["smc:OB"],
    "4.7b": ["smc:BRK"],
    "5.2": ["sd:RBR", "sd:DBR", "sd:RBD", "sd:DBD"],
    "5.5": ["sd:DBR", "sd:RBD"],
    "9.1": ["of:vp"],
    "9.2": ["of:vwap"]
  };
  if (CP) LESSONS["10.1"] = ["chart:doubleBottom", "chart:doubleTop"];
  var SMC_KINDS = ["BOS", "CHoCH", "SWP", "DISP", "FVG", "OB", "BRK"];
  var SD_TYPES = ["RBR", "DBR", "RBD", "DBD"];
  function allKeys() {
    var k = [];
    if (CP) Object.keys(CP.DEF).forEach(function(id) {
      k.push("chart:" + id);
    });
    if (CA) CA.DEF.forEach(function(d) {
      if (d.dir === "bull" || d.dir === "bear") k.push("candle:" + d.id);
    });
    SMC_KINDS.forEach(function(x) {
      k.push("smc:" + x);
    });
    SD_TYPES.forEach(function(x) {
      k.push("sd:" + x);
    });
    k.push("of:vp", "of:vwap");
    return k;
  }
  var CHART_REV = ["doubleBottom", "doubleTop", "tripleBottom", "tripleTop", "inverseHeadShoulders", "headShoulders", "roundingBottom", "roundingTop", "cupHandle", "inverseCupHandle"];
  var CANDLE_ONE = ["hammer", "hangingMan", "invertedHammer", "shootingStar", "doji", "dragonflyDoji", "gravestoneDoji", "longLeggedDoji", "spinningTop", "bullMarubozu", "bearMarubozu", "bullBeltHold", "bearBeltHold"];
  var SMC_CH = { BOS: "4.2", CHoCH: "4.3", SWP: "4.4", DISP: "4.5", FVG: "4.6", OB: "4.7", BRK: "4.7b" };
  function lessonOf(key) {
    var p = String(key).split(":"), f = p[0], id = p[1], ch;
    if (f === "chart") ch = CHART_REV.indexOf(id) >= 0 ? "10.2" : "10.3";
    else if (f === "candle") ch = CANDLE_ONE.indexOf(id) >= 0 ? "10.4" : "10.5";
    else if (f === "smc") ch = SMC_CH[id];
    else if (f === "sd") ch = "5.2";
    else if (f === "of") ch = id === "vp" ? "9.1" : "9.2";
    if (!ch) return null;
    var st = ch.split(".")[0];
    return { ch, href: "/learn/" + st + "/" + (f === "chart" || f === "candle" ? "#pat-" + id : "#ch-" + ch.replace(".", "-")) };
  }
  function num(x) {
    return typeof x === "number" ? x : Number(x);
  }
  function n1(x) {
    return Math.round(x * 10) / 10;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function atrSeries(cs, len) {
    len = len || 14;
    var out = new Array(cs.length), sum = 0, tr = [];
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i], p = i ? cs[i - 1] : null;
      var r = p ? Math.max(c.h - c.l, Math.abs(c.h - p.c), Math.abs(c.l - p.c)) : c.h - c.l;
      tr.push(r);
      sum += r;
      if (i >= len) sum -= tr[i - len];
      out[i] = i >= len - 1 ? sum / len : null;
    }
    return out;
  }
  function norm(cs) {
    return cs.map(function(c) {
      return { t: num(c.t), o: num(c.o), h: num(c.h), l: num(c.l), c: num(c.c), v: num(c.v) || 0 };
    });
  }
  function encode(cs) {
    var lo = Infinity, hi = -Infinity;
    cs.forEach(function(c) {
      lo = Math.min(lo, c.l);
      hi = Math.max(hi, c.h);
    });
    var st = (hi - lo) / Q || 1e-9;
    var r = function(p) {
      return Math.round((p - lo) / st);
    };
    return { lo, st, p: cs.map(function(c) {
      return [r(c.o), r(c.h), r(c.l), r(c.c), Number((c.v || 0).toPrecision(4))];
    }) };
  }
  function decode(w) {
    return w.p.map(function(r, k) {
      return { t: w.t0 + k * w.tfMs, o: w.lo + r[0] * w.st, h: w.lo + r[1] * w.st, l: w.lo + r[2] * w.st, c: w.lo + r[3] * w.st, v: r[4] };
    });
  }
  function zoneOutcome(cs, up, top, bottom, atr, start) {
    var entry = up ? top : bottom, stop = up ? bottom - BUF_ATR * atr : top + BUF_ATR * atr, risk = Math.abs(entry - stop);
    var target = up ? entry + 2 * risk : entry - 2 * risk;
    var o = { entry, stop, target, filledAt: null, exitAt: null, result: "open" };
    for (var i = start + 1; i <= Math.min(cs.length - 1, start + ZONE_MAX); i++) {
      var c = cs[i];
      if (o.filledAt == null) {
        if (up ? c.l <= entry : c.h >= entry) o.filledAt = i;
        else continue;
      }
      if (up ? c.l <= stop : c.h >= stop) {
        o.exitAt = i;
        o.result = "stop";
        break;
      }
      if (i > o.filledAt || (up ? c.c >= target : c.c <= target)) {
        if (up ? c.h >= target : c.l <= target) {
          o.exitAt = i;
          o.result = "target";
          break;
        }
      }
    }
    return o;
  }
  function clarity(p) {
    var A = p.atr || 1, span = p.last - p.from, sc = -Math.abs(span - 35) / 35;
    var dU = p.upper ? Math.abs(p.upper.b.p - p.upper.a.p) / A : 0, dL = p.lower ? Math.abs(p.lower.b.p - p.lower.a.p) / A : 0;
    if (p.id === "ascTriangle" || p.id === "descTriangle") sc += 2 * (Math.max(dU, dL) - 3 * Math.min(dU, dL));
    if (p.id === "symTriangle") sc += Math.min(dU, dL) - Math.abs(dU - dL);
    if (p.id === "rectangle") sc -= dU + dL;
    sc += Math.min(3, (p.height || 0) / A) / 3;
    return sc;
  }
  function detect(cs0, opts) {
    opts = opts || {};
    var cs = norm(cs0), atr = atrSeries(cs), out = [], E = cs.length - 1;
    var fam = opts.families || { chart: 1, candle: 1, smc: 1, sd: 1, of: 1 };
    if (fam.chart && CP) {
      var list = CP.analyze(cs);
      list.forEach(function(p) {
        if (p.confirmedAt == null) return;
        var res = p.status === "target" ? "target" : p.status === "stop" ? "stop" : p.status === "invalid" && p.reason === "fakeout" ? "fakeout" : p.status === "confirmed" ? "open" : null;
        if (!res) return;
        var overlap = list.some(function(q) {
          return q !== p && q.confirmedAt != null && q.from <= p.last && q.last >= p.from;
        });
        out.push({
          key: "chart:" + p.id,
          family: "chart",
          id: p.id,
          side: p.breakDir === "down" ? "short" : "long",
          from: p.from,
          last: p.last,
          at: p.confirmedAt,
          pause: p.confirmedAt - 1,
          endI: p.endedAt != null ? p.endedAt : E,
          result: res,
          plan: { entry: p.entry, stop: p.stop, target: p.target },
          overlap,
          marks: { upper: p.upper, lower: p.lower, trigger: p.trigger, level: p.level, status: p.status, reason: p.reason },
          size: p.atr ? p.height / p.atr : 0,
          score: clarity(p)
        });
      });
    }
    if (fam.candle && CA) {
      CA.scan(cs, { gaps: false }).forEach(function(h) {
        if (h.dir !== "bull" && h.dir !== "bear") return;
        var o = CA.outcome(cs, h);
        if (!o || o.confirmedAt == null) return;
        var res = o.status === "target" ? "target" : o.status === "stop" ? "stop" : "open";
        out.push({
          key: "candle:" + h.id,
          family: "candle",
          id: h.id,
          side: h.dir === "bull" ? "long" : "short",
          from: h.from,
          last: h.i,
          at: o.confirmedAt,
          pause: o.confirmedAt - 1,
          endI: o.exitAt != null ? o.exitAt : E,
          result: res,
          plan: { entry: o.entry, stop: o.stop, target: o.target },
          marks: { hi: Math.max(o.trigger, o.stop), lo: Math.min(o.trigger, o.stop), ctx: h.ctx },
          size: h.atr ? o.height / h.atr : 0,
          score: -Math.abs((h.atr ? o.height / h.atr : 0) - 1.5)
        });
      });
    }
    if (fam.smc && SMC) {
      SMC.run(cs).snapshot().forEach(function(e) {
        if (SMC_KINDS.indexOf(e.kind) < 0 || e.confirmedAt == null) return;
        var a = atr[e.confirmedAt] || atr[E] || 1, side = e.dir === "down" ? "short" : "long", x;
        if (e.kind === "BOS" || e.kind === "CHoCH" || e.kind === "SWP") {
          if (e.swingI == null || e.i - e.swingI < 3) return;
          x = {
            from: e.swingI,
            last: e.i,
            plan: null,
            result: "info",
            endI: Math.min(E, e.confirmedAt + 12),
            marks: { level: e.level, swingI: e.swingI, wick: e.wick },
            size: Math.abs(num(e.close || e.wick || e.level) - e.level) / a,
            score: -Math.abs(e.i - e.swingI - 12) / 12
          };
        } else if (e.kind === "DISP") {
          x = { from: Math.max(0, e.i - 3), last: e.i, plan: null, result: "info", endI: Math.min(E, e.i + 12), marks: { mult: e.mult }, size: e.mult, score: -Math.abs(e.mult - 2.2) };
        } else {
          var top = e.top, bottom = e.bottom, up = e.dir === "up";
          if (!(top > bottom)) return;
          var zo = zoneOutcome(cs, up, top, bottom, a, e.confirmedAt);
          var fromZ = e.kind === "FVG" ? e.c1 : e.i;
          x = {
            from: fromZ,
            last: e.kind === "FVG" ? e.c3 : e.i,
            plan: { entry: zo.entry, stop: zo.stop, target: zo.target },
            result: zo.filledAt == null ? "open" : zo.result,
            endI: zo.exitAt != null ? zo.exitAt : Math.min(E, (zo.filledAt != null ? zo.filledAt : e.confirmedAt) + 12),
            marks: { top, bottom, filledAt: zo.filledAt },
            size: (top - bottom) / a,
            score: -Math.abs((top - bottom) / a - 0.8)
          };
        }
        x.key = "smc:" + e.kind;
        x.family = "smc";
        x.id = e.kind;
        x.side = side;
        x.at = e.confirmedAt;
        x.pause = e.confirmedAt - 1;
        x.src = e.id;
        out.push(x);
      });
    }
    if (fam.sd && LM && LM.findSDZones) {
      LM.findSDZones(cs, E).forEach(function(z) {
        var up = z.kind === "demand", at = z.legOutEnd, a = z.atr || atr[at] || 1;
        var zo = zoneOutcome(cs, up, z.top, z.bottom, a, at);
        out.push({
          key: "sd:" + z.type,
          family: "sd",
          id: z.type,
          side: up ? "long" : "short",
          from: Math.max(0, z.legIn),
          last: z.legOutEnd,
          at,
          pause: at - 1,
          endI: zo.exitAt != null ? zo.exitAt : Math.min(E, (zo.filledAt != null ? zo.filledAt : at) + 12),
          result: zo.filledAt == null ? "open" : zo.result,
          plan: { entry: zo.entry, stop: zo.stop, target: zo.target },
          marks: { top: z.top, bottom: z.bottom, baseStart: z.baseStart, baseEnd: z.baseEnd, filledAt: zo.filledAt },
          size: (z.top - z.bottom) / a,
          score: -Math.abs((z.top - z.bottom) / a - 0.8) + Math.min(2, z.dispBody / a) / 2
        });
      });
    }
    if (fam.of && OF && cs.length >= 60) {
      var a0 = Math.max(0, cs.length - 96), vp = OF.volumeProfile(cs, a0, E, 24, 0.7);
      if (vp && vp.total > 0) {
        var share = vp.bins[vp.poc].v / vp.total;
        out.push({
          key: "of:vp",
          family: "of",
          id: "vp",
          side: "both",
          from: a0,
          last: E,
          at: E,
          pause: E,
          endI: E,
          result: "desc",
          plan: null,
          marks: { poc: vp.pocPrice, vah: vp.vah, val: vp.val, bins: vp.bins.map(function(b) {
            return Math.round(b.v / vp.total * 1e3) / 1e3;
          }), lo: vp.lo, hi: vp.hi, inVa: vp.bins.map(function(b) {
            return b.inVa ? 1 : 0;
          }) },
          size: share * 24,
          score: share
        });
      }
      var vw = OF.vwap(cs), b0 = Math.max(0, cs.length - 96);
      var day0 = Math.floor(cs[E].t / 864e5), s0 = E;
      while (s0 > 0 && Math.floor(cs[s0 - 1].t / 864e5) === day0) s0--;
      var from = Math.max(b0, s0 - 48);
      if (vw[E] && vw[E].sd > 0) out.push({
        key: "of:vwap",
        family: "of",
        id: "vwap",
        side: "both",
        from,
        last: E,
        at: E,
        pause: E,
        endI: E,
        result: "desc",
        plan: null,
        marks: { vwap: vw.slice(from).map(function(v) {
          return v ? [v.vwap, v.sd] : null;
        }) },
        size: 1,
        score: (E - s0) / 96
      });
    }
    out.forEach(function(x) {
      x.t = cs[x.at].t;
    });
    return out;
  }
  function windowFor(x, len) {
    if (x.family === "of") return [x.from, x.last];
    var a = Math.max(0, x.from - 30), b = Math.min(len - 1, Math.max(x.endI, x.at) + AFTER);
    return [a, b];
  }
  function redetect(win, x, a) {
    var fam = {};
    fam[x.family] = 1;
    var list = detect(win, { families: fam });
    return list.filter(function(y) {
      if (y.key !== x.key || y.side !== x.side) return false;
      if (x.family === "of") return true;
      return y.from === x.from - a && y.last === x.last - a && y.at === x.at - a && y.result === x.result;
    })[0] || null;
  }
  var MIN_SIZE = { chart: 1.2, candle: 0.8, smc: 0.15, sd: 0.2, of: 0 };
  function quality(x, win) {
    if (x.family === "chart") {
      if (x.last - x.from < 12) return "too few candles";
      if (x.overlap) return "overlaps another chart pattern";
    }
    if (x.size < MIN_SIZE[x.family]) return "too small vs ATR";
    if ((x.family === "smc" || x.family === "sd") && x.plan && x.size > 3) return "zone too wide vs ATR";
    if (x.family !== "of" && win.length - 1 - x.at < 3) return "too close to the end (not complete)";
    if (win.length > WIN_MAX) return "window too long";
    if (x.plan) {
      var g = geometry(win, x), ys = [x.plan.entry, x.plan.stop, x.plan.target].filter(function(p) {
        return p != null;
      }).map(g.y).sort(function(p, q) {
        return p - q;
      });
      for (var i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] < LABEL_GAP) return "labels would overlap";
    }
    return null;
  }
  var TX = {
    en: {
      target: "target reached",
      stop: "stop hit",
      open: "still open",
      fakeout: "fakeout \u2013 closed back inside",
      info: "confirmed",
      desc: "description \u2013 no result",
      entry: "Entry",
      stopW: "Stop",
      targetW: "Target",
      auto: "Real chart \u2013 detected automatically",
      pause: "Replay pause",
      week: "Current example this week",
      none: "No clear example found this week \u2013 only the checked standard picture.",
      replay: "Open in Replay",
      archive: "Earlier examples",
      potw: "Pattern of the week",
      send: "Send as a task",
      found: "confirmed {date}",
      long: "Long",
      short: "Short",
      demand: "demand zone",
      supply: "supply zone",
      vp: "Volume profile (last 96 candles)",
      vwap: "Session VWAP \xB11\u03C3 / \xB12\u03C3",
      note: "Learning aid \u2013 a model's reading, not a signal. One example says nothing about the future.",
      loading: "Loading current examples \u2026",
      unavailable: "Current examples: data currently unavailable.",
      allEx: "All current examples",
      plan2R: "learning plan: entry at the zone edge, stop behind it, target 2R",
      planPat: "learning plan: measured move",
      open2: "Example: {name}",
      side: "{side} reading",
      updated: "Updated {date} \xB7 weekly"
    },
    de: {
      target: "Ziel erreicht",
      stop: "Stopp getroffen",
      open: "noch offen",
      fakeout: "Fakeout \u2013 zur\xFCck ins Muster geschlossen",
      info: "best\xE4tigt",
      desc: "Beschreibung \u2013 kein Ergebnis",
      entry: "Einstieg",
      stopW: "Stopp",
      targetW: "Ziel",
      auto: "Echter Chart \u2013 automatisch erkannt",
      pause: "Replay-Pause",
      week: "Aktuelles Beispiel dieser Woche",
      none: "Diese Woche kein klares Beispiel gefunden \u2013 hier nur das gepr\xFCfte Standardbild.",
      replay: "Im Replay \xF6ffnen",
      archive: "Fr\xFChere Beispiele",
      potw: "Muster der Woche",
      send: "Als Aufgabe verschicken",
      found: "best\xE4tigt {date}",
      long: "Long",
      short: "Short",
      demand: "Nachfragezone",
      supply: "Angebotszone",
      vp: "Volumenprofil (letzte 96 Kerzen)",
      vwap: "Session-VWAP \xB11\u03C3 / \xB12\u03C3",
      note: "Lernhilfe \u2013 Lesart eines Modells, kein Signal. Ein einzelnes Beispiel sagt nichts \xFCber die Zukunft.",
      loading: "Aktuelle Beispiele werden geladen \u2026",
      unavailable: "Aktuelle Beispiele: Daten gerade nicht verf\xFCgbar.",
      allEx: "Alle aktuellen Beispiele",
      plan2R: "Lernplan: Einstieg an der Zonenkante, Stopp dahinter, Ziel 2R",
      planPat: "Lernplan: Kursziel nach Musterh\xF6he",
      open2: "Beispiel: {name}",
      side: "{side}-Lesart",
      updated: "Aktualisiert {date} \xB7 w\xF6chentlich"
    },
    tr: {
      target: "hedefe ula\u015Ft\u0131",
      stop: "stop oldu",
      open: "h\xE2l\xE2 a\xE7\u0131k",
      fakeout: "fakeout \u2013 formasyonun i\xE7ine geri kapand\u0131",
      info: "onayland\u0131",
      desc: "a\xE7\u0131klama \u2013 sonu\xE7 yok",
      entry: "Giri\u015F",
      stopW: "Stop",
      targetW: "Hedef",
      auto: "Ger\xE7ek grafik \u2013 otomatik tespit",
      pause: "Replay duraklamas\u0131",
      week: "Bu haftan\u0131n g\xFCncel \xF6rne\u011Fi",
      none: "Bu hafta net bir \xF6rnek bulunamad\u0131 \u2013 yaln\u0131zca kontrol edilmi\u015F standart resim.",
      replay: "Replay\u2019de a\xE7",
      archive: "\xD6nceki \xF6rnekler",
      potw: "Haftan\u0131n formasyonu",
      send: "G\xF6rev olarak g\xF6nder",
      found: "onay {date}",
      long: "Long",
      short: "Short",
      demand: "talep b\xF6lgesi",
      supply: "arz b\xF6lgesi",
      vp: "Hacim profili (son 96 mum)",
      vwap: "Seans VWAP \xB11\u03C3 / \xB12\u03C3",
      note: "\xD6\u011Frenme yard\u0131m\u0131 \u2013 bir modelin okumas\u0131, sinyal de\u011Fil. Tek bir \xF6rnek gelecek hakk\u0131nda bir \u015Fey s\xF6ylemez.",
      loading: "G\xFCncel \xF6rnekler y\xFCkleniyor \u2026",
      unavailable: "G\xFCncel \xF6rnekler: veriler \u015Fu anda kullan\u0131lam\u0131yor.",
      allEx: "T\xFCm g\xFCncel \xF6rnekler",
      plan2R: "\xF6\u011Frenme plan\u0131: giri\u015F b\xF6lge kenar\u0131nda, stop arkas\u0131nda, hedef 2R",
      planPat: "\xF6\u011Frenme plan\u0131: formasyon y\xFCksekli\u011Fi kadar hedef",
      open2: "\xD6rnek: {name}",
      side: "{side} okumas\u0131",
      updated: "G\xFCncellendi {date} \xB7 haftal\u0131k"
    },
    ar: {
      target: "\u062A\u062D\u0642\u0642 \u0627\u0644\u0647\u062F\u0641",
      stop: "\u0636\u064F\u0631\u0628 \u0627\u0644\u0648\u0642\u0641",
      open: "\u0645\u0627 \u0632\u0627\u0644 \u0645\u0641\u062A\u0648\u062D\u064B\u0627",
      fakeout: "\u0627\u062E\u062A\u0631\u0627\u0642 \u0643\u0627\u0630\u0628 \u2013 \u0623\u063A\u0644\u0642 \u062F\u0627\u062E\u0644 \u0627\u0644\u0646\u0645\u0637 \u0645\u062C\u062F\u062F\u064B\u0627",
      info: "\u0645\u0624\u0643\u064E\u0651\u062F",
      desc: "\u0648\u0635\u0641 \u2013 \u0628\u0644\u0627 \u0646\u062A\u064A\u062C\u0629",
      entry: "\u0627\u0644\u062F\u062E\u0648\u0644",
      stopW: "\u0627\u0644\u0648\u0642\u0641",
      targetW: "\u0627\u0644\u0647\u062F\u0641",
      auto: "\u0631\u0633\u0645 \u062D\u0642\u064A\u0642\u064A \u2013 \u0627\u0643\u062A\u064F\u0634\u0641 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627",
      pause: "\u0625\u064A\u0642\u0627\u0641 Replay",
      week: "\u0627\u0644\u0645\u062B\u0627\u0644 \u0627\u0644\u062D\u0627\u0644\u064A \u0644\u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639",
      none: "\u0644\u0645 \u064A\u064F\u0639\u062B\u0631 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0639\u0644\u0649 \u0645\u062B\u0627\u0644 \u0648\u0627\u0636\u062D \u2013 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u064A\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0641\u062D\u0648\u0635\u0629 \u0641\u0642\u0637.",
      replay: "\u0627\u0641\u062A\u062D \u0641\u064A Replay",
      archive: "\u0623\u0645\u062B\u0644\u0629 \u0633\u0627\u0628\u0642\u0629",
      potw: "\u0646\u0645\u0637 \u0627\u0644\u0623\u0633\u0628\u0648\u0639",
      send: "\u0623\u0631\u0633\u0644 \u0643\u0645\u0647\u0645\u0629",
      found: "\u062A\u0623\u0643\u062F {date}",
      long: "\u0634\u0631\u0627\u0621",
      short: "\u0628\u064A\u0639",
      demand: "\u0645\u0646\u0637\u0642\u0629 \u0637\u0644\u0628",
      supply: "\u0645\u0646\u0637\u0642\u0629 \u0639\u0631\u0636",
      vp: "\u0645\u0644\u0641 \u0627\u0644\u062D\u062C\u0645 (\u0622\u062E\u0631 96 \u0634\u0645\u0639\u0629)",
      vwap: "VWAP \u0627\u0644\u062C\u0644\u0633\u0629 \xB11\u03C3 / \xB12\u03C3",
      note: "\u0623\u062F\u0627\u0629 \u062A\u0639\u0644\u0651\u0645 \u2013 \u0642\u0631\u0627\u0621\u0629 \u0646\u0645\u0648\u0630\u062C\u060C \u0644\u064A\u0633\u062A \u0625\u0634\u0627\u0631\u0629. \u0645\u062B\u0627\u0644 \u0648\u0627\u062D\u062F \u0644\u0627 \u064A\u0642\u0648\u0644 \u0634\u064A\u0626\u064B\u0627 \u0639\u0646 \u0627\u0644\u0645\u0633\u062A\u0642\u0628\u0644.",
      loading: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0623\u0645\u062B\u0644\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u2026",
      unavailable: "\u0627\u0644\u0623\u0645\u062B\u0644\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629: \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u064B\u0627.",
      allEx: "\u0643\u0644 \u0627\u0644\u0623\u0645\u062B\u0644\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629",
      plan2R: "\u062E\u0637\u0629 \u062A\u0639\u0644\u0651\u0645: \u0627\u0644\u062F\u062E\u0648\u0644 \u0639\u0646\u062F \u062D\u0627\u0641\u0629 \u0627\u0644\u0645\u0646\u0637\u0642\u0629\u060C \u0627\u0644\u0648\u0642\u0641 \u062E\u0644\u0641\u0647\u0627\u060C \u0627\u0644\u0647\u062F\u0641 2R",
      planPat: "\u062E\u0637\u0629 \u062A\u0639\u0644\u0651\u0645: \u0647\u062F\u0641 \u0628\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0646\u0645\u0637",
      open2: "\u0645\u062B\u0627\u0644: {name}",
      side: "\u0642\u0631\u0627\u0621\u0629 {side}",
      updated: "\u062D\u064F\u062F\u0651\u062B {date} \xB7 \u0623\u0633\u0628\u0648\u0639\u064A\u064B\u0627"
    },
    es: {
      target: "objetivo alcanzado",
      stop: "stop tocado",
      open: "a\xFAn abierto",
      fakeout: "fakeout \u2013 cerr\xF3 de nuevo dentro",
      info: "confirmado",
      desc: "descripci\xF3n \u2013 sin resultado",
      entry: "Entrada",
      stopW: "Stop",
      targetW: "Objetivo",
      auto: "Gr\xE1fico real \u2013 detectado autom\xE1ticamente",
      pause: "Pausa de Replay",
      week: "Ejemplo actual de esta semana",
      none: "Esta semana no hay un ejemplo claro \u2013 solo la imagen est\xE1ndar revisada.",
      replay: "Abrir en Replay",
      archive: "Ejemplos anteriores",
      potw: "Patr\xF3n de la semana",
      send: "Enviar como tarea",
      found: "confirmado {date}",
      long: "Long",
      short: "Short",
      demand: "zona de demanda",
      supply: "zona de oferta",
      vp: "Perfil de volumen (\xFAltimas 96 velas)",
      vwap: "VWAP de sesi\xF3n \xB11\u03C3 / \xB12\u03C3",
      note: "Ayuda de aprendizaje \u2013 lectura de un modelo, no una se\xF1al. Un solo ejemplo no dice nada del futuro.",
      loading: "Cargando ejemplos actuales \u2026",
      unavailable: "Ejemplos actuales: datos no disponibles ahora.",
      allEx: "Todos los ejemplos actuales",
      plan2R: "plan de aprendizaje: entrada en el borde de la zona, stop detr\xE1s, objetivo 2R",
      planPat: "plan de aprendizaje: objetivo por la altura del patr\xF3n",
      open2: "Ejemplo: {name}",
      side: "lectura {side}",
      updated: "Actualizado {date} \xB7 semanal"
    },
    ru: {
      target: "\u0446\u0435\u043B\u044C \u0434\u043E\u0441\u0442\u0438\u0433\u043D\u0443\u0442\u0430",
      stop: "\u0441\u0440\u0430\u0431\u043E\u0442\u0430\u043B \u0441\u0442\u043E\u043F",
      open: "\u0435\u0449\u0451 \u043E\u0442\u043A\u0440\u044B\u0442",
      fakeout: "\u0444\u0435\u0439\u043A\u0430\u0443\u0442 \u2013 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435 \u0441\u043D\u043E\u0432\u0430 \u0432\u043D\u0443\u0442\u0440\u0438",
      info: "\u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u043E",
      desc: "\u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u2013 \u0431\u0435\u0437 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430",
      entry: "\u0412\u0445\u043E\u0434",
      stopW: "\u0421\u0442\u043E\u043F",
      targetW: "\u0426\u0435\u043B\u044C",
      auto: "\u0420\u0435\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0440\u0430\u0444\u0438\u043A \u2013 \u043D\u0430\u0439\u0434\u0435\u043D \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438",
      pause: "\u041F\u0430\u0443\u0437\u0430 Replay",
      week: "\u0410\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u0438\u043C\u0435\u0440 \u044D\u0442\u043E\u0439 \u043D\u0435\u0434\u0435\u043B\u0438",
      none: "\u041D\u0430 \u044D\u0442\u043E\u0439 \u043D\u0435\u0434\u0435\u043B\u0435 \u0447\u0451\u0442\u043A\u043E\u0433\u043E \u043F\u0440\u0438\u043C\u0435\u0440\u0430 \u043D\u0435\u0442 \u2013 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u0430\u044F \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430.",
      replay: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 Replay",
      archive: "\u041F\u0440\u0435\u0436\u043D\u0438\u0435 \u043F\u0440\u0438\u043C\u0435\u0440\u044B",
      potw: "\u041F\u0430\u0442\u0442\u0435\u0440\u043D \u043D\u0435\u0434\u0435\u043B\u0438",
      send: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u043A \u0437\u0430\u0434\u0430\u043D\u0438\u0435",
      found: "\u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u043E {date}",
      long: "Long",
      short: "Short",
      demand: "\u0437\u043E\u043D\u0430 \u0441\u043F\u0440\u043E\u0441\u0430",
      supply: "\u0437\u043E\u043D\u0430 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F",
      vp: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u043E\u0431\u044A\u0451\u043C\u0430 (\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 96 \u0441\u0432\u0435\u0447\u0435\u0439)",
      vwap: "VWAP \u0441\u0435\u0441\u0441\u0438\u0438 \xB11\u03C3 / \xB12\u03C3",
      note: "\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u043E\u043C\u043E\u0449\u044C \u2013 \u043F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0435 \u043C\u043E\u0434\u0435\u043B\u0438, \u043D\u0435 \u0441\u0438\u0433\u043D\u0430\u043B. \u041E\u0434\u0438\u043D \u043F\u0440\u0438\u043C\u0435\u0440 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0433\u043E\u0432\u043E\u0440\u0438\u0442 \u043E \u0431\u0443\u0434\u0443\u0449\u0435\u043C.",
      loading: "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u0442\u0441\u044F \u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u0438\u043C\u0435\u0440\u044B \u2026",
      unavailable: "\u0410\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u0438\u043C\u0435\u0440\u044B: \u0434\u0430\u043D\u043D\u044B\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
      allEx: "\u0412\u0441\u0435 \u0430\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u0438\u043C\u0435\u0440\u044B",
      plan2R: "\u0443\u0447\u0435\u0431\u043D\u044B\u0439 \u043F\u043B\u0430\u043D: \u0432\u0445\u043E\u0434 \u0443 \u043A\u0440\u0430\u044F \u0437\u043E\u043D\u044B, \u0441\u0442\u043E\u043F \u0437\u0430 \u043D\u0435\u0439, \u0446\u0435\u043B\u044C 2R",
      planPat: "\u0443\u0447\u0435\u0431\u043D\u044B\u0439 \u043F\u043B\u0430\u043D: \u0446\u0435\u043B\u044C \u043F\u043E \u0432\u044B\u0441\u043E\u0442\u0435 \u043F\u0430\u0442\u0442\u0435\u0440\u043D\u0430",
      open2: "\u041F\u0440\u0438\u043C\u0435\u0440: {name}",
      side: "\u043F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0435 {side}",
      updated: "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E {date} \xB7 \u0435\u0436\u0435\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u043E"
    },
    pt: {
      target: "alvo atingido",
      stop: "stop atingido",
      open: "ainda aberto",
      fakeout: "fakeout \u2013 fechou de volta dentro",
      info: "confirmado",
      desc: "descri\xE7\xE3o \u2013 sem resultado",
      entry: "Entrada",
      stopW: "Stop",
      targetW: "Alvo",
      auto: "Gr\xE1fico real \u2013 detectado automaticamente",
      pause: "Pausa do Replay",
      week: "Exemplo atual desta semana",
      none: "Nenhum exemplo claro nesta semana \u2013 s\xF3 a imagem padr\xE3o verificada.",
      replay: "Abrir no Replay",
      archive: "Exemplos anteriores",
      potw: "Padr\xE3o da semana",
      send: "Enviar como tarefa",
      found: "confirmado {date}",
      long: "Long",
      short: "Short",
      demand: "zona de demanda",
      supply: "zona de oferta",
      vp: "Perfil de volume (\xFAltimos 96 candles)",
      vwap: "VWAP da sess\xE3o \xB11\u03C3 / \xB12\u03C3",
      note: "Ajuda de aprendizagem \u2013 leitura de um modelo, n\xE3o um sinal. Um \xFAnico exemplo n\xE3o diz nada sobre o futuro.",
      loading: "Carregando exemplos atuais \u2026",
      unavailable: "Exemplos atuais: dados indispon\xEDveis no momento.",
      allEx: "Todos os exemplos atuais",
      plan2R: "plano de aprendizagem: entrada na borda da zona, stop atr\xE1s, alvo 2R",
      planPat: "plano de aprendizagem: alvo pela altura do padr\xE3o",
      open2: "Exemplo: {name}",
      side: "leitura {side}",
      updated: "Atualizado {date} \xB7 semanal"
    }
  };
  var LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
  function lang(l) {
    return TX[l] ? l : "en";
  }
  function t(l, k, v) {
    var s = TX[lang(l)][k];
    if (s == null) s = TX.en[k];
    return String(s).replace(/\{(\w+)\}/g, function(_, n) {
      return v && v[n] != null ? v[n] : "";
    });
  }
  var SMC_NAMES = { BOS: "BOS \u2013 Break of Structure", CHoCH: "CHoCH \u2013 Change of Character", SWP: "Liquidity sweep", DISP: "Displacement", FVG: "FVG \u2013 Fair Value Gap", OB: "Order Block", BRK: "Breaker Block" };
  function name(key, l) {
    var p = key.split(":"), f = p[0], id = p[1];
    if (f === "chart") return N ? N.chartName(id, l) : id;
    if (f === "candle") return N ? N.candleName(id, l) : id;
    if (f === "smc") return SMC_NAMES[id] || id;
    if (f === "sd") return id + " \u2013 " + t(l, id === "RBR" || id === "DBR" ? "demand" : "supply");
    if (f === "of") return t(l, id === "vp" ? "vp" : "vwap");
    return key;
  }
  function resultText(x, l) {
    return t(l, x.result === "target" ? "target" : x.result === "stop" ? "stop" : x.result === "fakeout" ? "fakeout" : x.result === "info" ? "info" : x.result === "desc" ? "desc" : "open");
  }
  var GREEN = "#22C55E", RED = "#EF4444", DOJI = "#CBD5E1", AMBER = "#F59E0B", BLUE = "#60A5FA", MUTED = "#94A3B8", PINK = "#F472B6", WHITE = "#E4E8E5";
  function geometry(cs, x) {
    var lo = Infinity, hi = -Infinity;
    cs.forEach(function(c) {
      lo = Math.min(lo, c.l);
      hi = Math.max(hi, c.h);
    });
    if (x && x.plan) [x.plan.entry, x.plan.stop, x.plan.target].forEach(function(p) {
      if (p != null && isFinite(p)) {
        lo = Math.min(lo, p);
        hi = Math.max(hi, p);
      }
    });
    var pad = (hi - lo) * 0.05 || 1, top = 24, bot = H - 14, right = x && x.family === "of" && x.id === "vp" ? 64 : 52;
    var step = (W - 8 - right) / cs.length;
    return {
      x: function(i) {
        return n1(6 + step * (i + 0.5));
      },
      y: function(p) {
        return n1(bot - (p - (lo - pad)) / (hi + pad - (lo - pad)) * (bot - top));
      },
      w: Math.max(1.4, Math.min(8, step * 0.64)),
      step,
      right: W - right,
      lo: lo - pad,
      hi: hi + pad,
      top,
      bot
    };
  }
  function ln(x1, y1, x2, y2, col, dash, w) {
    return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + col + '" stroke-width="' + (w || 1.4) + '"' + (dash ? ' stroke-dasharray="4 3"' : "") + "/>";
  }
  function tx(x, y, s, col, size, anchor) {
    return '<text x="' + n1(x) + '" y="' + n1(y) + '" fill="' + col + '" font-size="' + (size || 10) + '" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + esc(s) + "</text>";
  }
  function figure(ex, l) {
    l = lang(l);
    var cs = decode(ex.w), x = ex.x, g = geometry(cs, x), s = "";
    cs.forEach(function(c, i) {
      var col = c.c > c.o ? GREEN : c.c < c.o ? RED : DOJI, X = g.x(i), yt = g.y(Math.max(c.o, c.c)), yb = g.y(Math.min(c.o, c.c));
      s += "<g" + (x.family !== "of" && i > x.endI ? ' opacity="0.5"' : "") + '><line x1="' + X + '" y1="' + g.y(c.h) + '" x2="' + X + '" y2="' + g.y(c.l) + '" stroke="' + col + '" stroke-width="1"/><rect x="' + n1(X - g.w / 2) + '" y="' + yt + '" width="' + n1(g.w) + '" height="' + Math.max(1, n1(yb - yt)) + '" fill="' + col + '"/></g>';
    });
    var m = x.marks || {}, xe = g.x(cs.length - 1) + g.step / 2;
    if (x.family === "chart") {
      [m.upper, m.lower].forEach(function(L) {
        if (L) s += ln(g.x(L.a.i), g.y(L.a.p), g.x(L.b.i), g.y(L.b.p), BLUE, false, 1.6);
      });
      if (m.trigger != null && !(m.upper && m.lower && CP && CP.DEF[x.id] && CP.DEF[x.id][1] === "both")) s += ln(g.x(x.from), g.y(m.trigger), g.x(x.at), g.y(m.trigger), AMBER, false, 1.4);
    } else if (x.family === "candle") {
      var x1 = g.x(x.from) - g.step * 0.6, x2 = g.x(x.last) + g.step * 0.6;
      s += '<rect x="' + n1(x1) + '" y="' + g.y(m.hi) + '" width="' + n1(x2 - x1) + '" height="' + n1(g.y(m.lo) - g.y(m.hi)) + '" fill="rgba(245,158,11,0.12)" stroke="' + AMBER + '" stroke-width="1.2" rx="2"/>';
    } else if ((x.family === "smc" || x.family === "sd") && m.top != null) {
      var zx = g.x(x.from) - g.step / 2, zcol = x.side === "long" ? "rgba(34,197,94,0.16)" : "rgba(239,68,68,0.16)";
      s += '<rect x="' + n1(zx) + '" y="' + g.y(m.top) + '" width="' + n1(xe - zx) + '" height="' + Math.max(1, n1(g.y(m.bottom) - g.y(m.top))) + '" fill="' + zcol + '" stroke="' + (x.side === "long" ? GREEN : RED) + '" stroke-width="0.8"/>';
    } else if (x.family === "smc") {
      if (m.level != null) s += ln(g.x(m.swingI != null ? m.swingI : x.from), g.y(m.level), g.x(x.last), g.y(m.level), AMBER, false, 1.4) + tx(g.x(x.last) + 3, g.y(m.level) - 3, x.id === "SWP" ? "sweep" : x.id, AMBER, 9);
      if (x.id === "DISP") s += '<rect x="' + n1(g.x(x.last) - g.step * 0.7) + '" y="' + g.top + '" width="' + n1(g.step * 1.4) + '" height="' + n1(g.bot - g.top) + '" fill="rgba(96,165,250,0.12)"/>';
    } else if (x.family === "of" && x.id === "vp") {
      var bins = m.bins || [], bh = (g.y(m.lo) - g.y(m.hi)) / bins.length, maxB = Math.max.apply(null, bins.concat([1e-9]));
      bins.forEach(function(b, k) {
        var y1 = g.y(m.lo) - (k + 1) * bh, wpx = b / maxB * 56;
        s += '<rect x="' + n1(W - 4 - wpx) + '" y="' + n1(y1) + '" width="' + n1(wpx) + '" height="' + n1(Math.max(1, bh - 1)) + '" fill="' + (m.inVa[k] ? "rgba(96,165,250,0.55)" : "rgba(148,163,184,0.35)") + '"/>';
      });
      [["POC", m.poc, AMBER], ["VAH", m.vah, BLUE], ["VAL", m.val, BLUE]].forEach(function(r) {
        s += ln(6, g.y(r[1]), W - 4, g.y(r[1]), r[2], r[0] !== "POC", 1) + tx(8, g.y(r[1]) - 2, r[0], r[2], 9);
      });
    } else if (x.family === "of" && x.id === "vwap") {
      var path = function(k, mult) {
        var d = "";
        m.vwap.forEach(function(v, i) {
          if (!v) return;
          d += (d ? "L" : "M") + g.x(i) + " " + g.y(v[0] + mult * v[1]);
        });
        return d;
      };
      s += '<path d="' + path(0, 0) + '" fill="none" stroke="' + AMBER + '" stroke-width="1.6"/>';
      [1, -1, 2, -2].forEach(function(mu) {
        s += '<path d="' + path(0, mu) + '" fill="none" stroke="' + (Math.abs(mu) === 1 ? BLUE : PINK) + '" stroke-width="0.9" stroke-dasharray="3 3"/>';
      });
    }
    if (x.plan && x.plan.entry != null) {
      var c0 = g.x(x.at), lab = [];
      [[x.plan.entry, WHITE, "entry"], [x.plan.stop, RED, "stopW"], [x.plan.target, GREEN, "targetW"]].forEach(function(r) {
        if (r[0] == null) return;
        s += ln(c0, g.y(r[0]), g.right, g.y(r[0]), r[1], true, 1.1);
        lab.push({ y: g.y(r[0]), col: r[1], txt: t(l, r[2]) });
      });
      lab.sort(function(a, b) {
        return a.y - b.y;
      }).forEach(function(L) {
        s += tx(g.right + 3, L.y + 3, L.txt, L.col, 9);
      });
    }
    if (x.family !== "of") {
      s += '<circle cx="' + g.x(x.at) + '" cy="' + g.y(cs[x.at].c) + '" r="3.4" fill="none" stroke="' + AMBER + '" stroke-width="1.5"/>';
      var px = g.x(x.pause) + g.step / 2;
      s += ln(px, g.top - 2, px, g.bot, MUTED, true, 0.8) + tx(px - 2, g.bot + 10, t(l, "pause"), MUTED, 9, "end");
    }
    s += tx(6, 15, name(ex.key, l) + " \xB7 " + resultText(x, l), WHITE, 11);
    var aria = name(ex.key, l) + " \u2013 " + resultText(x, l) + " \u2013 " + t(l, "auto");
    return '<svg class="exf-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(aria) + '" direction="ltr" style="direction:ltr"><rect width="' + W + '" height="' + H + '" fill="#0B1220" rx="6"/>' + s + "</svg>";
  }
  function caption(ex, l, tz) {
    var d = new Date(ex.w.t0 + ex.x.at * ex.w.tfMs);
    var opt = { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" };
    if (tz) opt.timeZone = tz;
    var when;
    try {
      when = d.toLocaleString(l === "pt" ? "pt-BR" : l, opt);
    } catch (e) {
      when = d.toISOString().slice(0, 16).replace("T", " ") + " UTC";
    }
    return ex.market + " \xB7 " + ex.exchange + " \xB7 " + ex.tf + " \xB7 " + when + " \xB7 " + t(l, "auto");
  }
  function replayHref(ex, ch) {
    var pause = ex.w.t0 + ex.x.pause * ex.w.tfMs;
    return "/trade/?from=learn" + (ch ? "&ch=" + encodeURIComponent(ch) : "") + "&ex=" + encodeURIComponent(ex.exId) + "&sym=" + encodeURIComponent(ex.sym) + "&tf=" + encodeURIComponent(ex.tf) + "&at=" + pause + "&pause=1&ov=none" + (ex.family === "chart" ? "&pat=chart" : ex.family === "candle" ? "&pat=candle" : "") + "&mode=replay";
  }
  var api = {
    LESSONS,
    SMC_KINDS,
    SD_TYPES,
    allKeys,
    detect,
    windowFor,
    redetect,
    quality,
    encode,
    decode,
    zoneOutcome,
    figure,
    caption,
    replayHref,
    name,
    resultText,
    lessonOf,
    TX,
    t,
    LANGS,
    WIN_MAX,
    LABEL_GAP,
    atrSeries,
    geometry
  };
  return api;
})(typeof window !== "undefined" ? window : globalThis);
if (typeof module !== "undefined" && module.exports) module.exports = LotwiseExamples;
