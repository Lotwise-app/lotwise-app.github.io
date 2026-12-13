/**
 * Lotwise trade card (v3.8.0): "Share as image" – a PNG drawn locally in the browser (9:16 for TikTok/Stories, 1:1).
 * Market, Long/Short, entry / stop / target, CRV (risk-reward), result in R (money only if the user asks),
 * a mini chart, a small Lotwise logo, the site address and "Paper trading – no real money".
 * No personal data (no name, no account size, no notes). Nothing is uploaded: the image goes to the phone's share
 * sheet (Web Share API) or is downloaded.
 */
(function (root) {
  "use strict";
  var ENG = root.positionSize ? { D: root.D, riskReward: root.riskReward } : null;
  if (!ENG && typeof require === "function") { try { ENG = require("./engine.js"); } catch (e) { ENG = null; } }
  function Dx(x) { return ENG && ENG.D ? ENG.D(String(x)) : null; }

  var SITE = "https://lotwise-app.github.io".slice(8); // build rewrites the origin (config/site.json)
  var TX = {
    en: { share: "Share as image", title: "Trade card", story: "9:16 (Stories)", square: "1:1", hide: "Hide prices", money: "Also show result in {ccy}", shareBtn: "Share", dl: "Download PNG", close: "Close", planned: "planned", result: "Result", crv: "CRV", entry: "Entry", stop: "Stop", target: "Target", exit: "Exit", paper: "Paper trading – no real money", replay: "Replay practice – no real money", calc: "Plan from the calculator – no trade", journal: "Journal – own notes", note: "The image is made in your browser. Nothing is uploaded. No name, no account size.", shared: "Card ready.", noshare: "Sharing is not available here – the PNG was downloaded.", open: "open" },
    de: { share: "Als Bild teilen", title: "Trade-Karte", story: "9:16 (Stories)", square: "1:1", hide: "Preise ausblenden", money: "Ergebnis auch in {ccy} zeigen", shareBtn: "Teilen", dl: "PNG herunterladen", close: "Schließen", planned: "geplant", result: "Ergebnis", crv: "CRV", entry: "Einstieg", stop: "Stop", target: "Ziel", exit: "Ausstieg", paper: "Paper Trading – kein echtes Geld", replay: "Replay-Übung – kein echtes Geld", calc: "Plan aus dem Rechner – kein Trade", journal: "Journal – eigene Notizen", note: "Das Bild entsteht in deinem Browser. Nichts wird hochgeladen. Kein Name, keine Kontogröße.", shared: "Karte erstellt.", noshare: "Teilen geht hier nicht – das PNG wurde heruntergeladen.", open: "offen" },
    tr: { share: "Resim olarak paylaş", title: "İşlem kartı", story: "9:16 (Hikâye)", square: "1:1", hide: "Fiyatları gizle", money: "Sonucu {ccy} olarak da göster", shareBtn: "Paylaş", dl: "PNG indir", close: "Kapat", planned: "planlandı", result: "Sonuç", crv: "R/K", entry: "Giriş", stop: "Stop", target: "Hedef", exit: "Çıkış", paper: "Kâğıt işlem – gerçek para yok", replay: "Replay alıştırması – gerçek para yok", calc: "Hesaplayıcıdan plan – işlem değil", journal: "Günlük – kendi notların", note: "Resim tarayıcında oluşturulur. Hiçbir şey yüklenmez. İsim yok, hesap büyüklüğü yok.", shared: "Kart hazır.", noshare: "Burada paylaşım yok – PNG indirildi.", open: "açık" },
    ar: { share: "مشاركة كصورة", title: "بطاقة الصفقة", story: "9:16 (قصص)", square: "1:1", hide: "إخفاء الأسعار", money: "عرض النتيجة أيضًا بـ {ccy}", shareBtn: "مشاركة", dl: "تنزيل PNG", close: "إغلاق", planned: "مخطّطة", result: "النتيجة", crv: "CRV", entry: "الدخول", stop: "الوقف", target: "الهدف", exit: "الخروج", paper: "تداول تجريبي – بلا أموال حقيقية", replay: "تمرين Replay – بلا أموال حقيقية", calc: "خطة من الحاسبة – ليست صفقة", journal: "اليومية – ملاحظاتك", note: "تُنشأ الصورة في متصفحك. لا يُرفع شيء. لا اسم ولا حجم حساب.", shared: "البطاقة جاهزة.", noshare: "المشاركة غير متاحة هنا – تم تنزيل PNG.", open: "مفتوحة" },
    es: { share: "Compartir como imagen", title: "Tarjeta de operación", story: "9:16 (Stories)", square: "1:1", hide: "Ocultar precios", money: "Mostrar también el resultado en {ccy}", shareBtn: "Compartir", dl: "Descargar PNG", close: "Cerrar", planned: "planificada", result: "Resultado", crv: "CRV", entry: "Entrada", stop: "Stop", target: "Objetivo", exit: "Salida", paper: "Paper trading – sin dinero real", replay: "Práctica replay – sin dinero real", calc: "Plan de la calculadora – no es una operación", journal: "Diario – notas propias", note: "La imagen se crea en tu navegador. No se sube nada. Sin nombre ni tamaño de cuenta.", shared: "Tarjeta lista.", noshare: "Aquí no se puede compartir: se descargó el PNG.", open: "abierta" },
    ru: { share: "Поделиться картинкой", title: "Карточка сделки", story: "9:16 (Stories)", square: "1:1", hide: "Скрыть цены", money: "Показать результат также в {ccy}", shareBtn: "Поделиться", dl: "Скачать PNG", close: "Закрыть", planned: "план", result: "Результат", crv: "CRV", entry: "Вход", stop: "Стоп", target: "Цель", exit: "Выход", paper: "Бумажная торговля – без реальных денег", replay: "Тренировка replay – без реальных денег", calc: "План из калькулятора – не сделка", journal: "Журнал – свои заметки", note: "Картинка создаётся в браузере. Ничего не загружается. Без имени и размера счёта.", shared: "Карточка готова.", noshare: "Здесь нельзя поделиться – PNG скачан.", open: "открыта" },
    pt: { share: "Compartilhar como imagem", title: "Cartão da operação", story: "9:16 (Stories)", square: "1:1", hide: "Ocultar preços", money: "Mostrar o resultado também em {ccy}", shareBtn: "Compartilhar", dl: "Baixar PNG", close: "Fechar", planned: "planejada", result: "Resultado", crv: "CRV", entry: "Entrada", stop: "Stop", target: "Alvo", exit: "Saída", paper: "Paper trading – sem dinheiro real", replay: "Prática de replay – sem dinheiro real", calc: "Plano da calculadora – não é uma operação", journal: "Diário – notas próprias", note: "A imagem é criada no seu navegador. Nada é enviado. Sem nome, sem tamanho de conta.", shared: "Cartão pronto.", noshare: "Compartilhar não está disponível aqui – o PNG foi baixado.", open: "aberta" }
  };
  function lang() {
    var l = (root.document ? (root.document.documentElement.getAttribute("lang") || "en") : "en").toLowerCase().slice(0, 2);
    return TX[l] ? l : "en";
  }
  function t(k, v, lg) {
    var s = (TX[lg || lang()] || TX.en)[k] || TX.en[k] || k;
    return String(s).replace(/\{(\w+)\}/g, function (_, n) { return v && v[n] != null ? v[n] : ""; });
  }

  function num(x) { var n = Number(String(x == null ? "" : x).replace(",", ".")); return isFinite(n) ? n : null; }
  function str(x) { return x == null ? "" : String(x).replace(",", ".").trim(); }

  /** CRV (gross reward ÷ risk) – the engine's riskReward, like the calculator and the journal. 2 decimals. */
  function crv(side, entry, stop, tp) {
    if (!str(entry) || !str(stop) || !str(tp)) return null;
    try {
      if (ENG && ENG.riskReward) return ENG.riskReward({ side: side, entry: str(entry), stop: str(stop), takeProfit: str(tp) }).grossRR.toFixed(2);
    } catch (e) { return null; }
    var e = num(entry), s = num(stop), p = num(tp);
    if (e == null || s == null || p == null || e === s) return null;
    return (Math.abs(p - e) / Math.abs(e - s)).toFixed(2);
  }
  /** Price-based result in R: Long (exit − entry) ÷ (entry − stop), Short (entry − exit) ÷ (stop − entry). */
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
  function fmtR(r) { if (r == null || r === "") return null; var n = Number(r); return (n > 0 ? "+" : n < 0 ? "−" : "") + Math.abs(n).toFixed(2) + " R"; }

  /**
   * Values shown on the card. input: { market, exchange, side, entry, stop, tp, exit, r, pnl, ccy, kind, candles, dec }
   * r = result in R if the source already knows it (paper trades: net R incl. fees; journal: resultR).
   * Returns only what the card shows – never names, notes or account size.
   */
  function values(input, opts) {
    var o = opts || {}, i = input || {};
    var side = String(i.side || "").toUpperCase() === "SHORT" ? "SHORT" : "LONG";
    var dec = i.dec != null ? Math.max(0, Math.min(8, i.dec | 0)) : null;
    var px = function (x) { if (!str(x)) return null; if (dec == null) return str(x); var n = num(x); return n == null ? null : n.toFixed(dec); };
    var r = i.r != null && i.r !== "" && isFinite(Number(i.r)) ? Number(i.r).toFixed(2) : priceR(side, i.entry, i.stop, i.exit);
    var closed = str(i.exit) !== "";
    var v = {
      market: String(i.market || "").slice(0, 24).replace(/[^\w/ .:+-]/g, ""), exchange: String(i.exchange || "").slice(0, 20).replace(/[^\w .-]/g, ""),
      side: side, kind: i.kind || "paper", closed: closed,
      entry: o.hidePrices ? null : px(i.entry), stop: o.hidePrices ? null : px(i.stop), tp: o.hidePrices ? null : px(i.tp), exit: o.hidePrices ? null : px(i.exit),
      crv: crv(side, i.entry, i.stop, i.tp), r: closed ? r : null, rText: closed ? fmtR(r) : null,
      money: o.showMoney && !o.hidePrices && closed && str(i.pnl) ? (Number(i.pnl) > 0 ? "+" : "") + Number(i.pnl).toFixed(2) + " " + String(i.ccy || "USDT").slice(0, 6) : null
    };
    return v;
  }

  var SIZES = { story: { w: 1080, h: 1920 }, square: { w: 1080, h: 1080 } };

  /** Draw the card on a canvas (2D context). candles: [{o,h,l,c}] for the mini chart (optional). */
  function draw(cv, v, opts) {
    var o = opts || {}, fmt = SIZES[o.format] ? o.format : "story", S = SIZES[fmt], lg = o.lang || lang();
    cv.width = S.w; cv.height = S.h;
    var g = cv.getContext("2d"), W = S.w, H = S.h, rtl = lg === "ar";
    var up = v.side === "LONG", green = "#35C982", red = "#EF4444", ink = "#E4E8E5", mute = "#9AA59F";
    var grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, "#101412"); grd.addColorStop(1, "#0B1310");
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    var pad = 72, y = fmt === "story" ? 150 : 84;
    var font = function (w, size) { return w + " " + size + 'px "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'; };
    g.textBaseline = "alphabetic";
    // logo
    g.strokeStyle = green; g.lineWidth = 7; g.lineCap = "round"; g.lineJoin = "round";
    g.beginPath(); g.moveTo(pad, y + 6); g.lineTo(pad + 22, y - 22); g.lineTo(pad + 38, y - 6); g.lineTo(pad + 70, y - 46); g.stroke();
    g.fillStyle = ink; g.font = font(700, 44); g.textAlign = "left"; g.fillText("Lotwise", pad + 92, y);
    g.fillStyle = mute; g.font = font(500, 30); g.textAlign = "right";
    g.fillText(t(v.kind === "calc" ? "planned" : v.closed ? "result" : "open", null, lg), W - pad, y);
    // market + side
    y += fmt === "story" ? 150 : 110;
    g.textAlign = rtl ? "right" : "left";
    var X = rtl ? W - pad : pad;
    g.fillStyle = ink; g.font = font(800, fmt === "story" ? 84 : 72); g.fillText(v.market || "—", X, y);
    y += fmt === "story" ? 66 : 56;
    g.font = font(600, 34); g.fillStyle = mute; g.fillText(v.exchange || "", X, y);
    // side pill
    var pill = v.side, pw = g.measureText(pill).width + 56;
    g.font = font(800, 40);
    pw = g.measureText(pill).width + 56;
    var px0 = rtl ? pad : W - pad - pw, py0 = y - 120 - (fmt === "story" ? 20 : 10);
    g.fillStyle = up ? "rgba(53,201,130,.18)" : "rgba(239,68,68,.18)"; roundRect(g, px0, py0, pw, 72, 36); g.fill();
    g.fillStyle = up ? green : red; g.textAlign = "center"; g.fillText(pill, px0 + pw / 2, py0 + 51);
    // big result
    y += fmt === "story" ? 170 : 120;
    g.textAlign = "center";
    if (v.rText) {
      g.fillStyle = Number(v.r) > 0 ? green : Number(v.r) < 0 ? red : ink;
      g.font = font(900, fmt === "story" ? 170 : 140); g.fillText(v.rText, W / 2, y);
    } else if (v.crv) {
      g.fillStyle = ink; g.font = font(900, fmt === "story" ? 150 : 120); g.fillText("1 : " + v.crv, W / 2, y);
    }
    y += fmt === "story" ? 70 : 56;
    g.fillStyle = mute; g.font = font(600, 36);
    var sub = [];
    if (v.crv && v.rText) sub.push(t("crv", null, lg) + " 1 : " + v.crv);
    else if (v.crv) sub.push(t("crv", null, lg));
    if (v.money) sub.push(v.money);
    g.fillText(sub.join("  ·  "), W / 2, y);
    // mini chart
    var chH = fmt === "story" ? 560 : 300, chY = y + (fmt === "story" ? 70 : 40);
    drawMini(g, pad, chY, W - 2 * pad, chH, o.candles || [], v);
    // levels
    var ly = chY + chH + (fmt === "story" ? 90 : 70);
    var cells = [["entry", v.entry, ink], ["stop", v.stop, red], ["target", v.tp, green]];
    if (v.closed) cells.push(["exit", v.exit, ink]);
    cells = cells.filter(function (c) { return c[1] != null; });
    if (cells.length) {
      var cw = (W - 2 * pad) / cells.length;
      cells.forEach(function (c, k) {
        var cx = pad + cw * k + cw / 2;
        g.textAlign = "center"; g.fillStyle = mute; g.font = font(600, 30); g.fillText(t(c[0], null, lg), cx, ly);
        g.fillStyle = c[2]; g.font = font(700, cells.length > 3 ? 36 : 42); g.fillText(c[1], cx, ly + 54);
      });
    }
    // footer
    g.textAlign = "center";
    g.fillStyle = "#FCD34D"; g.font = font(700, 34);
    g.fillText(t(v.kind === "calc" ? "calc" : v.kind === "replay" ? "replay" : v.kind === "journal" ? "journal" : "paper", null, lg), W / 2, H - (fmt === "story" ? 170 : 110));
    g.fillStyle = mute; g.font = font(600, 32); g.fillText(SITE, W / 2, H - (fmt === "story" ? 110 : 60));
    return cv;
  }
  function roundRect(g, x, y, w, h, r) {
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  /** Candles if given, otherwise a simple drawing of the planned levels (no invented prices). */
  function drawMini(g, x, y, w, h, candles, v) {
    g.fillStyle = "rgba(255,255,255,.03)"; roundRect(g, x, y, w, h, 28); g.fill();
    var cs = (candles || []).filter(function (c) { return c && isFinite(c.h) && isFinite(c.l); }).slice(-60);
    var lv = [v.entry, v.stop, v.tp, v.exit].map(num).filter(function (n) { return n != null; });
    var hi = -Infinity, lo = Infinity;
    cs.forEach(function (c) { hi = Math.max(hi, c.h); lo = Math.min(lo, c.l); });
    lv.forEach(function (n) { hi = Math.max(hi, n); lo = Math.min(lo, n); });
    var ip = 36;
    if (!(hi > lo)) {
      // no prices (hidden): schematic bars in R
      var up = v.side === "LONG";
      var mid = y + h / 2, rr = Math.min(3, Number(v.crv) || 2), unit = (h / 2 - ip) / Math.max(1, rr);
      g.fillStyle = "rgba(53,201,130,.22)"; g.fillRect(x + ip, up ? mid - rr * unit : mid, w - 2 * ip, rr * unit);
      g.fillStyle = "rgba(239,68,68,.22)"; g.fillRect(x + ip, up ? mid : mid - unit, w - 2 * ip, unit);
      g.strokeStyle = "#E4E8E5"; g.lineWidth = 3; g.beginPath(); g.moveTo(x + ip, mid); g.lineTo(x + w - ip, mid); g.stroke();
      return;
    }
    var sy = function (p) { return y + ip + (hi - p) / (hi - lo) * (h - 2 * ip); };
    var levels = [[v.tp, "#35C982"], [v.stop, "#EF4444"], [v.entry, "#E4E8E5"]];
    levels.forEach(function (L) {
      var n = num(L[0]); if (n == null) return;
      g.strokeStyle = L[1]; g.lineWidth = 3; g.setLineDash([14, 10]);
      g.beginPath(); g.moveTo(x + ip, sy(n)); g.lineTo(x + w - ip, sy(n)); g.stroke(); g.setLineDash([]);
    });
    if (cs.length) {
      var bw = (w - 2 * ip) / cs.length;
      cs.forEach(function (c, k) {
        var cx = x + ip + bw * (k + 0.5), upc = c.c >= c.o;
        g.strokeStyle = g.fillStyle = upc ? "#35C982" : "#EF4444"; g.lineWidth = Math.max(2, bw * 0.12);
        g.beginPath(); g.moveTo(cx, sy(c.h)); g.lineTo(cx, sy(c.l)); g.stroke();
        var t0 = sy(Math.max(c.o, c.c)), t1 = sy(Math.min(c.o, c.c));
        g.fillRect(cx - bw * 0.32, t0, bw * 0.64, Math.max(3, t1 - t0));
      });
    } else {
      var en = num(v.entry), ex = num(v.exit);
      if (en != null && ex != null) {
        g.strokeStyle = Number(v.r) >= 0 ? "#35C982" : "#EF4444"; g.lineWidth = 8; g.lineCap = "round";
        g.beginPath(); g.moveTo(x + w * 0.2, sy(en)); g.lineTo(x + w * 0.8, sy(ex)); g.stroke();
      }
    }
  }

  function toBlob(cv) {
    return new Promise(function (res) {
      if (cv.toBlob) cv.toBlob(function (b) { res(b); }, "image/png");
      else { var d = cv.toDataURL("image/png"), bin = atob(d.split(",")[1]), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); res(new Blob([a], { type: "image/png" })); }
    });
  }
  function fileName(v, fmt) { return ("lotwise-" + (v.market || "trade") + "-" + v.side + "-" + fmt).toLowerCase().replace(/[^a-z0-9-]+/g, "-") + ".png"; }
  function download(blob, name) {
    var u = URL.createObjectURL(blob), a = root.document.createElement("a");
    a.href = u; a.download = name; root.document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
  }

  /* ---------- dialog ---------- */
  var dlg = null, cur = null;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function css() {
    if (root.document.getElementById("lwCardCss")) return;
    var st = root.document.createElement("style"); st.id = "lwCardCss";
    st.textContent = ".lw-card-dlg{border:1px solid var(--line,#2a332e);border-radius:14px;background:var(--panel,#151b18);color:var(--ink,#E4E8E5);padding:16px;max-width:min(560px,96vw);width:100%}" +
      ".lw-card-dlg::backdrop{background:rgba(0,0,0,.6)}.lw-card-dlg h2{margin:0 0 10px;font-size:18px}" +
      ".lw-card-row{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:8px 0}.lw-card-row label{display:inline-flex;gap:8px;align-items:center;min-height:44px}" +
      ".lw-card-prev{display:block;margin:8px auto;max-width:100%;max-height:52vh;border-radius:10px;border:1px solid var(--line,#2a332e)}" +
      ".lw-card-dlg .btn{min-height:44px}.lw-card-note{font-size:12.5px;color:var(--mute,#94A3B8);margin:6px 0 0}.lw-card-msg{min-height:1.2em;font-size:13px}";
    root.document.head.appendChild(st);
  }
  function open(input, opts) {
    var doc = root.document; css();
    cur = { input: input, opts: opts || {}, format: "story", hide: false, money: false };
    if (!dlg) {
      dlg = doc.createElement("dialog"); dlg.className = "lw-card-dlg"; dlg.id = "lwCardDlg";
      doc.body.appendChild(dlg);
    }
    var ccy = esc(String(input.ccy || "USDT"));
    dlg.innerHTML = '<h2>' + esc(t("title")) + '</h2>' +
      '<div class="lw-card-row" role="radiogroup"><label><input type="radio" name="lwcf" value="story" checked> ' + esc(t("story")) + '</label><label><input type="radio" name="lwcf" value="square"> ' + esc(t("square")) + "</label></div>" +
      '<div class="lw-card-row"><label><input type="checkbox" id="lwCardHide"> ' + esc(t("hide")) + "</label>" +
      (input.pnl != null && input.pnl !== "" ? '<label><input type="checkbox" id="lwCardMoney"> ' + esc(t("money", { ccy: ccy })) + "</label>" : "") + "</div>" +
      '<canvas class="lw-card-prev" id="lwCardCv" aria-label="' + esc(t("title")) + '"></canvas>' +
      '<div class="lw-card-row"><button type="button" class="btn primary" id="lwCardShare">' + esc(t("shareBtn")) + '</button><button type="button" class="btn" id="lwCardDl">' + esc(t("dl")) + '</button><button type="button" class="btn" id="lwCardClose">' + esc(t("close")) + "</button></div>" +
      '<p class="lw-card-msg" id="lwCardMsg" aria-live="polite"></p><p class="lw-card-note">' + esc(t("note")) + "</p>";
    var redraw = function () {
      cur.values = values(input, { hidePrices: cur.hide, showMoney: cur.money });
      draw(doc.getElementById("lwCardCv"), cur.values, { format: cur.format, candles: cur.hide ? [] : (opts && opts.candles) || [] });
      dlg.setAttribute("data-format", cur.format);
    };
    dlg.querySelectorAll('input[name="lwcf"]').forEach(function (r) { r.addEventListener("change", function () { cur.format = r.value; redraw(); }); });
    doc.getElementById("lwCardHide").addEventListener("change", function (e) { cur.hide = e.target.checked; redraw(); });
    var m = doc.getElementById("lwCardMoney"); if (m) m.addEventListener("change", function (e) { cur.money = e.target.checked; redraw(); });
    doc.getElementById("lwCardClose").onclick = function () { dlg.close(); };
    doc.getElementById("lwCardDl").onclick = function () { save(false); };
    doc.getElementById("lwCardShare").onclick = function () { save(true); };
    redraw();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    return dlg;
  }
  function save(share) {
    var cv = root.document.getElementById("lwCardCv"), msg = root.document.getElementById("lwCardMsg");
    return toBlob(cv).then(function (blob) {
      var name = fileName(cur.values, cur.format);
      root.LotwiseCard._lastBlob = blob;
      try { root.LotwiseStats && root.LotwiseStats.event("card-shared"); } catch (e) {}
      var nav = root.navigator, file = null;
      try { file = new File([blob], name, { type: "image/png" }); } catch (e) { file = null; }
      if (share && file && nav.canShare && nav.canShare({ files: [file] }) && nav.share) {
        return nav.share({ files: [file], title: "Lotwise", text: SITE }).then(function () { msg.textContent = t("shared"); }, function () {});
      }
      download(blob, name);
      msg.textContent = share ? t("noshare") : t("shared");
    });
  }
  /** A small "Share as image" button. */
  function button(onClick, extraClass) {
    var b = root.document.createElement("button");
    b.type = "button"; b.className = "btn lw-card-btn" + (extraClass ? " " + extraClass : ""); b.textContent = t("share");
    b.addEventListener("click", onClick);
    return b;
  }

  var api = { values: values, crv: crv, priceR: priceR, fmtR: fmtR, draw: draw, open: open, button: button, t: t, TX: TX, SIZES: SIZES,
    current: function () { return cur ? JSON.parse(JSON.stringify(cur.values)) : null; } };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseCard = api;
})(typeof window !== "undefined" ? window : globalThis);
