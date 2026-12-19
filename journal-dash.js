/* Generated from src/ – do not edit, run npm run build */
var JournalDash = (function() {
  "use strict";
  var I18N = {
    en: {
      dashTitle: "Dashboard",
      dashNote: "Descriptive numbers from your own closed trades – no forecast, no recommendation.",
      kTotal: "Total PnL",
      kWinRate: "Win rate",
      kPf: "Profit factor",
      kAvgR: "Avg. R-multiple",
      kMaxDd: "Max. drawdown",
      kTrades: "Closed trades",
      kRuleBreaks: "Rule breaks",
      kExpectancy: "Avg. result per trade",
      xTotal: "Sum of all closed trades after fees, in USDT. The small line shows the same amount in your own currency (approximate).",
      xWinRate: "Share of closed trades that ended in profit. On its own it says little – read it together with the average R.",
      xPf: "Profit factor = all wins added up ÷ all losses added up. Above 1 means your wins were bigger than your losses in total.",
      xAvgR: "R-multiple = result ÷ planned risk. 1 R is what you would lose at your stop-loss. This is the average over all closed trades.",
      xMaxDd: "Biggest fall of your account below an earlier high, in % of that high. Account = account size of your first trade + all results. Without an account size it is shown in R.",
      xTrades: "Trades with an exit price. Open trades are not counted.",
      xRuleBreaks: "Trades where you ticked at least one rule break. The impact in R compares them with your trades without any rule break.",
      xExpectancy: "Total PnL ÷ number of closed trades, in USDT.",
      xEquity: "Your account over time: account size + cumulative result after each closed trade. The red area is the drawdown – how far the account is below its previous high.",
      xStrategy: "Results per setup. With few trades a number can be pure chance.",
      xPsych: "Emotion and mistake tags from your feeling, your rule breaks, the tag chips and #tags in your note. Avg. R per tag describes past trades – it is not a forecast.",
      learnMore: "Learn more",
      whatIs: "What does this mean?",
      ddInR: "{v} R (no account size)",
      ddHint: "Enter the account size in a trade to see the drawdown in %.",
      ddAbs: "{v} USDT from the high",
      equityLegend: "Line = account · red area = drawdown below the previous high",
      equityLegendR: "Line = cumulative R · red area = drawdown in R (no account size entered)",
      stratTitle: "Performance by setup",
      thSetup: "Setup",
      thTrades: "Trades",
      thWinRate: "Win rate",
      thAvgR: "Avg. R",
      thPf: "PF",
      thNet: "Net (USDT)",
      psTitle: "Trading psychology",
      thTag: "Tag",
      thSumR: "Sum R",
      psNone: "No emotion or mistake tags yet. Pick tag chips when you save a trade, or write e.g. #fomo in the note.",
      psUntagged: "Trades without a tag: {n} · avg. R {r}",
      rbTitle: "Rule breaks",
      rbCount: "{n} of {m} closed trades had a rule break ({k} breaks in total).",
      rbImpact: "Impact vs. trades without breaks",
      rbClean: "Trades without any rule break: {n} · avg. R {r}",
      rbNone: "No rule breaks in these trades.",
      rbTotal: "Total impact: {v} R",
      rbImpactX: "Impact = sum of R of these trades − (their number × avg. R of your trades without any rule break).",
      tagsLead: "Emotion & mistake tags (optional)",
      tag_fomo: "FOMO",
      tag_revenge: "Revenge trade",
      tag_overtrading: "Overtrading",
      tag_hesitation: "Hesitation",
      tag_movedStop: "Moved stop",
      tag_impatience: "Impatience",
      tag_overconfidence: "Overconfidence",
      tag_fear: "Fear",
      tag_earlyExit: "Exited too early"
    },
    de: {
      dashTitle: "Dashboard",
      dashNote: "Beschreibende Zahlen aus deinen eigenen abgeschlossenen Trades – keine Prognose, keine Empfehlung.",
      kTotal: "Gesamt-PnL",
      kWinRate: "Trefferquote",
      kPf: "Profit-Faktor",
      kAvgR: "Ø R-Multiple",
      kMaxDd: "Max. Drawdown",
      kTrades: "Abgeschlossene Trades",
      kRuleBreaks: "Regelbrüche",
      kExpectancy: "Ø Ergebnis pro Trade",
      xTotal: "Summe aller abgeschlossenen Trades nach Gebühren, in USDT. Die kleine Zeile zeigt den Betrag ungefähr in deiner eigenen Währung.",
      xWinRate: "Anteil der abgeschlossenen Trades mit Gewinn. Allein sagt sie wenig – lies sie zusammen mit dem Ø R.",
      xPf: "Profit-Faktor = alle Gewinne zusammen ÷ alle Verluste zusammen. Über 1 heißt: Deine Gewinne waren insgesamt größer als deine Verluste.",
      xAvgR: "R-Multiple = Ergebnis ÷ geplantes Risiko. 1 R ist der Betrag, den du am Stop-Loss verlieren würdest. Hier der Durchschnitt aller abgeschlossenen Trades.",
      xMaxDd: "Größter Rückgang deines Kontos unter ein früheres Hoch, in % dieses Hochs. Konto = Kontogröße deines ersten Trades + alle Ergebnisse. Ohne Kontogröße wird er in R gezeigt.",
      xTrades: "Trades mit Ausstiegspreis. Offene Trades zählen nicht.",
      xRuleBreaks: "Trades, bei denen du mindestens einen Regelbruch angehakt hast. Die Wirkung in R vergleicht sie mit deinen Trades ohne Regelbruch.",
      xExpectancy: "Gesamt-PnL ÷ Anzahl abgeschlossener Trades, in USDT.",
      xEquity: "Dein Konto im Zeitverlauf: Kontogröße + aufsummiertes Ergebnis nach jedem abgeschlossenen Trade. Die rote Fläche ist der Drawdown – wie weit das Konto unter seinem vorigen Hoch liegt.",
      xStrategy: "Ergebnisse je Setup. Bei wenigen Trades kann eine Zahl reiner Zufall sein.",
      xPsych: "Emotions- und Fehler-Tags aus deinem Gefühl, deinen Regelbrüchen, den Tag-Chips und #Tags in deiner Notiz. Ø R je Tag beschreibt vergangene Trades – keine Prognose.",
      learnMore: "Mehr erfahren",
      whatIs: "Was bedeutet das?",
      ddInR: "{v} R (ohne Kontogröße)",
      ddHint: "Trage in einem Trade die Kontogröße ein, um den Drawdown in % zu sehen.",
      ddAbs: "{v} USDT unter dem Hoch",
      equityLegend: "Linie = Konto · rote Fläche = Drawdown unter dem vorigen Hoch",
      equityLegendR: "Linie = aufsummierte R · rote Fläche = Drawdown in R (keine Kontogröße eingetragen)",
      stratTitle: "Ergebnis je Setup",
      thSetup: "Setup",
      thTrades: "Trades",
      thWinRate: "Trefferquote",
      thAvgR: "Ø R",
      thPf: "PF",
      thNet: "Netto (USDT)",
      psTitle: "Trading-Psychologie",
      thTag: "Tag",
      thSumR: "Summe R",
      psNone: "Noch keine Emotions- oder Fehler-Tags. Wähle beim Speichern Tag-Chips oder schreibe z. B. #fomo in die Notiz.",
      psUntagged: "Trades ohne Tag: {n} · Ø R {r}",
      rbTitle: "Regelbrüche",
      rbCount: "{n} von {m} abgeschlossenen Trades hatten einen Regelbruch ({k} Brüche insgesamt).",
      rbImpact: "Wirkung ggü. Trades ohne Bruch",
      rbClean: "Trades ohne Regelbruch: {n} · Ø R {r}",
      rbNone: "Keine Regelbrüche in diesen Trades.",
      rbTotal: "Wirkung gesamt: {v} R",
      rbImpactX: "Wirkung = Summe R dieser Trades − (ihre Anzahl × Ø R deiner Trades ohne Regelbruch).",
      tagsLead: "Emotions- & Fehler-Tags (optional)",
      tag_fomo: "FOMO",
      tag_revenge: "Revenge-Trade",
      tag_overtrading: "Overtrading",
      tag_hesitation: "Zögern",
      tag_movedStop: "Stop verschoben",
      tag_impatience: "Ungeduld",
      tag_overconfidence: "Übermut",
      tag_fear: "Angst",
      tag_earlyExit: "Zu früh ausgestiegen"
    },
    tr: {
      dashTitle: "Panel",
      dashNote: "Kendi kapanmış işlemlerinden betimleyici sayılar – tahmin yok, tavsiye yok.",
      kTotal: "Toplam PnL",
      kWinRate: "Kazanma oranı",
      kPf: "Kâr faktörü",
      kAvgR: "Ort. R-katı",
      kMaxDd: "Maks. drawdown",
      kTrades: "Kapanan işlemler",
      kRuleBreaks: "Kural ihlalleri",
      kExpectancy: "İşlem başına ort. sonuç",
      xTotal: "Komisyonlar sonrası tüm kapanan işlemlerin toplamı, USDT. Küçük satır aynı tutarı yaklaşık olarak kendi para biriminde gösterir.",
      xWinRate: "Kârla kapanan işlemlerin payı. Tek başına az şey söyler – ortalama R ile birlikte oku.",
      xPf: "Kâr faktörü = tüm kazançların toplamı ÷ tüm kayıpların toplamı. 1'in üstü, kazançların toplamda kayıplardan büyük olduğu anlamına gelir.",
      xAvgR: "R-katı = sonuç ÷ planlanan risk. 1 R, stop-loss'ta kaybedeceğin tutardır. Burada tüm kapanan işlemlerin ortalaması.",
      xMaxDd: "Hesabının önceki bir zirvenin altına en büyük düşüşü, o zirvenin %'si olarak. Hesap = ilk işlemindeki hesap büyüklüğü + tüm sonuçlar. Hesap büyüklüğü yoksa R olarak gösterilir.",
      xTrades: "Çıkış fiyatı olan işlemler. Açık işlemler sayılmaz.",
      xRuleBreaks: "En az bir kural ihlali işaretlediğin işlemler. R cinsinden etki, onları hiç ihlal olmayan işlemlerinle karşılaştırır.",
      xExpectancy: "Toplam PnL ÷ kapanan işlem sayısı, USDT.",
      xEquity: "Zaman içinde hesabın: hesap büyüklüğü + her kapanan işlemden sonra birikmiş sonuç. Kırmızı alan drawdown'dur – hesabın önceki zirvesinin ne kadar altında olduğu.",
      xStrategy: "Setup başına sonuçlar. Az işlemle bir sayı tamamen tesadüf olabilir.",
      xPsych: "Duygundan, kural ihlallerinden, etiket çiplerinden ve notundaki #etiketlerden duygu ve hata etiketleri. Etiket başına ort. R geçmiş işlemleri betimler – tahmin değildir.",
      learnMore: "Daha fazla bilgi",
      whatIs: "Bu ne demek?",
      ddInR: "{v} R (hesap büyüklüğü yok)",
      ddHint: "Drawdown'u % olarak görmek için bir işlemde hesap büyüklüğünü gir.",
      ddAbs: "zirveden {v} USDT aşağıda",
      equityLegend: "Çizgi = hesap · kırmızı alan = önceki zirvenin altındaki drawdown",
      equityLegendR: "Çizgi = birikmiş R · kırmızı alan = R cinsinden drawdown (hesap büyüklüğü girilmedi)",
      stratTitle: "Setup başına performans",
      thSetup: "Setup",
      thTrades: "İşlem",
      thWinRate: "Kazanma oranı",
      thAvgR: "Ort. R",
      thPf: "KF",
      thNet: "Net (USDT)",
      psTitle: "Trading psikolojisi",
      thTag: "Etiket",
      thSumR: "Toplam R",
      psNone: "Henüz duygu veya hata etiketi yok. İşlemi kaydederken etiket çiplerini seç ya da nota örn. #fomo yaz.",
      psUntagged: "Etiketsiz işlemler: {n} · ort. R {r}",
      rbTitle: "Kural ihlalleri",
      rbCount: "{m} kapanan işlemin {n} tanesinde kural ihlali vardı (toplam {k} ihlal).",
      rbImpact: "İhlalsiz işlemlere göre etki",
      rbClean: "Hiç ihlal olmayan işlemler: {n} · ort. R {r}",
      rbNone: "Bu işlemlerde kural ihlali yok.",
      rbTotal: "Toplam etki: {v} R",
      rbImpactX: "Etki = bu işlemlerin R toplamı − (sayıları × ihlalsiz işlemlerinin ort. R'si).",
      tagsLead: "Duygu ve hata etiketleri (isteğe bağlı)",
      tag_fomo: "FOMO",
      tag_revenge: "İntikam işlemi",
      tag_overtrading: "Aşırı işlem",
      tag_hesitation: "Tereddüt",
      tag_movedStop: "Stop taşındı",
      tag_impatience: "Sabırsızlık",
      tag_overconfidence: "Aşırı özgüven",
      tag_fear: "Korku",
      tag_earlyExit: "Çok erken çıkış"
    },
    ar: {
      dashTitle: "لوحة المعلومات",
      dashNote: "أرقام وصفية من صفقاتك المغلقة – لا توقعات ولا توصيات.",
      kTotal: "إجمالي الربح/الخسارة",
      kWinRate: "نسبة الربح",
      kPf: "عامل الربح",
      kAvgR: "متوسط مضاعف R",
      kMaxDd: "أقصى تراجع",
      kTrades: "الصفقات المغلقة",
      kRuleBreaks: "كسر القواعد",
      kExpectancy: "متوسط النتيجة لكل صفقة",
      xTotal: "مجموع كل الصفقات المغلقة بعد الرسوم بـ USDT. السطر الصغير يعرض المبلغ نفسه تقريبًا بعملتك.",
      xWinRate: "نسبة الصفقات المغلقة التي انتهت بربح. وحدها لا تقول الكثير – اقرأها مع متوسط R.",
      xPf: "عامل الربح = مجموع كل الأرباح ÷ مجموع كل الخسائر. أكبر من 1 يعني أن أرباحك كانت إجمالًا أكبر من خسائرك.",
      xAvgR: "مضاعف R = النتيجة ÷ المخاطرة المخطط لها. ‏1 R هو ما ستخسره عند وقف الخسارة. هنا المتوسط لكل الصفقات المغلقة.",
      xMaxDd: "أكبر هبوط لحسابك تحت قمة سابقة، كنسبة مئوية من تلك القمة. الحساب = حجم الحساب في صفقتك الأولى + كل النتائج. بدون حجم الحساب يُعرض بوحدات R.",
      xTrades: "صفقات لها سعر خروج. الصفقات المفتوحة لا تُحسب.",
      xRuleBreaks: "صفقات حدّدت فيها كسر قاعدة واحدة على الأقل. الأثر بوحدات R يقارنها بصفقاتك بلا أي كسر.",
      xExpectancy: "إجمالي الربح/الخسارة ÷ عدد الصفقات المغلقة، بـ USDT.",
      xEquity: "حسابك عبر الزمن: حجم الحساب + النتيجة التراكمية بعد كل صفقة مغلقة. المنطقة الحمراء هي التراجع – كم يبعد الحساب تحت قمته السابقة.",
      xStrategy: "النتائج لكل إعداد. مع عدد قليل من الصفقات قد يكون الرقم مجرد صدفة.",
      xPsych: "وسوم المشاعر والأخطاء من شعورك وكسر القواعد ورقائق الوسوم و#الوسوم في ملاحظتك. متوسط R لكل وسم يصف صفقات سابقة – وليس توقعًا.",
      learnMore: "اعرف المزيد",
      whatIs: "ماذا يعني هذا؟",
      ddInR: "{v} R (بدون حجم الحساب)",
      ddHint: "أدخل حجم الحساب في صفقة لترى التراجع كنسبة مئوية.",
      ddAbs: "{v} USDT تحت القمة",
      equityLegend: "الخط = الحساب · المنطقة الحمراء = التراجع تحت القمة السابقة",
      equityLegendR: "الخط = R التراكمي · المنطقة الحمراء = التراجع بوحدات R (لم يُدخل حجم الحساب)",
      stratTitle: "الأداء حسب الإعداد",
      thSetup: "الإعداد",
      thTrades: "الصفقات",
      thWinRate: "نسبة الربح",
      thAvgR: "متوسط R",
      thPf: "عامل الربح",
      thNet: "الصافي (USDT)",
      psTitle: "سيكولوجية التداول",
      thTag: "الوسم",
      thSumR: "مجموع R",
      psNone: "لا توجد وسوم مشاعر أو أخطاء بعد. اختر رقائق الوسوم عند حفظ صفقة أو اكتب مثلًا ‎#fomo في الملاحظة.",
      psUntagged: "صفقات بلا وسم: {n} · متوسط R {r}",
      rbTitle: "كسر القواعد",
      rbCount: "{n} من {m} صفقة مغلقة فيها كسر قاعدة ({k} كسرًا إجمالًا).",
      rbImpact: "الأثر مقارنة بالصفقات بلا كسر",
      rbClean: "صفقات بلا أي كسر: {n} · متوسط R {r}",
      rbNone: "لا كسر للقواعد في هذه الصفقات.",
      rbTotal: "الأثر الإجمالي: {v} R",
      rbImpactX: "الأثر = مجموع R لهذه الصفقات − (عددها × متوسط R لصفقاتك بلا أي كسر).",
      tagsLead: "وسوم المشاعر والأخطاء (اختياري)",
      tag_fomo: "FOMO (الخوف من الفوات)",
      tag_revenge: "صفقة انتقامية",
      tag_overtrading: "إفراط في التداول",
      tag_hesitation: "تردد",
      tag_movedStop: "تحريك الوقف",
      tag_impatience: "نفاد الصبر",
      tag_overconfidence: "ثقة زائدة",
      tag_fear: "خوف",
      tag_earlyExit: "خروج مبكر جدًا"
    },
    es: {
      dashTitle: "Panel",
      dashNote: "Cifras descriptivas de tus propios trades cerrados – sin pronóstico ni recomendación.",
      kTotal: "PnL total",
      kWinRate: "Tasa de acierto",
      kPf: "Factor de beneficio",
      kAvgR: "Múltiplo R medio",
      kMaxDd: "Drawdown máx.",
      kTrades: "Trades cerrados",
      kRuleBreaks: "Reglas rotas",
      kExpectancy: "Resultado medio por trade",
      xTotal: "Suma de todos los trades cerrados después de comisiones, en USDT. La línea pequeña muestra el mismo importe aproximado en tu moneda.",
      xWinRate: "Porcentaje de trades cerrados con ganancia. Sola dice poco – léela junto con la R media.",
      xPf: "Factor de beneficio = suma de todas las ganancias ÷ suma de todas las pérdidas. Por encima de 1, tus ganancias fueron en total mayores que tus pérdidas.",
      xAvgR: "Múltiplo R = resultado ÷ riesgo planificado. 1 R es lo que perderías en tu stop-loss. Aquí, la media de todos los trades cerrados.",
      xMaxDd: "Mayor caída de tu cuenta por debajo de un máximo anterior, en % de ese máximo. Cuenta = tamaño de cuenta de tu primer trade + todos los resultados. Sin tamaño de cuenta se muestra en R.",
      xTrades: "Trades con precio de salida. Los abiertos no cuentan.",
      xRuleBreaks: "Trades en los que marcaste al menos una regla rota. El impacto en R los compara con tus trades sin ninguna regla rota.",
      xExpectancy: "PnL total ÷ número de trades cerrados, en USDT.",
      xEquity: "Tu cuenta en el tiempo: tamaño de cuenta + resultado acumulado tras cada trade cerrado. El área roja es el drawdown – cuánto está la cuenta por debajo de su máximo anterior.",
      xStrategy: "Resultados por setup. Con pocos trades una cifra puede ser pura casualidad.",
      xPsych: "Etiquetas de emoción y error a partir de tu sensación, tus reglas rotas, los chips de etiqueta y las #etiquetas de tu nota. La R media por etiqueta describe trades pasados – no es un pronóstico.",
      learnMore: "Saber más",
      whatIs: "¿Qué significa?",
      ddInR: "{v} R (sin tamaño de cuenta)",
      ddHint: "Introduce el tamaño de cuenta en un trade para ver el drawdown en %.",
      ddAbs: "{v} USDT por debajo del máximo",
      equityLegend: "Línea = cuenta · área roja = drawdown bajo el máximo anterior",
      equityLegendR: "Línea = R acumulada · área roja = drawdown en R (sin tamaño de cuenta)",
      stratTitle: "Rendimiento por setup",
      thSetup: "Setup",
      thTrades: "Trades",
      thWinRate: "Acierto",
      thAvgR: "R media",
      thPf: "FB",
      thNet: "Neto (USDT)",
      psTitle: "Psicología del trading",
      thTag: "Etiqueta",
      thSumR: "Suma R",
      psNone: "Aún no hay etiquetas de emoción o error. Elige chips de etiqueta al guardar un trade o escribe p. ej. #fomo en la nota.",
      psUntagged: "Trades sin etiqueta: {n} · R media {r}",
      rbTitle: "Reglas rotas",
      rbCount: "{n} de {m} trades cerrados tuvieron una regla rota ({k} en total).",
      rbImpact: "Impacto frente a trades sin reglas rotas",
      rbClean: "Trades sin ninguna regla rota: {n} · R media {r}",
      rbNone: "No hay reglas rotas en estos trades.",
      rbTotal: "Impacto total: {v} R",
      rbImpactX: "Impacto = suma de R de estos trades − (su número × R media de tus trades sin reglas rotas).",
      tagsLead: "Etiquetas de emoción y error (opcional)",
      tag_fomo: "FOMO",
      tag_revenge: "Trade de venganza",
      tag_overtrading: "Sobreoperar",
      tag_hesitation: "Duda",
      tag_movedStop: "Stop movido",
      tag_impatience: "Impaciencia",
      tag_overconfidence: "Exceso de confianza",
      tag_fear: "Miedo",
      tag_earlyExit: "Salida demasiado pronto"
    },
    ru: {
      dashTitle: "Обзор",
      dashNote: "Описательные цифры по вашим закрытым сделкам – без прогнозов и рекомендаций.",
      kTotal: "Итоговый PnL",
      kWinRate: "Доля прибыльных",
      kPf: "Профит-фактор",
      kAvgR: "Средний R-множитель",
      kMaxDd: "Макс. просадка",
      kTrades: "Закрытые сделки",
      kRuleBreaks: "Нарушения правил",
      kExpectancy: "Средний результат на сделку",
      xTotal: "Сумма всех закрытых сделок после комиссий, в USDT. Маленькая строка показывает ту же сумму примерно в вашей валюте.",
      xWinRate: "Доля закрытых сделок с прибылью. Сама по себе говорит мало – смотрите вместе со средним R.",
      xPf: "Профит-фактор = сумма всех прибылей ÷ сумма всех убытков. Больше 1 – прибыли в сумме были больше убытков.",
      xAvgR: "R-множитель = результат ÷ запланированный риск. 1 R – это сумма, которую вы потеряете на стоп-лоссе. Здесь среднее по всем закрытым сделкам.",
      xMaxDd: "Наибольшее падение счёта ниже прежнего максимума, в % от этого максимума. Счёт = размер счёта в первой сделке + все результаты. Без размера счёта показывается в R.",
      xTrades: "Сделки с ценой выхода. Открытые не считаются.",
      xRuleBreaks: "Сделки, где отмечено хотя бы одно нарушение правил. Влияние в R сравнивает их со сделками без нарушений.",
      xExpectancy: "Итоговый PnL ÷ число закрытых сделок, в USDT.",
      xEquity: "Ваш счёт во времени: размер счёта + накопленный результат после каждой закрытой сделки. Красная область – просадка: насколько счёт ниже прежнего максимума.",
      xStrategy: "Результаты по сетапам. При малом числе сделок цифра может быть случайностью.",
      xPsych: "Теги эмоций и ошибок из вашего состояния, нарушений правил, чипов тегов и #тегов в заметке. Средний R по тегу описывает прошлые сделки – это не прогноз.",
      learnMore: "Подробнее",
      whatIs: "Что это значит?",
      ddInR: "{v} R (без размера счёта)",
      ddHint: "Укажите размер счёта в сделке, чтобы видеть просадку в %.",
      ddAbs: "{v} USDT ниже максимума",
      equityLegend: "Линия = счёт · красная область = просадка ниже прежнего максимума",
      equityLegendR: "Линия = накопленный R · красная область = просадка в R (размер счёта не указан)",
      stratTitle: "Результаты по сетапам",
      thSetup: "Сетап",
      thTrades: "Сделки",
      thWinRate: "Доля прибыльных",
      thAvgR: "Ср. R",
      thPf: "ПФ",
      thNet: "Нетто (USDT)",
      psTitle: "Психология трейдинга",
      thTag: "Тег",
      thSumR: "Сумма R",
      psNone: "Пока нет тегов эмоций или ошибок. Выберите чипы тегов при сохранении сделки или напишите, например, #fomo в заметке.",
      psUntagged: "Сделки без тега: {n} · ср. R {r}",
      rbTitle: "Нарушения правил",
      rbCount: "{n} из {m} закрытых сделок имели нарушение правил (всего {k}).",
      rbImpact: "Влияние по сравнению со сделками без нарушений",
      rbClean: "Сделки без нарушений: {n} · ср. R {r}",
      rbNone: "В этих сделках нет нарушений правил.",
      rbTotal: "Общее влияние: {v} R",
      rbImpactX: "Влияние = сумма R этих сделок − (их число × ср. R ваших сделок без нарушений).",
      tagsLead: "Теги эмоций и ошибок (необязательно)",
      tag_fomo: "FOMO",
      tag_revenge: "Сделка из мести",
      tag_overtrading: "Овертрейдинг",
      tag_hesitation: "Колебание",
      tag_movedStop: "Сдвинул стоп",
      tag_impatience: "Нетерпение",
      tag_overconfidence: "Самоуверенность",
      tag_fear: "Страх",
      tag_earlyExit: "Слишком ранний выход"
    },
    pt: {
      dashTitle: "Painel",
      dashNote: "Números descritivos dos seus próprios trades fechados – sem previsão nem recomendação.",
      kTotal: "PnL total",
      kWinRate: "Taxa de acerto",
      kPf: "Fator de lucro",
      kAvgR: "Múltiplo R médio",
      kMaxDd: "Drawdown máx.",
      kTrades: "Trades fechados",
      kRuleBreaks: "Regras quebradas",
      kExpectancy: "Resultado médio por trade",
      xTotal: "Soma de todos os trades fechados após taxas, em USDT. A linha pequena mostra o mesmo valor aproximado na sua moeda.",
      xWinRate: "Parcela dos trades fechados que terminaram com lucro. Sozinha diz pouco – leia junto com o R médio.",
      xPf: "Fator de lucro = soma de todos os ganhos ÷ soma de todas as perdas. Acima de 1, seus ganhos foram no total maiores que suas perdas.",
      xAvgR: "Múltiplo R = resultado ÷ risco planejado. 1 R é o que você perderia no stop-loss. Aqui, a média de todos os trades fechados.",
      xMaxDd: "Maior queda da sua conta abaixo de uma máxima anterior, em % dessa máxima. Conta = tamanho da conta no seu primeiro trade + todos os resultados. Sem tamanho da conta, aparece em R.",
      xTrades: "Trades com preço de saída. Trades abertos não contam.",
      xRuleBreaks: "Trades em que você marcou pelo menos uma regra quebrada. O impacto em R os compara com seus trades sem nenhuma regra quebrada.",
      xExpectancy: "PnL total ÷ número de trades fechados, em USDT.",
      xEquity: "Sua conta ao longo do tempo: tamanho da conta + resultado acumulado após cada trade fechado. A área vermelha é o drawdown – quanto a conta está abaixo da máxima anterior.",
      xStrategy: "Resultados por setup. Com poucos trades um número pode ser puro acaso.",
      xPsych: "Tags de emoção e erro a partir do seu sentimento, das regras quebradas, dos chips de tag e das #tags na nota. O R médio por tag descreve trades passados – não é previsão.",
      learnMore: "Saiba mais",
      whatIs: "O que significa?",
      ddInR: "{v} R (sem tamanho da conta)",
      ddHint: "Informe o tamanho da conta em um trade para ver o drawdown em %.",
      ddAbs: "{v} USDT abaixo da máxima",
      equityLegend: "Linha = conta · área vermelha = drawdown abaixo da máxima anterior",
      equityLegendR: "Linha = R acumulado · área vermelha = drawdown em R (tamanho da conta não informado)",
      stratTitle: "Desempenho por setup",
      thSetup: "Setup",
      thTrades: "Trades",
      thWinRate: "Acerto",
      thAvgR: "R médio",
      thPf: "FL",
      thNet: "Líquido (USDT)",
      psTitle: "Psicologia do trading",
      thTag: "Tag",
      thSumR: "Soma R",
      psNone: "Ainda não há tags de emoção ou erro. Escolha chips de tag ao salvar um trade ou escreva, por ex., #fomo na nota.",
      psUntagged: "Trades sem tag: {n} · R médio {r}",
      rbTitle: "Regras quebradas",
      rbCount: "{n} de {m} trades fechados tiveram uma regra quebrada ({k} no total).",
      rbImpact: "Impacto vs. trades sem regras quebradas",
      rbClean: "Trades sem nenhuma regra quebrada: {n} · R médio {r}",
      rbNone: "Nenhuma regra quebrada nestes trades.",
      rbTotal: "Impacto total: {v} R",
      rbImpactX: "Impacto = soma de R destes trades − (quantidade × R médio dos seus trades sem regras quebradas).",
      tagsLead: "Tags de emoção e erro (opcional)",
      tag_fomo: "FOMO",
      tag_revenge: "Trade de vingança",
      tag_overtrading: "Overtrading",
      tag_hesitation: "Hesitação",
      tag_movedStop: "Stop movido",
      tag_impatience: "Impaciência",
      tag_overconfidence: "Excesso de confiança",
      tag_fear: "Medo",
      tag_earlyExit: "Saída cedo demais"
    }
  };
  var LEARN = {
    total: "learn/7/#ch-7-4",
    winRate: "learn/7/#ch-7-1",
    pf: "learn/7/#ch-7-1",
    avgR: "learn/#lex-r-r",
    maxDd: "learn/#lex-drawdown",
    trades: "learn/7/#ch-7-4",
    ruleBreaks: "learn/7/#ch-7-2",
    expectancy: "learn/#lex-expectancy",
    equity: "learn/#lex-drawdown",
    strategy: "learn/7/#ch-7-4",
    psych: "learn/7/#ch-7-6"
  };
  function t(lang, key, vars) {
    var s = I18N[lang] && I18N[lang][key] != null ? I18N[lang][key] : I18N.en[key] != null ? I18N.en[key] : key;
    if (vars) Object.keys(vars).forEach(function(k) {
      s = s.split("{" + k + "}").join(vars[k]);
    });
    return s;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var uid = 0;
  function helpBits(lang, id, xKey, base) {
    uid += 1;
    var pid = "jdx-" + id + "-" + uid;
    var btn = '<button type="button" class="jd-q" aria-expanded="false" aria-controls="' + pid + '" aria-label="' + esc(t(lang, "whatIs")) + '" data-jd-help="' + id + '"><span aria-hidden="true">?</span></button>';
    var pop = '<div class="jd-pop" id="' + pid + '" hidden><p>' + esc(t(lang, xKey)) + "</p>" + (LEARN[id] ? '<a href="' + esc((base || "../") + LEARN[id]) + '">' + esc(t(lang, "learnMore")) + " →</a>" : "") + "</div>";
    return { btn, pop };
  }
  function card(lang, id, label, value, xKey, opts) {
    opts = opts || {};
    var h = helpBits(lang, id, xKey, opts.base);
    return '<div class="jd-card' + (opts.wide ? " jd-wide" : "") + '" data-jd="' + id + '"' + (opts.stat ? ' data-stat="' + opts.stat + '"' : "") + '><div class="jd-head"><span class="jd-label">' + esc(label) + "</span>" + h.btn + '</div><div class="jd-v num' + (opts.cls ? " " + opts.cls : "") + '"><bdi dir="ltr">' + esc(value) + "</bdi></div>" + (opts.sub || "") + h.pop + "</div>";
  }
  function sectionHead(lang, id, title, xKey, base) {
    var h = helpBits(lang, id, xKey, base);
    return '<div class="jd-sec-head"><h2>' + esc(title) + "</h2>" + h.btn + "</div>" + h.pop;
  }
  function wire(root) {
    if (!root) return;
    Array.prototype.forEach.call(root.querySelectorAll("[data-jd-help]"), function(b) {
      b.onclick = function() {
        var pop = document.getElementById(b.getAttribute("aria-controls"));
        if (!pop) return;
        var open = b.getAttribute("aria-expanded") !== "true";
        b.setAttribute("aria-expanded", String(open));
        pop.hidden = !open;
      };
    });
  }
  function cssVar(name, fallback) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name);
      return v && v.trim() || fallback;
    } catch (e) {
      return fallback;
    }
  }
  function drawEquity(canvas, stats) {
    var curve = stats && stats.equityCurve || [];
    var useEq = stats && stats.drawdownBasis === "equity";
    var key = useEq ? "eq" : stats && stats.drawdownBasis === "r" ? "cumR" : "bal";
    var base = useEq ? Number(stats.startBalance) : 0;
    var vals = [base].concat(curve.map(function(c) {
      return Number(c[key]);
    })).filter(function(v) {
      return isFinite(v);
    });
    var g = canvas.getContext("2d");
    var W = canvas.width, H = canvas.height;
    g.clearRect(0, 0, W, H);
    if (vals.length < 2) return;
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    if (lo === hi) {
      hi += 1;
      lo -= 1;
    }
    var span = hi - lo;
    hi += span * 0.08;
    lo -= span * 0.08;
    var padX = 12, padY = 14;
    var X = function(i2) {
      return padX + i2 * ((W - 2 * padX) / Math.max(1, vals.length - 1));
    };
    var Y = function(v) {
      return H - padY - (v - lo) * ((H - 2 * padY) / (hi - lo));
    };
    var peaks = [], pk = -Infinity;
    vals.forEach(function(v) {
      pk = Math.max(pk, v);
      peaks.push(pk);
    });
    g.strokeStyle = cssVar("--lw-line", "#2A3630");
    g.lineWidth = 1;
    g.setLineDash([4, 4]);
    g.beginPath();
    g.moveTo(padX, Y(base));
    g.lineTo(W - padX, Y(base));
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = "rgba(239,68,68,0.28)";
    for (var i = 1; i < vals.length; i++) {
      if (peaks[i - 1] - vals[i - 1] <= 0 && peaks[i] - vals[i] <= 0) continue;
      g.beginPath();
      g.moveTo(X(i - 1), Y(peaks[i - 1]));
      g.lineTo(X(i), Y(peaks[i]));
      g.lineTo(X(i), Y(vals[i]));
      g.lineTo(X(i - 1), Y(vals[i - 1]));
      g.closePath();
      g.fill();
    }
    g.strokeStyle = cssVar("--lw-green", "#35C982");
    g.lineWidth = 2.5;
    g.lineJoin = "round";
    g.beginPath();
    vals.forEach(function(v, j) {
      if (j === 0) g.moveTo(X(j), Y(v));
      else g.lineTo(X(j), Y(v));
    });
    g.stroke();
  }
  return { I18N, LEARN, t, esc, card, sectionHead, helpBits, wire, drawEquity };
})();
if (typeof module !== "undefined") module.exports = JournalDash;
