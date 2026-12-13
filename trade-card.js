/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var ENG = root.positionSize ? { D: root.D, riskReward: root.riskReward } : null;
  if (!ENG && typeof require === "function") {
    try {
      ENG = require("./engine.js");
    } catch (e) {
      ENG = null;
    }
  }
  function Dx(x) {
    return ENG && ENG.D ? ENG.D(String(x)) : null;
  }
  var SITE = "https://lotwise-app.github.io".slice(8);
  var TX = {
    en: { share: "Share as image", title: "Trade card", story: "9:16 (Stories)", square: "1:1", hide: "Hide prices", money: "Also show result in {ccy}", shareBtn: "Share", dl: "Download PNG", close: "Close", planned: "planned", result: "Result", crv: "CRV", entry: "Entry", stop: "Stop", target: "Target", exit: "Exit", paper: "Paper trading \u2013 no real money", replay: "Replay practice \u2013 no real money", calc: "Plan from the calculator \u2013 no trade", journal: "Journal \u2013 own notes", note: "The image is made in your browser. Nothing is uploaded. No name, no account size.", shared: "Card ready.", noshare: "Sharing is not available here \u2013 the PNG was downloaded.", open: "open" },
    de: { share: "Als Bild teilen", title: "Trade-Karte", story: "9:16 (Stories)", square: "1:1", hide: "Preise ausblenden", money: "Ergebnis auch in {ccy} zeigen", shareBtn: "Teilen", dl: "PNG herunterladen", close: "Schlie\xDFen", planned: "geplant", result: "Ergebnis", crv: "CRV", entry: "Einstieg", stop: "Stop", target: "Ziel", exit: "Ausstieg", paper: "Paper Trading \u2013 kein echtes Geld", replay: "Replay-\xDCbung \u2013 kein echtes Geld", calc: "Plan aus dem Rechner \u2013 kein Trade", journal: "Journal \u2013 eigene Notizen", note: "Das Bild entsteht in deinem Browser. Nichts wird hochgeladen. Kein Name, keine Kontogr\xF6\xDFe.", shared: "Karte erstellt.", noshare: "Teilen geht hier nicht \u2013 das PNG wurde heruntergeladen.", open: "offen" },
    tr: { share: "Resim olarak payla\u015F", title: "\u0130\u015Flem kart\u0131", story: "9:16 (Hik\xE2ye)", square: "1:1", hide: "Fiyatlar\u0131 gizle", money: "Sonucu {ccy} olarak da g\xF6ster", shareBtn: "Payla\u015F", dl: "PNG indir", close: "Kapat", planned: "planland\u0131", result: "Sonu\xE7", crv: "R/K", entry: "Giri\u015F", stop: "Stop", target: "Hedef", exit: "\xC7\u0131k\u0131\u015F", paper: "K\xE2\u011F\u0131t i\u015Flem \u2013 ger\xE7ek para yok", replay: "Replay al\u0131\u015Ft\u0131rmas\u0131 \u2013 ger\xE7ek para yok", calc: "Hesaplay\u0131c\u0131dan plan \u2013 i\u015Flem de\u011Fil", journal: "G\xFCnl\xFCk \u2013 kendi notlar\u0131n", note: "Resim taray\u0131c\u0131nda olu\u015Fturulur. Hi\xE7bir \u015Fey y\xFCklenmez. \u0130sim yok, hesap b\xFCy\xFCkl\xFC\u011F\xFC yok.", shared: "Kart haz\u0131r.", noshare: "Burada payla\u015F\u0131m yok \u2013 PNG indirildi.", open: "a\xE7\u0131k" },
    ar: { share: "\u0645\u0634\u0627\u0631\u0643\u0629 \u0643\u0635\u0648\u0631\u0629", title: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0635\u0641\u0642\u0629", story: "9:16 (\u0642\u0635\u0635)", square: "1:1", hide: "\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0623\u0633\u0639\u0627\u0631", money: "\u0639\u0631\u0636 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0623\u064A\u0636\u064B\u0627 \u0628\u0640 {ccy}", shareBtn: "\u0645\u0634\u0627\u0631\u0643\u0629", dl: "\u062A\u0646\u0632\u064A\u0644 PNG", close: "\u0625\u063A\u0644\u0627\u0642", planned: "\u0645\u062E\u0637\u0651\u0637\u0629", result: "\u0627\u0644\u0646\u062A\u064A\u062C\u0629", crv: "CRV", entry: "\u0627\u0644\u062F\u062E\u0648\u0644", stop: "\u0627\u0644\u0648\u0642\u0641", target: "\u0627\u0644\u0647\u062F\u0641", exit: "\u0627\u0644\u062E\u0631\u0648\u062C", paper: "\u062A\u062F\u0627\u0648\u0644 \u062A\u062C\u0631\u064A\u0628\u064A \u2013 \u0628\u0644\u0627 \u0623\u0645\u0648\u0627\u0644 \u062D\u0642\u064A\u0642\u064A\u0629", replay: "\u062A\u0645\u0631\u064A\u0646 Replay \u2013 \u0628\u0644\u0627 \u0623\u0645\u0648\u0627\u0644 \u062D\u0642\u064A\u0642\u064A\u0629", calc: "\u062E\u0637\u0629 \u0645\u0646 \u0627\u0644\u062D\u0627\u0633\u0628\u0629 \u2013 \u0644\u064A\u0633\u062A \u0635\u0641\u0642\u0629", journal: "\u0627\u0644\u064A\u0648\u0645\u064A\u0629 \u2013 \u0645\u0644\u0627\u062D\u0638\u0627\u062A\u0643", note: "\u062A\u064F\u0646\u0634\u0623 \u0627\u0644\u0635\u0648\u0631\u0629 \u0641\u064A \u0645\u062A\u0635\u0641\u062D\u0643. \u0644\u0627 \u064A\u064F\u0631\u0641\u0639 \u0634\u064A\u0621. \u0644\u0627 \u0627\u0633\u0645 \u0648\u0644\u0627 \u062D\u062C\u0645 \u062D\u0633\u0627\u0628.", shared: "\u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u062C\u0627\u0647\u0632\u0629.", noshare: "\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0647\u0646\u0627 \u2013 \u062A\u0645 \u062A\u0646\u0632\u064A\u0644 PNG.", open: "\u0645\u0641\u062A\u0648\u062D\u0629" },
    es: { share: "Compartir como imagen", title: "Tarjeta de operaci\xF3n", story: "9:16 (Stories)", square: "1:1", hide: "Ocultar precios", money: "Mostrar tambi\xE9n el resultado en {ccy}", shareBtn: "Compartir", dl: "Descargar PNG", close: "Cerrar", planned: "planificada", result: "Resultado", crv: "CRV", entry: "Entrada", stop: "Stop", target: "Objetivo", exit: "Salida", paper: "Paper trading \u2013 sin dinero real", replay: "Pr\xE1ctica replay \u2013 sin dinero real", calc: "Plan de la calculadora \u2013 no es una operaci\xF3n", journal: "Diario \u2013 notas propias", note: "La imagen se crea en tu navegador. No se sube nada. Sin nombre ni tama\xF1o de cuenta.", shared: "Tarjeta lista.", noshare: "Aqu\xED no se puede compartir: se descarg\xF3 el PNG.", open: "abierta" },
    ru: { share: "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u043E\u0439", title: "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0441\u0434\u0435\u043B\u043A\u0438", story: "9:16 (Stories)", square: "1:1", hide: "\u0421\u043A\u0440\u044B\u0442\u044C \u0446\u0435\u043D\u044B", money: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0442\u0430\u043A\u0436\u0435 \u0432 {ccy}", shareBtn: "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F", dl: "\u0421\u043A\u0430\u0447\u0430\u0442\u044C PNG", close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C", planned: "\u043F\u043B\u0430\u043D", result: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442", crv: "CRV", entry: "\u0412\u0445\u043E\u0434", stop: "\u0421\u0442\u043E\u043F", target: "\u0426\u0435\u043B\u044C", exit: "\u0412\u044B\u0445\u043E\u0434", paper: "\u0411\u0443\u043C\u0430\u0436\u043D\u0430\u044F \u0442\u043E\u0440\u0433\u043E\u0432\u043B\u044F \u2013 \u0431\u0435\u0437 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0435\u043D\u0435\u0433", replay: "\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430 replay \u2013 \u0431\u0435\u0437 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u0435\u043D\u0435\u0433", calc: "\u041F\u043B\u0430\u043D \u0438\u0437 \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0430 \u2013 \u043D\u0435 \u0441\u0434\u0435\u043B\u043A\u0430", journal: "\u0416\u0443\u0440\u043D\u0430\u043B \u2013 \u0441\u0432\u043E\u0438 \u0437\u0430\u043C\u0435\u0442\u043A\u0438", note: "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0441\u043E\u0437\u0434\u0430\u0451\u0442\u0441\u044F \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F. \u0411\u0435\u0437 \u0438\u043C\u0435\u043D\u0438 \u0438 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u0441\u0447\u0451\u0442\u0430.", shared: "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0433\u043E\u0442\u043E\u0432\u0430.", noshare: "\u0417\u0434\u0435\u0441\u044C \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u2013 PNG \u0441\u043A\u0430\u0447\u0430\u043D.", open: "\u043E\u0442\u043A\u0440\u044B\u0442\u0430" },
    pt: { share: "Compartilhar como imagem", title: "Cart\xE3o da opera\xE7\xE3o", story: "9:16 (Stories)", square: "1:1", hide: "Ocultar pre\xE7os", money: "Mostrar o resultado tamb\xE9m em {ccy}", shareBtn: "Compartilhar", dl: "Baixar PNG", close: "Fechar", planned: "planejada", result: "Resultado", crv: "CRV", entry: "Entrada", stop: "Stop", target: "Alvo", exit: "Sa\xEDda", paper: "Paper trading \u2013 sem dinheiro real", replay: "Pr\xE1tica de replay \u2013 sem dinheiro real", calc: "Plano da calculadora \u2013 n\xE3o \xE9 uma opera\xE7\xE3o", journal: "Di\xE1rio \u2013 notas pr\xF3prias", note: "A imagem \xE9 criada no seu navegador. Nada \xE9 enviado. Sem nome, sem tamanho de conta.", shared: "Cart\xE3o pronto.", noshare: "Compartilhar n\xE3o est\xE1 dispon\xEDvel aqui \u2013 o PNG foi baixado.", open: "aberta" }
  };
  function lang() {
    var l = (root.document ? root.document.documentElement.getAttribute("lang") || "en" : "en").toLowerCase().slice(0, 2);
    return TX[l] ? l : "en";
  }
  function t(k, v, lg) {
    var s = (TX[lg || lang()] || TX.en)[k] || TX.en[k] || k;
    return String(s).replace(/\{(\w+)\}/g, function(_, n) {
      return v && v[n] != null ? v[n] : "";
    });
  }
  function num(x) {
    var n = Number(String(x == null ? "" : x).replace(",", "."));
    return isFinite(n) ? n : null;
  }
  function str(x) {
    return x == null ? "" : String(x).replace(",", ".").trim();
  }
  function crv(side, entry, stop, tp) {
    if (!str(entry) || !str(stop) || !str(tp)) return null;
    try {
      if (ENG && ENG.riskReward) return ENG.riskReward({ side, entry: str(entry), stop: str(stop), takeProfit: str(tp) }).grossRR.toFixed(2);
    } catch (e2) {
      return null;
    }
    var e = num(entry), s = num(stop), p = num(tp);
    if (e == null || s == null || p == null || e === s) return null;
    return (Math.abs(p - e) / Math.abs(e - s)).toFixed(2);
  }
  function priceR(side, entry, stop, exit) {
    if (!str(entry) || !str(stop) || !str(exit)) return null;
    var d = Dx(1);
    if (d) {
      var E = Dx(str(entry)), S = Dx(str(stop)), X = Dx(str(exit));
      var risk = side === "SHORT" ? S.sub(E) : E.sub(S);
      if (!risk.gt(Dx(0))) return null;
      return (side === "SHORT" ? E.sub(X) : X.sub(E)).div(risk).toFixed(2);
    }
    var e = num(entry), s = num(stop), x = num(exit), r = side === "SHORT" ? s - e : e - s;
    return r > 0 ? ((side === "SHORT" ? e - x : x - e) / r).toFixed(2) : null;
  }
  function fmtR(r) {
    if (r == null || r === "") return null;
    var n = Number(r);
    return (n > 0 ? "+" : n < 0 ? "\u2212" : "") + Math.abs(n).toFixed(2) + " R";
  }
  function values(input, opts) {
    var o = opts || {}, i = input || {};
    var side = String(i.side || "").toUpperCase() === "SHORT" ? "SHORT" : "LONG";
    var dec = i.dec != null ? Math.max(0, Math.min(8, i.dec | 0)) : null;
    var px = function(x) {
      if (!str(x)) return null;
      if (dec == null) return str(x);
      var n = num(x);
      return n == null ? null : n.toFixed(dec);
    };
    var r = i.r != null && i.r !== "" && isFinite(Number(i.r)) ? Number(i.r).toFixed(2) : priceR(side, i.entry, i.stop, i.exit);
    var closed = str(i.exit) !== "";
    var v = {
      market: String(i.market || "").slice(0, 24).replace(/[^\w/ .:+-]/g, ""),
      exchange: String(i.exchange || "").slice(0, 20).replace(/[^\w .-]/g, ""),
      side,
      kind: i.kind || "paper",
      closed,
      entry: o.hidePrices ? null : px(i.entry),
      stop: o.hidePrices ? null : px(i.stop),
      tp: o.hidePrices ? null : px(i.tp),
      exit: o.hidePrices ? null : px(i.exit),
      crv: crv(side, i.entry, i.stop, i.tp),
      r: closed ? r : null,
      rText: closed ? fmtR(r) : null,
      money: o.showMoney && !o.hidePrices && closed && str(i.pnl) ? (Number(i.pnl) > 0 ? "+" : "") + Number(i.pnl).toFixed(2) + " " + String(i.ccy || "USDT").slice(0, 6) : null
    };
    return v;
  }
  var SIZES = { story: { w: 1080, h: 1920 }, square: { w: 1080, h: 1080 } };
  function draw(cv, v, opts) {
    var o = opts || {}, fmt = SIZES[o.format] ? o.format : "story", S = SIZES[fmt], lg = o.lang || lang();
    cv.width = S.w;
    cv.height = S.h;
    var g = cv.getContext("2d"), W = S.w, H = S.h, rtl = lg === "ar";
    var up = v.side === "LONG", green = "#35C982", red = "#EF4444", ink = "#E4E8E5", mute = "#9AA59F";
    var grd = g.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, "#101412");
    grd.addColorStop(1, "#0B1310");
    g.fillStyle = grd;
    g.fillRect(0, 0, W, H);
    var pad = 72, y = fmt === "story" ? 150 : 84;
    var font = function(w, size) {
      return w + " " + size + 'px "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    };
    g.textBaseline = "alphabetic";
    g.strokeStyle = green;
    g.lineWidth = 7;
    g.lineCap = "round";
    g.lineJoin = "round";
    g.beginPath();
    g.moveTo(pad, y + 6);
    g.lineTo(pad + 22, y - 22);
    g.lineTo(pad + 38, y - 6);
    g.lineTo(pad + 70, y - 46);
    g.stroke();
    g.fillStyle = ink;
    g.font = font(700, 44);
    g.textAlign = "left";
    g.fillText("Lotwise", pad + 92, y);
    g.fillStyle = mute;
    g.font = font(500, 30);
    g.textAlign = "right";
    g.fillText(t(v.kind === "calc" ? "planned" : v.closed ? "result" : "open", null, lg), W - pad, y);
    y += fmt === "story" ? 150 : 110;
    g.textAlign = rtl ? "right" : "left";
    var X = rtl ? W - pad : pad;
    g.fillStyle = ink;
    g.font = font(800, fmt === "story" ? 84 : 72);
    g.fillText(v.market || "\u2014", X, y);
    y += fmt === "story" ? 66 : 56;
    g.font = font(600, 34);
    g.fillStyle = mute;
    g.fillText(v.exchange || "", X, y);
    var pill = v.side, pw = g.measureText(pill).width + 56;
    g.font = font(800, 40);
    pw = g.measureText(pill).width + 56;
    var px0 = rtl ? pad : W - pad - pw, py0 = y - 120 - (fmt === "story" ? 20 : 10);
    g.fillStyle = up ? "rgba(53,201,130,.18)" : "rgba(239,68,68,.18)";
    roundRect(g, px0, py0, pw, 72, 36);
    g.fill();
    g.fillStyle = up ? green : red;
    g.textAlign = "center";
    g.fillText(pill, px0 + pw / 2, py0 + 51);
    y += fmt === "story" ? 170 : 120;
    g.textAlign = "center";
    if (v.rText) {
      g.fillStyle = Number(v.r) > 0 ? green : Number(v.r) < 0 ? red : ink;
      g.font = font(900, fmt === "story" ? 170 : 140);
      g.fillText(v.rText, W / 2, y);
    } else if (v.crv) {
      g.fillStyle = ink;
      g.font = font(900, fmt === "story" ? 150 : 120);
      g.fillText("1 : " + v.crv, W / 2, y);
    }
    y += fmt === "story" ? 70 : 56;
    g.fillStyle = mute;
    g.font = font(600, 36);
    var sub = [];
    if (v.crv && v.rText) sub.push(t("crv", null, lg) + " 1 : " + v.crv);
    else if (v.crv) sub.push(t("crv", null, lg));
    if (v.money) sub.push(v.money);
    g.fillText(sub.join("  \xB7  "), W / 2, y);
    var chH = fmt === "story" ? 700 : 300, chY = y + (fmt === "story" ? 70 : 40);
    drawMini(g, pad, chY, W - 2 * pad, chH, o.candles || [], v);
    var ly = chY + chH + (fmt === "story" ? 90 : 70);
    var cells = [["entry", v.entry, ink], ["stop", v.stop, red], ["target", v.tp, green]];
    if (v.closed) cells.push(["exit", v.exit, ink]);
    cells = cells.filter(function(c) {
      return c[1] != null;
    });
    if (cells.length) {
      var cw = (W - 2 * pad) / cells.length;
      cells.forEach(function(c, k) {
        var cx = pad + cw * k + cw / 2;
        g.textAlign = "center";
        g.fillStyle = mute;
        g.font = font(600, 30);
        g.fillText(t(c[0], null, lg), cx, ly);
        g.fillStyle = c[2];
        g.font = font(700, cells.length > 3 ? 36 : 42);
        g.fillText(c[1], cx, ly + 54);
      });
    }
    g.textAlign = "center";
    g.fillStyle = "#FCD34D";
    g.font = font(700, 34);
    g.fillText(t(v.kind === "calc" ? "calc" : v.kind === "replay" ? "replay" : v.kind === "journal" ? "journal" : "paper", null, lg), W / 2, H - (fmt === "story" ? 170 : 110));
    g.fillStyle = mute;
    g.font = font(600, 32);
    g.fillText(SITE, W / 2, H - (fmt === "story" ? 110 : 60));
    return cv;
  }
  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }
  function drawMini(g, x, y, w, h, candles, v) {
    g.fillStyle = "rgba(255,255,255,.03)";
    roundRect(g, x, y, w, h, 28);
    g.fill();
    var cs = (candles || []).filter(function(c) {
      return c && isFinite(c.h) && isFinite(c.l);
    }).slice(-60);
    var lv = [v.entry, v.stop, v.tp, v.exit].map(num).filter(function(n) {
      return n != null;
    });
    var hi = -Infinity, lo = Infinity;
    cs.forEach(function(c) {
      hi = Math.max(hi, c.h);
      lo = Math.min(lo, c.l);
    });
    lv.forEach(function(n) {
      hi = Math.max(hi, n);
      lo = Math.min(lo, n);
    });
    var ip = 36;
    if (!(hi > lo)) {
      var up = v.side === "LONG";
      var mid = y + h / 2, rr = Math.min(3, Number(v.crv) || 2), unit = (h / 2 - ip) / Math.max(1, rr);
      g.fillStyle = "rgba(53,201,130,.22)";
      g.fillRect(x + ip, up ? mid - rr * unit : mid, w - 2 * ip, rr * unit);
      g.fillStyle = "rgba(239,68,68,.22)";
      g.fillRect(x + ip, up ? mid : mid - unit, w - 2 * ip, unit);
      g.strokeStyle = "#E4E8E5";
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(x + ip, mid);
      g.lineTo(x + w - ip, mid);
      g.stroke();
      return;
    }
    var sy = function(p) {
      return y + ip + (hi - p) / (hi - lo) * (h - 2 * ip);
    };
    var levels = [[v.tp, "#35C982"], [v.stop, "#EF4444"], [v.entry, "#E4E8E5"]];
    levels.forEach(function(L) {
      var n = num(L[0]);
      if (n == null) return;
      g.strokeStyle = L[1];
      g.lineWidth = 3;
      g.setLineDash([14, 10]);
      g.beginPath();
      g.moveTo(x + ip, sy(n));
      g.lineTo(x + w - ip, sy(n));
      g.stroke();
      g.setLineDash([]);
    });
    if (cs.length) {
      var bw = (w - 2 * ip) / cs.length;
      cs.forEach(function(c, k) {
        var cx = x + ip + bw * (k + 0.5), upc = c.c >= c.o;
        g.strokeStyle = g.fillStyle = upc ? "#35C982" : "#EF4444";
        g.lineWidth = Math.max(2, bw * 0.12);
        g.beginPath();
        g.moveTo(cx, sy(c.h));
        g.lineTo(cx, sy(c.l));
        g.stroke();
        var t0 = sy(Math.max(c.o, c.c)), t1 = sy(Math.min(c.o, c.c));
        g.fillRect(cx - bw * 0.32, t0, bw * 0.64, Math.max(3, t1 - t0));
      });
    } else {
      var en = num(v.entry), ex = num(v.exit);
      if (en != null && ex != null) {
        g.strokeStyle = Number(v.r) >= 0 ? "#35C982" : "#EF4444";
        g.lineWidth = 8;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(x + w * 0.2, sy(en));
        g.lineTo(x + w * 0.8, sy(ex));
        g.stroke();
      }
    }
  }
  function toBlob(cv) {
    return new Promise(function(res) {
      if (cv.toBlob) cv.toBlob(function(b) {
        res(b);
      }, "image/png");
      else {
        var d = cv.toDataURL("image/png"), bin = atob(d.split(",")[1]), a = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
        res(new Blob([a], { type: "image/png" }));
      }
    });
  }
  function fileName(v, fmt) {
    return ("lotwise-" + (v.market || "trade") + "-" + v.side + "-" + fmt).toLowerCase().replace(/[^a-z0-9-]+/g, "-") + ".png";
  }
  function download(blob, name) {
    var u = URL.createObjectURL(blob), a = root.document.createElement("a");
    a.href = u;
    a.download = name;
    root.document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() {
      URL.revokeObjectURL(u);
    }, 4e3);
  }
  var dlg = null, cur = null;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function css() {
    if (root.document.getElementById("lwCardCss")) return;
    var st = root.document.createElement("style");
    st.id = "lwCardCss";
    st.textContent = ".lw-card-dlg{border:1px solid var(--line,#2a332e);border-radius:14px;background:var(--panel,#151b18);color:var(--ink,#E4E8E5);padding:16px;max-width:min(560px,96vw);width:100%}.lw-card-dlg::backdrop{background:rgba(0,0,0,.6)}.lw-card-dlg h2{margin:0 0 10px;font-size:18px}.lw-card-row{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:8px 0}.lw-card-row label{display:inline-flex;gap:8px;align-items:center;min-height:44px}.lw-card-prev{display:block;margin:8px auto;max-width:100%;max-height:52vh;border-radius:10px;border:1px solid var(--line,#2a332e)}.lw-card-dlg .btn{min-height:44px}.lw-card-note{font-size:12.5px;color:var(--mute,#94A3B8);margin:6px 0 0}.lw-card-msg{min-height:1.2em;font-size:13px}";
    root.document.head.appendChild(st);
  }
  function open(input, opts) {
    var doc = root.document;
    css();
    cur = { input, opts: opts || {}, format: "story", hide: false, money: false };
    if (!dlg) {
      dlg = doc.createElement("dialog");
      dlg.className = "lw-card-dlg";
      dlg.id = "lwCardDlg";
      doc.body.appendChild(dlg);
    }
    var ccy = esc(String(input.ccy || "USDT"));
    dlg.innerHTML = "<h2>" + esc(t("title")) + '</h2><div class="lw-card-row" role="radiogroup"><label><input type="radio" name="lwcf" value="story" checked> ' + esc(t("story")) + '</label><label><input type="radio" name="lwcf" value="square"> ' + esc(t("square")) + '</label></div><div class="lw-card-row"><label><input type="checkbox" id="lwCardHide"> ' + esc(t("hide")) + "</label>" + (input.pnl != null && input.pnl !== "" ? '<label><input type="checkbox" id="lwCardMoney"> ' + esc(t("money", { ccy })) + "</label>" : "") + '</div><canvas class="lw-card-prev" id="lwCardCv" aria-label="' + esc(t("title")) + '"></canvas><div class="lw-card-row"><button type="button" class="btn primary" id="lwCardShare">' + esc(t("shareBtn")) + '</button><button type="button" class="btn" id="lwCardDl">' + esc(t("dl")) + '</button><button type="button" class="btn" id="lwCardClose">' + esc(t("close")) + '</button></div><p class="lw-card-msg" id="lwCardMsg" aria-live="polite"></p><p class="lw-card-note">' + esc(t("note")) + "</p>";
    var redraw = function() {
      cur.values = values(input, { hidePrices: cur.hide, showMoney: cur.money });
      draw(doc.getElementById("lwCardCv"), cur.values, { format: cur.format, candles: cur.hide ? [] : opts && opts.candles || [] });
      dlg.setAttribute("data-format", cur.format);
    };
    dlg.querySelectorAll('input[name="lwcf"]').forEach(function(r) {
      r.addEventListener("change", function() {
        cur.format = r.value;
        redraw();
      });
    });
    doc.getElementById("lwCardHide").addEventListener("change", function(e) {
      cur.hide = e.target.checked;
      redraw();
    });
    var m = doc.getElementById("lwCardMoney");
    if (m) m.addEventListener("change", function(e) {
      cur.money = e.target.checked;
      redraw();
    });
    doc.getElementById("lwCardClose").onclick = function() {
      dlg.close();
    };
    doc.getElementById("lwCardDl").onclick = function() {
      save(false);
    };
    doc.getElementById("lwCardShare").onclick = function() {
      save(true);
    };
    redraw();
    if (dlg.showModal) dlg.showModal();
    else dlg.setAttribute("open", "");
    return dlg;
  }
  function save(share) {
    var cv = root.document.getElementById("lwCardCv"), msg = root.document.getElementById("lwCardMsg");
    return toBlob(cv).then(function(blob) {
      var name = fileName(cur.values, cur.format);
      root.LotwiseCard._lastBlob = blob;
      try {
        root.LotwiseStats && root.LotwiseStats.event("card-shared");
      } catch (e) {
      }
      var nav = root.navigator, file = null;
      try {
        file = new File([blob], name, { type: "image/png" });
      } catch (e) {
        file = null;
      }
      if (share && file && nav.canShare && nav.canShare({ files: [file] }) && nav.share) {
        return nav.share({ files: [file], title: "Lotwise", text: SITE }).then(function() {
          msg.textContent = t("shared");
        }, function() {
        });
      }
      download(blob, name);
      msg.textContent = share ? t("noshare") : t("shared");
    });
  }
  function button(onClick, extraClass) {
    var b = root.document.createElement("button");
    b.type = "button";
    b.className = "btn lw-card-btn" + (extraClass ? " " + extraClass : "");
    b.textContent = t("share");
    b.addEventListener("click", onClick);
    return b;
  }
  var api = {
    values,
    crv,
    priceR,
    fmtR,
    draw,
    open,
    button,
    t,
    TX,
    SIZES,
    current: function() {
      return cur ? JSON.parse(JSON.stringify(cur.values)) : null;
    }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseCard = api;
})(typeof window !== "undefined" ? window : globalThis);
