/**
 * Generate /de|tr|ar|es|ru|pt/… HTML from English src pages.
 */
import vm from "node:vm";
import path from "node:path";
import { applyChrome } from "./chrome.mjs";
import { TRUST_SPECS } from "./gen-trust-pages.mjs";

import { ORIGIN as SITE } from "./site-config.mjs";

export const LOCALES = ["de", "tr", "ar", "es", "ru", "pt"];

/** Path segment → <html lang> */
export function htmlLangAttr(lang) {
  if (lang === "pt") return "pt-BR";
  return lang;
}

/** Alternate link tags: hreflang value + path language id */
const HREFLANG_ROWS = [
  { h: "en", pathLang: "en" },
  { h: "de", pathLang: "de" },
  { h: "tr", pathLang: "tr" },
  { h: "ar", pathLang: "ar" },
  { h: "es", pathLang: "es" },
  { h: "ru", pathLang: "ru" },
  { h: "pt-BR", pathLang: "pt" },
  { h: "x-default", pathLang: "en" },
];

const LANG_ARIA = {
  en: "Language",
  de: "Sprache",
  tr: "Dil",
  ar: "اللغة",
  es: "Idioma",
  ru: "Язык",
  pt: "Idioma",
};

const LANG_SELECT = (enPath, current) => {
  const aria = LANG_ARIA[current] || LANG_ARIA.en;
  const opts = [
    ["en", "en", "English"],
    ["de", "de", "Deutsch"],
    ["tr", "tr", "Türkçe"],
    ["ar", "ar", "العربية"],
    ["es", "es", "Español"],
    ["ru", "ru", "Русский"],
    ["pt", "pt-BR", "Português (Brasil)"],
  ]
    .map(([id, hl, label]) => {
      const sel = id === current ? " selected" : "";
      return `<option value="${id}" lang="${hl}" hreflang="${hl}"${sel}>${label}</option>`;
    })
    .join("");
  return `<div class="lang"><label class="lang-label"><span class="visually-hidden">${aria}</span>` +
    `<select id="langSelect" class="lang-select" aria-label="${aria}" data-i18n-aria="langAria" data-en-path="${enPath}">${opts}</select></label></div>`;
};

export const PAGE_SPECS = [
  {
    src: "index.html",
    key: "home",
    enPath: "/",
    meta: {
      en: {
        title: "Lotwise – Learn. Practice. Improve. Learn trading without risking real money",
        description:
          "Lotwise: learn trading without risking real money. Position size calculator and risk management, paper trading with virtual money, historical chart replay and a trading journal. Free, no login, no API keys, data stays in your browser.",
      },
      de: {
        title: "Lotwise – Learn. Practice. Improve. Trading lernen ohne echtes Geld zu riskieren",
        description:
          "Lotwise: Trading lernen, ohne echtes Geld zu riskieren. Positionsgrößen-Rechner und Risikomanagement, Paper Trading mit virtuellem Geld, historisches Chart-Replay und Trading-Journal. Kostenlos, ohne Login, ohne API-Keys, Daten bleiben im Browser.",
      },
      tr: {
        title: "Lotwise – Learn. Practice. Improve. Gerçek parayı riske atmadan trading öğrenin",
        description:
          "Lotwise: gerçek parayı riske atmadan trading öğrenin. Pozisyon büyüklüğü hesaplayıcı ve risk yönetimi, sanal parayla kâğıt işlem, geçmiş grafik tekrarı ve işlem günlüğü. Ücretsiz, giriş yok, API anahtarı yok, veriler tarayıcınızda kalır.",
      },
      ar: {
        title: "Lotwise – Learn. Practice. Improve. تعلّم التداول دون المخاطرة بأموال حقيقية",
        description:
          "Lotwise: تعلّم التداول دون المخاطرة بأموال حقيقية. حاسبة حجم المركز وإدارة المخاطر، تداول ورقي بأموال افتراضية، إعادة تشغيل الرسوم البيانية التاريخية ويومية تداول. مجاني، بلا تسجيل، بلا مفاتيح API، وبياناتك تبقى في متصفحك.",
      },
      es: {
        title: "Lotwise – Learn. Practice. Improve. Aprende trading sin arriesgar dinero real",
        description:
          "Lotwise: aprende trading sin arriesgar dinero real. Calculadora de tamaño de posición y gestión del riesgo, paper trading con dinero virtual, replay de gráficos históricos y diario de trading. Gratis, sin login, sin claves API, tus datos se quedan en tu navegador.",
      },
      ru: {
        title: "Lotwise – Learn. Practice. Improve. Учитесь трейдингу без риска для реальных денег",
        description:
          "Lotwise: учитесь трейдингу без риска для реальных денег. Калькулятор размера позиции и риск-менеджмент, бумажная торговля на виртуальные деньги, replay исторических графиков и торговый журнал. Бесплатно, без входа, без API-ключей, данные остаются в браузере.",
      },
      pt: {
        title: "Lotwise – Learn. Practice. Improve. Aprenda trading sem arriscar dinheiro real",
        description:
          "Lotwise: aprenda trading sem arriscar dinheiro real. Calculadora de tamanho de posição e gestão de risco, paper trading com dinheiro virtual, replay de gráficos históricos e diário de trading. Grátis, sem login, sem chaves de API, seus dados ficam no navegador.",
      },
    },
  },
  {
    src: path.join("calculator", "index.html"),
    key: "calc",
    enPath: "/calculator/",
    meta: {
      en: {
        title: "Lotwise – Free Position Size Calculator for Crypto Futures",
        description:
          "Lotwise: free position size calculator for crypto futures (Long and Short). Risk/reward, PnL and break-even with fees and slippage, plus short lessons on risk management.",
      },
      de: {
        title: "Lotwise – Kostenloser Positionsgrößen-Rechner für Crypto-Futures",
        description:
          "Lotwise: kostenloser Positionsgrößen-Rechner für Crypto-Futures (Long und Short). Risk/Reward, PnL und Break-even mit Gebühren und Slippage, plus kurze Lektionen zum Risikomanagement.",
      },
      tr: {
        title: "Lotwise – Kripto Vadeli İşlemler için Ücretsiz Pozisyon Hesaplayıcı",
        description:
          "Lotwise: kripto vadeli işlemler için ücretsiz pozisyon büyüklüğü hesaplayıcı (Long ve Short). Risk/ödül, kâr/zarar ve başabaş; komisyon ve kayma dahil, kısa risk yönetimi dersleri.",
      },
      ar: {
        title: "Lotwise – حاسبة حجم المركز المجانية لعقود العملات المشفرة الآجلة",
        description:
          "Lotwise: حاسبة مجانية لحجم المركز في العقود الآجلة (Long و Short). المخاطرة/العائد والربح/الخسارة ونقطة التعادل مع الرسوم والانزلاق، ودروس قصيرة لإدارة المخاطر.",
      },
      es: {
        title: "Lotwise – Calculadora gratuita de tamaño de posición para futuros cripto",
        description:
          "Lotwise: calculadora gratuita de tamaño de posición para futuros cripto (Long y Short). Riesgo/recompensa, PnL y break-even con comisiones y deslizamiento, más lecciones breves de gestión del riesgo.",
      },
      ru: {
        title: "Lotwise – Бесплатный калькулятор размера позиции для криптофьючерсов",
        description:
          "Lotwise: бесплатный калькулятор размера позиции для криптофьючерсов (Long и Short). Риск/доходность, PnL и безубыток с комиссиями и проскальзыванием, короткие уроки по риск-менеджменту.",
      },
      pt: {
        title: "Lotwise – Calculadora gratuita de tamanho de posição para futuros cripto",
        description:
          "Lotwise: calculadora gratuita de tamanho de posição para futuros cripto (Long e Short). Risco/retorno, PnL e break-even com taxas e slippage, mais lições curtas de gestão de risco.",
      },
    },
  },
  {
    src: path.join("trade", "index.html"),
    key: "trade",
    enPath: "/trade/",
    meta: {
      en: {
        title: "Lotwise Practice – Paper Trading with Live Charts and Replay",
        description:
          "Practice crypto futures trading with virtual money: live charts from Binance and OKX, paper trading with fees, slippage and funding, and chart replay of past markets. No login, no real orders.",
      },
      de: {
        title: "Lotwise Üben – Paper Trading mit Live-Charts und Replay",
        description:
          "Crypto-Futures mit virtuellem Geld üben: Live-Charts von Binance und OKX, Paper Trading mit Gebühren, Slippage und Funding sowie Chart-Replay. Kein Login, keine echten Orders.",
      },
      tr: {
        title: "Lotwise Pratik – Canlı Grafik ve Replay ile Kâğıt İşlem",
        description:
          "Sanal parayla kripto vadeli pratik: Binance ve OKX canlı grafikler, komisyon/kayma/funding ile kâğıt işlem ve geçmiş piyasa tekrarı. Giriş yok, gerçek emir yok.",
      },
      ar: {
        title: "Lotwise تدريب – تداول ورقي مع رسوم بيانية مباشرة وإعادة التشغيل",
        description:
          "تدرّب على العقود الآجلة بأموال افتراضية: رسوم بيانية مباشرة من Binance وOKX، تداول ورقي مع رسوم وانزلاق وتمويل، وإعادة تشغيل الأسواق السابقة. بلا تسجيل وبلا أوامر حقيقية.",
      },
      es: {
        title: "Lotwise Práctica – Paper trading con gráficos en vivo y Replay",
        description:
          "Practica futuros cripto con dinero virtual: gráficos en vivo de Binance y OKX, paper trading con comisiones, deslizamiento y funding, y replay de mercados pasados. Sin login ni órdenes reales.",
      },
      ru: {
        title: "Lotwise Практика – бумажная торговля с живыми графиками и Replay",
        description:
          "Практика криптофьючерсов на виртуальные деньги: живые графики Binance и OKX, бумажная торговля с комиссиями, проскальзыванием и funding, а также replay прошлых рынков. Без входа и без реальных ордеров.",
      },
      pt: {
        title: "Lotwise Prática – Paper trading com gráficos ao vivo e Replay",
        description:
          "Pratique futuros cripto com dinheiro virtual: gráficos ao vivo da Binance e OKX, paper trading com taxas, slippage e funding, e replay de mercados passados. Sem login e sem ordens reais.",
      },
    },
  },
  {
    src: path.join("journal", "index.html"),
    key: "journal",
    enPath: "/journal/",
    meta: {
      en: {
        title: "Lotwise Journal – Real-Trade Log & Psychology",
        description:
          "Log real trades on this device only. Checklists, rule-break costs and stats. No login, no server.",
      },
      de: {
        title: "Lotwise Journal – Echte Trades & Psychologie",
        description:
          "Echte Trades nur auf diesem Gerät speichern. Checklisten, Kosten von Regelbrüchen und Statistik. Kein Login, kein Server.",
      },
      tr: {
        title: "Lotwise Günlük – Gerçek İşlem Kaydı ve Psikoloji",
        description:
          "Gerçek işlemleri yalnızca bu cihazda kaydedin. Kontrol listeleri, kural ihlali maliyeti ve istatistik. Giriş yok, sunucu yok.",
      },
      ar: {
        title: "Lotwise اليومية – سجل صفقات حقيقية وعلم نفس",
        description:
          "سجّل الصفقات الحقيقية على هذا الجهاز فقط. قوائم تحقق وتكلفة كسر القواعد وإحصاءات. بلا تسجيل وبلا خادم.",
      },
      es: {
        title: "Lotwise Diario – Registro de trades reales y psicología",
        description:
          "Registra trades reales solo en este dispositivo. Listas de control, coste de romper reglas y estadísticas. Sin login ni servidor.",
      },
      ru: {
        title: "Lotwise Журнал – реальные сделки и психология",
        description:
          "Записывайте реальные сделки только на этом устройстве. Чек-листы, цена нарушения правил и статистика. Без входа и без сервера.",
      },
      pt: {
        title: "Lotwise Diário – registro de trades reais e psicologia",
        description:
          "Registre trades reais só neste dispositivo. Checklists, custo de quebrar regras e estatísticas. Sem login e sem servidor.",
      },
    },
  },
  {
    src: path.join("markets", "index.html"),
    key: "markets",
    enPath: "/markets/",
    meta: {
      en: {
        title: "Lotwise – Markets today (Gold & Crypto)",
        description:
          "Daily facts for BTC, ETH, gold and silver: price, prior-day and session highs/lows, US calendar. Information only – no signals.",
      },
      de: {
        title: "Lotwise – Markt heute (Gold & Krypto)",
        description:
          "Tägliche Fakten zu BTC, ETH, Gold und Silber: Preis, Vortag- und Session-Hoch/Tief, US-Kalender. Nur Information – keine Signale.",
      },
      tr: {
        title: "Lotwise – Piyasa bugün (Altın & Kripto)",
        description:
          "BTC, ETH, altın ve gümüş için günlük bilgiler: fiyat, önceki gün ve seans yüksek/düşük, ABD takvimi. Yalnızca bilgi – sinyal yok.",
      },
      ar: {
        title: "Lotwise – الأسواق اليوم (الذهب والعملات المشفرة)",
        description:
          "حقائق يومية عن BTC وETH والذهب والفضة: السعر وأعلى/أدنى اليوم السابق والجلسات وتقويم الولايات المتحدة. للمعلومات فقط – بلا إشارات.",
      },
      es: {
        title: "Lotwise – Mercados hoy (oro y cripto)",
        description:
          "Datos diarios de BTC, ETH, oro y plata: precio, máx./mín. del día anterior y de sesión, calendario de EE. UU. Solo información – sin señales.",
      },
      ru: {
        title: "Lotwise – Рынки сегодня (золото и крипто)",
        description:
          "Ежедневные факты по BTC, ETH, золоту и серебру: цена, максимумы/минимумы предыдущего дня и сессий, календарь США. Только информация – без сигналов.",
      },
      pt: {
        title: "Lotwise – Mercados hoje (ouro e cripto)",
        description:
          "Fatos diários de BTC, ETH, ouro e prata: preço, máximas/mínimas do dia anterior e das sessões, calendário dos EUA. Só informação – sem sinais.",
      },
    },
  },
  {
    src: path.join("learn", "index.html"),
    key: "learn",
    enPath: "/learn/",
    meta: {
      en: {
        title: "Lotwise – Learn trading – beginner course",
        description:
          "Ten-stage beginner course: basics, charts, indicators, market structure, supply & demand, sessions, risk, safety, order flow and chart & candle patterns. Concepts for reading charts – not trading signals.",
      },
      de: {
        title: "Lotwise – Trading lernen – Kurs für Anfänger",
        description:
          "Zehnstufiger Anfängerkurs: Basics, Charts, Indikatoren, Marktstruktur, Supply & Demand, Sessions, Risiko, Sicherheit, Order Flow sowie Chart- und Kerzenmuster. Konzepte zum Chartlesen – keine Trading-Signale.",
      },
      tr: {
        title: "Lotwise – Trading öğren – başlangıç kursu",
        description:
          "On aşamalı başlangıç kursu: temeller, grafikler, göstergeler, piyasa yapısı, arz ve talep, seanslar, risk, güvenlik, emir akışı (order flow) ve grafik/mum formasyonları. Grafik okuma kavramları – alım-satım sinyali yok.",
      },
      ar: {
        title: "Lotwise – تعلّم التداول – دورة للمبتدئين",
        description:
          "دورة من عشر مراحل للمبتدئين: الأساسيات والرسوم والمؤشرات وهيكل السوق والعرض والطلب والجلسات والمخاطر والأمان وتدفق الأوامر وأنماط الرسم والشموع. مفاهيم لقراءة الرسوم – بلا إشارات تداول.",
      },
      es: {
        title: "Lotwise – Aprender trading – curso para principiantes",
        description:
          "Curso de diez etapas para principiantes: bases, gráficos, indicadores, estructura, oferta y demanda, sesiones, riesgo, seguridad, order flow y patrones de gráfico y velas. Conceptos para leer gráficos – sin señales de trading.",
      },
      ru: {
        title: "Lotwise – Обучение трейдингу – курс для начинающих",
        description:
          "Десятиступенчатый курс: основы, графики, индикаторы, структура рынка, спрос и предложение, сессии, риск, безопасность, поток ордеров, графические и свечные паттерны. Понятия для чтения графиков – без торговых сигналов.",
      },
      pt: {
        title: "Lotwise – Aprender trading – curso para iniciantes",
        description:
          "Curso de dez etapas para iniciantes: bases, gráficos, indicadores, estrutura, oferta e demanda, sessões, risco, segurança, order flow e padrões de gráfico e velas. Conceitos para ler gráficos – sem sinais de trading.",
      },
    },
  },
  {
    src: path.join("learn", "patterns", "index.html"),
    key: "learn",
    enPath: "/learn/patterns/",
    meta: {
      en: { title: "Lotwise – Pattern cheat sheet & practice", description: "Every chart and candle pattern from real candles on one printable page, plus two practice modes graded against the rule card. Concepts for reading charts – not trading signals." },
      de: { title: "Lotwise – Muster-Spickzettel & Übung", description: "Alle Chart- und Kerzenmuster aus echten Kerzen auf einer druckbaren Seite, dazu zwei Übungsmodi mit Bewertung nach der Regelkarte. Konzepte zum Chartlesen – keine Trading-Signale." },
      tr: { title: "Lotwise – Formasyon kopya kâğıdı ve alıştırma", description: "Gerçek mumlardan tüm grafik ve mum formasyonları yazdırılabilir tek sayfada; kural kartına göre puanlanan iki alıştırma modu. Grafik okuma kavramları – alım-satım sinyali yok." },
      ar: { title: "Lotwise – ورقة مراجعة الأنماط والتمرين", description: "كل أنماط الرسم والشموع من شموع حقيقية في صفحة قابلة للطباعة، مع وضعي تمرين يُقيَّمان حسب بطاقة القاعدة. مفاهيم لقراءة الرسوم – بلا إشارات تداول." },
      es: { title: "Lotwise – Chuleta de patrones y práctica", description: "Todos los patrones de gráfico y de velas de velas reales en una página imprimible, con dos modos de práctica evaluados según la ficha de reglas. Conceptos para leer gráficos – sin señales de trading." },
      ru: { title: "Lotwise – Шпаргалка по паттернам и практика", description: "Все графические и свечные паттерны из реальных свечей на одной странице для печати и два режима практики с оценкой по карточке правила. Понятия для чтения графиков – без торговых сигналов." },
      pt: { title: "Lotwise – Cola de padrões e prática", description: "Todos os padrões de gráfico e de velas de velas reais numa página imprimível, com dois modos de prática avaliados pelo cartão de regras. Conceitos para ler gráficos – sem sinais de trading." },
    },
  },
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
    src: path.join("learn", String(n), "index.html"),
    key: "learn",
    enPath: `/learn/${n}/`,
    meta: {
      en: {
        title: `Lotwise – Learn stage ${n}`,
        description: `Lotwise Learn beginner course – stage ${n}. Concepts for reading charts – not trading signals.`,
      },
      de: {
        title: `Lotwise – Lernen Stufe ${n}`,
        description: `Lotwise Lernen Anfängerkurs – Stufe ${n}. Konzepte zum Chartlesen – keine Trading-Signale.`,
      },
      tr: {
        title: `Lotwise – Öğren aşama ${n}`,
        description: `Lotwise Öğren başlangıç kursu – aşama ${n}. Grafik okuma kavramları – alım-satım sinyali yok.`,
      },
      ar: {
        title: `Lotwise – تعلّم المرحلة ${n}`,
        description: `دورة Lotwise للمبتدئين – المرحلة ${n}. مفاهيم لقراءة الرسوم – بلا إشارات تداول.`,
      },
      es: {
        title: `Lotwise – Aprender etapa ${n}`,
        description: `Curso Lotwise para principiantes – etapa ${n}. Conceptos para leer gráficos – sin señales de trading.`,
      },
      ru: {
        title: `Lotwise – Обучение ступень ${n}`,
        description: `Курс Lotwise для начинающих – ступень ${n}. Понятия для чтения графиков – без торговых сигналов.`,
      },
      pt: {
        title: `Lotwise – Aprender etapa ${n}`,
        description: `Curso Lotwise para iniciantes – etapa ${n}. Conceitos para ler gráficos – sem sinais de trading.`,
      },
    },
  })),
  {
    src: path.join("news", "index.html"),
    key: "news",
    enPath: "/news/",
    meta: {
      en: {
        title: "Lotwise – Crypto & gold news",
        description:
          "Headlines and links to external crypto and gold news sources. Lotwise does not verify content. No signals, no investment advice.",
      },
      de: {
        title: "Lotwise – Krypto- & Gold-News",
        description:
          "Überschriften und Links zu externen Krypto- und Gold-Quellen. Lotwise prüft Inhalte nicht. Keine Signale, keine Anlageberatung.",
      },
      tr: {
        title: "Lotwise – Kripto ve altın haberleri",
        description:
          "Harici kripto ve altın haber kaynaklarına başlıklar ve bağlantılar. Lotwise içerikleri doğrulamaz. Sinyal yok, yatırım tavsiyesi yok.",
      },
      ar: {
        title: "Lotwise – أخبار العملات المشفرة والذهب",
        description:
          "عناوين وروابط لمصادر أخبار خارجية عن العملات المشفرة والذهب. Lotwise لا يتحقق من المحتوى. لا إشارات ولا نصائح استثمارية.",
      },
      es: {
        title: "Lotwise – Noticias de cripto y oro",
        description:
          "Titulares y enlaces a fuentes externas de cripto y oro. Lotwise no verifica el contenido. Sin señales ni asesoramiento de inversión.",
      },
      ru: {
        title: "Lotwise – Новости крипто и золота",
        description:
          "Заголовки и ссылки на внешние источники о крипто и золоте. Lotwise не проверяет содержание. Без сигналов и инвестиционных советов.",
      },
      pt: {
        title: "Lotwise – Notícias de cripto e ouro",
        description:
          "Manchetes e links para fontes externas de cripto e ouro. A Lotwise não verifica o conteúdo. Sem sinais nem recomendação de investimento.",
      },
    },
  },
  {
    src: path.join("brokers", "index.html"),
    key: "brokers",
    enPath: "/brokers/",
    meta: {
      en: { title: "Lotwise – Brokers & exchanges", description: "Which crypto exchanges and CFD/forex brokers work in Lotwise – compatibility from automated tests, broker profiles with sources. Not affiliated, no real orders." },
      de: { title: "Lotwise – Broker & Börsen", description: "Welche Krypto-Börsen und CFD-/Forex-Broker in Lotwise funktionieren – Kompatibilität aus automatischen Tests, Broker-Profile mit Quellen. Keine Verbindung, keine echten Orders." },
      tr: { title: "Lotwise – Aracı kurumlar ve borsalar", description: "Lotwise'da hangi kripto borsaları ve CFD/forex aracı kurumları çalışıyor – otomatik testlerden uyumluluk, kaynaklı profiller. Bağlantı yok, gerçek emir yok." },
      ar: { title: "Lotwise – الوسطاء والمنصات", description: "أي منصات العملات الرقمية ووسطاء العقود مقابل الفروقات والفوركس تعمل في Lotwise – توافق من اختبارات آلية وملفات بمصادر. غير تابع، بلا أوامر حقيقية." },
      es: { title: "Lotwise – Brókers y exchanges", description: "Qué exchanges cripto y brókers de CFD/forex funcionan en Lotwise: compatibilidad según pruebas automáticas y perfiles con fuentes. Sin afiliación ni órdenes reales." },
      ru: { title: "Lotwise – Брокеры и биржи", description: "Какие криптобиржи и CFD/форекс-брокеры работают в Lotwise – совместимость по автотестам, профили с источниками. Без партнёрства и реальных ордеров." },
      pt: { title: "Lotwise – Brokers e exchanges", description: "Quais exchanges de cripto e brokers de CFD/forex funcionam no Lotwise – compatibilidade por testes automáticos, perfis com fontes. Sem afiliação, sem ordens reais." },
    },
  },
  {
    src: path.join("kontakt", "index.html"),
    key: "kontakt",
    enPath: "/kontakt/",
    meta: {
      en: {
        title: "Lotwise – Contact",
        description: "Contact Lotwise, a private non-commercial learning project: direct message on TikTok @lotwise_official. No e-mail, no form.",
      },
      de: {
        title: "Lotwise – Kontakt",
        description: "Lotwise kontaktieren, ein privates, nicht-kommerzielles Lernprojekt: Direktnachricht auf TikTok @lotwise_official. Keine E-Mail, kein Formular.",
      },
      tr: {
        title: "Lotwise – İletişim",
        description: "Özel, ticari olmayan öğrenme projesi Lotwise'a ulaşın: TikTok'ta @lotwise_official'a doğrudan mesaj. E-posta yok, form yok.",
      },
      ar: {
        title: "Lotwise – اتصل بنا",
        description: "تواصل مع Lotwise، مشروع تعليمي خاص وغير تجاري: رسالة مباشرة على TikTok ‏@lotwise_official. لا بريد إلكتروني ولا نموذج.",
      },
      es: {
        title: "Lotwise – Contacto",
        description: "Contacta con Lotwise, un proyecto de aprendizaje privado y sin fines comerciales: mensaje directo en TikTok @lotwise_official. Sin correo ni formulario.",
      },
      ru: {
        title: "Lotwise – Контакты",
        description: "Связь с Lotwise, частным некоммерческим учебным проектом: личное сообщение в TikTok @lotwise_official. Без эл. почты и формы.",
      },
      pt: {
        title: "Lotwise – Contato",
        description: "Fale com o Lotwise, um projeto de aprendizado privado e sem fins comerciais: mensagem direta no TikTok @lotwise_official. Sem e-mail nem formulário.",
      },
    },
  },
  {
    src: path.join("teacher", "index.html"),
    key: "teacher",
    enPath: "/teacher/",
    meta: {
      en: { title: "Lotwise – For teachers", description: "Teacher mode for trading schools: create a Replay practice task as a link, students send back a result file. No server, nothing is uploaded." },
      de: { title: "Lotwise – Für Lehrer", description: "Lehrer-Modus für Trading-Schulen: Replay-Übungsaufgabe als Link erstellen, Schüler schicken eine Ergebnis-Datei zurück. Kein Server, nichts wird hochgeladen." },
      tr: { title: "Lotwise – Eğitmenler için", description: "Trading okulları için eğitmen modu: Replay alıştırma görevini bağlantı olarak oluşturun, öğrenciler sonuç dosyası gönderir. Sunucu yok, hiçbir şey yüklenmez." },
      ar: { title: "Lotwise – للمعلّمين", description: "وضع المعلّم لمدارس التداول: أنشئ مهمة تدريب Replay كرابط، ويرسل الطلاب ملف النتيجة. بلا خادم، ولا يُرفع أي شيء." },
      es: { title: "Lotwise – Para profesores", description: "Modo profesor para escuelas de trading: crea una tarea de práctica Replay como enlace y los alumnos devuelven un archivo de resultado. Sin servidor, no se sube nada." },
      ru: { title: "Lotwise – Для преподавателей", description: "Режим преподавателя для школ трейдинга: учебное задание Replay в виде ссылки, ученики присылают файл с результатом. Без сервера, ничего не загружается." },
      pt: { title: "Lotwise – Para professores", description: "Modo professor para escolas de trading: crie uma tarefa de prática Replay como link e os alunos devolvem um arquivo de resultado. Sem servidor, nada é enviado." },
    },
  },
  {
    src: path.join("pro", "index.html"),
    key: "pro",
    enPath: "/pro/",
    meta: {
      en: { title: "Lotwise – Pro data: funding, open interest, basis, volatility", description: "Pro data for crypto, gold and silver futures: funding comparison across 6 exchanges (annualized per interval), open interest, long/short ratio, liquidations, basis, ATR, realized volatility and correlation. Every number with source and time. No signals." },
      de: { title: "Lotwise – Pro-Daten: Funding, Open Interest, Basis, Volatilität", description: "Pro-Daten für Krypto-, Gold- und Silber-Futures: Funding-Vergleich über 6 Börsen (annualisiert je Intervall), Open Interest, Long/Short-Verhältnis, Liquidationen, Basis, ATR, realisierte Volatilität und Korrelation. Jede Zahl mit Quelle und Zeit. Keine Signale." },
      tr: { title: "Lotwise – Pro veriler: funding, open interest, baz, volatilite", description: "Kripto, altın ve gümüş vadelileri için pro veriler: 6 borsada funding karşılaştırması (aralığa göre yıllık), open interest, long/short oranı, likidasyonlar, baz, ATR, gerçekleşen volatilite ve korelasyon. Her sayı kaynak ve zamanla. Sinyal yok." },
      ar: { title: "Lotwise – بيانات Pro: التمويل والفائدة المفتوحة والأساس والتقلب", description: "بيانات Pro للعقود الآجلة للعملات المشفرة والذهب والفضة: مقارنة التمويل عبر 6 منصات (سنويًا حسب الفترة)، الفائدة المفتوحة، نسبة Long/Short، التصفيات، الأساس، ATR، التقلب المحقق والارتباط. كل رقم بمصدره ووقته. بلا إشارات." },
      es: { title: "Lotwise – Datos Pro: funding, open interest, basis, volatilidad", description: "Datos Pro de futuros de cripto, oro y plata: comparativa de funding en 6 exchanges (anualizado según intervalo), open interest, ratio long/short, liquidaciones, basis, ATR, volatilidad realizada y correlación. Cada número con fuente y hora. Sin señales." },
      ru: { title: "Lotwise – Pro-данные: funding, open interest, базис, волатильность", description: "Pro-данные по фьючерсам на криптовалюты, золото и серебро: сравнение funding на 6 биржах (в годовых по интервалу), open interest, соотношение long/short, ликвидации, базис, ATR, реализованная волатильность и корреляция. У каждого числа источник и время. Без сигналов." },
      pt: { title: "Lotwise – Dados Pro: funding, open interest, basis, volatilidade", description: "Dados Pro de futuros de cripto, ouro e prata: comparação de funding em 6 corretoras (anualizado por intervalo), open interest, razão long/short, liquidações, basis, ATR, volatilidade realizada e correlação. Cada número com fonte e horário. Sem sinais." },
    },
  },
  {
    src: path.join("datenschutz", "index.html"),
    key: "datenschutz",
    enPath: "/datenschutz/",
    meta: {
      en: {
        title: "Lotwise – Privacy",
        description:
          "Lotwise privacy: GitHub Pages hosting, market data from Binance and OKX in your browser, journal and paper trading stay in localStorage. No cookies, no login; only anonymous, cookieless statistics (GoatCounter, opt-out possible).",
      },
      de: {
        title: "Lotwise – Datenschutz",
        description:
          "Datenschutz bei Lotwise: Hosting über GitHub Pages, Marktdaten direkt im Browser bei Binance und OKX, Journal und Paper Trading nur in localStorage. Keine Cookies, keine Anmeldung; nur anonyme, cookielose Statistik (GoatCounter, abschaltbar).",
      },
      tr: {
        title: "Lotwise – Gizlilik",
        description:
          "Lotwise gizlilik: GitHub Pages barındırma, Binance ve OKX piyasa verileri tarayıcıda, günlük ve kâğıt işlem yalnızca localStorage'da. Çerez yok, giriş yok; yalnızca anonim, çerezsiz istatistik (GoatCounter, kapatılabilir).",
      },
      ar: {
        title: "Lotwise – الخصوصية",
        description:
          "خصوصية Lotwise: استضافة GitHub Pages، بيانات السوق من Binance وOKX في متصفحك، واليومية والتداول الورقي في localStorage فقط. بلا ملفات تعريف ارتباط وبلا تسجيل؛ فقط إحصاءات مجهولة دون ملفات تعريف (GoatCounter، يمكن إيقافها).",
      },
      es: {
        title: "Lotwise – Privacidad",
        description:
          "Privacidad de Lotwise: hosting en GitHub Pages, datos de mercado de Binance y OKX en tu navegador, diario y paper trading solo en localStorage. Sin cookies ni login; solo estadística anónima sin cookies (GoatCounter, se puede desactivar).",
      },
      ru: {
        title: "Lotwise – Конфиденциальность",
        description:
          "Конфиденциальность Lotwise: хостинг GitHub Pages, рыночные данные Binance и OKX в браузере, журнал и бумажная торговля только в localStorage. Без cookie и входа; только анонимная статистика без cookie (GoatCounter, можно отключить).",
      },
      pt: {
        title: "Lotwise – Privacidade",
        description:
          "Privacidade Lotwise: hospedagem no GitHub Pages, dados de mercado da Binance e OKX no navegador, diário e paper trading só no localStorage. Sem cookies nem login; só estatística anônima sem cookies (GoatCounter, pode ser desligada).",
      },
    },
  },
  ...TRUST_SPECS,
];

function extractT(html) {
  const start = html.search(/const T\s*=\s*\{/);
  if (start < 0) return null;
  const braceAt = html.indexOf("{", start);
  let depth = 0;
  for (let i = braceAt; i < html.length; i++) {
    const c = html[i];
    if (c === '"' || c === "'" || c === "`") {
      const q = c;
      i += 1;
      while (i < html.length) {
        if (html[i] === "\\") {
          i += 2;
          continue;
        }
        if (html[i] === q) break;
        i += 1;
      }
      continue;
    }
    if (c === "{") depth += 1;
    else if (c === "}") {
      depth -= 1;
      if (depth === 0) {
        const block = html.slice(braceAt, i + 1);
        try {
          return vm.runInNewContext("(" + block + ")", Object.create(null), { timeout: 10000 });
        } catch (e) {
          throw new Error("Failed to parse T dictionary: " + e.message);
        }
      }
    }
  }
  return null;
}

function depthOf(rel) {
  return rel.split(/[/\\]/).length - 1;
}

function scriptPrefixFor(lang, srcRel) {
  const ups = depthOf(srcRel) + (lang === "en" ? 0 : 1);
  return ups === 0 ? "" : "../".repeat(ups);
}

export function localePath(lang, enPath) {
  if (lang === "en") return enPath;
  if (enPath === "/") return `/${lang}/`;
  return `/${lang}${enPath}`;
}

function rewriteHreflang(html, enPath) {
  const block = HREFLANG_ROWS.map(({ h, pathLang }) => {
    const url = SITE + (h === "x-default" ? enPath : localePath(pathLang, enPath));
    return `<link rel="alternate" hreflang="${h}" href="${url}">`;
  }).join("\n");
  if (/<link rel="alternate" hreflang=/.test(html)) {
    return html.replace(/(?:<link rel="alternate" hreflang="[^"]+" href="[^"]*">\s*)+/g, block + "\n");
  }
  return html.replace(/<link rel="canonical"[^>]*>/, (m) => m + "\n" + block);
}

function setCanonical(html, url) {
  if (/<link rel="canonical"/.test(html)) {
    return html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  }
  return html.replace(/<title>/, `<link rel="canonical" href="${url}">\n<title>`);
}

function setTitleDesc(html, title, description) {
  let out = html.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  out = out.replace(
    /<meta name="description" content="[^"]*">/,
    `<meta name="description" content="${description.replace(/"/g, "&quot;")}">`
  );
  out = out.replace(
    /<meta property="og:title" content="[^"]*">/,
    `<meta property="og:title" content="${title.replace(/"/g, "&quot;")}">`
  );
  out = out.replace(
    /<meta property="og:description" content="[^"]*">/,
    `<meta property="og:description" content="${description.replace(/"/g, "&quot;")}">`
  );
  return out;
}

function applyDataI18n(html, dict) {
  let out = html.replace(/(\sdata-i18n="([^"]+)"[^>]*>)([^<]*)/g, (full, pre, key, _text) => {
    if (!(key in dict)) return full;
    const val = dict[key];
    if (typeof val !== "string") return full;
    return pre + val;
  });
  out = out.replace(/<[^>]*\bdata-i18n-aria="([^"]+)"[^>]*>/g, (tag, key) => {
    if (!(key in dict) || typeof dict[key] !== "string") return tag;
    const val = dict[key].replace(/"/g, "&quot;");
    if (/\baria-label=/.test(tag)) {
      return tag.replace(/\baria-label="[^"]*"/, `aria-label="${val}"`);
    }
    return tag.replace(/<([a-zA-Z0-9-]+)/, `<$1 aria-label="${val}"`);
  });
  return out;
}

function fixScriptSrc(html, lang, srcRel) {
  const prefix = scriptPrefixFor(lang, srcRel);
  if (!prefix) return html;
  return html.replace(/<script\b([^>]*)>/gi, (tag, attrs) => {
    if (!/\bsrc\s*=/i.test(attrs)) return tag;
    const next = attrs.replace(/\bsrc\s*=\s*(["'])([^"']+)\1/i, (m, q, src) => {
      if (/^(https?:)?\/\//i.test(src) || src.startsWith("data:") || src.startsWith("/")) return m;
      const clean = src.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
      return `src=${q}${prefix}${clean}${q}`;
    });
    return `<script${next}>`;
  });
}

function fixLinkHref(html, lang, srcRel) {
  const prefix = scriptPrefixFor(lang, srcRel);
  if (!prefix) return html;
  // Absolute site CSS that stays absolute; relative stylesheet paths get prefix
  return html.replace(/<link\b([^>]*)>/gi, (tag, attrs) => {
    if (!/\bhref\s*=/i.test(attrs)) return tag;
    const next = attrs.replace(/\bhref\s*=\s*(["'])([^"']+)\1/i, (m, q, href) => {
      if (/^(https?:)?\/\//i.test(href) || href.startsWith("data:") || href.startsWith("/") || href.startsWith("#")) return m;
      if (!/\.css(\?|$)/i.test(href) && !href.endsWith(".webmanifest")) return m;
      const clean = href.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
      return `href=${q}${prefix}${clean}${q}`;
    });
    return `<link${next}>`;
  });
}

function fixLangSwitcher(html, lang, enPath) {
  if (/<select[^>]*id="langSelect"/.test(html) || /<select[^>]*class="[^"]*lang-select/.test(html)) {
    return html.replace(/<div class="lang"[\s\S]*?<\/div>/, LANG_SELECT(enPath, lang));
  }
  return html.replace(/<div class="lang"[^>]*>[\s\S]*?<\/div>/, LANG_SELECT(enPath, lang));
}

function forceHtmlLang(html, lang) {
  const attr = htmlLangAttr(lang);
  const dir = lang === "ar" ? ' dir="rtl"' : ' dir="ltr"';
  if (/<html\b[^>]*>/.test(html)) {
    return html.replace(/<html\b[^>]*>/, `<html lang="${attr}"${dir}>`);
  }
  return html;
}

/** Build localized HTML string for one page + locale. */
export function localizeHtml(srcHtml, spec, lang) {
  const dictRoot = extractT(srcHtml);
  if (!dictRoot || !dictRoot[lang]) {
    throw new Error(`No T.${lang} in ${spec.src}`);
  }
  const dict = dictRoot[lang];
  const meta = spec.meta[lang];
  if (!meta) throw new Error(`No meta for ${lang} in ${spec.src}`);
  const url = SITE + localePath(lang, spec.enPath);

  let html = srcHtml;
  html = forceHtmlLang(html, lang);
  html = setTitleDesc(html, meta.title, meta.description);
  html = setCanonical(html, url);
  html = rewriteHreflang(html, spec.enPath);
  html = html.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  html = applyDataI18n(html, dict);
  html = fixLangSwitcher(html, lang, spec.enPath);
  html = applyChrome(html, { key: spec.key, srcRel: spec.src, enPath: spec.enPath, lang });
  html = fixScriptSrc(html, lang, spec.src);
  html = fixLinkHref(html, lang, spec.src);
  return html;
}

export function localeOutRel(lang, srcRel) {
  return path.join(lang, srcRel);
}
