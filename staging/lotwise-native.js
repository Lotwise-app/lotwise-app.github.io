/* Generated from src/ – do not edit, run npm run build */
(function() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  function isNative() {
    try {
      return !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform());
    } catch (e) {
      return false;
    }
  }
  function plugin(name) {
    try {
      if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins[name]) {
        return window.Capacitor.Plugins[name];
      }
    } catch (e) {
    }
    return null;
  }
  async function hapticLight() {
    var H = plugin("Haptics");
    if (!H || !H.impact) return;
    try {
      await H.impact({ style: "Light" });
    } catch (e) {
    }
  }
  async function setupStatusBar() {
    var S = plugin("StatusBar");
    if (!S) return;
    try {
      if (S.setBackgroundColor) await S.setBackgroundColor({ color: "#101412" });
      if (S.setStyle) await S.setStyle({ style: "DARK" });
      if (S.show) await S.show();
    } catch (e) {
    }
  }
  async function shareText(title, text) {
    var Share = plugin("Share");
    if (!Share || !Share.share) return false;
    try {
      await Share.share({ title: title || "Lotwise", text, dialogTitle: title || "Lotwise" });
      return true;
    } catch (e) {
      return false;
    }
  }
  async function exportViaShare(filename, content, mime) {
    var FS = plugin("Filesystem");
    var Share = plugin("Share");
    if (!FS || !Share) return false;
    try {
      await FS.writeFile({
        path: filename,
        data: btoa(unescape(encodeURIComponent(content))),
        directory: "CACHE",
        recursive: true
      });
      var uri = await FS.getUri({ path: filename, directory: "CACHE" });
      await Share.share({
        title: filename,
        url: uri.uri,
        dialogTitle: filename
      });
      return true;
    } catch (e) {
      try {
        await Share.share({ title: filename, text: content });
        return true;
      } catch (e2) {
        return false;
      }
    }
  }
  function wireHaptics() {
    document.addEventListener("click", function(ev) {
      var t = ev.target;
      if (!t) return;
      var btn = t.closest ? t.closest("button, .btn, .tbtn, .chip, a.cta") : null;
      if (btn) hapticLight();
    }, true);
  }
  function wireCalculatorShare() {
    var copy = document.getElementById("copyBtn");
    if (!copy) return;
    if (!isNative()) return;
    var row = copy.parentElement;
    if (!row || document.getElementById("lwShareBtn")) return;
    var shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = copy.className || "tbtn";
    shareBtn.id = "lwShareBtn";
    var lang = (document.documentElement.getAttribute("lang") || "en").slice(0, 2);
    shareBtn.textContent = lang === "de" ? "Teilen" : lang === "tr" ? "Payla\u015F" : "Share";
    row.appendChild(shareBtn);
    shareBtn.addEventListener("click", async function() {
      await hapticLight();
      var ticket = document.querySelector(".ticket, #out, #result");
      var text = ticket ? ticket.innerText : document.body.innerText.slice(0, 2e3);
      var ok = await shareText("Lotwise", text);
      if (!ok && navigator.share) {
        try {
          await navigator.share({ title: "Lotwise", text });
        } catch (e) {
        }
      }
    });
    copy.addEventListener("click", function() {
      hapticLight();
    }, true);
  }
  function enhanceDownload(filenameGetter, contentGetter) {
    return async function(orig) {
      if (!isNative()) return orig();
      var name = typeof filenameGetter === "function" ? filenameGetter() : filenameGetter;
      var content = typeof contentGetter === "function" ? contentGetter() : contentGetter;
      var ok = await exportViaShare(name, content, "application/json");
      if (!ok) return orig();
    };
  }
  function wireJournalExport() {
    if (!isNative()) return;
    var ex = document.getElementById("exportJson");
    if (ex) {
      ex.addEventListener("click", function(ev) {
        hapticLight();
      }, true);
    }
    var prevDownload = null;
    Object.defineProperty(window, "__lotwiseNativeReady", { value: true });
    setTimeout(function() {
      var exportJson = document.getElementById("exportJson");
      if (exportJson && !exportJson.dataset.nativeWired) {
        exportJson.dataset.nativeWired = "1";
        exportJson.addEventListener("click", async function(ev) {
          try {
            if (typeof store === "undefined" || typeof Journal === "undefined") return;
            ev.preventDefault();
            ev.stopImmediatePropagation();
            var payload = JSON.stringify({
              lotwise: "journal",
              version: Journal.VERSION,
              exported: (/* @__PURE__ */ new Date()).toISOString(),
              data: store
            }, null, 2);
            await exportViaShare("lotwise-journal.json", payload, "application/json");
          } catch (e) {
          }
        }, true);
      }
      var aexport = document.getElementById("aexport");
      if (aexport && !aexport.dataset.nativeWired) {
        aexport.dataset.nativeWired = "1";
        aexport.addEventListener("click", async function(ev) {
          try {
            if (typeof acc === "undefined") return;
            ev.preventDefault();
            ev.stopImmediatePropagation();
            var payload = JSON.stringify({
              lotwise: "accounts",
              version: 1,
              exported: (/* @__PURE__ */ new Date()).toISOString(),
              live: acc.live,
              replay: acc.replay
            }, null, 1);
            await exportViaShare("lotwise-accounts.json", payload, "application/json");
          } catch (e) {
          }
        }, true);
      }
      var importBtn = document.getElementById("importBtn");
      if (importBtn) importBtn.addEventListener("click", function() {
        hapticLight();
      }, true);
      var aimport = document.getElementById("aimport");
      if (aimport) aimport.addEventListener("click", function() {
        hapticLight();
      }, true);
    }, 0);
  }
  function boot() {
    if (!isNative()) return;
    setupStatusBar();
    wireHaptics();
    wireCalculatorShare();
    wireJournalExport();
  }
  window.LotwiseNative = {
    isNative,
    shareText,
    exportViaShare,
    hapticLight
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
