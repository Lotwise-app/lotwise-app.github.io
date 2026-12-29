/* v5.4.0 several take-profits in Practice – texts in 7 languages (de, en, tr, ar, es, ru, pt).
   Merged into the page dictionary T of /trade/ (never overwrites existing keys). Plain words, no advice. */
(function (root) {
  "use strict";
  var X = {
    en: {
      tgAdd: "+ Add target", tgRemove: "Remove TP{n}", tgShare: "Share %", tgRun: "Let the rest run",
      tgRunHint: "No price: this part stays open until the stop or the trailing stop closes it.",
      tgQuick: "Split:", tgSum: "Shares: {sum} % of 100 %",
      tgSumBad: "The shares add up to {sum} %. They must add up to exactly 100 %.",
      tgWrongLong: "TP{n} must be above the entry for LONG ({price}).", tgWrongShort: "TP{n} must be below the entry for SHORT ({price}).",
      tgSame: "TP{n} has the same price as another target.", tgShareBad: "TP{n}: enter a share above 0 %.",
      tgRunOne: "Only one target can let the rest run.", tgRunStop: "“Let the rest run” needs a stop-loss or a trailing stop.",
      tgMin: "TP{n} would only be {q} – below the smallest quantity of this market ({min}). Change the shares or the quantity.",
      tgMax: "At most 10 targets.", tgSorted: "The targets were sorted by price.",
      tgOptBe: "After TP1: stop to entry (+ fees)", tgOptTrail: "Move the stop to the previous target",
      tgOptNote: "Both are off unless you switch them on. Your R is always counted with the starting risk.",
      tgTotal: "All targets", tgWeighted: "weighted", tgRest: "rest", tgNoR: "no R without a stop",
      tgColHit: "Targets reached", tgStatTitle: "How often each target was reached", tgStatRow: "TP{n}: {hit} of {of}",
      tgSave: "Save targets", tgHit: "reached", tgFill: "TP{n} reached: {q} @ {price}.", tgStopMoved: "Stop moved to {price}.",
      tgE_TARGET_SUM: "The target quantities must add up to the whole position.", tgE_TARGET_ORDER: "The targets must be sorted by price.",
      tgE_TARGET_MIN: "A target is below the smallest quantity of this market.", tgE_TARGET_QTY: "Every target needs a quantity above 0.",
      tgE_TARGETS: "Between 1 and 10 targets.", tgE_RUNNER_LAST: "Only the last target can let the rest run.",
      tgE_RUNNER_STOP: "“Let the rest run” needs a stop-loss or a trailing stop."
    },
    de: {
      tgAdd: "+ Ziel hinzufügen", tgRemove: "TP{n} entfernen", tgShare: "Anteil %", tgRun: "Rest laufen lassen",
      tgRunHint: "Kein Preis: Dieser Teil bleibt offen, bis der Stop oder der Trailing-Stop ihn schließt.",
      tgQuick: "Aufteilen:", tgSum: "Anteile: {sum} % von 100 %",
      tgSumBad: "Die Anteile ergeben {sum} %. Sie müssen genau 100 % ergeben.",
      tgWrongLong: "TP{n} muss bei LONG über dem Einstieg liegen ({price}).", tgWrongShort: "TP{n} muss bei SHORT unter dem Einstieg liegen ({price}).",
      tgSame: "TP{n} hat denselben Preis wie ein anderes Ziel.", tgShareBad: "TP{n}: Gib einen Anteil über 0 % ein.",
      tgRunOne: "Nur ein Ziel kann den Rest laufen lassen.", tgRunStop: "„Rest laufen lassen“ braucht einen Stop-Loss oder Trailing-Stop.",
      tgMin: "TP{n} wäre nur {q} – unter der kleinsten Menge dieses Markts ({min}). Ändere die Anteile oder die Menge.",
      tgMax: "Höchstens 10 Ziele.", tgSorted: "Die Ziele wurden nach Preis sortiert.",
      tgOptBe: "Nach TP1 Stop auf Einstieg (+ Gebühren)", tgOptTrail: "Stop nachziehen auf das vorherige Ziel",
      tgOptNote: "Beides ist aus, bis du es einschaltest. Dein R wird immer mit dem Start-Risiko gerechnet.",
      tgTotal: "Alle Ziele", tgWeighted: "gewichtet", tgRest: "Rest", tgNoR: "ohne Stop kein R",
      tgColHit: "Ziele erreicht", tgStatTitle: "Wie oft jedes Ziel erreicht wurde", tgStatRow: "TP{n}: {hit} von {of}",
      tgSave: "Ziele speichern", tgHit: "erreicht", tgFill: "TP{n} erreicht: {q} @ {price}.", tgStopMoved: "Stop verschoben auf {price}.",
      tgE_TARGET_SUM: "Die Mengen der Ziele müssen zusammen die ganze Position ergeben.", tgE_TARGET_ORDER: "Die Ziele müssen nach Preis sortiert sein.",
      tgE_TARGET_MIN: "Ein Ziel liegt unter der kleinsten Menge dieses Markts.", tgE_TARGET_QTY: "Jedes Ziel braucht eine Menge über 0.",
      tgE_TARGETS: "Zwischen 1 und 10 Ziele.", tgE_RUNNER_LAST: "Nur das letzte Ziel kann den Rest laufen lassen.",
      tgE_RUNNER_STOP: "„Rest laufen lassen“ braucht einen Stop-Loss oder Trailing-Stop."
    },
    tr: {
      tgAdd: "+ Hedef ekle", tgRemove: "TP{n} kaldır", tgShare: "Pay %", tgRun: "Kalanı açık bırak",
      tgRunHint: "Fiyat yok: bu kısım stop ya da takip eden stop kapatana kadar açık kalır.",
      tgQuick: "Böl:", tgSum: "Paylar: 100 %'ün {sum} %'ü",
      tgSumBad: "Payların toplamı {sum} %. Toplam tam olarak 100 % olmalı.",
      tgWrongLong: "LONG'da TP{n} girişin üstünde olmalı ({price}).", tgWrongShort: "SHORT'ta TP{n} girişin altında olmalı ({price}).",
      tgSame: "TP{n} başka bir hedefle aynı fiyatta.", tgShareBad: "TP{n}: 0 %'ün üstünde bir pay gir.",
      tgRunOne: "Kalanı yalnızca bir hedef açık bırakabilir.", tgRunStop: "“Kalanı açık bırak” için stop-loss ya da takip eden stop gerekir.",
      tgMin: "TP{n} yalnızca {q} olurdu – bu piyasanın en küçük miktarının altında ({min}). Payları ya da miktarı değiştir.",
      tgMax: "En fazla 10 hedef.", tgSorted: "Hedefler fiyata göre sıralandı.",
      tgOptBe: "TP1'den sonra stop girişe (+ komisyon)", tgOptTrail: "Stop'u önceki hedefe çek",
      tgOptNote: "Sen açmadıkça ikisi de kapalı. R'in her zaman başlangıç riskiyle hesaplanır.",
      tgTotal: "Tüm hedefler", tgWeighted: "ağırlıklı", tgRest: "kalan", tgNoR: "stop olmadan R yok",
      tgColHit: "Ulaşılan hedefler", tgStatTitle: "Her hedefe ne sıklıkla ulaşıldı", tgStatRow: "TP{n}: {of} içinde {hit}",
      tgSave: "Hedefleri kaydet", tgHit: "ulaşıldı", tgFill: "TP{n} ulaşıldı: {q} @ {price}.", tgStopMoved: "Stop {price} seviyesine taşındı.",
      tgE_TARGET_SUM: "Hedef miktarlarının toplamı tüm pozisyona eşit olmalı.", tgE_TARGET_ORDER: "Hedefler fiyata göre sıralı olmalı.",
      tgE_TARGET_MIN: "Bir hedef bu piyasanın en küçük miktarının altında.", tgE_TARGET_QTY: "Her hedefin 0'ın üstünde bir miktarı olmalı.",
      tgE_TARGETS: "1 ile 10 arasında hedef.", tgE_RUNNER_LAST: "Kalanı yalnızca son hedef açık bırakabilir.",
      tgE_RUNNER_STOP: "“Kalanı açık bırak” için stop-loss ya da takip eden stop gerekir."
    },
    ar: {
      tgAdd: "+ إضافة هدف", tgRemove: "إزالة TP{n}", tgShare: "الحصة %", tgRun: "اترك الباقي يعمل",
      tgRunHint: "بلا سعر: يبقى هذا الجزء مفتوحًا حتى يغلقه وقف الخسارة أو الوقف المتحرك.",
      tgQuick: "التقسيم:", tgSum: "الحصص: {sum} % من 100 %",
      tgSumBad: "مجموع الحصص {sum} %. يجب أن يكون المجموع 100 % تمامًا.",
      tgWrongLong: "في LONG يجب أن يكون TP{n} فوق سعر الدخول ({price}).", tgWrongShort: "في SHORT يجب أن يكون TP{n} تحت سعر الدخول ({price}).",
      tgSame: "TP{n} له نفس سعر هدف آخر.", tgShareBad: "TP{n}: أدخل حصة أكبر من 0 %.",
      tgRunOne: "هدف واحد فقط يمكنه ترك الباقي يعمل.", tgRunStop: "«اترك الباقي يعمل» يحتاج إلى وقف خسارة أو وقف متحرك.",
      tgMin: "سيكون TP{n} فقط {q} – أقل من أصغر كمية في هذا السوق ({min}). غيّر الحصص أو الكمية.",
      tgMax: "10 أهداف على الأكثر.", tgSorted: "رُتّبت الأهداف حسب السعر.",
      tgOptBe: "بعد TP1: الوقف إلى سعر الدخول (+ الرسوم)", tgOptTrail: "نقل الوقف إلى الهدف السابق",
      tgOptNote: "كلاهما متوقف ما لم تشغّله. يُحسب R دائمًا بالمخاطرة الأولى.",
      tgTotal: "كل الأهداف", tgWeighted: "مرجّح", tgRest: "الباقي", tgNoR: "لا R بدون وقف",
      tgColHit: "الأهداف المحققة", tgStatTitle: "كم مرة تحقق كل هدف", tgStatRow: "TP{n}: {hit} من {of}",
      tgSave: "حفظ الأهداف", tgHit: "تحقق", tgFill: "تحقق TP{n}: {q} @ {price}.", tgStopMoved: "نُقل الوقف إلى {price}.",
      tgE_TARGET_SUM: "يجب أن يساوي مجموع كميات الأهداف المركز كله.", tgE_TARGET_ORDER: "يجب ترتيب الأهداف حسب السعر.",
      tgE_TARGET_MIN: "أحد الأهداف أقل من أصغر كمية في هذا السوق.", tgE_TARGET_QTY: "كل هدف يحتاج إلى كمية أكبر من 0.",
      tgE_TARGETS: "من 1 إلى 10 أهداف.", tgE_RUNNER_LAST: "الهدف الأخير فقط يمكنه ترك الباقي يعمل.",
      tgE_RUNNER_STOP: "«اترك الباقي يعمل» يحتاج إلى وقف خسارة أو وقف متحرك."
    },
    es: {
      tgAdd: "+ Añadir objetivo", tgRemove: "Quitar TP{n}", tgShare: "Parte %", tgRun: "Dejar correr el resto",
      tgRunHint: "Sin precio: esta parte queda abierta hasta que la cierre el stop o el trailing stop.",
      tgQuick: "Repartir:", tgSum: "Partes: {sum} % de 100 %",
      tgSumBad: "Las partes suman {sum} %. Deben sumar exactamente 100 %.",
      tgWrongLong: "En LONG el TP{n} debe estar por encima de la entrada ({price}).", tgWrongShort: "En SHORT el TP{n} debe estar por debajo de la entrada ({price}).",
      tgSame: "TP{n} tiene el mismo precio que otro objetivo.", tgShareBad: "TP{n}: introduce una parte mayor que 0 %.",
      tgRunOne: "Solo un objetivo puede dejar correr el resto.", tgRunStop: "«Dejar correr el resto» necesita un stop-loss o un trailing stop.",
      tgMin: "TP{n} sería solo {q}, por debajo de la cantidad mínima de este mercado ({min}). Cambia las partes o la cantidad.",
      tgMax: "Como máximo 10 objetivos.", tgSorted: "Los objetivos se ordenaron por precio.",
      tgOptBe: "Tras TP1: stop a la entrada (+ comisiones)", tgOptTrail: "Subir el stop al objetivo anterior",
      tgOptNote: "Ambos están apagados salvo que los actives. Tu R siempre se calcula con el riesgo inicial.",
      tgTotal: "Todos los objetivos", tgWeighted: "ponderado", tgRest: "resto", tgNoR: "sin stop no hay R",
      tgColHit: "Objetivos alcanzados", tgStatTitle: "Cuántas veces se alcanzó cada objetivo", tgStatRow: "TP{n}: {hit} de {of}",
      tgSave: "Guardar objetivos", tgHit: "alcanzado", tgFill: "TP{n} alcanzado: {q} @ {price}.", tgStopMoved: "Stop movido a {price}.",
      tgE_TARGET_SUM: "Las cantidades de los objetivos deben sumar la posición entera.", tgE_TARGET_ORDER: "Los objetivos deben estar ordenados por precio.",
      tgE_TARGET_MIN: "Un objetivo está por debajo de la cantidad mínima de este mercado.", tgE_TARGET_QTY: "Cada objetivo necesita una cantidad mayor que 0.",
      tgE_TARGETS: "Entre 1 y 10 objetivos.", tgE_RUNNER_LAST: "Solo el último objetivo puede dejar correr el resto.",
      tgE_RUNNER_STOP: "«Dejar correr el resto» necesita un stop-loss o un trailing stop."
    },
    ru: {
      tgAdd: "+ Добавить цель", tgRemove: "Убрать TP{n}", tgShare: "Доля %", tgRun: "Остаток оставить",
      tgRunHint: "Без цены: эта часть открыта, пока её не закроет стоп или трейлинг-стоп.",
      tgQuick: "Разделить:", tgSum: "Доли: {sum} % из 100 %",
      tgSumBad: "Сумма долей {sum} %. Она должна быть ровно 100 %.",
      tgWrongLong: "Для LONG TP{n} должен быть выше входа ({price}).", tgWrongShort: "Для SHORT TP{n} должен быть ниже входа ({price}).",
      tgSame: "У TP{n} та же цена, что у другой цели.", tgShareBad: "TP{n}: введите долю больше 0 %.",
      tgRunOne: "Остаток может оставить только одна цель.", tgRunStop: "Для «Остаток оставить» нужен стоп-лосс или трейлинг-стоп.",
      tgMin: "TP{n} был бы всего {q} – меньше минимального объёма этого рынка ({min}). Измените доли или объём.",
      tgMax: "Не больше 10 целей.", tgSorted: "Цели отсортированы по цене.",
      tgOptBe: "После TP1: стоп на вход (+ комиссии)", tgOptTrail: "Переносить стоп на предыдущую цель",
      tgOptNote: "Оба выключены, пока вы их не включите. R всегда считается от начального риска.",
      tgTotal: "Все цели", tgWeighted: "взвешенно", tgRest: "остаток", tgNoR: "без стопа нет R",
      tgColHit: "Цели достигнуты", tgStatTitle: "Как часто достигалась каждая цель", tgStatRow: "TP{n}: {hit} из {of}",
      tgSave: "Сохранить цели", tgHit: "достигнута", tgFill: "TP{n} достигнута: {q} @ {price}.", tgStopMoved: "Стоп перенесён на {price}.",
      tgE_TARGET_SUM: "Объёмы целей вместе должны давать всю позицию.", tgE_TARGET_ORDER: "Цели должны идти по порядку цены.",
      tgE_TARGET_MIN: "Одна цель меньше минимального объёма этого рынка.", tgE_TARGET_QTY: "Каждой цели нужен объём больше 0.",
      tgE_TARGETS: "От 1 до 10 целей.", tgE_RUNNER_LAST: "Остаток может оставить только последняя цель.",
      tgE_RUNNER_STOP: "Для «Остаток оставить» нужен стоп-лосс или трейлинг-стоп."
    },
    pt: {
      tgAdd: "+ Adicionar alvo", tgRemove: "Remover TP{n}", tgShare: "Parte %", tgRun: "Deixar o resto correr",
      tgRunHint: "Sem preço: esta parte fica aberta até o stop ou o trailing stop a fechar.",
      tgQuick: "Dividir:", tgSum: "Partes: {sum} % de 100 %",
      tgSumBad: "As partes somam {sum} %. Devem somar exatamente 100 %.",
      tgWrongLong: "Em LONG o TP{n} deve ficar acima da entrada ({price}).", tgWrongShort: "Em SHORT o TP{n} deve ficar abaixo da entrada ({price}).",
      tgSame: "TP{n} tem o mesmo preço que outro alvo.", tgShareBad: "TP{n}: indique uma parte acima de 0 %.",
      tgRunOne: "Só um alvo pode deixar o resto correr.", tgRunStop: "“Deixar o resto correr” precisa de um stop-loss ou trailing stop.",
      tgMin: "TP{n} seria só {q} – abaixo da quantidade mínima deste mercado ({min}). Mude as partes ou a quantidade.",
      tgMax: "No máximo 10 alvos.", tgSorted: "Os alvos foram ordenados por preço.",
      tgOptBe: "Depois do TP1: stop na entrada (+ taxas)", tgOptTrail: "Levar o stop ao alvo anterior",
      tgOptNote: "Ambos ficam desligados até você ligar. O seu R é sempre calculado com o risco inicial.",
      tgTotal: "Todos os alvos", tgWeighted: "ponderado", tgRest: "resto", tgNoR: "sem stop não há R",
      tgColHit: "Alvos atingidos", tgStatTitle: "Quantas vezes cada alvo foi atingido", tgStatRow: "TP{n}: {hit} de {of}",
      tgSave: "Guardar alvos", tgHit: "atingido", tgFill: "TP{n} atingido: {q} @ {price}.", tgStopMoved: "Stop movido para {price}.",
      tgE_TARGET_SUM: "As quantidades dos alvos devem somar a posição inteira.", tgE_TARGET_ORDER: "Os alvos devem estar ordenados por preço.",
      tgE_TARGET_MIN: "Um alvo está abaixo da quantidade mínima deste mercado.", tgE_TARGET_QTY: "Cada alvo precisa de uma quantidade acima de 0.",
      tgE_TARGETS: "Entre 1 e 10 alvos.", tgE_RUNNER_LAST: "Só o último alvo pode deixar o resto correr.",
      tgE_RUNNER_STOP: "“Deixar o resto correr” precisa de um stop-loss ou trailing stop."
    }
  };
  /** Adds the texts to a page dictionary { en: {...}, de: {...}, ... } without overwriting existing keys. */
  function merge(T) {
    Object.keys(X).forEach(function (l) {
      if (!T[l]) return;
      Object.keys(X[l]).forEach(function (k) { if (T[l][k] === undefined) T[l][k] = X[l][k]; });
    });
    return T;
  }
  var api = { TEXT: X, merge: merge };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseTargetsI18n = api;
})(typeof window !== "undefined" ? window : this);
