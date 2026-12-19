/* Generated from src/ – do not edit, run npm run build */
(function() {
  if (typeof window === "undefined") return;
  var PLACEHOLDER = "BITTE_EINTRAGEN";
  function resolvePropId() {
    try {
      if (typeof window.__LW_TAWK_ID === "string" && window.__LW_TAWK_ID.trim()) {
        return window.__LW_TAWK_ID.trim();
      }
    } catch (e) {
    }
    var cfg = typeof LOTWISE_CONFIG !== "undefined" ? LOTWISE_CONFIG : null;
    if (!cfg) return "";
    var a = cfg.TAWK_PROPERTY_ID != null ? String(cfg.TAWK_PROPERTY_ID).trim() : "";
    var b = cfg.TAWK_ID != null ? String(cfg.TAWK_ID).trim() : "";
    return a || b || "";
  }
  function isConfigured(id) {
    return !!(id && id !== PLACEHOLDER);
  }
  var prop = resolvePropId();
  var configured = isConfigured(prop);
  var lang = "en";
  try {
    if (typeof document !== "undefined" && document.documentElement) {
      lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    }
  } catch (e) {
  }
  if (lang.indexOf("pt") === 0) lang = "pt";
  else lang = lang.slice(0, 2);
  if (["en", "de", "tr", "ar", "es", "ru", "pt"].indexOf(lang) < 0) lang = "en";
  var I18N = {
    en: {
      title: "Live chat",
      notice: "Chat is provided by tawk.to. Starting chat connects to tawk.to, which receives your IP address and may set cookies. Messages you send go to tawk.to.",
      start: "Start chat",
      close: "Close",
      helpBtn: "Start live chat"
    },
    de: {
      title: "Live-Chat",
      notice: "Der Chat wird von tawk.to bereitgestellt. Mit Start wird eine Verbindung zu tawk.to aufgebaut; dabei werden deine IP-Adresse übertragen und ggf. Cookies gesetzt. Nachrichten gehen an tawk.to.",
      start: "Chat starten",
      close: "Schließen",
      helpBtn: "Live-Chat starten"
    },
    tr: {
      title: "Canlı sohbet",
      notice: "Sohbet tawk.to tarafından sağlanır. Başlatınca tawk.to’ya bağlanılır; IP adresiniz iletilir ve çerez konulabilir. Mesajlarınız tawk.to’ya gider.",
      start: "Sohbeti başlat",
      close: "Kapat",
      helpBtn: "Canlı sohbeti başlat"
    },
    ar: {
      title: "محادثة مباشرة",
      notice: "المحادثة عبر tawk.to. بالبدء يتم الاتصال بـ tawk.to وقد يُرسل عنوان IP وتُوضع ملفات تعريف ارتباط. رسائلك تذهب إلى tawk.to.",
      start: "بدء المحادثة",
      close: "إغلاق",
      helpBtn: "بدء المحادثة المباشرة"
    },
    es: {
      title: "Chat en vivo",
      notice: "El chat lo proporciona tawk.to. Al iniciar se conecta con tawk.to, que recibe tu IP y puede usar cookies. Los mensajes van a tawk.to.",
      start: "Iniciar chat",
      close: "Cerrar",
      helpBtn: "Iniciar chat en vivo"
    },
    ru: {
      title: "Онлайн-чат",
      notice: "Чат предоставляет tawk.to. При старте идёт подключение к tawk.to: передаётся IP, могут ставиться cookies. Сообщения уходят в tawk.to.",
      start: "Начать чат",
      close: "Закрыть",
      helpBtn: "Начать онлайн-чат"
    },
    pt: {
      title: "Chat ao vivo",
      notice: "O chat é fornecido pelo tawk.to. Ao iniciar, você se conecta ao tawk.to, que recebe seu IP e pode definir cookies. As mensagens vão para o tawk.to.",
      start: "Iniciar chat",
      close: "Fechar",
      helpBtn: "Iniciar chat ao vivo"
    }
  };
  var t = I18N[lang] || I18N.en;
  var loaded = false;
  var panel = null;
  function refreshConfig() {
    prop = resolvePropId();
    configured = isConfigured(prop);
    return configured;
  }
  function ensureStyles() {
    if (document.getElementById("lwChatStyle")) return;
    var style = document.createElement("style");
    style.id = "lwChatStyle";
    style.textContent = [
      "#lwChatPanel{position:fixed;right:16px;bottom:66px;z-index:10000;width:min(320px,calc(100vw - 32px));",
      "background:#151B18;color:#E4E8E5;border:1px solid #2A3630;border-radius:14px;padding:16px;box-shadow:0 12px 32px rgba(0,0,0,.45);",
      "font:14px/1.45 Inter,system-ui,sans-serif}",
      "#lwChatPanel[hidden]{display:none!important}",
      "#lwChatPanel h2{margin:0 0 8px;font-size:16px}",
      "#lwChatPanel p{margin:0 0 14px;color:#A1AAA3}",
      "#lwChatPanel .row{display:flex;gap:8px;flex-wrap:wrap}",
      "#lwChatPanel button{min-height:40px;padding:8px 14px;border-radius:10px;border:1px solid #2A3630;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}",
      "#lwChatPanel .go{background:#35C982;border-color:#35C982;color:#101412}",
      "#lwChatPanel .no{background:transparent;color:#E4E8E5}",
      "html[dir=rtl] #lwChatPanel{right:auto;left:16px}"
    ].join("");
    document.head.appendChild(style);
  }
  function loadTawk() {
    refreshConfig();
    if (loaded || !configured) return;
    loaded = true;
    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = /* @__PURE__ */ new Date();
    var s1 = document.createElement("script");
    s1.async = true;
    s1.src = "https://embed.tawk.to/" + prop;
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");
    var s0 = document.getElementsByTagName("script")[0];
    if (s0 && s0.parentNode) s0.parentNode.insertBefore(s1, s0);
    else document.head.appendChild(s1);
  }
  function ensurePanel() {
    if (panel) return panel;
    ensureStyles();
    panel = document.createElement("div");
    panel.id = "lwChatPanel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", t.title);
    panel.innerHTML = "<h2>" + t.title + "</h2><p>" + t.notice + '</p><div class="row"><button type="button" class="go" id="lwChatStart">' + t.start + '</button><button type="button" class="no" id="lwChatClose">' + t.close + "</button></div>";
    document.body.appendChild(panel);
    panel.querySelector("#lwChatClose").addEventListener("click", function() {
      panel.hidden = true;
    });
    panel.querySelector("#lwChatStart").addEventListener("click", function() {
      panel.hidden = true;
      loadTawk();
      try {
        if (window.Tawk_API && typeof window.Tawk_API.maximize === "function") window.Tawk_API.maximize();
      } catch (e) {
      }
    });
    return panel;
  }
  function openConfirm() {
    if (!refreshConfig()) return false;
    if (loaded) {
      try {
        if (window.Tawk_API && typeof window.Tawk_API.maximize === "function") window.Tawk_API.maximize();
      } catch (e) {
      }
      return true;
    }
    ensurePanel().hidden = false;
    return true;
  }
  window.LotwiseChat = {
    available: function() {
      return refreshConfig();
    },
    openConfirm,
    load: loadTawk,
    helpLabel: function() {
      return t.helpBtn;
    }
  };
})();
