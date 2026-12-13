/* Generated from src/ – do not edit, run npm run build */
var LotwisePatPractice = (function(root) {
  "use strict";
  var U = root.LotwisePatLibUI, CP = root.LotwiseChartPatterns, CA = root.LotwiseCandles, N = root.LotwisePatI18n, R = root.LotwiseCandleRules;
  var STORE = "lw_pat50", ROUND = 50;
  var TX = {
    en: {
      title: "Pattern cheat sheet & practice",
      lead: "All chart and candle patterns on one page \u2013 every picture from real candles, checked by the same detector as the chart. Then practise: recognise the pattern and the reading its rule card names.",
      tSheet: "Cheat sheet",
      tRecog: "Recognise patterns",
      tFifty: "50 patterns",
      print: "Print",
      png: "Share as image (PNG)",
      pngDone: "Image saved.",
      pngShared: "Shared.",
      chart: "Chart patterns",
      candle: "Candle patterns",
      noReal: "No real example in the 2021\u20132024 archive \u2013 rule only.",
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
      src: "Pictures: real candles (Binance archive, 2021\u20132024), lines from the Lotwise detectors. A learning aid \u2013 a model's reading, not a signal.",
      course: "Back to course stage 10"
    },
    de: {
      title: "Muster-Spickzettel & \xDCbung",
      lead: "Alle Chart- und Kerzenmuster auf einer Seite \u2013 jedes Bild aus echten Kerzen, gepr\xFCft mit demselben Detektor wie im Chart. Danach \xFCben: Muster erkennen und die Lesart, die die Regelkarte nennt.",
      tSheet: "Spickzettel",
      tRecog: "Muster erkennen",
      tFifty: "50 Muster",
      print: "Drucken",
      png: "Als Bild teilen (PNG)",
      pngDone: "Bild gespeichert.",
      pngShared: "Geteilt.",
      chart: "Chartmuster",
      candle: "Kerzenmuster",
      noReal: "Kein echtes Beispiel im Archiv 2021\u20132024 \u2013 nur die Regel.",
      qName: "Welches Muster ist das?",
      qRead: "Welche Lesart nennt die Regelkarte?",
      long: "Long-Lesart",
      short: "Short-Lesart",
      none: "Keine Richtung (Unentschlossenheit)",
      check: "Pr\xFCfen",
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
      recogLead: "Endlos \xFCben mit echten Beispielen. Antwort antippen, dann mit der Regelkarte vergleichen.",
      src: "Bilder: echte Kerzen (Binance-Archiv, 2021\u20132024), Linien aus den Lotwise-Detektoren. Lernhilfe \u2013 Lesart eines Modells, kein Signal.",
      course: "Zur\xFCck zu Kursstufe 10"
    },
    tr: {
      title: "Formasyon kopya k\xE2\u011F\u0131d\u0131 ve al\u0131\u015Ft\u0131rma",
      lead: "T\xFCm grafik ve mum formasyonlar\u0131 tek sayfada \u2013 her resim ger\xE7ek mumlardan, grafikteki ayn\u0131 dedekt\xF6rle kontrol edildi. Sonra al\u0131\u015Ft\u0131rma: formasyonu ve kural kart\u0131n\u0131n belirtti\u011Fi okumay\u0131 tan\u0131.",
      tSheet: "Kopya k\xE2\u011F\u0131d\u0131",
      tRecog: "Formasyon tan\u0131",
      tFifty: "50 formasyon",
      print: "Yazd\u0131r",
      png: "Resim olarak payla\u015F (PNG)",
      pngDone: "Resim kaydedildi.",
      pngShared: "Payla\u015F\u0131ld\u0131.",
      chart: "Grafik formasyonlar\u0131",
      candle: "Mum formasyonlar\u0131",
      noReal: "2021\u20132024 ar\u015Fivinde ger\xE7ek \xF6rnek yok \u2013 yaln\u0131zca kural.",
      qName: "Bu hangi formasyon?",
      qRead: "Kural kart\u0131 hangi okumay\u0131 belirtiyor?",
      long: "Long okumas\u0131",
      short: "Short okumas\u0131",
      none: "Y\xF6n yok (karars\u0131zl\u0131k)",
      check: "Kontrol et",
      next: "\u0130leri",
      right: "Do\u011Fru",
      wrong: "Tam de\u011Fil",
      card: "Kural kart\u0131",
      yours: "Cevab\u0131n",
      score: "{y} puandan {x}",
      progress: "Soru {i} / {n}",
      done: "Tur bitti: {y} puandan {x} (%{p}).",
      best: "En iyi turun: {y} puandan {x}.",
      again: "Yeni tur",
      weak: "Bu kural kartlar\u0131na tekrar bak:",
      start: "Turu ba\u015Flat",
      fiftyLead: "50 ger\xE7ek \xF6rnek, her biri 2 puan (ad + okuma). Kural kart\u0131na g\xF6re puanlan\u0131r. Yaln\u0131zca bu taray\u0131c\u0131da kaydedilir.",
      recogLead: "Ger\xE7ek \xF6rneklerle s\u0131n\u0131rs\u0131z al\u0131\u015Ft\u0131rma. Bir cevaba dokun, sonra kural kart\u0131yla kar\u015F\u0131la\u015Ft\u0131r.",
      src: "Resimler: ger\xE7ek mumlar (Binance ar\u015Fivi, 2021\u20132024), \xE7izgiler Lotwise dedekt\xF6rlerinden. \xD6\u011Frenme yard\u0131m\u0131 \u2013 bir modelin okumas\u0131, sinyal de\u011Fil.",
      course: "Kurs a\u015Famas\u0131 10'a d\xF6n"
    },
    ar: {
      title: "\u0648\u0631\u0642\u0629 \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0623\u0646\u0645\u0627\u0637 \u0648\u0627\u0644\u062A\u0645\u0631\u064A\u0646",
      lead: "\u0643\u0644 \u0623\u0646\u0645\u0627\u0637 \u0627\u0644\u0631\u0633\u0645 \u0648\u0627\u0644\u0634\u0645\u0648\u0639 \u0641\u064A \u0635\u0641\u062D\u0629 \u0648\u0627\u062D\u062F\u0629 \u2013 \u0643\u0644 \u0635\u0648\u0631\u0629 \u0645\u0646 \u0634\u0645\u0648\u0639 \u062D\u0642\u064A\u0642\u064A\u0629\u060C \u0641\u064F\u062D\u0635\u062A \u0628\u0627\u0644\u0643\u0627\u0634\u0641 \u0646\u0641\u0633\u0647 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0641\u064A \u0627\u0644\u0631\u0633\u0645. \u062B\u0645 \u062A\u0645\u0631\u0651\u0646: \u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0646\u0645\u0637 \u0648\u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u062A\u064A \u062A\u0630\u0643\u0631\u0647\u0627 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0642\u0627\u0639\u062F\u0629.",
      tSheet: "\u0648\u0631\u0642\u0629 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629",
      tRecog: "\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0646\u0645\u0627\u0637",
      tFifty: "50 \u0646\u0645\u0637\u064B\u0627",
      print: "\u0637\u0628\u0627\u0639\u0629",
      png: "\u0645\u0634\u0627\u0631\u0643\u0629 \u0643\u0635\u0648\u0631\u0629 (PNG)",
      pngDone: "\u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629.",
      pngShared: "\u062A\u0645\u062A \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629.",
      chart: "\u0623\u0646\u0645\u0627\u0637 \u0627\u0644\u0631\u0633\u0645",
      candle: "\u0623\u0646\u0645\u0627\u0637 \u0627\u0644\u0634\u0645\u0648\u0639",
      noReal: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u062B\u0627\u0644 \u062D\u0642\u064A\u0642\u064A \u0641\u064A \u0623\u0631\u0634\u064A\u0641 2021\u20132024 \u2013 \u0627\u0644\u0642\u0627\u0639\u062F\u0629 \u0641\u0642\u0637.",
      qName: "\u0645\u0627 \u0647\u0630\u0627 \u0627\u0644\u0646\u0645\u0637\u061F",
      qRead: "\u0645\u0627 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u062A\u064A \u062A\u0630\u0643\u0631\u0647\u0627 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0642\u0627\u0639\u062F\u0629\u061F",
      long: "\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0634\u0631\u0627\u0621 (Long)",
      short: "\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0628\u064A\u0639 (Short)",
      none: "\u0628\u0644\u0627 \u0627\u062A\u062C\u0627\u0647 (\u062A\u0631\u062F\u062F)",
      check: "\u062A\u062D\u0642\u0651\u0642",
      next: "\u0627\u0644\u062A\u0627\u0644\u064A",
      right: "\u0635\u062D\u064A\u062D",
      wrong: "\u0644\u064A\u0633 \u062A\u0645\u0627\u0645\u064B\u0627",
      card: "\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0642\u0627\u0639\u062F\u0629",
      yours: "\u0625\u062C\u0627\u0628\u062A\u0643",
      score: "{x} \u0645\u0646 {y} \u0646\u0642\u0637\u0629",
      progress: "\u0627\u0644\u0633\u0624\u0627\u0644 {i} \u0645\u0646 {n}",
      done: "\u0627\u0646\u062A\u0647\u062A \u0627\u0644\u062C\u0648\u0644\u0629: {x} \u0645\u0646 {y} \u0646\u0642\u0637\u0629 ({p} %).",
      best: "\u0623\u0641\u0636\u0644 \u062C\u0648\u0644\u0629 \u0644\u0643: {x} \u0645\u0646 {y}.",
      again: "\u062C\u0648\u0644\u0629 \u062C\u062F\u064A\u062F\u0629",
      weak: "\u0631\u0627\u062C\u0639 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0647\u0630\u0647 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649:",
      start: "\u0627\u0628\u062F\u0623 \u0627\u0644\u062C\u0648\u0644\u0629",
      fiftyLead: "50 \u0645\u062B\u0627\u0644\u064B\u0627 \u062D\u0642\u064A\u0642\u064A\u064B\u0627\u060C \u0644\u0643\u0644 \u0645\u0646\u0647\u0627 \u0646\u0642\u0637\u062A\u0627\u0646 (\u0627\u0644\u0627\u0633\u0645 + \u0627\u0644\u0642\u0631\u0627\u0621\u0629). \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u062D\u0633\u0628 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0642\u0627\u0639\u062F\u0629. \u064A\u064F\u062D\u0641\u0638 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0641\u0642\u0637.",
      recogLead: "\u062A\u0645\u0631\u064A\u0646 \u0628\u0644\u0627 \u0646\u0647\u0627\u064A\u0629 \u0628\u0623\u0645\u062B\u0644\u0629 \u062D\u0642\u064A\u0642\u064A\u0629. \u0627\u0636\u063A\u0637 \u0625\u062C\u0627\u0628\u0629 \u062B\u0645 \u0642\u0627\u0631\u0646\u0647\u0627 \u0628\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0642\u0627\u0639\u062F\u0629.",
      src: "\u0627\u0644\u0635\u0648\u0631: \u0634\u0645\u0648\u0639 \u062D\u0642\u064A\u0642\u064A\u0629 (\u0623\u0631\u0634\u064A\u0641 Binance\u060C 2021\u20132024)\u060C \u0648\u0627\u0644\u062E\u0637\u0648\u0637 \u0645\u0646 \u0643\u0648\u0627\u0634\u0641 Lotwise. \u0623\u062F\u0627\u0629 \u062A\u0639\u0644\u0651\u0645 \u2013 \u0642\u0631\u0627\u0621\u0629 \u0646\u0645\u0648\u0630\u062C\u060C \u0644\u064A\u0633\u062A \u0625\u0634\u0627\u0631\u0629.",
      course: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 10"
    },
    es: {
      title: "Chuleta de patrones y pr\xE1ctica",
      lead: "Todos los patrones de gr\xE1fico y de velas en una p\xE1gina \u2013 cada imagen de velas reales, comprobada con el mismo detector que el gr\xE1fico. Luego practica: reconoce el patr\xF3n y la lectura que indica su ficha de reglas.",
      tSheet: "Chuleta",
      tRecog: "Reconocer patrones",
      tFifty: "50 patrones",
      print: "Imprimir",
      png: "Compartir como imagen (PNG)",
      pngDone: "Imagen guardada.",
      pngShared: "Compartido.",
      chart: "Patrones de gr\xE1fico",
      candle: "Patrones de velas",
      noReal: "Sin ejemplo real en el archivo 2021\u20132024 \u2013 solo la regla.",
      qName: "\xBFQu\xE9 patr\xF3n es este?",
      qRead: "\xBFQu\xE9 lectura indica la ficha de reglas?",
      long: "Lectura Long",
      short: "Lectura Short",
      none: "Sin direcci\xF3n (indecisi\xF3n)",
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
      fiftyLead: "50 ejemplos reales, 2 puntos cada uno (nombre + lectura). Evaluado seg\xFAn la ficha de reglas. Guardado solo en este navegador.",
      recogLead: "Pr\xE1ctica sin fin con ejemplos reales. Toca una respuesta y comp\xE1rala con la ficha de reglas.",
      src: "Im\xE1genes: velas reales (archivo de Binance, 2021\u20132024), l\xEDneas de los detectores de Lotwise. Ayuda de aprendizaje \u2013 lectura de un modelo, no una se\xF1al.",
      course: "Volver a la etapa 10"
    },
    ru: {
      title: "\u0428\u043F\u0430\u0440\u0433\u0430\u043B\u043A\u0430 \u043F\u043E \u043F\u0430\u0442\u0442\u0435\u0440\u043D\u0430\u043C \u0438 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430",
      lead: "\u0412\u0441\u0435 \u0433\u0440\u0430\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0438 \u0441\u0432\u0435\u0447\u043D\u044B\u0435 \u043F\u0430\u0442\u0442\u0435\u0440\u043D\u044B \u043D\u0430 \u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u2013 \u043A\u0430\u0436\u0434\u0430\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0438\u0437 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u0441\u0432\u0435\u0447\u0435\u0439, \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u0430 \u0442\u0435\u043C \u0436\u0435 \u0434\u0435\u0442\u0435\u043A\u0442\u043E\u0440\u043E\u043C, \u0447\u0442\u043E \u0438 \u043D\u0430 \u0433\u0440\u0430\u0444\u0438\u043A\u0435. \u0417\u0430\u0442\u0435\u043C \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430: \u0443\u0437\u043D\u0430\u0439 \u043F\u0430\u0442\u0442\u0435\u0440\u043D \u0438 \u043F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0435, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043D\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u0430\u0432\u0438\u043B\u0430.",
      tSheet: "\u0428\u043F\u0430\u0440\u0433\u0430\u043B\u043A\u0430",
      tRecog: "\u0423\u0437\u043D\u0430\u0439 \u043F\u0430\u0442\u0442\u0435\u0440\u043D",
      tFifty: "50 \u043F\u0430\u0442\u0442\u0435\u0440\u043D\u043E\u0432",
      print: "\u041F\u0435\u0447\u0430\u0442\u044C",
      png: "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u043E\u0439 (PNG)",
      pngDone: "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430.",
      pngShared: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E.",
      chart: "\u0413\u0440\u0430\u0444\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0430\u0442\u0442\u0435\u0440\u043D\u044B",
      candle: "\u0421\u0432\u0435\u0447\u043D\u044B\u0435 \u043F\u0430\u0442\u0442\u0435\u0440\u043D\u044B",
      noReal: "\u0412 \u0430\u0440\u0445\u0438\u0432\u0435 2021\u20132024 \u043D\u0435\u0442 \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0440\u0438\u043C\u0435\u0440\u0430 \u2013 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u043E.",
      qName: "\u041A\u0430\u043A\u043E\u0439 \u044D\u0442\u043E \u043F\u0430\u0442\u0442\u0435\u0440\u043D?",
      qRead: "\u041A\u0430\u043A\u043E\u0435 \u043F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0435 \u043D\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u0430\u0432\u0438\u043B\u0430?",
      long: "\u041F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0435 Long",
      short: "\u041F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0435 Short",
      none: "\u0411\u0435\u0437 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F (\u043D\u0435\u0440\u0435\u0448\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C)",
      check: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C",
      next: "\u0414\u0430\u043B\u044C\u0448\u0435",
      right: "\u0412\u0435\u0440\u043D\u043E",
      wrong: "\u041D\u0435 \u0441\u043E\u0432\u0441\u0435\u043C",
      card: "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u0430\u0432\u0438\u043B\u0430",
      yours: "\u0422\u0432\u043E\u0439 \u043E\u0442\u0432\u0435\u0442",
      score: "{x} \u0438\u0437 {y} \u0431\u0430\u043B\u043B\u043E\u0432",
      progress: "\u0412\u043E\u043F\u0440\u043E\u0441 {i} \u0438\u0437 {n}",
      done: "\u0420\u0430\u0443\u043D\u0434 \u043E\u043A\u043E\u043D\u0447\u0435\u043D: {x} \u0438\u0437 {y} \u0431\u0430\u043B\u043B\u043E\u0432 ({p} %).",
      best: "\u0422\u0432\u043E\u0439 \u043B\u0443\u0447\u0448\u0438\u0439 \u0440\u0430\u0443\u043D\u0434: {x} \u0438\u0437 {y}.",
      again: "\u041D\u043E\u0432\u044B\u0439 \u0440\u0430\u0443\u043D\u0434",
      weak: "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u044D\u0442\u0438 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u043F\u0440\u0430\u0432\u0438\u043B \u0435\u0449\u0451 \u0440\u0430\u0437:",
      start: "\u041D\u0430\u0447\u0430\u0442\u044C \u0440\u0430\u0443\u043D\u0434",
      fiftyLead: "50 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u0440\u0438\u043C\u0435\u0440\u043E\u0432, \u043F\u043E 2 \u0431\u0430\u043B\u043B\u0430 (\u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 + \u043F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0435). \u041E\u0446\u0435\u043D\u043A\u0430 \u043F\u043E \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u0430. \u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.",
      recogLead: "\u0411\u0435\u0441\u043A\u043E\u043D\u0435\u0447\u043D\u0430\u044F \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0430 \u043D\u0430 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0445 \u043F\u0440\u0438\u043C\u0435\u0440\u0430\u0445. \u041D\u0430\u0436\u043C\u0438 \u043E\u0442\u0432\u0435\u0442, \u0437\u0430\u0442\u0435\u043C \u0441\u0440\u0430\u0432\u043D\u0438 \u0441 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u043E\u0439 \u043F\u0440\u0430\u0432\u0438\u043B\u0430.",
      src: "\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0438: \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0432\u0435\u0447\u0438 (\u0430\u0440\u0445\u0438\u0432 Binance, 2021\u20132024), \u043B\u0438\u043D\u0438\u0438 \u0438\u0437 \u0434\u0435\u0442\u0435\u043A\u0442\u043E\u0440\u043E\u0432 Lotwise. \u0423\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u043E\u043C\u043E\u0449\u044C \u2013 \u043F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0435 \u043C\u043E\u0434\u0435\u043B\u0438, \u043D\u0435 \u0441\u0438\u0433\u043D\u0430\u043B.",
      course: "\u041D\u0430\u0437\u0430\u0434 \u043A \u0441\u0442\u0443\u043F\u0435\u043D\u0438 10"
    },
    pt: {
      title: "Cola de padr\xF5es e pr\xE1tica",
      lead: "Todos os padr\xF5es de gr\xE1fico e de velas numa p\xE1gina \u2013 cada imagem de velas reais, verificada pelo mesmo detector do gr\xE1fico. Depois pratique: reconhe\xE7a o padr\xE3o e a leitura que o cart\xE3o de regras indica.",
      tSheet: "Cola",
      tRecog: "Reconhecer padr\xF5es",
      tFifty: "50 padr\xF5es",
      print: "Imprimir",
      png: "Compartilhar como imagem (PNG)",
      pngDone: "Imagem salva.",
      pngShared: "Compartilhado.",
      chart: "Padr\xF5es de gr\xE1fico",
      candle: "Padr\xF5es de velas",
      noReal: "Sem exemplo real no arquivo 2021\u20132024 \u2013 s\xF3 a regra.",
      qName: "Que padr\xE3o \xE9 este?",
      qRead: "Que leitura o cart\xE3o de regras indica?",
      long: "Leitura Long",
      short: "Leitura Short",
      none: "Sem dire\xE7\xE3o (indecis\xE3o)",
      check: "Verificar",
      next: "Pr\xF3xima",
      right: "Certo",
      wrong: "N\xE3o exatamente",
      card: "Cart\xE3o de regras",
      yours: "Sua resposta",
      score: "{x} de {y} pontos",
      progress: "Pergunta {i} de {n}",
      done: "Rodada conclu\xEDda: {x} de {y} pontos ({p} %).",
      best: "Sua melhor rodada: {x} de {y}.",
      again: "Nova rodada",
      weak: "Veja estes cart\xF5es de regras de novo:",
      start: "Come\xE7ar rodada",
      fiftyLead: "50 exemplos reais, 2 pontos cada (nome + leitura). Avaliado pelo cart\xE3o de regras. Salvo s\xF3 neste navegador.",
      recogLead: "Pr\xE1tica sem fim com exemplos reais. Toque numa resposta e compare com o cart\xE3o de regras.",
      src: "Imagens: velas reais (arquivo da Binance, 2021\u20132024), linhas dos detectores da Lotwise. Ajuda de aprendizagem \u2013 leitura de um modelo, n\xE3o um sinal.",
      course: "Voltar \xE0 etapa 10"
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
    g.fillText("Lotwise \u2013 " + t(l, "tSheet"), pad, 40);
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
      box.innerHTML = (n ? '<p class="ps-prog">' + esc(t(l, "progress", { i: pos + 1, n: total })) + " \xB7 " + esc(t(l, "score", { x: pts, y: pos * 2 })) + "</p>" : "") + '<div class="ps-q"><div class="ps-fig">' + (f ? f.svg : "") + "</div><p><b>" + esc(t(l, "qName")) + '</b></p><div class="ps-opts" data-q="name">' + opts.map(function(id) {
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
        box.querySelector("#psFb").innerHTML = '<p class="' + (gr.points === 2 ? "ps-ok" : "ps-no") + '"><b>' + esc(gr.points === 2 ? t(l, "right") : t(l, "wrong")) + "</b> \xB7 " + esc(t(l, "score", { x: gr.points, y: 2 })) + "</p>" + (full ? '<div class="ps-fig">' + full.svg + '<p class="pl-cap">' + esc(full.caption) + "</p></div>" : "") + '<div class="ps-card"><h4>' + esc(t(l, "card")) + ": " + esc(name(it.kind, it.id, l)) + "</h4><p>" + esc(rule(it.kind, it.id, l)) + "</p><p><b>" + esc(t(l, it.read)) + "</b></p></div>";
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
        return "<li><b>" + esc(name(it.kind, it.id, l)) + "</b> \u2013 " + esc(rule(it.kind, it.id, l)) + "</li>";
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
