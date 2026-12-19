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
      localNote: "Separate account just for this task – your normal practice account stays unchanged. Nothing is uploaded: you send the file or code to your teacher yourself.",
      rulesTitle: "Rules",
      rCandles: "Play {n} candles from {date} UTC.",
      rMarket: "Market: {ex} · {sym} · {tf}",
      rCap: "Starting capital: {cap} USDT",
      rRisk: "Max. risk per trade: {risk} % of the account",
      rLev: "Max. leverage: {lev}×",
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
      endedAuto: "All candles are played – the task is finished.",
      quizTitle: "Short quiz: chapter {ch}",
      createResult: "Create result",
      needName: "Please enter your name first.",
      resultReady: "Your result is ready. Send the file or the code to your teacher.",
      download: "Download result file",
      copyCode: "Copy code",
      copied: "Copied.",
      copyFail: "Could not copy – select the code and copy it by hand.",
      codeLbl: "Result as text code",
      checksumHint: "The result contains a checksum. It only shows accidental changes – it is not protection against cheating.",
      violNoted: "Rule break noted: {list}",
      violCount: "Rule breaks so far: {n}",
      loadFail: "The chart data for this task could not be loaded. Check your internet connection.",
      retry: "Try again",
      v_noSl: "no stop-loss",
      v_riskOver: "risk above {risk} %",
      v_levOver: "leverage above {lev}×",
      v_slWidened: "stop-loss moved further away",
      v_noNote: "trade without a note",
      quizNoData: "The quiz could not be loaded – the result is created without it."
    },
    de: {
      badLink: "Dieser Aufgaben-Link ist ungültig oder beschädigt. Bitte frag deinen Lehrer nach einem neuen Link.",
      badCode: "Fehlercode",
      practiceAnyway: "Du kannst auf dieser Seite trotzdem normal üben.",
      task: "Aufgabe",
      progress: "Kerze {x} von {n}",
      yourName: "Dein Name",
      namePh: "Vorname und Initial",
      localNote: "Eigenes Konto nur für diese Aufgabe – dein normales Übungskonto bleibt unverändert. Es wird nichts hochgeladen: Du schickst die Datei oder den Code selbst an deinen Lehrer.",
      rulesTitle: "Regeln",
      rCandles: "Spiele {n} Kerzen ab {date} UTC.",
      rMarket: "Markt: {ex} · {sym} · {tf}",
      rCap: "Startkapital: {cap} USDT",
      rRisk: "Max. Risiko pro Trade: {risk} % vom Konto",
      rLev: "Max. Hebel: {lev}×",
      rSlReq: "Jeder Trade braucht einen Stop-Loss (SL).",
      rSlOpt: "Ein Stop-Loss ist freiwillig (aber empfohlen).",
      rOverlayOn: "Das Lern-Overlay ist erlaubt.",
      rOverlayOff: "Das Lern-Overlay ist für diese Aufgabe ausgeschaltet.",
      rNote: "Schreibe zu jedem Trade eine kurze Notiz (Journal unten).",
      rDue: "Abgabe bis: {date}",
      rViol: "Regelverstöße werden automatisch notiert und dein Lehrer sieht sie.",
      handIn: "Abgeben",
      confirmHandIn: "Jetzt abgeben? Eine offene Position wird zum letzten Kurs geschlossen. Danach kannst du in dieser Aufgabe nicht mehr handeln.",
      ended: "Die Aufgabe ist beendet.",
      endedAuto: "Alle Kerzen sind gespielt – die Aufgabe ist beendet.",
      quizTitle: "Kurzes Quiz: Kapitel {ch}",
      createResult: "Ergebnis erstellen",
      needName: "Bitte gib zuerst deinen Namen ein.",
      resultReady: "Dein Ergebnis ist fertig. Schicke die Datei oder den Code an deinen Lehrer.",
      download: "Ergebnis-Datei herunterladen",
      copyCode: "Code kopieren",
      copied: "Kopiert.",
      copyFail: "Kopieren nicht möglich – markiere den Code und kopiere ihn selbst.",
      codeLbl: "Ergebnis als Text-Code",
      checksumHint: "Das Ergebnis enthält eine Prüfsumme. Sie zeigt nur versehentliche Änderungen – sie ist kein Schutz gegen Betrug.",
      violNoted: "Regelverstoß notiert: {list}",
      violCount: "Regelverstöße bisher: {n}",
      loadFail: "Die Chartdaten für diese Aufgabe konnten nicht geladen werden. Prüfe deine Internetverbindung.",
      retry: "Erneut versuchen",
      v_noSl: "kein Stop-Loss",
      v_riskOver: "Risiko über {risk} %",
      v_levOver: "Hebel über {lev}×",
      v_slWidened: "Stop-Loss weiter weg gesetzt",
      v_noNote: "Trade ohne Notiz",
      quizNoData: "Das Quiz konnte nicht geladen werden – das Ergebnis wird ohne Quiz erstellt."
    },
    tr: {
      badLink: "Bu görev bağlantısı geçersiz veya bozuk. Lütfen eğitmeninizden yeni bir bağlantı isteyin.",
      badCode: "Hata kodu",
      practiceAnyway: "Bu sayfada yine de normal şekilde pratik yapabilirsiniz.",
      task: "Görev",
      progress: "Mum {x} / {n}",
      yourName: "Adınız",
      namePh: "Ad ve soyadın baş harfi",
      localNote: "Yalnızca bu görev için ayrı hesap – normal pratik hesabınız değişmez. Hiçbir şey yüklenmez: dosyayı veya kodu eğitmeninize kendiniz gönderirsiniz.",
      rulesTitle: "Kurallar",
      rCandles: "{date} UTC'den itibaren {n} mum oynayın.",
      rMarket: "Piyasa: {ex} · {sym} · {tf}",
      rCap: "Başlangıç sermayesi: {cap} USDT",
      rRisk: "İşlem başına maks. risk: hesabın %{risk}'i",
      rLev: "Maks. kaldıraç: {lev}×",
      rSlReq: "Her işlemde stop-loss (SL) zorunludur.",
      rSlOpt: "Stop-loss isteğe bağlıdır (ama önerilir).",
      rOverlayOn: "Öğrenme katmanına izin verilir.",
      rOverlayOff: "Bu görevde öğrenme katmanı kapalıdır.",
      rNote: "Her işlem için kısa bir not yazın (aşağıdaki günlük).",
      rDue: "Son teslim: {date}",
      rViol: "Kural ihlalleri otomatik kaydedilir ve eğitmeniniz görür.",
      handIn: "Teslim et",
      confirmHandIn: "Şimdi teslim edilsin mi? Açık pozisyon son fiyattan kapatılır. Sonrasında bu görevde işlem yapamazsınız.",
      ended: "Görev bitti.",
      endedAuto: "Tüm mumlar oynandı – görev bitti.",
      quizTitle: "Kısa quiz: bölüm {ch}",
      createResult: "Sonucu oluştur",
      needName: "Lütfen önce adınızı girin.",
      resultReady: "Sonucunuz hazır. Dosyayı veya kodu eğitmeninize gönderin.",
      download: "Sonuç dosyasını indir",
      copyCode: "Kodu kopyala",
      copied: "Kopyalandı.",
      copyFail: "Kopyalanamadı – kodu seçip kendiniz kopyalayın.",
      codeLbl: "Metin kodu olarak sonuç",
      checksumHint: "Sonuç bir sağlama toplamı içerir. Yalnızca yanlışlıkla yapılan değişiklikleri gösterir – kopyaya karşı koruma değildir.",
      violNoted: "Kural ihlali kaydedildi: {list}",
      violCount: "Şimdiye kadarki ihlaller: {n}",
      loadFail: "Bu görevin grafik verileri yüklenemedi. İnternet bağlantınızı kontrol edin.",
      retry: "Tekrar dene",
      v_noSl: "stop-loss yok",
      v_riskOver: "risk %{risk} üzerinde",
      v_levOver: "kaldıraç {lev}× üzerinde",
      v_slWidened: "stop-loss daha uzağa taşındı",
      v_noNote: "notsuz işlem",
      quizNoData: "Quiz yüklenemedi – sonuç quiz olmadan oluşturulur."
    },
    ar: {
      badLink: "رابط المهمة هذا غير صالح أو تالف. اطلب من معلّمك رابطًا جديدًا.",
      badCode: "رمز الخطأ",
      practiceAnyway: "يمكنك مع ذلك التدرّب بشكل عادي في هذه الصفحة.",
      task: "المهمة",
      progress: "الشمعة {x} من {n}",
      yourName: "اسمك",
      namePh: "الاسم الأول والحرف الأول من اسم العائلة",
      localNote: "حساب منفصل لهذه المهمة فقط – حساب التدريب العادي لا يتغيّر. لا يُرفع أي شيء: أنت من يرسل الملف أو الرمز إلى معلّمك.",
      rulesTitle: "القواعد",
      rCandles: "شغّل {n} شمعة بدءًا من {date} UTC.",
      rMarket: "السوق: {ex} · {sym} · {tf}",
      rCap: "رأس المال الابتدائي: {cap} USDT",
      rRisk: "أقصى مخاطرة لكل صفقة: {risk} % من الحساب",
      rLev: "أقصى رافعة: {lev}×",
      rSlReq: "كل صفقة تحتاج إلى وقف خسارة (SL).",
      rSlOpt: "وقف الخسارة اختياري (لكنه مُستحسن).",
      rOverlayOn: "طبقة التعلّم مسموحة.",
      rOverlayOff: "طبقة التعلّم مطفأة في هذه المهمة.",
      rNote: "اكتب ملاحظة قصيرة لكل صفقة (اليومية في الأسفل).",
      rDue: "التسليم حتى: {date}",
      rViol: "تُسجَّل مخالفات القواعد تلقائيًا ويراها معلّمك.",
      handIn: "تسليم",
      confirmHandIn: "التسليم الآن؟ تُغلق الصفقة المفتوحة بآخر سعر. بعد ذلك لا يمكنك التداول في هذه المهمة.",
      ended: "انتهت المهمة.",
      endedAuto: "تم تشغيل كل الشموع – انتهت المهمة.",
      quizTitle: "اختبار قصير: الفصل {ch}",
      createResult: "إنشاء النتيجة",
      needName: "أدخل اسمك أولًا.",
      resultReady: "نتيجتك جاهزة. أرسل الملف أو الرمز إلى معلّمك.",
      download: "تنزيل ملف النتيجة",
      copyCode: "نسخ الرمز",
      copied: "تم النسخ.",
      copyFail: "تعذّر النسخ – حدّد الرمز وانسخه يدويًا.",
      codeLbl: "النتيجة كرمز نصي",
      checksumHint: "تحتوي النتيجة على مجموع اختباري (Checksum). يكشف التغييرات غير المقصودة فقط – وليس حماية من الغش.",
      violNoted: "سُجّلت مخالفة: {list}",
      violCount: "المخالفات حتى الآن: {n}",
      loadFail: "تعذّر تحميل بيانات الرسم البياني لهذه المهمة. تحقّق من اتصالك بالإنترنت.",
      retry: "إعادة المحاولة",
      v_noSl: "بدون وقف خسارة",
      v_riskOver: "مخاطرة أعلى من {risk} %",
      v_levOver: "رافعة أعلى من {lev}×",
      v_slWidened: "تم إبعاد وقف الخسارة",
      v_noNote: "صفقة بدون ملاحظة",
      quizNoData: "تعذّر تحميل الاختبار – تُنشأ النتيجة بدونه."
    },
    es: {
      badLink: "Este enlace de tarea no es válido o está dañado. Pide a tu profesor un enlace nuevo.",
      badCode: "Código de error",
      practiceAnyway: "Aun así puedes practicar normalmente en esta página.",
      task: "Tarea",
      progress: "Vela {x} de {n}",
      yourName: "Tu nombre",
      namePh: "Nombre e inicial",
      localNote: "Cuenta aparte solo para esta tarea: tu cuenta de práctica normal no cambia. No se sube nada: tú mismo envías el archivo o el código a tu profesor.",
      rulesTitle: "Reglas",
      rCandles: "Juega {n} velas desde {date} UTC.",
      rMarket: "Mercado: {ex} · {sym} · {tf}",
      rCap: "Capital inicial: {cap} USDT",
      rRisk: "Riesgo máx. por operación: {risk} % de la cuenta",
      rLev: "Apalancamiento máx.: {lev}×",
      rSlReq: "Cada operación necesita un stop-loss (SL).",
      rSlOpt: "El stop-loss es opcional (pero recomendado).",
      rOverlayOn: "La capa de aprendizaje está permitida.",
      rOverlayOff: "La capa de aprendizaje está desactivada en esta tarea.",
      rNote: "Escribe una nota corta para cada operación (diario abajo).",
      rDue: "Entrega hasta: {date}",
      rViol: "Las faltas a las reglas se anotan automáticamente y tu profesor las ve.",
      handIn: "Entregar",
      confirmHandIn: "¿Entregar ahora? Una posición abierta se cierra al último precio. Después ya no puedes operar en esta tarea.",
      ended: "La tarea ha terminado.",
      endedAuto: "Se jugaron todas las velas: la tarea ha terminado.",
      quizTitle: "Quiz corto: capítulo {ch}",
      createResult: "Crear resultado",
      needName: "Primero escribe tu nombre.",
      resultReady: "Tu resultado está listo. Envía el archivo o el código a tu profesor.",
      download: "Descargar archivo de resultado",
      copyCode: "Copiar código",
      copied: "Copiado.",
      copyFail: "No se pudo copiar: selecciona el código y cópialo tú.",
      codeLbl: "Resultado como código de texto",
      checksumHint: "El resultado incluye una suma de control. Solo muestra cambios accidentales: no protege contra trampas.",
      violNoted: "Falta anotada: {list}",
      violCount: "Faltas hasta ahora: {n}",
      loadFail: "No se pudieron cargar los datos del gráfico de esta tarea. Revisa tu conexión a internet.",
      retry: "Reintentar",
      v_noSl: "sin stop-loss",
      v_riskOver: "riesgo por encima del {risk} %",
      v_levOver: "apalancamiento por encima de {lev}×",
      v_slWidened: "stop-loss alejado",
      v_noNote: "operación sin nota",
      quizNoData: "No se pudo cargar el quiz: el resultado se crea sin él."
    },
    ru: {
      badLink: "Ссылка на задание неверна или повреждена. Попросите у преподавателя новую ссылку.",
      badCode: "Код ошибки",
      practiceAnyway: "На этой странице всё равно можно тренироваться как обычно.",
      task: "Задание",
      progress: "Свеча {x} из {n}",
      yourName: "Ваше имя",
      namePh: "Имя и первая буква фамилии",
      localNote: "Отдельный счёт только для этого задания – обычный учебный счёт не меняется. Ничего не загружается: файл или код вы сами отправляете преподавателю.",
      rulesTitle: "Правила",
      rCandles: "Пройдите {n} свечей начиная с {date} UTC.",
      rMarket: "Рынок: {ex} · {sym} · {tf}",
      rCap: "Стартовый капитал: {cap} USDT",
      rRisk: "Макс. риск на сделку: {risk} % счёта",
      rLev: "Макс. плечо: {lev}×",
      rSlReq: "Каждой сделке нужен стоп-лосс (SL).",
      rSlOpt: "Стоп-лосс по желанию (но рекомендуется).",
      rOverlayOn: "Учебный слой разрешён.",
      rOverlayOff: "Учебный слой в этом задании выключен.",
      rNote: "Пишите короткую заметку к каждой сделке (журнал ниже).",
      rDue: "Сдать до: {date}",
      rViol: "Нарушения правил записываются автоматически, преподаватель их видит.",
      handIn: "Сдать",
      confirmHandIn: "Сдать сейчас? Открытая позиция закроется по последней цене. После этого торговать в задании нельзя.",
      ended: "Задание завершено.",
      endedAuto: "Все свечи пройдены – задание завершено.",
      quizTitle: "Короткий тест: глава {ch}",
      createResult: "Создать результат",
      needName: "Сначала введите имя.",
      resultReady: "Результат готов. Отправьте файл или код преподавателю.",
      download: "Скачать файл результата",
      copyCode: "Копировать код",
      copied: "Скопировано.",
      copyFail: "Не удалось скопировать – выделите код и скопируйте вручную.",
      codeLbl: "Результат в виде текстового кода",
      checksumHint: "Результат содержит контрольную сумму. Она показывает только случайные изменения – это не защита от списывания.",
      violNoted: "Записано нарушение: {list}",
      violCount: "Нарушений пока: {n}",
      loadFail: "Не удалось загрузить данные графика для задания. Проверьте интернет-соединение.",
      retry: "Повторить",
      v_noSl: "без стоп-лосса",
      v_riskOver: "риск выше {risk} %",
      v_levOver: "плечо выше {lev}×",
      v_slWidened: "стоп-лосс отодвинут дальше",
      v_noNote: "сделка без заметки",
      quizNoData: "Тест не загрузился – результат создаётся без него."
    },
    pt: {
      badLink: "Este link de tarefa é inválido ou está danificado. Peça um link novo ao seu professor.",
      badCode: "Código de erro",
      practiceAnyway: "Mesmo assim, você pode praticar normalmente nesta página.",
      task: "Tarefa",
      progress: "Candle {x} de {n}",
      yourName: "Seu nome",
      namePh: "Nome e inicial",
      localNote: "Conta separada só para esta tarefa – sua conta de prática normal não muda. Nada é enviado: você mesmo manda o arquivo ou o código ao professor.",
      rulesTitle: "Regras",
      rCandles: "Jogue {n} candles a partir de {date} UTC.",
      rMarket: "Mercado: {ex} · {sym} · {tf}",
      rCap: "Capital inicial: {cap} USDT",
      rRisk: "Risco máx. por trade: {risk} % da conta",
      rLev: "Alavancagem máx.: {lev}×",
      rSlReq: "Todo trade precisa de stop-loss (SL).",
      rSlOpt: "O stop-loss é opcional (mas recomendado).",
      rOverlayOn: "A camada de aprendizado é permitida.",
      rOverlayOff: "A camada de aprendizado está desligada nesta tarefa.",
      rNote: "Escreva uma nota curta para cada trade (diário abaixo).",
      rDue: "Entregar até: {date}",
      rViol: "Quebras de regra são anotadas automaticamente e o professor as vê.",
      handIn: "Entregar",
      confirmHandIn: "Entregar agora? Uma posição aberta é fechada no último preço. Depois você não pode mais operar nesta tarefa.",
      ended: "A tarefa terminou.",
      endedAuto: "Todos os candles foram jogados – a tarefa terminou.",
      quizTitle: "Quiz curto: capítulo {ch}",
      createResult: "Criar resultado",
      needName: "Digite seu nome primeiro.",
      resultReady: "Seu resultado está pronto. Envie o arquivo ou o código ao professor.",
      download: "Baixar arquivo de resultado",
      copyCode: "Copiar código",
      copied: "Copiado.",
      copyFail: "Não foi possível copiar – selecione o código e copie manualmente.",
      codeLbl: "Resultado como código de texto",
      checksumHint: "O resultado contém uma soma de verificação. Ela só mostra mudanças acidentais – não é proteção contra cola.",
      violNoted: "Quebra de regra anotada: {list}",
      violCount: "Quebras de regra até agora: {n}",
      loadFail: "Não foi possível carregar os dados do gráfico desta tarefa. Verifique sua conexão com a internet.",
      retry: "Tentar de novo",
      v_noSl: "sem stop-loss",
      v_riskOver: "risco acima de {risk} %",
      v_levOver: "alavancagem acima de {lev}×",
      v_slWidened: "stop-loss afastado",
      v_noNote: "trade sem nota",
      quizNoData: "Não foi possível carregar o quiz – o resultado é criado sem ele."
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
      s.src = "/learn/course-data.js";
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
      qWrap.appendChild(el("p", { class: "task-local" }, "…"));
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
