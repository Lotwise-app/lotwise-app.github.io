/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var X = {
    en: {
      oStop: "Stop",
      stopPrice: "Stop price",
      limitPrice: "Limit price",
      placeStop: "Place stop {side}",
      stopPlaced: "Stop entry placed at {price}. It opens at market when the price reaches it.",
      rejected: "Stop entry rejected: at the fill price {price} the account could not pay margin + fee.",
      trail: "Trailing stop",
      trailOff: "off",
      trailPct: "distance in %",
      trailPrice: "distance in price",
      trailDist: "Distance",
      trailSet: "Set trailing stop",
      trailOn: "Trailing stop: {d} \u2013 stop now {sl}",
      trailMoved: "Trailing stop moved to {sl}",
      trailHint: "The stop follows the best price and only moves towards the price. The candle that makes a new best price still counts with the old stop.",
      ocoNote: "Stop-loss + take-profit work as OCO: when one fills, the other is cancelled.",
      partClose: "Close part",
      partFree: "Other %",
      partBtn: "Close {p} %",
      partDone: "Closed {q} at {price}.",
      exits: "Exits",
      avgExit: "Average exit",
      exitsN: "{n} exits",
      rPARTIAL: "Part",
      err: {
        STOP_LONG: "A Long stop entry must lie above the current price.",
        STOP_SHORT: "A Short stop entry must lie below the current price.",
        TRAIL: "Trailing stop: enter a distance above 0 (in % below 100).",
        PART: "Choose a part between 0 and the whole position (the whole position = normal close)."
      }
    },
    de: {
      oStop: "Stop",
      stopPrice: "Stop-Preis",
      limitPrice: "Limit-Preis",
      placeStop: "Stop {side} platzieren",
      stopPlaced: "Stop-Einstieg bei {price} platziert. Er er\xF6ffnet zum Marktpreis, sobald der Preis ihn erreicht.",
      rejected: "Stop-Einstieg abgelehnt: Zum Ausf\xFChrungspreis {price} reichte das Konto nicht f\xFCr Margin + Geb\xFChr.",
      trail: "Trailing-Stop",
      trailOff: "aus",
      trailPct: "Abstand in %",
      trailPrice: "Abstand als Preis",
      trailDist: "Abstand",
      trailSet: "Trailing-Stop setzen",
      trailOn: "Trailing-Stop: {d} \u2013 Stop jetzt {sl}",
      trailMoved: "Trailing-Stop nachgezogen auf {sl}",
      trailHint: "Der Stop folgt dem besten Kurs und bewegt sich nur in Richtung Preis. Die Kerze mit dem neuen besten Kurs z\xE4hlt noch mit dem alten Stop.",
      ocoNote: "Stop-Loss + Take-Profit wirken als OCO: Wird einer ausgef\xFChrt, verf\xE4llt der andere.",
      partClose: "Teil schlie\xDFen",
      partFree: "Anderer %",
      partBtn: "{p} % schlie\xDFen",
      partDone: "{q} zu {price} geschlossen.",
      exits: "Ausstiege",
      avgExit: "\xD8 Ausstieg",
      exitsN: "{n} Ausstiege",
      rPARTIAL: "Teil",
      err: {
        STOP_LONG: "Ein Long-Stop-Einstieg muss \xFCber dem aktuellen Preis liegen.",
        STOP_SHORT: "Ein Short-Stop-Einstieg muss unter dem aktuellen Preis liegen.",
        TRAIL: "Trailing-Stop: Abstand gr\xF6\xDFer 0 eingeben (in % unter 100).",
        PART: "W\xE4hle einen Teil zwischen 0 und der ganzen Position (ganze Position = normal schlie\xDFen)."
      }
    },
    tr: {
      oStop: "Stop",
      stopPrice: "Stop fiyat\u0131",
      limitPrice: "Limit fiyat\u0131",
      placeStop: "Stop {side} ver",
      stopPlaced: "Stop giri\u015Fi {price} seviyesine verildi. Fiyat bu seviyeye ula\u015F\u0131nca piyasa fiyat\u0131ndan a\xE7\u0131l\u0131r.",
      rejected: "Stop giri\u015Fi reddedildi: {price} ger\xE7ekle\u015Fme fiyat\u0131nda hesap teminat + \xFCcreti kar\u015F\u0131layamad\u0131.",
      trail: "\u0130z s\xFCren stop",
      trailOff: "kapal\u0131",
      trailPct: "% olarak mesafe",
      trailPrice: "fiyat olarak mesafe",
      trailDist: "Mesafe",
      trailSet: "\u0130z s\xFCren stop ayarla",
      trailOn: "\u0130z s\xFCren stop: {d} \u2013 stop \u015Fimdi {sl}",
      trailMoved: "\u0130z s\xFCren stop {sl} seviyesine ta\u015F\u0131nd\u0131",
      trailHint: "Stop en iyi fiyat\u0131 izler ve yaln\u0131zca fiyata do\u011Fru hareket eder. Yeni en iyi fiyat\u0131 yapan mum h\xE2l\xE2 eski stop ile de\u011Ferlendirilir.",
      ocoNote: "Zarar durdur + k\xE2r al OCO olarak \xE7al\u0131\u015F\u0131r: biri ger\xE7ekle\u015Fince di\u011Feri iptal olur.",
      partClose: "K\u0131smen kapat",
      partFree: "Ba\u015Fka %",
      partBtn: "%{p} kapat",
      partDone: "{q}, {price} fiyat\u0131ndan kapat\u0131ld\u0131.",
      exits: "\xC7\u0131k\u0131\u015Flar",
      avgExit: "Ort. \xE7\u0131k\u0131\u015F",
      exitsN: "{n} \xE7\u0131k\u0131\u015F",
      rPARTIAL: "K\u0131smi",
      err: {
        STOP_LONG: "Long stop giri\u015Fi g\xFCncel fiyat\u0131n \xFCzerinde olmal\u0131.",
        STOP_SHORT: "Short stop giri\u015Fi g\xFCncel fiyat\u0131n alt\u0131nda olmal\u0131.",
        TRAIL: "\u0130z s\xFCren stop: 0'dan b\xFCy\xFCk bir mesafe gir (% ise 100'\xFCn alt\u0131nda).",
        PART: "0 ile pozisyonun tamam\u0131 aras\u0131nda bir k\u0131s\u0131m se\xE7 (tamam\u0131 = normal kapatma)."
      }
    },
    ar: {
      oStop: "\u0625\u064A\u0642\u0627\u0641",
      stopPrice: "\u0633\u0639\u0631 \u0627\u0644\u0625\u064A\u0642\u0627\u0641",
      limitPrice: "\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0645\u062D\u062F\u062F",
      placeStop: "\u0648\u0636\u0639 \u0623\u0645\u0631 \u0625\u064A\u0642\u0627\u0641 {side}",
      stopPlaced: "\u062A\u0645 \u0648\u0636\u0639 \u062F\u062E\u0648\u0644 \u0628\u0623\u0645\u0631 \u0625\u064A\u0642\u0627\u0641 \u0639\u0646\u062F {price}. \u064A\u064F\u0641\u062A\u062D \u0628\u0633\u0639\u0631 \u0627\u0644\u0633\u0648\u0642 \u0639\u0646\u062F\u0645\u0627 \u064A\u0635\u0644 \u0627\u0644\u0633\u0639\u0631 \u0625\u0644\u064A\u0647.",
      rejected: "\u0631\u064F\u0641\u0636 \u062F\u062E\u0648\u0644 \u0627\u0644\u0625\u064A\u0642\u0627\u0641: \u0639\u0646\u062F \u0633\u0639\u0631 \u0627\u0644\u062A\u0646\u0641\u064A\u0630 {price} \u0644\u0645 \u064A\u0643\u0641\u0650 \u0627\u0644\u062D\u0633\u0627\u0628 \u0644\u0644\u0647\u0627\u0645\u0634 + \u0627\u0644\u0631\u0633\u0648\u0645.",
      trail: "\u0648\u0642\u0641 \u0645\u062A\u062D\u0631\u0643",
      trailOff: "\u0625\u064A\u0642\u0627\u0641",
      trailPct: "\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0628\u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0626\u0648\u064A\u0629",
      trailPrice: "\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0643\u0633\u0639\u0631",
      trailDist: "\u0627\u0644\u0645\u0633\u0627\u0641\u0629",
      trailSet: "\u0636\u0628\u0637 \u0627\u0644\u0648\u0642\u0641 \u0627\u0644\u0645\u062A\u062D\u0631\u0643",
      trailOn: "\u0648\u0642\u0641 \u0645\u062A\u062D\u0631\u0643: {d} \u2013 \u0627\u0644\u0648\u0642\u0641 \u0627\u0644\u0622\u0646 {sl}",
      trailMoved: "\u062A\u0645 \u062A\u062D\u0631\u064A\u0643 \u0627\u0644\u0648\u0642\u0641 \u0627\u0644\u0645\u062A\u062D\u0631\u0643 \u0625\u0644\u0649 {sl}",
      trailHint: "\u064A\u062A\u0628\u0639 \u0627\u0644\u0648\u0642\u0641 \u0623\u0641\u0636\u0644 \u0633\u0639\u0631 \u0648\u064A\u062A\u062D\u0631\u0643 \u0641\u0642\u0637 \u0628\u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0633\u0639\u0631. \u0627\u0644\u0634\u0645\u0639\u0629 \u0627\u0644\u062A\u064A \u062A\u0635\u0646\u0639 \u0623\u0641\u0636\u0644 \u0633\u0639\u0631 \u062C\u062F\u064A\u062F \u062A\u064F\u062D\u0633\u0628 \u0628\u0639\u062F\u064F \u0628\u0627\u0644\u0648\u0642\u0641 \u0627\u0644\u0642\u062F\u064A\u0645.",
      ocoNote: "\u0648\u0642\u0641 \u0627\u0644\u062E\u0633\u0627\u0631\u0629 + \u062C\u0646\u064A \u0627\u0644\u0631\u0628\u062D \u064A\u0639\u0645\u0644\u0627\u0646 \u0643\u0623\u0645\u0631 OCO: \u0639\u0646\u062F \u062A\u0646\u0641\u064A\u0630 \u0623\u062D\u062F\u0647\u0645\u0627 \u064A\u064F\u0644\u063A\u0649 \u0627\u0644\u0622\u062E\u0631.",
      partClose: "\u0625\u063A\u0644\u0627\u0642 \u062C\u0632\u0621",
      partFree: "\u0646\u0633\u0628\u0629 \u0623\u062E\u0631\u0649 %",
      partBtn: "\u0625\u063A\u0644\u0627\u0642 {p} %",
      partDone: "\u0623\u064F\u063A\u0644\u0642 {q} \u0639\u0646\u062F {price}.",
      exits: "\u0627\u0644\u062E\u0631\u0648\u062C\u0627\u062A",
      avgExit: "\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062E\u0631\u0648\u062C",
      exitsN: "{n} \u062E\u0631\u0648\u062C",
      rPARTIAL: "\u062C\u0632\u0626\u064A",
      err: {
        STOP_LONG: "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u062F\u062E\u0648\u0644 \u0627\u0644\u0625\u064A\u0642\u0627\u0641 \u0644\u0644\u0634\u0631\u0627\u0621 \u0641\u0648\u0642 \u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u062D\u0627\u0644\u064A.",
        STOP_SHORT: "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u062F\u062E\u0648\u0644 \u0627\u0644\u0625\u064A\u0642\u0627\u0641 \u0644\u0644\u0628\u064A\u0639 \u062A\u062D\u062A \u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u062D\u0627\u0644\u064A.",
        TRAIL: "\u0627\u0644\u0648\u0642\u0641 \u0627\u0644\u0645\u062A\u062D\u0631\u0643: \u0623\u062F\u062E\u0644 \u0645\u0633\u0627\u0641\u0629 \u0623\u0643\u0628\u0631 \u0645\u0646 0 (\u0648\u0628\u0627\u0644\u0646\u0633\u0628\u0629 \u0623\u0642\u0644 \u0645\u0646 100).",
        PART: "\u0627\u062E\u062A\u0631 \u062C\u0632\u0621\u064B\u0627 \u0628\u064A\u0646 0 \u0648\u0627\u0644\u0645\u0631\u0643\u0632 \u0643\u0627\u0645\u0644\u064B\u0627 (\u0627\u0644\u0645\u0631\u0643\u0632 \u0643\u0627\u0645\u0644\u064B\u0627 = \u0625\u063A\u0644\u0627\u0642 \u0639\u0627\u062F\u064A)."
      }
    },
    es: {
      oStop: "Stop",
      stopPrice: "Precio stop",
      limitPrice: "Precio l\xEDmite",
      placeStop: "Colocar stop {side}",
      stopPlaced: "Entrada stop colocada en {price}. Abre a mercado cuando el precio la alcanza.",
      rejected: "Entrada stop rechazada: al precio de ejecuci\xF3n {price} la cuenta no cubr\xEDa margen + comisi\xF3n.",
      trail: "Stop din\xE1mico",
      trailOff: "no",
      trailPct: "distancia en %",
      trailPrice: "distancia en precio",
      trailDist: "Distancia",
      trailSet: "Fijar stop din\xE1mico",
      trailOn: "Stop din\xE1mico: {d} \u2013 stop ahora {sl}",
      trailMoved: "Stop din\xE1mico movido a {sl}",
      trailHint: "El stop sigue al mejor precio y solo se mueve hacia el precio. La vela que marca el nuevo mejor precio a\xFAn cuenta con el stop anterior.",
      ocoNote: "Stop-loss + take-profit funcionan como OCO: al ejecutarse uno, el otro se cancela.",
      partClose: "Cerrar parte",
      partFree: "Otro %",
      partBtn: "Cerrar {p} %",
      partDone: "Cerrado {q} a {price}.",
      exits: "Salidas",
      avgExit: "Salida media",
      exitsN: "{n} salidas",
      rPARTIAL: "Parcial",
      err: {
        STOP_LONG: "Una entrada stop Long debe estar por encima del precio actual.",
        STOP_SHORT: "Una entrada stop Short debe estar por debajo del precio actual.",
        TRAIL: "Stop din\xE1mico: introduce una distancia mayor que 0 (en % menor que 100).",
        PART: "Elige una parte entre 0 y la posici\xF3n entera (la posici\xF3n entera = cierre normal)."
      }
    },
    ru: {
      oStop: "\u0421\u0442\u043E\u043F",
      stopPrice: "\u0421\u0442\u043E\u043F-\u0446\u0435\u043D\u0430",
      limitPrice: "\u041B\u0438\u043C\u0438\u0442\u043D\u0430\u044F \u0446\u0435\u043D\u0430",
      placeStop: "\u0412\u044B\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0442\u043E\u043F {side}",
      stopPlaced: "\u0421\u0442\u043E\u043F-\u0432\u0445\u043E\u0434 \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u0435\u043D \u043D\u0430 {price}. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E \u0440\u044B\u043D\u043A\u0443, \u043A\u043E\u0433\u0434\u0430 \u0446\u0435\u043D\u0430 \u0435\u0433\u043E \u0434\u043E\u0441\u0442\u0438\u0433\u0430\u0435\u0442.",
      rejected: "\u0421\u0442\u043E\u043F-\u0432\u0445\u043E\u0434 \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D: \u043F\u043E \u0446\u0435\u043D\u0435 \u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F {price} \u043D\u0430 \u0441\u0447\u0451\u0442\u0435 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E \u043D\u0430 \u043C\u0430\u0440\u0436\u0443 \u0438 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u044E.",
      trail: "\u0422\u0440\u0435\u0439\u043B\u0438\u043D\u0433-\u0441\u0442\u043E\u043F",
      trailOff: "\u0432\u044B\u043A\u043B.",
      trailPct: "\u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0432 %",
      trailPrice: "\u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0432 \u0446\u0435\u043D\u0435",
      trailDist: "\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435",
      trailSet: "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0442\u0440\u0435\u0439\u043B\u0438\u043D\u0433-\u0441\u0442\u043E\u043F",
      trailOn: "\u0422\u0440\u0435\u0439\u043B\u0438\u043D\u0433-\u0441\u0442\u043E\u043F: {d} \u2013 \u0441\u0442\u043E\u043F \u0441\u0435\u0439\u0447\u0430\u0441 {sl}",
      trailMoved: "\u0422\u0440\u0435\u0439\u043B\u0438\u043D\u0433-\u0441\u0442\u043E\u043F \u043F\u0435\u0440\u0435\u0434\u0432\u0438\u043D\u0443\u0442 \u043D\u0430 {sl}",
      trailHint: "\u0421\u0442\u043E\u043F \u0441\u043B\u0435\u0434\u0443\u0435\u0442 \u0437\u0430 \u043B\u0443\u0447\u0448\u0435\u0439 \u0446\u0435\u043D\u043E\u0439 \u0438 \u0434\u0432\u0438\u0433\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0446\u0435\u043D\u044B. \u0421\u0432\u0435\u0447\u0430, \u0434\u0430\u0432\u0448\u0430\u044F \u043D\u043E\u0432\u0443\u044E \u043B\u0443\u0447\u0448\u0443\u044E \u0446\u0435\u043D\u0443, \u0435\u0449\u0451 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0441\u043E \u0441\u0442\u0430\u0440\u044B\u043C \u0441\u0442\u043E\u043F\u043E\u043C.",
      ocoNote: "\u0421\u0442\u043E\u043F-\u043B\u043E\u0441\u0441 + \u0442\u0435\u0439\u043A-\u043F\u0440\u043E\u0444\u0438\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043A\u0430\u043A OCO: \u043A\u043E\u0433\u0434\u0430 \u0438\u0441\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u043E\u0434\u0438\u043D, \u0434\u0440\u0443\u0433\u043E\u0439 \u043E\u0442\u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F.",
      partClose: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0447\u0430\u0441\u0442\u044C",
      partFree: "\u0414\u0440\u0443\u0433\u043E\u0439 %",
      partBtn: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C {p} %",
      partDone: "\u0417\u0430\u043A\u0440\u044B\u0442\u043E {q} \u043F\u043E {price}.",
      exits: "\u0412\u044B\u0445\u043E\u0434\u044B",
      avgExit: "\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u0432\u044B\u0445\u043E\u0434",
      exitsN: "\u0432\u044B\u0445\u043E\u0434\u043E\u0432: {n}",
      rPARTIAL: "\u0427\u0430\u0441\u0442\u044C",
      err: {
        STOP_LONG: "\u0421\u0442\u043E\u043F-\u0432\u0445\u043E\u0434 Long \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0432\u044B\u0448\u0435 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0446\u0435\u043D\u044B.",
        STOP_SHORT: "\u0421\u0442\u043E\u043F-\u0432\u0445\u043E\u0434 Short \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043D\u0438\u0436\u0435 \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0446\u0435\u043D\u044B.",
        TRAIL: "\u0422\u0440\u0435\u0439\u043B\u0438\u043D\u0433-\u0441\u0442\u043E\u043F: \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 0 (\u0432 % \u043C\u0435\u043D\u044C\u0448\u0435 100).",
        PART: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0447\u0430\u0441\u0442\u044C \u043E\u0442 0 \u0434\u043E \u0432\u0441\u0435\u0439 \u043F\u043E\u0437\u0438\u0446\u0438\u0438 (\u0432\u0441\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F = \u043E\u0431\u044B\u0447\u043D\u043E\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435)."
      }
    },
    pt: {
      oStop: "Stop",
      stopPrice: "Pre\xE7o stop",
      limitPrice: "Pre\xE7o limite",
      placeStop: "Colocar stop {side}",
      stopPlaced: "Entrada stop colocada em {price}. Abre a mercado quando o pre\xE7o a alcan\xE7a.",
      rejected: "Entrada stop recusada: no pre\xE7o de execu\xE7\xE3o {price} a conta n\xE3o cobria margem + taxa.",
      trail: "Stop m\xF3vel",
      trailOff: "desligado",
      trailPct: "dist\xE2ncia em %",
      trailPrice: "dist\xE2ncia em pre\xE7o",
      trailDist: "Dist\xE2ncia",
      trailSet: "Definir stop m\xF3vel",
      trailOn: "Stop m\xF3vel: {d} \u2013 stop agora {sl}",
      trailMoved: "Stop m\xF3vel movido para {sl}",
      trailHint: "O stop segue o melhor pre\xE7o e s\xF3 se move na dire\xE7\xE3o do pre\xE7o. O candle que faz o novo melhor pre\xE7o ainda conta com o stop antigo.",
      ocoNote: "Stop-loss + take-profit funcionam como OCO: quando um \xE9 executado, o outro \xE9 cancelado.",
      partClose: "Fechar parte",
      partFree: "Outro %",
      partBtn: "Fechar {p} %",
      partDone: "Fechado {q} a {price}.",
      exits: "Sa\xEDdas",
      avgExit: "Sa\xEDda m\xE9dia",
      exitsN: "{n} sa\xEDdas",
      rPARTIAL: "Parcial",
      err: {
        STOP_LONG: "Uma entrada stop Long deve ficar acima do pre\xE7o atual.",
        STOP_SHORT: "Uma entrada stop Short deve ficar abaixo do pre\xE7o atual.",
        TRAIL: "Stop m\xF3vel: informe uma dist\xE2ncia maior que 0 (em % menor que 100).",
        PART: "Escolha uma parte entre 0 e a posi\xE7\xE3o inteira (posi\xE7\xE3o inteira = fechamento normal)."
      }
    }
  };
  function merge(T) {
    Object.keys(X).forEach(function(l) {
      if (!T[l]) return;
      var x = X[l];
      Object.keys(x).forEach(function(k) {
        if (k === "err") {
          T[l].err = T[l].err || {};
          Object.keys(x.err).forEach(function(c) {
            if (T[l].err[c] === void 0) T[l].err[c] = x.err[c];
          });
        } else if (T[l][k] === void 0) T[l][k] = x[k];
      });
    });
    return T;
  }
  var api = { TEXT: X, merge };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseOrdersI18n = api;
})(typeof window !== "undefined" ? window : this);
