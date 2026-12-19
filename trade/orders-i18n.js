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
      trailOn: "Trailing stop: {d} – stop now {sl}",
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
      stopPlaced: "Stop-Einstieg bei {price} platziert. Er eröffnet zum Marktpreis, sobald der Preis ihn erreicht.",
      rejected: "Stop-Einstieg abgelehnt: Zum Ausführungspreis {price} reichte das Konto nicht für Margin + Gebühr.",
      trail: "Trailing-Stop",
      trailOff: "aus",
      trailPct: "Abstand in %",
      trailPrice: "Abstand als Preis",
      trailDist: "Abstand",
      trailSet: "Trailing-Stop setzen",
      trailOn: "Trailing-Stop: {d} – Stop jetzt {sl}",
      trailMoved: "Trailing-Stop nachgezogen auf {sl}",
      trailHint: "Der Stop folgt dem besten Kurs und bewegt sich nur in Richtung Preis. Die Kerze mit dem neuen besten Kurs zählt noch mit dem alten Stop.",
      ocoNote: "Stop-Loss + Take-Profit wirken als OCO: Wird einer ausgeführt, verfällt der andere.",
      partClose: "Teil schließen",
      partFree: "Anderer %",
      partBtn: "{p} % schließen",
      partDone: "{q} zu {price} geschlossen.",
      exits: "Ausstiege",
      avgExit: "Ø Ausstieg",
      exitsN: "{n} Ausstiege",
      rPARTIAL: "Teil",
      err: {
        STOP_LONG: "Ein Long-Stop-Einstieg muss über dem aktuellen Preis liegen.",
        STOP_SHORT: "Ein Short-Stop-Einstieg muss unter dem aktuellen Preis liegen.",
        TRAIL: "Trailing-Stop: Abstand größer 0 eingeben (in % unter 100).",
        PART: "Wähle einen Teil zwischen 0 und der ganzen Position (ganze Position = normal schließen)."
      }
    },
    tr: {
      oStop: "Stop",
      stopPrice: "Stop fiyatı",
      limitPrice: "Limit fiyatı",
      placeStop: "Stop {side} ver",
      stopPlaced: "Stop girişi {price} seviyesine verildi. Fiyat bu seviyeye ulaşınca piyasa fiyatından açılır.",
      rejected: "Stop girişi reddedildi: {price} gerçekleşme fiyatında hesap teminat + ücreti karşılayamadı.",
      trail: "İz süren stop",
      trailOff: "kapalı",
      trailPct: "% olarak mesafe",
      trailPrice: "fiyat olarak mesafe",
      trailDist: "Mesafe",
      trailSet: "İz süren stop ayarla",
      trailOn: "İz süren stop: {d} – stop şimdi {sl}",
      trailMoved: "İz süren stop {sl} seviyesine taşındı",
      trailHint: "Stop en iyi fiyatı izler ve yalnızca fiyata doğru hareket eder. Yeni en iyi fiyatı yapan mum hâlâ eski stop ile değerlendirilir.",
      ocoNote: "Zarar durdur + kâr al OCO olarak çalışır: biri gerçekleşince diğeri iptal olur.",
      partClose: "Kısmen kapat",
      partFree: "Başka %",
      partBtn: "%{p} kapat",
      partDone: "{q}, {price} fiyatından kapatıldı.",
      exits: "Çıkışlar",
      avgExit: "Ort. çıkış",
      exitsN: "{n} çıkış",
      rPARTIAL: "Kısmi",
      err: {
        STOP_LONG: "Long stop girişi güncel fiyatın üzerinde olmalı.",
        STOP_SHORT: "Short stop girişi güncel fiyatın altında olmalı.",
        TRAIL: "İz süren stop: 0'dan büyük bir mesafe gir (% ise 100'ün altında).",
        PART: "0 ile pozisyonun tamamı arasında bir kısım seç (tamamı = normal kapatma)."
      }
    },
    ar: {
      oStop: "إيقاف",
      stopPrice: "سعر الإيقاف",
      limitPrice: "السعر المحدد",
      placeStop: "وضع أمر إيقاف {side}",
      stopPlaced: "تم وضع دخول بأمر إيقاف عند {price}. يُفتح بسعر السوق عندما يصل السعر إليه.",
      rejected: "رُفض دخول الإيقاف: عند سعر التنفيذ {price} لم يكفِ الحساب للهامش + الرسوم.",
      trail: "وقف متحرك",
      trailOff: "إيقاف",
      trailPct: "المسافة بالنسبة المئوية",
      trailPrice: "المسافة كسعر",
      trailDist: "المسافة",
      trailSet: "ضبط الوقف المتحرك",
      trailOn: "وقف متحرك: {d} – الوقف الآن {sl}",
      trailMoved: "تم تحريك الوقف المتحرك إلى {sl}",
      trailHint: "يتبع الوقف أفضل سعر ويتحرك فقط باتجاه السعر. الشمعة التي تصنع أفضل سعر جديد تُحسب بعدُ بالوقف القديم.",
      ocoNote: "وقف الخسارة + جني الربح يعملان كأمر OCO: عند تنفيذ أحدهما يُلغى الآخر.",
      partClose: "إغلاق جزء",
      partFree: "نسبة أخرى %",
      partBtn: "إغلاق {p} %",
      partDone: "أُغلق {q} عند {price}.",
      exits: "الخروجات",
      avgExit: "متوسط الخروج",
      exitsN: "{n} خروج",
      rPARTIAL: "جزئي",
      err: {
        STOP_LONG: "يجب أن يكون دخول الإيقاف للشراء فوق السعر الحالي.",
        STOP_SHORT: "يجب أن يكون دخول الإيقاف للبيع تحت السعر الحالي.",
        TRAIL: "الوقف المتحرك: أدخل مسافة أكبر من 0 (وبالنسبة أقل من 100).",
        PART: "اختر جزءًا بين 0 والمركز كاملًا (المركز كاملًا = إغلاق عادي)."
      }
    },
    es: {
      oStop: "Stop",
      stopPrice: "Precio stop",
      limitPrice: "Precio límite",
      placeStop: "Colocar stop {side}",
      stopPlaced: "Entrada stop colocada en {price}. Abre a mercado cuando el precio la alcanza.",
      rejected: "Entrada stop rechazada: al precio de ejecución {price} la cuenta no cubría margen + comisión.",
      trail: "Stop dinámico",
      trailOff: "no",
      trailPct: "distancia en %",
      trailPrice: "distancia en precio",
      trailDist: "Distancia",
      trailSet: "Fijar stop dinámico",
      trailOn: "Stop dinámico: {d} – stop ahora {sl}",
      trailMoved: "Stop dinámico movido a {sl}",
      trailHint: "El stop sigue al mejor precio y solo se mueve hacia el precio. La vela que marca el nuevo mejor precio aún cuenta con el stop anterior.",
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
        TRAIL: "Stop dinámico: introduce una distancia mayor que 0 (en % menor que 100).",
        PART: "Elige una parte entre 0 y la posición entera (la posición entera = cierre normal)."
      }
    },
    ru: {
      oStop: "Стоп",
      stopPrice: "Стоп-цена",
      limitPrice: "Лимитная цена",
      placeStop: "Выставить стоп {side}",
      stopPlaced: "Стоп-вход выставлен на {price}. Открывается по рынку, когда цена его достигает.",
      rejected: "Стоп-вход отклонён: по цене исполнения {price} на счёте не хватило на маржу и комиссию.",
      trail: "Трейлинг-стоп",
      trailOff: "выкл.",
      trailPct: "расстояние в %",
      trailPrice: "расстояние в цене",
      trailDist: "Расстояние",
      trailSet: "Установить трейлинг-стоп",
      trailOn: "Трейлинг-стоп: {d} – стоп сейчас {sl}",
      trailMoved: "Трейлинг-стоп передвинут на {sl}",
      trailHint: "Стоп следует за лучшей ценой и двигается только в сторону цены. Свеча, давшая новую лучшую цену, ещё считается со старым стопом.",
      ocoNote: "Стоп-лосс + тейк-профит работают как OCO: когда исполняется один, другой отменяется.",
      partClose: "Закрыть часть",
      partFree: "Другой %",
      partBtn: "Закрыть {p} %",
      partDone: "Закрыто {q} по {price}.",
      exits: "Выходы",
      avgExit: "Средний выход",
      exitsN: "выходов: {n}",
      rPARTIAL: "Часть",
      err: {
        STOP_LONG: "Стоп-вход Long должен быть выше текущей цены.",
        STOP_SHORT: "Стоп-вход Short должен быть ниже текущей цены.",
        TRAIL: "Трейлинг-стоп: введите расстояние больше 0 (в % меньше 100).",
        PART: "Выберите часть от 0 до всей позиции (вся позиция = обычное закрытие)."
      }
    },
    pt: {
      oStop: "Stop",
      stopPrice: "Preço stop",
      limitPrice: "Preço limite",
      placeStop: "Colocar stop {side}",
      stopPlaced: "Entrada stop colocada em {price}. Abre a mercado quando o preço a alcança.",
      rejected: "Entrada stop recusada: no preço de execução {price} a conta não cobria margem + taxa.",
      trail: "Stop móvel",
      trailOff: "desligado",
      trailPct: "distância em %",
      trailPrice: "distância em preço",
      trailDist: "Distância",
      trailSet: "Definir stop móvel",
      trailOn: "Stop móvel: {d} – stop agora {sl}",
      trailMoved: "Stop móvel movido para {sl}",
      trailHint: "O stop segue o melhor preço e só se move na direção do preço. O candle que faz o novo melhor preço ainda conta com o stop antigo.",
      ocoNote: "Stop-loss + take-profit funcionam como OCO: quando um é executado, o outro é cancelado.",
      partClose: "Fechar parte",
      partFree: "Outro %",
      partBtn: "Fechar {p} %",
      partDone: "Fechado {q} a {price}.",
      exits: "Saídas",
      avgExit: "Saída média",
      exitsN: "{n} saídas",
      rPARTIAL: "Parcial",
      err: {
        STOP_LONG: "Uma entrada stop Long deve ficar acima do preço atual.",
        STOP_SHORT: "Uma entrada stop Short deve ficar abaixo do preço atual.",
        TRAIL: "Stop móvel: informe uma distância maior que 0 (em % menor que 100).",
        PART: "Escolha uma parte entre 0 e a posição inteira (posição inteira = fechamento normal)."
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
