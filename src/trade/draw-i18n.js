/* Lotwise v3.6 drawing tools – strings in 7 languages (simple language). */
(function (root) {
  "use strict";
  var S = {
    en: {
      net: "net {v}",
      t_move: "Select / move", t_trend: "Trend line", t_ray: "Ray", t_xline: "Extended line", t_vline: "Vertical line", t_hline: "Horizontal line",
      t_hray: "Horizontal ray", t_channel: "Parallel channel", t_arrow: "Arrow", t_rect: "Rectangle", t_ellipse: "Ellipse", t_brush: "Brush (freehand)",
      t_fib: "Fib retracement", t_fibext: "Fib extension", t_measure: "Measure", t_long: "Long position", t_short: "Short position",
      t_text: "Text", t_note: "Note", t_plabel: "Price label",
      g_lines: "Lines", g_shapes: "Shapes", g_fib: "Fibonacci", g_text: "Text",
      undo: "Undo", redo: "Redo", copy: "Copy", paste: "Paste", dup: "Duplicate", lock: "Lock", unlock: "Unlock", hide: "Hide", show: "Show",
      front: "Bring forward", back: "Send backward", del: "Delete", magnet: "Magnet", mOff: "off", mWeak: "weak", mStrong: "strong",
      style: "Style", color: "Colour", width: "Width", dash: "Line", solid: "solid", dashed: "dashed", dotted: "dotted", opacity: "Opacity",
      fontSize: "Text size", extend: "Extend to the right", allTf: "Show on all timeframes", levels: "Levels",
      list: "Objects", listEmpty: "No drawings on this market yet.", export: "Export (JSON)", import: "Import (JSON)",
      importOk: "{n} drawings imported.", importBad: "This file has no Lotwise drawings.", migrated: "{n} older drawings were moved to the new format.",
      takeOrder: "Use as practice order", takeMsg: "Order form filled: {side} limit {entry}, stop {stop}, target {tp}, quantity {qty}. Check the values and place the practice order yourself.",
      entry: "Entry", stop: "Stop", target: "Target", qty: "Quantity", risk: "Risk", crv: "CRV", reward: "Reward", bars: "candles",
      posNote: "Learning aid – not a signal. Same numbers as the calculator (account, risk %, fees, slippage).", posErr: "Cannot compute: {e}",
      fsTip: "Tip: drawing is easier in full screen (⛶). Drag with one finger; a magnifier shows the exact point.",
      menu: "Drawing menu", close: "Close", notePrompt: "Note text", textPrompt: "Text", placeHint: "Tap or drag on the chart to place: {tool}",
      clearAll: "Delete all on this market", clearConfirm: "Delete all drawings on this market?"
    },
    de: {
      net: "netto {v}",
      t_move: "Auswählen / verschieben", t_trend: "Trendlinie", t_ray: "Strahl", t_xline: "Erweiterte Linie", t_vline: "Vertikale Linie", t_hline: "Horizontale Linie",
      t_hray: "Horizontaler Strahl", t_channel: "Parallelkanal", t_arrow: "Pfeil", t_rect: "Rechteck", t_ellipse: "Ellipse", t_brush: "Pinsel (Freihand)",
      t_fib: "Fib-Retracement", t_fibext: "Fib-Extension", t_measure: "Messen", t_long: "Long-Position", t_short: "Short-Position",
      t_text: "Text", t_note: "Notiz", t_plabel: "Preis-Label",
      g_lines: "Linien", g_shapes: "Formen", g_fib: "Fibonacci", g_text: "Text",
      undo: "Rückgängig", redo: "Wiederholen", copy: "Kopieren", paste: "Einfügen", dup: "Duplizieren", lock: "Sperren", unlock: "Entsperren", hide: "Ausblenden", show: "Einblenden",
      front: "Eine Ebene nach vorn", back: "Eine Ebene nach hinten", del: "Löschen", magnet: "Magnet", mOff: "aus", mWeak: "schwach", mStrong: "stark",
      style: "Stil", color: "Farbe", width: "Breite", dash: "Linie", solid: "durchgezogen", dashed: "gestrichelt", dotted: "gepunktet", opacity: "Deckkraft",
      fontSize: "Textgröße", extend: "Nach rechts verlängern", allTf: "Auf allen Zeitrahmen anzeigen", levels: "Stufen",
      list: "Objekte", listEmpty: "Noch keine Zeichnungen in diesem Markt.", export: "Exportieren (JSON)", import: "Importieren (JSON)",
      importOk: "{n} Zeichnungen importiert.", importBad: "Diese Datei enthält keine Lotwise-Zeichnungen.", migrated: "{n} ältere Zeichnungen wurden ins neue Format übernommen.",
      takeOrder: "Als Übungsorder übernehmen", takeMsg: "Orderformular ausgefüllt: {side} Limit {entry}, Stop {stop}, Ziel {tp}, Menge {qty}. Prüfe die Werte und gib die Übungsorder selbst auf.",
      entry: "Einstieg", stop: "Stop", target: "Ziel", qty: "Menge", risk: "Risiko", crv: "CRV", reward: "Chance", bars: "Kerzen",
      posNote: "Lernhilfe, kein Signal. Gleiche Zahlen wie der Rechner (Konto, Risiko %, Gebühren, Slippage).", posErr: "Nicht berechenbar: {e}",
      fsTip: "Tipp: Im Vollbild (⛶) zeichnet es sich leichter. Mit einem Finger ziehen; eine Lupe zeigt den genauen Punkt.",
      menu: "Zeichnungs-Menü", close: "Schließen", notePrompt: "Text der Notiz", textPrompt: "Text", placeHint: "Tippe oder ziehe im Chart: {tool}",
      clearAll: "Alle in diesem Markt löschen", clearConfirm: "Alle Zeichnungen in diesem Markt löschen?"
    },
    tr: {
      net: "net {v}",
      t_move: "Seç / taşı", t_trend: "Trend çizgisi", t_ray: "Işın", t_xline: "Uzatılmış çizgi", t_vline: "Dikey çizgi", t_hline: "Yatay çizgi",
      t_hray: "Yatay ışın", t_channel: "Paralel kanal", t_arrow: "Ok", t_rect: "Dikdörtgen", t_ellipse: "Elips", t_brush: "Fırça (serbest)",
      t_fib: "Fib düzeltme", t_fibext: "Fib uzatma", t_measure: "Ölç", t_long: "Long pozisyon", t_short: "Short pozisyon",
      t_text: "Metin", t_note: "Not", t_plabel: "Fiyat etiketi",
      g_lines: "Çizgiler", g_shapes: "Şekiller", g_fib: "Fibonacci", g_text: "Metin",
      undo: "Geri al", redo: "Yinele", copy: "Kopyala", paste: "Yapıştır", dup: "Çoğalt", lock: "Kilitle", unlock: "Kilidi aç", hide: "Gizle", show: "Göster",
      front: "Bir öne getir", back: "Bir arkaya gönder", del: "Sil", magnet: "Mıknatıs", mOff: "kapalı", mWeak: "zayıf", mStrong: "güçlü",
      style: "Stil", color: "Renk", width: "Kalınlık", dash: "Çizgi", solid: "düz", dashed: "kesikli", dotted: "noktalı", opacity: "Opaklık",
      fontSize: "Yazı boyutu", extend: "Sağa uzat", allTf: "Tüm zaman dilimlerinde göster", levels: "Seviyeler",
      list: "Nesneler", listEmpty: "Bu piyasada henüz çizim yok.", export: "Dışa aktar (JSON)", import: "İçe aktar (JSON)",
      importOk: "{n} çizim içe aktarıldı.", importBad: "Bu dosyada Lotwise çizimi yok.", migrated: "{n} eski çizim yeni biçime taşındı.",
      takeOrder: "Alıştırma emri olarak al", takeMsg: "Emir formu dolduruldu: {side} limit {entry}, stop {stop}, hedef {tp}, miktar {qty}. Değerleri kontrol et ve alıştırma emrini kendin ver.",
      entry: "Giriş", stop: "Stop", target: "Hedef", qty: "Miktar", risk: "Risk", crv: "CRV", reward: "Kazanç", bars: "mum",
      posNote: "Öğrenme yardımı, sinyal değil. Hesaplayıcı ile aynı sayılar (hesap, risk %, ücretler, slippage).", posErr: "Hesaplanamıyor: {e}",
      fsTip: "İpucu: Tam ekranda (⛶) çizmek daha kolay. Tek parmakla sürükle; büyüteç tam noktayı gösterir.",
      menu: "Çizim menüsü", close: "Kapat", notePrompt: "Not metni", textPrompt: "Metin", placeHint: "Grafikte dokun veya sürükle: {tool}",
      clearAll: "Bu piyasadakilerin hepsini sil", clearConfirm: "Bu piyasadaki tüm çizimler silinsin mi?"
    },
    ar: {
      net: "صافي {v}",
      t_move: "تحديد / تحريك", t_trend: "خط اتجاه", t_ray: "شعاع", t_xline: "خط ممتد", t_vline: "خط عمودي", t_hline: "خط أفقي",
      t_hray: "شعاع أفقي", t_channel: "قناة متوازية", t_arrow: "سهم", t_rect: "مستطيل", t_ellipse: "قطع ناقص", t_brush: "فرشاة (رسم حر)",
      t_fib: "تصحيح فيبوناتشي", t_fibext: "امتداد فيبوناتشي", t_measure: "قياس", t_long: "مركز Long", t_short: "مركز Short",
      t_text: "نص", t_note: "ملاحظة", t_plabel: "علامة سعر",
      g_lines: "خطوط", g_shapes: "أشكال", g_fib: "فيبوناتشي", g_text: "نص",
      undo: "تراجع", redo: "إعادة", copy: "نسخ", paste: "لصق", dup: "تكرار", lock: "قفل", unlock: "فتح القفل", hide: "إخفاء", show: "إظهار",
      front: "للأمام طبقة", back: "للخلف طبقة", del: "حذف", magnet: "مغناطيس", mOff: "إيقاف", mWeak: "ضعيف", mStrong: "قوي",
      style: "النمط", color: "اللون", width: "السُمك", dash: "الخط", solid: "متصل", dashed: "متقطع", dotted: "منقط", opacity: "الشفافية",
      fontSize: "حجم النص", extend: "تمديد إلى اليمين", allTf: "إظهار في كل الأطر الزمنية", levels: "المستويات",
      list: "العناصر", listEmpty: "لا توجد رسومات في هذا السوق بعد.", export: "تصدير (JSON)", import: "استيراد (JSON)",
      importOk: "تم استيراد {n} رسومات.", importBad: "هذا الملف لا يحتوي على رسومات Lotwise.", migrated: "نُقلت {n} رسومات قديمة إلى الصيغة الجديدة.",
      takeOrder: "استخدامها كأمر تدريبي", takeMsg: "تم ملء نموذج الأمر: {side} حدّي {entry}، وقف {stop}، هدف {tp}، كمية {qty}. راجع القيم وضع الأمر التدريبي بنفسك.",
      entry: "الدخول", stop: "الوقف", target: "الهدف", qty: "الكمية", risk: "المخاطرة", crv: "CRV", reward: "العائد", bars: "شموع",
      posNote: "أداة تعلّم وليست إشارة. نفس أرقام الحاسبة (الحساب، نسبة المخاطرة، الرسوم، الانزلاق).", posErr: "تعذّر الحساب: {e}",
      fsTip: "نصيحة: الرسم أسهل في وضع ملء الشاشة (⛶). اسحب بإصبع واحد؛ تُظهر العدسة النقطة بدقة.",
      menu: "قائمة الرسم", close: "إغلاق", notePrompt: "نص الملاحظة", textPrompt: "النص", placeHint: "المس أو اسحب على الرسم: {tool}",
      clearAll: "حذف الكل في هذا السوق", clearConfirm: "حذف كل الرسومات في هذا السوق؟"
    },
    es: {
      net: "neto {v}",
      t_move: "Seleccionar / mover", t_trend: "Línea de tendencia", t_ray: "Rayo", t_xline: "Línea extendida", t_vline: "Línea vertical", t_hline: "Línea horizontal",
      t_hray: "Rayo horizontal", t_channel: "Canal paralelo", t_arrow: "Flecha", t_rect: "Rectángulo", t_ellipse: "Elipse", t_brush: "Pincel (a mano alzada)",
      t_fib: "Retroceso Fib", t_fibext: "Extensión Fib", t_measure: "Medir", t_long: "Posición long", t_short: "Posición short",
      t_text: "Texto", t_note: "Nota", t_plabel: "Etiqueta de precio",
      g_lines: "Líneas", g_shapes: "Formas", g_fib: "Fibonacci", g_text: "Texto",
      undo: "Deshacer", redo: "Rehacer", copy: "Copiar", paste: "Pegar", dup: "Duplicar", lock: "Bloquear", unlock: "Desbloquear", hide: "Ocultar", show: "Mostrar",
      front: "Traer adelante", back: "Enviar atrás", del: "Borrar", magnet: "Imán", mOff: "apagado", mWeak: "débil", mStrong: "fuerte",
      style: "Estilo", color: "Color", width: "Grosor", dash: "Línea", solid: "continua", dashed: "discontinua", dotted: "punteada", opacity: "Opacidad",
      fontSize: "Tamaño del texto", extend: "Extender a la derecha", allTf: "Mostrar en todos los marcos temporales", levels: "Niveles",
      list: "Objetos", listEmpty: "Aún no hay dibujos en este mercado.", export: "Exportar (JSON)", import: "Importar (JSON)",
      importOk: "{n} dibujos importados.", importBad: "Este archivo no tiene dibujos de Lotwise.", migrated: "{n} dibujos antiguos pasaron al nuevo formato.",
      takeOrder: "Usar como orden de práctica", takeMsg: "Formulario rellenado: {side} límite {entry}, stop {stop}, objetivo {tp}, cantidad {qty}. Revisa los valores y coloca tú la orden de práctica.",
      entry: "Entrada", stop: "Stop", target: "Objetivo", qty: "Cantidad", risk: "Riesgo", crv: "CRV", reward: "Recompensa", bars: "velas",
      posNote: "Ayuda para aprender, no es una señal. Los mismos números que la calculadora (cuenta, % de riesgo, comisiones, slippage).", posErr: "No se puede calcular: {e}",
      fsTip: "Consejo: es más fácil dibujar en pantalla completa (⛶). Arrastra con un dedo; una lupa muestra el punto exacto.",
      menu: "Menú del dibujo", close: "Cerrar", notePrompt: "Texto de la nota", textPrompt: "Texto", placeHint: "Toca o arrastra en el gráfico: {tool}",
      clearAll: "Borrar todo en este mercado", clearConfirm: "¿Borrar todos los dibujos de este mercado?"
    },
    ru: {
      net: "чистый {v}",
      t_move: "Выбрать / двигать", t_trend: "Линия тренда", t_ray: "Луч", t_xline: "Продлённая линия", t_vline: "Вертикальная линия", t_hline: "Горизонтальная линия",
      t_hray: "Горизонтальный луч", t_channel: "Параллельный канал", t_arrow: "Стрелка", t_rect: "Прямоугольник", t_ellipse: "Эллипс", t_brush: "Кисть (от руки)",
      t_fib: "Коррекция Фибоначчи", t_fibext: "Расширение Фибоначчи", t_measure: "Измерить", t_long: "Позиция Long", t_short: "Позиция Short",
      t_text: "Текст", t_note: "Заметка", t_plabel: "Метка цены",
      g_lines: "Линии", g_shapes: "Фигуры", g_fib: "Фибоначчи", g_text: "Текст",
      undo: "Отменить", redo: "Повторить", copy: "Копировать", paste: "Вставить", dup: "Дублировать", lock: "Закрепить", unlock: "Открепить", hide: "Скрыть", show: "Показать",
      front: "На слой вперёд", back: "На слой назад", del: "Удалить", magnet: "Магнит", mOff: "выкл", mWeak: "слабый", mStrong: "сильный",
      style: "Стиль", color: "Цвет", width: "Толщина", dash: "Линия", solid: "сплошная", dashed: "штриховая", dotted: "пунктир", opacity: "Непрозрачность",
      fontSize: "Размер текста", extend: "Продлить вправо", allTf: "Показывать на всех таймфреймах", levels: "Уровни",
      list: "Объекты", listEmpty: "На этом рынке пока нет рисунков.", export: "Экспорт (JSON)", import: "Импорт (JSON)",
      importOk: "Импортировано рисунков: {n}.", importBad: "В этом файле нет рисунков Lotwise.", migrated: "Старые рисунки ({n}) перенесены в новый формат.",
      takeOrder: "Взять как учебный ордер", takeMsg: "Форма заполнена: {side} лимит {entry}, стоп {stop}, цель {tp}, количество {qty}. Проверь значения и выставь учебный ордер сам.",
      entry: "Вход", stop: "Стоп", target: "Цель", qty: "Количество", risk: "Риск", crv: "CRV", reward: "Прибыль", bars: "свечей",
      posNote: "Учебная подсказка, не сигнал. Те же числа, что в калькуляторе (счёт, риск %, комиссии, проскальзывание).", posErr: "Не удаётся посчитать: {e}",
      fsTip: "Совет: рисовать удобнее во весь экран (⛶). Веди одним пальцем; лупа показывает точную точку.",
      menu: "Меню рисунка", close: "Закрыть", notePrompt: "Текст заметки", textPrompt: "Текст", placeHint: "Коснись или проведи по графику: {tool}",
      clearAll: "Удалить всё на этом рынке", clearConfirm: "Удалить все рисунки на этом рынке?"
    },
    pt: {
      net: "líquido {v}",
      t_move: "Selecionar / mover", t_trend: "Linha de tendência", t_ray: "Raio", t_xline: "Linha estendida", t_vline: "Linha vertical", t_hline: "Linha horizontal",
      t_hray: "Raio horizontal", t_channel: "Canal paralelo", t_arrow: "Seta", t_rect: "Retângulo", t_ellipse: "Elipse", t_brush: "Pincel (à mão livre)",
      t_fib: "Retração Fib", t_fibext: "Extensão Fib", t_measure: "Medir", t_long: "Posição long", t_short: "Posição short",
      t_text: "Texto", t_note: "Nota", t_plabel: "Etiqueta de preço",
      g_lines: "Linhas", g_shapes: "Formas", g_fib: "Fibonacci", g_text: "Texto",
      undo: "Desfazer", redo: "Refazer", copy: "Copiar", paste: "Colar", dup: "Duplicar", lock: "Bloquear", unlock: "Desbloquear", hide: "Ocultar", show: "Mostrar",
      front: "Trazer para a frente", back: "Enviar para trás", del: "Apagar", magnet: "Ímã", mOff: "desligado", mWeak: "fraco", mStrong: "forte",
      style: "Estilo", color: "Cor", width: "Espessura", dash: "Linha", solid: "contínua", dashed: "tracejada", dotted: "pontilhada", opacity: "Opacidade",
      fontSize: "Tamanho do texto", extend: "Estender para a direita", allTf: "Mostrar em todos os tempos gráficos", levels: "Níveis",
      list: "Objetos", listEmpty: "Ainda não há desenhos neste mercado.", export: "Exportar (JSON)", import: "Importar (JSON)",
      importOk: "{n} desenhos importados.", importBad: "Este arquivo não tem desenhos do Lotwise.", migrated: "{n} desenhos antigos foram passados para o novo formato.",
      takeOrder: "Usar como ordem de treino", takeMsg: "Formulário preenchido: {side} limite {entry}, stop {stop}, alvo {tp}, quantidade {qty}. Confira os valores e envie você mesmo a ordem de treino.",
      entry: "Entrada", stop: "Stop", target: "Alvo", qty: "Quantidade", risk: "Risco", crv: "CRV", reward: "Retorno", bars: "velas",
      posNote: "Ajuda de estudo, não é sinal. Os mesmos números da calculadora (conta, % de risco, taxas, slippage).", posErr: "Não foi possível calcular: {e}",
      fsTip: "Dica: desenhar é mais fácil em tela cheia (⛶). Arraste com um dedo; uma lupa mostra o ponto exato.",
      menu: "Menu do desenho", close: "Fechar", notePrompt: "Texto da nota", textPrompt: "Texto", placeHint: "Toque ou arraste no gráfico: {tool}",
      clearAll: "Apagar tudo neste mercado", clearConfirm: "Apagar todos os desenhos deste mercado?"
    }
  };
  function lang() {
    var l = "en";
    try { l = (document.documentElement.getAttribute("lang") || "en").toLowerCase().slice(0, 2); } catch (e) {}
    return S[l] ? l : "en";
  }
  function t(key, vars, L) {
    var tb = S[L || lang()] || S.en, s = tb[key] != null ? tb[key] : (S.en[key] != null ? S.en[key] : key);
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(String(vars[k])); });
    return s;
  }
  var api = { S: S, t: t, lang: lang };
  root.LotwiseDrawI18n = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : this);
