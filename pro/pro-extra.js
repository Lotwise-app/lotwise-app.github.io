/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  if (typeof LotwisePro === "undefined" || typeof ProData === "undefined" || typeof LotwiseOF === "undefined") return;
  var P = LotwisePro, D = ProData, OF = LotwiseOF;
  var L = P.lang();
  var DERIBIT = "https://www.deribit.com/api/v2/public/get_book_summary_by_currency?kind=option&currency=";
  var S = {
    en: {
      hOpt: "Options (Deribit)",
      hMacro: "Macro data",
      optExplain: "Shows open interest of BTC and ETH options on Deribit. Put/call ratio = open interest of puts ÷ calls (in coins). Max pain = the strike at which option buyers would receive the least at expiry. ATM IV = implied volatility of the option closest to the current price, per year. These are calculations from current positions – not a forecast and no signal; the price can move in either direction.",
      optUnder: "Underlying (index)",
      optCall: "Call OI",
      optPut: "Put OI",
      optPcr: "Put/call ratio (OI)",
      optExp: "Expiry",
      optDays: "Days",
      optMaxPain: "Max pain",
      optAtmIv: "ATM IV",
      optNote: "Expiry at 08:00 UTC. OI in {cur}. Data only – no forecast.",
      macroExplain: "Key macro figures from public statistics (FRED of the St. Louis Fed, ECB Data Portal). A job on GitHub fetches them once a day – without an API key. Each row shows source, observation date and fetch time. Values are shown as published, without rating.",
      mVal: "Value",
      mPrev: "Previous",
      mDate: "As of",
      mSrc: "Source: {src} · fetched {time}",
      mJob: "Updated once a day by a GitHub job from public sources (no API key, no server).",
      pp: "pp",
      yoy: "vs. previous year",
      fedfunds: "US Fed funds rate (effective)",
      us2y: "US Treasury yield, 2 years",
      us10y: "US Treasury yield, 10 years",
      spread10y2y: "Difference 10 years − 2 years",
      uscpi: "US consumer prices (CPI)",
      usunemp: "US unemployment rate",
      usdindex: "US dollar index (broad)",
      vix: "VIX (S&P 500 volatility index)",
      ecbdfr: "ECB deposit facility rate"
    },
    de: {
      hOpt: "Optionen (Deribit)",
      hMacro: "Makrodaten",
      optExplain: "Zeigt das Open Interest der BTC- und ETH-Optionen bei Deribit. Put/Call-Verhältnis = Open Interest der Puts ÷ Calls (in Coins). Max Pain = der Strike, bei dem Optionskäufer am Verfall am wenigsten erhalten würden. ATM-IV = implizite Volatilität der Option, die am nächsten am aktuellen Kurs liegt, pro Jahr. Das sind Berechnungen aus aktuellen Positionen – keine Prognose und kein Signal; der Kurs kann sich in beide Richtungen bewegen.",
      optUnder: "Basiswert (Index)",
      optCall: "Call-OI",
      optPut: "Put-OI",
      optPcr: "Put/Call-Verhältnis (OI)",
      optExp: "Verfall",
      optDays: "Tage",
      optMaxPain: "Max Pain",
      optAtmIv: "ATM-IV",
      optNote: "Verfall um 08:00 UTC. OI in {cur}. Nur Daten – keine Prognose.",
      macroExplain: "Wichtige Makrozahlen aus öffentlichen Statistiken (FRED der St. Louis Fed, ECB Data Portal). Ein Job auf GitHub holt sie einmal am Tag – ohne API-Schlüssel. Jede Zeile zeigt Quelle, Stichtag und Abrufzeit. Die Werte stehen so da, wie sie veröffentlicht wurden, ohne Bewertung.",
      mVal: "Wert",
      mPrev: "Vorher",
      mDate: "Stand",
      mSrc: "Quelle: {src} · abgerufen {time}",
      mJob: "Wird einmal am Tag von einem GitHub-Job aus öffentlichen Quellen aktualisiert (kein API-Schlüssel, kein Server).",
      pp: "Pp.",
      yoy: "ggü. Vorjahr",
      fedfunds: "US-Leitzins (Fed Funds, effektiv)",
      us2y: "US-Staatsanleihen-Rendite, 2 Jahre",
      us10y: "US-Staatsanleihen-Rendite, 10 Jahre",
      spread10y2y: "Differenz 10 Jahre − 2 Jahre",
      uscpi: "US-Verbraucherpreise (CPI)",
      usunemp: "US-Arbeitslosenquote",
      usdindex: "US-Dollar-Index (breit)",
      vix: "VIX (Volatilitätsindex S&P 500)",
      ecbdfr: "EZB-Einlagensatz"
    },
    tr: {
      hOpt: "Opsiyonlar (Deribit)",
      hMacro: "Makro veriler",
      optExplain: "Deribit'teki BTC ve ETH opsiyonlarının açık pozisyonunu (open interest) gösterir. Put/call oranı = put'ların açık pozisyonu ÷ call'lar (coin cinsinden). Max pain = opsiyon alıcılarının vade sonunda en az alacağı kullanım fiyatı (strike). ATM IV = güncel fiyata en yakın opsiyonun yıllık zımni volatilitesi. Bunlar mevcut pozisyonlardan yapılan hesaplamalardır – tahmin değildir, sinyal değildir; fiyat her iki yöne de gidebilir.",
      optUnder: "Dayanak (endeks)",
      optCall: "Call OI",
      optPut: "Put OI",
      optPcr: "Put/call oranı (OI)",
      optExp: "Vade",
      optDays: "Gün",
      optMaxPain: "Max pain",
      optAtmIv: "ATM IV",
      optNote: "Vade 08:00 UTC. OI {cur} cinsinden. Yalnızca veri – tahmin değil.",
      macroExplain: "Kamuya açık istatistiklerden temel makro rakamlar (St. Louis Fed'in FRED'i, ECB Data Portal). GitHub'daki bir iş bunları günde bir kez alır – API anahtarı olmadan. Her satır kaynağı, gözlem tarihini ve alınma zamanını gösterir. Değerler yayımlandığı gibi, yorum yapılmadan gösterilir.",
      mVal: "Değer",
      mPrev: "Önceki",
      mDate: "Tarih",
      mSrc: "Kaynak: {src} · alındı {time}",
      mJob: "Günde bir kez bir GitHub işi tarafından kamuya açık kaynaklardan güncellenir (API anahtarı yok, sunucu yok).",
      pp: "puan",
      yoy: "geçen yıla göre",
      fedfunds: "ABD politika faizi (Fed funds, efektif)",
      us2y: "ABD tahvil getirisi, 2 yıl",
      us10y: "ABD tahvil getirisi, 10 yıl",
      spread10y2y: "Fark 10 yıl − 2 yıl",
      uscpi: "ABD tüketici fiyatları (TÜFE)",
      usunemp: "ABD işsizlik oranı",
      usdindex: "ABD doları endeksi (geniş)",
      vix: "VIX (S&P 500 volatilite endeksi)",
      ecbdfr: "AMB mevduat faizi"
    },
    ar: {
      hOpt: "الخيارات (Deribit)",
      hMacro: "بيانات الاقتصاد الكلي",
      optExplain: "يعرض الفائدة المفتوحة لخيارات BTC وETH على Deribit. نسبة Put/Call = الفائدة المفتوحة لعقود Put ÷ عقود Call (بالعملة). Max pain = سعر التنفيذ الذي يحصل عنده مشترو الخيارات على أقل مبلغ عند الانتهاء. ATM IV = التقلب الضمني السنوي للخيار الأقرب إلى السعر الحالي. هذه حسابات من المراكز الحالية – ليست توقعًا ولا إشارة؛ يمكن أن يتحرك السعر في الاتجاهين.",
      optUnder: "الأصل الأساسي (المؤشر)",
      optCall: "Call OI",
      optPut: "Put OI",
      optPcr: "نسبة Put/Call (OI)",
      optExp: "الانتهاء",
      optDays: "أيام",
      optMaxPain: "Max pain",
      optAtmIv: "ATM IV",
      optNote: "الانتهاء الساعة 08:00 UTC. الفائدة المفتوحة بوحدة {cur}. بيانات فقط – ليست توقعًا.",
      macroExplain: "أرقام اقتصادية كلية مهمة من إحصاءات عامة (FRED التابع لبنك الاحتياطي الفيدرالي في سانت لويس، وبوابة بيانات البنك المركزي الأوروبي). تقوم مهمة على GitHub بجلبها مرة يوميًا – بدون مفتاح API. يعرض كل سطر المصدر وتاريخ الرصد ووقت الجلب. تُعرض القيم كما نُشرت، دون تقييم.",
      mVal: "القيمة",
      mPrev: "السابق",
      mDate: "بتاريخ",
      mSrc: "المصدر: {src} · جُلب {time}",
      mJob: "تُحدَّث مرة يوميًا بواسطة مهمة على GitHub من مصادر عامة (بدون مفتاح API، بدون خادم).",
      pp: "نقطة مئوية",
      yoy: "مقارنة بالعام السابق",
      fedfunds: "سعر الفائدة الأمريكي (Fed funds، الفعلي)",
      us2y: "عائد السندات الأمريكية، سنتان",
      us10y: "عائد السندات الأمريكية، 10 سنوات",
      spread10y2y: "الفرق 10 سنوات − سنتان",
      uscpi: "أسعار المستهلك الأمريكية (CPI)",
      usunemp: "معدل البطالة الأمريكي",
      usdindex: "مؤشر الدولار الأمريكي (الواسع)",
      vix: "VIX (مؤشر تقلب S&P 500)",
      ecbdfr: "سعر فائدة الودائع لدى البنك المركزي الأوروبي"
    },
    es: {
      hOpt: "Opciones (Deribit)",
      hMacro: "Datos macro",
      optExplain: "Muestra el interés abierto de las opciones de BTC y ETH en Deribit. Ratio put/call = interés abierto de puts ÷ calls (en monedas). Max pain = el strike con el que los compradores de opciones recibirían lo mínimo al vencimiento. IV ATM = volatilidad implícita anual de la opción más cercana al precio actual. Son cálculos a partir de las posiciones actuales – no son una previsión ni una señal; el precio puede moverse en ambas direcciones.",
      optUnder: "Subyacente (índice)",
      optCall: "OI de calls",
      optPut: "OI de puts",
      optPcr: "Ratio put/call (OI)",
      optExp: "Vencimiento",
      optDays: "Días",
      optMaxPain: "Max pain",
      optAtmIv: "IV ATM",
      optNote: "Vencimiento a las 08:00 UTC. OI en {cur}. Solo datos – sin previsión.",
      macroExplain: "Cifras macro clave de estadísticas públicas (FRED de la Fed de St. Louis, ECB Data Portal). Un job en GitHub las obtiene una vez al día – sin clave API. Cada fila muestra la fuente, la fecha de observación y la hora de obtención. Los valores se muestran tal como se publicaron, sin valoración.",
      mVal: "Valor",
      mPrev: "Anterior",
      mDate: "Fecha",
      mSrc: "Fuente: {src} · obtenido {time}",
      mJob: "Se actualiza una vez al día mediante un job de GitHub desde fuentes públicas (sin clave API, sin servidor).",
      pp: "p. p.",
      yoy: "frente al año anterior",
      fedfunds: "Tipo de la Fed (fed funds, efectivo)",
      us2y: "Rendimiento del Tesoro de EE. UU., 2 años",
      us10y: "Rendimiento del Tesoro de EE. UU., 10 años",
      spread10y2y: "Diferencia 10 años − 2 años",
      uscpi: "Precios al consumo de EE. UU. (IPC)",
      usunemp: "Tasa de desempleo de EE. UU.",
      usdindex: "Índice del dólar estadounidense (amplio)",
      vix: "VIX (índice de volatilidad S&P 500)",
      ecbdfr: "Tipo de la facilidad de depósito del BCE"
    },
    ru: {
      hOpt: "Опционы (Deribit)",
      hMacro: "Макроданные",
      optExplain: "Показывает открытый интерес по опционам BTC и ETH на Deribit. Соотношение put/call = открытый интерес put ÷ call (в монетах). Max pain = страйк, при котором покупатели опционов получили бы меньше всего при экспирации. ATM IV = подразумеваемая волатильность (годовая) опциона, ближайшего к текущей цене. Это расчёты по текущим позициям – не прогноз и не сигнал; цена может двигаться в обе стороны.",
      optUnder: "Базовый актив (индекс)",
      optCall: "OI call",
      optPut: "OI put",
      optPcr: "Соотношение put/call (OI)",
      optExp: "Экспирация",
      optDays: "Дней",
      optMaxPain: "Max pain",
      optAtmIv: "ATM IV",
      optNote: "Экспирация в 08:00 UTC. OI в {cur}. Только данные – не прогноз.",
      macroExplain: "Ключевые макропоказатели из открытой статистики (FRED ФРС Сент-Луиса, ECB Data Portal). Задание на GitHub загружает их раз в день – без API-ключа. В каждой строке указаны источник, дата наблюдения и время загрузки. Значения показаны так, как опубликованы, без оценки.",
      mVal: "Значение",
      mPrev: "Ранее",
      mDate: "На дату",
      mSrc: "Источник: {src} · загружено {time}",
      mJob: "Обновляется раз в день заданием GitHub из открытых источников (без API-ключа, без сервера).",
      pp: "п. п.",
      yoy: "к прошлому году",
      fedfunds: "Ставка ФРС США (fed funds, эффективная)",
      us2y: "Доходность гособлигаций США, 2 года",
      us10y: "Доходность гособлигаций США, 10 лет",
      spread10y2y: "Разница 10 лет − 2 года",
      uscpi: "Потребительские цены США (CPI)",
      usunemp: "Уровень безработицы в США",
      usdindex: "Индекс доллара США (широкий)",
      vix: "VIX (индекс волатильности S&P 500)",
      ecbdfr: "Ставка по депозитам ЕЦБ"
    },
    pt: {
      hOpt: "Opções (Deribit)",
      hMacro: "Dados macro",
      optExplain: "Mostra o open interest das opções de BTC e ETH na Deribit. Razão put/call = open interest das puts ÷ calls (em moedas). Max pain = o strike em que os compradores de opções receberiam o mínimo no vencimento. IV ATM = volatilidade implícita anual da opção mais próxima do preço atual. São cálculos a partir das posições atuais – não são previsão nem sinal; o preço pode mover-se nas duas direções.",
      optUnder: "Ativo subjacente (índice)",
      optCall: "OI de calls",
      optPut: "OI de puts",
      optPcr: "Razão put/call (OI)",
      optExp: "Vencimento",
      optDays: "Dias",
      optMaxPain: "Max pain",
      optAtmIv: "IV ATM",
      optNote: "Vencimento às 08:00 UTC. OI em {cur}. Apenas dados – sem previsão.",
      macroExplain: "Números macro importantes de estatísticas públicas (FRED do Fed de St. Louis, ECB Data Portal). Um job no GitHub busca-os uma vez por dia – sem chave de API. Cada linha mostra a fonte, a data de observação e a hora da busca. Os valores aparecem como foram publicados, sem avaliação.",
      mVal: "Valor",
      mPrev: "Anterior",
      mDate: "Data",
      mSrc: "Fonte: {src} · obtido {time}",
      mJob: "Atualizado uma vez por dia por um job do GitHub a partir de fontes públicas (sem chave de API, sem servidor).",
      pp: "p.p.",
      yoy: "vs. ano anterior",
      fedfunds: "Taxa do Fed dos EUA (fed funds, efetiva)",
      us2y: "Rendimento do Tesouro dos EUA, 2 anos",
      us10y: "Rendimento do Tesouro dos EUA, 10 anos",
      spread10y2y: "Diferença 10 anos − 2 anos",
      uscpi: "Preços ao consumidor dos EUA (IPC)",
      usunemp: "Taxa de desemprego dos EUA",
      usdindex: "Índice do dólar americano (amplo)",
      vix: "VIX (índice de volatilidade S&P 500)",
      ecbdfr: "Taxa da facilidade de depósito do BCE"
    }
  };
  var MACRO_IDS = ["fedfunds", "us2y", "us10y", "spread10y2y", "uscpi", "usunemp", "usdindex", "vix", "ecbdfr"];
  function x(k, vars) {
    var s = S[L] && S[L][k] || S.en[k] || k;
    if (vars) Object.keys(vars).forEach(function(v) {
      s = s.split("{" + v + "}").join(vars[v]);
    });
    return s;
  }
  var t = P.t, esc = P.esc;
  function $(id) {
    return document.getElementById(id);
  }
  function num(v, d) {
    return P.fmtNum(v, d, L);
  }
  function unavailable() {
    return '<div class="unav lw-state lw-state-error" role="status" data-lw-state="error"><span class="lw-state-msg">' + esc(t("unavailable")) + "</span></div>";
  }
  function srcLine(source, ts) {
    return '<p class="src" title="' + esc(P.fmtUtc(ts)) + '">' + esc(t("source", { src: source, time: P.fmtTime(ts, true) })) + " " + esc(t("yourTime")) + "</p>";
  }
  function loading() {
    return '<p class="lw-state lw-state-loading" role="status"><span class="lw-spin" aria-hidden="true"></span><span>' + esc(t("loading")) + "</span></p>";
  }
  var main = document.querySelector("main"), anchor = document.querySelector("main > p.note[data-i18n=limitsNote]");
  if (!main) return;
  function section(id, h, explain, body) {
    var s = document.createElement("section");
    s.className = "card";
    s.id = id;
    s.innerHTML = "<h2><span>" + esc(h) + '</span><button type="button" class="qbtn" aria-expanded="false" aria-controls="help_' + id + '" aria-label="' + esc(t("help")) + '" title="' + esc(t("help")) + '">?</button></h2><div class="help" id="help_' + id + '" hidden><p>' + esc(explain) + "</p></div>" + body;
    var b = s.querySelector(".qbtn"), box = s.querySelector(".help");
    b.addEventListener("click", function() {
      box.hidden = !box.hidden;
      b.setAttribute("aria-expanded", box.hidden ? "false" : "true");
    });
    main.insertBefore(s, anchor);
    return s;
  }
  section(
    "options",
    x("hOpt"),
    x("optExplain"),
    '<div class="body"><div class="seg" role="group" aria-label="' + esc(x("hOpt")) + '"><button type="button" data-cur="BTC" aria-pressed="true">BTC</button><button type="button" data-cur="ETH" aria-pressed="false">ETH</button></div><div id="optBody">' + loading() + "</div></div>"
  );
  section("macro", x("hMacro"), x("macroExplain"), '<div class="body" id="macroBody">' + loading() + "</div>");
  var toc = document.querySelector("nav.toc");
  if (toc) {
    [["options", "hOpt"], ["macro", "hMacro"]].forEach(function(p) {
      var a = document.createElement("a");
      a.href = "#" + p[0];
      a.textContent = x(p[1]);
      toc.appendChild(a);
    });
  }
  var cur = "BTC";
  function loadOptions(force) {
    var c = cur;
    return D.cached("opt:" + c, 5 * 6e4, function() {
      return D.throttle("deribit", function() {
        var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        var timer = setTimeout(function() {
          if (ctrl) ctrl.abort();
        }, 12e3);
        return fetch(DERIBIT + c, { cache: "no-store", signal: ctrl ? ctrl.signal : void 0 }).then(function(r) {
          clearTimeout(timer);
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        }, function(e) {
          clearTimeout(timer);
          throw e;
        });
      }).then(function(j) {
        var items = j && Array.isArray(j.result) ? j.result : [];
        var slim = items.map(function(it) {
          return { instrument_name: it.instrument_name, open_interest: it.open_interest, mark_iv: it.mark_iv, underlying_price: it.underlying_price };
        });
        if (!slim.length) throw new Error("NO_DATA");
        return { data: slim, source: "Deribit" };
      });
    }, force).then(function(r) {
      if (c !== cur) return;
      renderOptions(r, c);
    }, function() {
      if (c !== cur) return;
      $("optBody").innerHTML = unavailable();
    });
  }
  function renderOptions(r, c) {
    var s = OF.optionsSummary(r.data, r.ts);
    if (!s.expiries.length) {
      $("optBody").innerHTML = unavailable();
      return;
    }
    var h = '<div class="kv" style="margin-top:10px"><div><span>' + esc(x("optUnder")) + '</span><b class="num">' + esc(P.fmtPrice(s.under, L)) + "</b></div><div><span>" + esc(x("optCall")) + '</span><b class="num">' + esc(num(s.callOI, 0)) + "</b></div><div><span>" + esc(x("optPut")) + '</span><b class="num">' + esc(num(s.putOI, 0)) + "</b></div><div><span>" + esc(x("optPcr")) + '</span><b class="num" id="optPcr">' + esc(num(s.pcr, 2)) + "</b></div></div>";
    h += '<div class="tablewrap" style="margin-top:10px"><table id="optTable"><thead><tr><th>' + esc(x("optExp")) + "</th><th>" + esc(x("optDays")) + '</th><th title="' + esc(x("optPcr")) + '">P/C</th><th>' + esc(x("optMaxPain")) + "</th><th>" + esc(x("optAtmIv")) + "</th></tr></thead><tbody>";
    s.expiries.slice(0, 8).forEach(function(e) {
      h += "<tr><td>" + esc(P.fmtUtc(e.expiry).slice(0, 10)) + '</td><td class="num">' + esc(num(e.days, 1)) + '</td><td class="num">' + esc(num(e.pcr, 2)) + '</td><td class="num">' + esc(e.maxPain == null ? "—" : num(e.maxPain, e.maxPain >= 100 ? 0 : 2)) + '</td><td class="num">' + esc(e.atmIv == null ? "—" : num(e.atmIv, 1) + " %") + "</td></tr>";
    });
    h += "</tbody></table></div>";
    h += '<p class="note">' + esc(x("optNote", { cur: c })) + "</p>" + srcLine(r.source, r.ts);
    $("optBody").innerHTML = h;
  }
  document.querySelectorAll("#options .seg button").forEach(function(b) {
    b.addEventListener("click", function() {
      cur = b.dataset.cur;
      document.querySelectorAll("#options .seg button").forEach(function(y) {
        y.setAttribute("aria-pressed", y === b ? "true" : "false");
      });
      $("optBody").innerHTML = loading();
      loadOptions(false);
    });
  });
  function fmtMacro(s, v) {
    if (v == null) return "—";
    if (s.unit === "pct") return num(v, 2) + " %";
    if (s.unit === "pp") return num(v, 2) + " " + x("pp");
    return num(v, 2);
  }
  function loadMacro() {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = setTimeout(function() {
      if (ctrl) ctrl.abort();
    }, 12e3);
    return fetch("/data/macro.json", { cache: "no-cache", signal: ctrl ? ctrl.signal : void 0 }).then(function(r) {
      clearTimeout(timer);
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(renderMacro, function() {
      clearTimeout(timer);
      $("macroBody").innerHTML = unavailable() + '<p class="note">' + esc(x("mJob")) + "</p>";
    });
  }
  function renderMacro(j) {
    var list = j && Array.isArray(j.series) ? j.series.filter(function(s) {
      return s && MACRO_IDS.indexOf(s.id) >= 0 && typeof s.value === "number" && isFinite(s.value);
    }) : [];
    if (!list.length) {
      $("macroBody").innerHTML = unavailable() + '<p class="note">' + esc(x("mJob")) + "</p>";
      return;
    }
    list.sort(function(a, b) {
      return MACRO_IDS.indexOf(a.id) - MACRO_IDS.indexOf(b.id);
    });
    var h = '<div class="tablewrap"><table id="macroTable"><thead><tr><th></th><th>' + esc(x("mVal")) + "</th></tr></thead><tbody>";
    list.forEach(function(s) {
      var ts = Date.parse(s.fetchedAt);
      h += '<tr data-id="' + esc(s.id) + '"><td>' + esc(x(s.id)) + (s.yoy ? " <small>(" + esc(x("yoy")) + ")</small>" : "") + '<br><small><a href="' + esc(s.sourceUrl) + '" rel="noopener" target="_blank">' + esc(x("mSrc", { src: s.source, time: P.fmtTime(ts, true) })) + '</a></small></td><td class="num"><b>' + esc(fmtMacro(s, s.value)) + "</b><br><small>" + esc(x("mDate")) + " " + esc(s.date) + "</small><br><small>" + esc(x("mPrev")) + ": " + esc(fmtMacro(s, s.prev)) + (s.prevDate ? " (" + esc(s.prevDate) + ")" : "") + "</small></td></tr>";
    });
    h += '</tbody></table></div><p class="note">' + esc(x("mJob")) + "</p>";
    $("macroBody").innerHTML = h;
  }
  loadOptions(false);
  loadMacro();
  var rf = $("refresh");
  if (rf) rf.addEventListener("click", function() {
    loadOptions(true);
    loadMacro();
  });
  setInterval(function() {
    if (!document.hidden) loadOptions(false);
  }, 5 * 6e4);
  window.LotwiseProExtra = { S, MACRO_IDS, loadOptions, loadMacro };
})();
