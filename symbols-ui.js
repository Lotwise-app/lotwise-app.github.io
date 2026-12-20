/* Generated from src/ – do not edit, run npm run build */
var LotwiseSymbolsUI = (function() {
  "use strict";
  var S = typeof LotwiseSymbols !== "undefined" ? LotwiseSymbols : null;
  var T = {
    en: {
      allPairs: "All pairs",
      close: "Close",
      coinInfo: "Coin info",
      search: "Search all pairs (name, ticker, exchange)",
      all: "All",
      fav: "Favourites",
      recent: "Recently used",
      ex: "Exchange",
      allEx: "All exchanges",
      type: "Market",
      spot: "Spot",
      perp: "Perpetual",
      both: "Spot + Perpetual",
      cat: "Category",
      allCat: "All categories",
      minVol: "Min. 24h volume",
      any: "any",
      none: "No pair found. Lower the minimum volume or change the filter.",
      noneFav: "No favourites yet – tap ☆ next to a pair.",
      noneRecent: "No pair used yet.",
      more: "Showing the {n} most traded results – type more to narrow down.",
      vol: "24h vol.",
      star: "Favourite",
      pick: "Choose",
      wHigh: "High risk:",
      volBad: "volume implausible (hidden)",
      lowVol: "low liquidity",
      noVol: "volume unknown",
      spread: "large spread",
      new: "newly listed",
      stale: "data not current",
      status: "Pairs: {n} · as of {t} · source: public exchange lists",
      unavailable: "Data currently unavailable",
      exDown: "{ex}: currently unavailable (last list {t})",
      exRegion: "{ex}: may not be available in your region – the exchange blocks access from some regions (last list {t})",
      exRegionNever: "{ex}: may not be available in your region – the exchange blocks access from some regions",
      exNever: "{ex}: currently unavailable",
      live: "{ex}: updated in your browser",
      defNote: "Default: only pairs with at least 1 million USD 24h volume, so beginners do not end up in illiquid coins.",
      rules: "Pair rules",
      tick: "Price step (tick)",
      step: "Size step",
      minQty: "Minimum size",
      contract: "Contract size",
      maxLev: "Max. leverage",
      listed: "Listed",
      exVol: "24h volume (exchange)",
      spreadL: "Spread",
      notPublic: "not published",
      coin: "Coin info",
      rank: "Rank",
      mcap: "Market cap",
      cgVol: "24h volume (all markets)",
      athDist: "Distance to all-time high",
      circ: "Circulating supply",
      ath: "All-time high",
      atl: "All-time low",
      catL: "Category",
      cg: "Data from CoinGecko",
      asOf: "as of",
      noCoin: "No coin info: assignment not certain or not available – better no info than wrong info.",
      model: "Learning aid – facts, not a recommendation. No signal.",
      source: "Source",
      open: "Open in Practice",
      calc: "Calculator",
      perpOnly: "Practice uses perpetual data – this spot pair has no perpetual on {ex}.",
      cats: { metals: "Precious metals", stable: "Stablecoins", l1: "Layer 1", l2: "Layer 2", meme: "Meme", defi: "DeFi", ai: "AI", gaming: "Gaming", rwa: "Real-world assets", stocks: "Tokenized stocks", exchange: "Exchange tokens", other: "Other", unknown: "Without category" }
    },
    de: {
      allPairs: "Alle Paare",
      close: "Schließen",
      coinInfo: "Coin-Info",
      search: "Alle Paare durchsuchen (Name, Ticker, Börse)",
      all: "Alle",
      fav: "Favoriten",
      recent: "Zuletzt genutzt",
      ex: "Börse",
      allEx: "Alle Börsen",
      type: "Markt",
      spot: "Spot",
      perp: "Perpetual",
      both: "Spot + Perpetual",
      cat: "Kategorie",
      allCat: "Alle Kategorien",
      minVol: "Mind. 24h-Volumen",
      any: "beliebig",
      none: "Kein Paar gefunden. Senke das Mindestvolumen oder ändere den Filter.",
      noneFav: "Noch keine Favoriten – tippe auf ☆ neben einem Paar.",
      noneRecent: "Noch kein Paar genutzt.",
      more: "Die {n} meistgehandelten Treffer – tippe weiter, um einzugrenzen.",
      vol: "24h-Vol.",
      star: "Favorit",
      pick: "Wählen",
      wHigh: "Hohes Risiko:",
      volBad: "Volumen unplausibel (ausgeblendet)",
      lowVol: "geringe Liquidität",
      noVol: "Volumen unbekannt",
      spread: "großer Spread",
      new: "neu gelistet",
      stale: "Daten nicht aktuell",
      status: "Paare: {n} · Stand {t} · Quelle: öffentliche Börsenlisten",
      unavailable: "Daten gerade nicht verfügbar",
      exDown: "{ex}: gerade nicht verfügbar (letzte Liste {t})",
      exRegion: "{ex}: in deiner Region evtl. nicht verfügbar – die Börse sperrt den Abruf aus manchen Regionen (letzte Liste {t})",
      exRegionNever: "{ex}: in deiner Region evtl. nicht verfügbar – die Börse sperrt den Abruf aus manchen Regionen",
      exNever: "{ex}: gerade nicht verfügbar",
      live: "{ex}: in deinem Browser aktualisiert",
      defNote: "Standard: nur Paare mit mindestens 1 Mio. USD 24h-Volumen, damit Anfänger nicht in illiquide Coins geraten.",
      rules: "Regeln des Paares",
      tick: "Preisschritt (Tick)",
      step: "Mengenschritt",
      minQty: "Mindestmenge",
      contract: "Kontraktgröße",
      maxLev: "Max. Hebel",
      listed: "Gelistet",
      exVol: "24h-Volumen (Börse)",
      spreadL: "Spread",
      notPublic: "nicht veröffentlicht",
      coin: "Coin-Infos",
      rank: "Rang",
      mcap: "Marktkap.",
      cgVol: "24h-Volumen (alle Märkte)",
      athDist: "Abstand zum Allzeithoch",
      circ: "Umlaufmenge",
      ath: "Allzeithoch",
      atl: "Allzeittief",
      catL: "Kategorie",
      cg: "Daten von CoinGecko",
      asOf: "Stand",
      noCoin: "Keine Coin-Infos: Zuordnung nicht sicher oder nicht verfügbar – lieber keine Infos als falsche.",
      model: "Lernhilfe – Fakten, keine Empfehlung. Kein Signal.",
      source: "Quelle",
      open: "Im Üben öffnen",
      calc: "Rechner",
      perpOnly: "Üben nutzt Perpetual-Daten – zu diesem Spot-Paar gibt es auf {ex} kein Perpetual.",
      cats: { metals: "Edelmetalle", stable: "Stablecoins", l1: "Layer 1", l2: "Layer 2", meme: "Meme", defi: "DeFi", ai: "KI", gaming: "Gaming", rwa: "Reale Vermögenswerte", stocks: "Tokenisierte Aktien", exchange: "Börsen-Token", other: "Sonstige", unknown: "Ohne Kategorie" }
    },
    tr: {
      allPairs: "Tüm pariteler",
      close: "Kapat",
      coinInfo: "Coin bilgisi",
      search: "Tüm pariteleri ara (ad, sembol, borsa)",
      all: "Tümü",
      fav: "Favoriler",
      recent: "Son kullanılanlar",
      ex: "Borsa",
      allEx: "Tüm borsalar",
      type: "Piyasa",
      spot: "Spot",
      perp: "Perpetual",
      both: "Spot + Perpetual",
      cat: "Kategori",
      allCat: "Tüm kategoriler",
      minVol: "Min. 24s hacim",
      any: "hepsi",
      none: "Parite bulunamadı. Minimum hacmi düşür veya filtreyi değiştir.",
      noneFav: "Henüz favori yok – bir paritenin yanındaki ☆ işaretine dokun.",
      noneRecent: "Henüz parite kullanılmadı.",
      more: "En çok işlem gören {n} sonuç – daraltmak için yazmaya devam et.",
      vol: "24s hacim",
      star: "Favori",
      pick: "Seç",
      wHigh: "Yüksek risk:",
      volBad: "hacim makul değil (gizlendi)",
      lowVol: "düşük likidite",
      noVol: "hacim bilinmiyor",
      spread: "geniş spread",
      new: "yeni listelendi",
      stale: "veri güncel değil",
      status: "Parite: {n} · {t} itibarıyla · kaynak: borsaların açık listeleri",
      unavailable: "Veriler şu anda kullanılamıyor",
      exDown: "{ex}: şu anda kullanılamıyor (son liste {t})",
      exRegion: "{ex}: bölgende kullanılamıyor olabilir – borsa bazı bölgelerden erişimi engelliyor (son liste {t})",
      exRegionNever: "{ex}: bölgende kullanılamıyor olabilir – borsa bazı bölgelerden erişimi engelliyor",
      exNever: "{ex}: şu anda kullanılamıyor",
      live: "{ex}: tarayıcında güncellendi",
      defNote: "Varsayılan: yeni başlayanlar likit olmayan coinlere girmesin diye yalnızca 24s hacmi en az 1 milyon USD olan pariteler.",
      rules: "Parite kuralları",
      tick: "Fiyat adımı (tick)",
      step: "Miktar adımı",
      minQty: "Minimum miktar",
      contract: "Kontrat büyüklüğü",
      maxLev: "Maks. kaldıraç",
      listed: "Listelenme",
      exVol: "24s hacim (borsa)",
      spreadL: "Spread",
      notPublic: "yayımlanmıyor",
      coin: "Coin bilgisi",
      rank: "Sıra",
      mcap: "Piyasa değeri",
      cgVol: "24s hacim (tüm piyasalar)",
      athDist: "Tüm zamanların zirvesine uzaklık",
      circ: "Dolaşımdaki arz",
      ath: "Tüm zamanların zirvesi",
      atl: "Tüm zamanların dibi",
      catL: "Kategori",
      cg: "Veriler CoinGecko'dan",
      asOf: "tarih",
      noCoin: "Coin bilgisi yok: eşleşme kesin değil veya mevcut değil – yanlış bilgi yerine hiç bilgi yok.",
      model: "Öğrenme aracı – bilgi, öneri değil. Sinyal yok.",
      source: "Kaynak",
      open: "Pratikte aç",
      calc: "Hesaplayıcı",
      perpOnly: "Pratik perpetual verisi kullanır – bu spot paritenin {ex} üzerinde perpetual karşılığı yok.",
      cats: { metals: "Değerli metaller", stable: "Stablecoinler", l1: "Katman 1", l2: "Katman 2", meme: "Meme", defi: "DeFi", ai: "Yapay zekâ", gaming: "Oyun", rwa: "Gerçek dünya varlıkları", stocks: "Tokenize hisseler", exchange: "Borsa tokenleri", other: "Diğer", unknown: "Kategorisiz" }
    },
    ar: {
      allPairs: "كل الأزواج",
      close: "إغلاق",
      coinInfo: "معلومات العملة",
      search: "ابحث في كل الأزواج (الاسم، الرمز، المنصة)",
      all: "الكل",
      fav: "المفضلة",
      recent: "المستخدمة مؤخرًا",
      ex: "المنصة",
      allEx: "كل المنصات",
      type: "السوق",
      spot: "فوري",
      perp: "عقد دائم",
      both: "فوري + عقد دائم",
      cat: "الفئة",
      allCat: "كل الفئات",
      minVol: "أدنى حجم 24 ساعة",
      any: "أي حجم",
      none: "لم يُعثر على زوج. خفّض الحد الأدنى للحجم أو غيّر الفلتر.",
      noneFav: "لا توجد مفضلة بعد – اضغط ☆ بجانب الزوج.",
      noneRecent: "لم تستخدم أي زوج بعد.",
      more: "أكثر {n} نتيجة تداولًا – اكتب أكثر لتضييق البحث.",
      vol: "حجم 24س",
      star: "مفضلة",
      pick: "اختيار",
      wHigh: "مخاطرة عالية:",
      volBad: "الحجم غير منطقي (مخفي)",
      lowVol: "سيولة منخفضة",
      noVol: "الحجم غير معروف",
      spread: "فارق سعري كبير",
      new: "مدرج حديثًا",
      stale: "البيانات ليست حديثة",
      status: "الأزواج: {n} · حتى {t} · المصدر: قوائم المنصات العامة",
      unavailable: "البيانات غير متاحة حاليًا",
      exDown: "{ex}: غير متاحة حاليًا (آخر قائمة {t})",
      exRegion: "{ex}: قد لا تكون متاحة في منطقتك – المنصة تحجب الوصول من بعض المناطق (آخر قائمة {t})",
      exRegionNever: "{ex}: قد لا تكون متاحة في منطقتك – المنصة تحجب الوصول من بعض المناطق",
      exNever: "{ex}: غير متاحة حاليًا",
      live: "{ex}: تم التحديث في متصفحك",
      defNote: "الافتراضي: فقط الأزواج التي يبلغ حجمها 24 ساعة مليون دولار على الأقل، حتى لا يقع المبتدئ في عملات ضعيفة السيولة.",
      rules: "قواعد الزوج",
      tick: "خطوة السعر (tick)",
      step: "خطوة الكمية",
      minQty: "أدنى كمية",
      contract: "حجم العقد",
      maxLev: "أقصى رافعة",
      listed: "تاريخ الإدراج",
      exVol: "حجم 24 ساعة (المنصة)",
      spreadL: "الفارق السعري",
      notPublic: "غير منشور",
      coin: "معلومات العملة",
      rank: "الترتيب",
      mcap: "القيمة السوقية",
      cgVol: "حجم 24 ساعة (كل الأسواق)",
      athDist: "المسافة إلى أعلى سعر تاريخي",
      circ: "المعروض المتداول",
      ath: "أعلى سعر تاريخي",
      atl: "أدنى سعر تاريخي",
      catL: "الفئة",
      cg: "البيانات من CoinGecko",
      asOf: "حتى",
      noCoin: "لا توجد معلومات عملة: الربط غير مؤكد أو غير متاح – عدم وجود معلومات أفضل من معلومات خاطئة.",
      model: "أداة تعليمية – حقائق وليست توصية. لا إشارة.",
      source: "المصدر",
      open: "افتح في التدريب",
      calc: "الحاسبة",
      perpOnly: "التدريب يستخدم بيانات العقود الدائمة – لا يوجد عقد دائم لهذا الزوج الفوري على {ex}.",
      cats: { metals: "معادن ثمينة", stable: "عملات مستقرة", l1: "الطبقة 1", l2: "الطبقة 2", meme: "ميم", defi: "تمويل لامركزي", ai: "ذكاء اصطناعي", gaming: "ألعاب", rwa: "أصول حقيقية", stocks: "أسهم مرمّزة", exchange: "رموز المنصات", other: "أخرى", unknown: "بدون فئة" }
    },
    es: {
      allPairs: "Todos los pares",
      close: "Cerrar",
      coinInfo: "Info de la moneda",
      search: "Buscar en todos los pares (nombre, ticker, exchange)",
      all: "Todos",
      fav: "Favoritos",
      recent: "Usados recientemente",
      ex: "Exchange",
      allEx: "Todos los exchanges",
      type: "Mercado",
      spot: "Spot",
      perp: "Perpetuo",
      both: "Spot + Perpetuo",
      cat: "Categoría",
      allCat: "Todas las categorías",
      minVol: "Volumen 24 h mín.",
      any: "cualquiera",
      none: "No se encontró ningún par. Baja el volumen mínimo o cambia el filtro.",
      noneFav: "Aún no hay favoritos – toca ☆ junto a un par.",
      noneRecent: "Aún no has usado ningún par.",
      more: "Los {n} resultados más negociados – escribe más para acotar.",
      vol: "Vol. 24 h",
      star: "Favorito",
      pick: "Elegir",
      wHigh: "Riesgo alto:",
      volBad: "volumen no plausible (oculto)",
      lowVol: "poca liquidez",
      noVol: "volumen desconocido",
      spread: "spread amplio",
      new: "recién listado",
      stale: "datos no actuales",
      status: "Pares: {n} · a {t} · fuente: listas públicas de los exchanges",
      unavailable: "Datos no disponibles en este momento",
      exDown: "{ex}: no disponible ahora (última lista {t})",
      exRegion: "{ex}: puede que no esté disponible en tu región – el exchange bloquea el acceso desde algunas regiones (última lista {t})",
      exRegionNever: "{ex}: puede que no esté disponible en tu región – el exchange bloquea el acceso desde algunas regiones",
      exNever: "{ex}: no disponible ahora",
      live: "{ex}: actualizado en tu navegador",
      defNote: "Por defecto: solo pares con al menos 1 millón de USD de volumen en 24 h, para que los principiantes no acaben en monedas ilíquidas.",
      rules: "Reglas del par",
      tick: "Paso de precio (tick)",
      step: "Paso de cantidad",
      minQty: "Cantidad mínima",
      contract: "Tamaño del contrato",
      maxLev: "Apalancamiento máx.",
      listed: "Listado",
      exVol: "Volumen 24 h (exchange)",
      spreadL: "Spread",
      notPublic: "no publicado",
      coin: "Información de la moneda",
      rank: "Puesto",
      mcap: "Capitalización",
      cgVol: "Volumen 24 h (todos los mercados)",
      athDist: "Distancia al máximo histórico",
      circ: "Suministro circulante",
      ath: "Máximo histórico",
      atl: "Mínimo histórico",
      catL: "Categoría",
      cg: "Datos de CoinGecko",
      asOf: "a",
      noCoin: "Sin información de la moneda: asignación no segura o no disponible – mejor sin información que con información errónea.",
      model: "Ayuda de aprendizaje – hechos, no una recomendación. Sin señal.",
      source: "Fuente",
      open: "Abrir en Práctica",
      calc: "Calculadora",
      perpOnly: "La práctica usa datos de perpetuos – este par spot no tiene perpetuo en {ex}.",
      cats: { metals: "Metales preciosos", stable: "Stablecoins", l1: "Capa 1", l2: "Capa 2", meme: "Meme", defi: "DeFi", ai: "IA", gaming: "Juegos", rwa: "Activos reales", stocks: "Acciones tokenizadas", exchange: "Tokens de exchange", other: "Otros", unknown: "Sin categoría" }
    },
    ru: {
      allPairs: "Все пары",
      close: "Закрыть",
      coinInfo: "О монете",
      search: "Искать по всем парам (название, тикер, биржа)",
      all: "Все",
      fav: "Избранное",
      recent: "Недавние",
      ex: "Биржа",
      allEx: "Все биржи",
      type: "Рынок",
      spot: "Спот",
      perp: "Бессрочный",
      both: "Спот + бессрочные",
      cat: "Категория",
      allCat: "Все категории",
      minVol: "Мин. объём за 24 ч",
      any: "любой",
      none: "Пара не найдена. Снизьте минимальный объём или измените фильтр.",
      noneFav: "Избранного пока нет – нажмите ☆ рядом с парой.",
      noneRecent: "Пары ещё не использовались.",
      more: "{n} самых торгуемых результатов – уточните запрос.",
      vol: "Объём 24 ч",
      star: "Избранное",
      pick: "Выбрать",
      wHigh: "Высокий риск:",
      volBad: "объём неправдоподобен (скрыт)",
      lowVol: "низкая ликвидность",
      noVol: "объём неизвестен",
      spread: "большой спред",
      new: "недавно в листинге",
      stale: "данные устарели",
      status: "Пар: {n} · на {t} · источник: открытые списки бирж",
      unavailable: "Данные сейчас недоступны",
      exDown: "{ex}: сейчас недоступна (последний список {t})",
      exRegion: "{ex}: возможно, недоступна в вашем регионе – биржа блокирует доступ из некоторых регионов (последний список {t})",
      exRegionNever: "{ex}: возможно, недоступна в вашем регионе – биржа блокирует доступ из некоторых регионов",
      exNever: "{ex}: сейчас недоступна",
      live: "{ex}: обновлено в вашем браузере",
      defNote: "По умолчанию: только пары с объёмом за 24 ч не менее 1 млн USD, чтобы новички не попадали в неликвидные монеты.",
      rules: "Правила пары",
      tick: "Шаг цены (тик)",
      step: "Шаг количества",
      minQty: "Минимальное количество",
      contract: "Размер контракта",
      maxLev: "Макс. плечо",
      listed: "В листинге с",
      exVol: "Объём 24 ч (биржа)",
      spreadL: "Спред",
      notPublic: "не публикуется",
      coin: "Информация о монете",
      rank: "Ранг",
      mcap: "Капитализация",
      cgVol: "Объём 24 ч (все рынки)",
      athDist: "Расстояние до исторического максимума",
      circ: "В обращении",
      ath: "Исторический максимум",
      atl: "Исторический минимум",
      catL: "Категория",
      cg: "Данные CoinGecko",
      asOf: "на",
      noCoin: "Нет информации о монете: сопоставление не точно или недоступно – лучше без данных, чем с неверными.",
      model: "Учебный инструмент – факты, не рекомендация. Не сигнал.",
      source: "Источник",
      open: "Открыть в тренировке",
      calc: "Калькулятор",
      perpOnly: "Тренировка использует данные бессрочных контрактов – у этой спот-пары нет бессрочного контракта на {ex}.",
      cats: { metals: "Драгметаллы", stable: "Стейблкоины", l1: "Уровень 1", l2: "Уровень 2", meme: "Мем", defi: "DeFi", ai: "ИИ", gaming: "Игры", rwa: "Реальные активы", stocks: "Токенизированные акции", exchange: "Биржевые токены", other: "Другое", unknown: "Без категории" }
    },
    pt: {
      allPairs: "Todos os pares",
      close: "Fechar",
      coinInfo: "Info da moeda",
      search: "Pesquisar todos os pares (nome, ticker, corretora)",
      all: "Todos",
      fav: "Favoritos",
      recent: "Usados recentemente",
      ex: "Corretora",
      allEx: "Todas as corretoras",
      type: "Mercado",
      spot: "Spot",
      perp: "Perpétuo",
      both: "Spot + Perpétuo",
      cat: "Categoria",
      allCat: "Todas as categorias",
      minVol: "Volume 24 h mín.",
      any: "qualquer",
      none: "Nenhum par encontrado. Reduza o volume mínimo ou mude o filtro.",
      noneFav: "Ainda sem favoritos – toque em ☆ ao lado de um par.",
      noneRecent: "Nenhum par usado ainda.",
      more: "Os {n} resultados mais negociados – digite mais para refinar.",
      vol: "Vol. 24 h",
      star: "Favorito",
      pick: "Escolher",
      wHigh: "Risco alto:",
      volBad: "volume implausível (oculto)",
      lowVol: "baixa liquidez",
      noVol: "volume desconhecido",
      spread: "spread alto",
      new: "listado recentemente",
      stale: "dados desatualizados",
      status: "Pares: {n} · em {t} · fonte: listas públicas das corretoras",
      unavailable: "Dados indisponíveis no momento",
      exDown: "{ex}: indisponível agora (última lista {t})",
      exRegion: "{ex}: talvez indisponível na sua região – a corretora bloqueia o acesso de algumas regiões (última lista {t})",
      exRegionNever: "{ex}: talvez indisponível na sua região – a corretora bloqueia o acesso de algumas regiões",
      exNever: "{ex}: indisponível agora",
      live: "{ex}: atualizado no seu navegador",
      defNote: "Padrão: só pares com pelo menos 1 milhão de USD de volume em 24 h, para que iniciantes não caiam em moedas sem liquidez.",
      rules: "Regras do par",
      tick: "Passo de preço (tick)",
      step: "Passo de quantidade",
      minQty: "Quantidade mínima",
      contract: "Tamanho do contrato",
      maxLev: "Alavancagem máx.",
      listed: "Listado",
      exVol: "Volume 24 h (corretora)",
      spreadL: "Spread",
      notPublic: "não publicado",
      coin: "Informações da moeda",
      rank: "Posição",
      mcap: "Capitalização",
      cgVol: "Volume 24 h (todos os mercados)",
      athDist: "Distância da máxima histórica",
      circ: "Oferta circulante",
      ath: "Máxima histórica",
      atl: "Mínima histórica",
      catL: "Categoria",
      cg: "Dados da CoinGecko",
      asOf: "em",
      noCoin: "Sem informações da moeda: associação incerta ou indisponível – melhor nenhuma informação do que informação errada.",
      model: "Ferramenta de estudo – fatos, não uma recomendação. Sem sinal.",
      source: "Fonte",
      open: "Abrir no Treino",
      calc: "Calculadora",
      perpOnly: "O treino usa dados de perpétuos – este par spot não tem perpétuo na {ex}.",
      cats: { metals: "Metais preciosos", stable: "Stablecoins", l1: "Camada 1", l2: "Camada 2", meme: "Meme", defi: "DeFi", ai: "IA", gaming: "Games", rwa: "Ativos reais", stocks: "Ações tokenizadas", exchange: "Tokens de corretora", other: "Outros", unknown: "Sem categoria" }
    }
  };
  var VOLS = [0, 1e5, 1e6, 1e7, 1e8];
  function L(lang) {
    return T[lang] || T.en;
  }
  function lng() {
    return (typeof document !== "undefined" && document.documentElement.lang || "en").slice(0, 2);
  }
  function fill(s, o) {
    return String(s).replace(/\{(\w+)\}/g, function(m, k) {
      return o && o[k] != null ? o[k] : m;
    });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function loc(lang) {
    return lang === "ar" ? "ar-u-nu-latn" : lang;
  }
  function money(n, lang) {
    if (n == null || !isFinite(n)) return "–";
    try {
      return new Intl.NumberFormat(loc(lang), { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2 }).format(n);
    } catch (e) {
      return "$" + Math.round(n);
    }
  }
  function compact(n, lang) {
    if (n == null || !isFinite(n)) return "–";
    try {
      return new Intl.NumberFormat(loc(lang), { notation: "compact", maximumFractionDigits: 2 }).format(n);
    } catch (e) {
      return String(n);
    }
  }
  function price(n, lang) {
    if (n == null || !isFinite(n)) return "–";
    var d = n >= 100 ? 2 : n >= 1 ? 4 : 8;
    try {
      return new Intl.NumberFormat(loc(lang), { style: "currency", currency: "USD", maximumSignificantDigits: n >= 1 ? void 0 : 6, maximumFractionDigits: d }).format(n);
    } catch (e) {
      return String(n);
    }
  }
  function date(ms, lang) {
    if (!ms) return "–";
    try {
      return new Date(ms).toLocaleDateString(loc(lang), { year: "numeric", month: "short", day: "numeric" });
    } catch (e) {
      return new Date(ms).toISOString().slice(0, 10);
    }
  }
  function dateTime(iso, lang) {
    var t = Date.parse(iso);
    if (!t) return "–";
    try {
      return new Date(t).toLocaleString(loc(lang), { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC", timeZoneName: "short" });
    } catch (e) {
      return iso;
    }
  }
  function warnText(codes, t) {
    if (!codes.length) return "";
    return t.wHigh + " " + codes.map(function(c) {
      return t[c];
    }).join(" / ");
  }
  function pairLabel(p) {
    return p.base + "/" + p.quote;
  }
  function picker(root, opt) {
    opt = opt || {};
    var lang = opt.lang || lng(), t = L(lang), id = opt.idPrefix || "lwsym";
    var st = { tab: "all", q: "", ex: "", type: opt.type || "", cat: "", minVol: S ? S.MIN_VOL_DEFAULT : 1e6 };
    root.classList.add("lwsym");
    var exOpts = (opt.exchanges || (S ? S.EXCHANGES : [])).map(function(e) {
      return '<option value="' + e + '">' + esc(S.EX_NAMES[e]) + "</option>";
    }).join("");
    var catOpts = (S ? S.CATS : []).concat(["unknown"]).map(function(c) {
      return '<option value="' + c + '">' + esc(t.cats[c]) + "</option>";
    }).join("");
    var volOpts = VOLS.map(function(v) {
      return '<option value="' + v + '"' + (v === st.minVol ? " selected" : "") + ">" + (v ? "≥ " + money(v, lang) : esc(t.any)) + "</option>";
    }).join("");
    root.innerHTML = '<label class="lwsym-q"><span class="sr-only">' + esc(t.search) + '</span><input type="search" id="' + id + '-q" autocomplete="off" spellcheck="false" placeholder="' + esc(t.search) + '" aria-label="' + esc(t.search) + '"></label><div class="lwsym-tabs" role="tablist">' + ["all", "fav", "recent"].map(function(k) {
      return '<button type="button" role="tab" data-tab="' + k + '" aria-selected="' + (k === "all") + '">' + esc(t[k]) + "</button>";
    }).join("") + '</div><div class="lwsym-filters"><label><span>' + esc(t.ex) + '</span><select data-f="ex"><option value="">' + esc(t.allEx) + "</option>" + exOpts + "</select></label>" + (opt.type ? "" : "<label><span>" + esc(t.type) + '</span><select data-f="type"><option value="">' + esc(t.both) + '</option><option value="spot">' + esc(t.spot) + '</option><option value="perp">' + esc(t.perp) + "</option></select></label>") + '<label class="lwsym-cat"><span>' + esc(t.cat) + '</span><select data-f="cat"><option value="">' + esc(t.allCat) + "</option>" + catOpts + "</select></label><label><span>" + esc(t.minVol) + '</span><select data-f="minVol">' + volOpts + '</select></label></div><p class="lwsym-def">' + esc(t.defNote) + '</p><div class="lwsym-list" role="listbox" aria-label="' + esc(t.search) + '"><p class="lw-state lw-state-loading" role="status"><span class="lw-spin" aria-hidden="true"></span></p></div><p class="lwsym-status" aria-live="polite"></p>';
    var q = root.querySelector("input"), list = root.querySelector(".lwsym-list"), status = root.querySelector(".lwsym-status");
    var store = null;
    function render() {
      if (!store) return;
      var only = st.tab === "fav" ? S.favourites() : st.tab === "recent" ? S.recent() : null;
      var f = { ex: st.ex || opt.exchanges || null, type: st.type, cat: st.cat, minVol: only ? 0 : st.minVol, only, limit: opt.limit || 50 };
      var res = store.search(st.q, f);
      if (only && !st.q) {
        var pos = {};
        only.forEach(function(k, i) {
          pos[k] = i;
        });
        res.sort(function(a, b) {
          return pos[a.key] - pos[b.key];
        });
      }
      var now = Date.now();
      if (!res.length) {
        list.innerHTML = '<p class="lwsym-none">' + esc(st.tab === "fav" && !st.q ? t.noneFav : st.tab === "recent" && !st.q ? t.noneRecent : t.none) + "</p>";
        return;
      }
      list.innerHTML = res.map(function(p) {
        var w = S.warnings(p, now), fav = S.isFav(p.key);
        return '<div class="lwsym-row' + (w.length ? " warn" : "") + '" data-key="' + esc(p.key) + '"><button type="button" class="lwsym-star" aria-pressed="' + fav + '" aria-label="' + esc(t.star + ": " + pairLabel(p) + " " + p.exName) + '">' + (fav ? "★" : "☆") + '</button><button type="button" class="lwsym-pick" role="option" aria-label="' + esc(t.pick + ": " + pairLabel(p) + " " + p.exName + " " + t[p.type]) + '"><span class="lwsym-pair"><b dir="ltr">' + esc(pairLabel(p)) + "</b>" + (p.name ? " <small>" + esc(p.name) + "</small>" : "") + '</span><span class="lwsym-tags"><span class="lwsym-ex">' + esc(p.exName) + '</span><span class="lwsym-type ' + p.type + '">' + esc(t[p.type]) + '</span><span class="lwsym-vol">' + esc(t.vol) + " " + esc(money(p.vol, lang)) + "</span></span>" + (w.length ? '<span class="lwsym-warn" role="note">⚠ ' + esc(warnText(w, t)) + "</span>" : "") + "</button></div>";
      }).join("") + (res.length >= (opt.limit || 50) ? '<p class="lwsym-more">' + esc(fill(t.more, { n: res.length })) + "</p>" : "");
    }
    function renderStatus() {
      if (!store) return;
      var lines = [fill(t.status, { n: store.pairs.length.toLocaleString(loc(lang)), t: dateTime(store.generatedAt, lang) })];
      var counts = store.counts();
      S.EXCHANGES.forEach(function(ex) {
        var s = store.status[ex] || {};
        [0, 1].forEach(function(type) {
          var name = S.EX_NAMES[ex] + " " + t[type ? "perp" : "spot"];
          if (s["live" + type]) lines.push(fill(t.live, { ex: name }));
          else if (S.partStale(store.status, ex, type)) {
            var n = counts[ex][type ? "perp" : "spot"];
            var region = (s.errors || []).some(function(e) {
              return String(e).indexOf(type ? "perp" : "spot") === 0 && /HTTP (451|403)/.test(e);
            });
            lines.push(n ? fill(t[region ? "exRegion" : "exDown"], { ex: name, t: dateTime(s[type ? "at_perp" : "at_spot"] || s.at, lang) }) : fill(t[region ? "exRegionNever" : "exNever"], { ex: name }));
          }
        });
      });
      status.textContent = lines.join(" · ");
    }
    var timer = null;
    q.addEventListener("input", function() {
      st.q = q.value;
      clearTimeout(timer);
      timer = setTimeout(render, 30);
    });
    q.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var b = list.querySelector(".lwsym-pick");
        if (b) b.click();
      }
      if (e.key === "ArrowDown") {
        var b2 = list.querySelector(".lwsym-pick");
        if (b2) {
          e.preventDefault();
          b2.focus();
        }
      }
    });
    root.querySelectorAll("select[data-f]").forEach(function(sel) {
      sel.addEventListener("change", function() {
        st[sel.dataset.f] = sel.dataset.f === "minVol" ? Number(sel.value) : sel.value;
        render();
      });
    });
    root.querySelector(".lwsym-tabs").addEventListener("click", function(e) {
      var b = e.target.closest("button[data-tab]");
      if (!b) return;
      st.tab = b.dataset.tab;
      root.querySelectorAll(".lwsym-tabs button").forEach(function(x) {
        x.setAttribute("aria-selected", String(x === b));
      });
      render();
    });
    list.addEventListener("click", function(e) {
      var row = e.target.closest(".lwsym-row");
      if (!row || !store) return;
      var p = store.get(row.dataset.key);
      if (!p) return;
      if (e.target.closest(".lwsym-star")) {
        S.toggleFav(p.key);
        render();
        return;
      }
      if (e.target.closest(".lwsym-pick")) {
        S.touch(p.key);
        if (opt.onPick) opt.onPick(p);
      }
    });
    var liveP = null;
    function live() {
      if (!liveP && store && S) liveP = S.refreshStale().then(function() {
        store = S.current();
        render();
        renderStatus();
        return store;
      });
      return liveP || Promise.resolve(store);
    }
    ["focusin", "input", "change", "click"].forEach(function(ev) {
      root.addEventListener(ev, function() {
        live();
      });
    });
    var api = {
      el: root,
      input: q,
      live,
      ready: (S ? S.load() : Promise.reject(new Error("NO_CORE"))).then(function(s) {
        store = s;
        render();
        renderStatus();
        return store;
      }, function() {
        list.innerHTML = '<p class="lw-state lw-state-error" role="status">' + esc(t.unavailable) + "</p>";
        return null;
      }),
      set: function(k, v) {
        st[k] = v;
        var sel = root.querySelector('select[data-f="' + k + '"]');
        if (sel) sel.value = String(v);
        if (k === "q") q.value = v;
        render();
      },
      render
    };
    return api;
  }
  function coinOf(p, store) {
    if (!p || !store || !store.coins || !p.coin) return null;
    var c = store.coins.coins[p.coin];
    return c ? Object.assign({ id: p.coin }, c) : null;
  }
  function athDist(c) {
    return c && c.price != null && c.ath ? Math.round((c.price - c.ath) / c.ath * 1e3) / 10 : null;
  }
  function pct(v, lang) {
    if (v == null) return "–";
    try {
      return new Intl.NumberFormat(loc(lang), { maximumFractionDigits: 1, signDisplay: "exceptZero" }).format(v) + " %";
    } catch (e) {
      return v + " %";
    }
  }
  function img(c) {
    return c && c.img && /^https:\/\/(coin-images|assets)\.coingecko\.com\//.test(c.img) ? c.img : null;
  }
  function cgLink(c, t) {
    return '<a href="https://www.coingecko.com/' + (c ? "en/coins/" + encodeURIComponent(c.id) : "") + '" target="_blank" rel="noopener noreferrer">' + esc(t.cg) + "</a>";
  }
  function card(el, p, store, opt) {
    opt = opt || {};
    var lang = opt.lang || lng(), t = L(lang), c = coinOf(p, store), now = Date.now();
    var w = S.warnings(p, now), s = store.status && store.status[p.ex] || {};
    var at = s[p.type === "perp" ? "at_perp" : "at_spot"] || s.at || store.generatedAt;
    var dl = function(rows) {
      return "<dl>" + rows.map(function(r) {
        return "<dt>" + esc(r[0]) + '</dt><dd dir="ltr">' + r[1] + "</dd>";
      }).join("") + "</dl>";
    };
    var h = '<div class="lwcoin-head">' + (img(c) ? '<img src="' + esc(img(c)) + '" alt="" width="32" height="32" loading="lazy" referrerpolicy="no-referrer">' : "") + '<h3 dir="ltr">' + esc(pairLabel(p)) + "</h3><span>" + esc(p.exName) + " · " + esc(t[p.type]) + (c ? " · " + esc(c.name) : p.name ? " · " + esc(p.name) : "") + "</span></div>";
    if (w.length) h += '<p class="lwsym-warn lwcoin-warn" role="note">⚠ ' + esc(warnText(w, t)) + "</p>";
    if (store.coins) {
      if (c) {
        var ad = athDist(c);
        h += '<section class="lwcoin-cg"><h4>' + esc(t.coin) + "</h4>" + dl([
          [t.rank, c.rank ? "#" + esc(c.rank) : "–"],
          [t.mcap, esc(money(c.mcap, lang))],
          [t.cgVol, esc(money(c.vol, lang))],
          [t.athDist, '<span class="' + (ad != null && ad < 0 ? "neg" : "") + '">' + esc(pct(ad, lang)) + "</span>"],
          [t.circ, esc(compact(c.circ, lang)) + " " + esc(c.sym)],
          [t.ath, esc(price(c.ath, lang)) + " (" + esc(date(Date.parse(c.athDate), lang)) + ")"],
          [t.atl, esc(price(c.atl, lang)) + " (" + esc(date(Date.parse(c.atlDate), lang)) + ")"],
          [t.catL, esc(t.cats[c.cat || "unknown"] || t.cats.unknown)]
        ]) + '<p class="lwcoin-src">' + cgLink(c, t) + " · " + esc(t.asOf) + " " + esc(dateTime(c.at || store.coins.generatedAt, lang)) + "</p></section>";
      } else h += '<p class="lwcoin-none">' + esc(t.noCoin) + " " + cgLink(null, t) + "</p>";
    }
    var np = "<i>" + esc(t.notPublic) + "</i>";
    h += '<section class="lwcoin-rules"><h4>' + esc(t.rules) + "</h4>" + dl([
      [t.tick, esc(p.tick)],
      [t.step, esc(p.step) + " " + esc(p.base)],
      [t.minQty, esc(p.minQty) + " " + esc(p.base)],
      [t.contract, p.type === "perp" ? esc(p.contract) + " " + esc(p.base) : "–"],
      [t.maxLev, p.maxLev ? esc(p.maxLev) + "×" : p.type === "perp" ? np : "–"],
      [t.exVol, esc(money(p.vol, lang))],
      [t.spreadL, p.spread != null ? esc(pct(p.spread, lang).replace("+", "")) : np],
      [t.listed, p.listed ? esc(date(p.listed, lang)) : np]
    ]) + '<p class="lwcoin-src">' + esc(t.source) + ": " + esc(p.exName) + " (" + esc(p.sym) + ") · " + esc(t.asOf) + " " + esc(dateTime(at, lang)) + "</p></section>";
    var links = [];
    if (opt.tradeHref) links.push('<a class="lw-btn lw-btn-primary lw-btn-sm" href="' + esc(opt.tradeHref) + '">' + esc(t.open) + "</a>");
    if (opt.calcHref) links.push('<a class="lw-btn lw-btn-secondary lw-btn-sm" href="' + esc(opt.calcHref) + '">' + esc(t.calc) + "</a>");
    if (p.type === "spot" && !store.perp(p.ex, p.base) && opt.tradeHref === null) links.push('<p class="lwcoin-note">' + esc(fill(t.perpOnly, { ex: p.exName })) + "</p>");
    if (links.length) h += '<div class="lwcoin-actions">' + links.join("") + "</div>";
    h += '<p class="lwcoin-model">' + esc(t.model) + "</p>";
    el.innerHTML = h;
    el.hidden = false;
  }
  function chartHead(el, ex, base, opt) {
    opt = opt || {};
    var lang = opt.lang || lng(), t = L(lang);
    if (!el || !S) return Promise.resolve(null);
    return S.load().then(function(store) {
      var p = store.perp(ex, base);
      var c = coinOf(p, store);
      if (!c) {
        el.hidden = true;
        el.innerHTML = "";
        return null;
      }
      var ad = athDist(c);
      el.innerHTML = (img(c) ? '<img src="' + esc(img(c)) + '" alt="" width="18" height="18" loading="lazy" referrerpolicy="no-referrer">' : "") + "<b>" + esc(c.name) + "</b>" + (c.rank ? "<span>" + esc(t.rank) + " #" + esc(c.rank) + "</span>" : "") + "<span>" + esc(t.mcap) + " " + esc(money(c.mcap, lang)) + "</span><span>" + esc(t.vol) + " " + esc(money(c.vol, lang)) + "</span><span>" + esc(t.athDist) + " " + esc(pct(ad, lang)) + "</span><small>" + cgLink(c, t) + " · " + esc(date(Date.parse(c.at || store.coins.generatedAt), lang)) + "</small>";
      el.hidden = false;
      return c;
    }, function() {
      el.hidden = true;
      return null;
    });
  }
  var TIP = {
    en: ["Which coins are liquid enough?", "The pair search shows 24h volume, spread and warnings for newly listed coins on all exchanges. Default: only pairs with at least 1 million USD 24h volume.", "Search all pairs"],
    de: ["Welche Coins sind liquide genug?", "Die Paar-Suche zeigt 24h-Volumen, Spread und Warnungen für neu gelistete Coins auf allen Börsen. Standard: nur Paare ab 1 Mio. USD 24h-Volumen.", "Alle Paare durchsuchen"],
    tr: ["Hangi coinler yeterince likit?", "Parite arama, tüm borsalarda 24s hacmi, spread'i ve yeni listelenen coinler için uyarıları gösterir. Varsayılan: yalnızca 24s hacmi en az 1 milyon USD olan pariteler.", "Tüm paritelerde ara"],
    ar: ["أي العملات سيولتها كافية؟", "يعرض البحث عن الأزواج حجم 24 ساعة والفارق السعري وتحذيرات للعملات المدرجة حديثًا على كل المنصات. الافتراضي: فقط الأزواج التي يبلغ حجمها 24 ساعة مليون دولار على الأقل.", "ابحث في كل الأزواج"],
    es: ["¿Qué monedas tienen suficiente liquidez?", "La búsqueda de pares muestra el volumen de 24 h, el spread y avisos para monedas recién listadas en todos los exchanges. Por defecto: solo pares con al menos 1 millón de USD de volumen en 24 h.", "Buscar en todos los pares"],
    ru: ["Какие монеты достаточно ликвидны?", "Поиск пар показывает объём за 24 ч, спред и предупреждения о недавно добавленных монетах на всех биржах. По умолчанию: только пары с объёмом не менее 1 млн USD за 24 ч.", "Искать по всем парам"],
    pt: ["Quais moedas têm liquidez suficiente?", "A busca de pares mostra volume de 24 h, spread e avisos para moedas listadas recentemente em todas as corretoras. Padrão: só pares com pelo menos 1 milhão de USD de volume em 24 h.", "Pesquisar todos os pares"]
  };
  function learnTip(el, lang) {
    var x = TIP[lang] || TIP.en;
    el.innerHTML = '<h2 class="potw-title">' + esc(x[0]) + "</h2><p>" + esc(x[1]) + '</p><p><a class="lw-btn lw-btn-secondary lw-btn-sm" href="../markets/#pairs">' + esc(x[2]) + " →</a></p>";
    el.hidden = false;
  }
  if (typeof document !== "undefined") {
    var bootTip = function() {
      var el = document.getElementById("pairsTip");
      if (el) learnTip(el, lng());
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootTip);
    else bootTip();
  }
  return { T, L, TIP, learnTip, picker, card, chartHead, warnText, money, athDist, coinOf };
})();
if (typeof module !== "undefined" && module.exports) module.exports = LotwiseSymbolsUI;
