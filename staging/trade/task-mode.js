/* Generated from src/ – do not edit, run npm run build */
(function() {
  "use strict";
  var qm = typeof location !== "undefined" && /[?&]task=([^&#]*)/.exec(location.search || "");
  if (!qm) return;
  var TT = {
    en: {
      badLink: "This task link is invalid or damaged. Please ask your teacher for a new link.",
      badCode: "Error code",
      practiceAnyway: "You can still practise normally on this page.",
      task: "Task",
      progress: "Candle {x} of {n}",
      yourName: "Your name",
      namePh: "First name and initial",
      localNote: "Separate account just for this task \u2013 your normal practice account stays unchanged. Nothing is uploaded: you send the file or code to your teacher yourself.",
      rulesTitle: "Rules",
      rCandles: "Play {n} candles from {date} UTC.",
      rMarket: "Market: {ex} \xB7 {sym} \xB7 {tf}",
      rCap: "Starting capital: {cap} USDT",
      rRisk: "Max. risk per trade: {risk} % of the account",
      rLev: "Max. leverage: {lev}\xD7",
      rSlReq: "Every trade needs a stop-loss (SL).",
      rSlOpt: "A stop-loss is optional (but recommended).",
      rOverlayOn: "The learning overlay is allowed.",
      rOverlayOff: "The learning overlay is switched off for this task.",
      rNote: "Write a short note for every trade (journal below).",
      rDue: "Hand in by: {date}",
      rViol: "Rule breaks are recorded automatically and your teacher sees them.",
      handIn: "Hand in",
      confirmHandIn: "Hand in now? An open position is closed at the last price. You cannot trade in this task afterwards.",
      ended: "The task is finished.",
      endedAuto: "All candles are played \u2013 the task is finished.",
      quizTitle: "Short quiz: chapter {ch}",
      createResult: "Create result",
      needName: "Please enter your name first.",
      resultReady: "Your result is ready. Send the file or the code to your teacher.",
      download: "Download result file",
      copyCode: "Copy code",
      copied: "Copied.",
      copyFail: "Could not copy \u2013 select the code and copy it by hand.",
      codeLbl: "Result as text code",
      checksumHint: "The result contains a checksum. It only shows accidental changes \u2013 it is not protection against cheating.",
      violNoted: "Rule break noted: {list}",
      violCount: "Rule breaks so far: {n}",
      loadFail: "The chart data for this task could not be loaded. Check your internet connection.",
      retry: "Try again",
      v_noSl: "no stop-loss",
      v_riskOver: "risk above {risk} %",
      v_levOver: "leverage above {lev}\xD7",
      v_slWidened: "stop-loss moved further away",
      v_noNote: "trade without a note",
      quizNoData: "The quiz could not be loaded \u2013 the result is created without it."
    },
    de: {
      badLink: "Dieser Aufgaben-Link ist ung\xFCltig oder besch\xE4digt. Bitte frag deinen Lehrer nach einem neuen Link.",
      badCode: "Fehlercode",
      practiceAnyway: "Du kannst auf dieser Seite trotzdem normal \xFCben.",
      task: "Aufgabe",
      progress: "Kerze {x} von {n}",
      yourName: "Dein Name",
      namePh: "Vorname und Initial",
      localNote: "Eigenes Konto nur f\xFCr diese Aufgabe \u2013 dein normales \xDCbungskonto bleibt unver\xE4ndert. Es wird nichts hochgeladen: Du schickst die Datei oder den Code selbst an deinen Lehrer.",
      rulesTitle: "Regeln",
      rCandles: "Spiele {n} Kerzen ab {date} UTC.",
      rMarket: "Markt: {ex} \xB7 {sym} \xB7 {tf}",
      rCap: "Startkapital: {cap} USDT",
      rRisk: "Max. Risiko pro Trade: {risk} % vom Konto",
      rLev: "Max. Hebel: {lev}\xD7",
      rSlReq: "Jeder Trade braucht einen Stop-Loss (SL).",
      rSlOpt: "Ein Stop-Loss ist freiwillig (aber empfohlen).",
      rOverlayOn: "Das Lern-Overlay ist erlaubt.",
      rOverlayOff: "Das Lern-Overlay ist f\xFCr diese Aufgabe ausgeschaltet.",
      rNote: "Schreibe zu jedem Trade eine kurze Notiz (Journal unten).",
      rDue: "Abgabe bis: {date}",
      rViol: "Regelverst\xF6\xDFe werden automatisch notiert und dein Lehrer sieht sie.",
      handIn: "Abgeben",
      confirmHandIn: "Jetzt abgeben? Eine offene Position wird zum letzten Kurs geschlossen. Danach kannst du in dieser Aufgabe nicht mehr handeln.",
      ended: "Die Aufgabe ist beendet.",
      endedAuto: "Alle Kerzen sind gespielt \u2013 die Aufgabe ist beendet.",
      quizTitle: "Kurzes Quiz: Kapitel {ch}",
      createResult: "Ergebnis erstellen",
      needName: "Bitte gib zuerst deinen Namen ein.",
      resultReady: "Dein Ergebnis ist fertig. Schicke die Datei oder den Code an deinen Lehrer.",
      download: "Ergebnis-Datei herunterladen",
      copyCode: "Code kopieren",
      copied: "Kopiert.",
      copyFail: "Kopieren nicht m\xF6glich \u2013 markiere den Code und kopiere ihn selbst.",
      codeLbl: "Ergebnis als Text-Code",
      checksumHint: "Das Ergebnis enth\xE4lt eine Pr\xFCfsumme. Sie zeigt nur versehentliche \xC4nderungen \u2013 sie ist kein Schutz gegen Betrug.",
      violNoted: "Regelversto\xDF notiert: {list}",
      violCount: "Regelverst\xF6\xDFe bisher: {n}",
      loadFail: "Die Chartdaten f\xFCr diese Aufgabe konnten nicht geladen werden. Pr\xFCfe deine Internetverbindung.",
      retry: "Erneut versuchen",
      v_noSl: "kein Stop-Loss",
      v_riskOver: "Risiko \xFCber {risk} %",
      v_levOver: "Hebel \xFCber {lev}\xD7",
      v_slWidened: "Stop-Loss weiter weg gesetzt",
      v_noNote: "Trade ohne Notiz",
      quizNoData: "Das Quiz konnte nicht geladen werden \u2013 das Ergebnis wird ohne Quiz erstellt."
    },
    tr: {
      badLink: "Bu g\xF6rev ba\u011Flant\u0131s\u0131 ge\xE7ersiz veya bozuk. L\xFCtfen e\u011Fitmeninizden yeni bir ba\u011Flant\u0131 isteyin.",
      badCode: "Hata kodu",
      practiceAnyway: "Bu sayfada yine de normal \u015Fekilde pratik yapabilirsiniz.",
      task: "G\xF6rev",
      progress: "Mum {x} / {n}",
      yourName: "Ad\u0131n\u0131z",
      namePh: "Ad ve soyad\u0131n ba\u015F harfi",
      localNote: "Yaln\u0131zca bu g\xF6rev i\xE7in ayr\u0131 hesap \u2013 normal pratik hesab\u0131n\u0131z de\u011Fi\u015Fmez. Hi\xE7bir \u015Fey y\xFCklenmez: dosyay\u0131 veya kodu e\u011Fitmeninize kendiniz g\xF6nderirsiniz.",
      rulesTitle: "Kurallar",
      rCandles: "{date} UTC'den itibaren {n} mum oynay\u0131n.",
      rMarket: "Piyasa: {ex} \xB7 {sym} \xB7 {tf}",
      rCap: "Ba\u015Flang\u0131\xE7 sermayesi: {cap} USDT",
      rRisk: "\u0130\u015Flem ba\u015F\u0131na maks. risk: hesab\u0131n %{risk}'i",
      rLev: "Maks. kald\u0131ra\xE7: {lev}\xD7",
      rSlReq: "Her i\u015Flemde stop-loss (SL) zorunludur.",
      rSlOpt: "Stop-loss iste\u011Fe ba\u011Fl\u0131d\u0131r (ama \xF6nerilir).",
      rOverlayOn: "\xD6\u011Frenme katman\u0131na izin verilir.",
      rOverlayOff: "Bu g\xF6revde \xF6\u011Frenme katman\u0131 kapal\u0131d\u0131r.",
      rNote: "Her i\u015Flem i\xE7in k\u0131sa bir not yaz\u0131n (a\u015Fa\u011F\u0131daki g\xFCnl\xFCk).",
      rDue: "Son teslim: {date}",
      rViol: "Kural ihlalleri otomatik kaydedilir ve e\u011Fitmeniniz g\xF6r\xFCr.",
      handIn: "Teslim et",
      confirmHandIn: "\u015Eimdi teslim edilsin mi? A\xE7\u0131k pozisyon son fiyattan kapat\u0131l\u0131r. Sonras\u0131nda bu g\xF6revde i\u015Flem yapamazs\u0131n\u0131z.",
      ended: "G\xF6rev bitti.",
      endedAuto: "T\xFCm mumlar oynand\u0131 \u2013 g\xF6rev bitti.",
      quizTitle: "K\u0131sa quiz: b\xF6l\xFCm {ch}",
      createResult: "Sonucu olu\u015Ftur",
      needName: "L\xFCtfen \xF6nce ad\u0131n\u0131z\u0131 girin.",
      resultReady: "Sonucunuz haz\u0131r. Dosyay\u0131 veya kodu e\u011Fitmeninize g\xF6nderin.",
      download: "Sonu\xE7 dosyas\u0131n\u0131 indir",
      copyCode: "Kodu kopyala",
      copied: "Kopyaland\u0131.",
      copyFail: "Kopyalanamad\u0131 \u2013 kodu se\xE7ip kendiniz kopyalay\u0131n.",
      codeLbl: "Metin kodu olarak sonu\xE7",
      checksumHint: "Sonu\xE7 bir sa\u011Flama toplam\u0131 i\xE7erir. Yaln\u0131zca yanl\u0131\u015Fl\u0131kla yap\u0131lan de\u011Fi\u015Fiklikleri g\xF6sterir \u2013 kopyaya kar\u015F\u0131 koruma de\u011Fildir.",
      violNoted: "Kural ihlali kaydedildi: {list}",
      violCount: "\u015Eimdiye kadarki ihlaller: {n}",
      loadFail: "Bu g\xF6revin grafik verileri y\xFCklenemedi. \u0130nternet ba\u011Flant\u0131n\u0131z\u0131 kontrol edin.",
      retry: "Tekrar dene",
      v_noSl: "stop-loss yok",
      v_riskOver: "risk %{risk} \xFCzerinde",
      v_levOver: "kald\u0131ra\xE7 {lev}\xD7 \xFCzerinde",
      v_slWidened: "stop-loss daha uza\u011Fa ta\u015F\u0131nd\u0131",
      v_noNote: "notsuz i\u015Flem",
      quizNoData: "Quiz y\xFCklenemedi \u2013 sonu\xE7 quiz olmadan olu\u015Fturulur."
    },
    ar: {
      badLink: "\u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0647\u0645\u0629 \u0647\u0630\u0627 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D \u0623\u0648 \u062A\u0627\u0644\u0641. \u0627\u0637\u0644\u0628 \u0645\u0646 \u0645\u0639\u0644\u0651\u0645\u0643 \u0631\u0627\u0628\u0637\u064B\u0627 \u062C\u062F\u064A\u062F\u064B\u0627.",
      badCode: "\u0631\u0645\u0632 \u0627\u0644\u062E\u0637\u0623",
      practiceAnyway: "\u064A\u0645\u0643\u0646\u0643 \u0645\u0639 \u0630\u0644\u0643 \u0627\u0644\u062A\u062F\u0631\u0651\u0628 \u0628\u0634\u0643\u0644 \u0639\u0627\u062F\u064A \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.",
      task: "\u0627\u0644\u0645\u0647\u0645\u0629",
      progress: "\u0627\u0644\u0634\u0645\u0639\u0629 {x} \u0645\u0646 {n}",
      yourName: "\u0627\u0633\u0645\u0643",
      namePh: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644 \u0648\u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0623\u0648\u0644 \u0645\u0646 \u0627\u0633\u0645 \u0627\u0644\u0639\u0627\u0626\u0644\u0629",
      localNote: "\u062D\u0633\u0627\u0628 \u0645\u0646\u0641\u0635\u0644 \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0647\u0645\u0629 \u0641\u0642\u0637 \u2013 \u062D\u0633\u0627\u0628 \u0627\u0644\u062A\u062F\u0631\u064A\u0628 \u0627\u0644\u0639\u0627\u062F\u064A \u0644\u0627 \u064A\u062A\u063A\u064A\u0651\u0631. \u0644\u0627 \u064A\u064F\u0631\u0641\u0639 \u0623\u064A \u0634\u064A\u0621: \u0623\u0646\u062A \u0645\u0646 \u064A\u0631\u0633\u0644 \u0627\u0644\u0645\u0644\u0641 \u0623\u0648 \u0627\u0644\u0631\u0645\u0632 \u0625\u0644\u0649 \u0645\u0639\u0644\u0651\u0645\u0643.",
      rulesTitle: "\u0627\u0644\u0642\u0648\u0627\u0639\u062F",
      rCandles: "\u0634\u063A\u0651\u0644 {n} \u0634\u0645\u0639\u0629 \u0628\u062F\u0621\u064B\u0627 \u0645\u0646 {date} UTC.",
      rMarket: "\u0627\u0644\u0633\u0648\u0642: {ex} \xB7 {sym} \xB7 {tf}",
      rCap: "\u0631\u0623\u0633 \u0627\u0644\u0645\u0627\u0644 \u0627\u0644\u0627\u0628\u062A\u062F\u0627\u0626\u064A: {cap} USDT",
      rRisk: "\u0623\u0642\u0635\u0649 \u0645\u062E\u0627\u0637\u0631\u0629 \u0644\u0643\u0644 \u0635\u0641\u0642\u0629: {risk} % \u0645\u0646 \u0627\u0644\u062D\u0633\u0627\u0628",
      rLev: "\u0623\u0642\u0635\u0649 \u0631\u0627\u0641\u0639\u0629: {lev}\xD7",
      rSlReq: "\u0643\u0644 \u0635\u0641\u0642\u0629 \u062A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0648\u0642\u0641 \u062E\u0633\u0627\u0631\u0629 (SL).",
      rSlOpt: "\u0648\u0642\u0641 \u0627\u0644\u062E\u0633\u0627\u0631\u0629 \u0627\u062E\u062A\u064A\u0627\u0631\u064A (\u0644\u0643\u0646\u0647 \u0645\u064F\u0633\u062A\u062D\u0633\u0646).",
      rOverlayOn: "\u0637\u0628\u0642\u0629 \u0627\u0644\u062A\u0639\u0644\u0651\u0645 \u0645\u0633\u0645\u0648\u062D\u0629.",
      rOverlayOff: "\u0637\u0628\u0642\u0629 \u0627\u0644\u062A\u0639\u0644\u0651\u0645 \u0645\u0637\u0641\u0623\u0629 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0647\u0645\u0629.",
      rNote: "\u0627\u0643\u062A\u0628 \u0645\u0644\u0627\u062D\u0638\u0629 \u0642\u0635\u064A\u0631\u0629 \u0644\u0643\u0644 \u0635\u0641\u0642\u0629 (\u0627\u0644\u064A\u0648\u0645\u064A\u0629 \u0641\u064A \u0627\u0644\u0623\u0633\u0641\u0644).",
      rDue: "\u0627\u0644\u062A\u0633\u0644\u064A\u0645 \u062D\u062A\u0649: {date}",
      rViol: "\u062A\u064F\u0633\u062C\u064E\u0651\u0644 \u0645\u062E\u0627\u0644\u0641\u0627\u062A \u0627\u0644\u0642\u0648\u0627\u0639\u062F \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0648\u064A\u0631\u0627\u0647\u0627 \u0645\u0639\u0644\u0651\u0645\u0643.",
      handIn: "\u062A\u0633\u0644\u064A\u0645",
      confirmHandIn: "\u0627\u0644\u062A\u0633\u0644\u064A\u0645 \u0627\u0644\u0622\u0646\u061F \u062A\u064F\u063A\u0644\u0642 \u0627\u0644\u0635\u0641\u0642\u0629 \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629 \u0628\u0622\u062E\u0631 \u0633\u0639\u0631. \u0628\u0639\u062F \u0630\u0644\u0643 \u0644\u0627 \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u062A\u062F\u0627\u0648\u0644 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0647\u0645\u0629.",
      ended: "\u0627\u0646\u062A\u0647\u062A \u0627\u0644\u0645\u0647\u0645\u0629.",
      endedAuto: "\u062A\u0645 \u062A\u0634\u063A\u064A\u0644 \u0643\u0644 \u0627\u0644\u0634\u0645\u0648\u0639 \u2013 \u0627\u0646\u062A\u0647\u062A \u0627\u0644\u0645\u0647\u0645\u0629.",
      quizTitle: "\u0627\u062E\u062A\u0628\u0627\u0631 \u0642\u0635\u064A\u0631: \u0627\u0644\u0641\u0635\u0644 {ch}",
      createResult: "\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u0646\u062A\u064A\u062C\u0629",
      needName: "\u0623\u062F\u062E\u0644 \u0627\u0633\u0645\u0643 \u0623\u0648\u0644\u064B\u0627.",
      resultReady: "\u0646\u062A\u064A\u062C\u062A\u0643 \u062C\u0627\u0647\u0632\u0629. \u0623\u0631\u0633\u0644 \u0627\u0644\u0645\u0644\u0641 \u0623\u0648 \u0627\u0644\u0631\u0645\u0632 \u0625\u0644\u0649 \u0645\u0639\u0644\u0651\u0645\u0643.",
      download: "\u062A\u0646\u0632\u064A\u0644 \u0645\u0644\u0641 \u0627\u0644\u0646\u062A\u064A\u062C\u0629",
      copyCode: "\u0646\u0633\u062E \u0627\u0644\u0631\u0645\u0632",
      copied: "\u062A\u0645 \u0627\u0644\u0646\u0633\u062E.",
      copyFail: "\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0646\u0633\u062E \u2013 \u062D\u062F\u0651\u062F \u0627\u0644\u0631\u0645\u0632 \u0648\u0627\u0646\u0633\u062E\u0647 \u064A\u062F\u0648\u064A\u064B\u0627.",
      codeLbl: "\u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0643\u0631\u0645\u0632 \u0646\u0635\u064A",
      checksumHint: "\u062A\u062D\u062A\u0648\u064A \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0639\u0644\u0649 \u0645\u062C\u0645\u0648\u0639 \u0627\u062E\u062A\u0628\u0627\u0631\u064A (Checksum). \u064A\u0643\u0634\u0641 \u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u063A\u064A\u0631 \u0627\u0644\u0645\u0642\u0635\u0648\u062F\u0629 \u0641\u0642\u0637 \u2013 \u0648\u0644\u064A\u0633 \u062D\u0645\u0627\u064A\u0629 \u0645\u0646 \u0627\u0644\u063A\u0634.",
      violNoted: "\u0633\u064F\u062C\u0651\u0644\u062A \u0645\u062E\u0627\u0644\u0641\u0629: {list}",
      violCount: "\u0627\u0644\u0645\u062E\u0627\u0644\u0641\u0627\u062A \u062D\u062A\u0649 \u0627\u0644\u0622\u0646: {n}",
      loadFail: "\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0633\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u064A \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0647\u0645\u0629. \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0627\u062A\u0635\u0627\u0644\u0643 \u0628\u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A.",
      retry: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",
      v_noSl: "\u0628\u062F\u0648\u0646 \u0648\u0642\u0641 \u062E\u0633\u0627\u0631\u0629",
      v_riskOver: "\u0645\u062E\u0627\u0637\u0631\u0629 \u0623\u0639\u0644\u0649 \u0645\u0646 {risk} %",
      v_levOver: "\u0631\u0627\u0641\u0639\u0629 \u0623\u0639\u0644\u0649 \u0645\u0646 {lev}\xD7",
      v_slWidened: "\u062A\u0645 \u0625\u0628\u0639\u0627\u062F \u0648\u0642\u0641 \u0627\u0644\u062E\u0633\u0627\u0631\u0629",
      v_noNote: "\u0635\u0641\u0642\u0629 \u0628\u062F\u0648\u0646 \u0645\u0644\u0627\u062D\u0638\u0629",
      quizNoData: "\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631 \u2013 \u062A\u064F\u0646\u0634\u0623 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0628\u062F\u0648\u0646\u0647."
    },
    es: {
      badLink: "Este enlace de tarea no es v\xE1lido o est\xE1 da\xF1ado. Pide a tu profesor un enlace nuevo.",
      badCode: "C\xF3digo de error",
      practiceAnyway: "Aun as\xED puedes practicar normalmente en esta p\xE1gina.",
      task: "Tarea",
      progress: "Vela {x} de {n}",
      yourName: "Tu nombre",
      namePh: "Nombre e inicial",
      localNote: "Cuenta aparte solo para esta tarea: tu cuenta de pr\xE1ctica normal no cambia. No se sube nada: t\xFA mismo env\xEDas el archivo o el c\xF3digo a tu profesor.",
      rulesTitle: "Reglas",
      rCandles: "Juega {n} velas desde {date} UTC.",
      rMarket: "Mercado: {ex} \xB7 {sym} \xB7 {tf}",
      rCap: "Capital inicial: {cap} USDT",
      rRisk: "Riesgo m\xE1x. por operaci\xF3n: {risk} % de la cuenta",
      rLev: "Apalancamiento m\xE1x.: {lev}\xD7",
      rSlReq: "Cada operaci\xF3n necesita un stop-loss (SL).",
      rSlOpt: "El stop-loss es opcional (pero recomendado).",
      rOverlayOn: "La capa de aprendizaje est\xE1 permitida.",
      rOverlayOff: "La capa de aprendizaje est\xE1 desactivada en esta tarea.",
      rNote: "Escribe una nota corta para cada operaci\xF3n (diario abajo).",
      rDue: "Entrega hasta: {date}",
      rViol: "Las faltas a las reglas se anotan autom\xE1ticamente y tu profesor las ve.",
      handIn: "Entregar",
      confirmHandIn: "\xBFEntregar ahora? Una posici\xF3n abierta se cierra al \xFAltimo precio. Despu\xE9s ya no puedes operar en esta tarea.",
      ended: "La tarea ha terminado.",
      endedAuto: "Se jugaron todas las velas: la tarea ha terminado.",
      quizTitle: "Quiz corto: cap\xEDtulo {ch}",
      createResult: "Crear resultado",
      needName: "Primero escribe tu nombre.",
      resultReady: "Tu resultado est\xE1 listo. Env\xEDa el archivo o el c\xF3digo a tu profesor.",
      download: "Descargar archivo de resultado",
      copyCode: "Copiar c\xF3digo",
      copied: "Copiado.",
      copyFail: "No se pudo copiar: selecciona el c\xF3digo y c\xF3pialo t\xFA.",
      codeLbl: "Resultado como c\xF3digo de texto",
      checksumHint: "El resultado incluye una suma de control. Solo muestra cambios accidentales: no protege contra trampas.",
      violNoted: "Falta anotada: {list}",
      violCount: "Faltas hasta ahora: {n}",
      loadFail: "No se pudieron cargar los datos del gr\xE1fico de esta tarea. Revisa tu conexi\xF3n a internet.",
      retry: "Reintentar",
      v_noSl: "sin stop-loss",
      v_riskOver: "riesgo por encima del {risk} %",
      v_levOver: "apalancamiento por encima de {lev}\xD7",
      v_slWidened: "stop-loss alejado",
      v_noNote: "operaci\xF3n sin nota",
      quizNoData: "No se pudo cargar el quiz: el resultado se crea sin \xE9l."
    },
    ru: {
      badLink: "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u043D\u0435\u0432\u0435\u0440\u043D\u0430 \u0438\u043B\u0438 \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0435\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0441\u0438\u0442\u0435 \u0443 \u043F\u0440\u0435\u043F\u043E\u0434\u0430\u0432\u0430\u0442\u0435\u043B\u044F \u043D\u043E\u0432\u0443\u044E \u0441\u0441\u044B\u043B\u043A\u0443.",
      badCode: "\u041A\u043E\u0434 \u043E\u0448\u0438\u0431\u043A\u0438",
      practiceAnyway: "\u041D\u0430 \u044D\u0442\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u0432\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u043C\u043E\u0436\u043D\u043E \u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u043A\u0430\u043A \u043E\u0431\u044B\u0447\u043D\u043E.",
      task: "\u0417\u0430\u0434\u0430\u043D\u0438\u0435",
      progress: "\u0421\u0432\u0435\u0447\u0430 {x} \u0438\u0437 {n}",
      yourName: "\u0412\u0430\u0448\u0435 \u0438\u043C\u044F",
      namePh: "\u0418\u043C\u044F \u0438 \u043F\u0435\u0440\u0432\u0430\u044F \u0431\u0443\u043A\u0432\u0430 \u0444\u0430\u043C\u0438\u043B\u0438\u0438",
      localNote: "\u041E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0441\u0447\u0451\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u2013 \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0443\u0447\u0435\u0431\u043D\u044B\u0439 \u0441\u0447\u0451\u0442 \u043D\u0435 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F. \u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F: \u0444\u0430\u0439\u043B \u0438\u043B\u0438 \u043A\u043E\u0434 \u0432\u044B \u0441\u0430\u043C\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0435 \u043F\u0440\u0435\u043F\u043E\u0434\u0430\u0432\u0430\u0442\u0435\u043B\u044E.",
      rulesTitle: "\u041F\u0440\u0430\u0432\u0438\u043B\u0430",
      rCandles: "\u041F\u0440\u043E\u0439\u0434\u0438\u0442\u0435 {n} \u0441\u0432\u0435\u0447\u0435\u0439 \u043D\u0430\u0447\u0438\u043D\u0430\u044F \u0441 {date} UTC.",
      rMarket: "\u0420\u044B\u043D\u043E\u043A: {ex} \xB7 {sym} \xB7 {tf}",
      rCap: "\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043B: {cap} USDT",
      rRisk: "\u041C\u0430\u043A\u0441. \u0440\u0438\u0441\u043A \u043D\u0430 \u0441\u0434\u0435\u043B\u043A\u0443: {risk} % \u0441\u0447\u0451\u0442\u0430",
      rLev: "\u041C\u0430\u043A\u0441. \u043F\u043B\u0435\u0447\u043E: {lev}\xD7",
      rSlReq: "\u041A\u0430\u0436\u0434\u043E\u0439 \u0441\u0434\u0435\u043B\u043A\u0435 \u043D\u0443\u0436\u0435\u043D \u0441\u0442\u043E\u043F-\u043B\u043E\u0441\u0441 (SL).",
      rSlOpt: "\u0421\u0442\u043E\u043F-\u043B\u043E\u0441\u0441 \u043F\u043E \u0436\u0435\u043B\u0430\u043D\u0438\u044E (\u043D\u043E \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u0435\u0442\u0441\u044F).",
      rOverlayOn: "\u0423\u0447\u0435\u0431\u043D\u044B\u0439 \u0441\u043B\u043E\u0439 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D.",
      rOverlayOff: "\u0423\u0447\u0435\u0431\u043D\u044B\u0439 \u0441\u043B\u043E\u0439 \u0432 \u044D\u0442\u043E\u043C \u0437\u0430\u0434\u0430\u043D\u0438\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D.",
      rNote: "\u041F\u0438\u0448\u0438\u0442\u0435 \u043A\u043E\u0440\u043E\u0442\u043A\u0443\u044E \u0437\u0430\u043C\u0435\u0442\u043A\u0443 \u043A \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u0434\u0435\u043B\u043A\u0435 (\u0436\u0443\u0440\u043D\u0430\u043B \u043D\u0438\u0436\u0435).",
      rDue: "\u0421\u0434\u0430\u0442\u044C \u0434\u043E: {date}",
      rViol: "\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u044F \u043F\u0440\u0430\u0432\u0438\u043B \u0437\u0430\u043F\u0438\u0441\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438, \u043F\u0440\u0435\u043F\u043E\u0434\u0430\u0432\u0430\u0442\u0435\u043B\u044C \u0438\u0445 \u0432\u0438\u0434\u0438\u0442.",
      handIn: "\u0421\u0434\u0430\u0442\u044C",
      confirmHandIn: "\u0421\u0434\u0430\u0442\u044C \u0441\u0435\u0439\u0447\u0430\u0441? \u041E\u0442\u043A\u0440\u044B\u0442\u0430\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F \u0437\u0430\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0446\u0435\u043D\u0435. \u041F\u043E\u0441\u043B\u0435 \u044D\u0442\u043E\u0433\u043E \u0442\u043E\u0440\u0433\u043E\u0432\u0430\u0442\u044C \u0432 \u0437\u0430\u0434\u0430\u043D\u0438\u0438 \u043D\u0435\u043B\u044C\u0437\u044F.",
      ended: "\u0417\u0430\u0434\u0430\u043D\u0438\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E.",
      endedAuto: "\u0412\u0441\u0435 \u0441\u0432\u0435\u0447\u0438 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u044B \u2013 \u0437\u0430\u0434\u0430\u043D\u0438\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E.",
      quizTitle: "\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0442\u0435\u0441\u0442: \u0433\u043B\u0430\u0432\u0430 {ch}",
      createResult: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442",
      needName: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u0438\u043C\u044F.",
      resultReady: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0433\u043E\u0442\u043E\u0432. \u041E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0444\u0430\u0439\u043B \u0438\u043B\u0438 \u043A\u043E\u0434 \u043F\u0440\u0435\u043F\u043E\u0434\u0430\u0432\u0430\u0442\u0435\u043B\u044E.",
      download: "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0444\u0430\u0439\u043B \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430",
      copyCode: "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u043E\u0434",
      copied: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E.",
      copyFail: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u2013 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u043A\u043E\u0434 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",
      codeLbl: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0432 \u0432\u0438\u0434\u0435 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u043E\u0433\u043E \u043A\u043E\u0434\u0430",
      checksumHint: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C\u043D\u0443\u044E \u0441\u0443\u043C\u043C\u0443. \u041E\u043D\u0430 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u2013 \u044D\u0442\u043E \u043D\u0435 \u0437\u0430\u0449\u0438\u0442\u0430 \u043E\u0442 \u0441\u043F\u0438\u0441\u044B\u0432\u0430\u043D\u0438\u044F.",
      violNoted: "\u0417\u0430\u043F\u0438\u0441\u0430\u043D\u043E \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435: {list}",
      violCount: "\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439 \u043F\u043E\u043A\u0430: {n}",
      loadFail: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u0433\u0440\u0430\u0444\u0438\u043A\u0430 \u0434\u043B\u044F \u0437\u0430\u0434\u0430\u043D\u0438\u044F. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442-\u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435.",
      retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
      v_noSl: "\u0431\u0435\u0437 \u0441\u0442\u043E\u043F-\u043B\u043E\u0441\u0441\u0430",
      v_riskOver: "\u0440\u0438\u0441\u043A \u0432\u044B\u0448\u0435 {risk} %",
      v_levOver: "\u043F\u043B\u0435\u0447\u043E \u0432\u044B\u0448\u0435 {lev}\xD7",
      v_slWidened: "\u0441\u0442\u043E\u043F-\u043B\u043E\u0441\u0441 \u043E\u0442\u043E\u0434\u0432\u0438\u043D\u0443\u0442 \u0434\u0430\u043B\u044C\u0448\u0435",
      v_noNote: "\u0441\u0434\u0435\u043B\u043A\u0430 \u0431\u0435\u0437 \u0437\u0430\u043C\u0435\u0442\u043A\u0438",
      quizNoData: "\u0422\u0435\u0441\u0442 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F \u2013 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0441\u043E\u0437\u0434\u0430\u0451\u0442\u0441\u044F \u0431\u0435\u0437 \u043D\u0435\u0433\u043E."
    },
    pt: {
      badLink: "Este link de tarefa \xE9 inv\xE1lido ou est\xE1 danificado. Pe\xE7a um link novo ao seu professor.",
      badCode: "C\xF3digo de erro",
      practiceAnyway: "Mesmo assim, voc\xEA pode praticar normalmente nesta p\xE1gina.",
      task: "Tarefa",
      progress: "Candle {x} de {n}",
      yourName: "Seu nome",
      namePh: "Nome e inicial",
      localNote: "Conta separada s\xF3 para esta tarefa \u2013 sua conta de pr\xE1tica normal n\xE3o muda. Nada \xE9 enviado: voc\xEA mesmo manda o arquivo ou o c\xF3digo ao professor.",
      rulesTitle: "Regras",
      rCandles: "Jogue {n} candles a partir de {date} UTC.",
      rMarket: "Mercado: {ex} \xB7 {sym} \xB7 {tf}",
      rCap: "Capital inicial: {cap} USDT",
      rRisk: "Risco m\xE1x. por trade: {risk} % da conta",
      rLev: "Alavancagem m\xE1x.: {lev}\xD7",
      rSlReq: "Todo trade precisa de stop-loss (SL).",
      rSlOpt: "O stop-loss \xE9 opcional (mas recomendado).",
      rOverlayOn: "A camada de aprendizado \xE9 permitida.",
      rOverlayOff: "A camada de aprendizado est\xE1 desligada nesta tarefa.",
      rNote: "Escreva uma nota curta para cada trade (di\xE1rio abaixo).",
      rDue: "Entregar at\xE9: {date}",
      rViol: "Quebras de regra s\xE3o anotadas automaticamente e o professor as v\xEA.",
      handIn: "Entregar",
      confirmHandIn: "Entregar agora? Uma posi\xE7\xE3o aberta \xE9 fechada no \xFAltimo pre\xE7o. Depois voc\xEA n\xE3o pode mais operar nesta tarefa.",
      ended: "A tarefa terminou.",
      endedAuto: "Todos os candles foram jogados \u2013 a tarefa terminou.",
      quizTitle: "Quiz curto: cap\xEDtulo {ch}",
      createResult: "Criar resultado",
      needName: "Digite seu nome primeiro.",
      resultReady: "Seu resultado est\xE1 pronto. Envie o arquivo ou o c\xF3digo ao professor.",
      download: "Baixar arquivo de resultado",
      copyCode: "Copiar c\xF3digo",
      copied: "Copiado.",
      copyFail: "N\xE3o foi poss\xEDvel copiar \u2013 selecione o c\xF3digo e copie manualmente.",
      codeLbl: "Resultado como c\xF3digo de texto",
      checksumHint: "O resultado cont\xE9m uma soma de verifica\xE7\xE3o. Ela s\xF3 mostra mudan\xE7as acidentais \u2013 n\xE3o \xE9 prote\xE7\xE3o contra cola.",
      violNoted: "Quebra de regra anotada: {list}",
      violCount: "Quebras de regra at\xE9 agora: {n}",
      loadFail: "N\xE3o foi poss\xEDvel carregar os dados do gr\xE1fico desta tarefa. Verifique sua conex\xE3o com a internet.",
      retry: "Tentar de novo",
      v_noSl: "sem stop-loss",
      v_riskOver: "risco acima de {risk} %",
      v_levOver: "alavancagem acima de {lev}\xD7",
      v_slWidened: "stop-loss afastado",
      v_noNote: "trade sem nota",
      quizNoData: "N\xE3o foi poss\xEDvel carregar o quiz \u2013 o resultado \xE9 criado sem ele."
    }
  };
  var L = TT[lang] ? lang : "en";
  function tt(k, vars) {
    var s = TT[L][k] !== void 0 ? TT[L][k] : TT.en[k] !== void 0 ? TT.en[k] : k;
    if (vars) Object.keys(vars).forEach(function(v) {
      s = s.split("{" + v + "}").join(vars[v]);
    });
    return s;
  }
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function(k) {
      if (k === "class") e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    if (text !== void 0 && text !== null) e.textContent = String(text);
    return e;
  }
  var mainEl = document.querySelector("main");
  var anchor = mainEl.querySelector(".notice");
  function insertTop(node) {
    anchor.parentNode.insertBefore(node, anchor.nextSibling);
  }
  var LT = window.LotwiseTask;
  var replayExs = Paper.EXCHANGE_ORDER.filter(function(id2) {
    var c = Paper.EXCHANGES[id2].capabilities;
    return c && c.replay;
  });
  var code = "";
  try {
    code = decodeURIComponent(qm[1]);
  } catch (e) {
    code = "";
  }
  var dec = LT ? LT.decodeTask(code, { exchanges: replayExs, markets: Paper.symbolsForExchange }) : { ok: false, error: "FORMAT" };
  if (!dec.ok) {
    var box = el("div", { class: "task-error", role: "alert", id: "taskError" });
    box.appendChild(el("strong", null, tt("badLink")));
    box.appendChild(el("p", null, tt("badCode") + ": " + dec.error + ". " + tt("practiceAnyway")));
    insertTop(box);
    setMode(location.hash === "#replay" ? "replay" : "live");
    return;
  }
  var task = dec.task, id = dec.id, KEY = "lw_task_" + id;
  if (task.draw && LT.unpackDrawings && window.LotwiseChartTools && LotwiseChartTools.setTaskDrawings) {
    try {
      LotwiseChartTools.setTaskDrawings(LT.unpackDrawings(task.draw));
    } catch (e) {
    }
  }
  var st = store.get(KEY);
  if (!st || st.id !== id || !Paper.validAccount(st.account)) {
    st = { v: 1, id, name: "", account: Paper.newAccount(String(task.cap)), violations: [], steps: 0, ended: false, quiz: null, result: null };
    try {
      st.name = localStorage.getItem("lw_task_name") || "";
    } catch (e) {
    }
  } else st.account = Paper.sanitizeAccount(st.account);
  document.documentElement.classList.add("task-mode");
  document.documentElement.style.setProperty("--task", LT.COLORS[task.color]);
  acc.replay = st.account;
  save = function() {
    store.set("lw_acc_live", acc.live);
    st.account = acc.replay;
    store.set(KEY, st);
  };
  var exName = Paper.EXCHANGES[task.ex].name;
  var banner = el("section", { class: "task-banner", id: "taskBanner", "aria-labelledby": "taskTitle" });
  if (task.school) banner.appendChild(el("div", { class: "task-school" }, task.school));
  banner.appendChild(el("h2", { id: "taskTitle" }, tt("task") + ": " + task.title));
  if (task.instr) banner.appendChild(el("p", { class: "task-instr" }, task.instr));
  var prog = el("div", { class: "task-progress" });
  var progText = el("strong", { id: "taskProgress", "aria-live": "polite" });
  var progBar = el("div", { class: "task-bar", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(task.n) });
  var progFill = el("span");
  progBar.appendChild(progFill);
  prog.appendChild(progText);
  prog.appendChild(progBar);
  banner.appendChild(prog);
  var det = el("details", { class: "task-rules" });
  det.open = true;
  det.appendChild(el("summary", null, tt("rulesTitle")));
  var ul = el("ul");
  var startTxt = new Date(task.start).toISOString().slice(0, 16).replace("T", " ");
  [
    tt("rCandles", { n: task.n, date: startTxt }),
    tt("rMarket", { ex: exName, sym: task.sym, tf: task.tf }),
    tt("rCap", { cap: fmt(task.cap, 0) }),
    tt("rRisk", { risk: fmt(task.risk, 1) }),
    tt("rLev", { lev: task.lev }),
    task.slReq ? tt("rSlReq") : tt("rSlOpt"),
    task.overlay ? tt("rOverlayOn") : tt("rOverlayOff"),
    tt("rNote"),
    task.due ? tt("rDue", { date: task.due }) : null,
    tt("rViol")
  ].filter(Boolean).forEach(function(r) {
    ul.appendChild(el("li", null, r));
  });
  det.appendChild(ul);
  banner.appendChild(det);
  var nameLab = el("label", { class: "f task-name" });
  nameLab.appendChild(el("span", null, tt("yourName")));
  var nameInp = el("input", { id: "taskName", maxlength: "40", autocomplete: "name", placeholder: tt("namePh") });
  nameInp.value = st.name || "";
  nameInp.addEventListener("input", function() {
    st.name = nameInp.value.slice(0, 40);
    save();
    try {
      localStorage.setItem("lw_task_name", st.name);
    } catch (e) {
    }
  });
  nameLab.appendChild(nameInp);
  banner.appendChild(nameLab);
  var violLine = el("p", { class: "task-viol", id: "taskViol" });
  banner.appendChild(violLine);
  var tools = el("div", { class: "tools" });
  var handInBtn = el("button", { class: "btn primary", type: "button", id: "taskHandIn" }, tt("handIn"));
  tools.appendChild(handInBtn);
  banner.appendChild(tools);
  var endBox = el("div", { id: "taskEnd", class: "task-end" });
  endBox.hidden = true;
  banner.appendChild(endBox);
  banner.appendChild(el("p", { class: "task-local" }, tt("localNote")));
  insertTop(banner);
  var css = el("style");
  css.textContent = ".task-banner{border:1px solid var(--task);border-inline-start:6px solid var(--task);background:var(--panel);border-radius:14px;padding:16px;margin:0 0 16px}.task-banner h2{margin:2px 0 6px;font-size:20px}.task-school{color:var(--task);font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.04em}.task-instr{white-space:pre-wrap;margin:0 0 10px;overflow-wrap:anywhere}.task-progress{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:6px 0}.task-bar{flex:1 1 160px;height:8px;background:var(--panel2,#1B2420);border-radius:99px;overflow:hidden}.task-bar span{display:block;height:100%;background:var(--task);width:0}.task-rules summary{cursor:pointer;font-weight:600;min-height:32px}.task-rules ul{margin:6px 0 8px;padding-inline-start:20px;color:var(--muted)}.task-name{max-width:320px;margin:8px 0}.task-viol{color:#FCD34D;margin:6px 0;font-size:14px}.task-viol:empty{display:none}.task-local{color:var(--muted);font-size:13px;margin:10px 0 0}.task-end{margin-top:12px;border-top:1px solid var(--line);padding-top:12px}.task-end textarea{width:100%;min-height:90px;font:12px/1.4 ui-monospace,Menlo,Consolas,monospace;word-break:break-all;direction:ltr}.task-q{margin:10px 0}.task-q p{margin:0 0 6px;font-weight:600}.task-q label{display:flex;gap:8px;align-items:flex-start;min-height:36px;padding:4px 0}.task-error{background:rgba(244,63,94,.12);border:1px solid rgba(244,63,94,.5);border-radius:12px;padding:12px 14px;margin:0 0 16px}.task-error p{margin:6px 0 0}html.task-mode .modes,html.task-mode #rback,html.task-mode #rstart,html.task-mode label:has(#rstart),html.task-mode #rload,html.task-mode #aimport,html.task-mode #aexport,html.task-mode #areset,html.task-mode #accCard details{display:none!important}html.task-mode.no-overlay .learn-toggles,html.task-mode.no-overlay .learn-note{display:none!important}";
  document.head.appendChild(css);
  function lock() {
    ["#ex", "#sym", "#tf"].forEach(function(s) {
      $(s).disabled = true;
    });
    if ($("#ex").value !== task.ex) {
      $("#ex").value = task.ex;
      fillSymbols(task.sym);
    }
    if ($("#sym").value !== task.sym) $("#sym").value = task.sym;
    $("#tf").value = task.tf;
    var lb = $("#rstart");
    if (lb && lb.parentNode) lb.parentNode.hidden = true;
    ["#rload", "#rback"].forEach(function(s) {
      var b = $(s);
      if (b) b.hidden = true;
    });
    if ($("#olev") && Number($("#olev").value) > task.lev) $("#olev").value = String(Math.min(task.lev, 5));
    var ended = st.ended;
    ["#oplace", "#rstep", "#rplay", "#osize"].forEach(function(s) {
      var b = $(s);
      if (b) b.disabled = ended || !replay;
    });
  }
  var origRenderAccount = renderAccount;
  renderAccount = function() {
    origRenderAccount();
    lock();
  };
  var origReplayInfo = renderReplayInfo;
  renderReplayInfo = function() {
    origReplayInfo();
    lock();
    updateProgress();
  };
  replayBack = function() {
  };
  if (!task.overlay) {
    document.documentElement.classList.add("no-overlay");
    chart.learnOn = chart.learnStruct = chart.learnFvg = chart.learnOb = false;
    chart._learnCache = null;
    if (chart.draw) chart.draw();
  }
  function updateProgress() {
    var x = Math.min(st.steps, task.n);
    progText.textContent = tt("progress", { x, n: task.n });
    progBar.setAttribute("aria-valuenow", String(x));
    progFill.style.width = (x / task.n * 100).toFixed(1) + "%";
    var nv = st.violations.length;
    violLine.textContent = nv ? tt("violCount", { n: nv }) : "";
  }
  function violText(list) {
    return list.map(function(k) {
      return tt("v_" + k, { risk: fmt(task.risk, 1), lev: task.lev });
    }).join(", ");
  }
  function record(list, at) {
    var tradeNo = acc.replay.trades.length + 1;
    list.forEach(function(k) {
      st.violations.push({ type: k, trade: tradeNo, at: at || lastTime || 0 });
    });
    save();
    updateProgress();
  }
  var pending = null;
  document.addEventListener("click", function(e) {
    if (!e.target.closest || !e.target.closest("#oplace")) return;
    pending = null;
    if (st.ended) {
      e.stopImmediatePropagation();
      e.preventDefault();
      return;
    }
    try {
      var o = readOrder(), a = acc.replay;
      var entry = otype === "limit" && o.price ? o.price : lastPrice;
      var eq = lastPrice ? Number(Paper.equity(a, lastPrice).toNumber()) : NaN;
      pending = {
        list: LT.checkOrder(task, { side: o.side, qty: o.qty, entry, sl: o.sl, lev: o.lev }, eq),
        pos: !!a.position,
        orders: a.orders.length,
        trades: a.trades.length
      };
    } catch (err) {
      pending = null;
    }
  }, true);
  document.addEventListener("click", function(e) {
    if (!pending || !e.target.closest || !e.target.closest("#oplace")) return;
    var p = pending, a = acc.replay;
    pending = null;
    var placed = !p.pos && !!a.position || a.orders.length > p.orders || a.trades.length > p.trades;
    if (placed && p.list.length) {
      record(p.list);
      $("#omsg").insertAdjacentHTML("beforeend", '<div class="msg err">' + esc(tt("violNoted", { list: violText(p.list) })) + "</div>");
    }
  });
  var origSetStops = Paper.setStops;
  Paper.setStops = function(a, sl, tp, price) {
    var pos = a && a.position, before = pos ? pos.sl : null, side0 = pos ? pos.side : null;
    var out = origSetStops.apply(Paper, arguments);
    if (a === acc.replay && pos && LT.stopWidened(side0, before, sl)) {
      record(["slWidened"]);
      setTimeout(function() {
        $("#omsg").insertAdjacentHTML("beforeend", '<div class="msg err">' + esc(tt("violNoted", { list: violText(["slWidened"]) })) + "</div>");
      }, 0);
    }
    return out;
  };
  var origStep = replayStep;
  replayStep = function() {
    if (st.ended) {
      stopPlay();
      return false;
    }
    if (st.steps >= task.n) {
      stopPlay();
      endTask(true);
      return false;
    }
    var ok = origStep();
    if (ok) {
      st.steps++;
      save();
      updateProgress();
      if (st.steps >= task.n) {
        stopPlay();
        endTask(true);
      }
    }
    return ok;
  };
  function closeAll() {
    var a = acc.replay;
    if (a.position && lastPrice) Paper.closePosition(a, lastPrice, lastTime || Date.now(), "END");
    a.orders.slice().forEach(function(o) {
      Paper.cancelOrder(a, o.id);
    });
  }
  function endTask(auto) {
    if (st.ended) {
      showEnd();
      return;
    }
    if (!auto && !confirm(tt("confirmHandIn"))) return;
    stopPlay();
    closeAll();
    st.ended = true;
    save();
    renderAll();
    showEnd(auto ? tt("endedAuto") : tt("ended"));
  }
  handInBtn.addEventListener("click", function() {
    endTask(false);
  });
  function loadCourse() {
    return new Promise(function(resolve) {
      if (window.LotwiseLearnCourse) return resolve(window.LotwiseLearnCourse);
      var s = document.createElement("script");
      s.src = "/staging/learn/course-data.js";
      s.onload = function() {
        resolve(window.LotwiseLearnCourse || null);
      };
      s.onerror = function() {
        resolve(null);
      };
      document.head.appendChild(s);
    });
  }
  function showEnd(headline) {
    handInBtn.hidden = true;
    endBox.hidden = false;
    endBox.textContent = "";
    endBox.appendChild(el("p", { role: "status", style: "font-weight:700" }, headline || tt("ended")));
    if (st.result) {
      showResult();
      return;
    }
    var qWrap = el("div", { id: "taskQuiz" });
    endBox.appendChild(qWrap);
    var make = el("button", { class: "btn primary", type: "button", id: "taskCreate" }, tt("createResult"));
    var msg = el("p", { class: "task-viol", role: "alert" });
    var quizItems = null;
    var chId = LT.courseChapter ? LT.courseChapter(task) : task.chapter;
    if (chId) {
      qWrap.appendChild(el("p", { class: "task-local" }, "\u2026"));
      loadCourse().then(function(C) {
        qWrap.textContent = "";
        var ch = C && C.chapters && C.chapters[chId];
        if (!ch || !ch.quiz || !ch.quiz.length) {
          qWrap.appendChild(el("p", { class: "task-local" }, tt("quizNoData")));
          return;
        }
        quizItems = ch.quiz;
        qWrap.appendChild(el("h3", null, tt("quizTitle", { ch: chId + " " + (ch.title[L] || ch.title.en) })));
        ch.quiz.forEach(function(q, qi) {
          var fs = el("fieldset", { class: "task-q" });
          fs.style.border = "0";
          fs.style.padding = "0";
          fs.appendChild(el("legend", null, qi + 1 + ". " + (q.q[L] || q.q.en)));
          q.a.forEach(function(ans, ai) {
            var lab = el("label");
            var r = el("input", { type: "radio", name: "tq" + qi, value: String(ai) });
            lab.appendChild(r);
            lab.appendChild(el("span", null, ans[L] || ans.en));
            fs.appendChild(lab);
          });
          qWrap.appendChild(fs);
        });
      });
    }
    make.addEventListener("click", function() {
      if (!nameInp.value.trim()) {
        msg.textContent = tt("needName");
        nameInp.focus();
        return;
      }
      if (quizItems) {
        var correct = 0;
        quizItems.forEach(function(q, qi) {
          var c = document.querySelector("input[name=tq" + qi + "]:checked");
          if (c && Number(c.value) === q.c) correct++;
        });
        st.quiz = { correct, total: quizItems.length };
      }
      st.name = nameInp.value.trim().slice(0, 40);
      var a = acc.replay;
      st.result = LT.buildResult({
        taskId: id,
        taskTitle: task.title,
        name: st.name,
        startCap: Number(task.cap),
        task,
        trades: a.trades.map(function(tr) {
          return {
            side: tr.side,
            entry: tr.entry,
            exit: tr.exit,
            sl: tr.sl,
            tp: tr.tp,
            qty: tr.qty,
            lev: tr.lev,
            net: tr.net,
            r: tr.r,
            note: tr.note || "",
            openTime: tr.openTime,
            closeTime: tr.closeTime,
            reason: tr.reason
          };
        }),
        violations: st.violations,
        quiz: st.quiz,
        seen: Math.min(st.steps, task.n),
        total: task.n
      });
      save();
      downloadResult();
      showResult();
    });
    endBox.appendChild(make);
    endBox.appendChild(msg);
  }
  function downloadResult() {
    var blob = new Blob([JSON.stringify(st.result, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob), aEl = el("a", { href: url, download: LT.resultFileName(st.result) });
    document.body.appendChild(aEl);
    aEl.click();
    aEl.remove();
    setTimeout(function() {
      URL.revokeObjectURL(url);
    }, 2e3);
  }
  function showResult() {
    endBox.textContent = "";
    endBox.appendChild(el("p", { role: "status" }, tt("resultReady")));
    var row = el("div", { class: "tools" });
    var dl = el("button", { class: "btn primary", type: "button", id: "taskDownload" }, tt("download"));
    dl.addEventListener("click", downloadResult);
    row.appendChild(dl);
    var cp = el("button", { class: "btn", type: "button", id: "taskCopy" }, tt("copyCode"));
    row.appendChild(cp);
    var cmsg = el("span", { class: "task-local", role: "status" });
    row.appendChild(cmsg);
    endBox.appendChild(row);
    var lab = el("label", { class: "f" });
    lab.appendChild(el("span", null, tt("codeLbl")));
    var ta = el("textarea", { id: "taskCode", readonly: "" });
    ta.value = LT.resultCode(st.result);
    lab.appendChild(ta);
    endBox.appendChild(lab);
    endBox.appendChild(el("p", { class: "task-local" }, tt("checksumHint")));
    cp.addEventListener("click", function() {
      function fb() {
        ta.focus();
        ta.select();
        try {
          cmsg.textContent = document.execCommand("copy") ? tt("copied") : tt("copyFail");
        } catch (e) {
          cmsg.textContent = tt("copyFail");
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(function() {
        cmsg.textContent = tt("copied");
      }, fb);
      else fb();
    });
  }
  async function loadTask() {
    setStatus(t("stLoading"));
    var ms = Paper.TF_MS[task.tf], token = ++loadToken;
    var old = $("#taskRetry");
    if (old) old.remove();
    try {
      var okLoad = await finishReplayLoad(token, task.start, ms);
      if (!okLoad) return;
    } catch (e) {
      setStatus(tt("loadFail"), true);
      var rb = el("button", { class: "btn", type: "button", id: "taskRetry" }, tt("retry"));
      rb.addEventListener("click", loadTask);
      $("#status").after(rb);
      return;
    }
    var startIdx = replay.i, guard = 0;
    while (replay._all.length - 1 < startIdx + Math.min(st.steps, task.n) && guard++ < 5) {
      var before = replay._all.length;
      await topUpReplay();
      if (replay._all.length === before) break;
    }
    replay.i = Math.min(startIdx + Math.min(st.steps, task.n), replay._all.length - 1);
    showReplay();
    renderAll();
    updateProgress();
    if (st.ended) showEnd();
  }
  $("#ex").value = task.ex;
  fillSymbols(task.sym);
  $("#sym").value = task.sym;
  $("#tf").value = task.tf;
  updateReplayAvailability();
  setMode("replay");
  updateProgress();
  lock();
  loadTask();
})();
