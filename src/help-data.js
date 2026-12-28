/**
 * Offline help knowledge base (EN/DE/TR/AR/ES/RU/PT). No network, no AI.
 * Each entry: id, q/a per language, keywords, link href+label, related ids.
 */
var LOTWISE_HELP_DATA = [
  {
    "id": "position-size",
    "q": {
      "en": "How do I calculate position size?",
      "de": "Wie berechne ich die Positionsgröße?",
      "tr": "Pozisyon büyüklüğünü nasıl hesaplarım?",
      "ar": "كيف أحسب حجم المركز؟",
      "es": "¿Cómo calculo el tamaño de la posición?",
      "ru": "Как рассчитать размер позиции?",
      "pt": "Como calcular o tamanho da posição?"
    },
    "a": {
      "en": "Pick how much of your account you may lose if the stop hits (e.g. 1%). Enter entry and stop-loss. Lotwise sizes the position so that loss at the stop matches that risk. Leverage only changes margin, not that risk.",
      "de": "Lege fest, wie viel vom Konto du verlieren darfst, wenn der Stop greift (z. B. 1 %). Trage Entry und Stop-Loss ein. Lotwise berechnet die Positionsgröße so, dass der Verlust am Stop diesem Risiko entspricht. Der Hebel ändert nur die Margin, nicht dieses Risiko.",
      "tr": "Stop çalışırsa hesabın ne kadarını kaybedebileceğinizi seçin (örn. %1). Giriş ve stop-loss girin. Lotwise, stoptaki zarar bu riske eşit olacak şekilde pozisyon büyüklüğünü hesaplar. Kaldıraç yalnızca teminatı değiştirir, bu riski değil.",
      "ar": "حدد كم من حسابك يمكن أن تخسره إذا اشتغل الـ Stop-Loss (مثلاً 1%). أدخل سعر الدخول وStop-Loss. يحسب Lotwise الحجم بحيث يطابق الخسارة عند الستوب هذا المخاطرة. الرافعة المالية تغيّر الهامش فقط، لا هذا المخاطرة.",
      "es": "Elige cuánto de tu cuenta puedes perder si se activa el stop (p. ej. 1%). Ingresa entrada y Stop-Loss. Lotwise dimensiona la posición para que la pérdida en el stop coincida con ese riesgo. El apalancamiento solo cambia el margen, no ese riesgo.",
      "ru": "Выберите, сколько счёта можно потерять при срабатывании стоп-лосса (например 1%). Введите вход и стоп-лосс. Lotwise подберёт размер так, чтобы убыток на стопе совпал с риском. Кредитное плечо меняет только маржу, не этот риск.",
      "pt": "Defina quanto da conta você pode perder se o Stop-Loss acionar (ex.: 1%). Informe entrada e Stop-Loss. O Lotwise dimensiona a posição para a perda no stop bater com esse risco. A alavancagem só altera a margem, não esse risco."
    },
    "keywords": {
      "en": [
        "position",
        "size",
        "risk",
        "calculate",
        "qty",
        "how much"
      ],
      "de": [
        "positionsgröße",
        "größe",
        "risiko",
        "berechnen",
        "menge",
        "rechnen"
      ],
      "tr": [
        "pozisyon",
        "büyüklük",
        "risk",
        "hesapla",
        "miktar"
      ],
      "ar": [
        "كيف",
        "أحسب",
        "حجم",
        "المركز"
      ],
      "es": [
        "cómo",
        "calculo",
        "el",
        "tamaño",
        "de",
        "la",
        "posición"
      ],
      "ru": [
        "как",
        "рассчитать",
        "размер",
        "позиции"
      ],
      "pt": [
        "como",
        "calcular",
        "tamanho",
        "da",
        "posição"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Open calculator",
        "de": "Rechner öffnen",
        "tr": "Hesaplayıcıyı aç",
        "ar": "Open calculator",
        "es": "Open calculator",
        "ru": "Open calculator",
        "pt": "Open calculator"
      }
    },
    "related": [
      "risk-percent",
      "stop-placement",
      "leverage-vs-risk"
    ]
  },
  {
    "id": "liquidation",
    "q": {
      "en": "What is liquidation?",
      "de": "Was ist Liquidation?",
      "tr": "Likidasyon nedir?",
      "ar": "ما هي التصفية؟",
      "es": "¿Qué es la liquidación?",
      "ru": "Что такое ликвидация?",
      "pt": "O que é liquidação?"
    },
    "a": {
      "en": "On futures, liquidation is when the exchange closes your position because margin is nearly gone. On isolated margin it is roughly Long ≈ Entry × (1 − 1/leverage + maintenance) and Short ≈ Entry × (1 + 1/leverage − maintenance). Treat Lotwise’s number as an estimate – each venue differs. Put your stop clearly before liquidation. Example (lesson 6): Long 50,000 · 10× · 0.5% maintenance → liq ≈ 45,250.",
      "de": "Bei Futures schließt die Börse deine Position, wenn die Margin fast aufgebraucht ist. Bei isolierter Margin gilt grob Long ≈ Entry × (1 − 1/Hebel + Wartungsmargin) und Short ≈ Entry × (1 + 1/Hebel − Wartungsmargin). Die Lotwise-Zahl ist eine Schätzung – Börsen rechnen unterschiedlich. Stop deutlich vor der Liquidation setzen. Beispiel (Lektion 6): Long 50.000 · 10× · 0,5 % Wartung → Liq ≈ 45.250.",
      "tr": "Vadeli işlemlerde teminat neredeyse bitince borsa pozisyonu kapatır. İzole teminatta kabaca Long ≈ Giriş × (1 − 1/kaldıraç + bakım) ve Short ≈ Giriş × (1 + 1/kaldıraç − bakım). Lotwise değeri tahmindir – borsalar farklı hesaplar. Stop’u likidasyondan önce koyun. Örnek (ders 6): Long 50.000 · 10× · %0,5 bakım → tasfiye ≈ 45.250.",
      "ar": "في العقود الآجلة، التصفية عندما تغلق المنصة مركزك لأن الهامش على وشك النفاد. في الهامش المعزول تقريبًا: Long ≈ الدخول × (1 − 1/الرافعة + الصيانة) وShort ≈ الدخول × (1 + 1/الرافعة − الصيانة). رقم Lotwise تقديري — كل منصة تختلف. ضع Stop-Loss بوضوح قبل التصفية. مثال (الدرس 6): Long 50,000 · 10× · صيانة 0.5% → تصفية ≈ 45,250.",
      "es": "En futuros, la liquidación es cuando el exchange cierra tu posición porque el margen casi se agotó. En margen aislado, aprox.: Long ≈ Entrada × (1 − 1/apalancamiento + mantenimiento) y Short ≈ Entrada × (1 + 1/apalancamiento − mantenimiento). El número de Lotwise es una estimación; cada venue difiere. Coloca el Stop-Loss claramente antes de la liquidación. Ejemplo (lección 6): Long 50.000 · 10× · 0,5% mant. → liq ≈ 45.250.",
      "ru": "На фьючерсах ликвидация — когда биржа закрывает позицию из‑за нехватки маржи. На изолированной марже грубо: Long ≈ Вход × (1 − 1/плечо + maintenance) и Short ≈ Вход × (1 + 1/плечо − maintenance). Число Lotwise — оценка; биржи считают по‑разному. Ставьте стоп-лосс заметно раньше ликвидации. Пример (урок 6): Long 50 000 · 10× · 0,5% → ликв. ≈ 45 250.",
      "pt": "Em futuros, liquidação é quando a exchange fecha sua posição porque a margem quase acabou. Em margem isolada, aprox.: Long ≈ Entrada × (1 − 1/alavancagem + manutenção) e Short ≈ Entrada × (1 + 1/alavancagem − manutenção). O valor do Lotwise é estimativa — cada venue difere. Coloque o Stop-Loss bem antes da liquidação. Exemplo (lição 6): Long 50.000 · 10× · 0,5% manut. → liq ≈ 45.250."
    },
    "keywords": {
      "en": [
        "liquidation",
        "liq",
        "margin call",
        "wiped",
        "leverage"
      ],
      "de": [
        "liquidation",
        "liquidierung",
        "liq",
        "hebel",
        "margin"
      ],
      "tr": [
        "likidasyon",
        "likidite",
        "teminat",
        "kaldıraç"
      ],
      "ar": [
        "ما",
        "هي",
        "التصفية"
      ],
      "es": [
        "qué",
        "es",
        "la",
        "liquidación"
      ],
      "ru": [
        "что",
        "такое",
        "ликвидация"
      ],
      "pt": [
        "que",
        "liquidação"
      ]
    },
    "link": {
      "path": "/calculator/#lesson6",
      "label": {
        "en": "Lesson 6 · Leverage & liquidation",
        "de": "Lektion 6 · Hebel & Liquidation",
        "tr": "Ders 6 · Kaldıraç ve likidasyon",
        "ar": "Lesson 6 · Leverage & liquidation",
        "es": "Lesson 6 · Leverage & liquidation",
        "ru": "Lesson 6 · Leverage & liquidation",
        "pt": "Lesson 6 · Leverage & liquidation"
      }
    },
    "related": [
      "leverage-vs-risk",
      "stop-before-liq",
      "isolated-margin"
    ]
  },
  {
    "id": "replay-practice",
    "q": {
      "en": "How do I practice with Replay?",
      "de": "Wie übe ich mit Replay?",
      "tr": "Replay ile nasıl pratik yaparım?",
      "ar": "كيف أتدرّب بـ Replay؟",
      "es": "¿Cómo practico con Replay?",
      "ru": "Как тренироваться с Replay?",
      "pt": "Como praticar com Replay?"
    },
    "a": {
      "en": "On Practice, switch to Replay, pick a past start time and Load. Step candle by candle. Set stop and target before you enter. Review after at least ~20 trades with fixed risk – not after one lucky win.",
      "de": "Unter Üben auf Replay stellen, Startzeit wählen und Laden. Kerze für Kerze steppen. Stop und Ziel vor dem Einstieg setzen. Erst nach mindestens ~20 Trades mit festem Risiko auswerten – nicht nach einem Glückstreffer.",
      "tr": "Pratik’te Replay’e geçin, geçmiş bir başlangıç seçip Yükle’ye basın. Mum mum ilerleyin. Girişten önce stop ve hedef koyun. En az ~20 sabit riskli işlemden sonra değerlendirin – tek şanslı kazançtan sonra değil.",
      "ar": "في التدريب، فعّل Replay، اختر وقت بداية في الماضي واضغط تحميل. تقدّم شمعة بشمعة. ضع Stop-Loss والهدف قبل الدخول. راجع بعد ~20 صفقة على الأقل بمخاطرة ثابتة — لا بعد ربح محظوظ واحد.",
      "es": "En Práctica, activa Replay, elige una hora de inicio pasada y Cargar. Avanza vela a vela. Define stop y objetivo antes de entrar. Revisa tras al menos ~20 trades con riesgo fijo, no tras una sola ganancia suerte.",
      "ru": "В Практике включите Replay, выберите прошлое время старта и Загрузить. Шагайте свеча за свечой. Стоп и цель — до входа. Разбор после минимум ~20 сделок с фиксированным риском, не после одной удачной.",
      "pt": "Em Prática, use Replay, escolha um início no passado e Carregar. Avance vela a vela. Defina Stop-Loss e alvo antes de entrar. Revise após pelo menos ~20 trades com risco fixo — não após um ganho sortudo."
    },
    "keywords": {
      "en": [
        "replay",
        "practice",
        "history",
        "candles",
        "step",
        "backtest"
      ],
      "de": [
        "replay",
        "üben",
        "übung",
        "kerzen",
        "steppen",
        "vergangen"
      ],
      "tr": [
        "replay",
        "pratik",
        "geçmiş",
        "mum",
        "adım"
      ],
      "ar": [
        "كيف",
        "أتدر",
        "بـ",
        "replay"
      ],
      "es": [
        "cómo",
        "practico",
        "con",
        "replay"
      ],
      "ru": [
        "как",
        "тренироваться",
        "replay"
      ],
      "pt": [
        "como",
        "praticar",
        "com",
        "replay"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Open Practice / Replay",
        "de": "Üben / Replay öffnen",
        "tr": "Pratik / Replay’i aç",
        "ar": "Open Practice / Replay",
        "es": "Open Practice / Replay",
        "ru": "Open Practice / Replay",
        "pt": "Open Practice / Replay"
      }
    },
    "related": [
      "paper-vs-real",
      "journal-why",
      "risk-first"
    ]
  },
  {
    "id": "paper-vs-real",
    "q": {
      "en": "Is this real money?",
      "de": "Ist das echtes Geld?",
      "tr": "Bu gerçek para mı?",
      "ar": "هل هذا مال حقيقي؟",
      "es": "¿Es dinero real?",
      "ru": "Это реальные деньги?",
      "pt": "Isso é dinheiro real?"
    },
    "a": {
      "en": "No. Lotwise is a calculator and paper-trading simulator. It never places real orders, never connects to your exchange wallet, and never moves real funds.",
      "de": "Nein. Lotwise ist ein Rechner und Paper-Trading-Simulator. Es platziert keine echten Orders, verbindet sich nicht mit deinem Börsen-Wallet und bewegt kein echtes Geld.",
      "tr": "Hayır. Lotwise bir hesaplayıcı ve paper-trading simülatörüdür. Gerçek emir göndermez, borsa cüzdanınıza bağlanmaz ve gerçek para hareket ettirmez.",
      "ar": "لا. Lotwise حاسبة ومحاكي Paper trading. لا يرسل أوامر حقيقية، ولا يتصل بمحفظتك على المنصة، ولا يحرّك أموالًا حقيقية.",
      "es": "No. Lotwise es una calculadora y simulador de Paper trading. No coloca órdenes reales, no se conecta a tu wallet del exchange ni mueve fondos reales.",
      "ru": "Нет. Lotwise — калькулятор и симулятор бумажной торговли. Не выставляет реальные ордера, не подключается к кошельку биржи и не двигает настоящие средства.",
      "pt": "Não. O Lotwise é calculadora e simulador de Paper trading. Não envia ordens reais, não conecta à carteira da exchange nem move fundos reais."
    },
    "keywords": {
      "en": [
        "real money",
        "real orders",
        "demo",
        "paper",
        "virtual",
        "fake",
        "live trading"
      ],
      "de": [
        "echtes geld",
        "echte orders",
        "demo",
        "paper",
        "virtuell",
        "spielgeld"
      ],
      "tr": [
        "gerçek para",
        "gerçek emir",
        "demo",
        "paper",
        "sanal",
        "canlı işlem"
      ],
      "ar": [
        "هل",
        "هذا",
        "مال",
        "حقيقي"
      ],
      "es": [
        "es",
        "dinero",
        "real"
      ],
      "ru": [
        "это",
        "реальные",
        "деньги"
      ],
      "pt": [
        "isso",
        "dinheiro",
        "real"
      ]
    },
    "link": {
      "path": "/datenschutz/",
      "label": {
        "en": "Privacy · what we store",
        "de": "Datenschutz · was gespeichert wird",
        "tr": "Gizlilik · ne saklanır",
        "ar": "Privacy · what we store",
        "es": "Privacy · what we store",
        "ru": "Privacy · what we store",
        "pt": "Privacy · what we store"
      }
    },
    "related": [
      "what-is-lotwise",
      "privacy-local",
      "no-signals"
    ]
  },
  {
    "id": "risk-first",
    "q": {
      "en": "Why risk first, size second?",
      "de": "Warum zuerst Risiko, dann Größe?",
      "tr": "Neden önce risk, sonra büyüklük?",
      "ar": "لماذا المخاطرة أولًا ثم الحجم؟",
      "es": "¿Por qué primero el riesgo y luego el tamaño?",
      "ru": "Почему сначала риск, потом размер?",
      "pt": "Por que risco primeiro e tamanho depois?"
    },
    "a": {
      "en": "Decide the USDT (or %) you can lose on one trade, then let stop distance set size. That keeps risk stable when stops are wide or tight. See lesson 1.",
      "de": "Lege zuerst fest, wie viele USDT (oder %) ein Trade kosten darf – dann bestimmt der Stop-Abstand die Größe. So bleibt das Risiko stabil, egal ob der Stop eng oder weit ist. Siehe Lektion 1.",
      "tr": "Önce bir işlemde kaybedebileceğiniz USDT (veya %) kararını verin; stop mesafesi büyüklüğü belirlesin. Stop dar veya geniş olsa da risk sabit kalır. Ders 1’e bakın.",
      "ar": "قرر أولًا كم USDT (أو %) تتحمل خسارته في صفقة واحدة، ثم يحدد بعد الستوب الحجم. هكذا يبقى المخاطرة ثابتًا سواء كان الستوب ضيقًا أو واسعًا. انظر الدرس 1.",
      "es": "Decide primero cuántos USDT (o %) puedes perder en un trade; la distancia al stop define el tamaño. Así el riesgo se mantiene estable con stops amplios o ajustados. Ver lección 1.",
      "ru": "Сначала решите, сколько USDT (или %) можно потерять в одной сделке — расстояние до стопа задаёт размер. Риск остаётся стабильным при узком или широком стопе. См. урок 1.",
      "pt": "Decida primeiro quantos USDT (ou %) pode perder em um trade; a distância do stop define o tamanho. Assim o risco fica estável com stops apertados ou largos. Ver lição 1."
    },
    "keywords": {
      "en": [
        "risk first",
        "lesson 1",
        "budget",
        "per trade"
      ],
      "de": [
        "risiko zuerst",
        "lektion 1",
        "budget",
        "pro trade"
      ],
      "tr": [
        "önce risk",
        "ders 1",
        "bütçe"
      ],
      "ar": [
        "لماذا",
        "المخاطرة",
        "أول",
        "ثم",
        "الحجم"
      ],
      "es": [
        "por",
        "qué",
        "primero",
        "el",
        "riesgo",
        "luego",
        "el",
        "tamaño"
      ],
      "ru": [
        "почему",
        "сначала",
        "риск",
        "потом",
        "размер"
      ],
      "pt": [
        "por",
        "que",
        "risco",
        "primeiro",
        "tamanho",
        "depois"
      ]
    },
    "link": {
      "path": "/calculator/#lesson1",
      "label": {
        "en": "Lesson 1",
        "de": "Lektion 1",
        "tr": "Ders 1",
        "ar": "Lesson 1",
        "es": "Lesson 1",
        "ru": "Lesson 1",
        "pt": "Lesson 1"
      }
    },
    "related": [
      "position-size",
      "risk-percent",
      "drawdown"
    ]
  },
  {
    "id": "stop-placement",
    "q": {
      "en": "Where should I place the stop-loss?",
      "de": "Wohin gehört der Stop-Loss?",
      "tr": "Stop-loss nereye konur?",
      "ar": "أين أضع Stop-Loss؟",
      "es": "¿Dónde colocar el Stop-Loss?",
      "ru": "Куда ставить стоп-лосс?",
      "pt": "Onde colocar o Stop-Loss?"
    },
    "a": {
      "en": "At the price that proves your idea wrong – not where the loss “feels” small. Then size to that stop. Long: stop below entry. Short: stop above. Lesson 2.",
      "de": "Dorthin, wo deine Idee widerlegt ist – nicht dorthin, wo der Verlust „klein wirkt“. Danach die Größe anpassen. Long: Stop unter Entry. Short: darüber. Lektion 2.",
      "tr": "Fikrinizi çürüten fiyata – kayıp “küçük gelsin” diye değil. Sonra büyüklüğü buna göre ayarlayın. Long: stop girişin altında. Short: üstünde. Ders 2.",
      "ar": "عند السعر الذي ينفي فكرتك — لا حيث يبدو الخسارة «صغيرًا». ثم اضبط الحجم لهذا الستوب. Long: ستوب تحت الدخول. Short: فوقه. الدرس 2.",
      "es": "En el precio que invalida tu idea, no donde la pérdida «se sienta» pequeña. Luego ajusta el tamaño a ese stop. Long: stop debajo de la entrada. Short: arriba. Lección 2.",
      "ru": "На цену, где идея опровергнута — не туда, где убыток «кажется» малым. Затем размер под этот стоп. Long: стоп ниже входа. Short: выше. Урок 2.",
      "pt": "No preço que invalida sua ideia — não onde a perda «parece» pequena. Depois ajuste o tamanho a esse stop. Long: stop abaixo da entrada. Short: acima. Lição 2."
    },
    "keywords": {
      "en": [
        "stop",
        "stop-loss",
        "sl",
        "placement",
        "invalidation"
      ],
      "de": [
        "stop",
        "stop-loss",
        "sl",
        "platzierung",
        "ungültig"
      ],
      "tr": [
        "stop",
        "stop-loss",
        "sl",
        "geçersiz"
      ],
      "ar": [
        "أين",
        "أضع",
        "stop-loss"
      ],
      "es": [
        "dónde",
        "colocar",
        "el",
        "stop-loss"
      ],
      "ru": [
        "куда",
        "ставить",
        "стоп-лосс"
      ],
      "pt": [
        "onde",
        "colocar",
        "stop-loss"
      ]
    },
    "link": {
      "path": "/calculator/#lesson2",
      "label": {
        "en": "Lesson 2",
        "de": "Lektion 2",
        "tr": "Ders 2",
        "ar": "Lesson 2",
        "es": "Lesson 2",
        "ru": "Lesson 2",
        "pt": "Lesson 2"
      }
    },
    "related": [
      "position-size",
      "long-short",
      "stop-before-liq"
    ]
  },
  {
    "id": "risk-reward",
    "q": {
      "en": "What is risk/reward (R:R)?",
      "de": "Was ist Risk/Reward (CRV / R:R)?",
      "tr": "Risk/ödül (R:R) nedir?",
      "ar": "ما هو المخاطرة/العائد (R:R)؟",
      "es": "¿Qué es riesgo/recompensa (R:R)?",
      "ru": "Что такое риск/прибыль (R:R)?",
      "pt": "O que é risco/recompensa (R:R)?"
    },
    "a": {
      "en": "R:R compares potential win to risked amount. Higher R:R means you need fewer winners to break even (before costs). Example from lesson 3: 1R → 50% winners needed · 2R → 33.3% · 3R → 25%.",
      "de": "R:R / CRV vergleicht möglichen Gewinn mit dem Risiko. Höheres R:R heißt: du brauchst weniger Treffer zum Break-even (vor Kosten). Beispiel aus Lektion 3: 1R → 50 % · 2R → 33,3 % · 3R → 25 %.",
      "tr": "R:R, olası kazancı riske edilen tutarla karşılaştırır. Daha yüksek R:R, başa baş için daha az kazanan işlem demektir (maliyet öncesi). Ders 3 örneği: 1R → %50 · 2R → %33,3 · 3R → %25.",
      "ar": "R:R يقارن الربح المحتمل بالمبلغ المعرّض للمخاطرة. R:R أعلى يعني حاجة لصفقات رابحة أقل للتعادل (قبل التكاليف). مثال الدرس 3: 1R → 50% رابحة · 2R → 33.3% · 3R → 25%.",
      "es": "R:R compara la ganancia potencial con lo arriesgado. Un R:R mayor implica menos operaciones ganadoras para el punto de equilibrio (antes de costos). Ejemplo lección 3: 1R → 50% · 2R → 33,3% · 3R → 25%.",
      "ru": "R:R сравнивает потенциальную прибыль с риском. Больший R:R — меньше прибыльных сделок до безубытка (до комиссий). Пример урока 3: 1R → 50% · 2R → 33,3% · 3R → 25%.",
      "pt": "R:R compara ganho potencial ao valor em risco. R:R maior exige menos trades vencedores para o breakeven (antes de custos). Exemplo lição 3: 1R → 50% · 2R → 33,3% · 3R → 25%."
    },
    "keywords": {
      "en": [
        "rr",
        "r:r",
        "risk reward",
        "win rate",
        "crv"
      ],
      "de": [
        "rr",
        "r:r",
        "crv",
        "chance",
        "trefferquote"
      ],
      "tr": [
        "rr",
        "r:r",
        "risk ödül",
        "kazanma oranı"
      ],
      "ar": [
        "ما",
        "هو",
        "المخاطرة",
        "العائد",
        "r:r"
      ],
      "es": [
        "qué",
        "es",
        "riesgo",
        "recompensa",
        "r:r"
      ],
      "ru": [
        "что",
        "такое",
        "риск",
        "прибыль",
        "r:r"
      ],
      "pt": [
        "que",
        "risco",
        "recompensa",
        "r:r"
      ]
    },
    "link": {
      "path": "/calculator/#lesson3",
      "label": {
        "en": "Lesson 3",
        "de": "Lektion 3",
        "tr": "Ders 3",
        "ar": "Lesson 3",
        "es": "Lesson 3",
        "ru": "Lesson 3",
        "pt": "Lesson 3"
      }
    },
    "related": [
      "fees-eat-r",
      "take-profit",
      "position-size"
    ]
  },
  {
    "id": "fees-eat-r",
    "q": {
      "en": "How do fees affect my risk?",
      "de": "Wie beeinflussen Gebühren mein Risiko?",
      "tr": "Komisyonlar riskimi nasıl etkiler?",
      "ar": "كيف تؤثر الرسوم على مخاطرتي؟",
      "es": "¿Cómo afectan las comisiones mi riesgo?",
      "ru": "Как комиссии влияют на риск?",
      "pt": "Como as taxas afetam meu risco?"
    },
    "a": {
      "en": "Fees and slippage are charged on the whole position value, not just margin. On tight stops they can eat a large share of your planned risk. Lesson 4 example: 500 USDT position · 0.05% fee in and out = 0.50 USDT = 5% of a 10 USDT risk.",
      "de": "Gebühren und Slippage gelten auf den ganzen Positionswert, nicht nur auf die Margin. Bei engen Stops fressen sie einen großen Teil deines geplanten Risikos. Beispiel Lektion 4: 500 USDT Position · 0,05 % Gebühr rein und raus = 0,50 USDT = 5 % eines 10-USDT-Risikos.",
      "tr": "Komisyon ve kayma tüm pozisyon değeri üzerinden alınır, yalnızca teminattan değil. Dar stoplarda planlanan riskin büyük kısmını yer. Ders 4 örneği: 500 USDT pozisyon · %0,05 komisyon giriş ve çıkış = 0,50 USDT = 10 USDT riskin %5’i.",
      "ar": "الرسوم وSlippage تُحسب على قيمة المركز كاملة، لا الهامش فقط. مع ستوب ضيق قد تأكل جزءًا كبيرًا من المخاطرة المخططة. مثال الدرس 4: مركز 500 USDT · رسوم 0.05% دخول وخروج = 0.50 USDT = 5% من مخاطرة 10 USDT.",
      "es": "Comisiones y deslizamiento se cobran sobre el valor total de la posición, no solo el margen. Con stops ajustados pueden consumir gran parte del riesgo planeado. Ejemplo lección 4: posición 500 USDT · 0,05% ida y vuelta = 0,50 USDT = 5% de un riesgo de 10 USDT.",
      "ru": "Комиссии и проскальзывание берутся с полной стоимости позиции, не только с маржи. При узком стопе они могут съесть большую долю запланированного риска. Пример урока 4: позиция 500 USDT · 0,05% вход/выход = 0,50 USDT = 5% от риска 10 USDT.",
      "pt": "Taxas e Slippage incidem sobre o valor total da posição, não só a margem. Em stops curtos podem consumir boa parte do risco planejado. Exemplo lição 4: posição 500 USDT · 0,05% ida e volta = 0,50 USDT = 5% de um risco de 10 USDT."
    },
    "keywords": {
      "en": [
        "fees",
        "commission",
        "taker",
        "maker",
        "costs"
      ],
      "de": [
        "gebühren",
        "gebühr",
        "taker",
        "maker",
        "kosten"
      ],
      "tr": [
        "komisyon",
        "ücret",
        "taker",
        "maker",
        "maliyet"
      ],
      "ar": [
        "كيف",
        "تؤثر",
        "الرسوم",
        "على",
        "مخاطرتي"
      ],
      "es": [
        "cómo",
        "afectan",
        "las",
        "comisiones",
        "mi",
        "riesgo"
      ],
      "ru": [
        "как",
        "комиссии",
        "влияют",
        "на",
        "риск"
      ],
      "pt": [
        "como",
        "as",
        "taxas",
        "afetam",
        "meu",
        "risco"
      ]
    },
    "link": {
      "path": "/calculator/#lesson4",
      "label": {
        "en": "Lesson 4",
        "de": "Lektion 4",
        "tr": "Ders 4",
        "ar": "Lesson 4",
        "es": "Lesson 4",
        "ru": "Lesson 4",
        "pt": "Lesson 4"
      }
    },
    "related": [
      "slippage",
      "risk-reward",
      "break-even"
    ]
  },
  {
    "id": "long-short",
    "q": {
      "en": "Do Long and Short use the same rules?",
      "de": "Gelten für Long und Short dieselben Regeln?",
      "tr": "Long ve Short aynı kuralları mı kullanır?",
      "ar": "هل Long وShort نفس القواعد؟",
      "es": "¿Long y Short usan las mismas reglas?",
      "ru": "Одинаковы ли правила для лонга и шорта?",
      "pt": "Long e Short usam as mesmas regras?"
    },
    "a": {
      "en": "Yes for risk sizing. Long: stop below, target above. Short: stop above, target below. Plan both sides before entry. Lesson 5.",
      "de": "Ja für die Risikogröße. Long: Stop unten, Ziel oben. Short: Stop oben, Ziel unten. Beide Seiten vor dem Einstieg planen. Lektion 5.",
      "tr": "Risk boyutlandırmada evet. Long: stop altta, hedef üstte. Short: stop üstte, hedef altta. Girişten önce her iki tarafı planlayın. Ders 5.",
      "ar": "نعم لتحديد المخاطرة. Long: ستوب أسفل، هدف أعلى. Short: ستوب أعلى، هدف أسفل. خطط للجهتين قبل الدخول. الدرس 5.",
      "es": "Sí para el tamaño por riesgo. Long: stop abajo, objetivo arriba. Short: stop arriba, objetivo abajo. Planea ambos lados antes de entrar. Lección 5.",
      "ru": "Да для размера по риску. Long: стоп ниже, цель выше. Short: стоп выше, цель ниже. Планируйте обе стороны до входа. Урок 5.",
      "pt": "Sim para dimensionar risco. Long: stop abaixo, alvo acima. Short: stop acima, alvo abaixo. Planeje os dois lados antes de entrar. Lição 5."
    },
    "keywords": {
      "en": [
        "long",
        "short",
        "direction",
        "side"
      ],
      "de": [
        "long",
        "short",
        "richtung",
        "seite"
      ],
      "tr": [
        "long",
        "short",
        "yön",
        "taraf"
      ],
      "ar": [
        "هل",
        "long",
        "وshort",
        "نفس",
        "القواعد"
      ],
      "es": [
        "long",
        "short",
        "usan",
        "las",
        "mismas",
        "reglas"
      ],
      "ru": [
        "одинаковы",
        "ли",
        "правила",
        "для",
        "лонга",
        "шорта"
      ],
      "pt": [
        "long",
        "short",
        "usam",
        "as",
        "mesmas",
        "regras"
      ]
    },
    "link": {
      "path": "/calculator/#lesson5",
      "label": {
        "en": "Lesson 5",
        "de": "Lektion 5",
        "tr": "Ders 5",
        "ar": "Lesson 5",
        "es": "Lesson 5",
        "ru": "Lesson 5",
        "pt": "Lesson 5"
      }
    },
    "related": [
      "stop-placement",
      "position-size",
      "take-profit"
    ]
  },
  {
    "id": "leverage-vs-risk",
    "q": {
      "en": "Does higher leverage increase my risk?",
      "de": "Erhöht mehr Hebel mein Risiko?",
      "tr": "Daha yüksek kaldıraç riskimi artırır mı?",
      "ar": "هل رفع الرافعة يزيد مخاطرتي؟",
      "es": "¿Más apalancamiento aumenta mi riesgo?",
      "ru": "Повышает ли плечо мой риск?",
      "pt": "Mais alavancagem aumenta meu risco?"
    },
    "a": {
      "en": "If you keep the same stop and same risk %, leverage mainly changes locked margin and how close liquidation sits. Risk in USDT at the stop stays what you set – unless liquidation hits first. Lesson 6.",
      "de": "Bei gleichem Stop und gleichem Risiko-% ändert der Hebel vor allem die Margin und den Liquidationsabstand. Das USDT-Risiko am Stop bleibt – außer die Liquidation kommt früher. Lektion 6.",
      "tr": "Aynı stop ve aynı risk % ile kaldıraç esas olarak kilitlenen teminatı ve likidasyon uzaklığını değiştirir. Stoptaki USDT riski sizin ayarladığınızdır – likidasyon önce gelmezse. Ders 6.",
      "ar": "مع نفس الستوب ونفس % المخاطرة، الرافعة تغيّر أساسًا الهامش المقفل وقرب التصفية. مخاطرة USDT عند الستوب تبقى كما حددتها — ما لم تسبقها التصفية. الدرس 6.",
      "es": "Con el mismo stop y el mismo % de riesgo, el apalancamiento cambia sobre todo el margen bloqueado y la cercanía a la liquidación. El riesgo en USDT en el stop sigue siendo el que fijaste, salvo que liquide antes. Lección 6.",
      "ru": "При том же стопе и том же % риска плечо в основном меняет заблокированную маржу и близость ликвидации. Риск в USDT на стопе остаётся заданным — если ликвидация не раньше. Урок 6.",
      "pt": "Com o mesmo stop e o mesmo % de risco, a alavancagem muda sobretudo a margem bloqueada e a proximidade da liquidação. O risco em USDT no stop permanece o definido — a menos que liquide antes. Lição 6."
    },
    "keywords": {
      "en": [
        "leverage",
        "margin",
        "10x",
        "risk"
      ],
      "de": [
        "hebel",
        "leverage",
        "margin",
        "10x",
        "risiko"
      ],
      "tr": [
        "kaldıraç",
        "teminat",
        "10x",
        "risk"
      ],
      "ar": [
        "هل",
        "رفع",
        "الرافعة",
        "يزيد",
        "مخاطرتي"
      ],
      "es": [
        "más",
        "apalancamiento",
        "aumenta",
        "mi",
        "riesgo"
      ],
      "ru": [
        "повышает",
        "ли",
        "плечо",
        "мой",
        "риск"
      ],
      "pt": [
        "mais",
        "alavancagem",
        "aumenta",
        "meu",
        "risco"
      ]
    },
    "link": {
      "path": "/calculator/#lesson6",
      "label": {
        "en": "Lesson 6",
        "de": "Lektion 6",
        "tr": "Ders 6",
        "ar": "Lesson 6",
        "es": "Lesson 6",
        "ru": "Lesson 6",
        "pt": "Lesson 6"
      }
    },
    "related": [
      "liquidation",
      "stop-before-liq",
      "risk-percent"
    ]
  },
  {
    "id": "funding",
    "q": {
      "en": "What is funding on perpetuals?",
      "de": "Was ist Funding bei Perpetuals?",
      "tr": "Perpetual’larda funding nedir?",
      "ar": "ما هو Funding في العقود الدائمة؟",
      "es": "¿Qué es el funding en perpetuos?",
      "ru": "Что такое funding на перпетуалах?",
      "pt": "O que é funding em perpétuos?"
    },
    "a": {
      "en": "Longs and shorts periodically exchange funding (often every 8h; Hyperliquid is hourly). Positive rate: longs pay shorts. For longer holds, enter expected funding in Advanced. Lesson 7.",
      "de": "Longs und Shorts tauschen regelmäßig Funding (oft alle 8 Std.; Hyperliquid stündlich). Positiver Satz: Longs zahlen an Shorts. Bei längerer Haltung unter Erweitert eintragen. Lektion 7.",
      "tr": "Long ve short’lar düzenli funding alışverişi yapar (genelde 8 saatte bir; Hyperliquid saatlik). Pozitif oran: long’lar short’lara öder. Uzun tutuşlarda Gelişmiş’e girin. Ders 7.",
      "ar": "Long وShort يتبادلان Funding دوريًا (غالبًا كل 8 ساعات؛ Hyperliquid كل ساعة). معدل موجب: Long يدفع لـ Short. للاحتفاظ الأطول، أدخل Funding المتوقع في المتقدم. الدرس 7.",
      "es": "Longs y shorts intercambian funding periódicamente (a menudo cada 8 h; Hyperliquid cada hora). Tasa positiva: longs pagan a shorts. Para holds largos, ingrésalo en Avanzado. Lección 7.",
      "ru": "Long и short периодически обмениваются funding (часто каждые 8 ч; Hyperliquid — каждый час). Положительная ставка: long платят short. При длинном удержании введите ожидаемый funding в «Дополнительно». Урок 7.",
      "pt": "Longs e shorts trocam funding periodicamente (muitas vezes a cada 8 h; Hyperliquid hourly). Taxa positiva: longs pagam shorts. Em holds longos, informe o funding esperado em Avançado. Lição 7."
    },
    "keywords": {
      "en": [
        "funding",
        "perpetual",
        "8h",
        "rate"
      ],
      "de": [
        "funding",
        "perpetual",
        "8h",
        "satz"
      ],
      "tr": [
        "funding",
        "perpetual",
        "oran",
        "saatlik"
      ],
      "ar": [
        "ما",
        "هو",
        "funding",
        "في",
        "العقود",
        "الدائمة"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "funding",
        "en",
        "perpetuos"
      ],
      "ru": [
        "что",
        "такое",
        "funding",
        "на",
        "перпетуалах"
      ],
      "pt": [
        "que",
        "funding",
        "em",
        "perpétuos"
      ]
    },
    "link": {
      "path": "/calculator/#lesson7",
      "label": {
        "en": "Lesson 7",
        "de": "Lektion 7",
        "tr": "Ders 7",
        "ar": "Lesson 7",
        "es": "Lesson 7",
        "ru": "Lesson 7",
        "pt": "Lesson 7"
      }
    },
    "related": [
      "fees-eat-r",
      "what-is-lotwise",
      "live-only"
    ]
  },
  {
    "id": "drawdown",
    "q": {
      "en": "Why keep risk per trade small?",
      "de": "Warum kleines Risiko pro Trade?",
      "tr": "Neden işlem başına risk küçük tutulur?",
      "ar": "لماذا أبقي مخاطرة الصفقة صغيرة؟",
      "es": "¿Por qué mantener el riesgo por trade pequeño?",
      "ru": "Зачем держать риск на сделку маленьким?",
      "pt": "Por que manter o risco por trade baixo?"
    },
    "a": {
      "en": "Losses need larger percentage gains to recover. Lesson 8: −10% → +11.1% · −20% → +25% · −30% → +42.9% · −50% → +100%. Small risk per trade softens drawdowns.",
      "de": "Verluste brauchen größere %-Gewinne zur Erholung. Lektion 8: −10 % → +11,1 % · −20 % → +25 % · −30 % → +42,9 % · −50 % → +100 %. Kleines Risiko pro Trade dämpft Drawdowns.",
      "tr": "Kayıplar toparlanmak için daha büyük % kazanç ister. Ders 8: −%10 → +%11,1 · −%20 → +%25 · −%30 → +%42,9 · −%50 → +%100. İşlem başına küçük risk düşüşleri yumuşatır.",
      "ar": "الخسائر تحتاج مكاسب نسبية أكبر للتعافي. الدرس 8: −10% → +11.1% · −20% → +25% · −30% → +42.9% · −50% → +100%. مخاطرة صغيرة لكل صفقة تخفّف Drawdown.",
      "es": "Las pérdidas requieren mayores ganancias % para recuperarse. Lección 8: −10% → +11,1% · −20% → +25% · −30% → +42,9% · −50% → +100%. Riesgo pequeño por trade amortigua el drawdown.",
      "ru": "После убытков нужен больший % прибыли для восстановления. Урок 8: −10% → +11,1% · −20% → +25% · −30% → +42,9% · −50% → +100%. Малый риск на сделку смягчает просадку.",
      "pt": "Perdas exigem ganhos percentuais maiores para recuperar. Lição 8: −10% → +11,1% · −20% → +25% · −30% → +42,9% · −50% → +100%. Risco pequeno por trade suaviza o drawdown."
    },
    "keywords": {
      "en": [
        "drawdown",
        "recovery",
        "compound",
        "small risk"
      ],
      "de": [
        "drawdown",
        "erholung",
        "verlustserie",
        "kleines risiko"
      ],
      "tr": [
        "düşüş",
        "toparlanma",
        "küçük risk"
      ],
      "ar": [
        "لماذا",
        "أبقي",
        "مخاطرة",
        "الصفقة",
        "صغيرة"
      ],
      "es": [
        "por",
        "qué",
        "mantener",
        "el",
        "riesgo",
        "por",
        "trade",
        "pequeño"
      ],
      "ru": [
        "зачем",
        "держать",
        "риск",
        "на",
        "сделку",
        "маленьким"
      ],
      "pt": [
        "por",
        "que",
        "manter",
        "risco",
        "por",
        "trade",
        "baixo"
      ]
    },
    "link": {
      "path": "/calculator/#lesson8",
      "label": {
        "en": "Lesson 8",
        "de": "Lektion 8",
        "tr": "Ders 8",
        "ar": "Lesson 8",
        "es": "Lesson 8",
        "ru": "Lesson 8",
        "pt": "Lesson 8"
      }
    },
    "related": [
      "risk-first",
      "risk-percent",
      "journal-why"
    ]
  },
  {
    "id": "journal-why",
    "q": {
      "en": "Why keep a trading journal?",
      "de": "Warum ein Trading-Journal führen?",
      "tr": "Neden işlem günlüğü tutulur?",
      "ar": "لماذا أحتفظ بيومية تداول؟",
      "es": "¿Por qué llevar un diario de trading?",
      "ru": "Зачем вести торговый журнал?",
      "pt": "Por que manter um diário de trading?"
    },
    "a": {
      "en": "Log every trade (including losses), measure results in R, note rule breaks, review weekly. Lotwise Journal stores data only in your browser. Lesson 9.",
      "de": "Jeden Trade loggen (auch Verluste), in R messen, Regelbrüche notieren, wöchentlich reviewen. Das Lotwise-Journal speichert nur lokal im Browser. Lektion 9.",
      "tr": "Her işlemi kaydedin (kayıplar dahil), sonucu R ile ölçün, kural ihlallerini not edin, haftalık gözden geçirin. Lotwise Günlük yalnızca tarayıcıda saklar. Ders 9.",
      "ar": "سجّل كل صفقة (بما فيها الخسائر)، قِس النتائج بـ R، دوّن مخالفات القواعد، راجع أسبوعيًا. يومية Lotwise تُخزَّن في متصفحك فقط. الدرس 9.",
      "es": "Registra cada trade (incluidas pérdidas), mide en R, anota rupturas de reglas, revisa semanalmente. El diario Lotwise guarda datos solo en tu navegador. Lección 9.",
      "ru": "Записывайте каждую сделку (включая убытки), считайте в R, отмечайте нарушения правил, разбирайте еженедельно. Журнал Lotwise хранится только в браузере. Урок 9.",
      "pt": "Registre cada trade (incluindo perdas), meça em R, anote quebras de regra, revise semanalmente. O diário Lotwise fica só no navegador. Lição 9."
    },
    "keywords": {
      "en": [
        "journal",
        "log",
        "statistics",
        "review",
        "r multiple"
      ],
      "de": [
        "journal",
        "tagebuch",
        "statistik",
        "review",
        "r"
      ],
      "tr": [
        "günlük",
        "journal",
        "istatistik",
        "inceleme"
      ],
      "ar": [
        "لماذا",
        "أحتفظ",
        "بيومية",
        "تداول"
      ],
      "es": [
        "por",
        "qué",
        "llevar",
        "un",
        "diario",
        "de",
        "trading"
      ],
      "ru": [
        "зачем",
        "вести",
        "торговый",
        "журнал"
      ],
      "pt": [
        "por",
        "que",
        "manter",
        "um",
        "diário",
        "de",
        "trading"
      ]
    },
    "link": {
      "path": "/journal/",
      "label": {
        "en": "Open Journal",
        "de": "Journal öffnen",
        "tr": "Günlüğü aç",
        "ar": "Open Journal",
        "es": "Open Journal",
        "ru": "Open Journal",
        "pt": "Open Journal"
      }
    },
    "related": [
      "privacy-local",
      "replay-practice",
      "drawdown"
    ]
  },
  {
    "id": "risk-percent",
    "q": {
      "en": "What does the risk % field mean?",
      "de": "Was bedeutet das Risiko-%-Feld?",
      "tr": "Risk % alanı ne anlama gelir?",
      "ar": "ماذا يعني حقل نسبة المخاطرة؟",
      "es": "¿Qué significa el campo de riesgo %?",
      "ru": "Что означает поле риска %?",
      "pt": "O que significa o campo risco %?"
    },
    "a": {
      "en": "How much of your account you accept to lose if the stop is hit. Many traders use about 0.5–2%. You can also enter a fixed USDT risk.",
      "de": "Wie viel vom Konto du verlieren willst, wenn der Stop erreicht wird. Viele Trader nehmen etwa 0,5–2 %. Alternativ festen USDT-Betrag eintragen.",
      "tr": "Stop çalışırsa hesabın ne kadarını kaybetmeyi kabul ettiğiniz. Birçok trader yaklaşık %0,5–2 kullanır. Sabit USDT riski de girebilirsiniz.",
      "ar": "كم من حسابك تقبل خسارته إذا اشتغل الستوب. كثير من المتداولين يستخدمون حوالي 0.5–2%. يمكنك أيضًا إدخال مخاطرة USDT ثابتة.",
      "es": "Cuánto de tu cuenta aceptas perder si se activa el stop. Muchos traders usan ~0,5–2%. También puedes ingresar un riesgo fijo en USDT.",
      "ru": "Сколько счёта вы готовы потерять при срабатывании стопа. Многие используют ~0,5–2%. Можно ввести фиксированный риск в USDT.",
      "pt": "Quanto da conta você aceita perder se o stop acionar. Muitos traders usam ~0,5–2%. Também dá para informar risco fixo em USDT."
    },
    "keywords": {
      "en": [
        "risk percent",
        "risk %",
        "account risk",
        "hint"
      ],
      "de": [
        "risiko %",
        "risikoprozent",
        "konto",
        "hinweis"
      ],
      "tr": [
        "risk %",
        "yüzde",
        "hesap riski"
      ],
      "ar": [
        "ماذا",
        "يعني",
        "حقل",
        "نسبة",
        "المخاطرة"
      ],
      "es": [
        "qué",
        "significa",
        "el",
        "campo",
        "de",
        "riesgo"
      ],
      "ru": [
        "что",
        "означает",
        "поле",
        "риска"
      ],
      "pt": [
        "que",
        "significa",
        "campo",
        "risco"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator · risk field (?)",
        "de": "Rechner · Risiko-Feld (?)",
        "tr": "Hesaplayıcı · risk alanı (?)",
        "ar": "Calculator · risk field (?)",
        "es": "Calculator · risk field (?)",
        "ru": "Calculator · risk field (?)",
        "pt": "Calculator · risk field (?)"
      }
    },
    "related": [
      "position-size",
      "risk-first",
      "equity-field"
    ]
  },
  {
    "id": "equity-field",
    "q": {
      "en": "What is account size / equity in the calculator?",
      "de": "Was ist Kontogröße / Equity im Rechner?",
      "tr": "Hesaplayıcıda hesap büyüklüğü / equity nedir?",
      "ar": "ما هو حجم الحساب / equity في الحاسبة؟",
      "es": "¿Qué es tamaño de cuenta / equity en la calculadora?",
      "ru": "Что такое размер счёта / equity в калькуляторе?",
      "pt": "O que é tamanho da conta / equity na calculadora?"
    },
    "a": {
      "en": "The money in your futures account that you trade with (balance or equity). Risk % is taken from this number.",
      "de": "Das Geld auf deinem Futures-Konto, mit dem du handelst (Guthaben bzw. Equity). Das Risiko-% bezieht sich darauf.",
      "tr": "İşlem yaptığınız vadeli hesaptaki para (bakiye veya özkaynak). Risk % bu tutardan alınır.",
      "ar": "المال في حساب العقود الذي تتداول به (الرصيد أو equity). تُؤخذ نسبة المخاطرة من هذا الرقم.",
      "es": "El dinero en tu cuenta de futuros con el que operas (saldo o equity). El % de riesgo se toma de ese número.",
      "ru": "Деньги на фьючерсном счёте, которыми вы торгуете (баланс или equity). Процент риска берётся от этой суммы.",
      "pt": "O dinheiro na conta de futuros que você usa (saldo ou equity). O % de risco é calculado sobre esse valor."
    },
    "keywords": {
      "en": [
        "equity",
        "balance",
        "account size",
        "capital"
      ],
      "de": [
        "equity",
        "guthaben",
        "kontogröße",
        "kapital"
      ],
      "tr": [
        "equity",
        "bakiye",
        "hesap",
        "sermaye"
      ],
      "ar": [
        "ما",
        "هو",
        "حجم",
        "الحساب",
        "equity",
        "في",
        "الحاسبة"
      ],
      "es": [
        "qué",
        "es",
        "tamaño",
        "de",
        "cuenta",
        "equity",
        "en",
        "la",
        "calculadora"
      ],
      "ru": [
        "что",
        "такое",
        "размер",
        "счёта",
        "equity",
        "калькуляторе"
      ],
      "pt": [
        "que",
        "tamanho",
        "da",
        "conta",
        "equity",
        "na",
        "calculadora"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator",
        "de": "Rechner",
        "tr": "Hesaplayıcı",
        "ar": "Calculator",
        "es": "Calculator",
        "ru": "Calculator",
        "pt": "Calculator"
      }
    },
    "related": [
      "risk-percent",
      "position-size"
    ]
  },
  {
    "id": "entry-stop-hints",
    "q": {
      "en": "What are entry and stop in the calculator?",
      "de": "Was sind Entry und Stop im Rechner?",
      "tr": "Hesaplayıcıda giriş ve stop nedir?",
      "ar": "ما هي الدخول والستوب في الحاسبة؟",
      "es": "¿Qué son entrada y stop en la calculadora?",
      "ru": "Что такое вход и стоп в калькуляторе?",
      "pt": "O que são entrada e stop na calculadora?"
    },
    "a": {
      "en": "Entry is the (planned) open price. Stop is where you exit if wrong: long below entry, short above. Tap the ? next to each field for the built-in explanation.",
      "de": "Entry ist der (geplante) Einstiegspreis. Stop ist der Ausstieg, wenn die Idee falsch ist: Long darunter, Short darüber. Tippe auf ? neben dem Feld für die Erklärung.",
      "tr": "Giriş, (planlanan) açılış fiyatıdır. Stop, fikir yanlışsa çıkış noktasıdır: long’da altında, short’ta üstünde. Her alanın yanındaki ? açıklamayı açar.",
      "ar": "الدخول هو سعر الفتح (المخطط). الستوب هو الخروج إذا أخطأت: Long تحت الدخول، Short فوقه. اضغط ? بجانب كل حقل للشرح المدمج.",
      "es": "Entrada es el precio de apertura (planeado). Stop es dónde sales si la idea falla: long debajo, short arriba. Toca ? junto al campo para la explicación.",
      "ru": "Вход — плановая цена открытия. Стоп — выход при ошибке: long ниже входа, short выше. Нажмите ? у поля для подсказки.",
      "pt": "Entrada é o preço de abertura (planejado). Stop é onde você sai se a ideia falhar: long abaixo, short acima. Toque em ? ao lado do campo."
    },
    "keywords": {
      "en": [
        "entry",
        "stop",
        "explain",
        "hint",
        "?"
      ],
      "de": [
        "entry",
        "einstieg",
        "stop",
        "erklären",
        "hinweis"
      ],
      "tr": [
        "giriş",
        "entry",
        "stop",
        "açıkla"
      ],
      "ar": [
        "ما",
        "هي",
        "الدخول",
        "والستوب",
        "في",
        "الحاسبة"
      ],
      "es": [
        "qué",
        "son",
        "entrada",
        "stop",
        "en",
        "la",
        "calculadora"
      ],
      "ru": [
        "что",
        "такое",
        "вход",
        "стоп",
        "калькуляторе"
      ],
      "pt": [
        "que",
        "são",
        "entrada",
        "stop",
        "na",
        "calculadora"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator",
        "de": "Rechner",
        "tr": "Hesaplayıcı",
        "ar": "Calculator",
        "es": "Calculator",
        "ru": "Calculator",
        "pt": "Calculator"
      }
    },
    "related": [
      "stop-placement",
      "take-profit",
      "position-size"
    ]
  },
  {
    "id": "take-profit",
    "q": {
      "en": "Is take-profit required?",
      "de": "Ist ein Take-Profit Pflicht?",
      "tr": "Take-profit zorunlu mu?",
      "ar": "هل Take-Profit إلزامي؟",
      "es": "¿Es obligatorio el Take-Profit?",
      "ru": "Обязателен ли take-profit?",
      "pt": "Take-Profit é obrigatório?"
    },
    "a": {
      "en": "No. TP is optional and only used for profit and R:R lines in the calculator. Size still comes from equity, risk and stop.",
      "de": "Nein. TP ist optional und dient nur Gewinn- und R:R-Zeilen. Die Größe kommt weiter aus Equity, Risiko und Stop.",
      "tr": "Hayır. TP isteğe bağlıdır; yalnızca kâr ve R:R satırları için. Büyüklük yine equity, risk ve stoptan gelir.",
      "ar": "لا. TP اختياري ويُستخدم فقط لأسطر الربح وR:R في الحاسبة. الحجم ما زال من equity والمخاطرة والستوب.",
      "es": "No. El TP es opcional y solo sirve para líneas de beneficio y R:R. El tamaño sigue viniendo de equity, riesgo y stop.",
      "ru": "Нет. TP необязателен и нужен только для строк прибыли и R:R. Размер по-прежнему из equity, риска и стопа.",
      "pt": "Não. O TP é opcional e serve só para linhas de lucro e R:R. O tamanho ainda vem de equity, risco e stop."
    },
    "keywords": {
      "en": [
        "take profit",
        "tp",
        "target",
        "optional"
      ],
      "de": [
        "take profit",
        "tp",
        "ziel",
        "optional"
      ],
      "tr": [
        "take profit",
        "tp",
        "hedef",
        "isteğe"
      ],
      "ar": [
        "هل",
        "take-profit",
        "إلزامي"
      ],
      "es": [
        "es",
        "obligatorio",
        "el",
        "take-profit"
      ],
      "ru": [
        "обязателен",
        "ли",
        "take-profit"
      ],
      "pt": [
        "take-profit",
        "obrigatório"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator · TP (?)",
        "de": "Rechner · TP (?)",
        "tr": "Hesaplayıcı · TP (?)",
        "ar": "Calculator · TP (?)",
        "es": "Calculator · TP (?)",
        "ru": "Calculator · TP (?)",
        "pt": "Calculator · TP (?)"
      }
    },
    "related": [
      "risk-reward",
      "entry-stop-hints"
    ]
  },
  {
    "id": "leverage-field",
    "q": {
      "en": "What does leverage do in the calculator?",
      "de": "Was macht der Hebel im Rechner?",
      "tr": "Hesaplayıcıda kaldıraç ne işe yarar?",
      "ar": "ماذا تفعل الرافعة في الحاسبة؟",
      "es": "¿Qué hace el apalancamiento en la calculadora?",
      "ru": "Что делает плечо в калькуляторе?",
      "pt": "O que a alavancagem faz na calculadora?"
    },
    "a": {
      "en": "It changes only the margin the exchange would lock – not your loss at the stop (unless liquidation comes first). See the ? hint on the leverage field.",
      "de": "Er ändert nur die Margin, die die Börse blockieren würde – nicht den Verlust am Stop (außer Liquidation kommt früher). Siehe ? am Hebel-Feld.",
      "tr": "Yalnızca borsanın kilitleyeceği teminatı değiştirir – stoptaki zararı değil (likidasyon önce gelmezse). Kaldıraç alanındaki ?’ya bakın.",
      "ar": "تغيّر فقط الهامش الذي ستقفله المنصة — لا خسارتك عند الستوب (ما لم تسبق التصفية). انظر تلميح ? عند حقل الرافعة.",
      "es": "Solo cambia el margen que el exchange bloquearía, no tu pérdida en el stop (salvo que liquide antes). Ver ? en el campo de apalancamiento.",
      "ru": "Меняет только маржу, которую заблокирует биржа — не убыток на стопе (если ликвидация не раньше). См. ? у поля плеча.",
      "pt": "Altera só a margem que a exchange bloquearia — não a perda no stop (a menos que liquide antes). Veja ? no campo de alavancagem."
    },
    "keywords": {
      "en": [
        "leverage field",
        "margin locked",
        "hint"
      ],
      "de": [
        "hebel feld",
        "margin",
        "hinweis"
      ],
      "tr": [
        "kaldıraç alanı",
        "teminat",
        "ipucu"
      ],
      "ar": [
        "ماذا",
        "تفعل",
        "الرافعة",
        "في",
        "الحاسبة"
      ],
      "es": [
        "qué",
        "hace",
        "el",
        "apalancamiento",
        "en",
        "la",
        "calculadora"
      ],
      "ru": [
        "что",
        "делает",
        "плечо",
        "калькуляторе"
      ],
      "pt": [
        "que",
        "alavancagem",
        "faz",
        "na",
        "calculadora"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator · leverage (?)",
        "de": "Rechner · Hebel (?)",
        "tr": "Hesaplayıcı · kaldıraç (?)",
        "ar": "Calculator · leverage (?)",
        "es": "Calculator · leverage (?)",
        "ru": "Calculator · leverage (?)",
        "pt": "Calculator · leverage (?)"
      }
    },
    "related": [
      "leverage-vs-risk",
      "liquidation"
    ]
  },
  {
    "id": "lot-step",
    "q": {
      "en": "What is quantity step / lot size?",
      "de": "Was ist Mengenschritt / Lot-Größe?",
      "tr": "Miktar adımı / lot nedir?",
      "ar": "ما هو خطوة الكمية / حجم اللوت؟",
      "es": "¿Qué es el paso de cantidad / tamaño de lote?",
      "ru": "Что такое шаг количества / размер лота?",
      "pt": "O que é passo de quantidade / tamanho do lote?"
    },
    "a": {
      "en": "The smallest quantity change the exchange allows (e.g. 0.001 BTC). Lotwise rounds size DOWN to that step so you never risk more than planned.",
      "de": "Kleinste Mengenänderung der Börse (z. B. 0,001 BTC). Lotwise rundet die Größe darauf AB, damit du nie mehr riskierst als geplant.",
      "tr": "Borsanın izin verdiği en küçük miktar değişimi (örn. 0,001 BTC). Lotwise büyüklüğü aşağı yuvarlar; planlanandan fazla risk almazsınız.",
      "ar": "أصغر تغيّر مسموح به في الكمية (مثلاً 0.001 BTC). Lotwise يقرب الحجم للأسفل حتى لا تخاطر بأكثر من المخطط.",
      "es": "El cambio mínimo de cantidad que permite el exchange (p. ej. 0,001 BTC). Lotwise redondea hacia abajo para no arriesgar más de lo planeado.",
      "ru": "Минимальный шаг изменения объёма на бирже (напр. 0,001 BTC). Lotwise округляет вниз, чтобы не превысить запланированный риск.",
      "pt": "Menor mudança de quantidade permitida (ex.: 0,001 BTC). O Lotwise arredonda para baixo para não arriscar mais que o planejado."
    },
    "keywords": {
      "en": [
        "step",
        "lot",
        "qty step",
        "round down"
      ],
      "de": [
        "mengenschritt",
        "lot",
        "abrunden",
        "schritt"
      ],
      "tr": [
        "adım",
        "lot",
        "yuvarlama",
        "miktar"
      ],
      "ar": [
        "ما",
        "هو",
        "خطوة",
        "الكمية",
        "حجم",
        "اللوت"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "paso",
        "de",
        "cantidad",
        "tamaño",
        "de",
        "lote"
      ],
      "ru": [
        "что",
        "такое",
        "шаг",
        "количества",
        "размер",
        "лота"
      ],
      "pt": [
        "que",
        "passo",
        "de",
        "quantidade",
        "tamanho",
        "do",
        "lote"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator · step (?)",
        "de": "Rechner · Schritt (?)",
        "tr": "Hesaplayıcı · adım (?)",
        "ar": "Calculator · step (?)",
        "es": "Calculator · step (?)",
        "ru": "Calculator · step (?)",
        "pt": "Calculator · step (?)"
      }
    },
    "related": [
      "position-size",
      "min-notional"
    ]
  },
  {
    "id": "slippage",
    "q": {
      "en": "What is slippage?",
      "de": "Was ist Slippage?",
      "tr": "Kayma (slippage) nedir?",
      "ar": "ما هو Slippage؟",
      "es": "¿Qué es el deslizamiento (slippage)?",
      "ru": "Что такое проскальзывание?",
      "pt": "O que é Slippage?"
    },
    "a": {
      "en": "Slippage is not a fee – it is a worse fill than planned. Entered in basis points (1 bp = 0.01%). Market and stop orders often slip a few bp.",
      "de": "Slippage ist keine Gebühr, sondern ein schlechterer Fill als geplant. In Basispunkten (1 bp = 0,01 %). Market- und Stop-Orders rutschen oft ein paar bp.",
      "tr": "Kayma komisyon değildir; planlanandan kötü gerçekleşmedir. Baz puan cinsinden (1 bp = %0,01). Piyasa ve stop emirleri genelde birkaç bp kayar.",
      "ar": "Slippage ليس رسومًا — إنه تنفيذ أسوأ من المخطط. يُدخل بنقاط الأساس (1 bp = 0.01%). أوامر السوق والستوب غالبًا تنزلق بضع bp.",
      "es": "No es una comisión: es un fill peor que lo planeado. Se ingresa en puntos básicos (1 bp = 0,01%). Órdenes market y stop suelen deslizarse unos bp.",
      "ru": "Это не комиссия, а худшее исполнение, чем планировали. Вводится в базисных пунктах (1 bp = 0,01%). Рыночные и стоп-ордера часто проскальзывают на несколько bp.",
      "pt": "Não é taxa — é execução pior que o planejado. Informe em pontos base (1 bp = 0,01%). Ordens market e stop costumam escorregar alguns bp."
    },
    "keywords": {
      "en": [
        "slippage",
        "slip",
        "bps",
        "fill"
      ],
      "de": [
        "slippage",
        "rutschen",
        "bp",
        "fill"
      ],
      "tr": [
        "kayma",
        "slippage",
        "bp",
        "gerçekleşme"
      ],
      "ar": [
        "ما",
        "هو",
        "slippage"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "deslizamiento",
        "slippage"
      ],
      "ru": [
        "что",
        "такое",
        "проскальзывание"
      ],
      "pt": [
        "que",
        "slippage"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator · slippage (?)",
        "de": "Rechner · Slippage (?)",
        "tr": "Hesaplayıcı · kayma (?)",
        "ar": "Calculator · slippage (?)",
        "es": "Calculator · slippage (?)",
        "ru": "Calculator · slippage (?)",
        "pt": "Calculator · slippage (?)"
      }
    },
    "related": [
      "fees-eat-r",
      "break-even"
    ]
  },
  {
    "id": "min-notional",
    "q": {
      "en": "What are min quantity and min notional?",
      "de": "Was sind Mindestmenge und Min.-Notional?",
      "tr": "Min. miktar ve min. notional nedir?",
      "ar": "ما هي الحد الأدنى للكمية والقيمة الاسمية؟",
      "es": "¿Qué son cantidad mínima y notional mínimo?",
      "ru": "Что такое мин. количество и мин. номинал?",
      "pt": "O que são quantidade mín. e notional mín.?"
    },
    "a": {
      "en": "Exchange rules for the smallest order quantity and smallest order value (often ~5 USDT). Leave empty if unknown; pair change can load them from public market data.",
      "de": "Börsenregeln für kleinste Ordermenge und kleinsten Orderwert (oft ~5 USDT). Unbekannt → leer lassen; Paarwechsel kann sie aus öffentlichen Daten laden.",
      "tr": "En küçük emir miktarı ve değeri (genelde ~5 USDT) için borsa kuralları. Bilmiyorsanız boş bırakın; parite değişimi herkese açık veriden doldurabilir.",
      "ar": "قواعد المنصة لأصغر كمية وأصغر قيمة أمر (غالبًا ~5 USDT). اتركها فارغة إن لم تعرف؛ تغيير الزوج قد يحمّلها من بيانات السوق العامة.",
      "es": "Reglas del exchange para la menor cantidad y valor de orden (a menudo ~5 USDT). Déjalo vacío si no sabes; cambiar el par puede cargarlos desde datos públicos.",
      "ru": "Правила биржи для минимального объёма и стоимости ордера (часто ~5 USDT). Оставьте пустым, если не знаете; смена пары может подгрузить из открытых данных.",
      "pt": "Regras da exchange para menor quantidade e valor de ordem (muitas vezes ~5 USDT). Deixe vazio se não souber; mudar o par pode carregar de dados públicos."
    },
    "keywords": {
      "en": [
        "min qty",
        "min notional",
        "minimum order"
      ],
      "de": [
        "mindestmenge",
        "min notional",
        "mindestorder"
      ],
      "tr": [
        "min miktar",
        "min notional",
        "minimum emir"
      ],
      "ar": [
        "ما",
        "هي",
        "الحد",
        "الأدنى",
        "للكمية",
        "والقيمة",
        "الاسمية"
      ],
      "es": [
        "qué",
        "son",
        "cantidad",
        "mínima",
        "notional",
        "mínimo"
      ],
      "ru": [
        "что",
        "такое",
        "мин.",
        "количество",
        "мин.",
        "номинал"
      ],
      "pt": [
        "que",
        "são",
        "quantidade",
        "mín.",
        "notional",
        "mín."
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator",
        "de": "Rechner",
        "tr": "Hesaplayıcı",
        "ar": "Calculator",
        "es": "Calculator",
        "ru": "Calculator",
        "pt": "Calculator"
      }
    },
    "related": [
      "lot-step",
      "position-size"
    ]
  },
  {
    "id": "pnl-tab",
    "q": {
      "en": "What is the Trade PnL tab for?",
      "de": "Wofür ist der Tab Gewinn/Verlust?",
      "tr": "İşlem K/Z sekmesi ne için?",
      "ar": "لماذا تبويب ربح/خسارة الصفقة؟",
      "es": "¿Para qué es la pestaña PnL del trade?",
      "ru": "Зачем вкладка PnL сделки?",
      "pt": "Para que serve a aba PnL do trade?"
    },
    "a": {
      "en": "It reconstructs realized PnL from entry, exit, size, fees, funding and optional planned risk – useful after a trade or for what-if checks.",
      "de": "Er rechnet den realisierten GuV aus Entry, Exit, Größe, Gebühren, Funding und optionalem Planrisiko – nach dem Trade oder für Was-wäre-wenn.",
      "tr": "Giriş, çıkış, büyüklük, komisyon, funding ve isteğe bağlı planlanan riskten gerçekleşen K/Z’yi hesaplar – işlem sonrası veya senaryo için.",
      "ar": "يعيد بناء الربح/الخسارة المحقق من الدخول والخروج والحجم والرسوم وFunding ومخاطرة مخططة اختيارية — مفيد بعد صفقة أو لسيناريوهات ماذا-لو.",
      "es": "Reconstruye el PnL realizado con entrada, salida, tamaño, comisiones, funding y riesgo planeado opcional; útil tras un trade o para escenarios.",
      "ru": "Восстанавливает реализованный PnL из входа, выхода, размера, комиссий, funding и опционального планового риска — после сделки или для «что если».",
      "pt": "Reconstrói o PnL realizado com entrada, saída, tamanho, taxas, funding e risco planejado opcional — útil após o trade ou em cenários."
    },
    "keywords": {
      "en": [
        "pnl",
        "profit",
        "loss",
        "tab",
        "realized"
      ],
      "de": [
        "guv",
        "gewinn",
        "verlust",
        "tab",
        "pnl"
      ],
      "tr": [
        "k/z",
        "kâr",
        "zarar",
        "sekme",
        "pnl"
      ],
      "ar": [
        "لماذا",
        "تبويب",
        "ربح",
        "خسارة",
        "الصفقة"
      ],
      "es": [
        "para",
        "qué",
        "es",
        "la",
        "pestaña",
        "pnl",
        "del",
        "trade"
      ],
      "ru": [
        "зачем",
        "вкладка",
        "pnl",
        "сделки"
      ],
      "pt": [
        "para",
        "que",
        "serve",
        "aba",
        "pnl",
        "do",
        "trade"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator · Trade PnL",
        "de": "Rechner · Gewinn/Verlust",
        "tr": "Hesaplayıcı · K/Z",
        "ar": "Calculator · Trade PnL",
        "es": "Calculator · Trade PnL",
        "ru": "Calculator · Trade PnL",
        "pt": "Calculator · Trade PnL"
      }
    },
    "related": [
      "break-even",
      "fees-eat-r",
      "journal-why"
    ]
  },
  {
    "id": "break-even",
    "q": {
      "en": "What is the break-even tab?",
      "de": "Was macht der Break-even-Tab?",
      "tr": "Başa baş sekmesi ne yapar?",
      "ar": "ما هو تبويب التعادل؟",
      "es": "¿Qué hace la pestaña de punto de equilibrio?",
      "ru": "Что делает вкладка безубытка?",
      "pt": "O que faz a aba break-even?"
    },
    "a": {
      "en": "It shows the exit price needed to cover fees (and optional slippage/funding) so the trade is flat after costs.",
      "de": "Er zeigt den Exit-Preis, der Gebühren (und optional Slippage/Funding) deckt, damit der Trade nach Kosten ±0 ist.",
      "tr": "Maliyetler sonrası başa baş için gereken çıkış fiyatını gösterir (komisyon ve isteğe bağlı kayma/funding).",
      "ar": "يعرض سعر الخروج اللازم لتغطية الرسوم (وSlippage/Funding اختياريًا) لتصبح الصفقة محايدة بعد التكاليف.",
      "es": "Muestra el precio de salida para cubrir comisiones (y opcionalmente slippage/funding) y quedar plano tras costos.",
      "ru": "Показывает цену выхода, чтобы покрыть комиссии (и опционально проскальзывание/funding) и выйти в ноль после издержек.",
      "pt": "Mostra o preço de saída para cobrir taxas (e opcionalmente slippage/funding) e ficar no zero após custos."
    },
    "keywords": {
      "en": [
        "break even",
        "breakeven",
        "cover fees"
      ],
      "de": [
        "break-even",
        "breakeven",
        "kosten decken"
      ],
      "tr": [
        "başa baş",
        "break even",
        "komisyon"
      ],
      "ar": [
        "ما",
        "هو",
        "تبويب",
        "التعادل"
      ],
      "es": [
        "qué",
        "hace",
        "la",
        "pestaña",
        "de",
        "punto",
        "de",
        "equilibrio"
      ],
      "ru": [
        "что",
        "делает",
        "вкладка",
        "безубытка"
      ],
      "pt": [
        "que",
        "faz",
        "aba",
        "break-even"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator · Break-even",
        "de": "Rechner · Break-even",
        "tr": "Hesaplayıcı · Başa baş",
        "ar": "Calculator · Break-even",
        "es": "Calculator · Break-even",
        "ru": "Calculator · Break-even",
        "pt": "Calculator · Break-even"
      }
    },
    "related": [
      "fees-eat-r",
      "pnl-tab",
      "slippage"
    ]
  },
  {
    "id": "live-only",
    "q": {
      "en": "Why are Bybit, MEXC and BingX live only?",
      "de": "Warum sind Bybit, MEXC und BingX nur Live?",
      "tr": "Bybit, MEXC ve BingX neden yalnızca Canlı?",
      "ar": "لماذا Bybit وMEXC وBingX مباشرة فقط؟",
      "es": "¿Por qué Bybit, MEXC y BingX son solo en vivo?",
      "ru": "Почему Bybit, MEXC и BingX только live?",
      "pt": "Por que Bybit, MEXC e BingX são só ao vivo?"
    },
    "a": {
      "en": "Their public REST candle APIs are blocked by browser CORS from a static site, so Replay cannot load history. Live WebSocket prices still work. Lotwise may show borrowed OKX/Binance history for the chart while you trade on the live venue.",
      "de": "Ihre öffentlichen REST-Kerzen-APIs blockiert der Browser per CORS von einer statischen Seite – Replay kann keinen Verlauf laden. Live-WebSocket-Kurse funktionieren. Der Chart kann OKX-/Binance-Verlauf zeigen, während du live an der gewählten Börse übst.",
      "tr": "Herkese açık REST mum API’leri statik siteden tarayıcı CORS ile engellenir; Replay geçmiş yükleyemez. Canlı WebSocket fiyatları çalışır. Siz canlı borsada işlem yaparken grafik OKX/Binance geçmişi gösterebilir.",
      "ar": "واجهات REST للشموع العامة محظورة من المتصفح بـ CORS من موقع ثابت، فلا يمكن لـ Replay تحميل التاريخ. أسعار WebSocket المباشرة تعمل. قد يعرض Lotwise تاريخًا مستعارًا من OKX/Binance على الرسم بينما تتدرب على المنصة المباشرة.",
      "es": "Sus APIs REST de velas públicas están bloqueadas por CORS del navegador en un sitio estático; Replay no puede cargar historial. Los precios WebSocket en vivo sí funcionan. Lotwise puede mostrar historial prestado de OKX/Binance en el gráfico mientras operas en vivo en el venue elegido.",
      "ru": "Публичные REST API свечей блокируются CORS браузера со статического сайта — Replay не загрузит историю. Live WebSocket цены работают. Lotwise может показывать заимствованную историю OKX/Binance на графике, пока вы на выбранной бирже.",
      "pt": "APIs REST públicas de candles são bloqueadas por CORS do navegador em site estático — Replay não carrega histórico. Preços WebSocket ao vivo funcionam. O Lotwise pode mostrar histórico emprestado de OKX/Binance no gráfico enquanto você pratica no venue ao vivo."
    },
    "keywords": {
      "en": [
        "live only",
        "bybit",
        "mexc",
        "bingx",
        "cors",
        "replay unavailable"
      ],
      "de": [
        "nur live",
        "live only",
        "bybit",
        "mexc",
        "bingx",
        "cors",
        "replay"
      ],
      "tr": [
        "yalnızca canlı",
        "live only",
        "bybit",
        "mexc",
        "bingx",
        "cors",
        "replay"
      ],
      "ar": [
        "لماذا",
        "bybit",
        "وmexc",
        "وbingx",
        "مباشرة",
        "فقط"
      ],
      "es": [
        "por",
        "qué",
        "bybit",
        "mexc",
        "bingx",
        "son",
        "solo",
        "en",
        "vivo"
      ],
      "ru": [
        "почему",
        "bybit",
        "mexc",
        "bingx",
        "только",
        "live"
      ],
      "pt": [
        "por",
        "que",
        "bybit",
        "mexc",
        "bingx",
        "são",
        "só",
        "ao",
        "vivo"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Practice · exchanges",
        "de": "Üben · Börsen",
        "tr": "Pratik · borsalar",
        "ar": "Practice · exchanges",
        "es": "Practice · exchanges",
        "ru": "Practice · exchanges",
        "pt": "Practice · exchanges"
      }
    },
    "related": [
      "exchange-blocked",
      "replay-practice",
      "paper-vs-real"
    ]
  },
  {
    "id": "exchange-blocked",
    "q": {
      "en": "Why does an exchange show as blocked or fall back to OKX?",
      "de": "Warum gilt eine Börse als gesperrt oder wechselt zu OKX?",
      "tr": "Bir borsa neden engelli görünür veya OKX’e düşer?",
      "ar": "لماذا تظهر منصة كمحظورة أو تعود إلى OKX؟",
      "es": "¿Por qué un exchange aparece bloqueado o cae a OKX?",
      "ru": "Почему биржа помечена заблокированной или переключается на OKX?",
      "pt": "Por que uma exchange aparece bloqueada ou cai para OKX?"
    },
    "a": {
      "en": "Some regions get HTTP 451/403 from a venue, or the browser cannot reach it (network). Lotwise marks that and can fall back to OKX for market data. You can reselect the venue manually when it works again.",
      "de": "In manchen Regionen antwortet die Börse mit HTTP 451/403, oder der Browser erreicht sie nicht. Lotwise merkt das und kann für Marktdaten auf OKX ausweichen. Du kannst die Börse manuell wieder wählen, wenn sie erreichbar ist.",
      "tr": "Bazı bölgelerde borsa HTTP 451/403 döner veya tarayıcı ulaşamaz. Lotwise bunu işaretler ve piyasa verisi için OKX’e düşebilir. Yeniden erişilince borsayı elle seçebilirsiniz.",
      "ar": "في بعض المناطق المنصة ترد HTTP 451/403، أو المتصفح لا يصل إليها. يسجّل Lotwise ذلك وقد يستخدم OKX لبيانات السوق. يمكنك إعادة اختيار المنصة يدويًا عند عودة الوصول.",
      "es": "En algunas regiones el venue responde HTTP 451/403 o el navegador no lo alcanza. Lotwise lo marca y puede usar OKX para datos de mercado. Puedes volver a elegir el exchange manualmente cuando funcione.",
      "ru": "В некоторых регионах биржа отвечает HTTP 451/403 или браузер не достучится. Lotwise отмечает это и может перейти на OKX за рыночными данными. Когда снова доступна — выберите биржу вручную.",
      "pt": "Em algumas regiões o venue retorna HTTP 451/403 ou o navegador não alcança. O Lotwise marca isso e pode usar OKX para dados de mercado. Reselecione a exchange manualmente quando voltar."
    },
    "keywords": {
      "en": [
        "blocked",
        "451",
        "forbidden",
        "fallback",
        "okx",
        "unavailable",
        "geo"
      ],
      "de": [
        "gesperrt",
        "451",
        "nicht erreichbar",
        "fallback",
        "okx",
        "standort"
      ],
      "tr": [
        "engelli",
        "451",
        "erişilemiyor",
        "yedek",
        "okx",
        "konum"
      ],
      "ar": [
        "لماذا",
        "تظهر",
        "منصة",
        "كمحظورة",
        "أو",
        "تعود",
        "إلى",
        "okx"
      ],
      "es": [
        "por",
        "qué",
        "un",
        "exchange",
        "aparece",
        "bloqueado",
        "cae",
        "okx"
      ],
      "ru": [
        "почему",
        "биржа",
        "помечена",
        "заблокированной",
        "или",
        "переключается",
        "на",
        "okx"
      ],
      "pt": [
        "por",
        "que",
        "uma",
        "exchange",
        "aparece",
        "bloqueada",
        "ou",
        "cai",
        "para",
        "okx"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Practice",
        "de": "Üben",
        "tr": "Pratik",
        "ar": "Practice",
        "es": "Practice",
        "ru": "Practice",
        "pt": "Practice"
      }
    },
    "related": [
      "live-only",
      "privacy-exchanges",
      "paper-vs-real"
    ]
  },
  {
    "id": "stop-before-liq",
    "q": {
      "en": "Why must the stop be before liquidation?",
      "de": "Warum muss der Stop vor der Liquidation liegen?",
      "tr": "Stop neden likidasyondan önce olmalı?",
      "ar": "لماذا يجب أن يكون الستوب قبل التصفية؟",
      "es": "¿Por qué el stop debe ir antes de la liquidación?",
      "ru": "Почему стоп должен быть до ликвидации?",
      "pt": "Por que o stop deve ficar antes da liquidação?"
    },
    "a": {
      "en": "If liquidation hits first, the exchange closes you and you can lose the whole margin – your planned stop never fills. Practice refuses stops behind estimated liquidation on isolated margin.",
      "de": "Kommt die Liquidation zuerst, schließt die Börse dich und die ganze Margin kann weg sein – dein geplanter Stop greift nicht. Üben lehnt Stops hinter der geschätzten Liquidation ab.",
      "tr": "Likidasyon önce gelirse borsa kapatır ve tüm teminat gidebilir – planlanan stop çalışmaz. Pratik, tahmini likidasyonun arkasındaki stopları reddeder.",
      "ar": "إذا سبقتك التصفية، تغلقك المنصة وقد تفقد كل الهامش — الستوب المخطط لا يُنفَّذ. التدريب يرفض ستوبات خلف التصفية المقدّرة في الهامش المعزول.",
      "es": "Si liquida antes, el exchange te cierra y puedes perder todo el margen; tu stop planeado no se ejecuta. Práctica rechaza stops detrás de la liquidación estimada en margen aislado.",
      "ru": "Если раньше ликвидация, биржа закроет вас и можно потерять всю маржу — запланированный стоп не сработает. Практика отклоняет стопы за оценочной ликвидацией на изолированной марже.",
      "pt": "Se a liquidação vier primeiro, a exchange fecha você e pode perder toda a margem — o stop planejado não executa. Prática recusa stops atrás da liquidação estimada em margem isolada."
    },
    "keywords": {
      "en": [
        "stop before",
        "liquidation first",
        "isolated"
      ],
      "de": [
        "stop vorher",
        "liquidation zuerst",
        "isolated"
      ],
      "tr": [
        "stop önce",
        "likidasyon önce",
        "izole"
      ],
      "ar": [
        "لماذا",
        "يجب",
        "أن",
        "يكون",
        "الستوب",
        "قبل",
        "التصفية"
      ],
      "es": [
        "por",
        "qué",
        "el",
        "stop",
        "debe",
        "ir",
        "antes",
        "de",
        "la",
        "liquidación"
      ],
      "ru": [
        "почему",
        "стоп",
        "должен",
        "быть",
        "до",
        "ликвидации"
      ],
      "pt": [
        "por",
        "que",
        "stop",
        "deve",
        "ficar",
        "antes",
        "da",
        "liquidação"
      ]
    },
    "link": {
      "path": "/calculator/#lesson6",
      "label": {
        "en": "Lesson 6",
        "de": "Lektion 6",
        "tr": "Ders 6",
        "ar": "Lesson 6",
        "es": "Lesson 6",
        "ru": "Lesson 6",
        "pt": "Lesson 6"
      }
    },
    "related": [
      "liquidation",
      "leverage-vs-risk",
      "isolated-margin"
    ]
  },
  {
    "id": "isolated-margin",
    "q": {
      "en": "What margin mode does Practice assume?",
      "de": "Welchen Margin-Modus nimmt Üben an?",
      "tr": "Pratik hangi teminat modunu varsayar?",
      "ar": "أي وضع هامش يفترضه التدريب؟",
      "es": "¿Qué modo de margen asume Práctica?",
      "ru": "Какой режим маржи в Практике?",
      "pt": "Qual modo de margem a Prática assume?"
    },
    "a": {
      "en": "Isolated margin. Liquidation is estimated; at liquidation the whole margin for that position can be lost.",
      "de": "Isolated Margin. Liquidation ist geschätzt; bei Liquidation kann die gesamte Margin dieser Position verloren gehen.",
      "tr": "İzole teminat. Likidasyon tahmindir; likidasyonda o pozisyonun tüm teminatı gidebilir.",
      "ar": "الهامش المعزول. التصفية تقديرية؛ عند التصفية قد يُفقد كل هامش ذلك المركز.",
      "es": "Margen aislado. La liquidación es estimada; al liquidar puede perderse todo el margen de esa posición.",
      "ru": "Изолированная маржа. Ликвидация оценочная; при ней можно потерять всю маржу этой позиции.",
      "pt": "Margem isolada. Liquidação é estimada; na liquidação pode perder-se toda a margem da posição."
    },
    "keywords": {
      "en": [
        "isolated",
        "cross",
        "margin mode"
      ],
      "de": [
        "isolated",
        "cross",
        "margin modus"
      ],
      "tr": [
        "izole",
        "cross",
        "teminat modu"
      ],
      "ar": [
        "أي",
        "وضع",
        "هامش",
        "يفترضه",
        "التدريب"
      ],
      "es": [
        "qué",
        "modo",
        "de",
        "margen",
        "asume",
        "práctica"
      ],
      "ru": [
        "какой",
        "режим",
        "маржи",
        "практике"
      ],
      "pt": [
        "qual",
        "modo",
        "de",
        "margem",
        "prática",
        "assume"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Practice",
        "de": "Üben",
        "tr": "Pratik",
        "ar": "Practice",
        "es": "Practice",
        "ru": "Practice",
        "pt": "Practice"
      }
    },
    "related": [
      "liquidation",
      "paper-vs-real"
    ]
  },
  {
    "id": "privacy-local",
    "q": {
      "en": "Does Lotwise send or store my data on a server?",
      "de": "Sendet oder speichert Lotwise meine Daten auf einem Server?",
      "tr": "Lotwise verilerimi sunucuya gönderir veya saklar mı?",
      "ar": "هل يرسل Lotwise بياناتي لخادم؟",
      "es": "¿Lotwise envía o guarda mis datos en un servidor?",
      "ru": "Отправляет ли Lotwise данные на сервер?",
      "pt": "O Lotwise envia ou guarda meus dados no servidor?"
    },
    "a": {
      "en": "No server-side account. Calculator and journal data stay in your browser (e.g. localStorage). Market prices are fetched from public exchange APIs in your browser. The help assistant keeps chat only until you close it – nothing is uploaded.",
      "de": "Kein Server-Konto. Rechner- und Journaldaten bleiben im Browser (z. B. localStorage). Kurse holt dein Browser von öffentlichen Börsen-APIs. Der Hilfe-Assistent behält den Chat nur bis zum Schließen – nichts wird hochgeladen.",
      "tr": "Sunucu hesabı yok. Hesaplayıcı ve günlük verileri tarayıcıda kalır (örn. localStorage). Fiyatları tarayıcınız herkese açık borsa API’lerinden alır. Yardım asistanı sohbeti yalnızca kapatana kadar tutar – hiçbir şey yüklenmez.",
      "ar": "لا حساب على خادم. بيانات الحاسبة واليومية تبقى في متصفحك (مثل localStorage). الأسعار تُجلب من APIs عامة في متصفحك. مساعد المساعدة يحتفظ بالدردشة حتى الإغلاق — لا رفع.",
      "es": "Sin cuenta en servidor. Calculadora y diario quedan en tu navegador (p. ej. localStorage). Precios desde APIs públicas en tu navegador. La ayuda guarda el chat solo hasta cerrar — nada se sube.",
      "ru": "Нет серверного аккаунта. Калькулятор и журнал остаются в браузере (напр. localStorage). Цены — из публичных API в браузере. Помощник хранит чат до закрытия — ничего не загружается.",
      "pt": "Sem conta no servidor. Calculadora e diário ficam no navegador (ex.: localStorage). Preços vêm de APIs públicas no navegador. A ajuda guarda o chat só até fechar — nada é enviado."
    },
    "keywords": {
      "en": [
        "privacy",
        "localStorage",
        "server",
        "tracking",
        "cookies",
        "gdpr",
        "send data",
        "upload",
        "no server"
      ],
      "de": [
        "datenschutz",
        "localStorage",
        "server",
        "tracking",
        "cookies",
        "dsgvo",
        "daten senden",
        "hochladen"
      ],
      "tr": [
        "gizlilik",
        "localStorage",
        "sunucu",
        "çerez",
        "takip",
        "veri gönderme",
        "yükleme"
      ],
      "ar": [
        "هل",
        "يرسل",
        "lotwise",
        "بياناتي",
        "لخادم"
      ],
      "es": [
        "lotwise",
        "envía",
        "guarda",
        "mis",
        "datos",
        "en",
        "un",
        "servidor"
      ],
      "ru": [
        "отправляет",
        "ли",
        "lotwise",
        "данные",
        "на",
        "сервер"
      ],
      "pt": [
        "lotwise",
        "envia",
        "ou",
        "guarda",
        "meus",
        "dados",
        "no",
        "servidor"
      ]
    },
    "link": {
      "path": "/datenschutz/",
      "label": {
        "en": "Privacy policy",
        "de": "Datenschutz",
        "tr": "Gizlilik",
        "ar": "Privacy policy",
        "es": "Privacy policy",
        "ru": "Privacy policy",
        "pt": "Privacy policy"
      }
    },
    "related": [
      "paper-vs-real",
      "privacy-exchanges",
      "what-is-lotwise"
    ]
  },
  {
    "id": "privacy-exchanges",
    "q": {
      "en": "Which exchange data does the site load?",
      "de": "Welche Börsendaten lädt die Seite?",
      "tr": "Site hangi borsa verilerini yükler?",
      "ar": "أي بيانات منصات يحمّل الموقع؟",
      "es": "¿Qué datos de exchanges carga el sitio?",
      "ru": "Какие данные бирж загружает сайт?",
      "pt": "Quais dados de exchanges o site carrega?"
    },
    "a": {
      "en": "Public market data from venues such as Binance, OKX, Bybit and others – for charts and examples only. That is not order placement.",
      "de": "Öffentliche Marktdaten von Börsen wie Binance, OKX, Bybit u. a. – nur für Charts und Beispiele. Das ist keine Orderausführung.",
      "tr": "Binance, OKX, Bybit ve diğerlerinden herkese açık piyasa verisi – yalnızca grafik ve örnekler için. Emir gönderimi değildir.",
      "ar": "بيانات سوق عامة من منصات مثل Binance وOKX وBybit وغيرها — للرسوم البيانية والأمثلة فقط. ليس تنفيذ أوامر.",
      "es": "Datos de mercado públicos de Binance, OKX, Bybit y otros — solo para gráficos y ejemplos. No es colocación de órdenes.",
      "ru": "Публичные рыночные данные Binance, OKX, Bybit и др. — только для графиков и примеров. Это не выставление ордеров.",
      "pt": "Dados de mercado públicos de Binance, OKX, Bybit e outros — só para gráficos e exemplos. Não é envio de ordens."
    },
    "keywords": {
      "en": [
        "exchange api",
        "binance",
        "okx",
        "market data"
      ],
      "de": [
        "börsen api",
        "binance",
        "okx",
        "marktdaten"
      ],
      "tr": [
        "borsa api",
        "binance",
        "okx",
        "piyasa verisi"
      ],
      "ar": [
        "أي",
        "بيانات",
        "منصات",
        "يحم",
        "الموقع"
      ],
      "es": [
        "qué",
        "datos",
        "de",
        "exchanges",
        "carga",
        "el",
        "sitio"
      ],
      "ru": [
        "какие",
        "данные",
        "бирж",
        "загружает",
        "сайт"
      ],
      "pt": [
        "quais",
        "dados",
        "de",
        "exchanges",
        "site",
        "carrega"
      ]
    },
    "link": {
      "path": "/datenschutz/",
      "label": {
        "en": "Privacy",
        "de": "Datenschutz",
        "tr": "Gizlilik",
        "ar": "Privacy",
        "es": "Privacy",
        "ru": "Privacy",
        "pt": "Privacy"
      }
    },
    "related": [
      "live-only",
      "exchange-blocked",
      "paper-vs-real"
    ]
  },
  {
    "id": "what-is-lotwise",
    "q": {
      "en": "What is Lotwise?",
      "de": "Was ist Lotwise?",
      "tr": "Lotwise nedir?",
      "ar": "ما هو Lotwise؟",
      "es": "¿Qué es Lotwise?",
      "ru": "Что такое Lotwise?",
      "pt": "O que é o Lotwise?"
    },
    "a": {
      "en": "A free, open-source learning tool: position-size calculator, paper trading with charts, and a journal. No signals, no auto-trading, no investment advice.",
      "de": "Ein kostenloses Open-Source-Lernwerkzeug: Positionsgrößen-Rechner, Paper-Trading mit Charts und Journal. Keine Signale, kein Auto-Trading, keine Anlageberatung.",
      "tr": "Ücretsiz, açık kaynak öğrenme aracı: pozisyon boyutu hesaplayıcı, grafiklerle paper trading ve günlük. Sinyal, otomatik işlem veya yatırım tavsiyesi yok.",
      "ar": "أداة تعلّم مجانية مفتوحة المصدر: حاسبة حجم مركز، Paper trading برسوم بيانية، ويومية. لا إشارات ولا تداول آلي ولا نصائح استثمارية.",
      "es": "Herramienta de aprendizaje gratuita y open source: calculadora de tamaño, Paper trading con gráficos y diario. Sin señales, auto-trading ni asesoramiento de inversión.",
      "ru": "Бесплатный инструмент с открытым кодом: калькулятор размера позиции, бумажная торговля с графиками и журнал. Без сигналов, авто-торговли и инвестиционных советов.",
      "pt": "Ferramenta de aprendizado grátis e open source: calculadora de tamanho, Paper trading com gráficos e diário. Sem sinais, auto-trading nem recomendação de investimento."
    },
    "keywords": {
      "en": [
        "what is",
        "about",
        "lotwise",
        "tool"
      ],
      "de": [
        "was ist",
        "über",
        "lotwise",
        "werkzeug"
      ],
      "tr": [
        "nedir",
        "hakkında",
        "lotwise",
        "araç"
      ],
      "ar": [
        "ما",
        "هو",
        "lotwise"
      ],
      "es": [
        "qué",
        "es",
        "lotwise"
      ],
      "ru": [
        "что",
        "такое",
        "lotwise"
      ],
      "pt": [
        "que",
        "lotwise"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Home / calculator",
        "de": "Start / Rechner",
        "tr": "Ana sayfa / hesaplayıcı",
        "ar": "Home / calculator",
        "es": "Home / calculator",
        "ru": "Home / calculator",
        "pt": "Home / calculator"
      }
    },
    "related": [
      "paper-vs-real",
      "no-signals",
      "privacy-local"
    ]
  },
  {
    "id": "no-signals",
    "q": {
      "en": "Does Lotwise give trading signals?",
      "de": "Gibt Lotwise Trading-Signale?",
      "tr": "Lotwise alım-satım sinyali verir mi?",
      "ar": "هل يعطي Lotwise إشارات تداول؟",
      "es": "¿Lotwise da señales de trading?",
      "ru": "Даёт ли Lotwise торговые сигналы?",
      "pt": "O Lotwise dá sinais de trading?"
    },
    "a": {
      "en": "No. Lotwise never recommends what to buy or sell. It only helps you size risk and practice process. For risk math, use the calculator.",
      "de": "Nein. Lotwise empfiehlt nie, was du kaufen oder verkaufen sollst. Es hilft nur bei Risiko und Übung. Für die Rechnung: Rechner nutzen.",
      "tr": "Hayır. Lotwise ne alıp satacağınızı önermez. Yalnızca risk boyutlandırma ve süreç pratiği içindir. Hesap için hesaplayıcıyı kullanın.",
      "ar": "لا. لا يوصي بما تشتري أو تبيع أبدًا. يساعدك فقط على قياس المخاطرة وممارسة العملية. للحساب استخدم الحاسبة.",
      "es": "No. Nunca recomienda qué comprar o vender. Solo ayuda a dimensionar riesgo y practicar el proceso. Para los números, usa la calculadora.",
      "ru": "Нет. Никогда не советует, что покупать или продавать. Только размер риска и практика процесса. Для расчётов — калькулятор.",
      "pt": "Não. Nunca recomenda o que comprar ou vender. Só ajuda a dimensionar risco e praticar o processo. Para os números, use a calculadora."
    },
    "keywords": {
      "en": [
        "signals",
        "advice",
        "recommendation",
        "alert"
      ],
      "de": [
        "signale",
        "empfehlung",
        "anlageberatung",
        "tipp"
      ],
      "tr": [
        "sinyal",
        "tavsiye",
        "öneri",
        "alert"
      ],
      "ar": [
        "هل",
        "يعطي",
        "lotwise",
        "إشارات",
        "تداول"
      ],
      "es": [
        "lotwise",
        "da",
        "señales",
        "de",
        "trading"
      ],
      "ru": [
        "даёт",
        "ли",
        "lotwise",
        "торговые",
        "сигналы"
      ],
      "pt": [
        "lotwise",
        "dá",
        "sinais",
        "de",
        "trading"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Calculator",
        "de": "Rechner",
        "tr": "Hesaplayıcı",
        "ar": "Calculator",
        "es": "Calculator",
        "ru": "Calculator",
        "pt": "Calculator"
      }
    },
    "related": [
      "paper-vs-real",
      "what-is-lotwise",
      "position-size"
    ]
  },
  {
    "id": "contact-help",
    "q": {
      "en": "How can I contact you?",
      "de": "Wie kann ich euch kontaktieren?",
      "tr": "Size nasıl ulaşabilirim?",
      "ar": "كيف أتواصل معكم؟",
      "es": "¿Cómo puedo contactarlos?",
      "ru": "Как с вами связаться?",
      "pt": "Como posso entrar em contato?"
    },
    "a": {
      "en": "By direct message on TikTok (@lotwise_official) – see the Contact page. This help box only answers from the built-in FAQ – it does not send messages.",
      "de": "Per Direktnachricht auf TikTok (@lotwise_official) – siehe Kontaktseite. Dieses Hilfefenster beantwortet nur die eingebaute FAQ – es sendet keine Nachrichten.",
      "tr": "TikTok'ta doğrudan mesajla (@lotwise_official) – İletişim sayfasına bakın. Bu yardım kutusu yalnızca yerleşik SSS’den yanıtlar – mesaj göndermez.",
      "ar": "برسالة مباشرة على TikTok ‏(‎@lotwise_official‎) – انظر صفحة اتصل بنا. صندوق المساعدة يجيب من الأسئلة الشائعة المدمجة فقط — لا يرسل رسائل.",
      "es": "Por mensaje directo en TikTok (@lotwise_official): ver la página Contacto. Esta ayuda solo responde desde la FAQ integrada; no envía mensajes.",
      "ru": "Личным сообщением в TikTok (@lotwise_official) – см. страницу «Контакты». Это окно отвечает только из встроенного FAQ — сообщения не отправляет.",
      "pt": "Por mensagem direta no TikTok (@lotwise_official) – veja a página Contato. Esta ajuda só responde da FAQ embutida — não envia mensagens."
    },
    "keywords": {
      "en": [
        "contact",
        "email",
        "support",
        "write"
      ],
      "de": [
        "kontakt",
        "email",
        "support",
        "schreiben"
      ],
      "tr": [
        "iletişim",
        "e-posta",
        "destek",
        "yaz"
      ],
      "ar": [
        "كيف",
        "أتواصل",
        "معكم"
      ],
      "es": [
        "cómo",
        "puedo",
        "contactarlos"
      ],
      "ru": [
        "как",
        "вами",
        "связаться"
      ],
      "pt": [
        "como",
        "posso",
        "entrar",
        "em",
        "contato"
      ]
    },
    "link": {
      "path": "/kontakt/",
      "label": {
        "en": "Contact",
        "de": "Kontakt",
        "tr": "İletişim",
        "ar": "Contact",
        "es": "Contact",
        "ru": "Contact",
        "pt": "Contact"
      }
    },
    "related": [
      "privacy-local",
      "what-is-lotwise"
    ]
  },
  {
    "id": "paper-orders",
    "q": {
      "en": "How does paper trading work?",
      "de": "Wie funktioniert Paper-Trading?",
      "tr": "Paper trading nasıl çalışır?",
      "ar": "كيف يعمل Paper trading؟",
      "es": "¿Cómo funciona el Paper trading?",
      "ru": "Как работает бумажная торговля?",
      "pt": "Como funciona o Paper trading?"
    },
    "a": {
      "en": "On Practice (Live), you open simulated longs/shorts with virtual equity against public prices. Nothing is sent to an exchange as a real order. Journal entries can be saved locally.",
      "de": "Unter Üben (Live) eröffnest du simulierte Longs/Shorts mit virtuellem Equity gegen öffentliche Kurse. Es geht keine echte Order an eine Börse. Journal-Einträge können lokal gespeichert werden.",
      "tr": "Pratik (Canlı) altında sanal equity ile herkese açık fiyatlara karşı simüle long/short açarsınız. Borsaya gerçek emir gitmez. Günlük kayıtları yerelde saklanabilir.",
      "ar": "في التدريب (مباشر) تفتح Long/Short محاكاة بـ equity افتراضي على أسعار عامة. لا يُرسل شيء للمنصة كأمر حقيقي. يمكن حفظ اليومية محليًا.",
      "es": "En Práctica (en vivo) abres longs/shorts simulados con equity virtual contra precios públicos. Nada se envía al exchange como orden real. El diario puede guardarse localmente.",
      "ru": "В Практике (live) открываете симулированные long/short с виртуальным equity по публичным ценам. На биржу реальные ордера не уходят. Записи журнала можно хранить локально.",
      "pt": "Em Prática (ao vivo) você abre longs/shorts simulados com equity virtual em preços públicos. Nada vai à exchange como ordem real. Entradas do diário podem ficar locais."
    },
    "keywords": {
      "en": [
        "paper trading",
        "practice",
        "virtual",
        "simulate"
      ],
      "de": [
        "paper trading",
        "üben",
        "virtuell",
        "simul"
      ],
      "tr": [
        "paper trading",
        "pratik",
        "sanal",
        "simüle"
      ],
      "ar": [
        "كيف",
        "يعمل",
        "paper",
        "trading"
      ],
      "es": [
        "cómo",
        "funciona",
        "el",
        "paper",
        "trading"
      ],
      "ru": [
        "как",
        "работает",
        "бумажная",
        "торговля"
      ],
      "pt": [
        "como",
        "funciona",
        "paper",
        "trading"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Practice",
        "de": "Üben",
        "tr": "Pratik",
        "ar": "Practice",
        "es": "Practice",
        "ru": "Practice",
        "pt": "Practice"
      }
    },
    "related": [
      "paper-vs-real",
      "replay-practice",
      "journal-why"
    ]
  },
  {
    "id": "what-is-cpi",
    "q": {
      "en": "What is CPI?",
      "de": "Was ist CPI?",
      "tr": "CPI nedir?",
      "ar": "ما هو مؤشر CPI؟",
      "es": "¿Qué es el CPI?",
      "ru": "Что такое CPI?",
      "pt": "O que é CPI?"
    },
    "a": {
      "en": "CPI (Consumer Price Index) measures US consumer inflation. Lotwise lists official BLS release times on Markets today. Large moves in gold and crypto are possible on the release – that is information, not a signal.",
      "de": "CPI (Consumer Price Index) misst die Inflation in den USA. Lotwise listet die offiziellen BLS-Termine unter Markt heute. Am Termin sind große Kursbewegungen bei Gold und Krypto möglich – das ist Information, kein Signal.",
      "tr": "CPI (Consumer Price Index) ABD tüketici enflasyonunu ölçer. Lotwise resmi BLS saatlerini Piyasa bugün’de listeler. Açıklamada altın ve kripto’da büyük hareketler olabilir – bu bilgi, sinyal değildir.",
      "ar": "CPI (مؤشر أسعار المستهلك) يقيس تضخم المستهلك في أمريكا. يعرض Lotwise مواعيد BLS الرسمية في الأسواق اليوم. قد تحدث تحركات كبيرة في الذهب والعملات الرقمية عند الإصدار — معلومات وليس إشارة.",
      "es": "El CPI (Consumer Price Index) mide la inflación del consumidor en EE. UU. Lotwise lista las fechas oficiales del BLS en Mercados hoy. Puede haber movimientos fuertes en oro y cripto al publicarse — es información, no una señal.",
      "ru": "CPI (Consumer Price Index) измеряет потребительскую инфляцию в США. Lotwise показывает официальные даты BLS в «Рынки сегодня». В день релиза возможны сильные движения золота и крипто — это информация, не сигнал.",
      "pt": "CPI (Consumer Price Index) mede a inflação do consumidor nos EUA. O Lotwise lista horários oficiais do BLS em Mercados hoje. No release pode haver movimentos fortes em ouro e cripto — é informação, não sinal."
    },
    "keywords": {
      "en": [
        "cpi",
        "inflation",
        "consumer price",
        "bls"
      ],
      "de": [
        "cpi",
        "inflation",
        "verbraucherpreise"
      ],
      "tr": [
        "cpi",
        "enflasyon",
        "tüketici"
      ],
      "ar": [
        "ما",
        "هو",
        "مؤشر",
        "cpi"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "cpi"
      ],
      "ru": [
        "что",
        "такое",
        "cpi"
      ],
      "pt": [
        "que",
        "cpi"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "what-is-nfp",
      "what-is-fomc",
      "markets-today"
    ]
  },
  {
    "id": "what-is-nfp",
    "q": {
      "en": "What is NFP?",
      "de": "Was ist NFP?",
      "tr": "NFP nedir?",
      "ar": "ما هو NFP؟",
      "es": "¿Qué es el NFP?",
      "ru": "Что такое NFP?",
      "pt": "O que é NFP?"
    },
    "a": {
      "en": "NFP usually means the US Employment Situation report (nonfarm payrolls) from BLS. Official dates are on Markets today. It often moves the US dollar, gold and crypto – still not a trade signal.",
      "de": "NFP meint meist den US-Arbeitsmarktbericht (Employment Situation) von BLS. Offizielle Termine stehen unter Markt heute. Er bewegt oft US-Dollar, Gold und Krypto – trotzdem kein Handelssignal.",
      "tr": "NFP genellikle BLS’nin ABD istihdam raporunu (Employment Situation) kasteder. Resmi tarihler Piyasa bugün’de. Dolar, altın ve kriptoyu sık hareket ettirir – yine de işlem sinyali değildir.",
      "ar": "NFP يعني عادة تقرير الوظائف الأمريكي (Employment Situation) من BLS. التواريخ الرسمية في الأسواق اليوم. يحرك غالبًا الدولار والذهب والعملات الرقمية — وليس إشارة تداول.",
      "es": "NFP suele ser el informe de empleo de EE. UU. (Employment Situation) del BLS. Las fechas oficiales están en Mercados hoy. A menudo mueve el dólar, oro y cripto — aun así no es señal de trading.",
      "ru": "NFP обычно — отчёт о занятости США (Employment Situation) от BLS. Официальные даты в «Рынки сегодня». Часто двигает доллар, золото и крипто — но это не торговый сигнал.",
      "pt": "NFP costuma ser o relatório de emprego dos EUA (Employment Situation) do BLS. Datas oficiais em Mercados hoje. Muitas vezes move dólar, ouro e cripto — ainda assim não é sinal de trade."
    },
    "keywords": {
      "en": [
        "nfp",
        "payrolls",
        "employment",
        "jobs"
      ],
      "de": [
        "nfp",
        "arbeitsmarkt",
        "beschäftigung",
        "payroll"
      ],
      "tr": [
        "nfp",
        "istihdam",
        "istihdam raporu",
        "işsizlik"
      ],
      "ar": [
        "ما",
        "هو",
        "nfp"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "nfp"
      ],
      "ru": [
        "что",
        "такое",
        "nfp"
      ],
      "pt": [
        "que",
        "nfp"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "what-is-cpi",
      "what-is-fomc"
    ]
  },
  {
    "id": "what-is-fomc",
    "q": {
      "en": "What is FOMC?",
      "de": "Was ist FOMC?",
      "tr": "FOMC nedir?",
      "ar": "ما هو FOMC؟",
      "es": "¿Qué es el FOMC?",
      "ru": "Что такое FOMC?",
      "pt": "O que é FOMC?"
    },
    "a": {
      "en": "The FOMC is the Federal Reserve committee that sets US interest rates. Lotwise shows official meeting/decision times from federalreserve.gov on Markets today. Moves can be large; Lotwise never recommends a direction.",
      "de": "Das FOMC ist der Zinssausschuss der US-Notenbank. Lotwise zeigt offizielle Termine von federalreserve.gov unter Markt heute. Bewegungen können groß sein; Lotwise empfiehlt keine Richtung.",
      "tr": "FOMC, ABD Merkez Bankası’nın faiz kararını alan komitedir. Lotwise federalreserve.gov’daki resmi saatleri Piyasa bugün’de gösterir. Hareketler büyük olabilir; Lotwise yön önermez.",
      "ar": "FOMC لجنة الفيدرالي التي تحدد أسعار الفائدة الأمريكية. يعرض Lotwise مواعيد الاجتماعات الرسمية من federalreserve.gov في الأسواق اليوم. قد تكون التحركات كبيرة؛ Lotwise لا يوصي باتجاه.",
      "es": "El FOMC es el comité de la Reserva Federal que fija las tasas de EE. UU. Lotwise muestra horarios oficiales de federalreserve.gov en Mercados hoy. Los movimientos pueden ser grandes; Lotwise no recomienda dirección.",
      "ru": "FOMC — комитет ФРС, устанавливающий ставки США. Lotwise показывает официальные сроки с federalreserve.gov в «Рынки сегодня». Движения могут быть сильными; Lotwise не советует направление.",
      "pt": "O FOMC é o comitê do Fed que define juros nos EUA. O Lotwise mostra horários oficiais de federalreserve.gov em Mercados hoje. Movimentos podem ser fortes; o Lotwise não recomenda direção."
    },
    "keywords": {
      "en": [
        "fomc",
        "fed",
        "rate decision",
        "interest rate"
      ],
      "de": [
        "fomc",
        "fed",
        "zinsentscheid",
        "notenbank"
      ],
      "tr": [
        "fomc",
        "fed",
        "faiz",
        "merkez bankası"
      ],
      "ar": [
        "ما",
        "هو",
        "fomc"
      ],
      "es": [
        "qué",
        "es",
        "el",
        "fomc"
      ],
      "ru": [
        "что",
        "такое",
        "fomc"
      ],
      "pt": [
        "que",
        "fomc"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "what-is-cpi",
      "what-is-nfp"
    ]
  },
  {
    "id": "prior-day-high",
    "q": {
      "en": "What does prior-day high mean?",
      "de": "Was bedeutet Vortag-Hoch?",
      "tr": "Önceki gün yüksek ne demek?",
      "ar": "ماذا يعني أعلى سعر لليوم السابق؟",
      "es": "¿Qué significa el máximo del día anterior?",
      "ru": "Что означает максимум предыдущего дня?",
      "pt": "O que significa máxima do dia anterior?"
    },
    "a": {
      "en": "Prior-day high/low are the highest and lowest traded prices of the previous UTC day (00:00–24:00 UTC). They are past facts on Markets today, not a forecast or signal.",
      "de": "Vortag-Hoch/-Tief sind der höchste und tiefste gehandelte Preis des vorherigen UTC-Tages (00:00–24:00 UTC). Auf Markt heute sind das vergangene Fakten, keine Vorhersage und kein Signal.",
      "tr": "Önceki gün yüksek/düşük, bir önceki UTC gününün (00:00–24:00 UTC) en yüksek ve en düşük işlem fiyatıdır. Piyasa bugün’de geçmiş bilgidir; tahmin veya sinyal değildir.",
      "ar": "أعلى/أدنى اليوم السابق هما أعلى وأدنى سعر تداول ليوم UTC السابق (00:00–24:00 UTC). في الأسواق اليوم حقائق ماضية، لا توقعًا ولا إشارة.",
      "es": "Máximo/mínimo del día anterior son el precio más alto y bajo negociado del día UTC anterior (00:00–24:00 UTC). En Mercados hoy son hechos pasados, no pronóstico ni señal.",
      "ru": "Макс./мин. предыдущего дня — самые высокие и низкие цены предыдущего UTC-дня (00:00–24:00 UTC). В «Рынки сегодня» это прошлые факты, не прогноз и не сигнал.",
      "pt": "Máxima/mínima do dia anterior são o maior e menor preço negociado do dia UTC anterior (00:00–24:00 UTC). Em Mercados hoje são fatos passados, não previsão nem sinal."
    },
    "keywords": {
      "en": [
        "prior day",
        "yesterday high",
        "previous day",
        "high low"
      ],
      "de": [
        "vortag",
        "vortag-hoch",
        "gestern",
        "hoch tief"
      ],
      "tr": [
        "önceki gün",
        "dün",
        "yüksek",
        "düşük"
      ],
      "ar": [
        "ماذا",
        "يعني",
        "أعلى",
        "سعر",
        "لليوم",
        "السابق"
      ],
      "es": [
        "qué",
        "significa",
        "el",
        "máximo",
        "del",
        "día",
        "anterior"
      ],
      "ru": [
        "что",
        "означает",
        "максимум",
        "предыдущего",
        "дня"
      ],
      "pt": [
        "que",
        "significa",
        "máxima",
        "do",
        "dia",
        "anterior"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "which-session",
      "markets-today"
    ]
  },
  {
    "id": "which-session",
    "q": {
      "en": "Which session is active now?",
      "de": "Welche Session ist gerade?",
      "tr": "Şu an hangi seans?",
      "ar": "أي جلسة نشطة الآن؟",
      "es": "¿Qué sesión está activa ahora?",
      "ru": "Какая сессия сейчас активна?",
      "pt": "Qual sessão está ativa agora?"
    },
    "a": {
      "en": "On Markets today, sessions are in UTC: Asia 00–08, London 07–16, New York 13–22. Overlaps are possible (e.g. London and New York). The live session(s) are marked on each market card.",
      "de": "Unter Markt heute gelten Sessions in UTC: Asien 00–08, London 07–16, New York 13–22. Überlappungen sind möglich. Die laufende(n) Session(s) sind auf jeder Marktkarte markiert.",
      "tr": "Piyasa bugün’de seanslar UTC’dir: Asya 00–08, Londra 07–16, New York 13–22. Çakışmalar olabilir. Canlı seans(lar) her piyasa kartında işaretlenir.",
      "ar": "في الأسواق اليوم الجلسات بالتوقيت UTC: آسيا 00–08، لندن 07–16، نيويورك 13–22. قد تتداخل (مثل لندن ونيويورك). الجلسة/الجلسات المباشرة مميزة على كل بطاقة سوق.",
      "es": "En Mercados hoy las sesiones son UTC: Asia 00–08, Londres 07–16, Nueva York 13–22. Puede haber solapamiento. La(s) sesión(es) en vivo se marcan en cada tarjeta.",
      "ru": "В «Рынки сегодня» сессии в UTC: Азия 00–08, Лондон 07–16, Нью-Йорк 13–22. Возможны пересечения. Текущая(ие) сессия(и) отмечены на каждой карточке.",
      "pt": "Em Mercados hoje as sessões são UTC: Ásia 00–08, Londres 07–16, Nova York 13–22. Pode haver sobreposição. A(s) sessão(ões) ao vivo aparecem em cada card."
    },
    "keywords": {
      "en": [
        "session",
        "asia",
        "london",
        "new york",
        "utc",
        "which session"
      ],
      "de": [
        "session",
        "asien",
        "london",
        "new york",
        "sitzung"
      ],
      "tr": [
        "seans",
        "asya",
        "londra",
        "new york",
        "oturum"
      ],
      "ar": [
        "أي",
        "جلسة",
        "نشطة",
        "الآن"
      ],
      "es": [
        "qué",
        "sesión",
        "está",
        "activa",
        "ahora"
      ],
      "ru": [
        "какая",
        "сессия",
        "сейчас",
        "активна"
      ],
      "pt": [
        "qual",
        "sessão",
        "está",
        "ativa",
        "agora"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "prior-day-high",
      "markets-today"
    ]
  },
  {
    "id": "markets-today",
    "q": {
      "en": "What is Markets today?",
      "de": "Was ist Markt heute?",
      "tr": "Piyasa bugün nedir?",
      "ar": "ما هي الأسواق اليوم؟",
      "es": "¿Qué es Mercados hoy?",
      "ru": "Что такое «Рынки сегодня»?",
      "pt": "O que é Mercados hoje?"
    },
    "a": {
      "en": "Markets today shows factual highs/lows, session ranges and a static US calendar for BTC, ETH, gold and silver. No signals and no recommendations. Prices need a network; the calendar works offline.",
      "de": "Markt heute zeigt Fakten zu Hoch/Tief, Sessions und einen statischen US-Kalender für BTC, ETH, Gold und Silber. Keine Signale und keine Empfehlungen. Preise brauchen Netz; der Kalender funktioniert offline.",
      "tr": "Piyasa bugün; BTC, ETH, altın ve gümüş için yüksek/düşük, seans aralıkları ve sabit ABD takvimini gösterir. Sinyal ve öneri yoktur. Fiyatlar ağ ister; takvim çevrimdışı çalışır.",
      "ar": "تعرض حقائق عن أعلى/أدنى وجلسات وتقويمًا أمريكيًا ثابتًا لـ BTC وETH والذهب والفضة. لا إشارات ولا توصيات. الأسعار تحتاج شبكة؛ التقويم يعمل دون اتصال.",
      "es": "Muestra hechos de máx./mín., rangos de sesión y un calendario fijo de EE. UU. para BTC, ETH, oro y plata. Sin señales ni recomendaciones. Precios requieren red; el calendario funciona sin conexión.",
      "ru": "Показывает факты макс./мин., диапазоны сессий и статический календарь США для BTC, ETH, золота и серебра. Без сигналов и рекомендаций. Цены нужна сеть; календарь работает офлайн.",
      "pt": "Mostra fatos de máx./mín., faixas de sessão e calendário fixo dos EUA para BTC, ETH, ouro e prata. Sem sinais nem recomendações. Preços precisam de rede; o calendário funciona offline."
    },
    "keywords": {
      "en": [
        "markets today",
        "gold",
        "silver",
        "calendar",
        "session"
      ],
      "de": [
        "markt heute",
        "gold",
        "silber",
        "kalender",
        "session"
      ],
      "tr": [
        "piyasa bugün",
        "altın",
        "gümüş",
        "takvim",
        "seans"
      ],
      "ar": [
        "ما",
        "هي",
        "الأسواق",
        "اليوم"
      ],
      "es": [
        "qué",
        "es",
        "mercados",
        "hoy"
      ],
      "ru": [
        "что",
        "такое",
        "рынки",
        "сегодня"
      ],
      "pt": [
        "que",
        "mercados",
        "hoje"
      ]
    },
    "link": {
      "path": "/markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "Markets today",
        "es": "Markets today",
        "ru": "Markets today",
        "pt": "Markets today"
      }
    },
    "related": [
      "what-is-cpi",
      "prior-day-high",
      "which-session"
    ]
  },
  {
    "id": "what-is-correlation",
    "q": {
      "en": "What is correlation?",
      "de": "Was ist Korrelation?",
      "tr": "Korelasyon nedir?",
      "ar": "ما هو الارتباط؟",
      "es": "¿Qué es la correlación?",
      "ru": "Что такое корреляция?",
      "pt": "O que é correlação?"
    },
    "a": {
      "en": "Correlation (about −1 to +1) describes how similarly two series move together historically. Near +1: they often rose and fell on the same days. Near 0: little shared pattern. Near −1: they often moved opposite. It is a past relationship, not a forecast, and it can change. Lotwise shows no buy/sell advice.",
      "de": "Korrelation (etwa −1 bis +1) beschreibt, wie ähnlich sich zwei Reihen historisch gemeinsam bewegt haben. Nahe +1: oft an denselben Tagen rauf/runter. Nahe 0: wenig gemeinsames Muster. Nahe −1: oft gegenläufig. Das ist eine vergangene Beziehung, keine Vorhersage, und sie kann sich ändern. Lotwise gibt keine Kauf-/Verkaufstipps.",
      "tr": "Korelasyon (yaklaşık −1 ile +1) iki serinin geçmişte ne kadar benzer hareket ettiğini anlatır. +1’e yakın: çoğu aynı gün yükselip düşmüş. 0’a yakın: ortak desen zayıf. −1’e yakın: sıkça ters. Bu geçmiş bir ilişki, tahmin değil; değişebilir. Lotwise alım-satım önerisi vermez.",
      "ar": "الارتباط (حوالي −1 إلى +1) يصف مدى تشابه حركتين تاريخيًا. قرب +1: غالبًا صعدتا وهبطتا في نفس الأيام. قرب 0: نمط مشترك ضعيف. قرب −1: غالبًا متعاكستان. علاقة سابقة وليست تنبؤًا وقد تتغيّر. Lotwise لا يعطي توصيات شراء/بيع.",
      "es": "La correlación (aprox. −1 a +1) describe cuán parecido se movieron dos series en el pasado. Cerca de +1: suelen subir/bajar los mismos días. Cerca de 0: poco patrón común. Cerca de −1: a menudo opuestas. Es una relación pasada, no un pronóstico, y puede cambiar. Lotwise no da consejos de compra/venta.",
      "ru": "Корреляция (примерно −1…+1) описывает, насколько похоже две серии двигались в прошлом. Около +1: часто росли и падали в одни дни. Около 0: мало общего. Около −1: часто наоборот. Это прошлое соотношение, не прогноз; оно может меняться. Lotwise не даёт советов купить/продать.",
      "pt": "Correlação (cerca de −1 a +1) descreve o quão parecido duas séries se moveram no passado. Perto de +1: costumam subir/descer nos mesmos dias. Perto de 0: pouco padrão comum. Perto de −1: muitas vezes opostas. É relação passada, não previsão, e pode mudar. A Lotwise não dá dica de compra/venda."
    },
    "keywords": {
      "en": [
        "what",
        "is",
        "correlation"
      ],
      "de": [
        "was",
        "ist",
        "korrelation"
      ],
      "tr": [
        "korelasyon",
        "nedir"
      ],
      "ar": [
        "ما",
        "هو",
        "الارتباط"
      ],
      "es": [
        "qué",
        "es",
        "la",
        "correlación"
      ],
      "ru": [
        "что",
        "такое",
        "корреляция"
      ],
      "pt": [
        "que",
        "correlação"
      ]
    },
    "link": {
      "href": "markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "الأسواق اليوم",
        "es": "Mercados hoy",
        "ru": "Рынки сегодня",
        "pt": "Mercados hoje"
      }
    },
    "related": [
      "what-is-beta",
      "memecoins-follow-btc",
      "why-alts-fall-harder"
    ]
  },
  {
    "id": "what-is-beta",
    "q": {
      "en": "What is Beta?",
      "de": "Was ist Beta?",
      "tr": "Beta nedir?",
      "ar": "ما هي البيتا؟",
      "es": "¿Qué es la beta?",
      "ru": "Что такое бета?",
      "pt": "O que é beta?"
    },
    "a": {
      "en": "Beta vs BTC estimates how strongly a coin’s daily moves scaled with Bitcoin’s moves in the sample. Beta ≈ 2 means on average about twice the percentage move of BTC (both ways). Higher beta can mean larger swings for the same idea — and with a fixed USDT risk, a smaller position. Past beta is not a promise for the future. No recommendation.",
      "de": "Beta zu BTC schätzt, wie stark sich die Tagesbewegungen eines Coins im Sample mit Bitcoin skaliert haben. Beta ≈ 2 heißt im Schnitt etwa doppelt so große %-Bewegung wie BTC (in beide Richtungen). Höheres Beta kann größere Schwankungen bedeuten – bei festem USDT-Risiko eine kleinere Position. Vergangenes Beta ist keine Zusage für die Zukunft. Keine Empfehlung.",
      "tr": "BTC’ye beta, örneklemde coinin günlük hareketlerinin Bitcoin ile ne kadar ölçeklendiğini tahmin eder. Beta ≈ 2 ≈ ortalama BTC’nin yüzde hareketinin iki katı (her iki yönde). Yüksek beta aynı fikirde daha büyük salınım demek olabilir — sabit USDT riskinde daha küçük pozisyon. Geçmiş beta gelecek garantisi değildir. Tavsiye yok.",
      "ar": "بيتا مقابل BTC تقدّر مدى تضخّم تحركات العملة اليومية مع تحركات Bitcoin في العينة. بيتا ≈ 2 تعني في المتوسط ضعف حركة BTC بالنسبة المئوية (في الاتجاهين). بيتا أعلى قد تعني تقلبات أكبر — ومع مخاطرة USDT ثابتة مركزًا أصغر. البيتا السابقة ليست وعدًا للمستقبل. بلا توصية.",
      "es": "La beta vs BTC estima cuánto se escalaron los movimientos diarios del coin con los de Bitcoin en la muestra. Beta ≈ 2 ≈ el doble del movimiento % de BTC de media (en ambos sentidos). Mayor beta puede implicar más vaivenes; con riesgo fijo en USDT, una posición más pequeña. La beta pasada no promete el futuro. Sin recomendación.",
      "ru": "Бета к BTC оценивает, насколько дневные движения монеты в выборке масштабировались с Bitcoin. Бета ≈ 2 ≈ в среднем вдвое больший % ход BTC (в обе стороны). Более высокая бета может означать большие качели; при фиксированном риске в USDT — меньшую позицию. Прошлая бета не обещание будущего. Без рекомендаций.",
      "pt": "Beta vs BTC estima o quanto os movimentos diários do coin escalaram com o Bitcoin na amostra. Beta ≈ 2 ≈ em média o dobro do movimento % do BTC (nos dois sentidos). Beta maior pode significar mais oscilação; com risco fixo em USDT, posição menor. Beta passada não promete o futuro. Sem recomendação."
    },
    "keywords": {
      "en": [
        "what",
        "is",
        "beta"
      ],
      "de": [
        "was",
        "ist",
        "beta"
      ],
      "tr": [
        "beta",
        "nedir"
      ],
      "ar": [
        "ما",
        "هي",
        "البيتا"
      ],
      "es": [
        "qué",
        "es",
        "la",
        "beta"
      ],
      "ru": [
        "что",
        "такое",
        "бета"
      ],
      "pt": [
        "que",
        "beta"
      ]
    },
    "link": {
      "path": "/calculator/#lesson-11",
      "label": {
        "en": "Lesson 11",
        "de": "Lektion 11",
        "tr": "Ders 11",
        "ar": "الدرس 11",
        "es": "Lección 11",
        "ru": "Урок 11",
        "pt": "Lição 11"
      }
    },
    "related": [
      "what-is-correlation",
      "memecoins-follow-btc",
      "why-alts-fall-harder"
    ]
  },
  {
    "id": "memecoins-follow-btc",
    "q": {
      "en": "Do memecoins rise when BTC rises?",
      "de": "Steigen Memecoins, wenn BTC steigt?",
      "tr": "BTC yükselince memecoinler yükselir mi?",
      "ar": "هل ترتفع الميمكوين عندما يرتفع BTC؟",
      "es": "¿Suben los memecoins cuando sube BTC?",
      "ru": "Растут ли мемкоины, когда растёт BTC?",
      "pt": "Memecoins sobem quando o BTC sobe?"
    },
    "a": {
      "en": "Sometimes their average move on BTC-up days was positive in a past window — and on BTC-down days it was often more negative. That is not “they will rise next time.” Memecoins can decouple, gap, or trend opposite. Lotwise shows both sides from history only. No signal.",
      "de": "Manchmal war ihre Ø-Bewegung an BTC-Plus-Tagen in einem vergangenen Fenster positiv – und an BTC-Minus-Tagen oft stärker negativ. Das heißt nicht „nächstes Mal steigen sie“. Memecoins können entkoppeln, gappen oder gegenläufig laufen. Lotwise zeigt nur beide Seiten aus der Historie. Kein Signal.",
      "tr": "Bazen geçmiş bir pencerede BTC+ günlerinde ortalama hareket pozitif, BTC− günlerinde daha negatif olmuştur. Bu “bir dahaki sefere yükselir” demek değildir. Memecoinler kopabilir, boşluk açabilir veya ters gidebilir. Lotwise yalnızca tarihten iki tarafı gösterir. Sinyal yok.",
      "ar": "أحيانًا كان متوسط حركتها في أيام صعود BTC موجبًا في نافذة سابقة — وفي أيام هبوط BTC غالبًا أكثر سلبية. هذا لا يعني أنها سترتفع في المرة القادمة. قد تنفصل الميمكوين أو تفتح فجوات أو تسير عكسًا. Lotwise يعرض الجانبين من التاريخ فقط. بلا إشارة.",
      "es": "A veces su media en días BTC+ fue positiva en una ventana pasada — y en días BTC− a menudo más negativa. Eso no significa “subirán la próxima vez”. Pueden desacoplarse, hacer gaps o ir al revés. Lotwise solo muestra ambos lados del historial. Sin señal.",
      "ru": "Иногда среднее в дни роста BTC в прошлом окне было плюсом — а в дни падения BTC чаще сильнее минус. Это не значит «в следующий раз вырастут». Мемкоины могут отвязаться, дать гэп или идти против. Lotwise показывает только обе стороны истории. Без сигнала.",
      "pt": "Às vezes a média em dias BTC+ foi positiva numa janela passada — e em dias BTC− muitas vezes mais negativa. Isso não quer dizer “vão subir na próxima”. Podem desacoplar, abrir gap ou ir ao contrário. A Lotwise só mostra os dois lados do histórico. Sem sinal."
    },
    "keywords": {
      "en": [
        "do",
        "memecoins",
        "rise",
        "when",
        "btc",
        "rises"
      ],
      "de": [
        "steigen",
        "memecoins",
        "wenn",
        "btc",
        "steigt"
      ],
      "tr": [
        "btc",
        "yükselince",
        "memecoinler",
        "yükselir",
        "mi"
      ],
      "ar": [
        "هل",
        "ترتفع",
        "الميمكوين",
        "عندما",
        "يرتفع",
        "btc"
      ],
      "es": [
        "suben",
        "los",
        "memecoins",
        "cuando",
        "sube",
        "btc"
      ],
      "ru": [
        "растут",
        "ли",
        "мемкоины",
        "когда",
        "растёт",
        "btc"
      ],
      "pt": [
        "memecoins",
        "sobem",
        "quando",
        "btc",
        "sobe"
      ]
    },
    "link": {
      "href": "markets/",
      "label": {
        "en": "Markets today",
        "de": "Markt heute",
        "tr": "Piyasa bugün",
        "ar": "الأسواق اليوم",
        "es": "Mercados hoy",
        "ru": "Рынки сегодня",
        "pt": "Mercados hoje"
      }
    },
    "related": [
      "what-is-correlation",
      "what-is-beta",
      "why-alts-fall-harder"
    ]
  },
  {
    "id": "why-alts-fall-harder",
    "q": {
      "en": "Why do altcoins fall harder?",
      "de": "Warum fallen Altcoins stärker?",
      "tr": "Altcoinler neden daha sert düşer?",
      "ar": "لماذا تهبط العملات البديلة بقوة أكبر؟",
      "es": "¿Por qué caen más fuerte los altcoins?",
      "ru": "Почему альткоины падают сильнее?",
      "pt": "Por que altcoins caem mais forte?"
    },
    "a": {
      "en": "Many alts have shown higher beta vs BTC in past samples: when BTC fell, their average daily drop was larger — and on BTC-up days their average rise was often larger too. Liquidity, narrative and leverage can amplify both directions. History is not destiny; risk per trade in USDT still sets size. No advice on which coin to trade.",
      "de": "Viele Alts hatten in vergangenen Samples höheres Beta zu BTC: Fiel BTC, war ihr Ø-Tagesverlust größer – an BTC-Plus-Tagen oft auch der Ø-Anstieg. Liquidität, Narrative und Hebel können beide Richtungen verstärken. Historie ist keine Garantie; das USDT-Risiko pro Trade setzt weiter die Größe. Kein Rat, welchen Coin man handeln soll.",
      "tr": "Birçok alt, geçmiş örneklemlerde BTC’ye daha yüksek beta göstermiştir: BTC düşünce ortalama günlük düşüşleri daha büyük — BTC+ günlerinde yükselişleri de sıkça daha büyük. Likidite, narratif ve kaldıraç iki yönü de büyütebilir. Tarih kader değildir; işlem başına USDT riski boyutu belirler. Hangi coinin işlemeyeceği konusunda tavsiye yok.",
      "ar": "كثير من العملات البديلة أظهرت بيتا أعلى مقابل BTC في عينات سابقة: عندما هبط BTC كان متوسط هبوطها اليومي أكبر — وفي أيام صعود BTC غالبًا متوسط صعودها أكبر أيضًا. السيولة والسرد والرافعة قد تضخّم الاتجاهين. التاريخ ليس قدرًا؛ مخاطرة USDT لكل صفقة تحدّد الحجم. بلا نصيحة عن أي عملة تتداول.",
      "es": "Muchos alts han mostrado beta más alta vs BTC en muestras pasadas: cuando BTC caía, su media diaria bajaba más — y en días BTC+ a menudo subían más. Liquidez, narrativa y apalancamiento pueden amplificar ambos lados. La historia no es destino; el riesgo en USDT por trade sigue fijando el tamaño. Sin consejo sobre qué coin operar.",
      "ru": "У многих альтов в прошлых выборках бета к BTC выше: когда BTC падал, средний дневной минус был больше — и в дни роста BTC средний плюс тоже часто больше. Ликвидность, нарратив и плечо усиливают обе стороны. История не судьба; риск в USDT на сделку по-прежнему задаёт размер. Без совета, какой монетой торговать.",
      "pt": "Muitos alts tiveram beta maior vs BTC em amostras passadas: quando o BTC caía, a média diária caía mais — e em dias BTC+ a alta média também costumava ser maior. Liquidez, narrativa e alavancagem amplificam os dois lados. História não é destino; o risco em USDT por trade ainda define o tamanho. Sem conselho sobre qual coin operar."
    },
    "keywords": {
      "en": [
        "why",
        "do",
        "altcoins",
        "fall",
        "harder"
      ],
      "de": [
        "warum",
        "fallen",
        "altcoins",
        "stärker"
      ],
      "tr": [
        "altcoinler",
        "neden",
        "daha",
        "sert",
        "düşer"
      ],
      "ar": [
        "لماذا",
        "تهبط",
        "العملات",
        "البديلة",
        "بقوة",
        "أكبر"
      ],
      "es": [
        "por",
        "qué",
        "caen",
        "más",
        "fuerte",
        "los",
        "altcoins"
      ],
      "ru": [
        "почему",
        "альткоины",
        "падают",
        "сильнее"
      ],
      "pt": [
        "por",
        "que",
        "altcoins",
        "caem",
        "mais",
        "forte"
      ]
    },
    "link": {
      "path": "/calculator/#lesson-11",
      "label": {
        "en": "Lesson 11",
        "de": "Lektion 11",
        "tr": "Ders 11",
        "ar": "الدرس 11",
        "es": "Lección 11",
        "ru": "Урок 11",
        "pt": "Lição 11"
      }
    },
    "related": [
      "what-is-beta",
      "what-is-correlation",
      "memecoins-follow-btc"
    ]
  },
  {
    "id": "learn-fvg",
    "q": {
      "en": "What is an FVG?",
      "de": "Was ist ein FVG?",
      "tr": "FVG nedir?",
      "ar": "ما هو FVG؟",
      "es": "¿Qué es un FVG?",
      "ru": "Что такое FVG?",
      "pt": "O que é um FVG?"
    },
    "a": {
      "en": "An FVG (Fair Value Gap) is a 3-candle imbalance: bull when High(c1) < Low(c3), bear when Low(c1) > High(c3). Price often retests or fills the zone; filled means the entire zone was traversed. See Learn stage 4 · FVG – this is not a signal.",
      "de": "Ein FVG (Fair Value Gap) ist eine 3-Kerzen-Imbalance: bullisch bei High(c1) < Low(c3), bärisch bei Low(c1) > High(c3). Preis testet die Zone oft erneut oder füllt sie; gefüllt = gesamte Zone durchlaufen. Siehe Lernen Kapitel 7 – kein Signal.",
      "tr": "FVG (Fair Value Gap) 3 mumluk bir dengesizliktir: bull için High(c1) < Low(c3), bear için Low(c1) > High(c3). Fiyat sıkça retest eder veya doldurur; dolu = tüm bölge geçilmiştir. Öğren bölüm 7 – sinyal değil.",
      "ar": "FVG (Fair Value Gap) عدم توازن من 3 شموع: صاعد عندما High(c1) < Low(c3)، وهابط عندما Low(c1) > High(c3). السعر غالبًا يعيد الاختبار أو يملأ؛ ممتلئ = اجتياز المنطقة بالكامل. انظر تعلّم الفصل 7 – ليست إشارة.",
      "es": "Un FVG (Fair Value Gap) es un desequilibrio de 3 velas: alcista si High(c1) < Low(c3), bajista si Low(c1) > High(c3). El precio suele retestear o llenar; lleno = se atravesó toda la zona. Ver Aprender capítulo 7 – no es una señal.",
      "ru": "FVG (Fair Value Gap) — 3-свечной дисбаланс: бычий при High(c1) < Low(c3), медвежий при Low(c1) > High(c3). Цена часто ретестит или заполняет; заполнено = пройдена вся зона. См. Обучение, глава 7 – не сигнал.",
      "pt": "Um FVG (Fair Value Gap) é um desequilíbrio de 3 candles: alta quando High(c1) < Low(c3), baixa quando Low(c1) > High(c3). O preço costuma retestar ou preencher; preenchido = zona inteira atravessada. Ver Aprender capítulo 7 – não é sinal."
    },
    "keywords": {
      "en": [
        "fvg",
        "fair value gap",
        "imbalance",
        "gap"
      ],
      "de": [
        "fvg",
        "fair value gap",
        "imbalance",
        "lücke"
      ],
      "tr": [
        "fvg",
        "fair value gap",
        "boşluk"
      ],
      "ar": [
        "fvg",
        "فجوة"
      ],
      "es": [
        "fvg",
        "fair value gap",
        "hueco"
      ],
      "ru": [
        "fvg",
        "гэп",
        "дисбаланс"
      ],
      "pt": [
        "fvg",
        "fair value gap",
        "gap"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-6",
      "label": {
        "en": "Learn · FVG",
        "de": "Lernen · FVG",
        "tr": "Öğren · FVG",
        "ar": "تعلّم · FVG",
        "es": "Aprender · FVG",
        "ru": "Обучение · FVG",
        "pt": "Aprender · FVG"
      }
    },
    "related": [
      "learn-bos",
      "no-signals"
    ]
  },
  {
    "id": "learn-bos",
    "q": {
      "en": "What is BOS?",
      "de": "Was ist BOS?",
      "tr": "BOS nedir?",
      "ar": "ما هو BOS؟",
      "es": "¿Qué es BOS?",
      "ru": "Что такое BOS?",
      "pt": "O que é BOS?"
    },
    "a": {
      "en": "BOS (Break of Structure) is a candle Close beyond the last swing high (uptrend) or last swing low (downtrend). A wick alone is not BOS. It means a trend-continuation idea – not a trade signal. Learn stage 4 · BOS.",
      "de": "BOS (Break of Structure) ist ein Kerzen-Close jenseits des letzten Swing High (Aufwärtstrend) bzw. Swing Low (Abwärtstrend). Ein Docht allein ist kein BOS. Es ist eine Trendfortsetzungs-Idee – kein Signal. Lernen Kapitel 4.",
      "tr": "BOS (Break of Structure), yükselişte son swing high veya düşüşte son swing low ötesinde kapanıştır. Fitil tek başına BOS değildir. Trend devamı fikridir – sinyal değil. Öğren bölüm 4.",
      "ar": "BOS (Break of Structure) هو إغلاق شمعة بعد آخر Swing high (صاعد) أو Swing low (هابط). الذيل وحده ليس BOS. يعني فكرة استمرار الاتجاه – ليست إشارة. تعلّم الفصل 4.",
      "es": "BOS (Break of Structure) es un Close más allá del último swing high (alcista) o swing low (bajista). Una mecha sola no es BOS. Es idea de continuación – no una señal. Aprender capítulo 4.",
      "ru": "BOS (Break of Structure) — Close за последним swing high (рост) или swing low (падение). Одна тень — не BOS. Идея продолжения тренда – не сигнал. Обучение, глава 4.",
      "pt": "BOS (Break of Structure) é um Close além do último swing high (alta) ou swing low (baixa). Pavio sozinho não é BOS. É ideia de continuação – não sinal. Aprender capítulo 4."
    },
    "keywords": {
      "en": [
        "bos",
        "break of structure",
        "structure break"
      ],
      "de": [
        "bos",
        "break of structure",
        "struktur"
      ],
      "tr": [
        "bos",
        "break of structure"
      ],
      "ar": [
        "bos",
        "هيكل"
      ],
      "es": [
        "bos",
        "break of structure"
      ],
      "ru": [
        "bos",
        "структура"
      ],
      "pt": [
        "bos",
        "break of structure"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-2",
      "label": {
        "en": "Learn · BOS",
        "de": "Lernen · BOS",
        "tr": "Öğren · BOS",
        "ar": "تعلّم · BOS",
        "es": "Aprender · BOS",
        "ru": "Обучение · BOS",
        "pt": "Aprender · BOS"
      }
    },
    "related": [
      "learn-choch",
      "no-signals"
    ]
  },
  {
    "id": "learn-choch",
    "q": {
      "en": "What is CHoCH?",
      "de": "Was ist CHoCH?",
      "tr": "CHoCH nedir?",
      "ar": "ما هو CHoCH؟",
      "es": "¿Qué es CHoCH?",
      "ru": "Что такое CHoCH?",
      "pt": "O que é CHoCH?"
    },
    "a": {
      "en": "CHoCH (Change of Character) is the first Close against the trend: in an uptrend, Close below the last HL; in a downtrend, Close above the last LH. It is the first sign the trend may reverse – not confirmation. Learn stage 4 · CHoCH.",
      "de": "CHoCH (Change of Character) ist der erste Close gegen den Trend: im Aufwärtstrend Close unter dem letzten HL; im Abwärtstrend Close über dem letzten LH. Erstes Zeichen möglicher Umkehr – keine Bestätigung. Lernen Kapitel 5.",
      "tr": "CHoCH (Change of Character), trende karşı ilk Close’tur: yükselişte son HL altı; düşüşte son LH üstü. Trend dönebilir uyarısı – onay değil. Öğren bölüm 5.",
      "ar": "CHoCH (Change of Character) هو أول إغلاق ضد الاتجاه: في الصاعد تحت آخر HL؛ وفي الهابط فوق آخر LH. أول علامة أن الاتجاه قد ينعكس – ليست تأكيدًا. تعلّم الفصل 5.",
      "es": "CHoCH (Change of Character) es el primer Close contra la tendencia: en alcista bajo el último HL; en bajista sobre el último LH. Primera señal de posible giro – no confirmación. Aprender capítulo 5.",
      "ru": "CHoCH (Change of Character) — первый Close против тренда: в росте ниже последнего HL; в падении выше последнего LH. Первый признак возможного разворота – не подтверждение. Обучение, глава 5.",
      "pt": "CHoCH (Change of Character) é o primeiro Close contra a tendência: na alta abaixo do último HL; na baixa acima do último LH. Primeiro sinal de possível inversão – não confirmação. Aprender capítulo 5."
    },
    "keywords": {
      "en": [
        "choch",
        "change of character"
      ],
      "de": [
        "choch",
        "change of character"
      ],
      "tr": [
        "choch",
        "change of character"
      ],
      "ar": [
        "choch"
      ],
      "es": [
        "choch",
        "change of character"
      ],
      "ru": [
        "choch"
      ],
      "pt": [
        "choch",
        "change of character"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-3",
      "label": {
        "en": "Learn · CHoCH",
        "de": "Lernen · CHoCH",
        "tr": "Öğren · CHoCH",
        "ar": "تعلّم · CHoCH",
        "es": "Aprender · CHoCH",
        "ru": "Обучение · CHoCH",
        "pt": "Aprender · CHoCH"
      }
    },
    "related": [
      "learn-bos",
      "no-signals"
    ]
  },
  {
    "id": "learn-order-block",
    "q": {
      "en": "What is an Order Block?",
      "de": "Was ist ein Order Block?",
      "tr": "Order Block nedir?",
      "ar": "ما هو Order Block؟",
      "es": "¿Qué es un Order Block?",
      "ru": "Что такое Order Block?",
      "pt": "O que é um Order Block?"
    },
    "a": {
      "en": "An Order Block is the last opposite-color candle before a strong move that caused BOS (often the last red before a bullish BOS). The zone is that candle’s High–Low. It maps a possible area – not a buy/sell call. Learn stage 4 · Order Block.",
      "de": "Ein Order Block ist die letzte Gegenfarbe vor der starken Bewegung mit BOS (oft die letzte rote vor bullischem BOS). Zone = High–Low dieser Kerze. Mögliche Zone – kein Kauf-/Verkaufsruf. Lernen Kapitel 8.",
      "tr": "Order Block, BOS yaratan güçlü hareketten önceki son zıt renk mumdur (sıkça bull BOS öncesi son kırmızı). Bölge = High–Low. Olası alan haritası – al/sat değil. Öğren bölüm 8.",
      "ar": "Order Block هو آخر شمعة بلون معاكس قبل الحركة القوية التي سببت BOS (غالبًا آخر حمراء قبل BOS صاعد). المنطقة = High–Low. خريطة منطقة محتملة – ليست توصية. تعلّم الفصل 8.",
      "es": "Un Order Block es la última vela de color opuesto antes del movimiento fuerte con BOS (a menudo la última roja antes de un BOS alcista). Zona = High–Low. Mapa de zona posible – no compra/venta. Aprender capítulo 8.",
      "ru": "Order Block — последняя свеча противоположного цвета перед сильным ходом с BOS (часто последняя красная перед бычьим BOS). Зона = High–Low. Карта возможной зоны – не призыв купить/продать. Обучение, глава 8.",
      "pt": "Order Block é o último candle de cor oposta antes do movimento forte com BOS (muitas vezes o último vermelho antes de um BOS de alta). Zona = High–Low. Mapa de zona possível – não compra/venda. Aprender capítulo 8."
    },
    "keywords": {
      "en": [
        "order block",
        "ob",
        "block"
      ],
      "de": [
        "order block",
        "ob"
      ],
      "tr": [
        "order block",
        "ob"
      ],
      "ar": [
        "order block",
        "ob"
      ],
      "es": [
        "order block",
        "ob"
      ],
      "ru": [
        "order block",
        "ob"
      ],
      "pt": [
        "order block",
        "ob"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-7",
      "label": {
        "en": "Learn · Order Block",
        "de": "Lernen · Order Block",
        "tr": "Öğren · Order Block",
        "ar": "تعلّم · Order Block",
        "es": "Aprender · Order Block",
        "ru": "Обучение · Order Block",
        "pt": "Aprender · Order Block"
      }
    },
    "related": [
      "learn-fvg",
      "no-signals"
    ]
  },
  {
    "id": "learn-sweep",
    "q": {
      "en": "What is a Sweep?",
      "de": "Was ist ein Sweep?",
      "tr": "Sweep nedir?",
      "ar": "ما هو Sweep؟",
      "es": "¿Qué es un Sweep?",
      "ru": "Что такое Sweep?",
      "pt": "O que é um Sweep?"
    },
    "a": {
      "en": "A Sweep is a wick beyond liquidity (equal highs/lows or swing highs/lows) that then closes back inside. Lesson: don’t put your stop exactly on those obvious highs and lows. Learn stage 4 · Sweep – not a signal.",
      "de": "Ein Sweep ist ein Docht jenseits der Liquidität (Equal Highs/Lows oder Swing Highs/Lows), der dann wieder innen schließt. Lehre: Stop nicht genau auf diese offensichtlichen Extreme setzen. Lernen Kapitel 6 – kein Signal.",
      "tr": "Sweep, likidite (equal high/low veya swing high/low) ötesine fitil atıp içeri kapanmaktır. Ders: stop’u tam o bariz uçlara koymayın. Öğren bölüm 6 – sinyal değil.",
      "ar": "الـ Sweep ذيل يتجاوز السيولة (القمم/القيعان المتساوية أو الـ Swings) ثم يغلق داخلاً. الدرس: لا تضع الستوب تمامًا على تلك الأطراف الواضحة. تعلّم الفصل 6 – ليست إشارة.",
      "es": "Un Sweep es una mecha más allá de la liquidez (equal highs/lows o swings) que luego cierra dentro. Lección: no pongas el stop justo en esos extremos obvios. Aprender capítulo 6 – no es una señal.",
      "ru": "Sweep — тень за ликвидностью (equal highs/lows или swings) с закрытием обратно внутрь. Урок: не ставьте стоп ровно на эти очевидные экстремумы. Обучение, глава 6 – не сигнал.",
      "pt": "Sweep é um pavio além da liquidez (equal highs/lows ou swings) que depois fecha por dentro. Lição: não coloque o stop exatamente nesses extremos óbvios. Aprender capítulo 6 – não é sinal."
    },
    "keywords": {
      "en": [
        "sweep",
        "liquidity grab",
        "stop hunt"
      ],
      "de": [
        "sweep",
        "liquidität"
      ],
      "tr": [
        "sweep",
        "likidite"
      ],
      "ar": [
        "sweep",
        "سيولة"
      ],
      "es": [
        "sweep",
        "liquidez"
      ],
      "ru": [
        "sweep",
        "ликвидность"
      ],
      "pt": [
        "sweep",
        "liquidez"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-4",
      "label": {
        "en": "Learn · Sweep",
        "de": "Lernen · Sweep",
        "tr": "Öğren · Sweep",
        "ar": "تعلّم · Sweep",
        "es": "Aprender · Sweep",
        "ru": "Обучение · Sweep",
        "pt": "Aprender · Sweep"
      }
    },
    "related": [
      "learn-liquidity",
      "no-signals"
    ]
  },
  {
    "id": "learn-liquidity",
    "q": {
      "en": "What is liquidity in this Learn sense?",
      "de": "Was bedeutet Liquidität in Lernen?",
      "tr": "Öğren’de likidite ne demek?",
      "ar": "ماذا تعني السيولة في تعلّم؟",
      "es": "¿Qué es liquidez en Aprender?",
      "ru": "Что такое ликвидность в Обучении?",
      "pt": "O que é liquidez em Aprender?"
    },
    "a": {
      "en": "Here liquidity means stops resting above equal highs / swing highs and below equal lows / swing lows. Sweeps often take that pool. Learn stage 4 · Liquidity – informational only.",
      "de": "Hier meint Liquidität Stops oberhalb Equal Highs / Swing Highs und unterhalb Equal Lows / Swing Lows. Sweeps nehmen diesen Pool oft. Lernen Kapitel 6 – nur Information.",
      "tr": "Burada likidite, equal high / swing high üstünde ve equal low / swing low altında duran stop’lardır. Sweep’ler bu havuzu sık alır. Öğren bölüm 6 – yalnızca bilgi.",
      "ar": "هنا السيولة تعني الستوبات فوق القمم المتساوية / Swing highs وتحت القيعان المتساوية / Swing lows. الـ Sweeps غالبًا تأخذ هذا التجمع. تعلّم الفصل 6 – للمعلومات فقط.",
      "es": "Aquí liquidez son stops sobre equal highs / swing highs y bajo equal lows / swing lows. Los sweeps suelen tomar ese pool. Aprender capítulo 6 – solo información.",
      "ru": "Здесь ликвидность — стопы выше equal highs / swing highs и ниже equal lows / swing lows. Sweep часто забирает этот пул. Обучение, глава 6 – только информация.",
      "pt": "Aqui liquidez são stops acima de equal highs / swing highs e abaixo de equal lows / swing lows. Sweeps costumam tomar esse pool. Aprender capítulo 6 – só informação."
    },
    "keywords": {
      "en": [
        "liquidity",
        "equal highs",
        "equal lows"
      ],
      "de": [
        "liquidität",
        "equal highs",
        "equal lows"
      ],
      "tr": [
        "likidite",
        "equal highs",
        "equal lows"
      ],
      "ar": [
        "سيولة",
        "liquidity"
      ],
      "es": [
        "liquidez",
        "equal highs"
      ],
      "ru": [
        "ликвидность",
        "equal highs"
      ],
      "pt": [
        "liquidez",
        "equal highs"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-4",
      "label": {
        "en": "Learn · Liquidity",
        "de": "Lernen · Liquidität",
        "tr": "Öğren · Likidite",
        "ar": "تعلّم · السيولة",
        "es": "Aprender · Liquidez",
        "ru": "Обучение · Ликвидность",
        "pt": "Aprender · Liquidez"
      }
    },
    "related": [
      "learn-sweep",
      "no-signals"
    ]
  },
  {
    "id": "learn-hh-hl",
    "q": {
      "en": "What are HH, HL, LH and LL?",
      "de": "Was bedeuten HH, HL, LH und LL?",
      "tr": "HH, HL, LH ve LL nedir?",
      "ar": "ماذا تعني HH وHL وLH وLL؟",
      "es": "¿Qué son HH, HL, LH y LL?",
      "ru": "Что такое HH, HL, LH и LL?",
      "pt": "O que são HH, HL, LH e LL?"
    },
    "a": {
      "en": "They label swings: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Uptrend = HH + HL; downtrend = LH + LL; otherwise sideways. Learn stage 4 · Swings.",
      "de": "Sie labeln Swings: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Aufwärtstrend = HH + HL; Abwärtstrend = LH + LL; sonst seitwärts. Lernen Kapitel 3.",
      "tr": "Swing etiketleridir: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Yükseliş = HH + HL; düşüş = LH + LL; aksi yatay. Öğren bölüm 3.",
      "ar": "تسميات للـ Swings: higher high (HH) وhigher low (HL) وlower high (LH) وlower low (LL). الصاعد = HH + HL؛ الهابط = LH + LL؛ وإلا عرضي. تعلّم الفصل 3.",
      "es": "Etiquetan swings: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Alcista = HH + HL; bajista = LH + LL; si no, lateral. Aprender capítulo 3.",
      "ru": "Метки swing: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Рост = HH + HL; падение = LH + LL; иначе боковик. Обучение, глава 3.",
      "pt": "Rotulam swings: higher high (HH), higher low (HL), lower high (LH), lower low (LL). Alta = HH + HL; baixa = LH + LL; senão, lateral. Aprender capítulo 3."
    },
    "keywords": {
      "en": [
        "hh",
        "hl",
        "lh",
        "ll",
        "higher high",
        "structure"
      ],
      "de": [
        "hh",
        "hl",
        "lh",
        "ll",
        "marktstruktur"
      ],
      "tr": [
        "hh",
        "hl",
        "lh",
        "ll",
        "yapı"
      ],
      "ar": [
        "hh",
        "hl",
        "lh",
        "ll"
      ],
      "es": [
        "hh",
        "hl",
        "lh",
        "ll",
        "estructura"
      ],
      "ru": [
        "hh",
        "hl",
        "lh",
        "ll",
        "структура"
      ],
      "pt": [
        "hh",
        "hl",
        "lh",
        "ll",
        "estrutura"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-1",
      "label": {
        "en": "Learn · Structure",
        "de": "Lernen · Struktur",
        "tr": "Öğren · Yapı",
        "ar": "تعلّم · الهيكل",
        "es": "Aprender · Estructura",
        "ru": "Обучение · Структура",
        "pt": "Aprender · Estrutura"
      }
    },
    "related": [
      "learn-bos",
      "no-signals"
    ]
  },
  {
    "id": "learn-buy-fvg-refuse",
    "q": {
      "en": "Should I buy the FVG?",
      "de": "Soll ich das FVG kaufen?",
      "tr": "FVG’yi almalı mıyım?",
      "ar": "هل أشتري الـ FVG؟",
      "es": "¿Debo comprar el FVG?",
      "ru": "Стоит ли покупать FVG?",
      "pt": "Devo comprar o FVG?"
    },
    "a": {
      "en": "No. Lotwise does not give buy or sell recommendations or trading signals. Learn explains chart concepts only. Use the calculator to size risk if you already have your own plan.",
      "de": "Nein. Lotwise gibt keine Kauf-/Verkaufsempfehlungen und keine Trading-Signale. Lernen erklärt nur Chart-Konzepte. Nutze den Rechner für die Risikogröße, wenn du schon einen eigenen Plan hast.",
      "tr": "Hayır. Lotwise alım-satım önerisi veya sinyal vermez. Öğren yalnızca grafik kavramlarını açıklar. Kendi planınız varsa risk boyutu için hesaplayıcıyı kullanın.",
      "ar": "لا. لا يقدّم Lotwise توصيات شراء أو بيع ولا إشارات تداول. تعلّم يشرح مفاهيم الرسم فقط. استخدم الحاسبة لتحديد المخاطرة إن كان لديك خطتك الخاصة.",
      "es": "No. Lotwise no da recomendaciones de compra/venta ni señales. Aprender solo explica conceptos de gráfico. Usa la calculadora para dimensionar riesgo si ya tienes tu propio plan.",
      "ru": "Нет. Lotwise не даёт рекомендаций купить/продать и не даёт сигналов. Обучение объясняет только понятия графика. Используйте калькулятор для размера риска, если у вас уже есть свой план.",
      "pt": "Não. O Lotwise não dá recomendações de compra/venda nem sinais. Aprender só explica conceitos de gráfico. Use a calculadora para dimensionar risco se você já tem o próprio plano."
    },
    "keywords": {
      "en": [
        "buy the fvg",
        "should i buy",
        "buy fvg",
        "sell fvg",
        "signal"
      ],
      "de": [
        "fvg kaufen",
        "soll ich kaufen",
        "signal"
      ],
      "tr": [
        "fvg al",
        "almalı mıyım",
        "sinyal"
      ],
      "ar": [
        "أشتري",
        "fvg",
        "إشارة"
      ],
      "es": [
        "comprar fvg",
        "debo comprar",
        "señal"
      ],
      "ru": [
        "купить fvg",
        "покупать",
        "сигнал"
      ],
      "pt": [
        "comprar fvg",
        "devo comprar",
        "sinal"
      ]
    },
    "link": {
      "path": "/learn/4/#ch-4-6",
      "label": {
        "en": "Learn · FVG",
        "de": "Lernen · FVG",
        "tr": "Öğren · FVG",
        "ar": "تعلّم · FVG",
        "es": "Aprender · FVG",
        "ru": "Обучение · FVG",
        "pt": "Aprender · FVG"
      }
    },
    "related": [
      "no-signals",
      "learn-fvg"
    ]
  },
  {
    "id": "lesson-12",
    "q": {
      "en": "Where can I learn market structure terms?",
      "de": "Wo lerne ich Marktstruktur-Begriffe?",
      "tr": "Piyasa yapısı terimlerini nerede öğrenebilirim?",
      "ar": "أين أتعلّم مصطلحات هيكل السوق؟",
      "es": "¿Dónde aprendo términos de estructura?",
      "ru": "Где изучить термины структуры рынка?",
      "pt": "Onde aprender termos de estrutura?"
    },
    "a": {
      "en": "Open the Learn course (10 stages): basics, charts, indicators, market structure, sessions, risk and safety, plus Replay practice. Homepage lesson 12 points there too.",
      "de": "Öffne den Lernen-Kurs (10 Stufen): Basics, Charts, Indikatoren, Marktstruktur, Sessions, Risiko und Sicherheit plus Replay-Übung. Lektion 12 auf der Startseite verweist ebenfalls dorthin.",
      "tr": "Öğren kursunu açın (10 aşama): temeller, grafikler, göstergeler, piyasa yapısı, seanslar, risk ve güvenlik; Replay pratiği de var. Ana sayfa ders 12 de oraya yönlendirir.",
      "ar": "افتح دورة تعلّم (10 مراحل): الأساسيات والرسوم والمؤشرات وهيكل السوق والجلسات والمخاطر والأمان مع تمرين Replay. الدرس 12 في الصفحة الرئيسية يشير إليها أيضًا.",
      "es": "Abre el curso Aprender (10 etapas): bases, gráficos, indicadores, estructura, sesiones, riesgo y seguridad, con práctica en Replay. La lección 12 de la home también enlaza allí.",
      "ru": "Откройте курс Обучение (10 ступеней): основы, графики, индикаторы, структура, сессии, риск и безопасность плюс Replay. Урок 12 на главной тоже ведёт туда.",
      "pt": "Abra o curso Aprender (10 etapas): bases, gráficos, indicadores, estrutura, sessões, risco e segurança, com prática no Replay. A lição 12 da home também aponta para lá."
    },
    "keywords": {
      "en": [
        "lesson 12",
        "market structure",
        "smart money",
        "learn"
      ],
      "de": [
        "lektion 12",
        "marktstruktur",
        "smart money",
        "lernen"
      ],
      "tr": [
        "ders 12",
        "piyasa yapısı",
        "öğren"
      ],
      "ar": [
        "درس 12",
        "هيكل",
        "تعلّم"
      ],
      "es": [
        "lección 12",
        "estructura",
        "aprender"
      ],
      "ru": [
        "урок 12",
        "структура",
        "обучение"
      ],
      "pt": [
        "lição 12",
        "estrutura",
        "aprender"
      ]
    },
    "link": {
      "path": "/learn/",
      "label": {
        "en": "Learn",
        "de": "Lernen",
        "tr": "Öğren",
        "ar": "تعلّم",
        "es": "Aprender",
        "ru": "Обучение",
        "pt": "Aprender"
      }
    },
    "related": [
      "learn-fvg",
      "no-signals"
    ]
  },
  {
    "id": "learn-rsi",
    "q": {
      "en": "What is RSI?",
      "de": "Was ist RSI?",
      "tr": "RSI nedir?",
      "ar": "ما هو RSI؟",
      "es": "¿Qué es el RSI?",
      "ru": "Что такое RSI?",
      "pt": "O que é o RSI?"
    },
    "a": {
      "en": "RSI(14) measures recent gains vs losses on a 0–100 scale. Classic labels use >70 / <30, but trends can keep RSI extreme. See Learn stage 3 – not a signal.",
      "de": "RSI(14) misst jüngste Gewinne vs Verluste auf 0–100. Klassisch >70 / <30, aber Trends können RSI extrem halten. Siehe Lernen Stufe 3 – kein Signal.",
      "tr": "RSI(14) son kazanç/kayıpları 0–100 ölçeğinde ölçer. Klasik >70 / <30; trendler RSI’yi ekstrem tutabilir. Öğren aşama 3 – sinyal değil.",
      "ar": "RSI(14) يقيس المكاسب/الخسائر الأخيرة على مقياس 0–100. التصنيفات الكلاسيكية >70 / <30 وقد يبقى متطرفًا في الاتجاهات. انظر تعلّم المرحلة 3 – ليست إشارة.",
      "es": "RSI(14) mide ganancias vs pérdidas recientes en 0–100. Clásico >70 / <30; en tendencias puede quedarse extremo. Ver Aprender etapa 3 – no es señal.",
      "ru": "RSI(14) сравнивает недавние рост/падения на шкале 0–100. Классика >70 / <30; в тренде может долго оставаться экстремальным. См. Обучение ступень 3 – не сигнал.",
      "pt": "RSI(14) mede ganhos vs perdas recentes em 0–100. Clássico >70 / <30; em tendências pode ficar extremo. Ver Aprender etapa 3 – não é sinal."
    },
    "keywords": {
      "en": [
        "rsi",
        "overbought",
        "oversold"
      ],
      "de": [
        "rsi",
        "overbought",
        "oversold"
      ],
      "tr": [
        "rsi"
      ],
      "ar": [
        "rsi"
      ],
      "es": [
        "rsi"
      ],
      "ru": [
        "rsi"
      ],
      "pt": [
        "rsi"
      ]
    },
    "link": {
      "path": "/learn/3/#ch-3-2",
      "label": {
        "en": "Learn · RSI",
        "de": "Lernen · RSI",
        "tr": "Öğren · RSI",
        "ar": "تعلّم · RSI",
        "es": "Aprender · RSI",
        "ru": "Обучение · RSI",
        "pt": "Aprender · RSI"
      }
    }
  },
  {
    "id": "learn-atr",
    "q": {
      "en": "What is ATR?",
      "de": "Was ist ATR?",
      "tr": "ATR nedir?",
      "ar": "ما هو ATR؟",
      "es": "¿Qué es el ATR?",
      "ru": "Что такое ATR?",
      "pt": "O que é o ATR?"
    },
    "a": {
      "en": "ATR(14) measures typical range / volatility. Mentions of 1–2×ATR stops in Learn are examples for study only – not advice. Stage 3.",
      "de": "ATR(14) misst typische Range / Volatilität. 1–2×ATR-Stops in Lernen sind nur Lernbeispiele – keine Empfehlung. Stufe 3.",
      "tr": "ATR(14) tipik range / volatilite ölçer. Öğren’deki 1–2×ATR stop örnekleri yalnızca çalışma içindir – tavsiye değil. Aşama 3.",
      "ar": "ATR(14) يقيس المدى النموذجي / التقلب. إشارات 1–2×ATR في تعلّم أمثلة للدراسة فقط – ليست نصيحة. المرحلة 3.",
      "es": "ATR(14) mide el rango típico / volatilidad. Las menciones de stops 1–2×ATR en Aprender son solo ejemplos de estudio – no consejo. Etapa 3.",
      "ru": "ATR(14) измеряет типичный диапазон / волатильность. Упоминания стопов 1–2×ATR в Обучении — только учебные примеры. Ступень 3.",
      "pt": "ATR(14) mede o range típico / volatilidade. Menções a stops 1–2×ATR em Aprender são só exemplos de estudo – não conselho. Etapa 3."
    },
    "keywords": {
      "en": [
        "atr",
        "volatility",
        "average true range"
      ],
      "de": [
        "atr",
        "volatilität"
      ],
      "tr": [
        "atr"
      ],
      "ar": [
        "atr"
      ],
      "es": [
        "atr"
      ],
      "ru": [
        "atr"
      ],
      "pt": [
        "atr"
      ]
    },
    "link": {
      "path": "/learn/3/#ch-3-5",
      "label": {
        "en": "Learn · ATR",
        "de": "Lernen · ATR",
        "tr": "Öğren · ATR",
        "ar": "تعلّم · ATR",
        "es": "Aprender · ATR",
        "ru": "Обучение · ATR",
        "pt": "Aprender · ATR"
      }
    }
  },
  {
    "id": "learn-api-keys",
    "q": {
      "en": "Does Lotwise need API keys?",
      "de": "Braucht Lotwise API-Keys?",
      "tr": "Lotwise API anahtarı ister mi?",
      "ar": "هل يحتاج Lotwise مفاتيح API؟",
      "es": "¿Lotwise necesita claves API?",
      "ru": "Нужны ли Lotwise API-ключи?",
      "pt": "O Lotwise precisa de chaves API?"
    },
    "a": {
      "en": "No. Lotwise runs in your browser without exchange API access. If you create keys elsewhere, use least privilege and avoid withdraw unless you understand the risk. See Learn stage 7.",
      "de": "Nein. Lotwise läuft im Browser ohne Exchange-API. Keys woanders: Least Privilege, kein Withdraw wenn unsicher. Siehe Lernen Stufe 7.",
      "tr": "Hayır. Lotwise tarayıcıda exchange API’siz çalışır. Başka yerde key: en az yetki, emin değilseniz withdraw açmayın. Öğren aşama 7.",
      "ar": "لا. Lotwise يعمل في المتصفح بلا وصول API للمنصة. إن أنشأت مفاتيح elsewhere فبأقل صلاحيات وتجنّب السحب إن لم تفهم المخاطر. انظر تعلّم المرحلة 7.",
      "es": "No. Lotwise corre en el navegador sin API del exchange. Si creas claves en otro sitio, mínimo privilegio y evita withdraw si no entiendes el riesgo. Ver Aprender etapa 7.",
      "ru": "Нет. Lotwise работает в браузере без API биржи. Ключи в другом месте — least privilege, без withdraw если не уверены. См. Обучение ступень 7.",
      "pt": "Não. Lotwise roda no navegador sem API da exchange. Se criar chaves noutro sítio, least privilege e evite withdraw se não entender o risco. Ver Aprender etapa 7."
    },
    "keywords": {
      "en": [
        "api",
        "api key",
        "keys"
      ],
      "de": [
        "api",
        "api-key",
        "schlüssel"
      ],
      "tr": [
        "api",
        "anahtar"
      ],
      "ar": [
        "api",
        "مفتاح"
      ],
      "es": [
        "api",
        "clave"
      ],
      "ru": [
        "api",
        "ключ"
      ],
      "pt": [
        "api",
        "chave"
      ]
    },
    "link": {
      "path": "/learn/8/#ch-8-3",
      "label": {
        "en": "Learn · API keys",
        "de": "Lernen · API-Keys",
        "tr": "Öğren · API",
        "ar": "تعلّم · API",
        "es": "Aprender · API",
        "ru": "Обучение · API",
        "pt": "Aprender · API"
      }
    }
  },
  {
    "id": "learn-buy-sell-refuse",
    "q": {
      "en": "Should I buy or sell this setup?",
      "de": "Soll ich dieses Setup kaufen oder verkaufen?",
      "tr": "Bu kurulumu almalı mı satmalı mıyım?",
      "ar": "هل أشتري أو أبيع هذا الإعداد؟",
      "es": "¿Debo comprar o vender este setup?",
      "ru": "Стоит ли покупать или продавать этот сетап?",
      "pt": "Devo comprar ou vender este setup?"
    },
    "a": {
      "en": "Lotwise does not give buy/sell recommendations or trading signals. Use Learn for concepts and Practice with a stop and fixed risk.",
      "de": "Lotwise gibt keine Kauf-/Verkaufsempfehlungen oder Trading-Signale. Nutzen Lernen für Konzepte und Üben mit Stop und festem Risiko.",
      "tr": "Lotwise al/sat tavsiyesi veya sinyal vermez. Kavramlar için Öğren; stop ve sabit riskle Pratik kullanın.",
      "ar": "Lotwise لا يعطي توصيات شراء/بيع أو إشارات. استخدم تعلّم للمفاهيم والتدريب بوقف ومخاطرة ثابتة.",
      "es": "Lotwise no da recomendaciones de compra/venta ni señales. Usa Aprender para conceptos y Práctica con stop y riesgo fijo.",
      "ru": "Lotwise не даёт рекомендаций купить/продать и не сигналы. Используйте Обучение для понятий и Практику со стопом и фиксированным риском.",
      "pt": "Lotwise não dá recomendações de compra/venda nem sinais. Use Aprender para conceitos e Prática com stop e risco fixo."
    },
    "keywords": {
      "en": [
        "buy",
        "sell",
        "should i buy",
        "entry signal"
      ],
      "de": [
        "kaufen",
        "verkaufen",
        "soll ich"
      ],
      "tr": [
        "almalı",
        "satmalı",
        "sinyal"
      ],
      "ar": [
        "أشتري",
        "أبيع"
      ],
      "es": [
        "comprar",
        "vender"
      ],
      "ru": [
        "купить",
        "продать"
      ],
      "pt": [
        "comprar",
        "vender"
      ]
    },
    "related": [
      "no-signals"
    ]
  },
  {
    "id": "teacher-mode",
    "q": {
      "en": "How does Teacher mode work?",
      "de": "Wie funktioniert der Teacher-Modus?",
      "tr": "Teacher modu nasıl çalışır?",
      "ar": "كيف يعمل وضع Teacher؟",
      "es": "¿Cómo funciona el modo Teacher?",
      "ru": "Как работает режим Teacher?",
      "pt": "Como funciona o modo Teacher?"
    },
    "a": {
      "en": "Teacher mode lets a teacher give practice tasks without a server. 1) Create a task (market, time, rules) and copy the task code or link. 2) The student opens it in Practice and trades the task in Replay. 3) The student sends back a result code. 4) Paste it under Teacher → Review to see the trades and rule checks.",
      "de": "Mit dem Teacher-Modus gibt eine Lehrkraft Übungsaufgaben – ohne Server. 1) Aufgabe anlegen (Markt, Zeit, Regeln) und Aufgaben-Code oder Link kopieren. 2) Der Schüler öffnet sie in Üben und handelt die Aufgabe im Replay. 3) Er schickt einen Ergebnis-Code zurück. 4) Code unter Teacher → Auswertung einfügen und Trades und Regelprüfung ansehen.",
      "tr": "Teacher modu, bir öğretmenin sunucu olmadan alıştırma görevi vermesini sağlar. 1) Görev oluşturun (piyasa, zaman, kurallar) ve görev kodunu ya da bağlantısını kopyalayın. 2) Öğrenci görevi Pratik'te açar ve Replay'de işlem yapar. 3) Öğrenci bir sonuç kodu gönderir. 4) Kodu Teacher → Değerlendirme bölümüne yapıştırın; işlemleri ve kural kontrollerini görün.",
      "ar": "يتيح وضع Teacher للمعلّم إعطاء مهام تدريب بدون خادم. 1) أنشئ مهمة (السوق، الوقت، القواعد) وانسخ رمز المهمة أو الرابط. 2) يفتحها الطالب في التدريب ويتداول المهمة في Replay. 3) يرسل الطالب رمز النتيجة. 4) الصق الرمز في Teacher ← المراجعة لترى الصفقات وفحص القواعد.",
      "es": "El modo Teacher permite a un profesor dar tareas de práctica sin servidor. 1) Crea una tarea (mercado, hora, reglas) y copia el código o enlace. 2) El alumno la abre en Práctica y opera la tarea en Replay. 3) El alumno envía un código de resultado. 4) Pégalo en Teacher → Revisión para ver las operaciones y las reglas.",
      "ru": "Режим Teacher позволяет преподавателю давать учебные задания без сервера. 1) Создайте задание (рынок, время, правила) и скопируйте код или ссылку. 2) Ученик открывает его в Практике и торгует задание в Replay. 3) Ученик отправляет код результата. 4) Вставьте его в Teacher → Проверка, чтобы увидеть сделки и проверку правил.",
      "pt": "O modo Teacher permite que um professor passe tarefas de prática sem servidor. 1) Crie uma tarefa (mercado, horário, regras) e copie o código ou link. 2) O aluno abre na Prática e opera a tarefa no Replay. 3) O aluno envia um código de resultado. 4) Cole em Teacher → Revisão para ver as operações e as regras."
    },
    "keywords": {
      "en": [
        "teacher",
        "task",
        "student",
        "class",
        "code"
      ],
      "de": [
        "teacher",
        "lehrer",
        "aufgabe",
        "schüler",
        "klasse"
      ],
      "tr": [
        "teacher",
        "öğretmen",
        "görev",
        "öğrenci",
        "sınıf"
      ],
      "ar": [
        "teacher",
        "معلم",
        "مهمة",
        "طالب"
      ],
      "es": [
        "teacher",
        "profesor",
        "tarea",
        "alumno"
      ],
      "ru": [
        "teacher",
        "учитель",
        "задание",
        "ученик"
      ],
      "pt": [
        "teacher",
        "professor",
        "tarefa",
        "aluno"
      ]
    },
    "link": {
      "path": "/teacher/",
      "label": {
        "en": "Open Teacher",
        "de": "Teacher öffnen",
        "tr": "Teacher'ı aç",
        "ar": "افتح Teacher",
        "es": "Abrir Teacher",
        "ru": "Открыть Teacher",
        "pt": "Abrir Teacher"
      }
    },
    "related": [
      "replay-practice"
    ]
  },
  {
    "id": "pro-data",
    "q": {
      "en": "What does the Pro page show?",
      "de": "Was zeigt die Pro-Seite?",
      "tr": "Pro sayfası ne gösterir?",
      "ar": "ماذا تعرض صفحة Pro؟",
      "es": "¿Qué muestra la página Pro?",
      "ru": "Что показывает страница Pro?",
      "pt": "O que a página Pro mostra?"
    },
    "a": {
      "en": "Pro shows public market data side by side – no signals. 1) Funding: the periodic fee between long and short holders, per exchange. 2) Open interest (OI): how many contracts are open. 3) Correlation: how similar two coins moved. 4) Use the buttons to take a market into the calculator or into Practice.",
      "de": "Pro zeigt öffentliche Marktdaten nebeneinander – keine Signale. 1) Funding: die regelmäßige Gebühr zwischen Long- und Short-Haltern, je Börse. 2) Open Interest (OI): wie viele Kontrakte offen sind. 3) Korrelation: wie ähnlich sich zwei Coins bewegt haben. 4) Mit den Buttons übernimmst du einen Markt in den Rechner oder ins Üben.",
      "tr": "Pro, herkese açık piyasa verilerini yan yana gösterir – sinyal yok. 1) Funding: long ve short tutanlar arasındaki dönemsel ücret, borsa başına. 2) Open interest (OI): kaç sözleşmenin açık olduğu. 3) Korelasyon: iki coinin ne kadar benzer hareket ettiği. 4) Düğmelerle bir piyasayı hesaplayıcıya veya Pratik'e aktarın.",
      "ar": "تعرض Pro بيانات السوق العامة جنباً إلى جنب – بدون إشارات. 1) Funding: الرسوم الدورية بين حاملي long وshort لكل منصة. 2) Open interest (OI): عدد العقود المفتوحة. 3) الارتباط (Correlation): مدى تشابه حركة عملتين. 4) استخدم الأزرار لنقل السوق إلى الحاسبة أو إلى التدريب.",
      "es": "Pro muestra datos públicos de mercado lado a lado, sin señales. 1) Funding: la comisión periódica entre posiciones long y short, por exchange. 2) Open interest (OI): cuántos contratos están abiertos. 3) Correlación: cuán parecido se movieron dos monedas. 4) Con los botones llevas un mercado a la calculadora o a Práctica.",
      "ru": "Pro показывает публичные рыночные данные рядом – без сигналов. 1) Funding: периодическая плата между держателями long и short, по биржам. 2) Open interest (OI): сколько контрактов открыто. 3) Корреляция: насколько похоже двигались две монеты. 4) Кнопками можно перенести рынок в калькулятор или в Практику.",
      "pt": "Pro mostra dados públicos de mercado lado a lado, sem sinais. 1) Funding: a taxa periódica entre posições long e short, por corretora. 2) Open interest (OI): quantos contratos estão abertos. 3) Correlação: quão parecido duas moedas se moveram. 4) Use os botões para levar um mercado à calculadora ou à Prática."
    },
    "keywords": {
      "en": [
        "pro",
        "open interest",
        "oi",
        "correlation",
        "funding comparison"
      ],
      "de": [
        "pro",
        "open interest",
        "korrelation",
        "funding vergleich"
      ],
      "tr": [
        "pro",
        "open interest",
        "korelasyon",
        "funding karşılaştırma"
      ],
      "ar": [
        "pro",
        "open interest",
        "ارتباط"
      ],
      "es": [
        "pro",
        "open interest",
        "correlación"
      ],
      "ru": [
        "pro",
        "open interest",
        "корреляция"
      ],
      "pt": [
        "pro",
        "open interest",
        "correlação"
      ]
    },
    "link": {
      "path": "/pro/",
      "label": {
        "en": "Open Pro",
        "de": "Pro öffnen",
        "tr": "Pro'yu aç",
        "ar": "افتح Pro",
        "es": "Abrir Pro",
        "ru": "Открыть Pro",
        "pt": "Abrir Pro"
      }
    },
    "related": [
      "funding"
    ]
  },
  {
    "id": "chart-tools",
    "q": {
      "en": "How do I draw on the chart?",
      "de": "Wie zeichne ich im Chart?",
      "tr": "Grafiğe nasıl çizerim?",
      "ar": "كيف أرسم على الرسم البياني؟",
      "es": "¿Cómo dibujo en el gráfico?",
      "ru": "Как рисовать на графике?",
      "pt": "Como desenho no gráfico?"
    },
    "a": {
      "en": "1) Open Practice and pick a drawing tool above the chart (line, horizontal level, rectangle, Fibonacci). 2) Click or tap two points on the chart. 3) Drag a drawing to move it; select it and press Delete to remove it. Drawings are saved per market on this device only.",
      "de": "1) Öffne Üben und wähle über dem Chart ein Zeichenwerkzeug (Linie, horizontales Level, Rechteck, Fibonacci). 2) Klicke oder tippe zwei Punkte im Chart an. 3) Ziehe eine Zeichnung zum Verschieben; markiere sie und drücke Entf zum Löschen. Zeichnungen werden je Markt nur auf diesem Gerät gespeichert.",
      "tr": "1) Pratik'i açın ve grafiğin üstünden bir çizim aracı seçin (çizgi, yatay seviye, dikdörtgen, Fibonacci). 2) Grafikte iki noktaya tıklayın veya dokunun. 3) Taşımak için çizimi sürükleyin; seçip Delete ile silin. Çizimler piyasa başına yalnızca bu cihazda saklanır.",
      "ar": "1) افتح التدريب واختر أداة رسم فوق الرسم البياني (خط، مستوى أفقي، مستطيل، Fibonacci). 2) انقر أو المس نقطتين على الرسم. 3) اسحب الرسم لتحريكه؛ حدّده واضغط Delete لحذفه. تُحفظ الرسومات لكل سوق على هذا الجهاز فقط.",
      "es": "1) Abre Práctica y elige una herramienta de dibujo sobre el gráfico (línea, nivel horizontal, rectángulo, Fibonacci). 2) Haz clic o toca dos puntos del gráfico. 3) Arrastra un dibujo para moverlo; selecciónalo y pulsa Supr para borrarlo. Los dibujos se guardan por mercado solo en este dispositivo.",
      "ru": "1) Откройте Практику и выберите инструмент над графиком (линия, горизонтальный уровень, прямоугольник, Fibonacci). 2) Щёлкните или коснитесь двух точек на графике. 3) Перетащите рисунок, чтобы сдвинуть; выделите и нажмите Delete, чтобы удалить. Рисунки хранятся по рынку только на этом устройстве.",
      "pt": "1) Abra a Prática e escolha uma ferramenta de desenho acima do gráfico (linha, nível horizontal, retângulo, Fibonacci). 2) Clique ou toque em dois pontos do gráfico. 3) Arraste um desenho para movê-lo; selecione e pressione Delete para apagar. Os desenhos ficam salvos por mercado só neste aparelho."
    },
    "keywords": {
      "en": [
        "draw",
        "drawing",
        "line",
        "rectangle",
        "fibonacci",
        "chart tools"
      ],
      "de": [
        "zeichnen",
        "linie",
        "rechteck",
        "fibonacci",
        "chart werkzeuge"
      ],
      "tr": [
        "çizim",
        "çizgi",
        "dikdörtgen",
        "fibonacci"
      ],
      "ar": [
        "رسم",
        "خط",
        "fibonacci"
      ],
      "es": [
        "dibujar",
        "línea",
        "rectángulo",
        "fibonacci"
      ],
      "ru": [
        "рисовать",
        "линия",
        "fibonacci"
      ],
      "pt": [
        "desenhar",
        "linha",
        "retângulo",
        "fibonacci"
      ]
    },
    "link": {
      "path": "/trade/",
      "label": {
        "en": "Open Practice",
        "de": "Üben öffnen",
        "tr": "Pratik'i aç",
        "ar": "افتح التدريب",
        "es": "Abrir Práctica",
        "ru": "Открыть Практику",
        "pt": "Abrir Prática"
      }
    },
    "related": [
      "replay-practice"
    ]
  },
  {
    "id": "pro-calculator",
    "q": {
      "en": "What is the Pro calculator?",
      "de": "Was ist der Pro-Rechner?",
      "tr": "Pro hesaplayıcı nedir?",
      "ar": "ما هي حاسبة Pro؟",
      "es": "¿Qué es la calculadora Pro?",
      "ru": "Что такое Pro-калькулятор?",
      "pt": "O que é a calculadora Pro?"
    },
    "a": {
      "en": "The Pro calculator is a tab on the calculator page for advanced planning. 1) Open the calculator and switch to the Pro tab. 2) Plan several take-profits (partial exits), a stop from ATR (Average True Range – typical candle size) or a scaled entry. 3) Read the blended risk and R per scenario. It only calculates – it does not suggest trades.",
      "de": "Der Pro-Rechner ist ein Tab auf der Rechner-Seite für fortgeschrittene Planung. 1) Öffne den Rechner und wechsle zum Tab Pro. 2) Plane mehrere Take-Profits (Teilverkäufe), einen Stop aus der ATR (Average True Range – typische Kerzengröße) oder einen gestaffelten Einstieg. 3) Lies das gesamte Risiko und R je Szenario ab. Er rechnet nur – er schlägt keine Trades vor.",
      "tr": "Pro hesaplayıcı, gelişmiş planlama için hesaplayıcı sayfasındaki bir sekmedir. 1) Hesaplayıcıyı açın ve Pro sekmesine geçin. 2) Birden çok take-profit (kısmi çıkış), ATR'den (Average True Range – tipik mum boyu) stop veya kademeli giriş planlayın. 3) Senaryo başına toplam riski ve R'yi okuyun. Yalnızca hesaplar – işlem önermez.",
      "ar": "حاسبة Pro تبويب في صفحة الحاسبة للتخطيط المتقدم. 1) افتح الحاسبة وانتقل إلى تبويب Pro. 2) خطّط لعدة أهداف Take-Profit (خروج جزئي)، أو Stop من ATR (Average True Range – حجم الشمعة المعتاد)، أو دخول متدرّج. 3) اقرأ المخاطرة الإجمالية وR لكل سيناريو. هي تحسب فقط – لا تقترح صفقات.",
      "es": "La calculadora Pro es una pestaña de la calculadora para planificar en detalle. 1) Abre la calculadora y cambia a la pestaña Pro. 2) Planifica varios take-profits (salidas parciales), un stop por ATR (Average True Range – tamaño típico de vela) o una entrada escalonada. 3) Lee el riesgo total y la R por escenario. Solo calcula, no sugiere operaciones.",
      "ru": "Pro-калькулятор – вкладка на странице калькулятора для подробного планирования. 1) Откройте калькулятор и перейдите на вкладку Pro. 2) Спланируйте несколько тейк-профитов (частичные выходы), стоп по ATR (Average True Range – типичный размер свечи) или вход частями. 3) Смотрите общий риск и R по сценарию. Он только считает и не предлагает сделки.",
      "pt": "A calculadora Pro é uma aba da calculadora para planejamento avançado. 1) Abra a calculadora e mude para a aba Pro. 2) Planeje vários take-profits (saídas parciais), um stop pelo ATR (Average True Range – tamanho típico do candle) ou uma entrada escalonada. 3) Veja o risco total e o R por cenário. Ela só calcula, não sugere operações."
    },
    "keywords": {
      "en": [
        "pro calculator",
        "partial",
        "take profits",
        "scale",
        "atr stop"
      ],
      "de": [
        "pro rechner",
        "teilverkauf",
        "mehrere take profits",
        "staffel"
      ],
      "tr": [
        "pro hesaplayıcı",
        "kısmi",
        "kademeli"
      ],
      "ar": [
        "حاسبة pro",
        "جزئي"
      ],
      "es": [
        "calculadora pro",
        "parcial",
        "escalonada"
      ],
      "ru": [
        "pro калькулятор",
        "частичный"
      ],
      "pt": [
        "calculadora pro",
        "parcial",
        "escalonada"
      ]
    },
    "link": {
      "path": "/calculator/#pro",
      "label": {
        "en": "Open Pro calculator",
        "de": "Pro-Rechner öffnen",
        "tr": "Pro hesaplayıcıyı aç",
        "ar": "افتح حاسبة Pro",
        "es": "Abrir calculadora Pro",
        "ru": "Открыть Pro-калькулятор",
        "pt": "Abrir calculadora Pro"
      }
    },
    "related": [
      "position-size",
      "learn-atr"
    ]
  },
  {
    "id": "csv-import",
    "q": {
      "en": "How do I import my exchange trades (CSV)?",
      "de": "Wie importiere ich meine Börsen-Trades (CSV)?",
      "tr": "Borsa işlemlerimi (CSV) nasıl içe aktarırım?",
      "ar": "كيف أستورد صفقات المنصة (CSV)؟",
      "es": "¿Cómo importo mis operaciones del exchange (CSV)?",
      "ru": "Как импортировать сделки с биржи (CSV)?",
      "pt": "Como importo minhas operações da corretora (CSV)?"
    },
    "a": {
      "en": "1) On your exchange, download your trade history as a CSV file (a simple table file). 2) Open Journal → Pro and choose the file. 3) Lotwise reads it on your device – nothing is uploaded – and shows statistics per market, weekday and hour. No API key is needed.",
      "de": "1) Lade bei deiner Börse den Trade-Verlauf als CSV-Datei herunter (eine einfache Tabellen-Datei). 2) Öffne Journal → Pro und wähle die Datei. 3) Lotwise liest sie auf deinem Gerät – nichts wird hochgeladen – und zeigt Statistiken je Markt, Wochentag und Uhrzeit. Ein API-Key ist nicht nötig.",
      "tr": "1) Borsanızdan işlem geçmişini CSV dosyası (basit bir tablo dosyası) olarak indirin. 2) Günlük → Pro'yu açın ve dosyayı seçin. 3) Lotwise dosyayı cihazınızda okur – hiçbir şey yüklenmez – ve piyasa, gün ve saate göre istatistik gösterir. API anahtarı gerekmez.",
      "ar": "1) من منصتك، نزّل سجل الصفقات كملف CSV (ملف جدول بسيط). 2) افتح السجل ← Pro واختر الملف. 3) يقرأه Lotwise على جهازك – لا يُرفع شيء – ويعرض إحصاءات حسب السوق واليوم والساعة. لا حاجة إلى مفتاح API.",
      "es": "1) En tu exchange, descarga el historial de operaciones como archivo CSV (un archivo de tabla simple). 2) Abre Diario → Pro y elige el archivo. 3) Lotwise lo lee en tu dispositivo (no se sube nada) y muestra estadísticas por mercado, día y hora. No hace falta API key.",
      "ru": "1) На бирже скачайте историю сделок как файл CSV (простая таблица). 2) Откройте Журнал → Pro и выберите файл. 3) Lotwise читает его на вашем устройстве – ничего не загружается – и показывает статистику по рынку, дню недели и часу. API-ключ не нужен.",
      "pt": "1) Na corretora, baixe o histórico de operações como arquivo CSV (um arquivo de tabela simples). 2) Abra Diário → Pro e escolha o arquivo. 3) O Lotwise lê no seu aparelho (nada é enviado) e mostra estatísticas por mercado, dia e hora. Não precisa de API key."
    },
    "keywords": {
      "en": [
        "csv",
        "import",
        "exchange history",
        "trade history"
      ],
      "de": [
        "csv",
        "importieren",
        "börsen verlauf",
        "trade verlauf"
      ],
      "tr": [
        "csv",
        "içe aktar",
        "işlem geçmişi"
      ],
      "ar": [
        "csv",
        "استيراد"
      ],
      "es": [
        "csv",
        "importar",
        "historial"
      ],
      "ru": [
        "csv",
        "импорт",
        "история"
      ],
      "pt": [
        "csv",
        "importar",
        "histórico"
      ]
    },
    "link": {
      "path": "/journal/#pro",
      "label": {
        "en": "Open Pro journal",
        "de": "Pro-Journal öffnen",
        "tr": "Pro günlüğü aç",
        "ar": "افتح سجل Pro",
        "es": "Abrir diario Pro",
        "ru": "Открыть Pro-журнал",
        "pt": "Abrir diário Pro"
      }
    },
    "related": [
      "learn-api-keys"
    ]
  },
  {
    "id": "guided-tours",
    "q": {
      "en": "How do the guided tours work?",
      "de": "Wie funktionieren die geführten Touren?",
      "tr": "Rehberli turlar nasıl çalışır?",
      "ar": "كيف تعمل الجولات الإرشادية؟",
      "es": "¿Cómo funcionan los recorridos guiados?",
      "ru": "Как работают обучающие туры?",
      "pt": "Como funcionam os tours guiados?"
    },
    "a": {
      "en": "Each main page has a short tour of 4–7 steps. 1) Tap the “How it works” button below the page title. 2) Use Next / Back or the arrow keys; Esc ends the tour. 3) On your first visit Lotwise asks once whether you want the tour – you can say no.",
      "de": "Jede Hauptseite hat eine kurze Tour mit 4–7 Schritten. 1) Tippe unter dem Seitentitel auf den Button „So funktioniert’s“. 2) Mit Weiter / Zurück oder den Pfeiltasten blätterst du; Esc beendet die Tour. 3) Beim ersten Besuch fragt Lotwise einmal, ob du die Tour möchtest – du kannst ablehnen.",
      "tr": "Her ana sayfada 4–7 adımlık kısa bir tur var. 1) Sayfa başlığının altındaki “Nasıl çalışır” düğmesine dokunun. 2) İleri / Geri veya ok tuşlarıyla ilerleyin; Esc turu bitirir. 3) İlk ziyaretinizde Lotwise turu isteyip istemediğinizi bir kez sorar – hayır diyebilirsiniz.",
      "ar": "لكل صفحة رئيسية جولة قصيرة من 4–7 خطوات. 1) اضغط زر «كيف يعمل» تحت عنوان الصفحة. 2) استخدم التالي / السابق أو مفاتيح الأسهم؛ Esc ينهي الجولة. 3) في زيارتك الأولى يسألك Lotwise مرة واحدة إن كنت تريد الجولة – يمكنك الرفض.",
      "es": "Cada página principal tiene un recorrido corto de 4–7 pasos. 1) Toca el botón «Cómo funciona» debajo del título de la página. 2) Usa Siguiente / Atrás o las flechas; Esc termina el recorrido. 3) En tu primera visita Lotwise pregunta una vez si quieres el recorrido; puedes decir que no.",
      "ru": "На каждой главной странице есть короткий тур из 4–7 шагов. 1) Нажмите кнопку «Как это работает» под заголовком страницы. 2) Листайте кнопками Далее / Назад или стрелками; Esc завершает тур. 3) При первом визите Lotwise один раз спросит, нужен ли тур – можно отказаться.",
      "pt": "Cada página principal tem um tour curto de 4–7 passos. 1) Toque no botão «Como funciona» abaixo do título da página. 2) Use Próximo / Voltar ou as setas; Esc encerra o tour. 3) Na primeira visita o Lotwise pergunta uma vez se você quer o tour; você pode recusar."
    },
    "keywords": {
      "en": [
        "tour",
        "guided tour",
        "walkthrough",
        "introduction",
        "onboarding"
      ],
      "de": [
        "tour",
        "geführte tour",
        "einführung",
        "rundgang"
      ],
      "tr": [
        "tur",
        "rehberli tur",
        "tanıtım"
      ],
      "ar": [
        "جولة",
        "شرح"
      ],
      "es": [
        "recorrido",
        "tour",
        "introducción"
      ],
      "ru": [
        "тур",
        "обучение",
        "знакомство"
      ],
      "pt": [
        "tour",
        "introdução",
        "passo a passo"
      ]
    },
    "link": {
      "path": "/trade/?tour=1",
      "label": {
        "en": "Start the Practice tour",
        "de": "Üben-Tour starten",
        "tr": "Pratik turunu başlat",
        "ar": "ابدأ جولة التدريب",
        "es": "Iniciar el recorrido de Práctica",
        "ru": "Начать тур по Практике",
        "pt": "Iniciar o tour da Prática"
      }
    },
    "related": [
      "what-is-lotwise"
    ]
  },
  {
    "id": "my-data",
    "q": {
      "en": "How do I back up or move all my data?",
      "de": "Wie sichere oder übertrage ich alle meine Daten?",
      "tr": "Tüm verilerimi nasıl yedeklerim veya taşırım?",
      "ar": "كيف أنسخ احتياطياً أو أنقل كل بياناتي؟",
      "es": "¿Cómo hago copia o traslado de todos mis datos?",
      "ru": "Как сохранить или перенести все мои данные?",
      "pt": "Como faço backup ou levo todos os meus dados?"
    },
    "a": {
      "en": "All Lotwise data lives only in this browser. 1) Open “My data” (the button at the top). 2) Tap “Export everything (one file)” – you get one file with journal, practice, learning progress, plan, drawings and settings. 3) On another device open “My data” → “Import file” and pick that file. Lotwise reminds you every 14 days to make a backup.",
      "de": "Alle Lotwise-Daten liegen nur in diesem Browser. 1) Öffne „Meine Daten“ (Button oben). 2) Tippe „Alles exportieren (eine Datei)“ – du bekommst eine Datei mit Journal, Üben, Lernfortschritt, Plan, Zeichnungen und Einstellungen. 3) Auf einem anderen Gerät „Meine Daten“ → „Datei importieren“ öffnen und die Datei wählen. Lotwise erinnert dich alle 14 Tage an ein Backup.",
      "tr": "Tüm Lotwise verileri yalnızca bu tarayıcıda durur. 1) “Verilerim”i açın (üstteki düğme). 2) “Her şeyi dışa aktar (tek dosya)”a dokunun – günlük, pratik, öğrenme ilerlemesi, plan, çizimler ve ayarlar tek dosyada gelir. 3) Başka bir cihazda “Verilerim” → “Dosya içe aktar”ı açıp dosyayı seçin. Lotwise her 14 günde bir yedek hatırlatır.",
      "ar": "كل بيانات Lotwise موجودة في هذا المتصفح فقط. 1) افتح «بياناتي» (الزر في الأعلى). 2) اضغط «صدّر كل شيء (ملف واحد)» – تحصل على ملف واحد فيه السجل والتدريب وتقدّم التعلّم والخطة والرسومات والإعدادات. 3) على جهاز آخر افتح «بياناتي» ← «استورد ملفًا» واختر الملف. يذكّرك Lotwise كل 14 يوماً بعمل نسخة احتياطية.",
      "es": "Todos los datos de Lotwise están solo en este navegador. 1) Abre «Mis datos» (botón de arriba). 2) Toca «Exportar todo (un archivo)»: obtienes un archivo con diario, práctica, progreso, plan, dibujos y ajustes. 3) En otro dispositivo abre «Mis datos» → «Importar archivo» y elige el archivo. Lotwise te recuerda cada 14 días hacer una copia.",
      "ru": "Все данные Lotwise хранятся только в этом браузере. 1) Откройте «Мои данные» (кнопка вверху). 2) Нажмите «Экспортировать всё (один файл)» – вы получите один файл с журналом, практикой, прогрессом обучения, планом, рисунками и настройками. 3) На другом устройстве откройте «Мои данные» → «Импортировать файл» и выберите файл. Lotwise напоминает о резервной копии каждые 14 дней.",
      "pt": "Todos os dados do Lotwise ficam só neste navegador. 1) Abra «Meus dados» (botão no topo). 2) Toque em «Exportar tudo (um arquivo)»: você recebe um arquivo com diário, prática, progresso, plano, desenhos e ajustes. 3) Em outro aparelho abra «Meus dados» → «Importar arquivo» e escolha o arquivo. O Lotwise lembra a cada 14 dias de fazer backup."
    },
    "keywords": {
      "en": [
        "backup",
        "export",
        "my data",
        "move data",
        "new device",
        "restore",
        "back up",
        "all my data",
        "save my data"
      ],
      "de": [
        "backup",
        "sichern",
        "exportieren",
        "meine daten",
        "neues gerät",
        "übertragen",
        "alle daten",
        "daten sichern"
      ],
      "tr": [
        "yedek",
        "dışa aktar",
        "verilerim",
        "yeni cihaz",
        "taşı",
        "tüm veriler",
        "verileri yedekle"
      ],
      "ar": [
        "نسخة احتياطية",
        "تصدير",
        "بياناتي"
      ],
      "es": [
        "copia",
        "exportar",
        "mis datos",
        "nuevo dispositivo"
      ],
      "ru": [
        "резервная копия",
        "экспорт",
        "мои данные"
      ],
      "pt": [
        "backup",
        "exportar",
        "meus dados",
        "novo aparelho"
      ]
    },
    "link": {
      "path": "/#my-data",
      "label": {
        "en": "Open My data",
        "de": "Meine Daten öffnen",
        "tr": "Verilerimi aç",
        "ar": "افتح بياناتي",
        "es": "Abrir Mis datos",
        "ru": "Открыть Мои данные",
        "pt": "Abrir Meus dados"
      }
    },
    "related": [
      "privacy-local"
    ]
  },
  {
    "id": "sample-data",
    "q": {
      "en": "What is sample data and how do I remove it?",
      "de": "Was sind Beispieldaten und wie entferne ich sie?",
      "tr": "Örnek veriler nedir, nasıl kaldırırım?",
      "ar": "ما هي البيانات التجريبية وكيف أحذفها؟",
      "es": "¿Qué son los datos de ejemplo y cómo los quito?",
      "ru": "Что такое примерные данные и как их удалить?",
      "pt": "O que são dados de exemplo e como removo?"
    },
    "a": {
      "en": "Sample data are invented trades so you can see how statistics and reviews look before you have your own. 1) On an empty Journal, Practice, Pro or Teacher page tap “Load sample data”. 2) A yellow banner shows that you are looking at examples. 3) Tap “Remove sample data” – all examples are gone in one click. They are stored separately and never mix with your real trades or backups.",
      "de": "Beispieldaten sind erfundene Trades, damit du siehst, wie Statistik und Rückblick aussehen, bevor du eigene hast. 1) Auf einer leeren Journal-, Üben-, Pro- oder Teacher-Seite „Beispieldaten laden“ tippen. 2) Ein gelbes Banner zeigt, dass du Beispiele siehst. 3) „Beispieldaten entfernen“ tippen – alle Beispiele sind mit einem Klick weg. Sie liegen getrennt und mischen sich nie mit echten Trades oder Backups.",
      "tr": "Örnek veriler, kendi verileriniz olmadan istatistik ve değerlendirmenin nasıl göründüğünü görmeniz için uydurulmuş işlemlerdir. 1) Boş bir Günlük, Pratik, Pro veya Teacher sayfasında “Örnek verileri yükle”ye dokunun. 2) Sarı bir şerit örneklere baktığınızı gösterir. 3) “Örnek verileri kaldır”a dokunun – tüm örnekler tek tıkla silinir. Ayrı saklanır, gerçek işlemlerinize veya yedeklerinize asla karışmaz.",
      "ar": "البيانات التجريبية صفقات مختلَقة لترى شكل الإحصاءات والمراجعة قبل أن تكون لديك بياناتك. 1) في صفحة سجل أو تدريب أو Pro أو Teacher فارغة اضغط «حمّل بيانات تجريبية». 2) يظهر شريط أصفر يوضح أنك ترى أمثلة. 3) اضغط «أزل البيانات التجريبية» – تُحذف كل الأمثلة بنقرة واحدة. تُحفظ منفصلة ولا تختلط أبداً بصفقاتك الحقيقية أو النسخ الاحتياطية.",
      "es": "Los datos de ejemplo son operaciones inventadas para ver cómo lucen las estadísticas y la revisión antes de tener las tuyas. 1) En una página vacía de Diario, Práctica, Pro o Teacher toca «Cargar datos de ejemplo». 2) Un aviso amarillo indica que ves ejemplos. 3) Toca «Quitar datos de ejemplo»: todo desaparece con un clic. Se guardan aparte y nunca se mezclan con tus operaciones reales ni con copias.",
      "ru": "Примерные данные – выдуманные сделки, чтобы увидеть статистику и обзор до появления своих. 1) На пустой странице Журнала, Практики, Pro или Teacher нажмите «Загрузить пример данных». 2) Жёлтая полоса показывает, что вы смотрите примеры. 3) Нажмите «Удалить пример данных» – всё исчезнет одним нажатием. Они хранятся отдельно и никогда не смешиваются с реальными сделками и копиями.",
      "pt": "Dados de exemplo são operações inventadas para você ver como ficam estatísticas e revisão antes de ter as suas. 1) Numa página vazia de Diário, Prática, Pro ou Teacher toque em «Carregar dados de exemplo». 2) Uma faixa amarela mostra que são exemplos. 3) Toque em «Remover dados de exemplo»: tudo some com um clique. Ficam separados e nunca se misturam com operações reais ou backups."
    },
    "keywords": {
      "en": [
        "sample",
        "example data",
        "demo",
        "remove sample"
      ],
      "de": [
        "beispieldaten",
        "beispiel",
        "demo",
        "entfernen"
      ],
      "tr": [
        "örnek veri",
        "örnek",
        "demo",
        "kaldır"
      ],
      "ar": [
        "بيانات تجريبية",
        "مثال"
      ],
      "es": [
        "datos de ejemplo",
        "ejemplo",
        "demo"
      ],
      "ru": [
        "примеры",
        "пример",
        "демо"
      ],
      "pt": [
        "dados de exemplo",
        "exemplo",
        "demo"
      ]
    },
    "link": {
      "path": "/journal/",
      "label": {
        "en": "Open Journal",
        "de": "Journal öffnen",
        "tr": "Günlüğü aç",
        "ar": "افتح السجل",
        "es": "Abrir Diario",
        "ru": "Открыть Журнал",
        "pt": "Abrir Diário"
      }
    },
    "related": [
      "journal-why"
    ]
  },
  {
    "id": "weekly-review",
    "q": {
      "en": "How does the weekly review work?",
      "de": "Wie funktioniert der Wochenrückblick?",
      "tr": "Haftalık değerlendirme nasıl çalışır?",
      "ar": "كيف تعمل المراجعة الأسبوعية؟",
      "es": "¿Cómo funciona la revisión semanal?",
      "ru": "Как работают «Итоги недели»?",
      "pt": "Como funciona a revisão semanal?"
    },
    "a": {
      "en": "1) Open Journal → Weekly review. 2) See your week: number of trades, sum in R (result as multiple of your risk), rule breaks, best and worst trade, and on how many days you kept your daily limit. 3) Write one sentence under “What do I take away?” and save. After a weekend with trades, a short note reminds you once.",
      "de": "1) Öffne Journal → Wochenrückblick. 2) Sieh deine Woche: Anzahl Trades, Summe in R (Ergebnis als Vielfaches deines Risikos), Regelbrüche, bester und schlechtester Trade und an wie vielen Tagen du dein Tageslimit gehalten hast. 3) Schreib einen Satz unter „Was nehme ich mit?“ und speichere. Nach einem Wochenende mit Trades erinnert dich ein kurzer Hinweis einmal.",
      "tr": "1) Günlük → Haftalık değerlendirme'yi açın. 2) Haftanızı görün: işlem sayısı, R cinsinden toplam (riskinizin katı olarak sonuç), kural ihlalleri, en iyi ve en kötü işlem ve günlük limitinizi kaç gün koruduğunuz. 3) “Bundan ne çıkarıyorum?” altına bir cümle yazıp kaydedin. İşlemli bir hafta sonundan sonra kısa bir not sizi bir kez hatırlatır.",
      "ar": "1) افتح السجل ← المراجعة الأسبوعية. 2) شاهد أسبوعك: عدد الصفقات، المجموع بوحدة R (النتيجة كمضاعف لمخاطرتك)، كسر القواعد، أفضل وأسوأ صفقة، وفي كم يوماً التزمت بحدّك اليومي. 3) اكتب جملة تحت «ماذا أستخلص؟» واحفظ. بعد عطلة أسبوعية فيها صفقات يذكّرك تنبيه قصير مرة واحدة.",
      "es": "1) Abre Diario → Revisión semanal. 2) Mira tu semana: número de operaciones, suma en R (resultado como múltiplo de tu riesgo), reglas rotas, mejor y peor operación y cuántos días respetaste tu límite diario. 3) Escribe una frase en «¿Qué me llevo?» y guarda. Tras un fin de semana con operaciones, un aviso corto te lo recuerda una vez.",
      "ru": "1) Откройте Журнал → Итоги недели. 2) Смотрите неделю: число сделок, сумма в R (результат в долях риска), нарушения правил, лучшая и худшая сделка и сколько дней вы соблюдали дневной лимит. 3) Напишите одно предложение в «Какой вывод я делаю?» и сохраните. После выходных со сделками короткое уведомление напомнит один раз.",
      "pt": "1) Abra Diário → Revisão semanal. 2) Veja sua semana: número de operações, soma em R (resultado como múltiplo do seu risco), regras quebradas, melhor e pior operação e em quantos dias você respeitou o limite diário. 3) Escreva uma frase em «O que eu levo disso?» e salve. Depois de um fim de semana com operações, um aviso curto lembra uma vez."
    },
    "keywords": {
      "en": [
        "weekly review",
        "week",
        "review",
        "take away"
      ],
      "de": [
        "wochenrückblick",
        "woche",
        "rückblick",
        "mitnehmen"
      ],
      "tr": [
        "haftalık değerlendirme",
        "hafta",
        "değerlendirme"
      ],
      "ar": [
        "مراجعة أسبوعية",
        "أسبوع"
      ],
      "es": [
        "revisión semanal",
        "semana",
        "revisión"
      ],
      "ru": [
        "итоги недели",
        "неделя",
        "обзор"
      ],
      "pt": [
        "revisão semanal",
        "semana",
        "revisão"
      ]
    },
    "link": {
      "path": "/journal/#review",
      "label": {
        "en": "Open weekly review",
        "de": "Wochenrückblick öffnen",
        "tr": "Haftalık değerlendirmeyi aç",
        "ar": "افتح المراجعة الأسبوعية",
        "es": "Abrir revisión semanal",
        "ru": "Открыть итоги недели",
        "pt": "Abrir revisão semanal"
      }
    },
    "related": [
      "journal-why",
      "insights"
    ]
  },
  {
    "id": "insights",
    "q": {
      "en": "What are the insights in my statistics?",
      "de": "Was sind die Auswertungen in meiner Statistik?",
      "tr": "İstatistiklerimdeki tespitler nedir?",
      "ar": "ما هي الملاحظات في إحصاءاتي؟",
      "es": "¿Qué son las observaciones en mis estadísticas?",
      "ru": "Что за наблюдения в моей статистике?",
      "pt": "O que são as observações nas minhas estatísticas?"
    },
    "a": {
      "en": "Insights describe patterns in your own closed journal trades – they are not advice. 1) Log at least 10 trades with a result. 2) Open Journal → Statistics. 3) Read lines like “With the rule break ‘moved stop’ your average was −0.8 R (4 trades), without +0.3 R (20 trades)”. Every line shows how many trades it is based on; small numbers can be chance.",
      "de": "Auswertungen beschreiben Muster in deinen eigenen abgeschlossenen Journal-Trades – sie sind keine Empfehlung. 1) Trage mindestens 10 Trades mit Ergebnis ein. 2) Öffne Journal → Statistik. 3) Lies Zeilen wie „Mit dem Regelbruch ‚Stop verschoben‘ lag dein Schnitt bei −0,8 R (4 Trades), ohne bei +0,3 R (20 Trades)“. Jede Zeile zeigt, auf wie vielen Trades sie beruht; kleine Zahlen können Zufall sein.",
      "tr": "Tespitler, kendi kapanmış günlük işlemlerinizdeki örüntüleri tanımlar – tavsiye değildir. 1) Sonucu olan en az 10 işlem girin. 2) Günlük → İstatistik'i açın. 3) “‘Stop kaydırıldı’ kural ihlaliyle ortalamanız −0,8 R (4 işlem), ihlalsiz +0,3 R (20 işlem)” gibi satırları okuyun. Her satır kaç işleme dayandığını gösterir; küçük sayılar tesadüf olabilir.",
      "ar": "تصف الملاحظات أنماطاً في صفقاتك المغلقة في السجل – وليست نصيحة. 1) سجّل 10 صفقات على الأقل مع النتيجة. 2) افتح السجل ← الإحصاءات. 3) اقرأ أسطراً مثل «مع كسر القاعدة ‹تحريك الستوب› كان متوسطك ‎−0.8 R (4 صفقات)، وبدونه ‎+0.3 R (20 صفقة)». كل سطر يبيّن عدد الصفقات التي يستند إليها؛ الأعداد الصغيرة قد تكون صدفة.",
      "es": "Las observaciones describen patrones en tus propias operaciones cerradas del diario; no son consejos. 1) Registra al menos 10 operaciones con resultado. 2) Abre Diario → Estadísticas. 3) Lee líneas como «Con la regla rota ‹stop movido› tu media fue −0,8 R (4 operaciones), sin ella +0,3 R (20 operaciones)». Cada línea muestra en cuántas operaciones se basa; los números pequeños pueden ser azar.",
      "ru": "Наблюдения описывают закономерности в ваших закрытых сделках журнала – это не советы. 1) Внесите не меньше 10 сделок с результатом. 2) Откройте Журнал → Статистика. 3) Читайте строки вроде «С нарушением ‹сдвинут стоп› среднее −0,8 R (4 сделки), без него +0,3 R (20 сделок)». Каждая строка показывает, на скольких сделках основана; малые числа могут быть случайностью.",
      "pt": "As observações descrevem padrões nas suas próprias operações fechadas do diário; não são conselhos. 1) Registre pelo menos 10 operações com resultado. 2) Abra Diário → Estatísticas. 3) Leia linhas como «Com a regra quebrada ‹stop movido› sua média foi −0,8 R (4 operações), sem ela +0,3 R (20 operações)». Cada linha mostra em quantas operações se baseia; números pequenos podem ser acaso."
    },
    "keywords": {
      "en": [
        "insights",
        "statistics",
        "patterns",
        "rule break",
        "average r"
      ],
      "de": [
        "auswertungen",
        "statistik",
        "muster",
        "regelbruch"
      ],
      "tr": [
        "tespitler",
        "istatistik",
        "örüntü",
        "kural ihlali"
      ],
      "ar": [
        "ملاحظات",
        "إحصاءات",
        "أنماط"
      ],
      "es": [
        "observaciones",
        "estadísticas",
        "patrones"
      ],
      "ru": [
        "наблюдения",
        "статистика",
        "закономерности"
      ],
      "pt": [
        "observações",
        "estatísticas",
        "padrões"
      ]
    },
    "link": {
      "path": "/journal/#stats",
      "label": {
        "en": "Open statistics",
        "de": "Statistik öffnen",
        "tr": "İstatistikleri aç",
        "ar": "افتح الإحصاءات",
        "es": "Abrir estadísticas",
        "ru": "Открыть статистику",
        "pt": "Abrir estatísticas"
      }
    },
    "related": [
      "weekly-review",
      "journal-why"
    ]
  },
  {
    "id": "global-search",
    "q": {
      "en": "How do I search Lotwise?",
      "de": "Wie durchsuche ich Lotwise?",
      "tr": "Lotwise'da nasıl arama yaparım?",
      "ar": "كيف أبحث في Lotwise؟",
      "es": "¿Cómo busco en Lotwise?",
      "ru": "Как искать в Lotwise?",
      "pt": "Como pesquiso no Lotwise?"
    },
    "a": {
      "en": "1) Press “/” on the keyboard or tap the magnifier at the top of any page. 2) Type a word, for example “funding” or “FVG”. 3) Results are grouped into pages, features, Learn chapters and lexicon terms – pick one with the arrow keys and Enter, or tap it. The search runs on your device.",
      "de": "1) Drücke „/“ auf der Tastatur oder tippe oben auf einer Seite auf die Lupe. 2) Gib ein Wort ein, zum Beispiel „Funding“ oder „FVG“. 3) Die Treffer sind nach Seiten, Funktionen, Lernkapiteln und Lexikon-Begriffen gruppiert – wähle mit Pfeiltasten und Enter oder tippe. Die Suche läuft auf deinem Gerät.",
      "tr": "1) Klavyede “/” tuşuna basın veya herhangi bir sayfanın üstündeki büyütece dokunun. 2) Bir kelime yazın, örneğin “funding” veya “FVG”. 3) Sonuçlar sayfalar, özellikler, Öğren bölümleri ve sözlük terimleri olarak gruplanır – ok tuşları ve Enter ile seçin ya da dokunun. Arama cihazınızda çalışır.",
      "ar": "1) اضغط «/» على لوحة المفاتيح أو المس العدسة أعلى أي صفحة. 2) اكتب كلمة، مثل «funding» أو «FVG». 3) تُجمَّع النتائج إلى صفحات وميزات وفصول تعلّم ومصطلحات القاموس – اختر بالأسهم وEnter أو المس النتيجة. يعمل البحث على جهازك.",
      "es": "1) Pulsa «/» en el teclado o toca la lupa arriba en cualquier página. 2) Escribe una palabra, por ejemplo «funding» o «FVG». 3) Los resultados se agrupan en páginas, funciones, capítulos de Aprender y términos del glosario; elige con flechas y Enter o tócalo. La búsqueda funciona en tu dispositivo.",
      "ru": "1) Нажмите «/» на клавиатуре или лупу вверху любой страницы. 2) Введите слово, например «funding» или «FVG». 3) Результаты сгруппированы: страницы, функции, главы обучения и термины словаря – выберите стрелками и Enter или нажмите. Поиск работает на вашем устройстве.",
      "pt": "1) Pressione «/» no teclado ou toque na lupa no topo de qualquer página. 2) Digite uma palavra, por exemplo «funding» ou «FVG». 3) Os resultados são agrupados em páginas, funções, capítulos do Aprender e termos do glossário; escolha com as setas e Enter ou toque. A busca roda no seu aparelho."
    },
    "keywords": {
      "en": [
        "search",
        "find",
        "magnifier",
        "lookup"
      ],
      "de": [
        "suche",
        "suchen",
        "finden",
        "lupe"
      ],
      "tr": [
        "ara",
        "arama",
        "bul",
        "büyüteç"
      ],
      "ar": [
        "بحث",
        "ابحث"
      ],
      "es": [
        "buscar",
        "búsqueda",
        "lupa"
      ],
      "ru": [
        "поиск",
        "искать",
        "найти"
      ],
      "pt": [
        "pesquisar",
        "busca",
        "lupa"
      ]
    },
    "link": {
      "path": "/learn/",
      "label": {
        "en": "Open Learn",
        "de": "Lernen öffnen",
        "tr": "Öğren'i aç",
        "ar": "افتح التعلّم",
        "es": "Abrir Aprender",
        "ru": "Открыть Обучение",
        "pt": "Abrir Aprender"
      }
    },
    "related": [
      "what-is-lotwise"
    ]
  },
  {
    "id": "connect-features",
    "q": {
      "en": "How do calculator, Practice and Journal work together?",
      "de": "Wie hängen Rechner, Üben und Journal zusammen?",
      "tr": "Hesaplayıcı, Pratik ve Günlük birlikte nasıl çalışır?",
      "ar": "كيف تعمل الحاسبة والتدريب والسجل معاً؟",
      "es": "¿Cómo se conectan calculadora, Práctica y Diario?",
      "ru": "Как связаны калькулятор, Практика и Журнал?",
      "pt": "Como calculadora, Prática e Diário se conectam?"
    },
    "a": {
      "en": "1) Plan a trade in the calculator and tap “Open in Practice” – market, side, stop, take-profit and size are filled in. 2) Or tap “Add to journal” to keep the plan. 3) After a practice trade closes, use “To journal” in the trade list – it is saved with the source “Practice”, and the Journal can filter Real / Practice. 4) In the Journal, “View in Replay” opens the chart at the entry time with entry, stop and exit marked.",
      "de": "1) Plane einen Trade im Rechner und tippe „Im Üben öffnen“ – Markt, Richtung, Stop, Take-Profit und Größe sind ausgefüllt. 2) Oder tippe „Ins Journal“, um den Plan zu behalten. 3) Nach einem geschlossenen Übungs-Trade nutze „Ins Journal“ in der Trade-Liste – er wird mit der Quelle „Übung“ gespeichert, und das Journal filtert Echt / Üben. 4) Im Journal öffnet „Im Replay ansehen“ den Chart zur Einstiegszeit mit markiertem Entry, Stop und Exit.",
      "tr": "1) Hesaplayıcıda bir işlem planlayın ve “Pratikte aç”ye dokunun – piyasa, yön, stop, take-profit ve büyüklük doldurulur. 2) Ya da planı saklamak için “Günlüğe ekle”e dokunun. 3) Bir pratik işlemi kapandıktan sonra işlem listesinde “Günlüğe”yi kullanın – “Pratik” kaynağıyla kaydedilir ve Günlük Gerçek / Pratik diye filtreler. 4) Günlükte “Replay'de gör”, grafiği giriş zamanında giriş, stop ve çıkış işaretli açar.",
      "ar": "1) خطّط لصفقة في الحاسبة واضغط «افتح في التدريب» – يُملأ السوق والاتجاه والستوب وTake-Profit والحجم. 2) أو اضغط «أضف إلى اليومية» للاحتفاظ بالخطة. 3) بعد إغلاق صفقة تدريب استخدم «إلى اليومية» في قائمة الصفقات – تُحفظ بالمصدر «تدريب»، ويمكن للسجل التصفية حقيقي / تدريب. 4) في السجل يفتح «اعرض في Replay» الرسم عند وقت الدخول مع تعليم الدخول والستوب والخروج.",
      "es": "1) Planifica una operación en la calculadora y toca «Abrir en Práctica»: mercado, dirección, stop, take-profit y tamaño se rellenan. 2) O toca «Añadir al diario» para conservar el plan. 3) Tras cerrar una operación de práctica usa «Al diario» en la lista: se guarda con la fuente «Práctica» y el Diario filtra Real / Práctica. 4) En el Diario, «Ver en Replay» abre el gráfico en la hora de entrada con entrada, stop y salida marcados.",
      "ru": "1) Спланируйте сделку в калькуляторе и нажмите «Открыть в практике» – рынок, направление, стоп, тейк-профит и размер заполнятся. 2) Или нажмите «В журнал», чтобы сохранить план. 3) После закрытия учебной сделки нажмите «В журнал» в списке – она сохранится с источником «Практика», а Журнал фильтрует Реальные / Практика. 4) В Журнале «Смотреть в Replay» открывает график на времени входа с отмеченными входом, стопом и выходом.",
      "pt": "1) Planeje uma operação na calculadora e toque em «Abrir na Prática»: mercado, direção, stop, take-profit e tamanho são preenchidos. 2) Ou toque em «Adicionar ao diário» para guardar o plano. 3) Depois de fechar uma operação de prática use «Para o diário» na lista: ela é salva com a fonte «Prática» e o Diário filtra Real / Prática. 4) No Diário, «Ver no Replay» abre o gráfico no horário de entrada com entrada, stop e saída marcados."
    },
    "keywords": {
      "en": [
        "try in practice",
        "save to journal",
        "connect",
        "replay from journal",
        "real or practice"
      ],
      "de": [
        "im üben ausprobieren",
        "ins journal",
        "verbinden",
        "replay aus journal",
        "echt oder üben"
      ],
      "tr": [
        "pratikte dene",
        "günlüğe kaydet",
        "bağla"
      ],
      "ar": [
        "جرّب في التدريب",
        "احفظ في السجل"
      ],
      "es": [
        "probar en práctica",
        "guardar en el diario"
      ],
      "ru": [
        "попробовать в практике",
        "сохранить в журнал"
      ],
      "pt": [
        "testar na prática",
        "salvar no diário"
      ]
    },
    "link": {
      "path": "/calculator/",
      "label": {
        "en": "Open calculator",
        "de": "Rechner öffnen",
        "tr": "Hesaplayıcıyı aç",
        "ar": "افتح الحاسبة",
        "es": "Abrir calculadora",
        "ru": "Открыть калькулятор",
        "pt": "Abrir calculadora"
      }
    },
    "related": [
      "replay-practice",
      "journal-why"
    ]
  },
  {
    "id": "own-currency",
    "q": {
      "en": "Can I see amounts in my own currency (EUR, TRY …)?",
      "de": "Kann ich Beträge in meiner Währung sehen (EUR, TRY …)?",
      "tr": "Tutarları kendi para birimimde (TRY, EUR …) görebilir miyim?",
      "ar": "هل يمكنني رؤية المبالغ بعملتي (AED، EUR …)؟",
      "es": "¿Puedo ver los importes en mi moneda (EUR, BRL …)?",
      "ru": "Можно видеть суммы в своей валюте (RUB, EUR …)?",
      "pt": "Posso ver os valores na minha moeda (BRL, EUR …)?"
    },
    "a": {
      "en": "Yes – for input and display only; everything is still calculated in USDT. 1) Choose “My currency” next to the language menu or in “My data”. 2) In the calculator switch “Account size” to your currency (USDT | TRY) – the position size stays the same. 3) Practice, Journal, weekly review and Pro calculator show a small second line “≈ …” with rate, source and time. Rates come from Binance, OKX or ECB (Frankfurter); the conversion is approximate, your exchange calculates in USDT. Rates older than 24 h are not used.",
      "de": "Ja – nur zur Eingabe und Anzeige; gerechnet wird weiter in USDT. 1) Wähle „Meine Währung“ neben der Sprachauswahl oder unter „Meine Daten“. 2) Stell im Rechner „Kontogröße“ auf deine Währung um (USDT | EUR) – die Positionsgröße bleibt gleich. 3) Übung, Journal, Wochenrückblick und Pro-Rechner zeigen eine kleine zweite Zeile „≈ …“ mit Kurs, Quelle und Uhrzeit. Kurse kommen von Binance, OKX oder EZB (Frankfurter); die Umrechnung ist ungefähr, deine Börse rechnet in USDT. Kurse älter als 24 h werden nicht genutzt.",
      "tr": "Evet – yalnızca giriş ve gösterim için; hesaplama yine USDT ile yapılır. 1) Dil menüsünün yanındaki veya “Verilerim” içindeki “Para birimim”i seçin. 2) Hesaplayıcıda “Hesap büyüklüğü”nü kendi para biriminize çevirin (USDT | TRY) – pozisyon büyüklüğü aynı kalır. 3) Pratik, Günlük, haftalık değerlendirme ve Pro hesaplayıcı kur, kaynak ve saatle küçük bir ikinci satır “≈ …” gösterir. Kurlar Binance, OKX veya ECB’den (Frankfurter) gelir; çevrim yaklaşıktır, borsanız USDT ile hesaplar. 24 saatten eski kurlar kullanılmaz.",
      "ar": "نعم – للإدخال والعرض فقط؛ الحساب يبقى بـ USDT. 1) اختر «عملتي» بجانب قائمة اللغة أو في «بياناتي». 2) في الحاسبة بدّل «حجم الحساب» إلى عملتك (USDT | AED) – يبقى حجم المركز كما هو. 3) التدريب واليومية والمراجعة الأسبوعية وحاسبة Pro تعرض سطراً ثانياً صغيراً «≈ …» مع السعر والمصدر والوقت. الأسعار من Binance أو OKX أو البنك المركزي الأوروبي (Frankfurter)؛ التحويل تقريبي، ومنصتك تحسب بـ USDT. لا تُستخدم أسعار أقدم من 24 ساعة.",
      "es": "Sí, solo para introducir y mostrar; todo se sigue calculando en USDT. 1) Elige «Mi moneda» junto al menú de idioma o en «Mis datos». 2) En la calculadora cambia «Tamaño de cuenta» a tu moneda (USDT | EUR): el tamaño de la posición no cambia. 3) Práctica, Diario, revisión semanal y calculadora Pro muestran una segunda línea pequeña «≈ …» con tipo, fuente y hora. Los tipos vienen de Binance, OKX o el BCE (Frankfurter); la conversión es aproximada, tu exchange calcula en USDT. No se usan tipos de más de 24 h.",
      "ru": "Да – только для ввода и отображения; расчёт по-прежнему в USDT. 1) Выберите «Моя валюта» рядом с выбором языка или в «Мои данные». 2) В калькуляторе переключите «Размер счёта» на свою валюту (USDT | RUB) – размер позиции не меняется. 3) Практика, журнал, итоги недели и Pro-калькулятор показывают небольшую вторую строку «≈ …» с курсом, источником и временем. Курсы берутся с Binance, OKX или ЕЦБ (Frankfurter); пересчёт приблизительный, биржа считает в USDT. Курсы старше 24 ч не используются.",
      "pt": "Sim – só para digitar e exibir; tudo continua calculado em USDT. 1) Escolha «Minha moeda» ao lado do menu de idioma ou em «Meus dados». 2) Na calculadora mude «Tamanho da conta» para sua moeda (USDT | BRL) – o tamanho da posição não muda. 3) Prática, Diário, revisão semanal e calculadora Pro mostram uma segunda linha pequena «≈ …» com cotação, fonte e hora. As cotações vêm da Binance, OKX ou BCE (Frankfurter); a conversão é aproximada, sua corretora calcula em USDT. Cotações com mais de 24 h não são usadas."
    },
    "keywords": {
      "en": [
        "currency",
        "my currency",
        "euro",
        "lira",
        "try",
        "eur",
        "exchange rate",
        "convert",
        "local currency",
        "gold gram"
      ],
      "de": [
        "währung",
        "meine währung",
        "euro",
        "lira",
        "wechselkurs",
        "umrechnen",
        "umrechnung",
        "gramm gold"
      ],
      "tr": [
        "para birimi",
        "para birimim",
        "lira",
        "tl",
        "kur",
        "döviz",
        "çevir",
        "gram altın"
      ],
      "ar": [
        "عملة",
        "عملتي",
        "سعر الصرف",
        "تحويل",
        "درهم",
        "غرام ذهب"
      ],
      "es": [
        "moneda",
        "mi moneda",
        "euro",
        "tipo de cambio",
        "convertir",
        "gramo de oro"
      ],
      "ru": [
        "валюта",
        "моя валюта",
        "рубль",
        "курс",
        "пересчёт",
        "грамм золота"
      ],
      "pt": [
        "moeda",
        "minha moeda",
        "real",
        "câmbio",
        "cotação",
        "converter",
        "grama de ouro"
      ]
    },
    "link": {
      "path": "/#my-data",
      "label": {
        "en": "Choose my currency",
        "de": "Meine Währung wählen",
        "tr": "Para birimimi seç",
        "ar": "اختر عملتي",
        "es": "Elegir mi moneda",
        "ru": "Выбрать валюту",
        "pt": "Escolher minha moeda"
      }
    },
    "related": [
      "my-data",
      "position-size"
    ]
  },
  {
    "id": "cfd-brokers",
    "q": {
      "en": "Which brokers does Lotwise support, and are the prices from my broker?",
      "de": "Welche Broker unterstützt Lotwise, und sind die Kurse von meinem Broker?",
      "tr": "Lotwise hangi aracı kurumları destekliyor, fiyatlar benim aracı kurumumdan mı?",
      "ar": "ما الوسطاء الذين يدعمهم Lotwise، وهل الأسعار من وسيطي؟",
      "es": "¿Qué brókers admite Lotwise y los precios son de mi bróker?",
      "ru": "Каких брокеров поддерживает Lotwise и это цены моего брокера?",
      "pt": "Quais brokers a Lotwise suporta e os preços são do meu broker?"
    },
    "a": {
      "en": "Crypto exchanges are connected live. CFD and forex brokers (IC Markets, Pepperstone, VT Markets, Exness, FP Markets, XM) are profiles: their published contract sizes, lots, spreads and commissions, each with a source and check date. Prices are neutral reference prices from Kraken and Hyperliquid xyz – not your broker's feed. Lotwise is not affiliated with any broker and never connects to your account.",
      "de": "Krypto-Börsen sind live angebunden. CFD- und Forex-Broker (IC Markets, Pepperstone, VT Markets, Exness, FP Markets, XM) sind Profile: ihre veröffentlichten Kontraktgrößen, Lots, Spreads und Kommissionen, jeweils mit Quelle und Prüfdatum. Die Kurse sind neutrale Referenzkurse von Kraken und Hyperliquid xyz – nicht der Feed deines Brokers. Lotwise ist mit keinem Broker verbunden und greift nie auf dein Konto zu.",
      "tr": "Kripto borsaları canlı bağlıdır. CFD ve forex aracı kurumları (IC Markets, Pepperstone, VT Markets, Exness, FP Markets, XM) profildir: yayımladıkları kontrat büyüklükleri, lotlar, spread'ler ve komisyonlar, her biri kaynak ve kontrol tarihiyle. Fiyatlar Kraken ve Hyperliquid xyz'den gelen tarafsız referans fiyatlardır – aracı kurumunuzun akışı değildir. Lotwise hiçbir aracı kurumla bağlantılı değildir ve hesabınıza asla erişmez.",
      "ar": "منصات العملات الرقمية متصلة مباشرة. وسطاء CFD والفوركس (IC Markets وPepperstone وVT Markets وExness وFP Markets وXM) ملفات تعريف: أحجام العقود واللوتات والـ spread والعمولات المنشورة، كلٌّ بمصدر وتاريخ تحقق. الأسعار أسعار مرجعية محايدة من Kraken وHyperliquid xyz – وليست تغذية وسيطك. Lotwise غير تابع لأي وسيط ولا يتصل بحسابك أبدًا.",
      "es": "Los exchanges cripto están conectados en vivo. Los brókers de CFD y forex (IC Markets, Pepperstone, VT Markets, Exness, FP Markets, XM) son perfiles: sus tamaños de contrato, lotes, spreads y comisiones publicados, cada uno con fuente y fecha de comprobación. Los precios son precios de referencia neutrales de Kraken y Hyperliquid xyz, no el feed de tu bróker. Lotwise no está afiliado a ningún bróker y nunca se conecta a tu cuenta.",
      "ru": "Криптобиржи подключены вживую. CFD- и форекс-брокеры (IC Markets, Pepperstone, VT Markets, Exness, FP Markets, XM) – это профили: опубликованные размеры контрактов, лоты, спреды и комиссии, у каждого значения есть источник и дата проверки. Цены – нейтральные референсные котировки Kraken и Hyperliquid xyz, а не поток вашего брокера. Lotwise не связан ни с одним брокером и никогда не подключается к вашему счёту.",
      "pt": "As exchanges de cripto estão conectadas ao vivo. Brokers de CFD e forex (IC Markets, Pepperstone, VT Markets, Exness, FP Markets, XM) são perfis: tamanhos de contrato, lotes, spreads e comissões publicados, cada um com fonte e data de verificação. Os preços são preços de referência neutros da Kraken e da Hyperliquid xyz – não o feed do seu broker. A Lotwise não é afiliada a nenhum broker e nunca se conecta à sua conta."
    },
    "keywords": {
      "en": [
        "broker",
        "cfd",
        "forex",
        "ic markets",
        "pepperstone",
        "exness",
        "xm",
        "vt markets",
        "fp markets",
        "supported brokers",
        "my broker",
        "broker prices",
        "reference price"
      ],
      "de": [
        "broker",
        "cfd",
        "forex",
        "ic markets",
        "pepperstone",
        "exness",
        "welche broker",
        "mein broker",
        "referenzkurs"
      ],
      "tr": [
        "aracı kurum",
        "cfd",
        "forex"
      ],
      "ar": [
        "وسيط",
        "cfd",
        "فوركس"
      ],
      "es": [
        "bróker",
        "broker",
        "cfd",
        "forex"
      ],
      "ru": [
        "брокер",
        "cfd",
        "форекс"
      ],
      "pt": [
        "broker",
        "corretora",
        "cfd",
        "forex"
      ]
    },
    "link": {
      "path": "/brokers/",
      "label": {
        "en": "Brokers & exchanges",
        "de": "Broker & Börsen",
        "tr": "Aracı kurumlar ve borsalar",
        "ar": "الوسطاء والمنصات",
        "es": "Brókers y exchanges",
        "ru": "Брокеры и биржи",
        "pt": "Corretoras e exchanges"
      }
    },
    "related": [
      "cfd-lots",
      "cfd-costs",
      "cfd-hours"
    ]
  },
  {
    "id": "cfd-lots",
    "q": {
      "en": "How does Lotwise calculate lots for CFDs and forex?",
      "de": "Wie berechnet Lotwise Lots für CFDs und Forex?",
      "tr": "Lotwise CFD ve forex için lotu nasıl hesaplar?",
      "ar": "كيف يحسب Lotwise اللوت في CFD والفوركس؟",
      "es": "¿Cómo calcula Lotwise los lotes en CFD y forex?",
      "ru": "Как Lotwise считает лоты для CFD и форекс?",
      "pt": "Como a Lotwise calcula lotes em CFD e forex?"
    },
    "a": {
      "en": "Choose broker, account and symbol in the CFD / Forex tab of the calculator. Lotwise takes your risk in money, divides it by the stop distance × contract size (converted to your account currency) and rounds down to the broker's lot step. Because of rounding the real risk is often a bit lower – Lotwise shows the exact amount. If even the smallest lot risks more than you chose, you get a warning.",
      "de": "Wähle im Rechner im Tab CFD / Forex Broker, Konto und Symbol. Lotwise teilt dein Risiko in Geld durch Stop-Abstand × Kontraktgröße (umgerechnet in deine Kontowährung) und rundet auf die Lot-Schrittweite des Brokers ab. Durch das Runden ist das echte Risiko oft etwas kleiner – Lotwise zeigt den genauen Betrag. Riskiert schon das kleinste Lot mehr als gewählt, bekommst du eine Warnung.",
      "tr": "Hesaplayıcının CFD / Forex sekmesinde aracı kurum, hesap ve sembol seçin. Lotwise para cinsinden riskinizi stop mesafesi × kontrat büyüklüğüne (hesap para biriminize çevrilmiş) böler ve aracı kurumun lot adımına aşağı yuvarlar. Yuvarlama nedeniyle gerçek risk çoğu zaman biraz daha düşüktür – Lotwise tam tutarı gösterir. En küçük lot bile seçtiğinizden fazla risk taşıyorsa uyarı alırsınız.",
      "ar": "اختر الوسيط والحساب والرمز في تبويب CFD / فوركس في الحاسبة. يقسم Lotwise مخاطرتك بالمال على مسافة الوقف × حجم العقد (محوّلًا إلى عملة حسابك) ويقرّب للأسفل إلى خطوة اللوت لدى الوسيط. بسبب التقريب تكون المخاطرة الفعلية غالبًا أقل قليلًا – ويعرض Lotwise المبلغ الدقيق. إذا كان أصغر لوت يخاطر بأكثر مما اخترت، تظهر لك تحذير.",
      "es": "Elige bróker, cuenta y símbolo en la pestaña CFD / Forex de la calculadora. Lotwise divide tu riesgo en dinero entre la distancia del stop × tamaño de contrato (convertido a la divisa de tu cuenta) y redondea hacia abajo al paso de lote del bróker. Por el redondeo, el riesgo real suele ser algo menor; Lotwise muestra la cantidad exacta. Si incluso el lote mínimo arriesga más de lo elegido, verás un aviso.",
      "ru": "Выберите брокера, счёт и символ на вкладке CFD / Форекс в калькуляторе. Lotwise делит ваш риск в деньгах на расстояние до стопа × размер контракта (в валюте счёта) и округляет вниз до шага лота брокера. Из-за округления реальный риск часто чуть меньше – Lotwise показывает точную сумму. Если даже минимальный лот рискует больше выбранного, появится предупреждение.",
      "pt": "Escolha broker, conta e símbolo na aba CFD / Forex da calculadora. A Lotwise divide seu risco em dinheiro pela distância do stop × tamanho do contrato (convertido para a moeda da conta) e arredonda para baixo até o passo de lote do broker. Pelo arredondamento, o risco real costuma ser um pouco menor – a Lotwise mostra o valor exato. Se até o lote mínimo arriscar mais do que você escolheu, aparece um aviso."
    },
    "keywords": {
      "en": [
        "lot",
        "lots",
        "pip",
        "pip value",
        "contract size",
        "margin",
        "calculate lots",
        "how many lots"
      ],
      "de": [
        "lot",
        "lots",
        "pip",
        "pip-wert",
        "kontraktgröße",
        "margin",
        "lots berechnen"
      ],
      "tr": [
        "lot",
        "pip",
        "pip değeri",
        "kontrat"
      ],
      "ar": [
        "لوت",
        "pip",
        "حجم العقد",
        "هامش"
      ],
      "es": [
        "lote",
        "pip",
        "valor del pip",
        "contrato",
        "margen"
      ],
      "ru": [
        "лот",
        "пип",
        "стоимость пипа",
        "контракт",
        "маржа"
      ],
      "pt": [
        "lote",
        "pip",
        "valor do pip",
        "contrato",
        "margem"
      ]
    },
    "link": {
      "path": "/calculator/#cfd",
      "label": {
        "en": "Open CFD calculator",
        "de": "CFD-Rechner öffnen",
        "tr": "CFD hesaplayıcıyı aç",
        "ar": "افتح حاسبة CFD",
        "es": "Abrir calculadora CFD",
        "ru": "Открыть калькулятор CFD",
        "pt": "Abrir calculadora CFD"
      }
    },
    "related": [
      "cfd-costs",
      "position-size",
      "cfd-brokers"
    ]
  },
  {
    "id": "cfd-costs",
    "q": {
      "en": "How are spread, commission and swap handled in CFD practice?",
      "de": "Wie werden Spread, Kommission und Swap beim CFD-Üben berücksichtigt?",
      "tr": "CFD pratiğinde spread, komisyon ve swap nasıl ele alınır?",
      "ar": "كيف يُعامل الـ spread والعمولة والـ swap في تدريب CFD؟",
      "es": "¿Cómo se tratan spread, comisión y swap en la práctica de CFD?",
      "ru": "Как учитываются спред, комиссия и своп при практике CFD?",
      "pt": "Como spread, comissão e swap são tratados na prática de CFD?"
    },
    "a": {
      "en": "You buy at the ask and sell at the bid: the spread comes from the broker profile, or from your own value in the “Your spread” field if the broker publishes none. Commission is charged per lot and side as published. Swap (overnight fee) is not modelled – your broker charges or pays it. The calculator shows spread and commission in money and in R.",
      "de": "Du kaufst zum Ask und verkaufst zum Bid: Der Spread kommt aus dem Broker-Profil oder aus deinem Wert im Feld „Dein Spread“, wenn der Broker keinen veröffentlicht. Kommission wird wie veröffentlicht pro Lot und Seite berechnet. Swap (Übernachtgebühr) wird nicht abgebildet – dein Broker berechnet oder zahlt ihn. Der Rechner zeigt Spread und Kommission in Geld und in R.",
      "tr": "Ask'tan alır, bid'den satarsınız: spread aracı kurum profilinden gelir; aracı kurum yayımlamıyorsa “Senin spreadin” alanındaki değeriniz kullanılır. Komisyon yayımlandığı gibi lot ve taraf başına alınır. Swap (gecelik ücret) modellenmez – aracı kurumunuz alır veya öder. Hesaplayıcı spread ve komisyonu para ve R cinsinden gösterir.",
      "ar": "تشتري بسعر ask وتبيع بسعر bid: يأتي الـ spread من ملف الوسيط، أو من قيمتك في حقل «السبريد الخاص بك» إذا لم ينشر الوسيط قيمة. تُحسب العمولة لكل لوت ولكل جهة كما هي منشورة. لا يحاكي Lotwise الـ swap (رسوم المبيت) – يفرضه وسيطك أو يدفعه. تعرض الحاسبة الـ spread والعمولة بالمال وبـ R.",
      "es": "Compras al ask y vendes al bid: el spread sale del perfil del bróker, o de tu valor en el campo «Tu spread» si el bróker no publica ninguno. La comisión se cobra por lote y lado según lo publicado. El swap (cargo nocturno) no se modela: lo cobra o paga tu bróker. La calculadora muestra spread y comisión en dinero y en R.",
      "ru": "Вы покупаете по ask и продаёте по bid: спред берётся из профиля брокера или из вашего значения в поле «Твой спред», если брокер его не публикует. Комиссия списывается за лот и сторону, как опубликовано. Своп (плата за перенос) не моделируется – его списывает или платит брокер. Калькулятор показывает спред и комиссию в деньгах и в R.",
      "pt": "Você compra no ask e vende no bid: o spread vem do perfil do broker, ou do seu valor no campo “Seu spread” se o broker não publicar. A comissão é cobrada por lote e lado conforme publicado. O swap (taxa noturna) não é modelado – seu broker cobra ou paga. A calculadora mostra spread e comissão em dinheiro e em R."
    },
    "keywords": {
      "en": [
        "spread",
        "commission",
        "swap",
        "bid",
        "ask",
        "overnight fee"
      ],
      "de": [
        "spread",
        "kommission",
        "swap",
        "bid",
        "ask",
        "übernachtgebühr"
      ],
      "tr": [
        "spread",
        "komisyon",
        "swap"
      ],
      "ar": [
        "spread",
        "عمولة",
        "swap"
      ],
      "es": [
        "spread",
        "comisión",
        "swap"
      ],
      "ru": [
        "спред",
        "комиссия",
        "своп"
      ],
      "pt": [
        "spread",
        "comissão",
        "swap"
      ]
    },
    "link": {
      "path": "/trade/?ex=icmarkets&sym=EURUSD",
      "label": {
        "en": "Practise CFDs",
        "de": "CFDs üben",
        "tr": "CFD pratiği yap",
        "ar": "تدرّب على CFD",
        "es": "Practicar CFD",
        "ru": "Практика CFD",
        "pt": "Praticar CFD"
      }
    },
    "related": [
      "cfd-lots",
      "fees-eat-r",
      "cfd-hours"
    ]
  },
  {
    "id": "cfd-hours",
    "q": {
      "en": "Why can't I open a CFD trade right now?",
      "de": "Warum kann ich gerade keinen CFD-Trade eröffnen?",
      "tr": "Neden şu anda CFD işlemi açamıyorum?",
      "ar": "لماذا لا أستطيع فتح صفقة CFD الآن؟",
      "es": "¿Por qué no puedo abrir una operación CFD ahora?",
      "ru": "Почему я сейчас не могу открыть сделку CFD?",
      "pt": "Por que não consigo abrir uma operação de CFD agora?"
    },
    "a": {
      "en": "Lotwise follows the broker's published trading hours. Forex is closed at the weekend, and indices and shares only trade during their sessions. While the broker is closed, practice orders are not filled, even if the reference price still moves. Public holidays are not modelled.",
      "de": "Lotwise richtet sich nach den veröffentlichten Handelszeiten des Brokers. Forex ist am Wochenende geschlossen, Indizes und Aktien handeln nur in ihren Sitzungen. Solange der Broker geschlossen hat, werden Übungsorders nicht ausgeführt, auch wenn sich der Referenzkurs bewegt. Feiertage werden nicht abgebildet.",
      "tr": "Lotwise aracı kurumun yayımladığı işlem saatlerine uyar. Forex hafta sonu kapalıdır; endeksler ve hisseler yalnızca seanslarında işlem görür. Aracı kurum kapalıyken referans fiyat hareket etse bile pratik emirleri gerçekleşmez. Resmî tatiller modellenmez.",
      "ar": "يتبع Lotwise ساعات التداول المنشورة لدى الوسيط. الفوركس مغلق في عطلة نهاية الأسبوع، والمؤشرات والأسهم تُتداول فقط في جلساتها. ما دام الوسيط مغلقًا لا تُنفَّذ أوامر التدريب حتى لو تحرك السعر المرجعي. العطل الرسمية غير محاكاة.",
      "es": "Lotwise sigue el horario de trading publicado por el bróker. Forex cierra el fin de semana y los índices y acciones solo cotizan en sus sesiones. Mientras el bróker está cerrado, las órdenes de práctica no se ejecutan aunque el precio de referencia se mueva. Los festivos no se modelan.",
      "ru": "Lotwise следует опубликованным торговым часам брокера. Форекс закрыт в выходные, индексы и акции торгуются только в свои сессии. Пока брокер закрыт, учебные ордера не исполняются, даже если референсная цена движется. Праздники не моделируются.",
      "pt": "A Lotwise segue o horário de negociação publicado pelo broker. Forex fecha no fim de semana, e índices e ações só negociam nas suas sessões. Enquanto o broker está fechado, ordens de prática não são executadas, mesmo que o preço de referência se mova. Feriados não são modelados."
    },
    "keywords": {
      "en": [
        "trading hours",
        "market closed",
        "weekend",
        "can not open",
        "cant open"
      ],
      "de": [
        "handelszeiten",
        "geschlossen",
        "wochenende",
        "kann nicht eröffnen",
        "handelszeit",
        "cfd geschlossen",
        "börse geschlossen"
      ],
      "tr": [
        "işlem saatleri",
        "kapalı",
        "hafta sonu"
      ],
      "ar": [
        "ساعات التداول",
        "مغلق",
        "عطلة",
        "ساعات",
        "التداول",
        "مغلق الآن"
      ],
      "es": [
        "horario",
        "cerrado",
        "fin de semana"
      ],
      "ru": [
        "торговые часы",
        "закрыт",
        "выходные"
      ],
      "pt": [
        "horário",
        "fechado",
        "fim de semana"
      ]
    },
    "link": {
      "path": "/brokers/",
      "label": {
        "en": "Brokers & exchanges",
        "de": "Broker & Börsen",
        "tr": "Aracı kurumlar ve borsalar",
        "ar": "الوسطاء والمنصات",
        "es": "Brókers y exchanges",
        "ru": "Брокеры и биржи",
        "pt": "Corretoras e exchanges"
      }
    },
    "related": [
      "cfd-brokers",
      "cfd-costs",
      "which-session"
    ]
  },
  {
    "id": "kn-trading-exchange-broker",
    "weight": 0.35,
    "q": {
      "en": "Trading, exchange and broker",
      "de": "Trading, Börse und Broker",
      "tr": "Trading, borsa ve aracı kurum",
      "ar": "التداول والبورصة والوسيط",
      "es": "Trading, bolsa y bróker",
      "ru": "Трейдинг, биржа и брокер",
      "pt": "Trading, bolsa e corretora"
    },
    "a": {
      "en": "An exchange is the marketplace where orders are matched. A broker gives you access – it passes your order on or, as with most CFD brokers, is your counterparty itself.",
      "de": "Eine Börse (Exchange) ist der Marktplatz, auf dem Orders zusammengeführt werden. Ein Broker gibt dir Zugang – er leitet deine Order weiter oder ist, wie bei den meisten CFD-Brokern, selbst dein Gegenüber.",
      "tr": "Borsa (exchange), emirlerin eşleştiği pazar yeridir. Aracı kurum (broker) sana erişim sağlar – emrini iletir ya da çoğu CFD aracısında olduğu gibi karşı tarafın kendisidir.",
      "ar": "البورصة (Exchange) هي السوق التي تُطابَق فيها الأوامر. الوسيط (Broker) يمنحك الوصول – ينقل أمرك أو يكون هو الطرف المقابل كما لدى معظم وسطاء CFD.",
      "es": "Una bolsa (exchange) es el mercado donde se emparejan las órdenes. Un bróker te da acceso: transmite tu orden o, como la mayoría de brókers de CFD, es tu contraparte.",
      "ru": "Биржа (exchange) – площадка, где сводятся заявки. Брокер даёт доступ: передаёт вашу заявку дальше или, как большинство CFD-брокеров, сам является вашим контрагентом.",
      "pt": "Uma bolsa (exchange) é o mercado onde as ordens se encontram. A corretora (broker) dá acesso: repassa a sua ordem ou, como a maioria das corretoras de CFD, é a própria contraparte."
    },
    "keywords": {
      "en": [
        "trading",
        "exchange",
        "broker",
        "market",
        "maker",
        "order",
        "book",
        "counterparty",
        "regulation"
      ],
      "de": [
        "trading",
        "börse",
        "broker",
        "market",
        "maker",
        "orderbuch",
        "gegenpartei",
        "regulierung"
      ],
      "tr": [
        "trading",
        "borsa",
        "aracı",
        "kurum",
        "piyasa",
        "yapıcı",
        "emir",
        "defteri",
        "karşı",
        "taraf",
        "düzenleme"
      ],
      "ar": [
        "التداول",
        "والبورصة",
        "والوسيط",
        "بورصة",
        "وسيط",
        "صانع",
        "سوق",
        "دفتر",
        "أوامر",
        "طرف",
        "مقابل",
        "تنظيم"
      ],
      "es": [
        "trading",
        "bolsa",
        "bróker",
        "creador",
        "mercado",
        "libro",
        "órdenes",
        "contraparte",
        "regulación"
      ],
      "ru": [
        "трейдинг",
        "биржа",
        "брокер",
        "маркетмейкер",
        "стакан",
        "контрагент",
        "регулирование"
      ],
      "pt": [
        "trading",
        "bolsa",
        "corretora",
        "formador",
        "mercado",
        "livro",
        "ofertas",
        "contraparte",
        "regulação"
      ]
    },
    "link": {
      "path": "/knowledge/trading-exchange-broker/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-cfd",
      "kn-cryptocurrencies",
      "kn-market-price-order-types"
    ]
  },
  {
    "id": "kn-cfd",
    "weight": 0.35,
    "q": {
      "en": "CFD (contract for difference)",
      "de": "CFD (Differenzkontrakt)",
      "tr": "CFD (fark sözleşmesi)",
      "ar": "عقد الفروقات (CFD)",
      "es": "CFD (contrato por diferencia)",
      "ru": "CFD (контракт на разницу)",
      "pt": "CFD (contrato por diferença)"
    },
    "a": {
      "en": "A CFD is a contract with a broker that pays the price change of an asset. You never own the asset; you trade with margin (leverage). In the EU and UK, retail CFDs have leverage limits and negative-balance protection.",
      "de": "Ein CFD ist ein Vertrag mit einem Broker, der die Kursänderung eines Basiswerts auszahlt. Du besitzt den Basiswert nie; du handelst mit Margin (Hebel). In EU und UK gelten für Privatkunden Hebelgrenzen und Nachschusspflicht-Schutz.",
      "tr": "CFD, bir varlığın fiyat değişimini ödeyen aracı kurumla yapılan sözleşmedir. Varlığa hiç sahip olmazsın; teminatla (kaldıraç) işlem yaparsın. AB ve İngiltere'de bireysel CFD'lerde kaldıraç sınırları ve negatif bakiye koruması vardır.",
      "ar": "عقد الفروقات اتفاق مع وسيط يدفع تغيّر سعر أصل ما. لا تمتلك الأصل أبدًا، وتتداول بالهامش (رافعة). في الاتحاد الأوروبي والمملكة المتحدة توجد حدود للرافعة وحماية من الرصيد السالب لعملاء التجزئة.",
      "es": "Un CFD es un contrato con un bróker que paga la variación de precio de un activo. Nunca posees el activo; operas con margen (apalancamiento). En la UE y el Reino Unido hay límites de apalancamiento y protección frente a saldo negativo para minoristas.",
      "ru": "CFD – договор с брокером, который выплачивает изменение цены актива. Вы не владеете активом и торгуете с маржой (плечом). В ЕС и Великобритании для розничных клиентов действуют лимиты плеча и защита от отрицательного баланса.",
      "pt": "Um CFD é um contrato com uma corretora que paga a variação de preço de um ativo. Você nunca possui o ativo; opera com margem (alavancagem). Na UE e no Reino Unido há limites de alavancagem e proteção contra saldo negativo para o varejo."
    },
    "keywords": {
      "en": [
        "cfd",
        "contract",
        "difference",
        "leverage",
        "margin",
        "negative",
        "balance",
        "protection",
        "esma"
      ],
      "de": [
        "cfd",
        "differenzkontrakt",
        "hebel",
        "margin",
        "nachschusspflicht",
        "esma"
      ],
      "tr": [
        "cfd",
        "fark",
        "sözleşmesi",
        "kaldıraç",
        "teminat",
        "negatif",
        "bakiye",
        "esma"
      ],
      "ar": [
        "عقد",
        "الفروقات",
        "cfd",
        "فروقات",
        "رافعة",
        "هامش",
        "رصيد",
        "سالب",
        "esma"
      ],
      "es": [
        "cfd",
        "contrato",
        "por",
        "diferencia",
        "apalancamiento",
        "margen",
        "saldo",
        "negativo",
        "esma"
      ],
      "ru": [
        "cfd",
        "контракт",
        "на",
        "разницу",
        "плечо",
        "маржа",
        "отрицательный",
        "баланс",
        "esma"
      ],
      "pt": [
        "cfd",
        "contrato",
        "por",
        "diferença",
        "alavancagem",
        "margem",
        "saldo",
        "negativo",
        "esma"
      ]
    },
    "link": {
      "path": "/knowledge/cfd/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-leverage",
      "kn-margin",
      "kn-swap-overnight"
    ]
  },
  {
    "id": "kn-forex",
    "weight": 0.35,
    "q": {
      "en": "Forex (currency trading)",
      "de": "Forex (Devisenhandel)",
      "tr": "Forex (döviz ticareti)",
      "ar": "الفوركس (تداول العملات)",
      "es": "Forex (mercado de divisas)",
      "ru": "Форекс (валютный рынок)",
      "pt": "Forex (mercado de câmbio)"
    },
    "a": {
      "en": "Forex is the trading of one currency against another, quoted as a pair such as EURUSD. The first currency is the base, the second the quote. Price changes are counted in pips.",
      "de": "Forex ist der Handel einer Währung gegen eine andere, notiert als Paar wie EURUSD. Die erste Währung ist die Basis, die zweite die Kurswährung. Kursänderungen zählt man in Pips.",
      "tr": "Forex, bir para biriminin diğerine karşı alınıp satılmasıdır; EURUSD gibi çift olarak kote edilir. İlki baz, ikincisi karşı para birimidir. Fiyat değişimi pip ile sayılır.",
      "ar": "الفوركس هو تداول عملة مقابل أخرى، ويُسعَّر كزوج مثل EURUSD. العملة الأولى هي الأساس والثانية عملة التسعير. تُحسب تغيّرات السعر بالنقاط (pips).",
      "es": "Forex es el intercambio de una divisa por otra, cotizado como par, por ejemplo EURUSD. La primera es la base y la segunda la cotizada. Los cambios de precio se cuentan en pips.",
      "ru": "Форекс – торговля одной валютой против другой, котируется парой, например EURUSD. Первая валюта – базовая, вторая – котируемая. Изменения цены считают в пунктах (pips).",
      "pt": "Forex é a negociação de uma moeda contra outra, cotada como par, por exemplo EURUSD. A primeira é a base, a segunda a de cotação. As variações de preço são contadas em pips."
    },
    "keywords": {
      "en": [
        "forex",
        "currency",
        "trading",
        "fx",
        "pair",
        "base",
        "quote",
        "pip",
        "eurusd"
      ],
      "de": [
        "forex",
        "devisenhandel",
        "devisen",
        "währungspaar",
        "basis",
        "kurswährung",
        "pip",
        "eurusd"
      ],
      "tr": [
        "forex",
        "döviz",
        "ticareti",
        "çifti",
        "baz",
        "karşı",
        "pip",
        "eurusd"
      ],
      "ar": [
        "الفوركس",
        "تداول",
        "العملات",
        "فوركس",
        "عملات",
        "زوج",
        "أساس",
        "تسعير",
        "نقطة",
        "eurusd"
      ],
      "es": [
        "forex",
        "mercado",
        "divisas",
        "par",
        "base",
        "cotizada",
        "pip",
        "eurusd"
      ],
      "ru": [
        "форекс",
        "валютный",
        "рынок",
        "валюта",
        "пара",
        "базовая",
        "котируемая",
        "пункт",
        "eurusd"
      ],
      "pt": [
        "forex",
        "mercado",
        "câmbio",
        "par",
        "base",
        "cotação",
        "pip",
        "eurusd"
      ]
    },
    "link": {
      "path": "/knowledge/forex/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-pip-tick",
      "kn-lot-contract-size",
      "kn-spread"
    ]
  },
  {
    "id": "kn-cryptocurrencies",
    "weight": 0.35,
    "q": {
      "en": "Cryptocurrencies",
      "de": "Kryptowährungen",
      "tr": "Kripto paralar",
      "ar": "العملات الرقمية",
      "es": "Criptomonedas",
      "ru": "Криптовалюты",
      "pt": "Criptomoedas"
    },
    "a": {
      "en": "Cryptocurrencies such as Bitcoin are digital assets recorded on a blockchain. They trade 24/7, are very volatile and are often not protected like bank deposits.",
      "de": "Kryptowährungen wie Bitcoin sind digitale Werte, die auf einer Blockchain verbucht werden. Sie werden rund um die Uhr gehandelt, schwanken stark und sind oft nicht wie Bankeinlagen geschützt.",
      "tr": "Bitcoin gibi kripto paralar, blokzincirde kayıtlı dijital varlıklardır. 7/24 işlem görür, çok oynaktır ve çoğu zaman banka mevduatı gibi korunmaz.",
      "ar": "العملات الرقمية مثل البيتكوين أصول رقمية مسجلة على سلسلة كتل (blockchain). تُتداول على مدار الساعة، وهي شديدة التقلب، وغالبًا لا تحظى بحماية الودائع المصرفية.",
      "es": "Las criptomonedas como Bitcoin son activos digitales registrados en una cadena de bloques (blockchain). Cotizan 24/7, son muy volátiles y a menudo no están protegidas como los depósitos bancarios.",
      "ru": "Криптовалюты, например биткоин, – цифровые активы, записанные в блокчейне. Они торгуются круглосуточно, очень волатильны и часто не защищены как банковские вклады.",
      "pt": "Criptomoedas como o Bitcoin são ativos digitais registrados numa blockchain. São negociadas 24/7, muito voláteis e muitas vezes sem a proteção dos depósitos bancários."
    },
    "keywords": {
      "en": [
        "cryptocurrencies",
        "crypto",
        "bitcoin",
        "btc",
        "ethereum",
        "blockchain",
        "spot",
        "wallet",
        "volatility"
      ],
      "de": [
        "kryptowährungen",
        "krypto",
        "bitcoin",
        "btc",
        "ethereum",
        "blockchain",
        "spot",
        "wallet",
        "volatilität"
      ],
      "tr": [
        "kripto",
        "paralar",
        "bitcoin",
        "btc",
        "ethereum",
        "blokzincir",
        "spot",
        "cüzdan",
        "oynaklık"
      ],
      "ar": [
        "العملات",
        "الرقمية",
        "كريبتو",
        "بيتكوين",
        "btc",
        "إيثريوم",
        "بلوكتشين",
        "فوري",
        "محفظة",
        "تقلب"
      ],
      "es": [
        "criptomonedas",
        "cripto",
        "bitcoin",
        "btc",
        "ethereum",
        "blockchain",
        "contado",
        "monedero",
        "volatilidad"
      ],
      "ru": [
        "криптовалюты",
        "крипто",
        "биткоин",
        "btc",
        "эфириум",
        "блокчейн",
        "спот",
        "кошелёк",
        "волатильность"
      ],
      "pt": [
        "criptomoedas",
        "cripto",
        "bitcoin",
        "btc",
        "ethereum",
        "blockchain",
        "vista",
        "carteira",
        "volatilidade"
      ]
    },
    "link": {
      "path": "/knowledge/cryptocurrencies/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-futures",
      "kn-funding",
      "kn-liquidation"
    ]
  },
  {
    "id": "kn-futures",
    "weight": 0.35,
    "q": {
      "en": "Futures and perpetual futures",
      "de": "Futures und Perpetual Futures",
      "tr": "Vadeli kontratlar ve perpetual vadeli",
      "ar": "العقود الآجلة والعقود الدائمة",
      "es": "Futuros y futuros perpetuos",
      "ru": "Фьючерсы и бессрочные фьючерсы",
      "pt": "Futuros e futuros perpétuos"
    },
    "a": {
      "en": "A future is a contract to buy or sell at a set price on a future date. A perpetual future has no expiry; a funding payment between longs and shorts keeps its price near the spot price.",
      "de": "Ein Future ist ein Vertrag, zu einem festgelegten Preis an einem künftigen Datum zu kaufen oder zu verkaufen. Ein Perpetual Future hat kein Verfallsdatum; eine Funding-Zahlung zwischen Longs und Shorts hält seinen Preis nahe am Spotpreis.",
      "tr": "Vadeli kontrat, gelecekteki bir tarihte belirlenen fiyattan alma veya satma sözleşmesidir. Perpetual vadelinin vadesi yoktur; long ve short'lar arasındaki funding ödemesi fiyatını spot fiyata yakın tutar.",
      "ar": "العقد الآجل اتفاق على الشراء أو البيع بسعر محدد في تاريخ مستقبلي. العقد الدائم بلا تاريخ انتهاء؛ ودفعة التمويل بين المراكز الطويلة والقصيرة تُبقي سعره قريبًا من السعر الفوري.",
      "es": "Un futuro es un contrato para comprar o vender a un precio fijado en una fecha futura. Un futuro perpetuo no vence; un pago de funding entre largos y cortos mantiene su precio cerca del contado.",
      "ru": "Фьючерс – контракт на покупку или продажу по заданной цене в будущую дату. Бессрочный фьючерс не истекает; платёж фандинга между лонгами и шортами удерживает его цену у спота.",
      "pt": "Um futuro é um contrato para comprar ou vender a um preço definido numa data futura. Um futuro perpétuo não vence; um pagamento de funding entre compradores e vendedores mantém o preço perto do à vista."
    },
    "keywords": {
      "en": [
        "futures",
        "perpetual",
        "perp",
        "swap",
        "expiry",
        "contract",
        "mark",
        "price",
        "index",
        "funding"
      ],
      "de": [
        "futures",
        "perpetual",
        "perp",
        "verfall",
        "kontrakt",
        "mark",
        "price",
        "index",
        "funding"
      ],
      "tr": [
        "vadeli",
        "kontratlar",
        "perpetual",
        "perp",
        "vade",
        "kontrat",
        "mark",
        "fiyat",
        "endeks",
        "funding"
      ],
      "ar": [
        "العقود",
        "الآجلة",
        "والعقود",
        "الدائمة",
        "عقود",
        "آجلة",
        "دائمة",
        "انتهاء",
        "عقد",
        "سعر",
        "العلامة",
        "مؤشر"
      ],
      "es": [
        "futuros",
        "perpetuos",
        "vencimiento",
        "contrato",
        "precio",
        "marca",
        "índice",
        "funding"
      ],
      "ru": [
        "фьючерсы",
        "бессрочные",
        "экспирация",
        "контракт",
        "маркировочная",
        "цена",
        "индекс",
        "фандинг"
      ],
      "pt": [
        "futuros",
        "perpétuos",
        "vencimento",
        "contrato",
        "preço",
        "marcação",
        "índice",
        "funding"
      ]
    },
    "link": {
      "path": "/knowledge/futures/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-funding",
      "kn-liquidation",
      "kn-margin"
    ]
  },
  {
    "id": "kn-long-short",
    "weight": 0.35,
    "q": {
      "en": "Long and short",
      "de": "Long und Short",
      "tr": "Long ve short",
      "ar": "الشراء (Long) والبيع (Short)",
      "es": "Largo y corto",
      "ru": "Лонг и шорт",
      "pt": "Comprado e vendido (long e short)"
    },
    "a": {
      "en": "Long = buy first, sell later; you gain if the price rises. Short = sell first, buy back later; you gain if the price falls. A long can lose at most the price going to zero; a short has no such ceiling.",
      "de": "Long = zuerst kaufen, später verkaufen; Gewinn bei steigendem Kurs. Short = zuerst verkaufen, später zurückkaufen; Gewinn bei fallendem Kurs. Ein Long verliert höchstens bis Kurs null; ein Short hat keine solche Obergrenze.",
      "tr": "Long = önce al, sonra sat; fiyat yükselirse kazanırsın. Short = önce sat, sonra geri al; fiyat düşerse kazanırsın. Long'un zararı en fazla fiyatın sıfıra inmesidir; short'un böyle bir tavanı yoktur.",
      "ar": "الشراء (Long) = اشترِ أولًا ثم بِع لاحقًا؛ تربح إذا ارتفع السعر. البيع (Short) = بِع أولًا ثم اشترِ لاحقًا؛ تربح إذا انخفض السعر. أقصى خسارة للشراء هبوط السعر إلى الصفر، أما البيع فلا سقف له.",
      "es": "Largo = comprar primero y vender después; ganas si el precio sube. Corto = vender primero y recomprar después; ganas si el precio baja. Un largo pierde como mucho hasta precio cero; un corto no tiene ese techo.",
      "ru": "Лонг = сначала купить, потом продать; прибыль при росте цены. Шорт = сначала продать, потом откупить; прибыль при падении. Лонг теряет максимум до нулевой цены; у шорта такого потолка нет.",
      "pt": "Comprado = comprar primeiro e vender depois; ganha se o preço subir. Vendido = vender primeiro e recomprar depois; ganha se o preço cair. Uma compra perde no máximo até o preço zero; uma venda não tem esse teto."
    },
    "keywords": {
      "en": [
        "long",
        "short",
        "buy",
        "sell",
        "selling",
        "direction"
      ],
      "de": [
        "long",
        "short",
        "kaufen",
        "verkaufen",
        "leerverkauf",
        "richtung"
      ],
      "tr": [
        "long",
        "short",
        "al",
        "sat",
        "açığa",
        "satış",
        "yön"
      ],
      "ar": [
        "الشراء",
        "long",
        "والبيع",
        "short",
        "شراء",
        "بيع",
        "على",
        "المكشوف",
        "اتجاه"
      ],
      "es": [
        "largo",
        "corto",
        "comprar",
        "vender",
        "venta",
        "en",
        "dirección"
      ],
      "ru": [
        "лонг",
        "шорт",
        "покупка",
        "продажа",
        "без",
        "покрытия",
        "направление"
      ],
      "pt": [
        "comprado",
        "vendido",
        "long",
        "short",
        "compra",
        "venda",
        "descoberto",
        "direção"
      ]
    },
    "link": {
      "path": "/knowledge/long-short/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-stop-loss",
      "kn-take-profit",
      "kn-market-price-order-types"
    ]
  },
  {
    "id": "kn-market-price-order-types",
    "weight": 0.35,
    "q": {
      "en": "Market price and order types",
      "de": "Marktpreis und Orderarten",
      "tr": "Piyasa fiyatı ve emir türleri",
      "ar": "سعر السوق وأنواع الأوامر",
      "es": "Precio de mercado y tipos de orden",
      "ru": "Рыночная цена и типы заявок",
      "pt": "Preço de mercado e tipos de ordem"
    },
    "a": {
      "en": "Bid is the best price buyers pay, ask the best price sellers want. A market order fills now at the best available price; a limit order only at your price or better; a stop order becomes a market order when its price is reached.",
      "de": "Bid ist der beste Preis, den Käufer zahlen, Ask der beste, den Verkäufer verlangen. Eine Market-Order wird sofort zum besten verfügbaren Preis ausgeführt; eine Limit-Order nur zu deinem Preis oder besser; eine Stop-Order wird bei Erreichen ihres Preises zur Market-Order.",
      "tr": "Bid, alıcıların ödediği en iyi fiyat; ask, satıcıların istediği en iyi fiyattır. Piyasa emri hemen mevcut en iyi fiyattan gerçekleşir; limit emri yalnızca senin fiyatından veya daha iyisinden; stop emri fiyatına ulaşınca piyasa emrine dönüşür.",
      "ar": "سعر العرض (bid) أفضل سعر يدفعه المشترون، وسعر الطلب (ask) أفضل سعر يطلبه البائعون. أمر السوق يُنفَّذ فورًا بأفضل سعر متاح، وأمر الحد بسعرك أو أفضل فقط، وأمر الوقف يصبح أمر سوق عند بلوغ سعره.",
      "es": "El bid es el mejor precio que pagan los compradores y el ask el mejor que piden los vendedores. Una orden de mercado se ejecuta ya al mejor precio disponible; una limitada solo a tu precio o mejor; una stop se convierte en orden de mercado al alcanzar su precio.",
      "ru": "Bid – лучшая цена покупателей, ask – лучшая цена продавцов. Рыночная заявка исполняется сразу по лучшей доступной цене; лимитная – только по вашей цене или лучше; стоп-заявка становится рыночной при достижении цены.",
      "pt": "Bid é o melhor preço que os compradores pagam, ask o melhor que os vendedores pedem. Uma ordem a mercado executa já ao melhor preço disponível; uma limitada só ao seu preço ou melhor; uma stop vira ordem a mercado ao atingir o preço."
    },
    "keywords": {
      "en": [
        "market",
        "price",
        "order",
        "types",
        "bid",
        "ask",
        "mid",
        "last",
        "mark",
        "limit",
        "stop",
        "oco"
      ],
      "de": [
        "marktpreis",
        "orderarten",
        "bid",
        "ask",
        "mid",
        "last",
        "mark",
        "price",
        "market",
        "order",
        "limit",
        "stop"
      ],
      "tr": [
        "piyasa",
        "fiyatı",
        "emir",
        "türleri",
        "bid",
        "ask",
        "orta",
        "son",
        "mark",
        "fiyat",
        "emri",
        "limit"
      ],
      "ar": [
        "سعر",
        "السوق",
        "وأنواع",
        "الأوامر",
        "عرض",
        "طلب",
        "منتصف",
        "آخر",
        "علامة",
        "أمر",
        "سوق",
        "حد"
      ],
      "es": [
        "precio",
        "mercado",
        "tipos",
        "orden",
        "bid",
        "ask",
        "medio",
        "último",
        "marca",
        "limitada",
        "stop",
        "limit"
      ],
      "ru": [
        "рыночная",
        "цена",
        "типы",
        "заявок",
        "бид",
        "аск",
        "середина",
        "последняя",
        "маркировочная",
        "лимитная",
        "стоп",
        "лимит"
      ],
      "pt": [
        "preço",
        "mercado",
        "tipos",
        "ordem",
        "bid",
        "ask",
        "médio",
        "último",
        "marcação",
        "limitada",
        "stop",
        "limit"
      ]
    },
    "link": {
      "path": "/knowledge/market-price-order-types/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-spread",
      "kn-slippage",
      "kn-stop-loss"
    ]
  },
  {
    "id": "kn-leverage",
    "weight": 0.35,
    "q": {
      "en": "Leverage",
      "de": "Hebel (Leverage)",
      "tr": "Kaldıraç (leverage)",
      "ar": "الرافعة المالية (Leverage)",
      "es": "Apalancamiento (leverage)",
      "ru": "Кредитное плечо (leverage)",
      "pt": "Alavancagem (leverage)"
    },
    "a": {
      "en": "Leverage = position value ÷ margin. At 10:1, a 1 % price move changes your margin by 10 %. Your real risk is set by position size and stop, not by the leverage number.",
      "de": "Hebel = Positionswert ÷ Margin. Bei 10:1 verändert 1 % Kursbewegung deine Margin um 10 %. Dein echtes Risiko bestimmen Positionsgröße und Stop, nicht die Hebelzahl.",
      "tr": "Kaldıraç = pozisyon değeri ÷ teminat. 10:1'de %1'lik fiyat hareketi teminatını %10 değiştirir. Gerçek riskini kaldıraç sayısı değil, pozisyon büyüklüğü ve stop belirler.",
      "ar": "الرافعة = قيمة المركز ÷ الهامش. عند 10:1 تغيّر حركة سعر 1 % هامشك بنسبة 10 %. مخاطرتك الفعلية يحددها حجم المركز والوقف، لا رقم الرافعة.",
      "es": "Apalancamiento = valor de la posición ÷ margen. Con 10:1, un movimiento del 1 % cambia tu margen un 10 %. Tu riesgo real lo fijan el tamaño y el stop, no el número de apalancamiento.",
      "ru": "Плечо = стоимость позиции ÷ маржа. При 10:1 движение цены на 1 % меняет маржу на 10 %. Реальный риск задают размер позиции и стоп, а не число плеча.",
      "pt": "Alavancagem = valor da posição ÷ margem. Com 10:1, um movimento de 1 % muda a margem em 10 %. O risco real é definido pelo tamanho e pelo stop, não pelo número da alavancagem."
    },
    "keywords": {
      "en": [
        "leverage",
        "margin",
        "ratio",
        "10x",
        "100x",
        "exposure"
      ],
      "de": [
        "hebel",
        "leverage",
        "margin",
        "verhältnis",
        "10x",
        "100x",
        "exposure"
      ],
      "tr": [
        "kaldıraç",
        "leverage",
        "teminat",
        "oran",
        "10x",
        "100x"
      ],
      "ar": [
        "الرافعة",
        "المالية",
        "leverage",
        "رافعة",
        "هامش",
        "نسبة",
        "10x",
        "100x"
      ],
      "es": [
        "apalancamiento",
        "leverage",
        "margen",
        "ratio",
        "10x",
        "100x",
        "exposición"
      ],
      "ru": [
        "кредитное",
        "плечо",
        "leverage",
        "маржа",
        "10x",
        "100x"
      ],
      "pt": [
        "alavancagem",
        "leverage",
        "margem",
        "10x",
        "100x",
        "exposição"
      ]
    },
    "link": {
      "path": "/knowledge/leverage/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-margin",
      "kn-liquidation",
      "kn-position-size"
    ]
  },
  {
    "id": "kn-margin",
    "weight": 0.35,
    "q": {
      "en": "Margin",
      "de": "Margin",
      "tr": "Teminat (margin)",
      "ar": "الهامش (Margin)",
      "es": "Margen",
      "ru": "Маржа",
      "pt": "Margem"
    },
    "a": {
      "en": "Margin is the deposit that keeps a leveraged position open. Initial margin is needed to open, maintenance margin to keep it. If your equity falls below the maintenance level, positions are closed (margin call / liquidation).",
      "de": "Margin ist die Sicherheit, die eine gehebelte Position offen hält. Initial Margin brauchst du zum Eröffnen, Maintenance Margin zum Halten. Fällt dein Eigenkapital unter das Maintenance-Niveau, werden Positionen geschlossen (Margin Call / Liquidation).",
      "tr": "Teminat, kaldıraçlı pozisyonu açık tutan güvencedir. Açmak için başlangıç teminatı, tutmak için sürdürme teminatı gerekir. Özsermayen sürdürme seviyesinin altına düşerse pozisyonlar kapatılır (margin call / likidasyon).",
      "ar": "الهامش هو الضمان الذي يُبقي مركزًا برافعة مفتوحًا. الهامش الأولي مطلوب للفتح وهامش الصيانة للاستمرار. إذا هبطت حقوق ملكيتك تحت مستوى الصيانة تُغلق المراكز (نداء الهامش / التصفية).",
      "es": "El margen es la garantía que mantiene abierta una posición apalancada. El margen inicial se necesita para abrir y el de mantenimiento para mantenerla. Si tu capital cae por debajo del nivel de mantenimiento, se cierran posiciones (llamada de margen / liquidación).",
      "ru": "Маржа – залог, который держит позицию с плечом открытой. Начальная маржа нужна для открытия, поддерживающая – для удержания. Если капитал падает ниже поддерживающего уровня, позиции закрываются (маржин-колл / ликвидация).",
      "pt": "Margem é a garantia que mantém aberta uma posição alavancada. A margem inicial é necessária para abrir e a de manutenção para manter. Se o patrimônio cair abaixo do nível de manutenção, posições são fechadas (chamada de margem / liquidação)."
    },
    "keywords": {
      "en": [
        "margin",
        "initial",
        "maintenance",
        "free",
        "level",
        "call",
        "isolated",
        "cross"
      ],
      "de": [
        "margin",
        "initial",
        "maintenance",
        "freie",
        "level",
        "call",
        "isolated",
        "cross"
      ],
      "tr": [
        "teminat",
        "margin",
        "başlangıç",
        "sürdürme",
        "serbest",
        "seviye",
        "call",
        "isolated",
        "cross"
      ],
      "ar": [
        "الهامش",
        "margin",
        "هامش",
        "أولي",
        "صيانة",
        "حر",
        "مستوى",
        "نداء",
        "معزول",
        "مشترك"
      ],
      "es": [
        "margen",
        "inicial",
        "mantenimiento",
        "libre",
        "nivel",
        "llamada",
        "aislado",
        "cruzado"
      ],
      "ru": [
        "маржа",
        "начальная",
        "поддерживающая",
        "свободная",
        "уровень",
        "маржин",
        "колл",
        "изолированная",
        "кросс"
      ],
      "pt": [
        "margem",
        "inicial",
        "manutenção",
        "livre",
        "nível",
        "chamada",
        "isolada",
        "cruzada"
      ]
    },
    "link": {
      "path": "/knowledge/margin/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-leverage",
      "kn-liquidation",
      "kn-futures"
    ]
  },
  {
    "id": "kn-liquidation",
    "weight": 0.35,
    "q": {
      "en": "Liquidation",
      "de": "Liquidation",
      "tr": "Likidasyon",
      "ar": "التصفية (Liquidation)",
      "es": "Liquidación",
      "ru": "Ликвидация",
      "pt": "Liquidação"
    },
    "a": {
      "en": "Liquidation is the forced closing of a leveraged position when equity falls below the maintenance margin. Simplified long estimate: entry × (1 − 1/leverage + maintenance rate). Exchanges use the mark price and their own rules.",
      "de": "Liquidation ist das Zwangsschließen einer gehebelten Position, wenn die Equity unter die Maintenance Margin fällt. Vereinfachte Long-Schätzung: Einstieg × (1 − 1/Hebel + Maintenance-Rate). Börsen nutzen den Mark Price und eigene Regeln.",
      "tr": "Likidasyon, özsermaye sürdürme teminatının altına düştüğünde kaldıraçlı pozisyonun zorla kapatılmasıdır. Basitleştirilmiş long tahmini: giriş × (1 − 1/kaldıraç + sürdürme oranı). Borsalar mark fiyatını ve kendi kurallarını kullanır.",
      "ar": "التصفية هي الإغلاق الإجباري لمركز برافعة عندما تهبط حقوق الملكية تحت هامش الصيانة. تقدير مبسّط للشراء: الدخول × (1 − 1/الرافعة + معدل الصيانة). تستخدم المنصات سعر العلامة وقواعدها الخاصة.",
      "es": "La liquidación es el cierre forzoso de una posición apalancada cuando el capital cae por debajo del margen de mantenimiento. Estimación simplificada para largos: entrada × (1 − 1/apalancamiento + tasa de mantenimiento). Los exchanges usan el precio de marca y sus propias reglas.",
      "ru": "Ликвидация – принудительное закрытие позиции с плечом, когда капитал падает ниже поддерживающей маржи. Упрощённая оценка для лонга: вход × (1 − 1/плечо + ставка поддержки). Биржи используют маркировочную цену и свои правила.",
      "pt": "Liquidação é o fecho forçado de uma posição alavancada quando o patrimônio cai abaixo da margem de manutenção. Estimativa simplificada para compra: entrada × (1 − 1/alavancagem + taxa de manutenção). As exchanges usam o preço de marcação e regras próprias."
    },
    "keywords": {
      "en": [
        "liquidation",
        "price",
        "maintenance",
        "margin",
        "mark",
        "isolated"
      ],
      "de": [
        "liquidation",
        "liquidationspreis",
        "maintenance",
        "margin",
        "mark",
        "price",
        "isolated"
      ],
      "tr": [
        "likidasyon",
        "fiyatı",
        "sürdürme",
        "teminatı",
        "mark",
        "fiyat"
      ],
      "ar": [
        "التصفية",
        "liquidation",
        "تصفية",
        "سعر",
        "هامش",
        "الصيانة",
        "العلامة"
      ],
      "es": [
        "liquidación",
        "precio",
        "margen",
        "mantenimiento",
        "marca"
      ],
      "ru": [
        "ликвидация",
        "цена",
        "ликвидации",
        "поддерживающая",
        "маржа",
        "маркировочная"
      ],
      "pt": [
        "liquidação",
        "preço",
        "margem",
        "manutenção",
        "marcação"
      ]
    },
    "link": {
      "path": "/knowledge/liquidation/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-margin",
      "kn-leverage",
      "kn-stop-loss"
    ]
  },
  {
    "id": "kn-stop-loss",
    "weight": 0.35,
    "q": {
      "en": "Stop-loss",
      "de": "Stop-Loss",
      "tr": "Zarar durdur (stop-loss)",
      "ar": "وقف الخسارة (Stop-Loss)",
      "es": "Stop-loss (límite de pérdidas)",
      "ru": "Стоп-лосс",
      "pt": "Stop-loss"
    },
    "a": {
      "en": "A stop-loss is an order that closes your position when the price reaches a set level. Place it where your trade idea is proven wrong – plus a small buffer for spread – and size the position from that distance.",
      "de": "Ein Stop-Loss ist eine Order, die deine Position schließt, wenn der Kurs ein festgelegtes Niveau erreicht. Setze ihn dort, wo deine Trade-Idee widerlegt ist – plus kleinen Puffer für den Spread – und berechne die Positionsgröße aus diesem Abstand.",
      "tr": "Stop-loss, fiyat belirlenen seviyeye ulaşınca pozisyonunu kapatan emirdir. İşlem fikrinin çürüdüğü yere – spread için küçük bir tamponla – koy ve pozisyon büyüklüğünü bu mesafeden hesapla.",
      "ar": "وقف الخسارة أمر يغلق مركزك عند بلوغ السعر مستوى محددًا. ضعه حيث تثبت خطأ فكرة الصفقة – مع هامش صغير للفارق – واحسب حجم المركز من هذه المسافة.",
      "es": "Un stop-loss es una orden que cierra tu posición cuando el precio llega a un nivel fijado. Colócalo donde tu idea queda invalidada, con un pequeño margen para el spread, y calcula el tamaño a partir de esa distancia.",
      "ru": "Стоп-лосс – заявка, закрывающая позицию при достижении заданного уровня. Ставьте его там, где идея сделки опровергнута, – плюс небольшой запас на спред – и рассчитывайте размер позиции от этого расстояния.",
      "pt": "Um stop-loss é uma ordem que fecha a posição quando o preço atinge um nível definido. Coloque-o onde a ideia da operação é invalidada – com uma pequena folga para o spread – e calcule o tamanho a partir dessa distância."
    },
    "keywords": {
      "en": [
        "stop",
        "loss",
        "sl",
        "order",
        "exit",
        "buffer",
        "hunt"
      ],
      "de": [
        "stop",
        "loss",
        "sl",
        "order",
        "ausstieg",
        "puffer",
        "hunt"
      ],
      "tr": [
        "zarar",
        "durdur",
        "stop",
        "loss",
        "sl",
        "emri",
        "çıkış",
        "tampon",
        "avı"
      ],
      "ar": [
        "وقف",
        "الخسارة",
        "stop",
        "loss",
        "sl",
        "أمر",
        "خروج",
        "هامش",
        "صيد",
        "الوقف"
      ],
      "es": [
        "stop",
        "loss",
        "límite",
        "pérdidas",
        "sl",
        "orden",
        "salida",
        "margen",
        "caza",
        "stops"
      ],
      "ru": [
        "стоп",
        "лосс",
        "sl",
        "заявка",
        "выход",
        "запас",
        "охота",
        "за",
        "стопами"
      ],
      "pt": [
        "stop",
        "loss",
        "sl",
        "ordem",
        "saída",
        "folga",
        "caça",
        "aos",
        "stops"
      ]
    },
    "link": {
      "path": "/knowledge/stop-loss/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-take-profit",
      "kn-position-size",
      "kn-risk-reward"
    ]
  },
  {
    "id": "kn-take-profit",
    "weight": 0.35,
    "q": {
      "en": "Take-profit",
      "de": "Take-Profit",
      "tr": "Kâr al (take-profit)",
      "ar": "جني الربح (Take-Profit)",
      "es": "Take-profit (toma de beneficios)",
      "ru": "Тейк-профит",
      "pt": "Take-profit"
    },
    "a": {
      "en": "A take-profit (TP) is a limit order that closes your position at a planned profit level. Choose it from the chart (next opposing zone or swing), then check whether reward ÷ risk is acceptable.",
      "de": "Ein Take-Profit (TP) ist eine Limit-Order, die deine Position auf einem geplanten Gewinnniveau schließt. Wähle ihn aus dem Chart (nächste gegnerische Zone oder Swing) und prüfe dann, ob Chance ÷ Risiko akzeptabel ist.",
      "tr": "Take-profit (TP), pozisyonunu planlanan kâr seviyesinde kapatan limit emridir. Grafikten seç (bir sonraki karşıt bölge veya salınım), sonra ödül ÷ risk oranının kabul edilebilir olup olmadığına bak.",
      "ar": "جني الربح (TP) أمر حد يغلق مركزك عند مستوى ربح مخطط. اختره من الرسم (المنطقة المعاكسة التالية أو التأرجح)، ثم تحقّق من أن العائد ÷ المخاطرة مقبول.",
      "es": "Un take-profit (TP) es una orden limitada que cierra tu posición en un nivel de beneficio planificado. Elígelo en el gráfico (siguiente zona contraria o giro) y comprueba si recompensa ÷ riesgo es aceptable.",
      "ru": "Тейк-профит (TP) – лимитная заявка, закрывающая позицию на запланированном уровне прибыли. Выберите его по графику (следующая противоположная зона или экстремум) и проверьте, приемлемо ли отношение прибыли к риску.",
      "pt": "Um take-profit (TP) é uma ordem limitada que fecha a posição num nível de lucro planejado. Escolha-o no gráfico (próxima zona contrária ou topo/fundo) e confira se recompensa ÷ risco é aceitável."
    },
    "keywords": {
      "en": [
        "take",
        "profit",
        "tp",
        "target",
        "exit",
        "partial"
      ],
      "de": [
        "take",
        "profit",
        "tp",
        "ziel",
        "ausstieg",
        "teilverkauf"
      ],
      "tr": [
        "kâr",
        "al",
        "take",
        "profit",
        "tp",
        "hedef",
        "çıkış",
        "kısmi"
      ],
      "ar": [
        "جني",
        "الربح",
        "take",
        "profit",
        "tp",
        "هدف",
        "خروج",
        "جزئي"
      ],
      "es": [
        "take",
        "profit",
        "toma",
        "beneficios",
        "tp",
        "objetivo",
        "salida",
        "parcial"
      ],
      "ru": [
        "тейк",
        "профит",
        "tp",
        "цель",
        "выход",
        "частичный"
      ],
      "pt": [
        "take",
        "profit",
        "tp",
        "alvo",
        "saída",
        "parcial"
      ]
    },
    "link": {
      "path": "/knowledge/take-profit/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-stop-loss",
      "kn-risk-reward",
      "kn-supply-demand-zones"
    ]
  },
  {
    "id": "kn-risk-per-trade",
    "weight": 0.35,
    "q": {
      "en": "Risk per trade",
      "de": "Risiko pro Trade",
      "tr": "İşlem başına risk",
      "ar": "المخاطرة لكل صفقة",
      "es": "Riesgo por operación",
      "ru": "Риск на сделку",
      "pt": "Risco por operação"
    },
    "a": {
      "en": "Risk per trade is the amount you lose if your stop is hit, usually set as a percentage of the account. A common guideline is 1–2 %; it is not advice.",
      "de": "Risiko pro Trade ist der Betrag, den du verlierst, wenn dein Stop greift – meist als Prozentsatz des Kontos festgelegt. Eine verbreitete Richtlinie sind 1–2 %; keine Beratung.",
      "tr": "İşlem başına risk, stop'un gerçekleşirse kaybettiğin tutardır; genellikle hesabın yüzdesi olarak belirlenir. Yaygın yönerge %1–2'dir; tavsiye değildir.",
      "ar": "المخاطرة لكل صفقة هي المبلغ الذي تخسره إذا ضُرب الوقف، وتُحدَّد عادةً كنسبة من الحساب. الإرشاد الشائع 1–2 %، وليس نصيحة.",
      "es": "El riesgo por operación es lo que pierdes si salta tu stop, normalmente como porcentaje de la cuenta. Una pauta común es 1–2 %; no es un consejo.",
      "ru": "Риск на сделку – сумма, которую вы теряете при срабатывании стопа, обычно в процентах от счёта. Распространённый ориентир – 1–2 %; это не совет.",
      "pt": "Risco por operação é o valor que você perde se o stop for atingido, normalmente em porcentagem da conta. Uma diretriz comum é 1–2 %; não é conselho."
    },
    "keywords": {
      "en": [
        "risk",
        "per",
        "trade",
        "percent",
        "account",
        "management",
        "losing",
        "streak"
      ],
      "de": [
        "risiko",
        "pro",
        "trade",
        "prozent",
        "konto",
        "risikomanagement",
        "verlustserie"
      ],
      "tr": [
        "i̇şlem",
        "başına",
        "risk",
        "işlem",
        "yüzde",
        "hesap",
        "yönetimi",
        "kayıp",
        "serisi"
      ],
      "ar": [
        "المخاطرة",
        "لكل",
        "صفقة",
        "مخاطرة",
        "نسبة",
        "حساب",
        "إدارة",
        "المخاطر",
        "سلسلة",
        "خسائر"
      ],
      "es": [
        "riesgo",
        "por",
        "operación",
        "porcentaje",
        "cuenta",
        "gestión",
        "del",
        "racha"
      ],
      "ru": [
        "риск",
        "на",
        "сделку",
        "процент",
        "счёт",
        "менеджмент",
        "серия",
        "убытков"
      ],
      "pt": [
        "risco",
        "por",
        "operação",
        "porcentagem",
        "conta",
        "gestão",
        "sequência"
      ]
    },
    "link": {
      "path": "/knowledge/risk-per-trade/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-position-size",
      "kn-drawdown-risk-of-ruin",
      "kn-stop-loss"
    ]
  },
  {
    "id": "kn-risk-reward",
    "weight": 0.35,
    "q": {
      "en": "Risk/reward ratio (R:R) and R-multiple",
      "de": "Chance-Risiko-Verhältnis (CRV, R:R) und R-Multiple",
      "tr": "Risk/ödül oranı (R:R) ve R-katı",
      "ar": "نسبة المخاطرة إلى العائد (R:R) ومضاعف R",
      "es": "Relación riesgo/recompensa (R:R) y múltiplo R",
      "ru": "Соотношение риск/прибыль (R:R) и R-мультипликатор",
      "pt": "Relação risco/retorno (R:R) e múltiplo R"
    },
    "a": {
      "en": "R:R = (target − entry) ÷ (entry − stop). At 1:2 you plan to win twice what you risk. The R-multiple measures the actual result in units of the initial risk (R).",
      "de": "CRV = (Ziel − Einstieg) ÷ (Einstieg − Stop). Bei 1:2 planst du, das Doppelte des Risikos zu gewinnen. Das R-Multiple misst das tatsächliche Ergebnis in Einheiten des Anfangsrisikos (R).",
      "tr": "R:R = (hedef − giriş) ÷ (giriş − stop). 1:2'de riske attığının iki katını kazanmayı planlarsın. R-katı, gerçekleşen sonucu başlangıç riski (R) biriminde ölçer.",
      "ar": "R:R = (الهدف − الدخول) ÷ (الدخول − الوقف). عند 1:2 تخطط لربح ضعف ما تخاطر به. ويقيس مضاعف R النتيجة الفعلية بوحدات المخاطرة الأولية (R).",
      "es": "R:R = (objetivo − entrada) ÷ (entrada − stop). Con 1:2 planeas ganar el doble de lo que arriesgas. El múltiplo R mide el resultado real en unidades del riesgo inicial (R).",
      "ru": "R:R = (цель − вход) ÷ (вход − стоп). При 1:2 вы планируете заработать вдвое больше риска. R-мультипликатор измеряет фактический результат в единицах начального риска (R).",
      "pt": "R:R = (alvo − entrada) ÷ (entrada − stop). Em 1:2 você planeja ganhar o dobro do que arrisca. O múltiplo R mede o resultado real em unidades do risco inicial (R)."
    },
    "keywords": {
      "en": [
        "risk",
        "reward",
        "ratio",
        "multiple",
        "rr",
        "crv",
        "expectancy",
        "break",
        "even",
        "win",
        "rate"
      ],
      "de": [
        "chance",
        "risiko",
        "verhältnis",
        "crv",
        "multiple",
        "rr",
        "erwartungswert",
        "trefferquote"
      ],
      "tr": [
        "risk",
        "ödül",
        "oranı",
        "katı",
        "rr",
        "beklenti",
        "başa",
        "baş",
        "kazanma"
      ],
      "ar": [
        "نسبة",
        "المخاطرة",
        "إلى",
        "العائد",
        "ومضاعف",
        "rr",
        "مضاعف",
        "توقع",
        "الفوز"
      ],
      "es": [
        "relación",
        "riesgo",
        "recompensa",
        "múltiplo",
        "rr",
        "esperanza",
        "tasa",
        "acierto"
      ],
      "ru": [
        "соотношение",
        "риск",
        "прибыль",
        "мультипликатор",
        "rr",
        "матожидание",
        "процент",
        "выигрышей"
      ],
      "pt": [
        "relação",
        "risco",
        "retorno",
        "múltiplo",
        "rr",
        "expectativa",
        "taxa",
        "acerto"
      ]
    },
    "link": {
      "path": "/knowledge/risk-reward/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-take-profit",
      "kn-stop-loss",
      "kn-drawdown-risk-of-ruin"
    ]
  },
  {
    "id": "kn-position-size",
    "weight": 0.35,
    "q": {
      "en": "Position size",
      "de": "Positionsgröße",
      "tr": "Pozisyon büyüklüğü",
      "ar": "حجم المركز",
      "es": "Tamaño de posición",
      "ru": "Размер позиции",
      "pt": "Tamanho da posição"
    },
    "a": {
      "en": "Position size = risk amount ÷ (stop distance × contract multiplier), rounded down to the allowed step. It makes every trade risk the same planned amount, whatever the stop distance.",
      "de": "Positionsgröße = Risikobetrag ÷ (Stop-Abstand × Kontraktmultiplikator), abgerundet auf die erlaubte Schrittweite. So riskiert jeder Trade denselben geplanten Betrag, egal wie weit der Stop ist.",
      "tr": "Pozisyon büyüklüğü = risk tutarı ÷ (stop mesafesi × kontrat çarpanı), izin verilen adıma aşağı yuvarlanır. Böylece stop mesafesi ne olursa olsun her işlem aynı planlanan tutarı riske atar.",
      "ar": "حجم المركز = مبلغ المخاطرة ÷ (مسافة الوقف × مضاعِف العقد) مقرّبًا للأسفل إلى الخطوة المسموحة. هكذا تخاطر كل صفقة بالمبلغ المخطط نفسه مهما كانت مسافة الوقف.",
      "es": "Tamaño de posición = importe de riesgo ÷ (distancia al stop × multiplicador), redondeado hacia abajo al paso permitido. Así cada operación arriesga la misma cantidad planificada, sea cual sea la distancia al stop.",
      "ru": "Размер позиции = сумма риска ÷ (расстояние до стопа × множитель контракта), с округлением вниз до допустимого шага. Тогда каждая сделка рискует одной и той же суммой независимо от расстояния до стопа.",
      "pt": "Tamanho da posição = valor de risco ÷ (distância do stop × multiplicador), arredondado para baixo ao passo permitido. Assim cada operação arrisca o mesmo valor planejado, seja qual for a distância do stop."
    },
    "keywords": {
      "en": [
        "position",
        "size",
        "lot",
        "sizing",
        "calculator",
        "risk",
        "amount",
        "stop",
        "distance"
      ],
      "de": [
        "positionsgröße",
        "lotgröße",
        "berechnen",
        "risikobetrag",
        "stop",
        "abstand"
      ],
      "tr": [
        "pozisyon",
        "büyüklüğü",
        "lot",
        "hesaplama",
        "risk",
        "tutarı",
        "stop",
        "mesafesi"
      ],
      "ar": [
        "حجم",
        "المركز",
        "اللوت",
        "حساب",
        "مبلغ",
        "المخاطرة",
        "مسافة",
        "الوقف"
      ],
      "es": [
        "tamaño",
        "posición",
        "lote",
        "cálculo",
        "importe",
        "riesgo",
        "distancia",
        "stop"
      ],
      "ru": [
        "размер",
        "позиции",
        "лота",
        "расчёт",
        "сумма",
        "риска",
        "расстояние",
        "стопа"
      ],
      "pt": [
        "tamanho",
        "da",
        "posição",
        "do",
        "lote",
        "cálculo",
        "valor",
        "risco",
        "distância",
        "stop"
      ]
    },
    "link": {
      "path": "/knowledge/position-size/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-risk-per-trade",
      "kn-lot-contract-size",
      "kn-pip-tick"
    ]
  },
  {
    "id": "kn-drawdown-risk-of-ruin",
    "weight": 0.35,
    "q": {
      "en": "Drawdown and risk of ruin",
      "de": "Drawdown und Ruinrisiko",
      "tr": "Düşüş (drawdown) ve iflas riski",
      "ar": "التراجع (Drawdown) وخطر الإفلاس",
      "es": "Drawdown y riesgo de ruina",
      "ru": "Просадка и риск разорения",
      "pt": "Drawdown e risco de ruína"
    },
    "a": {
      "en": "Drawdown is the fall from an account peak to a low, in %. Recovery needs gain = 1 ÷ (1 − drawdown) − 1. Risk of ruin is the chance of losing so much that you cannot continue; it cannot be calculated reliably for real trading.",
      "de": "Drawdown ist der Rückgang vom Kontohöchststand zu einem Tief, in %. Zur Erholung nötig: Gewinn = 1 ÷ (1 − Drawdown) − 1. Ruinrisiko ist die Chance, so viel zu verlieren, dass man nicht weitermachen kann; für echtes Trading lässt es sich nicht verlässlich berechnen.",
      "tr": "Drawdown, hesap zirvesinden bir dibe % düşüştür. Toparlanma için gereken kazanç = 1 ÷ (1 − düşüş) − 1. İflas riski, devam edemeyecek kadar çok kaybetme olasılığıdır; gerçek trading için güvenilir şekilde hesaplanamaz.",
      "ar": "التراجع هو الهبوط من قمة الحساب إلى قاع بالنسبة المئوية. الربح اللازم للتعافي = 1 ÷ (1 − التراجع) − 1. خطر الإفلاس هو احتمال خسارة الكثير بحيث لا تستطيع الاستمرار، ولا يمكن حسابه بموثوقية للتداول الحقيقي.",
      "es": "El drawdown es la caída desde el máximo de la cuenta hasta un mínimo, en %. Para recuperar hace falta una ganancia = 1 ÷ (1 − drawdown) − 1. El riesgo de ruina es la probabilidad de perder tanto que no puedas continuar; no se puede calcular de forma fiable para el trading real.",
      "ru": "Просадка – падение счёта от пика до минимума в %. Для восстановления нужен рост = 1 ÷ (1 − просадка) − 1. Риск разорения – вероятность потерять столько, что продолжать нельзя; для реальной торговли его надёжно не посчитать.",
      "pt": "Drawdown é a queda do pico da conta até um fundo, em %. Para recuperar é preciso ganho = 1 ÷ (1 − drawdown) − 1. Risco de ruína é a chance de perder tanto que não dá para continuar; não pode ser calculado com confiança no trading real."
    },
    "keywords": {
      "en": [
        "drawdown",
        "risk",
        "ruin",
        "max",
        "recovery",
        "losing",
        "streak",
        "probability"
      ],
      "de": [
        "drawdown",
        "ruinrisiko",
        "maximaler",
        "erholung",
        "verlustserie",
        "wahrscheinlichkeit"
      ],
      "tr": [
        "düşüş",
        "drawdown",
        "iflas",
        "riski",
        "azami",
        "toparlanma",
        "kayıp",
        "serisi",
        "olasılık"
      ],
      "ar": [
        "التراجع",
        "drawdown",
        "وخطر",
        "الإفلاس",
        "تراجع",
        "أقصى",
        "تعافٍ",
        "خطر",
        "سلسلة",
        "خسائر",
        "احتمال"
      ],
      "es": [
        "drawdown",
        "riesgo",
        "ruina",
        "máximo",
        "recuperación",
        "racha",
        "probabilidad"
      ],
      "ru": [
        "просадка",
        "риск",
        "разорения",
        "максимальная",
        "восстановление",
        "серия",
        "вероятность"
      ],
      "pt": [
        "drawdown",
        "risco",
        "ruína",
        "máximo",
        "recuperação",
        "sequência",
        "probabilidade"
      ]
    },
    "link": {
      "path": "/knowledge/drawdown-risk-of-ruin/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-risk-per-trade",
      "kn-risk-reward",
      "kn-position-size"
    ]
  },
  {
    "id": "kn-spread",
    "weight": 0.35,
    "q": {
      "en": "Spread",
      "de": "Spread",
      "tr": "Spread (alış-satış farkı)",
      "ar": "الفارق (Spread)",
      "es": "Spread (diferencial)",
      "ru": "Спред",
      "pt": "Spread"
    },
    "a": {
      "en": "The spread is ask minus bid. You buy at the ask and sell at the bid, so every new position starts slightly negative by the spread. Spread cost = spread × units.",
      "de": "Der Spread ist Ask minus Bid. Du kaufst zum Ask und verkaufst zum Bid – jede neue Position startet also um den Spread im Minus. Spread-Kosten = Spread × Einheiten.",
      "tr": "Spread, ask eksi bid'dir. Ask'tan alır, bid'den satarsın; yani her yeni pozisyon spread kadar eksiden başlar. Spread maliyeti = spread × birim.",
      "ar": "الفارق = سعر الطلب − سعر العرض. تشتري بسعر الطلب وتبيع بسعر العرض، لذا يبدأ كل مركز جديد بخسارة صغيرة بقدر الفارق. تكلفة الفارق = الفارق × الوحدات.",
      "es": "El spread es ask menos bid. Compras al ask y vendes al bid, así que cada posición nueva empieza ligeramente en negativo por el spread. Coste = spread × unidades.",
      "ru": "Спред = аск − бид. Вы покупаете по аску и продаёте по биду, поэтому каждая новая позиция начинается с минуса на величину спреда. Затраты = спред × единицы.",
      "pt": "O spread é ask menos bid. Você compra no ask e vende no bid, então toda posição nova começa um pouco negativa pelo spread. Custo = spread × unidades."
    },
    "keywords": {
      "en": [
        "spread",
        "bid",
        "ask",
        "cost",
        "pips",
        "raw",
        "variable",
        "fixed"
      ],
      "de": [
        "spread",
        "bid",
        "ask",
        "kosten",
        "pips",
        "raw",
        "variabel",
        "fest"
      ],
      "tr": [
        "spread",
        "alış",
        "satış",
        "farkı",
        "bid",
        "ask",
        "maliyet",
        "pip",
        "raw",
        "değişken",
        "sabit"
      ],
      "ar": [
        "الفارق",
        "spread",
        "فارق",
        "عرض",
        "طلب",
        "تكلفة",
        "نقاط",
        "خام",
        "متغير",
        "ثابت"
      ],
      "es": [
        "spread",
        "diferencial",
        "bid",
        "ask",
        "coste",
        "pips",
        "raw",
        "variable",
        "fijo"
      ],
      "ru": [
        "спред",
        "бид",
        "аск",
        "затраты",
        "пункты",
        "raw",
        "плавающий",
        "фиксированный"
      ],
      "pt": [
        "spread",
        "bid",
        "ask",
        "custo",
        "pips",
        "raw",
        "variável",
        "fixo"
      ]
    },
    "link": {
      "path": "/knowledge/spread/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-commission",
      "kn-slippage",
      "kn-market-price-order-types"
    ]
  },
  {
    "id": "kn-commission",
    "weight": 0.35,
    "q": {
      "en": "Commission and trading fees",
      "de": "Kommission und Handelsgebühren",
      "tr": "Komisyon ve işlem ücretleri",
      "ar": "العمولة ورسوم التداول",
      "es": "Comisión y tarifas de trading",
      "ru": "Комиссия и торговые сборы",
      "pt": "Comissão e taxas de negociação"
    },
    "a": {
      "en": "A commission is a fee per trade: either a fixed amount per lot and side, or a percentage of the position value. Count it twice – on opening and on closing.",
      "de": "Eine Kommission ist eine Gebühr pro Trade: entweder ein fester Betrag pro Lot und Seite oder ein Prozentsatz des Positionswerts. Rechne sie doppelt – beim Eröffnen und beim Schließen.",
      "tr": "Komisyon, işlem başına ücrettir: lot ve taraf başına sabit tutar ya da pozisyon değerinin yüzdesi. İki kez say – açılışta ve kapanışta.",
      "ar": "العمولة رسم لكل صفقة: إما مبلغ ثابت لكل لوت وجهة، أو نسبة من قيمة المركز. احسبها مرتين – عند الفتح وعند الإغلاق.",
      "es": "La comisión es una tarifa por operación: un importe fijo por lote y lado o un porcentaje del valor de la posición. Cuéntala dos veces: al abrir y al cerrar.",
      "ru": "Комиссия – плата за сделку: фиксированная сумма за лот и сторону или процент от стоимости позиции. Учитывайте её дважды – при открытии и закрытии.",
      "pt": "A comissão é uma taxa por operação: um valor fixo por lote e lado ou uma porcentagem do valor da posição. Conte duas vezes – na abertura e no fecho."
    },
    "keywords": {
      "en": [
        "commission",
        "trading",
        "fees",
        "fee",
        "maker",
        "taker",
        "round",
        "turn",
        "per",
        "lot"
      ],
      "de": [
        "kommission",
        "handelsgebühren",
        "gebühr",
        "maker",
        "taker",
        "round",
        "turn",
        "pro",
        "lot"
      ],
      "tr": [
        "komisyon",
        "işlem",
        "ücretleri",
        "ücret",
        "maker",
        "taker",
        "gidiş",
        "dönüş",
        "lot",
        "başına"
      ],
      "ar": [
        "العمولة",
        "ورسوم",
        "التداول",
        "عمولة",
        "رسوم",
        "صانع",
        "آخذ",
        "دورة",
        "كاملة",
        "لكل",
        "لوت"
      ],
      "es": [
        "comisión",
        "tarifas",
        "trading",
        "tarifa",
        "maker",
        "taker",
        "ida",
        "vuelta",
        "por",
        "lote"
      ],
      "ru": [
        "комиссия",
        "торговые",
        "сборы",
        "сбор",
        "мейкер",
        "тейкер",
        "полный",
        "круг",
        "за",
        "лот"
      ],
      "pt": [
        "comissão",
        "taxas",
        "negociação",
        "taxa",
        "maker",
        "taker",
        "ida",
        "volta",
        "por",
        "lote"
      ]
    },
    "link": {
      "path": "/knowledge/commission/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-spread",
      "kn-slippage",
      "kn-lot-contract-size"
    ]
  },
  {
    "id": "kn-pip-tick",
    "weight": 0.35,
    "q": {
      "en": "Pip and tick",
      "de": "Pip und Tick",
      "tr": "Pip ve tick",
      "ar": "النقطة (Pip) والتك (Tick)",
      "es": "Pip y tick",
      "ru": "Пункт (pip) и тик",
      "pt": "Pip e tick"
    },
    "a": {
      "en": "A pip is 0.0001 for most currency pairs (0.01 for JPY pairs). A tick is the smallest price step of a contract. Value = lots × contract size × pip (or tick) size, converted into your account currency.",
      "de": "Ein Pip ist 0,0001 bei den meisten Währungspaaren (0,01 bei JPY-Paaren). Ein Tick ist der kleinste Kursschritt eines Kontrakts. Wert = Lots × Kontraktgröße × Pip- (oder Tick-)Größe, umgerechnet in die Kontowährung.",
      "tr": "Pip, çoğu döviz çiftinde 0,0001'dir (JPY çiftlerinde 0,01). Tick, bir kontratın en küçük fiyat adımıdır. Değer = lot × kontrat büyüklüğü × pip (veya tick) büyüklüğü, hesap para birimine çevrilmiş.",
      "ar": "النقطة 0.0001 لمعظم أزواج العملات (0.01 لأزواج الين). التك أصغر خطوة سعرية للعقد. القيمة = اللوتات × حجم العقد × حجم النقطة (أو التك)، محوّلة إلى عملة الحساب.",
      "es": "Un pip es 0,0001 en la mayoría de pares (0,01 en los pares con JPY). Un tick es el paso mínimo de precio de un contrato. Valor = lotes × tamaño del contrato × tamaño del pip (o tick), convertido a la divisa de la cuenta.",
      "ru": "Пункт – 0,0001 для большинства валютных пар (0,01 для пар с JPY). Тик – минимальный шаг цены контракта. Стоимость = лоты × размер контракта × размер пункта (или тика) в валюте счёта.",
      "pt": "Um pip é 0,0001 na maioria dos pares (0,01 nos pares com JPY). Um tick é o menor passo de preço de um contrato. Valor = lotes × tamanho do contrato × tamanho do pip (ou tick), convertido para a moeda da conta."
    },
    "keywords": {
      "en": [
        "pip",
        "tick",
        "value",
        "size",
        "point",
        "pipette"
      ],
      "de": [
        "pip",
        "tick",
        "wert",
        "größe",
        "punkt",
        "pipette"
      ],
      "tr": [
        "pip",
        "tick",
        "değeri",
        "büyüklüğü",
        "puan"
      ],
      "ar": [
        "النقطة",
        "pip",
        "والتك",
        "tick",
        "نقطة",
        "تك",
        "قيمة",
        "حجم",
        "التك"
      ],
      "es": [
        "pip",
        "tick",
        "valor",
        "del",
        "tamaño",
        "punto"
      ],
      "ru": [
        "пункт",
        "pip",
        "тик",
        "стоимость",
        "пункта",
        "размер",
        "тика"
      ],
      "pt": [
        "pip",
        "tick",
        "valor",
        "do",
        "tamanho",
        "ponto"
      ]
    },
    "link": {
      "path": "/knowledge/pip-tick/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-lot-contract-size",
      "kn-forex",
      "kn-position-size"
    ]
  },
  {
    "id": "kn-lot-contract-size",
    "weight": 0.35,
    "q": {
      "en": "Lot and contract size",
      "de": "Lot und Kontraktgröße",
      "tr": "Lot ve kontrat büyüklüğü",
      "ar": "اللوت وحجم العقد",
      "es": "Lote y tamaño del contrato",
      "ru": "Лот и размер контракта",
      "pt": "Lote e tamanho do contrato"
    },
    "a": {
      "en": "A lot is a standard trade size. Units = lots × contract size. In forex 1 lot is usually 100,000 units of the base currency; for gold, indices and crypto CFDs the contract size differs by broker.",
      "de": "Ein Lot ist eine Standard-Handelsgröße. Einheiten = Lots × Kontraktgröße. Im Forex ist 1 Lot meist 100.000 Einheiten der Basiswährung; bei Gold, Indizes und Krypto-CFDs unterscheidet sich die Kontraktgröße je nach Broker.",
      "tr": "Lot, standart işlem büyüklüğüdür. Birim = lot × kontrat büyüklüğü. Forex'te 1 lot genellikle baz para biriminin 100.000 birimidir; altın, endeks ve kripto CFD'lerinde kontrat büyüklüğü aracıya göre değişir.",
      "ar": "اللوت حجم تداول قياسي. الوحدات = اللوتات × حجم العقد. في الفوركس يساوي اللوت عادةً 100,000 وحدة من العملة الأساسية، أما في الذهب والمؤشرات وCFD العملات الرقمية فيختلف حجم العقد حسب الوسيط.",
      "es": "Un lote es un tamaño de operación estándar. Unidades = lotes × tamaño del contrato. En forex 1 lote suele ser 100.000 unidades de la divisa base; en oro, índices y CFD de cripto el tamaño varía según el bróker.",
      "ru": "Лот – стандартный объём сделки. Единицы = лоты × размер контракта. На форексе 1 лот обычно 100 000 единиц базовой валюты; для золота, индексов и крипто-CFD размер контракта у брокеров разный.",
      "pt": "Um lote é um tamanho padrão de operação. Unidades = lotes × tamanho do contrato. No forex 1 lote costuma ser 100.000 unidades da moeda base; em ouro, índices e CFDs de cripto o tamanho varia por corretora."
    },
    "keywords": {
      "en": [
        "lot",
        "contract",
        "size",
        "standard",
        "mini",
        "micro",
        "units",
        "volume"
      ],
      "de": [
        "lot",
        "kontraktgröße",
        "standard",
        "mini",
        "micro",
        "einheiten",
        "volumen"
      ],
      "tr": [
        "lot",
        "kontrat",
        "büyüklüğü",
        "standart",
        "mini",
        "mikro",
        "birim",
        "hacim"
      ],
      "ar": [
        "اللوت",
        "وحجم",
        "العقد",
        "لوت",
        "قياسي",
        "ميني",
        "مايكرو",
        "حجم",
        "وحدات"
      ],
      "es": [
        "lote",
        "tamaño",
        "del",
        "contrato",
        "estándar",
        "mini",
        "micro",
        "unidades",
        "volumen"
      ],
      "ru": [
        "лот",
        "размер",
        "контракта",
        "стандартный",
        "мини",
        "микро",
        "единицы",
        "объём"
      ],
      "pt": [
        "lote",
        "tamanho",
        "do",
        "contrato",
        "padrão",
        "mini",
        "micro",
        "unidades",
        "volume"
      ]
    },
    "link": {
      "path": "/knowledge/lot-contract-size/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-pip-tick",
      "kn-position-size",
      "kn-commission"
    ]
  },
  {
    "id": "kn-slippage",
    "weight": 0.35,
    "q": {
      "en": "Slippage",
      "de": "Slippage",
      "tr": "Kayma (slippage)",
      "ar": "الانزلاق السعري (Slippage)",
      "es": "Deslizamiento (slippage)",
      "ru": "Проскальзывание (slippage)",
      "pt": "Derrapagem (slippage)"
    },
    "a": {
      "en": "Slippage = fill price − expected price (worse for you = cost). It happens with market and stop orders when liquidity is thin or price moves fast.",
      "de": "Slippage = Ausführungspreis − erwarteter Preis (schlechter für dich = Kosten). Sie tritt bei Market- und Stop-Orders auf, wenn die Liquidität dünn ist oder der Kurs schnell läuft.",
      "tr": "Slippage = gerçekleşme fiyatı − beklenen fiyat (senin için kötü = maliyet). Likidite zayıfken veya fiyat hızlı hareket ederken piyasa ve stop emirlerinde olur.",
      "ar": "الانزلاق = سعر التنفيذ − السعر المتوقع (الأسوأ لك = تكلفة). يحدث مع أوامر السوق والوقف عندما تكون السيولة ضعيفة أو يتحرك السعر بسرعة.",
      "es": "Slippage = precio de ejecución − precio esperado (peor para ti = coste). Ocurre con órdenes de mercado y stop cuando hay poca liquidez o el precio se mueve rápido.",
      "ru": "Проскальзывание = цена исполнения − ожидаемая цена (хуже для вас = затраты). Бывает у рыночных и стоп-заявок при низкой ликвидности или быстром движении.",
      "pt": "Slippage = preço de execução − preço esperado (pior para você = custo). Acontece com ordens a mercado e stop quando a liquidez é baixa ou o preço se move rápido."
    },
    "keywords": {
      "en": [
        "slippage",
        "fill",
        "price",
        "gap",
        "execution",
        "liquidity"
      ],
      "de": [
        "slippage",
        "ausführungspreis",
        "kurslücke",
        "ausführung",
        "liquidität"
      ],
      "tr": [
        "kayma",
        "slippage",
        "gerçekleşme",
        "fiyatı",
        "boşluk",
        "likidite"
      ],
      "ar": [
        "الانزلاق",
        "السعري",
        "slippage",
        "انزلاق",
        "سعر",
        "التنفيذ",
        "فجوة",
        "سيولة"
      ],
      "es": [
        "deslizamiento",
        "slippage",
        "precio",
        "ejecución",
        "hueco",
        "liquidez"
      ],
      "ru": [
        "проскальзывание",
        "slippage",
        "цена",
        "исполнения",
        "гэп",
        "ликвидность"
      ],
      "pt": [
        "derrapagem",
        "slippage",
        "preço",
        "execução",
        "gap",
        "liquidez"
      ]
    },
    "link": {
      "path": "/knowledge/slippage/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-spread",
      "kn-stop-loss",
      "kn-market-price-order-types"
    ]
  },
  {
    "id": "kn-funding",
    "weight": 0.35,
    "q": {
      "en": "Funding (perpetual futures)",
      "de": "Funding (Perpetual Futures)",
      "tr": "Funding (perpetual vadeli)",
      "ar": "التمويل (Funding) في العقود الدائمة",
      "es": "Funding (futuros perpetuos)",
      "ru": "Фандинг (бессрочные фьючерсы)",
      "pt": "Funding (futuros perpétuos)"
    },
    "a": {
      "en": "Funding = position value × funding rate, paid every interval (e.g. 1 h or 8 h). With a positive rate longs pay shorts; with a negative rate shorts pay longs.",
      "de": "Funding = Positionswert × Funding-Rate, gezahlt in jedem Intervall (z. B. 1 h oder 8 h). Bei positiver Rate zahlen Longs an Shorts; bei negativer Rate Shorts an Longs.",
      "tr": "Funding = pozisyon değeri × funding oranı; her aralıkta ödenir (ör. 1 sa veya 8 sa). Pozitif oranda long'lar short'lara, negatif oranda short'lar long'lara öder.",
      "ar": "التمويل = قيمة المركز × معدل التمويل، ويُدفع في كل فترة (مثل ساعة أو 8 ساعات). مع معدل موجب يدفع أصحاب المراكز الطويلة للقصيرة، ومع السالب العكس.",
      "es": "Funding = valor de la posición × tasa de funding, pagado en cada intervalo (p. ej., 1 h u 8 h). Con tasa positiva los largos pagan a los cortos; con tasa negativa, al revés.",
      "ru": "Фандинг = стоимость позиции × ставка фандинга, платится каждый интервал (например, 1 ч или 8 ч). При положительной ставке лонги платят шортам, при отрицательной – наоборот.",
      "pt": "Funding = valor da posição × taxa de funding, pago a cada intervalo (ex.: 1 h ou 8 h). Com taxa positiva os comprados pagam aos vendidos; com taxa negativa, o contrário."
    },
    "keywords": {
      "en": [
        "funding",
        "perpetual",
        "futures",
        "rate",
        "perp",
        "premium",
        "index",
        "interval"
      ],
      "de": [
        "funding",
        "perpetual",
        "futures",
        "rate",
        "perp",
        "prämie",
        "index",
        "intervall"
      ],
      "tr": [
        "funding",
        "perpetual",
        "vadeli",
        "oranı",
        "perp",
        "prim",
        "endeks",
        "aralık"
      ],
      "ar": [
        "التمويل",
        "funding",
        "في",
        "العقود",
        "الدائمة",
        "معدل",
        "دائم",
        "علاوة",
        "مؤشر",
        "فترة"
      ],
      "es": [
        "funding",
        "futuros",
        "perpetuos",
        "tasa",
        "perpetuo",
        "prima",
        "índice",
        "intervalo"
      ],
      "ru": [
        "фандинг",
        "бессрочные",
        "фьючерсы",
        "ставка",
        "фандинга",
        "бессрочный",
        "премия",
        "индекс",
        "интервал"
      ],
      "pt": [
        "funding",
        "futuros",
        "perpétuos",
        "taxa",
        "perpétuo",
        "prêmio",
        "índice",
        "intervalo"
      ]
    },
    "link": {
      "path": "/knowledge/funding/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-futures",
      "kn-swap-overnight",
      "kn-liquidation"
    ]
  },
  {
    "id": "kn-swap-overnight",
    "weight": 0.35,
    "q": {
      "en": "Swap and overnight fees",
      "de": "Swap und Übernachtgebühren",
      "tr": "Swap ve gecelik ücretler",
      "ar": "السواب ورسوم التبييت",
      "es": "Swap y costes overnight",
      "ru": "Своп и плата за перенос через ночь",
      "pt": "Swap e taxas overnight"
    },
    "a": {
      "en": "A swap (overnight fee, rollover) is a daily financing charge or credit for CFD/forex positions held past the rollover time (often 5 pm New York). Brokers show it per lot and night; on one weekday it is usually charged three times.",
      "de": "Ein Swap (Übernachtgebühr, Rollover) ist eine tägliche Finanzierungsbelastung oder -gutschrift für CFD-/Forex-Positionen, die über die Rollover-Zeit (oft 17 Uhr New York) gehalten werden. Broker zeigen ihn pro Lot und Nacht; an einem Wochentag wird er meist dreifach berechnet.",
      "tr": "Swap (gecelik ücret, rollover), rollover saatinden (genellikle New York 17:00) sonra tutulan CFD/forex pozisyonları için günlük finansman borcu veya alacağıdır. Aracılar bunu lot ve gece başına gösterir; haftanın bir gününde genellikle üç kat alınır.",
      "ar": "السواب (رسوم التبييت، rollover) رسم أو إضافة تمويل يومية لمراكز CFD والفوركس المحتفظ بها بعد وقت التبييت (غالبًا 5 مساءً بتوقيت نيويورك). يعرضه الوسطاء لكل لوت وليلة، ويُحتسب عادةً ثلاث مرات في أحد أيام الأسبوع.",
      "es": "El swap (coste overnight, rollover) es un cargo o abono diario de financiación para posiciones de CFD/forex mantenidas tras la hora de rollover (a menudo las 17:00 de Nueva York). Los brókers lo muestran por lote y noche; un día de la semana suele cobrarse triple.",
      "ru": "Своп (плата за перенос, ролловер) – ежедневное списание или начисление за CFD-/форекс-позиции, удерживаемые после времени ролловера (часто 17:00 по Нью-Йорку). Брокеры указывают его за лот и ночь; в один из будних дней он обычно тройной.",
      "pt": "O swap (taxa overnight, rollover) é um débito ou crédito diário de financiamento para posições de CFD/forex mantidas após o horário de rollover (muitas vezes 17h de Nova York). As corretoras mostram por lote e noite; num dia da semana costuma ser cobrado em triplo."
    },
    "keywords": {
      "en": [
        "swap",
        "overnight",
        "fees",
        "rollover",
        "fee",
        "financing",
        "triple",
        "tom",
        "next"
      ],
      "de": [
        "swap",
        "übernachtgebühren",
        "rollover",
        "übernachtgebühr",
        "finanzierung",
        "triple",
        "tom",
        "next"
      ],
      "tr": [
        "swap",
        "gecelik",
        "ücretler",
        "rollover",
        "ücret",
        "finansman",
        "üçlü",
        "tom",
        "next"
      ],
      "ar": [
        "السواب",
        "ورسوم",
        "التبييت",
        "سواب",
        "تبييت",
        "رسوم",
        "ليلية",
        "تمويل",
        "ثلاثي"
      ],
      "es": [
        "swap",
        "costes",
        "overnight",
        "rollover",
        "coste",
        "financiación",
        "triple",
        "tom",
        "next"
      ],
      "ru": [
        "своп",
        "плата",
        "за",
        "перенос",
        "через",
        "ночь",
        "ролловер",
        "финансирование",
        "тройной",
        "tom",
        "next"
      ],
      "pt": [
        "swap",
        "taxas",
        "overnight",
        "rollover",
        "taxa",
        "financiamento",
        "triplo",
        "tom",
        "next"
      ]
    },
    "link": {
      "path": "/knowledge/swap-overnight/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-funding",
      "kn-cfd",
      "kn-forex"
    ]
  },
  {
    "id": "kn-supply-demand-zones",
    "weight": 0.35,
    "q": {
      "en": "Supply and demand zones",
      "de": "Angebots- und Nachfragezonen (Supply & Demand)",
      "tr": "Arz ve talep bölgeleri",
      "ar": "مناطق العرض والطلب",
      "es": "Zonas de oferta y demanda",
      "ru": "Зоны спроса и предложения",
      "pt": "Zonas de oferta e demanda"
    },
    "a": {
      "en": "Supply and demand zones are a chart reading: a short pause (base of 1–3 candles) followed by a strong move away. Many traders mark the base as a zone and plan trades when price returns to it. It is a model, not proof of who traded there; there is no measured hit rate.",
      "de": "Angebots- und Nachfragezonen sind eine Chart-Lesart: eine kurze Pause (Basis aus 1–3 Kerzen), gefolgt von einer kräftigen Bewegung weg. Viele Trader markieren die Basis als Zone und planen Trades, wenn der Kurs zurückkehrt. Es ist ein Modell, kein Beweis, wer dort gehandelt hat; eine gemessene Trefferquote gibt es nicht.",
      "tr": "Arz ve talep bölgeleri bir grafik yorumudur: kısa bir duraklama (1–3 mumluk taban) ve ardından güçlü bir uzaklaşma. Birçok trader tabanı bölge olarak işaretler ve fiyat geri döndüğünde işlem planlar. Bu bir modeldir, orada kimin işlem yaptığının kanıtı değildir; ölçülmüş bir isabet oranı yoktur.",
      "ar": "مناطق العرض والطلب قراءة للرسم: توقف قصير (قاعدة من 1–3 شموع) تتبعه حركة قوية مبتعدة. يحدد كثير من المتداولين القاعدة كمنطقة ويخططون صفقات عند عودة السعر إليها. إنها نموذج، لا دليل على من تداول هناك، ولا توجد نسبة نجاح مقيسة.",
      "es": "Las zonas de oferta y demanda son una lectura del gráfico: una pausa corta (base de 1–3 velas) seguida de un fuerte alejamiento. Muchos traders marcan la base como zona y planifican operaciones cuando el precio vuelve. Es un modelo, no una prueba de quién operó allí; no hay tasa de acierto medida.",
      "ru": "Зоны спроса и предложения – интерпретация графика: короткая пауза (база из 1–3 свечей), затем сильный уход цены. Многие трейдеры отмечают базу как зону и планируют сделки при возврате цены. Это модель, а не доказательство того, кто там торговал; измеренного процента попаданий нет.",
      "pt": "Zonas de oferta e demanda são uma leitura do gráfico: uma pausa curta (base de 1–3 velas) seguida de um forte afastamento. Muitos traders marcam a base como zona e planejam operações quando o preço volta. É um modelo, não prova de quem negociou ali; não há taxa de acerto medida."
    },
    "keywords": {
      "en": [
        "supply",
        "demand",
        "zones",
        "zone",
        "rbr",
        "dbr",
        "rbd",
        "dbd",
        "base",
        "imbalance",
        "fvg",
        "bos"
      ],
      "de": [
        "angebots",
        "nachfragezonen",
        "supply",
        "demand",
        "angebot",
        "nachfrage",
        "zone",
        "rbr",
        "dbr",
        "rbd",
        "dbd",
        "basis"
      ],
      "tr": [
        "arz",
        "talep",
        "bölgeleri",
        "bölge",
        "rbr",
        "dbr",
        "rbd",
        "dbd",
        "taban",
        "dengesizlik",
        "fvg",
        "bos"
      ],
      "ar": [
        "مناطق",
        "العرض",
        "والطلب",
        "عرض",
        "طلب",
        "منطقة",
        "rbr",
        "dbr",
        "rbd",
        "dbd",
        "قاعدة",
        "اختلال"
      ],
      "es": [
        "zonas",
        "oferta",
        "demanda",
        "zona",
        "rbr",
        "dbr",
        "rbd",
        "dbd",
        "base",
        "desequilibrio",
        "fvg",
        "bos"
      ],
      "ru": [
        "зоны",
        "спроса",
        "предложения",
        "спрос",
        "предложение",
        "зона",
        "rbr",
        "dbr",
        "rbd",
        "dbd",
        "база",
        "дисбаланс"
      ],
      "pt": [
        "zonas",
        "oferta",
        "demanda",
        "zona",
        "rbr",
        "dbr",
        "rbd",
        "dbd",
        "base",
        "desequilíbrio",
        "fvg",
        "bos"
      ]
    },
    "link": {
      "path": "/knowledge/supply-demand-zones/",
      "label": {
        "en": "Full lesson →",
        "de": "Ganze Lektion →",
        "tr": "Tüm ders →",
        "ar": "الدرس كاملًا ←",
        "es": "Lección completa →",
        "ru": "Полный урок →",
        "pt": "Lição completa →"
      }
    },
    "related": [
      "kn-stop-loss",
      "kn-risk-reward",
      "kn-position-size"
    ]
  }
];
