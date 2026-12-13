/* Generated from src/ – do not edit, run npm run build */
(function() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  if (lang.indexOf("pt") === 0) lang = "pt";
  else lang = lang.slice(0, 2);
  if (["en", "de", "tr", "ar", "es", "ru", "pt"].indexOf(lang) < 0) lang = "en";
  var I18N = {
    en: {
      ask: "Questions?",
      askShort: "?",
      title: "Help",
      placeholder: "Ask about risk, Replay, journal\u2026",
      send: "Ask",
      close: "Close",
      openLink: "Open",
      related: "Related",
      empty: "I don\u2019t have an answer for that. Write to us on the Contact page.",
      contact: "Go to Contact \u2192",
      refuse: "Lotwise does not give trading recommendations or signals. I can explain how to calculate your risk instead.",
      calcLink: "Open calculator \u2192",
      liveChat: "Start live chat",
      starters: [
        "How do I calculate position size?",
        "What is liquidation?",
        "How do I practice with Replay?",
        "Is this real money?"
      ]
    },
    de: {
      ask: "Fragen?",
      askShort: "?",
      title: "Hilfe",
      placeholder: "Frage zu Risiko, Replay, Journal\u2026",
      send: "Fragen",
      close: "Schlie\xDFen",
      openLink: "\xD6ffnen",
      related: "\xC4hnlich",
      empty: "Dazu habe ich keine Antwort. Schreib uns \xFCber die Kontaktseite.",
      contact: "Zum Kontakt \u2192",
      refuse: "Lotwise gibt keine Trading-Empfehlungen oder Signale. Ich kann dir aber erkl\xE4ren, wie du dein Risiko berechnest.",
      calcLink: "Rechner \xF6ffnen \u2192",
      liveChat: "Live-Chat starten",
      starters: [
        "Wie berechne ich die Positionsgr\xF6\xDFe?",
        "Was ist Liquidation?",
        "Wie \xFCbe ich mit Replay?",
        "Ist das echtes Geld?"
      ]
    },
    tr: {
      ask: "Sorular?",
      askShort: "?",
      title: "Yard\u0131m",
      placeholder: "Risk, Replay, g\xFCnl\xFCk hakk\u0131nda sorun\u2026",
      send: "Sor",
      close: "Kapat",
      openLink: "A\xE7",
      related: "Benzer",
      empty: "Buna yan\u0131t\u0131m yok. Bize \u0130leti\u015Fim sayfas\u0131ndan yaz\u0131n.",
      contact: "\u0130leti\u015Fime git \u2192",
      refuse: "Lotwise al\u0131m-sat\u0131m \xF6nerisi veya sinyal vermez. Bunun yerine riskini nas\u0131l hesaplayaca\u011F\u0131n\u0131 anlatabilirim.",
      calcLink: "Hesaplay\u0131c\u0131y\u0131 a\xE7 \u2192",
      liveChat: "Canl\u0131 sohbeti ba\u015Flat",
      starters: [
        "Pozisyon b\xFCy\xFCkl\xFC\u011F\xFCn\xFC nas\u0131l hesaplar\u0131m?",
        "Likidasyon nedir?",
        "Replay ile nas\u0131l pratik yapar\u0131m?",
        "Bu ger\xE7ek para m\u0131?"
      ]
    },
    ar: {
      ask: "\u0623\u0633\u0626\u0644\u0629\u061F",
      askShort: "\u061F",
      title: "\u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629",
      placeholder: "\u0627\u0633\u0623\u0644 \u0639\u0646 \u0627\u0644\u0645\u062E\u0627\u0637\u0631\u0629 \u0623\u0648 Replay \u0623\u0648 \u0627\u0644\u064A\u0648\u0645\u064A\u0629\u2026",
      send: "\u0627\u0633\u0623\u0644",
      close: "\u0625\u063A\u0644\u0627\u0642",
      openLink: "\u0641\u062A\u062D",
      related: "\u0630\u0627\u062A \u0635\u0644\u0629",
      empty: "\u0644\u064A\u0633 \u0644\u062F\u064A \u0625\u062C\u0627\u0628\u0629 \u0639\u0644\u0649 \u0630\u0644\u0643. \u0631\u0627\u0633\u0644\u0646\u0627 \u0645\u0646 \u0635\u0641\u062D\u0629 \u0627\u062A\u0635\u0644 \u0628\u0646\u0627.",
      contact: "\u0625\u0644\u0649 \u0627\u062A\u0635\u0644 \u0628\u0646\u0627 \u2190",
      refuse: "\u0644\u0627 \u064A\u0642\u062F\u0651\u0645 Lotwise \u062A\u0648\u0635\u064A\u0627\u062A \u062A\u062F\u0627\u0648\u0644 \u0623\u0648 \u0625\u0634\u0627\u0631\u0627\u062A. \u064A\u0645\u0643\u0646\u0646\u064A \u0623\u0646 \u0623\u0634\u0631\u062D \u0643\u064A\u0641 \u062A\u062D\u0633\u0628 \u0645\u062E\u0627\u0637\u0631\u062A\u0643 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 \u0630\u0644\u0643.",
      calcLink: "\u0627\u0641\u062A\u062D \u0627\u0644\u062D\u0627\u0633\u0628\u0629 \u2190",
      liveChat: "\u0628\u062F\u0621 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629",
      starters: []
    },
    es: {
      ask: "\xBFPreguntas?",
      askShort: "?",
      title: "Ayuda",
      placeholder: "Pregunta sobre riesgo, Replay, diario\u2026",
      send: "Preguntar",
      close: "Cerrar",
      openLink: "Abrir",
      related: "Relacionado",
      empty: "No tengo respuesta para eso. Escr\xEDbenos en la p\xE1gina de Contacto.",
      contact: "Ir a Contacto \u2192",
      refuse: "Lotwise no da recomendaciones ni se\xF1ales de trading. Puedo explicarte c\xF3mo calcular tu riesgo.",
      calcLink: "Abrir calculadora \u2192",
      liveChat: "Iniciar chat en vivo",
      starters: []
    },
    ru: {
      ask: "\u0412\u043E\u043F\u0440\u043E\u0441\u044B?",
      askShort: "?",
      title: "\u0421\u043F\u0440\u0430\u0432\u043A\u0430",
      placeholder: "\u0421\u043F\u0440\u043E\u0441\u0438\u0442\u0435 \u043E \u0440\u0438\u0441\u043A\u0435, Replay, \u0436\u0443\u0440\u043D\u0430\u043B\u0435\u2026",
      send: "\u0421\u043F\u0440\u043E\u0441\u0438\u0442\u044C",
      close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
      openLink: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C",
      related: "\u041F\u043E\u0445\u043E\u0436\u0438\u0435",
      empty: "\u0423 \u043C\u0435\u043D\u044F \u043D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u043D\u0430 \u044D\u0442\u043E. \u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043D\u0430\u043C \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xAB\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B\xBB.",
      contact: "\u041A \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C \u2192",
      refuse: "Lotwise \u043D\u0435 \u0434\u0430\u0451\u0442 \u0442\u043E\u0440\u0433\u043E\u0432\u044B\u0445 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0439 \u0438 \u0441\u0438\u0433\u043D\u0430\u043B\u043E\u0432. \u041C\u043E\u0433\u0443 \u043E\u0431\u044A\u044F\u0441\u043D\u0438\u0442\u044C, \u043A\u0430\u043A \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044C \u0440\u0438\u0441\u043A.",
      calcLink: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440 \u2192",
      liveChat: "\u041D\u0430\u0447\u0430\u0442\u044C \u043E\u043D\u043B\u0430\u0439\u043D-\u0447\u0430\u0442",
      starters: []
    },
    pt: {
      ask: "D\xFAvidas?",
      askShort: "?",
      title: "Ajuda",
      placeholder: "Pergunte sobre risco, Replay, di\xE1rio\u2026",
      send: "Perguntar",
      close: "Fechar",
      openLink: "Abrir",
      related: "Relacionado",
      empty: "N\xE3o tenho resposta para isso. Escreva na p\xE1gina de Contato.",
      contact: "Ir para Contato \u2192",
      refuse: "O Lotwise n\xE3o d\xE1 recomenda\xE7\xF5es nem sinais de trading. Posso explicar como calcular seu risco.",
      calcLink: "Abrir calculadora \u2192",
      liveChat: "Iniciar chat ao vivo",
      starters: []
    }
  };
  var t = I18N[lang] || I18N.en;
  var STARTER_IDS = ["position-size", "liquidation", "replay-practice", "paper-vs-real"];
  function fillStarters() {
    var data = typeof LOTWISE_HELP_DATA !== "undefined" ? LOTWISE_HELP_DATA : [];
    t.starters = STARTER_IDS.map(function(id) {
      for (var i = 0; i < data.length; i++) {
        if (data[i].id === id && data[i].q && data[i].q[lang]) return data[i].q[lang];
      }
      return null;
    }).filter(Boolean);
    if (!t.starters.length && I18N.en.starters) t.starters = I18N.en.starters.slice();
  }
  var REFUSE_RE = new RegExp("(?:^|[^a-z0-9\\u00c0-\\u024f\\u0400-\\u04ff\\u0600-\\u06ff])(?:" + [
    "buy",
    "sell",
    "long this",
    "short this",
    "signal",
    "signals",
    "which coin",
    "what coin",
    "will it rise",
    "going to moon",
    "prediction",
    "prognose",
    "forecast",
    "kaufen",
    "verkaufen",
    "welcher coin",
    "welche coin",
    "steigt",
    "signale",
    "empfehlung",
    "satin al",
    "satinal",
    "hangi coin",
    "yukselir",
    "tahmin",
    "sinyal",
    "comprar",
    "vender",
    "compro",
    "vendo",
    "senal",
    "senales",
    "que moneda",
    "cual moneda",
    "va a subir",
    "subira",
    "prediccion",
    "pronostico",
    "recomendacion",
    "sinal",
    "sinais",
    "qual moeda",
    "vai subir",
    "previsao",
    "recomendacao",
    "\u043A\u0443\u043F\u0438\u0442\u044C",
    "\u043A\u0443\u043F\u043B\u044E",
    "\u043F\u0440\u043E\u0434\u0430\u0442\u044C",
    "\u043F\u0440\u043E\u0434\u0430\u043C",
    "\u0441\u0438\u0433\u043D\u0430\u043B",
    "\u0441\u0438\u0433\u043D\u0430\u043B\u044B",
    "\u043A\u0430\u043A\u0443\u044E \u043C\u043E\u043D\u0435\u0442\u0443",
    "\u043A\u0430\u043A\u043E\u0439 \u043A\u043E\u0438\u043D",
    "\u0432\u044B\u0440\u0430\u0441\u0442\u0435\u0442",
    "\u043F\u0440\u043E\u0433\u043D\u043E\u0437",
    "\u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u044F",
    "\u0627\u0634\u062A\u0631\u064A",
    "\u0634\u0631\u0627\u0621",
    "\u0627\u0628\u064A\u0639",
    "\u0628\u064A\u0639",
    "\u0627\u0634\u0627\u0631\u0647",
    "\u0627\u0634\u0627\u0631\u0627\u062A",
    "\u062A\u0648\u0635\u064A\u0647",
    "\u062A\u0648\u0635\u064A\u0627\u062A",
    "\u062A\u0648\u0642\u0639",
    "\u0633\u064A\u0631\u062A\u0641\u0639",
    "\u0627\u064A \u0639\u0645\u0644\u0647"
  ].join("|") + ")(?:[^a-z0-9\\u00c0-\\u024f\\u0400-\\u04ff\\u0600-\\u06ff]|$)");
  function matchLangs() {
    var out = ["en", "de", "tr"];
    if (out.indexOf(lang) < 0 && /^(ar|es|ru|pt)$/.test(lang)) out.push(lang);
    return out;
  }
  var SYN = {
    "\u043F\u043B\u0435\u0447\u043E": "\u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0435 \u043F\u043B\u0435\u0447\u043E leverage",
    "\u043F\u043B\u0435\u0447\u0430": "\u043A\u0440\u0435\u0434\u0438\u0442\u043D\u043E\u0435 \u043F\u043B\u0435\u0447\u043E leverage",
    "\u0441\u0442\u043E\u043F": "\u0441\u0442\u043E\u043F-\u043B\u043E\u0441\u0441 stop-loss",
    "\u043B\u043E\u0442\u044B": "\u043B\u043E\u0442 lot",
    "\u043B\u043E\u0442\u043E\u0432": "\u043B\u043E\u0442 lot",
    "\u043B\u0438\u043A\u0432\u0438\u0434\u0430\u0446\u0438\u044F": "liquidation",
    "\u043B\u0438\u043A\u0432\u0438\u0434\u0430\u0446\u0438\u0438": "liquidation",
    "\u0436\u0443\u0440\u043D\u0430\u043B": "journal",
    "\u0431\u044D\u043A\u0430\u043F": "\u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0430\u044F \u043A\u043E\u043F\u0438\u044F backup",
    "\u0443\u0447\u0438\u0442\u0435\u043B\u044F": "\u0443\u0447\u0438\u0442\u0435\u043B\u044C teacher",
    "\u0443\u0447\u0438\u0442\u0435\u043B\u0435\u0439": "\u0443\u0447\u0438\u0442\u0435\u043B\u044C teacher",
    "\u0443\u0447\u0438\u0442\u0435\u043B\u044C": "teacher",
    "\u043A\u043E\u043F\u0438\u044F": "\u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0430\u044F \u043A\u043E\u043F\u0438\u044F backup",
    "apalancamiento": "leverage",
    "profesor": "teacher",
    "profesores": "profesor teacher",
    "palanca": "apalancamiento leverage",
    "lotes": "lote lot",
    "copia": "copia de seguridad copia de seguranca backup",
    "respaldo": "copia de seguridad backup",
    "alavancagem": "leverage",
    "professor": "teacher",
    "professores": "professor teacher",
    "alavanca": "alavancagem leverage",
    "\u0633\u062A\u0648\u0628": "\u0648\u0642\u0641 \u0627\u0644\u062E\u0633\u0627\u0631\u0629 stop-loss",
    "\u0631\u0627\u0641\u0639\u0647": "\u0627\u0644\u0631\u0627\u0641\u0639\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629 leverage",
    "\u0644\u0648\u062A": "\u0627\u0644\u0644\u0648\u062A lot",
    "\u062A\u0635\u0641\u064A\u0647": "liquidation",
    "\u0646\u0633\u062E\u0647": "\u0646\u0633\u062E\u0629 \u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629 backup",
    "\u064A\u0648\u0645\u064A\u0627\u062A": "journal",
    "\u0645\u0639\u0644\u0645": "teacher",
    "\u0627\u0644\u0645\u0639\u0644\u0645": "teacher",
    "\u0645\u062F\u0631\u0633": "teacher",
    "\u0645\u0627\u0631\u062C\u0646": "\u0627\u0644\u0647\u0627\u0645\u0634 margin",
    "\u0647\u0627\u0645\u0634": "margin"
  };
  function fold(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/[\u064b-\u065f\u0670\u0640]/g, "").replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627").replace(/\u0629/g, "\u0647").replace(/\u0649/g, "\u064A").replace(/\u0451/g, "\u0435").replace(/[^\u0030-\u0039a-z\u00c0-\u024f\u0400-\u04ff\u0600-\u06ff%:+.\s\-]/gi, " ").replace(/\s+/g, " ").trim().replace(/(^|\s)\u0627\u0644(?=[\u0600-\u06ff]{3})/g, "$1");
  }
  var STOP = {};
  "\u0627\u064A\u0646 \u0643\u064A\u0641 \u0645\u0627\u0630\u0627 \u0644\u0645\u0627\u0630\u0627 \u0645\u062A\u0649 \u0647\u0630\u0627 \u0647\u0630\u0647 \u0647\u0644 \u064A\u0645\u0643\u0646 que como donde cual por para una uno los las del mis porque puedo onde qual uma dos das meus minha meu posso \u0447\u0442\u043E \u043A\u0430\u043A \u0433\u0434\u0435 \u044D\u0442\u043E \u0434\u043B\u044F \u043C\u043E\u0439 \u043C\u043E\u0438 \u043C\u043E\u044F \u043F\u043E\u0447\u0435\u043C\u0443 \u043A\u0430\u043A\u043E\u0439 \u043A\u0430\u043A\u0430\u044F \u043C\u043E\u0436\u043D\u043E".split(" ").forEach(function(w) {
    STOP[w] = 1;
  });
  function withSynonyms(q) {
    var extra = [];
    fold(q).split(" ").forEach(function(w) {
      if (SYN[w]) extra.push(SYN[w]);
    });
    return extra.length ? q + " " + extra.join(" ") : q;
  }
  function tokens(s) {
    return fold(s).split(" ").filter(function(w) {
      return w.length > 1;
    });
  }
  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    if (Math.abs(m - n) > 2) return 99;
    var prev = [];
    var i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      var cur = [i];
      for (j = 1; j <= n; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      prev = cur;
    }
    return prev[n];
  }
  function fuzzyTokenHit(qTok, hayToks) {
    var best = 0;
    for (var i = 0; i < hayToks.length; i++) {
      var h = hayToks[i];
      if (h === qTok) return 1;
      var shorter = Math.min(h.length, qTok.length);
      var longer = Math.max(h.length, qTok.length);
      if (shorter >= 4 && longer - shorter <= 3 && (h.indexOf(qTok) === 0 || qTok.indexOf(h) === 0)) {
        best = Math.max(best, 0.85);
      }
      var maxL = Math.max(h.length, qTok.length);
      var allow = maxL <= 4 ? 1 : 2;
      var d = lev(qTok, h);
      if (d <= allow) best = Math.max(best, 1 - d / (maxL + 1));
    }
    return best;
  }
  function localePath(path) {
    var p = String(path || "/");
    if (p.charAt(0) !== "/") p = "/" + p;
    var loc = lang === "en" ? "" : "/" + lang;
    if (p === "/") return loc ? loc + "/" : "/";
    return loc + p;
  }
  function entryText(entry) {
    if (entry.__lwHay) return entry.__lwHay;
    var parts = [];
    matchLangs().forEach(function(L) {
      if (entry.q && entry.q[L]) parts.push(entry.q[L]);
      if (entry.a && entry.a[L]) parts.push(entry.a[L]);
      var kw = entry.keywords && entry.keywords[L];
      if (kw && kw.length) parts.push(kw.join(" "));
    });
    var hay = fold(parts.join(" "));
    try {
      Object.defineProperty(entry, "__lwHay", { value: hay, enumerable: false });
    } catch (e) {
    }
    return hay;
  }
  function scoreEntry(query, entry) {
    var qFold = fold(query);
    if (!qFold) return 0;
    var qPad = " " + qFold + " ";
    var strictKw = /^(ar|es|ru|pt)$/.test(lang);
    var qToks = tokens(query).filter(function(w) {
      return w.length >= 3 && !STOP[w];
    });
    var hay = entryText(entry);
    var hayToks = hay.split(" ").filter(Boolean);
    var score = 0;
    matchLangs().forEach(function(L) {
      var qTitle = fold(entry.q && entry.q[L]);
      if (!qTitle) return;
      if (qTitle === qFold) score += 14;
      else if (qTitle.indexOf(qFold) >= 0 || qFold.indexOf(qTitle) >= 0) score += 7;
    });
    if (hay.indexOf(qFold) >= 0) score += 5;
    for (var i = 0; i < qToks.length; i++) {
      var hit = fuzzyTokenHit(qToks[i], hayToks);
      score += hit * (qToks[i].length >= 5 ? 2.2 : 1.2);
    }
    matchLangs().forEach(function(L) {
      var kw = entry.keywords && entry.keywords[L] || [];
      for (var k = 0; k < kw.length; k++) {
        var kf = fold(kw[k]);
        if (!kf || STOP[kf]) continue;
        if (strictKw && kf.length < 5 ? qPad.indexOf(" " + kf + " ") >= 0 : qFold.indexOf(kf) >= 0) score += 4 + Math.min(3, kf.split(" ").length);
        for (var qi = 0; qi < qToks.length; qi++) {
          if (kf.indexOf(" ") >= 0) continue;
          score += fuzzyTokenHit(qToks[qi], [kf]) * 1.6;
        }
      }
    });
    return score;
  }
  function search(query, limit) {
    limit = limit || 5;
    var data = typeof LOTWISE_HELP_DATA !== "undefined" ? LOTWISE_HELP_DATA : [];
    var ranked = data.map(function(e) {
      var w = typeof e.weight === "number" ? e.weight : 1;
      return { entry: e, score: scoreEntry(withSynonyms(query), e) * w };
    }).filter(function(x) {
      return x.score >= 2.5;
    });
    ranked.sort(function(a, b) {
      return b.score - a.score;
    });
    return ranked.slice(0, limit);
  }
  function isRefuse(query) {
    return REFUSE_RE.test(fold(query).replace(/\s+/g, " "));
  }
  function isChatQuery(query) {
    var q = fold(query);
    if (!q) return false;
    if (/\b(live[\s-]?chat|livechat)\b/.test(q)) return true;
    if (/\bchat\b/.test(q)) return true;
    if (/\bsohbet\b/.test(q)) return true;
    if (q.indexOf("\u062F\u0631\u062F\u0634\u0629") >= 0 || String(query).indexOf("\u062F\u0631\u062F\u0634\u0629") >= 0) return true;
    if (/\bчат\b/.test(q) || String(query).toLowerCase().indexOf("\u0447\u0430\u0442") >= 0) return true;
    return false;
  }
  function isChatConfigured() {
    return typeof window.LotwiseChat !== "undefined" && window.LotwiseChat.available && window.LotwiseChat.available();
  }
  function chatAnswerCopy() {
    var map = {
      en: "You can start the live chat from here. It uses tawk.to and loads only after you confirm.",
      de: "Du kannst den Live-Chat hier starten. Er nutzt tawk.to und l\xE4dt erst nach deiner Best\xE4tigung.",
      tr: "Canl\u0131 sohbeti buradan ba\u015Flatabilirsiniz. tawk.to kullan\u0131r ve yaln\u0131zca onay\u0131n\u0131zdan sonra y\xFCklenir.",
      ar: "\u064A\u0645\u0643\u0646\u0643 \u0628\u062F\u0621 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u0647\u0646\u0627. \u062A\u0633\u062A\u062E\u062F\u0645 tawk.to \u0648\u062A\u064F\u062D\u0645\u0651\u064E\u0644 \u0641\u0642\u0637 \u0628\u0639\u062F \u0645\u0648\u0627\u0641\u0642\u062A\u0643.",
      es: "Puedes iniciar el chat en vivo desde aqu\xED. Usa tawk.to y solo carga despu\xE9s de confirmar.",
      ru: "\u041E\u043D\u043B\u0430\u0439\u043D-\u0447\u0430\u0442 \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u0437\u0434\u0435\u0441\u044C. \u041E\u043D \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 tawk.to \u0438 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F.",
      pt: "Voc\xEA pode iniciar o chat ao vivo aqui. Ele usa o tawk.to e s\xF3 carrega depois da confirma\xE7\xE3o."
    };
    return map[lang] || map.en;
  }
  function chatUnavailableCopy() {
    var map = {
      en: "Live chat is not available right now. Write to us via GitHub or Fiverr.",
      de: "Ein Live-Chat ist gerade nicht verf\xFCgbar. Schreib uns \xFCber GitHub oder Fiverr.",
      tr: "Canl\u0131 sohbet \u015Fu anda kullan\u0131lam\u0131yor. Bize GitHub veya Fiverr \xFCzerinden yaz\u0131n.",
      ar: "\u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u0627\u064B. \u0631\u0627\u0633\u0644\u0646\u0627 \u0639\u0628\u0631 GitHub \u0623\u0648 Fiverr.",
      es: "El chat en vivo no est\xE1 disponible ahora. Escr\xEDbenos por GitHub o Fiverr.",
      ru: "\u041E\u043D\u043B\u0430\u0439\u043D-\u0447\u0430\u0442 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043D\u0430\u043C \u0447\u0435\u0440\u0435\u0437 GitHub \u0438\u043B\u0438 Fiverr.",
      pt: "O chat ao vivo n\xE3o est\xE1 dispon\xEDvel agora. Escreva-nos via GitHub ou Fiverr."
    };
    return map[lang] || map.en;
  }
  function emptyResult(query) {
    return {
      type: "empty",
      query: query || "",
      answer: t.empty,
      link: { href: localePath("/staging/kontakt/"), label: t.contact }
    };
  }
  function byId(id) {
    var data = typeof LOTWISE_HELP_DATA !== "undefined" ? LOTWISE_HELP_DATA : [];
    for (var i = 0; i < data.length; i++) if (data[i].id === id) return data[i];
    return null;
  }
  function ask(query) {
    var q = String(query || "").trim();
    if (!q) return emptyResult(q);
    if (isRefuse(q)) {
      return {
        type: "refuse",
        query: q,
        answer: t.refuse,
        link: { href: localePath("/staging/calculator/"), label: t.calcLink }
      };
    }
    if (isChatQuery(q)) {
      if (isChatConfigured()) {
        return {
          type: "chat",
          query: q,
          answer: chatAnswerCopy(),
          action: { kind: "liveChat", label: t.liveChat }
        };
      }
      return {
        type: "chatUnavailable",
        query: q,
        answer: chatUnavailableCopy(),
        link: { href: localePath("/staging/kontakt/"), label: t.contact }
      };
    }
    var hits = search(q, 5);
    if (!hits.length) return emptyResult(q);
    var best = hits[0].entry;
    var answer = best.a && (best.a[lang] || best.a.en) || "";
    if (!String(answer).trim()) return emptyResult(q);
    var related = [];
    var seen = {};
    seen[best.id] = true;
    var relIds = best.related || [];
    for (var i = 0; i < relIds.length && related.length < 2; i++) {
      var r = byId(relIds[i]);
      if (r && !seen[r.id]) {
        related.push(r);
        seen[r.id] = true;
      }
    }
    for (var j = 1; j < hits.length && related.length < 2; j++) {
      var e = hits[j].entry;
      if (!seen[e.id]) {
        related.push(e);
        seen[e.id] = true;
      }
    }
    return {
      type: "hit",
      query: q,
      entry: best,
      answer,
      question: best.q[lang] || best.q.en,
      link: best.link ? {
        href: localePath(best.link.path || best.link.href),
        label: best.link.label && (best.link.label[lang] || best.link.label.en) || t.openLink
      } : null,
      related: related.map(function(r2) {
        return { id: r2.id, q: r2.q[lang] || r2.q.en };
      }),
      score: hits[0].score
    };
  }
  window.LotwiseHelp = {
    lang,
    search,
    ask,
    isRefuse,
    isChatQuery,
    localePath,
    dataCount: function() {
      return typeof LOTWISE_HELP_DATA !== "undefined" ? LOTWISE_HELP_DATA.length : 0;
    }
  };
  fillStarters();
  var style = document.createElement("style");
  style.textContent = [
    "body{padding-bottom:72px}",
    "footer{padding-bottom:56px !important}",
    "#lwHelpBtn{position:fixed;right:14px;bottom:14px;z-index:9998;width:44px;height:44px;min-height:44px;padding:0;",
    "border-radius:999px;border:1px solid #2A3630;background:#1B2420;color:#E4E8E5;font:700 20px/1 Inter,system-ui,sans-serif;",
    "cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35);display:grid;place-items:center}",
    "#lwHelpBtn:hover{background:#1E2823}",
    /* Keep form controls clear of the floating ? on narrow screens (Börse/Paar/entry/tabs). */
    "@media(max-width:760px){",
    "body{padding-bottom:96px !important}",
    "main.wrap{padding-inline-end:64px !important}",
    /* Wrap tab row so the last tab is not trapped under the floating ? */
    ".tabs{flex-wrap:wrap;overflow-x:visible;gap:4px 6px;padding-inline-end:0}",
    ".tabs button{padding:10px 10px;font-size:13px}",
    "}",
    "#lwHelpPanel{position:fixed;right:14px;bottom:66px;z-index:9999;width:min(360px,calc(100vw - 28px));height:min(480px,calc(100vh - 100px));",
    "display:flex;flex-direction:column;background:#151B18;color:#E4E8E5;border:1px solid #2A3630;border-radius:14px;",
    "box-shadow:0 12px 32px rgba(0,0,0,.45);font:14px/1.45 Inter,system-ui,sans-serif;overflow:hidden;",
    "scrollbar-color:#2A3630 #101412}",
    "#lwHelpPanel[hidden]{display:none!important}",
    "#lwHelpHead{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-bottom:1px solid #2A3630}",
    "#lwHelpHead h2{margin:0;font-size:16px}",
    "#lwHelpHead button{border:0;background:transparent;color:#A1AAA3;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}",
    "#lwHelpLog{flex:1;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:10px;",
    "scrollbar-color:#2A3630 #101412}",
    "#lwHelpLog::-webkit-scrollbar,#lwHelpPanel::-webkit-scrollbar{width:8px;height:8px}",
    "#lwHelpLog::-webkit-scrollbar-track,#lwHelpPanel::-webkit-scrollbar-track{background:#101412}",
    "#lwHelpLog::-webkit-scrollbar-thumb,#lwHelpPanel::-webkit-scrollbar-thumb{background:#2A3630;border-radius:8px}",
    "#lwHelpLog .bubble{max-width:100%;padding:10px 12px;border-radius:12px;background:#1B2420;border:1px solid #2A3630}",
    "#lwHelpLog .bubble.me{align-self:flex-end;background:#1E2823}",
    "#lwHelpLog .bubble .meta{margin-top:8px;display:flex;flex-wrap:wrap;gap:6px}",
    "#lwHelpLog a.hl{color:#7FE0B0;font-weight:600;text-decoration:none}",
    "#lwHelpLog a.hl:hover{text-decoration:underline}",
    "#lwHelpLog .chip{display:inline-block;padding:6px 10px;border-radius:999px;border:1px solid #2A3630;background:#101412;color:#E4E8E5;",
    "font:600 12px/1.3 Inter,system-ui,sans-serif;cursor:pointer;text-align:left}",
    "#lwHelpChatBtn{margin:0 14px 10px;min-height:40px;width:calc(100% - 28px);border-radius:10px;border:1px solid #2A3630;",
    "background:#1B2420;color:#E4E8E5;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}",
    "#lwHelpChatBtn:hover{background:#1E2823}",
    "#lwHelpForm{display:flex;gap:8px;padding:10px 12px;border-top:1px solid #2A3630}",
    "#lwHelpForm input{flex:1;min-height:40px;border-radius:10px;border:1px solid #2A3630;background:#101412;color:#E4E8E5;",
    "padding:8px 10px;font:14px Inter,system-ui,sans-serif}",
    "#lwHelpForm button{min-height:40px;padding:8px 12px;border-radius:10px;border:1px solid #35C982;background:#35C982;color:#101412;",
    "font:600 13px Inter,system-ui,sans-serif;cursor:pointer}",
    "html[dir=rtl] #lwHelpBtn{right:auto!important;left:14px!important}",
    "html[dir=rtl] #lwHelpPanel{right:auto!important;left:14px!important}"
  ].join("");
  document.head.appendChild(style);
  var btn = document.createElement("button");
  btn.type = "button";
  btn.id = "lwHelpBtn";
  btn.textContent = t.askShort || "?";
  btn.setAttribute("aria-label", t.ask);
  btn.setAttribute("title", t.ask);
  btn.setAttribute("aria-haspopup", "dialog");
  btn.setAttribute("aria-expanded", "false");
  var panel = document.createElement("div");
  panel.id = "lwHelpPanel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", t.title);
  var showLiveChatBtn = isChatConfigured();
  var chatLabel = window.LotwiseChat && window.LotwiseChat.helpLabel && window.LotwiseChat.helpLabel() || t.liveChat;
  panel.innerHTML = '<div id="lwHelpHead"><h2>' + t.title + '</h2><button type="button" id="lwHelpClose">' + t.close + '</button></div><div id="lwHelpLog" aria-live="polite"></div>' + (showLiveChatBtn ? '<button type="button" id="lwHelpChatBtn">' + chatLabel + "</button>" : "") + '<form id="lwHelpForm" autocomplete="off"><input id="lwHelpInput" type="text" maxlength="240" placeholder="' + t.placeholder.replace(/"/g, "&quot;") + '"><button type="submit">' + t.send + "</button></form>";
  var log = null;
  var input = null;
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function addUser(text) {
    var b = el("div", "bubble me");
    b.textContent = text;
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
  }
  function addBotFromResult(res) {
    var b = el("div", "bubble");
    var p = el("div", "", "");
    p.textContent = res && res.answer ? res.answer : t.empty;
    b.appendChild(p);
    var meta = el("div", "meta");
    if (res.action && res.action.kind === "liveChat") {
      var start = document.createElement("button");
      start.type = "button";
      start.className = "chip";
      start.textContent = res.action.label || t.liveChat;
      start.addEventListener("click", function() {
        if (window.LotwiseChat && typeof window.LotwiseChat.openConfirm === "function") {
          window.LotwiseChat.openConfirm();
        }
      });
      meta.appendChild(start);
    }
    if (res.link) {
      var a = document.createElement("a");
      a.className = "hl";
      a.href = res.link.href;
      a.textContent = res.link.label;
      meta.appendChild(a);
    }
    if (res.related && res.related.length) {
      for (var i = 0; i < res.related.length; i++) {
        (function(item) {
          var c = document.createElement("button");
          c.type = "button";
          c.className = "chip";
          c.textContent = item.q;
          c.addEventListener("click", function() {
            submit(item.q);
          });
          meta.appendChild(c);
        })(res.related[i]);
      }
    }
    if (meta.childNodes.length) b.appendChild(meta);
    log.appendChild(b);
    log.scrollTop = log.scrollHeight;
  }
  function showStarters() {
    log.innerHTML = "";
    var wrap = el("div", "bubble");
    var intro = el("div", "", "");
    intro.textContent = t.title;
    wrap.appendChild(intro);
    var meta = el("div", "meta");
    for (var i = 0; i < t.starters.length; i++) {
      (function(q, id) {
        var c = document.createElement("button");
        c.type = "button";
        c.className = "chip";
        c.textContent = q;
        c.dataset.helpId = id;
        c.addEventListener("click", function() {
          submit(q);
        });
        meta.appendChild(c);
      })(t.starters[i], STARTER_IDS[i]);
    }
    wrap.appendChild(meta);
    log.appendChild(wrap);
  }
  function submit(text) {
    var q = String(text || "").trim();
    if (!q) return;
    addUser(q);
    addBotFromResult(ask(q));
    if (input) input.value = "";
  }
  function openPanel() {
    panel.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    if (!log.childNodes.length) showStarters();
    if (input) input.focus();
  }
  function closePanel() {
    panel.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    if (log) log.innerHTML = "";
  }
  function mount() {
    document.body.appendChild(btn);
    document.body.appendChild(panel);
    log = panel.querySelector("#lwHelpLog");
    input = panel.querySelector("#lwHelpInput");
    btn.addEventListener("click", function() {
      if (panel.hidden) openPanel();
      else closePanel();
    });
    panel.querySelector("#lwHelpClose").addEventListener("click", closePanel);
    var chatBtn = panel.querySelector("#lwHelpChatBtn");
    if (chatBtn) {
      chatBtn.addEventListener("click", function() {
        if (window.LotwiseChat && typeof window.LotwiseChat.openConfirm === "function") {
          window.LotwiseChat.openConfirm();
        }
      });
    }
    panel.querySelector("#lwHelpForm").addEventListener("submit", function(e) {
      e.preventDefault();
      submit(input.value);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
