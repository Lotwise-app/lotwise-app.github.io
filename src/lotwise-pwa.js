/**
 * Service worker, install hint (top banner + footer), update prompt.
 * Install is never a floating bottom-left control (avoids covering form fields).
 */
(function () {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  if (lang.indexOf("pt") === 0) lang = "pt"; else lang = lang.slice(0, 2);
  if (["en","de","tr","ar","es","ru","pt"].indexOf(lang) < 0) lang = "en";
  var I18N = {
    en: {
      install: "Install app",
      later: "Later",
      banner: "Install Lotwise as an app for quick access.",
      update: "Update available – reload",
      iosTitle: "Install on iPhone",
      iosBody: "Tap Share, then “Add to Home Screen”.",
      close: "Close"
    },
    de: {
      install: "App installieren",
      later: "Später",
      banner: "Lotwise als App installieren – schneller Zugriff.",
      update: "Update verfügbar – neu laden",
      iosTitle: "Auf dem iPhone installieren",
      iosBody: "Tippe auf Teilen, dann „Zum Home-Bildschirm“.",
      close: "Schließen"
    },
    tr: {
      install: "Uygulamayı yükle",
      later: "Sonra",
      banner: "Lotwise’ı uygulama olarak yükleyin – hızlı erişim.",
      update: "Güncelleme var – yeniden yükle",
      iosTitle: "iPhone’a yükle",
      iosBody: "Paylaş’a dokunun, sonra “Ana Ekrana Ekle”.",
      close: "Kapat"
    },
    ar: {
      install: "تثبيت التطبيق",
      later: "لاحقًا",
      banner: "ثبّت Lotwise كتطبيق للوصول السريع.",
      update: "يتوفر تحديث – أعد التحميل",
      iosTitle: "التثبيت على iPhone",
      iosBody: "اضغط مشاركة، ثم «إضافة إلى الشاشة الرئيسية».",
      close: "إغلاق"
    },
    es: {
      install: "Instalar app",
      later: "Más tarde",
      banner: "Instala Lotwise como app para acceso rápido.",
      update: "Actualización disponible – recargar",
      iosTitle: "Instalar en iPhone",
      iosBody: "Toca Compartir y luego «Añadir a pantalla de inicio».",
      close: "Cerrar"
    },
    ru: {
      install: "Установить приложение",
      later: "Позже",
      banner: "Установите Lotwise как приложение для быстрого доступа.",
      update: "Доступно обновление – перезагрузить",
      iosTitle: "Установка на iPhone",
      iosBody: "Нажмите «Поделиться», затем «На экран „Домой“».",
      close: "Закрыть"
    },
    pt: {
      install: "Instalar app",
      later: "Depois",
      banner: "Instale o Lotwise como app para acesso rápido.",
      update: "Atualização disponível – recarregar",
      iosTitle: "Instalar no iPhone",
      iosBody: "Toque em Compartilhar e depois em «Adicionar à Tela de Início».",
      close: "Fechar"
    }
  };
  var t = I18N[lang] || I18N.en;
  var DISMISS_KEY = "lw_install_dismiss_until";
  var MIGRATE_KEY = "lw_migrate_hint_seen";
  var DAY30 = 30 * 24 * 60 * 60 * 1000;
  var MIGRATE = {
    en: {
      msg: "New address! Had data on the old site? Export it there and import it here.",
      importBtn: "Import file",
      dismiss: "Got it",
      bad: "Could not import that file.",
      ok: "Import done – reload to see your data."
    },
    de: {
      msg: "Neue Adresse! Hattest du Daten auf der alten Seite? Dort exportieren und hier importieren.",
      importBtn: "Datei importieren",
      dismiss: "Verstanden",
      bad: "Diese Datei konnte nicht importiert werden.",
      ok: "Import fertig – Seite neu laden, um die Daten zu sehen."
    },
    tr: {
      msg: "Yeni adres! Eski sitede veriniz var mıydı? Orada dışa aktarıp burada içe aktarın.",
      importBtn: "Dosya içe aktar",
      dismiss: "Anladım",
      bad: "Bu dosya içe aktarılamadı.",
      ok: "İçe aktarma tamam – verileri görmek için yenileyin."
    },
    ar: {
      msg: "عنوان جديد! هل كانت لديك بيانات على الموقع القديم؟ صدّرها هناك واستوردها هنا.",
      importBtn: "استيراد ملف",
      dismiss: "حسناً",
      bad: "تعذّر استيراد هذا الملف.",
      ok: "تم الاستيراد – أعد التحميل لرؤية بياناتك."
    },
    es: {
      msg: "¡Nueva dirección! ¿Tenías datos en el sitio antiguo? Expórtalos allí e impórtalos aquí.",
      importBtn: "Importar archivo",
      dismiss: "Entendido",
      bad: "No se pudo importar ese archivo.",
      ok: "Importación lista – recarga para ver tus datos."
    },
    ru: {
      msg: "Новый адрес! Были данные на старом сайте? Экспортируйте там и импортируйте здесь.",
      importBtn: "Импорт файла",
      dismiss: "Понятно",
      bad: "Не удалось импортировать файл.",
      ok: "Импорт готов – обновите страницу, чтобы увидеть данные."
    },
    pt: {
      msg: "Novo endereço! Tinha dados no site antigo? Exporte lá e importe aqui.",
      importBtn: "Importar arquivo",
      dismiss: "Entendi",
      bad: "Não foi possível importar esse arquivo.",
      ok: "Importação concluída – recarregue para ver os dados."
    }
  };
  var mt = MIGRATE[lang] || MIGRATE.en;

  function isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }
  function isDismissed() {
    try {
      var until = parseInt(localStorage.getItem(DISMISS_KEY) || "0", 10);
      return Date.now() < until;
    } catch (e) { return false; }
  }
  function dismiss30() {
    try { localStorage.setItem(DISMISS_KEY, String(Date.now() + DAY30)); } catch (e) {}
  }

  function journalEmpty() {
    try {
      var raw = localStorage.getItem("lw_journal");
      if (!raw) return true;
      var j = JSON.parse(raw);
      return !(j && Array.isArray(j.trades) && j.trades.length);
    } catch (e) { return true; }
  }
  function accountEmpty(raw) {
    if (!raw) return true;
    try {
      var a = JSON.parse(raw);
      if (!a) return true;
      if (a.trades && a.trades.length) return false;
      if (a.closed && a.closed.length) return false;
      if (a.open && ((Array.isArray(a.open) && a.open.length) ||
          (typeof a.open === "object" && Object.keys(a.open).length))) return false;
      if (a.position) return false;
      if (a.orders && a.orders.length) return false;
      if (a.equity != null && Number(a.equity) !== Number(a.startEquity || a.start || 10000)) return false;
      return true;
    } catch (e) { return true; }
  }
  function paperEmpty() {
    try {
      return accountEmpty(localStorage.getItem("lw_acc_live")) &&
        accountEmpty(localStorage.getItem("lw_acc_replay"));
    } catch (e) { return true; }
  }
  function applyMigrateBundle(j) {
    if (typeof LotwiseMigrate !== "undefined" && LotwiseMigrate.applyImport) {
      return !!LotwiseMigrate.applyImport(j, localStorage).ok;
    }
    if (!j || j.lotwise !== "migrate-bundle") return false;
    var wrote = false;
    try {
      if (j.journal && j.journal.lotwise === "journal" && j.journal.data &&
          Array.isArray(j.journal.data.trades)) {
        localStorage.setItem("lw_journal", JSON.stringify(j.journal.data));
        wrote = true;
      }
    } catch (e) {}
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
    } catch (e) {}
    try {
      if (j.settings) {
        if (j.settings.tc_lang) localStorage.setItem("tc_lang", j.settings.tc_lang);
        if (j.settings.lw_lang) localStorage.setItem("lw_lang", j.settings.lw_lang);
        if (j.settings.lw_pair) localStorage.setItem("lw_pair", j.settings.lw_pair);
        if (j.settings.lw_risk_unit) localStorage.setItem("lw_risk_unit", j.settings.lw_risk_unit);
      }
    } catch (e) {}
    return wrote;
  }
  function markMigrateSeen() {
    try { localStorage.setItem(MIGRATE_KEY, "1"); } catch (e) {}
  }
  /* The "new address" hint only makes sense for people who arrive from the old host (or ask for it with ?migrate=1).
     The flag is kept for the browser session so it survives the first click inside the site. */
  var OLD_HOST = "denizyaman752-commits.github.io";
  var MIGRATE_CTX = "lw_migrate_ctx";
  function migrateRelevant(ref, search) {
    var r = String(ref || "").toLowerCase();
    if (r.indexOf("//" + OLD_HOST) >= 0) return true;
    if (/[?&]migrate=1(?:&|$)/.test(String(search || ""))) return true;
    try { return sessionStorage.getItem(MIGRATE_CTX) === "1"; } catch (e) { return false; }
  }
  function shouldShowMigrateHint() {
    try {
      if (localStorage.getItem(MIGRATE_KEY) === "1") return false;
    } catch (e) {}
    if (!migrateRelevant(document.referrer, location.search)) return false;
    try { sessionStorage.setItem(MIGRATE_CTX, "1"); } catch (e) {}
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
  banner.innerHTML = '<span class="msg"></span>' +
    '<button type="button" class="go" id="lwInstallBtn"></button>' +
    '<button type="button" id="lwInstallLater"></button>';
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
  ios.innerHTML = "<h2>" + t.iosTitle + "</h2><p>" + t.iosBody + "</p>" +
    '<button type="button" id="lwPwaIosClose">' + t.close + "</button>";

  var deferred = null;
  var installAvailable = false;

  function installEligible() {
    return installAvailable && !isStandalone() && !isDismissed();
  }

  function syncInstallUi() {
    // Top install banner is owned by LotwiseTopBanners; footer stays available.
    var showFoot = installEligible();
    footerBtn.hidden = !showFoot;
    if (window.LotwiseTopBanners) window.LotwiseTopBanners.kick();
  }

  function doInstall() {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.finally(function () {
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
  migrateBanner.innerHTML = '<span class="msg"></span>' +
    '<button type="button" class="go" id="lwMigrateImport"></button>' +
    '<button type="button" id="lwMigrateDismiss"></button>' +
    '<input id="lwMigrateFile" type="file" accept="application/json,.json" hidden>';
  migrateBanner.querySelector(".msg").textContent = mt.msg;
  migrateBanner.querySelector("#lwMigrateImport").textContent = mt.importBtn;
  migrateBanner.querySelector("#lwMigrateDismiss").textContent = "\u00d7";
  migrateBanner.querySelector("#lwMigrateDismiss").setAttribute("aria-label", mt.dismiss);
  migrateBanner.querySelector("#lwMigrateDismiss").setAttribute("title", mt.dismiss);

  function activateMigrate(done) {
    migrateBanner.hidden = false;
    function finish() {
      migrateBanner.hidden = true;
      done();
    }
    migrateBanner.querySelector("#lwMigrateDismiss").onclick = function () {
      markMigrateSeen();
      finish();
    };
    migrateBanner.querySelector("#lwMigrateImport").onclick = function () {
      migrateBanner.querySelector("#lwMigrateFile").click();
    };
    migrateBanner.querySelector("#lwMigrateFile").onchange = function () {
      var f = migrateBanner.querySelector("#lwMigrateFile").files[0];
      if (!f) return;
      if (f.size > 10 * 1024 * 1024) { alert(mt.bad); return; }
      var reader = new FileReader();
      reader.onload = function () {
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
    banner.querySelector("#lwInstallLater").addEventListener("click", function () {
      dismiss30();
      banner.hidden = true;
      syncInstallUi();
      var d = installDone;
      installDone = null;
      if (d) d();
      else if (window.LotwiseTopBanners) window.LotwiseTopBanners.release("install");
    });
    ios.querySelector("#lwPwaIosClose").addEventListener("click", function () { ios.hidden = true; });

    var q = window.LotwiseTopBanners;
    if (q) {
      q.register("migrate", 1, shouldShowMigrateHint, activateMigrate);
      q.register("install", 3, installEligible, activateInstall);
      window.__lwBannerQueueStarted = true;
      q.start();
    } else if (shouldShowMigrateHint()) {
      activateMigrate(function () {});
    }
    footerBtn.hidden = !installEligible();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();

  window.addEventListener("beforeinstallprompt", function (e) {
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
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" &&
        window.Capacitor.isNativePlatform()) {
      return;
    }
  } catch (e) {}

  if (!("serviceWorker" in navigator)) return;
  // Capacitor ships assets inside the app package – skip SW there.
  try {
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" &&
        window.Capacitor.isNativePlatform()) return;
  } catch (e) {}
  var swUrl = "/sw.js";
  var wantReload = false;
  function showUpdate(worker) {
    updateBar.hidden = false;
    updateBar.innerHTML = "";
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = t.update;
    b.addEventListener("click", function () {
      wantReload = true;
      if (worker) worker.postMessage({ type: "SKIP_WAITING" });
      window.location.reload();
    });
    updateBar.appendChild(b);
  }

  navigator.serviceWorker.register(swUrl).then(function (reg) {
    if (reg.waiting) showUpdate(reg.waiting);
    reg.addEventListener("updatefound", function () {
      var nw = reg.installing;
      if (!nw) return;
      nw.addEventListener("statechange", function () {
        if (nw.state === "installed" && navigator.serviceWorker.controller) showUpdate(nw);
      });
    });
    // Periodic check so a newly deployed SW is noticed without a full navigation race
    try { setInterval(function () { reg.update(); }, 60 * 60 * 1000); } catch (e) {}
  }).catch(function () {});

  var hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (wantReload) {
      window.location.reload();
      return;
    }
    // skipWaiting activated a new worker while a page was open → prompt reload
    if (hadController) showUpdate(navigator.serviceWorker.controller);
    hadController = true;
  });
})();
