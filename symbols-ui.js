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
      noneFav: "No favourites yet \u2013 tap \u2606 next to a pair.",
      noneRecent: "No pair used yet.",
      more: "Showing the {n} most traded results \u2013 type more to narrow down.",
      vol: "24h vol.",
      star: "Favourite",
      pick: "Choose",
      wHigh: "High risk:",
      lowVol: "low liquidity",
      noVol: "volume unknown",
      spread: "large spread",
      new: "newly listed",
      stale: "data not current",
      status: "Pairs: {n} \xB7 as of {t} \xB7 source: public exchange lists",
      unavailable: "Data currently unavailable",
      exDown: "{ex}: currently unavailable (last list {t})",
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
      noCoin: "No coin info: assignment not certain or not available \u2013 better no info than wrong info.",
      model: "Learning aid \u2013 facts, not a recommendation. No signal.",
      source: "Source",
      open: "Open in Practice",
      calc: "Calculator",
      perpOnly: "Practice uses perpetual data \u2013 this spot pair has no perpetual on {ex}.",
      cats: { metals: "Precious metals", stable: "Stablecoins", l1: "Layer 1", l2: "Layer 2", meme: "Meme", defi: "DeFi", ai: "AI", gaming: "Gaming", rwa: "Real-world assets", exchange: "Exchange tokens", other: "Other", unknown: "Without category" }
    },
    de: {
      allPairs: "Alle Paare",
      close: "Schlie\xDFen",
      coinInfo: "Coin-Info",
      search: "Alle Paare durchsuchen (Name, Ticker, B\xF6rse)",
      all: "Alle",
      fav: "Favoriten",
      recent: "Zuletzt genutzt",
      ex: "B\xF6rse",
      allEx: "Alle B\xF6rsen",
      type: "Markt",
      spot: "Spot",
      perp: "Perpetual",
      both: "Spot + Perpetual",
      cat: "Kategorie",
      allCat: "Alle Kategorien",
      minVol: "Mind. 24h-Volumen",
      any: "beliebig",
      none: "Kein Paar gefunden. Senke das Mindestvolumen oder \xE4ndere den Filter.",
      noneFav: "Noch keine Favoriten \u2013 tippe auf \u2606 neben einem Paar.",
      noneRecent: "Noch kein Paar genutzt.",
      more: "Die {n} meistgehandelten Treffer \u2013 tippe weiter, um einzugrenzen.",
      vol: "24h-Vol.",
      star: "Favorit",
      pick: "W\xE4hlen",
      wHigh: "Hohes Risiko:",
      lowVol: "geringe Liquidit\xE4t",
      noVol: "Volumen unbekannt",
      spread: "gro\xDFer Spread",
      new: "neu gelistet",
      stale: "Daten nicht aktuell",
      status: "Paare: {n} \xB7 Stand {t} \xB7 Quelle: \xF6ffentliche B\xF6rsenlisten",
      unavailable: "Daten gerade nicht verf\xFCgbar",
      exDown: "{ex}: gerade nicht verf\xFCgbar (letzte Liste {t})",
      exNever: "{ex}: gerade nicht verf\xFCgbar",
      live: "{ex}: in deinem Browser aktualisiert",
      defNote: "Standard: nur Paare mit mindestens 1 Mio. USD 24h-Volumen, damit Anf\xE4nger nicht in illiquide Coins geraten.",
      rules: "Regeln des Paares",
      tick: "Preisschritt (Tick)",
      step: "Mengenschritt",
      minQty: "Mindestmenge",
      contract: "Kontraktgr\xF6\xDFe",
      maxLev: "Max. Hebel",
      listed: "Gelistet",
      exVol: "24h-Volumen (B\xF6rse)",
      spreadL: "Spread",
      notPublic: "nicht ver\xF6ffentlicht",
      coin: "Coin-Infos",
      rank: "Rang",
      mcap: "Marktkap.",
      cgVol: "24h-Volumen (alle M\xE4rkte)",
      athDist: "Abstand zum Allzeithoch",
      circ: "Umlaufmenge",
      ath: "Allzeithoch",
      atl: "Allzeittief",
      catL: "Kategorie",
      cg: "Daten von CoinGecko",
      asOf: "Stand",
      noCoin: "Keine Coin-Infos: Zuordnung nicht sicher oder nicht verf\xFCgbar \u2013 lieber keine Infos als falsche.",
      model: "Lernhilfe \u2013 Fakten, keine Empfehlung. Kein Signal.",
      source: "Quelle",
      open: "Im \xDCben \xF6ffnen",
      calc: "Rechner",
      perpOnly: "\xDCben nutzt Perpetual-Daten \u2013 zu diesem Spot-Paar gibt es auf {ex} kein Perpetual.",
      cats: { metals: "Edelmetalle", stable: "Stablecoins", l1: "Layer 1", l2: "Layer 2", meme: "Meme", defi: "DeFi", ai: "KI", gaming: "Gaming", rwa: "Reale Verm\xF6genswerte", exchange: "B\xF6rsen-Token", other: "Sonstige", unknown: "Ohne Kategorie" }
    },
    tr: {
      allPairs: "T\xFCm pariteler",
      close: "Kapat",
      coinInfo: "Coin bilgisi",
      search: "T\xFCm pariteleri ara (ad, sembol, borsa)",
      all: "T\xFCm\xFC",
      fav: "Favoriler",
      recent: "Son kullan\u0131lanlar",
      ex: "Borsa",
      allEx: "T\xFCm borsalar",
      type: "Piyasa",
      spot: "Spot",
      perp: "Perpetual",
      both: "Spot + Perpetual",
      cat: "Kategori",
      allCat: "T\xFCm kategoriler",
      minVol: "Min. 24s hacim",
      any: "hepsi",
      none: "Parite bulunamad\u0131. Minimum hacmi d\xFC\u015F\xFCr veya filtreyi de\u011Fi\u015Ftir.",
      noneFav: "Hen\xFCz favori yok \u2013 bir paritenin yan\u0131ndaki \u2606 i\u015Faretine dokun.",
      noneRecent: "Hen\xFCz parite kullan\u0131lmad\u0131.",
      more: "En \xE7ok i\u015Flem g\xF6ren {n} sonu\xE7 \u2013 daraltmak i\xE7in yazmaya devam et.",
      vol: "24s hacim",
      star: "Favori",
      pick: "Se\xE7",
      wHigh: "Y\xFCksek risk:",
      lowVol: "d\xFC\u015F\xFCk likidite",
      noVol: "hacim bilinmiyor",
      spread: "geni\u015F spread",
      new: "yeni listelendi",
      stale: "veri g\xFCncel de\u011Fil",
      status: "Parite: {n} \xB7 {t} itibar\u0131yla \xB7 kaynak: borsalar\u0131n a\xE7\u0131k listeleri",
      unavailable: "Veriler \u015Fu anda kullan\u0131lam\u0131yor",
      exDown: "{ex}: \u015Fu anda kullan\u0131lam\u0131yor (son liste {t})",
      exNever: "{ex}: \u015Fu anda kullan\u0131lam\u0131yor",
      live: "{ex}: taray\u0131c\u0131nda g\xFCncellendi",
      defNote: "Varsay\u0131lan: yeni ba\u015Flayanlar likit olmayan coinlere girmesin diye yaln\u0131zca 24s hacmi en az 1 milyon USD olan pariteler.",
      rules: "Parite kurallar\u0131",
      tick: "Fiyat ad\u0131m\u0131 (tick)",
      step: "Miktar ad\u0131m\u0131",
      minQty: "Minimum miktar",
      contract: "Kontrat b\xFCy\xFCkl\xFC\u011F\xFC",
      maxLev: "Maks. kald\u0131ra\xE7",
      listed: "Listelenme",
      exVol: "24s hacim (borsa)",
      spreadL: "Spread",
      notPublic: "yay\u0131mlanm\u0131yor",
      coin: "Coin bilgisi",
      rank: "S\u0131ra",
      mcap: "Piyasa de\u011Feri",
      cgVol: "24s hacim (t\xFCm piyasalar)",
      athDist: "T\xFCm zamanlar\u0131n zirvesine uzakl\u0131k",
      circ: "Dola\u015F\u0131mdaki arz",
      ath: "T\xFCm zamanlar\u0131n zirvesi",
      atl: "T\xFCm zamanlar\u0131n dibi",
      catL: "Kategori",
      cg: "Veriler CoinGecko'dan",
      asOf: "tarih",
      noCoin: "Coin bilgisi yok: e\u015Fle\u015Fme kesin de\u011Fil veya mevcut de\u011Fil \u2013 yanl\u0131\u015F bilgi yerine hi\xE7 bilgi yok.",
      model: "\xD6\u011Frenme arac\u0131 \u2013 bilgi, \xF6neri de\u011Fil. Sinyal yok.",
      source: "Kaynak",
      open: "Pratikte a\xE7",
      calc: "Hesaplay\u0131c\u0131",
      perpOnly: "Pratik perpetual verisi kullan\u0131r \u2013 bu spot paritenin {ex} \xFCzerinde perpetual kar\u015F\u0131l\u0131\u011F\u0131 yok.",
      cats: { metals: "De\u011Ferli metaller", stable: "Stablecoinler", l1: "Katman 1", l2: "Katman 2", meme: "Meme", defi: "DeFi", ai: "Yapay zek\xE2", gaming: "Oyun", rwa: "Ger\xE7ek d\xFCnya varl\u0131klar\u0131", exchange: "Borsa tokenleri", other: "Di\u011Fer", unknown: "Kategorisiz" }
    },
    ar: {
      allPairs: "\u0643\u0644 \u0627\u0644\u0623\u0632\u0648\u0627\u062C",
      close: "\u0625\u063A\u0644\u0627\u0642",
      coinInfo: "\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0639\u0645\u0644\u0629",
      search: "\u0627\u0628\u062D\u062B \u0641\u064A \u0643\u0644 \u0627\u0644\u0623\u0632\u0648\u0627\u062C (\u0627\u0644\u0627\u0633\u0645\u060C \u0627\u0644\u0631\u0645\u0632\u060C \u0627\u0644\u0645\u0646\u0635\u0629)",
      all: "\u0627\u0644\u0643\u0644",
      fav: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629",
      recent: "\u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0629 \u0645\u0624\u062E\u0631\u064B\u0627",
      ex: "\u0627\u0644\u0645\u0646\u0635\u0629",
      allEx: "\u0643\u0644 \u0627\u0644\u0645\u0646\u0635\u0627\u062A",
      type: "\u0627\u0644\u0633\u0648\u0642",
      spot: "\u0641\u0648\u0631\u064A",
      perp: "\u0639\u0642\u062F \u062F\u0627\u0626\u0645",
      both: "\u0641\u0648\u0631\u064A + \u0639\u0642\u062F \u062F\u0627\u0626\u0645",
      cat: "\u0627\u0644\u0641\u0626\u0629",
      allCat: "\u0643\u0644 \u0627\u0644\u0641\u0626\u0627\u062A",
      minVol: "\u0623\u062F\u0646\u0649 \u062D\u062C\u0645 24 \u0633\u0627\u0639\u0629",
      any: "\u0623\u064A \u062D\u062C\u0645",
      none: "\u0644\u0645 \u064A\u064F\u0639\u062B\u0631 \u0639\u0644\u0649 \u0632\u0648\u062C. \u062E\u0641\u0651\u0636 \u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u0644\u062D\u062C\u0645 \u0623\u0648 \u063A\u064A\u0651\u0631 \u0627\u0644\u0641\u0644\u062A\u0631.",
      noneFav: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0641\u0636\u0644\u0629 \u0628\u0639\u062F \u2013 \u0627\u0636\u063A\u0637 \u2606 \u0628\u062C\u0627\u0646\u0628 \u0627\u0644\u0632\u0648\u062C.",
      noneRecent: "\u0644\u0645 \u062A\u0633\u062A\u062E\u062F\u0645 \u0623\u064A \u0632\u0648\u062C \u0628\u0639\u062F.",
      more: "\u0623\u0643\u062B\u0631 {n} \u0646\u062A\u064A\u062C\u0629 \u062A\u062F\u0627\u0648\u0644\u064B\u0627 \u2013 \u0627\u0643\u062A\u0628 \u0623\u0643\u062B\u0631 \u0644\u062A\u0636\u064A\u064A\u0642 \u0627\u0644\u0628\u062D\u062B.",
      vol: "\u062D\u062C\u0645 24\u0633",
      star: "\u0645\u0641\u0636\u0644\u0629",
      pick: "\u0627\u062E\u062A\u064A\u0627\u0631",
      wHigh: "\u0645\u062E\u0627\u0637\u0631\u0629 \u0639\u0627\u0644\u064A\u0629:",
      lowVol: "\u0633\u064A\u0648\u0644\u0629 \u0645\u0646\u062E\u0641\u0636\u0629",
      noVol: "\u0627\u0644\u062D\u062C\u0645 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641",
      spread: "\u0641\u0627\u0631\u0642 \u0633\u0639\u0631\u064A \u0643\u0628\u064A\u0631",
      new: "\u0645\u062F\u0631\u062C \u062D\u062F\u064A\u062B\u064B\u0627",
      stale: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0644\u064A\u0633\u062A \u062D\u062F\u064A\u062B\u0629",
      status: "\u0627\u0644\u0623\u0632\u0648\u0627\u062C: {n} \xB7 \u062D\u062A\u0649 {t} \xB7 \u0627\u0644\u0645\u0635\u062F\u0631: \u0642\u0648\u0627\u0626\u0645 \u0627\u0644\u0645\u0646\u0635\u0627\u062A \u0627\u0644\u0639\u0627\u0645\u0629",
      unavailable: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u064B\u0627",
      exDown: "{ex}: \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u064B\u0627 (\u0622\u062E\u0631 \u0642\u0627\u0626\u0645\u0629 {t})",
      exNever: "{ex}: \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u064B\u0627",
      live: "{ex}: \u062A\u0645 \u0627\u0644\u062A\u062D\u062F\u064A\u062B \u0641\u064A \u0645\u062A\u0635\u0641\u062D\u0643",
      defNote: "\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A: \u0641\u0642\u0637 \u0627\u0644\u0623\u0632\u0648\u0627\u062C \u0627\u0644\u062A\u064A \u064A\u0628\u0644\u063A \u062D\u062C\u0645\u0647\u0627 24 \u0633\u0627\u0639\u0629 \u0645\u0644\u064A\u0648\u0646 \u062F\u0648\u0644\u0627\u0631 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u062D\u062A\u0649 \u0644\u0627 \u064A\u0642\u0639 \u0627\u0644\u0645\u0628\u062A\u062F\u0626 \u0641\u064A \u0639\u0645\u0644\u0627\u062A \u0636\u0639\u064A\u0641\u0629 \u0627\u0644\u0633\u064A\u0648\u0644\u0629.",
      rules: "\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0632\u0648\u062C",
      tick: "\u062E\u0637\u0648\u0629 \u0627\u0644\u0633\u0639\u0631 (tick)",
      step: "\u062E\u0637\u0648\u0629 \u0627\u0644\u0643\u0645\u064A\u0629",
      minQty: "\u0623\u062F\u0646\u0649 \u0643\u0645\u064A\u0629",
      contract: "\u062D\u062C\u0645 \u0627\u0644\u0639\u0642\u062F",
      maxLev: "\u0623\u0642\u0635\u0649 \u0631\u0627\u0641\u0639\u0629",
      listed: "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0625\u062F\u0631\u0627\u062C",
      exVol: "\u062D\u062C\u0645 24 \u0633\u0627\u0639\u0629 (\u0627\u0644\u0645\u0646\u0635\u0629)",
      spreadL: "\u0627\u0644\u0641\u0627\u0631\u0642 \u0627\u0644\u0633\u0639\u0631\u064A",
      notPublic: "\u063A\u064A\u0631 \u0645\u0646\u0634\u0648\u0631",
      coin: "\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0639\u0645\u0644\u0629",
      rank: "\u0627\u0644\u062A\u0631\u062A\u064A\u0628",
      mcap: "\u0627\u0644\u0642\u064A\u0645\u0629 \u0627\u0644\u0633\u0648\u0642\u064A\u0629",
      cgVol: "\u062D\u062C\u0645 24 \u0633\u0627\u0639\u0629 (\u0643\u0644 \u0627\u0644\u0623\u0633\u0648\u0627\u0642)",
      athDist: "\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0625\u0644\u0649 \u0623\u0639\u0644\u0649 \u0633\u0639\u0631 \u062A\u0627\u0631\u064A\u062E\u064A",
      circ: "\u0627\u0644\u0645\u0639\u0631\u0648\u0636 \u0627\u0644\u0645\u062A\u062F\u0627\u0648\u0644",
      ath: "\u0623\u0639\u0644\u0649 \u0633\u0639\u0631 \u062A\u0627\u0631\u064A\u062E\u064A",
      atl: "\u0623\u062F\u0646\u0649 \u0633\u0639\u0631 \u062A\u0627\u0631\u064A\u062E\u064A",
      catL: "\u0627\u0644\u0641\u0626\u0629",
      cg: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0646 CoinGecko",
      asOf: "\u062D\u062A\u0649",
      noCoin: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0639\u0645\u0644\u0629: \u0627\u0644\u0631\u0628\u0637 \u063A\u064A\u0631 \u0645\u0624\u0643\u062F \u0623\u0648 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u2013 \u0639\u062F\u0645 \u0648\u062C\u0648\u062F \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0623\u0641\u0636\u0644 \u0645\u0646 \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u062E\u0627\u0637\u0626\u0629.",
      model: "\u0623\u062F\u0627\u0629 \u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u2013 \u062D\u0642\u0627\u0626\u0642 \u0648\u0644\u064A\u0633\u062A \u062A\u0648\u0635\u064A\u0629. \u0644\u0627 \u0625\u0634\u0627\u0631\u0629.",
      source: "\u0627\u0644\u0645\u0635\u062F\u0631",
      open: "\u0627\u0641\u062A\u062D \u0641\u064A \u0627\u0644\u062A\u062F\u0631\u064A\u0628",
      calc: "\u0627\u0644\u062D\u0627\u0633\u0628\u0629",
      perpOnly: "\u0627\u0644\u062A\u062F\u0631\u064A\u0628 \u064A\u0633\u062A\u062E\u062F\u0645 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0639\u0642\u0648\u062F \u0627\u0644\u062F\u0627\u0626\u0645\u0629 \u2013 \u0644\u0627 \u064A\u0648\u062C\u062F \u0639\u0642\u062F \u062F\u0627\u0626\u0645 \u0644\u0647\u0630\u0627 \u0627\u0644\u0632\u0648\u062C \u0627\u0644\u0641\u0648\u0631\u064A \u0639\u0644\u0649 {ex}.",
      cats: { metals: "\u0645\u0639\u0627\u062F\u0646 \u062B\u0645\u064A\u0646\u0629", stable: "\u0639\u0645\u0644\u0627\u062A \u0645\u0633\u062A\u0642\u0631\u0629", l1: "\u0627\u0644\u0637\u0628\u0642\u0629 1", l2: "\u0627\u0644\u0637\u0628\u0642\u0629 2", meme: "\u0645\u064A\u0645", defi: "\u062A\u0645\u0648\u064A\u0644 \u0644\u0627\u0645\u0631\u0643\u0632\u064A", ai: "\u0630\u0643\u0627\u0621 \u0627\u0635\u0637\u0646\u0627\u0639\u064A", gaming: "\u0623\u0644\u0639\u0627\u0628", rwa: "\u0623\u0635\u0648\u0644 \u062D\u0642\u064A\u0642\u064A\u0629", exchange: "\u0631\u0645\u0648\u0632 \u0627\u0644\u0645\u0646\u0635\u0627\u062A", other: "\u0623\u062E\u0631\u0649", unknown: "\u0628\u062F\u0648\u0646 \u0641\u0626\u0629" }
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
      cat: "Categor\xEDa",
      allCat: "Todas las categor\xEDas",
      minVol: "Volumen 24 h m\xEDn.",
      any: "cualquiera",
      none: "No se encontr\xF3 ning\xFAn par. Baja el volumen m\xEDnimo o cambia el filtro.",
      noneFav: "A\xFAn no hay favoritos \u2013 toca \u2606 junto a un par.",
      noneRecent: "A\xFAn no has usado ning\xFAn par.",
      more: "Los {n} resultados m\xE1s negociados \u2013 escribe m\xE1s para acotar.",
      vol: "Vol. 24 h",
      star: "Favorito",
      pick: "Elegir",
      wHigh: "Riesgo alto:",
      lowVol: "poca liquidez",
      noVol: "volumen desconocido",
      spread: "spread amplio",
      new: "reci\xE9n listado",
      stale: "datos no actuales",
      status: "Pares: {n} \xB7 a {t} \xB7 fuente: listas p\xFAblicas de los exchanges",
      unavailable: "Datos no disponibles en este momento",
      exDown: "{ex}: no disponible ahora (\xFAltima lista {t})",
      exNever: "{ex}: no disponible ahora",
      live: "{ex}: actualizado en tu navegador",
      defNote: "Por defecto: solo pares con al menos 1 mill\xF3n de USD de volumen en 24 h, para que los principiantes no acaben en monedas il\xEDquidas.",
      rules: "Reglas del par",
      tick: "Paso de precio (tick)",
      step: "Paso de cantidad",
      minQty: "Cantidad m\xEDnima",
      contract: "Tama\xF1o del contrato",
      maxLev: "Apalancamiento m\xE1x.",
      listed: "Listado",
      exVol: "Volumen 24 h (exchange)",
      spreadL: "Spread",
      notPublic: "no publicado",
      coin: "Informaci\xF3n de la moneda",
      rank: "Puesto",
      mcap: "Capitalizaci\xF3n",
      cgVol: "Volumen 24 h (todos los mercados)",
      athDist: "Distancia al m\xE1ximo hist\xF3rico",
      circ: "Suministro circulante",
      ath: "M\xE1ximo hist\xF3rico",
      atl: "M\xEDnimo hist\xF3rico",
      catL: "Categor\xEDa",
      cg: "Datos de CoinGecko",
      asOf: "a",
      noCoin: "Sin informaci\xF3n de la moneda: asignaci\xF3n no segura o no disponible \u2013 mejor sin informaci\xF3n que con informaci\xF3n err\xF3nea.",
      model: "Ayuda de aprendizaje \u2013 hechos, no una recomendaci\xF3n. Sin se\xF1al.",
      source: "Fuente",
      open: "Abrir en Pr\xE1ctica",
      calc: "Calculadora",
      perpOnly: "La pr\xE1ctica usa datos de perpetuos \u2013 este par spot no tiene perpetuo en {ex}.",
      cats: { metals: "Metales preciosos", stable: "Stablecoins", l1: "Capa 1", l2: "Capa 2", meme: "Meme", defi: "DeFi", ai: "IA", gaming: "Juegos", rwa: "Activos reales", exchange: "Tokens de exchange", other: "Otros", unknown: "Sin categor\xEDa" }
    },
    ru: {
      allPairs: "\u0412\u0441\u0435 \u043F\u0430\u0440\u044B",
      close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
      coinInfo: "\u041E \u043C\u043E\u043D\u0435\u0442\u0435",
      search: "\u0418\u0441\u043A\u0430\u0442\u044C \u043F\u043E \u0432\u0441\u0435\u043C \u043F\u0430\u0440\u0430\u043C (\u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0442\u0438\u043A\u0435\u0440, \u0431\u0438\u0440\u0436\u0430)",
      all: "\u0412\u0441\u0435",
      fav: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
      recent: "\u041D\u0435\u0434\u0430\u0432\u043D\u0438\u0435",
      ex: "\u0411\u0438\u0440\u0436\u0430",
      allEx: "\u0412\u0441\u0435 \u0431\u0438\u0440\u0436\u0438",
      type: "\u0420\u044B\u043D\u043E\u043A",
      spot: "\u0421\u043F\u043E\u0442",
      perp: "\u0411\u0435\u0441\u0441\u0440\u043E\u0447\u043D\u044B\u0439",
      both: "\u0421\u043F\u043E\u0442 + \u0431\u0435\u0441\u0441\u0440\u043E\u0447\u043D\u044B\u0435",
      cat: "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F",
      allCat: "\u0412\u0441\u0435 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438",
      minVol: "\u041C\u0438\u043D. \u043E\u0431\u044A\u0451\u043C \u0437\u0430 24 \u0447",
      any: "\u043B\u044E\u0431\u043E\u0439",
      none: "\u041F\u0430\u0440\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430. \u0421\u043D\u0438\u0437\u044C\u0442\u0435 \u043C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u043E\u0431\u044A\u0451\u043C \u0438\u043B\u0438 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0435 \u0444\u0438\u043B\u044C\u0442\u0440.",
      noneFav: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u2013 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u2606 \u0440\u044F\u0434\u043E\u043C \u0441 \u043F\u0430\u0440\u043E\u0439.",
      noneRecent: "\u041F\u0430\u0440\u044B \u0435\u0449\u0451 \u043D\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043B\u0438\u0441\u044C.",
      more: "{n} \u0441\u0430\u043C\u044B\u0445 \u0442\u043E\u0440\u0433\u0443\u0435\u043C\u044B\u0445 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 \u2013 \u0443\u0442\u043E\u0447\u043D\u0438\u0442\u0435 \u0437\u0430\u043F\u0440\u043E\u0441.",
      vol: "\u041E\u0431\u044A\u0451\u043C 24 \u0447",
      star: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
      pick: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C",
      wHigh: "\u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u0440\u0438\u0441\u043A:",
      lowVol: "\u043D\u0438\u0437\u043A\u0430\u044F \u043B\u0438\u043A\u0432\u0438\u0434\u043D\u043E\u0441\u0442\u044C",
      noVol: "\u043E\u0431\u044A\u0451\u043C \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u0435\u043D",
      spread: "\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u043F\u0440\u0435\u0434",
      new: "\u043D\u0435\u0434\u0430\u0432\u043D\u043E \u0432 \u043B\u0438\u0441\u0442\u0438\u043D\u0433\u0435",
      stale: "\u0434\u0430\u043D\u043D\u044B\u0435 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0438",
      status: "\u041F\u0430\u0440: {n} \xB7 \u043D\u0430 {t} \xB7 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A: \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u0441\u043F\u0438\u0441\u043A\u0438 \u0431\u0438\u0440\u0436",
      unavailable: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B",
      exDown: "{ex}: \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 (\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0441\u043F\u0438\u0441\u043E\u043A {t})",
      exNever: "{ex}: \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430",
      live: "{ex}: \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u0432 \u0432\u0430\u0448\u0435\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435",
      defNote: "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0430\u0440\u044B \u0441 \u043E\u0431\u044A\u0451\u043C\u043E\u043C \u0437\u0430 24 \u0447 \u043D\u0435 \u043C\u0435\u043D\u0435\u0435 1 \u043C\u043B\u043D USD, \u0447\u0442\u043E\u0431\u044B \u043D\u043E\u0432\u0438\u0447\u043A\u0438 \u043D\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u043B\u0438 \u0432 \u043D\u0435\u043B\u0438\u043A\u0432\u0438\u0434\u043D\u044B\u0435 \u043C\u043E\u043D\u0435\u0442\u044B.",
      rules: "\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u043F\u0430\u0440\u044B",
      tick: "\u0428\u0430\u0433 \u0446\u0435\u043D\u044B (\u0442\u0438\u043A)",
      step: "\u0428\u0430\u0433 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u0430",
      minQty: "\u041C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u043E\u0435 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E",
      contract: "\u0420\u0430\u0437\u043C\u0435\u0440 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430",
      maxLev: "\u041C\u0430\u043A\u0441. \u043F\u043B\u0435\u0447\u043E",
      listed: "\u0412 \u043B\u0438\u0441\u0442\u0438\u043D\u0433\u0435 \u0441",
      exVol: "\u041E\u0431\u044A\u0451\u043C 24 \u0447 (\u0431\u0438\u0440\u0436\u0430)",
      spreadL: "\u0421\u043F\u0440\u0435\u0434",
      notPublic: "\u043D\u0435 \u043F\u0443\u0431\u043B\u0438\u043A\u0443\u0435\u0442\u0441\u044F",
      coin: "\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E \u043C\u043E\u043D\u0435\u0442\u0435",
      rank: "\u0420\u0430\u043D\u0433",
      mcap: "\u041A\u0430\u043F\u0438\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F",
      cgVol: "\u041E\u0431\u044A\u0451\u043C 24 \u0447 (\u0432\u0441\u0435 \u0440\u044B\u043D\u043A\u0438)",
      athDist: "\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0434\u043E \u0438\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0430",
      circ: "\u0412 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0438",
      ath: "\u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C",
      atl: "\u0418\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043C\u0438\u043D\u0438\u043C\u0443\u043C",
      catL: "\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F",
      cg: "\u0414\u0430\u043D\u043D\u044B\u0435 CoinGecko",
      asOf: "\u043D\u0430",
      noCoin: "\u041D\u0435\u0442 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438 \u043E \u043C\u043E\u043D\u0435\u0442\u0435: \u0441\u043E\u043F\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u0442\u043E\u0447\u043D\u043E \u0438\u043B\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u2013 \u043B\u0443\u0447\u0448\u0435 \u0431\u0435\u0437 \u0434\u0430\u043D\u043D\u044B\u0445, \u0447\u0435\u043C \u0441 \u043D\u0435\u0432\u0435\u0440\u043D\u044B\u043C\u0438.",
      model: "\u0423\u0447\u0435\u0431\u043D\u044B\u0439 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442 \u2013 \u0444\u0430\u043A\u0442\u044B, \u043D\u0435 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u044F. \u041D\u0435 \u0441\u0438\u0433\u043D\u0430\u043B.",
      source: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A",
      open: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0435",
      calc: "\u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440",
      perpOnly: "\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0431\u0435\u0441\u0441\u0440\u043E\u0447\u043D\u044B\u0445 \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u043E\u0432 \u2013 \u0443 \u044D\u0442\u043E\u0439 \u0441\u043F\u043E\u0442-\u043F\u0430\u0440\u044B \u043D\u0435\u0442 \u0431\u0435\u0441\u0441\u0440\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u0442\u0440\u0430\u043A\u0442\u0430 \u043D\u0430 {ex}.",
      cats: { metals: "\u0414\u0440\u0430\u0433\u043C\u0435\u0442\u0430\u043B\u043B\u044B", stable: "\u0421\u0442\u0435\u0439\u0431\u043B\u043A\u043E\u0438\u043D\u044B", l1: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 1", l2: "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 2", meme: "\u041C\u0435\u043C", defi: "DeFi", ai: "\u0418\u0418", gaming: "\u0418\u0433\u0440\u044B", rwa: "\u0420\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u0430\u043A\u0442\u0438\u0432\u044B", exchange: "\u0411\u0438\u0440\u0436\u0435\u0432\u044B\u0435 \u0442\u043E\u043A\u0435\u043D\u044B", other: "\u0414\u0440\u0443\u0433\u043E\u0435", unknown: "\u0411\u0435\u0437 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438" }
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
      perp: "Perp\xE9tuo",
      both: "Spot + Perp\xE9tuo",
      cat: "Categoria",
      allCat: "Todas as categorias",
      minVol: "Volume 24 h m\xEDn.",
      any: "qualquer",
      none: "Nenhum par encontrado. Reduza o volume m\xEDnimo ou mude o filtro.",
      noneFav: "Ainda sem favoritos \u2013 toque em \u2606 ao lado de um par.",
      noneRecent: "Nenhum par usado ainda.",
      more: "Os {n} resultados mais negociados \u2013 digite mais para refinar.",
      vol: "Vol. 24 h",
      star: "Favorito",
      pick: "Escolher",
      wHigh: "Risco alto:",
      lowVol: "baixa liquidez",
      noVol: "volume desconhecido",
      spread: "spread alto",
      new: "listado recentemente",
      stale: "dados desatualizados",
      status: "Pares: {n} \xB7 em {t} \xB7 fonte: listas p\xFAblicas das corretoras",
      unavailable: "Dados indispon\xEDveis no momento",
      exDown: "{ex}: indispon\xEDvel agora (\xFAltima lista {t})",
      exNever: "{ex}: indispon\xEDvel agora",
      live: "{ex}: atualizado no seu navegador",
      defNote: "Padr\xE3o: s\xF3 pares com pelo menos 1 milh\xE3o de USD de volume em 24 h, para que iniciantes n\xE3o caiam em moedas sem liquidez.",
      rules: "Regras do par",
      tick: "Passo de pre\xE7o (tick)",
      step: "Passo de quantidade",
      minQty: "Quantidade m\xEDnima",
      contract: "Tamanho do contrato",
      maxLev: "Alavancagem m\xE1x.",
      listed: "Listado",
      exVol: "Volume 24 h (corretora)",
      spreadL: "Spread",
      notPublic: "n\xE3o publicado",
      coin: "Informa\xE7\xF5es da moeda",
      rank: "Posi\xE7\xE3o",
      mcap: "Capitaliza\xE7\xE3o",
      cgVol: "Volume 24 h (todos os mercados)",
      athDist: "Dist\xE2ncia da m\xE1xima hist\xF3rica",
      circ: "Oferta circulante",
      ath: "M\xE1xima hist\xF3rica",
      atl: "M\xEDnima hist\xF3rica",
      catL: "Categoria",
      cg: "Dados da CoinGecko",
      asOf: "em",
      noCoin: "Sem informa\xE7\xF5es da moeda: associa\xE7\xE3o incerta ou indispon\xEDvel \u2013 melhor nenhuma informa\xE7\xE3o do que informa\xE7\xE3o errada.",
      model: "Ferramenta de estudo \u2013 fatos, n\xE3o uma recomenda\xE7\xE3o. Sem sinal.",
      source: "Fonte",
      open: "Abrir no Treino",
      calc: "Calculadora",
      perpOnly: "O treino usa dados de perp\xE9tuos \u2013 este par spot n\xE3o tem perp\xE9tuo na {ex}.",
      cats: { metals: "Metais preciosos", stable: "Stablecoins", l1: "Camada 1", l2: "Camada 2", meme: "Meme", defi: "DeFi", ai: "IA", gaming: "Games", rwa: "Ativos reais", exchange: "Tokens de corretora", other: "Outros", unknown: "Sem categoria" }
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
    if (n == null || !isFinite(n)) return "\u2013";
    try {
      return new Intl.NumberFormat(loc(lang), { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2 }).format(n);
    } catch (e) {
      return "$" + Math.round(n);
    }
  }
  function compact(n, lang) {
    if (n == null || !isFinite(n)) return "\u2013";
    try {
      return new Intl.NumberFormat(loc(lang), { notation: "compact", maximumFractionDigits: 2 }).format(n);
    } catch (e) {
      return String(n);
    }
  }
  function price(n, lang) {
    if (n == null || !isFinite(n)) return "\u2013";
    var d = n >= 100 ? 2 : n >= 1 ? 4 : 8;
    try {
      return new Intl.NumberFormat(loc(lang), { style: "currency", currency: "USD", maximumSignificantDigits: n >= 1 ? void 0 : 6, maximumFractionDigits: d }).format(n);
    } catch (e) {
      return String(n);
    }
  }
  function date(ms, lang) {
    if (!ms) return "\u2013";
    try {
      return new Date(ms).toLocaleDateString(loc(lang), { year: "numeric", month: "short", day: "numeric" });
    } catch (e) {
      return new Date(ms).toISOString().slice(0, 10);
    }
  }
  function dateTime(iso, lang) {
    var t = Date.parse(iso);
    if (!t) return "\u2013";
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
      return '<option value="' + v + '"' + (v === st.minVol ? " selected" : "") + ">" + (v ? "\u2265 " + money(v, lang) : esc(t.any)) + "</option>";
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
        return '<div class="lwsym-row' + (w.length ? " warn" : "") + '" data-key="' + esc(p.key) + '"><button type="button" class="lwsym-star" aria-pressed="' + fav + '" aria-label="' + esc(t.star + ": " + pairLabel(p) + " " + p.exName) + '">' + (fav ? "\u2605" : "\u2606") + '</button><button type="button" class="lwsym-pick" role="option" aria-label="' + esc(t.pick + ": " + pairLabel(p) + " " + p.exName + " " + t[p.type]) + '"><span class="lwsym-pair"><b dir="ltr">' + esc(pairLabel(p)) + "</b>" + (p.name ? " <small>" + esc(p.name) + "</small>" : "") + '</span><span class="lwsym-tags"><span class="lwsym-ex">' + esc(p.exName) + '</span><span class="lwsym-type ' + p.type + '">' + esc(t[p.type]) + '</span><span class="lwsym-vol">' + esc(t.vol) + " " + esc(money(p.vol, lang)) + "</span></span>" + (w.length ? '<span class="lwsym-warn" role="note">\u26A0 ' + esc(warnText(w, t)) + "</span>" : "") + "</button></div>";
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
            lines.push(n ? fill(t.exDown, { ex: name, t: dateTime(s[type ? "at_perp" : "at_spot"] || s.at, lang) }) : fill(t.exNever, { ex: name }));
          }
        });
      });
      status.textContent = lines.join(" \xB7 ");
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
    if (v == null) return "\u2013";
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
    var h = '<div class="lwcoin-head">' + (img(c) ? '<img src="' + esc(img(c)) + '" alt="" width="32" height="32" loading="lazy" referrerpolicy="no-referrer">' : "") + '<h3 dir="ltr">' + esc(pairLabel(p)) + "</h3><span>" + esc(p.exName) + " \xB7 " + esc(t[p.type]) + (c ? " \xB7 " + esc(c.name) : p.name ? " \xB7 " + esc(p.name) : "") + "</span></div>";
    if (w.length) h += '<p class="lwsym-warn lwcoin-warn" role="note">\u26A0 ' + esc(warnText(w, t)) + "</p>";
    if (store.coins) {
      if (c) {
        var ad = athDist(c);
        h += '<section class="lwcoin-cg"><h4>' + esc(t.coin) + "</h4>" + dl([
          [t.rank, c.rank ? "#" + esc(c.rank) : "\u2013"],
          [t.mcap, esc(money(c.mcap, lang))],
          [t.cgVol, esc(money(c.vol, lang))],
          [t.athDist, '<span class="' + (ad != null && ad < 0 ? "neg" : "") + '">' + esc(pct(ad, lang)) + "</span>"],
          [t.circ, esc(compact(c.circ, lang)) + " " + esc(c.sym)],
          [t.ath, esc(price(c.ath, lang)) + " (" + esc(date(Date.parse(c.athDate), lang)) + ")"],
          [t.atl, esc(price(c.atl, lang)) + " (" + esc(date(Date.parse(c.atlDate), lang)) + ")"],
          [t.catL, esc(t.cats[c.cat || "unknown"] || t.cats.unknown)]
        ]) + '<p class="lwcoin-src">' + cgLink(c, t) + " \xB7 " + esc(t.asOf) + " " + esc(dateTime(c.at || store.coins.generatedAt, lang)) + "</p></section>";
      } else h += '<p class="lwcoin-none">' + esc(t.noCoin) + " " + cgLink(null, t) + "</p>";
    }
    var np = "<i>" + esc(t.notPublic) + "</i>";
    h += '<section class="lwcoin-rules"><h4>' + esc(t.rules) + "</h4>" + dl([
      [t.tick, esc(p.tick)],
      [t.step, esc(p.step) + " " + esc(p.base)],
      [t.minQty, esc(p.minQty) + " " + esc(p.base)],
      [t.contract, p.type === "perp" ? esc(p.contract) + " " + esc(p.base) : "\u2013"],
      [t.maxLev, p.maxLev ? esc(p.maxLev) + "\xD7" : p.type === "perp" ? np : "\u2013"],
      [t.exVol, esc(money(p.vol, lang))],
      [t.spreadL, p.spread != null ? esc(pct(p.spread, lang).replace("+", "")) : np],
      [t.listed, p.listed ? esc(date(p.listed, lang)) : np]
    ]) + '<p class="lwcoin-src">' + esc(t.source) + ": " + esc(p.exName) + " (" + esc(p.sym) + ") \xB7 " + esc(t.asOf) + " " + esc(dateTime(at, lang)) + "</p></section>";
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
      el.innerHTML = (img(c) ? '<img src="' + esc(img(c)) + '" alt="" width="18" height="18" loading="lazy" referrerpolicy="no-referrer">' : "") + "<b>" + esc(c.name) + "</b>" + (c.rank ? "<span>" + esc(t.rank) + " #" + esc(c.rank) + "</span>" : "") + "<span>" + esc(t.mcap) + " " + esc(money(c.mcap, lang)) + "</span><span>" + esc(t.vol) + " " + esc(money(c.vol, lang)) + "</span><span>" + esc(t.athDist) + " " + esc(pct(ad, lang)) + "</span><small>" + cgLink(c, t) + " \xB7 " + esc(date(Date.parse(c.at || store.coins.generatedAt), lang)) + "</small>";
      el.hidden = false;
      return c;
    }, function() {
      el.hidden = true;
      return null;
    });
  }
  var TIP = {
    en: ["Which coins are liquid enough?", "The pair search shows 24h volume, spread and warnings for newly listed coins on all exchanges. Default: only pairs with at least 1 million USD 24h volume.", "Search all pairs"],
    de: ["Welche Coins sind liquide genug?", "Die Paar-Suche zeigt 24h-Volumen, Spread und Warnungen f\xFCr neu gelistete Coins auf allen B\xF6rsen. Standard: nur Paare ab 1 Mio. USD 24h-Volumen.", "Alle Paare durchsuchen"],
    tr: ["Hangi coinler yeterince likit?", "Parite arama, t\xFCm borsalarda 24s hacmi, spread'i ve yeni listelenen coinler i\xE7in uyar\u0131lar\u0131 g\xF6sterir. Varsay\u0131lan: yaln\u0131zca 24s hacmi en az 1 milyon USD olan pariteler.", "T\xFCm paritelerde ara"],
    ar: ["\u0623\u064A \u0627\u0644\u0639\u0645\u0644\u0627\u062A \u0633\u064A\u0648\u0644\u062A\u0647\u0627 \u0643\u0627\u0641\u064A\u0629\u061F", "\u064A\u0639\u0631\u0636 \u0627\u0644\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u0623\u0632\u0648\u0627\u062C \u062D\u062C\u0645 24 \u0633\u0627\u0639\u0629 \u0648\u0627\u0644\u0641\u0627\u0631\u0642 \u0627\u0644\u0633\u0639\u0631\u064A \u0648\u062A\u062D\u0630\u064A\u0631\u0627\u062A \u0644\u0644\u0639\u0645\u0644\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u062C\u0629 \u062D\u062F\u064A\u062B\u064B\u0627 \u0639\u0644\u0649 \u0643\u0644 \u0627\u0644\u0645\u0646\u0635\u0627\u062A. \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A: \u0641\u0642\u0637 \u0627\u0644\u0623\u0632\u0648\u0627\u062C \u0627\u0644\u062A\u064A \u064A\u0628\u0644\u063A \u062D\u062C\u0645\u0647\u0627 24 \u0633\u0627\u0639\u0629 \u0645\u0644\u064A\u0648\u0646 \u062F\u0648\u0644\u0627\u0631 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.", "\u0627\u0628\u062D\u062B \u0641\u064A \u0643\u0644 \u0627\u0644\u0623\u0632\u0648\u0627\u062C"],
    es: ["\xBFQu\xE9 monedas tienen suficiente liquidez?", "La b\xFAsqueda de pares muestra el volumen de 24 h, el spread y avisos para monedas reci\xE9n listadas en todos los exchanges. Por defecto: solo pares con al menos 1 mill\xF3n de USD de volumen en 24 h.", "Buscar en todos los pares"],
    ru: ["\u041A\u0430\u043A\u0438\u0435 \u043C\u043E\u043D\u0435\u0442\u044B \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043B\u0438\u043A\u0432\u0438\u0434\u043D\u044B?", "\u041F\u043E\u0438\u0441\u043A \u043F\u0430\u0440 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043E\u0431\u044A\u0451\u043C \u0437\u0430 24 \u0447, \u0441\u043F\u0440\u0435\u0434 \u0438 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u043E \u043D\u0435\u0434\u0430\u0432\u043D\u043E \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0445 \u043C\u043E\u043D\u0435\u0442\u0430\u0445 \u043D\u0430 \u0432\u0441\u0435\u0445 \u0431\u0438\u0440\u0436\u0430\u0445. \u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0430\u0440\u044B \u0441 \u043E\u0431\u044A\u0451\u043C\u043E\u043C \u043D\u0435 \u043C\u0435\u043D\u0435\u0435 1 \u043C\u043B\u043D USD \u0437\u0430 24 \u0447.", "\u0418\u0441\u043A\u0430\u0442\u044C \u043F\u043E \u0432\u0441\u0435\u043C \u043F\u0430\u0440\u0430\u043C"],
    pt: ["Quais moedas t\xEAm liquidez suficiente?", "A busca de pares mostra volume de 24 h, spread e avisos para moedas listadas recentemente em todas as corretoras. Padr\xE3o: s\xF3 pares com pelo menos 1 milh\xE3o de USD de volume em 24 h.", "Pesquisar todos os pares"]
  };
  function learnTip(el, lang) {
    var x = TIP[lang] || TIP.en;
    el.innerHTML = '<h2 class="potw-title">' + esc(x[0]) + "</h2><p>" + esc(x[1]) + '</p><p><a class="lw-btn lw-btn-secondary lw-btn-sm" href="../markets/#pairs">' + esc(x[2]) + " \u2192</a></p>";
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
