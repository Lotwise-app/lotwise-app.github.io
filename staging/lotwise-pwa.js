/* Generated from src/ – do not edit, run npm run build */
(function() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  if (lang.indexOf("pt") === 0) lang = "pt";
  else lang = lang.slice(0, 2);
  if (["en", "de", "tr", "ar", "es", "ru", "pt"].indexOf(lang) < 0) lang = "en";
  var I18N = {
    en: {
      install: "Install app",
      later: "Later",
      banner: "Install Lotwise as an app for quick access.",
      update: "Update available \u2013 reload",
      iosTitle: "Install on iPhone",
      iosBody: "Tap Share, then \u201CAdd to Home Screen\u201D.",
      close: "Close"
    },
    de: {
      install: "App installieren",
      later: "Sp\xE4ter",
      banner: "Lotwise als App installieren \u2013 schneller Zugriff.",
      update: "Update verf\xFCgbar \u2013 neu laden",
      iosTitle: "Auf dem iPhone installieren",
      iosBody: "Tippe auf Teilen, dann \u201EZum Home-Bildschirm\u201C.",
      close: "Schlie\xDFen"
    },
    tr: {
      install: "Uygulamay\u0131 y\xFCkle",
      later: "Sonra",
      banner: "Lotwise\u2019\u0131 uygulama olarak y\xFCkleyin \u2013 h\u0131zl\u0131 eri\u015Fim.",
      update: "G\xFCncelleme var \u2013 yeniden y\xFCkle",
      iosTitle: "iPhone\u2019a y\xFCkle",
      iosBody: "Payla\u015F\u2019a dokunun, sonra \u201CAna Ekrana Ekle\u201D.",
      close: "Kapat"
    },
    ar: {
      install: "\u062A\u062B\u0628\u064A\u062A \u0627\u0644\u062A\u0637\u0628\u064A\u0642",
      later: "\u0644\u0627\u062D\u0642\u064B\u0627",
      banner: "\u062B\u0628\u0651\u062A Lotwise \u0643\u062A\u0637\u0628\u064A\u0642 \u0644\u0644\u0648\u0635\u0648\u0644 \u0627\u0644\u0633\u0631\u064A\u0639.",
      update: "\u064A\u062A\u0648\u0641\u0631 \u062A\u062D\u062F\u064A\u062B \u2013 \u0623\u0639\u062F \u0627\u0644\u062A\u062D\u0645\u064A\u0644",
      iosTitle: "\u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0639\u0644\u0649 iPhone",
      iosBody: "\u0627\u0636\u063A\u0637 \u0645\u0634\u0627\u0631\u0643\u0629\u060C \u062B\u0645 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\xBB.",
      close: "\u0625\u063A\u0644\u0627\u0642"
    },
    es: {
      install: "Instalar app",
      later: "M\xE1s tarde",
      banner: "Instala Lotwise como app para acceso r\xE1pido.",
      update: "Actualizaci\xF3n disponible \u2013 recargar",
      iosTitle: "Instalar en iPhone",
      iosBody: "Toca Compartir y luego \xABA\xF1adir a pantalla de inicio\xBB.",
      close: "Cerrar"
    },
    ru: {
      install: "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435",
      later: "\u041F\u043E\u0437\u0436\u0435",
      banner: "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 Lotwise \u043A\u0430\u043A \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u0431\u044B\u0441\u0442\u0440\u043E\u0433\u043E \u0434\u043E\u0441\u0442\u0443\u043F\u0430.",
      update: "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u2013 \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C",
      iosTitle: "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043D\u0430 iPhone",
      iosBody: "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB, \u0437\u0430\u0442\u0435\u043C \xAB\u041D\u0430 \u044D\u043A\u0440\u0430\u043D \u201E\u0414\u043E\u043C\u043E\u0439\u201C\xBB.",
      close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
    },
    pt: {
      install: "Instalar app",
      later: "Depois",
      banner: "Instale o Lotwise como app para acesso r\xE1pido.",
      update: "Atualiza\xE7\xE3o dispon\xEDvel \u2013 recarregar",
      iosTitle: "Instalar no iPhone",
      iosBody: "Toque em Compartilhar e depois em \xABAdicionar \xE0 Tela de In\xEDcio\xBB.",
      close: "Fechar"
    }
  };
  var t = I18N[lang] || I18N.en;
  var DISMISS_KEY = "lw_install_dismiss_until";
  var MIGRATE_KEY = "lw_migrate_hint_seen";
  var DAY30 = 30 * 24 * 60 * 60 * 1e3;
  var MIGRATE = {
    en: {
      msg: "New address! Had data on the old site? Export it there and import it here.",
      importBtn: "Import file",
      dismiss: "Got it",
      bad: "Could not import that file.",
      ok: "Import done \u2013 reload to see your data."
    },
    de: {
      msg: "Neue Adresse! Hattest du Daten auf der alten Seite? Dort exportieren und hier importieren.",
      importBtn: "Datei importieren",
      dismiss: "Verstanden",
      bad: "Diese Datei konnte nicht importiert werden.",
      ok: "Import fertig \u2013 Seite neu laden, um die Daten zu sehen."
    },
    tr: {
      msg: "Yeni adres! Eski sitede veriniz var m\u0131yd\u0131? Orada d\u0131\u015Fa aktar\u0131p burada i\xE7e aktar\u0131n.",
      importBtn: "Dosya i\xE7e aktar",
      dismiss: "Anlad\u0131m",
      bad: "Bu dosya i\xE7e aktar\u0131lamad\u0131.",
      ok: "\u0130\xE7e aktarma tamam \u2013 verileri g\xF6rmek i\xE7in yenileyin."
    },
    ar: {
      msg: "\u0639\u0646\u0648\u0627\u0646 \u062C\u062F\u064A\u062F! \u0647\u0644 \u0643\u0627\u0646\u062A \u0644\u062F\u064A\u0643 \u0628\u064A\u0627\u0646\u0627\u062A \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0642\u062F\u064A\u0645\u061F \u0635\u062F\u0651\u0631\u0647\u0627 \u0647\u0646\u0627\u0643 \u0648\u0627\u0633\u062A\u0648\u0631\u062F\u0647\u0627 \u0647\u0646\u0627.",
      importBtn: "\u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0645\u0644\u0641",
      dismiss: "\u062D\u0633\u0646\u0627\u064B",
      bad: "\u062A\u0639\u0630\u0651\u0631 \u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0647\u0630\u0627 \u0627\u0644\u0645\u0644\u0641.",
      ok: "\u062A\u0645 \u0627\u0644\u0627\u0633\u062A\u064A\u0631\u0627\u062F \u2013 \u0623\u0639\u062F \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0644\u0631\u0624\u064A\u0629 \u0628\u064A\u0627\u0646\u0627\u062A\u0643."
    },
    es: {
      msg: "\xA1Nueva direcci\xF3n! \xBFTen\xEDas datos en el sitio antiguo? Exp\xF3rtalos all\xED e imp\xF3rtalos aqu\xED.",
      importBtn: "Importar archivo",
      dismiss: "Entendido",
      bad: "No se pudo importar ese archivo.",
      ok: "Importaci\xF3n lista \u2013 recarga para ver tus datos."
    },
    ru: {
      msg: "\u041D\u043E\u0432\u044B\u0439 \u0430\u0434\u0440\u0435\u0441! \u0411\u044B\u043B\u0438 \u0434\u0430\u043D\u043D\u044B\u0435 \u043D\u0430 \u0441\u0442\u0430\u0440\u043E\u043C \u0441\u0430\u0439\u0442\u0435? \u042D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439\u0442\u0435 \u0442\u0430\u043C \u0438 \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u0443\u0439\u0442\u0435 \u0437\u0434\u0435\u0441\u044C.",
      importBtn: "\u0418\u043C\u043F\u043E\u0440\u0442 \u0444\u0430\u0439\u043B\u0430",
      dismiss: "\u041F\u043E\u043D\u044F\u0442\u043D\u043E",
      bad: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0438\u043C\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0444\u0430\u0439\u043B.",
      ok: "\u0418\u043C\u043F\u043E\u0440\u0442 \u0433\u043E\u0442\u043E\u0432 \u2013 \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435."
    },
    pt: {
      msg: "Novo endere\xE7o! Tinha dados no site antigo? Exporte l\xE1 e importe aqui.",
      importBtn: "Importar arquivo",
      dismiss: "Entendi",
      bad: "N\xE3o foi poss\xEDvel importar esse arquivo.",
      ok: "Importa\xE7\xE3o conclu\xEDda \u2013 recarregue para ver os dados."
    }
  };
  var mt = MIGRATE[lang] || MIGRATE.en;
  function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }
  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }
  function isDismissed() {
    try {
      var until = parseInt(localStorage.getItem(DISMISS_KEY) || "0", 10);
      return Date.now() < until;
    } catch (e) {
      return false;
    }
  }
  function dismiss30() {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now() + DAY30));
    } catch (e) {
    }
  }
  function journalEmpty() {
    try {
      var raw = localStorage.getItem("lw_journal");
      if (!raw) return true;
      var j = JSON.parse(raw);
      return !(j && Array.isArray(j.trades) && j.trades.length);
    } catch (e) {
      return true;
    }
  }
  function accountEmpty(raw) {
    if (!raw) return true;
    try {
      var a = JSON.parse(raw);
      if (!a) return true;
      if (a.trades && a.trades.length) return false;
      if (a.closed && a.closed.length) return false;
      if (a.open && (Array.isArray(a.open) && a.open.length || typeof a.open === "object" && Object.keys(a.open).length)) return false;
      if (a.position) return false;
      if (a.orders && a.orders.length) return false;
      if (a.equity != null && Number(a.equity) !== Number(a.startEquity || a.start || 1e4)) return false;
      return true;
    } catch (e) {
      return true;
    }
  }
  function paperEmpty() {
    try {
      return accountEmpty(localStorage.getItem("lw_acc_live")) && accountEmpty(localStorage.getItem("lw_acc_replay"));
    } catch (e) {
      return true;
    }
  }
  function applyMigrateBundle(j) {
    if (typeof LotwiseMigrate !== "undefined" && LotwiseMigrate.applyImport) {
      return !!LotwiseMigrate.applyImport(j, localStorage).ok;
    }
    if (!j || j.lotwise !== "migrate-bundle") return false;
    var wrote = false;
    try {
      if (j.journal && j.journal.lotwise === "journal" && j.journal.data && Array.isArray(j.journal.data.trades)) {
        localStorage.setItem("lw_journal", JSON.stringify(j.journal.data));
        wrote = true;
      }
    } catch (e) {
    }
    try {
      if (j.accounts && j.accounts.lotwise === "accounts") {
        if (j.accounts.live) {
          localStorage.setItem("lw_acc_live", JSON.stringify(j.accounts.live));
          wrote = true;
        }
        if (j.accounts.replay) {
          localStorage.setItem("lw_acc_replay", JSON.stringify(j.accounts.replay));
          wrote = true;
        }
      }
    } catch (e) {
    }
    try {
      if (j.settings) {
        if (j.settings.tc_lang) localStorage.setItem("tc_lang", j.settings.tc_lang);
        if (j.settings.lw_lang) localStorage.setItem("lw_lang", j.settings.lw_lang);
        if (j.settings.lw_pair) localStorage.setItem("lw_pair", j.settings.lw_pair);
        if (j.settings.lw_risk_unit) localStorage.setItem("lw_risk_unit", j.settings.lw_risk_unit);
      }
    } catch (e) {
    }
    return wrote;
  }
  function markMigrateSeen() {
    try {
      localStorage.setItem(MIGRATE_KEY, "1");
    } catch (e) {
    }
  }
  var OLD_HOST = "denizyaman752-commits.github.io";
  var MIGRATE_CTX = "lw_migrate_ctx";
  function migrateRelevant(ref, search) {
    var r = String(ref || "").toLowerCase();
    if (r.indexOf("//" + OLD_HOST) >= 0) return true;
    if (/[?&]migrate=1(?:&|$)/.test(String(search || ""))) return true;
    try {
      return sessionStorage.getItem(MIGRATE_CTX) === "1";
    } catch (e) {
      return false;
    }
  }
  function shouldShowMigrateHint() {
    try {
      if (localStorage.getItem(MIGRATE_KEY) === "1") return false;
    } catch (e) {
    }
    if (!migrateRelevant(document.referrer, location.search)) return false;
    try {
      sessionStorage.setItem(MIGRATE_CTX, "1");
    } catch (e) {
    }
    var host = (location.hostname || "").toLowerCase();
    if (host && host !== "https://lotwise-app.github.io".slice(8) && host !== "localhost" && host !== "127.0.0.1") {
      return false;
    }
    return journalEmpty() && paperEmpty();
  }
  var style = document.createElement("style");
  style.textContent = [
    "body{padding-bottom:72px}",
    "footer{padding-bottom:56px !important}",
    "#lwInstallBanner,#lwMigrateBanner{position:relative;z-index:20;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;",
    "padding:10px 16px;background:#1B2420;border-bottom:1px solid #2A3630;color:#E4E8E5;",
    "font:14px/1.4 Inter,system-ui,sans-serif}",
    "#lwInstallBanner[hidden],#lwMigrateBanner[hidden]{display:none!important}",
    "#lwInstallBanner .msg,#lwMigrateBanner .msg{flex:1;min-width:160px;color:#C9CFCB}",
    "#lwMigrateBanner{padding:6px 10px;gap:6px 8px;font-size:12.5px;flex-wrap:nowrap}",
    "#lwMigrateBanner .msg{min-width:0;line-height:1.35}",
    "#lwMigrateBanner button{flex:0 0 auto}",
    "#lwMigrateBanner #lwMigrateDismiss{width:40px;padding:0;font-size:20px;line-height:1}",
    "#lwInstallBanner button,#lwMigrateBanner button,#lwFooterInstall,#lwPwaIos button,#lwUpdateBar button{",
    "min-height:40px;padding:6px 12px;border-radius:10px;border:1px solid #2A3630;",
    "background:#101412;color:#E4E8E5;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}",
    "#lwInstallBanner .go,#lwMigrateBanner .go,#lwFooterInstall.go{background:#35C982;border-color:#35C982;color:#101412}",
    "#lwFooterInstall{display:inline-block;margin:0}",
    "#lwFooterInstall[hidden]{display:none!important}",
    "#lwUpdateBar{position:relative;z-index:21;display:flex;justify-content:center;gap:8px;padding:8px 12px;",
    "background:#238A59;color:#fff;font:600 13px Inter,system-ui,sans-serif}",
    "#lwUpdateBar[hidden]{display:none!important}",
    "#lwUpdateBar button{background:#fff;color:#238A59;border-color:#fff}",
    "#lwPwaIos{position:fixed;left:16px;right:16px;top:72px;z-index:9997;max-width:360px;margin:0 auto;",
    "background:#151B18;border:1px solid #2A3630;border-radius:14px;padding:14px;color:#E4E8E5;",
    "font:14px/1.45 Inter,system-ui,sans-serif;box-shadow:0 12px 32px rgba(0,0,0,.4)}",
    "#lwPwaIos[hidden]{display:none!important}",
    "#lwPwaIos h2{margin:0 0 6px;font-size:15px}",
    "#lwPwaIos p{margin:0 0 10px;color:#A1AAA3}"
  ].join("");
  document.head.appendChild(style);
  var banner = document.createElement("div");
  banner.id = "lwInstallBanner";
  banner.hidden = true;
  banner.innerHTML = '<span class="msg"></span><button type="button" class="go" id="lwInstallBtn"></button><button type="button" id="lwInstallLater"></button>';
  banner.querySelector(".msg").textContent = t.banner;
  banner.querySelector("#lwInstallBtn").textContent = t.install;
  banner.querySelector("#lwInstallLater").textContent = t.later;
  var updateBar = document.createElement("div");
  updateBar.id = "lwUpdateBar";
  updateBar.hidden = true;
  var footerBtn = document.createElement("button");
  footerBtn.type = "button";
  footerBtn.id = "lwFooterInstall";
  footerBtn.className = "go";
  footerBtn.textContent = t.install;
  footerBtn.hidden = true;
  var ios = document.createElement("div");
  ios.id = "lwPwaIos";
  ios.hidden = true;
  ios.innerHTML = "<h2>" + t.iosTitle + "</h2><p>" + t.iosBody + '</p><button type="button" id="lwPwaIosClose">' + t.close + "</button>";
  var deferred = null;
  var installAvailable = false;
  function installEligible() {
    return installAvailable && !isStandalone() && !isDismissed();
  }
  function syncInstallUi() {
    var showFoot = installEligible();
    footerBtn.hidden = !showFoot;
    if (window.LotwiseTopBanners) window.LotwiseTopBanners.kick();
  }
  function doInstall() {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.finally(function() {
        deferred = null;
        installAvailable = false;
        dismiss30();
        banner.hidden = true;
        syncInstallUi();
        if (window.LotwiseTopBanners) window.LotwiseTopBanners.release("install");
      });
      return;
    }
    if (isIos()) ios.hidden = false;
  }
  var migrateBanner = document.createElement("div");
  migrateBanner.id = "lwMigrateBanner";
  migrateBanner.hidden = true;
  migrateBanner.innerHTML = '<span class="msg"></span><button type="button" class="go" id="lwMigrateImport"></button><button type="button" id="lwMigrateDismiss"></button><input id="lwMigrateFile" type="file" accept="application/json,.json" hidden>';
  migrateBanner.querySelector(".msg").textContent = mt.msg;
  migrateBanner.querySelector("#lwMigrateImport").textContent = mt.importBtn;
  migrateBanner.querySelector("#lwMigrateDismiss").textContent = "\xD7";
  migrateBanner.querySelector("#lwMigrateDismiss").setAttribute("aria-label", mt.dismiss);
  migrateBanner.querySelector("#lwMigrateDismiss").setAttribute("title", mt.dismiss);
  function activateMigrate(done) {
    migrateBanner.hidden = false;
    function finish() {
      migrateBanner.hidden = true;
      done();
    }
    migrateBanner.querySelector("#lwMigrateDismiss").onclick = function() {
      markMigrateSeen();
      finish();
    };
    migrateBanner.querySelector("#lwMigrateImport").onclick = function() {
      migrateBanner.querySelector("#lwMigrateFile").click();
    };
    migrateBanner.querySelector("#lwMigrateFile").onchange = function() {
      var f = migrateBanner.querySelector("#lwMigrateFile").files[0];
      if (!f) return;
      if (f.size > 10 * 1024 * 1024) {
        alert(mt.bad);
        return;
      }
      var reader = new FileReader();
      reader.onload = function() {
        try {
          var j = JSON.parse(reader.result);
          var ok = false;
          if (j.lotwise === "migrate-bundle") ok = applyMigrateBundle(j);
          else if (j.lotwise === "journal" && j.data && Array.isArray(j.data.trades)) {
            localStorage.setItem("lw_journal", JSON.stringify(j.data));
            ok = true;
          } else if (j.lotwise === "accounts") {
            if (j.live) localStorage.setItem("lw_acc_live", JSON.stringify(j.live));
            if (j.replay) localStorage.setItem("lw_acc_replay", JSON.stringify(j.replay));
            ok = !!(j.live || j.replay);
          }
          if (!ok) throw new Error("bad");
          markMigrateSeen();
          alert(mt.ok);
          window.location.reload();
        } catch (err) {
          alert(mt.bad);
        }
        migrateBanner.querySelector("#lwMigrateFile").value = "";
      };
      reader.readAsText(f);
    };
  }
  var installDone = null;
  function activateInstall(done) {
    installDone = done;
    banner.hidden = false;
  }
  function mount() {
    document.body.insertBefore(updateBar, document.body.firstChild);
    document.body.insertBefore(banner, document.body.firstChild);
    document.body.insertBefore(migrateBanner, document.body.firstChild);
    document.body.appendChild(ios);
    var foot = document.querySelector("footer .wrap") || document.querySelector("footer");
    if (foot) {
      var row = document.createElement("div");
      row.className = "lw-install-foot";
      row.appendChild(footerBtn);
      foot.appendChild(row);
    } else {
      document.body.appendChild(footerBtn);
    }
    banner.querySelector("#lwInstallBtn").addEventListener("click", doInstall);
    footerBtn.addEventListener("click", doInstall);
    banner.querySelector("#lwInstallLater").addEventListener("click", function() {
      dismiss30();
      banner.hidden = true;
      syncInstallUi();
      var d = installDone;
      installDone = null;
      if (d) d();
      else if (window.LotwiseTopBanners) window.LotwiseTopBanners.release("install");
    });
    ios.querySelector("#lwPwaIosClose").addEventListener("click", function() {
      ios.hidden = true;
    });
    var q = window.LotwiseTopBanners;
    if (q) {
      q.register("migrate", 1, shouldShowMigrateHint, activateMigrate);
      q.register("install", 3, installEligible, activateInstall);
      window.__lwBannerQueueStarted = true;
      q.start();
    } else if (shouldShowMigrateHint()) {
      activateMigrate(function() {
      });
    }
    footerBtn.hidden = !installEligible();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  window.addEventListener("beforeinstallprompt", function(e) {
    e.preventDefault();
    deferred = e;
    installAvailable = true;
    syncInstallUi();
  });
  if (isIos() && !isStandalone()) {
    installAvailable = true;
    syncInstallUi();
  }
  try {
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform()) {
      return;
    }
  } catch (e) {
  }
  if (!("serviceWorker" in navigator)) return;
  try {
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform()) return;
  } catch (e) {
  }
  var swUrl = "/staging/sw.js";
  var wantReload = false;
  function showUpdate(worker) {
    updateBar.hidden = false;
    updateBar.innerHTML = "";
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = t.update;
    b.addEventListener("click", function() {
      wantReload = true;
      if (worker) worker.postMessage({ type: "SKIP_WAITING" });
      window.location.reload();
    });
    updateBar.appendChild(b);
  }
  navigator.serviceWorker.register(swUrl).then(function(reg) {
    if (reg.waiting) showUpdate(reg.waiting);
    reg.addEventListener("updatefound", function() {
      var nw = reg.installing;
      if (!nw) return;
      nw.addEventListener("statechange", function() {
        if (nw.state === "installed" && navigator.serviceWorker.controller) showUpdate(nw);
      });
    });
    try {
      setInterval(function() {
        reg.update();
      }, 60 * 60 * 1e3);
    } catch (e) {
    }
  }).catch(function() {
  });
  var hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", function() {
    if (wantReload) {
      window.location.reload();
      return;
    }
    if (hadController) showUpdate(navigator.serviceWorker.controller);
    hadController = true;
  });
})();
