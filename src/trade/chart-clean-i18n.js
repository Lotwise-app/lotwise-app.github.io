/* Lotwise v4.3.0 – texts for the chart templates, the unified legend and the "hidden marks" note (7 languages). */
var LotwiseCleanI18n = (function () {
  "use strict";
  var T = {
    en: { tpl: "Template", custom: "Own selection", beginner: "Beginner", smc: "SMC", sd: "Supply & Demand", patterns: "Patterns", day: "Day trading", orderflow: "Order flow", all: "Everything (tidy)",
      hidden: "{n} more marks hidden – move the mouse over the chart or tap it to see them.", budget: "Shown at most: {l} labels, {z} zones (detail level).",
      lgStruct: "Structure HH / HL / LH / LL", lgPd: "50 % line (premium / discount)", lgOte: "OTE 62–79 % (strip at the right edge)", lgPattern: "Chart pattern (lines, target / stop)",
      lgCandle: "Candle pattern (newest 5)", lgDay: "Day lines (label at the right)", lgOrb: "Opening range", lgNews: "Macro dates", lgVwap: "VWAP ± bands",
      lgVp: "Volume profile (right column)", lgAsia: "Asia", lgLondon: "London", lgNy: "New York", lgSes: "Sessions (band at the time axis):", lgMerged: "FVG + OB = overlapping zones merged" },
    de: { tpl: "Vorlage", custom: "Eigene Auswahl", beginner: "Anfänger", smc: "SMC", sd: "Supply & Demand", patterns: "Muster", day: "Daytrading", orderflow: "Order Flow", all: "Alles (aufgeräumt)",
      hidden: "{n} weitere Markierungen ausgeblendet – Maus über den Chart bewegen oder antippen, um sie zu sehen.", budget: "Höchstens sichtbar: {l} Beschriftungen, {z} Zonen (Detailstufe).",
      lgStruct: "Struktur HH / HL / LH / LL", lgPd: "50-%-Linie (Premium / Discount)", lgOte: "OTE 62–79 % (Streifen am rechten Rand)", lgPattern: "Chartmuster (Linien, Ziel / Stop)",
      lgCandle: "Kerzenmuster (neueste 5)", lgDay: "Tageslinien (Beschriftung rechts)", lgOrb: "Opening Range", lgNews: "Makro-Termine", lgVwap: "VWAP ± Bänder",
      lgVp: "Volumenprofil (rechte Spalte)", lgAsia: "Asien", lgLondon: "London", lgNy: "New York", lgSes: "Sessions (Band an der Zeitachse):", lgMerged: "FVG + OB = überlappende Zonen zusammengefasst" },
    tr: { tpl: "Şablon", custom: "Kendi seçimin", beginner: "Başlangıç", smc: "SMC", sd: "Arz & Talep", patterns: "Formasyonlar", day: "Gün içi işlem", orderflow: "Emir akışı", all: "Hepsi (düzenli)",
      hidden: "{n} işaret daha gizlendi – görmek için fareyi grafiğin üzerine getir veya dokun.", budget: "En fazla görünen: {l} etiket, {z} bölge (ayrıntı düzeyi).",
      lgStruct: "Yapı HH / HL / LH / LL", lgPd: "%50 çizgisi (premium / discount)", lgOte: "OTE %62–79 (sağ kenarda şerit)", lgPattern: "Grafik formasyonu (çizgiler, hedef / stop)",
      lgCandle: "Mum formasyonu (en yeni 5)", lgDay: "Gün çizgileri (etiket sağda)", lgOrb: "Açılış aralığı", lgNews: "Makro tarihler", lgVwap: "VWAP ± bantlar",
      lgVp: "Hacim profili (sağ sütun)", lgAsia: "Asya", lgLondon: "Londra", lgNy: "New York", lgSes: "Seanslar (zaman ekseninde bant):", lgMerged: "FVG + OB = çakışan bölgeler birleştirildi" },
    ar: { tpl: "قالب", custom: "اختيارك", beginner: "مبتدئ", smc: "SMC", sd: "العرض والطلب", patterns: "الأنماط", day: "التداول اليومي", orderflow: "تدفق الأوامر", all: "الكل (مرتّب)",
      hidden: "تم إخفاء {n} علامة أخرى – حرّك الفأرة فوق الرسم أو المسه لرؤيتها.", budget: "الحد الأقصى المعروض: {l} تسمية، {z} منطقة (مستوى التفاصيل).",
      lgStruct: "الهيكل HH / HL / LH / LL", lgPd: "خط 50 % (premium / discount)", lgOte: "OTE ‏62–79 % (شريط عند الحافة اليمنى)", lgPattern: "نموذج الرسم (خطوط، هدف / وقف)",
      lgCandle: "نموذج الشموع (أحدث 5)", lgDay: "خطوط اليوم (التسمية على اليمين)", lgOrb: "نطاق الافتتاح", lgNews: "مواعيد اقتصادية", lgVwap: "VWAP ± نطاقات",
      lgVp: "ملف الحجم (العمود الأيمن)", lgAsia: "آسيا", lgLondon: "لندن", lgNy: "نيويورك", lgSes: "الجلسات (شريط عند محور الوقت):", lgMerged: "FVG + OB = مناطق متداخلة مدمجة" },
    es: { tpl: "Plantilla", custom: "Selección propia", beginner: "Principiante", smc: "SMC", sd: "Oferta y demanda", patterns: "Patrones", day: "Day trading", orderflow: "Flujo de órdenes", all: "Todo (ordenado)",
      hidden: "{n} marcas más ocultas: pasa el ratón por el gráfico o tócalo para verlas.", budget: "Como máximo visibles: {l} etiquetas, {z} zonas (nivel de detalle).",
      lgStruct: "Estructura HH / HL / LH / LL", lgPd: "Línea del 50 % (premium / discount)", lgOte: "OTE 62–79 % (franja en el borde derecho)", lgPattern: "Patrón de gráfico (líneas, objetivo / stop)",
      lgCandle: "Patrón de velas (las 5 más recientes)", lgDay: "Líneas del día (etiqueta a la derecha)", lgOrb: "Rango de apertura", lgNews: "Fechas macro", lgVwap: "VWAP ± bandas",
      lgVp: "Perfil de volumen (columna derecha)", lgAsia: "Asia", lgLondon: "Londres", lgNy: "Nueva York", lgSes: "Sesiones (banda en el eje de tiempo):", lgMerged: "FVG + OB = zonas superpuestas unidas" },
    ru: { tpl: "Шаблон", custom: "Свой выбор", beginner: "Новичок", smc: "SMC", sd: "Спрос и предложение", patterns: "Паттерны", day: "Дейтрейдинг", orderflow: "Поток ордеров", all: "Всё (аккуратно)",
      hidden: "Скрыто ещё {n} отметок – наведите мышь на график или коснитесь его, чтобы их увидеть.", budget: "Максимум на экране: {l} подписей, {z} зон (уровень детализации).",
      lgStruct: "Структура HH / HL / LH / LL", lgPd: "Линия 50 % (premium / discount)", lgOte: "OTE 62–79 % (полоса у правого края)", lgPattern: "Фигура графика (линии, цель / стоп)",
      lgCandle: "Свечной паттерн (5 последних)", lgDay: "Дневные линии (подпись справа)", lgOrb: "Диапазон открытия", lgNews: "Макро-даты", lgVwap: "VWAP ± полосы",
      lgVp: "Профиль объёма (правая колонка)", lgAsia: "Азия", lgLondon: "Лондон", lgNy: "Нью-Йорк", lgSes: "Сессии (полоса у оси времени):", lgMerged: "FVG + OB = пересекающиеся зоны объединены" },
    pt: { tpl: "Modelo", custom: "Seleção própria", beginner: "Iniciante", smc: "SMC", sd: "Oferta e demanda", patterns: "Padrões", day: "Day trade", orderflow: "Fluxo de ordens", all: "Tudo (organizado)",
      hidden: "Mais {n} marcações ocultas – passe o mouse sobre o gráfico ou toque nele para vê-las.", budget: "No máximo visíveis: {l} rótulos, {z} zonas (nível de detalhe).",
      lgStruct: "Estrutura HH / HL / LH / LL", lgPd: "Linha de 50 % (premium / discount)", lgOte: "OTE 62–79 % (faixa na borda direita)", lgPattern: "Padrão gráfico (linhas, alvo / stop)",
      lgCandle: "Padrão de velas (5 mais recentes)", lgDay: "Linhas do dia (rótulo à direita)", lgOrb: "Faixa de abertura", lgNews: "Datas macro", lgVwap: "VWAP ± bandas",
      lgVp: "Perfil de volume (coluna direita)", lgAsia: "Ásia", lgLondon: "Londres", lgNy: "Nova York", lgSes: "Sessões (faixa no eixo do tempo):", lgMerged: "FVG + OB = zonas sobrepostas unidas" }
  };
  function lang() { var l = (document.documentElement.lang || "en").slice(0, 2); return T[l] ? l : "en"; }
  // v5.1.0: phone – every chart switch behind one "⚙ Display" button (bottom sheet)
  var V51 = {
    en: { ccOpen: "Display", ccTitle: "Chart display", ccDone: "Done" },
    de: { ccOpen: "Anzeige", ccTitle: "Chart-Anzeige", ccDone: "Fertig" },
    tr: { ccOpen: "Görünüm", ccTitle: "Grafik görünümü", ccDone: "Tamam" },
    ar: { ccOpen: "العرض", ccTitle: "عرض الرسم البياني", ccDone: "تم" },
    es: { ccOpen: "Vista", ccTitle: "Vista del gráfico", ccDone: "Listo" },
    ru: { ccOpen: "Вид", ccTitle: "Вид графика", ccDone: "Готово" },
    pt: { ccOpen: "Exibição", ccTitle: "Exibição do gráfico", ccDone: "Concluir" }
  };
  Object.keys(V51).forEach(function (l) { if (T[l]) Object.keys(V51[l]).forEach(function (k) { T[l][k] = V51[l][k]; }); });
  function t(k, vars) {
    var s = (T[lang()] && T[lang()][k]) || T.en[k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.split("{" + v + "}").join(String(vars[v])); });
    return s;
  }
  return { T: T, t: t, lang: lang };
})();
