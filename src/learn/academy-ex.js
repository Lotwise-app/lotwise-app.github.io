/* Lotwise v4.0.0 – one practical exercise per lesson (7 languages: en de tr ar es ru pt) + its Replay preset.
   Lessons that share a template kind (academy-data.js T / ex_<kind>) are given their own text here, so that no two
   lessons show the same exercise. Preset: sym, tf, ov (overlays s = structure, f = FVG, o = order blocks, d = supply/demand, v3.7: b = breaker, l = liquidity, p = premium/discount, i = inducement).
   Loaded before academy-data.js; read by LotwiseAcademy.exercise(). No signals – exercises ask to observe and note. */
var LotwiseAcademyEx = {
  LANGS: ["en", "de", "tr", "ar", "es", "ru", "pt"],
  P: {
    "1.1": { sym: "BTC", tf: "15m", ov: "" }, "1.2": { sym: "BTC", tf: "15m", ov: "" }, "1.3": { sym: "BTC", tf: "15m", ov: "" },
    "1.4": { sym: "BTC", tf: "15m", ov: "" }, "1.5": { sym: "BTC", tf: "1m", ov: "" }, "1.6": { sym: "BTC", tf: "15m", ov: "" },
    "2.1": { sym: "BTC", tf: "1h", ov: "" }, "2.3": { sym: "BTC", tf: "1h", ov: "" }, "2.4": { sym: "ETH", tf: "1h", ov: "" },
    "2.5": { sym: "ETH", tf: "1h", ov: "" }, "2.6": { sym: "BTC", tf: "1h", ov: "" },
    "3.1": { sym: "BTC", tf: "1h", ov: "" }, "3.2": { sym: "BTC", tf: "1h", ov: "" }, "3.3": { sym: "BTC", tf: "1h", ov: "" },
    "3.4": { sym: "BTC", tf: "15m", ov: "" }, "3.5": { sym: "BTC", tf: "1h", ov: "" }, "3.6": { sym: "BTC", tf: "1h", ov: "" },
    "4.2": { sym: "BTC", tf: "15m", ov: "s" }, "4.3": { sym: "BTC", tf: "15m", ov: "s" }, "4.5": { sym: "BTC", tf: "15m", ov: "f" },
    "4.4": { sym: "BTC", tf: "15m", ov: "sl" }, "4.6": { sym: "BTC", tf: "15m", ov: "f" }, "4.7b": { sym: "BTC", tf: "1h", ov: "sob" },
    "4.8": { sym: "BTC", tf: "1h", ov: "sp" }, "4.9": { sym: "BTC", tf: "15m", ov: "sfo" },
    "5.1": { sym: "BTC", tf: "1h", ov: "d" }, "5.2": { sym: "ETH", tf: "1h", ov: "d" }, "5.3": { sym: "BTC", tf: "4h", ov: "d" }, "5.4": { sym: "BTC", tf: "1h", ov: "d" }, "5.5": { sym: "ETH", tf: "15m", ov: "d" }, "5.6": { sym: "BTC", tf: "15m", ov: "fod" }, "5.7": { sym: "BTC", tf: "15m", ov: "d" },
    "7.1": { sym: "BTC", tf: "15m", ov: "" }, "7.5": { sym: "BTC", tf: "15m", ov: "" }, "7.7": { sym: "BTC", tf: "15m", ov: "" },
    "9.1": { sym: "BTC", tf: "15m", ov: "" }, "9.2": { sym: "ETH", tf: "15m", ov: "" }
  },
  T: {
    "9.1": [
      "Open the “Order flow & volume” menu above the chart and turn on Volume profile. Step through 40 candles. Note the POC price at the start and at the end, and how many candles closed above the value area and how many below. Do not say what comes next.",
      "Öffne das Menü „Order Flow & Volumen“ über dem Chart und schalte Volumenprofil ein. Geh 40 Kerzen weiter. Notiere den POC-Preis am Anfang und am Ende und wie viele Kerzen über und wie viele unter der Value Area geschlossen haben. Sag nicht, was als Nächstes kommt.",
      "Grafiğin üstündeki “Emir akışı ve hacim” menüsünü aç ve Hacim profilini etkinleştir. 40 mum ilerle. Başta ve sonda POC fiyatını, kaç mumun değer alanının üstünde ve kaçının altında kapandığını not et. Sonrasını tahmin etme.",
      "افتح قائمة «تدفق الأوامر والحجم» فوق الرسم وشغّل ملف الحجم. تقدّم 40 شمعة. سجّل سعر POC في البداية والنهاية، وكم شمعة أغلقت فوق منطقة القيمة وكم تحتها. لا تقل ما سيأتي بعد ذلك.",
      "Abre el menú «Flujo de órdenes y volumen» encima del gráfico y activa el perfil de volumen. Avanza 40 velas. Anota el precio del POC al inicio y al final, y cuántas velas cerraron por encima y cuántas por debajo del área de valor. No digas qué viene después.",
      "Откройте меню «Поток ордеров и объём» над графиком и включите профиль объёма. Пройдите 40 свечей. Запишите цену POC в начале и в конце, а также сколько свечей закрылось выше и сколько ниже зоны стоимости. Не говорите, что будет дальше.",
      "Abra o menu “Fluxo de ordens e volume” acima do gráfico e ligue o perfil de volume. Avance 40 candles. Anote o preço do POC no início e no fim, e quantos candles fecharam acima e quantos abaixo da área de valor. Não diga o que vem depois."
    ],
    "9.2": [
      "Turn on VWAP in the “Order flow & volume” menu. Step through one full UTC day. Count how many candles closed above and below VWAP and mark the moment VWAP restarts at 00:00 UTC. Write one sentence for a Long and one for a Short reading.",
      "Schalte VWAP im Menü „Order Flow & Volumen“ ein. Geh einen ganzen UTC-Tag durch. Zähle, wie viele Kerzen über und unter dem VWAP geschlossen haben, und markiere den Moment, in dem der VWAP um 00:00 UTC neu beginnt. Schreibe einen Satz für eine Long- und einen für eine Short-Lesart.",
      "“Emir akışı ve hacim” menüsünde VWAP’ı aç. Bir tam UTC gününü ilerle. VWAP’ın üstünde ve altında kaç mumun kapandığını say ve VWAP’ın 00:00 UTC’de yeniden başladığı anı işaretle. Bir Long ve bir Short okuması için birer cümle yaz.",
      "شغّل VWAP من قائمة «تدفق الأوامر والحجم». تقدّم يومًا كاملًا بتوقيت UTC. عدّ الشموع التي أغلقت فوق VWAP وتحته، وعلّم لحظة إعادة بدء VWAP عند 00:00 UTC. اكتب جملة لقراءة Long وجملة لقراءة Short.",
      "Activa el VWAP en el menú «Flujo de órdenes y volumen». Avanza un día UTC completo. Cuenta cuántas velas cerraron por encima y por debajo del VWAP y marca el momento en que el VWAP se reinicia a las 00:00 UTC. Escribe una frase para una lectura long y otra para una short.",
      "Включите VWAP в меню «Поток ордеров и объём». Пройдите целый день по UTC. Посчитайте, сколько свечей закрылось выше и ниже VWAP, и отметьте момент, когда VWAP начинается заново в 00:00 UTC. Напишите одно предложение для лонг- и одно для шорт-прочтения.",
      "Ligue o VWAP no menu “Fluxo de ordens e volume”. Avance um dia UTC inteiro. Conte quantos candles fecharam acima e abaixo do VWAP e marque o momento em que o VWAP recomeça às 00:00 UTC. Escreva uma frase para uma leitura long e uma para uma short."
    ],
    "1.1": [
      "Open a small practice long and close it, then a small practice short and close it. Write one sentence: why can a perpetual future gain when price falls, while with spot you can only sell coins you own?",
      "Öffne einen kleinen Übungs-Long und schließe ihn, dann einen kleinen Übungs-Short und schließe ihn. Schreibe einen Satz: Warum kann ein Perpetual Future bei fallendem Preis Gewinn bringen, während du bei Spot nur Coins verkaufen kannst, die du besitzt?",
      "Küçük bir pratik long aç ve kapat, sonra küçük bir pratik short aç ve kapat. Tek cümle yaz: Perpetual future fiyat düşerken neden kazandırabilir, spotta ise yalnızca sahip olduğun coinleri satabilirsin?",
      "افتح صفقة Long تدريبية صغيرة وأغلقها، ثم صفقة Short تدريبية صغيرة وأغلقها. اكتب جملة واحدة: لماذا يمكن أن يربح العقد الدائم (Perpetual) عند هبوط السعر، بينما في السوق الفوري (Spot) لا يمكنك إلا بيع العملات التي تملكها؟",
      "Abre un long de práctica pequeño y ciérralo; luego un short de práctica pequeño y ciérralo. Escribe una frase: ¿por qué un futuro perpetuo puede ganar cuando el precio baja, mientras que en spot solo puedes vender monedas que tienes?",
      "Откройте небольшой учебный лонг и закройте его, затем небольшой учебный шорт и закройте его. Напишите одно предложение: почему бессрочный фьючерс может принести прибыль при падении цены, а на споте можно продать только те монеты, которые у вас есть?",
      "Abra um long de prática pequeno e feche-o; depois um short de prática pequeno e feche-o. Escreva uma frase: por que um futuro perpétuo pode ganhar quando o preço cai, enquanto no spot você só pode vender moedas que possui?"
    ],
    "1.2": [
      "Open a practice long with a stop below the entry and close it. Then open a practice short at a similar price with the stop above the entry. Note for both trades where the stop sat and which way price had to move for a gain.",
      "Öffne einen Übungs-Long mit Stop unter dem Einstieg und schließe ihn. Öffne dann einen Übungs-Short zu einem ähnlichen Preis mit Stop über dem Einstieg. Notiere für beide Trades, wo der Stop lag und in welche Richtung sich der Preis für einen Gewinn bewegen musste.",
      "Girişin altında stoplu bir pratik long aç ve kapat. Sonra benzer fiyattan, stopu girişin üstünde olan bir pratik short aç. İki işlem için de stopun nerede olduğunu ve kazanç için fiyatın hangi yöne gitmesi gerektiğini not et.",
      "افتح صفقة Long تدريبية مع وقف أسفل الدخول وأغلقها. ثم افتح صفقة Short تدريبية بسعر مشابه مع وقف أعلى الدخول. دوّن للصفقتين أين كان الوقف وفي أي اتجاه كان على السعر أن يتحرك لتحقيق ربح.",
      "Abre un long de práctica con el stop debajo de la entrada y ciérralo. Luego abre un short de práctica a un precio parecido con el stop encima de la entrada. Anota en ambos dónde estaba el stop y hacia dónde tenía que moverse el precio para ganar.",
      "Откройте учебный лонг со стопом ниже входа и закройте его. Затем откройте учебный шорт по похожей цене со стопом выше входа. Запишите для обеих сделок, где стоял стоп и куда цена должна была пойти для прибыли.",
      "Abra um long de prática com stop abaixo da entrada e feche-o. Depois abra um short de prática a um preço parecido com stop acima da entrada. Anote nos dois onde estava o stop e para que lado o preço precisava andar para dar ganho."
    ],
    "1.3": [
      "Place a limit order below the current price and, separately, a market order. Step forward and compare each fill price with the price you saw when you clicked. Note why the limit order had no slippage.",
      "Lege eine Limit-Order unter den aktuellen Preis und getrennt davon eine Market-Order. Gehe vorwärts und vergleiche jeden Ausführungspreis mit dem Preis, den du beim Klick gesehen hast. Notiere, warum die Limit-Order keinen Slippage hatte.",
      "Mevcut fiyatın altına bir limit emir, ayrıca bir piyasa emri ver. İleri git ve her dolum fiyatını tıkladığın andaki fiyatla karşılaştır. Limit emirde neden kayma (slippage) olmadığını not et.",
      "ضع أمرًا محددًا (Limit) أسفل السعر الحالي، وبشكل منفصل أمرًا بسعر السوق (Market). تقدّم وقارن سعر تنفيذ كل منهما بالسعر الذي رأيته عند النقر. دوّن لماذا لم يكن للأمر المحدد انزلاق سعري.",
      "Coloca una orden límite por debajo del precio actual y, aparte, una orden de mercado. Avanza y compara cada precio de ejecución con el precio que viste al hacer clic. Anota por qué la orden límite no tuvo slippage.",
      "Поставьте лимитный ордер ниже текущей цены и отдельно рыночный ордер. Идите вперёд и сравните цену исполнения каждого с ценой, которую вы видели при нажатии. Запишите, почему у лимитного ордера не было проскальзывания.",
      "Coloque uma ordem limite abaixo do preço atual e, separadamente, uma ordem a mercado. Avance e compare cada preço de execução com o preço que você viu ao clicar. Anote por que a ordem limite não teve slippage."
    ],
    "1.4": [
      "Open and close one practice trade. From the trade list, write down the entry fee, the exit fee and the slippage, and work out which share of the result went to costs.",
      "Öffne und schließe einen Übungs-Trade. Schreibe aus der Trade-Liste die Gebühr beim Einstieg, die Gebühr beim Ausstieg und den Slippage ab und rechne aus, welcher Anteil des Ergebnisses an Kosten ging.",
      "Bir pratik işlem aç ve kapat. İşlem listesinden giriş ücretini, çıkış ücretini ve kaymayı yaz; sonucun ne kadarının maliyete gittiğini hesapla.",
      "افتح صفقة تدريبية وأغلقها. اكتب من قائمة الصفقات رسوم الدخول ورسوم الخروج والانزلاق، واحسب أي جزء من النتيجة ذهب إلى التكاليف.",
      "Abre y cierra una operación de práctica. Copia de la lista de operaciones la comisión de entrada, la de salida y el slippage, y calcula qué parte del resultado se fue en costes.",
      "Откройте и закройте одну учебную сделку. Выпишите из списка сделок комиссию на входе, комиссию на выходе и проскальзывание и посчитайте, какая доля результата ушла на издержки.",
      "Abra e feche um trade de prática. Anote da lista de trades a taxa de entrada, a taxa de saída e o slippage, e calcule que parte do resultado foi para custos."
    ],
    "1.5": [
      "Step through 30 one-minute candles and find two candles with a very long range. Write one sentence on what a thin order book (few bids and asks near the price) would mean for the fill price of a market order in such a moment.",
      "Gehe 30 Ein-Minuten-Kerzen durch und finde zwei Kerzen mit sehr großer Spanne. Schreibe einen Satz dazu, was ein dünnes Orderbuch (wenige Bids und Asks nahe am Preis) in so einem Moment für den Ausführungspreis einer Market-Order bedeuten würde.",
      "30 adet bir dakikalık mumu tek tek geç ve aralığı çok geniş iki mum bul. Böyle bir anda ince bir emir defterinin (fiyata yakın az alış ve satış emri) piyasa emrinin dolum fiyatı için ne anlama geleceğini tek cümleyle yaz.",
      "تقدّم عبر 30 شمعة دقيقة واحدة وابحث عن شمعتين بمدى كبير جدًا. اكتب جملة واحدة عمّا يعنيه دفتر أوامر رقيق (قليل من أوامر الشراء والبيع قرب السعر) لسعر تنفيذ أمر السوق في لحظة كهذه.",
      "Avanza 30 velas de un minuto y busca dos velas con un rango muy grande. Escribe una frase sobre lo que significaría un libro de órdenes delgado (pocas órdenes de compra y venta cerca del precio) para el precio de ejecución de una orden de mercado en ese momento.",
      "Пройдите 30 минутных свечей и найдите две свечи с очень большим диапазоном. Напишите одно предложение о том, что тонкий стакан (мало заявок на покупку и продажу рядом с ценой) означал бы в такой момент для цены исполнения рыночного ордера.",
      "Avance 30 candles de um minuto e encontre dois candles com amplitude muito grande. Escreva uma frase sobre o que um livro de ofertas fino (poucas ordens de compra e venda perto do preço) significaria nesse momento para o preço de execução de uma ordem a mercado."
    ],
    "1.6": [
      "Open a practice long with leverage 5 and note the margin and the liquidation price, then close it. Repeat with leverage 20 and the same size. Compare how far each liquidation price is from the entry in %.",
      "Öffne einen Übungs-Long mit Hebel 5, notiere Margin und Liquidationspreis und schließe ihn. Wiederhole das mit Hebel 20 und derselben Größe. Vergleiche, wie weit der Liquidationspreis jeweils in % vom Einstieg entfernt ist.",
      "5 kaldıraçlı bir pratik long aç, teminatı ve likidasyon fiyatını not et, sonra kapat. Aynı büyüklükle 20 kaldıraçla tekrarla. Her seferinde likidasyon fiyatının girişten % olarak ne kadar uzak olduğunu karşılaştır.",
      "افتح صفقة Long تدريبية برافعة 5 ودوّن الهامش وسعر التصفية ثم أغلقها. كرّر ذلك برافعة 20 وبالحجم نفسه. قارن كم يبعد سعر التصفية عن الدخول بالنسبة المئوية في كل مرة.",
      "Abre un long de práctica con apalancamiento 5, anota el margen y el precio de liquidación y ciérralo. Repite con apalancamiento 20 y el mismo tamaño. Compara a qué distancia en % de la entrada queda cada precio de liquidación.",
      "Откройте учебный лонг с плечом 5, запишите маржу и цену ликвидации и закройте его. Повторите с плечом 20 и тем же размером. Сравните, насколько в % от входа находится цена ликвидации в каждом случае.",
      "Abra um long de prática com alavancagem 5, anote a margem e o preço de liquidação e feche-o. Repita com alavancagem 20 e o mesmo tamanho. Compare a que distância em % da entrada fica cada preço de liquidação."
    ],
    "2.1": [
      "Step through 20 candles one by one. For each candle say: green or red, where it closed within its range, and how long the upper and the lower wick are.",
      "Gehe 20 Kerzen einzeln durch. Sage zu jeder Kerze: grün oder rot, wo sie innerhalb ihrer Spanne geschlossen hat und wie lang der obere und der untere Docht sind.",
      "20 mumu tek tek geç. Her mum için söyle: yeşil mi kırmızı mı, aralığının neresinde kapandı, üst ve alt fitil ne kadar uzun.",
      "تقدّم عبر 20 شمعة واحدة تلو الأخرى. قل عن كل شمعة: خضراء أم حمراء، وأين أغلقت ضمن مداها، وكم طول الذيل العلوي والسفلي.",
      "Avanza 20 velas una a una. Di de cada vela: verde o roja, dónde cerró dentro de su rango y qué tan largas son la mecha superior y la inferior.",
      "Пройдите 20 свечей по одной. Про каждую скажите: зелёная или красная, где она закрылась внутри своего диапазона и какой длины верхняя и нижняя тени.",
      "Avance 20 candles um a um. Diga de cada candle: verde ou vermelho, onde fechou dentro da sua amplitude e qual o tamanho do pavio superior e do inferior."
    ],
    "2.3": [
      "Step forward until you have found one engulfing candle, one pin bar and one inside bar. For each, note the time and what the next three candles did – without calling it right or wrong.",
      "Gehe vorwärts, bis du eine Engulfing-Kerze, eine Pin Bar und eine Inside Bar gefunden hast. Notiere zu jeder die Uhrzeit und was die nächsten drei Kerzen gemacht haben – ohne es richtig oder falsch zu nennen.",
      "Bir engulfing mum, bir pin bar ve bir inside bar bulana kadar ilerle. Her biri için saati ve sonraki üç mumun ne yaptığını not et – doğru ya da yanlış demeden.",
      "تقدّم حتى تجد شمعة ابتلاعية (Engulfing) وشمعة Pin Bar وشمعة Inside Bar. دوّن لكل منها الوقت وما فعلته الشموع الثلاث التالية – دون أن تصفه بالصحيح أو الخاطئ.",
      "Avanza hasta encontrar una vela envolvente (engulfing), una pin bar y una inside bar. Anota de cada una la hora y qué hicieron las tres velas siguientes, sin llamarlo correcto o incorrecto.",
      "Идите вперёд, пока не найдёте одну поглощающую свечу (engulfing), один пин-бар и один внутренний бар (inside bar). Запишите для каждой время и что сделали следующие три свечи – не называя это правильным или неправильным.",
      "Avance até encontrar um candle de engolfo (engulfing), um pin bar e um inside bar. Anote de cada um o horário e o que os três candles seguintes fizeram – sem chamar de certo ou errado."
    ],
    "2.4": [
      "Draw two zones where price turned at least twice. Step forward until one of them breaks with a close, then note whether price later reacted at it from the other side (role flip).",
      "Zeichne zwei Zonen, an denen der Preis mindestens zweimal gedreht hat. Gehe vorwärts, bis eine davon mit einem Schlusskurs bricht, und notiere, ob der Preis später von der anderen Seite daran reagiert hat (Rollenwechsel).",
      "Fiyatın en az iki kez döndüğü iki bölge çiz. Biri kapanışla kırılana kadar ilerle; sonra fiyatın oraya diğer taraftan tepki verip vermediğini not et (rol değişimi).",
      "ارسم منطقتين انعكس عندهما السعر مرتين على الأقل. تقدّم حتى تُكسر إحداهما بإغلاق، ثم دوّن هل تفاعل السعر معها لاحقًا من الجهة الأخرى (تبادل الأدوار).",
      "Dibuja dos zonas donde el precio giró al menos dos veces. Avanza hasta que una se rompa con un cierre y anota si después el precio reaccionó en ella desde el otro lado (cambio de rol).",
      "Нарисуйте две зоны, где цена разворачивалась минимум дважды. Идите вперёд, пока одна из них не будет пробита закрытием, и запишите, отреагировала ли цена на неё позже с другой стороны (смена роли).",
      "Desenhe duas zonas onde o preço virou pelo menos duas vezes. Avance até uma delas ser rompida com um fechamento e anote se o preço depois reagiu nela pelo outro lado (troca de papel)."
    ],
    "2.5": [
      "Draw one trend line through two lows or two highs, and a rectangle around a sideways phase. Step forward and note the first candle that closes outside each of them.",
      "Zeichne eine Trendlinie durch zwei Tiefs oder zwei Hochs und ein Rechteck um eine Seitwärtsphase. Gehe vorwärts und notiere die erste Kerze, die außerhalb von jedem der beiden schließt.",
      "İki dipten ya da iki tepeden geçen bir trend çizgisi ve yatay bir dönemin etrafına bir dikdörtgen çiz. İlerle ve her birinin dışında kapanan ilk mumu not et.",
      "ارسم خط اتجاه عبر قاعين أو قمتين، ومستطيلًا حول مرحلة عرضية. تقدّم ودوّن أول شمعة تُغلق خارج كل منهما.",
      "Dibuja una línea de tendencia por dos mínimos o dos máximos y un rectángulo alrededor de una fase lateral. Avanza y anota la primera vela que cierra fuera de cada uno.",
      "Проведите трендовую линию через два минимума или два максимума и нарисуйте прямоугольник вокруг бокового движения. Идите вперёд и запишите первую свечу, закрывшуюся за пределами каждого из них.",
      "Desenhe uma linha de tendência por dois fundos ou dois topos e um retângulo em volta de uma fase lateral. Avance e anote o primeiro candle que fecha fora de cada um."
    ],
    "2.6": [
      "Look at the volume bars under the chart. Find the three largest volume bars of the last 50 candles and note for each one: was it at a breakout, at a turn, or in the middle of a range?",
      "Sieh dir die Volumenbalken unter dem Chart an. Finde die drei größten Volumenbalken der letzten 50 Kerzen und notiere zu jedem: lag er an einem Ausbruch, an einer Wende oder mitten in einer Range?",
      "Grafiğin altındaki hacim çubuklarına bak. Son 50 mumdaki en büyük üç hacim çubuğunu bul ve her biri için not et: kırılımda mı, dönüşte mi, yoksa bir aralığın ortasında mı?",
      "انظر إلى أعمدة الحجم أسفل الرسم البياني. ابحث عن أكبر ثلاثة أعمدة حجم في آخر 50 شمعة ودوّن لكل منها: هل كان عند اختراق، أم عند انعكاس، أم في منتصف نطاق؟",
      "Mira las barras de volumen bajo el gráfico. Busca las tres barras de volumen más grandes de las últimas 50 velas y anota de cada una: ¿fue en una ruptura, en un giro o en medio de un rango?",
      "Посмотрите на столбики объёма под графиком. Найдите три самых больших столбика объёма за последние 50 свечей и запишите для каждого: был ли он на пробое, на развороте или в середине диапазона?",
      "Veja as barras de volume abaixo do gráfico. Encontre as três maiores barras de volume dos últimos 50 candles e anote de cada uma: foi num rompimento, numa virada ou no meio de um range?"
    ],
    "3.1": [
      "Turn on EMA 20 and EMA 50 in the chart tools. Step through 50 candles and note every cross of the two lines: how many candles after the actual turn in price did it appear?",
      "Schalte in den Chart-Werkzeugen EMA 20 und EMA 50 ein. Gehe 50 Kerzen durch und notiere jede Kreuzung der beiden Linien: wie viele Kerzen nach der eigentlichen Wende im Preis kam sie?",
      "Grafik araçlarından EMA 20 ve EMA 50’yi aç. 50 mumu geç ve iki çizginin her kesişimini not et: fiyattaki asıl dönüşten kaç mum sonra geldi?",
      "فعّل EMA 20 وEMA 50 من أدوات الرسم البياني. تقدّم عبر 50 شمعة ودوّن كل تقاطع بين الخطين: كم شمعة بعد الانعكاس الفعلي في السعر ظهر؟",
      "Activa la EMA 20 y la EMA 50 en las herramientas del gráfico. Avanza 50 velas y anota cada cruce de las dos líneas: ¿cuántas velas después del giro real del precio apareció?",
      "Включите EMA 20 и EMA 50 в инструментах графика. Пройдите 50 свечей и запишите каждое пересечение двух линий: через сколько свечей после настоящего разворота цены оно появилось?",
      "Ative a EMA 20 e a EMA 50 nas ferramentas do gráfico. Avance 50 candles e anote cada cruzamento das duas linhas: quantos candles depois da virada real do preço ele apareceu?"
    ],
    "3.2": [
      "Turn on RSI 14. Find two moments above 70 or below 30 and note what price did in the next 10 candles. Note too that the level alone did not mark the turn.",
      "Schalte RSI 14 ein. Finde zwei Momente über 70 oder unter 30 und notiere, was der Preis in den nächsten 10 Kerzen gemacht hat. Halte auch fest, dass die Marke allein nicht die Wende war.",
      "RSI 14’ü aç. 70’in üstünde ya da 30’un altında iki an bul ve fiyatın sonraki 10 mumda ne yaptığını not et. Seviyenin tek başına dönüşü göstermediğini de yaz.",
      "فعّل RSI 14. ابحث عن لحظتين فوق 70 أو تحت 30 ودوّن ما فعله السعر في الشموع العشر التالية. دوّن أيضًا أن المستوى وحده لم يحدد الانعكاس.",
      "Activa el RSI 14. Busca dos momentos por encima de 70 o por debajo de 30 y anota qué hizo el precio en las 10 velas siguientes. Anota también que el nivel por sí solo no marcó el giro.",
      "Включите RSI 14. Найдите два момента выше 70 или ниже 30 и запишите, что делала цена в следующие 10 свечей. Отметьте также, что сам уровень не был точкой разворота.",
      "Ative o RSI 14. Encontre dois momentos acima de 70 ou abaixo de 30 e anote o que o preço fez nos 10 candles seguintes. Anote também que o nível sozinho não marcou a virada."
    ],
    "3.3": [
      "The chart has no MACD, but MACD is built from a fast and a slow EMA. Turn on EMA 20 and EMA 50 as a similar pair and note how far the two lines move apart in a strong move and how they come together in a quiet phase.",
      "Der Chart hat keinen MACD, aber der MACD entsteht aus einer schnellen und einer langsamen EMA. Schalte EMA 20 und EMA 50 als ähnliches Paar ein und notiere, wie weit die Linien in einer starken Bewegung auseinandergehen und wie sie in einer ruhigen Phase zusammenkommen.",
      "Grafikte MACD yok, ama MACD hızlı ve yavaş bir EMA’dan oluşur. Benzer bir çift olarak EMA 20 ve EMA 50’yi aç; güçlü bir harekette çizgilerin ne kadar ayrıldığını, sakin bir dönemde nasıl yaklaştığını not et.",
      "لا يحتوي الرسم البياني على MACD، لكن الـ MACD يُبنى من EMA سريع وآخر بطيء. فعّل EMA 20 وEMA 50 كزوج مشابه ودوّن كم يبتعد الخطان في حركة قوية وكيف يقتربان في مرحلة هادئة.",
      "El gráfico no tiene MACD, pero el MACD se construye con una EMA rápida y una lenta. Activa la EMA 20 y la EMA 50 como un par parecido y anota cuánto se separan las líneas en un movimiento fuerte y cómo se juntan en una fase tranquila.",
      "На графике нет MACD, но MACD строится из быстрой и медленной EMA. Включите EMA 20 и EMA 50 как похожую пару и запишите, насколько линии расходятся при сильном движении и как сходятся в спокойной фазе.",
      "O gráfico não tem MACD, mas o MACD é feito de uma EMA rápida e uma lenta. Ative a EMA 20 e a EMA 50 como um par parecido e anote quanto as linhas se afastam num movimento forte e como se aproximam numa fase calma."
    ],
    "3.4": [
      "Turn on VWAP. Step through one day and count how often price crossed the VWAP line. Note in which part of the day it stayed on one side the longest.",
      "Schalte VWAP ein. Gehe einen Tag durch und zähle, wie oft der Preis die VWAP-Linie gekreuzt hat. Notiere, in welchem Teil des Tages er am längsten auf einer Seite blieb.",
      "VWAP’ı aç. Bir günü geç ve fiyatın VWAP çizgisini kaç kez kestiğini say. Günün hangi bölümünde en uzun süre tek tarafta kaldığını not et.",
      "فعّل VWAP. تقدّم عبر يوم كامل وعُدّ كم مرة عبر السعر خط VWAP. دوّن في أي جزء من اليوم بقي أطول مدة في جهة واحدة.",
      "Activa el VWAP. Avanza un día y cuenta cuántas veces el precio cruzó la línea del VWAP. Anota en qué parte del día se quedó más tiempo de un mismo lado.",
      "Включите VWAP. Пройдите один день и посчитайте, сколько раз цена пересекла линию VWAP. Запишите, в какой части дня она дольше всего оставалась по одну сторону.",
      "Ative o VWAP. Avance um dia e conte quantas vezes o preço cruzou a linha do VWAP. Anote em que parte do dia ele ficou mais tempo de um lado só."
    ],
    "3.5": [
      "Turn on ATR 14. Note the highest and the lowest ATR value of the last 50 candles and work out how far a stop of 1.5 × ATR would be from the entry in each case.",
      "Schalte ATR 14 ein. Notiere den höchsten und den niedrigsten ATR-Wert der letzten 50 Kerzen und rechne aus, wie weit ein Stop von 1,5 × ATR jeweils vom Einstieg entfernt wäre.",
      "ATR 14’ü aç. Son 50 mumdaki en yüksek ve en düşük ATR değerini not et ve 1,5 × ATR’lik bir stopun her durumda girişten ne kadar uzak olacağını hesapla.",
      "فعّل ATR 14. دوّن أعلى وأدنى قيمة ATR في آخر 50 شمعة واحسب كم سيبعد وقف بمقدار 1.5 × ATR عن الدخول في كل حالة.",
      "Activa el ATR 14. Anota el valor de ATR más alto y el más bajo de las últimas 50 velas y calcula a qué distancia de la entrada quedaría un stop de 1,5 × ATR en cada caso.",
      "Включите ATR 14. Запишите самое высокое и самое низкое значение ATR за последние 50 свечей и посчитайте, на каком расстоянии от входа был бы стоп 1,5 × ATR в каждом случае.",
      "Ative o ATR 14. Anote o maior e o menor valor de ATR dos últimos 50 candles e calcule a que distância da entrada ficaria um stop de 1,5 × ATR em cada caso."
    ],
    "3.6": [
      "The chart has no Bollinger Bands, but both the bands and ATR measure how much price swings. Turn on ATR 14, find the quietest stretch (lowest ATR) and note what the next 20 candles did – without calling it a signal.",
      "Der Chart hat keine Bollinger-Bänder, aber die Bänder und der ATR messen beide, wie stark der Preis schwankt. Schalte ATR 14 ein, finde die ruhigste Strecke (niedrigster ATR) und notiere, was die nächsten 20 Kerzen gemacht haben – ohne es ein Signal zu nennen.",
      "Grafikte Bollinger Bantları yok, ama bantlar da ATR de fiyatın ne kadar dalgalandığını ölçer. ATR 14’ü aç, en sakin dönemi (en düşük ATR) bul ve sonraki 20 mumun ne yaptığını not et – buna sinyal demeden.",
      "لا يحتوي الرسم البياني على Bollinger Bands، لكن النطاقات وATR يقيسان كلاهما مقدار تذبذب السعر. فعّل ATR 14، وابحث عن أهدأ فترة (أدنى ATR) ودوّن ما فعلته الشموع العشرون التالية – دون أن تسميه إشارة.",
      "El gráfico no tiene Bandas de Bollinger, pero tanto las bandas como el ATR miden cuánto oscila el precio. Activa el ATR 14, busca el tramo más tranquilo (ATR más bajo) y anota qué hicieron las 20 velas siguientes, sin llamarlo señal.",
      "На графике нет полос Боллинджера, но и полосы, и ATR измеряют, насколько сильно колеблется цена. Включите ATR 14, найдите самый спокойный участок (самый низкий ATR) и запишите, что сделали следующие 20 свечей – не называя это сигналом.",
      "O gráfico não tem Bandas de Bollinger, mas as bandas e o ATR medem quanto o preço oscila. Ative o ATR 14, encontre o trecho mais calmo (ATR mais baixo) e anote o que os 20 candles seguintes fizeram – sem chamar de sinal."
    ],
    "4.2": [
      "Turn on the Structure overlay. Step forward until a BOS appears. Check: did a candle close beyond the swing, or did only a wick go through? Note the time of the close.",
      "Schalte das Struktur-Overlay ein. Gehe vorwärts, bis ein BOS erscheint. Prüfe: Hat eine Kerze hinter dem Swing geschlossen, oder ging nur ein Docht hindurch? Notiere die Uhrzeit des Schlusskurses.",
      "Yapı katmanını aç. Bir BOS çıkana kadar ilerle. Kontrol et: Bir mum swing’in ötesinde mi kapandı, yoksa yalnızca bir fitil mi geçti? Kapanışın saatini not et.",
      "فعّل طبقة الهيكل (Structure). تقدّم حتى يظهر BOS. تحقق: هل أغلقت شمعة خلف السوينغ، أم مرّ ذيل فقط؟ دوّن وقت الإغلاق.",
      "Activa la capa Estructura. Avanza hasta que aparezca un BOS. Comprueba: ¿una vela cerró más allá del swing o solo lo atravesó una mecha? Anota la hora del cierre.",
      "Включите слой «Структура». Идите вперёд, пока не появится BOS. Проверьте: закрылась ли свеча за свингом или его прошла только тень? Запишите время закрытия.",
      "Ative a camada Estrutura. Avance até aparecer um BOS. Confira: um candle fechou além do swing ou só um pavio passou? Anote o horário do fechamento."
    ],
    "4.3": [
      "Turn on the Structure overlay. Find a CHoCH and note which last lower high (or higher low) it broke. Step forward 20 candles and note whether the new direction continued – without calling it right or wrong.",
      "Schalte das Struktur-Overlay ein. Finde einen CHoCH und notiere, welches letzte tiefere Hoch (oder höhere Tief) er gebrochen hat. Gehe 20 Kerzen weiter und notiere, ob die neue Richtung weiterlief – ohne es richtig oder falsch zu nennen.",
      "Yapı katmanını aç. Bir CHoCH bul ve kırdığı son alçalan tepeyi (ya da yükselen dibi) not et. 20 mum ilerle ve yeni yönün devam edip etmediğini not et – doğru ya da yanlış demeden.",
      "فعّل طبقة الهيكل (Structure). ابحث عن CHoCH ودوّن أي آخر قمة أدنى (أو قاع أعلى) كسرها. تقدّم 20 شمعة ودوّن هل استمر الاتجاه الجديد – دون أن تصفه بالصحيح أو الخاطئ.",
      "Activa la capa Estructura. Busca un CHoCH y anota qué último máximo más bajo (o mínimo más alto) rompió. Avanza 20 velas y anota si la nueva dirección continuó, sin llamarlo correcto o incorrecto.",
      "Включите слой «Структура». Найдите CHoCH и запишите, какой последний более низкий максимум (или более высокий минимум) он пробил. Пройдите 20 свечей и запишите, продолжилось ли новое направление – не называя это правильным или неправильным.",
      "Ative a camada Estrutura. Encontre um CHoCH e anote qual último topo mais baixo (ou fundo mais alto) ele rompeu. Avance 20 candles e anote se a nova direção continuou – sem chamar de certo ou errado."
    ],
    "4.5": [
      "Turn on the FVG overlay. Look for a strong move made of 1–3 large candles. Check: did it leave an FVG? Note whether price came back into the gap within the next 20 candles – without calling it right or wrong.",
      "Schalte das FVG-Overlay ein. Suche eine starke Bewegung aus 1–3 großen Kerzen. Prüfe: Hat sie eine FVG hinterlassen? Notiere, ob der Preis in den nächsten 20 Kerzen in die Lücke zurückkam – ohne es richtig oder falsch zu nennen.",
      "FVG katmanını aç. 1–3 büyük mumdan oluşan güçlü bir hareket ara. Kontrol et: Bir FVG bıraktı mı? Fiyatın sonraki 20 mumda boşluğa geri dönüp dönmediğini not et – doğru ya da yanlış demeden.",
      "فعّل طبقة FVG. ابحث عن حركة قوية من 1–3 شموع كبيرة. تحقق: هل تركت FVG؟ دوّن هل عاد السعر إلى الفجوة خلال الشموع العشرين التالية – دون أن تصفه بالصحيح أو الخاطئ.",
      "Activa la capa FVG. Busca un movimiento fuerte de 1–3 velas grandes. Comprueba: ¿dejó un FVG? Anota si el precio volvió al hueco en las 20 velas siguientes, sin llamarlo correcto o incorrecto.",
      "Включите слой FVG. Найдите сильное движение из 1–3 крупных свечей. Проверьте: оставило ли оно FVG? Запишите, вернулась ли цена в разрыв в следующие 20 свечей – не называя это правильным или неправильным.",
      "Ative a camada FVG. Procure um movimento forte de 1–3 candles grandes. Confira: ele deixou um FVG? Anote se o preço voltou ao gap nos 20 candles seguintes – sem chamar de certo ou errado."
    ],
    "4.6": [
      "Turn on the FVG overlay. For two marked gaps, check the three-candle rule yourself: the wick of candle 1 and the wick of candle 3 must not overlap. Write down the upper and the lower edge of each gap.",
      "Schalte das FVG-Overlay ein. Prüfe bei zwei markierten Lücken die Drei-Kerzen-Regel selbst: Der Docht von Kerze 1 und der Docht von Kerze 3 dürfen sich nicht überlappen. Schreibe die obere und die untere Kante jeder Lücke auf.",
      "FVG katmanını aç. İşaretli iki boşlukta üç mum kuralını kendin kontrol et: 1. mumun fitili ile 3. mumun fitili üst üste binmemeli. Her boşluğun üst ve alt kenarını yaz.",
      "فعّل طبقة FVG. تحقق بنفسك من قاعدة الشموع الثلاث في فجوتين معلَّمتين: يجب ألا يتداخل ذيل الشمعة 1 مع ذيل الشمعة 3. اكتب الحافة العليا والسفلى لكل فجوة.",
      "Activa la capa FVG. En dos huecos marcados, comprueba tú mismo la regla de las tres velas: la mecha de la vela 1 y la de la vela 3 no deben solaparse. Escribe el borde superior e inferior de cada hueco.",
      "Включите слой FVG. Для двух отмеченных разрывов сами проверьте правило трёх свечей: тень свечи 1 и тень свечи 3 не должны перекрываться. Выпишите верхнюю и нижнюю границу каждого разрыва.",
      "Ative a camada FVG. Em dois gaps marcados, confira você mesmo a regra das três velas: o pavio do candle 1 e o do candle 3 não podem se sobrepor. Escreva a borda superior e a inferior de cada gap."
    ],
    "4.7b": [
      "Turn on Structure, OB and Breaker. Step through the replay until a BRK appears. Write down: the OB candle, the candle whose close broke it, and the CHoCH/BOS after it. Then tap the BRK and compare your notes with “Why?”.",
      "Schalte Struktur, OB und Breaker ein. Geh im Replay weiter, bis ein BRK erscheint. Schreibe auf: die OB-Kerze, die Kerze, deren Schlusskurs ihn brach, und den CHoCH/BOS danach. Tippe dann auf den BRK und vergleiche deine Notizen mit „Warum?“.",
      "Yapı, OB ve Breaker katmanlarını aç. Replay’de bir BRK görünene kadar ilerle. Yaz: OB mumu, kapanışı onu kıran mum ve sonrasındaki CHoCH/BOS. Sonra BRK’ye dokun ve notlarını „Neden?“ ile karşılaştır.",
      "فعّل الهيكل وOB وBreaker. تقدّم في Replay حتى يظهر BRK. اكتب: شمعة الـ OB، والشمعة التي كسره إغلاقها، والـ CHoCH/BOS بعدها. ثم اضغط على BRK وقارن ملاحظاتك مع «لماذا؟».",
      "Activa Estructura, OB y Breaker. Avanza en el replay hasta que aparezca un BRK. Anota: la vela del OB, la vela cuyo cierre lo rompió y el CHoCH/BOS posterior. Luego toca el BRK y compara tus notas con «¿Por qué?».",
      "Включите «Структура», OB и Breaker. Листайте replay, пока не появится BRK. Запишите: свечу OB, свечу, закрытие которой его пробило, и CHoCH/BOS после неё. Затем нажмите на BRK и сравните записи с «Почему?».",
      "Ative Estrutura, OB e Breaker. Avance no replay até aparecer um BRK. Anote: o candle do OB, o candle cujo fechamento o rompeu e o CHoCH/BOS depois. Depois toque no BRK e compare suas notas com «Por quê?»."
    ],
    "4.8": [
      "Turn on Structure and Premium/Discount. Check the 50 % line yourself: take the last swing low and swing high, compute the middle and compare it with the line. Note whether price is now in the premium or in the discount half.",
      "Schalte Struktur und Premium/Discount ein. Prüfe die 50-%-Linie selbst: Nimm das letzte Swing-Tief und Swing-Hoch, rechne die Mitte aus und vergleiche sie mit der Linie. Notiere, ob der Preis gerade in der Premium- oder in der Discount-Hälfte liegt.",
      "Yapı ve Premium/Discount katmanlarını aç. %50 çizgisini kendin kontrol et: son swing dibi ve swing tepeyi al, ortasını hesapla ve çizgiyle karşılaştır. Fiyatın şu an premium mu yoksa discount yarısında mı olduğunu not et.",
      "فعّل الهيكل وPremium/Discount. تحقق من خط 50 % بنفسك: خذ آخر قاع وقمة سوينغ، احسب المنتصف وقارنه بالخط. دوّن هل السعر الآن في نصف الـ Premium أم الـ Discount.",
      "Activa Estructura y Premium/Discount. Comprueba tú mismo la línea del 50 %: toma el último swing low y swing high, calcula el punto medio y compáralo con la línea. Anota si el precio está ahora en la mitad premium o en la de discount.",
      "Включите «Структура» и Premium/Discount. Проверьте линию 50 % сами: возьмите последний swing low и swing high, посчитайте середину и сравните с линией. Запишите, находится ли цена сейчас в половине premium или discount.",
      "Ative Estrutura e Premium/Discount. Confira você mesmo a linha de 50 %: pegue o último swing low e swing high, calcule o meio e compare com a linha. Anote se o preço está agora na metade premium ou na de discount."
    ],
    "4.9": [
      "Turn on all three overlays. Go through the practice flow once for a long and once for a short: structure, zone, entry, stop, target, size. Write each step down before you place the practice order.",
      "Schalte alle drei Overlays ein. Gehe den Übungsablauf einmal für einen Long und einmal für einen Short durch: Struktur, Zone, Einstieg, Stop, Ziel, Größe. Schreibe jeden Schritt auf, bevor du die Übungsorder setzt.",
      "Üç katmanın hepsini aç. Pratik akışını bir kez long, bir kez short için uygula: yapı, bölge, giriş, stop, hedef, büyüklük. Pratik emri vermeden önce her adımı yaz.",
      "فعّل الطبقات الثلاث كلها. اتبع خطوات التدريب مرة لصفقة Long ومرة لصفقة Short: الهيكل، المنطقة، الدخول، الوقف، الهدف، الحجم. اكتب كل خطوة قبل أن تضع الأمر التدريبي.",
      "Activa las tres capas. Recorre el flujo de práctica una vez para un long y otra para un short: estructura, zona, entrada, stop, objetivo, tamaño. Escribe cada paso antes de colocar la orden de práctica.",
      "Включите все три слоя. Пройдите учебный порядок действий один раз для лонга и один раз для шорта: структура, зона, вход, стоп, цель, размер. Запишите каждый шаг до того, как поставите учебный ордер.",
      "Ative as três camadas. Percorra o fluxo de prática uma vez para um long e uma vez para um short: estrutura, zona, entrada, stop, alvo, tamanho. Escreva cada passo antes de colocar a ordem de prática."
    ],
    "5.1": [
      "Turn on the Supply/Demand overlay. Step through 30 candles. For one green and one red zone, write: how many candles were in the base, and how many candles did the move away take? Do not say whether the zone will hold.",
      "Schalte das Supply/Demand-Overlay ein. Geh 30 Kerzen weiter. Schreibe für eine grüne und eine rote Zone auf: Wie viele Kerzen hatte die Basis, und wie viele Kerzen brauchte die Bewegung weg? Sag nicht, ob die Zone halten wird.",
      "Supply/Demand overlay’ini aç. 30 mum ilerle. Bir yeşil ve bir kırmızı bölge için yaz: tabanda kaç mum vardı, uzaklaşma hareketi kaç mum sürdü? Bölgenin tutup tutmayacağını söyleme.",
      "شغّل طبقة Supply/Demand. تقدّم 30 شمعة. اكتب لمنطقة خضراء وأخرى حمراء: كم شمعة كانت في القاعدة، وكم شمعة استغرقت الحركة بعيدًا؟ لا تقل هل ستصمد المنطقة.",
      "Activa el overlay Supply/Demand. Avanza 30 velas. Para una zona verde y una roja, anota: ¿cuántas velas tenía la base y cuántas velas duró el movimiento de salida? No digas si la zona aguantará.",
      "Включите overlay Supply/Demand. Пройдите 30 свечей. Для одной зелёной и одной красной зоны запишите: сколько свечей было в базе и за сколько свечей цена ушла? Не говорите, удержится ли зона.",
      "Ligue o overlay Supply/Demand. Avance 30 velas. Para uma zona verde e uma vermelha, anote: quantas velas tinha a base e quantas velas levou o movimento de saída? Não diga se a zona vai segurar."
    ],
    "5.2": [
      "Turn on the Supply/Demand overlay and hover or tap three zones. Before you read the tooltip, name the pattern yourself (RBR, DBR, RBD or DBD) from the move into and out of the base. Then compare with the tooltip and note any difference.",
      "Schalte das Supply/Demand-Overlay ein und fahre über drei Zonen oder tippe sie an. Benenne das Muster (RBR, DBR, RBD oder DBD) selbst aus der Bewegung in die Basis und aus ihr heraus, bevor du den Tooltip liest. Vergleiche dann mit dem Tooltip und notiere Unterschiede.",
      "Supply/Demand overlay’ini aç, üç bölgenin üstüne gel veya dokun. İpucunu okumadan önce tabana giriş ve çıkış hareketine bakarak formasyonu (RBR, DBR, RBD veya DBD) kendin adlandır. Sonra ipucuyla karşılaştır ve farkları not et.",
      "شغّل طبقة Supply/Demand ومرّر المؤشر فوق ثلاث مناطق أو المسها. قبل قراءة التلميح سمِّ النمط بنفسك (RBR أو DBR أو RBD أو DBD) من الحركة الداخلة إلى القاعدة والخارجة منها. ثم قارن بالتلميح ودوّن أي اختلاف.",
      "Activa el overlay Supply/Demand y pasa el ratón o toca tres zonas. Antes de leer el tooltip, nombra tú el patrón (RBR, DBR, RBD o DBD) por el movimiento hacia la base y la salida. Luego compara con el tooltip y anota las diferencias.",
      "Включите overlay Supply/Demand и наведите курсор или нажмите на три зоны. Прежде чем читать подсказку, сами назовите паттерн (RBR, DBR, RBD или DBD) по движению в базу и из неё. Затем сравните с подсказкой и запишите расхождения.",
      "Ligue o overlay Supply/Demand e passe o mouse ou toque em três zonas. Antes de ler a dica, nomeie você o padrão (RBR, DBR, RBD ou DBD) pelo movimento para dentro e para fora da base. Depois compare com a dica e anote as diferenças."
    ],
    "5.3": [
      "Leave the overlay off at first. On the 4h chart draw one demand zone yourself with the rectangle tool: base candles wick to wick. Write down the proximal and distal edge. Then turn on the Supply/Demand overlay and compare both edges with yours.",
      "Lass das Overlay zuerst aus. Zeichne im 4h-Chart mit dem Rechteck-Werkzeug selbst eine Nachfragezone: Basiskerzen von Docht zu Docht. Schreibe die proximale und die distale Kante auf. Schalte dann das Supply/Demand-Overlay ein und vergleiche beide Kanten mit deinen.",
      "Overlay’i önce kapalı bırak. 4h grafikte dikdörtgen aracıyla kendin bir talep bölgesi çiz: taban mumları fitilden fitile. Proksimal ve distal kenarı yaz. Sonra Supply/Demand overlay’ini aç ve iki kenarı seninkilerle karşılaştır.",
      "اترك الطبقة مطفأة أولًا. ارسم بنفسك منطقة طلب على رسم 4h بأداة المستطيل: شموع القاعدة من الذيل إلى الذيل. اكتب الحافة القريبة والبعيدة. ثم شغّل طبقة Supply/Demand وقارن الحافتين بما رسمت.",
      "Deja el overlay apagado al principio. En el gráfico de 4h dibuja tú una zona de demanda con el rectángulo: velas de base de mecha a mecha. Anota el borde proximal y el distal. Luego activa el overlay Supply/Demand y compara ambos bordes con los tuyos.",
      "Сначала оставьте overlay выключенным. На графике 4h сами нарисуйте зону спроса прямоугольником: свечи базы от тени до тени. Запишите ближнюю и дальнюю границы. Затем включите overlay Supply/Demand и сравните обе границы со своими.",
      "Deixe o overlay desligado no início. No gráfico de 4h desenhe você uma zona de demanda com o retângulo: velas da base de pavio a pavio. Anote a borda proximal e a distal. Depois ligue o overlay Supply/Demand e compare as duas bordas com as suas."
    ],
    "5.4": [
      "Turn on the Supply/Demand overlay. Pick two zones and fill in the four checks for each: strong departure (yes/no), fresh or tested, number of tests, room to the next opposite zone in price. Only describe – do not rank them as buy or sell.",
      "Schalte das Supply/Demand-Overlay ein. Wähle zwei Zonen und fülle für jede die vier Prüfungen aus: starker Ausbruch (ja/nein), frisch oder getestet, Anzahl der Tests, Platz bis zur nächsten Gegenzone im Preis. Nur beschreiben – nicht als Kauf oder Verkauf einstufen.",
      "Supply/Demand overlay’ini aç. İki bölge seç ve her biri için dört kontrolü doldur: güçlü çıkış (evet/hayır), taze mi test edilmiş mi, test sayısı, sonraki karşı bölgeye fiyat olarak alan. Sadece tarif et – al ya da sat diye sınıflandırma.",
      "شغّل طبقة Supply/Demand. اختر منطقتين واملأ لكل منهما الفحوص الأربعة: خروج قوي (نعم/لا)، جديدة أم مُختبرة، عدد الاختبارات، المسافة السعرية حتى المنطقة المعاكسة التالية. صِف فقط – لا تصنّفها شراءً أو بيعًا.",
      "Activa el overlay Supply/Demand. Elige dos zonas y rellena para cada una las cuatro comprobaciones: salida fuerte (sí/no), fresca o probada, número de pruebas, espacio en precio hasta la siguiente zona contraria. Solo describe; no las clasifiques como compra o venta.",
      "Включите overlay Supply/Demand. Выберите две зоны и для каждой заполните четыре проверки: сильный выход (да/нет), свежая или протестирована, число тестов, место в цене до следующей противоположной зоны. Только опишите – не оценивайте как покупку или продажу.",
      "Ligue o overlay Supply/Demand. Escolha duas zonas e preencha para cada uma as quatro verificações: saída forte (sim/não), fresca ou testada, número de testes, espaço em preço até a próxima zona contrária. Só descreva – não classifique como compra ou venda."
    ],
    "5.5": [
      "Turn on the Supply/Demand overlay and tap a fresh zone, then “Plan”. Check the entry (proximal) and the stop (distal + buffer) in the order form, set the risk to 1 % and confirm a practice order yourself. After it closes, compare the loss or gain with your plan.",
      "Schalte das Supply/Demand-Overlay ein, tippe eine frische Zone an und dann „Planen“. Prüfe Einstieg (proximal) und Stop (distal + Puffer) im Orderformular, setze das Risiko auf 1 % und bestätige selbst eine Übungsorder. Vergleiche nach dem Schließen Verlust oder Gewinn mit deinem Plan.",
      "Supply/Demand overlay’ini aç, taze bir bölgeye dokun, sonra “Planla”. Emir formunda girişi (proksimal) ve stopu (distal + tampon) kontrol et, riski %1 yap ve pratik emri kendin onayla. Kapandıktan sonra kâr veya zararı planınla karşılaştır.",
      "شغّل طبقة Supply/Demand والمس منطقة جديدة ثم «خطّط». تحقق في نموذج الأمر من الدخول (القريبة) والوقف (البعيدة + هامش)، اجعل المخاطرة 1 % وأكّد أمرًا تدريبيًا بنفسك. بعد الإغلاق قارن الخسارة أو الربح بخطتك.",
      "Activa el overlay Supply/Demand, toca una zona fresca y luego “Planificar”. Revisa la entrada (proximal) y el stop (distal + margen) en el formulario, pon el riesgo en 1 % y confirma tú una orden de práctica. Al cerrarse, compara la pérdida o ganancia con tu plan.",
      "Включите overlay Supply/Demand, нажмите на свежую зону, затем «План». Проверьте в форме ордера вход (ближняя граница) и стоп (дальняя + запас), поставьте риск 1 % и сами подтвердите учебный ордер. После закрытия сравните убыток или прибыль со своим планом.",
      "Ligue o overlay Supply/Demand, toque numa zona fresca e depois em “Planejar”. Confira a entrada (proximal) e o stop (distal + folga) no formulário, coloque o risco em 1 % e confirme você uma ordem de prática. Depois de fechar, compare perda ou ganho com o seu plano."
    ],
    "5.6": [
      "Turn on the Supply/Demand, FVG and Order Block overlays one after the other. Find one move where all three appear. Write the price range of each and where they overlap – one move, three measurements, not three reasons.",
      "Schalte die Overlays Supply/Demand, FVG und Order Blocks nacheinander ein. Finde eine Bewegung, bei der alle drei erscheinen. Schreibe die Preisspanne jedes Bereichs auf und wo sie sich überlappen – eine Bewegung, drei Messungen, keine drei Gründe.",
      "Supply/Demand, FVG ve Order Block overlay’lerini sırayla aç. Üçünün de göründüğü bir hareket bul. Her birinin fiyat aralığını ve nerede örtüştüklerini yaz – tek hareket, üç ölçüm, üç sebep değil.",
      "شغّل طبقات Supply/Demand وFVG وOrder Blocks واحدة بعد الأخرى. ابحث عن حركة تظهر فيها الثلاثة. اكتب النطاق السعري لكل منها وأين تتداخل – حركة واحدة وثلاثة قياسات، لا ثلاثة أسباب.",
      "Activa uno tras otro los overlays Supply/Demand, FVG y Order Blocks. Busca un movimiento donde aparezcan los tres. Anota el rango de precio de cada uno y dónde se solapan: un movimiento, tres medidas, no tres razones.",
      "Включайте по очереди overlay Supply/Demand, FVG и Order Blocks. Найдите движение, где видны все три. Запишите ценовой диапазон каждого и где они перекрываются – одно движение, три измерения, а не три причины.",
      "Ligue um após o outro os overlays Supply/Demand, FVG e Order Blocks. Ache um movimento em que os três aparecem. Anote o range de preço de cada um e onde se sobrepõem – um movimento, três medidas, não três motivos."
    ],
    "5.7": [
      "Turn on the Supply/Demand overlay and step forward candle by candle. When a zone disappears, go one candle back and note the close that ended it and the distal edge it closed beyond. Then find a wick that went through a zone without ending it.",
      "Schalte das Supply/Demand-Overlay ein und geh Kerze für Kerze weiter. Wenn eine Zone verschwindet, geh eine Kerze zurück und notiere den Schlusskurs, der sie beendet hat, und die distale Kante, hinter der er lag. Suche dann einen Docht, der durch eine Zone ging, ohne sie zu beenden.",
      "Supply/Demand overlay’ini aç ve mum mum ilerle. Bir bölge kaybolunca bir mum geri git; onu bitiren kapanışı ve ötesinde kapandığı distal kenarı not et. Sonra bir bölgeyi bitirmeden içinden geçen bir fitil bul.",
      "شغّل طبقة Supply/Demand وتقدّم شمعة شمعة. عندما تختفي منطقة ارجع شمعة واحدة ودوّن الإغلاق الذي أنهاها والحافة البعيدة التي أُغلق خلفها. ثم ابحث عن ذيل اخترق منطقة دون أن يُنهيها.",
      "Activa el overlay Supply/Demand y avanza vela a vela. Cuando desaparezca una zona, retrocede una vela y anota el cierre que la terminó y el borde distal que superó. Después busca una mecha que atravesó una zona sin terminarla.",
      "Включите overlay Supply/Demand и идите свеча за свечой. Когда зона исчезнет, вернитесь на одну свечу и запишите закрытие, которое её завершило, и дальнюю границу, за которой оно было. Затем найдите тень, которая прошла сквозь зону, не завершив её.",
      "Ligue o overlay Supply/Demand e avance vela a vela. Quando uma zona sumir, volte uma vela e anote o fechamento que a encerrou e a borda distal além da qual fechou. Depois ache um pavio que atravessou uma zona sem encerrá-la."
    ],
    "7.1": [
      "Plan three practice trades, each with 1 % risk and a planned R:R of at least 2. After closing them, work out the average R and note how much the fees changed it.",
      "Plane drei Übungs-Trades, jeweils mit 1 % Risiko und einem geplanten CRV von mindestens 2. Rechne nach dem Schließen das durchschnittliche R aus und notiere, wie stark die Gebühren es verändert haben.",
      "Her biri %1 riskli ve planlanan R:R’si en az 2 olan üç pratik işlem planla. Kapattıktan sonra ortalama R’yi hesapla ve ücretlerin onu ne kadar değiştirdiğini not et.",
      "خطط لثلاث صفقات تدريبية، لكل منها مخاطرة 1 % ونسبة عائد إلى مخاطرة مخططة لا تقل عن 2. بعد إغلاقها احسب متوسط R ودوّن كم غيّرته الرسوم.",
      "Planifica tres operaciones de práctica, cada una con un 1 % de riesgo y un R:R previsto de al menos 2. Al cerrarlas, calcula la R media y anota cuánto la cambiaron las comisiones.",
      "Спланируйте три учебные сделки, каждую с риском 1 % и запланированным R:R не меньше 2. После закрытия посчитайте средний R и запишите, насколько его изменили комиссии.",
      "Planeje três trades de prática, cada um com 1 % de risco e um R:R planejado de pelo menos 2. Depois de fechá-los, calcule o R médio e anote quanto as taxas o mudaram."
    ],
    "7.5": [
      "Pick a start date you do not remember and play 50 candles only forward, without looking ahead. Write down one rule from your plan that you kept and one that you broke.",
      "Wähle ein Startdatum, an das du dich nicht erinnerst, und spiele 50 Kerzen nur vorwärts, ohne vorauszuschauen. Schreibe eine Regel aus deinem Plan auf, die du eingehalten hast, und eine, die du gebrochen hast.",
      "Hatırlamadığın bir başlangıç tarihi seç ve ileriye bakmadan 50 mumu yalnızca ileri oynat. Planından uyduğun bir kuralı ve çiğnediğin bir kuralı yaz.",
      "اختر تاريخ بداية لا تتذكره، وشغّل 50 شمعة إلى الأمام فقط دون أن تنظر إلى ما بعدها. اكتب قاعدة من خطتك التزمت بها وقاعدة خالفتها.",
      "Elige una fecha de inicio que no recuerdes y avanza 50 velas solo hacia delante, sin mirar lo que viene. Escribe una regla de tu plan que cumpliste y otra que rompiste.",
      "Выберите дату начала, которую вы не помните, и проиграйте 50 свечей только вперёд, не заглядывая дальше. Запишите одно правило из своего плана, которое вы соблюли, и одно, которое нарушили.",
      "Escolha uma data inicial de que você não se lembra e avance 50 candles só para frente, sem olhar adiante. Escreva uma regra do seu plano que você cumpriu e uma que quebrou."
    ],
    "7.7": [
      "Open the calculator with account 10,000 and risk 1 %, take entry and stop from the chart and enter the size it gives you into a practice order. If the stop is hit, check that the loss was about 100 plus fees.",
      "Öffne den Rechner mit Konto 10.000 und Risiko 1 %, übernimm Einstieg und Stop aus dem Chart und trage die berechnete Größe in eine Übungsorder ein. Wird der Stop erreicht, prüfe, dass der Verlust etwa 100 plus Gebühren war.",
      "Hesaplayıcıyı 10.000 hesap ve %1 riskle aç, girişi ve stopu grafikten al ve verdiği büyüklüğü bir pratik emre gir. Stop gelirse zararın yaklaşık 100 artı ücret olduğunu kontrol et.",
      "افتح الحاسبة بحساب 10,000 ومخاطرة 1 %، وخذ الدخول والوقف من الرسم البياني، وأدخل الحجم الذي تعطيه في أمر تدريبي. إذا وصل السعر إلى الوقف، فتحقق أن الخسارة كانت نحو 100 زائد الرسوم.",
      "Abre la calculadora con una cuenta de 10.000 y un riesgo del 1 %, toma la entrada y el stop del gráfico e introduce el tamaño que te da en una orden de práctica. Si salta el stop, comprueba que la pérdida fue de unos 100 más comisiones.",
      "Откройте калькулятор со счётом 10 000 и риском 1 %, возьмите вход и стоп с графика и введите полученный размер в учебный ордер. Если сработает стоп, проверьте, что убыток составил около 100 плюс комиссии.",
      "Abra a calculadora com conta de 10.000 e risco de 1 %, pegue entrada e stop do gráfico e coloque o tamanho que ela der numa ordem de prática. Se o stop for atingido, confira que a perda foi de cerca de 100 mais taxas."
    ]
  }
};
if (typeof module !== "undefined") module.exports = LotwiseAcademyEx;
