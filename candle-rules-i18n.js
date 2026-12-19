/* Generated from src/ – do not edit, run npm run build */
var LotwiseCandleRules = (function() {
  "use strict";
  var LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
  function L() {
    var a = arguments, o = {};
    LANGS.forEach(function(k, i) {
      o[k] = a[i];
    });
    return o;
  }
  var CTX = {
    down: L(
      "Context: only after a fall (last close ≥ 1 ATR below the close 10 candles earlier).",
      "Kontext: nur nach einem Fall (letzter Schluss ≥ 1 ATR unter dem Schluss 10 Kerzen davor).",
      "Bağlam: yalnızca düşüşten sonra (son kapanış 10 mum önceki kapanışın ≥ 1 ATR altında).",
      "السياق: بعد هبوط فقط (آخر إغلاق أدنى بمقدار ≥ 1 ATR من إغلاق ما قبل 10 شموع).",
      "Contexto: solo tras una caída (último cierre ≥ 1 ATR por debajo del cierre de 10 velas antes).",
      "Контекст: только после падения (последнее закрытие ≥ 1 ATR ниже закрытия 10 свечей назад).",
      "Contexto: só depois de uma queda (último fechamento ≥ 1 ATR abaixo do fechamento 10 candles antes)."
    ),
    up: L(
      "Context: only after a rise (last close ≥ 1 ATR above the close 10 candles earlier).",
      "Kontext: nur nach einem Anstieg (letzter Schluss ≥ 1 ATR über dem Schluss 10 Kerzen davor).",
      "Bağlam: yalnızca yükselişten sonra (son kapanış 10 mum önceki kapanışın ≥ 1 ATR üstünde).",
      "السياق: بعد صعود فقط (آخر إغلاق أعلى بمقدار ≥ 1 ATR من إغلاق ما قبل 10 شموع).",
      "Contexto: solo tras una subida (último cierre ≥ 1 ATR por encima del cierre de 10 velas antes).",
      "Контекст: только после роста (последнее закрытие ≥ 1 ATR выше закрытия 10 свечей назад).",
      "Contexto: só depois de uma alta (último fechamento ≥ 1 ATR acima do fechamento 10 candles antes)."
    ),
    "down|side": L(
      "Context: after a fall or sideways – not after a rise of ≥ 1 ATR over 10 candles.",
      "Kontext: nach einem Fall oder seitwärts – nicht nach einem Anstieg von ≥ 1 ATR über 10 Kerzen.",
      "Bağlam: düşüşten sonra ya da yatayda – 10 mumda ≥ 1 ATR yükselişten sonra değil.",
      "السياق: بعد هبوط أو حركة عرضية – ليس بعد صعود ≥ 1 ATR خلال 10 شموع.",
      "Contexto: tras una caída o en lateral – no tras una subida de ≥ 1 ATR en 10 velas.",
      "Контекст: после падения или во флэте – не после роста ≥ 1 ATR за 10 свечей.",
      "Contexto: depois de uma queda ou lateral – não depois de uma alta de ≥ 1 ATR em 10 candles."
    ),
    "up|side": L(
      "Context: after a rise or sideways – not after a fall of ≥ 1 ATR over 10 candles.",
      "Kontext: nach einem Anstieg oder seitwärts – nicht nach einem Fall von ≥ 1 ATR über 10 Kerzen.",
      "Bağlam: yükselişten sonra ya da yatayda – 10 mumda ≥ 1 ATR düşüşten sonra değil.",
      "السياق: بعد صعود أو حركة عرضية – ليس بعد هبوط ≥ 1 ATR خلال 10 شموع.",
      "Contexto: tras una subida o en lateral – no tras una caída de ≥ 1 ATR en 10 velas.",
      "Контекст: после роста или во флэте – не после падения ≥ 1 ATR за 10 свечей.",
      "Contexto: depois de uma alta ou lateral – não depois de uma queda de ≥ 1 ATR em 10 candles."
    ),
    any: L(
      "Context: any – it is shown, but the place on the chart decides what it can mean.",
      "Kontext: beliebig – es wird angezeigt, aber der Ort im Chart entscheidet, was es bedeuten kann.",
      "Bağlam: herhangi – gösterilir, ama ne anlama gelebileceğini grafikteki yeri belirler.",
      "السياق: أي سياق – يُعرض، لكن موضعه على الرسم هو ما يحدد معناه المحتمل.",
      "Contexto: cualquiera – se muestra, pero el lugar en el gráfico decide lo que puede significar.",
      "Контекст: любой – паттерн показывается, но смысл зависит от места на графике.",
      "Contexto: qualquer – é mostrado, mas o lugar no gráfico decide o que pode significar."
    )
  };
  var END = L(
    "Known only on the close of its last candle; the next candles decide. A model's reading – not a signal.",
    "Erst mit dem Schluss der letzten Kerze bekannt; die nächsten Kerzen entscheiden. Lesart eines Modells – kein Signal.",
    "Ancak son mumun kapanışıyla bilinir; sonraki mumlar karar verir. Bir modelin okuması – sinyal değil.",
    "لا يُعرف إلا عند إغلاق آخر شمعة؛ والشموع التالية هي التي تحسم. قراءة نموذج – وليست إشارة.",
    "Solo se conoce al cierre de su última vela; las siguientes velas deciden. Lectura de un modelo, no una señal.",
    "Известен только на закрытии последней свечи; дальше решают следующие свечи. Прочтение модели – не сигнал.",
    "Só é conhecido no fechamento do último candle; os próximos candles decidem. Leitura de um modelo – não um sinal."
  );
  var S = {
    hammer: L(
      "Range ≥ 0.5 ATR, body ≤ 35 % of the range, lower wick ≥ 2 × body, upper wick ≤ 10 % of the range.",
      "Spanne ≥ 0,5 ATR, Körper ≤ 35 % der Spanne, unterer Docht ≥ 2 × Körper, oberer Docht ≤ 10 % der Spanne.",
      "Aralık ≥ 0,5 ATR, gövde aralığın ≤ %35'i, alt fitil ≥ 2 × gövde, üst fitil aralığın ≤ %10'u.",
      "المدى ≥ 0.5 ATR، الجسم ≤ 35٪ من المدى، الظل السفلي ≥ 2 × الجسم، الظل العلوي ≤ 10٪ من المدى.",
      "Rango ≥ 0,5 ATR, cuerpo ≤ 35 % del rango, mecha inferior ≥ 2 × cuerpo, mecha superior ≤ 10 % del rango.",
      "Диапазон ≥ 0,5 ATR, тело ≤ 35 % диапазона, нижняя тень ≥ 2 × тело, верхняя тень ≤ 10 % диапазона.",
      "Amplitude ≥ 0,5 ATR, corpo ≤ 35 % da amplitude, pavio inferior ≥ 2 × corpo, pavio superior ≤ 10 % da amplitude."
    ),
    inv: L(
      "Range ≥ 0.5 ATR, body ≤ 35 % of the range, upper wick ≥ 2 × body, lower wick ≤ 10 % of the range.",
      "Spanne ≥ 0,5 ATR, Körper ≤ 35 % der Spanne, oberer Docht ≥ 2 × Körper, unterer Docht ≤ 10 % der Spanne.",
      "Aralık ≥ 0,5 ATR, gövde aralığın ≤ %35'i, üst fitil ≥ 2 × gövde, alt fitil aralığın ≤ %10'u.",
      "المدى ≥ 0.5 ATR، الجسم ≤ 35٪ من المدى، الظل العلوي ≥ 2 × الجسم، الظل السفلي ≤ 10٪ من المدى.",
      "Rango ≥ 0,5 ATR, cuerpo ≤ 35 % del rango, mecha superior ≥ 2 × cuerpo, mecha inferior ≤ 10 % del rango.",
      "Диапазон ≥ 0,5 ATR, тело ≤ 35 % диапазона, верхняя тень ≥ 2 × тело, нижняя тень ≤ 10 % диапазона.",
      "Amplitude ≥ 0,5 ATR, corpo ≤ 35 % da amplitude, pavio superior ≥ 2 × corpo, pavio inferior ≤ 10 % da amplitude."
    ),
    doji: L(
      "Body ≤ 10 % of the range, range ≥ 0.3 ATR, and none of the special doji forms.",
      "Körper ≤ 10 % der Spanne, Spanne ≥ 0,3 ATR, und keine der besonderen Doji-Formen.",
      "Gövde aralığın ≤ %10'u, aralık ≥ 0,3 ATR ve özel doji biçimlerinden hiçbiri değil.",
      "الجسم ≤ 10٪ من المدى، المدى ≥ 0.3 ATR، وليس أيًا من أشكال الدوجي الخاصة.",
      "Cuerpo ≤ 10 % del rango, rango ≥ 0,3 ATR y ninguna de las formas especiales de doji.",
      "Тело ≤ 10 % диапазона, диапазон ≥ 0,3 ATR, и это не одна из особых форм доджи.",
      "Corpo ≤ 10 % da amplitude, amplitude ≥ 0,3 ATR e nenhuma das formas especiais de doji."
    ),
    dragonfly: L(
      "Doji (body ≤ 10 %), upper wick ≤ 10 % and lower wick ≥ 60 % of the range.",
      "Doji (Körper ≤ 10 %), oberer Docht ≤ 10 % und unterer Docht ≥ 60 % der Spanne.",
      "Doji (gövde ≤ %10), üst fitil aralığın ≤ %10'u, alt fitil ≥ %60'ı.",
      "دوجي (الجسم ≤ 10٪)، الظل العلوي ≤ 10٪ والظل السفلي ≥ 60٪ من المدى.",
      "Doji (cuerpo ≤ 10 %), mecha superior ≤ 10 % y mecha inferior ≥ 60 % del rango.",
      "Доджи (тело ≤ 10 %), верхняя тень ≤ 10 %, нижняя ≥ 60 % диапазона.",
      "Doji (corpo ≤ 10 %), pavio superior ≤ 10 % e pavio inferior ≥ 60 % da amplitude."
    ),
    gravestone: L(
      "Doji (body ≤ 10 %), lower wick ≤ 10 % and upper wick ≥ 60 % of the range.",
      "Doji (Körper ≤ 10 %), unterer Docht ≤ 10 % und oberer Docht ≥ 60 % der Spanne.",
      "Doji (gövde ≤ %10), alt fitil aralığın ≤ %10'u, üst fitil ≥ %60'ı.",
      "دوجي (الجسم ≤ 10٪)، الظل السفلي ≤ 10٪ والظل العلوي ≥ 60٪ من المدى.",
      "Doji (cuerpo ≤ 10 %), mecha inferior ≤ 10 % y mecha superior ≥ 60 % del rango.",
      "Доджи (тело ≤ 10 %), нижняя тень ≤ 10 %, верхняя ≥ 60 % диапазона.",
      "Doji (corpo ≤ 10 %), pavio inferior ≤ 10 % e pavio superior ≥ 60 % da amplitude."
    ),
    longLegged: L(
      "Doji (body ≤ 10 %), both wicks ≥ 30 % of the range, range ≥ 1 ATR.",
      "Doji (Körper ≤ 10 %), beide Dochte ≥ 30 % der Spanne, Spanne ≥ 1 ATR.",
      "Doji (gövde ≤ %10), iki fitil de aralığın ≥ %30'u, aralık ≥ 1 ATR.",
      "دوجي (الجسم ≤ 10٪)، كلا الظلين ≥ 30٪ من المدى، المدى ≥ 1 ATR.",
      "Doji (cuerpo ≤ 10 %), ambas mechas ≥ 30 % del rango, rango ≥ 1 ATR.",
      "Доджи (тело ≤ 10 %), обе тени ≥ 30 % диапазона, диапазон ≥ 1 ATR.",
      "Doji (corpo ≤ 10 %), os dois pavios ≥ 30 % da amplitude, amplitude ≥ 1 ATR."
    ),
    spinningTop: L(
      "Body 10–30 % of the range, each wick at least as long as the body, range ≥ 0.5 ATR.",
      "Körper 10–30 % der Spanne, jeder Docht mindestens so lang wie der Körper, Spanne ≥ 0,5 ATR.",
      "Gövde aralığın %10–30'u, her fitil en az gövde kadar uzun, aralık ≥ 0,5 ATR.",
      "الجسم 10–30٪ من المدى، كل ظل بطول الجسم على الأقل، المدى ≥ 0.5 ATR.",
      "Cuerpo 10–30 % del rango, cada mecha al menos tan larga como el cuerpo, rango ≥ 0,5 ATR.",
      "Тело 10–30 % диапазона, каждая тень не короче тела, диапазон ≥ 0,5 ATR.",
      "Corpo 10–30 % da amplitude, cada pavio pelo menos do tamanho do corpo, amplitude ≥ 0,5 ATR."
    ),
    marubozu: L(
      "Body ≥ 95 % of the range (almost no wicks), range ≥ 1 ATR.",
      "Körper ≥ 95 % der Spanne (fast keine Dochte), Spanne ≥ 1 ATR.",
      "Gövde aralığın ≥ %95'i (neredeyse fitilsiz), aralık ≥ 1 ATR.",
      "الجسم ≥ 95٪ من المدى (تقريبًا بلا ظلال)، المدى ≥ 1 ATR.",
      "Cuerpo ≥ 95 % del rango (casi sin mechas), rango ≥ 1 ATR.",
      "Тело ≥ 95 % диапазона (почти без теней), диапазон ≥ 1 ATR.",
      "Corpo ≥ 95 % da amplitude (quase sem pavios), amplitude ≥ 1 ATR."
    ),
    beltHold: L(
      "Body 60–95 % of the range, no wick on the opening side (≤ 2 %), range ≥ 1 ATR; it opens against the trend.",
      "Körper 60–95 % der Spanne, kein Docht auf der Eröffnungsseite (≤ 2 %), Spanne ≥ 1 ATR; sie eröffnet gegen den Trend.",
      "Gövde aralığın %60–95'i, açılış tarafında fitil yok (≤ %2), aralık ≥ 1 ATR; trendin tersine açılır.",
      "الجسم 60–95٪ من المدى، بلا ظل في جهة الافتتاح (≤ 2٪)، المدى ≥ 1 ATR؛ تفتتح عكس الاتجاه.",
      "Cuerpo 60–95 % del rango, sin mecha en el lado de apertura (≤ 2 %), rango ≥ 1 ATR; abre en contra de la tendencia.",
      "Тело 60–95 % диапазона, нет тени со стороны открытия (≤ 2 %), диапазон ≥ 1 ATR; открывается против тренда.",
      "Corpo 60–95 % da amplitude, sem pavio no lado da abertura (≤ 2 %), amplitude ≥ 1 ATR; abre contra a tendência."
    ),
    engulfing: L(
      "Candle 2 has the opposite colour and its body covers the whole body of candle 1 (and is bigger).",
      "Kerze 2 hat die Gegenfarbe und ihr Körper umschließt den ganzen Körper von Kerze 1 (und ist größer).",
      "2. mum ters renkte ve gövdesi 1. mumun gövdesini tamamen kaplar (ve daha büyüktür).",
      "الشمعة 2 بلون معاكس وجسمها يغطي جسم الشمعة 1 بالكامل (وهو أكبر).",
      "La vela 2 es del color contrario y su cuerpo cubre todo el cuerpo de la vela 1 (y es mayor).",
      "Свеча 2 противоположного цвета, её тело полностью перекрывает тело свечи 1 (и больше его).",
      "O candle 2 tem a cor oposta e seu corpo cobre todo o corpo do candle 1 (e é maior)."
    ),
    harami: L(
      "Candle 1 long (body ≥ 60 % of its range and ≥ 0.8 ATR); candle 2 opposite colour, body inside candle 1's body and at most half as big.",
      "Kerze 1 lang (Körper ≥ 60 % ihrer Spanne und ≥ 0,8 ATR); Kerze 2 Gegenfarbe, Körper innerhalb des Körpers von Kerze 1 und höchstens halb so groß.",
      "1. mum uzun (gövde aralığının ≥ %60'ı ve ≥ 0,8 ATR); 2. mum ters renkte, gövdesi 1. mumun gövdesi içinde ve en fazla yarısı kadar.",
      "الشمعة 1 طويلة (الجسم ≥ 60٪ من مداها و≥ 0.8 ATR)؛ الشمعة 2 بلون معاكس وجسمها داخل جسم الشمعة 1 ولا يتجاوز نصفه.",
      "Vela 1 larga (cuerpo ≥ 60 % de su rango y ≥ 0,8 ATR); vela 2 de color contrario, cuerpo dentro del cuerpo de la vela 1 y como mucho la mitad.",
      "Свеча 1 длинная (тело ≥ 60 % её диапазона и ≥ 0,8 ATR); свеча 2 противоположного цвета, тело внутри тела свечи 1 и не больше его половины.",
      "Candle 1 longo (corpo ≥ 60 % da amplitude e ≥ 0,8 ATR); candle 2 de cor oposta, corpo dentro do corpo do candle 1 e no máximo metade dele."
    ),
    haramiCross: L(
      "Candle 1 long (body ≥ 60 % of its range and ≥ 0.8 ATR); candle 2 is a doji (body ≤ 10 %) inside candle 1's body.",
      "Kerze 1 lang (Körper ≥ 60 % ihrer Spanne und ≥ 0,8 ATR); Kerze 2 ist ein Doji (Körper ≤ 10 %) innerhalb des Körpers von Kerze 1.",
      "1. mum uzun (gövde aralığının ≥ %60'ı ve ≥ 0,8 ATR); 2. mum 1. mumun gövdesi içinde bir doji (gövde ≤ %10).",
      "الشمعة 1 طويلة (الجسم ≥ 60٪ من مداها و≥ 0.8 ATR)؛ الشمعة 2 دوجي (الجسم ≤ 10٪) داخل جسم الشمعة 1.",
      "Vela 1 larga (cuerpo ≥ 60 % de su rango y ≥ 0,8 ATR); la vela 2 es un doji (cuerpo ≤ 10 %) dentro del cuerpo de la vela 1.",
      "Свеча 1 длинная (тело ≥ 60 % её диапазона и ≥ 0,8 ATR); свеча 2 – доджи (тело ≤ 10 %) внутри тела свечи 1.",
      "Candle 1 longo (corpo ≥ 60 % da amplitude e ≥ 0,8 ATR); o candle 2 é um doji (corpo ≤ 10 %) dentro do corpo do candle 1."
    ),
    piercing: L(
      "Candle 1 long; candle 2 opposite colour, opens at or beyond candle 1's close and closes past the middle of candle 1's body, but not beyond its open.",
      "Kerze 1 lang; Kerze 2 Gegenfarbe, eröffnet am oder jenseits des Schlusses von Kerze 1 und schließt über die Mitte des Körpers von Kerze 1 hinaus, aber nicht jenseits ihrer Eröffnung.",
      "1. mum uzun; 2. mum ters renkte, 1. mumun kapanışında ya da ötesinde açılır, 1. mumun gövde ortasını geçerek kapanır ama açılışını aşmaz.",
      "الشمعة 1 طويلة؛ الشمعة 2 بلون معاكس، تفتتح عند إغلاق الشمعة 1 أو بعده وتغلق متجاوزة منتصف جسمها دون تجاوز افتتاحها.",
      "Vela 1 larga; vela 2 de color contrario, abre en el cierre de la vela 1 o más allá y cierra pasando la mitad de su cuerpo, pero no más allá de su apertura.",
      "Свеча 1 длинная; свеча 2 противоположного цвета открывается на закрытии свечи 1 или за ним и закрывается за серединой её тела, но не за её открытием.",
      "Candle 1 longo; candle 2 de cor oposta, abre no fechamento do candle 1 ou além e fecha passando do meio do corpo dele, mas não além da sua abertura."
    ),
    tweezer: L(
      "Two candles of opposite colour (candle 1 range ≥ 0.5 ATR); their extremes on the trend side (lows after a fall, highs after a rise) differ by ≤ 0.1 ATR.",
      "Zwei Kerzen in Gegenfarbe (Spanne von Kerze 1 ≥ 0,5 ATR); ihre Extreme auf der Trendseite (Tiefs nach einem Fall, Hochs nach einem Anstieg) liegen ≤ 0,1 ATR auseinander.",
      "Ters renkte iki mum (1. mum aralığı ≥ 0,5 ATR); trend tarafındaki uçları (düşüşten sonra dipler, yükselişten sonra tepeler) arasındaki fark ≤ 0,1 ATR.",
      "شمعتان بلونين متعاكسين (مدى الشمعة 1 ≥ 0.5 ATR)؛ طرفاهما في جهة الاتجاه (القيعان بعد هبوط، القمم بعد صعود) يختلفان بـ ≤ 0.1 ATR.",
      "Dos velas de colores contrarios (rango de la vela 1 ≥ 0,5 ATR); sus extremos del lado de la tendencia (mínimos tras una caída, máximos tras una subida) difieren ≤ 0,1 ATR.",
      "Две свечи противоположного цвета (диапазон свечи 1 ≥ 0,5 ATR); их экстремумы со стороны тренда (минимумы после падения, максимумы после роста) различаются ≤ 0,1 ATR.",
      "Dois candles de cores opostas (amplitude do candle 1 ≥ 0,5 ATR); seus extremos do lado da tendência (fundos após queda, topos após alta) diferem ≤ 0,1 ATR."
    ),
    kicker: L(
      "Two long candles of opposite colour; candle 2 opens beyond candle 1's open – a real price gap.",
      "Zwei lange Kerzen in Gegenfarbe; Kerze 2 eröffnet jenseits der Eröffnung von Kerze 1 – eine echte Kurslücke.",
      "Ters renkte iki uzun mum; 2. mum 1. mumun açılışının ötesinde açılır – gerçek bir fiyat boşluğu.",
      "شمعتان طويلتان بلونين متعاكسين؛ الشمعة 2 تفتتح متجاوزة افتتاح الشمعة 1 – فجوة سعرية حقيقية.",
      "Dos velas largas de colores contrarios; la vela 2 abre más allá de la apertura de la vela 1: un hueco de precio real.",
      "Две длинные свечи противоположного цвета; свеча 2 открывается за открытием свечи 1 – настоящий ценовой разрыв.",
      "Dois candles longos de cores opostas; o candle 2 abre além da abertura do candle 1 – um gap de preço real."
    ),
    matchingLow: L(
      "Two falling candles (candle 1 long) that close at the same price (± 0.05 ATR).",
      "Zwei fallende Kerzen (Kerze 1 lang), die auf demselben Preis schließen (± 0,05 ATR).",
      "Aynı fiyatta kapanan iki düşen mum (1. mum uzun) (± 0,05 ATR).",
      "شمعتان هابطتان (الشمعة 1 طويلة) تغلقان عند السعر نفسه (± 0.05 ATR).",
      "Dos velas de bajada (la 1 larga) que cierran al mismo precio (± 0,05 ATR).",
      "Две падающие свечи (свеча 1 длинная), закрывшиеся на одной цене (± 0,05 ATR).",
      "Dois candles de queda (o 1 longo) que fecham no mesmo preço (± 0,05 ATR)."
    ),
    onNeck: L(
      "Long falling candle 1; rising candle 2 opens below candle 1's low (gap) and closes at that low (± 0.05 ATR).",
      "Lange fallende Kerze 1; steigende Kerze 2 eröffnet unter dem Tief von Kerze 1 (Lücke) und schließt an diesem Tief (± 0,05 ATR).",
      "Uzun düşen 1. mum; yükselen 2. mum 1. mumun dibinin altında açılır (boşluk) ve o dipte kapanır (± 0,05 ATR).",
      "شمعة 1 هابطة طويلة؛ الشمعة 2 الصاعدة تفتتح تحت قاع الشمعة 1 (فجوة) وتغلق عند هذا القاع (± 0.05 ATR).",
      "Vela 1 de bajada larga; la vela 2 de subida abre por debajo del mínimo de la vela 1 (hueco) y cierra en ese mínimo (± 0,05 ATR).",
      "Длинная падающая свеча 1; растущая свеча 2 открывается ниже минимума свечи 1 (разрыв) и закрывается на этом минимуме (± 0,05 ATR).",
      "Candle 1 de queda longo; o candle 2 de alta abre abaixo da mínima do candle 1 (gap) e fecha nessa mínima (± 0,05 ATR)."
    ),
    inNeck: L(
      "Long falling candle 1; rising candle 2 opens below candle 1's low (gap) and closes just inside candle 1's body (at most 10 % into it).",
      "Lange fallende Kerze 1; steigende Kerze 2 eröffnet unter dem Tief von Kerze 1 (Lücke) und schließt knapp im Körper von Kerze 1 (höchstens 10 % hinein).",
      "Uzun düşen 1. mum; yükselen 2. mum 1. mumun dibinin altında açılır (boşluk) ve 1. mumun gövdesinin hemen içinde kapanır (en fazla %10).",
      "شمعة 1 هابطة طويلة؛ الشمعة 2 الصاعدة تفتتح تحت قاع الشمعة 1 (فجوة) وتغلق داخل جسمها بقليل (10٪ كحد أقصى).",
      "Vela 1 de bajada larga; la vela 2 de subida abre por debajo del mínimo de la vela 1 (hueco) y cierra apenas dentro de su cuerpo (como mucho un 10 %).",
      "Длинная падающая свеча 1; растущая свеча 2 открывается ниже минимума свечи 1 (разрыв) и закрывается чуть внутри её тела (не более 10 %).",
      "Candle 1 de queda longo; o candle 2 de alta abre abaixo da mínima do candle 1 (gap) e fecha logo dentro do corpo dele (no máximo 10 %)."
    ),
    separating: L(
      "Candle 2 has the opposite colour, opens at candle 1's open (± 0.05 ATR) and has a long body (≥ 60 % of its range and ≥ 0.8 ATR) in the trend direction.",
      "Kerze 2 hat die Gegenfarbe, eröffnet auf der Eröffnung von Kerze 1 (± 0,05 ATR) und hat einen langen Körper (≥ 60 % ihrer Spanne und ≥ 0,8 ATR) in Trendrichtung.",
      "2. mum ters renkte, 1. mumun açılışında açılır (± 0,05 ATR) ve trend yönünde uzun bir gövdesi vardır (aralığının ≥ %60'ı ve ≥ 0,8 ATR).",
      "الشمعة 2 بلون معاكس، تفتتح عند افتتاح الشمعة 1 (± 0.05 ATR) ولها جسم طويل (≥ 60٪ من مداها و≥ 0.8 ATR) في اتجاه الترند.",
      "La vela 2 es del color contrario, abre en la apertura de la vela 1 (± 0,05 ATR) y tiene un cuerpo largo (≥ 60 % de su rango y ≥ 0,8 ATR) en la dirección de la tendencia.",
      "Свеча 2 противоположного цвета открывается на открытии свечи 1 (± 0,05 ATR) и имеет длинное тело (≥ 60 % диапазона и ≥ 0,8 ATR) по тренду.",
      "O candle 2 tem a cor oposta, abre na abertura do candle 1 (± 0,05 ATR) e tem corpo longo (≥ 60 % da amplitude e ≥ 0,8 ATR) na direção da tendência."
    ),
    star: L(
      "Candle 1 long; candle 2 small (body ≤ 30 % of candle 1's body and > 10 % of its own range) beyond candle 1's close; candle 3 of the opposite colour closes past the middle of candle 1's body.",
      "Kerze 1 lang; Kerze 2 klein (Körper ≤ 30 % des Körpers von Kerze 1 und > 10 % der eigenen Spanne) jenseits des Schlusses von Kerze 1; Kerze 3 in Gegenfarbe schließt über die Mitte des Körpers von Kerze 1 hinaus.",
      "1. mum uzun; 2. mum küçük (gövdesi 1. mumun gövdesinin ≤ %30'u ve kendi aralığının > %10'u) ve 1. mumun kapanışının ötesinde; ters renkli 3. mum 1. mumun gövde ortasını geçerek kapanır.",
      "الشمعة 1 طويلة؛ الشمعة 2 صغيرة (جسمها ≤ 30٪ من جسم الشمعة 1 و> 10٪ من مداها) بعد إغلاق الشمعة 1؛ الشمعة 3 بلون معاكس تغلق متجاوزة منتصف جسم الشمعة 1.",
      "Vela 1 larga; vela 2 pequeña (cuerpo ≤ 30 % del de la vela 1 y > 10 % de su propio rango) más allá del cierre de la vela 1; la vela 3, de color contrario, cierra pasando la mitad del cuerpo de la vela 1.",
      "Свеча 1 длинная; свеча 2 маленькая (тело ≤ 30 % тела свечи 1 и > 10 % собственного диапазона) за закрытием свечи 1; свеча 3 противоположного цвета закрывается за серединой тела свечи 1.",
      "Candle 1 longo; candle 2 pequeno (corpo ≤ 30 % do corpo do candle 1 e > 10 % da própria amplitude) além do fechamento do candle 1; o candle 3, de cor oposta, fecha passando o meio do corpo do candle 1."
    ),
    dojiStar: L(
      "Like the star, but candle 2 is a doji (body ≤ 10 % of its range).",
      "Wie der Stern, aber Kerze 2 ist ein Doji (Körper ≤ 10 % ihrer Spanne).",
      "Yıldız gibi, ama 2. mum bir doji (gövde aralığının ≤ %10'u).",
      "مثل النجمة، لكن الشمعة 2 دوجي (الجسم ≤ 10٪ من مداها).",
      "Como la estrella, pero la vela 2 es un doji (cuerpo ≤ 10 % de su rango).",
      "Как звезда, но свеча 2 – доджи (тело ≤ 10 % её диапазона).",
      "Como a estrela, mas o candle 2 é um doji (corpo ≤ 10 % da amplitude)."
    ),
    abandoned: L(
      "A doji star with real gaps: the doji's whole range (wicks included) does not touch candles 1 and 3.",
      "Ein Doji-Stern mit echten Lücken: die ganze Spanne des Doji (mit Dochten) berührt Kerze 1 und 3 nicht.",
      "Gerçek boşluklu bir doji yıldızı: dojinin tüm aralığı (fitiller dahil) 1. ve 3. mumlara değmez.",
      "نجمة دوجي بفجوات حقيقية: مدى الدوجي كله (مع الظلال) لا يلمس الشمعتين 1 و3.",
      "Una estrella doji con huecos reales: todo el rango del doji (mechas incluidas) no toca las velas 1 y 3.",
      "Доджи-звезда с настоящими разрывами: весь диапазон доджи (с тенями) не касается свечей 1 и 3.",
      "Uma estrela doji com gaps reais: toda a amplitude do doji (com pavios) não toca os candles 1 e 3."
    ),
    soldiers: L(
      "Three candles of the same colour, each body ≥ 60 % of its range and ≥ 0.5 ATR, small wick at the close (≤ 25 %); each opens inside the previous body and closes further.",
      "Drei Kerzen gleicher Farbe, jeder Körper ≥ 60 % seiner Spanne und ≥ 0,5 ATR, kleiner Docht am Schluss (≤ 25 %); jede eröffnet im vorigen Körper und schließt weiter.",
      "Aynı renkte üç mum; her gövde aralığının ≥ %60'ı ve ≥ 0,5 ATR, kapanış tarafında küçük fitil (≤ %25); her biri öncekinin gövdesinde açılır ve daha ileride kapanır.",
      "ثلاث شموع من اللون نفسه، كل جسم ≥ 60٪ من مداه و≥ 0.5 ATR، وظل صغير عند الإغلاق (≤ 25٪)؛ كل شمعة تفتتح داخل الجسم السابق وتغلق أبعد منه.",
      "Tres velas del mismo color, cada cuerpo ≥ 60 % de su rango y ≥ 0,5 ATR, mecha pequeña en el cierre (≤ 25 %); cada una abre dentro del cuerpo anterior y cierra más allá.",
      "Три свечи одного цвета, каждое тело ≥ 60 % диапазона и ≥ 0,5 ATR, маленькая тень у закрытия (≤ 25 %); каждая открывается внутри предыдущего тела и закрывается дальше.",
      "Três candles da mesma cor, cada corpo ≥ 60 % da amplitude e ≥ 0,5 ATR, pavio pequeno no fechamento (≤ 25 %); cada um abre dentro do corpo anterior e fecha mais adiante."
    ),
    identicalCrows: L(
      "Three black crows where each candle opens at the previous close (± 0.05 ATR).",
      "Drei schwarze Krähen, bei denen jede Kerze auf dem vorigen Schluss eröffnet (± 0,05 ATR).",
      "Her mumun bir önceki kapanışta açıldığı üç kara karga (± 0,05 ATR).",
      "ثلاثة غربان سود تفتتح فيها كل شمعة عند الإغلاق السابق (± 0.05 ATR).",
      "Tres cuervos negros en los que cada vela abre en el cierre anterior (± 0,05 ATR).",
      "Три чёрные вороны, где каждая свеча открывается на предыдущем закрытии (± 0,05 ATR).",
      "Três corvos negros em que cada candle abre no fechamento anterior (± 0,05 ATR)."
    ),
    threeInside: L(
      "A harami (candle 2 inside the body of long candle 1, at most half its size), then candle 3 closes beyond candle 1's open.",
      "Ein Harami (Kerze 2 im Körper der langen Kerze 1, höchstens halb so groß), dann schließt Kerze 3 jenseits der Eröffnung von Kerze 1.",
      "Bir harami (2. mum uzun 1. mumun gövdesinde, en fazla yarısı kadar), ardından 3. mum 1. mumun açılışının ötesinde kapanır.",
      "هارامي (الشمعة 2 داخل جسم الشمعة 1 الطويلة، بنصف حجمها على الأكثر)، ثم تغلق الشمعة 3 متجاوزة افتتاح الشمعة 1.",
      "Un harami (vela 2 dentro del cuerpo de la vela 1 larga, como mucho la mitad), luego la vela 3 cierra más allá de la apertura de la vela 1.",
      "Харами (свеча 2 внутри тела длинной свечи 1, не больше половины), затем свеча 3 закрывается за открытием свечи 1.",
      "Um harami (candle 2 dentro do corpo do candle 1 longo, no máximo metade), depois o candle 3 fecha além da abertura do candle 1."
    ),
    threeOutside: L(
      "An engulfing (candle 2 covers candle 1's body), then candle 3 closes further in the same direction.",
      "Ein Engulfing (Kerze 2 umschließt den Körper von Kerze 1), dann schließt Kerze 3 weiter in dieselbe Richtung.",
      "Bir yutan formasyon (2. mum 1. mumun gövdesini kaplar), ardından 3. mum aynı yönde daha ileride kapanır.",
      "ابتلاع (الشمعة 2 تغطي جسم الشمعة 1)، ثم تغلق الشمعة 3 أبعد في الاتجاه نفسه.",
      "Un envolvente (la vela 2 cubre el cuerpo de la vela 1), luego la vela 3 cierra más lejos en la misma dirección.",
      "Поглощение (свеча 2 перекрывает тело свечи 1), затем свеча 3 закрывается дальше в ту же сторону.",
      "Um engolfo (o candle 2 cobre o corpo do candle 1), depois o candle 3 fecha mais adiante na mesma direção."
    ),
    lineStrike: L(
      "Three candles of the trend colour, each closing further; candle 4 of the opposite colour opens beyond candle 3's close and closes beyond candle 1's open (body ≥ 1 ATR).",
      "Drei Kerzen in Trendfarbe, jede schließt weiter; Kerze 4 in Gegenfarbe eröffnet jenseits des Schlusses von Kerze 3 und schließt jenseits der Eröffnung von Kerze 1 (Körper ≥ 1 ATR).",
      "Trend renginde, her biri daha ileride kapanan üç mum; ters renkli 4. mum 3. mumun kapanışının ötesinde açılır ve 1. mumun açılışının ötesinde kapanır (gövde ≥ 1 ATR).",
      "ثلاث شموع بلون الاتجاه تغلق كل منها أبعد؛ الشمعة 4 بلون معاكس تفتتح بعد إغلاق الشمعة 3 وتغلق متجاوزة افتتاح الشمعة 1 (الجسم ≥ 1 ATR).",
      "Tres velas del color de la tendencia, cada una cierra más lejos; la vela 4, de color contrario, abre más allá del cierre de la vela 3 y cierra más allá de la apertura de la vela 1 (cuerpo ≥ 1 ATR).",
      "Три свечи цвета тренда, каждая закрывается дальше; свеча 4 противоположного цвета открывается за закрытием свечи 3 и закрывается за открытием свечи 1 (тело ≥ 1 ATR).",
      "Três candles da cor da tendência, cada um fechando mais adiante; o candle 4, de cor oposta, abre além do fechamento do candle 3 e fecha além da abertura do candle 1 (corpo ≥ 1 ATR)."
    ),
    threeMethods: L(
      "Long candle 1; three small candles (body ≤ half of candle 1) stay inside its range and drift against it; long candle 5 closes beyond candle 1's close.",
      "Lange Kerze 1; drei kleine Kerzen (Körper ≤ halber Körper von Kerze 1) bleiben in ihrer Spanne und laufen gegen sie; lange Kerze 5 schließt jenseits des Schlusses von Kerze 1.",
      "Uzun 1. mum; üç küçük mum (gövde ≤ 1. mumun yarısı) onun aralığında kalır ve ters yöne kayar; uzun 5. mum 1. mumun kapanışının ötesinde kapanır.",
      "شمعة 1 طويلة؛ ثلاث شموع صغيرة (الجسم ≤ نصف جسم الشمعة 1) تبقى داخل مداها وتنجرف عكسها؛ الشمعة 5 الطويلة تغلق متجاوزة إغلاق الشمعة 1.",
      "Vela 1 larga; tres velas pequeñas (cuerpo ≤ la mitad de la vela 1) se quedan dentro de su rango y van en contra; la vela 5, larga, cierra más allá del cierre de la vela 1.",
      "Длинная свеча 1; три маленькие свечи (тело ≤ половины свечи 1) остаются в её диапазоне и идут против неё; длинная свеча 5 закрывается за закрытием свечи 1.",
      "Candle 1 longo; três candles pequenos (corpo ≤ metade do candle 1) ficam dentro da amplitude dele e vão contra; o candle 5, longo, fecha além do fechamento do candle 1."
    ),
    matHold: L(
      "Long rising candle 1; small candle 2 opens with a gap above its close; candles 2–4 are small and stay above the middle of candle 1's body; candle 5 rises and closes above their highs.",
      "Lange steigende Kerze 1; kleine Kerze 2 eröffnet mit Lücke über ihrem Schluss; Kerzen 2–4 sind klein und bleiben über der Mitte des Körpers von Kerze 1; Kerze 5 steigt und schließt über deren Hochs.",
      "Uzun yükselen 1. mum; küçük 2. mum onun kapanışının üstünde boşlukla açılır; 2–4. mumlar küçüktür ve 1. mumun gövde ortasının üstünde kalır; 5. mum yükselir ve onların tepelerinin üstünde kapanır.",
      "شمعة 1 صاعدة طويلة؛ الشمعة 2 الصغيرة تفتتح بفجوة فوق إغلاقها؛ الشموع 2–4 صغيرة وتبقى فوق منتصف جسم الشمعة 1؛ الشمعة 5 تصعد وتغلق فوق قممها.",
      "Vela 1 de subida larga; la vela 2, pequeña, abre con hueco por encima de su cierre; las velas 2–4 son pequeñas y se quedan sobre la mitad del cuerpo de la vela 1; la vela 5 sube y cierra por encima de sus máximos.",
      "Длинная растущая свеча 1; маленькая свеча 2 открывается с разрывом выше её закрытия; свечи 2–4 маленькие и держатся выше середины тела свечи 1; свеча 5 растёт и закрывается выше их максимумов.",
      "Candle 1 de alta longo; o candle 2, pequeno, abre com gap acima do fechamento dele; os candles 2–4 são pequenos e ficam acima do meio do corpo do candle 1; o candle 5 sobe e fecha acima das máximas deles."
    ),
    tasuki: L(
      "Two candles of the trend colour with a gap between them; candle 3 of the opposite colour opens in candle 2's body and closes inside the gap without closing it.",
      "Zwei Kerzen in Trendfarbe mit einer Lücke dazwischen; Kerze 3 in Gegenfarbe eröffnet im Körper von Kerze 2 und schließt in der Lücke, ohne sie zu schließen.",
      "Aralarında boşluk olan trend renginde iki mum; ters renkli 3. mum 2. mumun gövdesinde açılır ve boşluğun içinde, onu kapatmadan kapanır.",
      "شمعتان بلون الاتجاه بينهما فجوة؛ الشمعة 3 بلون معاكس تفتتح داخل جسم الشمعة 2 وتغلق داخل الفجوة دون أن تسدّها.",
      "Dos velas del color de la tendencia con un hueco entre ellas; la vela 3, de color contrario, abre en el cuerpo de la vela 2 y cierra dentro del hueco sin cerrarlo.",
      "Две свечи цвета тренда с разрывом между ними; свеча 3 противоположного цвета открывается в теле свечи 2 и закрывается внутри разрыва, не закрывая его.",
      "Dois candles da cor da tendência com um gap entre eles; o candle 3, de cor oposta, abre no corpo do candle 2 e fecha dentro do gap sem fechá-lo."
    ),
    island: L(
      "A gap, an island of 2 candles, then a gap in the other direction: the island's range does not touch candles 1 and 4.",
      "Eine Lücke, eine Insel aus 2 Kerzen, dann eine Lücke in die andere Richtung: die Spanne der Insel berührt Kerze 1 und 4 nicht.",
      "Bir boşluk, 2 mumluk bir ada, sonra ters yönde bir boşluk: adanın aralığı 1. ve 4. mumlara değmez.",
      "فجوة، ثم جزيرة من شمعتين (2)، ثم فجوة في الاتجاه الآخر: مدى الجزيرة لا يلمس الشمعتين 1 و4.",
      "Un hueco, una isla de 2 velas y luego un hueco en la otra dirección: el rango de la isla no toca las velas 1 y 4.",
      "Разрыв, «остров» из 2 свечей, затем разрыв в другую сторону: диапазон острова не касается свечей 1 и 4.",
      "Um gap, uma ilha de 2 candles e depois um gap na direção contrária: a amplitude da ilha não toca os candles 1 e 4."
    ),
    advanceBlock: L(
      "Three rising candles, each closing higher and opening inside the previous body; bodies shrink (first ≥ 0.6 ATR); the last upper wick is ≥ half its body and longer than before.",
      "Drei steigende Kerzen, jede schließt höher und eröffnet im vorigen Körper; die Körper werden kleiner (erster ≥ 0,6 ATR); der letzte obere Docht ist ≥ halber Körper und länger als davor.",
      "Üç yükselen mum, her biri daha yüksekte kapanır ve önceki gövdede açılır; gövdeler küçülür (ilki ≥ 0,6 ATR); son üst fitil gövdesinin ≥ yarısı ve öncekinden uzun.",
      "ثلاث شموع صاعدة، كل منها تغلق أعلى وتفتتح داخل الجسم السابق؛ الأجسام تصغر (الأول ≥ 0.6 ATR)؛ الظل العلوي الأخير ≥ نصف جسمه وأطول من السابق.",
      "Tres velas de subida, cada una cierra más alto y abre dentro del cuerpo anterior; los cuerpos se achican (el primero ≥ 0,6 ATR); la última mecha superior es ≥ la mitad de su cuerpo y más larga que antes.",
      "Три растущие свечи, каждая закрывается выше и открывается внутри предыдущего тела; тела уменьшаются (первое ≥ 0,6 ATR); последняя верхняя тень ≥ половины тела и длиннее предыдущей.",
      "Três candles de alta, cada um fecha mais alto e abre dentro do corpo anterior; os corpos diminuem (o primeiro ≥ 0,6 ATR); o último pavio superior é ≥ metade do corpo e maior que antes."
    ),
    deliberation: L(
      "Two long rising candles, then a small rising one (body ≤ 40 % of candle 2) that opens near candle 2's close (at most 0.1 ATR below).",
      "Zwei lange steigende Kerzen, dann eine kleine steigende (Körper ≤ 40 % von Kerze 2), die nahe am Schluss von Kerze 2 eröffnet (höchstens 0,1 ATR darunter).",
      "İki uzun yükselen mum, ardından 2. mumun kapanışına yakın (en fazla 0,1 ATR altında) açılan küçük bir yükselen mum (gövde ≤ 2. mumun %40'ı).",
      "شمعتان صاعدتان طويلتان، ثم شمعة صاعدة صغيرة (الجسم ≤ 40٪ من الشمعة 2) تفتتح قرب إغلاق الشمعة 2 (0.1 ATR تحته على الأكثر).",
      "Dos velas de subida largas y luego una pequeña de subida (cuerpo ≤ 40 % de la vela 2) que abre cerca del cierre de la vela 2 (como mucho 0,1 ATR por debajo).",
      "Две длинные растущие свечи, затем маленькая растущая (тело ≤ 40 % свечи 2), открывшаяся у закрытия свечи 2 (не более 0,1 ATR ниже).",
      "Dois candles de alta longos, depois um pequeno de alta (corpo ≤ 40 % do candle 2) que abre perto do fechamento do candle 2 (no máximo 0,1 ATR abaixo)."
    ),
    stickSandwich: L(
      "Falling, rising, falling: candles 1 and 3 close at the same price (± 0.05 ATR); candle 2 closes above candle 1's open.",
      "Fallend, steigend, fallend: Kerze 1 und 3 schließen auf demselben Preis (± 0,05 ATR); Kerze 2 schließt über der Eröffnung von Kerze 1.",
      "Düşen, yükselen, düşen: 1. ve 3. mumlar aynı fiyatta kapanır (± 0,05 ATR); 2. mum 1. mumun açılışının üstünde kapanır.",
      "هابطة، صاعدة، هابطة: الشمعتان 1 و3 تغلقان عند السعر نفسه (± 0.05 ATR)؛ الشمعة 2 تغلق فوق افتتاح الشمعة 1.",
      "De bajada, de subida, de bajada: las velas 1 y 3 cierran al mismo precio (± 0,05 ATR); la vela 2 cierra por encima de la apertura de la vela 1.",
      "Падающая, растущая, падающая: свечи 1 и 3 закрываются на одной цене (± 0,05 ATR); свеча 2 закрывается выше открытия свечи 1.",
      "De queda, de alta, de queda: os candles 1 e 3 fecham no mesmo preço (± 0,05 ATR); o candle 2 fecha acima da abertura do candle 1."
    ),
    triStar: L(
      "Three dojis; the body of the middle one lies beyond the bodies of the other two.",
      "Drei Dojis; der Körper des mittleren liegt jenseits der Körper der beiden anderen.",
      "Üç doji; ortadakinin gövdesi diğer ikisinin gövdelerinin ötesindedir.",
      "ثلاث شموع دوجي؛ جسم الوسطى يقع خارج جسمي الأخريين.",
      "Tres dojis; el cuerpo del del medio queda más allá de los cuerpos de los otros dos.",
      "Три доджи; тело среднего лежит за телами двух других.",
      "Três dojis; o corpo do do meio fica além dos corpos dos outros dois."
    ),
    uniqueThreeRiver: L(
      "Long falling candle 1; falling candle 2 inside its body with a new low and a lower wick ≥ 2 × body; small rising candle 3 (body ≤ half of candle 2) below candle 2's close.",
      "Lange fallende Kerze 1; fallende Kerze 2 in ihrem Körper mit neuem Tief und unterem Docht ≥ 2 × Körper; kleine steigende Kerze 3 (Körper ≤ halber Körper von Kerze 2) unter dem Schluss von Kerze 2.",
      "Uzun düşen 1. mum; düşen 2. mum onun gövdesinde, yeni dip ve alt fitil ≥ 2 × gövde; küçük yükselen 3. mum (gövde ≤ 2. mumun yarısı) 2. mumun kapanışının altında.",
      "شمعة 1 هابطة طويلة؛ الشمعة 2 الهابطة داخل جسمها مع قاع جديد وظل سفلي ≥ 2 × الجسم؛ الشمعة 3 الصاعدة الصغيرة (الجسم ≤ نصف الشمعة 2) تحت إغلاق الشمعة 2.",
      "Vela 1 de bajada larga; vela 2 de bajada dentro de su cuerpo con un nuevo mínimo y mecha inferior ≥ 2 × cuerpo; vela 3 de subida pequeña (cuerpo ≤ la mitad de la vela 2) por debajo del cierre de la vela 2.",
      "Длинная падающая свеча 1; падающая свеча 2 внутри её тела с новым минимумом и нижней тенью ≥ 2 × тело; маленькая растущая свеча 3 (тело ≤ половины свечи 2) ниже закрытия свечи 2.",
      "Candle 1 de queda longo; candle 2 de queda dentro do corpo dele com nova mínima e pavio inferior ≥ 2 × corpo; candle 3 de alta pequeno (corpo ≤ metade do candle 2) abaixo do fechamento do candle 2."
    ),
    ladderBottom: L(
      "Four falling candles with lower opens and closes, the 4th with an upper wick ≥ its body; candle 5 rises, opens above candle 4's body and closes above candle 4's open.",
      "Vier fallende Kerzen mit tieferen Eröffnungen und Schlüssen, die 4. mit oberem Docht ≥ Körper; Kerze 5 steigt, eröffnet über dem Körper von Kerze 4 und schließt über ihrer Eröffnung.",
      "Daha düşük açılış ve kapanışlı dört düşen mum, 4.'sünde üst fitil ≥ gövde; 5. mum yükselir, 4. mumun gövdesinin üstünde açılır ve onun açılışının üstünde kapanır.",
      "أربع شموع هابطة بافتتاحات وإغلاقات أدنى، والرابعة بظل علوي ≥ جسمها؛ الشمعة 5 تصعد، تفتتح فوق جسم الشمعة 4 وتغلق فوق افتتاحها.",
      "Cuatro velas de bajada con aperturas y cierres más bajos, la 4.ª con mecha superior ≥ su cuerpo; la vela 5 sube, abre por encima del cuerpo de la vela 4 y cierra por encima de su apertura.",
      "Четыре падающие свечи со всё более низкими открытиями и закрытиями, у 4-й верхняя тень ≥ тела; свеча 5 растёт, открывается выше тела свечи 4 и закрывается выше её открытия.",
      "Quatro candles de queda com aberturas e fechamentos mais baixos, o 4.º com pavio superior ≥ corpo; o candle 5 sobe, abre acima do corpo do candle 4 e fecha acima da abertura dele."
    ),
    homingPigeon: L(
      "Long falling candle 1; falling candle 2 with its body inside candle 1's body, at most 60 % of its size.",
      "Lange fallende Kerze 1; fallende Kerze 2, deren Körper im Körper von Kerze 1 liegt, höchstens 60 % so groß.",
      "Uzun düşen 1. mum; gövdesi 1. mumun gövdesi içinde kalan, en fazla %60'ı kadar düşen 2. mum.",
      "شمعة 1 هابطة طويلة؛ الشمعة 2 الهابطة جسمها داخل جسم الشمعة 1 ولا يتجاوز 60٪ منه.",
      "Vela 1 de bajada larga; vela 2 de bajada con el cuerpo dentro del de la vela 1, como mucho un 60 % de su tamaño.",
      "Длинная падающая свеча 1; падающая свеча 2 с телом внутри тела свечи 1, не больше 60 % его размера.",
      "Candle 1 de queda longo; candle 2 de queda com o corpo dentro do corpo do candle 1, no máximo 60 % do tamanho."
    ),
    twoCrows: L(
      "Long rising candle 1; falling candle 2 opens with a gap above it; falling candle 3 opens above candle 2's open and closes below candle 2's close, but above candle 1's close.",
      "Lange steigende Kerze 1; fallende Kerze 2 eröffnet mit Lücke darüber; fallende Kerze 3 eröffnet über der Eröffnung von Kerze 2 und schließt unter deren Schluss, aber über dem Schluss von Kerze 1.",
      "Uzun yükselen 1. mum; düşen 2. mum onun üstünde boşlukla açılır; düşen 3. mum 2. mumun açılışının üstünde açılır, 2. mumun kapanışının altında ama 1. mumun kapanışının üstünde kapanır.",
      "شمعة 1 صاعدة طويلة؛ الشمعة 2 الهابطة تفتتح بفجوة فوقها؛ الشمعة 3 الهابطة تفتتح فوق افتتاح الشمعة 2 وتغلق تحت إغلاقها لكن فوق إغلاق الشمعة 1.",
      "Vela 1 de subida larga; la vela 2 de bajada abre con hueco por encima; la vela 3 de bajada abre por encima de la apertura de la vela 2 y cierra por debajo de su cierre, pero por encima del cierre de la vela 1.",
      "Длинная растущая свеча 1; падающая свеча 2 открывается с разрывом выше; падающая свеча 3 открывается выше открытия свечи 2 и закрывается ниже её закрытия, но выше закрытия свечи 1.",
      "Candle 1 de alta longo; o candle 2 de queda abre com gap acima; o candle 3 de queda abre acima da abertura do candle 2 e fecha abaixo do fechamento dele, mas acima do fechamento do candle 1."
    ),
    concealing: L(
      "Two falling candles almost without wicks (body ≥ 95 %); falling candle 3 opens with a gap below and trades up into candle 2; candle 4 opens above and covers candle 3 completely.",
      "Zwei fallende Kerzen fast ohne Dochte (Körper ≥ 95 %); fallende Kerze 3 eröffnet mit Lücke darunter und handelt bis in Kerze 2; Kerze 4 eröffnet darüber und umschließt Kerze 3 ganz.",
      "Neredeyse fitilsiz iki düşen mum (gövde ≥ %95); düşen 3. mum aşağıda boşlukla açılır ve 2. mumun içine kadar yükselir; 4. mum yukarıda açılır ve 3. mumu tamamen kaplar.",
      "شمعتان هابطتان تقريبًا بلا ظلال (الجسم ≥ 95٪)؛ الشمعة 3 الهابطة تفتتح بفجوة تحتها وتصعد حتى داخل الشمعة 2؛ الشمعة 4 تفتتح فوقها وتغطي الشمعة 3 كليًا.",
      "Dos velas de bajada casi sin mechas (cuerpo ≥ 95 %); la vela 3 de bajada abre con hueco por debajo y sube hasta la vela 2; la vela 4 abre por encima y cubre la vela 3 por completo.",
      "Две падающие свечи почти без теней (тело ≥ 95 %); падающая свеча 3 открывается с разрывом ниже и заходит в свечу 2; свеча 4 открывается выше и полностью перекрывает свечу 3.",
      "Dois candles de queda quase sem pavios (corpo ≥ 95 %); o candle 3 de queda abre com gap abaixo e sobe até o candle 2; o candle 4 abre acima e cobre o candle 3 por inteiro."
    ),
    breakaway: L(
      "Long candle 1, candle 2 of the same colour with a gap, candles 3–4 continue the move; long candle 5 of the opposite colour closes inside the gap.",
      "Lange Kerze 1, Kerze 2 gleicher Farbe mit Lücke, Kerzen 3–4 setzen die Bewegung fort; lange Kerze 5 in Gegenfarbe schließt in der Lücke.",
      "Uzun 1. mum, boşluklu aynı renkte 2. mum, 3–4. mumlar hareketi sürdürür; ters renkli uzun 5. mum boşluğun içinde kapanır.",
      "شمعة 1 طويلة، الشمعة 2 من اللون نفسه بفجوة، والشمعتان 3–4 تتابعان الحركة؛ الشمعة 5 الطويلة بلون معاكس تغلق داخل الفجوة.",
      "Vela 1 larga, vela 2 del mismo color con hueco, las velas 3–4 siguen el movimiento; la vela 5, larga y de color contrario, cierra dentro del hueco.",
      "Длинная свеча 1, свеча 2 того же цвета с разрывом, свечи 3–4 продолжают движение; длинная свеча 5 противоположного цвета закрывается внутри разрыва.",
      "Candle 1 longo, candle 2 da mesma cor com gap, os candles 3–4 seguem o movimento; o candle 5, longo e de cor oposta, fecha dentro do gap."
    )
  };
  var MAP = {
    hammer: "hammer",
    hangingMan: "hammer",
    invertedHammer: "inv",
    shootingStar: "inv",
    dragonflyDoji: "dragonfly",
    gravestoneDoji: "gravestone",
    longLeggedDoji: "longLegged",
    doji: "doji",
    spinningTop: "spinningTop",
    bullMarubozu: "marubozu",
    bearMarubozu: "marubozu",
    bullBeltHold: "beltHold",
    bearBeltHold: "beltHold",
    bullEngulfing: "engulfing",
    bearEngulfing: "engulfing",
    bullHarami: "harami",
    bearHarami: "harami",
    bullHaramiCross: "haramiCross",
    bearHaramiCross: "haramiCross",
    piercingLine: "piercing",
    darkCloudCover: "piercing",
    tweezerBottom: "tweezer",
    tweezerTop: "tweezer",
    bullKicker: "kicker",
    bearKicker: "kicker",
    matchingLow: "matchingLow",
    onNeck: "onNeck",
    inNeck: "inNeck",
    bullSeparatingLines: "separating",
    bearSeparatingLines: "separating",
    morningStar: "star",
    eveningStar: "star",
    morningDojiStar: "dojiStar",
    eveningDojiStar: "dojiStar",
    bullAbandonedBaby: "abandoned",
    bearAbandonedBaby: "abandoned",
    threeWhiteSoldiers: "soldiers",
    threeBlackCrows: "soldiers",
    identicalThreeCrows: "identicalCrows",
    threeInsideUp: "threeInside",
    threeInsideDown: "threeInside",
    threeOutsideUp: "threeOutside",
    threeOutsideDown: "threeOutside",
    bullThreeLineStrike: "lineStrike",
    bearThreeLineStrike: "lineStrike",
    risingThreeMethods: "threeMethods",
    fallingThreeMethods: "threeMethods",
    matHold: "matHold",
    upsideTasukiGap: "tasuki",
    downsideTasukiGap: "tasuki",
    bearIslandReversal: "island",
    bullIslandReversal: "island",
    advanceBlock: "advanceBlock",
    deliberation: "deliberation",
    stickSandwich: "stickSandwich",
    bullTriStar: "triStar",
    bearTriStar: "triStar",
    uniqueThreeRiver: "uniqueThreeRiver",
    ladderBottom: "ladderBottom",
    homingPigeon: "homingPigeon",
    upsideGapTwoCrows: "twoCrows",
    concealingBabySwallow: "concealing",
    bullBreakaway: "breakaway",
    bearBreakaway: "breakaway"
  };
  function lang(l) {
    return LANGS.indexOf(l) >= 0 ? l : "en";
  }
  function shape(id, l) {
    var k = MAP[id];
    return k && S[k] ? S[k][lang(l)] : "";
  }
  function ctxText(ctx, l) {
    return CTX[ctx] ? CTX[ctx][lang(l)] : "";
  }
  function rule(id, l, ctx) {
    if (ctx == null && typeof LotwiseCandles !== "undefined" && LotwiseCandles.BY_ID[id]) ctx = LotwiseCandles.BY_ID[id].ctx;
    var s = shape(id, l);
    if (!s) return "";
    return [ctxText(ctx, l), s, END[lang(l)]].filter(Boolean).join(" ");
  }
  var api = { LANGS, CTX, SHAPES: S, MAP, END, shape, ctxText, rule };
  return api;
})();
if (typeof module !== "undefined") module.exports = LotwiseCandleRules;
