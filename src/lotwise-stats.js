/**
 * Lotwise anonymous statistics (v3.8.0) – GoatCounter, cookieless.
 * Sends: the page path (no query string), where the visit came from (referrer host or ?ref=/utm_source),
 * screen width class, and a few anonymous events (calc, paper trade, replay, lesson, teacher task, card shared)
 * plus once a day a "return" category (new / within 7 days / within 30 days / older).
 * Never sends: an ID, a cookie, journal or trade data, names, amounts. The only thing kept on the device is the
 * date of the last use (lw_last_use) and the opt-out switch (lw_stats_optout).
 * Off when: no GoatCounter code is configured, the user opted out, the browser sends Do Not Track / Global Privacy
 * Control, the page runs locally, or on the /staging/ test copy.
 */
(function (root) {
  "use strict";
  var doc = root.document;
  var script = doc && doc.currentScript;
  var CODE = String((script && script.getAttribute("data-gc")) || root.LOTWISE_GC_CODE || "").trim();
  var MAX_EVENTS = 30;
  var sent = 0, onceSeen = {};

  function ls(k, v) {
    try {
      if (v === undefined) return root.localStorage.getItem(k);
      if (v === null) root.localStorage.removeItem(k); else root.localStorage.setItem(k, v);
    } catch (e) {}
    return null;
  }
  function optedOut() { return ls("lw_stats_optout") === "1"; }
  function dnt() {
    var n = root.navigator || {};
    return n.globalPrivacyControl === true || n.doNotTrack === "1" || root.doNotTrack === "1";
  }
  function localHost() {
    var h = (root.location && root.location.hostname) || "";
    return !h || h === "localhost" || /^127\./.test(h) || /^\[?::1\]?$/.test(h) || /\.local$/.test(h);
  }
  function staging() { return /^\/staging(\/|$)/.test((root.location && root.location.pathname) || ""); }
  /** why statistics are off ("" = on). */
  function reason() {
    if (!/^[a-z0-9-]{2,50}$/.test(CODE)) return "nocode";
    if (optedOut()) return "optout";
    if (dnt()) return "dnt";
    if (staging()) return "staging";
    if (localHost() && !root.LOTWISE_STATS_TEST) return "local";
    return "";
  }

  /** Referrer → short source name; only the host, never the full URL. */
  function source(ref, search) {
    var q = /[?&](?:ref|utm_source)=([a-z0-9._-]{1,40})/i.exec(search || "");
    if (q) return q[1].toLowerCase();
    if (!ref) return "";
    var h = "";
    try { h = new URL(ref).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
    if (!h || h === (root.location && root.location.hostname)) return "";
    if (/(^|\.)tiktok\.com$/.test(h)) return "tiktok";
    if (/(^|\.)google\./.test(h)) return "google";
    if (/(^|\.)bing\.com$/.test(h)) return "bing";
    if (/(^|\.)duckduckgo\.com$/.test(h)) return "duckduckgo";
    if (/(^|\.)(instagram|facebook)\.com$|^l\.instagram\.com$|^lm\.facebook\.com$/.test(h)) return "instagram-facebook";
    if (/(^|\.)(youtube\.com|youtu\.be)$/.test(h)) return "youtube";
    if (/(^|\.)(t\.co|twitter\.com|x\.com)$/.test(h)) return "x";
    if (/(^|\.)reddit\.com$/.test(h)) return "reddit";
    if (/(^|\.)discord(app)?\.com$/.test(h)) return "discord";
    if (/(^|\.)(telegram\.org|t\.me)$/.test(h)) return "telegram";
    if (/(^|\.)whatsapp\.com$/.test(h)) return "whatsapp";
    return h;
  }

  /** Path without query and hash; /staging/ never counts. */
  function cleanPath(p) { return String(p || "/").split("?")[0].split("#")[0] || "/"; }

  /** Return category from the stored last-use date (YYYY-MM-DD). today: Date. */
  function returnCategory(last, today) {
    if (!last || !/^\d{4}-\d{2}-\d{2}$/.test(last)) return "new";
    var d0 = Date.UTC(+last.slice(0, 4), +last.slice(5, 7) - 1, +last.slice(8, 10));
    var t = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    var days = Math.round((t - d0) / 864e5);
    if (days <= 0) return "today";
    if (days <= 7) return "7d";
    if (days <= 30) return "30d";
    return "older";
  }
  function ymd(d) { var p = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }

  function url(params) {
    var q = [];
    for (var k in params) if (params[k] !== undefined && params[k] !== "") q.push(k + "=" + encodeURIComponent(params[k]));
    q.push("rnd=" + Math.random().toString(36).slice(2, 8));
    return "https://" + CODE + ".goatcounter.com/count?" + q.join("&");
  }
  function send(params) {
    if (reason() || sent >= MAX_EVENTS) return false;
    sent += 1;
    var u = url(params);
    root.LotwiseStats._last = u;
    try {
      if (root.navigator && root.navigator.sendBeacon && root.navigator.sendBeacon(u)) return true;
    } catch (e) {}
    try { var img = new root.Image(); img.src = u; } catch (e) {}
    return true;
  }
  function screenClass() {
    var w = (root.screen && root.screen.width) || 0;
    return w ? String(w < 600 ? 360 : w < 1000 ? 800 : 1280) : "";
  }

  var EVENTS = { calc: 1, "paper-open": 1, "replay-start": 1, "lesson-done": 1, "teacher-task": 1, "card-shared": 1 };
  /** Anonymous event. once: count at most once per page view (e.g. the calculator recomputes on every key). */
  function event(name, once) {
    if (!EVENTS[name]) return false;
    if (once) { if (onceSeen[name]) return false; onceSeen[name] = 1; }
    return send({ p: "event-" + name, t: name, e: "true" });
  }

  function pageview() {
    var r = reason();
    // the last-use date is kept even when statistics are off, but nothing is sent then
    var now = new Date(), last = ls("lw_last_use"), cat = returnCategory(last, now);
    if (last !== ymd(now)) ls("lw_last_use", ymd(now));
    if (r) return false;
    send({ p: cleanPath(root.location.pathname), t: doc.title ? doc.title.slice(0, 120) : "", r: source(doc.referrer, root.location.search), s: screenClass() });
    if (cat !== "today") send({ p: "visit-" + cat, t: "visit " + cat, e: "true" });
    return true;
  }

  function setOptOut(on) { ls("lw_stats_optout", on ? "1" : null); }

  /* ---------- opt-out switch on "Your data" (/storage/) + status line on the privacy page ---------- */
  var UI = {
    en: { h: "Anonymous statistics", p: "Lotwise counts page views and a few actions (for example “calculation done”) with GoatCounter – without cookies, without an ID and without your trades. This helps to see if the site is useful.", box: "Allow anonymous statistics on this device", on: "Status: on – anonymous counts are sent.", nocode: "Status: statistics are not switched on for this site.", optout: "Status: off on this device (you switched it off).", dnt: "Status: off – your browser asks sites not to track (Do Not Track / GPC).", staging: "Status: off on the test copy.", local: "Status: off when the site runs locally.", more: "Details in the privacy notice" },
    de: { h: "Anonyme Statistik", p: "Lotwise zählt Seitenaufrufe und ein paar Aktionen (zum Beispiel „Rechnung ausgeführt“) mit GoatCounter – ohne Cookies, ohne ID und ohne deine Trades. So sehen wir, ob die Seite hilft.", box: "Anonyme Statistik auf diesem Gerät erlauben", on: "Status: an – anonyme Zählungen werden gesendet.", nocode: "Status: Die Statistik ist für diese Seite nicht eingeschaltet.", optout: "Status: auf diesem Gerät aus (von dir abgeschaltet).", dnt: "Status: aus – dein Browser bittet Seiten, nicht zu tracken (Do Not Track / GPC).", staging: "Status: aus auf der Testseite.", local: "Status: aus, wenn die Seite lokal läuft.", more: "Details in der Datenschutzerklärung" },
    tr: { h: "Anonim istatistik", p: "Lotwise sayfa görüntülemelerini ve birkaç işlemi (örneğin “hesaplama yapıldı”) GoatCounter ile sayar – çerez yok, kimlik yok, işlemlerin yok. Böylece sitenin işe yarayıp yaramadığını görürüz.", box: "Bu cihazda anonim istatistiğe izin ver", on: "Durum: açık – anonim sayımlar gönderiliyor.", nocode: "Durum: istatistik bu site için açılmadı.", optout: "Durum: bu cihazda kapalı (sen kapattın).", dnt: "Durum: kapalı – tarayıcın izlenmemeyi istiyor (Do Not Track / GPC).", staging: "Durum: test kopyasında kapalı.", local: "Durum: site yerelde çalışırken kapalı.", more: "Ayrıntılar gizlilik bildiriminde" },
    ar: { h: "إحصاءات مجهولة", p: "يحصي Lotwise مشاهدات الصفحات وبعض الإجراءات (مثل «تم الحساب») عبر GoatCounter – دون ملفات تعريف ارتباط ودون معرّف ودون صفقاتك. هكذا نرى إن كان الموقع مفيدًا.", box: "السماح بالإحصاءات المجهولة على هذا الجهاز", on: "الحالة: مفعّلة – تُرسل أعداد مجهولة.", nocode: "الحالة: الإحصاءات غير مفعّلة لهذا الموقع.", optout: "الحالة: متوقفة على هذا الجهاز (أوقفتها أنت).", dnt: "الحالة: متوقفة – متصفحك يطلب عدم التتبّع (Do Not Track / GPC).", staging: "الحالة: متوقفة في نسخة الاختبار.", local: "الحالة: متوقفة عند تشغيل الموقع محليًا.", more: "التفاصيل في إشعار الخصوصية" },
    es: { h: "Estadística anónima", p: "Lotwise cuenta visitas y algunas acciones (por ejemplo «cálculo hecho») con GoatCounter: sin cookies, sin ID y sin tus operaciones. Así vemos si el sitio es útil.", box: "Permitir estadística anónima en este dispositivo", on: "Estado: activa – se envían recuentos anónimos.", nocode: "Estado: la estadística no está activada en este sitio.", optout: "Estado: desactivada en este dispositivo (la apagaste tú).", dnt: "Estado: desactivada – tu navegador pide no rastrear (Do Not Track / GPC).", staging: "Estado: desactivada en la copia de prueba.", local: "Estado: desactivada cuando el sitio funciona en local.", more: "Detalles en la política de privacidad" },
    ru: { h: "Анонимная статистика", p: "Lotwise считает просмотры страниц и несколько действий (например, «расчёт выполнен») через GoatCounter – без cookies, без ID и без ваших сделок. Так мы видим, полезен ли сайт.", box: "Разрешить анонимную статистику на этом устройстве", on: "Статус: включена – отправляются анонимные счётчики.", nocode: "Статус: статистика для сайта не включена.", optout: "Статус: выключена на этом устройстве (вами).", dnt: "Статус: выключена – браузер просит не отслеживать (Do Not Track / GPC).", staging: "Статус: выключена на тестовой копии.", local: "Статус: выключена при локальном запуске.", more: "Подробности в политике конфиденциальности" },
    pt: { h: "Estatística anônima", p: "O Lotwise conta visualizações de página e algumas ações (por exemplo “cálculo feito”) com o GoatCounter – sem cookies, sem ID e sem as suas operações. Assim vemos se o site é útil.", box: "Permitir estatística anônima neste dispositivo", on: "Status: ligada – contagens anônimas são enviadas.", nocode: "Status: a estatística não está ligada para este site.", optout: "Status: desligada neste dispositivo (você desligou).", dnt: "Status: desligada – seu navegador pede para não rastrear (Do Not Track / GPC).", staging: "Status: desligada na cópia de teste.", local: "Status: desligada quando o site roda localmente.", more: "Detalhes no aviso de privacidade" }
  };
  function lang() {
    var l = ((doc && doc.documentElement.getAttribute("lang")) || "en").toLowerCase().slice(0, 2);
    return UI[l] ? l : "en";
  }
  function tx(k) { return (UI[lang()] || UI.en)[k] || UI.en[k]; }
  function statusText() { var r = reason(); return tx(r || "on"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function mountUi() {
    var st = doc.getElementById("pStatsStatus");
    if (st) st.textContent = statusText();
    var keys = doc.getElementById("keys");
    if (!keys || doc.getElementById("statsCard") || !/\/storage\/?$/.test(root.location.pathname)) return;
    var sec = doc.createElement("section");
    sec.className = "card"; sec.id = "statsCard"; sec.setAttribute("aria-labelledby", "statsH");
    sec.innerHTML = '<h2 id="statsH">' + esc(tx("h")) + "</h2><p>" + esc(tx("p")) + "</p>" +
      '<label class="lw-stats-opt" style="display:flex;gap:10px;align-items:center;min-height:44px;font-weight:600"><input type="checkbox" id="statsAllow" style="width:22px;height:22px"> <span>' + esc(tx("box")) + "</span></label>" +
      '<p id="statsStatus" aria-live="polite"></p><p><a class="ink-link" href="../datenschutz/#stats">' + esc(tx("more")) + " →</a></p>";
    keys.parentNode.insertBefore(sec, keys);
    var box = doc.getElementById("statsAllow"), out = doc.getElementById("statsStatus");
    box.checked = !optedOut();
    out.textContent = statusText();
    box.addEventListener("change", function () { setOptOut(!box.checked); out.textContent = statusText(); });
  }

  root.LotwiseStats = {
    code: CODE, reason: reason, event: event, pageview: pageview, setOptOut: setOptOut, optedOut: optedOut,
    // pure helpers (unit tests)
    _source: source, _returnCategory: returnCategory, _cleanPath: cleanPath, _last: ""
  };
  if (typeof module !== "undefined" && module.exports) { module.exports = root.LotwiseStats; return; }
  if (doc) {
    var go = function () { pageview(); try { mountUi(); } catch (e) {} };
    if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", go); else go();
  }
})(typeof window !== "undefined" ? window : globalThis);
