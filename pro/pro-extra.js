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
      optExplain: "Shows open interest of BTC and ETH options on Deribit. Put/call ratio = open interest of puts \xF7 calls (in coins). Max pain = the strike at which option buyers would receive the least at expiry. ATM IV = implied volatility of the option closest to the current price, per year. These are calculations from current positions \u2013 not a forecast and no signal; the price can move in either direction.",
      optUnder: "Underlying (index)",
      optCall: "Call OI",
      optPut: "Put OI",
      optPcr: "Put/call ratio (OI)",
      optExp: "Expiry",
      optDays: "Days",
      optMaxPain: "Max pain",
      optAtmIv: "ATM IV",
      optNote: "Expiry at 08:00 UTC. OI in {cur}. Data only \u2013 no forecast.",
      macroExplain: "Key macro figures from public statistics (FRED of the St. Louis Fed, ECB Data Portal). A job on GitHub fetches them once a day \u2013 without an API key. Each row shows source, observation date and fetch time. Values are shown as published, without rating.",
      mVal: "Value",
      mPrev: "Previous",
      mDate: "As of",
      mSrc: "Source: {src} \xB7 fetched {time}",
      mJob: "Updated once a day by a GitHub job from public sources (no API key, no server).",
      pp: "pp",
      yoy: "vs. previous year",
      fedfunds: "US Fed funds rate (effective)",
      us2y: "US Treasury yield, 2 years",
      us10y: "US Treasury yield, 10 years",
      spread10y2y: "Difference 10 years \u2212 2 years",
      uscpi: "US consumer prices (CPI)",
      usunemp: "US unemployment rate",
      usdindex: "US dollar index (broad)",
      vix: "VIX (S&P 500 volatility index)",
      ecbdfr: "ECB deposit facility rate"
    },
    de: {
      hOpt: "Optionen (Deribit)",
      hMacro: "Makrodaten",
      optExplain: "Zeigt das Open Interest der BTC- und ETH-Optionen bei Deribit. Put/Call-Verh\xE4ltnis = Open Interest der Puts \xF7 Calls (in Coins). Max Pain = der Strike, bei dem Optionsk\xE4ufer am Verfall am wenigsten erhalten w\xFCrden. ATM-IV = implizite Volatilit\xE4t der Option, die am n\xE4chsten am aktuellen Kurs liegt, pro Jahr. Das sind Berechnungen aus aktuellen Positionen \u2013 keine Prognose und kein Signal; der Kurs kann sich in beide Richtungen bewegen.",
      optUnder: "Basiswert (Index)",
      optCall: "Call-OI",
      optPut: "Put-OI",
      optPcr: "Put/Call-Verh\xE4ltnis (OI)",
      optExp: "Verfall",
      optDays: "Tage",
      optMaxPain: "Max Pain",
      optAtmIv: "ATM-IV",
      optNote: "Verfall um 08:00 UTC. OI in {cur}. Nur Daten \u2013 keine Prognose.",
      macroExplain: "Wichtige Makrozahlen aus \xF6ffentlichen Statistiken (FRED der St. Louis Fed, ECB Data Portal). Ein Job auf GitHub holt sie einmal am Tag \u2013 ohne API-Schl\xFCssel. Jede Zeile zeigt Quelle, Stichtag und Abrufzeit. Die Werte stehen so da, wie sie ver\xF6ffentlicht wurden, ohne Bewertung.",
      mVal: "Wert",
      mPrev: "Vorher",
      mDate: "Stand",
      mSrc: "Quelle: {src} \xB7 abgerufen {time}",
      mJob: "Wird einmal am Tag von einem GitHub-Job aus \xF6ffentlichen Quellen aktualisiert (kein API-Schl\xFCssel, kein Server).",
      pp: "Pp.",
      yoy: "gg\xFC. Vorjahr",
      fedfunds: "US-Leitzins (Fed Funds, effektiv)",
      us2y: "US-Staatsanleihen-Rendite, 2 Jahre",
      us10y: "US-Staatsanleihen-Rendite, 10 Jahre",
      spread10y2y: "Differenz 10 Jahre \u2212 2 Jahre",
      uscpi: "US-Verbraucherpreise (CPI)",
      usunemp: "US-Arbeitslosenquote",
      usdindex: "US-Dollar-Index (breit)",
      vix: "VIX (Volatilit\xE4tsindex S&P 500)",
      ecbdfr: "EZB-Einlagensatz"
    },
    tr: {
      hOpt: "Opsiyonlar (Deribit)",
      hMacro: "Makro veriler",
      optExplain: "Deribit'teki BTC ve ETH opsiyonlar\u0131n\u0131n a\xE7\u0131k pozisyonunu (open interest) g\xF6sterir. Put/call oran\u0131 = put'lar\u0131n a\xE7\u0131k pozisyonu \xF7 call'lar (coin cinsinden). Max pain = opsiyon al\u0131c\u0131lar\u0131n\u0131n vade sonunda en az alaca\u011F\u0131 kullan\u0131m fiyat\u0131 (strike). ATM IV = g\xFCncel fiyata en yak\u0131n opsiyonun y\u0131ll\u0131k z\u0131mni volatilitesi. Bunlar mevcut pozisyonlardan yap\u0131lan hesaplamalard\u0131r \u2013 tahmin de\u011Fildir, sinyal de\u011Fildir; fiyat her iki y\xF6ne de gidebilir.",
      optUnder: "Dayanak (endeks)",
      optCall: "Call OI",
      optPut: "Put OI",
      optPcr: "Put/call oran\u0131 (OI)",
      optExp: "Vade",
      optDays: "G\xFCn",
      optMaxPain: "Max pain",
      optAtmIv: "ATM IV",
      optNote: "Vade 08:00 UTC. OI {cur} cinsinden. Yaln\u0131zca veri \u2013 tahmin de\u011Fil.",
      macroExplain: "Kamuya a\xE7\u0131k istatistiklerden temel makro rakamlar (St. Louis Fed'in FRED'i, ECB Data Portal). GitHub'daki bir i\u015F bunlar\u0131 g\xFCnde bir kez al\u0131r \u2013 API anahtar\u0131 olmadan. Her sat\u0131r kayna\u011F\u0131, g\xF6zlem tarihini ve al\u0131nma zaman\u0131n\u0131 g\xF6sterir. De\u011Ferler yay\u0131mland\u0131\u011F\u0131 gibi, yorum yap\u0131lmadan g\xF6sterilir.",
      mVal: "De\u011Fer",
      mPrev: "\xD6nceki",
      mDate: "Tarih",
      mSrc: "Kaynak: {src} \xB7 al\u0131nd\u0131 {time}",
      mJob: "G\xFCnde bir kez bir GitHub i\u015Fi taraf\u0131ndan kamuya a\xE7\u0131k kaynaklardan g\xFCncellenir (API anahtar\u0131 yok, sunucu yok).",
      pp: "puan",
      yoy: "ge\xE7en y\u0131la g\xF6re",
      fedfunds: "ABD politika faizi (Fed funds, efektif)",
      us2y: "ABD tahvil getirisi, 2 y\u0131l",
      us10y: "ABD tahvil getirisi, 10 y\u0131l",
      spread10y2y: "Fark 10 y\u0131l \u2212 2 y\u0131l",
      uscpi: "ABD t\xFCketici fiyatlar\u0131 (T\xDCFE)",
      usunemp: "ABD i\u015Fsizlik oran\u0131",
      usdindex: "ABD dolar\u0131 endeksi (geni\u015F)",
      vix: "VIX (S&P 500 volatilite endeksi)",
      ecbdfr: "AMB mevduat faizi"
    },
    ar: {
      hOpt: "\u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A (Deribit)",
      hMacro: "\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0627\u0642\u062A\u0635\u0627\u062F \u0627\u0644\u0643\u0644\u064A",
      optExplain: "\u064A\u0639\u0631\u0636 \u0627\u0644\u0641\u0627\u0626\u062F\u0629 \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u062E\u064A\u0627\u0631\u0627\u062A BTC \u0648ETH \u0639\u0644\u0649 Deribit. \u0646\u0633\u0628\u0629 Put/Call = \u0627\u0644\u0641\u0627\u0626\u062F\u0629 \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u0639\u0642\u0648\u062F Put \xF7 \u0639\u0642\u0648\u062F Call (\u0628\u0627\u0644\u0639\u0645\u0644\u0629). Max pain = \u0633\u0639\u0631 \u0627\u0644\u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u0630\u064A \u064A\u062D\u0635\u0644 \u0639\u0646\u062F\u0647 \u0645\u0634\u062A\u0631\u0648 \u0627\u0644\u062E\u064A\u0627\u0631\u0627\u062A \u0639\u0644\u0649 \u0623\u0642\u0644 \u0645\u0628\u0644\u063A \u0639\u0646\u062F \u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621. ATM IV = \u0627\u0644\u062A\u0642\u0644\u0628 \u0627\u0644\u0636\u0645\u0646\u064A \u0627\u0644\u0633\u0646\u0648\u064A \u0644\u0644\u062E\u064A\u0627\u0631 \u0627\u0644\u0623\u0642\u0631\u0628 \u0625\u0644\u0649 \u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u062D\u0627\u0644\u064A. \u0647\u0630\u0647 \u062D\u0633\u0627\u0628\u0627\u062A \u0645\u0646 \u0627\u0644\u0645\u0631\u0627\u0643\u0632 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u2013 \u0644\u064A\u0633\u062A \u062A\u0648\u0642\u0639\u064B\u0627 \u0648\u0644\u0627 \u0625\u0634\u0627\u0631\u0629\u061B \u064A\u0645\u0643\u0646 \u0623\u0646 \u064A\u062A\u062D\u0631\u0643 \u0627\u0644\u0633\u0639\u0631 \u0641\u064A \u0627\u0644\u0627\u062A\u062C\u0627\u0647\u064A\u0646.",
      optUnder: "\u0627\u0644\u0623\u0635\u0644 \u0627\u0644\u0623\u0633\u0627\u0633\u064A (\u0627\u0644\u0645\u0624\u0634\u0631)",
      optCall: "Call OI",
      optPut: "Put OI",
      optPcr: "\u0646\u0633\u0628\u0629 Put/Call (OI)",
      optExp: "\u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621",
      optDays: "\u0623\u064A\u0627\u0645",
      optMaxPain: "Max pain",
      optAtmIv: "ATM IV",
      optNote: "\u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621 \u0627\u0644\u0633\u0627\u0639\u0629 08:00 UTC. \u0627\u0644\u0641\u0627\u0626\u062F\u0629 \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629 \u0628\u0648\u062D\u062F\u0629 {cur}. \u0628\u064A\u0627\u0646\u0627\u062A \u0641\u0642\u0637 \u2013 \u0644\u064A\u0633\u062A \u062A\u0648\u0642\u0639\u064B\u0627.",
      macroExplain: "\u0623\u0631\u0642\u0627\u0645 \u0627\u0642\u062A\u0635\u0627\u062F\u064A\u0629 \u0643\u0644\u064A\u0629 \u0645\u0647\u0645\u0629 \u0645\u0646 \u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0639\u0627\u0645\u0629 (FRED \u0627\u0644\u062A\u0627\u0628\u0639 \u0644\u0628\u0646\u0643 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A \u0627\u0644\u0641\u064A\u062F\u0631\u0627\u0644\u064A \u0641\u064A \u0633\u0627\u0646\u062A \u0644\u0648\u064A\u0633\u060C \u0648\u0628\u0648\u0627\u0628\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0645\u0631\u0643\u0632\u064A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A). \u062A\u0642\u0648\u0645 \u0645\u0647\u0645\u0629 \u0639\u0644\u0649 GitHub \u0628\u062C\u0644\u0628\u0647\u0627 \u0645\u0631\u0629 \u064A\u0648\u0645\u064A\u064B\u0627 \u2013 \u0628\u062F\u0648\u0646 \u0645\u0641\u062A\u0627\u062D API. \u064A\u0639\u0631\u0636 \u0643\u0644 \u0633\u0637\u0631 \u0627\u0644\u0645\u0635\u062F\u0631 \u0648\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0631\u0635\u062F \u0648\u0648\u0642\u062A \u0627\u0644\u062C\u0644\u0628. \u062A\u064F\u0639\u0631\u0636 \u0627\u0644\u0642\u064A\u0645 \u0643\u0645\u0627 \u0646\u064F\u0634\u0631\u062A\u060C \u062F\u0648\u0646 \u062A\u0642\u064A\u064A\u0645.",
      mVal: "\u0627\u0644\u0642\u064A\u0645\u0629",
      mPrev: "\u0627\u0644\u0633\u0627\u0628\u0642",
      mDate: "\u0628\u062A\u0627\u0631\u064A\u062E",
      mSrc: "\u0627\u0644\u0645\u0635\u062F\u0631: {src} \xB7 \u062C\u064F\u0644\u0628 {time}",
      mJob: "\u062A\u064F\u062D\u062F\u064E\u0651\u062B \u0645\u0631\u0629 \u064A\u0648\u0645\u064A\u064B\u0627 \u0628\u0648\u0627\u0633\u0637\u0629 \u0645\u0647\u0645\u0629 \u0639\u0644\u0649 GitHub \u0645\u0646 \u0645\u0635\u0627\u062F\u0631 \u0639\u0627\u0645\u0629 (\u0628\u062F\u0648\u0646 \u0645\u0641\u062A\u0627\u062D API\u060C \u0628\u062F\u0648\u0646 \u062E\u0627\u062F\u0645).",
      pp: "\u0646\u0642\u0637\u0629 \u0645\u0626\u0648\u064A\u0629",
      yoy: "\u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u0627\u0644\u0639\u0627\u0645 \u0627\u0644\u0633\u0627\u0628\u0642",
      fedfunds: "\u0633\u0639\u0631 \u0627\u0644\u0641\u0627\u0626\u062F\u0629 \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A (Fed funds\u060C \u0627\u0644\u0641\u0639\u0644\u064A)",
      us2y: "\u0639\u0627\u0626\u062F \u0627\u0644\u0633\u0646\u062F\u0627\u062A \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A\u0629\u060C \u0633\u0646\u062A\u0627\u0646",
      us10y: "\u0639\u0627\u0626\u062F \u0627\u0644\u0633\u0646\u062F\u0627\u062A \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A\u0629\u060C 10 \u0633\u0646\u0648\u0627\u062A",
      spread10y2y: "\u0627\u0644\u0641\u0631\u0642 10 \u0633\u0646\u0648\u0627\u062A \u2212 \u0633\u0646\u062A\u0627\u0646",
      uscpi: "\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0645\u0633\u062A\u0647\u0644\u0643 \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A\u0629 (CPI)",
      usunemp: "\u0645\u0639\u062F\u0644 \u0627\u0644\u0628\u0637\u0627\u0644\u0629 \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A",
      usdindex: "\u0645\u0624\u0634\u0631 \u0627\u0644\u062F\u0648\u0644\u0627\u0631 \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A (\u0627\u0644\u0648\u0627\u0633\u0639)",
      vix: "VIX (\u0645\u0624\u0634\u0631 \u062A\u0642\u0644\u0628 S&P 500)",
      ecbdfr: "\u0633\u0639\u0631 \u0641\u0627\u0626\u062F\u0629 \u0627\u0644\u0648\u062F\u0627\u0626\u0639 \u0644\u062F\u0649 \u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0645\u0631\u0643\u0632\u064A \u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A"
    },
    es: {
      hOpt: "Opciones (Deribit)",
      hMacro: "Datos macro",
      optExplain: "Muestra el inter\xE9s abierto de las opciones de BTC y ETH en Deribit. Ratio put/call = inter\xE9s abierto de puts \xF7 calls (en monedas). Max pain = el strike con el que los compradores de opciones recibir\xEDan lo m\xEDnimo al vencimiento. IV ATM = volatilidad impl\xEDcita anual de la opci\xF3n m\xE1s cercana al precio actual. Son c\xE1lculos a partir de las posiciones actuales \u2013 no son una previsi\xF3n ni una se\xF1al; el precio puede moverse en ambas direcciones.",
      optUnder: "Subyacente (\xEDndice)",
      optCall: "OI de calls",
      optPut: "OI de puts",
      optPcr: "Ratio put/call (OI)",
      optExp: "Vencimiento",
      optDays: "D\xEDas",
      optMaxPain: "Max pain",
      optAtmIv: "IV ATM",
      optNote: "Vencimiento a las 08:00 UTC. OI en {cur}. Solo datos \u2013 sin previsi\xF3n.",
      macroExplain: "Cifras macro clave de estad\xEDsticas p\xFAblicas (FRED de la Fed de St. Louis, ECB Data Portal). Un job en GitHub las obtiene una vez al d\xEDa \u2013 sin clave API. Cada fila muestra la fuente, la fecha de observaci\xF3n y la hora de obtenci\xF3n. Los valores se muestran tal como se publicaron, sin valoraci\xF3n.",
      mVal: "Valor",
      mPrev: "Anterior",
      mDate: "Fecha",
      mSrc: "Fuente: {src} \xB7 obtenido {time}",
      mJob: "Se actualiza una vez al d\xEDa mediante un job de GitHub desde fuentes p\xFAblicas (sin clave API, sin servidor).",
      pp: "p. p.",
      yoy: "frente al a\xF1o anterior",
      fedfunds: "Tipo de la Fed (fed funds, efectivo)",
      us2y: "Rendimiento del Tesoro de EE. UU., 2 a\xF1os",
      us10y: "Rendimiento del Tesoro de EE. UU., 10 a\xF1os",
      spread10y2y: "Diferencia 10 a\xF1os \u2212 2 a\xF1os",
      uscpi: "Precios al consumo de EE. UU. (IPC)",
      usunemp: "Tasa de desempleo de EE. UU.",
      usdindex: "\xCDndice del d\xF3lar estadounidense (amplio)",
      vix: "VIX (\xEDndice de volatilidad S&P 500)",
      ecbdfr: "Tipo de la facilidad de dep\xF3sito del BCE"
    },
    ru: {
      hOpt: "\u041E\u043F\u0446\u0438\u043E\u043D\u044B (Deribit)",
      hMacro: "\u041C\u0430\u043A\u0440\u043E\u0434\u0430\u043D\u043D\u044B\u0435",
      optExplain: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0438\u043D\u0442\u0435\u0440\u0435\u0441 \u043F\u043E \u043E\u043F\u0446\u0438\u043E\u043D\u0430\u043C BTC \u0438 ETH \u043D\u0430 Deribit. \u0421\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 put/call = \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u0438\u043D\u0442\u0435\u0440\u0435\u0441 put \xF7 call (\u0432 \u043C\u043E\u043D\u0435\u0442\u0430\u0445). Max pain = \u0441\u0442\u0440\u0430\u0439\u043A, \u043F\u0440\u0438 \u043A\u043E\u0442\u043E\u0440\u043E\u043C \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u0438 \u043E\u043F\u0446\u0438\u043E\u043D\u043E\u0432 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0438 \u0431\u044B \u043C\u0435\u043D\u044C\u0448\u0435 \u0432\u0441\u0435\u0433\u043E \u043F\u0440\u0438 \u044D\u043A\u0441\u043F\u0438\u0440\u0430\u0446\u0438\u0438. ATM IV = \u043F\u043E\u0434\u0440\u0430\u0437\u0443\u043C\u0435\u0432\u0430\u0435\u043C\u0430\u044F \u0432\u043E\u043B\u0430\u0442\u0438\u043B\u044C\u043D\u043E\u0441\u0442\u044C (\u0433\u043E\u0434\u043E\u0432\u0430\u044F) \u043E\u043F\u0446\u0438\u043E\u043D\u0430, \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0433\u043E \u043A \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0446\u0435\u043D\u0435. \u042D\u0442\u043E \u0440\u0430\u0441\u0447\u0451\u0442\u044B \u043F\u043E \u0442\u0435\u043A\u0443\u0449\u0438\u043C \u043F\u043E\u0437\u0438\u0446\u0438\u044F\u043C \u2013 \u043D\u0435 \u043F\u0440\u043E\u0433\u043D\u043E\u0437 \u0438 \u043D\u0435 \u0441\u0438\u0433\u043D\u0430\u043B; \u0446\u0435\u043D\u0430 \u043C\u043E\u0436\u0435\u0442 \u0434\u0432\u0438\u0433\u0430\u0442\u044C\u0441\u044F \u0432 \u043E\u0431\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.",
      optUnder: "\u0411\u0430\u0437\u043E\u0432\u044B\u0439 \u0430\u043A\u0442\u0438\u0432 (\u0438\u043D\u0434\u0435\u043A\u0441)",
      optCall: "OI call",
      optPut: "OI put",
      optPcr: "\u0421\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u0435 put/call (OI)",
      optExp: "\u042D\u043A\u0441\u043F\u0438\u0440\u0430\u0446\u0438\u044F",
      optDays: "\u0414\u043D\u0435\u0439",
      optMaxPain: "Max pain",
      optAtmIv: "ATM IV",
      optNote: "\u042D\u043A\u0441\u043F\u0438\u0440\u0430\u0446\u0438\u044F \u0432 08:00 UTC. OI \u0432 {cur}. \u0422\u043E\u043B\u044C\u043A\u043E \u0434\u0430\u043D\u043D\u044B\u0435 \u2013 \u043D\u0435 \u043F\u0440\u043E\u0433\u043D\u043E\u0437.",
      macroExplain: "\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043C\u0430\u043A\u0440\u043E\u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u0438 \u0438\u0437 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 (FRED \u0424\u0420\u0421 \u0421\u0435\u043D\u0442-\u041B\u0443\u0438\u0441\u0430, ECB Data Portal). \u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u043D\u0430 GitHub \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442 \u0438\u0445 \u0440\u0430\u0437 \u0432 \u0434\u0435\u043D\u044C \u2013 \u0431\u0435\u0437 API-\u043A\u043B\u044E\u0447\u0430. \u0412 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u0442\u0440\u043E\u043A\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u044B \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A, \u0434\u0430\u0442\u0430 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F \u0438 \u0432\u0440\u0435\u043C\u044F \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438. \u0417\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0442\u0430\u043A, \u043A\u0430\u043A \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u044B, \u0431\u0435\u0437 \u043E\u0446\u0435\u043D\u043A\u0438.",
      mVal: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
      mPrev: "\u0420\u0430\u043D\u0435\u0435",
      mDate: "\u041D\u0430 \u0434\u0430\u0442\u0443",
      mSrc: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A: {src} \xB7 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E {time}",
      mJob: "\u041E\u0431\u043D\u043E\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0440\u0430\u0437 \u0432 \u0434\u0435\u043D\u044C \u0437\u0430\u0434\u0430\u043D\u0438\u0435\u043C GitHub \u0438\u0437 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432 (\u0431\u0435\u0437 API-\u043A\u043B\u044E\u0447\u0430, \u0431\u0435\u0437 \u0441\u0435\u0440\u0432\u0435\u0440\u0430).",
      pp: "\u043F. \u043F.",
      yoy: "\u043A \u043F\u0440\u043E\u0448\u043B\u043E\u043C\u0443 \u0433\u043E\u0434\u0443",
      fedfunds: "\u0421\u0442\u0430\u0432\u043A\u0430 \u0424\u0420\u0421 \u0421\u0428\u0410 (fed funds, \u044D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u0430\u044F)",
      us2y: "\u0414\u043E\u0445\u043E\u0434\u043D\u043E\u0441\u0442\u044C \u0433\u043E\u0441\u043E\u0431\u043B\u0438\u0433\u0430\u0446\u0438\u0439 \u0421\u0428\u0410, 2 \u0433\u043E\u0434\u0430",
      us10y: "\u0414\u043E\u0445\u043E\u0434\u043D\u043E\u0441\u0442\u044C \u0433\u043E\u0441\u043E\u0431\u043B\u0438\u0433\u0430\u0446\u0438\u0439 \u0421\u0428\u0410, 10 \u043B\u0435\u0442",
      spread10y2y: "\u0420\u0430\u0437\u043D\u0438\u0446\u0430 10 \u043B\u0435\u0442 \u2212 2 \u0433\u043E\u0434\u0430",
      uscpi: "\u041F\u043E\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0435 \u0446\u0435\u043D\u044B \u0421\u0428\u0410 (CPI)",
      usunemp: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u0431\u0435\u0437\u0440\u0430\u0431\u043E\u0442\u0438\u0446\u044B \u0432 \u0421\u0428\u0410",
      usdindex: "\u0418\u043D\u0434\u0435\u043A\u0441 \u0434\u043E\u043B\u043B\u0430\u0440\u0430 \u0421\u0428\u0410 (\u0448\u0438\u0440\u043E\u043A\u0438\u0439)",
      vix: "VIX (\u0438\u043D\u0434\u0435\u043A\u0441 \u0432\u043E\u043B\u0430\u0442\u0438\u043B\u044C\u043D\u043E\u0441\u0442\u0438 S&P 500)",
      ecbdfr: "\u0421\u0442\u0430\u0432\u043A\u0430 \u043F\u043E \u0434\u0435\u043F\u043E\u0437\u0438\u0442\u0430\u043C \u0415\u0426\u0411"
    },
    pt: {
      hOpt: "Op\xE7\xF5es (Deribit)",
      hMacro: "Dados macro",
      optExplain: "Mostra o open interest das op\xE7\xF5es de BTC e ETH na Deribit. Raz\xE3o put/call = open interest das puts \xF7 calls (em moedas). Max pain = o strike em que os compradores de op\xE7\xF5es receberiam o m\xEDnimo no vencimento. IV ATM = volatilidade impl\xEDcita anual da op\xE7\xE3o mais pr\xF3xima do pre\xE7o atual. S\xE3o c\xE1lculos a partir das posi\xE7\xF5es atuais \u2013 n\xE3o s\xE3o previs\xE3o nem sinal; o pre\xE7o pode mover-se nas duas dire\xE7\xF5es.",
      optUnder: "Ativo subjacente (\xEDndice)",
      optCall: "OI de calls",
      optPut: "OI de puts",
      optPcr: "Raz\xE3o put/call (OI)",
      optExp: "Vencimento",
      optDays: "Dias",
      optMaxPain: "Max pain",
      optAtmIv: "IV ATM",
      optNote: "Vencimento \xE0s 08:00 UTC. OI em {cur}. Apenas dados \u2013 sem previs\xE3o.",
      macroExplain: "N\xFAmeros macro importantes de estat\xEDsticas p\xFAblicas (FRED do Fed de St. Louis, ECB Data Portal). Um job no GitHub busca-os uma vez por dia \u2013 sem chave de API. Cada linha mostra a fonte, a data de observa\xE7\xE3o e a hora da busca. Os valores aparecem como foram publicados, sem avalia\xE7\xE3o.",
      mVal: "Valor",
      mPrev: "Anterior",
      mDate: "Data",
      mSrc: "Fonte: {src} \xB7 obtido {time}",
      mJob: "Atualizado uma vez por dia por um job do GitHub a partir de fontes p\xFAblicas (sem chave de API, sem servidor).",
      pp: "p.p.",
      yoy: "vs. ano anterior",
      fedfunds: "Taxa do Fed dos EUA (fed funds, efetiva)",
      us2y: "Rendimento do Tesouro dos EUA, 2 anos",
      us10y: "Rendimento do Tesouro dos EUA, 10 anos",
      spread10y2y: "Diferen\xE7a 10 anos \u2212 2 anos",
      uscpi: "Pre\xE7os ao consumidor dos EUA (IPC)",
      usunemp: "Taxa de desemprego dos EUA",
      usdindex: "\xCDndice do d\xF3lar americano (amplo)",
      vix: "VIX (\xEDndice de volatilidade S&P 500)",
      ecbdfr: "Taxa da facilidade de dep\xF3sito do BCE"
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
      h += "<tr><td>" + esc(P.fmtUtc(e.expiry).slice(0, 10)) + '</td><td class="num">' + esc(num(e.days, 1)) + '</td><td class="num">' + esc(num(e.pcr, 2)) + '</td><td class="num">' + esc(e.maxPain == null ? "\u2014" : num(e.maxPain, e.maxPain >= 100 ? 0 : 2)) + '</td><td class="num">' + esc(e.atmIv == null ? "\u2014" : num(e.atmIv, 1) + " %") + "</td></tr>";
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
    if (v == null) return "\u2014";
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
