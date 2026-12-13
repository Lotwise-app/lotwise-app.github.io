/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  var qs = {};
  try {
    new URLSearchParams(location.search).forEach(function(v, k) {
      qs[k] = v;
    });
  } catch (e) {
    qs = {};
  }
  if (qs.sdx !== "1" || typeof LearnMath === "undefined" || typeof chart === "undefined") return;
  var TX = {
    en: {
      title: "Drawing exercise: supply and demand",
      intro: "Pick the rectangle tool (\u25AD) above the chart and draw a box over a demand or supply zone you see \u2013 from the base candle bodies (proximal line) to the extreme wick (distal line). Then press \u201CCheck my zone\u201D.",
      check: "Check my zone",
      show: "Show the detected zone",
      noRect: "Draw a rectangle first (rectangle tool \u25AD above the chart).",
      noData: "Load the chart first.",
      match: "Good match: your box overlaps {iou}\xA0% with the {type} zone {bottom}\u2013{top}.",
      tooWide: "Your box is much wider than the detected {type} zone {bottom}\u2013{top}. Keep the base to 1\u20133 candles.",
      tooNarrow: "Your box is narrower than the detected {type} zone {bottom}\u2013{top}. Include the wicks of the base (distal line).",
      offset: "Partly right: {iou}\xA0% overlap with the {type} zone {bottom}\u2013{top}. Move your lines to the base bodies (proximal) and the extreme wick (distal).",
      miss: "No overlap. The nearest detected zone is the {type} zone {bottom}\u2013{top}.",
      noZone: "Lotwise finds no zone with a 1\u20133 candle base and a strong move away in the visible candles. Step forward in Replay and try again.",
      demand: "demand",
      supply: "supply",
      top: "Zone top",
      bottom: "Zone bottom",
      note: "The detector uses fixed rules (base of 1\u20133 candles, move away \u2265 2\xD7 the zone height). It is a learning aid, not a signal \u2013 other traders may draw the zone differently.",
      back: "Back to the lesson"
    },
    de: {
      title: "Zeichen\xFCbung: Angebot und Nachfrage",
      intro: "W\xE4hle \xFCber dem Chart das Rechteck-Werkzeug (\u25AD) und zeichne einen Kasten \xFCber eine Nachfrage- oder Angebotszone, die du siehst \u2013 von den K\xF6rpern der Basis (proximale Linie) bis zum extremen Docht (distale Linie). Dr\xFCcke dann \u201EZone pr\xFCfen\u201C.",
      check: "Zone pr\xFCfen",
      show: "Erkannte Zone zeigen",
      noRect: "Zeichne zuerst ein Rechteck (Rechteck-Werkzeug \u25AD \xFCber dem Chart).",
      noData: "Lade zuerst den Chart.",
      match: "Gute \xDCbereinstimmung: Dein Kasten \xFCberlappt zu {iou}\xA0% mit der {type}-Zone {bottom}\u2013{top}.",
      tooWide: "Dein Kasten ist viel breiter als die erkannte {type}-Zone {bottom}\u2013{top}. Halte die Basis bei 1\u20133 Kerzen.",
      tooNarrow: "Dein Kasten ist schmaler als die erkannte {type}-Zone {bottom}\u2013{top}. Nimm die Dochte der Basis mit (distale Linie).",
      offset: "Teilweise richtig: {iou}\xA0% \xDCberlappung mit der {type}-Zone {bottom}\u2013{top}. Setze deine Linien an die Basis-K\xF6rper (proximal) und den extremen Docht (distal).",
      miss: "Keine \xDCberlappung. Die n\xE4chste erkannte Zone ist die {type}-Zone {bottom}\u2013{top}.",
      noZone: "Lotwise findet in den sichtbaren Kerzen keine Zone mit einer Basis aus 1\u20133 Kerzen und kr\xE4ftiger Bewegung weg. Gehe im Replay weiter und versuche es erneut.",
      demand: "Nachfrage",
      supply: "Angebot",
      top: "Zonen-Oberkante",
      bottom: "Zonen-Unterkante",
      note: "Der Detektor nutzt feste Regeln (Basis aus 1\u20133 Kerzen, Bewegung weg \u2265 2\xD7 Zonenh\xF6he). Er ist eine Lernhilfe, kein Signal \u2013 andere Trader zeichnen die Zone vielleicht anders.",
      back: "Zur\xFCck zur Lektion"
    },
    tr: {
      title: "\xC7izim al\u0131\u015Ft\u0131rmas\u0131: arz ve talep",
      intro: "Grafi\u011Fin \xFCst\xFCndeki dikd\xF6rtgen arac\u0131n\u0131 (\u25AD) se\xE7 ve g\xF6rd\xFC\u011F\xFCn bir talep veya arz b\xF6lgesinin \xFCzerine kutu \xE7iz \u2013 taban mum g\xF6vdelerinden (yak\u0131n \xE7izgi) u\xE7 fitile (uzak \xE7izgi) kadar. Sonra \u201CB\xF6lgemi kontrol et\u201De bas.",
      check: "B\xF6lgemi kontrol et",
      show: "Bulunan b\xF6lgeyi g\xF6ster",
      noRect: "\xD6nce bir dikd\xF6rtgen \xE7iz (grafi\u011Fin \xFCst\xFCndeki \u25AD arac\u0131).",
      noData: "\xD6nce grafi\u011Fi y\xFCkle.",
      match: "\u0130yi e\u015Fle\u015Fme: kutun {type} b\xF6lgesi {bottom}\u2013{top} ile %{iou} \xF6rt\xFC\u015F\xFCyor.",
      tooWide: "Kutun, bulunan {type} b\xF6lgesinden ({bottom}\u2013{top}) \xE7ok daha geni\u015F. Taban\u0131 1\u20133 mumda tut.",
      tooNarrow: "Kutun, bulunan {type} b\xF6lgesinden ({bottom}\u2013{top}) daha dar. Taban\u0131n fitillerini de dahil et (uzak \xE7izgi).",
      offset: "K\u0131smen do\u011Fru: {type} b\xF6lgesi {bottom}\u2013{top} ile %{iou} \xF6rt\xFC\u015Fme. \xC7izgilerini taban g\xF6vdelerine (yak\u0131n) ve u\xE7 fitile (uzak) ta\u015F\u0131.",
      miss: "\xD6rt\xFC\u015Fme yok. En yak\u0131n bulunan b\xF6lge {type} b\xF6lgesi {bottom}\u2013{top}.",
      noZone: "Lotwise g\xF6r\xFCnen mumlarda 1\u20133 mumluk taban\u0131 ve g\xFC\xE7l\xFC uzakla\u015Fmas\u0131 olan bir b\xF6lge bulam\u0131yor. Replay'de ilerle ve tekrar dene.",
      demand: "talep",
      supply: "arz",
      top: "B\xF6lge \xFCst\xFC",
      bottom: "B\xF6lge alt\u0131",
      note: "Dedekt\xF6r sabit kurallar kullan\u0131r (1\u20133 mumluk taban, b\xF6lge y\xFCksekli\u011Finin \u2265 2 kat\u0131 uzakla\u015Fma). Bir \xF6\u011Frenme yard\u0131m\u0131d\u0131r, sinyal de\u011Fildir \u2013 di\u011Fer trader'lar b\xF6lgeyi farkl\u0131 \xE7izebilir.",
      back: "Derse d\xF6n"
    },
    ar: {
      title: "\u062A\u0645\u0631\u064A\u0646 \u0627\u0644\u0631\u0633\u0645: \u0627\u0644\u0639\u0631\u0636 \u0648\u0627\u0644\u0637\u0644\u0628",
      intro: '\u0627\u062E\u062A\u0631 \u0623\u062F\u0627\u0629 \u0627\u0644\u0645\u0633\u062A\u0637\u064A\u0644 (\u25AD) \u0641\u0648\u0642 \u0627\u0644\u0631\u0633\u0645 \u0648\u0627\u0631\u0633\u0645 \u0645\u0631\u0628\u0639\u064B\u0627 \u0641\u0648\u0642 \u0645\u0646\u0637\u0642\u0629 \u0637\u0644\u0628 \u0623\u0648 \u0639\u0631\u0636 \u062A\u0631\u0627\u0647\u0627 \u2013 \u0645\u0646 \u0623\u062C\u0633\u0627\u0645 \u0634\u0645\u0648\u0639 \u0627\u0644\u0642\u0627\u0639\u062F\u0629 (\u0627\u0644\u062E\u0637 \u0627\u0644\u0642\u0631\u064A\u0628) \u0625\u0644\u0649 \u0627\u0644\u0638\u0644 \u0627\u0644\u0623\u0642\u0635\u0649 (\u0627\u0644\u062E\u0637 \u0627\u0644\u0628\u0639\u064A\u062F). \u062B\u0645 \u0627\u0636\u063A\u0637 "\u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0645\u0646\u0637\u0642\u062A\u064A".',
      check: "\u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0645\u0646\u0637\u0642\u062A\u064A",
      show: "\u0623\u0638\u0647\u0631 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u0643\u062A\u0634\u0641\u0629",
      noRect: "\u0627\u0631\u0633\u0645 \u0645\u0633\u062A\u0637\u064A\u0644\u064B\u0627 \u0623\u0648\u0644\u064B\u0627 (\u0623\u062F\u0627\u0629 \u0627\u0644\u0645\u0633\u062A\u0637\u064A\u0644 \u25AD \u0641\u0648\u0642 \u0627\u0644\u0631\u0633\u0645).",
      noData: "\u062D\u0645\u0651\u0644 \u0627\u0644\u0631\u0633\u0645 \u0623\u0648\u0644\u064B\u0627.",
      match: "\u062A\u0637\u0627\u0628\u0642 \u062C\u064A\u062F: \u064A\u062A\u062F\u0627\u062E\u0644 \u0645\u0631\u0628\u0639\u0643 \u0628\u0646\u0633\u0628\u0629 {iou}\xA0% \u0645\u0639 \u0645\u0646\u0637\u0642\u0629 {type} \u200F{bottom}\u2013{top}.",
      tooWide: "\u0645\u0631\u0628\u0639\u0643 \u0623\u0639\u0631\u0636 \u0628\u0643\u062B\u064A\u0631 \u0645\u0646 \u0645\u0646\u0637\u0642\u0629 {type} \u0627\u0644\u0645\u0643\u062A\u0634\u0641\u0629 {bottom}\u2013{top}. \u0623\u0628\u0642\u0650 \u0627\u0644\u0642\u0627\u0639\u062F\u0629 \u0639\u0646\u062F 1\u20133 \u0634\u0645\u0648\u0639.",
      tooNarrow: "\u0645\u0631\u0628\u0639\u0643 \u0623\u0636\u064A\u0642 \u0645\u0646 \u0645\u0646\u0637\u0642\u0629 {type} \u0627\u0644\u0645\u0643\u062A\u0634\u0641\u0629 {bottom}\u2013{top}. \u0623\u062F\u0631\u062C \u0638\u0644\u0627\u0644 \u0627\u0644\u0642\u0627\u0639\u062F\u0629 (\u0627\u0644\u062E\u0637 \u0627\u0644\u0628\u0639\u064A\u062F).",
      offset: "\u0635\u062D\u064A\u062D \u062C\u0632\u0626\u064A\u064B\u0627: \u062A\u062F\u0627\u062E\u0644 {iou}\xA0% \u0645\u0639 \u0645\u0646\u0637\u0642\u0629 {type} \u200F{bottom}\u2013{top}. \u0627\u0646\u0642\u0644 \u062E\u0637\u0648\u0637\u0643 \u0625\u0644\u0649 \u0623\u062C\u0633\u0627\u0645 \u0627\u0644\u0642\u0627\u0639\u062F\u0629 (\u0627\u0644\u0642\u0631\u064A\u0628) \u0648\u0627\u0644\u0638\u0644 \u0627\u0644\u0623\u0642\u0635\u0649 (\u0627\u0644\u0628\u0639\u064A\u062F).",
      miss: "\u0644\u0627 \u064A\u0648\u062C\u062F \u062A\u062F\u0627\u062E\u0644. \u0623\u0642\u0631\u0628 \u0645\u0646\u0637\u0642\u0629 \u0645\u0643\u062A\u0634\u0641\u0629 \u0647\u064A \u0645\u0646\u0637\u0642\u0629 {type} \u200F{bottom}\u2013{top}.",
      noZone: "\u0644\u0627 \u064A\u062C\u062F Lotwise \u0641\u064A \u0627\u0644\u0634\u0645\u0648\u0639 \u0627\u0644\u0638\u0627\u0647\u0631\u0629 \u0645\u0646\u0637\u0642\u0629 \u0628\u0642\u0627\u0639\u062F\u0629 \u0645\u0646 1\u20133 \u0634\u0645\u0648\u0639 \u0648\u062D\u0631\u0643\u0629 \u0642\u0648\u064A\u0629 \u0645\u0628\u062A\u0639\u062F\u0629. \u062A\u0642\u062F\u0651\u0645 \u0641\u064A \u0627\u0644\u0625\u0639\u0627\u062F\u0629 \u0648\u062D\u0627\u0648\u0644 \u0645\u062C\u062F\u062F\u064B\u0627.",
      demand: "\u0627\u0644\u0637\u0644\u0628",
      supply: "\u0627\u0644\u0639\u0631\u0636",
      top: "\u0623\u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0637\u0642\u0629",
      bottom: "\u0623\u0633\u0641\u0644 \u0627\u0644\u0645\u0646\u0637\u0642\u0629",
      note: "\u064A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0643\u0627\u0634\u0641 \u0642\u0648\u0627\u0639\u062F \u062B\u0627\u0628\u062A\u0629 (\u0642\u0627\u0639\u062F\u0629 \u0645\u0646 1\u20133 \u0634\u0645\u0648\u0639\u060C \u0648\u0627\u0628\u062A\u0639\u0627\u062F \u2265 \u0636\u0639\u0641\u064A \u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0645\u0646\u0637\u0642\u0629). \u0625\u0646\u0647 \u0623\u062F\u0627\u0629 \u062A\u0639\u0644\u0651\u0645 \u0644\u0627 \u0625\u0634\u0627\u0631\u0629 \u2013 \u0648\u0642\u062F \u064A\u0631\u0633\u0645 \u0645\u062A\u062F\u0627\u0648\u0644\u0648\u0646 \u0622\u062E\u0631\u0648\u0646 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0628\u0634\u0643\u0644 \u0645\u062E\u062A\u0644\u0641.",
      back: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u062F\u0631\u0633"
    },
    es: {
      title: "Ejercicio de dibujo: oferta y demanda",
      intro: 'Elige la herramienta rect\xE1ngulo (\u25AD) sobre el gr\xE1fico y dibuja una caja sobre una zona de demanda u oferta que veas, desde los cuerpos de la base (l\xEDnea proximal) hasta la mecha extrema (l\xEDnea distal). Luego pulsa "Comprobar mi zona".',
      check: "Comprobar mi zona",
      show: "Mostrar la zona detectada",
      noRect: "Primero dibuja un rect\xE1ngulo (herramienta \u25AD sobre el gr\xE1fico).",
      noData: "Carga primero el gr\xE1fico.",
      match: "Buena coincidencia: tu caja se solapa un {iou}\xA0% con la zona de {type} {bottom}\u2013{top}.",
      tooWide: "Tu caja es mucho m\xE1s ancha que la zona de {type} detectada {bottom}\u2013{top}. Mant\xE9n la base en 1\u20133 velas.",
      tooNarrow: "Tu caja es m\xE1s estrecha que la zona de {type} detectada {bottom}\u2013{top}. Incluye las mechas de la base (l\xEDnea distal).",
      offset: "Parcialmente bien: {iou}\xA0% de solapamiento con la zona de {type} {bottom}\u2013{top}. Lleva tus l\xEDneas a los cuerpos de la base (proximal) y a la mecha extrema (distal).",
      miss: "Sin solapamiento. La zona detectada m\xE1s cercana es la de {type} {bottom}\u2013{top}.",
      noZone: "Lotwise no encuentra en las velas visibles ninguna zona con una base de 1\u20133 velas y un fuerte alejamiento. Avanza en Replay y vuelve a intentarlo.",
      demand: "demanda",
      supply: "oferta",
      top: "Techo de la zona",
      bottom: "Suelo de la zona",
      note: "El detector usa reglas fijas (base de 1\u20133 velas, alejamiento \u2265 2\xD7 la altura de la zona). Es una ayuda para aprender, no una se\xF1al: otros traders pueden dibujar la zona de otra forma.",
      back: "Volver a la lecci\xF3n"
    },
    ru: {
      title: "\u0423\u043F\u0440\u0430\u0436\u043D\u0435\u043D\u0438\u0435: \u0441\u043F\u0440\u043E\u0441 \u0438 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435",
      intro: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \xAB\u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\xBB (\u25AD) \u043D\u0430\u0434 \u0433\u0440\u0430\u0444\u0438\u043A\u043E\u043C \u0438 \u043D\u0430\u0440\u0438\u0441\u0443\u0439\u0442\u0435 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A \u043F\u043E\u0432\u0435\u0440\u0445 \u0437\u043E\u043D\u044B \u0441\u043F\u0440\u043E\u0441\u0430 \u0438\u043B\u0438 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u0432\u0438\u0434\u0438\u0442\u0435, \u2013 \u043E\u0442 \u0442\u0435\u043B \u0441\u0432\u0435\u0447\u0435\u0439 \u0431\u0430\u0437\u044B (\u0431\u043B\u0438\u0436\u043D\u044F\u044F \u043B\u0438\u043D\u0438\u044F) \u0434\u043E \u043A\u0440\u0430\u0439\u043D\u0435\u0439 \u0442\u0435\u043D\u0438 (\u0434\u0430\u043B\u044C\u043D\u044F\u044F \u043B\u0438\u043D\u0438\u044F). \u0417\u0430\u0442\u0435\u043C \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0437\u043E\u043D\u0443\xBB.",
      check: "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0437\u043E\u043D\u0443",
      show: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u0430\u0439\u0434\u0435\u043D\u043D\u0443\u044E \u0437\u043E\u043D\u0443",
      noRect: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u0440\u0438\u0441\u0443\u0439\u0442\u0435 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A (\u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \u25AD \u043D\u0430\u0434 \u0433\u0440\u0430\u0444\u0438\u043A\u043E\u043C).",
      noData: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0433\u0440\u0430\u0444\u0438\u043A.",
      match: "\u0425\u043E\u0440\u043E\u0448\u0435\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435: \u0432\u0430\u0448 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 {iou}\xA0% \u0441 \u0437\u043E\u043D\u043E\u0439 {type} {bottom}\u2013{top}.",
      tooWide: "\u0412\u0430\u0448 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A \u043D\u0430\u043C\u043D\u043E\u0433\u043E \u0448\u0438\u0440\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043D\u043E\u0439 \u0437\u043E\u043D\u044B {type} {bottom}\u2013{top}. \u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u0431\u0430\u0437\u0443 \u0432 1\u20133 \u0441\u0432\u0435\u0447\u0438.",
      tooNarrow: "\u0412\u0430\u0448 \u043F\u0440\u044F\u043C\u043E\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A \u0443\u0436\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043D\u043E\u0439 \u0437\u043E\u043D\u044B {type} {bottom}\u2013{top}. \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0442\u0435\u043D\u0438 \u0431\u0430\u0437\u044B (\u0434\u0430\u043B\u044C\u043D\u044F\u044F \u043B\u0438\u043D\u0438\u044F).",
      offset: "\u0427\u0430\u0441\u0442\u0438\u0447\u043D\u043E \u0432\u0435\u0440\u043D\u043E: \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u0435 {iou}\xA0% \u0441 \u0437\u043E\u043D\u043E\u0439 {type} {bottom}\u2013{top}. \u0421\u0434\u0432\u0438\u043D\u044C\u0442\u0435 \u043B\u0438\u043D\u0438\u0438 \u043A \u0442\u0435\u043B\u0430\u043C \u0431\u0430\u0437\u044B (\u0431\u043B\u0438\u0436\u043D\u044F\u044F) \u0438 \u043A\u0440\u0430\u0439\u043D\u0435\u0439 \u0442\u0435\u043D\u0438 (\u0434\u0430\u043B\u044C\u043D\u044F\u044F).",
      miss: "\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F \u043D\u0435\u0442. \u0411\u043B\u0438\u0436\u0430\u0439\u0448\u0430\u044F \u043D\u0430\u0439\u0434\u0435\u043D\u043D\u0430\u044F \u0437\u043E\u043D\u0430 \u2013 \u0437\u043E\u043D\u0430 {type} {bottom}\u2013{top}.",
      noZone: "Lotwise \u043D\u0435 \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u0432 \u0432\u0438\u0434\u0438\u043C\u044B\u0445 \u0441\u0432\u0435\u0447\u0430\u0445 \u0437\u043E\u043D\u0443 \u0441 \u0431\u0430\u0437\u043E\u0439 \u0438\u0437 1\u20133 \u0441\u0432\u0435\u0447\u0435\u0439 \u0438 \u0441\u0438\u043B\u044C\u043D\u044B\u043C \u0443\u0445\u043E\u0434\u043E\u043C. \u041F\u0440\u043E\u0434\u0432\u0438\u043D\u044C\u0442\u0435\u0441\u044C \u0432 Replay \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430.",
      demand: "\u0441\u043F\u0440\u043E\u0441\u0430",
      supply: "\u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F",
      top: "\u0412\u0435\u0440\u0445 \u0437\u043E\u043D\u044B",
      bottom: "\u041D\u0438\u0437 \u0437\u043E\u043D\u044B",
      note: "\u0414\u0435\u0442\u0435\u043A\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043F\u043E \u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u043C \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C (\u0431\u0430\u0437\u0430 \u0438\u0437 1\u20133 \u0441\u0432\u0435\u0447\u0435\u0439, \u0443\u0445\u043E\u0434 \u2265 2\xD7 \u0432\u044B\u0441\u043E\u0442\u044B \u0437\u043E\u043D\u044B). \u042D\u0442\u043E \u0443\u0447\u0435\u0431\u043D\u0430\u044F \u043F\u043E\u043C\u043E\u0449\u044C, \u0430 \u043D\u0435 \u0441\u0438\u0433\u043D\u0430\u043B \u2013 \u0434\u0440\u0443\u0433\u0438\u0435 \u0442\u0440\u0435\u0439\u0434\u0435\u0440\u044B \u043C\u043E\u0433\u0443\u0442 \u043D\u0430\u0440\u0438\u0441\u043E\u0432\u0430\u0442\u044C \u0437\u043E\u043D\u0443 \u0438\u043D\u0430\u0447\u0435.",
      back: "\u041D\u0430\u0437\u0430\u0434 \u043A \u0443\u0440\u043E\u043A\u0443"
    },
    pt: {
      title: "Exerc\xEDcio de desenho: oferta e demanda",
      intro: 'Escolha a ferramenta ret\xE2ngulo (\u25AD) acima do gr\xE1fico e desenhe uma caixa sobre uma zona de demanda ou oferta que voc\xEA v\xEA \u2013 dos corpos da base (linha proximal) at\xE9 o pavio extremo (linha distal). Depois toque em "Verificar minha zona".',
      check: "Verificar minha zona",
      show: "Mostrar a zona detectada",
      noRect: "Desenhe um ret\xE2ngulo primeiro (ferramenta \u25AD acima do gr\xE1fico).",
      noData: "Carregue o gr\xE1fico primeiro.",
      match: "Boa correspond\xEAncia: sua caixa se sobrep\xF5e {iou}\xA0% \xE0 zona de {type} {bottom}\u2013{top}.",
      tooWide: "Sua caixa \xE9 bem mais larga que a zona de {type} detectada {bottom}\u2013{top}. Mantenha a base em 1\u20133 velas.",
      tooNarrow: "Sua caixa \xE9 mais estreita que a zona de {type} detectada {bottom}\u2013{top}. Inclua os pavios da base (linha distal).",
      offset: "Parcialmente certo: {iou}\xA0% de sobreposi\xE7\xE3o com a zona de {type} {bottom}\u2013{top}. Leve suas linhas aos corpos da base (proximal) e ao pavio extremo (distal).",
      miss: "Sem sobreposi\xE7\xE3o. A zona detectada mais pr\xF3xima \xE9 a de {type} {bottom}\u2013{top}.",
      noZone: "O Lotwise n\xE3o encontra nas velas vis\xEDveis nenhuma zona com base de 1\u20133 velas e afastamento forte. Avance no Replay e tente de novo.",
      demand: "demanda",
      supply: "oferta",
      top: "Topo da zona",
      bottom: "Fundo da zona",
      note: "O detector usa regras fixas (base de 1\u20133 velas, afastamento \u2265 2\xD7 a altura da zona). \xC9 uma ajuda de estudo, n\xE3o um sinal \u2013 outros traders podem desenhar a zona de outro jeito.",
      back: "Voltar \xE0 li\xE7\xE3o"
    }
  };
  function lang() {
    var l2 = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    if (l2.indexOf("pt") === 0) return "pt";
    l2 = l2.slice(0, 2);
    return TX[l2] ? l2 : "en";
  }
  var T = TX[lang()];
  function fill(s, v) {
    return String(s).replace(/\{([a-z]+)\}/g, function(m, k) {
      return v[k] != null ? v[k] : m;
    });
  }
  function digits(p) {
    var a = Math.abs(p);
    return a >= 1e3 ? 2 : a >= 10 ? 3 : a >= 1 ? 5 : 6;
  }
  function fp(p, ref) {
    return Number(p).toFixed(digits(ref == null ? p : ref));
  }
  function candles() {
    var d = chart && chart.data || [];
    return d.map(function(c) {
      return { t: Number(c.t), o: Number(c.o), h: Number(c.h), l: Number(c.l), c: Number(c.c) };
    });
  }
  function nearestIndex(cs, t) {
    var best = 0, bd = Infinity;
    for (var i = 0; i < cs.length; i++) {
      var d = Math.abs(cs[i].t - t);
      if (d < bd) {
        bd = d;
        best = i;
      }
    }
    return best;
  }
  function lastRect() {
    var CT = window.LotwiseChartTools, list = CT && CT.state && CT.state.drawings ? CT.state.drawings : [];
    for (var i = list.length - 1; i >= 0; i--) if (list[i] && list[i].type === "rect" && list[i].a && list[i].b) return list[i];
    return null;
  }
  function evaluate(cs, rect, tol) {
    if (!cs.length) return { code: "noData" };
    if (!rect) return { code: "noRect" };
    var user = { top: Math.max(rect.a.p, rect.b.p), bottom: Math.min(rect.a.p, rect.b.p), i0: nearestIndex(cs, rect.a.t), i1: nearestIndex(cs, rect.b.t) };
    var zones = LearnMath.findSupplyDemandZones(cs, cs.length - 1);
    var r = LearnMath.compareZone(user, zones, { tol: tol == null ? 0.5 : tol });
    r.user = user;
    return r;
  }
  var host = document.querySelector(".chartbox .learn-bar");
  if (!host) return;
  var box = document.createElement("section");
  box.className = "sdx";
  box.id = "sdxPanel";
  box.setAttribute("aria-labelledby", "sdxTitle");
  box.innerHTML = '<h2 id="sdxTitle"></h2><p class="sdx-intro"></p><div class="sdx-actions"><button type="button" class="btn primary" id="sdxCheck"></button><button type="button" class="btn" id="sdxShow" hidden></button><a class="btn" id="sdxBack" href="../knowledge/supply-demand-zones/#practice"></a></div><p class="sdx-out" id="sdxOut" role="status" aria-live="polite"></p><p class="sdx-note"></p>';
  host.parentNode.insertBefore(box, host.nextSibling);
  box.querySelector("#sdxTitle").textContent = T.title;
  box.querySelector(".sdx-intro").textContent = T.intro;
  box.querySelector(".sdx-note").textContent = T.note;
  box.querySelector("#sdxCheck").textContent = T.check;
  box.querySelector("#sdxShow").textContent = T.show;
  var back = box.querySelector("#sdxBack");
  back.textContent = T.back;
  var l = lang();
  back.setAttribute("href", (l === "en" ? "" : "/" + l) + "/staging/knowledge/supply-demand-zones/#practice");
  var lastZone = null;
  box.querySelector("#sdxCheck").addEventListener("click", function() {
    var r = evaluate(candles(), lastRect());
    var out = box.querySelector("#sdxOut");
    out.setAttribute("data-code", r.code);
    lastZone = r.zone || null;
    box.querySelector("#sdxShow").hidden = !lastZone;
    if (r.code === "noData" || r.code === "noRect" || r.code === "noZone" || r.code === "invalid") {
      out.textContent = r.code === "invalid" ? T.noRect : T[r.code];
      return;
    }
    var z = r.zone;
    out.textContent = fill(T[r.code], {
      iou: Math.round(r.iou * 100),
      type: z.type + " " + (z.kind === "demand" ? T.demand : T.supply),
      top: fp(z.top, Math.min(z.top, z.bottom)),
      bottom: fp(z.bottom, Math.min(z.top, z.bottom))
    });
    try {
      var s = JSON.parse(localStorage.getItem("lw_knowledge") || "{}") || {};
      if (!s.ex || typeof s.ex !== "object") s.ex = {};
      var prev = s.ex.sd || { n: 0, best: 0 };
      s.ex.sd = {
        n: (prev.n || 0) + 1,
        best: Math.max(prev.best || 0, Math.round(r.iou * 100)),
        last: { code: r.code, iou: Math.round(r.iou * 100), sym: qs.sym || "", tf: qs.tf || "", at: Date.now() }
      };
      if (!s.done || typeof s.done !== "object") s.done = {};
      if (!s.quiz || typeof s.quiz !== "object") s.quiz = {};
      s.v = 1;
      localStorage.setItem("lw_knowledge", JSON.stringify(s));
    } catch (e) {
    }
  });
  box.querySelector("#sdxShow").addEventListener("click", function() {
    if (!lastZone) return;
    chart.refLines = [
      { price: lastZone.top, color: "#3B82F6", label: T.top, dash: [6, 4] },
      { price: lastZone.bottom, color: "#3B82F6", label: T.bottom, dash: [6, 4] }
    ];
    chart.draw();
  });
  window.LotwiseSdExercise = { evaluate };
})();
