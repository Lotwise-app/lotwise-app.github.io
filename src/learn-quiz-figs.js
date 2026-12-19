/**
 * Small schematic figures for image questions in the Learn quizzes and stage tests,
 * plus a few chapter figures that are not candle-pattern figures (R:R, size, RSI …).
 * Every function returns a complete <svg> string (viewBox 280×140, always LTR).
 * Texts are either neutral (letters, numbers, English technical terms) or come
 * from the small 7-language table below.
 */
(function (root) {
  "use strict";

  var LF = root.LearnFigs || (typeof require === "function" ? require("./learn-figs.js") : null);
  var W = 280, H = 140;
  var C = LF.colors;
  var MUTED = "#93A2C0", GRID = "#24314F", INK = "#E6ECF7", YEL = "#FDE68A";

  var TXT = {
    en: { chat: ["Hi, I am from exchange support.", "Your wallet is blocked.", "Send your 12 seed words to unlock it."], read: "Read", trade: "Trade", withdraw: "Withdraw", peak: "Peak", low: "Low", oldStop: "old stop", newStop: "new stop", hours: "UTC" },
    de: { chat: ["Hallo, ich bin vom Börsen-Support.", "Deine Wallet ist gesperrt.", "Schick deine 12 Seed-Wörter zum Entsperren."], read: "Lesen", trade: "Handeln", withdraw: "Auszahlen", peak: "Hoch", low: "Tief", oldStop: "alter Stop", newStop: "neuer Stop", hours: "UTC" },
    tr: { chat: ["Merhaba, borsa destek ekibindenim.", "Cüzdanın kilitlendi.", "Açmak için 12 seed kelimeni gönder."], read: "Okuma", trade: "İşlem", withdraw: "Para çekme", peak: "Zirve", low: "Dip", oldStop: "eski stop", newStop: "yeni stop", hours: "UTC" },
    ar: { chat: ["مرحبًا، أنا من دعم المنصة.", "محفظتك مقفلة.", "أرسل كلمات الاسترداد الـ12 لفتحها."], read: "قراءة", trade: "تداول", withdraw: "سحب", peak: "قمة", low: "قاع", oldStop: "الوقف القديم", newStop: "الوقف الجديد", hours: "UTC" },
    es: { chat: ["Hola, soy del soporte del exchange.", "Tu wallet está bloqueada.", "Envía tus 12 palabras semilla para desbloquearla."], read: "Leer", trade: "Operar", withdraw: "Retirar", peak: "Máximo", low: "Mínimo", oldStop: "stop antiguo", newStop: "stop nuevo", hours: "UTC" },
    ru: { chat: ["Здравствуйте, я из поддержки биржи.", "Ваш кошелёк заблокирован.", "Пришлите 12 слов сид-фразы для разблокировки."], read: "Чтение", trade: "Торговля", withdraw: "Вывод", peak: "Пик", low: "Минимум", oldStop: "старый стоп", newStop: "новый стоп", hours: "UTC" },
    pt: { chat: ["Olá, sou do suporte da corretora.", "Sua carteira está bloqueada.", "Envie suas 12 palavras-semente para desbloquear."], read: "Ler", trade: "Operar", withdraw: "Sacar", peak: "Topo", low: "Fundo", oldStop: "stop antigo", newStop: "stop novo", hours: "UTC" }
  };
  function tx(lang) { return TXT[lang] || TXT.en; }

  var esc = LF.esc, text = LF.text;
  function n1(x) { return Math.round(x * 10) / 10; }
  function line(x1, y1, x2, y2, col, w, dash) {
    return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + col + '" stroke-width="' + (w || 1.5) + '"' +
      (dash ? ' stroke-dasharray="4 3"' : "") + ' stroke-linecap="round"/>';
  }
  function path(pts, col, w, fill) {
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + n1(p[0]) + " " + n1(p[1]); }).join(" ");
    return '<path d="' + d + '" fill="' + (fill || "none") + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, h, fill, stroke, rx) {
    return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '"' : "") + (rx ? ' rx="' + rx + '"' : "") + "/>";
  }
  function letter(x, y, t) {
    return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="8" fill="#1E293B" stroke="' + YEL + '"/>' + text(x, y + 3.5, t, YEL, 10, "middle");
  }
  function frame(inner, aria) { return LF.frame(inner, aria); }
  /** Map a price series to points across the frame. */
  function series(vals, y0, y1, x0, x1, lo, hi) {
    var mn = lo != null ? lo : Math.min.apply(null, vals), mx = hi != null ? hi : Math.max.apply(null, vals);
    var span = (mx - mn) || 1;
    return vals.map(function (v, i) {
      return [x0 + (x1 - x0) * i / (vals.length - 1), y1 - (v - mn) / span * (y1 - y0)];
    });
  }
  /** Candles from a small o/h/l/c list drawn with the shared drawing function. */
  function candlesSvg(cs) {
    var sc = LF.scale(cs);
    return { svg: LF.drawCandles(cs, sc), sc: sc };
  }
  function K(o, h, l, c) { return { o: o, h: h, l: l, c: c }; }

  /* ───────────── stage 1 ───────────── */

  /** Trade levels. spec: { side:"long"|"short", e, s, t, letters:true } */
  function position(spec) {
    var side = spec.side || "long";
    var e = spec.e != null ? spec.e : 100, s = spec.s != null ? spec.s : (side === "long" ? 98 : 102), t = spec.t != null ? spec.t : (side === "long" ? 106 : 94);
    var hi = Math.max(e, s, t), lo = Math.min(e, s, t), pad = (hi - lo) * 0.18;
    function y(p) { return 120 - (p - (lo - pad)) / ((hi + pad) - (lo - pad)) * 100; }
    var out = "";
    out += rect(40, Math.min(y(e), y(t)), 150, Math.abs(y(t) - y(e)), "rgba(34,197,94,.16)");
    out += rect(40, Math.min(y(e), y(s)), 150, Math.abs(y(s) - y(e)), "rgba(239,68,68,.16)");
    out += line(40, y(t), 190, y(t), C.GREEN, 1.6) + line(40, y(e), 190, y(e), C.BLUE, 1.6) + line(40, y(s), 190, y(s), C.RED, 1.6, true);
    var lab = spec.letters ? ["A", "B", "C"] : ["TP", "Entry", "Stop"];
    out += text(196, y(t) + 4, lab[0] + (spec.prices === false ? "" : "  " + t), C.GREEN, 10);
    out += text(196, y(e) + 4, lab[1] + (spec.prices === false ? "" : "  " + e), "#93C5FD", 10);
    out += text(196, y(s) + 4, lab[2] + (spec.prices === false ? "" : "  " + s), "#FCA5A5", 10);
    if (spec.arrow !== false) {
      var up = t > e;
      out += line(115, y(e), 115, y(t) + (up ? 6 : -6), INK, 1.4) +
        path(up ? [[110, y(t) + 12], [115, y(t) + 5], [120, y(t) + 12]] : [[110, y(t) - 12], [115, y(t) - 5], [120, y(t) - 12]], INK, 1.4);
    }
    return frame(out, "position");
  }

  /** Order book ladder: asks (red) on top, bids (green) below. */
  function book() {
    var asks = [[100.4, 30], [100.3, 55], [100.2, 20], [100.1, 42]];
    var bids = [[100.0, 48], [99.9, 26], [99.8, 60], [99.7, 34]];
    var out = text(30, 18, "Price", MUTED, 9) + text(150, 18, "Size", MUTED, 9);
    asks.forEach(function (r, i) {
      var yy = 28 + i * 12;
      out += rect(150, yy - 8, r[1] * 1.6, 9, "rgba(239,68,68,.35)") + text(30, yy, r[0].toFixed(1), "#FCA5A5", 10) + text(92, yy, "Ask", "#FCA5A5", 9);
    });
    out += line(24, 78, 260, 78, GRID, 1) + text(200, 82, "Spread 0.1", MUTED, 9);
    bids.forEach(function (r, i) {
      var yy = 92 + i * 12;
      out += rect(150, yy - 8, r[1] * 1.6, 9, "rgba(34,197,94,.35)") + text(30, yy, r[0].toFixed(1), "#86EFAC", 10) + text(92, yy, "Bid", "#86EFAC", 9);
    });
    return frame(out, "order book");
  }

  /** Single candle with letters A–D at high, open, close, low. */
  function candleParts(spec) {
    var cs = spec.red ? [K(104.5, 106, 99, 101)] : [K(101, 106, 99, 104.5)];
    var r = candlesSvg(cs), sc = r.sc, c = cs[0], x = sc.x(0);
    var map = spec.map || { A: "h", B: "o", C: "c", D: "l" };
    var out = r.svg;
    Object.keys(map).forEach(function (k, i) {
      var p = c[map[k]];
      var dx = i % 2 ? -26 : 26;
      out += line(x, sc.y(p), x + dx * 0.6, sc.y(p), MUTED, 1) + letter(x + dx, sc.y(p), k);
    });
    return frame(out, "candle");
  }

  /** Long position with entry and two lower levels; one of them is the liquidation price. */
  function liqLine() {
    var out = "";
    var cs = [K(100, 101, 99.2, 100.6), K(100.6, 101.4, 100, 101), K(101, 101.2, 99.6, 99.9), K(99.9, 100.4, 98.8, 99.2)];
    var sc = LF.scale(cs, [100, 98, 93]);
    out += LF.drawCandles(cs, sc);
    out += LF.hline(16, 200, sc.y(100), C.BLUE) + text(206, sc.y(100) + 4, "Entry 100", "#93C5FD", 10);
    out += LF.hline(16, 200, sc.y(98), C.RED, true) + text(206, sc.y(98) + 4, "Stop 98", "#FCA5A5", 10);
    out += LF.hline(16, 200, sc.y(93), C.ORANGE, true) + text(206, sc.y(93) + 4, "Liq. 93", "#FDBA74", 10);
    return frame(out, "stop and liquidation");
  }

  /* ───────────── stage 2 ───────────── */

  /** Up- or downtrend made of candles with swing letters. */
  function trend(spec) {
    var cs = LF.candles("swings", spec.side || "long");
    var sc = LF.scale(cs);
    return frame(LF.drawCandles(cs, sc), "trend");
  }

  /** Price range between support and resistance. */
  function range() {
    var cs = [K(100, 101.8, 99.6, 101.5), K(101.5, 104.6, 101.2, 104.2), K(104.2, 104.8, 102.4, 102.7), K(102.7, 103, 100.2, 100.5),
      K(100.5, 100.8, 99.8, 100.4), K(100.4, 102.9, 100.2, 102.6), K(102.6, 104.7, 102.4, 104.3), K(104.3, 104.6, 101.8, 102),
      K(102, 102.4, 99.9, 100.3), K(100.3, 102.2, 100, 101.9)];
    var sc = LF.scale(cs);
    var out = LF.drawCandles(cs, sc);
    out += LF.hline(16, 250, sc.y(104.8), MUTED, true) + LF.hline(16, 250, sc.y(99.7), MUTED, true);
    return frame(out, "range");
  }

  /** Two volume situations: breakout with high volume vs. low volume. */
  function volume(spec) {
    var cs = [K(100, 101, 99.5, 100.6), K(100.6, 101.2, 100, 100.4), K(100.4, 101, 99.8, 100.8), K(100.8, 101.1, 100.2, 100.5), K(100.5, 104, 100.4, 103.8)];
    var vols = spec.low ? [40, 36, 42, 38, 30] : [40, 36, 42, 38, 120];
    var sc = LF.scale(cs);
    sc.y = (function (orig) { return function (p) { return n1(orig(p) * 0.72); }; })(sc.y);
    var out = LF.drawCandles(cs, sc);
    vols.forEach(function (v, i) {
      var c = cs[i];
      out += rect(sc.x(i) - sc.w / 2, 132 - v * 0.3, sc.w, v * 0.3, c.c > c.o ? "rgba(34,197,94,.5)" : "rgba(239,68,68,.5)");
    });
    out += LF.hline(16, 250, sc.y(101.2), MUTED, true);
    return frame(out, "volume");
  }

  /* ───────────── stage 3 ───────────── */

  /** Price with RSI panel; spec.value e.g. 78 (above 70) */
  function rsi(spec) {
    var p = [100, 101, 100.6, 102, 103.5, 103, 104.6, 106, 105.8, 107.2, 108];
    var r = spec.low ? [48, 42, 38, 33, 28, 25, 27, 24, 22, 26, 29] : [52, 58, 56, 63, 68, 66, 72, 76, 75, 79, 81];
    if (spec.low) p = p.map(function (v) { return 208 - v; });
    var out = path(series(p, 14, 70, 24, 256), C.BLUE, 2);
    out += line(16, 78, 264, 78, GRID, 1);
    function ry(v) { return 132 - v / 100 * 50; }
    out += LF.hline(24, 256, n1(ry(70)), "#FCA5A5", true) + LF.hline(24, 256, n1(ry(30)), "#86EFAC", true);
    out += text(258, ry(70) + 3, "70", "#FCA5A5", 8, "end") + text(258, ry(30) + 3, "30", "#86EFAC", 8, "end");
    out += path(r.map(function (v, i) { return [24 + 232 * i / (r.length - 1), ry(v)]; }), C.VIOLET, 1.8);
    out += text(24, 90, "RSI 14", C.VIOLET, 9);
    return frame(out, "RSI");
  }

  /** Fast and slow moving average crossing; spec.letters puts A at the cross. */
  function maCross() {
    var price = [108, 107, 105.5, 104.8, 104, 104.6, 105.4, 106.6, 107.8, 109, 110.4, 111.6];
    var fast = [107.4, 107, 106, 105.2, 104.6, 104.6, 105, 105.8, 106.8, 107.9, 109, 110.2];
    var slow = [106.2, 106.2, 106.1, 106, 105.8, 105.6, 105.5, 105.6, 105.8, 106.2, 106.7, 107.3];
    var lo = 103.5, hi = 112;
    var out = path(series(price, 16, 122, 24, 256, lo, hi), "#475569", 1.4);
    out += path(series(fast, 16, 122, 24, 256, lo, hi), C.BLUE, 2) + path(series(slow, 16, 122, 24, 256, lo, hi), C.ORANGE, 2);
    out += text(30, 132, "EMA 9", "#93C5FD", 9) + text(90, 132, "EMA 21", "#FDBA74", 9);
    return frame(out, "moving averages");
  }

  /** Bollinger Bands narrowing (squeeze). */
  function bb() {
    var mid = [], up = [], dn = [];
    for (var i = 0; i < 14; i++) {
      var m = 100 + Math.sin(i / 3) * 0.6;
      var w = 6 - i * 0.36;
      mid.push(m); up.push(m + w); dn.push(m - w);
    }
    var lo = 92, hi = 108;
    var out = path(series(up, 16, 122, 24, 256, lo, hi), "#64748B", 1.5) + path(series(dn, 16, 122, 24, 256, lo, hi), "#64748B", 1.5);
    out += path(series(mid, 16, 122, 24, 256, lo, hi), C.AMBER, 1.4);
    var px = mid.map(function (m, i) { return m + Math.sin(i * 1.7) * (5.2 - i * 0.33); });
    out += path(series(px, 16, 122, 24, 256, lo, hi), C.BLUE, 1.8);
    return frame(out, "Bollinger Bands");
  }

  /** Two candle groups A (small ranges) and B (large ranges) for ATR comparison. */
  function atr() {
    var a = [K(100, 100.6, 99.6, 100.3), K(100.3, 100.8, 100, 100.5), K(100.5, 100.9, 100.1, 100.2), K(100.2, 100.7, 99.9, 100.6)];
    var b = [K(100.6, 103.5, 98.8, 102.8), K(102.8, 104, 99.6, 100.2), K(100.2, 102.6, 97.6, 98.4), K(98.4, 101.8, 97.8, 101.2)];
    var cs = a.concat(b);
    var sc = LF.scale(cs);
    var out = LF.drawCandles(cs, sc);
    out += line(sc.x(3.5), 18, sc.x(3.5), 126, GRID, 1, true);
    out += letter(sc.x(1.5), 22, "A") + letter(sc.x(5.5), 22, "B");
    return frame(out, "ATR");
  }

  /* ───────────── stage 5 ───────────── */

  /** 24-hour UTC strip with three session boxes labelled A, B, C. */
  function sessions() {
    function x(h) { return 20 + h / 24 * 240; }
    var out = line(x(0), 104, x(24), 104, GRID, 1);
    [0, 4, 8, 12, 16, 20, 24].forEach(function (h) { out += line(x(h), 100, x(h), 108, GRID, 1) + text(x(h), 120, (h < 10 ? "0" : "") + h, MUTED, 8, "middle"); });
    out += text(x(24), 132, "UTC", MUTED, 8, "end");
    out += rect(x(0), 66, x(8) - x(0), 26, "rgba(167,139,250,.28)", C.VIOLET, 3);
    out += rect(x(7), 40, x(16) - x(7), 22, "rgba(59,130,246,.28)", C.BLUE, 3);
    out += rect(x(13), 14, x(21) - x(13), 22, "rgba(245,158,11,.28)", C.AMBER, 3);
    out += letter(x(4), 79, "A") + letter(x(10), 51, "B") + letter(x(17), 25, "C");
    return frame(out, "sessions");
  }

  /** Calm candles, then a data release (dashed line) with a large candle. */
  function news() {
    var cs = [K(100, 100.4, 99.8, 100.2), K(100.2, 100.5, 99.9, 100.1), K(100.1, 100.4, 99.8, 100.3), K(100.3, 100.5, 100, 100.2),
      K(100.2, 102.8, 97.6, 98.2), K(98.2, 99.6, 97.9, 99.3), K(99.3, 99.9, 98.8, 99.1)];
    var sc = LF.scale(cs);
    var out = line(sc.x(3.5), 14, sc.x(3.5), 128, C.AMBER, 1.2, true) + text(sc.x(3.5) + 4, 24, "CPI 12:30 UTC", "#FCD34D", 9);
    out += LF.drawCandles(cs, sc);
    return frame(out, "news candle");
  }

  /** Two lines: BTC and an altcoin moving together (or opposite). */
  function corr(spec) {
    var btc = [100, 101.5, 100.8, 102.6, 104, 103.2, 101.6, 99.8, 98.6, 99.4, 97.8, 96.4];
    var alt = btc.map(function (v, i) { return spec.opposite ? 200 - v + Math.sin(i) * 0.3 : v * 1.0 + Math.sin(i * 1.3) * 0.5; });
    var out = path(series(btc, 16, 120, 24, 240), C.AMBER, 2) + path(series(alt, 20, 124, 24, 240), C.VIOLET, 2);
    out += text(244, series(btc, 16, 120, 24, 240)[11][1] + 3, "BTC", "#FCD34D", 9) + text(244, series(alt, 20, 124, 24, 240)[11][1] + 3, "ALT", "#C4B5FD", 9);
    return frame(out, "correlation");
  }

  /* ───────────── stage 6 ───────────── */

  /** Equity curve with a drawdown from peak to low. spec.peak / spec.low numbers. */
  function equity(spec, lang) {
    var t = tx(lang);
    var peak = spec.peak || 1000, low = spec.low || 850;
    var v = [900, 930, 925, 960, peak, 975, 940, 905, low, 880, 915];
    var lo = low - 40, hi = peak + 30;
    var pts = series(v, 16, 122, 24, 250, lo, hi);
    var out = path(pts, C.BLUE, 2);
    out += LF.hline(pts[4][0], 256, n1(pts[4][1]), C.GREEN, true) + LF.hline(pts[8][0], 256, n1(pts[8][1]), C.RED, true);
    out += text(pts[4][0], pts[4][1] - 6, t.peak + " " + peak, "#86EFAC", 9, "middle");
    out += text(pts[8][0], pts[8][1] + 14, t.low + " " + low, "#FCA5A5", 9, "middle");
    return frame(out, "equity");
  }

  /** Long trade where the stop is moved further away from entry. */
  function stopMoved(spec, lang) {
    var t = tx(lang);
    var cs = [K(100, 100.8, 99.4, 100.4), K(100.4, 100.6, 99, 99.2), K(99.2, 99.5, 98.4, 98.7)];
    var sc = LF.scale(cs, [100, 98.2, 96]);
    var out = LF.drawCandles(cs, sc);
    out += LF.hline(16, 196, sc.y(100), C.BLUE) + text(200, sc.y(100) + 4, "Entry 100", "#93C5FD", 9);
    out += LF.hline(16, 196, sc.y(98.2), "#64748B", true) + text(200, sc.y(98.2) + 4, t.oldStop, MUTED, 9);
    out += LF.hline(16, 196, sc.y(96), C.RED) + text(200, sc.y(96) + 4, t.newStop, "#FCA5A5", 9);
    out += line(170, sc.y(98.2) + 3, 170, sc.y(96) - 5, INK, 1.4) + path([[166, sc.y(96) - 10], [170, sc.y(96) - 4], [174, sc.y(96) - 10]], INK, 1.4);
    return frame(out, "stop moved");
  }

  /* ───────────── stage 7 ───────────── */

  /** Browser address bar with a look-alike address. */
  function url(spec) {
    var u = spec.u || "binance-secure-login.com/verify";
    var out = rect(14, 40, 252, 34, "#111A2E", "#334155", 17);
    out += '<path d="M33 52 v-3 a5 5 0 0 1 10 0 v3" fill="none" stroke="#86EFAC" stroke-width="1.6"/>' + rect(31, 52, 14, 10, "#86EFAC", null, 2);
    out += text(54, 61, "https://" + u, INK, 10.5);
    out += rect(14, 86, 252, 36, "#0F172A", "#1E293B", 6) + rect(26, 96, 120, 8, "#334155", null, 3) + rect(26, 108, 80, 6, "#1E293B", null, 3);
    return frame(out, "address bar");
  }

  /** Private chat message from fake support. */
  function chat(spec, lang) {
    var t = tx(lang);
    var rtl = lang === "ar";
    var out = '<circle cx="28" cy="34" r="11" fill="#334155"/>' + text(28, 38, "?", INK, 11, "middle");
    out += rect(46, 18, 220, 84, "#1E293B", "#334155", 10);
    t.chat.forEach(function (l, i) {
      out += '<text x="' + (rtl ? 258 : 56) + '" y="' + (40 + i * 22) + '" fill="' + INK + '" font-size="10" font-family="ui-sans-serif,system-ui,sans-serif"' +
        (rtl ? ' text-anchor="end" direction="rtl"' : "") + ">" + esc(l) + "</text>";
    });
    out += text(56, 122, "Support ✔︎  09:41", MUTED, 9);
    return frame(out, "chat");
  }

  /** API key permissions; spec.on = list of enabled rights. */
  function apiPerms(spec, lang) {
    var t = tx(lang);
    var on = spec.on || ["read", "trade", "withdraw"];
    var out = text(24, 26, "API key  •••• 7F3A", INK, 11);
    ["read", "trade", "withdraw"].forEach(function (k, i) {
      var y = 50 + i * 26, isOn = on.indexOf(k) >= 0;
      var col = k === "withdraw" && isOn ? C.RED : isOn ? C.GREEN : "#475569";
      out += rect(28, y - 10, 14, 14, isOn ? col : "none", col, 3);
      if (isOn) out += path([[31, y - 3], [34.5, y + 1], [40, y - 7]], "#0B1220", 2);
      out += '<text x="52" y="' + (y + 1.5) + '" fill="' + (k === "withdraw" && isOn ? "#FCA5A5" : INK) + '" font-size="11" font-family="ui-sans-serif,system-ui,sans-serif"' +
        (lang === "ar" ? ' direction="rtl" unicode-bidi="plaintext"' : "") + ">" + esc(t[k]) + "</text>";
    });
    return frame(out, "API permissions");
  }


  /* ───────────── stage 9: order flow & volume (v3.9.0) ───────────── */

  /** Volume profile next to candles. side long = price closes above the value area, short = below.
      spec.letters → A = POC, B = VAH, C = VAL (no names). Bins are counted from the drawn candles. */
  function ofVp(spec) {
    var long = (spec && spec.side) !== "short";
    var base = [K(100, 101, 99, 100.5), K(100.5, 101.5, 100, 101), K(101, 101.2, 99.8, 100.2), K(100.2, 100.8, 99.6, 100.6),
      K(100.6, 101, 100, 100.4), K(100.4, 100.9, 99.9, 100.7)];
    var cs = base.concat(long ? [K(100.7, 102.4, 100.6, 102.2), K(102.2, 102.8, 101.9, 102.6)] : [K(100.7, 100.8, 98.6, 98.8), K(98.8, 99.1, 98.2, 98.4)]);
    var vols = [3, 3, 3, 3, 3, 3, 2, 1];
    var sc = LF.scale(cs);
    var out = '<g transform="translate(10 0) scale(0.7 1)">' + LF.drawCandles(cs, sc) + "</g>";
    // 10 bins over the visible range; each candle's volume spread evenly across its high–low.
    var lo = Infinity, hi = -Infinity;
    cs.forEach(function (c) { lo = Math.min(lo, c.l); hi = Math.max(hi, c.h); });
    var nb = 10, step = (hi - lo) / nb, bins = [];
    for (var i = 0; i < nb; i++) bins.push(0);
    cs.forEach(function (c, k) {
      for (var b = 0; b < nb; b++) {
        var a = lo + b * step, z = a + step, ov = Math.max(0, Math.min(z, c.h) - Math.max(a, c.l));
        bins[b] += vols[k] * ov / ((c.h - c.l) || 1);
      }
    });
    var poc = 0; bins.forEach(function (v, b) { if (v > bins[poc]) poc = b; });
    var tot = bins.reduce(function (a, b) { return a + b; }, 0), inc = bins[poc], up = poc, dn = poc;
    while (inc < tot * 0.7 && (up < nb - 1 || dn > 0)) {
      var nu = up < nb - 1 ? bins[up + 1] : -1, nd = dn > 0 ? bins[dn - 1] : -1;
      if (nu >= nd) { up++; inc += nu; } else { dn--; inc += nd; }
    }
    var mx = bins[poc] || 1;
    bins.forEach(function (v, b) {
      var y0 = sc.y(lo + (b + 1) * step), y1 = sc.y(lo + b * step), w = v / mx * 50;
      out += rect(186, y0 + 0.5, w, Math.max(1, y1 - y0 - 1), b === poc ? "rgba(253,230,138,.75)" : (b >= dn && b <= up ? "rgba(147,197,253,.45)" : "rgba(147,162,192,.25)"));
    });
    var yP = sc.y(lo + (poc + 0.5) * step), yH = sc.y(lo + (up + 1) * step), yL = sc.y(lo + dn * step);
    out += line(24, yP, 240, yP, YEL, 1, true) + line(24, yH, 240, yH, "#93C5FD", 1, true) + line(24, yL, 240, yL, "#93C5FD", 1, true);
    if (spec && spec.letters) out += letter(262, yP, "A") + letter(262, yH - 2, "B") + letter(262, yL + 2, "C");
    else out += text(244, yP + 3, "POC", YEL, 9) + text(244, yH - 1, "VAH", "#93C5FD", 9) + text(244, yL + 8, "VAL", "#93C5FD", 9);
    return frame(out, "volume profile");
  }

  /** Price with VWAP and ±1σ band. side long = price above VWAP, short = below. */
  function ofVwap(spec) {
    var long = (spec && spec.side) !== "short";
    var px = long ? [100, 100.4, 100.2, 100.9, 101.3, 101.1, 101.8, 102.2, 102, 102.6] : [100, 99.7, 99.9, 99.2, 98.8, 99.1, 98.5, 98.1, 98.4, 97.8];
    var vw = [], s = 0;
    px.forEach(function (p, i) { s += p; vw.push(s / (i + 1)); });
    var all = px.concat(vw.map(function (v) { return v + 1; }), vw.map(function (v) { return v - 1; }));
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    var P = series(px, 24, 116, 28, 230, lo, hi), V = series(vw, 24, 116, 28, 230, lo, hi);
    var U = series(vw.map(function (v) { return v + 1; }), 24, 116, 28, 230, lo, hi), D = series(vw.map(function (v) { return v - 1; }), 24, 116, 28, 230, lo, hi);
    var band = U.concat(D.slice().reverse());
    var out = path(band, "none", 0, "rgba(147,197,253,.12)") + path(U, "#93C5FD", 1) + path(D, "#93C5FD", 1) + path(V, YEL, 2) + path(P, long ? C.GREEN : C.RED, 2);
    out += text(236, V[V.length - 1][1] + 4, "VWAP", YEL, 9) + text(236, U[U.length - 1][1] + 4, "+1σ", "#93C5FD", 9) + text(236, D[D.length - 1][1] + 4, "−1σ", "#93C5FD", 9);
    return frame(out, "VWAP");
  }

  /** Footprint of two candles: sell × buy per price, delta below. side long = buyers more aggressive, short = sellers. */
  function ofFp(spec) {
    var long = (spec && spec.side) !== "short";
    var rows = long ? [[[4, 12], [3, 15], [6, 9], [5, 7]], [[2, 18], [5, 16], [4, 11], [3, 6]]] : [[[12, 4], [15, 3], [9, 6], [7, 5]], [[18, 2], [16, 5], [11, 4], [6, 3]]];
    var prices = ["100.3", "100.2", "100.1", "100.0"], out = "";
    rows.forEach(function (col, ci) {
      var x = 70 + ci * 100, d = 0;
      out += rect(x - 4, 22, 84, 76, "rgba(255,255,255,.03)", GRID, 4);
      col.forEach(function (r, ri) {
        var y = 36 + ri * 18;
        d += r[1] - r[0];
        var strong = r[1] >= 3 * r[0] || r[0] >= 3 * r[1];
        out += text(x + 30, y, String(r[0]), r[0] > r[1] && strong ? "#FCA5A5" : MUTED, 10, "end") + text(x + 38, y, "×", MUTED, 9, "middle") + text(x + 46, y, String(r[1]), r[1] > r[0] && strong ? "#86EFAC" : MUTED, 10);
      });
      out += text(x + 38, 114, (d > 0 ? "Δ +" : "Δ ") + d, d > 0 ? C.GREEN : C.RED, 11, "middle");
    });
    prices.forEach(function (p, i) { out += text(24, 36 + i * 18, p, MUTED, 9); });
    out += text(24, 114, spec && spec.letters ? "" : "Delta", MUTED, 9);
    return frame(out, "footprint");
  }

  /** Order book with one large wall. side short = the same book a moment later: the wall is gone (orders can be cancelled). */
  function ofBook(spec) {
    var gone = spec && spec.side === "short";
    var asks = [[100.4, 30], [100.3, gone ? 8 : 70], [100.2, 20], [100.1, 26]];
    var bids = [[100.0, 28], [99.9, 22], [99.8, 34], [99.7, 18]];
    var out = text(30, 18, "Price", MUTED, 9) + text(130, 18, "Size", MUTED, 9);
    asks.forEach(function (r, i) {
      var yy = 30 + i * 12;
      out += rect(130, yy - 8, r[1] * 1.6, 9, "rgba(239,68,68,.35)") + text(30, yy, r[0].toFixed(1), "#FCA5A5", 10) + text(76, yy, "Ask", "#FCA5A5", 9);
    });
    out += line(24, 80, 260, 80, GRID, 1);
    bids.forEach(function (r, i) {
      var yy = 94 + i * 12;
      out += rect(130, yy - 8, r[1] * 1.6, 9, "rgba(34,197,94,.35)") + text(30, yy, r[0].toFixed(1), "#86EFAC", 10) + text(76, yy, "Bid", "#86EFAC", 9);
    });
    out += text(256, 18, gone ? "t + 2 s" : "t", YEL, 10, "end");
    return frame(out, "order book");
  }

  /* v4.2 stage 9 figures – drawn by Lotwise, made-up example numbers, no real market claim */
  /** Price and CVD: long = price makes a lower low, CVD a higher low (sellers weaker); short = mirrored. */
  function ofCvd(spec) {
    var long = (spec && spec.side) !== "short";
    var px = long ? [100, 99.2, 99.6, 98.6, 99.1, 98.2, 98.7, 99.3] : [100, 100.8, 100.4, 101.4, 100.9, 101.8, 101.3, 100.7];
    var cv = long ? [0, -40, -25, -60, -38, -48, -20, 5] : [0, 40, 25, 60, 38, 48, 20, -5];
    var P = series(px, 24, 64, 28, 230, Math.min.apply(null, px), Math.max.apply(null, px));
    var V = series(cv, 76, 112, 28, 230, Math.min.apply(null, cv), Math.max.apply(null, cv));
    var out = line(24, 70, 260, 70, GRID, 1) + path(P, INK, 2) + path(V, YEL, 2);
    out += text(236, P[P.length - 1][1] + 4, "Price", INK, 9) + text(236, V[V.length - 1][1] + 4, "CVD", YEL, 9);
    out += line(P[3][0], P[3][1], P[5][0], P[5][1], long ? C.RED : C.GREEN, 1.5, "4 3") + line(V[3][0], V[3][1], V[5][0], V[5][1], long ? C.GREEN : C.RED, 1.5, "4 3");
    return frame(out, "price and CVD");
  }
  /** Absorption: many aggressive sells (long) / buys (short) at one level, price does not move through it. */
  function ofAbs(spec) {
    var long = (spec && spec.side) !== "short";
    var vols = [6, 9, 22, 31, 27, 8], out = "";
    vols.forEach(function (v, i) {
      var x = 40 + i * 36;
      out += rect(x, 116 - v * 2, 20, v * 2, long ? "rgba(239,68,68,.45)" : "rgba(34,197,94,.45)");
    });
    var y0 = long ? 44 : 30, lvl = long ? 52 : 22;
    [[40, 0], [76, 4], [112, 10], [148, 11], [184, 10], [220, -6]].forEach(function (c, i) {
      var y = long ? y0 + c[1] : y0 - c[1] + 14;
      out += rect(c[0] + 6, Math.min(y, lvl) , 8, Math.abs(lvl - y) + 4, i < 5 ? "rgba(147,197,253,.6)" : (long ? C.GREEN : C.RED));
    });
    out += line(24, lvl + (long ? 4 : 0), 260, lvl + (long ? 4 : 0), YEL, 1.5, "5 4") + text(256, lvl - 4, long ? "bid holds" : "ask holds", YEL, 9, "end");
    return frame(out, "absorption");
  }
  /** Liquidations: a fast move, a spike of forced orders, then the move stops (example numbers). */
  function ofLiq(spec) {
    var long = (spec && spec.side) !== "short";
    var px = long ? [100, 99.6, 99.1, 97.8, 96.4, 96.9, 97.2, 97.4] : [100, 100.4, 100.9, 102.2, 103.6, 103.1, 102.8, 102.6];
    var P = series(px, 24, 70, 28, 230, Math.min.apply(null, px), Math.max.apply(null, px));
    var lq = [1, 2, 4, 14, 26, 5, 2, 1], out = path(P, INK, 2);
    lq.forEach(function (v, i) { var x = 28 + i * 28.857; out += rect(x - 6, 116 - v * 1.4, 12, v * 1.4, long ? "rgba(239,68,68,.6)" : "rgba(34,197,94,.6)"); });
    out += text(24, 82, long ? "Long liquidations" : "Short liquidations", MUTED, 9);
    return frame(out, "liquidations");
  }
  /** Options: open interest per strike, calls above, puts below (example numbers). */
  function ofOpt(spec) {
    var strikes = [90, 95, 100, 105, 110], calls = [4, 9, 16, 22, 12], puts = [18, 21, 14, 7, 3], out = "";
    strikes.forEach(function (k, i) {
      var y = 30 + i * 18;
      out += text(128, y + 4, String(k), MUTED, 9, "middle") + rect(140, y - 5, calls[i] * 5, 9, "rgba(34,197,94,.5)") + rect(116 - puts[i] * 4, y - 5, puts[i] * 4, 9, "rgba(239,68,68,.5)");
    });
    out += text(200, 18, "Calls OI", "#86EFAC", 9, "middle") + text(64, 18, "Puts OI", "#FCA5A5", 9, "middle") + line(24, 66, 260, 66, YEL, 1, "3 3") + text(256, 62, "price", YEL, 9, "end");
    return frame(out, "open interest per strike");
  }
  /** Honest backtest: in-sample curve rises, out-of-sample after costs is flat (long) / both after costs (short = with costs). */
  function ofBt(spec) {
    var long = (spec && spec.side) !== "short";
    var a = [0, 2, 3, 6, 7, 9, 12, 13], b = long ? [13, 12, 14, 12, 11, 13, 12, 11] : [13, 14, 16, 15, 17, 18, 20, 21];
    var all = a.concat(b), lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    var A = series(a, 24, 112, 28, 140, lo, hi), B = series(b, 24, 112, 140, 252, lo, hi);
    var out = line(140, 20, 140, 116, GRID, 1, "3 3") + path(A, "#93C5FD", 2) + path(B, long ? C.RED : C.GREEN, 2);
    out += text(84, 18, "in-sample", "#93C5FD", 9, "middle") + text(196, 18, "out-of-sample", long ? "#FCA5A5" : "#86EFAC", 9, "middle");
    return frame(out, "backtest in-sample and out-of-sample");
  }

  /* ───────────── chapter figures (non-candle) ───────────── */

  function chapterFig(fig, side, lang) {
    var long = side !== "short";
    switch (fig) {
      case "rr": return position({ side: side, e: 100, s: long ? 98 : 102, t: long ? 106 : 94 });
      case "size": return long ? position({ side: "long", e: 100, s: 99, t: 103 }) : position({ side: "long", e: 100, s: 96, t: 112 });
      case "longShort": return position({ side: side, e: 100, s: long ? 98 : 102, t: long ? 104 : 96 });
      case "book": return book();
      case "margin": return liqLine();
      case "rsi": return rsi({ low: !long });
      case "ma": case "lag": return maCross();
      case "bb": return bb();
      case "atr": return atr();
      case "sessions": return sessions();
      case "events": return news();
      case "btcCorr": return corr({ opposite: !long });
      case "sr": case "trendRange": return long ? range() : trend({ side: "long" });
      case "volume": return volume({ low: !long });
      case "limits": case "psych": return equity({}, lang);
      case "scams": return long ? url({ u: "www.binance.com" }) : chat({}, lang);
      case "api": return apiPerms({ on: long ? ["read"] : ["read", "trade", "withdraw"] }, lang);
      case "of9vp": return ofVp({ side: side });
      case "of9vwap": return ofVwap({ side: side });
      case "of9fp": return ofFp({ side: side });
      case "of9book": return ofBook({ side: side });
      case "of9cvd": return ofCvd({ side: side });
      case "of9imb": return ofFp({ side: side });
      case "of9abs": return ofAbs({ side: side });
      case "of9liq": return ofLiq({ side: side });
      case "of9opt": return ofOpt({ side: side });
      case "of9macro": return news();
      case "of9bt": return ofBt({ side: side });
      default: return null;
    }
  }

  var api = {
    position: position, book: book, candleParts: candleParts, liqLine: liqLine,
    trend: trend, range: range, volume: volume,
    rsi: rsi, maCross: maCross, bb: bb, atr: atr,
    sessions: sessions, news: news, corr: corr,
    equity: equity, stopMoved: stopMoved,
    url: url, chat: chat, apiPerms: apiPerms,
    ofVp: ofVp, ofVwap: ofVwap, ofFp: ofFp, ofBook: ofBook,
    chapterFig: chapterFig
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LearnQuizFigs = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
