/* Lotwise v3.2.0 – Learn academy: UI strings (7 languages) and practical exercises per lesson.
   Exercises open Replay (virtual money, no future candles) with a market, timeframe and learning overlays preset.
   Overlays show readings of a model – not facts, not signals. */
var LotwiseAcademy = (function () {
  "use strict";

  var UI = {
    en: {
      continueTitle: "Continue where you left off", continueBtn: "Continue: {ch}", startBtn: "Start with lesson 1.1",
      allDone: "You have finished all lessons. Repeat a stage test or practise in Replay.",
      beginnerPath: "New to trading? Go through the stages in order, 1 → 10. Each lesson: read, look at the figures, answer the questions, then do the exercise in Replay.",
      overall: "Overall progress", chaptersDone: "{x} of {y} lessons done", testsPassed: "{x} of {y} stage tests passed",
      stNew: "Not started", stProgress: "In progress", stDone: "All lessons done", stTest: "Stage test passed", recommended: "Recommended next",
      stageLessons: "{x}/{y} lessons", lessonOf: "Lesson {id}", chDone: "Done", chOpen: "Open", chLast: "Last opened",
      chapterList: "Lessons in this stage", secExplain: "Explanation",
      comprehension: "Check your understanding", compQ: "Is this a sound habit?", compYes: "Yes", compNo: "No",
      compRight: "Right – this is a common mistake.", compWrong: "Not quite – this is a common mistake.",
      exTitle: "Practical exercise", exBtn: "Practice in Replay", exPreset: "Opens Replay with {sym} · {tf}", exOv: "Overlay: {list}",
      ovS: "Structure", ovF: "FVG", ovO: "Order Blocks", ovD: "Supply/Demand", ex_sd: "Turn on the Supply/Demand overlay. Step through 30 candles and note for one zone: base candles, edges and whether price came back – without calling it right or wrong.", exJournalBtn: "Open the journal",
      exNote: "Virtual money only. Replay shows no future candles. Overlays are readings of a model – not facts, not signals.",
      ex_order: "Open one practice trade with a stop-loss and a risk of 1 % of the virtual account. Before you click, write down entry, stop and the loss at the stop. Close the trade and compare the result with your note.",
      ex_candles: "Step through 20 candles one by one. For each candle say: green or red, where it closed, how long the wicks are. Find three patterns from this lesson.",
      ex_mtf: "Look at the 4h chart and note the direction in one word. Then switch to 15m. Does the smaller timeframe show the same story? Write one sentence.",
      ex_levels: "Draw two zones (not thin lines) where price turned several times. Step forward and note what price does when it comes back to them.",
      ex_indicator: "Turn on the indicator of this lesson in the chart tools. Step through 30 candles and note two moments where it reacted later than price.",
      ex_structure: "Turn on the Structure overlay. Before stepping forward, mark the last swing high and swing low yourself. Count only a close beyond a swing as a break.",
      ex_liquidity: "Find equal highs or equal lows. Step forward and note whether price moves through them and closes back. Describe what happened next – without calling it right or wrong.",
      ex_fvg: "Turn on the FVG overlay. Check the three-candle rule yourself for two marked gaps. Note whether price came back into the gap within the next 20 candles.",
      ex_ob: "Turn on the Order Block overlay. For one marked block, check: was there displacement and a break of structure after it? Note what you see.",
      ex_sessions: "Step through one full day. Mark where Asia, London and New York start in your local time and compare the size of the candles in each session.",
      ex_corr: "Open ETH on 1h for a start date of your choice, then BTC for the same date. Note three moves where both went the same way and one where they did not.",
      ex_metals: "Step through one week of gold (XAU) on 1h. Note the hours with very small candles and compare them with the trading hours from this lesson.",
      ex_journal: "Close a practice trade, then use “To journal” and add the setup, your feeling and one sentence on what you learned."
    },
    de: {
      continueTitle: "Weitermachen, wo du aufgehört hast", continueBtn: "Weiter: {ch}", startBtn: "Mit Lektion 1.1 starten",
      allDone: "Du hast alle Lektionen abgeschlossen. Wiederhole einen Stufentest oder übe im Replay.",
      beginnerPath: "Neu im Trading? Geh die Stufen der Reihe nach durch, 1 → 10. Jede Lektion: lesen, Abbildungen ansehen, Fragen beantworten, dann die Übung im Replay machen.",
      overall: "Gesamtfortschritt", chaptersDone: "{x} von {y} Lektionen erledigt", testsPassed: "{x} von {y} Stufentests bestanden",
      stNew: "Noch nicht begonnen", stProgress: "Begonnen", stDone: "Alle Lektionen erledigt", stTest: "Stufentest bestanden", recommended: "Als Nächstes empfohlen",
      stageLessons: "{x}/{y} Lektionen", lessonOf: "Lektion {id}", chDone: "Erledigt", chOpen: "Offen", chLast: "Zuletzt geöffnet",
      chapterList: "Lektionen dieser Stufe", secExplain: "Erklärung",
      comprehension: "Verständnis prüfen", compQ: "Ist das eine gute Gewohnheit?", compYes: "Ja", compNo: "Nein",
      compRight: "Richtig – das ist ein häufiger Fehler.", compWrong: "Nicht ganz – das ist ein häufiger Fehler.",
      exTitle: "Praktische Übung", exBtn: "Im Replay üben", exPreset: "Öffnet Replay mit {sym} · {tf}", exOv: "Overlay: {list}",
      ovS: "Struktur", ovF: "FVG", ovO: "Order Blocks", ovD: "Angebot/Nachfrage", ex_sd: "Schalte das Supply/Demand-Overlay ein. Geh 30 Kerzen weiter und notiere für eine Zone: Basiskerzen, Kanten und ob der Preis zurückkam – ohne es richtig oder falsch zu nennen.", exJournalBtn: "Journal öffnen",
      exNote: "Nur virtuelles Geld. Replay zeigt keine zukünftigen Kerzen. Overlays sind Lesarten eines Modells – keine Fakten, keine Signale.",
      ex_order: "Eröffne einen Übungstrade mit Stop-Loss und 1 % Risiko des virtuellen Kontos. Schreib vor dem Klick Einstieg, Stop und den Verlust am Stop auf. Schließe den Trade und vergleiche das Ergebnis mit deiner Notiz.",
      ex_candles: "Geh 20 Kerzen einzeln durch. Sag bei jeder Kerze: grün oder rot, wo sie geschlossen hat, wie lang die Dochte sind. Finde drei Muster aus dieser Lektion.",
      ex_mtf: "Sieh dir den 4h-Chart an und notiere die Richtung in einem Wort. Wechsle dann auf 15m. Zeigt der kleinere Zeitrahmen dieselbe Geschichte? Schreib einen Satz.",
      ex_levels: "Zeichne zwei Zonen (keine dünnen Linien), an denen der Preis mehrfach gedreht hat. Geh vorwärts und notiere, was der Preis tut, wenn er zurückkommt.",
      ex_indicator: "Schalte den Indikator dieser Lektion in den Chart-Werkzeugen ein. Geh 30 Kerzen durch und notiere zwei Momente, in denen er später reagiert hat als der Preis.",
      ex_structure: "Schalte das Struktur-Overlay ein. Markiere vor dem Weiterklicken selbst das letzte Swing-Hoch und Swing-Tief. Zähle nur einen Schlusskurs jenseits eines Swings als Bruch.",
      ex_liquidity: "Suche gleiche Hochs oder gleiche Tiefs. Geh vorwärts und notiere, ob der Preis durchläuft und wieder zurück schließt. Beschreibe, was danach passierte – ohne es richtig oder falsch zu nennen.",
      ex_fvg: "Schalte das FVG-Overlay ein. Prüfe bei zwei markierten Lücken selbst die Drei-Kerzen-Regel. Notiere, ob der Preis innerhalb der nächsten 20 Kerzen in die Lücke zurückkam.",
      ex_ob: "Schalte das Order-Block-Overlay ein. Prüfe bei einem markierten Block: Gab es danach Displacement und einen Strukturbruch? Notiere, was du siehst.",
      ex_sessions: "Geh einen ganzen Tag durch. Markiere, wo Asien, London und New York in deiner Ortszeit beginnen, und vergleiche die Größe der Kerzen je Session.",
      ex_corr: "Öffne ETH auf 1h mit einem Startdatum deiner Wahl, dann BTC mit demselben Datum. Notiere drei Bewegungen in dieselbe Richtung und eine, bei der das nicht so war.",
      ex_metals: "Geh eine Woche Gold (XAU) auf 1h durch. Notiere die Stunden mit sehr kleinen Kerzen und vergleiche sie mit den Handelszeiten aus dieser Lektion.",
      ex_journal: "Schließe einen Übungstrade, nutze dann „Ins Journal“ und ergänze Setup, dein Gefühl und einen Satz dazu, was du gelernt hast."
    },
    tr: {
      continueTitle: "Kaldığın yerden devam et", continueBtn: "Devam: {ch}", startBtn: "Ders 1.1 ile başla",
      allDone: "Tüm dersleri bitirdin. Bir aşama testini tekrarla veya Replay'de pratik yap.",
      beginnerPath: "Trading'de yeni misin? Aşamaları sırayla geç, 1 → 10. Her ders: oku, şekillere bak, soruları cevapla, sonra Replay'de alıştırmayı yap.",
      overall: "Genel ilerleme", chaptersDone: "{y} dersten {x} tanesi tamam", testsPassed: "{y} aşama testinden {x} tanesi geçildi",
      stNew: "Başlanmadı", stProgress: "Devam ediyor", stDone: "Tüm dersler tamam", stTest: "Aşama testi geçildi", recommended: "Sıradaki önerilen",
      stageLessons: "{x}/{y} ders", lessonOf: "Ders {id}", chDone: "Tamam", chOpen: "Açık", chLast: "Son açılan",
      chapterList: "Bu aşamadaki dersler", secExplain: "Açıklama",
      comprehension: "Anladığını kontrol et", compQ: "Bu iyi bir alışkanlık mı?", compYes: "Evet", compNo: "Hayır",
      compRight: "Doğru – bu sık yapılan bir hata.", compWrong: "Tam değil – bu sık yapılan bir hata.",
      exTitle: "Pratik alıştırma", exBtn: "Replay'de pratik yap", exPreset: "Replay'i {sym} · {tf} ile açar", exOv: "Katman: {list}",
      ovS: "Yapı", ovF: "FVG", ovO: "Order Block", ovD: "Arz/Talep", ex_sd: "Supply/Demand overlay’ini aç. 30 mum ilerle ve bir bölge için not et: taban mumları, kenarlar ve fiyatın geri gelip gelmediği – doğru ya da yanlış demeden.", exJournalBtn: "Günlüğü aç",
      exNote: "Yalnızca sanal para. Replay gelecekteki mumları göstermez. Katmanlar bir modelin okumalarıdır – gerçek değil, sinyal değil.",
      ex_order: "Stop-loss ve sanal hesabın %1'i risk ile bir pratik işlem aç. Tıklamadan önce giriş, stop ve stop'taki kaybı yaz. İşlemi kapat ve sonucu notunla karşılaştır.",
      ex_candles: "20 mumu tek tek geç. Her mum için söyle: yeşil mi kırmızı mı, nerede kapandı, fitiller ne kadar uzun. Bu dersten üç formasyon bul.",
      ex_mtf: "4s grafiğe bak ve yönü tek kelimeyle yaz. Sonra 15d'ye geç. Küçük zaman dilimi aynı hikâyeyi mi gösteriyor? Bir cümle yaz.",
      ex_levels: "Fiyatın birkaç kez döndüğü iki bölge çiz (ince çizgi değil). İleri git ve fiyat geri geldiğinde ne yaptığını not et.",
      ex_indicator: "Bu dersin göstergesini grafik araçlarında aç. 30 mum geç ve fiyattan daha geç tepki verdiği iki anı not et.",
      ex_structure: "Yapı katmanını aç. İleri gitmeden önce son swing tepesini ve dibini kendin işaretle. Yalnızca swing ötesinde bir kapanışı kırılım say.",
      ex_liquidity: "Eşit tepeler veya eşit dipler bul. İleri git ve fiyatın bunları geçip geri kapanıp kapanmadığını not et. Sonra ne olduğunu doğru ya da yanlış demeden anlat.",
      ex_fvg: "FVG katmanını aç. İşaretli iki boşlukta üç mum kuralını kendin kontrol et. Fiyatın sonraki 20 mum içinde boşluğa dönüp dönmediğini not et.",
      ex_ob: "Order Block katmanını aç. İşaretli bir blokta kontrol et: ardından displacement ve yapı kırılımı oldu mu? Gördüğünü not et.",
      ex_sessions: "Tam bir günü geç. Asya, Londra ve New York'un yerel saatinle nerede başladığını işaretle ve seanslardaki mum büyüklüklerini karşılaştır.",
      ex_corr: "ETH'yi 1s'de seçtiğin bir başlangıç tarihiyle, sonra BTC'yi aynı tarihle aç. Aynı yöne gittikleri üç hareketi ve gitmedikleri birini not et.",
      ex_metals: "Altının (XAU) bir haftasını 1s'de geç. Çok küçük mumlu saatleri not et ve bu dersteki işlem saatleriyle karşılaştır.",
      ex_journal: "Bir pratik işlemi kapat, sonra “Günlüğe” ile setup'ı, duygunu ve ne öğrendiğine dair bir cümle ekle."
    },
    ar: {
      continueTitle: "تابع من حيث توقفت", continueBtn: "متابعة: {ch}", startBtn: "ابدأ بالدرس 1.1",
      allDone: "أنهيت كل الدروس. أعد اختبار مرحلة أو تدرّب في Replay.",
      beginnerPath: "جديد في التداول؟ اتّبع المراحل بالترتيب من 1 إلى 10. كل درس: اقرأ، انظر إلى الأشكال، أجب عن الأسئلة، ثم نفّذ التمرين في Replay.",
      overall: "التقدّم الإجمالي", chaptersDone: "أنجزت {x} من {y} درسًا", testsPassed: "نجحت في {x} من {y} اختبارات مراحل",
      stNew: "لم يبدأ", stProgress: "قيد التقدّم", stDone: "كل الدروس منجزة", stTest: "نجحت في اختبار المرحلة", recommended: "المقترح التالي",
      stageLessons: "{x}/{y} دروس", lessonOf: "الدرس {id}", chDone: "منجز", chOpen: "مفتوح", chLast: "آخر ما فُتح",
      chapterList: "دروس هذه المرحلة", secExplain: "الشرح",
      comprehension: "تحقّق من فهمك", compQ: "هل هذه عادة سليمة؟", compYes: "نعم", compNo: "لا",
      compRight: "صحيح – هذا خطأ شائع.", compWrong: "ليس تمامًا – هذا خطأ شائع.",
      exTitle: "تمرين عملي", exBtn: "تدرّب في Replay", exPreset: "يفتح Replay على {sym} · {tf}", exOv: "الطبقة: {list}",
      ovS: "الهيكل", ovF: "FVG", ovO: "Order Blocks", ovD: "العرض/الطلب", ex_sd: "شغّل طبقة Supply/Demand. تقدّم 30 شمعة ودوّن لمنطقة واحدة: شموع القاعدة والحواف وهل عاد السعر – دون وصفه بالصواب أو الخطأ.", exJournalBtn: "افتح اليومية",
      exNote: "أموال افتراضية فقط. Replay لا يعرض شموعًا مستقبلية. الطبقات قراءات لنموذج – ليست حقائق ولا إشارات.",
      ex_order: "افتح صفقة تدريبية بوقف خسارة ومخاطرة 1 % من الحساب الافتراضي. قبل النقر اكتب الدخول والوقف والخسارة عند الوقف. أغلق الصفقة وقارن النتيجة بملاحظتك.",
      ex_candles: "تقدّم 20 شمعة واحدة تلو الأخرى. قل لكل شمعة: خضراء أم حمراء، أين أغلقت، وكم طول الذيول. جد ثلاثة أنماط من هذا الدرس.",
      ex_mtf: "انظر إلى رسم 4 ساعات واكتب الاتجاه بكلمة واحدة. ثم انتقل إلى 15 دقيقة. هل يُظهر الإطار الأصغر القصة نفسها؟ اكتب جملة واحدة.",
      ex_levels: "ارسم منطقتين (لا خطوطًا رفيعة) انعكس عندهما السعر عدة مرات. تقدّم ولاحظ ما يفعله السعر عندما يعود إليهما.",
      ex_indicator: "فعّل مؤشر هذا الدرس من أدوات الرسم. تقدّم 30 شمعة ولاحظ لحظتين تفاعل فيهما متأخرًا عن السعر.",
      ex_structure: "فعّل طبقة الهيكل. قبل التقدّم حدّد بنفسك آخر قمة وقاع سوينغ. اعتبر الكسر فقط إغلاقًا وراء السوينغ.",
      ex_liquidity: "جد قممًا متساوية أو قيعانًا متساوية. تقدّم ولاحظ هل يتجاوزها السعر ثم يغلق عائدًا. صف ما حدث بعد ذلك – دون أن تسمّيه صوابًا أو خطأ.",
      ex_fvg: "فعّل طبقة FVG. تحقّق بنفسك من قاعدة الشموع الثلاث لفجوتين محدّدتين. لاحظ هل عاد السعر إلى الفجوة خلال 20 شمعة التالية.",
      ex_ob: "فعّل طبقة Order Block. لكتلة محدّدة تحقّق: هل تبعها Displacement وكسر للهيكل؟ دوّن ما تراه.",
      ex_sessions: "تقدّم يومًا كاملًا. حدّد أين تبدأ آسيا ولندن ونيويورك بتوقيتك المحلي وقارن حجم الشموع في كل جلسة.",
      ex_corr: "افتح ETH على ساعة بتاريخ بدء تختاره، ثم BTC بالتاريخ نفسه. دوّن ثلاث حركات في الاتجاه نفسه وواحدة لم تكن كذلك.",
      ex_metals: "تقدّم أسبوعًا من الذهب (XAU) على ساعة. دوّن الساعات ذات الشموع الصغيرة جدًا وقارنها بساعات التداول من هذا الدرس.",
      ex_journal: "أغلق صفقة تدريبية، ثم استخدم «إلى اليومية» وأضف الإعداد وشعورك وجملة عمّا تعلّمته."
    },
    es: {
      continueTitle: "Continúa donde lo dejaste", continueBtn: "Continuar: {ch}", startBtn: "Empezar con la lección 1.1",
      allDone: "Has terminado todas las lecciones. Repite un test de etapa o practica en Replay.",
      beginnerPath: "¿Nuevo en el trading? Sigue las etapas en orden, 1 → 10. Cada lección: lee, mira las figuras, responde las preguntas y luego haz el ejercicio en Replay.",
      overall: "Progreso total", chaptersDone: "{x} de {y} lecciones hechas", testsPassed: "{x} de {y} tests de etapa aprobados",
      stNew: "Sin empezar", stProgress: "En curso", stDone: "Todas las lecciones hechas", stTest: "Test de etapa aprobado", recommended: "Siguiente recomendado",
      stageLessons: "{x}/{y} lecciones", lessonOf: "Lección {id}", chDone: "Hecha", chOpen: "Pendiente", chLast: "Abierta por última vez",
      chapterList: "Lecciones de esta etapa", secExplain: "Explicación",
      comprehension: "Comprueba lo que entendiste", compQ: "¿Es un buen hábito?", compYes: "Sí", compNo: "No",
      compRight: "Correcto – es un error frecuente.", compWrong: "No exactamente – es un error frecuente.",
      exTitle: "Ejercicio práctico", exBtn: "Practicar en Replay", exPreset: "Abre Replay con {sym} · {tf}", exOv: "Capa: {list}",
      ovS: "Estructura", ovF: "FVG", ovO: "Order Blocks", ovD: "Oferta/Demanda", ex_sd: "Activa el overlay Supply/Demand. Avanza 30 velas y anota para una zona: velas de base, bordes y si el precio volvió, sin llamarlo correcto o incorrecto.", exJournalBtn: "Abrir el diario",
      exNote: "Solo dinero virtual. Replay no muestra velas futuras. Las capas son lecturas de un modelo – no hechos ni señales.",
      ex_order: "Abre un trade de práctica con stop-loss y un riesgo del 1 % de la cuenta virtual. Antes de hacer clic, anota entrada, stop y la pérdida en el stop. Cierra el trade y compara el resultado con tu nota.",
      ex_candles: "Avanza 20 velas una a una. En cada vela di: verde o roja, dónde cerró, qué largo tienen las mechas. Encuentra tres patrones de esta lección.",
      ex_mtf: "Mira el gráfico de 4h y anota la dirección en una palabra. Luego cambia a 15m. ¿El marco menor cuenta la misma historia? Escribe una frase.",
      ex_levels: "Dibuja dos zonas (no líneas finas) donde el precio giró varias veces. Avanza y anota qué hace el precio cuando vuelve a ellas.",
      ex_indicator: "Activa el indicador de esta lección en las herramientas del gráfico. Avanza 30 velas y anota dos momentos en que reaccionó más tarde que el precio.",
      ex_structure: "Activa la capa de Estructura. Antes de avanzar, marca tú mismo el último máximo y mínimo de swing. Cuenta como ruptura solo un cierre más allá de un swing.",
      ex_liquidity: "Busca máximos o mínimos iguales. Avanza y anota si el precio los atraviesa y vuelve a cerrar dentro. Describe qué pasó después – sin llamarlo correcto o incorrecto.",
      ex_fvg: "Activa la capa FVG. Comprueba tú mismo la regla de tres velas en dos huecos marcados. Anota si el precio volvió al hueco en las 20 velas siguientes.",
      ex_ob: "Activa la capa de Order Blocks. En un bloque marcado comprueba: ¿hubo después displacement y una ruptura de estructura? Anota lo que ves.",
      ex_sessions: "Avanza un día completo. Marca dónde empiezan Asia, Londres y Nueva York en tu hora local y compara el tamaño de las velas de cada sesión.",
      ex_corr: "Abre ETH en 1h con una fecha de inicio a tu elección y luego BTC con la misma fecha. Anota tres movimientos en la misma dirección y uno en que no fue así.",
      ex_metals: "Avanza una semana de oro (XAU) en 1h. Anota las horas con velas muy pequeñas y compáralas con el horario de negociación de esta lección.",
      ex_journal: "Cierra un trade de práctica, usa «Al diario» y añade el setup, cómo te sentías y una frase sobre lo que aprendiste."
    },
    ru: {
      continueTitle: "Продолжить с того места, где вы остановились", continueBtn: "Продолжить: {ch}", startBtn: "Начать с урока 1.1",
      allDone: "Вы прошли все уроки. Повторите тест ступени или потренируйтесь в Replay.",
      beginnerPath: "Новичок в трейдинге? Проходите ступени по порядку, 1 → 10. Каждый урок: прочитать, посмотреть рисунки, ответить на вопросы, затем сделать упражнение в Replay.",
      overall: "Общий прогресс", chaptersDone: "Пройдено уроков: {x} из {y}", testsPassed: "Сдано тестов ступеней: {x} из {y}",
      stNew: "Не начато", stProgress: "В процессе", stDone: "Все уроки пройдены", stTest: "Тест ступени сдан", recommended: "Рекомендуем дальше",
      stageLessons: "{x}/{y} уроков", lessonOf: "Урок {id}", chDone: "Пройден", chOpen: "Не пройден", chLast: "Открыт последним",
      chapterList: "Уроки этой ступени", secExplain: "Объяснение",
      comprehension: "Проверьте понимание", compQ: "Это хорошая привычка?", compYes: "Да", compNo: "Нет",
      compRight: "Верно – это частая ошибка.", compWrong: "Не совсем – это частая ошибка.",
      exTitle: "Практическое упражнение", exBtn: "Потренироваться в Replay", exPreset: "Откроет Replay: {sym} · {tf}", exOv: "Слой: {list}",
      ovS: "Структура", ovF: "FVG", ovO: "Order Blocks", ovD: "Спрос/Предложение", ex_sd: "Включите overlay Supply/Demand. Пройдите 30 свечей и запишите для одной зоны: свечи базы, границы и вернулась ли цена – не называя это правильным или неправильным.", exJournalBtn: "Открыть журнал",
      exNote: "Только виртуальные деньги. Replay не показывает будущие свечи. Слои – это прочтения модели, а не факты и не сигналы.",
      ex_order: "Откройте учебную сделку со стоп-лоссом и риском 1 % виртуального счёта. До нажатия запишите вход, стоп и убыток на стопе. Закройте сделку и сравните результат с записью.",
      ex_candles: "Пройдите 20 свечей по одной. Для каждой скажите: зелёная или красная, где закрылась, какой длины тени. Найдите три паттерна из этого урока.",
      ex_mtf: "Посмотрите график 4h и запишите направление одним словом. Затем переключитесь на 15m. Младший таймфрейм рассказывает ту же историю? Напишите одно предложение.",
      ex_levels: "Нарисуйте две зоны (не тонкие линии), где цена несколько раз разворачивалась. Идите вперёд и отмечайте, что делает цена, когда возвращается к ним.",
      ex_indicator: "Включите индикатор этого урока в инструментах графика. Пройдите 30 свечей и отметьте два момента, когда он отреагировал позже цены.",
      ex_structure: "Включите слой «Структура». Прежде чем идти вперёд, сами отметьте последний swing-максимум и минимум. Считайте сломом только закрытие за swing.",
      ex_liquidity: "Найдите равные максимумы или минимумы. Идите вперёд и отметьте, проходит ли цена сквозь них и закрывается ли обратно. Опишите, что было дальше, – не называя это правильным или неправильным.",
      ex_fvg: "Включите слой FVG. Сами проверьте правило трёх свечей для двух отмеченных разрывов. Отметьте, вернулась ли цена в разрыв в следующие 20 свечей.",
      ex_ob: "Включите слой Order Block. Для одного отмеченного блока проверьте: были ли после него displacement и слом структуры? Запишите, что видите.",
      ex_sessions: "Пройдите один полный день. Отметьте, где начинаются Азия, Лондон и Нью-Йорк по вашему времени, и сравните размер свечей в каждой сессии.",
      ex_corr: "Откройте ETH на 1h с выбранной датой начала, затем BTC с той же датой. Отметьте три движения в одну сторону и одно, где это было не так.",
      ex_metals: "Пройдите неделю золота (XAU) на 1h. Отметьте часы с очень маленькими свечами и сравните их с часами торговли из этого урока.",
      ex_journal: "Закройте учебную сделку, затем нажмите «В журнал» и добавьте сетап, ваше состояние и одно предложение о том, что вы поняли."
    },
    pt: {
      continueTitle: "Continue de onde parou", continueBtn: "Continuar: {ch}", startBtn: "Começar pela lição 1.1",
      allDone: "Você concluiu todas as lições. Refaça um teste de etapa ou pratique no Replay.",
      beginnerPath: "Novo no trading? Siga as etapas em ordem, 1 → 10. Cada lição: leia, veja as figuras, responda às perguntas e depois faça o exercício no Replay.",
      overall: "Progresso geral", chaptersDone: "{x} de {y} lições concluídas", testsPassed: "{x} de {y} testes de etapa aprovados",
      stNew: "Não iniciada", stProgress: "Em andamento", stDone: "Todas as lições concluídas", stTest: "Teste de etapa aprovado", recommended: "Próxima recomendada",
      stageLessons: "{x}/{y} lições", lessonOf: "Lição {id}", chDone: "Concluída", chOpen: "Aberta", chLast: "Aberta por último",
      chapterList: "Lições desta etapa", secExplain: "Explicação",
      comprehension: "Verifique o que entendeu", compQ: "Isto é um bom hábito?", compYes: "Sim", compNo: "Não",
      compRight: "Certo – é um erro comum.", compWrong: "Não exatamente – é um erro comum.",
      exTitle: "Exercício prático", exBtn: "Praticar no Replay", exPreset: "Abre o Replay com {sym} · {tf}", exOv: "Camada: {list}",
      ovS: "Estrutura", ovF: "FVG", ovO: "Order Blocks", ovD: "Oferta/Demanda", ex_sd: "Ligue o overlay Supply/Demand. Avance 30 velas e anote para uma zona: velas da base, bordas e se o preço voltou – sem chamar de certo ou errado.", exJournalBtn: "Abrir o diário",
      exNote: "Só dinheiro virtual. O Replay não mostra velas futuras. As camadas são leituras de um modelo – não fatos nem sinais.",
      ex_order: "Abra um trade de prática com stop-loss e risco de 1 % da conta virtual. Antes de clicar, anote entrada, stop e a perda no stop. Feche o trade e compare o resultado com sua anotação.",
      ex_candles: "Avance 20 velas uma a uma. Para cada vela diga: verde ou vermelha, onde fechou, qual o tamanho dos pavios. Encontre três padrões desta lição.",
      ex_mtf: "Veja o gráfico de 4h e anote a direção em uma palavra. Depois mude para 15m. O tempo gráfico menor conta a mesma história? Escreva uma frase.",
      ex_levels: "Desenhe duas zonas (não linhas finas) onde o preço virou várias vezes. Avance e anote o que o preço faz quando volta a elas.",
      ex_indicator: "Ative o indicador desta lição nas ferramentas do gráfico. Avance 30 velas e anote dois momentos em que ele reagiu depois do preço.",
      ex_structure: "Ative a camada Estrutura. Antes de avançar, marque você mesmo o último topo e fundo de swing. Conte como rompimento só um fechamento além de um swing.",
      ex_liquidity: "Procure topos ou fundos iguais. Avance e anote se o preço passa por eles e fecha de volta. Descreva o que aconteceu depois – sem chamar de certo ou errado.",
      ex_fvg: "Ative a camada FVG. Confira você mesmo a regra das três velas em dois gaps marcados. Anote se o preço voltou ao gap nas 20 velas seguintes.",
      ex_ob: "Ative a camada Order Block. Em um bloco marcado, confira: houve displacement e quebra de estrutura depois? Anote o que vê.",
      ex_sessions: "Avance um dia inteiro. Marque onde começam Ásia, Londres e Nova York no seu horário local e compare o tamanho das velas em cada sessão.",
      ex_corr: "Abra ETH em 1h com uma data inicial à sua escolha e depois BTC com a mesma data. Anote três movimentos na mesma direção e um em que não foi assim.",
      ex_metals: "Avance uma semana de ouro (XAU) em 1h. Anote as horas com velas muito pequenas e compare com o horário de negociação desta lição.",
      ex_journal: "Feche um trade de prática, use «Para o diário» e adicione o setup, seu sentimento e uma frase sobre o que aprendeu."
    }
  };

  /* Exercise per lesson: template + Replay preset (exchange, symbol, timeframe, overlays s/f/o). Lessons without a sensible exercise are left out. */
  var T = {
    order: { sym: "BTC", tf: "15m", ov: "" }, candles: { sym: "BTC", tf: "1h", ov: "" }, mtf: { sym: "BTC", tf: "4h", ov: "" },
    levels: { sym: "ETH", tf: "1h", ov: "" }, indicator: { sym: "BTC", tf: "1h", ov: "" }, structure: { sym: "BTC", tf: "15m", ov: "s" },
    liquidity: { sym: "BTC", tf: "15m", ov: "s" }, fvg: { sym: "BTC", tf: "15m", ov: "f" }, ob: { sym: "BTC", tf: "15m", ov: "so" }, sd: { sym: "BTC", tf: "1h", ov: "d" },
    sessions: { sym: "BTC", tf: "1h", ov: "" }, corr: { sym: "ETH", tf: "1h", ov: "" }, metals: { sym: "XAU", tf: "1h", ov: "" },
    journal: { journal: true }
  };
  var MAP = {
    "1.1": "order", "1.2": "order", "1.3": "order", "1.4": "order", "1.5": "levels", "1.6": "order",
    "2.1": "candles", "2.2": "mtf", "2.3": "candles", "2.4": "levels", "2.5": "levels", "2.6": "levels",
    "3.1": "indicator", "3.2": "indicator", "3.3": "indicator", "3.4": "indicator", "3.5": "indicator", "3.6": "indicator", "3.7": "indicator",
    "4.1": "structure", "4.2": "structure", "4.3": "structure", "4.4": "liquidity", "4.5": "fvg", "4.6": "fvg", "4.7": "ob", "4.7b": "ob",
    "4.8": "structure", "4.9": "order",
    "5.1": "sd", "5.2": "sd", "5.3": "sd", "5.4": "sd", "5.5": "sd", "5.6": "sd", "5.7": "sd", "6.1": "sessions", "6.3": "corr", "6.4": "metals",
    "7.1": "order", "7.4": "journal", "7.5": "order", "7.7": "order",
    "9.1": "indicator", "9.2": "indicator"
  };
  var OV_49 = "sfo";

  /* v3.4.2: per-lesson exercise text + preset (academy-ex.js) – no two lessons share an exercise. */
  var EX = (typeof LotwiseAcademyEx !== "undefined") ? LotwiseAcademyEx
    : (typeof require === "function" ? (function () { try { return require("./academy-ex.js"); } catch (e) { return null; } })() : null);

  function exercise(chId) {
    var k = MAP[chId];
    if (!k) return null;
    var p = T[k];
    var own = EX && EX.P[chId];
    if (own) p = own;
    return { id: chId, kind: k, own: !!(EX && EX.T[chId]), journal: !!p.journal, ex: "okx", sym: p.sym || null, tf: p.tf || null, ov: chId === "4.9" ? OV_49 : (p.ov || "") };
  }

  /** The exercise text of one lesson in one language (falls back to English, then to the shared template). */
  function exText(lang, chId) {
    var e = exercise(chId);
    if (!e) return "";
    if (EX && EX.T[chId]) {
      var i = EX.LANGS.indexOf(lang);
      return EX.T[chId][i >= 0 ? i : 0] || EX.T[chId][0];
    }
    return ui(lang, "ex_" + e.kind);
  }

  /** Query string for /trade/: Replay with market, timeframe and overlays preset. */
  function replayQuery(e) {
    if (!e || e.journal) return "";
    return "from=learn&ch=" + encodeURIComponent(e.id) + "&ex=" + e.ex + "&sym=" + encodeURIComponent(e.sym) +
      "&tf=" + encodeURIComponent(e.tf) + "&ov=" + (e.ov || "none") + "&mode=replay";
  }

  function ui(lang, key, vars) {
    var s = (UI[lang] && UI[lang][key] != null) ? UI[lang][key] : (UI.en[key] != null ? UI.en[key] : key);
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }


  /* v3.5.0: Supply & Demand became stage 5, the old stages 5–7 are now 6–8.
     Progress saved before carries no cv; it is moved once (chapter ids, stage tests, last lesson).
     Ids that only exist in the new course (5.5–5.7, 8.x, test 8) mark data as already new. */
  var COURSE_V = 2;
  function shiftId(id) {
    var m = /^([5-7])\.(\d+)$/.exec(String(id));
    return m ? (+m[1] + 1) + "." + m[2] : String(id);
  }
  function isNewShape(p) {
    var c = p.completed || {}, t = p.stageTests || {};
    return Object.keys(c).some(function (k) { return /^8\.|^5\.[5-9]$/.test(k); }) || Object.prototype.hasOwnProperty.call(t, "8");
  }
  /** Returns { progress, changed }. progress always carries cv: 2. */
  function migrateProgress(p) {
    var src = p && typeof p === "object" && !Array.isArray(p) ? p : {};
    var completed = src.completed && typeof src.completed === "object" ? src.completed : {};
    var tests = src.stageTests && typeof src.stageTests === "object" ? src.stageTests : {};
    if (src.cv === COURSE_V || isNewShape(src)) {
      return { progress: { cv: COURSE_V, completed: completed, stageTests: tests }, changed: src.cv !== COURSE_V };
    }
    var c2 = {}, t2 = {};
    Object.keys(completed).forEach(function (k) { c2[shiftId(k)] = completed[k]; });
    Object.keys(tests).forEach(function (k) { var n = +k; t2[n >= 5 && n <= 7 ? String(n + 1) : k] = tests[k]; });
    return { progress: { cv: COURSE_V, completed: c2, stageTests: t2 }, changed: true };
  }
  /** Last opened lesson { ch, at } – moved like the progress when it has no cv. */
  function migrateLast(l) {
    if (!l || typeof l !== "object" || typeof l.ch !== "string") return { last: null, changed: false };
    if (l.cv === COURSE_V) return { last: l, changed: false };
    return { last: { ch: shiftId(l.ch), at: l.at, cv: COURSE_V }, changed: true };
  }
  return { COURSE_V: COURSE_V, migrateProgress: migrateProgress, migrateLast: migrateLast, shiftId: shiftId,
    UI: UI, MAP: MAP, exercise: exercise, exText: exText, replayQuery: replayQuery, ui: ui };
})();
if (typeof module !== "undefined") module.exports = LotwiseAcademy;
