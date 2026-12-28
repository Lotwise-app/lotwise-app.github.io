/**
 * Offline help assistant – keyword/fuzzy search over LOTWISE_HELP_DATA.
 * No network, no persistence (messages only while the panel is open).
 */
(function () {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  if (lang.indexOf("pt") === 0) lang = "pt"; else lang = lang.slice(0, 2);
  if (["en","de","tr","ar","es","ru","pt"].indexOf(lang) < 0) lang = "en";

  var I18N = {
    en: {
      ask: "Questions?",
      askShort: "?",
      title: "Help",
      placeholder: "Ask about risk, Replay, journal…",
      send: "Ask",
      close: "Close",
      openLink: "Open",
      related: "Related",
      empty: "I don’t have an answer for that. Write to us on the Contact page.",
      contact: "Go to Contact →",
      refuse: "Lotwise does not give trading recommendations or signals. I can explain how to calculate your risk instead.",
      calcLink: "Open calculator →",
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
      placeholder: "Frage zu Risiko, Replay, Journal…",
      send: "Fragen",
      close: "Schließen",
      openLink: "Öffnen",
      related: "Ähnlich",
      empty: "Dazu habe ich keine Antwort. Schreib uns über die Kontaktseite.",
      contact: "Zum Kontakt →",
      refuse: "Lotwise gibt keine Trading-Empfehlungen oder Signale. Ich kann dir aber erklären, wie du dein Risiko berechnest.",
      calcLink: "Rechner öffnen →",
      liveChat: "Live-Chat starten",
      starters: [
        "Wie berechne ich die Positionsgröße?",
        "Was ist Liquidation?",
        "Wie übe ich mit Replay?",
        "Ist das echtes Geld?"
      ]
    },
    tr: {
      ask: "Sorular?",
      askShort: "?",
      title: "Yardım",
      placeholder: "Risk, Replay, günlük hakkında sorun…",
      send: "Sor",
      close: "Kapat",
      openLink: "Aç",
      related: "Benzer",
      empty: "Buna yanıtım yok. Bize İletişim sayfasından yazın.",
      contact: "İletişime git →",
      refuse: "Lotwise alım-satım önerisi veya sinyal vermez. Bunun yerine riskini nasıl hesaplayacağını anlatabilirim.",
      calcLink: "Hesaplayıcıyı aç →",
      liveChat: "Canlı sohbeti başlat",
      starters: [
        "Pozisyon büyüklüğünü nasıl hesaplarım?",
        "Likidasyon nedir?",
        "Replay ile nasıl pratik yaparım?",
        "Bu gerçek para mı?"
      ]
    },
    ar: {
      ask: "أسئلة؟",
      askShort: "؟",
      title: "المساعدة",
      placeholder: "اسأل عن المخاطرة أو Replay أو اليومية…",
      send: "اسأل",
      close: "إغلاق",
      openLink: "فتح",
      related: "ذات صلة",
      empty: "ليس لدي إجابة على ذلك. راسلنا من صفحة اتصل بنا.",
      contact: "إلى اتصل بنا ←",
      refuse: "لا يقدّم Lotwise توصيات تداول أو إشارات. يمكنني أن أشرح كيف تحسب مخاطرتك بدلًا من ذلك.",
      calcLink: "افتح الحاسبة ←",
      liveChat: "بدء المحادثة المباشرة",
      starters: []
    },
    es: {
      ask: "¿Preguntas?",
      askShort: "?",
      title: "Ayuda",
      placeholder: "Pregunta sobre riesgo, Replay, diario…",
      send: "Preguntar",
      close: "Cerrar",
      openLink: "Abrir",
      related: "Relacionado",
      empty: "No tengo respuesta para eso. Escríbenos en la página de Contacto.",
      contact: "Ir a Contacto →",
      refuse: "Lotwise no da recomendaciones ni señales de trading. Puedo explicarte cómo calcular tu riesgo.",
      calcLink: "Abrir calculadora →",
      liveChat: "Iniciar chat en vivo",
      starters: []
    },
    ru: {
      ask: "Вопросы?",
      askShort: "?",
      title: "Справка",
      placeholder: "Спросите о риске, Replay, журнале…",
      send: "Спросить",
      close: "Закрыть",
      openLink: "Открыть",
      related: "Похожие",
      empty: "У меня нет ответа на это. Напишите нам на странице «Контакты».",
      contact: "К контактам →",
      refuse: "Lotwise не даёт торговых рекомендаций и сигналов. Могу объяснить, как рассчитать риск.",
      calcLink: "Открыть калькулятор →",
      liveChat: "Начать онлайн-чат",
      starters: []
    },
    pt: {
      ask: "Dúvidas?",
      askShort: "?",
      title: "Ajuda",
      placeholder: "Pergunte sobre risco, Replay, diário…",
      send: "Perguntar",
      close: "Fechar",
      openLink: "Abrir",
      related: "Relacionado",
      empty: "Não tenho resposta para isso. Escreva na página de Contato.",
      contact: "Ir para Contato →",
      refuse: "O Lotwise não dá recomendações nem sinais de trading. Posso explicar como calcular seu risco.",
      calcLink: "Abrir calculadora →",
      liveChat: "Iniciar chat ao vivo",
      starters: []
    }
  };
  var t = I18N[lang] || I18N.en;

  var STARTER_IDS = ["position-size", "liquidation", "replay-practice", "paper-vs-real"];
  function fillStarters() {
    var data = typeof LOTWISE_HELP_DATA !== "undefined" ? LOTWISE_HELP_DATA : [];
    t.starters = STARTER_IDS.map(function (id) {
      for (var i = 0; i < data.length; i++) {
        if (data[i].id === id && data[i].q && data[i].q[lang]) return data[i].q[lang];
      }
      return null;
    }).filter(Boolean);
    if (!t.starters.length && I18N.en.starters) t.starters = I18N.en.starters.slice();
  }

  // Matched against fold()-ed text (ASCII-ish, no diacritics).
  var REFUSE_RE = new RegExp("(?:^|[^a-z0-9\\u00c0-\\u024f\\u0400-\\u04ff\\u0600-\\u06ff])(?:" + [
    "buy", "sell", "long this", "short this", "signal", "signals", "which coin", "what coin", "will it rise", "going to moon", "prediction", "prognose", "forecast",
    "kaufen", "verkaufen", "welcher coin", "welche coin", "steigt", "signale", "empfehlung",
    "satin al", "satinal", "hangi coin", "yukselir", "tahmin", "sinyal",
    "comprar", "vender", "compro", "vendo", "senal", "senales", "que moneda", "cual moneda", "va a subir", "subira", "prediccion", "pronostico", "recomendacion",
    "sinal", "sinais", "qual moeda", "vai subir", "previsao", "recomendacao",
    "купить", "куплю", "продать", "продам", "сигнал", "сигналы", "какую монету", "какой коин", "вырастет", "прогноз", "рекомендация",
    "اشتري", "شراء", "ابيع", "بيع", "اشاره", "اشارات", "توصيه", "توصيات", "توقع", "سيرتفع", "اي عمله"
  ].join("|") + ")(?:[^a-z0-9\\u00c0-\\u024f\\u0400-\\u04ff\\u0600-\\u06ff]|$)");
  function matchLangs() {
    var out = ["en", "de", "tr"];
    if (out.indexOf(lang) < 0 && /^(ar|es|ru|pt)$/.test(lang)) out.push(lang);
    return out;
  }
  /* Everyday words people type that the knowledge base spells differently (folded form → added search words). */
  var SYN = {
    "плечо": "кредитное плечо leverage", "плеча": "кредитное плечо leverage", "стоп": "стоп-лосс stop-loss", "лоты": "лот lot", "лотов": "лот lot",
    "ликвидация": "liquidation", "ликвидации": "liquidation", "журнал": "journal", "бэкап": "резервная копия backup", "учителя": "учитель teacher", "учителей": "учитель teacher", "учитель": "teacher", "копия": "резервная копия backup",
    "apalancamiento": "leverage", "profesor": "teacher", "profesores": "profesor teacher", "palanca": "apalancamiento leverage", "lotes": "lote lot", "copia": "copia de seguridad copia de seguranca backup", "respaldo": "copia de seguridad backup",
    "alavancagem": "leverage", "professor": "teacher", "professores": "professor teacher", "alavanca": "alavancagem leverage",
    "ستوب": "وقف الخسارة stop-loss", "رافعه": "الرافعة المالية leverage", "لوت": "اللوت lot", "تصفيه": "liquidation", "نسخه": "نسخة احتياطية backup",
    "يوميات": "journal", "معلم": "teacher", "المعلم": "teacher", "مدرس": "teacher", "مارجن": "الهامش margin", "هامش": "margin"
  };

  function fold(s) {
    return String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ß/g, "ss")
      .replace(/[\u064b-\u065f\u0670\u0640]/g, "")
      .replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627")
      .replace(/\u0629/g, "\u0647")
      .replace(/\u0649/g, "\u064a")
      .replace(/\u0451/g, "\u0435")
      .replace(/[^\u0030-\u0039a-z\u00c0-\u024f\u0400-\u04ff\u0600-\u06ff%:+.\s\-]/gi, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/(^|\s)\u0627\u0644(?=[\u0600-\u06ff]{3})/g, "$1");
  }

  /* Question words that auto-generated ar/es/ru/pt keywords contain; they must not decide a match. */
  var STOP = {};
  ("اين كيف ماذا لماذا متى هذا هذه هل يمكن " +
    "que como donde cual por para una uno los las del mis porque puedo " +
    "onde qual uma dos das meus minha meu posso " +
    "что как где это для мой мои моя почему какой какая можно").split(" ").forEach(function (w) { STOP[w] = 1; });

  function withSynonyms(q) {
    var extra = [];
    fold(q).split(" ").forEach(function (w) { if (SYN[w]) extra.push(SYN[w]); });
    return extra.length ? q + " " + extra.join(" ") : q;
  }

  function tokens(s) {
    return fold(s).split(" ").filter(function (w) { return w.length > 1; });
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
      // Avoid "lot" matching inside "lotwise" and similar false friends.
      if (shorter >= 4 && longer - shorter <= 3 &&
          (h.indexOf(qTok) === 0 || qTok.indexOf(h) === 0)) {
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
    matchLangs().forEach(function (L) {
      if (entry.q && entry.q[L]) parts.push(entry.q[L]);
      if (entry.a && entry.a[L]) parts.push(entry.a[L]);
      var kw = entry.keywords && entry.keywords[L];
      if (kw && kw.length) parts.push(kw.join(" "));
    });
    var hay = fold(parts.join(" "));
    try { Object.defineProperty(entry, "__lwHay", { value: hay, enumerable: false }); } catch (e) {}
    return hay;
  }

  function scoreEntry(query, entry) {
    var qFold = fold(query);
    if (!qFold) return 0;
    var qPad = " " + qFold + " ";
    var strictKw = /^(ar|es|ru|pt)$/.test(lang);
    var qToks = tokens(query).filter(function (w) { return w.length >= 3 && !STOP[w]; });
    var hay = entryText(entry);
    var hayToks = hay.split(" ").filter(Boolean);
    var score = 0;
    matchLangs().forEach(function (L) {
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
    matchLangs().forEach(function (L) {
      var kw = (entry.keywords && entry.keywords[L]) || [];
      for (var k = 0; k < kw.length; k++) {
        var kf = fold(kw[k]);
        if (!kf || STOP[kf]) continue;
        /* On ar/es/ru/pt pages short keywords ("pro", "de") only count as whole words; en/de/tr keep stem matching ("liq"). */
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
    var ranked = data.map(function (e) {
      /* Knowledge-lesson entries carry weight < 1 so the hand-written answers win ties. */
      var w = typeof e.weight === "number" ? e.weight : 1;
      return { entry: e, score: scoreEntry(withSynonyms(query), e) * w };
    }).filter(function (x) { return x.score >= 2.5; });
    ranked.sort(function (a, b) { return b.score - a.score; });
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
    if (q.indexOf("دردشة") >= 0 || String(query).indexOf("دردشة") >= 0) return true;
    if (/\bчат\b/.test(q) || String(query).toLowerCase().indexOf("чат") >= 0) return true;
    return false;
  }

  function isChatConfigured() {
    return typeof window.LotwiseChat !== "undefined" &&
      window.LotwiseChat.available && window.LotwiseChat.available();
  }

  function chatAnswerCopy() {
    var map = {
      en: "You can start the live chat from here. It uses tawk.to and loads only after you confirm.",
      de: "Du kannst den Live-Chat hier starten. Er nutzt tawk.to und lädt erst nach deiner Bestätigung.",
      tr: "Canlı sohbeti buradan başlatabilirsiniz. tawk.to kullanır ve yalnızca onayınızdan sonra yüklenir.",
      ar: "يمكنك بدء المحادثة المباشرة من هنا. تستخدم tawk.to وتُحمَّل فقط بعد موافقتك.",
      es: "Puedes iniciar el chat en vivo desde aquí. Usa tawk.to y solo carga después de confirmar.",
      ru: "Онлайн-чат можно начать здесь. Он использует tawk.to и загружается только после подтверждения.",
      pt: "Você pode iniciar o chat ao vivo aqui. Ele usa o tawk.to e só carrega depois da confirmação."
    };
    return map[lang] || map.en;
  }

  function chatUnavailableCopy() {
    var map = {
      en: "Live chat is not available right now. Send a direct message on TikTok (@lotwise_official).",
      de: "Ein Live-Chat ist gerade nicht verfügbar. Schreib eine Direktnachricht auf TikTok (@lotwise_official).",
      tr: "Canlı sohbet şu anda kullanılamıyor. TikTok'ta doğrudan mesaj gönderin (@lotwise_official).",
      ar: "المحادثة المباشرة غير متاحة حالياً. أرسل رسالة مباشرة على TikTok ‏(‎@lotwise_official‎).",
      es: "El chat en vivo no está disponible ahora. Envía un mensaje directo en TikTok (@lotwise_official).",
      ru: "Онлайн-чат сейчас недоступен. Напишите личное сообщение в TikTok (@lotwise_official).",
      pt: "O chat ao vivo não está disponível agora. Envie uma mensagem direta no TikTok (@lotwise_official)."
    };
    return map[lang] || map.en;
  }

  function emptyResult(query) {
    return {
      type: "empty",
      query: query || "",
      answer: t.empty,
      link: { href: localePath("/kontakt/"), label: t.contact }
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
        link: { href: localePath("/calculator/"), label: t.calcLink }
      };
    }
    // Live-chat intent: action button when configured, else contact — never a circular tip.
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
        link: { href: localePath("/kontakt/"), label: t.contact }
      };
    }
    var hits = search(q, 5);
    if (!hits.length) return emptyResult(q);
    var best = hits[0].entry;
    var answer = (best.a && (best.a[lang] || best.a.en)) || "";
    if (!String(answer).trim()) return emptyResult(q);
    var related = [];
    var seen = {};
    seen[best.id] = true;
    var relIds = best.related || [];
    for (var i = 0; i < relIds.length && related.length < 2; i++) {
      var r = byId(relIds[i]);
      if (r && !seen[r.id]) { related.push(r); seen[r.id] = true; }
    }
    for (var j = 1; j < hits.length && related.length < 2; j++) {
      var e = hits[j].entry;
      if (!seen[e.id]) { related.push(e); seen[e.id] = true; }
    }
    return {
      type: "hit",
      query: q,
      entry: best,
      answer: answer,
      question: best.q[lang] || best.q.en,
      link: best.link ? {
        href: localePath(best.link.path || best.link.href),
        label: (best.link.label && (best.link.label[lang] || best.link.label.en)) || t.openLink
      } : null,
      related: related.map(function (r) {
        return { id: r.id, q: r.q[lang] || r.q.en };
      }),
      score: hits[0].score
    };
  }

  window.LotwiseHelp = {
    lang: lang,
    search: search,
    ask: ask,
    isRefuse: isRefuse,
    isChatQuery: isChatQuery,
    localePath: localePath,
    dataCount: function () {
      return (typeof LOTWISE_HELP_DATA !== "undefined") ? LOTWISE_HELP_DATA.length : 0;
    }
  };

  fillStarters();

  /* ---------- UI ---------- */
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
  var chatLabel = (window.LotwiseChat && window.LotwiseChat.helpLabel && window.LotwiseChat.helpLabel()) || t.liveChat;
  panel.innerHTML =
    '<div id="lwHelpHead"><h2>' + t.title + '</h2><button type="button" id="lwHelpClose">' + t.close + "</button></div>" +
    '<div id="lwHelpLog" aria-live="polite"></div>' +
    (showLiveChatBtn ? '<button type="button" id="lwHelpChatBtn">' + chatLabel + "</button>" : "") +
    '<form id="lwHelpForm" autocomplete="off"><input id="lwHelpInput" type="text" maxlength="240" placeholder="' +
    t.placeholder.replace(/"/g, "&quot;") + '"><button type="submit">' + t.send + "</button></form>";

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
    p.textContent = (res && res.answer) ? res.answer : t.empty;
    b.appendChild(p);
    var meta = el("div", "meta");
    if (res.action && res.action.kind === "liveChat") {
      var start = document.createElement("button");
      start.type = "button";
      start.className = "chip";
      start.textContent = res.action.label || t.liveChat;
      start.addEventListener("click", function () {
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
        (function (item) {
          var c = document.createElement("button");
          c.type = "button";
          c.className = "chip";
          c.textContent = item.q;
          c.addEventListener("click", function () { submit(item.q); });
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
      (function (q, id) {
        var c = document.createElement("button");
        c.type = "button";
        c.className = "chip";
        c.textContent = q;
        c.dataset.helpId = id;
        c.addEventListener("click", function () { submit(q); });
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
    // Clear transcript on close – nothing persisted
    if (log) log.innerHTML = "";
  }

  function mount() {
    document.body.appendChild(btn);
    document.body.appendChild(panel);
    log = panel.querySelector("#lwHelpLog");
    input = panel.querySelector("#lwHelpInput");
    btn.addEventListener("click", function () {
      if (panel.hidden) openPanel();
      else closePanel();
    });
    panel.querySelector("#lwHelpClose").addEventListener("click", closePanel);
    var chatBtn = panel.querySelector("#lwHelpChatBtn");
    if (chatBtn) {
      chatBtn.addEventListener("click", function () {
        if (window.LotwiseChat && typeof window.LotwiseChat.openConfirm === "function") {
          window.LotwiseChat.openConfirm();
        }
      });
    }
    panel.querySelector("#lwHelpForm").addEventListener("submit", function (e) {
      e.preventDefault();
      submit(input.value);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
