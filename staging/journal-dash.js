/* Generated from src/ – do not edit, run npm run build */
var JournalDash = (function() {
  "use strict";
  var I18N = {
    en: {
      dashTitle: "Dashboard",
      dashNote: "Descriptive numbers from your own closed trades \u2013 no forecast, no recommendation.",
      kTotal: "Total PnL",
      kWinRate: "Win rate",
      kPf: "Profit factor",
      kAvgR: "Avg. R-multiple",
      kMaxDd: "Max. drawdown",
      kTrades: "Closed trades",
      kRuleBreaks: "Rule breaks",
      kExpectancy: "Avg. result per trade",
      xTotal: "Sum of all closed trades after fees, in USDT. The small line shows the same amount in your own currency (approximate).",
      xWinRate: "Share of closed trades that ended in profit. On its own it says little \u2013 read it together with the average R.",
      xPf: "Profit factor = all wins added up \xF7 all losses added up. Above 1 means your wins were bigger than your losses in total.",
      xAvgR: "R-multiple = result \xF7 planned risk. 1 R is what you would lose at your stop-loss. This is the average over all closed trades.",
      xMaxDd: "Biggest fall of your account below an earlier high, in % of that high. Account = account size of your first trade + all results. Without an account size it is shown in R.",
      xTrades: "Trades with an exit price. Open trades are not counted.",
      xRuleBreaks: "Trades where you ticked at least one rule break. The impact in R compares them with your trades without any rule break.",
      xExpectancy: "Total PnL \xF7 number of closed trades, in USDT.",
      xEquity: "Your account over time: account size + cumulative result after each closed trade. The red area is the drawdown \u2013 how far the account is below its previous high.",
      xStrategy: "Results per setup. With few trades a number can be pure chance.",
      xPsych: "Emotion and mistake tags from your feeling, your rule breaks, the tag chips and #tags in your note. Avg. R per tag describes past trades \u2013 it is not a forecast.",
      learnMore: "Learn more",
      whatIs: "What does this mean?",
      ddInR: "{v} R (no account size)",
      ddHint: "Enter the account size in a trade to see the drawdown in %.",
      ddAbs: "{v} USDT from the high",
      equityLegend: "Line = account \xB7 red area = drawdown below the previous high",
      equityLegendR: "Line = cumulative R \xB7 red area = drawdown in R (no account size entered)",
      stratTitle: "Performance by setup",
      thSetup: "Setup",
      thTrades: "Trades",
      thWinRate: "Win rate",
      thAvgR: "Avg. R",
      thPf: "PF",
      thNet: "Net (USDT)",
      psTitle: "Trading psychology",
      thTag: "Tag",
      thSumR: "Sum R",
      psNone: "No emotion or mistake tags yet. Pick tag chips when you save a trade, or write e.g. #fomo in the note.",
      psUntagged: "Trades without a tag: {n} \xB7 avg. R {r}",
      rbTitle: "Rule breaks",
      rbCount: "{n} of {m} closed trades had a rule break ({k} breaks in total).",
      rbImpact: "Impact vs. trades without breaks",
      rbClean: "Trades without any rule break: {n} \xB7 avg. R {r}",
      rbNone: "No rule breaks in these trades.",
      rbTotal: "Total impact: {v} R",
      rbImpactX: "Impact = sum of R of these trades \u2212 (their number \xD7 avg. R of your trades without any rule break).",
      tagsLead: "Emotion & mistake tags (optional)",
      tag_fomo: "FOMO",
      tag_revenge: "Revenge trade",
      tag_overtrading: "Overtrading",
      tag_hesitation: "Hesitation",
      tag_movedStop: "Moved stop",
      tag_impatience: "Impatience",
      tag_overconfidence: "Overconfidence",
      tag_fear: "Fear",
      tag_earlyExit: "Exited too early"
    },
    de: {
      dashTitle: "Dashboard",
      dashNote: "Beschreibende Zahlen aus deinen eigenen abgeschlossenen Trades \u2013 keine Prognose, keine Empfehlung.",
      kTotal: "Gesamt-PnL",
      kWinRate: "Trefferquote",
      kPf: "Profit-Faktor",
      kAvgR: "\xD8 R-Multiple",
      kMaxDd: "Max. Drawdown",
      kTrades: "Abgeschlossene Trades",
      kRuleBreaks: "Regelbr\xFCche",
      kExpectancy: "\xD8 Ergebnis pro Trade",
      xTotal: "Summe aller abgeschlossenen Trades nach Geb\xFChren, in USDT. Die kleine Zeile zeigt den Betrag ungef\xE4hr in deiner eigenen W\xE4hrung.",
      xWinRate: "Anteil der abgeschlossenen Trades mit Gewinn. Allein sagt sie wenig \u2013 lies sie zusammen mit dem \xD8 R.",
      xPf: "Profit-Faktor = alle Gewinne zusammen \xF7 alle Verluste zusammen. \xDCber 1 hei\xDFt: Deine Gewinne waren insgesamt gr\xF6\xDFer als deine Verluste.",
      xAvgR: "R-Multiple = Ergebnis \xF7 geplantes Risiko. 1 R ist der Betrag, den du am Stop-Loss verlieren w\xFCrdest. Hier der Durchschnitt aller abgeschlossenen Trades.",
      xMaxDd: "Gr\xF6\xDFter R\xFCckgang deines Kontos unter ein fr\xFCheres Hoch, in % dieses Hochs. Konto = Kontogr\xF6\xDFe deines ersten Trades + alle Ergebnisse. Ohne Kontogr\xF6\xDFe wird er in R gezeigt.",
      xTrades: "Trades mit Ausstiegspreis. Offene Trades z\xE4hlen nicht.",
      xRuleBreaks: "Trades, bei denen du mindestens einen Regelbruch angehakt hast. Die Wirkung in R vergleicht sie mit deinen Trades ohne Regelbruch.",
      xExpectancy: "Gesamt-PnL \xF7 Anzahl abgeschlossener Trades, in USDT.",
      xEquity: "Dein Konto im Zeitverlauf: Kontogr\xF6\xDFe + aufsummiertes Ergebnis nach jedem abgeschlossenen Trade. Die rote Fl\xE4che ist der Drawdown \u2013 wie weit das Konto unter seinem vorigen Hoch liegt.",
      xStrategy: "Ergebnisse je Setup. Bei wenigen Trades kann eine Zahl reiner Zufall sein.",
      xPsych: "Emotions- und Fehler-Tags aus deinem Gef\xFChl, deinen Regelbr\xFCchen, den Tag-Chips und #Tags in deiner Notiz. \xD8 R je Tag beschreibt vergangene Trades \u2013 keine Prognose.",
      learnMore: "Mehr erfahren",
      whatIs: "Was bedeutet das?",
      ddInR: "{v} R (ohne Kontogr\xF6\xDFe)",
      ddHint: "Trage in einem Trade die Kontogr\xF6\xDFe ein, um den Drawdown in % zu sehen.",
      ddAbs: "{v} USDT unter dem Hoch",
      equityLegend: "Linie = Konto \xB7 rote Fl\xE4che = Drawdown unter dem vorigen Hoch",
      equityLegendR: "Linie = aufsummierte R \xB7 rote Fl\xE4che = Drawdown in R (keine Kontogr\xF6\xDFe eingetragen)",
      stratTitle: "Ergebnis je Setup",
      thSetup: "Setup",
      thTrades: "Trades",
      thWinRate: "Trefferquote",
      thAvgR: "\xD8 R",
      thPf: "PF",
      thNet: "Netto (USDT)",
      psTitle: "Trading-Psychologie",
      thTag: "Tag",
      thSumR: "Summe R",
      psNone: "Noch keine Emotions- oder Fehler-Tags. W\xE4hle beim Speichern Tag-Chips oder schreibe z. B. #fomo in die Notiz.",
      psUntagged: "Trades ohne Tag: {n} \xB7 \xD8 R {r}",
      rbTitle: "Regelbr\xFCche",
      rbCount: "{n} von {m} abgeschlossenen Trades hatten einen Regelbruch ({k} Br\xFCche insgesamt).",
      rbImpact: "Wirkung gg\xFC. Trades ohne Bruch",
      rbClean: "Trades ohne Regelbruch: {n} \xB7 \xD8 R {r}",
      rbNone: "Keine Regelbr\xFCche in diesen Trades.",
      rbTotal: "Wirkung gesamt: {v} R",
      rbImpactX: "Wirkung = Summe R dieser Trades \u2212 (ihre Anzahl \xD7 \xD8 R deiner Trades ohne Regelbruch).",
      tagsLead: "Emotions- & Fehler-Tags (optional)",
      tag_fomo: "FOMO",
      tag_revenge: "Revenge-Trade",
      tag_overtrading: "Overtrading",
      tag_hesitation: "Z\xF6gern",
      tag_movedStop: "Stop verschoben",
      tag_impatience: "Ungeduld",
      tag_overconfidence: "\xDCbermut",
      tag_fear: "Angst",
      tag_earlyExit: "Zu fr\xFCh ausgestiegen"
    },
    tr: {
      dashTitle: "Panel",
      dashNote: "Kendi kapanm\u0131\u015F i\u015Flemlerinden betimleyici say\u0131lar \u2013 tahmin yok, tavsiye yok.",
      kTotal: "Toplam PnL",
      kWinRate: "Kazanma oran\u0131",
      kPf: "K\xE2r fakt\xF6r\xFC",
      kAvgR: "Ort. R-kat\u0131",
      kMaxDd: "Maks. drawdown",
      kTrades: "Kapanan i\u015Flemler",
      kRuleBreaks: "Kural ihlalleri",
      kExpectancy: "\u0130\u015Flem ba\u015F\u0131na ort. sonu\xE7",
      xTotal: "Komisyonlar sonras\u0131 t\xFCm kapanan i\u015Flemlerin toplam\u0131, USDT. K\xFC\xE7\xFCk sat\u0131r ayn\u0131 tutar\u0131 yakla\u015F\u0131k olarak kendi para biriminde g\xF6sterir.",
      xWinRate: "K\xE2rla kapanan i\u015Flemlerin pay\u0131. Tek ba\u015F\u0131na az \u015Fey s\xF6yler \u2013 ortalama R ile birlikte oku.",
      xPf: "K\xE2r fakt\xF6r\xFC = t\xFCm kazan\xE7lar\u0131n toplam\u0131 \xF7 t\xFCm kay\u0131plar\u0131n toplam\u0131. 1'in \xFCst\xFC, kazan\xE7lar\u0131n toplamda kay\u0131plardan b\xFCy\xFCk oldu\u011Fu anlam\u0131na gelir.",
      xAvgR: "R-kat\u0131 = sonu\xE7 \xF7 planlanan risk. 1 R, stop-loss'ta kaybedece\u011Fin tutard\u0131r. Burada t\xFCm kapanan i\u015Flemlerin ortalamas\u0131.",
      xMaxDd: "Hesab\u0131n\u0131n \xF6nceki bir zirvenin alt\u0131na en b\xFCy\xFCk d\xFC\u015F\xFC\u015F\xFC, o zirvenin %'si olarak. Hesap = ilk i\u015Flemindeki hesap b\xFCy\xFCkl\xFC\u011F\xFC + t\xFCm sonu\xE7lar. Hesap b\xFCy\xFCkl\xFC\u011F\xFC yoksa R olarak g\xF6sterilir.",
      xTrades: "\xC7\u0131k\u0131\u015F fiyat\u0131 olan i\u015Flemler. A\xE7\u0131k i\u015Flemler say\u0131lmaz.",
      xRuleBreaks: "En az bir kural ihlali i\u015Faretledi\u011Fin i\u015Flemler. R cinsinden etki, onlar\u0131 hi\xE7 ihlal olmayan i\u015Flemlerinle kar\u015F\u0131la\u015Ft\u0131r\u0131r.",
      xExpectancy: "Toplam PnL \xF7 kapanan i\u015Flem say\u0131s\u0131, USDT.",
      xEquity: "Zaman i\xE7inde hesab\u0131n: hesap b\xFCy\xFCkl\xFC\u011F\xFC + her kapanan i\u015Flemden sonra birikmi\u015F sonu\xE7. K\u0131rm\u0131z\u0131 alan drawdown'dur \u2013 hesab\u0131n \xF6nceki zirvesinin ne kadar alt\u0131nda oldu\u011Fu.",
      xStrategy: "Setup ba\u015F\u0131na sonu\xE7lar. Az i\u015Flemle bir say\u0131 tamamen tesad\xFCf olabilir.",
      xPsych: "Duygundan, kural ihlallerinden, etiket \xE7iplerinden ve notundaki #etiketlerden duygu ve hata etiketleri. Etiket ba\u015F\u0131na ort. R ge\xE7mi\u015F i\u015Flemleri betimler \u2013 tahmin de\u011Fildir.",
      learnMore: "Daha fazla bilgi",
      whatIs: "Bu ne demek?",
      ddInR: "{v} R (hesap b\xFCy\xFCkl\xFC\u011F\xFC yok)",
      ddHint: "Drawdown'u % olarak g\xF6rmek i\xE7in bir i\u015Flemde hesap b\xFCy\xFCkl\xFC\u011F\xFCn\xFC gir.",
      ddAbs: "zirveden {v} USDT a\u015Fa\u011F\u0131da",
      equityLegend: "\xC7izgi = hesap \xB7 k\u0131rm\u0131z\u0131 alan = \xF6nceki zirvenin alt\u0131ndaki drawdown",
      equityLegendR: "\xC7izgi = birikmi\u015F R \xB7 k\u0131rm\u0131z\u0131 alan = R cinsinden drawdown (hesap b\xFCy\xFCkl\xFC\u011F\xFC girilmedi)",
      stratTitle: "Setup ba\u015F\u0131na performans",
      thSetup: "Setup",
      thTrades: "\u0130\u015Flem",
      thWinRate: "Kazanma oran\u0131",
      thAvgR: "Ort. R",
      thPf: "KF",
      thNet: "Net (USDT)",
      psTitle: "Trading psikolojisi",
      thTag: "Etiket",
      thSumR: "Toplam R",
      psNone: "Hen\xFCz duygu veya hata etiketi yok. \u0130\u015Flemi kaydederken etiket \xE7iplerini se\xE7 ya da nota \xF6rn. #fomo yaz.",
      psUntagged: "Etiketsiz i\u015Flemler: {n} \xB7 ort. R {r}",
      rbTitle: "Kural ihlalleri",
      rbCount: "{m} kapanan i\u015Flemin {n} tanesinde kural ihlali vard\u0131 (toplam {k} ihlal).",
      rbImpact: "\u0130hlalsiz i\u015Flemlere g\xF6re etki",
      rbClean: "Hi\xE7 ihlal olmayan i\u015Flemler: {n} \xB7 ort. R {r}",
      rbNone: "Bu i\u015Flemlerde kural ihlali yok.",
      rbTotal: "Toplam etki: {v} R",
      rbImpactX: "Etki = bu i\u015Flemlerin R toplam\u0131 \u2212 (say\u0131lar\u0131 \xD7 ihlalsiz i\u015Flemlerinin ort. R'si).",
      tagsLead: "Duygu ve hata etiketleri (iste\u011Fe ba\u011Fl\u0131)",
      tag_fomo: "FOMO",
      tag_revenge: "\u0130ntikam i\u015Flemi",
      tag_overtrading: "A\u015F\u0131r\u0131 i\u015Flem",
      tag_hesitation: "Teredd\xFCt",
      tag_movedStop: "Stop ta\u015F\u0131nd\u0131",
      tag_impatience: "Sab\u0131rs\u0131zl\u0131k",
      tag_overconfidence: "A\u015F\u0131r\u0131 \xF6zg\xFCven",
      tag_fear: "Korku",
      tag_earlyExit: "\xC7ok erken \xE7\u0131k\u0131\u015F"
    },
    ar: {
      dashTitle: "\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A",
      dashNote: "\u0623\u0631\u0642\u0627\u0645 \u0648\u0635\u0641\u064A\u0629 \u0645\u0646 \u0635\u0641\u0642\u0627\u062A\u0643 \u0627\u0644\u0645\u063A\u0644\u0642\u0629 \u2013 \u0644\u0627 \u062A\u0648\u0642\u0639\u0627\u062A \u0648\u0644\u0627 \u062A\u0648\u0635\u064A\u0627\u062A.",
      kTotal: "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0631\u0628\u062D/\u0627\u0644\u062E\u0633\u0627\u0631\u0629",
      kWinRate: "\u0646\u0633\u0628\u0629 \u0627\u0644\u0631\u0628\u062D",
      kPf: "\u0639\u0627\u0645\u0644 \u0627\u0644\u0631\u0628\u062D",
      kAvgR: "\u0645\u062A\u0648\u0633\u0637 \u0645\u0636\u0627\u0639\u0641 R",
      kMaxDd: "\u0623\u0642\u0635\u0649 \u062A\u0631\u0627\u062C\u0639",
      kTrades: "\u0627\u0644\u0635\u0641\u0642\u0627\u062A \u0627\u0644\u0645\u063A\u0644\u0642\u0629",
      kRuleBreaks: "\u0643\u0633\u0631 \u0627\u0644\u0642\u0648\u0627\u0639\u062F",
      kExpectancy: "\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0644\u0643\u0644 \u0635\u0641\u0642\u0629",
      xTotal: "\u0645\u062C\u0645\u0648\u0639 \u0643\u0644 \u0627\u0644\u0635\u0641\u0642\u0627\u062A \u0627\u0644\u0645\u063A\u0644\u0642\u0629 \u0628\u0639\u062F \u0627\u0644\u0631\u0633\u0648\u0645 \u0628\u0640 USDT. \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0635\u063A\u064A\u0631 \u064A\u0639\u0631\u0636 \u0627\u0644\u0645\u0628\u0644\u063A \u0646\u0641\u0633\u0647 \u062A\u0642\u0631\u064A\u0628\u064B\u0627 \u0628\u0639\u0645\u0644\u062A\u0643.",
      xWinRate: "\u0646\u0633\u0628\u0629 \u0627\u0644\u0635\u0641\u0642\u0627\u062A \u0627\u0644\u0645\u063A\u0644\u0642\u0629 \u0627\u0644\u062A\u064A \u0627\u0646\u062A\u0647\u062A \u0628\u0631\u0628\u062D. \u0648\u062D\u062F\u0647\u0627 \u0644\u0627 \u062A\u0642\u0648\u0644 \u0627\u0644\u0643\u062B\u064A\u0631 \u2013 \u0627\u0642\u0631\u0623\u0647\u0627 \u0645\u0639 \u0645\u062A\u0648\u0633\u0637 R.",
      xPf: "\u0639\u0627\u0645\u0644 \u0627\u0644\u0631\u0628\u062D = \u0645\u062C\u0645\u0648\u0639 \u0643\u0644 \u0627\u0644\u0623\u0631\u0628\u0627\u062D \xF7 \u0645\u062C\u0645\u0648\u0639 \u0643\u0644 \u0627\u0644\u062E\u0633\u0627\u0626\u0631. \u0623\u0643\u0628\u0631 \u0645\u0646 1 \u064A\u0639\u0646\u064A \u0623\u0646 \u0623\u0631\u0628\u0627\u062D\u0643 \u0643\u0627\u0646\u062A \u0625\u062C\u0645\u0627\u0644\u064B\u0627 \u0623\u0643\u0628\u0631 \u0645\u0646 \u062E\u0633\u0627\u0626\u0631\u0643.",
      xAvgR: "\u0645\u0636\u0627\u0639\u0641 R = \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \xF7 \u0627\u0644\u0645\u062E\u0627\u0637\u0631\u0629 \u0627\u0644\u0645\u062E\u0637\u0637 \u0644\u0647\u0627. \u200F1 R \u0647\u0648 \u0645\u0627 \u0633\u062A\u062E\u0633\u0631\u0647 \u0639\u0646\u062F \u0648\u0642\u0641 \u0627\u0644\u062E\u0633\u0627\u0631\u0629. \u0647\u0646\u0627 \u0627\u0644\u0645\u062A\u0648\u0633\u0637 \u0644\u0643\u0644 \u0627\u0644\u0635\u0641\u0642\u0627\u062A \u0627\u0644\u0645\u063A\u0644\u0642\u0629.",
      xMaxDd: "\u0623\u0643\u0628\u0631 \u0647\u0628\u0648\u0637 \u0644\u062D\u0633\u0627\u0628\u0643 \u062A\u062D\u062A \u0642\u0645\u0629 \u0633\u0627\u0628\u0642\u0629\u060C \u0643\u0646\u0633\u0628\u0629 \u0645\u0626\u0648\u064A\u0629 \u0645\u0646 \u062A\u0644\u0643 \u0627\u0644\u0642\u0645\u0629. \u0627\u0644\u062D\u0633\u0627\u0628 = \u062D\u062C\u0645 \u0627\u0644\u062D\u0633\u0627\u0628 \u0641\u064A \u0635\u0641\u0642\u062A\u0643 \u0627\u0644\u0623\u0648\u0644\u0649 + \u0643\u0644 \u0627\u0644\u0646\u062A\u0627\u0626\u062C. \u0628\u062F\u0648\u0646 \u062D\u062C\u0645 \u0627\u0644\u062D\u0633\u0627\u0628 \u064A\u064F\u0639\u0631\u0636 \u0628\u0648\u062D\u062F\u0627\u062A R.",
      xTrades: "\u0635\u0641\u0642\u0627\u062A \u0644\u0647\u0627 \u0633\u0639\u0631 \u062E\u0631\u0648\u062C. \u0627\u0644\u0635\u0641\u0642\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629 \u0644\u0627 \u062A\u064F\u062D\u0633\u0628.",
      xRuleBreaks: "\u0635\u0641\u0642\u0627\u062A \u062D\u062F\u0651\u062F\u062A \u0641\u064A\u0647\u0627 \u0643\u0633\u0631 \u0642\u0627\u0639\u062F\u0629 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644. \u0627\u0644\u0623\u062B\u0631 \u0628\u0648\u062D\u062F\u0627\u062A R \u064A\u0642\u0627\u0631\u0646\u0647\u0627 \u0628\u0635\u0641\u0642\u0627\u062A\u0643 \u0628\u0644\u0627 \u0623\u064A \u0643\u0633\u0631.",
      xExpectancy: "\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0631\u0628\u062D/\u0627\u0644\u062E\u0633\u0627\u0631\u0629 \xF7 \u0639\u062F\u062F \u0627\u0644\u0635\u0641\u0642\u0627\u062A \u0627\u0644\u0645\u063A\u0644\u0642\u0629\u060C \u0628\u0640 USDT.",
      xEquity: "\u062D\u0633\u0627\u0628\u0643 \u0639\u0628\u0631 \u0627\u0644\u0632\u0645\u0646: \u062D\u062C\u0645 \u0627\u0644\u062D\u0633\u0627\u0628 + \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A\u0629 \u0628\u0639\u062F \u0643\u0644 \u0635\u0641\u0642\u0629 \u0645\u063A\u0644\u0642\u0629. \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627\u0621 \u0647\u064A \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u2013 \u0643\u0645 \u064A\u0628\u0639\u062F \u0627\u0644\u062D\u0633\u0627\u0628 \u062A\u062D\u062A \u0642\u0645\u062A\u0647 \u0627\u0644\u0633\u0627\u0628\u0642\u0629.",
      xStrategy: "\u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0644\u0643\u0644 \u0625\u0639\u062F\u0627\u062F. \u0645\u0639 \u0639\u062F\u062F \u0642\u0644\u064A\u0644 \u0645\u0646 \u0627\u0644\u0635\u0641\u0642\u0627\u062A \u0642\u062F \u064A\u0643\u0648\u0646 \u0627\u0644\u0631\u0642\u0645 \u0645\u062C\u0631\u062F \u0635\u062F\u0641\u0629.",
      xPsych: "\u0648\u0633\u0648\u0645 \u0627\u0644\u0645\u0634\u0627\u0639\u0631 \u0648\u0627\u0644\u0623\u062E\u0637\u0627\u0621 \u0645\u0646 \u0634\u0639\u0648\u0631\u0643 \u0648\u0643\u0633\u0631 \u0627\u0644\u0642\u0648\u0627\u0639\u062F \u0648\u0631\u0642\u0627\u0626\u0642 \u0627\u0644\u0648\u0633\u0648\u0645 \u0648#\u0627\u0644\u0648\u0633\u0648\u0645 \u0641\u064A \u0645\u0644\u0627\u062D\u0638\u062A\u0643. \u0645\u062A\u0648\u0633\u0637 R \u0644\u0643\u0644 \u0648\u0633\u0645 \u064A\u0635\u0641 \u0635\u0641\u0642\u0627\u062A \u0633\u0627\u0628\u0642\u0629 \u2013 \u0648\u0644\u064A\u0633 \u062A\u0648\u0642\u0639\u064B\u0627.",
      learnMore: "\u0627\u0639\u0631\u0641 \u0627\u0644\u0645\u0632\u064A\u062F",
      whatIs: "\u0645\u0627\u0630\u0627 \u064A\u0639\u0646\u064A \u0647\u0630\u0627\u061F",
      ddInR: "{v} R (\u0628\u062F\u0648\u0646 \u062D\u062C\u0645 \u0627\u0644\u062D\u0633\u0627\u0628)",
      ddHint: "\u0623\u062F\u062E\u0644 \u062D\u062C\u0645 \u0627\u0644\u062D\u0633\u0627\u0628 \u0641\u064A \u0635\u0641\u0642\u0629 \u0644\u062A\u0631\u0649 \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0643\u0646\u0633\u0628\u0629 \u0645\u0626\u0648\u064A\u0629.",
      ddAbs: "{v} USDT \u062A\u062D\u062A \u0627\u0644\u0642\u0645\u0629",
      equityLegend: "\u0627\u0644\u062E\u0637 = \u0627\u0644\u062D\u0633\u0627\u0628 \xB7 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627\u0621 = \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u062A\u062D\u062A \u0627\u0644\u0642\u0645\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",
      equityLegendR: "\u0627\u0644\u062E\u0637 = R \u0627\u0644\u062A\u0631\u0627\u0643\u0645\u064A \xB7 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627\u0621 = \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0628\u0648\u062D\u062F\u0627\u062A R (\u0644\u0645 \u064A\u064F\u062F\u062E\u0644 \u062D\u062C\u0645 \u0627\u0644\u062D\u0633\u0627\u0628)",
      stratTitle: "\u0627\u0644\u0623\u062F\u0627\u0621 \u062D\u0633\u0628 \u0627\u0644\u0625\u0639\u062F\u0627\u062F",
      thSetup: "\u0627\u0644\u0625\u0639\u062F\u0627\u062F",
      thTrades: "\u0627\u0644\u0635\u0641\u0642\u0627\u062A",
      thWinRate: "\u0646\u0633\u0628\u0629 \u0627\u0644\u0631\u0628\u062D",
      thAvgR: "\u0645\u062A\u0648\u0633\u0637 R",
      thPf: "\u0639\u0627\u0645\u0644 \u0627\u0644\u0631\u0628\u062D",
      thNet: "\u0627\u0644\u0635\u0627\u0641\u064A (USDT)",
      psTitle: "\u0633\u064A\u0643\u0648\u0644\u0648\u062C\u064A\u0629 \u0627\u0644\u062A\u062F\u0627\u0648\u0644",
      thTag: "\u0627\u0644\u0648\u0633\u0645",
      thSumR: "\u0645\u062C\u0645\u0648\u0639 R",
      psNone: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0648\u0633\u0648\u0645 \u0645\u0634\u0627\u0639\u0631 \u0623\u0648 \u0623\u062E\u0637\u0627\u0621 \u0628\u0639\u062F. \u0627\u062E\u062A\u0631 \u0631\u0642\u0627\u0626\u0642 \u0627\u0644\u0648\u0633\u0648\u0645 \u0639\u0646\u062F \u062D\u0641\u0638 \u0635\u0641\u0642\u0629 \u0623\u0648 \u0627\u0643\u062A\u0628 \u0645\u062B\u0644\u064B\u0627 \u200E#fomo \u0641\u064A \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0629.",
      psUntagged: "\u0635\u0641\u0642\u0627\u062A \u0628\u0644\u0627 \u0648\u0633\u0645: {n} \xB7 \u0645\u062A\u0648\u0633\u0637 R {r}",
      rbTitle: "\u0643\u0633\u0631 \u0627\u0644\u0642\u0648\u0627\u0639\u062F",
      rbCount: "{n} \u0645\u0646 {m} \u0635\u0641\u0642\u0629 \u0645\u063A\u0644\u0642\u0629 \u0641\u064A\u0647\u0627 \u0643\u0633\u0631 \u0642\u0627\u0639\u062F\u0629 ({k} \u0643\u0633\u0631\u064B\u0627 \u0625\u062C\u0645\u0627\u0644\u064B\u0627).",
      rbImpact: "\u0627\u0644\u0623\u062B\u0631 \u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u0627\u0644\u0635\u0641\u0642\u0627\u062A \u0628\u0644\u0627 \u0643\u0633\u0631",
      rbClean: "\u0635\u0641\u0642\u0627\u062A \u0628\u0644\u0627 \u0623\u064A \u0643\u0633\u0631: {n} \xB7 \u0645\u062A\u0648\u0633\u0637 R {r}",
      rbNone: "\u0644\u0627 \u0643\u0633\u0631 \u0644\u0644\u0642\u0648\u0627\u0639\u062F \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u0642\u0627\u062A.",
      rbTotal: "\u0627\u0644\u0623\u062B\u0631 \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: {v} R",
      rbImpactX: "\u0627\u0644\u0623\u062B\u0631 = \u0645\u062C\u0645\u0648\u0639 R \u0644\u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u0642\u0627\u062A \u2212 (\u0639\u062F\u062F\u0647\u0627 \xD7 \u0645\u062A\u0648\u0633\u0637 R \u0644\u0635\u0641\u0642\u0627\u062A\u0643 \u0628\u0644\u0627 \u0623\u064A \u0643\u0633\u0631).",
      tagsLead: "\u0648\u0633\u0648\u0645 \u0627\u0644\u0645\u0634\u0627\u0639\u0631 \u0648\u0627\u0644\u0623\u062E\u0637\u0627\u0621 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",
      tag_fomo: "FOMO (\u0627\u0644\u062E\u0648\u0641 \u0645\u0646 \u0627\u0644\u0641\u0648\u0627\u062A)",
      tag_revenge: "\u0635\u0641\u0642\u0629 \u0627\u0646\u062A\u0642\u0627\u0645\u064A\u0629",
      tag_overtrading: "\u0625\u0641\u0631\u0627\u0637 \u0641\u064A \u0627\u0644\u062A\u062F\u0627\u0648\u0644",
      tag_hesitation: "\u062A\u0631\u062F\u062F",
      tag_movedStop: "\u062A\u062D\u0631\u064A\u0643 \u0627\u0644\u0648\u0642\u0641",
      tag_impatience: "\u0646\u0641\u0627\u062F \u0627\u0644\u0635\u0628\u0631",
      tag_overconfidence: "\u062B\u0642\u0629 \u0632\u0627\u0626\u062F\u0629",
      tag_fear: "\u062E\u0648\u0641",
      tag_earlyExit: "\u062E\u0631\u0648\u062C \u0645\u0628\u0643\u0631 \u062C\u062F\u064B\u0627"
    },
    es: {
      dashTitle: "Panel",
      dashNote: "Cifras descriptivas de tus propios trades cerrados \u2013 sin pron\xF3stico ni recomendaci\xF3n.",
      kTotal: "PnL total",
      kWinRate: "Tasa de acierto",
      kPf: "Factor de beneficio",
      kAvgR: "M\xFAltiplo R medio",
      kMaxDd: "Drawdown m\xE1x.",
      kTrades: "Trades cerrados",
      kRuleBreaks: "Reglas rotas",
      kExpectancy: "Resultado medio por trade",
      xTotal: "Suma de todos los trades cerrados despu\xE9s de comisiones, en USDT. La l\xEDnea peque\xF1a muestra el mismo importe aproximado en tu moneda.",
      xWinRate: "Porcentaje de trades cerrados con ganancia. Sola dice poco \u2013 l\xE9ela junto con la R media.",
      xPf: "Factor de beneficio = suma de todas las ganancias \xF7 suma de todas las p\xE9rdidas. Por encima de 1, tus ganancias fueron en total mayores que tus p\xE9rdidas.",
      xAvgR: "M\xFAltiplo R = resultado \xF7 riesgo planificado. 1 R es lo que perder\xEDas en tu stop-loss. Aqu\xED, la media de todos los trades cerrados.",
      xMaxDd: "Mayor ca\xEDda de tu cuenta por debajo de un m\xE1ximo anterior, en % de ese m\xE1ximo. Cuenta = tama\xF1o de cuenta de tu primer trade + todos los resultados. Sin tama\xF1o de cuenta se muestra en R.",
      xTrades: "Trades con precio de salida. Los abiertos no cuentan.",
      xRuleBreaks: "Trades en los que marcaste al menos una regla rota. El impacto en R los compara con tus trades sin ninguna regla rota.",
      xExpectancy: "PnL total \xF7 n\xFAmero de trades cerrados, en USDT.",
      xEquity: "Tu cuenta en el tiempo: tama\xF1o de cuenta + resultado acumulado tras cada trade cerrado. El \xE1rea roja es el drawdown \u2013 cu\xE1nto est\xE1 la cuenta por debajo de su m\xE1ximo anterior.",
      xStrategy: "Resultados por setup. Con pocos trades una cifra puede ser pura casualidad.",
      xPsych: "Etiquetas de emoci\xF3n y error a partir de tu sensaci\xF3n, tus reglas rotas, los chips de etiqueta y las #etiquetas de tu nota. La R media por etiqueta describe trades pasados \u2013 no es un pron\xF3stico.",
      learnMore: "Saber m\xE1s",
      whatIs: "\xBFQu\xE9 significa?",
      ddInR: "{v} R (sin tama\xF1o de cuenta)",
      ddHint: "Introduce el tama\xF1o de cuenta en un trade para ver el drawdown en %.",
      ddAbs: "{v} USDT por debajo del m\xE1ximo",
      equityLegend: "L\xEDnea = cuenta \xB7 \xE1rea roja = drawdown bajo el m\xE1ximo anterior",
      equityLegendR: "L\xEDnea = R acumulada \xB7 \xE1rea roja = drawdown en R (sin tama\xF1o de cuenta)",
      stratTitle: "Rendimiento por setup",
      thSetup: "Setup",
      thTrades: "Trades",
      thWinRate: "Acierto",
      thAvgR: "R media",
      thPf: "FB",
      thNet: "Neto (USDT)",
      psTitle: "Psicolog\xEDa del trading",
      thTag: "Etiqueta",
      thSumR: "Suma R",
      psNone: "A\xFAn no hay etiquetas de emoci\xF3n o error. Elige chips de etiqueta al guardar un trade o escribe p. ej. #fomo en la nota.",
      psUntagged: "Trades sin etiqueta: {n} \xB7 R media {r}",
      rbTitle: "Reglas rotas",
      rbCount: "{n} de {m} trades cerrados tuvieron una regla rota ({k} en total).",
      rbImpact: "Impacto frente a trades sin reglas rotas",
      rbClean: "Trades sin ninguna regla rota: {n} \xB7 R media {r}",
      rbNone: "No hay reglas rotas en estos trades.",
      rbTotal: "Impacto total: {v} R",
      rbImpactX: "Impacto = suma de R de estos trades \u2212 (su n\xFAmero \xD7 R media de tus trades sin reglas rotas).",
      tagsLead: "Etiquetas de emoci\xF3n y error (opcional)",
      tag_fomo: "FOMO",
      tag_revenge: "Trade de venganza",
      tag_overtrading: "Sobreoperar",
      tag_hesitation: "Duda",
      tag_movedStop: "Stop movido",
      tag_impatience: "Impaciencia",
      tag_overconfidence: "Exceso de confianza",
      tag_fear: "Miedo",
      tag_earlyExit: "Salida demasiado pronto"
    },
    ru: {
      dashTitle: "\u041E\u0431\u0437\u043E\u0440",
      dashNote: "\u041E\u043F\u0438\u0441\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0446\u0438\u0444\u0440\u044B \u043F\u043E \u0432\u0430\u0448\u0438\u043C \u0437\u0430\u043A\u0440\u044B\u0442\u044B\u043C \u0441\u0434\u0435\u043B\u043A\u0430\u043C \u2013 \u0431\u0435\u0437 \u043F\u0440\u043E\u0433\u043D\u043E\u0437\u043E\u0432 \u0438 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0439.",
      kTotal: "\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0439 PnL",
      kWinRate: "\u0414\u043E\u043B\u044F \u043F\u0440\u0438\u0431\u044B\u043B\u044C\u043D\u044B\u0445",
      kPf: "\u041F\u0440\u043E\u0444\u0438\u0442-\u0444\u0430\u043A\u0442\u043E\u0440",
      kAvgR: "\u0421\u0440\u0435\u0434\u043D\u0438\u0439 R-\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C",
      kMaxDd: "\u041C\u0430\u043A\u0441. \u043F\u0440\u043E\u0441\u0430\u0434\u043A\u0430",
      kTrades: "\u0417\u0430\u043A\u0440\u044B\u0442\u044B\u0435 \u0441\u0434\u0435\u043B\u043A\u0438",
      kRuleBreaks: "\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u044F \u043F\u0440\u0430\u0432\u0438\u043B",
      kExpectancy: "\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043D\u0430 \u0441\u0434\u0435\u043B\u043A\u0443",
      xTotal: "\u0421\u0443\u043C\u043C\u0430 \u0432\u0441\u0435\u0445 \u0437\u0430\u043A\u0440\u044B\u0442\u044B\u0445 \u0441\u0434\u0435\u043B\u043E\u043A \u043F\u043E\u0441\u043B\u0435 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u0439, \u0432 USDT. \u041C\u0430\u043B\u0435\u043D\u044C\u043A\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0442\u0443 \u0436\u0435 \u0441\u0443\u043C\u043C\u0443 \u043F\u0440\u0438\u043C\u0435\u0440\u043D\u043E \u0432 \u0432\u0430\u0448\u0435\u0439 \u0432\u0430\u043B\u044E\u0442\u0435.",
      xWinRate: "\u0414\u043E\u043B\u044F \u0437\u0430\u043A\u0440\u044B\u0442\u044B\u0445 \u0441\u0434\u0435\u043B\u043E\u043A \u0441 \u043F\u0440\u0438\u0431\u044B\u043B\u044C\u044E. \u0421\u0430\u043C\u0430 \u043F\u043E \u0441\u0435\u0431\u0435 \u0433\u043E\u0432\u043E\u0440\u0438\u0442 \u043C\u0430\u043B\u043E \u2013 \u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441\u043E \u0441\u0440\u0435\u0434\u043D\u0438\u043C R.",
      xPf: "\u041F\u0440\u043E\u0444\u0438\u0442-\u0444\u0430\u043A\u0442\u043E\u0440 = \u0441\u0443\u043C\u043C\u0430 \u0432\u0441\u0435\u0445 \u043F\u0440\u0438\u0431\u044B\u043B\u0435\u0439 \xF7 \u0441\u0443\u043C\u043C\u0430 \u0432\u0441\u0435\u0445 \u0443\u0431\u044B\u0442\u043A\u043E\u0432. \u0411\u043E\u043B\u044C\u0448\u0435 1 \u2013 \u043F\u0440\u0438\u0431\u044B\u043B\u0438 \u0432 \u0441\u0443\u043C\u043C\u0435 \u0431\u044B\u043B\u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0431\u044B\u0442\u043A\u043E\u0432.",
      xAvgR: "R-\u043C\u043D\u043E\u0436\u0438\u0442\u0435\u043B\u044C = \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \xF7 \u0437\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0440\u0438\u0441\u043A. 1 R \u2013 \u044D\u0442\u043E \u0441\u0443\u043C\u043C\u0430, \u043A\u043E\u0442\u043E\u0440\u0443\u044E \u0432\u044B \u043F\u043E\u0442\u0435\u0440\u044F\u0435\u0442\u0435 \u043D\u0430 \u0441\u0442\u043E\u043F-\u043B\u043E\u0441\u0441\u0435. \u0417\u0434\u0435\u0441\u044C \u0441\u0440\u0435\u0434\u043D\u0435\u0435 \u043F\u043E \u0432\u0441\u0435\u043C \u0437\u0430\u043A\u0440\u044B\u0442\u044B\u043C \u0441\u0434\u0435\u043B\u043A\u0430\u043C.",
      xMaxDd: "\u041D\u0430\u0438\u0431\u043E\u043B\u044C\u0448\u0435\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u0441\u0447\u0451\u0442\u0430 \u043D\u0438\u0436\u0435 \u043F\u0440\u0435\u0436\u043D\u0435\u0433\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0430, \u0432 % \u043E\u0442 \u044D\u0442\u043E\u0433\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0430. \u0421\u0447\u0451\u0442 = \u0440\u0430\u0437\u043C\u0435\u0440 \u0441\u0447\u0451\u0442\u0430 \u0432 \u043F\u0435\u0440\u0432\u043E\u0439 \u0441\u0434\u0435\u043B\u043A\u0435 + \u0432\u0441\u0435 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B. \u0411\u0435\u0437 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u0441\u0447\u0451\u0442\u0430 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432 R.",
      xTrades: "\u0421\u0434\u0435\u043B\u043A\u0438 \u0441 \u0446\u0435\u043D\u043E\u0439 \u0432\u044B\u0445\u043E\u0434\u0430. \u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u043D\u0435 \u0441\u0447\u0438\u0442\u0430\u044E\u0442\u0441\u044F.",
      xRuleBreaks: "\u0421\u0434\u0435\u043B\u043A\u0438, \u0433\u0434\u0435 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043E \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u043F\u0440\u0430\u0432\u0438\u043B. \u0412\u043B\u0438\u044F\u043D\u0438\u0435 \u0432 R \u0441\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0435\u0442 \u0438\u0445 \u0441\u043E \u0441\u0434\u0435\u043B\u043A\u0430\u043C\u0438 \u0431\u0435\u0437 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439.",
      xExpectancy: "\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0439 PnL \xF7 \u0447\u0438\u0441\u043B\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u044B\u0445 \u0441\u0434\u0435\u043B\u043E\u043A, \u0432 USDT.",
      xEquity: "\u0412\u0430\u0448 \u0441\u0447\u0451\u0442 \u0432\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438: \u0440\u0430\u0437\u043C\u0435\u0440 \u0441\u0447\u0451\u0442\u0430 + \u043D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043D\u044B\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043F\u043E\u0441\u043B\u0435 \u043A\u0430\u0436\u0434\u043E\u0439 \u0437\u0430\u043A\u0440\u044B\u0442\u043E\u0439 \u0441\u0434\u0435\u043B\u043A\u0438. \u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u2013 \u043F\u0440\u043E\u0441\u0430\u0434\u043A\u0430: \u043D\u0430\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u0447\u0451\u0442 \u043D\u0438\u0436\u0435 \u043F\u0440\u0435\u0436\u043D\u0435\u0433\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0430.",
      xStrategy: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043F\u043E \u0441\u0435\u0442\u0430\u043F\u0430\u043C. \u041F\u0440\u0438 \u043C\u0430\u043B\u043E\u043C \u0447\u0438\u0441\u043B\u0435 \u0441\u0434\u0435\u043B\u043E\u043A \u0446\u0438\u0444\u0440\u0430 \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0441\u0442\u044C\u044E.",
      xPsych: "\u0422\u0435\u0433\u0438 \u044D\u043C\u043E\u0446\u0438\u0439 \u0438 \u043E\u0448\u0438\u0431\u043E\u043A \u0438\u0437 \u0432\u0430\u0448\u0435\u0433\u043E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u044F, \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439 \u043F\u0440\u0430\u0432\u0438\u043B, \u0447\u0438\u043F\u043E\u0432 \u0442\u0435\u0433\u043E\u0432 \u0438 #\u0442\u0435\u0433\u043E\u0432 \u0432 \u0437\u0430\u043C\u0435\u0442\u043A\u0435. \u0421\u0440\u0435\u0434\u043D\u0438\u0439 R \u043F\u043E \u0442\u0435\u0433\u0443 \u043E\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u043E\u0448\u043B\u044B\u0435 \u0441\u0434\u0435\u043B\u043A\u0438 \u2013 \u044D\u0442\u043E \u043D\u0435 \u043F\u0440\u043E\u0433\u043D\u043E\u0437.",
      learnMore: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435",
      whatIs: "\u0427\u0442\u043E \u044D\u0442\u043E \u0437\u043D\u0430\u0447\u0438\u0442?",
      ddInR: "{v} R (\u0431\u0435\u0437 \u0440\u0430\u0437\u043C\u0435\u0440\u0430 \u0441\u0447\u0451\u0442\u0430)",
      ddHint: "\u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u0440\u0430\u0437\u043C\u0435\u0440 \u0441\u0447\u0451\u0442\u0430 \u0432 \u0441\u0434\u0435\u043B\u043A\u0435, \u0447\u0442\u043E\u0431\u044B \u0432\u0438\u0434\u0435\u0442\u044C \u043F\u0440\u043E\u0441\u0430\u0434\u043A\u0443 \u0432 %.",
      ddAbs: "{v} USDT \u043D\u0438\u0436\u0435 \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0430",
      equityLegend: "\u041B\u0438\u043D\u0438\u044F = \u0441\u0447\u0451\u0442 \xB7 \u043A\u0440\u0430\u0441\u043D\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C = \u043F\u0440\u043E\u0441\u0430\u0434\u043A\u0430 \u043D\u0438\u0436\u0435 \u043F\u0440\u0435\u0436\u043D\u0435\u0433\u043E \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0430",
      equityLegendR: "\u041B\u0438\u043D\u0438\u044F = \u043D\u0430\u043A\u043E\u043F\u043B\u0435\u043D\u043D\u044B\u0439 R \xB7 \u043A\u0440\u0430\u0441\u043D\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C = \u043F\u0440\u043E\u0441\u0430\u0434\u043A\u0430 \u0432 R (\u0440\u0430\u0437\u043C\u0435\u0440 \u0441\u0447\u0451\u0442\u0430 \u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D)",
      stratTitle: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043F\u043E \u0441\u0435\u0442\u0430\u043F\u0430\u043C",
      thSetup: "\u0421\u0435\u0442\u0430\u043F",
      thTrades: "\u0421\u0434\u0435\u043B\u043A\u0438",
      thWinRate: "\u0414\u043E\u043B\u044F \u043F\u0440\u0438\u0431\u044B\u043B\u044C\u043D\u044B\u0445",
      thAvgR: "\u0421\u0440. R",
      thPf: "\u041F\u0424",
      thNet: "\u041D\u0435\u0442\u0442\u043E (USDT)",
      psTitle: "\u041F\u0441\u0438\u0445\u043E\u043B\u043E\u0433\u0438\u044F \u0442\u0440\u0435\u0439\u0434\u0438\u043D\u0433\u0430",
      thTag: "\u0422\u0435\u0433",
      thSumR: "\u0421\u0443\u043C\u043C\u0430 R",
      psNone: "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0442\u0435\u0433\u043E\u0432 \u044D\u043C\u043E\u0446\u0438\u0439 \u0438\u043B\u0438 \u043E\u0448\u0438\u0431\u043E\u043A. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0447\u0438\u043F\u044B \u0442\u0435\u0433\u043E\u0432 \u043F\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0438 \u0441\u0434\u0435\u043B\u043A\u0438 \u0438\u043B\u0438 \u043D\u0430\u043F\u0438\u0448\u0438\u0442\u0435, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, #fomo \u0432 \u0437\u0430\u043C\u0435\u0442\u043A\u0435.",
      psUntagged: "\u0421\u0434\u0435\u043B\u043A\u0438 \u0431\u0435\u0437 \u0442\u0435\u0433\u0430: {n} \xB7 \u0441\u0440. R {r}",
      rbTitle: "\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u044F \u043F\u0440\u0430\u0432\u0438\u043B",
      rbCount: "{n} \u0438\u0437 {m} \u0437\u0430\u043A\u0440\u044B\u0442\u044B\u0445 \u0441\u0434\u0435\u043B\u043E\u043A \u0438\u043C\u0435\u043B\u0438 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u043F\u0440\u0430\u0432\u0438\u043B (\u0432\u0441\u0435\u0433\u043E {k}).",
      rbImpact: "\u0412\u043B\u0438\u044F\u043D\u0438\u0435 \u043F\u043E \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044E \u0441\u043E \u0441\u0434\u0435\u043B\u043A\u0430\u043C\u0438 \u0431\u0435\u0437 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439",
      rbClean: "\u0421\u0434\u0435\u043B\u043A\u0438 \u0431\u0435\u0437 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439: {n} \xB7 \u0441\u0440. R {r}",
      rbNone: "\u0412 \u044D\u0442\u0438\u0445 \u0441\u0434\u0435\u043B\u043A\u0430\u0445 \u043D\u0435\u0442 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439 \u043F\u0440\u0430\u0432\u0438\u043B.",
      rbTotal: "\u041E\u0431\u0449\u0435\u0435 \u0432\u043B\u0438\u044F\u043D\u0438\u0435: {v} R",
      rbImpactX: "\u0412\u043B\u0438\u044F\u043D\u0438\u0435 = \u0441\u0443\u043C\u043C\u0430 R \u044D\u0442\u0438\u0445 \u0441\u0434\u0435\u043B\u043E\u043A \u2212 (\u0438\u0445 \u0447\u0438\u0441\u043B\u043E \xD7 \u0441\u0440. R \u0432\u0430\u0448\u0438\u0445 \u0441\u0434\u0435\u043B\u043E\u043A \u0431\u0435\u0437 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439).",
      tagsLead: "\u0422\u0435\u0433\u0438 \u044D\u043C\u043E\u0446\u0438\u0439 \u0438 \u043E\u0448\u0438\u0431\u043E\u043A (\u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E)",
      tag_fomo: "FOMO",
      tag_revenge: "\u0421\u0434\u0435\u043B\u043A\u0430 \u0438\u0437 \u043C\u0435\u0441\u0442\u0438",
      tag_overtrading: "\u041E\u0432\u0435\u0440\u0442\u0440\u0435\u0439\u0434\u0438\u043D\u0433",
      tag_hesitation: "\u041A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u0435",
      tag_movedStop: "\u0421\u0434\u0432\u0438\u043D\u0443\u043B \u0441\u0442\u043E\u043F",
      tag_impatience: "\u041D\u0435\u0442\u0435\u0440\u043F\u0435\u043D\u0438\u0435",
      tag_overconfidence: "\u0421\u0430\u043C\u043E\u0443\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0441\u0442\u044C",
      tag_fear: "\u0421\u0442\u0440\u0430\u0445",
      tag_earlyExit: "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0440\u0430\u043D\u043D\u0438\u0439 \u0432\u044B\u0445\u043E\u0434"
    },
    pt: {
      dashTitle: "Painel",
      dashNote: "N\xFAmeros descritivos dos seus pr\xF3prios trades fechados \u2013 sem previs\xE3o nem recomenda\xE7\xE3o.",
      kTotal: "PnL total",
      kWinRate: "Taxa de acerto",
      kPf: "Fator de lucro",
      kAvgR: "M\xFAltiplo R m\xE9dio",
      kMaxDd: "Drawdown m\xE1x.",
      kTrades: "Trades fechados",
      kRuleBreaks: "Regras quebradas",
      kExpectancy: "Resultado m\xE9dio por trade",
      xTotal: "Soma de todos os trades fechados ap\xF3s taxas, em USDT. A linha pequena mostra o mesmo valor aproximado na sua moeda.",
      xWinRate: "Parcela dos trades fechados que terminaram com lucro. Sozinha diz pouco \u2013 leia junto com o R m\xE9dio.",
      xPf: "Fator de lucro = soma de todos os ganhos \xF7 soma de todas as perdas. Acima de 1, seus ganhos foram no total maiores que suas perdas.",
      xAvgR: "M\xFAltiplo R = resultado \xF7 risco planejado. 1 R \xE9 o que voc\xEA perderia no stop-loss. Aqui, a m\xE9dia de todos os trades fechados.",
      xMaxDd: "Maior queda da sua conta abaixo de uma m\xE1xima anterior, em % dessa m\xE1xima. Conta = tamanho da conta no seu primeiro trade + todos os resultados. Sem tamanho da conta, aparece em R.",
      xTrades: "Trades com pre\xE7o de sa\xEDda. Trades abertos n\xE3o contam.",
      xRuleBreaks: "Trades em que voc\xEA marcou pelo menos uma regra quebrada. O impacto em R os compara com seus trades sem nenhuma regra quebrada.",
      xExpectancy: "PnL total \xF7 n\xFAmero de trades fechados, em USDT.",
      xEquity: "Sua conta ao longo do tempo: tamanho da conta + resultado acumulado ap\xF3s cada trade fechado. A \xE1rea vermelha \xE9 o drawdown \u2013 quanto a conta est\xE1 abaixo da m\xE1xima anterior.",
      xStrategy: "Resultados por setup. Com poucos trades um n\xFAmero pode ser puro acaso.",
      xPsych: "Tags de emo\xE7\xE3o e erro a partir do seu sentimento, das regras quebradas, dos chips de tag e das #tags na nota. O R m\xE9dio por tag descreve trades passados \u2013 n\xE3o \xE9 previs\xE3o.",
      learnMore: "Saiba mais",
      whatIs: "O que significa?",
      ddInR: "{v} R (sem tamanho da conta)",
      ddHint: "Informe o tamanho da conta em um trade para ver o drawdown em %.",
      ddAbs: "{v} USDT abaixo da m\xE1xima",
      equityLegend: "Linha = conta \xB7 \xE1rea vermelha = drawdown abaixo da m\xE1xima anterior",
      equityLegendR: "Linha = R acumulado \xB7 \xE1rea vermelha = drawdown em R (tamanho da conta n\xE3o informado)",
      stratTitle: "Desempenho por setup",
      thSetup: "Setup",
      thTrades: "Trades",
      thWinRate: "Acerto",
      thAvgR: "R m\xE9dio",
      thPf: "FL",
      thNet: "L\xEDquido (USDT)",
      psTitle: "Psicologia do trading",
      thTag: "Tag",
      thSumR: "Soma R",
      psNone: "Ainda n\xE3o h\xE1 tags de emo\xE7\xE3o ou erro. Escolha chips de tag ao salvar um trade ou escreva, por ex., #fomo na nota.",
      psUntagged: "Trades sem tag: {n} \xB7 R m\xE9dio {r}",
      rbTitle: "Regras quebradas",
      rbCount: "{n} de {m} trades fechados tiveram uma regra quebrada ({k} no total).",
      rbImpact: "Impacto vs. trades sem regras quebradas",
      rbClean: "Trades sem nenhuma regra quebrada: {n} \xB7 R m\xE9dio {r}",
      rbNone: "Nenhuma regra quebrada nestes trades.",
      rbTotal: "Impacto total: {v} R",
      rbImpactX: "Impacto = soma de R destes trades \u2212 (quantidade \xD7 R m\xE9dio dos seus trades sem regras quebradas).",
      tagsLead: "Tags de emo\xE7\xE3o e erro (opcional)",
      tag_fomo: "FOMO",
      tag_revenge: "Trade de vingan\xE7a",
      tag_overtrading: "Overtrading",
      tag_hesitation: "Hesita\xE7\xE3o",
      tag_movedStop: "Stop movido",
      tag_impatience: "Impaci\xEAncia",
      tag_overconfidence: "Excesso de confian\xE7a",
      tag_fear: "Medo",
      tag_earlyExit: "Sa\xEDda cedo demais"
    }
  };
  var LEARN = {
    total: "learn/7/#ch-7-4",
    winRate: "learn/7/#ch-7-1",
    pf: "learn/7/#ch-7-1",
    avgR: "learn/#lex-r-r",
    maxDd: "learn/#lex-drawdown",
    trades: "learn/7/#ch-7-4",
    ruleBreaks: "learn/7/#ch-7-2",
    expectancy: "learn/#lex-expectancy",
    equity: "learn/#lex-drawdown",
    strategy: "learn/7/#ch-7-4",
    psych: "learn/7/#ch-7-6"
  };
  function t(lang, key, vars) {
    var s = I18N[lang] && I18N[lang][key] != null ? I18N[lang][key] : I18N.en[key] != null ? I18N.en[key] : key;
    if (vars) Object.keys(vars).forEach(function(k) {
      s = s.split("{" + k + "}").join(vars[k]);
    });
    return s;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var uid = 0;
  function helpBits(lang, id, xKey, base) {
    uid += 1;
    var pid = "jdx-" + id + "-" + uid;
    var btn = '<button type="button" class="jd-q" aria-expanded="false" aria-controls="' + pid + '" aria-label="' + esc(t(lang, "whatIs")) + '" data-jd-help="' + id + '"><span aria-hidden="true">?</span></button>';
    var pop = '<div class="jd-pop" id="' + pid + '" hidden><p>' + esc(t(lang, xKey)) + "</p>" + (LEARN[id] ? '<a href="' + esc((base || "../") + LEARN[id]) + '">' + esc(t(lang, "learnMore")) + " \u2192</a>" : "") + "</div>";
    return { btn, pop };
  }
  function card(lang, id, label, value, xKey, opts) {
    opts = opts || {};
    var h = helpBits(lang, id, xKey, opts.base);
    return '<div class="jd-card' + (opts.wide ? " jd-wide" : "") + '" data-jd="' + id + '"' + (opts.stat ? ' data-stat="' + opts.stat + '"' : "") + '><div class="jd-head"><span class="jd-label">' + esc(label) + "</span>" + h.btn + '</div><div class="jd-v num' + (opts.cls ? " " + opts.cls : "") + '"><bdi dir="ltr">' + esc(value) + "</bdi></div>" + (opts.sub || "") + h.pop + "</div>";
  }
  function sectionHead(lang, id, title, xKey, base) {
    var h = helpBits(lang, id, xKey, base);
    return '<div class="jd-sec-head"><h2>' + esc(title) + "</h2>" + h.btn + "</div>" + h.pop;
  }
  function wire(root) {
    if (!root) return;
    Array.prototype.forEach.call(root.querySelectorAll("[data-jd-help]"), function(b) {
      b.onclick = function() {
        var pop = document.getElementById(b.getAttribute("aria-controls"));
        if (!pop) return;
        var open = b.getAttribute("aria-expanded") !== "true";
        b.setAttribute("aria-expanded", String(open));
        pop.hidden = !open;
      };
    });
  }
  function cssVar(name, fallback) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name);
      return v && v.trim() || fallback;
    } catch (e) {
      return fallback;
    }
  }
  function drawEquity(canvas, stats) {
    var curve = stats && stats.equityCurve || [];
    var useEq = stats && stats.drawdownBasis === "equity";
    var key = useEq ? "eq" : stats && stats.drawdownBasis === "r" ? "cumR" : "bal";
    var base = useEq ? Number(stats.startBalance) : 0;
    var vals = [base].concat(curve.map(function(c) {
      return Number(c[key]);
    })).filter(function(v) {
      return isFinite(v);
    });
    var g = canvas.getContext("2d");
    var W = canvas.width, H = canvas.height;
    g.clearRect(0, 0, W, H);
    if (vals.length < 2) return;
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    if (lo === hi) {
      hi += 1;
      lo -= 1;
    }
    var span = hi - lo;
    hi += span * 0.08;
    lo -= span * 0.08;
    var padX = 12, padY = 14;
    var X = function(i2) {
      return padX + i2 * ((W - 2 * padX) / Math.max(1, vals.length - 1));
    };
    var Y = function(v) {
      return H - padY - (v - lo) * ((H - 2 * padY) / (hi - lo));
    };
    var peaks = [], pk = -Infinity;
    vals.forEach(function(v) {
      pk = Math.max(pk, v);
      peaks.push(pk);
    });
    g.strokeStyle = cssVar("--lw-line", "#2A3630");
    g.lineWidth = 1;
    g.setLineDash([4, 4]);
    g.beginPath();
    g.moveTo(padX, Y(base));
    g.lineTo(W - padX, Y(base));
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = "rgba(239,68,68,0.28)";
    for (var i = 1; i < vals.length; i++) {
      if (peaks[i - 1] - vals[i - 1] <= 0 && peaks[i] - vals[i] <= 0) continue;
      g.beginPath();
      g.moveTo(X(i - 1), Y(peaks[i - 1]));
      g.lineTo(X(i), Y(peaks[i]));
      g.lineTo(X(i), Y(vals[i]));
      g.lineTo(X(i - 1), Y(vals[i - 1]));
      g.closePath();
      g.fill();
    }
    g.strokeStyle = cssVar("--lw-green", "#35C982");
    g.lineWidth = 2.5;
    g.lineJoin = "round";
    g.beginPath();
    vals.forEach(function(v, j) {
      if (j === 0) g.moveTo(X(j), Y(v));
      else g.lineTo(X(j), Y(v));
    });
    g.stroke();
  }
  return { I18N, LEARN, t, esc, card, sectionHead, helpBits, wire, drawEquity };
})();
if (typeof module !== "undefined") module.exports = JournalDash;
