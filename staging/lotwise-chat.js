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
      notice: "Der Chat wird von tawk.to bereitgestellt. Mit Start wird eine Verbindung zu tawk.to aufgebaut; dabei werden deine IP-Adresse \xFCbertragen und ggf. Cookies gesetzt. Nachrichten gehen an tawk.to.",
      start: "Chat starten",
      close: "Schlie\xDFen",
      helpBtn: "Live-Chat starten"
    },
    tr: {
      title: "Canl\u0131 sohbet",
      notice: "Sohbet tawk.to taraf\u0131ndan sa\u011Flan\u0131r. Ba\u015Flat\u0131nca tawk.to\u2019ya ba\u011Flan\u0131l\u0131r; IP adresiniz iletilir ve \xE7erez konulabilir. Mesajlar\u0131n\u0131z tawk.to\u2019ya gider.",
      start: "Sohbeti ba\u015Flat",
      close: "Kapat",
      helpBtn: "Canl\u0131 sohbeti ba\u015Flat"
    },
    ar: {
      title: "\u0645\u062D\u0627\u062F\u062B\u0629 \u0645\u0628\u0627\u0634\u0631\u0629",
      notice: "\u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0639\u0628\u0631 tawk.to. \u0628\u0627\u0644\u0628\u062F\u0621 \u064A\u062A\u0645 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0640 tawk.to \u0648\u0642\u062F \u064A\u064F\u0631\u0633\u0644 \u0639\u0646\u0648\u0627\u0646 IP \u0648\u062A\u064F\u0648\u0636\u0639 \u0645\u0644\u0641\u0627\u062A \u062A\u0639\u0631\u064A\u0641 \u0627\u0631\u062A\u0628\u0627\u0637. \u0631\u0633\u0627\u0626\u0644\u0643 \u062A\u0630\u0647\u0628 \u0625\u0644\u0649 tawk.to.",
      start: "\u0628\u062F\u0621 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629",
      close: "\u0625\u063A\u0644\u0627\u0642",
      helpBtn: "\u0628\u062F\u0621 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629"
    },
    es: {
      title: "Chat en vivo",
      notice: "El chat lo proporciona tawk.to. Al iniciar se conecta con tawk.to, que recibe tu IP y puede usar cookies. Los mensajes van a tawk.to.",
      start: "Iniciar chat",
      close: "Cerrar",
      helpBtn: "Iniciar chat en vivo"
    },
    ru: {
      title: "\u041E\u043D\u043B\u0430\u0439\u043D-\u0447\u0430\u0442",
      notice: "\u0427\u0430\u0442 \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 tawk.to. \u041F\u0440\u0438 \u0441\u0442\u0430\u0440\u0442\u0435 \u0438\u0434\u0451\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A tawk.to: \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442\u0441\u044F IP, \u043C\u043E\u0433\u0443\u0442 \u0441\u0442\u0430\u0432\u0438\u0442\u044C\u0441\u044F cookies. \u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0443\u0445\u043E\u0434\u044F\u0442 \u0432 tawk.to.",
      start: "\u041D\u0430\u0447\u0430\u0442\u044C \u0447\u0430\u0442",
      close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
      helpBtn: "\u041D\u0430\u0447\u0430\u0442\u044C \u043E\u043D\u043B\u0430\u0439\u043D-\u0447\u0430\u0442"
    },
    pt: {
      title: "Chat ao vivo",
      notice: "O chat \xE9 fornecido pelo tawk.to. Ao iniciar, voc\xEA se conecta ao tawk.to, que recebe seu IP e pode definir cookies. As mensagens v\xE3o para o tawk.to.",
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
