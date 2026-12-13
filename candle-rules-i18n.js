/* Generated from src/ – do not edit, run npm run build */
var LotwiseCandleRules = (function() {
  "use strict";
  var LANGS = ["en", "de", "tr", "ar", "es", "ru", "pt"];
  function L() {
    var a = arguments, o = {};
    LANGS.forEach(function(k, i) {
      o[k] = a[i];
    });
    return o;
  }
  var CTX = {
    down: L(
      "Context: only after a fall (last close \u2265 1 ATR below the close 10 candles earlier).",
      "Kontext: nur nach einem Fall (letzter Schluss \u2265 1 ATR unter dem Schluss 10 Kerzen davor).",
      "Ba\u011Flam: yaln\u0131zca d\xFC\u015F\xFC\u015Ften sonra (son kapan\u0131\u015F 10 mum \xF6nceki kapan\u0131\u015F\u0131n \u2265 1 ATR alt\u0131nda).",
      "\u0627\u0644\u0633\u064A\u0627\u0642: \u0628\u0639\u062F \u0647\u0628\u0648\u0637 \u0641\u0642\u0637 (\u0622\u062E\u0631 \u0625\u063A\u0644\u0627\u0642 \u0623\u062F\u0646\u0649 \u0628\u0645\u0642\u062F\u0627\u0631 \u2265 1 ATR \u0645\u0646 \u0625\u063A\u0644\u0627\u0642 \u0645\u0627 \u0642\u0628\u0644 10 \u0634\u0645\u0648\u0639).",
      "Contexto: solo tras una ca\xEDda (\xFAltimo cierre \u2265 1 ATR por debajo del cierre de 10 velas antes).",
      "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442: \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u044F (\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435 \u2265 1 ATR \u043D\u0438\u0436\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F 10 \u0441\u0432\u0435\u0447\u0435\u0439 \u043D\u0430\u0437\u0430\u0434).",
      "Contexto: s\xF3 depois de uma queda (\xFAltimo fechamento \u2265 1 ATR abaixo do fechamento 10 candles antes)."
    ),
    up: L(
      "Context: only after a rise (last close \u2265 1 ATR above the close 10 candles earlier).",
      "Kontext: nur nach einem Anstieg (letzter Schluss \u2265 1 ATR \xFCber dem Schluss 10 Kerzen davor).",
      "Ba\u011Flam: yaln\u0131zca y\xFCkseli\u015Ften sonra (son kapan\u0131\u015F 10 mum \xF6nceki kapan\u0131\u015F\u0131n \u2265 1 ATR \xFCst\xFCnde).",
      "\u0627\u0644\u0633\u064A\u0627\u0642: \u0628\u0639\u062F \u0635\u0639\u0648\u062F \u0641\u0642\u0637 (\u0622\u062E\u0631 \u0625\u063A\u0644\u0627\u0642 \u0623\u0639\u0644\u0649 \u0628\u0645\u0642\u062F\u0627\u0631 \u2265 1 ATR \u0645\u0646 \u0625\u063A\u0644\u0627\u0642 \u0645\u0627 \u0642\u0628\u0644 10 \u0634\u0645\u0648\u0639).",
      "Contexto: solo tras una subida (\xFAltimo cierre \u2265 1 ATR por encima del cierre de 10 velas antes).",
      "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442: \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435 \u0440\u043E\u0441\u0442\u0430 (\u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435 \u2265 1 ATR \u0432\u044B\u0448\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F 10 \u0441\u0432\u0435\u0447\u0435\u0439 \u043D\u0430\u0437\u0430\u0434).",
      "Contexto: s\xF3 depois de uma alta (\xFAltimo fechamento \u2265 1 ATR acima do fechamento 10 candles antes)."
    ),
    "down|side": L(
      "Context: after a fall or sideways \u2013 not after a rise of \u2265 1 ATR over 10 candles.",
      "Kontext: nach einem Fall oder seitw\xE4rts \u2013 nicht nach einem Anstieg von \u2265 1 ATR \xFCber 10 Kerzen.",
      "Ba\u011Flam: d\xFC\u015F\xFC\u015Ften sonra ya da yatayda \u2013 10 mumda \u2265 1 ATR y\xFCkseli\u015Ften sonra de\u011Fil.",
      "\u0627\u0644\u0633\u064A\u0627\u0642: \u0628\u0639\u062F \u0647\u0628\u0648\u0637 \u0623\u0648 \u062D\u0631\u0643\u0629 \u0639\u0631\u0636\u064A\u0629 \u2013 \u0644\u064A\u0633 \u0628\u0639\u062F \u0635\u0639\u0648\u062F \u2265 1 ATR \u062E\u0644\u0627\u0644 10 \u0634\u0645\u0648\u0639.",
      "Contexto: tras una ca\xEDda o en lateral \u2013 no tras una subida de \u2265 1 ATR en 10 velas.",
      "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442: \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u0432\u043E \u0444\u043B\u044D\u0442\u0435 \u2013 \u043D\u0435 \u043F\u043E\u0441\u043B\u0435 \u0440\u043E\u0441\u0442\u0430 \u2265 1 ATR \u0437\u0430 10 \u0441\u0432\u0435\u0447\u0435\u0439.",
      "Contexto: depois de uma queda ou lateral \u2013 n\xE3o depois de uma alta de \u2265 1 ATR em 10 candles."
    ),
    "up|side": L(
      "Context: after a rise or sideways \u2013 not after a fall of \u2265 1 ATR over 10 candles.",
      "Kontext: nach einem Anstieg oder seitw\xE4rts \u2013 nicht nach einem Fall von \u2265 1 ATR \xFCber 10 Kerzen.",
      "Ba\u011Flam: y\xFCkseli\u015Ften sonra ya da yatayda \u2013 10 mumda \u2265 1 ATR d\xFC\u015F\xFC\u015Ften sonra de\u011Fil.",
      "\u0627\u0644\u0633\u064A\u0627\u0642: \u0628\u0639\u062F \u0635\u0639\u0648\u062F \u0623\u0648 \u062D\u0631\u0643\u0629 \u0639\u0631\u0636\u064A\u0629 \u2013 \u0644\u064A\u0633 \u0628\u0639\u062F \u0647\u0628\u0648\u0637 \u2265 1 ATR \u062E\u0644\u0627\u0644 10 \u0634\u0645\u0648\u0639.",
      "Contexto: tras una subida o en lateral \u2013 no tras una ca\xEDda de \u2265 1 ATR en 10 velas.",
      "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442: \u043F\u043E\u0441\u043B\u0435 \u0440\u043E\u0441\u0442\u0430 \u0438\u043B\u0438 \u0432\u043E \u0444\u043B\u044D\u0442\u0435 \u2013 \u043D\u0435 \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u044F \u2265 1 ATR \u0437\u0430 10 \u0441\u0432\u0435\u0447\u0435\u0439.",
      "Contexto: depois de uma alta ou lateral \u2013 n\xE3o depois de uma queda de \u2265 1 ATR em 10 candles."
    ),
    any: L(
      "Context: any \u2013 it is shown, but the place on the chart decides what it can mean.",
      "Kontext: beliebig \u2013 es wird angezeigt, aber der Ort im Chart entscheidet, was es bedeuten kann.",
      "Ba\u011Flam: herhangi \u2013 g\xF6sterilir, ama ne anlama gelebilece\u011Fini grafikteki yeri belirler.",
      "\u0627\u0644\u0633\u064A\u0627\u0642: \u0623\u064A \u0633\u064A\u0627\u0642 \u2013 \u064A\u064F\u0639\u0631\u0636\u060C \u0644\u0643\u0646 \u0645\u0648\u0636\u0639\u0647 \u0639\u0644\u0649 \u0627\u0644\u0631\u0633\u0645 \u0647\u0648 \u0645\u0627 \u064A\u062D\u062F\u062F \u0645\u0639\u0646\u0627\u0647 \u0627\u0644\u0645\u062D\u062A\u0645\u0644.",
      "Contexto: cualquiera \u2013 se muestra, pero el lugar en el gr\xE1fico decide lo que puede significar.",
      "\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442: \u043B\u044E\u0431\u043E\u0439 \u2013 \u043F\u0430\u0442\u0442\u0435\u0440\u043D \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F, \u043D\u043E \u0441\u043C\u044B\u0441\u043B \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043E\u0442 \u043C\u0435\u0441\u0442\u0430 \u043D\u0430 \u0433\u0440\u0430\u0444\u0438\u043A\u0435.",
      "Contexto: qualquer \u2013 \xE9 mostrado, mas o lugar no gr\xE1fico decide o que pode significar."
    )
  };
  var END = L(
    "Known only on the close of its last candle; the next candles decide. A model's reading \u2013 not a signal.",
    "Erst mit dem Schluss der letzten Kerze bekannt; die n\xE4chsten Kerzen entscheiden. Lesart eines Modells \u2013 kein Signal.",
    "Ancak son mumun kapan\u0131\u015F\u0131yla bilinir; sonraki mumlar karar verir. Bir modelin okumas\u0131 \u2013 sinyal de\u011Fil.",
    "\u0644\u0627 \u064A\u064F\u0639\u0631\u0641 \u0625\u0644\u0627 \u0639\u0646\u062F \u0625\u063A\u0644\u0627\u0642 \u0622\u062E\u0631 \u0634\u0645\u0639\u0629\u061B \u0648\u0627\u0644\u0634\u0645\u0648\u0639 \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u0647\u064A \u0627\u0644\u062A\u064A \u062A\u062D\u0633\u0645. \u0642\u0631\u0627\u0621\u0629 \u0646\u0645\u0648\u0630\u062C \u2013 \u0648\u0644\u064A\u0633\u062A \u0625\u0634\u0627\u0631\u0629.",
    "Solo se conoce al cierre de su \xFAltima vela; las siguientes velas deciden. Lectura de un modelo, no una se\xF1al.",
    "\u0418\u0437\u0432\u0435\u0441\u0442\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0438 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0441\u0432\u0435\u0447\u0438; \u0434\u0430\u043B\u044C\u0448\u0435 \u0440\u0435\u0448\u0430\u044E\u0442 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0435 \u0441\u0432\u0435\u0447\u0438. \u041F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u0435 \u043C\u043E\u0434\u0435\u043B\u0438 \u2013 \u043D\u0435 \u0441\u0438\u0433\u043D\u0430\u043B.",
    "S\xF3 \xE9 conhecido no fechamento do \xFAltimo candle; os pr\xF3ximos candles decidem. Leitura de um modelo \u2013 n\xE3o um sinal."
  );
  var S = {
    hammer: L(
      "Range \u2265 0.5 ATR, body \u2264 35 % of the range, lower wick \u2265 2 \xD7 body, upper wick \u2264 10 % of the range.",
      "Spanne \u2265 0,5 ATR, K\xF6rper \u2264 35 % der Spanne, unterer Docht \u2265 2 \xD7 K\xF6rper, oberer Docht \u2264 10 % der Spanne.",
      "Aral\u0131k \u2265 0,5 ATR, g\xF6vde aral\u0131\u011F\u0131n \u2264 %35'i, alt fitil \u2265 2 \xD7 g\xF6vde, \xFCst fitil aral\u0131\u011F\u0131n \u2264 %10'u.",
      "\u0627\u0644\u0645\u062F\u0649 \u2265 0.5 ATR\u060C \u0627\u0644\u062C\u0633\u0645 \u2264 35\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649\u060C \u0627\u0644\u0638\u0644 \u0627\u0644\u0633\u0641\u0644\u064A \u2265 2 \xD7 \u0627\u0644\u062C\u0633\u0645\u060C \u0627\u0644\u0638\u0644 \u0627\u0644\u0639\u0644\u0648\u064A \u2264 10\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649.",
      "Rango \u2265 0,5 ATR, cuerpo \u2264 35 % del rango, mecha inferior \u2265 2 \xD7 cuerpo, mecha superior \u2264 10 % del rango.",
      "\u0414\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u2265 0,5 ATR, \u0442\u0435\u043B\u043E \u2264 35 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430, \u043D\u0438\u0436\u043D\u044F\u044F \u0442\u0435\u043D\u044C \u2265 2 \xD7 \u0442\u0435\u043B\u043E, \u0432\u0435\u0440\u0445\u043D\u044F\u044F \u0442\u0435\u043D\u044C \u2264 10 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430.",
      "Amplitude \u2265 0,5 ATR, corpo \u2264 35 % da amplitude, pavio inferior \u2265 2 \xD7 corpo, pavio superior \u2264 10 % da amplitude."
    ),
    inv: L(
      "Range \u2265 0.5 ATR, body \u2264 35 % of the range, upper wick \u2265 2 \xD7 body, lower wick \u2264 10 % of the range.",
      "Spanne \u2265 0,5 ATR, K\xF6rper \u2264 35 % der Spanne, oberer Docht \u2265 2 \xD7 K\xF6rper, unterer Docht \u2264 10 % der Spanne.",
      "Aral\u0131k \u2265 0,5 ATR, g\xF6vde aral\u0131\u011F\u0131n \u2264 %35'i, \xFCst fitil \u2265 2 \xD7 g\xF6vde, alt fitil aral\u0131\u011F\u0131n \u2264 %10'u.",
      "\u0627\u0644\u0645\u062F\u0649 \u2265 0.5 ATR\u060C \u0627\u0644\u062C\u0633\u0645 \u2264 35\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649\u060C \u0627\u0644\u0638\u0644 \u0627\u0644\u0639\u0644\u0648\u064A \u2265 2 \xD7 \u0627\u0644\u062C\u0633\u0645\u060C \u0627\u0644\u0638\u0644 \u0627\u0644\u0633\u0641\u0644\u064A \u2264 10\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649.",
      "Rango \u2265 0,5 ATR, cuerpo \u2264 35 % del rango, mecha superior \u2265 2 \xD7 cuerpo, mecha inferior \u2264 10 % del rango.",
      "\u0414\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u2265 0,5 ATR, \u0442\u0435\u043B\u043E \u2264 35 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430, \u0432\u0435\u0440\u0445\u043D\u044F\u044F \u0442\u0435\u043D\u044C \u2265 2 \xD7 \u0442\u0435\u043B\u043E, \u043D\u0438\u0436\u043D\u044F\u044F \u0442\u0435\u043D\u044C \u2264 10 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430.",
      "Amplitude \u2265 0,5 ATR, corpo \u2264 35 % da amplitude, pavio superior \u2265 2 \xD7 corpo, pavio inferior \u2264 10 % da amplitude."
    ),
    doji: L(
      "Body \u2264 10 % of the range, range \u2265 0.3 ATR, and none of the special doji forms.",
      "K\xF6rper \u2264 10 % der Spanne, Spanne \u2265 0,3 ATR, und keine der besonderen Doji-Formen.",
      "G\xF6vde aral\u0131\u011F\u0131n \u2264 %10'u, aral\u0131k \u2265 0,3 ATR ve \xF6zel doji bi\xE7imlerinden hi\xE7biri de\u011Fil.",
      "\u0627\u0644\u062C\u0633\u0645 \u2264 10\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649\u060C \u0627\u0644\u0645\u062F\u0649 \u2265 0.3 ATR\u060C \u0648\u0644\u064A\u0633 \u0623\u064A\u064B\u0627 \u0645\u0646 \u0623\u0634\u0643\u0627\u0644 \u0627\u0644\u062F\u0648\u062C\u064A \u0627\u0644\u062E\u0627\u0635\u0629.",
      "Cuerpo \u2264 10 % del rango, rango \u2265 0,3 ATR y ninguna de las formas especiales de doji.",
      "\u0422\u0435\u043B\u043E \u2264 10 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430, \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u2265 0,3 ATR, \u0438 \u044D\u0442\u043E \u043D\u0435 \u043E\u0434\u043D\u0430 \u0438\u0437 \u043E\u0441\u043E\u0431\u044B\u0445 \u0444\u043E\u0440\u043C \u0434\u043E\u0434\u0436\u0438.",
      "Corpo \u2264 10 % da amplitude, amplitude \u2265 0,3 ATR e nenhuma das formas especiais de doji."
    ),
    dragonfly: L(
      "Doji (body \u2264 10 %), upper wick \u2264 10 % and lower wick \u2265 60 % of the range.",
      "Doji (K\xF6rper \u2264 10 %), oberer Docht \u2264 10 % und unterer Docht \u2265 60 % der Spanne.",
      "Doji (g\xF6vde \u2264 %10), \xFCst fitil aral\u0131\u011F\u0131n \u2264 %10'u, alt fitil \u2265 %60'\u0131.",
      "\u062F\u0648\u062C\u064A (\u0627\u0644\u062C\u0633\u0645 \u2264 10\u066A)\u060C \u0627\u0644\u0638\u0644 \u0627\u0644\u0639\u0644\u0648\u064A \u2264 10\u066A \u0648\u0627\u0644\u0638\u0644 \u0627\u0644\u0633\u0641\u0644\u064A \u2265 60\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649.",
      "Doji (cuerpo \u2264 10 %), mecha superior \u2264 10 % y mecha inferior \u2265 60 % del rango.",
      "\u0414\u043E\u0434\u0436\u0438 (\u0442\u0435\u043B\u043E \u2264 10 %), \u0432\u0435\u0440\u0445\u043D\u044F\u044F \u0442\u0435\u043D\u044C \u2264 10 %, \u043D\u0438\u0436\u043D\u044F\u044F \u2265 60 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430.",
      "Doji (corpo \u2264 10 %), pavio superior \u2264 10 % e pavio inferior \u2265 60 % da amplitude."
    ),
    gravestone: L(
      "Doji (body \u2264 10 %), lower wick \u2264 10 % and upper wick \u2265 60 % of the range.",
      "Doji (K\xF6rper \u2264 10 %), unterer Docht \u2264 10 % und oberer Docht \u2265 60 % der Spanne.",
      "Doji (g\xF6vde \u2264 %10), alt fitil aral\u0131\u011F\u0131n \u2264 %10'u, \xFCst fitil \u2265 %60'\u0131.",
      "\u062F\u0648\u062C\u064A (\u0627\u0644\u062C\u0633\u0645 \u2264 10\u066A)\u060C \u0627\u0644\u0638\u0644 \u0627\u0644\u0633\u0641\u0644\u064A \u2264 10\u066A \u0648\u0627\u0644\u0638\u0644 \u0627\u0644\u0639\u0644\u0648\u064A \u2265 60\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649.",
      "Doji (cuerpo \u2264 10 %), mecha inferior \u2264 10 % y mecha superior \u2265 60 % del rango.",
      "\u0414\u043E\u0434\u0436\u0438 (\u0442\u0435\u043B\u043E \u2264 10 %), \u043D\u0438\u0436\u043D\u044F\u044F \u0442\u0435\u043D\u044C \u2264 10 %, \u0432\u0435\u0440\u0445\u043D\u044F\u044F \u2265 60 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430.",
      "Doji (corpo \u2264 10 %), pavio inferior \u2264 10 % e pavio superior \u2265 60 % da amplitude."
    ),
    longLegged: L(
      "Doji (body \u2264 10 %), both wicks \u2265 30 % of the range, range \u2265 1 ATR.",
      "Doji (K\xF6rper \u2264 10 %), beide Dochte \u2265 30 % der Spanne, Spanne \u2265 1 ATR.",
      "Doji (g\xF6vde \u2264 %10), iki fitil de aral\u0131\u011F\u0131n \u2265 %30'u, aral\u0131k \u2265 1 ATR.",
      "\u062F\u0648\u062C\u064A (\u0627\u0644\u062C\u0633\u0645 \u2264 10\u066A)\u060C \u0643\u0644\u0627 \u0627\u0644\u0638\u0644\u064A\u0646 \u2265 30\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649\u060C \u0627\u0644\u0645\u062F\u0649 \u2265 1 ATR.",
      "Doji (cuerpo \u2264 10 %), ambas mechas \u2265 30 % del rango, rango \u2265 1 ATR.",
      "\u0414\u043E\u0434\u0436\u0438 (\u0442\u0435\u043B\u043E \u2264 10 %), \u043E\u0431\u0435 \u0442\u0435\u043D\u0438 \u2265 30 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430, \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u2265 1 ATR.",
      "Doji (corpo \u2264 10 %), os dois pavios \u2265 30 % da amplitude, amplitude \u2265 1 ATR."
    ),
    spinningTop: L(
      "Body 10\u201330 % of the range, each wick at least as long as the body, range \u2265 0.5 ATR.",
      "K\xF6rper 10\u201330 % der Spanne, jeder Docht mindestens so lang wie der K\xF6rper, Spanne \u2265 0,5 ATR.",
      "G\xF6vde aral\u0131\u011F\u0131n %10\u201330'u, her fitil en az g\xF6vde kadar uzun, aral\u0131k \u2265 0,5 ATR.",
      "\u0627\u0644\u062C\u0633\u0645 10\u201330\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649\u060C \u0643\u0644 \u0638\u0644 \u0628\u0637\u0648\u0644 \u0627\u0644\u062C\u0633\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644\u060C \u0627\u0644\u0645\u062F\u0649 \u2265 0.5 ATR.",
      "Cuerpo 10\u201330 % del rango, cada mecha al menos tan larga como el cuerpo, rango \u2265 0,5 ATR.",
      "\u0422\u0435\u043B\u043E 10\u201330 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430, \u043A\u0430\u0436\u0434\u0430\u044F \u0442\u0435\u043D\u044C \u043D\u0435 \u043A\u043E\u0440\u043E\u0447\u0435 \u0442\u0435\u043B\u0430, \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u2265 0,5 ATR.",
      "Corpo 10\u201330 % da amplitude, cada pavio pelo menos do tamanho do corpo, amplitude \u2265 0,5 ATR."
    ),
    marubozu: L(
      "Body \u2265 95 % of the range (almost no wicks), range \u2265 1 ATR.",
      "K\xF6rper \u2265 95 % der Spanne (fast keine Dochte), Spanne \u2265 1 ATR.",
      "G\xF6vde aral\u0131\u011F\u0131n \u2265 %95'i (neredeyse fitilsiz), aral\u0131k \u2265 1 ATR.",
      "\u0627\u0644\u062C\u0633\u0645 \u2265 95\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649 (\u062A\u0642\u0631\u064A\u0628\u064B\u0627 \u0628\u0644\u0627 \u0638\u0644\u0627\u0644)\u060C \u0627\u0644\u0645\u062F\u0649 \u2265 1 ATR.",
      "Cuerpo \u2265 95 % del rango (casi sin mechas), rango \u2265 1 ATR.",
      "\u0422\u0435\u043B\u043E \u2265 95 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 (\u043F\u043E\u0447\u0442\u0438 \u0431\u0435\u0437 \u0442\u0435\u043D\u0435\u0439), \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u2265 1 ATR.",
      "Corpo \u2265 95 % da amplitude (quase sem pavios), amplitude \u2265 1 ATR."
    ),
    beltHold: L(
      "Body 60\u201395 % of the range, no wick on the opening side (\u2264 2 %), range \u2265 1 ATR; it opens against the trend.",
      "K\xF6rper 60\u201395 % der Spanne, kein Docht auf der Er\xF6ffnungsseite (\u2264 2 %), Spanne \u2265 1 ATR; sie er\xF6ffnet gegen den Trend.",
      "G\xF6vde aral\u0131\u011F\u0131n %60\u201395'i, a\xE7\u0131l\u0131\u015F taraf\u0131nda fitil yok (\u2264 %2), aral\u0131k \u2265 1 ATR; trendin tersine a\xE7\u0131l\u0131r.",
      "\u0627\u0644\u062C\u0633\u0645 60\u201395\u066A \u0645\u0646 \u0627\u0644\u0645\u062F\u0649\u060C \u0628\u0644\u0627 \u0638\u0644 \u0641\u064A \u062C\u0647\u0629 \u0627\u0644\u0627\u0641\u062A\u062A\u0627\u062D (\u2264 2\u066A)\u060C \u0627\u0644\u0645\u062F\u0649 \u2265 1 ATR\u061B \u062A\u0641\u062A\u062A\u062D \u0639\u0643\u0633 \u0627\u0644\u0627\u062A\u062C\u0627\u0647.",
      "Cuerpo 60\u201395 % del rango, sin mecha en el lado de apertura (\u2264 2 %), rango \u2265 1 ATR; abre en contra de la tendencia.",
      "\u0422\u0435\u043B\u043E 60\u201395 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430, \u043D\u0435\u0442 \u0442\u0435\u043D\u0438 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F (\u2264 2 %), \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u2265 1 ATR; \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u043E\u0442\u0438\u0432 \u0442\u0440\u0435\u043D\u0434\u0430.",
      "Corpo 60\u201395 % da amplitude, sem pavio no lado da abertura (\u2264 2 %), amplitude \u2265 1 ATR; abre contra a tend\xEAncia."
    ),
    engulfing: L(
      "Candle 2 has the opposite colour and its body covers the whole body of candle 1 (and is bigger).",
      "Kerze 2 hat die Gegenfarbe und ihr K\xF6rper umschlie\xDFt den ganzen K\xF6rper von Kerze 1 (und ist gr\xF6\xDFer).",
      "2. mum ters renkte ve g\xF6vdesi 1. mumun g\xF6vdesini tamamen kaplar (ve daha b\xFCy\xFCkt\xFCr).",
      "\u0627\u0644\u0634\u0645\u0639\u0629 2 \u0628\u0644\u0648\u0646 \u0645\u0639\u0627\u0643\u0633 \u0648\u062C\u0633\u0645\u0647\u0627 \u064A\u063A\u0637\u064A \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 1 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 (\u0648\u0647\u0648 \u0623\u0643\u0628\u0631).",
      "La vela 2 es del color contrario y su cuerpo cubre todo el cuerpo de la vela 1 (y es mayor).",
      "\u0421\u0432\u0435\u0447\u0430 2 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430, \u0435\u0451 \u0442\u0435\u043B\u043E \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0442\u0435\u043B\u043E \u0441\u0432\u0435\u0447\u0438 1 (\u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u0435\u0433\u043E).",
      "O candle 2 tem a cor oposta e seu corpo cobre todo o corpo do candle 1 (e \xE9 maior)."
    ),
    harami: L(
      "Candle 1 long (body \u2265 60 % of its range and \u2265 0.8 ATR); candle 2 opposite colour, body inside candle 1's body and at most half as big.",
      "Kerze 1 lang (K\xF6rper \u2265 60 % ihrer Spanne und \u2265 0,8 ATR); Kerze 2 Gegenfarbe, K\xF6rper innerhalb des K\xF6rpers von Kerze 1 und h\xF6chstens halb so gro\xDF.",
      "1. mum uzun (g\xF6vde aral\u0131\u011F\u0131n\u0131n \u2265 %60'\u0131 ve \u2265 0,8 ATR); 2. mum ters renkte, g\xF6vdesi 1. mumun g\xF6vdesi i\xE7inde ve en fazla yar\u0131s\u0131 kadar.",
      "\u0627\u0644\u0634\u0645\u0639\u0629 1 \u0637\u0648\u064A\u0644\u0629 (\u0627\u0644\u062C\u0633\u0645 \u2265 60\u066A \u0645\u0646 \u0645\u062F\u0627\u0647\u0627 \u0648\u2265 0.8 ATR)\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0628\u0644\u0648\u0646 \u0645\u0639\u0627\u0643\u0633 \u0648\u062C\u0633\u0645\u0647\u0627 \u062F\u0627\u062E\u0644 \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 1 \u0648\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 \u0646\u0635\u0641\u0647.",
      "Vela 1 larga (cuerpo \u2265 60 % de su rango y \u2265 0,8 ATR); vela 2 de color contrario, cuerpo dentro del cuerpo de la vela 1 y como mucho la mitad.",
      "\u0421\u0432\u0435\u0447\u0430 1 \u0434\u043B\u0438\u043D\u043D\u0430\u044F (\u0442\u0435\u043B\u043E \u2265 60 % \u0435\u0451 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 \u0438 \u2265 0,8 ATR); \u0441\u0432\u0435\u0447\u0430 2 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430, \u0442\u0435\u043B\u043E \u0432\u043D\u0443\u0442\u0440\u0438 \u0442\u0435\u043B\u0430 \u0441\u0432\u0435\u0447\u0438 1 \u0438 \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 \u0435\u0433\u043E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B.",
      "Candle 1 longo (corpo \u2265 60 % da amplitude e \u2265 0,8 ATR); candle 2 de cor oposta, corpo dentro do corpo do candle 1 e no m\xE1ximo metade dele."
    ),
    haramiCross: L(
      "Candle 1 long (body \u2265 60 % of its range and \u2265 0.8 ATR); candle 2 is a doji (body \u2264 10 %) inside candle 1's body.",
      "Kerze 1 lang (K\xF6rper \u2265 60 % ihrer Spanne und \u2265 0,8 ATR); Kerze 2 ist ein Doji (K\xF6rper \u2264 10 %) innerhalb des K\xF6rpers von Kerze 1.",
      "1. mum uzun (g\xF6vde aral\u0131\u011F\u0131n\u0131n \u2265 %60'\u0131 ve \u2265 0,8 ATR); 2. mum 1. mumun g\xF6vdesi i\xE7inde bir doji (g\xF6vde \u2264 %10).",
      "\u0627\u0644\u0634\u0645\u0639\u0629 1 \u0637\u0648\u064A\u0644\u0629 (\u0627\u0644\u062C\u0633\u0645 \u2265 60\u066A \u0645\u0646 \u0645\u062F\u0627\u0647\u0627 \u0648\u2265 0.8 ATR)\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u062F\u0648\u062C\u064A (\u0627\u0644\u062C\u0633\u0645 \u2264 10\u066A) \u062F\u0627\u062E\u0644 \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 1.",
      "Vela 1 larga (cuerpo \u2265 60 % de su rango y \u2265 0,8 ATR); la vela 2 es un doji (cuerpo \u2264 10 %) dentro del cuerpo de la vela 1.",
      "\u0421\u0432\u0435\u0447\u0430 1 \u0434\u043B\u0438\u043D\u043D\u0430\u044F (\u0442\u0435\u043B\u043E \u2265 60 % \u0435\u0451 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 \u0438 \u2265 0,8 ATR); \u0441\u0432\u0435\u0447\u0430 2 \u2013 \u0434\u043E\u0434\u0436\u0438 (\u0442\u0435\u043B\u043E \u2264 10 %) \u0432\u043D\u0443\u0442\u0440\u0438 \u0442\u0435\u043B\u0430 \u0441\u0432\u0435\u0447\u0438 1.",
      "Candle 1 longo (corpo \u2265 60 % da amplitude e \u2265 0,8 ATR); o candle 2 \xE9 um doji (corpo \u2264 10 %) dentro do corpo do candle 1."
    ),
    piercing: L(
      "Candle 1 long; candle 2 opposite colour, opens at or beyond candle 1's close and closes past the middle of candle 1's body, but not beyond its open.",
      "Kerze 1 lang; Kerze 2 Gegenfarbe, er\xF6ffnet am oder jenseits des Schlusses von Kerze 1 und schlie\xDFt \xFCber die Mitte des K\xF6rpers von Kerze 1 hinaus, aber nicht jenseits ihrer Er\xF6ffnung.",
      "1. mum uzun; 2. mum ters renkte, 1. mumun kapan\u0131\u015F\u0131nda ya da \xF6tesinde a\xE7\u0131l\u0131r, 1. mumun g\xF6vde ortas\u0131n\u0131 ge\xE7erek kapan\u0131r ama a\xE7\u0131l\u0131\u015F\u0131n\u0131 a\u015Fmaz.",
      "\u0627\u0644\u0634\u0645\u0639\u0629 1 \u0637\u0648\u064A\u0644\u0629\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0628\u0644\u0648\u0646 \u0645\u0639\u0627\u0643\u0633\u060C \u062A\u0641\u062A\u062A\u062D \u0639\u0646\u062F \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0634\u0645\u0639\u0629 1 \u0623\u0648 \u0628\u0639\u062F\u0647 \u0648\u062A\u063A\u0644\u0642 \u0645\u062A\u062C\u0627\u0648\u0632\u0629 \u0645\u0646\u062A\u0635\u0641 \u062C\u0633\u0645\u0647\u0627 \u062F\u0648\u0646 \u062A\u062C\u0627\u0648\u0632 \u0627\u0641\u062A\u062A\u0627\u062D\u0647\u0627.",
      "Vela 1 larga; vela 2 de color contrario, abre en el cierre de la vela 1 o m\xE1s all\xE1 y cierra pasando la mitad de su cuerpo, pero no m\xE1s all\xE1 de su apertura.",
      "\u0421\u0432\u0435\u0447\u0430 1 \u0434\u043B\u0438\u043D\u043D\u0430\u044F; \u0441\u0432\u0435\u0447\u0430 2 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0438 \u0441\u0432\u0435\u0447\u0438 1 \u0438\u043B\u0438 \u0437\u0430 \u043D\u0438\u043C \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u043E\u0439 \u0435\u0451 \u0442\u0435\u043B\u0430, \u043D\u043E \u043D\u0435 \u0437\u0430 \u0435\u0451 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435\u043C.",
      "Candle 1 longo; candle 2 de cor oposta, abre no fechamento do candle 1 ou al\xE9m e fecha passando do meio do corpo dele, mas n\xE3o al\xE9m da sua abertura."
    ),
    tweezer: L(
      "Two candles of opposite colour (candle 1 range \u2265 0.5 ATR); their extremes on the trend side (lows after a fall, highs after a rise) differ by \u2264 0.1 ATR.",
      "Zwei Kerzen in Gegenfarbe (Spanne von Kerze 1 \u2265 0,5 ATR); ihre Extreme auf der Trendseite (Tiefs nach einem Fall, Hochs nach einem Anstieg) liegen \u2264 0,1 ATR auseinander.",
      "Ters renkte iki mum (1. mum aral\u0131\u011F\u0131 \u2265 0,5 ATR); trend taraf\u0131ndaki u\xE7lar\u0131 (d\xFC\u015F\xFC\u015Ften sonra dipler, y\xFCkseli\u015Ften sonra tepeler) aras\u0131ndaki fark \u2264 0,1 ATR.",
      "\u0634\u0645\u0639\u062A\u0627\u0646 \u0628\u0644\u0648\u0646\u064A\u0646 \u0645\u062A\u0639\u0627\u0643\u0633\u064A\u0646 (\u0645\u062F\u0649 \u0627\u0644\u0634\u0645\u0639\u0629 1 \u2265 0.5 ATR)\u061B \u0637\u0631\u0641\u0627\u0647\u0645\u0627 \u0641\u064A \u062C\u0647\u0629 \u0627\u0644\u0627\u062A\u062C\u0627\u0647 (\u0627\u0644\u0642\u064A\u0639\u0627\u0646 \u0628\u0639\u062F \u0647\u0628\u0648\u0637\u060C \u0627\u0644\u0642\u0645\u0645 \u0628\u0639\u062F \u0635\u0639\u0648\u062F) \u064A\u062E\u062A\u0644\u0641\u0627\u0646 \u0628\u0640 \u2264 0.1 ATR.",
      "Dos velas de colores contrarios (rango de la vela 1 \u2265 0,5 ATR); sus extremos del lado de la tendencia (m\xEDnimos tras una ca\xEDda, m\xE1ximos tras una subida) difieren \u2264 0,1 ATR.",
      "\u0414\u0432\u0435 \u0441\u0432\u0435\u0447\u0438 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 (\u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u0441\u0432\u0435\u0447\u0438 1 \u2265 0,5 ATR); \u0438\u0445 \u044D\u043A\u0441\u0442\u0440\u0435\u043C\u0443\u043C\u044B \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0442\u0440\u0435\u043D\u0434\u0430 (\u043C\u0438\u043D\u0438\u043C\u0443\u043C\u044B \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u044F, \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u044B \u043F\u043E\u0441\u043B\u0435 \u0440\u043E\u0441\u0442\u0430) \u0440\u0430\u0437\u043B\u0438\u0447\u0430\u044E\u0442\u0441\u044F \u2264 0,1 ATR.",
      "Dois candles de cores opostas (amplitude do candle 1 \u2265 0,5 ATR); seus extremos do lado da tend\xEAncia (fundos ap\xF3s queda, topos ap\xF3s alta) diferem \u2264 0,1 ATR."
    ),
    kicker: L(
      "Two long candles of opposite colour; candle 2 opens beyond candle 1's open \u2013 a real price gap.",
      "Zwei lange Kerzen in Gegenfarbe; Kerze 2 er\xF6ffnet jenseits der Er\xF6ffnung von Kerze 1 \u2013 eine echte Kursl\xFCcke.",
      "Ters renkte iki uzun mum; 2. mum 1. mumun a\xE7\u0131l\u0131\u015F\u0131n\u0131n \xF6tesinde a\xE7\u0131l\u0131r \u2013 ger\xE7ek bir fiyat bo\u015Flu\u011Fu.",
      "\u0634\u0645\u0639\u062A\u0627\u0646 \u0637\u0648\u064A\u0644\u062A\u0627\u0646 \u0628\u0644\u0648\u0646\u064A\u0646 \u0645\u062A\u0639\u0627\u0643\u0633\u064A\u0646\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u062A\u0641\u062A\u062A\u062D \u0645\u062A\u062C\u0627\u0648\u0632\u0629 \u0627\u0641\u062A\u062A\u0627\u062D \u0627\u0644\u0634\u0645\u0639\u0629 1 \u2013 \u0641\u062C\u0648\u0629 \u0633\u0639\u0631\u064A\u0629 \u062D\u0642\u064A\u0642\u064A\u0629.",
      "Dos velas largas de colores contrarios; la vela 2 abre m\xE1s all\xE1 de la apertura de la vela 1: un hueco de precio real.",
      "\u0414\u0432\u0435 \u0434\u043B\u0438\u043D\u043D\u044B\u0435 \u0441\u0432\u0435\u0447\u0438 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430; \u0441\u0432\u0435\u0447\u0430 2 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0441\u0432\u0435\u0447\u0438 1 \u2013 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0438\u0439 \u0446\u0435\u043D\u043E\u0432\u043E\u0439 \u0440\u0430\u0437\u0440\u044B\u0432.",
      "Dois candles longos de cores opostas; o candle 2 abre al\xE9m da abertura do candle 1 \u2013 um gap de pre\xE7o real."
    ),
    matchingLow: L(
      "Two falling candles (candle 1 long) that close at the same price (\xB1 0.05 ATR).",
      "Zwei fallende Kerzen (Kerze 1 lang), die auf demselben Preis schlie\xDFen (\xB1 0,05 ATR).",
      "Ayn\u0131 fiyatta kapanan iki d\xFC\u015Fen mum (1. mum uzun) (\xB1 0,05 ATR).",
      "\u0634\u0645\u0639\u062A\u0627\u0646 \u0647\u0627\u0628\u0637\u062A\u0627\u0646 (\u0627\u0644\u0634\u0645\u0639\u0629 1 \u0637\u0648\u064A\u0644\u0629) \u062A\u063A\u0644\u0642\u0627\u0646 \u0639\u0646\u062F \u0627\u0644\u0633\u0639\u0631 \u0646\u0641\u0633\u0647 (\xB1 0.05 ATR).",
      "Dos velas de bajada (la 1 larga) que cierran al mismo precio (\xB1 0,05 ATR).",
      "\u0414\u0432\u0435 \u043F\u0430\u0434\u0430\u044E\u0449\u0438\u0435 \u0441\u0432\u0435\u0447\u0438 (\u0441\u0432\u0435\u0447\u0430 1 \u0434\u043B\u0438\u043D\u043D\u0430\u044F), \u0437\u0430\u043A\u0440\u044B\u0432\u0448\u0438\u0435\u0441\u044F \u043D\u0430 \u043E\u0434\u043D\u043E\u0439 \u0446\u0435\u043D\u0435 (\xB1 0,05 ATR).",
      "Dois candles de queda (o 1 longo) que fecham no mesmo pre\xE7o (\xB1 0,05 ATR)."
    ),
    onNeck: L(
      "Long falling candle 1; rising candle 2 opens below candle 1's low (gap) and closes at that low (\xB1 0.05 ATR).",
      "Lange fallende Kerze 1; steigende Kerze 2 er\xF6ffnet unter dem Tief von Kerze 1 (L\xFCcke) und schlie\xDFt an diesem Tief (\xB1 0,05 ATR).",
      "Uzun d\xFC\u015Fen 1. mum; y\xFCkselen 2. mum 1. mumun dibinin alt\u0131nda a\xE7\u0131l\u0131r (bo\u015Fluk) ve o dipte kapan\u0131r (\xB1 0,05 ATR).",
      "\u0634\u0645\u0639\u0629 1 \u0647\u0627\u0628\u0637\u0629 \u0637\u0648\u064A\u0644\u0629\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0627\u0644\u0635\u0627\u0639\u062F\u0629 \u062A\u0641\u062A\u062A\u062D \u062A\u062D\u062A \u0642\u0627\u0639 \u0627\u0644\u0634\u0645\u0639\u0629 1 (\u0641\u062C\u0648\u0629) \u0648\u062A\u063A\u0644\u0642 \u0639\u0646\u062F \u0647\u0630\u0627 \u0627\u0644\u0642\u0627\u0639 (\xB1 0.05 ATR).",
      "Vela 1 de bajada larga; la vela 2 de subida abre por debajo del m\xEDnimo de la vela 1 (hueco) y cierra en ese m\xEDnimo (\xB1 0,05 ATR).",
      "\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u043F\u0430\u0434\u0430\u044E\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 1; \u0440\u0430\u0441\u0442\u0443\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 2 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0438\u0436\u0435 \u043C\u0438\u043D\u0438\u043C\u0443\u043C\u0430 \u0441\u0432\u0435\u0447\u0438 1 (\u0440\u0430\u0437\u0440\u044B\u0432) \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u043C\u0438\u043D\u0438\u043C\u0443\u043C\u0435 (\xB1 0,05 ATR).",
      "Candle 1 de queda longo; o candle 2 de alta abre abaixo da m\xEDnima do candle 1 (gap) e fecha nessa m\xEDnima (\xB1 0,05 ATR)."
    ),
    inNeck: L(
      "Long falling candle 1; rising candle 2 opens below candle 1's low (gap) and closes just inside candle 1's body (at most 10 % into it).",
      "Lange fallende Kerze 1; steigende Kerze 2 er\xF6ffnet unter dem Tief von Kerze 1 (L\xFCcke) und schlie\xDFt knapp im K\xF6rper von Kerze 1 (h\xF6chstens 10 % hinein).",
      "Uzun d\xFC\u015Fen 1. mum; y\xFCkselen 2. mum 1. mumun dibinin alt\u0131nda a\xE7\u0131l\u0131r (bo\u015Fluk) ve 1. mumun g\xF6vdesinin hemen i\xE7inde kapan\u0131r (en fazla %10).",
      "\u0634\u0645\u0639\u0629 1 \u0647\u0627\u0628\u0637\u0629 \u0637\u0648\u064A\u0644\u0629\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0627\u0644\u0635\u0627\u0639\u062F\u0629 \u062A\u0641\u062A\u062A\u062D \u062A\u062D\u062A \u0642\u0627\u0639 \u0627\u0644\u0634\u0645\u0639\u0629 1 (\u0641\u062C\u0648\u0629) \u0648\u062A\u063A\u0644\u0642 \u062F\u0627\u062E\u0644 \u062C\u0633\u0645\u0647\u0627 \u0628\u0642\u0644\u064A\u0644 (10\u066A \u0643\u062D\u062F \u0623\u0642\u0635\u0649).",
      "Vela 1 de bajada larga; la vela 2 de subida abre por debajo del m\xEDnimo de la vela 1 (hueco) y cierra apenas dentro de su cuerpo (como mucho un 10 %).",
      "\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u043F\u0430\u0434\u0430\u044E\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 1; \u0440\u0430\u0441\u0442\u0443\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 2 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0438\u0436\u0435 \u043C\u0438\u043D\u0438\u043C\u0443\u043C\u0430 \u0441\u0432\u0435\u0447\u0438 1 (\u0440\u0430\u0437\u0440\u044B\u0432) \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0447\u0443\u0442\u044C \u0432\u043D\u0443\u0442\u0440\u0438 \u0435\u0451 \u0442\u0435\u043B\u0430 (\u043D\u0435 \u0431\u043E\u043B\u0435\u0435 10 %).",
      "Candle 1 de queda longo; o candle 2 de alta abre abaixo da m\xEDnima do candle 1 (gap) e fecha logo dentro do corpo dele (no m\xE1ximo 10 %)."
    ),
    separating: L(
      "Candle 2 has the opposite colour, opens at candle 1's open (\xB1 0.05 ATR) and has a long body (\u2265 60 % of its range and \u2265 0.8 ATR) in the trend direction.",
      "Kerze 2 hat die Gegenfarbe, er\xF6ffnet auf der Er\xF6ffnung von Kerze 1 (\xB1 0,05 ATR) und hat einen langen K\xF6rper (\u2265 60 % ihrer Spanne und \u2265 0,8 ATR) in Trendrichtung.",
      "2. mum ters renkte, 1. mumun a\xE7\u0131l\u0131\u015F\u0131nda a\xE7\u0131l\u0131r (\xB1 0,05 ATR) ve trend y\xF6n\xFCnde uzun bir g\xF6vdesi vard\u0131r (aral\u0131\u011F\u0131n\u0131n \u2265 %60'\u0131 ve \u2265 0,8 ATR).",
      "\u0627\u0644\u0634\u0645\u0639\u0629 2 \u0628\u0644\u0648\u0646 \u0645\u0639\u0627\u0643\u0633\u060C \u062A\u0641\u062A\u062A\u062D \u0639\u0646\u062F \u0627\u0641\u062A\u062A\u0627\u062D \u0627\u0644\u0634\u0645\u0639\u0629 1 (\xB1 0.05 ATR) \u0648\u0644\u0647\u0627 \u062C\u0633\u0645 \u0637\u0648\u064A\u0644 (\u2265 60\u066A \u0645\u0646 \u0645\u062F\u0627\u0647\u0627 \u0648\u2265 0.8 ATR) \u0641\u064A \u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u062A\u0631\u0646\u062F.",
      "La vela 2 es del color contrario, abre en la apertura de la vela 1 (\xB1 0,05 ATR) y tiene un cuerpo largo (\u2265 60 % de su rango y \u2265 0,8 ATR) en la direcci\xF3n de la tendencia.",
      "\u0421\u0432\u0435\u0447\u0430 2 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0438 \u0441\u0432\u0435\u0447\u0438 1 (\xB1 0,05 ATR) \u0438 \u0438\u043C\u0435\u0435\u0442 \u0434\u043B\u0438\u043D\u043D\u043E\u0435 \u0442\u0435\u043B\u043E (\u2265 60 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 \u0438 \u2265 0,8 ATR) \u043F\u043E \u0442\u0440\u0435\u043D\u0434\u0443.",
      "O candle 2 tem a cor oposta, abre na abertura do candle 1 (\xB1 0,05 ATR) e tem corpo longo (\u2265 60 % da amplitude e \u2265 0,8 ATR) na dire\xE7\xE3o da tend\xEAncia."
    ),
    star: L(
      "Candle 1 long; candle 2 small (body \u2264 30 % of candle 1's body and > 10 % of its own range) beyond candle 1's close; candle 3 of the opposite colour closes past the middle of candle 1's body.",
      "Kerze 1 lang; Kerze 2 klein (K\xF6rper \u2264 30 % des K\xF6rpers von Kerze 1 und > 10 % der eigenen Spanne) jenseits des Schlusses von Kerze 1; Kerze 3 in Gegenfarbe schlie\xDFt \xFCber die Mitte des K\xF6rpers von Kerze 1 hinaus.",
      "1. mum uzun; 2. mum k\xFC\xE7\xFCk (g\xF6vdesi 1. mumun g\xF6vdesinin \u2264 %30'u ve kendi aral\u0131\u011F\u0131n\u0131n > %10'u) ve 1. mumun kapan\u0131\u015F\u0131n\u0131n \xF6tesinde; ters renkli 3. mum 1. mumun g\xF6vde ortas\u0131n\u0131 ge\xE7erek kapan\u0131r.",
      "\u0627\u0644\u0634\u0645\u0639\u0629 1 \u0637\u0648\u064A\u0644\u0629\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0635\u063A\u064A\u0631\u0629 (\u062C\u0633\u0645\u0647\u0627 \u2264 30\u066A \u0645\u0646 \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 1 \u0648> 10\u066A \u0645\u0646 \u0645\u062F\u0627\u0647\u0627) \u0628\u0639\u062F \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0634\u0645\u0639\u0629 1\u061B \u0627\u0644\u0634\u0645\u0639\u0629 3 \u0628\u0644\u0648\u0646 \u0645\u0639\u0627\u0643\u0633 \u062A\u063A\u0644\u0642 \u0645\u062A\u062C\u0627\u0648\u0632\u0629 \u0645\u0646\u062A\u0635\u0641 \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 1.",
      "Vela 1 larga; vela 2 peque\xF1a (cuerpo \u2264 30 % del de la vela 1 y > 10 % de su propio rango) m\xE1s all\xE1 del cierre de la vela 1; la vela 3, de color contrario, cierra pasando la mitad del cuerpo de la vela 1.",
      "\u0421\u0432\u0435\u0447\u0430 1 \u0434\u043B\u0438\u043D\u043D\u0430\u044F; \u0441\u0432\u0435\u0447\u0430 2 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F (\u0442\u0435\u043B\u043E \u2264 30 % \u0442\u0435\u043B\u0430 \u0441\u0432\u0435\u0447\u0438 1 \u0438 > 10 % \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0433\u043E \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430) \u0437\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0441\u0432\u0435\u0447\u0438 1; \u0441\u0432\u0435\u0447\u0430 3 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u043E\u0439 \u0442\u0435\u043B\u0430 \u0441\u0432\u0435\u0447\u0438 1.",
      "Candle 1 longo; candle 2 pequeno (corpo \u2264 30 % do corpo do candle 1 e > 10 % da pr\xF3pria amplitude) al\xE9m do fechamento do candle 1; o candle 3, de cor oposta, fecha passando o meio do corpo do candle 1."
    ),
    dojiStar: L(
      "Like the star, but candle 2 is a doji (body \u2264 10 % of its range).",
      "Wie der Stern, aber Kerze 2 ist ein Doji (K\xF6rper \u2264 10 % ihrer Spanne).",
      "Y\u0131ld\u0131z gibi, ama 2. mum bir doji (g\xF6vde aral\u0131\u011F\u0131n\u0131n \u2264 %10'u).",
      "\u0645\u062B\u0644 \u0627\u0644\u0646\u062C\u0645\u0629\u060C \u0644\u0643\u0646 \u0627\u0644\u0634\u0645\u0639\u0629 2 \u062F\u0648\u062C\u064A (\u0627\u0644\u062C\u0633\u0645 \u2264 10\u066A \u0645\u0646 \u0645\u062F\u0627\u0647\u0627).",
      "Como la estrella, pero la vela 2 es un doji (cuerpo \u2264 10 % de su rango).",
      "\u041A\u0430\u043A \u0437\u0432\u0435\u0437\u0434\u0430, \u043D\u043E \u0441\u0432\u0435\u0447\u0430 2 \u2013 \u0434\u043E\u0434\u0436\u0438 (\u0442\u0435\u043B\u043E \u2264 10 % \u0435\u0451 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430).",
      "Como a estrela, mas o candle 2 \xE9 um doji (corpo \u2264 10 % da amplitude)."
    ),
    abandoned: L(
      "A doji star with real gaps: the doji's whole range (wicks included) does not touch candles 1 and 3.",
      "Ein Doji-Stern mit echten L\xFCcken: die ganze Spanne des Doji (mit Dochten) ber\xFChrt Kerze 1 und 3 nicht.",
      "Ger\xE7ek bo\u015Fluklu bir doji y\u0131ld\u0131z\u0131: dojinin t\xFCm aral\u0131\u011F\u0131 (fitiller dahil) 1. ve 3. mumlara de\u011Fmez.",
      "\u0646\u062C\u0645\u0629 \u062F\u0648\u062C\u064A \u0628\u0641\u062C\u0648\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629: \u0645\u062F\u0649 \u0627\u0644\u062F\u0648\u062C\u064A \u0643\u0644\u0647 (\u0645\u0639 \u0627\u0644\u0638\u0644\u0627\u0644) \u0644\u0627 \u064A\u0644\u0645\u0633 \u0627\u0644\u0634\u0645\u0639\u062A\u064A\u0646 1 \u06483.",
      "Una estrella doji con huecos reales: todo el rango del doji (mechas incluidas) no toca las velas 1 y 3.",
      "\u0414\u043E\u0434\u0436\u0438-\u0437\u0432\u0435\u0437\u0434\u0430 \u0441 \u043D\u0430\u0441\u0442\u043E\u044F\u0449\u0438\u043C\u0438 \u0440\u0430\u0437\u0440\u044B\u0432\u0430\u043C\u0438: \u0432\u0435\u0441\u044C \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u0434\u043E\u0434\u0436\u0438 (\u0441 \u0442\u0435\u043D\u044F\u043C\u0438) \u043D\u0435 \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u0441\u0432\u0435\u0447\u0435\u0439 1 \u0438 3.",
      "Uma estrela doji com gaps reais: toda a amplitude do doji (com pavios) n\xE3o toca os candles 1 e 3."
    ),
    soldiers: L(
      "Three candles of the same colour, each body \u2265 60 % of its range and \u2265 0.5 ATR, small wick at the close (\u2264 25 %); each opens inside the previous body and closes further.",
      "Drei Kerzen gleicher Farbe, jeder K\xF6rper \u2265 60 % seiner Spanne und \u2265 0,5 ATR, kleiner Docht am Schluss (\u2264 25 %); jede er\xF6ffnet im vorigen K\xF6rper und schlie\xDFt weiter.",
      "Ayn\u0131 renkte \xFC\xE7 mum; her g\xF6vde aral\u0131\u011F\u0131n\u0131n \u2265 %60'\u0131 ve \u2265 0,5 ATR, kapan\u0131\u015F taraf\u0131nda k\xFC\xE7\xFCk fitil (\u2264 %25); her biri \xF6ncekinin g\xF6vdesinde a\xE7\u0131l\u0131r ve daha ileride kapan\u0131r.",
      "\u062B\u0644\u0627\u062B \u0634\u0645\u0648\u0639 \u0645\u0646 \u0627\u0644\u0644\u0648\u0646 \u0646\u0641\u0633\u0647\u060C \u0643\u0644 \u062C\u0633\u0645 \u2265 60\u066A \u0645\u0646 \u0645\u062F\u0627\u0647 \u0648\u2265 0.5 ATR\u060C \u0648\u0638\u0644 \u0635\u063A\u064A\u0631 \u0639\u0646\u062F \u0627\u0644\u0625\u063A\u0644\u0627\u0642 (\u2264 25\u066A)\u061B \u0643\u0644 \u0634\u0645\u0639\u0629 \u062A\u0641\u062A\u062A\u062D \u062F\u0627\u062E\u0644 \u0627\u0644\u062C\u0633\u0645 \u0627\u0644\u0633\u0627\u0628\u0642 \u0648\u062A\u063A\u0644\u0642 \u0623\u0628\u0639\u062F \u0645\u0646\u0647.",
      "Tres velas del mismo color, cada cuerpo \u2265 60 % de su rango y \u2265 0,5 ATR, mecha peque\xF1a en el cierre (\u2264 25 %); cada una abre dentro del cuerpo anterior y cierra m\xE1s all\xE1.",
      "\u0422\u0440\u0438 \u0441\u0432\u0435\u0447\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430, \u043A\u0430\u0436\u0434\u043E\u0435 \u0442\u0435\u043B\u043E \u2265 60 % \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 \u0438 \u2265 0,5 ATR, \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F \u0442\u0435\u043D\u044C \u0443 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F (\u2264 25 %); \u043A\u0430\u0436\u0434\u0430\u044F \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u0442\u0435\u043B\u0430 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0434\u0430\u043B\u044C\u0448\u0435.",
      "Tr\xEAs candles da mesma cor, cada corpo \u2265 60 % da amplitude e \u2265 0,5 ATR, pavio pequeno no fechamento (\u2264 25 %); cada um abre dentro do corpo anterior e fecha mais adiante."
    ),
    identicalCrows: L(
      "Three black crows where each candle opens at the previous close (\xB1 0.05 ATR).",
      "Drei schwarze Kr\xE4hen, bei denen jede Kerze auf dem vorigen Schluss er\xF6ffnet (\xB1 0,05 ATR).",
      "Her mumun bir \xF6nceki kapan\u0131\u015Fta a\xE7\u0131ld\u0131\u011F\u0131 \xFC\xE7 kara karga (\xB1 0,05 ATR).",
      "\u062B\u0644\u0627\u062B\u0629 \u063A\u0631\u0628\u0627\u0646 \u0633\u0648\u062F \u062A\u0641\u062A\u062A\u062D \u0641\u064A\u0647\u0627 \u0643\u0644 \u0634\u0645\u0639\u0629 \u0639\u0646\u062F \u0627\u0644\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0633\u0627\u0628\u0642 (\xB1 0.05 ATR).",
      "Tres cuervos negros en los que cada vela abre en el cierre anterior (\xB1 0,05 ATR).",
      "\u0422\u0440\u0438 \u0447\u0451\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u043D\u044B, \u0433\u0434\u0435 \u043A\u0430\u0436\u0434\u0430\u044F \u0441\u0432\u0435\u0447\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u043C \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0438 (\xB1 0,05 ATR).",
      "Tr\xEAs corvos negros em que cada candle abre no fechamento anterior (\xB1 0,05 ATR)."
    ),
    threeInside: L(
      "A harami (candle 2 inside the body of long candle 1, at most half its size), then candle 3 closes beyond candle 1's open.",
      "Ein Harami (Kerze 2 im K\xF6rper der langen Kerze 1, h\xF6chstens halb so gro\xDF), dann schlie\xDFt Kerze 3 jenseits der Er\xF6ffnung von Kerze 1.",
      "Bir harami (2. mum uzun 1. mumun g\xF6vdesinde, en fazla yar\u0131s\u0131 kadar), ard\u0131ndan 3. mum 1. mumun a\xE7\u0131l\u0131\u015F\u0131n\u0131n \xF6tesinde kapan\u0131r.",
      "\u0647\u0627\u0631\u0627\u0645\u064A (\u0627\u0644\u0634\u0645\u0639\u0629 2 \u062F\u0627\u062E\u0644 \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 1 \u0627\u0644\u0637\u0648\u064A\u0644\u0629\u060C \u0628\u0646\u0635\u0641 \u062D\u062C\u0645\u0647\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0643\u062B\u0631)\u060C \u062B\u0645 \u062A\u063A\u0644\u0642 \u0627\u0644\u0634\u0645\u0639\u0629 3 \u0645\u062A\u062C\u0627\u0648\u0632\u0629 \u0627\u0641\u062A\u062A\u0627\u062D \u0627\u0644\u0634\u0645\u0639\u0629 1.",
      "Un harami (vela 2 dentro del cuerpo de la vela 1 larga, como mucho la mitad), luego la vela 3 cierra m\xE1s all\xE1 de la apertura de la vela 1.",
      "\u0425\u0430\u0440\u0430\u043C\u0438 (\u0441\u0432\u0435\u0447\u0430 2 \u0432\u043D\u0443\u0442\u0440\u0438 \u0442\u0435\u043B\u0430 \u0434\u043B\u0438\u043D\u043D\u043E\u0439 \u0441\u0432\u0435\u0447\u0438 1, \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B), \u0437\u0430\u0442\u0435\u043C \u0441\u0432\u0435\u0447\u0430 3 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0441\u0432\u0435\u0447\u0438 1.",
      "Um harami (candle 2 dentro do corpo do candle 1 longo, no m\xE1ximo metade), depois o candle 3 fecha al\xE9m da abertura do candle 1."
    ),
    threeOutside: L(
      "An engulfing (candle 2 covers candle 1's body), then candle 3 closes further in the same direction.",
      "Ein Engulfing (Kerze 2 umschlie\xDFt den K\xF6rper von Kerze 1), dann schlie\xDFt Kerze 3 weiter in dieselbe Richtung.",
      "Bir yutan formasyon (2. mum 1. mumun g\xF6vdesini kaplar), ard\u0131ndan 3. mum ayn\u0131 y\xF6nde daha ileride kapan\u0131r.",
      "\u0627\u0628\u062A\u0644\u0627\u0639 (\u0627\u0644\u0634\u0645\u0639\u0629 2 \u062A\u063A\u0637\u064A \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 1)\u060C \u062B\u0645 \u062A\u063A\u0644\u0642 \u0627\u0644\u0634\u0645\u0639\u0629 3 \u0623\u0628\u0639\u062F \u0641\u064A \u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u0646\u0641\u0633\u0647.",
      "Un envolvente (la vela 2 cubre el cuerpo de la vela 1), luego la vela 3 cierra m\xE1s lejos en la misma direcci\xF3n.",
      "\u041F\u043E\u0433\u043B\u043E\u0449\u0435\u043D\u0438\u0435 (\u0441\u0432\u0435\u0447\u0430 2 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0442\u0435\u043B\u043E \u0441\u0432\u0435\u0447\u0438 1), \u0437\u0430\u0442\u0435\u043C \u0441\u0432\u0435\u0447\u0430 3 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0434\u0430\u043B\u044C\u0448\u0435 \u0432 \u0442\u0443 \u0436\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u0443.",
      "Um engolfo (o candle 2 cobre o corpo do candle 1), depois o candle 3 fecha mais adiante na mesma dire\xE7\xE3o."
    ),
    lineStrike: L(
      "Three candles of the trend colour, each closing further; candle 4 of the opposite colour opens beyond candle 3's close and closes beyond candle 1's open (body \u2265 1 ATR).",
      "Drei Kerzen in Trendfarbe, jede schlie\xDFt weiter; Kerze 4 in Gegenfarbe er\xF6ffnet jenseits des Schlusses von Kerze 3 und schlie\xDFt jenseits der Er\xF6ffnung von Kerze 1 (K\xF6rper \u2265 1 ATR).",
      "Trend renginde, her biri daha ileride kapanan \xFC\xE7 mum; ters renkli 4. mum 3. mumun kapan\u0131\u015F\u0131n\u0131n \xF6tesinde a\xE7\u0131l\u0131r ve 1. mumun a\xE7\u0131l\u0131\u015F\u0131n\u0131n \xF6tesinde kapan\u0131r (g\xF6vde \u2265 1 ATR).",
      "\u062B\u0644\u0627\u062B \u0634\u0645\u0648\u0639 \u0628\u0644\u0648\u0646 \u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u062A\u063A\u0644\u0642 \u0643\u0644 \u0645\u0646\u0647\u0627 \u0623\u0628\u0639\u062F\u061B \u0627\u0644\u0634\u0645\u0639\u0629 4 \u0628\u0644\u0648\u0646 \u0645\u0639\u0627\u0643\u0633 \u062A\u0641\u062A\u062A\u062D \u0628\u0639\u062F \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0634\u0645\u0639\u0629 3 \u0648\u062A\u063A\u0644\u0642 \u0645\u062A\u062C\u0627\u0648\u0632\u0629 \u0627\u0641\u062A\u062A\u0627\u062D \u0627\u0644\u0634\u0645\u0639\u0629 1 (\u0627\u0644\u062C\u0633\u0645 \u2265 1 ATR).",
      "Tres velas del color de la tendencia, cada una cierra m\xE1s lejos; la vela 4, de color contrario, abre m\xE1s all\xE1 del cierre de la vela 3 y cierra m\xE1s all\xE1 de la apertura de la vela 1 (cuerpo \u2265 1 ATR).",
      "\u0422\u0440\u0438 \u0441\u0432\u0435\u0447\u0438 \u0446\u0432\u0435\u0442\u0430 \u0442\u0440\u0435\u043D\u0434\u0430, \u043A\u0430\u0436\u0434\u0430\u044F \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0434\u0430\u043B\u044C\u0448\u0435; \u0441\u0432\u0435\u0447\u0430 4 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0441\u0432\u0435\u0447\u0438 3 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0441\u0432\u0435\u0447\u0438 1 (\u0442\u0435\u043B\u043E \u2265 1 ATR).",
      "Tr\xEAs candles da cor da tend\xEAncia, cada um fechando mais adiante; o candle 4, de cor oposta, abre al\xE9m do fechamento do candle 3 e fecha al\xE9m da abertura do candle 1 (corpo \u2265 1 ATR)."
    ),
    threeMethods: L(
      "Long candle 1; three small candles (body \u2264 half of candle 1) stay inside its range and drift against it; long candle 5 closes beyond candle 1's close.",
      "Lange Kerze 1; drei kleine Kerzen (K\xF6rper \u2264 halber K\xF6rper von Kerze 1) bleiben in ihrer Spanne und laufen gegen sie; lange Kerze 5 schlie\xDFt jenseits des Schlusses von Kerze 1.",
      "Uzun 1. mum; \xFC\xE7 k\xFC\xE7\xFCk mum (g\xF6vde \u2264 1. mumun yar\u0131s\u0131) onun aral\u0131\u011F\u0131nda kal\u0131r ve ters y\xF6ne kayar; uzun 5. mum 1. mumun kapan\u0131\u015F\u0131n\u0131n \xF6tesinde kapan\u0131r.",
      "\u0634\u0645\u0639\u0629 1 \u0637\u0648\u064A\u0644\u0629\u061B \u062B\u0644\u0627\u062B \u0634\u0645\u0648\u0639 \u0635\u063A\u064A\u0631\u0629 (\u0627\u0644\u062C\u0633\u0645 \u2264 \u0646\u0635\u0641 \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 1) \u062A\u0628\u0642\u0649 \u062F\u0627\u062E\u0644 \u0645\u062F\u0627\u0647\u0627 \u0648\u062A\u0646\u062C\u0631\u0641 \u0639\u0643\u0633\u0647\u0627\u061B \u0627\u0644\u0634\u0645\u0639\u0629 5 \u0627\u0644\u0637\u0648\u064A\u0644\u0629 \u062A\u063A\u0644\u0642 \u0645\u062A\u062C\u0627\u0648\u0632\u0629 \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0634\u0645\u0639\u0629 1.",
      "Vela 1 larga; tres velas peque\xF1as (cuerpo \u2264 la mitad de la vela 1) se quedan dentro de su rango y van en contra; la vela 5, larga, cierra m\xE1s all\xE1 del cierre de la vela 1.",
      "\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0441\u0432\u0435\u0447\u0430 1; \u0442\u0440\u0438 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0435 \u0441\u0432\u0435\u0447\u0438 (\u0442\u0435\u043B\u043E \u2264 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B \u0441\u0432\u0435\u0447\u0438 1) \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0432 \u0435\u0451 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0435 \u0438 \u0438\u0434\u0443\u0442 \u043F\u0440\u043E\u0442\u0438\u0432 \u043D\u0435\u0451; \u0434\u043B\u0438\u043D\u043D\u0430\u044F \u0441\u0432\u0435\u0447\u0430 5 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0441\u0432\u0435\u0447\u0438 1.",
      "Candle 1 longo; tr\xEAs candles pequenos (corpo \u2264 metade do candle 1) ficam dentro da amplitude dele e v\xE3o contra; o candle 5, longo, fecha al\xE9m do fechamento do candle 1."
    ),
    matHold: L(
      "Long rising candle 1; small candle 2 opens with a gap above its close; candles 2\u20134 are small and stay above the middle of candle 1's body; candle 5 rises and closes above their highs.",
      "Lange steigende Kerze 1; kleine Kerze 2 er\xF6ffnet mit L\xFCcke \xFCber ihrem Schluss; Kerzen 2\u20134 sind klein und bleiben \xFCber der Mitte des K\xF6rpers von Kerze 1; Kerze 5 steigt und schlie\xDFt \xFCber deren Hochs.",
      "Uzun y\xFCkselen 1. mum; k\xFC\xE7\xFCk 2. mum onun kapan\u0131\u015F\u0131n\u0131n \xFCst\xFCnde bo\u015Flukla a\xE7\u0131l\u0131r; 2\u20134. mumlar k\xFC\xE7\xFCkt\xFCr ve 1. mumun g\xF6vde ortas\u0131n\u0131n \xFCst\xFCnde kal\u0131r; 5. mum y\xFCkselir ve onlar\u0131n tepelerinin \xFCst\xFCnde kapan\u0131r.",
      "\u0634\u0645\u0639\u0629 1 \u0635\u0627\u0639\u062F\u0629 \u0637\u0648\u064A\u0644\u0629\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u062A\u0641\u062A\u062A\u062D \u0628\u0641\u062C\u0648\u0629 \u0641\u0648\u0642 \u0625\u063A\u0644\u0627\u0642\u0647\u0627\u061B \u0627\u0644\u0634\u0645\u0648\u0639 2\u20134 \u0635\u063A\u064A\u0631\u0629 \u0648\u062A\u0628\u0642\u0649 \u0641\u0648\u0642 \u0645\u0646\u062A\u0635\u0641 \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 1\u061B \u0627\u0644\u0634\u0645\u0639\u0629 5 \u062A\u0635\u0639\u062F \u0648\u062A\u063A\u0644\u0642 \u0641\u0648\u0642 \u0642\u0645\u0645\u0647\u0627.",
      "Vela 1 de subida larga; la vela 2, peque\xF1a, abre con hueco por encima de su cierre; las velas 2\u20134 son peque\xF1as y se quedan sobre la mitad del cuerpo de la vela 1; la vela 5 sube y cierra por encima de sus m\xE1ximos.",
      "\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0440\u0430\u0441\u0442\u0443\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 1; \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F \u0441\u0432\u0435\u0447\u0430 2 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441 \u0440\u0430\u0437\u0440\u044B\u0432\u043E\u043C \u0432\u044B\u0448\u0435 \u0435\u0451 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F; \u0441\u0432\u0435\u0447\u0438 2\u20134 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0435 \u0438 \u0434\u0435\u0440\u0436\u0430\u0442\u0441\u044F \u0432\u044B\u0448\u0435 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u044B \u0442\u0435\u043B\u0430 \u0441\u0432\u0435\u0447\u0438 1; \u0441\u0432\u0435\u0447\u0430 5 \u0440\u0430\u0441\u0442\u0451\u0442 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u044B\u0448\u0435 \u0438\u0445 \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u043E\u0432.",
      "Candle 1 de alta longo; o candle 2, pequeno, abre com gap acima do fechamento dele; os candles 2\u20134 s\xE3o pequenos e ficam acima do meio do corpo do candle 1; o candle 5 sobe e fecha acima das m\xE1ximas deles."
    ),
    tasuki: L(
      "Two candles of the trend colour with a gap between them; candle 3 of the opposite colour opens in candle 2's body and closes inside the gap without closing it.",
      "Zwei Kerzen in Trendfarbe mit einer L\xFCcke dazwischen; Kerze 3 in Gegenfarbe er\xF6ffnet im K\xF6rper von Kerze 2 und schlie\xDFt in der L\xFCcke, ohne sie zu schlie\xDFen.",
      "Aralar\u0131nda bo\u015Fluk olan trend renginde iki mum; ters renkli 3. mum 2. mumun g\xF6vdesinde a\xE7\u0131l\u0131r ve bo\u015Flu\u011Fun i\xE7inde, onu kapatmadan kapan\u0131r.",
      "\u0634\u0645\u0639\u062A\u0627\u0646 \u0628\u0644\u0648\u0646 \u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u0628\u064A\u0646\u0647\u0645\u0627 \u0641\u062C\u0648\u0629\u061B \u0627\u0644\u0634\u0645\u0639\u0629 3 \u0628\u0644\u0648\u0646 \u0645\u0639\u0627\u0643\u0633 \u062A\u0641\u062A\u062A\u062D \u062F\u0627\u062E\u0644 \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0648\u062A\u063A\u0644\u0642 \u062F\u0627\u062E\u0644 \u0627\u0644\u0641\u062C\u0648\u0629 \u062F\u0648\u0646 \u0623\u0646 \u062A\u0633\u062F\u0651\u0647\u0627.",
      "Dos velas del color de la tendencia con un hueco entre ellas; la vela 3, de color contrario, abre en el cuerpo de la vela 2 y cierra dentro del hueco sin cerrarlo.",
      "\u0414\u0432\u0435 \u0441\u0432\u0435\u0447\u0438 \u0446\u0432\u0435\u0442\u0430 \u0442\u0440\u0435\u043D\u0434\u0430 \u0441 \u0440\u0430\u0437\u0440\u044B\u0432\u043E\u043C \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438; \u0441\u0432\u0435\u0447\u0430 3 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 \u0442\u0435\u043B\u0435 \u0441\u0432\u0435\u0447\u0438 2 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u043D\u0443\u0442\u0440\u0438 \u0440\u0430\u0437\u0440\u044B\u0432\u0430, \u043D\u0435 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044F \u0435\u0433\u043E.",
      "Dois candles da cor da tend\xEAncia com um gap entre eles; o candle 3, de cor oposta, abre no corpo do candle 2 e fecha dentro do gap sem fech\xE1-lo."
    ),
    island: L(
      "A gap, an island of 2 candles, then a gap in the other direction: the island's range does not touch candles 1 and 4.",
      "Eine L\xFCcke, eine Insel aus 2 Kerzen, dann eine L\xFCcke in die andere Richtung: die Spanne der Insel ber\xFChrt Kerze 1 und 4 nicht.",
      "Bir bo\u015Fluk, 2 mumluk bir ada, sonra ters y\xF6nde bir bo\u015Fluk: adan\u0131n aral\u0131\u011F\u0131 1. ve 4. mumlara de\u011Fmez.",
      "\u0641\u062C\u0648\u0629\u060C \u062B\u0645 \u062C\u0632\u064A\u0631\u0629 \u0645\u0646 \u0634\u0645\u0639\u062A\u064A\u0646 (2)\u060C \u062B\u0645 \u0641\u062C\u0648\u0629 \u0641\u064A \u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0622\u062E\u0631: \u0645\u062F\u0649 \u0627\u0644\u062C\u0632\u064A\u0631\u0629 \u0644\u0627 \u064A\u0644\u0645\u0633 \u0627\u0644\u0634\u0645\u0639\u062A\u064A\u0646 1 \u06484.",
      "Un hueco, una isla de 2 velas y luego un hueco en la otra direcci\xF3n: el rango de la isla no toca las velas 1 y 4.",
      "\u0420\u0430\u0437\u0440\u044B\u0432, \xAB\u043E\u0441\u0442\u0440\u043E\u0432\xBB \u0438\u0437 2 \u0441\u0432\u0435\u0447\u0435\u0439, \u0437\u0430\u0442\u0435\u043C \u0440\u0430\u0437\u0440\u044B\u0432 \u0432 \u0434\u0440\u0443\u0433\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443: \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u043E\u0441\u0442\u0440\u043E\u0432\u0430 \u043D\u0435 \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F \u0441\u0432\u0435\u0447\u0435\u0439 1 \u0438 4.",
      "Um gap, uma ilha de 2 candles e depois um gap na dire\xE7\xE3o contr\xE1ria: a amplitude da ilha n\xE3o toca os candles 1 e 4."
    ),
    advanceBlock: L(
      "Three rising candles, each closing higher and opening inside the previous body; bodies shrink (first \u2265 0.6 ATR); the last upper wick is \u2265 half its body and longer than before.",
      "Drei steigende Kerzen, jede schlie\xDFt h\xF6her und er\xF6ffnet im vorigen K\xF6rper; die K\xF6rper werden kleiner (erster \u2265 0,6 ATR); der letzte obere Docht ist \u2265 halber K\xF6rper und l\xE4nger als davor.",
      "\xDC\xE7 y\xFCkselen mum, her biri daha y\xFCksekte kapan\u0131r ve \xF6nceki g\xF6vdede a\xE7\u0131l\u0131r; g\xF6vdeler k\xFC\xE7\xFCl\xFCr (ilki \u2265 0,6 ATR); son \xFCst fitil g\xF6vdesinin \u2265 yar\u0131s\u0131 ve \xF6ncekinden uzun.",
      "\u062B\u0644\u0627\u062B \u0634\u0645\u0648\u0639 \u0635\u0627\u0639\u062F\u0629\u060C \u0643\u0644 \u0645\u0646\u0647\u0627 \u062A\u063A\u0644\u0642 \u0623\u0639\u0644\u0649 \u0648\u062A\u0641\u062A\u062A\u062D \u062F\u0627\u062E\u0644 \u0627\u0644\u062C\u0633\u0645 \u0627\u0644\u0633\u0627\u0628\u0642\u061B \u0627\u0644\u0623\u062C\u0633\u0627\u0645 \u062A\u0635\u063A\u0631 (\u0627\u0644\u0623\u0648\u0644 \u2265 0.6 ATR)\u061B \u0627\u0644\u0638\u0644 \u0627\u0644\u0639\u0644\u0648\u064A \u0627\u0644\u0623\u062E\u064A\u0631 \u2265 \u0646\u0635\u0641 \u062C\u0633\u0645\u0647 \u0648\u0623\u0637\u0648\u0644 \u0645\u0646 \u0627\u0644\u0633\u0627\u0628\u0642.",
      "Tres velas de subida, cada una cierra m\xE1s alto y abre dentro del cuerpo anterior; los cuerpos se achican (el primero \u2265 0,6 ATR); la \xFAltima mecha superior es \u2265 la mitad de su cuerpo y m\xE1s larga que antes.",
      "\u0422\u0440\u0438 \u0440\u0430\u0441\u0442\u0443\u0449\u0438\u0435 \u0441\u0432\u0435\u0447\u0438, \u043A\u0430\u0436\u0434\u0430\u044F \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u044B\u0448\u0435 \u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0433\u043E \u0442\u0435\u043B\u0430; \u0442\u0435\u043B\u0430 \u0443\u043C\u0435\u043D\u044C\u0448\u0430\u044E\u0442\u0441\u044F (\u043F\u0435\u0440\u0432\u043E\u0435 \u2265 0,6 ATR); \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0432\u0435\u0440\u0445\u043D\u044F\u044F \u0442\u0435\u043D\u044C \u2265 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B \u0442\u0435\u043B\u0430 \u0438 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0439.",
      "Tr\xEAs candles de alta, cada um fecha mais alto e abre dentro do corpo anterior; os corpos diminuem (o primeiro \u2265 0,6 ATR); o \xFAltimo pavio superior \xE9 \u2265 metade do corpo e maior que antes."
    ),
    deliberation: L(
      "Two long rising candles, then a small rising one (body \u2264 40 % of candle 2) that opens near candle 2's close (at most 0.1 ATR below).",
      "Zwei lange steigende Kerzen, dann eine kleine steigende (K\xF6rper \u2264 40 % von Kerze 2), die nahe am Schluss von Kerze 2 er\xF6ffnet (h\xF6chstens 0,1 ATR darunter).",
      "\u0130ki uzun y\xFCkselen mum, ard\u0131ndan 2. mumun kapan\u0131\u015F\u0131na yak\u0131n (en fazla 0,1 ATR alt\u0131nda) a\xE7\u0131lan k\xFC\xE7\xFCk bir y\xFCkselen mum (g\xF6vde \u2264 2. mumun %40'\u0131).",
      "\u0634\u0645\u0639\u062A\u0627\u0646 \u0635\u0627\u0639\u062F\u062A\u0627\u0646 \u0637\u0648\u064A\u0644\u062A\u0627\u0646\u060C \u062B\u0645 \u0634\u0645\u0639\u0629 \u0635\u0627\u0639\u062F\u0629 \u0635\u063A\u064A\u0631\u0629 (\u0627\u0644\u062C\u0633\u0645 \u2264 40\u066A \u0645\u0646 \u0627\u0644\u0634\u0645\u0639\u0629 2) \u062A\u0641\u062A\u062A\u062D \u0642\u0631\u0628 \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0634\u0645\u0639\u0629 2 (0.1 ATR \u062A\u062D\u062A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0623\u0643\u062B\u0631).",
      "Dos velas de subida largas y luego una peque\xF1a de subida (cuerpo \u2264 40 % de la vela 2) que abre cerca del cierre de la vela 2 (como mucho 0,1 ATR por debajo).",
      "\u0414\u0432\u0435 \u0434\u043B\u0438\u043D\u043D\u044B\u0435 \u0440\u0430\u0441\u0442\u0443\u0449\u0438\u0435 \u0441\u0432\u0435\u0447\u0438, \u0437\u0430\u0442\u0435\u043C \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F \u0440\u0430\u0441\u0442\u0443\u0449\u0430\u044F (\u0442\u0435\u043B\u043E \u2264 40 % \u0441\u0432\u0435\u0447\u0438 2), \u043E\u0442\u043A\u0440\u044B\u0432\u0448\u0430\u044F\u0441\u044F \u0443 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0432\u0435\u0447\u0438 2 (\u043D\u0435 \u0431\u043E\u043B\u0435\u0435 0,1 ATR \u043D\u0438\u0436\u0435).",
      "Dois candles de alta longos, depois um pequeno de alta (corpo \u2264 40 % do candle 2) que abre perto do fechamento do candle 2 (no m\xE1ximo 0,1 ATR abaixo)."
    ),
    stickSandwich: L(
      "Falling, rising, falling: candles 1 and 3 close at the same price (\xB1 0.05 ATR); candle 2 closes above candle 1's open.",
      "Fallend, steigend, fallend: Kerze 1 und 3 schlie\xDFen auf demselben Preis (\xB1 0,05 ATR); Kerze 2 schlie\xDFt \xFCber der Er\xF6ffnung von Kerze 1.",
      "D\xFC\u015Fen, y\xFCkselen, d\xFC\u015Fen: 1. ve 3. mumlar ayn\u0131 fiyatta kapan\u0131r (\xB1 0,05 ATR); 2. mum 1. mumun a\xE7\u0131l\u0131\u015F\u0131n\u0131n \xFCst\xFCnde kapan\u0131r.",
      "\u0647\u0627\u0628\u0637\u0629\u060C \u0635\u0627\u0639\u062F\u0629\u060C \u0647\u0627\u0628\u0637\u0629: \u0627\u0644\u0634\u0645\u0639\u062A\u0627\u0646 1 \u06483 \u062A\u063A\u0644\u0642\u0627\u0646 \u0639\u0646\u062F \u0627\u0644\u0633\u0639\u0631 \u0646\u0641\u0633\u0647 (\xB1 0.05 ATR)\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u062A\u063A\u0644\u0642 \u0641\u0648\u0642 \u0627\u0641\u062A\u062A\u0627\u062D \u0627\u0644\u0634\u0645\u0639\u0629 1.",
      "De bajada, de subida, de bajada: las velas 1 y 3 cierran al mismo precio (\xB1 0,05 ATR); la vela 2 cierra por encima de la apertura de la vela 1.",
      "\u041F\u0430\u0434\u0430\u044E\u0449\u0430\u044F, \u0440\u0430\u0441\u0442\u0443\u0449\u0430\u044F, \u043F\u0430\u0434\u0430\u044E\u0449\u0430\u044F: \u0441\u0432\u0435\u0447\u0438 1 \u0438 3 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u043E\u0434\u043D\u043E\u0439 \u0446\u0435\u043D\u0435 (\xB1 0,05 ATR); \u0441\u0432\u0435\u0447\u0430 2 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u044B\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0432\u0435\u0447\u0438 1.",
      "De queda, de alta, de queda: os candles 1 e 3 fecham no mesmo pre\xE7o (\xB1 0,05 ATR); o candle 2 fecha acima da abertura do candle 1."
    ),
    triStar: L(
      "Three dojis; the body of the middle one lies beyond the bodies of the other two.",
      "Drei Dojis; der K\xF6rper des mittleren liegt jenseits der K\xF6rper der beiden anderen.",
      "\xDC\xE7 doji; ortadakinin g\xF6vdesi di\u011Fer ikisinin g\xF6vdelerinin \xF6tesindedir.",
      "\u062B\u0644\u0627\u062B \u0634\u0645\u0648\u0639 \u062F\u0648\u062C\u064A\u061B \u062C\u0633\u0645 \u0627\u0644\u0648\u0633\u0637\u0649 \u064A\u0642\u0639 \u062E\u0627\u0631\u062C \u062C\u0633\u0645\u064A \u0627\u0644\u0623\u062E\u0631\u064A\u064A\u0646.",
      "Tres dojis; el cuerpo del del medio queda m\xE1s all\xE1 de los cuerpos de los otros dos.",
      "\u0422\u0440\u0438 \u0434\u043E\u0434\u0436\u0438; \u0442\u0435\u043B\u043E \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E \u043B\u0435\u0436\u0438\u0442 \u0437\u0430 \u0442\u0435\u043B\u0430\u043C\u0438 \u0434\u0432\u0443\u0445 \u0434\u0440\u0443\u0433\u0438\u0445.",
      "Tr\xEAs dojis; o corpo do do meio fica al\xE9m dos corpos dos outros dois."
    ),
    uniqueThreeRiver: L(
      "Long falling candle 1; falling candle 2 inside its body with a new low and a lower wick \u2265 2 \xD7 body; small rising candle 3 (body \u2264 half of candle 2) below candle 2's close.",
      "Lange fallende Kerze 1; fallende Kerze 2 in ihrem K\xF6rper mit neuem Tief und unterem Docht \u2265 2 \xD7 K\xF6rper; kleine steigende Kerze 3 (K\xF6rper \u2264 halber K\xF6rper von Kerze 2) unter dem Schluss von Kerze 2.",
      "Uzun d\xFC\u015Fen 1. mum; d\xFC\u015Fen 2. mum onun g\xF6vdesinde, yeni dip ve alt fitil \u2265 2 \xD7 g\xF6vde; k\xFC\xE7\xFCk y\xFCkselen 3. mum (g\xF6vde \u2264 2. mumun yar\u0131s\u0131) 2. mumun kapan\u0131\u015F\u0131n\u0131n alt\u0131nda.",
      "\u0634\u0645\u0639\u0629 1 \u0647\u0627\u0628\u0637\u0629 \u0637\u0648\u064A\u0644\u0629\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0627\u0644\u0647\u0627\u0628\u0637\u0629 \u062F\u0627\u062E\u0644 \u062C\u0633\u0645\u0647\u0627 \u0645\u0639 \u0642\u0627\u0639 \u062C\u062F\u064A\u062F \u0648\u0638\u0644 \u0633\u0641\u0644\u064A \u2265 2 \xD7 \u0627\u0644\u062C\u0633\u0645\u061B \u0627\u0644\u0634\u0645\u0639\u0629 3 \u0627\u0644\u0635\u0627\u0639\u062F\u0629 \u0627\u0644\u0635\u063A\u064A\u0631\u0629 (\u0627\u0644\u062C\u0633\u0645 \u2264 \u0646\u0635\u0641 \u0627\u0644\u0634\u0645\u0639\u0629 2) \u062A\u062D\u062A \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0634\u0645\u0639\u0629 2.",
      "Vela 1 de bajada larga; vela 2 de bajada dentro de su cuerpo con un nuevo m\xEDnimo y mecha inferior \u2265 2 \xD7 cuerpo; vela 3 de subida peque\xF1a (cuerpo \u2264 la mitad de la vela 2) por debajo del cierre de la vela 2.",
      "\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u043F\u0430\u0434\u0430\u044E\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 1; \u043F\u0430\u0434\u0430\u044E\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 2 \u0432\u043D\u0443\u0442\u0440\u0438 \u0435\u0451 \u0442\u0435\u043B\u0430 \u0441 \u043D\u043E\u0432\u044B\u043C \u043C\u0438\u043D\u0438\u043C\u0443\u043C\u043E\u043C \u0438 \u043D\u0438\u0436\u043D\u0435\u0439 \u0442\u0435\u043D\u044C\u044E \u2265 2 \xD7 \u0442\u0435\u043B\u043E; \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F \u0440\u0430\u0441\u0442\u0443\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 3 (\u0442\u0435\u043B\u043E \u2264 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B \u0441\u0432\u0435\u0447\u0438 2) \u043D\u0438\u0436\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0432\u0435\u0447\u0438 2.",
      "Candle 1 de queda longo; candle 2 de queda dentro do corpo dele com nova m\xEDnima e pavio inferior \u2265 2 \xD7 corpo; candle 3 de alta pequeno (corpo \u2264 metade do candle 2) abaixo do fechamento do candle 2."
    ),
    ladderBottom: L(
      "Four falling candles with lower opens and closes, the 4th with an upper wick \u2265 its body; candle 5 rises, opens above candle 4's body and closes above candle 4's open.",
      "Vier fallende Kerzen mit tieferen Er\xF6ffnungen und Schl\xFCssen, die 4. mit oberem Docht \u2265 K\xF6rper; Kerze 5 steigt, er\xF6ffnet \xFCber dem K\xF6rper von Kerze 4 und schlie\xDFt \xFCber ihrer Er\xF6ffnung.",
      "Daha d\xFC\u015F\xFCk a\xE7\u0131l\u0131\u015F ve kapan\u0131\u015Fl\u0131 d\xF6rt d\xFC\u015Fen mum, 4.'s\xFCnde \xFCst fitil \u2265 g\xF6vde; 5. mum y\xFCkselir, 4. mumun g\xF6vdesinin \xFCst\xFCnde a\xE7\u0131l\u0131r ve onun a\xE7\u0131l\u0131\u015F\u0131n\u0131n \xFCst\xFCnde kapan\u0131r.",
      "\u0623\u0631\u0628\u0639 \u0634\u0645\u0648\u0639 \u0647\u0627\u0628\u0637\u0629 \u0628\u0627\u0641\u062A\u062A\u0627\u062D\u0627\u062A \u0648\u0625\u063A\u0644\u0627\u0642\u0627\u062A \u0623\u062F\u0646\u0649\u060C \u0648\u0627\u0644\u0631\u0627\u0628\u0639\u0629 \u0628\u0638\u0644 \u0639\u0644\u0648\u064A \u2265 \u062C\u0633\u0645\u0647\u0627\u061B \u0627\u0644\u0634\u0645\u0639\u0629 5 \u062A\u0635\u0639\u062F\u060C \u062A\u0641\u062A\u062A\u062D \u0641\u0648\u0642 \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 4 \u0648\u062A\u063A\u0644\u0642 \u0641\u0648\u0642 \u0627\u0641\u062A\u062A\u0627\u062D\u0647\u0627.",
      "Cuatro velas de bajada con aperturas y cierres m\xE1s bajos, la 4.\xAA con mecha superior \u2265 su cuerpo; la vela 5 sube, abre por encima del cuerpo de la vela 4 y cierra por encima de su apertura.",
      "\u0427\u0435\u0442\u044B\u0440\u0435 \u043F\u0430\u0434\u0430\u044E\u0449\u0438\u0435 \u0441\u0432\u0435\u0447\u0438 \u0441\u043E \u0432\u0441\u0451 \u0431\u043E\u043B\u0435\u0435 \u043D\u0438\u0437\u043A\u0438\u043C\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F\u043C\u0438 \u0438 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F\u043C\u0438, \u0443 4-\u0439 \u0432\u0435\u0440\u0445\u043D\u044F\u044F \u0442\u0435\u043D\u044C \u2265 \u0442\u0435\u043B\u0430; \u0441\u0432\u0435\u0447\u0430 5 \u0440\u0430\u0441\u0442\u0451\u0442, \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u044B\u0448\u0435 \u0442\u0435\u043B\u0430 \u0441\u0432\u0435\u0447\u0438 4 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u044B\u0448\u0435 \u0435\u0451 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F.",
      "Quatro candles de queda com aberturas e fechamentos mais baixos, o 4.\xBA com pavio superior \u2265 corpo; o candle 5 sobe, abre acima do corpo do candle 4 e fecha acima da abertura dele."
    ),
    homingPigeon: L(
      "Long falling candle 1; falling candle 2 with its body inside candle 1's body, at most 60 % of its size.",
      "Lange fallende Kerze 1; fallende Kerze 2, deren K\xF6rper im K\xF6rper von Kerze 1 liegt, h\xF6chstens 60 % so gro\xDF.",
      "Uzun d\xFC\u015Fen 1. mum; g\xF6vdesi 1. mumun g\xF6vdesi i\xE7inde kalan, en fazla %60'\u0131 kadar d\xFC\u015Fen 2. mum.",
      "\u0634\u0645\u0639\u0629 1 \u0647\u0627\u0628\u0637\u0629 \u0637\u0648\u064A\u0644\u0629\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0627\u0644\u0647\u0627\u0628\u0637\u0629 \u062C\u0633\u0645\u0647\u0627 \u062F\u0627\u062E\u0644 \u062C\u0633\u0645 \u0627\u0644\u0634\u0645\u0639\u0629 1 \u0648\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 60\u066A \u0645\u0646\u0647.",
      "Vela 1 de bajada larga; vela 2 de bajada con el cuerpo dentro del de la vela 1, como mucho un 60 % de su tama\xF1o.",
      "\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u043F\u0430\u0434\u0430\u044E\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 1; \u043F\u0430\u0434\u0430\u044E\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 2 \u0441 \u0442\u0435\u043B\u043E\u043C \u0432\u043D\u0443\u0442\u0440\u0438 \u0442\u0435\u043B\u0430 \u0441\u0432\u0435\u0447\u0438 1, \u043D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 60 % \u0435\u0433\u043E \u0440\u0430\u0437\u043C\u0435\u0440\u0430.",
      "Candle 1 de queda longo; candle 2 de queda com o corpo dentro do corpo do candle 1, no m\xE1ximo 60 % do tamanho."
    ),
    twoCrows: L(
      "Long rising candle 1; falling candle 2 opens with a gap above it; falling candle 3 opens above candle 2's open and closes below candle 2's close, but above candle 1's close.",
      "Lange steigende Kerze 1; fallende Kerze 2 er\xF6ffnet mit L\xFCcke dar\xFCber; fallende Kerze 3 er\xF6ffnet \xFCber der Er\xF6ffnung von Kerze 2 und schlie\xDFt unter deren Schluss, aber \xFCber dem Schluss von Kerze 1.",
      "Uzun y\xFCkselen 1. mum; d\xFC\u015Fen 2. mum onun \xFCst\xFCnde bo\u015Flukla a\xE7\u0131l\u0131r; d\xFC\u015Fen 3. mum 2. mumun a\xE7\u0131l\u0131\u015F\u0131n\u0131n \xFCst\xFCnde a\xE7\u0131l\u0131r, 2. mumun kapan\u0131\u015F\u0131n\u0131n alt\u0131nda ama 1. mumun kapan\u0131\u015F\u0131n\u0131n \xFCst\xFCnde kapan\u0131r.",
      "\u0634\u0645\u0639\u0629 1 \u0635\u0627\u0639\u062F\u0629 \u0637\u0648\u064A\u0644\u0629\u061B \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0627\u0644\u0647\u0627\u0628\u0637\u0629 \u062A\u0641\u062A\u062A\u062D \u0628\u0641\u062C\u0648\u0629 \u0641\u0648\u0642\u0647\u0627\u061B \u0627\u0644\u0634\u0645\u0639\u0629 3 \u0627\u0644\u0647\u0627\u0628\u0637\u0629 \u062A\u0641\u062A\u062A\u062D \u0641\u0648\u0642 \u0627\u0641\u062A\u062A\u0627\u062D \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0648\u062A\u063A\u0644\u0642 \u062A\u062D\u062A \u0625\u063A\u0644\u0627\u0642\u0647\u0627 \u0644\u0643\u0646 \u0641\u0648\u0642 \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0634\u0645\u0639\u0629 1.",
      "Vela 1 de subida larga; la vela 2 de bajada abre con hueco por encima; la vela 3 de bajada abre por encima de la apertura de la vela 2 y cierra por debajo de su cierre, pero por encima del cierre de la vela 1.",
      "\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0440\u0430\u0441\u0442\u0443\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 1; \u043F\u0430\u0434\u0430\u044E\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 2 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441 \u0440\u0430\u0437\u0440\u044B\u0432\u043E\u043C \u0432\u044B\u0448\u0435; \u043F\u0430\u0434\u0430\u044E\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 3 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u044B\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0432\u0435\u0447\u0438 2 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0438\u0436\u0435 \u0435\u0451 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F, \u043D\u043E \u0432\u044B\u0448\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0432\u0435\u0447\u0438 1.",
      "Candle 1 de alta longo; o candle 2 de queda abre com gap acima; o candle 3 de queda abre acima da abertura do candle 2 e fecha abaixo do fechamento dele, mas acima do fechamento do candle 1."
    ),
    concealing: L(
      "Two falling candles almost without wicks (body \u2265 95 %); falling candle 3 opens with a gap below and trades up into candle 2; candle 4 opens above and covers candle 3 completely.",
      "Zwei fallende Kerzen fast ohne Dochte (K\xF6rper \u2265 95 %); fallende Kerze 3 er\xF6ffnet mit L\xFCcke darunter und handelt bis in Kerze 2; Kerze 4 er\xF6ffnet dar\xFCber und umschlie\xDFt Kerze 3 ganz.",
      "Neredeyse fitilsiz iki d\xFC\u015Fen mum (g\xF6vde \u2265 %95); d\xFC\u015Fen 3. mum a\u015Fa\u011F\u0131da bo\u015Flukla a\xE7\u0131l\u0131r ve 2. mumun i\xE7ine kadar y\xFCkselir; 4. mum yukar\u0131da a\xE7\u0131l\u0131r ve 3. mumu tamamen kaplar.",
      "\u0634\u0645\u0639\u062A\u0627\u0646 \u0647\u0627\u0628\u0637\u062A\u0627\u0646 \u062A\u0642\u0631\u064A\u0628\u064B\u0627 \u0628\u0644\u0627 \u0638\u0644\u0627\u0644 (\u0627\u0644\u062C\u0633\u0645 \u2265 95\u066A)\u061B \u0627\u0644\u0634\u0645\u0639\u0629 3 \u0627\u0644\u0647\u0627\u0628\u0637\u0629 \u062A\u0641\u062A\u062A\u062D \u0628\u0641\u062C\u0648\u0629 \u062A\u062D\u062A\u0647\u0627 \u0648\u062A\u0635\u0639\u062F \u062D\u062A\u0649 \u062F\u0627\u062E\u0644 \u0627\u0644\u0634\u0645\u0639\u0629 2\u061B \u0627\u0644\u0634\u0645\u0639\u0629 4 \u062A\u0641\u062A\u062A\u062D \u0641\u0648\u0642\u0647\u0627 \u0648\u062A\u063A\u0637\u064A \u0627\u0644\u0634\u0645\u0639\u0629 3 \u0643\u0644\u064A\u064B\u0627.",
      "Dos velas de bajada casi sin mechas (cuerpo \u2265 95 %); la vela 3 de bajada abre con hueco por debajo y sube hasta la vela 2; la vela 4 abre por encima y cubre la vela 3 por completo.",
      "\u0414\u0432\u0435 \u043F\u0430\u0434\u0430\u044E\u0449\u0438\u0435 \u0441\u0432\u0435\u0447\u0438 \u043F\u043E\u0447\u0442\u0438 \u0431\u0435\u0437 \u0442\u0435\u043D\u0435\u0439 (\u0442\u0435\u043B\u043E \u2265 95 %); \u043F\u0430\u0434\u0430\u044E\u0449\u0430\u044F \u0441\u0432\u0435\u0447\u0430 3 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441 \u0440\u0430\u0437\u0440\u044B\u0432\u043E\u043C \u043D\u0438\u0436\u0435 \u0438 \u0437\u0430\u0445\u043E\u0434\u0438\u0442 \u0432 \u0441\u0432\u0435\u0447\u0443 2; \u0441\u0432\u0435\u0447\u0430 4 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u044B\u0448\u0435 \u0438 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u0432\u0435\u0447\u0443 3.",
      "Dois candles de queda quase sem pavios (corpo \u2265 95 %); o candle 3 de queda abre com gap abaixo e sobe at\xE9 o candle 2; o candle 4 abre acima e cobre o candle 3 por inteiro."
    ),
    breakaway: L(
      "Long candle 1, candle 2 of the same colour with a gap, candles 3\u20134 continue the move; long candle 5 of the opposite colour closes inside the gap.",
      "Lange Kerze 1, Kerze 2 gleicher Farbe mit L\xFCcke, Kerzen 3\u20134 setzen die Bewegung fort; lange Kerze 5 in Gegenfarbe schlie\xDFt in der L\xFCcke.",
      "Uzun 1. mum, bo\u015Fluklu ayn\u0131 renkte 2. mum, 3\u20134. mumlar hareketi s\xFCrd\xFCr\xFCr; ters renkli uzun 5. mum bo\u015Flu\u011Fun i\xE7inde kapan\u0131r.",
      "\u0634\u0645\u0639\u0629 1 \u0637\u0648\u064A\u0644\u0629\u060C \u0627\u0644\u0634\u0645\u0639\u0629 2 \u0645\u0646 \u0627\u0644\u0644\u0648\u0646 \u0646\u0641\u0633\u0647 \u0628\u0641\u062C\u0648\u0629\u060C \u0648\u0627\u0644\u0634\u0645\u0639\u062A\u0627\u0646 3\u20134 \u062A\u062A\u0627\u0628\u0639\u0627\u0646 \u0627\u0644\u062D\u0631\u0643\u0629\u061B \u0627\u0644\u0634\u0645\u0639\u0629 5 \u0627\u0644\u0637\u0648\u064A\u0644\u0629 \u0628\u0644\u0648\u0646 \u0645\u0639\u0627\u0643\u0633 \u062A\u063A\u0644\u0642 \u062F\u0627\u062E\u0644 \u0627\u0644\u0641\u062C\u0648\u0629.",
      "Vela 1 larga, vela 2 del mismo color con hueco, las velas 3\u20134 siguen el movimiento; la vela 5, larga y de color contrario, cierra dentro del hueco.",
      "\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0441\u0432\u0435\u0447\u0430 1, \u0441\u0432\u0435\u0447\u0430 2 \u0442\u043E\u0433\u043E \u0436\u0435 \u0446\u0432\u0435\u0442\u0430 \u0441 \u0440\u0430\u0437\u0440\u044B\u0432\u043E\u043C, \u0441\u0432\u0435\u0447\u0438 3\u20134 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u044E\u0442 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435; \u0434\u043B\u0438\u043D\u043D\u0430\u044F \u0441\u0432\u0435\u0447\u0430 5 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u043E\u0433\u043E \u0446\u0432\u0435\u0442\u0430 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u043D\u0443\u0442\u0440\u0438 \u0440\u0430\u0437\u0440\u044B\u0432\u0430.",
      "Candle 1 longo, candle 2 da mesma cor com gap, os candles 3\u20134 seguem o movimento; o candle 5, longo e de cor oposta, fecha dentro do gap."
    )
  };
  var MAP = {
    hammer: "hammer",
    hangingMan: "hammer",
    invertedHammer: "inv",
    shootingStar: "inv",
    dragonflyDoji: "dragonfly",
    gravestoneDoji: "gravestone",
    longLeggedDoji: "longLegged",
    doji: "doji",
    spinningTop: "spinningTop",
    bullMarubozu: "marubozu",
    bearMarubozu: "marubozu",
    bullBeltHold: "beltHold",
    bearBeltHold: "beltHold",
    bullEngulfing: "engulfing",
    bearEngulfing: "engulfing",
    bullHarami: "harami",
    bearHarami: "harami",
    bullHaramiCross: "haramiCross",
    bearHaramiCross: "haramiCross",
    piercingLine: "piercing",
    darkCloudCover: "piercing",
    tweezerBottom: "tweezer",
    tweezerTop: "tweezer",
    bullKicker: "kicker",
    bearKicker: "kicker",
    matchingLow: "matchingLow",
    onNeck: "onNeck",
    inNeck: "inNeck",
    bullSeparatingLines: "separating",
    bearSeparatingLines: "separating",
    morningStar: "star",
    eveningStar: "star",
    morningDojiStar: "dojiStar",
    eveningDojiStar: "dojiStar",
    bullAbandonedBaby: "abandoned",
    bearAbandonedBaby: "abandoned",
    threeWhiteSoldiers: "soldiers",
    threeBlackCrows: "soldiers",
    identicalThreeCrows: "identicalCrows",
    threeInsideUp: "threeInside",
    threeInsideDown: "threeInside",
    threeOutsideUp: "threeOutside",
    threeOutsideDown: "threeOutside",
    bullThreeLineStrike: "lineStrike",
    bearThreeLineStrike: "lineStrike",
    risingThreeMethods: "threeMethods",
    fallingThreeMethods: "threeMethods",
    matHold: "matHold",
    upsideTasukiGap: "tasuki",
    downsideTasukiGap: "tasuki",
    bearIslandReversal: "island",
    bullIslandReversal: "island",
    advanceBlock: "advanceBlock",
    deliberation: "deliberation",
    stickSandwich: "stickSandwich",
    bullTriStar: "triStar",
    bearTriStar: "triStar",
    uniqueThreeRiver: "uniqueThreeRiver",
    ladderBottom: "ladderBottom",
    homingPigeon: "homingPigeon",
    upsideGapTwoCrows: "twoCrows",
    concealingBabySwallow: "concealing",
    bullBreakaway: "breakaway",
    bearBreakaway: "breakaway"
  };
  function lang(l) {
    return LANGS.indexOf(l) >= 0 ? l : "en";
  }
  function shape(id, l) {
    var k = MAP[id];
    return k && S[k] ? S[k][lang(l)] : "";
  }
  function ctxText(ctx, l) {
    return CTX[ctx] ? CTX[ctx][lang(l)] : "";
  }
  function rule(id, l, ctx) {
    if (ctx == null && typeof LotwiseCandles !== "undefined" && LotwiseCandles.BY_ID[id]) ctx = LotwiseCandles.BY_ID[id].ctx;
    var s = shape(id, l);
    if (!s) return "";
    return [ctxText(ctx, l), s, END[lang(l)]].filter(Boolean).join(" ");
  }
  var api = { LANGS, CTX, SHAPES: S, MAP, END, shape, ctxText, rule };
  return api;
})();
if (typeof module !== "undefined") module.exports = LotwiseCandleRules;
