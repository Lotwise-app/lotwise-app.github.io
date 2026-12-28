/**
 * Shared page chrome (v3.0.0): one header + main navigation for every page and locale.
 * Source pages contain <!--LW_HEADER--> inside <header>; the build expands it.
 */
import fs from "node:fs";
import path from "node:path";

export const NAV_I18N = {
  en: { footNote: "Learning aid, not a signal: no buy or sell recommendation, no investment advice.", knowledge: "Knowledge", about: "About Lotwise", faq: "FAQ", storage: "Your data", legal: "Legal & disclaimer", trustNav: "About, help and legal", brokers: "Brokers & exchanges", home: "Home", trade: "Trade", learn: "Learn", journal: "Journal", markets: "Markets", news: "News", teacher: "For teachers", contact: "Contact",
    more: "More", calc: "Calculator", pro: "Pro data", privacy: "Privacy", menu: "Menu", closeMenu: "Close menu", mainNav: "Main navigation", settings: "Language & currency", lang: "Language" },
  de: { footNote: "Lernhilfe, kein Signal: keine Kauf- oder Verkaufsempfehlung, keine Anlageberatung.", knowledge: "Wissen", about: "Über Lotwise", faq: "Häufige Fragen", storage: "Deine Daten", legal: "Rechtliches", trustNav: "Über Lotwise, Hilfe und Rechtliches", brokers: "Broker & Börsen", home: "Start", trade: "Trading", learn: "Lernen", journal: "Journal", markets: "Märkte", news: "News", teacher: "Für Lehrer", contact: "Kontakt",
    more: "Mehr", calc: "Rechner", pro: "Pro-Daten", privacy: "Datenschutz", menu: "Menü", closeMenu: "Menü schließen", mainNav: "Hauptnavigation", settings: "Sprache & Währung", lang: "Sprache" },
  tr: { footNote: "Öğrenme aracıdır, sinyal değildir: alım ya da satım tavsiyesi ve yatırım danışmanlığı değildir.", knowledge: "Bilgi Merkezi", about: "Lotwise hakkında", faq: "SSS", storage: "Verilerin", legal: "Yasal bilgiler", trustNav: "Hakkında, yardım ve yasal bilgiler", brokers: "Aracı kurumlar ve borsalar", home: "Ana sayfa", trade: "İşlem", learn: "Öğren", journal: "Günlük", markets: "Piyasalar", news: "Haberler", teacher: "Eğitmenler için", contact: "İletişim",
    more: "Daha fazla", calc: "Hesaplayıcı", pro: "Pro veriler", privacy: "Gizlilik", menu: "Menü", closeMenu: "Menüyü kapat", mainNav: "Ana gezinme", settings: "Dil ve para birimi", lang: "Dil" },
  ar: { footNote: "أداة تعلّم وليست إشارة: لا توصية بالشراء أو البيع، ولا استشارة استثمارية.", knowledge: "مركز المعرفة", about: "عن Lotwise", faq: "الأسئلة الشائعة", storage: "بياناتك", legal: "معلومات قانونية", trustNav: "عن Lotwise والمساعدة والمعلومات القانونية", brokers: "الوسطاء والمنصات", home: "الرئيسية", trade: "التداول", learn: "تعلّم", journal: "اليومية", markets: "الأسواق", news: "الأخبار", teacher: "للمعلّمين", contact: "اتصل بنا",
    more: "المزيد", calc: "الحاسبة", pro: "بيانات Pro", privacy: "الخصوصية", menu: "القائمة", closeMenu: "إغلاق القائمة", mainNav: "التنقل الرئيسي", settings: "اللغة والعملة", lang: "اللغة" },
  es: { footNote: "Ayuda para aprender, no una señal: ninguna recomendación de compra o venta, ningún asesoramiento de inversión.", knowledge: "Conocimiento", about: "Sobre Lotwise", faq: "Preguntas frecuentes", storage: "Tus datos", legal: "Aviso legal", trustNav: "Sobre Lotwise, ayuda y aviso legal", brokers: "Brókers y exchanges", home: "Inicio", trade: "Trading", learn: "Aprender", journal: "Diario", markets: "Mercados", news: "Noticias", teacher: "Para profesores", contact: "Contacto",
    more: "Más", calc: "Calculadora", pro: "Datos Pro", privacy: "Privacidad", menu: "Menú", closeMenu: "Cerrar menú", mainNav: "Navegación principal", settings: "Idioma y moneda", lang: "Idioma" },
  ru: { footNote: "Учебный инструмент, а не сигнал: не рекомендация купить или продать и не инвестиционный совет.", knowledge: "База знаний", about: "О Lotwise", faq: "Вопросы и ответы", storage: "Ваши данные", legal: "Правовая информация", trustNav: "О проекте, помощь и правовая информация", brokers: "Брокеры и биржи", home: "Главная", trade: "Торговля", learn: "Обучение", journal: "Журнал", markets: "Рынки", news: "Новости", teacher: "Для преподавателей", contact: "Контакты",
    more: "Ещё", calc: "Калькулятор", pro: "Pro-данные", privacy: "Конфиденциальность", menu: "Меню", closeMenu: "Закрыть меню", mainNav: "Основная навигация", settings: "Язык и валюта", lang: "Язык" },
  pt: { footNote: "Ferramenta de aprendizado, não um sinal: nenhuma recomendação de compra ou venda, nenhuma consultoria de investimento.", knowledge: "Conhecimento", about: "Sobre o Lotwise", faq: "Perguntas frequentes", storage: "Seus dados", legal: "Aviso legal", trustNav: "Sobre, ajuda e aviso legal", brokers: "Corretoras e exchanges", home: "Início", trade: "Trading", learn: "Aprender", journal: "Diário", markets: "Mercados", news: "Notícias", teacher: "Para professores", contact: "Contato",
    more: "Mais", calc: "Calculadora", pro: "Dados Pro", privacy: "Privacidade", menu: "Menu", closeMenu: "Fechar menu", mainNav: "Navegação principal", settings: "Idioma e moeda", lang: "Idioma" },
};

/** page spec key → nav id */
const PAGE_NAV = { knowledge: "knowledge", home: "home", calc: "calc", trade: "trade", journal: "journal", learn: "learn", markets: "markets", news: "news",
  kontakt: "contact", teacher: "teacher", pro: "pro", datenschutz: "privacy", brokers: "brokers",
  about: "about", faq: "faq", storage: "storage", legal: "legal" };

const MAIN = [["home", ""], ["trade", "trade/"], ["learn", "learn/"], ["journal", "journal/"], ["markets", "markets/"], ["news", "news/"],
  ["teacher", "teacher/"], ["contact", "kontakt/"]];
const MORE = [["knowledge", "knowledge/"], ["calc", "calculator/"], ["brokers", "brokers/"], ["pro", "pro/"], ["about", "about/"], ["faq", "faq/"], ["storage", "storage/"],
  ["legal", "legal/"], ["privacy", "datenschutz/"]];
/** v3.2.0 trust pages: footer links + the "More about Lotwise" block on about/faq/storage/legal/contact/privacy. */
const TRUST = [["about", "about/"], ["faq", "faq/"], ["storage", "storage/"], ["legal", "legal/"], ["contact", "kontakt/"], ["privacy", "datenschutz/"]];

const LANG_OPTS = [
  ["en", "en", "English"], ["de", "de", "Deutsch"], ["tr", "tr", "Türkçe"], ["ar", "ar", "العربية"],
  ["es", "es", "Español"], ["ru", "ru", "Русский"], ["pt", "pt-BR", "Português (Brasil)"],
];

export const LOGO_SVG = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 14l4-5 3 3 6-8" stroke="#35C982" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function prefixFor(srcRel) {
  const depth = srcRel.split(/[/\\]/).length - 1;
  return depth === 0 ? "./" : "../".repeat(depth);
}

export function langSelectHtml(enPath, lang) {
  const L = NAV_I18N[lang] || NAV_I18N.en;
  const opts = LANG_OPTS.map(([id, hl, label]) =>
    `<option value="${id}" lang="${hl}" hreflang="${hl}"${id === lang ? " selected" : ""}>${label}</option>`).join("");
  return `<div class="lang"><label class="lang-label"><span class="visually-hidden">${esc(L.lang)}</span>` +
    `<select id="langSelect" class="lang-select" aria-label="${esc(L.lang)}" data-i18n-aria="langAria" data-en-path="${enPath}">${opts}</select></label></div>`;
}

/** Full header inner markup for one page and language. */
export function headerHtml({ key, srcRel, enPath, lang }) {
  const L = NAV_I18N[lang] || NAV_I18N.en;
  const pre = prefixFor(srcRel);
  const cur = PAGE_NAV[key] || "";
  const link = ([id, rel], cls) => {
    const href = rel ? (pre === "./" ? rel : pre + rel) : pre;
    const here = id === cur ? ' aria-current="page"' : "";
    return `<a href="${href}" data-nav="${id}"${cls ? ` class="${cls}"` : ""}${here}>${esc(L[id])}</a>`;
  };
  const moreActive = MORE.some(([id]) => id === cur);
  return `<div class="lw-top">` +
    `<a class="brand" href="${pre}" aria-label="Lotwise – ${esc(L.home)}"><span class="logo">${LOGO_SVG}</span><span class="brand-name">Lotwise</span></a>` +
    `<div class="lw-menu" id="lwMenu">` +
      `<div class="lw-menu-head"><span class="lw-menu-title">${esc(L.menu)}</span><button type="button" class="lw-menu-close" id="lwMenuClose" aria-label="${esc(L.closeMenu)}">` +
        `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>` +
      `<nav class="nav lw-nav" aria-label="${esc(L.mainNav)}">` +
        MAIN.map((m) => link(m)).join("") +
        `<div class="lw-more${moreActive ? " is-active" : ""}"><button type="button" class="lw-more-btn" id="lwMoreBtn" aria-expanded="false" aria-controls="lwMoreMenu">${esc(L.more)}` +
          `<svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 4.5l3 3 3-3"/></svg></button>` +
          `<div class="lw-more-menu" id="lwMoreMenu">${MORE.map((m) => link(m)).join("")}</div></div>` +
      `</nav>` +
      `<div class="lw-settings"><span class="lw-settings-title">${esc(L.settings)}</span>${langSelectHtml(enPath, lang)}</div>` +
    `</div>` +
    `<div class="lw-tools" id="lwTools"></div>` +
    `<button type="button" class="lw-burger" id="lwBurger" aria-expanded="false" aria-controls="lwMenu" aria-label="${esc(L.menu)}">` +
      `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>` +
    `</div>`;
}

export const HEADER_MARK = "<!--LW_HEADER-->";
/** Footer link to the broker & exchange compatibility page (v3.1.0). */
export const BROKERS_MARK = "<!--LW_BROKERS-->";

export function brokersLinkHtml(srcRel, lang) {
  const L = NAV_I18N[lang] || NAV_I18N.en;
  const pre = prefixFor(srcRel);
  const p = pre === "./" ? "" : pre;
  return `<a href="${p}knowledge/" data-foot="knowledge">${esc(L.knowledge)}</a> · <a href="${p}brokers/" data-foot="brokers">${esc(L.brokers)}</a> · ` +
    TRUST.slice(0, 4).map(([id, rel]) => `<a href="${p}${rel}" data-foot="${id}">${esc(L[id])}</a> · `).join("") +
    // v3.4.0: same operator + licence statement as the legal page, on every page with this footer
    `<a href="${p}legal/#operator" data-foot="operator" dir="ltr">© 2026 Lotwise · MIT</a> · `;
}

export const TRUSTNAV_MARK = "<!--LW_TRUSTNAV-->";
export function trustNavHtml(srcRel, lang, key) {
  const L = NAV_I18N[lang] || NAV_I18N.en;
  const pre = prefixFor(srcRel);
  const p = pre === "./" ? "" : pre;
  const cur = PAGE_NAV[key] || "";
  return `<nav class="lw-trustnav" aria-label="${esc(L.trustNav)}"><h2>${esc(L.trustNav)}</h2><div>` +
    TRUST.map(([id, rel]) => `<a href="${p}${rel}" data-trust-link="${id}"${id === cur ? ' aria-current="page"' : ""}>${esc(L[id])}</a>`).join("") + "</div></nav>";
}

/** Controller (privacy page): Lotwise as a private, non-commercial project – contact only by TikTok direct message.
 *  No name, no address, no e-mail are published. */
export const CONTROLLER_MARK = "<!--LW_CONTROLLER-->";
export const OPERATOR_TIKTOK = "https://www.tiktok.com/@lotwise_official";
const CTRL_I18N = {
  en: ["Controller", "Responsible for this website under data protection law (Art. 4(7) GDPR):", "Imprint"],
  de: ["Verantwortlicher", "Verantwortlich für diese Website im Sinne des Datenschutzrechts (Art. 4 Nr. 7 DSGVO):", "Impressum"],
  tr: ["Veri sorumlusu", "Veri koruma mevzuatı açısından bu web sitesinden sorumlu (GDPR md. 4/7):", "Künye"],
  ar: ["المسؤول عن البيانات", "المسؤول عن هذا الموقع وفق قانون حماية البيانات (المادة 4 فقرة 7 من اللائحة العامة لحماية البيانات):", "بيانات الناشر"],
  es: ["Responsable del tratamiento", "Responsable de este sitio web según la normativa de protección de datos (art. 4.7 RGPD):", "Aviso legal"],
  ru: ["Ответственное лицо", "Ответственный за этот сайт по законодательству о защите данных (ст. 4(7) GDPR):", "Выходные данные"],
  pt: ["Controlador", "Responsável por este site segundo a legislação de proteção de dados (art. 4.º, 7, RGPD):", "Aviso legal"],
};
const CTRL_TEXT = {
  "en": "Lotwise – private, non-commercial learning project. Contact: by direct message on TikTok @lotwise_official (https://www.tiktok.com/@lotwise_official).",
  "de": "Lotwise – privates, nicht-kommerzielles Lernprojekt. Kontakt: per Direktnachricht auf TikTok @lotwise_official (https://www.tiktok.com/@lotwise_official).",
  "tr": "Lotwise – özel, ticari olmayan öğrenme projesi. İletişim: TikTok'ta doğrudan mesajla @lotwise_official (https://www.tiktok.com/@lotwise_official).",
  "ar": "Lotwise – مشروع تعليمي خاص وغير تجاري. التواصل: برسالة مباشرة على TikTok @lotwise_official (https://www.tiktok.com/@lotwise_official).",
  "es": "Lotwise – proyecto de aprendizaje privado y sin fines comerciales. Contacto: por mensaje directo en TikTok @lotwise_official (https://www.tiktok.com/@lotwise_official).",
  "ru": "Lotwise – частный некоммерческий учебный проект. Связь: личным сообщением в TikTok @lotwise_official (https://www.tiktok.com/@lotwise_official).",
  "pt": "Lotwise – projeto de aprendizado privado e sem fins comerciais. Contato: por mensagem direta no TikTok @lotwise_official (https://www.tiktok.com/@lotwise_official)."
};
/** escaped text with the TikTok handle as a link */
export function tiktokContactHtml(text) {
  return esc(text).split("@lotwise_official").join(`<a href="${OPERATOR_TIKTOK}" rel="noopener noreferrer" dir="ltr">@lotwise_official</a>`);
}
export function controllerHtml(srcRel, lang) {
  const C = CTRL_I18N[lang] || CTRL_I18N.en;
  const pre = prefixFor(srcRel);
  const p = pre === "./" ? "" : pre;
  return `<section class="card" id="controller" aria-labelledby="controllerH"><h2 id="controllerH">${esc(C[0])}</h2><p>${esc(C[1])}</p>` +
    `<p data-controller="tiktok">${tiktokContactHtml(CTRL_TEXT[lang] || CTRL_TEXT.en)}</p>` +
    `<p><a href="${p}legal/#operator">${esc(C[2])}</a></p></section>`;
}

/** v5.0.0: one line in every footer, all 7 languages – "learning aid, not a signal". */
export function footNoteHtml(lang) {
  const L = NAV_I18N[lang] || NAV_I18N.en;
  return `<p class="lw-foot-note" data-foot="note">${esc(L.footNote)}</p>`;
}

export function applyChrome(html, { key, srcRel, enPath, lang }) {
  const rel = srcRel.split(path.sep).join("/");
  if (html.includes("</footer>") && !html.includes('class="lw-foot-note"')) {
    const i = html.lastIndexOf("</footer>");
    const w = html.lastIndexOf("</div>", i);
    // inside the footer's .wrap when there is one, so the line has the same width as the links
    const at = w > html.lastIndexOf("<footer", i) ? w : i;
    html = html.slice(0, at) + footNoteHtml(lang) + html.slice(at);
  }
  if (html.includes(CONTROLLER_MARK)) html = html.split(CONTROLLER_MARK).join(controllerHtml(rel, lang));
  if (html.includes(BROKERS_MARK)) html = html.split(BROKERS_MARK).join(brokersLinkHtml(rel, lang));
  if (html.includes(TRUSTNAV_MARK)) html = html.split(TRUSTNAV_MARK).join(trustNavHtml(rel, lang, key));
  if (!html.includes(HEADER_MARK)) return html;
  return html.split(HEADER_MARK).join(headerHtml({ key, srcRel: rel, enPath, lang }));
}
