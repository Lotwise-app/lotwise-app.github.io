/**
 * Lotwise v4.2.0 – "current real examples": one module for the weekly GitHub job (scripts/examples/scan-examples.mjs)
 * AND the browser (lessons, "Pattern of the week", teacher). It finds examples with the SAME detectors as the chart and
 * the lessons (LotwiseChartPatterns, LotwiseCandles, LotwiseSMC, LearnMath.findSDZones, LotwiseOrderflow), checks them,
 * and draws them in 7 languages.
 *
 * Honesty rules:
 * - No look-ahead: every example is re-detected on its own stored candles (window); a marking is drawn only with the
 *   values that detector returned. The Replay pause point is the candle BEFORE the confirmation.
 * - No cherry-picking: the choice of the example never looks at the result (target / stop / open). The result is shown.
 * - A single example says nothing about the future. Learning aid – not a signal.
 */
var LotwiseExamples = (function (root) {
  "use strict";
  var req = typeof require === "function" ? require : null;
  function dep(name, file) { return root[name] || (req ? req(file) : null); }
  var LM = dep("LearnMath", "../learn-math.js");
  if (LM && !root.LearnMath) root.LearnMath = LM;
  var CP = dep("LotwiseChartPatterns", "../chart-patterns.js");
  var CA = dep("LotwiseCandles", "../candle-patterns.js");
  var SMC = dep("LotwiseSMC", "../smc.js");
  var OF = dep("LotwiseOrderflow", "../orderflow.js");
  var N = dep("LotwisePatI18n", "../pattern-i18n.js");

  var Q = 20000;              // price steps per window (same quantisation as the pattern library)
  var WIN_MAX = 170;          // longest window that is still readable on a phone
  var AFTER = 6;              // candles shown after the result (or after the confirmation while open)
  var ZONE_MAX = 120;         // zone plan: candles watched after the zone is known
  var BUF_ATR = 0.1;          // zone plan: stop buffer behind the distal edge
  var LABEL_GAP = 9;          // px: entry / stop / target lines must be at least this far apart in the figure
  var W = 360, H = 200;

  /* —— which lesson shows which example keys —— */
  var LESSONS = {
    "4.2": ["smc:BOS"], "4.3": ["smc:CHoCH"], "4.4": ["smc:SWP"], "4.5": ["smc:DISP"], "4.6": ["smc:FVG"], "4.7": ["smc:OB"], "4.7b": ["smc:BRK"],
    "5.2": ["sd:RBR", "sd:DBR", "sd:RBD", "sd:DBD"], "5.5": ["sd:DBR", "sd:RBD"],
    "9.1": ["of:vp"], "9.2": ["of:vwap"]
  };
  if (CP) LESSONS["10.1"] = ["chart:doubleBottom", "chart:doubleTop"];
  var SMC_KINDS = ["BOS", "CHoCH", "SWP", "DISP", "FVG", "OB", "BRK"];
  var SD_TYPES = ["RBR", "DBR", "RBD", "DBD"];

  function allKeys() {
    var k = [];
    if (CP) Object.keys(CP.DEF).forEach(function (id) { k.push("chart:" + id); });
    if (CA) CA.DEF.forEach(function (d) { if (d.dir === "bull" || d.dir === "bear") k.push("candle:" + d.id); });
    SMC_KINDS.forEach(function (x) { k.push("smc:" + x); });
    SD_TYPES.forEach(function (x) { k.push("sd:" + x); });
    k.push("of:vp", "of:vwap");
    return k;
  }
  /* —— where a key is taught: chapter id + link (stage 10 cards open by #pat-<id>) —— */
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
    return { ch: ch, href: "/learn/" + st + "/" + (f === "chart" || f === "candle" ? "#pat-" + id : "#ch-" + ch.replace(".", "-")) };
  }

  /* —— helpers —— */
  function num(x) { return typeof x === "number" ? x : Number(x); }
  function n1(x) { return Math.round(x * 10) / 10; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function atrSeries(cs, len) {
    len = len || 14;
    var out = new Array(cs.length), sum = 0, tr = [];
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i], p = i ? cs[i - 1] : null;
      var r = p ? Math.max(c.h - c.l, Math.abs(c.h - p.c), Math.abs(c.l - p.c)) : c.h - c.l;
      tr.push(r); sum += r; if (i >= len) sum -= tr[i - len];
      out[i] = i >= len - 1 ? sum / len : null;
    }
    return out;
  }
  function norm(cs) { return cs.map(function (c) { return { t: num(c.t), o: num(c.o), h: num(c.h), l: num(c.l), c: num(c.c), v: num(c.v) || 0 }; }); }

  /** Window encoding: lo + step, rows [o,h,l,c] in steps 0..Q, v with 4 significant digits. */
  function encode(cs) {
    var lo = Infinity, hi = -Infinity;
    cs.forEach(function (c) { lo = Math.min(lo, c.l); hi = Math.max(hi, c.h); });
    var st = (hi - lo) / Q || 1e-9;
    var r = function (p) { return Math.round((p - lo) / st); };
    return { lo: lo, st: st, p: cs.map(function (c) { return [r(c.o), r(c.h), r(c.l), r(c.c), Number((c.v || 0).toPrecision(4))]; }) };
  }
  function decode(w) {
    return w.p.map(function (r, k) { return { t: w.t0 + k * w.tfMs, o: w.lo + r[0] * w.st, h: w.lo + r[1] * w.st, l: w.lo + r[2] * w.st, c: w.lo + r[3] * w.st, v: r[4] }; });
  }

  /** Learning plan at a zone (same rule as the S&D lesson): entry = proximal edge, stop = distal edge ∓ 0.1 ATR,
   *  target = 2R. Walks forward from the candle the zone is known; stop and target in one candle → stop. */
  function zoneOutcome(cs, up, top, bottom, atr, start) {
    var entry = up ? top : bottom, stop = up ? bottom - BUF_ATR * atr : top + BUF_ATR * atr, risk = Math.abs(entry - stop);
    var target = up ? entry + 2 * risk : entry - 2 * risk;
    var o = { entry: entry, stop: stop, target: target, filledAt: null, exitAt: null, result: "open" };
    for (var i = start + 1; i <= Math.min(cs.length - 1, start + ZONE_MAX); i++) {
      var c = cs[i];
      if (o.filledAt == null) {
        if (up ? c.l <= entry : c.h >= entry) o.filledAt = i; else continue;
      }
      if (up ? c.l <= stop : c.h >= stop) { o.exitAt = i; o.result = "stop"; break; }
      if (i > o.filledAt || (up ? c.c >= target : c.c <= target)) {
        if (up ? c.h >= target : c.l <= target) { o.exitAt = i; o.result = "target"; break; }
      }
    }
    return o;
  }

  /* —— chart-pattern clarity (same idea as the pattern library; never looks at the result) —— */
  function clarity(p) {
    var A = p.atr || 1, span = p.last - p.from, sc = -Math.abs(span - 35) / 35;
    var dU = p.upper ? Math.abs(p.upper.b.p - p.upper.a.p) / A : 0, dL = p.lower ? Math.abs(p.lower.b.p - p.lower.a.p) / A : 0;
    if (p.id === "ascTriangle" || p.id === "descTriangle") sc += 2 * (Math.max(dU, dL) - 3 * Math.min(dU, dL));
    if (p.id === "symTriangle") sc += Math.min(dU, dL) - Math.abs(dU - dL);
    if (p.id === "rectangle") sc -= dU + dL;
    sc += Math.min(3, (p.height || 0) / A) / 3;
    return sc;
  }

  /**
   * All examples the detectors find in one candle series (closed candles only). Each: { key, family, id, side,
   * from, last, at (confirmation candle), pause (Replay stops here: the candle before the confirmation), endI, result,
   * plan {entry, stop, target} | null, marks, score, size (in ATR) }.
   */
  function detect(cs0, opts) {
    opts = opts || {};
    var cs = norm(cs0), atr = atrSeries(cs), out = [], E = cs.length - 1;
    var fam = opts.families || { chart: 1, candle: 1, smc: 1, sd: 1, of: 1 };
    // chart patterns
    if (fam.chart && CP) {
      var list = CP.analyze(cs);
      list.forEach(function (p) {
        if (p.confirmedAt == null) return;
        var res = p.status === "target" ? "target" : p.status === "stop" ? "stop" : p.status === "invalid" && p.reason === "fakeout" ? "fakeout" : p.status === "confirmed" ? "open" : null;
        if (!res) return;
        var overlap = list.some(function (q) { return q !== p && q.confirmedAt != null && q.from <= p.last && q.last >= p.from; });
        out.push({ key: "chart:" + p.id, family: "chart", id: p.id, side: p.breakDir === "down" ? "short" : "long", from: p.from, last: p.last,
          at: p.confirmedAt, pause: p.confirmedAt - 1, endI: p.endedAt != null ? p.endedAt : E, result: res,
          plan: { entry: p.entry, stop: p.stop, target: p.target }, overlap: overlap,
          marks: { upper: p.upper, lower: p.lower, trigger: p.trigger, level: p.level, status: p.status, reason: p.reason },
          size: p.atr ? p.height / p.atr : 0, score: clarity(p) });
      });
    }
    // candle patterns (directional ones: they have a close-confirmation rule; crypto/metals trade 24/7 → no gap patterns)
    if (fam.candle && CA) {
      CA.scan(cs, { gaps: false }).forEach(function (h) {
        if (h.dir !== "bull" && h.dir !== "bear") return;
        var o = CA.outcome(cs, h);
        if (!o || o.confirmedAt == null) return;
        var res = o.status === "target" ? "target" : o.status === "stop" ? "stop" : "open";
        out.push({ key: "candle:" + h.id, family: "candle", id: h.id, side: h.dir === "bull" ? "long" : "short", from: h.from, last: h.i,
          at: o.confirmedAt, pause: o.confirmedAt - 1, endI: o.exitAt != null ? o.exitAt : E, result: res,
          plan: { entry: o.entry, stop: o.stop, target: o.target }, marks: { hi: Math.max(o.trigger, o.stop), lo: Math.min(o.trigger, o.stop), ctx: h.ctx },
          size: h.atr ? o.height / h.atr : 0, score: -Math.abs((h.atr ? o.height / h.atr : 0) - 1.5) });
      });
    }
    // SMC (same engine as the chart overlay and the course)
    if (fam.smc && SMC) {
      SMC.run(cs).snapshot().forEach(function (e) {
        if (SMC_KINDS.indexOf(e.kind) < 0 || e.confirmedAt == null) return;
        var a = atr[e.confirmedAt] || atr[E] || 1, side = e.dir === "down" ? "short" : "long", x;
        if (e.kind === "BOS" || e.kind === "CHoCH" || e.kind === "SWP") {
          if (e.swingI == null || e.i - e.swingI < 3) return;
          x = { from: e.swingI, last: e.i, plan: null, result: "info", endI: Math.min(E, e.confirmedAt + 12), marks: { level: e.level, swingI: e.swingI, wick: e.wick },
            size: Math.abs(num(e.close || e.wick || e.level) - e.level) / a, score: -Math.abs(e.i - e.swingI - 12) / 12 };
        } else if (e.kind === "DISP") {
          x = { from: Math.max(0, e.i - 3), last: e.i, plan: null, result: "info", endI: Math.min(E, e.i + 12), marks: { mult: e.mult }, size: e.mult, score: -Math.abs(e.mult - 2.2) };
        } else {
          var top = e.top, bottom = e.bottom, up = e.dir === "up";
          if (!(top > bottom)) return;
          var zo = zoneOutcome(cs, up, top, bottom, a, e.confirmedAt);
          var fromZ = e.kind === "FVG" ? e.c1 : e.i;
          x = { from: fromZ, last: e.kind === "FVG" ? e.c3 : e.i, plan: { entry: zo.entry, stop: zo.stop, target: zo.target }, result: zo.filledAt == null ? "open" : zo.result,
            endI: zo.exitAt != null ? zo.exitAt : Math.min(E, (zo.filledAt != null ? zo.filledAt : e.confirmedAt) + 12),
            marks: { top: top, bottom: bottom, filledAt: zo.filledAt }, size: (top - bottom) / a, score: -Math.abs((top - bottom) / a - 0.8) };
        }
        x.key = "smc:" + e.kind; x.family = "smc"; x.id = e.kind; x.side = side; x.at = e.confirmedAt; x.pause = e.confirmedAt - 1; x.src = e.id;
        out.push(x);
      });
    }
    // supply & demand zones (same detector as lesson 5 and the chart)
    if (fam.sd && LM && LM.findSDZones) {
      LM.findSDZones(cs, E).forEach(function (z) {
        var up = z.kind === "demand", at = z.legOutEnd, a = z.atr || atr[at] || 1;
        var zo = zoneOutcome(cs, up, z.top, z.bottom, a, at);
        out.push({ key: "sd:" + z.type, family: "sd", id: z.type, side: up ? "long" : "short", from: Math.max(0, z.legIn), last: z.legOutEnd,
          at: at, pause: at - 1, endI: zo.exitAt != null ? zo.exitAt : Math.min(E, (zo.filledAt != null ? zo.filledAt : at) + 12),
          result: zo.filledAt == null ? "open" : zo.result, plan: { entry: zo.entry, stop: zo.stop, target: zo.target },
          marks: { top: z.top, bottom: z.bottom, baseStart: z.baseStart, baseEnd: z.baseEnd, filledAt: zo.filledAt },
          size: (z.top - z.bottom) / a, score: -Math.abs((z.top - z.bottom) / a - 0.8) + Math.min(2, z.dispBody / a) / 2 });
      });
    }
    // order flow: volume profile / session VWAP of the most recent candles (a description, no result)
    if (fam.of && OF && cs.length >= 60) {
      var a0 = Math.max(0, cs.length - 96), vp = OF.volumeProfile(cs, a0, E, 24, 0.7);
      if (vp && vp.total > 0) {
        var share = vp.bins[vp.poc].v / vp.total;
        out.push({ key: "of:vp", family: "of", id: "vp", side: "both", from: a0, last: E, at: E, pause: E, endI: E, result: "desc", plan: null,
          marks: { poc: vp.pocPrice, vah: vp.vah, val: vp.val, bins: vp.bins.map(function (b) { return Math.round(b.v / vp.total * 1000) / 1000; }), lo: vp.lo, hi: vp.hi, inVa: vp.bins.map(function (b) { return b.inVa ? 1 : 0; }) },
          size: share * 24, score: share });
      }
      var vw = OF.vwap(cs), b0 = Math.max(0, cs.length - 96);
      var day0 = Math.floor(cs[E].t / 864e5), s0 = E; while (s0 > 0 && Math.floor(cs[s0 - 1].t / 864e5) === day0) s0--;
      var from = Math.max(b0, s0 - 48);
      if (vw[E] && vw[E].sd > 0) out.push({ key: "of:vwap", family: "of", id: "vwap", side: "both", from: from, last: E, at: E, pause: E, endI: E, result: "desc", plan: null,
        marks: { vwap: vw.slice(from).map(function (v) { return v ? [v.vwap, v.sd] : null; }) }, size: 1, score: (E - s0) / 96 });
    }
    out.forEach(function (x) { x.t = cs[x.at].t; });
    return out;
  }

  /** Window [a, b] for an example: 30 candles before the pattern, until the result + AFTER candles. */
  function windowFor(x, len) {
    if (x.family === "of") return [x.from, x.last];
    var a = Math.max(0, x.from - 30), b = Math.min(len - 1, Math.max(x.endI, x.at) + AFTER);
    return [a, b];
  }

  /** Re-detects x inside its stored window (same detector) → the example with window-relative indices, or null. */
  function redetect(win, x, a) {
    var fam = {}; fam[x.family] = 1;
    var list = detect(win, { families: fam });
    return list.filter(function (y) {
      if (y.key !== x.key || y.side !== x.side) return false;
      if (x.family === "of") return true;
      return y.from === x.from - a && y.last === x.last - a && y.at === x.at - a && y.result === x.result;
    })[0] || null;
  }

  /* —— quality gate (before anything is published) —— */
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
      var g = geometry(win, x), ys = [x.plan.entry, x.plan.stop, x.plan.target].filter(function (p) { return p != null; }).map(g.y).sort(function (p, q) { return p - q; });
      for (var i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] < LABEL_GAP) return "labels would overlap";
    }
    return null;
  }

  /* —— words (7 languages) —— */
  var TX = {
    en: { target: "target reached", stop: "stop hit", open: "still open", fakeout: "fakeout – closed back inside", info: "confirmed", desc: "description – no result",
      entry: "Entry", stopW: "Stop", targetW: "Target", auto: "Real chart – detected automatically", pause: "Replay pause",
      week: "Current example this week", none: "No clear example found this week – only the checked standard picture.", replay: "Open in Replay",
      archive: "Earlier examples", potw: "Pattern of the week", send: "Send as a task", found: "confirmed {date}", long: "Long", short: "Short",
      demand: "demand zone", supply: "supply zone", vp: "Volume profile (last 96 candles)", vwap: "Session VWAP ±1σ / ±2σ",
      note: "Learning aid – a model's reading, not a signal. One example says nothing about the future.", loading: "Loading current examples …",
      unavailable: "Current examples: data currently unavailable.", allEx: "All current examples", plan2R: "learning plan: entry at the zone edge, stop behind it, target 2R",
      planPat: "learning plan: measured move", open2: "Example: {name}", side: "{side} reading", updated: "Updated {date} · weekly" },
    de: { target: "Ziel erreicht", stop: "Stopp getroffen", open: "noch offen", fakeout: "Fakeout – zurück ins Muster geschlossen", info: "bestätigt", desc: "Beschreibung – kein Ergebnis",
      entry: "Einstieg", stopW: "Stopp", targetW: "Ziel", auto: "Echter Chart – automatisch erkannt", pause: "Replay-Pause",
      week: "Aktuelles Beispiel dieser Woche", none: "Diese Woche kein klares Beispiel gefunden – hier nur das geprüfte Standardbild.", replay: "Im Replay öffnen",
      archive: "Frühere Beispiele", potw: "Muster der Woche", send: "Als Aufgabe verschicken", found: "bestätigt {date}", long: "Long", short: "Short",
      demand: "Nachfragezone", supply: "Angebotszone", vp: "Volumenprofil (letzte 96 Kerzen)", vwap: "Session-VWAP ±1σ / ±2σ",
      note: "Lernhilfe – Lesart eines Modells, kein Signal. Ein einzelnes Beispiel sagt nichts über die Zukunft.", loading: "Aktuelle Beispiele werden geladen …",
      unavailable: "Aktuelle Beispiele: Daten gerade nicht verfügbar.", allEx: "Alle aktuellen Beispiele", plan2R: "Lernplan: Einstieg an der Zonenkante, Stopp dahinter, Ziel 2R",
      planPat: "Lernplan: Kursziel nach Musterhöhe", open2: "Beispiel: {name}", side: "{side}-Lesart", updated: "Aktualisiert {date} · wöchentlich" },
    tr: { target: "hedefe ulaştı", stop: "stop oldu", open: "hâlâ açık", fakeout: "fakeout – formasyonun içine geri kapandı", info: "onaylandı", desc: "açıklama – sonuç yok",
      entry: "Giriş", stopW: "Stop", targetW: "Hedef", auto: "Gerçek grafik – otomatik tespit", pause: "Replay duraklaması",
      week: "Bu haftanın güncel örneği", none: "Bu hafta net bir örnek bulunamadı – yalnızca kontrol edilmiş standart resim.", replay: "Replay’de aç",
      archive: "Önceki örnekler", potw: "Haftanın formasyonu", send: "Görev olarak gönder", found: "onay {date}", long: "Long", short: "Short",
      demand: "talep bölgesi", supply: "arz bölgesi", vp: "Hacim profili (son 96 mum)", vwap: "Seans VWAP ±1σ / ±2σ",
      note: "Öğrenme yardımı – bir modelin okuması, sinyal değil. Tek bir örnek gelecek hakkında bir şey söylemez.", loading: "Güncel örnekler yükleniyor …",
      unavailable: "Güncel örnekler: veriler şu anda kullanılamıyor.", allEx: "Tüm güncel örnekler", plan2R: "öğrenme planı: giriş bölge kenarında, stop arkasında, hedef 2R",
      planPat: "öğrenme planı: formasyon yüksekliği kadar hedef", open2: "Örnek: {name}", side: "{side} okuması", updated: "Güncellendi {date} · haftalık" },
    ar: { target: "تحقق الهدف", stop: "ضُرب الوقف", open: "ما زال مفتوحًا", fakeout: "اختراق كاذب – أغلق داخل النمط مجددًا", info: "مؤكَّد", desc: "وصف – بلا نتيجة",
      entry: "الدخول", stopW: "الوقف", targetW: "الهدف", auto: "رسم حقيقي – اكتُشف تلقائيًا", pause: "إيقاف Replay",
      week: "المثال الحالي لهذا الأسبوع", none: "لم يُعثر هذا الأسبوع على مثال واضح – الصورة القياسية المفحوصة فقط.", replay: "افتح في Replay",
      archive: "أمثلة سابقة", potw: "نمط الأسبوع", send: "أرسل كمهمة", found: "تأكد {date}", long: "Long", short: "Short",
      demand: "منطقة طلب", supply: "منطقة عرض", vp: "ملف الحجم (آخر 96 شمعة)", vwap: "VWAP الجلسة ±1σ / ±2σ",
      note: "أداة تعلّم – قراءة نموذج، ليست إشارة. مثال واحد لا يقول شيئًا عن المستقبل.", loading: "جارٍ تحميل الأمثلة الحالية …",
      unavailable: "الأمثلة الحالية: البيانات غير متاحة حاليًا.", allEx: "كل الأمثلة الحالية", plan2R: "خطة تعلّم: الدخول عند حافة المنطقة، الوقف خلفها، الهدف 2R",
      planPat: "خطة تعلّم: هدف بارتفاع النمط", open2: "مثال: {name}", side: "قراءة {side}", updated: "حُدّث {date} · أسبوعيًا" },
    es: { target: "objetivo alcanzado", stop: "stop tocado", open: "aún abierto", fakeout: "fakeout – cerró de nuevo dentro", info: "confirmado", desc: "descripción – sin resultado",
      entry: "Entrada", stopW: "Stop", targetW: "Objetivo", auto: "Gráfico real – detectado automáticamente", pause: "Pausa de Replay",
      week: "Ejemplo actual de esta semana", none: "Esta semana no hay un ejemplo claro – solo la imagen estándar revisada.", replay: "Abrir en Replay",
      archive: "Ejemplos anteriores", potw: "Patrón de la semana", send: "Enviar como tarea", found: "confirmado {date}", long: "Long", short: "Short",
      demand: "zona de demanda", supply: "zona de oferta", vp: "Perfil de volumen (últimas 96 velas)", vwap: "VWAP de sesión ±1σ / ±2σ",
      note: "Ayuda de aprendizaje – lectura de un modelo, no una señal. Un solo ejemplo no dice nada del futuro.", loading: "Cargando ejemplos actuales …",
      unavailable: "Ejemplos actuales: datos no disponibles ahora.", allEx: "Todos los ejemplos actuales", plan2R: "plan de aprendizaje: entrada en el borde de la zona, stop detrás, objetivo 2R",
      planPat: "plan de aprendizaje: objetivo por la altura del patrón", open2: "Ejemplo: {name}", side: "lectura {side}", updated: "Actualizado {date} · semanal" },
    ru: { target: "цель достигнута", stop: "сработал стоп", open: "ещё открыт", fakeout: "фейкаут – закрытие снова внутри", info: "подтверждено", desc: "описание – без результата",
      entry: "Вход", stopW: "Стоп", targetW: "Цель", auto: "Реальный график – найден автоматически", pause: "Пауза Replay",
      week: "Актуальный пример этой недели", none: "На этой неделе чёткого примера нет – только проверенная стандартная картинка.", replay: "Открыть в Replay",
      archive: "Прежние примеры", potw: "Паттерн недели", send: "Отправить как задание", found: "подтверждено {date}", long: "Long", short: "Short",
      demand: "зона спроса", supply: "зона предложения", vp: "Профиль объёма (последние 96 свечей)", vwap: "VWAP сессии ±1σ / ±2σ",
      note: "Учебная помощь – прочтение модели, не сигнал. Один пример ничего не говорит о будущем.", loading: "Загружаются актуальные примеры …",
      unavailable: "Актуальные примеры: данные сейчас недоступны.", allEx: "Все актуальные примеры", plan2R: "учебный план: вход у края зоны, стоп за ней, цель 2R",
      planPat: "учебный план: цель по высоте паттерна", open2: "Пример: {name}", side: "прочтение {side}", updated: "Обновлено {date} · еженедельно" },
    pt: { target: "alvo atingido", stop: "stop atingido", open: "ainda aberto", fakeout: "fakeout – fechou de volta dentro", info: "confirmado", desc: "descrição – sem resultado",
      entry: "Entrada", stopW: "Stop", targetW: "Alvo", auto: "Gráfico real – detectado automaticamente", pause: "Pausa do Replay",
      week: "Exemplo atual desta semana", none: "Nenhum exemplo claro nesta semana – só a imagem padrão verificada.", replay: "Abrir no Replay",
      archive: "Exemplos anteriores", potw: "Padrão da semana", send: "Enviar como tarefa", found: "confirmado {date}", long: "Long", short: "Short",
      demand: "zona de demanda", supply: "zona de oferta", vp: "Perfil de volume (últimos 96 candles)", vwap: "VWAP da sessão ±1σ / ±2σ",
      note: "Ajuda de aprendizagem – leitura de um modelo, não um sinal. Um único exemplo não diz nada sobre o futuro.", loading: "Carregando exemplos atuais …",
      unavailable: "Exemplos atuais: dados indisponíveis no momento.", allEx: "Todos os exemplos atuais", plan2R: "plano de aprendizagem: entrada na borda da zona, stop atrás, alvo 2R",
      planPat: "plano de aprendizagem: alvo pela altura do padrão", open2: "Exemplo: {name}", side: "leitura {side}", updated: "Atualizado {date} · semanal" }
  };
  var LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
  function lang(l) { return TX[l] ? l : "en"; }
  function t(l, k, v) { var s = TX[lang(l)][k]; if (s == null) s = TX.en[k]; return String(s).replace(/\{(\w+)\}/g, function (_, n) { return v && v[n] != null ? v[n] : ""; }); }
  var SMC_NAMES = { BOS: "BOS – Break of Structure", CHoCH: "CHoCH – Change of Character", SWP: "Liquidity sweep", DISP: "Displacement", FVG: "FVG – Fair Value Gap", OB: "Order Block", BRK: "Breaker Block" };
  function name(key, l) {
    var p = key.split(":"), f = p[0], id = p[1];
    if (f === "chart") return N ? N.chartName(id, l) : id;
    if (f === "candle") return N ? N.candleName(id, l) : id;
    if (f === "smc") return SMC_NAMES[id] || id;
    if (f === "sd") return id + " – " + t(l, id === "RBR" || id === "DBR" ? "demand" : "supply");
    if (f === "of") return t(l, id === "vp" ? "vp" : "vwap");
    return key;
  }
  function resultText(x, l) { return t(l, x.result === "target" ? "target" : x.result === "stop" ? "stop" : x.result === "fakeout" ? "fakeout" : x.result === "info" ? "info" : x.result === "desc" ? "desc" : "open"); }

  /* —— drawing —— */
  var GREEN = "#22C55E", RED = "#EF4444", DOJI = "#CBD5E1", AMBER = "#F59E0B", BLUE = "#60A5FA", MUTED = "#94A3B8", PINK = "#F472B6", WHITE = "#E4E8E5";
  function geometry(cs, x) {
    var lo = Infinity, hi = -Infinity;
    cs.forEach(function (c) { lo = Math.min(lo, c.l); hi = Math.max(hi, c.h); });
    if (x && x.plan) [x.plan.entry, x.plan.stop, x.plan.target].forEach(function (p) { if (p != null && isFinite(p)) { lo = Math.min(lo, p); hi = Math.max(hi, p); } });
    var pad = (hi - lo) * 0.05 || 1, top = 24, bot = H - 14, right = x && x.family === "of" && x.id === "vp" ? 64 : 52;
    var step = (W - 8 - right) / cs.length;
    return { x: function (i) { return n1(6 + step * (i + 0.5)); }, y: function (p) { return n1(bot - (p - (lo - pad)) / ((hi + pad) - (lo - pad)) * (bot - top)); },
      w: Math.max(1.4, Math.min(8, step * 0.64)), step: step, right: W - right, lo: lo - pad, hi: hi + pad, top: top, bot: bot };
  }
  function ln(x1, y1, x2, y2, col, dash, w) { return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + col + '" stroke-width="' + (w || 1.4) + '"' + (dash ? ' stroke-dasharray="4 3"' : "") + "/>"; }
  function tx(x, y, s, col, size, anchor) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" fill="' + col + '" font-size="' + (size || 10) + '" font-weight="600" font-family="ui-sans-serif,system-ui,sans-serif"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ">" + esc(s) + "</text>"; }

  /**
   * SVG of one stored example in language l. ex = { key, side, w (window: t0, tfMs, lo, st, p), x (window-relative example) }.
   * Labels: name · result, plan lines with Entry / Stop / Target, confirmation circle, Replay pause line.
   */
  function figure(ex, l) {
    l = lang(l);
    var cs = decode(ex.w), x = ex.x, g = geometry(cs, x), s = "";
    cs.forEach(function (c, i) {
      var col = c.c > c.o ? GREEN : c.c < c.o ? RED : DOJI, X = g.x(i), yt = g.y(Math.max(c.o, c.c)), yb = g.y(Math.min(c.o, c.c));
      s += '<g' + (x.family !== "of" && i > x.endI ? ' opacity="0.5"' : "") + '><line x1="' + X + '" y1="' + g.y(c.h) + '" x2="' + X + '" y2="' + g.y(c.l) + '" stroke="' + col + '" stroke-width="1"/>' +
        '<rect x="' + n1(X - g.w / 2) + '" y="' + yt + '" width="' + n1(g.w) + '" height="' + Math.max(1, n1(yb - yt)) + '" fill="' + col + '"/></g>';
    });
    var m = x.marks || {}, xe = g.x(cs.length - 1) + g.step / 2;
    if (x.family === "chart") {
      [m.upper, m.lower].forEach(function (L) { if (L) s += ln(g.x(L.a.i), g.y(L.a.p), g.x(L.b.i), g.y(L.b.p), BLUE, false, 1.6); });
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
      bins.forEach(function (b, k) {
        var y1 = g.y(m.lo) - (k + 1) * bh, wpx = b / maxB * 56;
        s += '<rect x="' + n1(W - 4 - wpx) + '" y="' + n1(y1) + '" width="' + n1(wpx) + '" height="' + n1(Math.max(1, bh - 1)) + '" fill="' + (m.inVa[k] ? "rgba(96,165,250,0.55)" : "rgba(148,163,184,0.35)") + '"/>';
      });
      [["POC", m.poc, AMBER], ["VAH", m.vah, BLUE], ["VAL", m.val, BLUE]].forEach(function (r) { s += ln(6, g.y(r[1]), W - 4, g.y(r[1]), r[2], r[0] !== "POC", 1) + tx(8, g.y(r[1]) - 2, r[0], r[2], 9); });
    } else if (x.family === "of" && x.id === "vwap") {
      var path = function (k, mult) { var d = ""; m.vwap.forEach(function (v, i) { if (!v) return; d += (d ? "L" : "M") + g.x(i) + " " + g.y(v[0] + mult * v[1]); }); return d; };
      s += '<path d="' + path(0, 0) + '" fill="none" stroke="' + AMBER + '" stroke-width="1.6"/>';
      [1, -1, 2, -2].forEach(function (mu) { s += '<path d="' + path(0, mu) + '" fill="none" stroke="' + (Math.abs(mu) === 1 ? BLUE : PINK) + '" stroke-width="0.9" stroke-dasharray="3 3"/>'; });
    }
    if (x.plan && x.plan.entry != null) {
      var c0 = g.x(x.at), lab = [];
      [[x.plan.entry, WHITE, "entry"], [x.plan.stop, RED, "stopW"], [x.plan.target, GREEN, "targetW"]].forEach(function (r) {
        if (r[0] == null) return;
        s += ln(c0, g.y(r[0]), g.right, g.y(r[0]), r[1], true, 1.1);
        lab.push({ y: g.y(r[0]), col: r[1], txt: t(l, r[2]) });
      });
      lab.sort(function (a, b) { return a.y - b.y; }).forEach(function (L) { s += tx(g.right + 3, L.y + 3, L.txt, L.col, 9); });
    }
    if (x.family !== "of") {
      s += '<circle cx="' + g.x(x.at) + '" cy="' + g.y(cs[x.at].c) + '" r="3.4" fill="none" stroke="' + AMBER + '" stroke-width="1.5"/>';
      var px = g.x(x.pause) + g.step / 2;
      s += ln(px, g.top - 2, px, g.bot, MUTED, true, 0.8) + tx(px - 2, g.bot + 10, t(l, "pause"), MUTED, 9, "end");
    }
    s += tx(6, 15, name(ex.key, l) + " · " + resultText(x, l), WHITE, 11);
    var aria = name(ex.key, l) + " – " + resultText(x, l) + " – " + t(l, "auto");
    return '<svg class="exf-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(aria) + '" direction="ltr" style="direction:ltr">' +
      '<rect width="' + W + '" height="' + H + '" fill="#0B1220" rx="6"/>' + s + "</svg>";
  }

  /** Caption: market · exchange · timeframe · local date + time · "Real chart – detected automatically". */
  function caption(ex, l, tz) {
    var d = new Date(ex.w.t0 + ex.x.at * ex.w.tfMs);
    var opt = { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" };
    if (tz) opt.timeZone = tz;
    var when; try { when = d.toLocaleString(l === "pt" ? "pt-BR" : l, opt); } catch (e) { when = d.toISOString().slice(0, 16).replace("T", " ") + " UTC"; }
    return ex.market + " · " + ex.exchange + " · " + ex.tf + " · " + when + " · " + t(l, "auto");
  }
  /** Replay link: same market + timeframe, Replay pauses on the candle BEFORE the confirmation (no later candle shown). */
  function replayHref(ex, ch) {
    var pause = ex.w.t0 + ex.x.pause * ex.w.tfMs;
    return "/trade/?from=learn" + (ch ? "&ch=" + encodeURIComponent(ch) : "") + "&ex=" + encodeURIComponent(ex.exId) + "&sym=" + encodeURIComponent(ex.sym) + "&tf=" + encodeURIComponent(ex.tf) +
      "&at=" + pause + "&pause=1&ov=none" + (ex.family === "chart" ? "&pat=chart" : ex.family === "candle" ? "&pat=candle" : "") + "&mode=replay";
  }

  var api = { LESSONS: LESSONS, SMC_KINDS: SMC_KINDS, SD_TYPES: SD_TYPES, allKeys: allKeys, detect: detect, windowFor: windowFor, redetect: redetect,
    quality: quality, encode: encode, decode: decode, zoneOutcome: zoneOutcome, figure: figure, caption: caption, replayHref: replayHref,
    name: name, resultText: resultText, lessonOf: lessonOf, TX: TX, t: t, LANGS: LANGS, WIN_MAX: WIN_MAX, LABEL_GAP: LABEL_GAP, atrSeries: atrSeries, geometry: geometry };
  return api;
})(typeof window !== "undefined" ? window : globalThis);
if (typeof module !== "undefined" && module.exports) module.exports = LotwiseExamples;
