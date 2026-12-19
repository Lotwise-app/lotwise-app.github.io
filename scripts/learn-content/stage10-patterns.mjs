// Stage 10 (v4.2) – one lesson per chart pattern (pair) and per important candle pattern (pair): 10.7 … 10.28.
// The words come from the same checked 7-language rule texts the pattern library and the chart use
// (src/pattern-i18n.js, src/candle-rules-i18n.js, src/learn/pattern-lib-i18n.js) – no second wording that could drift.
// Each lesson: rule card, Long AND Short picture from real candles (fig "patlib:…"), 2 quiz questions, Replay exercise
// (the pattern card in the lesson opens Replay at the real example). Readings of a model – never a signal.
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const SRC = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "src");
const LESSONS = require(path.join(SRC, "learn/pattern-lessons.js"));
const N = require(path.join(SRC, "pattern-i18n.js"));
const R = require(path.join(SRC, "candle-rules-i18n.js"));
const I = require(path.join(SRC, "learn/pattern-lib-i18n.js"));
const CA = require(path.join(SRC, "candle-patterns.js"));
const CP = require(path.join(SRC, "chart-patterns.js"));

const LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
const t = (l, k, v) => I.t(l, k, v);
const name = (kind, id, l) => (kind === "chart" ? N.chartName(id, l) : N.candleName(id, l));
const recog = (kind, id, l) => (kind === "chart" ? N.chartRule(id, l) : [R.ctxText(CA.BY_ID[id].ctx, l), R.shape(id, l)].filter(Boolean).join(" "));
const LINE = { doubleBottom: "neck", doubleTop: "neck", tripleBottom: "neck", tripleTop: "neck", headShoulders: "neck", inverseHeadShoulders: "neck",
  roundingBottom: "rim", roundingTop: "rim", cupHandle: "rim", inverseCupHandle: "rim" };
function mistakeKey(kind, id) {
  if (kind === "chart") {
    if (/Wedge$/.test(id)) return "m_wedge";
    if (/Triangle$|^rectangle$/.test(id)) return "m_tri";
    if (/Flag$|Pennant$/.test(id)) return "m_cont";
    return "m_rev";
  }
  const d = CA.BY_ID[id];
  return d.type === "indecision" ? "m_ind" : d.type === "continuation" ? "m_contC" : "m_ctx";
}
function hash(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }

// the only new words: question stems, lead and a few labels (7 languages)
const W = {
  en: { lead: "Own lesson: how to recognise it, when it counts, a Long AND a Short picture from real candles, a quiz and a Replay exercise.",
    q1: "How do you recognise “{name}”?", q2: "Which mistake is typical for this pattern?", x2: "Exactly this is the typical mistake – the other two belong to other pattern families.",
    up: "close above the upper line", down: "close below the lower line", both: "Long AND Short: the direction is decided only by the close beyond a line.",
    ex: "Open the card “{name}” below and press “Practise in Replay”: Replay stops before the confirmation. Write down where the line is and which close would confirm the Long and the Short reading – then step forward." },
  de: { lead: "Eigene Lektion: Woran du es erkennst, wann es zählt, ein Long- UND ein Short-Bild aus echten Kerzen, ein Quiz und eine Replay-Übung.",
    q1: "Woran erkennst du „{name}“?", q2: "Welcher Fehler ist bei diesem Muster typisch?", x2: "Genau das ist der typische Fehler – die beiden anderen gehören zu anderen Musterfamilien.",
    up: "Schluss über der oberen Linie", down: "Schluss unter der unteren Linie", both: "Long UND Short: Die Richtung entscheidet erst der Schluss jenseits einer Linie.",
    ex: "Öffne unten die Karte „{name}“ und tippe „Im Replay üben“: Replay hält vor der Bestätigung an. Notiere, wo die Linie liegt und welcher Schluss die Long- und welcher die Short-Lesart bestätigen würde – dann geh weiter." },
  tr: { lead: "Ayrı ders: nasıl tanınır, ne zaman geçerlidir, gerçek mumlardan bir Long VE bir Short resmi, bir test ve bir Replay alıştırması.",
    q1: "“{name}” nasıl tanınır?", q2: "Bu formasyonda hangi hata tipiktir?", x2: "Tipik hata tam olarak budur – diğer ikisi başka formasyon ailelerine aittir.",
    up: "üst çizginin üstünde kapanış", down: "alt çizginin altında kapanış", both: "Long VE Short: yönü ancak bir çizginin ötesindeki kapanış belirler.",
    ex: "Aşağıdaki “{name}” kartını aç ve “Replay’de pratik yap”a dokun: Replay onaydan önce durur. Çizginin nerede olduğunu ve hangi kapanışın Long, hangisinin Short okumasını onaylayacağını yaz – sonra ilerle." },
  ar: { lead: "درس مستقل: كيف تتعرّف عليه، ومتى يُحتسب، وصورة Long وصورة Short من شموع حقيقية، واختبار، وتمرين في Replay.",
    q1: "كيف تتعرّف على «{name}»؟", q2: "ما الخطأ الشائع مع هذا النمط؟", x2: "هذا بالضبط هو الخطأ الشائع – الخياران الآخران يخصّان عائلات أنماط أخرى.",
    up: "إغلاق فوق الخط العلوي", down: "إغلاق تحت الخط السفلي", both: "Long وShort: لا يحدّد الاتجاه إلا الإغلاق خلف أحد الخطين.",
    ex: "افتح بطاقة «{name}» في الأسفل واضغط «تدرّب في Replay»: يتوقف Replay قبل التأكيد. اكتب أين يقع الخط وأي إغلاق سيؤكد قراءة Long وأيه سيؤكد قراءة Short – ثم تقدّم." },
  es: { lead: "Lección propia: cómo reconocerlo, cuándo cuenta, una imagen Long Y una Short de velas reales, un test y un ejercicio en Replay.",
    q1: "¿Cómo reconoces «{name}»?", q2: "¿Qué error es típico con este patrón?", x2: "Justo ese es el error típico; los otros dos son de otras familias de patrones.",
    up: "cierre por encima de la línea superior", down: "cierre por debajo de la línea inferior", both: "Long Y Short: la dirección solo la decide el cierre más allá de una línea.",
    ex: "Abre la tarjeta «{name}» de abajo y pulsa «Practicar en Replay»: Replay se detiene antes de la confirmación. Anota dónde está la línea y qué cierre confirmaría la lectura long y cuál la short; luego avanza." },
  ru: { lead: "Отдельный урок: как узнать, когда он считается, картинка лонг И шорт из реальных свечей, тест и упражнение в Replay.",
    q1: "Как узнать «{name}»?", q2: "Какая ошибка типична для этого паттерна?", x2: "Именно это и есть типичная ошибка – два других варианта относятся к другим семействам паттернов.",
    up: "закрытие выше верхней линии", down: "закрытие ниже нижней линии", both: "Лонг И шорт: направление решает только закрытие за линией.",
    ex: "Откройте карточку «{name}» ниже и нажмите «Практика в Replay»: Replay остановится до подтверждения. Запишите, где проходит линия и какое закрытие подтвердило бы лонг-, а какое шорт-прочтение, – затем идите дальше." },
  pt: { lead: "Lição própria: como reconhecer, quando vale, uma imagem long E uma short de candles reais, um teste e um exercício no Replay.",
    q1: "Como você reconhece “{name}”?", q2: "Qual erro é típico neste padrão?", x2: "Exatamente este é o erro típico – os outros dois são de outras famílias de padrões.",
    up: "fechamento acima da linha superior", down: "fechamento abaixo da linha inferior", both: "Long E short: a direção só é decidida pelo fechamento além de uma linha.",
    ex: "Abra o cartão “{name}” abaixo e toque em “Praticar no Replay”: o Replay para antes da confirmação. Anote onde está a linha e qual fechamento confirmaria a leitura long e qual a short – depois avance." },
};

function rot(arr, r) { return arr.slice(r).concat(arr.slice(0, r)); }

function lesson([id, kind, ids]) {
  const main = ids[0], mate = ids[1] || null, h = hash(id);
  // quiz 1: recognise – the right rule sentence vs. two of other patterns of the same kind (not in this lesson)
  // distractors: other patterns whose rule text differs from the right one (and from each other) in every language
  const differs = (a, b) => LANGS.every((l) => recog(kind, a, l) !== recog(kind, b, l));
  const pool = (kind === "chart" ? Object.keys(CP.DEF) : CA.DEF.map((d) => d.id)).filter((k) => ids.indexOf(k) < 0 && recog(kind, k, "en") && ids.every((m) => differs(k, m)));
  const d1 = pool[h % pool.length];
  const pool2 = pool.filter((k) => k !== d1 && differs(k, d1));
  const d2 = pool2[(h >>> 7) % pool2.length];
  const o1 = rot([main, d1, d2], h % 3), c1 = o1.indexOf(main);
  // quiz 2: typical mistake – its own family vs. two other families
  const fams = kind === "chart" ? ["m_rev", "m_cont", "m_tri", "m_wedge"] : ["m_ctx", "m_contC", "m_ind"];
  const own = mistakeKey(kind, main), oth = fams.filter((k) => k !== own);
  const o2 = rot([own, oth[(h >>> 3) % oth.length], oth[((h >>> 3) + 1) % oth.length]], (h >>> 4) % 3), c2 = o2.indexOf(own);
  const dirOf = (k) => (kind === "chart" ? (CP.DEF[k] && CP.DEF[k][1]) : CA.BY_ID[k].dir);
  const out = { id, fig: "patlib:" + kind + ":" + main, practice: false, c: [c1, c2] };
  for (const l of LANGS) {
    const w = W[l], nm = ids.slice(0, kind === "candle" && ids.length > 2 ? 2 : ids.length).map((k) => name(kind, k, l));
    const title = nm.join(" & ");
    const conf = kind === "chart" ? t(l, "confChart", { line: t(l, "line_" + (LINE[main] || "side")) }) : t(l, "confCandle");
    const inv = kind === "chart" ? t(l, "invChart") : t(l, "invCandle");
    const exTxt = w.ex.replace("{name}", name(kind, main, l));
    const body = ids.map((k) => name(kind, k, l) + ": " + recog(kind, k, l)).join(" ") + " " + conf + " " + inv + " " + exTxt;
    let L, S;
    const lr = t(l, "longR"), sr = t(l, "shortR");
    const longId = ids.find((k) => dirOf(k) === "bull" || dirOf(k) === 1 || dirOf(k) === "up");
    const shortId = ids.find((k) => dirOf(k) === "bear" || dirOf(k) === -1 || dirOf(k) === "down");
    if (longId && shortId) { L = lr + ": " + name(kind, longId, l); S = sr + ": " + name(kind, shortId, l); }
    else if (kind === "chart") { L = lr + ": " + w.up; S = sr + ": " + w.down; }
    else { L = lr + ": " + name(kind, main, l) + " " + t(l, "afterFall"); S = sr + ": " + name(kind, main, l) + " " + t(l, "afterRise"); }
    out[l] = {
      t: title,
      l: w.lead,
      b: body,
      k: conf + (longId && shortId ? "" : " " + w.both),
      m: t(l, mistakeKey(kind, main)),
      L, S,
      q: [
        [w.q1.replace("{name}", name(kind, main, l)), o1.map((k) => recog(kind, k, l)), name(kind, main, l) + ": " + recog(kind, main, l)],
        [w.q2, o2.map((k) => t(l, k)), w.x2],
      ],
    };
  }
  return out;
}

export default LESSONS.LIST.map(lesson);
