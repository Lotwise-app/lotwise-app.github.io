/* Generated from src/ – do not edit, run npm run build */
var LotwisePatPractice = (function(root) {
  "use strict";
  var U = root.LotwisePatLibUI, CP = root.LotwiseChartPatterns, CA = root.LotwiseCandles, N = root.LotwisePatI18n, R = root.LotwiseCandleRules;
  var STORE = "lw_pat50", ROUND = 50;
  var TX = {
    en: {
      title: "Pattern cheat sheet & practice",
      lead: "All chart and candle patterns on one page – every picture from real candles, checked by the same detector as the chart. Then practise: recognise the pattern and the reading its rule card names.",
      tSheet: "Cheat sheet",
      tRecog: "Recognise patterns",
      tFifty: "50 patterns",
      print: "Print",
      png: "Share as image (PNG)",
      pngDone: "Image saved.",
      pngShared: "Shared.",
      chart: "Chart patterns",
      candle: "Candle patterns",
      noReal: "No real example in the 2021–2024 archive – rule only.",
      qName: "Which pattern is this?",
      qRead: "Which reading does the rule card name?",
      long: "Long reading",
      short: "Short reading",
      none: "No direction (indecision)",
      check: "Check",
      next: "Next",
      right: "Right",
      wrong: "Not quite",
      card: "Rule card",
      yours: "Your answer",
      score: "{x} of {y} points",
      progress: "Question {i} of {n}",
      done: "Round finished: {x} of {y} points ({p} %).",
      best: "Your best round: {x} of {y}.",
      again: "New round",
      weak: "Look at these rule cards again:",
      start: "Start round",
      fiftyLead: "50 real examples, 2 points each (name + reading). Graded against the rule card. Saved only in this browser.",
      recogLead: "Endless practice with real examples. Tap an answer, then compare with the rule card.",
      src: "Pictures: real candles (Binance archive, 2021–2024), lines from the Lotwise detectors. A learning aid – a model's reading, not a signal.",
      course: "Back to course stage 10"
    },
    de: {
      title: "Muster-Spickzettel & Übung",
      lead: "Alle Chart- und Kerzenmuster auf einer Seite – jedes Bild aus echten Kerzen, geprüft mit demselben Detektor wie im Chart. Danach üben: Muster erkennen und die Lesart, die die Regelkarte nennt.",
      tSheet: "Spickzettel",
      tRecog: "Muster erkennen",
      tFifty: "50 Muster",
      print: "Drucken",
      png: "Als Bild teilen (PNG)",
      pngDone: "Bild gespeichert.",
      pngShared: "Geteilt.",
      chart: "Chartmuster",
      candle: "Kerzenmuster",
      noReal: "Kein echtes Beispiel im Archiv 2021–2024 – nur die Regel.",
      qName: "Welches Muster ist das?",
      qRead: "Welche Lesart nennt die Regelkarte?",
      long: "Long-Lesart",
      short: "Short-Lesart",
      none: "Keine Richtung (Unentschlossenheit)",
      check: "Prüfen",
      next: "Weiter",
      right: "Richtig",
      wrong: "Nicht ganz",
      card: "Regelkarte",
      yours: "Deine Antwort",
      score: "{x} von {y} Punkten",
      progress: "Frage {i} von {n}",
      done: "Runde fertig: {x} von {y} Punkten ({p} %).",
      best: "Deine beste Runde: {x} von {y}.",
      again: "Neue Runde",
      weak: "Diese Regelkarten noch einmal ansehen:",
      start: "Runde starten",
      fiftyLead: "50 echte Beispiele, je 2 Punkte (Name + Lesart). Bewertet nach der Regelkarte. Gespeichert nur in diesem Browser.",
      recogLead: "Endlos üben mit echten Beispielen. Antwort antippen, dann mit der Regelkarte vergleichen.",
      src: "Bilder: echte Kerzen (Binance-Archiv, 2021–2024), Linien aus den Lotwise-Detektoren. Lernhilfe – Lesart eines Modells, kein Signal.",
      course: "Zurück zu Kursstufe 10"
    },
    tr: {
      title: "Formasyon kopya kâğıdı ve alıştırma",
      lead: "Tüm grafik ve mum formasyonları tek sayfada – her resim gerçek mumlardan, grafikteki aynı dedektörle kontrol edildi. Sonra alıştırma: formasyonu ve kural kartının belirttiği okumayı tanı.",
      tSheet: "Kopya kâğıdı",
      tRecog: "Formasyon tanı",
      tFifty: "50 formasyon",
      print: "Yazdır",
      png: "Resim olarak paylaş (PNG)",
      pngDone: "Resim kaydedildi.",
      pngShared: "Paylaşıldı.",
      chart: "Grafik formasyonları",
      candle: "Mum formasyonları",
      noReal: "2021–2024 arşivinde gerçek örnek yok – yalnızca kural.",
      qName: "Bu hangi formasyon?",
      qRead: "Kural kartı hangi okumayı belirtiyor?",
      long: "Long okuması",
      short: "Short okuması",
      none: "Yön yok (kararsızlık)",
      check: "Kontrol et",
      next: "İleri",
      right: "Doğru",
      wrong: "Tam değil",
      card: "Kural kartı",
      yours: "Cevabın",
      score: "{y} puandan {x}",
      progress: "Soru {i} / {n}",
      done: "Tur bitti: {y} puandan {x} (%{p}).",
      best: "En iyi turun: {y} puandan {x}.",
      again: "Yeni tur",
      weak: "Bu kural kartlarına tekrar bak:",
      start: "Turu başlat",
      fiftyLead: "50 gerçek örnek, her biri 2 puan (ad + okuma). Kural kartına göre puanlanır. Yalnızca bu tarayıcıda kaydedilir.",
      recogLead: "Gerçek örneklerle sınırsız alıştırma. Bir cevaba dokun, sonra kural kartıyla karşılaştır.",
      src: "Resimler: gerçek mumlar (Binance arşivi, 2021–2024), çizgiler Lotwise dedektörlerinden. Öğrenme yardımı – bir modelin okuması, sinyal değil.",
      course: "Kurs aşaması 10'a dön"
    },
    ar: {
      title: "ورقة مراجعة الأنماط والتمرين",
      lead: "كل أنماط الرسم والشموع في صفحة واحدة – كل صورة من شموع حقيقية، فُحصت بالكاشف نفسه المستخدم في الرسم. ثم تمرّن: تعرّف على النمط والقراءة التي تذكرها بطاقة القاعدة.",
      tSheet: "ورقة المراجعة",
      tRecog: "تعرّف على الأنماط",
      tFifty: "50 نمطًا",
      print: "طباعة",
      png: "مشاركة كصورة (PNG)",
      pngDone: "تم حفظ الصورة.",
      pngShared: "تمت المشاركة.",
      chart: "أنماط الرسم",
      candle: "أنماط الشموع",
      noReal: "لا يوجد مثال حقيقي في أرشيف 2021–2024 – القاعدة فقط.",
      qName: "ما هذا النمط؟",
      qRead: "ما القراءة التي تذكرها بطاقة القاعدة؟",
      long: "قراءة الشراء (Long)",
      short: "قراءة البيع (Short)",
      none: "بلا اتجاه (تردد)",
      check: "تحقّق",
      next: "التالي",
      right: "صحيح",
      wrong: "ليس تمامًا",
      card: "بطاقة القاعدة",
      yours: "إجابتك",
      score: "{x} من {y} نقطة",
      progress: "السؤال {i} من {n}",
      done: "انتهت الجولة: {x} من {y} نقطة ({p} %).",
      best: "أفضل جولة لك: {x} من {y}.",
      again: "جولة جديدة",
      weak: "راجع بطاقات القواعد هذه مرة أخرى:",
      start: "ابدأ الجولة",
      fiftyLead: "50 مثالًا حقيقيًا، لكل منها نقطتان (الاسم + القراءة). التقييم حسب بطاقة القاعدة. يُحفظ في هذا المتصفح فقط.",
      recogLead: "تمرين بلا نهاية بأمثلة حقيقية. اضغط إجابة ثم قارنها ببطاقة القاعدة.",
      src: "الصور: شموع حقيقية (أرشيف Binance، 2021–2024)، والخطوط من كواشف Lotwise. أداة تعلّم – قراءة نموذج، ليست إشارة.",
      course: "العودة إلى المرحلة 10"
    },
    es: {
      title: "Chuleta de patrones y práctica",
      lead: "Todos los patrones de gráfico y de velas en una página – cada imagen de velas reales, comprobada con el mismo detector que el gráfico. Luego practica: reconoce el patrón y la lectura que indica su ficha de reglas.",
      tSheet: "Chuleta",
      tRecog: "Reconocer patrones",
      tFifty: "50 patrones",
      print: "Imprimir",
      png: "Compartir como imagen (PNG)",
      pngDone: "Imagen guardada.",
      pngShared: "Compartido.",
      chart: "Patrones de gráfico",
      candle: "Patrones de velas",
      noReal: "Sin ejemplo real en el archivo 2021–2024 – solo la regla.",
      qName: "¿Qué patrón es este?",
      qRead: "¿Qué lectura indica la ficha de reglas?",
      long: "Lectura Long",
      short: "Lectura Short",
      none: "Sin dirección (indecisión)",
      check: "Comprobar",
      next: "Siguiente",
      right: "Correcto",
      wrong: "No del todo",
      card: "Ficha de reglas",
      yours: "Tu respuesta",
      score: "{x} de {y} puntos",
      progress: "Pregunta {i} de {n}",
      done: "Ronda terminada: {x} de {y} puntos ({p} %).",
      best: "Tu mejor ronda: {x} de {y}.",
      again: "Nueva ronda",
      weak: "Mira otra vez estas fichas de reglas:",
      start: "Empezar ronda",
      fiftyLead: "50 ejemplos reales, 2 puntos cada uno (nombre + lectura). Evaluado según la ficha de reglas. Guardado solo en este navegador.",
      recogLead: "Práctica sin fin con ejemplos reales. Toca una respuesta y compárala con la ficha de reglas.",
      src: "Imágenes: velas reales (archivo de Binance, 2021–2024), líneas de los detectores de Lotwise. Ayuda de aprendizaje – lectura de un modelo, no una señal.",
      course: "Volver a la etapa 10"
    },
    ru: {
      title: "Шпаргалка по паттернам и практика",
      lead: "Все графические и свечные паттерны на одной странице – каждая картинка из реальных свечей, проверена тем же детектором, что и на графике. Затем практика: узнай паттерн и прочтение, которое называет карточка правила.",
      tSheet: "Шпаргалка",
      tRecog: "Узнай паттерн",
      tFifty: "50 паттернов",
      print: "Печать",
      png: "Поделиться картинкой (PNG)",
      pngDone: "Картинка сохранена.",
      pngShared: "Отправлено.",
      chart: "Графические паттерны",
      candle: "Свечные паттерны",
      noReal: "В архиве 2021–2024 нет реального примера – только правило.",
      qName: "Какой это паттерн?",
      qRead: "Какое прочтение называет карточка правила?",
      long: "Прочтение Long",
      short: "Прочтение Short",
      none: "Без направления (нерешительность)",
      check: "Проверить",
      next: "Дальше",
      right: "Верно",
      wrong: "Не совсем",
      card: "Карточка правила",
      yours: "Твой ответ",
      score: "{x} из {y} баллов",
      progress: "Вопрос {i} из {n}",
      done: "Раунд окончен: {x} из {y} баллов ({p} %).",
      best: "Твой лучший раунд: {x} из {y}.",
      again: "Новый раунд",
      weak: "Посмотри эти карточки правил ещё раз:",
      start: "Начать раунд",
      fiftyLead: "50 реальных примеров, по 2 балла (название + прочтение). Оценка по карточке правила. Сохраняется только в этом браузере.",
      recogLead: "Бесконечная практика на реальных примерах. Нажми ответ, затем сравни с карточкой правила.",
      src: "Картинки: реальные свечи (архив Binance, 2021–2024), линии из детекторов Lotwise. Учебная помощь – прочтение модели, не сигнал.",
      course: "Назад к ступени 10"
    },
    pt: {
      title: "Cola de padrões e prática",
      lead: "Todos os padrões de gráfico e de velas numa página – cada imagem de velas reais, verificada pelo mesmo detector do gráfico. Depois pratique: reconheça o padrão e a leitura que o cartão de regras indica.",
      tSheet: "Cola",
      tRecog: "Reconhecer padrões",
      tFifty: "50 padrões",
      print: "Imprimir",
      png: "Compartilhar como imagem (PNG)",
      pngDone: "Imagem salva.",
      pngShared: "Compartilhado.",
      chart: "Padrões de gráfico",
      candle: "Padrões de velas",
      noReal: "Sem exemplo real no arquivo 2021–2024 – só a regra.",
      qName: "Que padrão é este?",
      qRead: "Que leitura o cartão de regras indica?",
      long: "Leitura Long",
      short: "Leitura Short",
      none: "Sem direção (indecisão)",
      check: "Verificar",
      next: "Próxima",
      right: "Certo",
      wrong: "Não exatamente",
      card: "Cartão de regras",
      yours: "Sua resposta",
      score: "{x} de {y} pontos",
      progress: "Pergunta {i} de {n}",
      done: "Rodada concluída: {x} de {y} pontos ({p} %).",
      best: "Sua melhor rodada: {x} de {y}.",
      again: "Nova rodada",
      weak: "Veja estes cartões de regras de novo:",
      start: "Começar rodada",
      fiftyLead: "50 exemplos reais, 2 pontos cada (nome + leitura). Avaliado pelo cartão de regras. Salvo só neste navegador.",
      recogLead: "Prática sem fim com exemplos reais. Toque numa resposta e compare com o cartão de regras.",
      src: "Imagens: velas reais (arquivo da Binance, 2021–2024), linhas dos detectores da Lotwise. Ajuda de aprendizagem – leitura de um modelo, não um sinal.",
      course: "Voltar à etapa 10"
    }
  };
  function lang(l) {
    return TX[l] ? l : "en";
  }
  function t(l, k, v) {
    var s = TX[lang(l)][k];
    if (s == null) s = TX.en[k];
    return String(s).replace(/\{(\w+)\}/g, function(_, n) {
      return v && v[n] != null ? v[n] : "";
    });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function name(kind, id, l) {
    return kind === "chart" ? N.chartName(id, l) : N.candleName(id, l);
  }
  function rule(kind, id, l) {
    return kind === "chart" ? N.chartRule(id, l) : R.rule(id, l, CA.BY_ID[id].ctx);
  }
  function reading(kind, id, pattern) {
    if (kind === "chart") {
      var d = pattern && (pattern.breakDir || pattern.dir);
      if (d === "up") return "long";
      if (d === "down") return "short";
      var dd = CP.DEF[id][1];
      return dd === "up" ? "long" : dd === "down" ? "short" : "none";
    }
    var cd = CA.BY_ID[id].dir;
    return cd === "bull" ? "long" : cd === "bear" ? "short" : "none";
  }
  function ownSide(kind, id) {
    if (kind === "chart") return CP.DEF[id][1] === "down" ? "short" : "long";
    return CA.BY_ID[id].dir === "bear" ? "short" : "long";
  }
  function pool() {
    var out = [], seen = [];
    function add(kind, id, side) {
      var f = U.figure(kind, id, side, { lang: "en" });
      if (!f || !f.pick || f.pick.mir || f.pick.id !== id) return;
      if (seen.indexOf(f.pick.w) >= 0) return;
      seen.push(f.pick.w);
      out.push({ kind, id, side, read: reading(kind, id, f.pattern) });
    }
    Object.keys(CP.DEF).forEach(function(id) {
      add("chart", id, "long");
      add("chart", id, "short");
    });
    CA.DEF.forEach(function(d) {
      add("candle", d.id, "long");
      add("candle", d.id, "short");
    });
    return out;
  }
  function shuffle(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor((rnd || Math.random)() * (i + 1));
      var x = a[i];
      a[i] = a[j];
      a[j] = x;
    }
    return a;
  }
  function grade(item, ansName, ansRead) {
    var n = ansName === item.id ? 1 : 0, r = ansRead === item.read ? 1 : 0;
    return { name: n, read: r, points: n + r };
  }
  function nameOptions(item, l) {
    var q = U.quiz(item.kind, item.id, l)[0], ids = [];
    var all = item.kind === "chart" ? Object.keys(CP.DEF) : CA.DEF.map(function(d) {
      return d.id;
    });
    q.a.forEach(function(label) {
      for (var i = 0; i < all.length; i++) if (name(item.kind, all[i], l) === label) {
        ids.push(all[i]);
        break;
      }
    });
    return ids.length === 3 ? ids : [item.id];
  }
  function loadStore() {
    try {
      var j = JSON.parse(root.localStorage.getItem(STORE) || "null");
      return j && typeof j === "object" ? j : {};
    } catch (e) {
      return {};
    }
  }
  function saveStore(j) {
    try {
      root.localStorage.setItem(STORE, JSON.stringify(j));
    } catch (e) {
    }
  }
  function sheetItems() {
    var out = [];
    Object.keys(CP.DEF).forEach(function(id) {
      out.push({ kind: "chart", id });
    });
    CA.DEF.forEach(function(d) {
      out.push({ kind: "candle", id: d.id });
    });
    return out;
  }
  function sheetHtml(l) {
    var groups = { chart: [], candle: [] };
    sheetItems().forEach(function(it) {
      var f = U.figure(it.kind, it.id, ownSide(it.kind, it.id), { lang: l });
      groups[it.kind].push('<figure class="ps-item" data-kind="' + it.kind + '" data-id="' + esc(it.id) + '">' + (f ? f.svg : '<p class="pl-noreal">' + esc(t(l, "noReal")) + "</p>") + "<figcaption><b>" + esc(name(it.kind, it.id, l)) + "</b><span>" + esc(rule(it.kind, it.id, l)) + "</span></figcaption></figure>");
    });
    return '<div class="ps-tools no-print"><button type="button" class="btn" id="psPrint">' + esc(t(l, "print")) + '</button><button type="button" class="btn primary" id="psPng">' + esc(t(l, "png")) + '</button><span class="ps-msg" id="psMsg" aria-live="polite"></span></div><h2>' + esc(t(l, "chart")) + '</h2><div class="ps-grid">' + groups.chart.join("") + "</div><h2>" + esc(t(l, "candle")) + '</h2><div class="ps-grid">' + groups.candle.join("") + '</div><p class="ps-src">' + esc(t(l, "src")) + "</p>";
  }
  function sheetCanvas(doc, l) {
    var items = sheetItems(), cols = 4, cw = 330, chh = 206, pad = 16, head = 70, foot = 40;
    var rows = Math.ceil(items.length / cols), cv = doc.createElement("canvas");
    cv.width = pad * 2 + cols * cw;
    cv.height = head + rows * chh + foot;
    var g = cv.getContext("2d");
    g.fillStyle = "#101412";
    g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = "#E4E8E5";
    g.font = "bold 26px system-ui, sans-serif";
    g.fillText("Lotwise – " + t(l, "tSheet"), pad, 40);
    g.font = "13px system-ui, sans-serif";
    g.fillStyle = "#94A3B8";
    g.fillText(t(l, "src"), pad, cv.height - 16);
    var jobs = items.map(function(it, k) {
      var x = pad + k % cols * cw, y = head + Math.floor(k / cols) * chh;
      g.fillStyle = "#E4E8E5";
      g.font = "bold 14px system-ui, sans-serif";
      g.fillText(name(it.kind, it.id, l).slice(0, 40), x + 4, y + 16);
      var f = U.figure(it.kind, it.id, ownSide(it.kind, it.id), { lang: l, bare: false });
      if (!f) {
        g.fillStyle = "#94A3B8";
        g.font = "12px system-ui, sans-serif";
        g.fillText(t(l, "noReal").slice(0, 48), x + 4, y + 40);
        return Promise.resolve();
      }
      return new Promise(function(res) {
        var img = new root.Image();
        img.onload = function() {
          g.drawImage(img, x, y + 24, 320, 168);
          res();
        };
        img.onerror = function() {
          res();
        };
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(f.svg);
      });
    });
    return Promise.all(jobs).then(function() {
      return cv;
    });
  }
  function sharePng(doc, l, msg) {
    return sheetCanvas(doc, l).then(function(cv) {
      return new Promise(function(res) {
        cv.toBlob(function(b) {
          res(b);
        }, "image/png");
      });
    }).then(function(blob) {
      if (!blob) return;
      root.LotwisePatPractice._lastBlob = blob;
      var nameF = "lotwise-pattern-cheat-sheet-" + lang(l) + ".png", file = null, nav = root.navigator;
      try {
        file = new root.File([blob], nameF, { type: "image/png" });
      } catch (e) {
      }
      if (file && nav.canShare && nav.canShare({ files: [file] }) && nav.share) {
        return nav.share({ files: [file], title: "Lotwise" }).then(function() {
          msg.textContent = t(l, "pngShared");
        }, function() {
        });
      }
      var u = URL.createObjectURL(blob), a = doc.createElement("a");
      a.href = u;
      a.download = nameF;
      doc.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function() {
        URL.revokeObjectURL(u);
      }, 4e3);
      msg.textContent = t(l, "pngDone");
    });
  }
  function practice(box, l, n) {
    var doc = box.ownerDocument, all = pool(), list = shuffle(all), pos = 0, pts = 0, miss = {};
    var total = n ? Math.min(n, list.length) : Infinity;
    function q() {
      if (pos >= total) return finish();
      if (pos >= list.length) {
        list = shuffle(all);
        pos = 0;
      }
      var it = list[pos], f = U.figure(it.kind, it.id, it.side, { lang: l, bare: true }), opts = nameOptions(it, l);
      var sel = { name: null, read: null };
      box.innerHTML = (n ? '<p class="ps-prog">' + esc(t(l, "progress", { i: pos + 1, n: total })) + " · " + esc(t(l, "score", { x: pts, y: pos * 2 })) + "</p>" : "") + '<div class="ps-q"><div class="ps-fig">' + (f ? f.svg : "") + "</div><p><b>" + esc(t(l, "qName")) + '</b></p><div class="ps-opts" data-q="name">' + opts.map(function(id) {
        return '<button type="button" class="btn ps-a" data-v="' + esc(id) + '">' + esc(name(it.kind, id, l)) + "</button>";
      }).join("") + "</div><p><b>" + esc(t(l, "qRead")) + '</b></p><div class="ps-opts" data-q="read">' + ["long", "short", "none"].map(function(r) {
        return '<button type="button" class="btn ps-a" data-v="' + r + '">' + esc(t(l, r)) + "</button>";
      }).join("") + '</div><p><button type="button" class="btn primary" id="psCheck" disabled>' + esc(t(l, "check")) + '</button></p><div id="psFb" aria-live="polite"></div></div>';
      box.querySelectorAll(".ps-opts").forEach(function(grp) {
        grp.addEventListener("click", function(e) {
          var b = e.target.closest(".ps-a");
          if (!b || box.querySelector("#psCheck").hasAttribute("data-done")) return;
          grp.querySelectorAll(".ps-a").forEach(function(x) {
            x.classList.toggle("sel", x === b);
            x.setAttribute("aria-pressed", x === b ? "true" : "false");
          });
          sel[grp.getAttribute("data-q")] = b.getAttribute("data-v");
          box.querySelector("#psCheck").disabled = !(sel.name && sel.read);
        });
      });
      box.querySelector("#psCheck").addEventListener("click", function() {
        var btn = this;
        if (btn.hasAttribute("data-done")) {
          pos++;
          q();
          return;
        }
        var gr = grade(it, sel.name, sel.read);
        pts += gr.points;
        if (gr.points < 2) miss[it.kind + ":" + it.id] = it;
        box.querySelectorAll('.ps-opts[data-q="name"] .ps-a').forEach(function(x) {
          var v = x.getAttribute("data-v");
          if (v === it.id) x.classList.add("ok");
          else if (v === sel.name) x.classList.add("no");
        });
        box.querySelectorAll('.ps-opts[data-q="read"] .ps-a').forEach(function(x) {
          var v = x.getAttribute("data-v");
          if (v === it.read) x.classList.add("ok");
          else if (v === sel.read) x.classList.add("no");
        });
        var full = U.figure(it.kind, it.id, it.side, { lang: l });
        box.querySelector("#psFb").innerHTML = '<p class="' + (gr.points === 2 ? "ps-ok" : "ps-no") + '"><b>' + esc(gr.points === 2 ? t(l, "right") : t(l, "wrong")) + "</b> · " + esc(t(l, "score", { x: gr.points, y: 2 })) + "</p>" + (full ? '<div class="ps-fig">' + full.svg + '<p class="pl-cap">' + esc(full.caption) + "</p></div>" : "") + '<div class="ps-card"><h4>' + esc(t(l, "card")) + ": " + esc(name(it.kind, it.id, l)) + "</h4><p>" + esc(rule(it.kind, it.id, l)) + "</p><p><b>" + esc(t(l, it.read)) + "</b></p></div>";
        btn.textContent = t(l, "next");
        btn.setAttribute("data-done", "1");
      });
    }
    function finish() {
      var st = loadStore(), y = total * 2;
      st.last = { x: pts, y, at: Date.now() };
      if (!st.best || pts > st.best.x) st.best = { x: pts, y, at: Date.now() };
      saveStore(st);
      var weak = Object.keys(miss).map(function(k) {
        var it = miss[k];
        return "<li><b>" + esc(name(it.kind, it.id, l)) + "</b> – " + esc(rule(it.kind, it.id, l)) + "</li>";
      });
      box.innerHTML = '<p class="ps-done"><b>' + esc(t(l, "done", { x: pts, y, p: Math.round(pts / y * 100) })) + "</b></p><p>" + esc(t(l, "best", { x: st.best.x, y: st.best.y })) + "</p>" + (weak.length ? "<p>" + esc(t(l, "weak")) + '</p><ul class="ps-weak">' + weak.join("") + "</ul>" : "") + '<p><button type="button" class="btn primary" id="psAgain">' + esc(t(l, "again")) + "</button></p>";
      box.querySelector("#psAgain").addEventListener("click", function() {
        practice(box, l, n);
      });
    }
    q();
  }
  function mount(rootEl, l) {
    var doc = rootEl.ownerDocument;
    if (!U || !CP || !CA) return;
    l = lang(l);
    var tabs = [["sheet", t(l, "tSheet")], ["recog", t(l, "tRecog")], ["fifty", t(l, "tFifty")]];
    var st = loadStore();
    rootEl.innerHTML = "<h1>" + esc(t(l, "title")) + '</h1><p class="lead">' + esc(t(l, "lead")) + '</p><div class="ps-tabs no-print" role="tablist">' + tabs.map(function(x, k) {
      return '<button type="button" role="tab" class="btn ps-tab" id="psTab_' + x[0] + '" aria-selected="' + (k === 0) + '" data-tab="' + x[0] + '">' + esc(x[1]) + "</button>";
    }).join("") + '</div><section id="psSheet" data-pane="sheet">' + sheetHtml(l) + '</section><section id="psRecog" data-pane="recog" hidden><p>' + esc(t(l, "recogLead")) + '</p><div class="ps-box" id="psRecogBox"></div></section><section id="psFifty" data-pane="fifty" hidden><p>' + esc(t(l, "fiftyLead")) + "</p>" + (st.best ? "<p>" + esc(t(l, "best", { x: st.best.x, y: st.best.y })) + "</p>" : "") + '<div class="ps-box" id="psFiftyBox"><button type="button" class="btn primary" id="psStart">' + esc(t(l, "start")) + '</button></div></section><p class="no-print"><a class="btn" href="../10/">' + esc(t(l, "course")) + "</a></p>";
    var started = {};
    function show(tab) {
      rootEl.querySelectorAll(".ps-tab").forEach(function(b) {
        b.setAttribute("aria-selected", b.getAttribute("data-tab") === tab ? "true" : "false");
      });
      rootEl.querySelectorAll("[data-pane]").forEach(function(p) {
        p.hidden = p.getAttribute("data-pane") !== tab;
      });
      if (tab === "recog" && !started.recog) {
        started.recog = 1;
        practice(rootEl.querySelector("#psRecogBox"), l, 0);
      }
    }
    rootEl.querySelectorAll(".ps-tab").forEach(function(b) {
      b.addEventListener("click", function() {
        show(b.getAttribute("data-tab"));
        try {
          history.replaceState(null, "", "#" + b.getAttribute("data-tab"));
        } catch (e) {
        }
      });
    });
    rootEl.querySelector("#psStart").addEventListener("click", function() {
      practice(rootEl.querySelector("#psFiftyBox"), l, ROUND);
    });
    rootEl.querySelector("#psPrint").addEventListener("click", function() {
      root.print();
    });
    rootEl.querySelector("#psPng").addEventListener("click", function() {
      sharePng(doc, l, rootEl.querySelector("#psMsg"));
    });
    var h = (root.location && root.location.hash || "").slice(1);
    if (h === "recog" || h === "fifty") show(h);
  }
  return {
    TX,
    t,
    pool,
    grade,
    reading,
    ownSide,
    nameOptions,
    sheetHtml,
    sheetItems,
    sheetCanvas,
    mount,
    shuffle,
    ROUND,
    STORE
  };
})(typeof window !== "undefined" ? window : globalThis);
if (typeof module !== "undefined" && module.exports) module.exports = LotwisePatPractice;
else if (typeof document !== "undefined") (function() {
  function boot() {
    if (!document.body || document.body.getAttribute("data-learn-page") !== "patterns") return;
    var el = document.getElementById("learnRoot");
    if (el) LotwisePatPractice.mount(el, (document.documentElement.lang || "en").slice(0, 2));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
