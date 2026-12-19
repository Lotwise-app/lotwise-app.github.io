#!/usr/bin/env node
/**
 * Generates src/learn/course-data.js – 8-stage beginner Learn course (7 langs).
 * Technical terms stay English; explanations in page language.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// v4.2: stage 10 pattern lessons (shared list with the pattern library on /learn/10/)
const PAT_LESSONS = (await import("node:module")).createRequire(import.meta.url)(path.join(__dirname, "..", "src", "learn", "pattern-lessons.js"));
const OUT = path.join(__dirname, "..", "src", "learn", "course-data.js");
const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];

/** @type {Record<string, Record<string, string>>} */
const UI = {
  en: {
    title: "Learn trading – beginner course",
    lead: "Ten stages from exchange basics to market structure, order flow and chart & candle patterns. Concepts for reading charts – not signals.",
    disclaimer:
      "These concepts help you read charts. They do not always work. They are not trading signals or buy/sell recommendations. Always practice with a stop and fixed risk.",
    progress: "{x} of {y} chapters",
    stages: "Stages",
    stageTest: "Stage test",
    takeaway: "Takeaway",
    mistake: "Common mistake",
    quiz: "Mini quiz",
    check: "Check",
    correct: "Correct.",
    wrong: "Not quite.",
    practice: "Practice in Replay →",
    calcPos: "Calculate position size →",
    nextStage: "Next stage →",
    prevStage: "← Previous stage",
    overview: "← Course overview",
    startStage: "Open stage →",
    chapters: "Chapters",
    lexicon: "Lexicon A–Z",
    lexiconSearch: "Search terms…",
    exportProg: "Export progress",
    importProg: "Import progress",
    importOk: "Progress imported.",
    importBad: "Not a Lotwise learn/journal export.",
    passNeed: "Pass ≥80%",
    yourScore: "Your score: {score}%",
    passed: "Passed",
    failed: "Not passed yet",
    submitTest: "Submit test",
    shuffleHint: "Questions appear in random order.",
    markDone: "Mark chapter done",
    done: "Done",
    overlayHint: "On Practice, enable Structure · FVG · Order Blocks (learning aid, not a signal).",
    planTitle: "Trading plan template",
    planSave: "Save plan locally",
    planExport: "Export plan JSON",
    homeCard: "Learn trading – beginner course →",
    stageOf: "Stage {n}",
    navLearn: "Learn",
    free: "free & open source",
  },
  de: {
    title: "Trading lernen – Kurs für Anfänger",
    lead: "Zehn Stufen von den Börsen-Grundlagen bis zu Marktstruktur, Order Flow sowie Chart- und Kerzenmuster. Konzepte zum Chartlesen – keine Signale.",
    disclaimer:
      "Diese Konzepte helfen beim Chartlesen. Sie funktionieren nicht immer. Sie sind keine Trading-Signale und keine Kauf-/Verkaufsempfehlungen. Übe immer mit Stop und festem Risiko.",
    progress: "{x} von {y} Kapiteln",
    stages: "Stufen",
    stageTest: "Stufen-Test",
    takeaway: "Merksatz",
    mistake: "Häufiger Fehler",
    quiz: "Mini-Quiz",
    check: "Prüfen",
    correct: "Richtig.",
    wrong: "Nicht ganz.",
    practice: "Im Replay üben →",
    calcPos: "Positionsgröße berechnen →",
    nextStage: "Nächste Stufe →",
    prevStage: "← Vorherige Stufe",
    overview: "← Kursübersicht",
    startStage: "Stufe öffnen →",
    chapters: "Kapitel",
    lexicon: "Lexikon A–Z",
    lexiconSearch: "Begriff suchen…",
    exportProg: "Fortschritt exportieren",
    importProg: "Fortschritt importieren",
    importOk: "Fortschritt importiert.",
    importBad: "Das ist keine Lotwise-Datei (Lernen/Journal).",
    passNeed: "Bestanden ab 80 %",
    yourScore: "Dein Ergebnis: {score} %",
    passed: "Bestanden",
    failed: "Noch nicht bestanden",
    submitTest: "Test abschicken",
    shuffleHint: "Fragen in zufälliger Reihenfolge.",
    markDone: "Kapitel als erledigt markieren",
    done: "Erledigt",
    overlayHint: "Unter Üben: Struktur · FVG · Order Blocks einschalten (Lernhilfe, kein Signal).",
    planTitle: "Vorlage Trading-Plan",
    planSave: "Plan lokal speichern",
    planExport: "Plan als JSON exportieren",
    homeCard: "Trading lernen – Kurs für Anfänger →",
    stageOf: "Stufe {n}",
    navLearn: "Lernen",
    free: "gratis & Open Source",
  },
  tr: {
    title: "Trading öğren – başlangıç kursu",
    lead: "Borsa temellerinden piyasa yapısına, emir akışına ve grafik/mum formasyonlarına on aşama. Grafik okuma kavramları – sinyal değil.",
    disclaimer:
      "Bu kavramlar grafik okumaya yardımcı olur. Her zaman işe yaramaz. Alım-satım sinyali veya tavsiye değildir. Her zaman stop ve sabit riskle pratik yapın.",
    progress: "{y} bölümden {x}",
    stages: "Aşamalar",
    stageTest: "Aşama testi",
    takeaway: "Özet",
    mistake: "Yaygın hata",
    quiz: "Mini quiz",
    check: "Kontrol",
    correct: "Doğru.",
    wrong: "Tam değil.",
    practice: "Replay’de pratik →",
    calcPos: "Pozisyon boyutu hesapla →",
    nextStage: "Sonraki aşama →",
    prevStage: "← Önceki aşama",
    overview: "← Kurs özeti",
    startStage: "Aşamayı aç →",
    chapters: "Bölümler",
    lexicon: "Sözlük A–Z",
    lexiconSearch: "Terim ara…",
    exportProg: "İlerlemeyi dışa aktar",
    importProg: "İlerlemeyi içe aktar",
    importOk: "İlerleme içe aktarıldı.",
    importBad: "Lotwise learn/journal dosyası değil.",
    passNeed: "Geçme ≥%80",
    yourScore: "Skorunuz: %{score}",
    passed: "Geçti",
    failed: "Henüz geçmedi",
    submitTest: "Testi gönder",
    shuffleHint: "Sorular rastgele sırada.",
    markDone: "Bölümü tamamla",
    done: "Tamam",
    overlayHint: "Pratik’te Yapı · FVG · Order Blocks’u açın (öğrenme yardımı, sinyal değil).",
    planTitle: "Trading planı şablonu",
    planSave: "Planı yerelde kaydet",
    planExport: "Planı JSON dışa aktar",
    homeCard: "Trading öğren – başlangıç kursu →",
    stageOf: "Aşama {n}",
    navLearn: "Öğren",
    free: "ücretsiz ve açık kaynak",
  },
  ar: {
    title: "تعلّم التداول – دورة للمبتدئين",
    lead: "عشر مراحل من أساسيات المنصة إلى هيكل السوق وتدفق الأوامر وأنماط الرسم والشموع. مفاهيم لقراءة الرسوم – ليست إشارات.",
    disclaimer:
      "تساعد هذه المفاهيم على قراءة الرسوم. لا تنجح دائمًا. ليست إشارات تداول أو توصيات شراء/بيع. تدرب دائمًا بوقف وخاطرة ثابتة.",
    progress: "{x} من {y} فصلًا",
    stages: "المراحل",
    stageTest: "اختبار المرحلة",
    takeaway: "الخلاصة",
    mistake: "خطأ شائع",
    quiz: "اختبار قصير",
    check: "تحقق",
    correct: "صحيح.",
    wrong: "ليس تمامًا.",
    practice: "تمرّن في Replay →",
    calcPos: "احسب حجم المركز →",
    nextStage: "المرحلة التالية →",
    prevStage: "← المرحلة السابقة",
    overview: "← نظرة على الدورة",
    startStage: "افتح المرحلة →",
    chapters: "الفصول",
    lexicon: "المعجم أ–ي",
    lexiconSearch: "ابحث عن مصطلح…",
    exportProg: "تصدير التقدّم",
    importProg: "استيراد التقدّم",
    importOk: "تم استيراد التقدّم.",
    importBad: "ليس ملف Lotwise للتعلّم/اليومية.",
    passNeed: "النجاح ≥80%",
    yourScore: "نتيجتك: {score}%",
    passed: "ناجح",
    failed: "لم ينجح بعد",
    submitTest: "إرسال الاختبار",
    shuffleHint: "الأسئلة بترتيب عشوائي.",
    markDone: "وضع علامة مكتمل",
    done: "مكتمل",
    overlayHint: "في التدريب فعّل الهيكل · FVG · Order Blocks (مساعدة تعلّم وليست إشارة).",
    planTitle: "قالب خطة تداول",
    planSave: "حفظ الخطة محليًا",
    planExport: "تصدير الخطة JSON",
    homeCard: "تعلّم التداول – دورة للمبتدئين →",
    stageOf: "المرحلة {n}",
    navLearn: "تعلّم",
    free: "مجاني ومفتوح المصدر",
  },
  es: {
    title: "Aprender trading – curso para principiantes",
    lead: "Diez etapas desde lo básico del exchange hasta la estructura de mercado, el order flow y los patrones de gráfico y velas. Conceptos para leer gráficos – no señales.",
    disclaimer:
      "Estos conceptos ayudan a leer gráficos. No siempre funcionan. No son señales de trading ni recomendaciones de compra/venta. Practica siempre con stop y riesgo fijo.",
    progress: "{x} de {y} capítulos",
    stages: "Etapas",
    stageTest: "Test de etapa",
    takeaway: "Idea clave",
    mistake: "Error común",
    quiz: "Mini quiz",
    check: "Comprobar",
    correct: "Correcto.",
    wrong: "No del todo.",
    practice: "Practicar en Replay →",
    calcPos: "Calcular tamaño de posición →",
    nextStage: "Siguiente etapa →",
    prevStage: "← Etapa anterior",
    overview: "← Resumen del curso",
    startStage: "Abrir etapa →",
    chapters: "Capítulos",
    lexicon: "Léxico A–Z",
    lexiconSearch: "Buscar término…",
    exportProg: "Exportar progreso",
    importProg: "Importar progreso",
    importOk: "Progreso importado.",
    importBad: "No es un export Lotwise de learn/journal.",
    passNeed: "Aprobado ≥80%",
    yourScore: "Tu puntuación: {score}%",
    passed: "Aprobado",
    failed: "Aún no aprobado",
    submitTest: "Enviar test",
    shuffleHint: "Preguntas en orden aleatorio.",
    markDone: "Marcar capítulo hecho",
    done: "Hecho",
    overlayHint: "En Práctica activa Estructura · FVG · Order Blocks (ayuda de aprendizaje, no señal).",
    planTitle: "Plantilla de plan de trading",
    planSave: "Guardar plan localmente",
    planExport: "Exportar plan JSON",
    homeCard: "Aprender trading – curso para principiantes →",
    stageOf: "Etapa {n}",
    navLearn: "Aprender",
    free: "gratis y código abierto",
  },
  ru: {
    title: "Обучение трейдингу – курс для начинающих",
    lead: "Десять ступеней от основ биржи до структуры рынка, потока ордеров, графических и свечных паттернов. Понятия для чтения графиков – не сигналы.",
    disclaimer:
      "Эти понятия помогают читать графики. Они работают не всегда. Это не торговые сигналы и не рекомендации купить/продать. Всегда практикуйтесь со стопом и фиксированным риском.",
    progress: "{x} из {y} глав",
    stages: "Ступени",
    stageTest: "Тест ступени",
    takeaway: "Вывод",
    mistake: "Частая ошибка",
    quiz: "Мини-тест",
    check: "Проверить",
    correct: "Верно.",
    wrong: "Не совсем.",
    practice: "Практика в Replay →",
    calcPos: "Рассчитать размер позиции →",
    nextStage: "Следующая ступень →",
    prevStage: "← Предыдущая ступень",
    overview: "← Обзор курса",
    startStage: "Открыть ступень →",
    chapters: "Главы",
    lexicon: "Лексикон A–Z",
    lexiconSearch: "Поиск термина…",
    exportProg: "Экспорт прогресса",
    importProg: "Импорт прогресса",
    importOk: "Прогресс импортирован.",
    importBad: "Это не экспорт Lotwise learn/journal.",
    passNeed: "Проход ≥80%",
    yourScore: "Ваш результат: {score}%",
    passed: "Сдано",
    failed: "Пока не сдано",
    submitTest: "Отправить тест",
    shuffleHint: "Вопросы в случайном порядке.",
    markDone: "Отметить главу",
    done: "Готово",
    overlayHint: "В Практике включите Структуру · FVG · Order Blocks (подсказка обучения, не сигнал).",
    planTitle: "Шаблон торгового плана",
    planSave: "Сохранить план локально",
    planExport: "Экспорт плана JSON",
    homeCard: "Обучение трейдингу – курс для начинающих →",
    stageOf: "Ступень {n}",
    navLearn: "Обучение",
    free: "бесплатно и open source",
  },
  pt: {
    title: "Aprender trading – curso para iniciantes",
    lead: "Dez etapas do básico da exchange à estrutura de mercado, ao order flow e aos padrões de gráfico e velas. Conceitos para ler gráficos – sem sinais.",
    disclaimer:
      "Estes conceitos ajudam a ler gráficos. Nem sempre funcionam. Não são sinais de trading nem recomendações de compra/venda. Pratique sempre com stop e risco fixo.",
    progress: "{x} de {y} capítulos",
    stages: "Etapas",
    stageTest: "Teste da etapa",
    takeaway: "Resumo",
    mistake: "Erro comum",
    quiz: "Mini quiz",
    check: "Verificar",
    correct: "Correto.",
    wrong: "Não exatamente.",
    practice: "Praticar no Replay →",
    calcPos: "Calcular tamanho da posição →",
    nextStage: "Próxima etapa →",
    prevStage: "← Etapa anterior",
    overview: "← Visão do curso",
    startStage: "Abrir etapa →",
    chapters: "Capítulos",
    lexicon: "Léxico A–Z",
    lexiconSearch: "Buscar termo…",
    exportProg: "Exportar progresso",
    importProg: "Importar progresso",
    importOk: "Progresso importado.",
    importBad: "Não é um export Lotwise de learn/journal.",
    passNeed: "Aprovação ≥80%",
    yourScore: "Sua pontuação: {score}%",
    passed: "Aprovado",
    failed: "Ainda não aprovado",
    submitTest: "Enviar teste",
    shuffleHint: "Perguntas em ordem aleatória.",
    markDone: "Marcar capítulo feito",
    done: "Feito",
    overlayHint: "Na Prática ative Estrutura · FVG · Order Blocks (ajuda de aprendizado, não sinal).",
    planTitle: "Modelo de plano de trading",
    planSave: "Salvar plano localmente",
    planExport: "Exportar plano JSON",
    homeCard: "Aprender trading – curso para iniciantes →",
    stageOf: "Etapa {n}",
    navLearn: "Aprender",
    free: "grátis e código aberto",
  },
};

/* v4.0.0: 4-step learning plan for chart & candle patterns on the course start page */
const PLAN4 = {
  en: { planTitle: "Your pattern plan in 4 steps", plan1: "Learn: read stage 10 – every pattern with a Long and a Short picture from real candles.", plan2: "Recognise: cheat sheet and “Recognise patterns”, until you know the rule cards.", plan3: "Practise: Replay with the “Patterns” layer, then the “50 patterns” round.", plan4: "Plan: entry, stop and target only as a learning plan in the calculator – then months of paper trading before real money.", planSheet: "Cheat sheet & practice" },
  de: { planTitle: "Dein Muster-Lernplan in 4 Schritten", plan1: "Lernen: Stufe 10 lesen – jedes Muster mit Long- und Short-Bild aus echten Kerzen.", plan2: "Erkennen: Spickzettel und „Muster erkennen“, bis du die Regelkarten kennst.", plan3: "Üben: Replay mit dem Overlay „Muster“, danach die Runde „50 Muster“.", plan4: "Planen: Einstieg, Stopp und Ziel nur als Lernplan im Rechner – danach monatelang Papertrading, bevor echtes Geld ins Spiel kommt.", planSheet: "Spickzettel & Übung" },
  tr: { planTitle: "4 adımda formasyon öğrenme planın", plan1: "Öğren: 10. aşamayı oku – her formasyon gerçek mumlardan Long ve Short resmiyle.", plan2: "Tanı: kural kartlarını bilene kadar kopya kâğıdı ve “Formasyon tanı”.", plan3: "Alıştır: “Formasyonlar” katmanıyla Replay, sonra “50 formasyon” turu.", plan4: "Planla: giriş, stop ve hedef yalnızca hesaplayıcıda öğrenme planı olarak – gerçek paradan önce aylarca kâğıt üzerinde işlem.", planSheet: "Kopya kâğıdı ve alıştırma" },
  ar: { planTitle: "خطة تعلّم الأنماط في 4 خطوات", plan1: "تعلّم: اقرأ المرحلة 10 – كل نمط بصورة شراء وصورة بيع من شموع حقيقية.", plan2: "تعرّف: ورقة المراجعة و«تعرّف على الأنماط» حتى تعرف بطاقات القواعد.", plan3: "تمرّن: Replay مع طبقة «الأنماط»، ثم جولة «50 نمطًا».", plan4: "خطّط: الدخول والوقف والهدف كخطة تعلّم في الحاسبة فقط – ثم أشهر من التداول الورقي قبل المال الحقيقي.", planSheet: "ورقة المراجعة والتمرين" },
  es: { planTitle: "Tu plan de patrones en 4 pasos", plan1: "Aprender: lee la etapa 10 – cada patrón con imagen Long y Short de velas reales.", plan2: "Reconocer: chuleta y “Reconocer patrones” hasta que conozcas las fichas de reglas.", plan3: "Practicar: Replay con la capa “Patrones” y luego la ronda “50 patrones”.", plan4: "Planificar: entrada, stop y objetivo solo como plan de aprendizaje en la calculadora – luego meses de paper trading antes de dinero real.", planSheet: "Chuleta y práctica" },
  ru: { planTitle: "План изучения паттернов в 4 шага", plan1: "Учить: прочитай ступень 10 – каждый паттерн с картинкой Long и Short из реальных свечей.", plan2: "Узнавать: шпаргалка и «Узнай паттерн», пока не выучишь карточки правил.", plan3: "Тренировать: Replay со слоем «Паттерны», затем раунд «50 паттернов».", plan4: "Планировать: вход, стоп и цель только как учебный план в калькуляторе – затем месяцы бумажной торговли до реальных денег.", planSheet: "Шпаргалка и практика" },
  pt: { planTitle: "Seu plano de padrões em 4 passos", plan1: "Aprender: leia a etapa 10 – cada padrão com imagem Long e Short de velas reais.", plan2: "Reconhecer: cola e “Reconhecer padrões” até conhecer os cartões de regras.", plan3: "Praticar: Replay com a camada “Padrões” e depois a rodada “50 padrões”.", plan4: "Planejar: entrada, stop e alvo só como plano de aprendizagem na calculadora – depois meses de paper trading antes de dinheiro real.", planSheet: "Cola e prática" },
};
for (const l of LANGS) Object.assign(UI[l], PLAN4[l]);

function L(map) {
  const o = {};
  for (const lang of LANGS) o[lang] = map[lang] != null ? map[lang] : map.en;
  return o;
}

function ch(id, fig, fields) {
  return {
    id,
    fig,
    title: L(fields.title),
    lead: L(fields.lead),
    body: L(fields.body),
    takeaway: L(fields.takeaway),
    mistake: L(fields.mistake),
    longLbl: L(fields.longLbl),
    shortLbl: L(fields.shortLbl),
    practice: fields.practice !== false,
    calc: !!fields.calc,
    quiz: (fields.quiz || []).map((q) => ({
      q: L(q.q),
      a: q.a.map((opt) => L(opt)),
      c: q.c,
      x: L(q.x),
    })),
  };
}

function stageMeta(n, titles, leads, chapterIds) {
  return {
    n,
    title: L(titles),
    lead: L(leads),
    chapters: chapterIds,
  };
}

// —— Stage titles ——
const STAGES = [
  stageMeta(
    1,
    {
      en: "Basics",
      de: "Grundlagen",
      tr: "Temeller",
      ar: "الأساسيات",
      es: "Fundamentos",
      ru: "Основы",
      pt: "Fundamentos",
    },
    {
      en: "Spot vs futures, orders, fees, book, margin, funding.",
      de: "Spot vs Futures, Orders, Gebühren, Orderbuch, Margin, Funding.",
      tr: "Spot vs futures, emirler, ücretler, defter, margin, funding.",
      ar: "Spot مقابل العقود، الأوامر، الرسوم، الدفتر، الهامش، التمويل.",
      es: "Spot vs futuros, órdenes, comisiones, libro, margen, funding.",
      ru: "Spot vs фьючерсы, ордера, комиссии, стакан, маржа, funding.",
      pt: "Spot vs futuros, ordens, taxas, book, margem, funding.",
    },
    ["1.1", "1.2", "1.3", "1.4", "1.5", "1.6", "1.7"]
  ),
  stageMeta(
    2,
    {
      en: "Chart reading",
      de: "Chart lesen",
      tr: "Grafik okuma",
      ar: "قراءة الرسم",
      es: "Lectura de gráficos",
      ru: "Чтение графика",
      pt: "Leitura de gráficos",
    },
    {
      en: "Candles, timeframes, patterns, S/R, trends, volume.",
      de: "Kerzen, Timeframes, Muster, S/R, Trends, Volumen.",
      tr: "Mumlar, zaman dilimleri, formasyonlar, S/R, trend, hacim.",
      ar: "الشموع والأطر الزمنية والأنماط والدعم/المقاومة والاتجاه والحجم.",
      es: "Velas, marcos temporales, patrones, S/R, tendencia, volumen.",
      ru: "Свечи, таймфреймы, паттерны, S/R, тренд, объём.",
      pt: "Candles, timeframes, padrões, S/R, tendência, volume.",
    },
    ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6"]
  ),
  stageMeta(
    3,
    {
      en: "Indicators (limits)",
      de: "Indikatoren (Grenzen)",
      tr: "Göstergeler (sınırlar)",
      ar: "المؤشرات (حدودها)",
      es: "Indicadores (límites)",
      ru: "Индикаторы (пределы)",
      pt: "Indicadores (limites)",
    },
    {
      en: "MA, RSI, MACD, VWAP, ATR, Bollinger – and why not ten at once.",
      de: "MA, RSI, MACD, VWAP, ATR, Bollinger – und warum nicht zehn gleichzeitig.",
      tr: "MA, RSI, MACD, VWAP, ATR, Bollinger – ve neden on taneyi birden kullanmamalı.",
      ar: "MA وRSI وMACD وVWAP وATR وBollinger – ولماذا لا تستخدم عشرة دفعة واحدة.",
      es: "MA, RSI, MACD, VWAP, ATR, Bollinger – y por qué no diez a la vez.",
      ru: "MA, RSI, MACD, VWAP, ATR, Bollinger – и почему не десять сразу.",
      pt: "MA, RSI, MACD, VWAP, ATR, Bollinger – e por que não dez de uma vez.",
    },
    ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7"]
  ),
  stageMeta(
    4,
    {
      en: "Market structure & Smart Money",
      de: "Marktstruktur & Smart Money",
      tr: "Piyasa yapısı & Smart Money",
      ar: "هيكل السوق وSmart Money",
      es: "Estructura de mercado y Smart Money",
      ru: "Структура рынка и Smart Money",
      pt: "Estrutura de mercado e Smart Money",
    },
    {
      en: "Swings, BOS, CHoCH, liquidity, FVG, Order Blocks, premium/discount, study flow.",
      de: "Swings, BOS, CHoCH, Liquidität, FVG, Order Blocks, Premium/Discount, Lernfluss.",
      tr: "Swing, BOS, CHoCH, likidite, FVG, Order Block, premium/discount, çalışma akışı.",
      ar: "Swings وBOS وCHoCH والسيولة وFVG وOrder Blocks وPremium/Discount ومسار الدراسة.",
      es: "Swings, BOS, CHoCH, liquidez, FVG, Order Blocks, premium/discount, flujo de estudio.",
      ru: "Swings, BOS, CHoCH, ликвидность, FVG, Order Blocks, premium/discount, учебный поток.",
      pt: "Swings, BOS, CHoCH, liquidez, FVG, Order Blocks, premium/discount, fluxo de estudo.",
    },
    ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7", "4.7b", "4.8", "4.9"]
  ),
  stageMeta(
    5,
    {
      en: "Supply & Demand",
      de: "Supply & Demand",
      tr: "Arz & Talep",
      ar: "العرض والطلب",
      es: "Oferta y demanda",
      ru: "Спрос и предложение",
      pt: "Oferta e demanda",
    },
    {
      en: "Supply and demand zones: the 4 patterns, drawing a zone, good vs weak zones, trade plan, S&D vs OB vs FVG, invalid zones.",
      de: "Angebots- und Nachfragezonen: die 4 Muster, Zone zeichnen, gute vs schwache Zone, Trade-Plan, S&D vs OB vs FVG, ungültige Zonen.",
      tr: "Arz ve talep bölgeleri: 4 formasyon, bölge çizmek, iyi ve zayıf bölge, işlem planı, S&D vs OB vs FVG, geçersiz bölgeler.",
      ar: "مناطق العرض والطلب: الأنماط الأربعة، رسم المنطقة، المنطقة الجيدة والضعيفة، خطة الصفقة، S&D مقابل OB وFVG، المناطق الملغاة.",
      es: "Zonas de oferta y demanda: los 4 patrones, dibujar una zona, zona buena vs débil, plan de trade, S&D vs OB vs FVG, zonas inválidas.",
      ru: "Зоны спроса и предложения: 4 паттерна, как рисовать зону, сильная и слабая зона, план сделки, S&D vs OB vs FVG, недействительные зоны.",
      pt: "Zonas de oferta e demanda: os 4 padrões, desenhar uma zona, zona boa vs fraca, plano de trade, S&D vs OB vs FVG, zonas inválidas.",
    },
    ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7"]
  ),
  stageMeta(
    6,
    {
      en: "Sessions & context",
      de: "Sessions & Kontext",
      tr: "Seanslar & bağlam",
      ar: "الجلسات والسياق",
      es: "Sesiones y contexto",
      ru: "Сессии и контекст",
      pt: "Sessões e contexto",
    },
    {
      en: "Sessions, economic events, BTC correlation, gold & silver.",
      de: "Sessions, Wirtschaftsdaten, BTC-Korrelation, Gold & Silber.",
      tr: "Seanslar, ekonomik olaylar, BTC korelasyonu, altın ve gümüş.",
      ar: "الجلسات والأحداث الاقتصادية وارتباط BTC والذهب والفضة.",
      es: "Sesiones, eventos económicos, correlación BTC, oro y plata.",
      ru: "Сессии, экономкалендарь, корреляция BTC, золото и серебро.",
      pt: "Sessões, eventos econômicos, correlação BTC, ouro e prata.",
    },
    ["6.1", "6.2", "6.3", "6.4"]
  ),
  stageMeta(
    7,
    {
      en: "Risk, plan & psychology",
      de: "Risiko, Plan & Psychologie",
      tr: "Risk, plan & psikoloji",
      ar: "المخاطر والخطة وعلم النفس",
      es: "Riesgo, plan y psicología",
      ru: "Риск, план и психология",
      pt: "Risco, plano e psicologia",
    },
    {
      en: "R:R, expectancy, limits, trading plan, journal, replay, psychology, position size.",
      de: "R:R, Erwartungswert, Limits, Trading-Plan, Journal, Replay, Psychologie, Positionsgröße.",
      tr: "R:R, beklenen değer, limitler, plan, günlük, replay, psikoloji, pozisyon büyüklüğü.",
      ar: "R:R والتوقع والحدود وخطة التداول واليومية وReplay وعلم النفس وحجم المركز.",
      es: "R:R, esperanza, límites, plan, diario, replay, psicología, tamaño de posición.",
      ru: "R:R, матожидание, лимиты, план, журнал, replay, психология, размер позиции.",
      pt: "R:R, expectativa, limites, plano, diário, replay, psicologia, tamanho da posição.",
    },
    ["7.1", "7.2", "7.3", "7.4", "7.5", "7.6", "7.7"]
  ),
  stageMeta(
    8,
    {
      en: "Safety",
      de: "Sicherheit",
      tr: "Güvenlik",
      ar: "الأمان",
      es: "Seguridad",
      ru: "Безопасность",
      pt: "Segurança",
    },
    {
      en: "Scams, 2FA, API keys, only risk money you can afford to lose.",
      de: "Betrug, 2FA, API-Schlüssel, nur Geld riskieren, dessen Verlust du verkraftest.",
      tr: "Dolandırıcılık, 2FA, API anahtarları; yalnızca kaybedebileceğin parayı riske at.",
      ar: "الاحتيال و2FA ومفاتيح API؛ خاطر فقط بما يمكنك تحمّل خسارته.",
      es: "Estafas, 2FA, claves API; solo arriesga dinero que puedas perder.",
      ru: "Мошенничество, 2FA, API-ключи; рискуйте только посильными деньгами.",
      pt: "Golpes, 2FA, chaves API; arrisque só o que pode perder.",
    },
    ["8.1", "8.2", "8.3", "8.4"]
  ),
  stageMeta(
    9,
    {
      en: "Order flow & volume",
      de: "Order Flow & Volumen",
      tr: "Emir akışı ve hacim",
      ar: "تدفق الأوامر والحجم",
      es: "Order flow y volumen",
      ru: "Поток ордеров и объём",
      pt: "Order flow e volume",
    },
    {
      en: "Volume profile, VWAP, footprint, delta & CVD, imbalance, absorption, order book and spoofing suspicion, liquidations, options basics, macro dates and honest backtesting – what they show and where they stop.",
      de: "Volumenprofil, VWAP, Footprint, Delta & CVD, Imbalance, Absorption, Orderbuch und Spoofing-Verdacht, Liquidationen, Optionen-Grundlagen, Makro-Termine und ehrliches Backtesten – was sie zeigen und wo ihre Grenzen liegen.",
      tr: "Hacim profili, VWAP, footprint, delta ve CVD, dengesizlik, emilim, emir defteri ve spoofing şüphesi, likidasyonlar, opsiyon temelleri, makro tarihler ve dürüst backtest – ne gösterirler, sınırları nerede.",
      ar: "ملف الحجم وVWAP وFootprint والدلتا وCVD وعدم التوازن والامتصاص ودفتر الأوامر والاشتباه في الـSpoofing والتصفيات وأساسيات الخيارات والمواعيد الاقتصادية والاختبار الرجعي الصادق – ماذا تُظهر وأين تنتهي حدودها.",
      es: "Perfil de volumen, VWAP, footprint, delta y CVD, desequilibrio, absorción, libro de órdenes y sospecha de spoofing, liquidaciones, opciones básicas, fechas macro y backtesting honesto: qué muestran y dónde están sus límites.",
      ru: "Профиль объёма, VWAP, футпринт, дельта и CVD, дисбаланс, поглощение, стакан и подозрение на спуфинг, ликвидации, основы опционов, макро-даты и честный бэктест – что они показывают и где их пределы.",
      pt: "Perfil de volume, VWAP, footprint, delta e CVD, desequilíbrio, absorção, livro de ofertas e suspeita de spoofing, liquidações, opções básicas, datas macro e backtest honesto – o que mostram e onde param.",
    },
    ["9.1", "9.2", "9.3", "9.4", "9.5", "9.6", "9.7", "9.8", "9.9", "9.10", "9.11", "9.12"]
  ),
  stageMeta(
    10,
    {
      en: "Chart & candle patterns",
      de: "Chart- & Kerzenmuster",
      tr: "Grafik ve mum formasyonları",
      ar: "أنماط الرسم والشموع",
      es: "Patrones de gráfico y de velas",
      ru: "Графические и свечные паттерны",
      pt: "Padrões gráficos e de candles",
    },
    {
      en: "Overview and rules (10.1–10.6), then one lesson per chart pattern (10.7–10.17) and per important candle pattern (10.18–10.28) – each with a rule card, a Long AND a Short picture from real candles, a quiz and a Replay exercise.",
      de: "Überblick und Regeln (10.1–10.6), dann eine eigene Lektion je Chartmuster (10.7–10.17) und je wichtigem Kerzenmuster (10.18–10.28) – jede mit Regelkarte, Long- UND Short-Bild aus echten Kerzen, Quiz und Replay-Übung.",
      tr: "Genel bakış ve kurallar (10.1–10.6), ardından her grafik formasyonu (10.7–10.17) ve her önemli mum formasyonu (10.18–10.28) için ayrı bir ders – her biri kural kartı, gerçek mumlardan Long VE Short resmi, test ve Replay alıştırmasıyla.",
      ar: "نظرة عامة وقواعد (10.1–10.6)، ثم درس مستقل لكل نمط رسم (10.7–10.17) ولكل نمط شموع مهم (10.18–10.28) – لكل منها بطاقة قواعد وصورة Long وصورة Short من شموع حقيقية واختبار وتمرين في Replay.",
      es: "Visión general y reglas (10.1–10.6), luego una lección propia por cada patrón de gráfico (10.7–10.17) y por cada patrón de velas importante (10.18–10.28), cada una con tarjeta de reglas, imagen long Y short de velas reales, test y ejercicio en Replay.",
      ru: "Обзор и правила (10.1–10.6), затем отдельный урок для каждого графического паттерна (10.7–10.17) и каждого важного свечного паттерна (10.18–10.28) – с карточкой правил, картинкой лонг И шорт из реальных свечей, тестом и упражнением в Replay.",
      pt: "Visão geral e regras (10.1–10.6), depois uma lição própria para cada padrão gráfico (10.7–10.17) e cada padrão de candle importante (10.18–10.28) – cada uma com cartão de regras, imagem long E short de candles reais, teste e exercício no Replay.",
    },
    ["10.1", "10.2", "10.3", "10.4", "10.5", "10.6"].concat(PAT_LESSONS.ids)
  ),
];

// —— Chapter content, stage tests and lexicon live in scripts/learn-content/*.mjs ——
// Chapter format: { id, fig, practice?, calc?, c:[i,i], en:{t,l,b,k,m,L,S,q:[[question,[a,b,c],explanation],…]}, de, tr, ar, es, ru, pt }
const CONTENT = path.join(__dirname, "learn-content");
async function load(name) {
  return (await import(pathToFileURL(path.join(CONTENT, name)).href)).default;
}

function fromLangs(item, pick) {
  const o = {};
  for (const lang of LANGS) {
    const src = item[lang];
    if (!src) throw new Error("Missing language " + lang + " in " + (item.id || JSON.stringify(item).slice(0, 60)));
    o[lang] = pick(src);
  }
  return o;
}

function buildChapter(raw) {
  const nq = raw.en.q.length;
  if (!Array.isArray(raw.c) || raw.c.length !== nq) throw new Error(raw.id + ": c must list the correct index of each quiz question");
  const quiz = [];
  for (let i = 0; i < nq; i++) {
    quiz.push({
      q: fromLangs(raw, (s) => s.q[i][0]),
      a: [0, 1, 2].map((j) => fromLangs(raw, (s) => s.q[i][1][j])),
      c: raw.c[i],
      x: fromLangs(raw, (s) => s.q[i][2]),
    });
  }
  return {
    id: raw.id,
    fig: raw.fig,
    title: fromLangs(raw, (s) => s.t),
    lead: fromLangs(raw, (s) => s.l),
    body: fromLangs(raw, (s) => s.b),
    takeaway: fromLangs(raw, (s) => s.k),
    mistake: fromLangs(raw, (s) => s.m),
    longLbl: fromLangs(raw, (s) => s.L),
    shortLbl: fromLangs(raw, (s) => s.S),
    practice: raw.practice !== false,
    calc: !!raw.calc,
    quiz,
  };
}

function buildTest(stage, list) {
  return list.map((raw, i) => {
    const item = {
      id: "s" + stage + "-t" + i,
      q: fromLangs(raw, (s) => s[0]),
      a: [0, 1, 2].map((j) => fromLangs(raw, (s) => s[1][j])),
      c: raw.c,
      x: fromLangs(raw, (s) => s[2]),
    };
    if (raw.fig) item.fig = raw.fig;
    return item;
  });
}

const CHAPTERS = {};
for (let n = 1; n <= 10; n++) {
  for (const raw of await load("stage" + n + ".mjs")) CHAPTERS[raw.id] = buildChapter(raw);
}
for (const st of STAGES) {
  for (const id of st.chapters) if (!CHAPTERS[id]) throw new Error("Stage " + st.n + " lists missing chapter " + id);
}
if (Object.keys(CHAPTERS).length !== STAGES.reduce((a, s) => a + s.chapters.length, 0)) throw new Error("Chapter count does not match stage lists");

const T = { ...(await load("tests1-4.mjs")), ...(await load("tests5.mjs")), ...(await load("tests6-8.mjs")), ...(await load("tests9.mjs")), ...(await load("tests10.mjs")) };
const stageTests = {};
for (const st of STAGES) {
  const list = T[st.n] || [];
  if (list.length < 8 || list.length > 10) throw new Error("Stage " + st.n + " test needs 8–10 questions, has " + list.length);
  if (list.filter((q) => q.fig).length < 3) throw new Error("Stage " + st.n + " test needs at least 3 image questions");
  stageTests[st.n] = buildTest(st.n, list);
}

const lexicon = (await load("lexicon.mjs")).map(([term, def]) => {
  for (const lang of LANGS) if (!def[lang]) throw new Error("Lexicon " + term + " misses " + lang);
  return { term, def };
}).sort((a, b) => a.term.toLowerCase().localeCompare(b.term.toLowerCase(), "en"));

const COURSE = {
  version: "1.8.1",
  ui: UI,
  stages: STAGES,
  chapters: CHAPTERS,
  lexicon,
  stageTests,
};

const banner = "/* Generated by scripts/gen-learn-course.mjs from scripts/learn-content/ – do not edit by hand */\n";
const out =
  banner +
  "(function (root) {\n" +
  "  var COURSE = " +
  JSON.stringify(COURSE) +
  ";\n" +
  "  if (typeof module !== 'undefined' && module.exports) module.exports = COURSE;\n" +
  "  root.LotwiseLearnCourse = COURSE;\n" +
  "})(typeof globalThis !== 'undefined' ? globalThis : this);\n";

fs.writeFileSync(OUT, out);
console.log("Wrote", OUT, "chapters:", Object.keys(CHAPTERS).length, "tests:", Object.values(stageTests).map((t) => t.length).join("/"), "bytes:", out.length);
