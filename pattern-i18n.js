/* Generated from src/ – do not edit, run npm run build */
var LotwisePatI18n = (function() {
  "use strict";
  var LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
  function L() {
    var a = arguments, o = {};
    LANGS.forEach(function(k, i) {
      o[k] = a[i];
    });
    return o;
  }
  var CHART = {
    doubleBottom: [
      L("Double bottom", "Doppelboden", "İkili dip", "القاع المزدوج", "Doble suelo", "Двойное дно", "Fundo duplo"),
      L("After a fall: two lows at about the same price, a high (neckline) between them.", "Nach einem Fall: zwei Tiefs auf etwa gleichem Preis, dazwischen ein Hoch (Nackenlinie).", "Düşüşten sonra: yaklaşık aynı fiyatta iki dip, aralarında bir tepe (boyun çizgisi).", "بعد هبوط: قاعان عند سعر متقارب وبينهما قمة (خط العنق).", "Tras una caída: dos mínimos a un precio parecido y un máximo entre ellos (línea clavicular).", "После падения: два минимума примерно на одном уровне, между ними максимум (линия шеи).", "Depois de uma queda: dois fundos em preço parecido, com um topo entre eles (linha de pescoço).")
    ],
    doubleTop: [
      L("Double top", "Doppeltop", "İkili tepe", "القمة المزدوجة", "Doble techo", "Двойная вершина", "Topo duplo"),
      L("After a rise: two highs at about the same price, a low (neckline) between them.", "Nach einem Anstieg: zwei Hochs auf etwa gleichem Preis, dazwischen ein Tief (Nackenlinie).", "Yükselişten sonra: yaklaşık aynı fiyatta iki tepe, aralarında bir dip (boyun çizgisi).", "بعد صعود: قمتان عند سعر متقارب وبينهما قاع (خط العنق).", "Tras una subida: dos máximos a un precio parecido y un mínimo entre ellos (línea clavicular).", "После роста: два максимума примерно на одном уровне, между ними минимум (линия шеи).", "Depois de uma alta: dois topos em preço parecido, com um fundo entre eles (linha de pescoço).")
    ],
    tripleBottom: [
      L("Triple bottom", "Dreifachboden", "Üçlü dip", "القاع الثلاثي", "Triple suelo", "Тройное дно", "Fundo triplo"),
      L("After a fall: three lows at about the same price; the neckline is the higher of the two highs between them.", "Nach einem Fall: drei Tiefs auf etwa gleichem Preis; Nackenlinie = das höhere der beiden Hochs dazwischen.", "Düşüşten sonra: yaklaşık aynı fiyatta üç dip; boyun çizgisi aradaki iki tepenin yükseği.", "بعد هبوط: ثلاثة قيعان عند سعر متقارب؛ خط العنق هو أعلى القمتين بينها.", "Tras una caída: tres mínimos a un precio parecido; la línea clavicular es el más alto de los dos máximos intermedios.", "После падения: три минимума примерно на одном уровне; линия шеи — более высокий из двух максимумов между ними.", "Depois de uma queda: três fundos em preço parecido; a linha de pescoço é o maior dos dois topos entre eles.")
    ],
    tripleTop: [
      L("Triple top", "Dreifachtop", "Üçlü tepe", "القمة الثلاثية", "Triple techo", "Тройная вершина", "Topo triplo"),
      L("After a rise: three highs at about the same price; the neckline is the lower of the two lows between them.", "Nach einem Anstieg: drei Hochs auf etwa gleichem Preis; Nackenlinie = das tiefere der beiden Tiefs dazwischen.", "Yükselişten sonra: yaklaşık aynı fiyatta üç tepe; boyun çizgisi aradaki iki dibin alçağı.", "بعد صعود: ثلاث قمم عند سعر متقارب؛ خط العنق هو أدنى القاعين بينها.", "Tras una subida: tres máximos a un precio parecido; la línea clavicular es el más bajo de los dos mínimos intermedios.", "После роста: три максимума примерно на одном уровне; линия шеи — более низкий из двух минимумов между ними.", "Depois de uma alta: três topos em preço parecido; a linha de pescoço é o menor dos dois fundos entre eles.")
    ],
    headShoulders: [
      L("Head and shoulders", "Kopf-Schulter-Formation", "Omuz-baş-omuz", "الرأس والكتفين", "Hombro-cabeza-hombro", "Голова и плечи", "Ombro-cabeça-ombro"),
      L("After a rise: a high, a clearly higher high (head), a lower high again; the neckline joins the two lows.", "Nach einem Anstieg: ein Hoch, ein deutlich höheres Hoch (Kopf), wieder ein tieferes Hoch; die Nackenlinie verbindet die beiden Tiefs.", "Yükselişten sonra: bir tepe, belirgin şekilde daha yüksek bir tepe (baş), sonra yine daha alçak bir tepe; boyun çizgisi iki dibi birleştirir.", "بعد صعود: قمة ثم قمة أعلى بوضوح (الرأس) ثم قمة أدنى مجددًا؛ خط العنق يصل بين القاعين.", "Tras una subida: un máximo, un máximo claramente mayor (cabeza) y otro menor; la línea clavicular une los dos mínimos.", "После роста: максимум, заметно более высокий максимум (голова), снова более низкий максимум; линия шеи соединяет два минимума.", "Depois de uma alta: um topo, um topo claramente mais alto (cabeça) e de novo um topo mais baixo; a linha de pescoço liga os dois fundos.")
    ],
    inverseHeadShoulders: [
      L("Inverse head and shoulders", "Inverse Kopf-Schulter-Formation", "Ters omuz-baş-omuz", "الرأس والكتفين المقلوب", "Hombro-cabeza-hombro invertido", "Перевёрнутые голова и плечи", "Ombro-cabeça-ombro invertido"),
      L("After a fall: a low, a clearly lower low (head), a higher low again; the neckline joins the two highs.", "Nach einem Fall: ein Tief, ein deutlich tieferes Tief (Kopf), wieder ein höheres Tief; die Nackenlinie verbindet die beiden Hochs.", "Düşüşten sonra: bir dip, belirgin şekilde daha derin bir dip (baş), sonra yine daha yüksek bir dip; boyun çizgisi iki tepeyi birleştirir.", "بعد هبوط: قاع ثم قاع أدنى بوضوح (الرأس) ثم قاع أعلى مجددًا؛ خط العنق يصل بين القمتين.", "Tras una caída: un mínimo, un mínimo claramente menor (cabeza) y otro mayor; la línea clavicular une los dos máximos.", "После падения: минимум, заметно более низкий минимум (голова), снова более высокий минимум; линия шеи соединяет два максимума.", "Depois de uma queda: um fundo, um fundo claramente mais baixo (cabeça) e de novo um fundo mais alto; a linha de pescoço liga os dois topos.")
    ],
    roundingBottom: [
      L("Rounding bottom", "Untertasse (runder Boden)", "Yuvarlak dip", "القاع المستدير", "Suelo redondeado", "Закруглённое дно", "Fundo arredondado"),
      L("After a fall: the closes form a slow, wide U; the rim on the left is the line to watch.", "Nach einem Fall: die Schlusskurse bilden ein langsames, breites U; der linke Rand ist die Linie.", "Düşüşten sonra: kapanışlar yavaş ve geniş bir U çizer; sol kenar izlenecek çizgidir.", "بعد هبوط: ترسم أسعار الإغلاق حرف U بطيئًا وعريضًا؛ الحافة اليسرى هي الخط المهم.", "Tras una caída: los cierres forman una U lenta y ancha; el borde izquierdo es la línea a vigilar.", "После падения: закрытия образуют медленную широкую U; левый край — ключевая линия.", "Depois de uma queda: os fechamentos formam um U lento e largo; a borda esquerda é a linha a observar.")
    ],
    roundingTop: [
      L("Rounding top", "Runde Spitze", "Yuvarlak tepe", "القمة المستديرة", "Techo redondeado", "Закруглённая вершина", "Topo arredondado"),
      L("After a rise: the closes form a slow, wide upside-down U.", "Nach einem Anstieg: die Schlusskurse bilden ein langsames, breites umgedrehtes U.", "Yükselişten sonra: kapanışlar yavaş ve geniş ters bir U çizer.", "بعد صعود: ترسم أسعار الإغلاق حرف U مقلوبًا بطيئًا وعريضًا.", "Tras una subida: los cierres forman una U invertida lenta y ancha.", "После роста: закрытия образуют медленную широкую перевёрнутую U.", "Depois de uma alta: os fechamentos formam um U invertido lento e largo.")
    ],
    fallingWedge: [
      L("Falling wedge", "Fallender Keil", "Düşen kama", "الوتد الهابط", "Cuña descendente", "Нисходящий клин", "Cunha descendente"),
      L("Lower highs and lower lows that come closer together: both lines fall, the upper one faster.", "Tiefere Hochs und tiefere Tiefs, die enger werden: beide Linien fallen, die obere schneller.", "Daralan daha düşük tepeler ve dipler: iki çizgi de düşer, üstteki daha hızlı.", "قمم وقيعان أدنى تقترب من بعضها: الخطان يهبطان والعلوي أسرع.", "Máximos y mínimos más bajos que se acercan: ambas líneas bajan, la superior más rápido.", "Понижающиеся максимумы и минимумы сходятся: обе линии падают, верхняя быстрее.", "Topos e fundos mais baixos que se aproximam: as duas linhas caem, a de cima mais rápido.")
    ],
    risingWedge: [
      L("Rising wedge", "Steigender Keil", "Yükselen kama", "الوتد الصاعد", "Cuña ascendente", "Восходящий клин", "Cunha ascendente"),
      L("Higher highs and higher lows that come closer together: both lines rise, the lower one faster.", "Höhere Hochs und höhere Tiefs, die enger werden: beide Linien steigen, die untere schneller.", "Daralan daha yüksek tepeler ve dipler: iki çizgi de yükselir, alttaki daha hızlı.", "قمم وقيعان أعلى تقترب من بعضها: الخطان يصعدان والسفلي أسرع.", "Máximos y mínimos más altos que se acercan: ambas líneas suben, la inferior más rápido.", "Повышающиеся максимумы и минимумы сходятся: обе линии растут, нижняя быстрее.", "Topos e fundos mais altos que se aproximam: as duas linhas sobem, a de baixo mais rápido.")
    ],
    bullFlag: [
      L("Flag (after a rise)", "Flagge (nach Anstieg)", "Bayrak (yükselişten sonra)", "العلم (بعد صعود)", "Bandera (tras subida)", "Флаг (после роста)", "Bandeira (após alta)"),
      L("A steep rise (pole), then a short, flat or slightly falling channel that gives back at most half of the pole.", "Ein steiler Anstieg (Mast), dann ein kurzer, flacher oder leicht fallender Kanal, der höchstens die Hälfte des Masts abgibt.", "Dik bir yükseliş (direk), ardından direğin en fazla yarısını geri veren kısa, düz ya da hafif düşen bir kanal.", "صعود حاد (السارية) ثم قناة قصيرة مستوية أو هابطة قليلًا لا تتراجع أكثر من نصف السارية.", "Una subida fuerte (mástil) y luego un canal corto, plano o que baja un poco, que devuelve como mucho la mitad del mástil.", "Резкий рост (флагшток), затем короткий ровный или слегка нисходящий канал, отдающий не больше половины флагштока.", "Uma alta forte (mastro) e depois um canal curto, plano ou levemente descendente, que devolve no máximo metade do mastro.")
    ],
    bearFlag: [
      L("Flag (after a fall)", "Flagge (nach Fall)", "Bayrak (düşüşten sonra)", "العلم (بعد هبوط)", "Bandera (tras caída)", "Флаг (после падения)", "Bandeira (após queda)"),
      L("A steep fall (pole), then a short, flat or slightly rising channel that gives back at most half of the pole.", "Ein steiler Fall (Mast), dann ein kurzer, flacher oder leicht steigender Kanal, der höchstens die Hälfte des Masts zurückholt.", "Dik bir düşüş (direk), ardından direğin en fazla yarısını geri alan kısa, düz ya da hafif yükselen bir kanal.", "هبوط حاد (السارية) ثم قناة قصيرة مستوية أو صاعدة قليلًا لا تستعيد أكثر من نصف السارية.", "Una caída fuerte (mástil) y luego un canal corto, plano o que sube un poco, que recupera como mucho la mitad del mástil.", "Резкое падение (флагшток), затем короткий ровный или слегка восходящий канал, отыгрывающий не больше половины.", "Uma queda forte (mastro) e depois um canal curto, plano ou levemente ascendente, que recupera no máximo metade do mastro.")
    ],
    bullPennant: [
      L("Pennant (after a rise)", "Wimpel (nach Anstieg)", "Flama (yükselişten sonra)", "الراية (بعد صعود)", "Banderín (tras subida)", "Вымпел (после роста)", "Flâmula (após alta)"),
      L("A steep rise (pole), then a small triangle: lower highs and higher lows.", "Ein steiler Anstieg (Mast), dann ein kleines Dreieck: tiefere Hochs und höhere Tiefs.", "Dik bir yükseliş (direk), ardından küçük bir üçgen: daha alçak tepeler ve daha yüksek dipler.", "صعود حاد (السارية) ثم مثلث صغير: قمم أدنى وقيعان أعلى.", "Una subida fuerte (mástil) y luego un triángulo pequeño: máximos más bajos y mínimos más altos.", "Резкий рост (флагшток), затем маленький треугольник: более низкие максимумы и более высокие минимумы.", "Uma alta forte (mastro) e depois um pequeno triângulo: topos mais baixos e fundos mais altos.")
    ],
    bearPennant: [
      L("Pennant (after a fall)", "Wimpel (nach Fall)", "Flama (düşüşten sonra)", "الراية (بعد هبوط)", "Banderín (tras caída)", "Вымпел (после падения)", "Flâmula (após queda)"),
      L("A steep fall (pole), then a small triangle: lower highs and higher lows.", "Ein steiler Fall (Mast), dann ein kleines Dreieck: tiefere Hochs und höhere Tiefs.", "Dik bir düşüş (direk), ardından küçük bir üçgen: daha alçak tepeler ve daha yüksek dipler.", "هبوط حاد (السارية) ثم مثلث صغير: قمم أدنى وقيعان أعلى.", "Una caída fuerte (mástil) y luego un triángulo pequeño: máximos más bajos y mínimos más altos.", "Резкое падение (флагшток), затем маленький треугольник: более низкие максимумы и более высокие минимумы.", "Uma queda forte (mastro) e depois um pequeno triângulo: topos mais baixos e fundos mais altos.")
    ],
    cupHandle: [
      L("Cup and handle", "Tasse mit Henkel", "Fincan kulp", "الكوب والعروة", "Taza con asa", "Чашка с ручкой", "Xícara com alça"),
      L("In a rise: a round U-shaped dip back to the old high (cup), then a small, shallow pull-back (handle).", "In einem Anstieg: eine runde U-Mulde zurück zum alten Hoch (Tasse), dann ein kleiner, flacher Rücksetzer (Henkel).", "Yükselişte: eski tepeye dönen yuvarlak U şeklinde bir çukur (fincan), sonra küçük ve sığ bir geri çekilme (kulp).", "في صعود: هبوط مستدير على شكل U يعود إلى القمة القديمة (الكوب) ثم تراجع صغير ضحل (العروة).", "En una subida: un hueco redondo en U que vuelve al máximo anterior (taza) y luego un retroceso pequeño y plano (asa).", "В росте: округлая U-образная впадина обратно к старому максимуму (чашка), затем небольшой неглубокий откат (ручка).", "Numa alta: um vale redondo em U que volta ao topo anterior (xícara) e depois um recuo pequeno e raso (alça).")
    ],
    inverseCupHandle: [
      L("Inverse cup and handle", "Umgekehrte Tasse mit Henkel", "Ters fincan kulp", "الكوب والعروة المقلوب", "Taza con asa invertida", "Перевёрнутая чашка с ручкой", "Xícara com alça invertida"),
      L("In a fall: a round upside-down U back to the old low, then a small, shallow bounce (handle).", "In einem Fall: ein rundes umgedrehtes U zurück zum alten Tief, dann eine kleine, flache Erholung (Henkel).", "Düşüşte: eski dibe dönen yuvarlak ters bir U, sonra küçük ve sığ bir tepki (kulp).", "في هبوط: حرف U مقلوب مستدير يعود إلى القاع القديم ثم ارتداد صغير ضحل (العروة).", "En una caída: una U invertida redonda que vuelve al mínimo anterior y luego un rebote pequeño y plano (asa).", "В падении: округлая перевёрнутая U обратно к старому минимуму, затем небольшой неглубокий отскок (ручка).", "Numa queda: um U invertido redondo que volta ao fundo anterior e depois um repique pequeno e raso (alça).")
    ],
    rectangle: [
      L("Rectangle (range)", "Rechteck (Range)", "Dikdörtgen (yatay bant)", "المستطيل (النطاق)", "Rectángulo (rango)", "Прямоугольник (диапазон)", "Retângulo (lateralidade)"),
      L("Highs and lows bounce between two flat lines.", "Hochs und Tiefs pendeln zwischen zwei flachen Linien.", "Tepeler ve dipler iki yatay çizgi arasında gidip gelir.", "تتأرجح القمم والقيعان بين خطين أفقيين.", "Máximos y mínimos rebotan entre dos líneas planas.", "Максимумы и минимумы ходят между двумя горизонтальными линиями.", "Topos e fundos oscilam entre duas linhas planas.")
    ],
    ascTriangle: [
      L("Ascending triangle", "Aufsteigendes Dreieck", "Yükselen üçgen", "المثلث الصاعد", "Triángulo ascendente", "Восходящий треугольник", "Triângulo ascendente"),
      L("Flat highs on top, rising lows below: the range gets narrower.", "Oben gleich hohe Hochs, unten steigende Tiefs: die Spanne wird enger.", "Üstte eşit tepeler, altta yükselen dipler: bant daralır.", "قمم متساوية في الأعلى وقيعان صاعدة في الأسفل: يضيق النطاق.", "Máximos planos arriba, mínimos crecientes abajo: el rango se estrecha.", "Сверху ровные максимумы, снизу растущие минимумы: диапазон сужается.", "Topos planos em cima, fundos subindo embaixo: a faixa fica mais estreita.")
    ],
    descTriangle: [
      L("Descending triangle", "Absteigendes Dreieck", "Alçalan üçgen", "المثلث الهابط", "Triángulo descendente", "Нисходящий треугольник", "Triângulo descendente"),
      L("Flat lows below, falling highs on top: the range gets narrower.", "Unten gleich tiefe Tiefs, oben fallende Hochs: die Spanne wird enger.", "Altta eşit dipler, üstte düşen tepeler: bant daralır.", "قيعان متساوية في الأسفل وقمم هابطة في الأعلى: يضيق النطاق.", "Mínimos planos abajo, máximos decrecientes arriba: el rango se estrecha.", "Снизу ровные минимумы, сверху падающие максимумы: диапазон сужается.", "Fundos planos embaixo, topos caindo em cima: a faixa fica mais estreita.")
    ],
    symTriangle: [
      L("Symmetrical triangle", "Symmetrisches Dreieck", "Simetrik üçgen", "المثلث المتماثل", "Triángulo simétrico", "Симметричный треугольник", "Triângulo simétrico"),
      L("Lower highs and higher lows: both lines move towards each other.", "Tiefere Hochs und höhere Tiefs: beide Linien laufen aufeinander zu.", "Daha alçak tepeler ve daha yüksek dipler: iki çizgi birbirine yaklaşır.", "قمم أدنى وقيعان أعلى: يتجه الخطان نحو بعضهما.", "Máximos más bajos y mínimos más altos: las dos líneas se acercan.", "Более низкие максимумы и более высокие минимумы: линии сходятся.", "Topos mais baixos e fundos mais altos: as duas linhas se aproximam.")
    ],
    expTriangle: [
      L("Expanding triangle (broadening)", "Expandierendes Dreieck (Broadening)", "Genişleyen üçgen", "المثلث المتسع", "Triángulo expansivo", "Расширяющийся треугольник", "Triângulo expansivo"),
      L("Higher highs and lower lows: the swings get bigger, the lines move apart.", "Höhere Hochs und tiefere Tiefs: die Schwünge werden größer, die Linien laufen auseinander.", "Daha yüksek tepeler ve daha düşük dipler: salınımlar büyür, çizgiler açılır.", "قمم أعلى وقيعان أدنى: تكبر التأرجحات ويتباعد الخطان.", "Máximos más altos y mínimos más bajos: las oscilaciones crecen y las líneas se separan.", "Более высокие максимумы и более низкие минимумы: колебания растут, линии расходятся.", "Topos mais altos e fundos mais baixos: as oscilações crescem e as linhas se afastam.")
    ]
  };
  var CANDLE = {
    hammer: L("Hammer", "Hammer", "Çekiç", "المطرقة", "Martillo", "Молот", "Martelo"),
    hangingMan: L("Hanging man", "Hängender Mann", "Asılı adam", "الرجل المشنوق", "Hombre colgado", "Повешенный", "Enforcado"),
    invertedHammer: L("Inverted hammer", "Umgekehrter Hammer", "Ters çekiç", "المطرقة المقلوبة", "Martillo invertido", "Перевёрнутый молот", "Martelo invertido"),
    shootingStar: L("Shooting star", "Sternschnuppe", "Kayan yıldız", "الشهاب", "Estrella fugaz", "Падающая звезда", "Estrela cadente"),
    dragonflyDoji: L("Dragonfly doji", "Libellen-Doji", "Yusufçuk doji", "دوجي اليعسوب", "Doji libélula", "Доджи-стрекоза", "Doji libélula"),
    gravestoneDoji: L("Gravestone doji", "Grabstein-Doji", "Mezar taşı doji", "دوجي شاهد القبر", "Doji lápida", "Доджи-надгробие", "Doji lápide"),
    longLeggedDoji: L("Long-legged doji", "Langbeiniger Doji", "Uzun bacaklı doji", "دوجي طويل الأرجل", "Doji de patas largas", "Длинноногий доджи", "Doji pernalta"),
    doji: L("Doji", "Doji", "Doji", "دوجي", "Doji", "Доджи", "Doji"),
    spinningTop: L("Spinning top", "Kreisel (Spinning Top)", "Topaç", "الخذروف", "Peonza", "Волчок", "Pião"),
    bullMarubozu: L("Marubozu (up)", "Marubozu (aufwärts)", "Yükseliş marubozu", "ماروبوزو صاعد", "Marubozu (al alza)", "Марубозу (вверх)", "Marubozu de alta"),
    bearMarubozu: L("Marubozu (down)", "Marubozu (abwärts)", "Düşüş marubozu", "ماروبوزو هابط", "Marubozu (a la baja)", "Марубозу (вниз)", "Marubozu de baixa"),
    bullBeltHold: L("Belt hold (up)", "Belt Hold (aufwärts)", "Yükseliş kemer tutuşu", "حزام الإمساك الصاعد", "Cinturón (al alza)", "Захват за пояс (вверх)", "Cinturão de alta"),
    bearBeltHold: L("Belt hold (down)", "Belt Hold (abwärts)", "Düşüş kemer tutuşu", "حزام الإمساك الهابط", "Cinturón (a la baja)", "Захват за пояс (вниз)", "Cinturão de baixa"),
    bullEngulfing: L("Engulfing (up)", "Engulfing (aufwärts)", "Yükseliş yutan", "الابتلاع الصاعد", "Envolvente (al alza)", "Поглощение (вверх)", "Engolfo de alta"),
    bearEngulfing: L("Engulfing (down)", "Engulfing (abwärts)", "Düşüş yutan", "الابتلاع الهابط", "Envolvente (a la baja)", "Поглощение (вниз)", "Engolfo de baixa"),
    bullHarami: L("Harami (up)", "Harami (aufwärts)", "Yükseliş harami", "هارامي صاعد", "Harami (al alza)", "Харами (вверх)", "Harami de alta"),
    bearHarami: L("Harami (down)", "Harami (abwärts)", "Düşüş harami", "هارامي هابط", "Harami (a la baja)", "Харами (вниз)", "Harami de baixa"),
    bullHaramiCross: L("Harami cross (up)", "Harami-Kreuz (aufwärts)", "Yükseliş harami haçı", "صليب هارامي صاعد", "Cruz harami (al alza)", "Крест харами (вверх)", "Harami cruz de alta"),
    bearHaramiCross: L("Harami cross (down)", "Harami-Kreuz (abwärts)", "Düşüş harami haçı", "صليب هارامي هابط", "Cruz harami (a la baja)", "Крест харами (вниз)", "Harami cruz de baixa"),
    piercingLine: L("Piercing line", "Durchdringungslinie", "Delen çizgi", "الخط الثاقب", "Línea penetrante", "Просвет в облаках", "Linha perfurante"),
    darkCloudCover: L("Dark cloud cover", "Dunkle Wolkendecke", "Kara bulut örtüsü", "الغطاء السحابي الداكن", "Cubierta de nube oscura", "Завеса из тёмных облаков", "Nuvem negra"),
    tweezerBottom: L("Tweezer bottom", "Pinzettenboden", "Cımbız dip", "قاع الملقط", "Pinzas de suelo", "Пинцет-дно", "Pinça de fundo"),
    tweezerTop: L("Tweezer top", "Pinzettentop", "Cımbız tepe", "قمة الملقط", "Pinzas de techo", "Пинцет-вершина", "Pinça de topo"),
    bullKicker: L("Kicker (up)", "Kicker (aufwärts)", "Yükseliş tekmesi", "الركلة الصاعدة", "Kicker (al alza)", "Кикер (вверх)", "Kicker de alta"),
    bearKicker: L("Kicker (down)", "Kicker (abwärts)", "Düşüş tekmesi", "الركلة الهابطة", "Kicker (a la baja)", "Кикер (вниз)", "Kicker de baixa"),
    matchingLow: L("Matching low", "Gleiches Tief (Matching Low)", "Eşleşen dip", "القاع المتطابق", "Mínimo coincidente", "Совпадающий минимум", "Fundo coincidente"),
    onNeck: L("On-neck", "On-Neck", "Boyunda", "على العنق", "En el cuello", "У линии шеи", "No pescoço"),
    inNeck: L("In-neck", "In-Neck", "Boyun içinde", "داخل العنق", "Dentro del cuello", "В линии шеи", "Dentro do pescoço"),
    bullSeparatingLines: L("Separating lines (up)", "Trennlinien (aufwärts)", "Yükseliş ayrılan çizgiler", "الخطوط المنفصلة الصاعدة", "Líneas separadas (al alza)", "Разделяющиеся линии (вверх)", "Linhas separadas de alta"),
    bearSeparatingLines: L("Separating lines (down)", "Trennlinien (abwärts)", "Düşüş ayrılan çizgiler", "الخطوط المنفصلة الهابطة", "Líneas separadas (a la baja)", "Разделяющиеся линии (вниз)", "Linhas separadas de baixa"),
    morningStar: L("Morning star", "Morgenstern", "Sabah yıldızı", "نجمة الصباح", "Estrella de la mañana", "Утренняя звезда", "Estrela da manhã"),
    eveningStar: L("Evening star", "Abendstern", "Akşam yıldızı", "نجمة المساء", "Estrella de la tarde", "Вечерняя звезда", "Estrela da tarde"),
    morningDojiStar: L("Morning doji star", "Morgen-Doji-Stern", "Sabah doji yıldızı", "نجمة الصباح الدوجي", "Estrella doji de la mañana", "Утренняя звезда доджи", "Estrela doji da manhã"),
    eveningDojiStar: L("Evening doji star", "Abend-Doji-Stern", "Akşam doji yıldızı", "نجمة المساء الدوجي", "Estrella doji de la tarde", "Вечерняя звезда доджи", "Estrela doji da tarde"),
    bullAbandonedBaby: L("Abandoned baby (up)", "Verlassenes Baby (aufwärts)", "Yükseliş terk edilmiş bebek", "الطفل المهجور الصاعد", "Bebé abandonado (al alza)", "Брошенный младенец (вверх)", "Bebê abandonado de alta"),
    bearAbandonedBaby: L("Abandoned baby (down)", "Verlassenes Baby (abwärts)", "Düşüş terk edilmiş bebek", "الطفل المهجور الهابط", "Bebé abandonado (a la baja)", "Брошенный младенец (вниз)", "Bebê abandonado de baixa"),
    threeWhiteSoldiers: L("Three white soldiers", "Drei weiße Soldaten", "Üç beyaz asker", "الجنود الثلاثة البيض", "Tres soldados blancos", "Три белых солдата", "Três soldados brancos"),
    threeBlackCrows: L("Three black crows", "Drei schwarze Krähen", "Üç kara karga", "الغربان الثلاثة السود", "Tres cuervos negros", "Три чёрные вороны", "Três corvos negros"),
    identicalThreeCrows: L("Identical three crows", "Identische drei Krähen", "Özdeş üç karga", "الغربان الثلاثة المتطابقة", "Tres cuervos idénticos", "Три одинаковые вороны", "Três corvos idênticos"),
    threeInsideUp: L("Three inside up", "Three Inside Up", "İçeride üç yukarı", "الثلاثة الداخلية الصاعدة", "Tres interiores (al alza)", "Три внутри вверх", "Três de dentro para cima"),
    threeInsideDown: L("Three inside down", "Three Inside Down", "İçeride üç aşağı", "الثلاثة الداخلية الهابطة", "Tres interiores (a la baja)", "Три внутри вниз", "Três de dentro para baixo"),
    threeOutsideUp: L("Three outside up", "Three Outside Up", "Dışarıda üç yukarı", "الثلاثة الخارجية الصاعدة", "Tres exteriores (al alza)", "Три снаружи вверх", "Três de fora para cima"),
    threeOutsideDown: L("Three outside down", "Three Outside Down", "Dışarıda üç aşağı", "الثلاثة الخارجية الهابطة", "Tres exteriores (a la baja)", "Три снаружи вниз", "Três de fora para baixo"),
    bullThreeLineStrike: L("Three-line strike (up)", "Three-Line-Strike (aufwärts)", "Yükseliş üç çizgi vuruşu", "ضربة الخطوط الثلاثة الصاعدة", "Golpe de tres líneas (al alza)", "Удар трёх линий (вверх)", "Golpe de três linhas de alta"),
    bearThreeLineStrike: L("Three-line strike (down)", "Three-Line-Strike (abwärts)", "Düşüş üç çizgi vuruşu", "ضربة الخطوط الثلاثة الهابطة", "Golpe de tres líneas (a la baja)", "Удар трёх линий (вниз)", "Golpe de três linhas de baixa"),
    risingThreeMethods: L("Rising three methods", "Steigende drei Methoden", "Yükselen üç yöntem", "الطرق الثلاث الصاعدة", "Tres métodos (al alza)", "Три метода роста", "Três métodos de alta"),
    fallingThreeMethods: L("Falling three methods", "Fallende drei Methoden", "Düşen üç yöntem", "الطرق الثلاث الهابطة", "Tres métodos (a la baja)", "Три метода падения", "Três métodos de baixa"),
    matHold: L("Mat hold", "Mat Hold", "Mat tutuş", "الحصيرة", "Mat hold", "Удержание на мате", "Mat hold"),
    upsideTasukiGap: L("Upside Tasuki gap", "Upside-Tasuki-Lücke", "Yukarı Tasuki boşluğu", "فجوة تاسوكي الصاعدة", "Hueco Tasuki (al alza)", "Восходящий разрыв тасуки", "Gap Tasuki de alta"),
    downsideTasukiGap: L("Downside Tasuki gap", "Downside-Tasuki-Lücke", "Aşağı Tasuki boşluğu", "فجوة تاسوكي الهابطة", "Hueco Tasuki (a la baja)", "Нисходящий разрыв тасуки", "Gap Tasuki de baixa"),
    bearIslandReversal: L("Island reversal (top)", "Inselumkehr (oben)", "Ada dönüşü (tepe)", "انعكاس الجزيرة (قمة)", "Isla de giro (techo)", "Разворот «остров» (вершина)", "Ilha de reversão (topo)"),
    bullIslandReversal: L("Island reversal (bottom)", "Inselumkehr (unten)", "Ada dönüşü (dip)", "انعكاس الجزيرة (قاع)", "Isla de giro (suelo)", "Разворот «остров» (дно)", "Ilha de reversão (fundo)"),
    advanceBlock: L("Advance block", "Advance Block", "İlerleme bloğu", "كتلة التقدم", "Bloque de avance", "Блок наступления", "Bloco de avanço"),
    deliberation: L("Deliberation", "Deliberation (Zögern)", "Tereddüt", "التردد", "Deliberación", "Раздумье", "Deliberação"),
    stickSandwich: L("Stick sandwich", "Stick Sandwich", "Çubuk sandviç", "الساندويتش", "Sándwich", "Сэндвич", "Sanduíche"),
    bullTriStar: L("Tri-star (up)", "Tri-Star (aufwärts)", "Yükseliş üçlü yıldız", "النجمة الثلاثية الصاعدة", "Tri-estrella (al alza)", "Тройная звезда (вверх)", "Tri-estrela de alta"),
    bearTriStar: L("Tri-star (down)", "Tri-Star (abwärts)", "Düşüş üçlü yıldız", "النجمة الثلاثية الهابطة", "Tri-estrella (a la baja)", "Тройная звезда (вниз)", "Tri-estrela de baixa"),
    uniqueThreeRiver: L("Unique three river", "Unique Three River", "Eşsiz üç nehir", "الأنهار الثلاثة الفريدة", "Tres ríos únicos", "Уникальные три реки", "Três rios únicos"),
    ladderBottom: L("Ladder bottom", "Leiterboden", "Merdiven dip", "قاع السلّم", "Suelo en escalera", "Лестничное дно", "Fundo em escada"),
    homingPigeon: L("Homing pigeon", "Brieftaube", "Posta güvercini", "الحمامة الزاجلة", "Paloma mensajera", "Почтовый голубь", "Pombo-correio"),
    upsideGapTwoCrows: L("Upside-gap two crows", "Zwei Krähen über der Lücke", "Yukarı boşluklu iki karga", "الغرابان فوق الفجوة", "Dos cuervos con hueco (al alza)", "Две вороны над разрывом", "Dois corvos com gap de alta"),
    concealingBabySwallow: L("Concealing baby swallow", "Verdeckte Baby-Schwalbe", "Gizlenen yavru kırlangıç", "ابتلاع السنونو الصغير", "Golondrina oculta", "Скрытая ласточка", "Andorinha escondida"),
    bullBreakaway: L("Breakaway (up)", "Breakaway (aufwärts)", "Yükseliş kopuşu", "الانفصال الصاعد", "Ruptura (al alza)", "Отрыв (вверх)", "Rompimento de alta"),
    bearBreakaway: L("Breakaway (down)", "Breakaway (abwärts)", "Düşüş kopuşu", "الانفصال الهابط", "Ruptura (a la baja)", "Отрыв (вниз)", "Rompimento de baixa")
  };
  function lang(l) {
    l = String(l || "en").slice(0, 2);
    return LANGS.indexOf(l) >= 0 ? l : "en";
  }
  function chartName(id, l) {
    var e = CHART[id];
    return e ? e[0][lang(l)] : id;
  }
  function chartRule(id, l) {
    var e = CHART[id];
    return e ? e[1][lang(l)] : "";
  }
  function candleName(id, l) {
    var e = CANDLE[id];
    return e ? e[lang(l)] : id;
  }
  function candleRule(id, l) {
    return typeof LotwiseCandleRules !== "undefined" ? LotwiseCandleRules.rule(id, lang(l)) : "";
  }
  var api = { LANGS, CHART, CANDLE, chartName, chartRule, candleName, candleRule, lang };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  return api;
})();
