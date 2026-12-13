/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var doc = root.document;
  var script = doc && doc.currentScript;
  var CODE = String(script && script.getAttribute("data-gc") || root.LOTWISE_GC_CODE || "").trim();
  var MAX_EVENTS = 30;
  var sent = 0, onceSeen = {};
  function ls(k, v) {
    try {
      if (v === void 0) return root.localStorage.getItem(k);
      if (v === null) root.localStorage.removeItem(k);
      else root.localStorage.setItem(k, v);
    } catch (e) {
    }
    return null;
  }
  function optedOut() {
    return ls("lw_stats_optout") === "1";
  }
  function dnt() {
    var n = root.navigator || {};
    return n.globalPrivacyControl === true || n.doNotTrack === "1" || root.doNotTrack === "1";
  }
  function localHost() {
    var h = root.location && root.location.hostname || "";
    return !h || h === "localhost" || /^127\./.test(h) || /^\[?::1\]?$/.test(h) || /\.local$/.test(h);
  }
  function staging() {
    return /^\/staging(\/|$)/.test(root.location && root.location.pathname || "");
  }
  function reason() {
    if (!/^[a-z0-9-]{2,50}$/.test(CODE)) return "nocode";
    if (optedOut()) return "optout";
    if (dnt()) return "dnt";
    if (staging()) return "staging";
    if (localHost() && !root.LOTWISE_STATS_TEST) return "local";
    return "";
  }
  function source(ref, search) {
    var q = /[?&](?:ref|utm_source)=([a-z0-9._-]{1,40})/i.exec(search || "");
    if (q) return q[1].toLowerCase();
    if (!ref) return "";
    var h = "";
    try {
      h = new URL(ref).hostname.replace(/^www\./, "");
    } catch (e) {
      return "";
    }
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
  function cleanPath(p) {
    return String(p || "/").split("?")[0].split("#")[0] || "/";
  }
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
  function ymd(d) {
    var p = function(n) {
      return (n < 10 ? "0" : "") + n;
    };
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }
  function url(params) {
    var q = [];
    for (var k in params) if (params[k] !== void 0 && params[k] !== "") q.push(k + "=" + encodeURIComponent(params[k]));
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
    } catch (e) {
    }
    try {
      var img = new root.Image();
      img.src = u;
    } catch (e) {
    }
    return true;
  }
  function screenClass() {
    var w = root.screen && root.screen.width || 0;
    return w ? String(w < 600 ? 360 : w < 1e3 ? 800 : 1280) : "";
  }
  var EVENTS = { calc: 1, "paper-open": 1, "replay-start": 1, "lesson-done": 1, "teacher-task": 1, "card-shared": 1 };
  function event(name, once) {
    if (!EVENTS[name]) return false;
    if (once) {
      if (onceSeen[name]) return false;
      onceSeen[name] = 1;
    }
    return send({ p: "event-" + name, t: name, e: "true" });
  }
  function pageview() {
    var r = reason();
    var now = /* @__PURE__ */ new Date(), last = ls("lw_last_use"), cat = returnCategory(last, now);
    if (last !== ymd(now)) ls("lw_last_use", ymd(now));
    if (r) return false;
    send({ p: cleanPath(root.location.pathname), t: doc.title ? doc.title.slice(0, 120) : "", r: source(doc.referrer, root.location.search), s: screenClass() });
    if (cat !== "today") send({ p: "visit-" + cat, t: "visit " + cat, e: "true" });
    return true;
  }
  function setOptOut(on) {
    ls("lw_stats_optout", on ? "1" : null);
  }
  var UI = {
    en: { h: "Anonymous statistics", p: "Lotwise counts page views and a few actions (for example \u201Ccalculation done\u201D) with GoatCounter \u2013 without cookies, without an ID and without your trades. This helps to see if the site is useful.", box: "Allow anonymous statistics on this device", on: "Status: on \u2013 anonymous counts are sent.", nocode: "Status: statistics are not switched on for this site.", optout: "Status: off on this device (you switched it off).", dnt: "Status: off \u2013 your browser asks sites not to track (Do Not Track / GPC).", staging: "Status: off on the test copy.", local: "Status: off when the site runs locally.", more: "Details in the privacy notice" },
    de: { h: "Anonyme Statistik", p: "Lotwise z\xE4hlt Seitenaufrufe und ein paar Aktionen (zum Beispiel \u201ERechnung ausgef\xFChrt\u201C) mit GoatCounter \u2013 ohne Cookies, ohne ID und ohne deine Trades. So sehen wir, ob die Seite hilft.", box: "Anonyme Statistik auf diesem Ger\xE4t erlauben", on: "Status: an \u2013 anonyme Z\xE4hlungen werden gesendet.", nocode: "Status: Die Statistik ist f\xFCr diese Seite nicht eingeschaltet.", optout: "Status: auf diesem Ger\xE4t aus (von dir abgeschaltet).", dnt: "Status: aus \u2013 dein Browser bittet Seiten, nicht zu tracken (Do Not Track / GPC).", staging: "Status: aus auf der Testseite.", local: "Status: aus, wenn die Seite lokal l\xE4uft.", more: "Details in der Datenschutzerkl\xE4rung" },
    tr: { h: "Anonim istatistik", p: "Lotwise sayfa g\xF6r\xFCnt\xFClemelerini ve birka\xE7 i\u015Flemi (\xF6rne\u011Fin \u201Chesaplama yap\u0131ld\u0131\u201D) GoatCounter ile sayar \u2013 \xE7erez yok, kimlik yok, i\u015Flemlerin yok. B\xF6ylece sitenin i\u015Fe yaray\u0131p yaramad\u0131\u011F\u0131n\u0131 g\xF6r\xFCr\xFCz.", box: "Bu cihazda anonim istatisti\u011Fe izin ver", on: "Durum: a\xE7\u0131k \u2013 anonim say\u0131mlar g\xF6nderiliyor.", nocode: "Durum: istatistik bu site i\xE7in a\xE7\u0131lmad\u0131.", optout: "Durum: bu cihazda kapal\u0131 (sen kapatt\u0131n).", dnt: "Durum: kapal\u0131 \u2013 taray\u0131c\u0131n izlenmemeyi istiyor (Do Not Track / GPC).", staging: "Durum: test kopyas\u0131nda kapal\u0131.", local: "Durum: site yerelde \xE7al\u0131\u015F\u0131rken kapal\u0131.", more: "Ayr\u0131nt\u0131lar gizlilik bildiriminde" },
    ar: { h: "\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0645\u062C\u0647\u0648\u0644\u0629", p: "\u064A\u062D\u0635\u064A Lotwise \u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0648\u0628\u0639\u0636 \u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A (\u0645\u062B\u0644 \xAB\u062A\u0645 \u0627\u0644\u062D\u0633\u0627\u0628\xBB) \u0639\u0628\u0631 GoatCounter \u2013 \u062F\u0648\u0646 \u0645\u0644\u0641\u0627\u062A \u062A\u0639\u0631\u064A\u0641 \u0627\u0631\u062A\u0628\u0627\u0637 \u0648\u062F\u0648\u0646 \u0645\u0639\u0631\u0651\u0641 \u0648\u062F\u0648\u0646 \u0635\u0641\u0642\u0627\u062A\u0643. \u0647\u0643\u0630\u0627 \u0646\u0631\u0649 \u0625\u0646 \u0643\u0627\u0646 \u0627\u0644\u0645\u0648\u0642\u0639 \u0645\u0641\u064A\u062F\u064B\u0627.", box: "\u0627\u0644\u0633\u0645\u0627\u062D \u0628\u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0645\u062C\u0647\u0648\u0644\u0629 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632", on: "\u0627\u0644\u062D\u0627\u0644\u0629: \u0645\u0641\u0639\u0651\u0644\u0629 \u2013 \u062A\u064F\u0631\u0633\u0644 \u0623\u0639\u062F\u0627\u062F \u0645\u062C\u0647\u0648\u0644\u0629.", nocode: "\u0627\u0644\u062D\u0627\u0644\u0629: \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u063A\u064A\u0631 \u0645\u0641\u0639\u0651\u0644\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0645\u0648\u0642\u0639.", optout: "\u0627\u0644\u062D\u0627\u0644\u0629: \u0645\u062A\u0648\u0642\u0641\u0629 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632 (\u0623\u0648\u0642\u0641\u062A\u0647\u0627 \u0623\u0646\u062A).", dnt: "\u0627\u0644\u062D\u0627\u0644\u0629: \u0645\u062A\u0648\u0642\u0641\u0629 \u2013 \u0645\u062A\u0635\u0641\u062D\u0643 \u064A\u0637\u0644\u0628 \u0639\u062F\u0645 \u0627\u0644\u062A\u062A\u0628\u0651\u0639 (Do Not Track / GPC).", staging: "\u0627\u0644\u062D\u0627\u0644\u0629: \u0645\u062A\u0648\u0642\u0641\u0629 \u0641\u064A \u0646\u0633\u062E\u0629 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631.", local: "\u0627\u0644\u062D\u0627\u0644\u0629: \u0645\u062A\u0648\u0642\u0641\u0629 \u0639\u0646\u062F \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u0648\u0642\u0639 \u0645\u062D\u0644\u064A\u064B\u0627.", more: "\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0641\u064A \u0625\u0634\u0639\u0627\u0631 \u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629" },
    es: { h: "Estad\xEDstica an\xF3nima", p: "Lotwise cuenta visitas y algunas acciones (por ejemplo \xABc\xE1lculo hecho\xBB) con GoatCounter: sin cookies, sin ID y sin tus operaciones. As\xED vemos si el sitio es \xFAtil.", box: "Permitir estad\xEDstica an\xF3nima en este dispositivo", on: "Estado: activa \u2013 se env\xEDan recuentos an\xF3nimos.", nocode: "Estado: la estad\xEDstica no est\xE1 activada en este sitio.", optout: "Estado: desactivada en este dispositivo (la apagaste t\xFA).", dnt: "Estado: desactivada \u2013 tu navegador pide no rastrear (Do Not Track / GPC).", staging: "Estado: desactivada en la copia de prueba.", local: "Estado: desactivada cuando el sitio funciona en local.", more: "Detalles en la pol\xEDtica de privacidad" },
    ru: { h: "\u0410\u043D\u043E\u043D\u0438\u043C\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430", p: "Lotwise \u0441\u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u044B \u0441\u0442\u0440\u0430\u043D\u0438\u0446 \u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0439 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \xAB\u0440\u0430\u0441\u0447\u0451\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\xBB) \u0447\u0435\u0440\u0435\u0437 GoatCounter \u2013 \u0431\u0435\u0437 cookies, \u0431\u0435\u0437 ID \u0438 \u0431\u0435\u0437 \u0432\u0430\u0448\u0438\u0445 \u0441\u0434\u0435\u043B\u043E\u043A. \u0422\u0430\u043A \u043C\u044B \u0432\u0438\u0434\u0438\u043C, \u043F\u043E\u043B\u0435\u0437\u0435\u043D \u043B\u0438 \u0441\u0430\u0439\u0442.", box: "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C \u0430\u043D\u043E\u043D\u0438\u043C\u043D\u0443\u044E \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443 \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435", on: "\u0421\u0442\u0430\u0442\u0443\u0441: \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u2013 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u0430\u043D\u043E\u043D\u0438\u043C\u043D\u044B\u0435 \u0441\u0447\u0451\u0442\u0447\u0438\u043A\u0438.", nocode: "\u0421\u0442\u0430\u0442\u0443\u0441: \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0434\u043B\u044F \u0441\u0430\u0439\u0442\u0430 \u043D\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430.", optout: "\u0421\u0442\u0430\u0442\u0443\u0441: \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 (\u0432\u0430\u043C\u0438).", dnt: "\u0421\u0442\u0430\u0442\u0443\u0441: \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u2013 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043F\u0440\u043E\u0441\u0438\u0442 \u043D\u0435 \u043E\u0442\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u0442\u044C (Do Not Track / GPC).", staging: "\u0421\u0442\u0430\u0442\u0443\u0441: \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u043D\u0430 \u0442\u0435\u0441\u0442\u043E\u0432\u043E\u0439 \u043A\u043E\u043F\u0438\u0438.", local: "\u0421\u0442\u0430\u0442\u0443\u0441: \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430 \u043F\u0440\u0438 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u043C \u0437\u0430\u043F\u0443\u0441\u043A\u0435.", more: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0432 \u043F\u043E\u043B\u0438\u0442\u0438\u043A\u0435 \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u0438" },
    pt: { h: "Estat\xEDstica an\xF4nima", p: "O Lotwise conta visualiza\xE7\xF5es de p\xE1gina e algumas a\xE7\xF5es (por exemplo \u201Cc\xE1lculo feito\u201D) com o GoatCounter \u2013 sem cookies, sem ID e sem as suas opera\xE7\xF5es. Assim vemos se o site \xE9 \xFAtil.", box: "Permitir estat\xEDstica an\xF4nima neste dispositivo", on: "Status: ligada \u2013 contagens an\xF4nimas s\xE3o enviadas.", nocode: "Status: a estat\xEDstica n\xE3o est\xE1 ligada para este site.", optout: "Status: desligada neste dispositivo (voc\xEA desligou).", dnt: "Status: desligada \u2013 seu navegador pede para n\xE3o rastrear (Do Not Track / GPC).", staging: "Status: desligada na c\xF3pia de teste.", local: "Status: desligada quando o site roda localmente.", more: "Detalhes no aviso de privacidade" }
  };
  function lang() {
    var l = (doc && doc.documentElement.getAttribute("lang") || "en").toLowerCase().slice(0, 2);
    return UI[l] ? l : "en";
  }
  function tx(k) {
    return (UI[lang()] || UI.en)[k] || UI.en[k];
  }
  function statusText() {
    var r = reason();
    return tx(r || "on");
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function mountUi() {
    var st = doc.getElementById("pStatsStatus");
    if (st) st.textContent = statusText();
    var keys = doc.getElementById("keys");
    if (!keys || doc.getElementById("statsCard") || !/\/storage\/?$/.test(root.location.pathname)) return;
    var sec = doc.createElement("section");
    sec.className = "card";
    sec.id = "statsCard";
    sec.setAttribute("aria-labelledby", "statsH");
    sec.innerHTML = '<h2 id="statsH">' + esc(tx("h")) + "</h2><p>" + esc(tx("p")) + '</p><label class="lw-stats-opt" style="display:flex;gap:10px;align-items:center;min-height:44px;font-weight:600"><input type="checkbox" id="statsAllow" style="width:22px;height:22px"> <span>' + esc(tx("box")) + '</span></label><p id="statsStatus" aria-live="polite"></p><p><a class="ink-link" href="../datenschutz/#stats">' + esc(tx("more")) + " \u2192</a></p>";
    keys.parentNode.insertBefore(sec, keys);
    var box = doc.getElementById("statsAllow"), out = doc.getElementById("statsStatus");
    box.checked = !optedOut();
    out.textContent = statusText();
    box.addEventListener("change", function() {
      setOptOut(!box.checked);
      out.textContent = statusText();
    });
  }
  root.LotwiseStats = {
    code: CODE,
    reason,
    event,
    pageview,
    setOptOut,
    optedOut,
    // pure helpers (unit tests)
    _source: source,
    _returnCategory: returnCategory,
    _cleanPath: cleanPath,
    _last: ""
  };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.LotwiseStats;
    return;
  }
  if (doc) {
    var go = function() {
      pageview();
      try {
        mountUi();
      } catch (e) {
      }
    };
    if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", go);
    else go();
  }
})(typeof window !== "undefined" ? window : globalThis);
