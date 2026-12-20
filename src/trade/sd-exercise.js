/**
 * Supply & demand drawing exercise (v3.3.0) for /trade/?…&sdx=1 (opened from the knowledge lesson).
 * The learner draws a rectangle with the chart's rectangle tool; "Check my zone" compares it with the
 * zones LearnMath.findSupplyDemandZones detects on the candles visible right now (Replay never shows future bars).
 * The detector is a fixed-rule model, so the feedback is a learning aid, not a signal.
 * Results are kept in localStorage "lw_knowledge".ex.sd (part of the normal backup).
 */
(function () {
  "use strict";
  var qs = {};
  try { new URLSearchParams(location.search).forEach(function (v, k) { qs[k] = v; }); } catch (e) { qs = {}; }
  if (qs.sdx !== "1" || typeof LearnMath === "undefined" || typeof chart === "undefined") return;

  var TX = {
    en: { title: "Drawing exercise: supply and demand", intro: "Pick the rectangle tool (▭) above the chart and draw a box over a demand or supply zone you see – from the base candle bodies (proximal line) to the extreme wick (distal line). Then press “Check my zone”.",
      check: "Check my zone", show: "Show the detected zone", noRect: "Draw a rectangle first (rectangle tool ▭ above the chart).", noData: "Load the chart first.",
      match: "Good match: your box overlaps {iou}\u00a0% with the {type} zone {bottom}–{top}.",
      tooWide: "Your box is much wider than the detected {type} zone {bottom}–{top}. Keep the base to 1–3 candles.",
      tooNarrow: "Your box is narrower than the detected {type} zone {bottom}–{top}. Include the wicks of the base (distal line).",
      offset: "Partly right: {iou}\u00a0% overlap with the {type} zone {bottom}–{top}. Move your lines to the base bodies (proximal) and the extreme wick (distal).",
      miss: "No overlap. The nearest detected zone is the {type} zone {bottom}–{top}.",
      noZone: "Lotwise finds no zone with a 1–3 candle base and a strong move away in the visible candles. Step forward in Replay and try again.",
      demand: "demand", supply: "supply", top: "Zone top", bottom: "Zone bottom",
      note: "The detector uses fixed rules (base of 1–3 candles, move away ≥ 2× the zone height). It is a learning aid, not a signal – other traders may draw the zone differently.", back: "Back to the lesson" },
    de: { title: "Zeichenübung: Angebot und Nachfrage", intro: "Wähle über dem Chart das Rechteck-Werkzeug (▭) und zeichne einen Kasten über eine Nachfrage- oder Angebotszone, die du siehst – von den Körpern der Basis (proximale Linie) bis zum extremen Docht (distale Linie). Drücke dann „Zone prüfen“.",
      check: "Zone prüfen", show: "Erkannte Zone zeigen", noRect: "Zeichne zuerst ein Rechteck (Rechteck-Werkzeug ▭ über dem Chart).", noData: "Lade zuerst den Chart.",
      match: "Gute Übereinstimmung: Dein Kasten überlappt zu {iou}\u00a0% mit der {type}-Zone {bottom}–{top}.",
      tooWide: "Dein Kasten ist viel breiter als die erkannte {type}-Zone {bottom}–{top}. Halte die Basis bei 1–3 Kerzen.",
      tooNarrow: "Dein Kasten ist schmaler als die erkannte {type}-Zone {bottom}–{top}. Nimm die Dochte der Basis mit (distale Linie).",
      offset: "Teilweise richtig: {iou}\u00a0% Überlappung mit der {type}-Zone {bottom}–{top}. Setze deine Linien an die Basis-Körper (proximal) und den extremen Docht (distal).",
      miss: "Keine Überlappung. Die nächste erkannte Zone ist die {type}-Zone {bottom}–{top}.",
      noZone: "Lotwise findet in den sichtbaren Kerzen keine Zone mit einer Basis aus 1–3 Kerzen und kräftiger Bewegung weg. Gehe im Replay weiter und versuche es erneut.",
      demand: "Nachfrage", supply: "Angebot", top: "Zonen-Oberkante", bottom: "Zonen-Unterkante",
      note: "Der Detektor nutzt feste Regeln (Basis aus 1–3 Kerzen, Bewegung weg ≥ 2× Zonenhöhe). Er ist eine Lernhilfe, kein Signal – andere Trader zeichnen die Zone vielleicht anders.", back: "Zurück zur Lektion" },
    tr: { title: "Çizim alıştırması: arz ve talep", intro: "Grafiğin üstündeki dikdörtgen aracını (▭) seç ve gördüğün bir talep veya arz bölgesinin üzerine kutu çiz – taban mum gövdelerinden (yakın çizgi) uç fitile (uzak çizgi) kadar. Sonra “Bölgemi kontrol et”e bas.",
      check: "Bölgemi kontrol et", show: "Bulunan bölgeyi göster", noRect: "Önce bir dikdörtgen çiz (grafiğin üstündeki ▭ aracı).", noData: "Önce grafiği yükle.",
      match: "İyi eşleşme: kutun {type} bölgesi {bottom}–{top} ile %{iou} örtüşüyor.",
      tooWide: "Kutun, bulunan {type} bölgesinden ({bottom}–{top}) çok daha geniş. Tabanı 1–3 mumda tut.",
      tooNarrow: "Kutun, bulunan {type} bölgesinden ({bottom}–{top}) daha dar. Tabanın fitillerini de dahil et (uzak çizgi).",
      offset: "Kısmen doğru: {type} bölgesi {bottom}–{top} ile %{iou} örtüşme. Çizgilerini taban gövdelerine (yakın) ve uç fitile (uzak) taşı.",
      miss: "Örtüşme yok. En yakın bulunan bölge {type} bölgesi {bottom}–{top}.",
      noZone: "Lotwise görünen mumlarda 1–3 mumluk tabanı ve güçlü uzaklaşması olan bir bölge bulamıyor. Replay'de ilerle ve tekrar dene.",
      demand: "talep", supply: "arz", top: "Bölge üstü", bottom: "Bölge altı",
      note: "Dedektör sabit kurallar kullanır (1–3 mumluk taban, bölge yüksekliğinin ≥ 2 katı uzaklaşma). Bir öğrenme yardımıdır, sinyal değildir – diğer trader'lar bölgeyi farklı çizebilir.", back: "Derse dön" },
    ar: { title: "تمرين الرسم: العرض والطلب", intro: "اختر أداة المستطيل (▭) فوق الرسم وارسم مربعًا فوق منطقة طلب أو عرض تراها – من أجسام شموع القاعدة (الخط القريب) إلى الظل الأقصى (الخط البعيد). ثم اضغط \"تحقّق من منطقتي\".",
      check: "تحقّق من منطقتي", show: "أظهر المنطقة المكتشفة", noRect: "ارسم مستطيلًا أولًا (أداة المستطيل ▭ فوق الرسم).", noData: "حمّل الرسم أولًا.",
      match: "تطابق جيد: يتداخل مربعك بنسبة {iou}\u00a0% مع منطقة {type} ‏{bottom}–{top}.",
      tooWide: "مربعك أعرض بكثير من منطقة {type} المكتشفة {bottom}–{top}. أبقِ القاعدة عند 1–3 شموع.",
      tooNarrow: "مربعك أضيق من منطقة {type} المكتشفة {bottom}–{top}. أدرج ظلال القاعدة (الخط البعيد).",
      offset: "صحيح جزئيًا: تداخل {iou}\u00a0% مع منطقة {type} ‏{bottom}–{top}. انقل خطوطك إلى أجسام القاعدة (القريب) والظل الأقصى (البعيد).",
      miss: "لا يوجد تداخل. أقرب منطقة مكتشفة هي منطقة {type} ‏{bottom}–{top}.",
      noZone: "لا يجد Lotwise في الشموع الظاهرة منطقة بقاعدة من 1–3 شموع وحركة قوية مبتعدة. تقدّم في الإعادة وحاول مجددًا.",
      demand: "الطلب", supply: "العرض", top: "أعلى المنطقة", bottom: "أسفل المنطقة",
      note: "يستخدم الكاشف قواعد ثابتة (قاعدة من 1–3 شموع، وابتعاد ≥ ضعفي ارتفاع المنطقة). إنه أداة تعلّم لا إشارة – وقد يرسم متداولون آخرون المنطقة بشكل مختلف.", back: "العودة إلى الدرس" },
    es: { title: "Ejercicio de dibujo: oferta y demanda", intro: "Elige la herramienta rectángulo (▭) sobre el gráfico y dibuja una caja sobre una zona de demanda u oferta que veas, desde los cuerpos de la base (línea proximal) hasta la mecha extrema (línea distal). Luego pulsa \"Comprobar mi zona\".",
      check: "Comprobar mi zona", show: "Mostrar la zona detectada", noRect: "Primero dibuja un rectángulo (herramienta ▭ sobre el gráfico).", noData: "Carga primero el gráfico.",
      match: "Buena coincidencia: tu caja se solapa un {iou}\u00a0% con la zona de {type} {bottom}–{top}.",
      tooWide: "Tu caja es mucho más ancha que la zona de {type} detectada {bottom}–{top}. Mantén la base en 1–3 velas.",
      tooNarrow: "Tu caja es más estrecha que la zona de {type} detectada {bottom}–{top}. Incluye las mechas de la base (línea distal).",
      offset: "Parcialmente bien: {iou}\u00a0% de solapamiento con la zona de {type} {bottom}–{top}. Lleva tus líneas a los cuerpos de la base (proximal) y a la mecha extrema (distal).",
      miss: "Sin solapamiento. La zona detectada más cercana es la de {type} {bottom}–{top}.",
      noZone: "Lotwise no encuentra en las velas visibles ninguna zona con una base de 1–3 velas y un fuerte alejamiento. Avanza en Replay y vuelve a intentarlo.",
      demand: "demanda", supply: "oferta", top: "Techo de la zona", bottom: "Suelo de la zona",
      note: "El detector usa reglas fijas (base de 1–3 velas, alejamiento ≥ 2× la altura de la zona). Es una ayuda para aprender, no una señal: otros traders pueden dibujar la zona de otra forma.", back: "Volver a la lección" },
    ru: { title: "Упражнение: спрос и предложение", intro: "Выберите инструмент «прямоугольник» (▭) над графиком и нарисуйте прямоугольник поверх зоны спроса или предложения, которую видите, – от тел свечей базы (ближняя линия) до крайней тени (дальняя линия). Затем нажмите «Проверить зону».",
      check: "Проверить зону", show: "Показать найденную зону", noRect: "Сначала нарисуйте прямоугольник (инструмент ▭ над графиком).", noData: "Сначала загрузите график.",
      match: "Хорошее совпадение: ваш прямоугольник перекрывается на {iou}\u00a0% с зоной {type} {bottom}–{top}.",
      tooWide: "Ваш прямоугольник намного шире найденной зоны {type} {bottom}–{top}. Держите базу в 1–3 свечи.",
      tooNarrow: "Ваш прямоугольник уже найденной зоны {type} {bottom}–{top}. Включите тени базы (дальняя линия).",
      offset: "Частично верно: перекрытие {iou}\u00a0% с зоной {type} {bottom}–{top}. Сдвиньте линии к телам базы (ближняя) и крайней тени (дальняя).",
      miss: "Перекрытия нет. Ближайшая найденная зона – зона {type} {bottom}–{top}.",
      noZone: "Lotwise не находит в видимых свечах зону с базой из 1–3 свечей и сильным уходом. Продвиньтесь в Replay и попробуйте снова.",
      demand: "спроса", supply: "предложения", top: "Верх зоны", bottom: "Низ зоны",
      note: "Детектор работает по фиксированным правилам (база из 1–3 свечей, уход ≥ 2× высоты зоны). Это учебная помощь, а не сигнал – другие трейдеры могут нарисовать зону иначе.", back: "Назад к уроку" },
    pt: { title: "Exercício de desenho: oferta e demanda", intro: "Escolha a ferramenta retângulo (▭) acima do gráfico e desenhe uma caixa sobre uma zona de demanda ou oferta que você vê – dos corpos da base (linha proximal) até o pavio extremo (linha distal). Depois toque em \"Verificar minha zona\".",
      check: "Verificar minha zona", show: "Mostrar a zona detectada", noRect: "Desenhe um retângulo primeiro (ferramenta ▭ acima do gráfico).", noData: "Carregue o gráfico primeiro.",
      match: "Boa correspondência: sua caixa se sobrepõe {iou}\u00a0% à zona de {type} {bottom}–{top}.",
      tooWide: "Sua caixa é bem mais larga que a zona de {type} detectada {bottom}–{top}. Mantenha a base em 1–3 velas.",
      tooNarrow: "Sua caixa é mais estreita que a zona de {type} detectada {bottom}–{top}. Inclua os pavios da base (linha distal).",
      offset: "Parcialmente certo: {iou}\u00a0% de sobreposição com a zona de {type} {bottom}–{top}. Leve suas linhas aos corpos da base (proximal) e ao pavio extremo (distal).",
      miss: "Sem sobreposição. A zona detectada mais próxima é a de {type} {bottom}–{top}.",
      noZone: "O Lotwise não encontra nas velas visíveis nenhuma zona com base de 1–3 velas e afastamento forte. Avance no Replay e tente de novo.",
      demand: "demanda", supply: "oferta", top: "Topo da zona", bottom: "Fundo da zona",
      note: "O detector usa regras fixas (base de 1–3 velas, afastamento ≥ 2× a altura da zona). É uma ajuda de estudo, não um sinal – outros traders podem desenhar a zona de outro jeito.", back: "Voltar à lição" }
  };
  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
    if (l.indexOf("pt") === 0) return "pt";
    l = l.slice(0, 2);
    return TX[l] ? l : "en";
  }
  var T = TX[lang()];
  function fill(s, v) { return String(s).replace(/\{([a-z]+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; }); }
  function digits(p) { var a = Math.abs(p); return a >= 1000 ? 2 : a >= 10 ? 3 : a >= 1 ? 5 : 6; }
  function fp(p, ref) { return Number(p).toFixed(digits(ref == null ? p : ref)); }

  function candles() {
    var d = (chart && chart.data) || [];
    return d.map(function (c) { return { t: Number(c.t), o: Number(c.o), h: Number(c.h), l: Number(c.l), c: Number(c.c) }; });
  }
  function nearestIndex(cs, t) {
    var best = 0, bd = Infinity;
    for (var i = 0; i < cs.length; i++) { var d = Math.abs(cs[i].t - t); if (d < bd) { bd = d; best = i; } }
    return best;
  }
  function lastRect() {
    var CT = window.LotwiseChartTools, list = CT && CT.state && CT.state.drawings ? CT.state.drawings : [];
    for (var i = list.length - 1; i >= 0; i--) if (list[i] && list[i].type === "rect" && list[i].a && list[i].b) return list[i];
    return null;
  }

  /** Pure check, also used by the unit test through LotwiseSdExercise.evaluate. */
  function evaluate(cs, rect, tol) {
    if (!cs.length) return { code: "noData" };
    if (!rect) return { code: "noRect" };
    var user = { top: Math.max(rect.a.p, rect.b.p), bottom: Math.min(rect.a.p, rect.b.p), i0: nearestIndex(cs, rect.a.t), i1: nearestIndex(cs, rect.b.t) };
    var zones = LearnMath.findSupplyDemandZones(cs, cs.length - 1);
    var r = LearnMath.compareZone(user, zones, { tol: tol == null ? 0.5 : tol });
    r.user = user;
    return r;
  }

  var host = document.querySelector(".chartbox .learn-bar");
  if (!host) return;
  var box = document.createElement("section");
  box.className = "sdx";
  box.id = "sdxPanel";
  box.setAttribute("aria-labelledby", "sdxTitle");
  box.innerHTML = '<h2 id="sdxTitle"></h2><p class="sdx-intro"></p><div class="sdx-actions"><button type="button" class="btn primary" id="sdxCheck"></button>' +
    '<button type="button" class="btn" id="sdxShow" hidden></button><a class="btn" id="sdxBack" href="../knowledge/supply-demand-zones/#practice"></a></div>' +
    '<p class="sdx-out" id="sdxOut" role="status" aria-live="polite"></p><p class="sdx-note"></p>';
  // v5.1: the switches sit in #chartCtrls (on a phone a closed "⚙ Display" sheet) – the exercise stays in the page flow
  var ctrls = document.getElementById("chartCtrls");
  if (ctrls && ctrls.contains(host)) ctrls.parentNode.insertBefore(box, ctrls.nextSibling);
  else host.parentNode.insertBefore(box, host.nextSibling);
  box.querySelector("#sdxTitle").textContent = T.title;
  box.querySelector(".sdx-intro").textContent = T.intro;
  box.querySelector(".sdx-note").textContent = T.note;
  box.querySelector("#sdxCheck").textContent = T.check;
  box.querySelector("#sdxShow").textContent = T.show;
  var back = box.querySelector("#sdxBack");
  back.textContent = T.back;
  var l = lang();
  back.setAttribute("href", (l === "en" ? "" : "/" + l) + "/knowledge/supply-demand-zones/#practice");

  var lastZone = null;
  box.querySelector("#sdxCheck").addEventListener("click", function () {
    var r = evaluate(candles(), lastRect());
    var out = box.querySelector("#sdxOut");
    out.setAttribute("data-code", r.code);
    lastZone = r.zone || null;
    box.querySelector("#sdxShow").hidden = !lastZone;
    if (r.code === "noData" || r.code === "noRect" || r.code === "noZone" || r.code === "invalid") {
      out.textContent = r.code === "invalid" ? T.noRect : T[r.code];
      return;
    }
    var z = r.zone;
    out.textContent = fill(T[r.code], {
      iou: Math.round(r.iou * 100), type: z.type + " " + (z.kind === "demand" ? T.demand : T.supply), top: fp(z.top, Math.min(z.top, z.bottom)), bottom: fp(z.bottom, Math.min(z.top, z.bottom))
    });
    try {
      var s = JSON.parse(localStorage.getItem("lw_knowledge") || "{}") || {};
      if (!s.ex || typeof s.ex !== "object") s.ex = {};
      var prev = s.ex.sd || { n: 0, best: 0 };
      s.ex.sd = { n: (prev.n || 0) + 1, best: Math.max(prev.best || 0, Math.round(r.iou * 100)),
        last: { code: r.code, iou: Math.round(r.iou * 100), sym: qs.sym || "", tf: qs.tf || "", at: Date.now() } };
      if (!s.done || typeof s.done !== "object") s.done = {};
      if (!s.quiz || typeof s.quiz !== "object") s.quiz = {};
      s.v = 1;
      localStorage.setItem("lw_knowledge", JSON.stringify(s));
    } catch (e) { /* storage unavailable: feedback still shown */ }
  });
  box.querySelector("#sdxShow").addEventListener("click", function () {
    if (!lastZone) return;
    chart.refLines = [
      { price: lastZone.top, color: "#3B82F6", label: T.top, dash: [6, 4] },
      { price: lastZone.bottom, color: "#3B82F6", label: T.bottom, dash: [6, 4] }
    ];
    chart.draw();
  });

  window.LotwiseSdExercise = { evaluate: evaluate };
})();
