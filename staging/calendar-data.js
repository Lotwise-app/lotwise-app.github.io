/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  function nthWeekday(y, monthIndex, weekday, n) {
    var d = new Date(Date.UTC(y, monthIndex, 1));
    var count = 0;
    while (d.getUTCMonth() === monthIndex) {
      if (d.getUTCDay() === weekday) {
        count++;
        if (count === n) return d.getUTCDate();
      }
      d.setUTCDate(d.getUTCDate() + 1);
    }
    return null;
  }
  function firstWeekday(y, monthIndex, weekday) {
    return nthWeekday(y, monthIndex, weekday, 1);
  }
  function isUsEasternDst(y, m, day) {
    var marchSecondSun = nthWeekday(y, 2, 0, 2);
    var novFirstSun = firstWeekday(y, 10, 0);
    var start = Date.UTC(y, 2, marchSecondSun, 7, 0);
    var end = Date.UTC(y, 10, novFirstSun, 6, 0);
    var t = Date.UTC(y, m - 1, day, 12, 0);
    return t >= start && t < end;
  }
  function etToUtcIso(y, m, d, hh, mm) {
    var offset = isUsEasternDst(y, m, d) ? 4 : 5;
    var ms = Date.UTC(y, m - 1, d, hh + offset, mm || 0, 0);
    return new Date(ms).toISOString().replace(/\.\d{3}Z$/, "Z");
  }
  function ev(kind, importance, y, m, d, hh, mm, name, source, sourceUrl) {
    return {
      kind,
      importance,
      utc: etToUtcIso(y, m, d, hh, mm),
      name,
      source,
      sourceUrl
    };
  }
  var FED = "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm";
  var BLS_CPI = "https://www.bls.gov/schedule/news_release/cpi.htm";
  var BLS_NFP = "https://www.bls.gov/schedule/news_release/empsit.htm";
  var BEA = "https://www.bea.gov/news/schedule";
  var FOMC_2026 = [
    [2026, 1, 28],
    [2026, 3, 18],
    [2026, 4, 29],
    [2026, 6, 17],
    [2026, 7, 29],
    [2026, 9, 16],
    [2026, 10, 28],
    [2026, 12, 9]
  ];
  var FOMC_2027 = [
    [2027, 1, 27],
    [2027, 3, 17],
    [2027, 4, 28],
    [2027, 6, 9],
    [2027, 7, 28],
    [2027, 9, 15],
    [2027, 11, 17]
  ];
  var CPI = [
    [2026, 1, 13],
    [2026, 2, 13],
    [2026, 3, 11],
    [2026, 4, 10],
    [2026, 5, 12],
    [2026, 6, 10],
    [2026, 7, 14],
    [2026, 8, 12],
    [2026, 9, 11],
    [2026, 10, 14],
    [2026, 11, 10],
    [2026, 12, 10],
    [2027, 1, 13],
    [2027, 2, 11],
    [2027, 3, 10],
    [2027, 4, 13],
    [2027, 5, 12],
    [2027, 6, 10],
    [2027, 7, 14],
    [2027, 8, 11],
    [2027, 9, 14],
    [2027, 10, 14],
    [2027, 11, 10],
    [2027, 12, 10]
  ];
  var NFP = [
    [2026, 1, 9],
    [2026, 2, 11],
    [2026, 3, 6],
    [2026, 4, 3],
    [2026, 5, 8],
    [2026, 6, 5],
    [2026, 7, 2],
    [2026, 8, 7],
    [2026, 9, 4],
    [2026, 10, 2],
    [2026, 11, 6],
    [2026, 12, 4],
    [2027, 1, 8],
    [2027, 2, 5],
    [2027, 3, 5],
    [2027, 4, 2],
    [2027, 5, 7],
    [2027, 6, 4],
    [2027, 7, 2],
    [2027, 8, 6],
    [2027, 9, 3],
    [2027, 10, 8],
    [2027, 11, 5],
    [2027, 12, 3]
  ];
  var PCE = [
    [2026, 2, 20],
    [2026, 3, 13],
    [2026, 4, 9],
    [2026, 4, 30],
    [2026, 5, 28],
    [2026, 6, 25],
    [2026, 7, 30],
    [2026, 8, 26],
    [2026, 9, 30],
    [2026, 10, 29],
    [2026, 11, 25],
    [2026, 12, 23]
  ];
  var events = [];
  FOMC_2026.concat(FOMC_2027).forEach(function(x) {
    events.push(ev(
      "fomc",
      "high",
      x[0],
      x[1],
      x[2],
      14,
      0,
      "FOMC rate decision",
      "Federal Reserve",
      FED
    ));
  });
  CPI.forEach(function(x) {
    events.push(ev(
      "cpi",
      "high",
      x[0],
      x[1],
      x[2],
      8,
      30,
      "CPI (Consumer Price Index)",
      "BLS",
      BLS_CPI
    ));
  });
  NFP.forEach(function(x) {
    events.push(ev(
      "nfp",
      "high",
      x[0],
      x[1],
      x[2],
      8,
      30,
      "Employment Situation (NFP)",
      "BLS",
      BLS_NFP
    ));
  });
  PCE.forEach(function(x) {
    events.push(ev(
      "pce",
      "medium",
      x[0],
      x[1],
      x[2],
      8,
      30,
      "PCE (Personal Income and Outlays)",
      "BEA",
      BEA
    ));
  });
  events.sort(function(a, b) {
    return a.utc < b.utc ? -1 : a.utc > b.utc ? 1 : 0;
  });
  var names = {
    en: {
      fomc: "FOMC rate decision",
      cpi: "CPI (Consumer Price Index)",
      nfp: "Employment Situation (NFP)",
      pce: "PCE (Personal Income and Outlays)"
    },
    de: {
      fomc: "FOMC-Zinsentscheid",
      cpi: "VPI / CPI (Verbraucherpreisindex)",
      nfp: "Arbeitsmarktdaten (NFP)",
      pce: "PCE (Pers\xF6nliche Einkommen und Ausgaben)"
    },
    tr: {
      fomc: "FOMC faiz karar\u0131",
      cpi: "T\xDCFE / CPI (T\xFCketici Fiyat Endeksi)",
      nfp: "\u0130stihdam raporu (NFP)",
      pce: "PCE (Ki\u015Fisel gelir ve harcamalar)"
    },
    ar: {
      fomc: "\u0642\u0631\u0627\u0631 \u0633\u0639\u0631 \u0627\u0644\u0641\u0627\u0626\u062F\u0629 (FOMC)",
      cpi: "\u0645\u0624\u0634\u0631 \u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0645\u0633\u062A\u0647\u0644\u0643 (CPI)",
      nfp: "\u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0648\u0638\u0627\u0626\u0641 (NFP)",
      pce: "\u0625\u0646\u0641\u0627\u0642 \u0627\u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643 \u0627\u0644\u0634\u062E\u0635\u064A (PCE)"
    },
    es: {
      fomc: "Decisi\xF3n de tipos del FOMC",
      cpi: "IPC / CPI (\xEDndice de precios al consumidor)",
      nfp: "Informe de empleo (NFP)",
      pce: "PCE (ingresos y gastos personales)"
    },
    ru: {
      fomc: "\u0420\u0435\u0448\u0435\u043D\u0438\u0435 FOMC \u043F\u043E \u0441\u0442\u0430\u0432\u043A\u0435",
      cpi: "\u0418\u041F\u0426 / CPI (\u0438\u043D\u0434\u0435\u043A\u0441 \u043F\u043E\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0445 \u0446\u0435\u043D)",
      nfp: "\u041E\u0442\u0447\u0451\u0442 \u043F\u043E \u0437\u0430\u043D\u044F\u0442\u043E\u0441\u0442\u0438 (NFP)",
      pce: "PCE (\u043B\u0438\u0447\u043D\u044B\u0435 \u0434\u043E\u0445\u043E\u0434\u044B \u0438 \u0440\u0430\u0441\u0445\u043E\u0434\u044B)"
    },
    pt: {
      fomc: "Decis\xE3o de juros do FOMC",
      cpi: "IPC / CPI (\xEDndice de pre\xE7os ao consumidor)",
      nfp: "Relat\xF3rio de emprego (NFP)",
      pce: "PCE (renda e gastos pessoais)"
    }
  };
  var explain = {
    en: {
      fomc: "FOMC: the Federal Reserve announces its interest-rate decision. Large moves in gold and crypto are common around the release.",
      cpi: "CPI: measures US consumer inflation. Large moves in gold and crypto are possible on the release.",
      nfp: "NFP / Employment Situation: US jobs report. Often moves the US dollar, gold and crypto.",
      pce: "PCE: the Fed\u2019s preferred inflation gauge in Personal Income and Outlays. Can move gold and crypto."
    },
    de: {
      fomc: "FOMC: die US-Notenbank ver\xF6ffentlicht ihren Zinsentscheid. Um den Termin sind gro\xDFe Bewegungen bei Gold und Krypto \xFCblich.",
      cpi: "CPI: misst die Inflation in den USA. Am Termin sind gro\xDFe Kursbewegungen bei Gold und Krypto m\xF6glich.",
      nfp: "NFP / Employment Situation: US-Arbeitsmarktbericht. Bewegt oft US-Dollar, Gold und Krypto.",
      pce: "PCE: bevorzugtes Inflationsma\xDF der Fed in Personal Income and Outlays. Kann Gold und Krypto bewegen."
    },
    tr: {
      fomc: "FOMC: ABD Merkez Bankas\u0131 faiz karar\u0131n\u0131 a\xE7\u0131klar. A\xE7\u0131klama civar\u0131nda alt\u0131n ve kripto\u2019da b\xFCy\xFCk hareketler s\u0131k g\xF6r\xFCl\xFCr.",
      cpi: "CPI: ABD\u2019deki enflasyonu \xF6l\xE7er. A\xE7\u0131klamada alt\u0131n ve kripto\u2019da b\xFCy\xFCk hareketler olabilir.",
      nfp: "NFP / Employment Situation: ABD istihdam raporu. Genelde dolar, alt\u0131n ve kriptoyu hareket ettirir.",
      pce: "PCE: Fed\u2019in tercih etti\u011Fi enflasyon \xF6l\xE7\xFCs\xFC (Personal Income and Outlays). Alt\u0131n ve kriptoyu etkileyebilir."
    },
    ar: {
      fomc: "FOMC: \u064A\u0639\u0644\u0646 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A \u0627\u0644\u0641\u064A\u062F\u0631\u0627\u0644\u064A \u0642\u0631\u0627\u0631 \u0633\u0639\u0631 \u0627\u0644\u0641\u0627\u0626\u062F\u0629. \u063A\u0627\u0644\u0628\u0627\u064B \u0645\u0627 \u062A\u062D\u062F\u062B \u062A\u062D\u0631\u0643\u0627\u062A \u0643\u0628\u064A\u0631\u0629 \u0641\u064A \u0627\u0644\u0630\u0647\u0628 \u0648\u0627\u0644\u0639\u0645\u0644\u0627\u062A \u0627\u0644\u0645\u0634\u0641\u0631\u0629 \u062D\u0648\u0644 \u0627\u0644\u0645\u0648\u0639\u062F.",
      cpi: "CPI: \u064A\u0642\u064A\u0633 \u0627\u0644\u062A\u0636\u062E\u0645 \u0627\u0644\u0627\u0633\u062A\u0647\u0644\u0627\u0643\u064A \u0641\u064A \u0627\u0644\u0648\u0644\u0627\u064A\u0627\u062A \u0627\u0644\u0645\u062A\u062D\u062F\u0629. \u0642\u062F \u062A\u062D\u062F\u062B \u062A\u062D\u0631\u0643\u0627\u062A \u0643\u0628\u064A\u0631\u0629 \u0641\u064A \u0627\u0644\u0630\u0647\u0628 \u0648\u0627\u0644\u0639\u0645\u0644\u0627\u062A \u0627\u0644\u0645\u0634\u0641\u0631\u0629 \u0639\u0646\u062F \u0627\u0644\u0625\u0635\u062F\u0627\u0631.",
      nfp: "NFP / Employment Situation: \u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0648\u0638\u0627\u0626\u0641 \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A. \u063A\u0627\u0644\u0628\u0627\u064B \u0645\u0627 \u064A\u062D\u0631\u0651\u0643 \u0627\u0644\u062F\u0648\u0644\u0627\u0631 \u0648\u0627\u0644\u0630\u0647\u0628 \u0648\u0627\u0644\u0639\u0645\u0644\u0627\u062A \u0627\u0644\u0645\u0634\u0641\u0631\u0629.",
      pce: "PCE: \u0645\u0642\u064A\u0627\u0633 \u0627\u0644\u062A\u0636\u062E\u0645 \u0627\u0644\u0645\u0641\u0636\u0651\u0644 \u0644\u062F\u0649 \u0627\u0644\u0641\u064A\u062F\u0631\u0627\u0644\u064A \u0636\u0645\u0646 Personal Income and Outlays. \u0642\u062F \u064A\u062D\u0631\u0651\u0643 \u0627\u0644\u0630\u0647\u0628 \u0648\u0627\u0644\u0639\u0645\u0644\u0627\u062A \u0627\u0644\u0645\u0634\u0641\u0631\u0629."
    },
    es: {
      fomc: "FOMC: la Reserva Federal anuncia su decisi\xF3n de tipos. Son habituales movimientos fuertes en oro y cripto en torno a la publicaci\xF3n.",
      cpi: "CPI: mide la inflaci\xF3n al consumidor en EE. UU. Puede haber movimientos grandes en oro y cripto en la publicaci\xF3n.",
      nfp: "NFP / Employment Situation: informe de empleo de EE. UU. A menudo mueve el d\xF3lar, el oro y las cripto.",
      pce: "PCE: el indicador de inflaci\xF3n preferido de la Fed en Personal Income and Outlays. Puede mover oro y cripto."
    },
    ru: {
      fomc: "FOMC: \u0424\u0435\u0434\u0435\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0430\u044F \u0441\u0438\u0441\u0442\u0435\u043C\u0430 \u043E\u0431\u044A\u044F\u0432\u043B\u044F\u0435\u0442 \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u043E \u0441\u0442\u0430\u0432\u043A\u0435. \u0412\u043E\u043A\u0440\u0443\u0433 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438 \u0447\u0430\u0441\u0442\u043E \u0431\u044B\u0432\u0430\u044E\u0442 \u0441\u0438\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0437\u043E\u043B\u043E\u0442\u0430 \u0438 \u043A\u0440\u0438\u043F\u0442\u043E.",
      cpi: "CPI: \u0438\u0437\u043C\u0435\u0440\u044F\u0435\u0442 \u043F\u043E\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C\u0441\u043A\u0443\u044E \u0438\u043D\u0444\u043B\u044F\u0446\u0438\u044E \u0432 \u0421\u0428\u0410. \u041D\u0430 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u044B \u0441\u0438\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0437\u043E\u043B\u043E\u0442\u0430 \u0438 \u043A\u0440\u0438\u043F\u0442\u043E.",
      nfp: "NFP / Employment Situation: \u043E\u0442\u0447\u0451\u0442 \u043F\u043E \u0437\u0430\u043D\u044F\u0442\u043E\u0441\u0442\u0438 \u0432 \u0421\u0428\u0410. \u0427\u0430\u0441\u0442\u043E \u0434\u0432\u0438\u0433\u0430\u0435\u0442 \u0434\u043E\u043B\u043B\u0430\u0440, \u0437\u043E\u043B\u043E\u0442\u043E \u0438 \u043A\u0440\u0438\u043F\u0442\u043E.",
      pce: "PCE: \u043F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u043C\u044B\u0439 \u0424\u0420\u0421 \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440 \u0438\u043D\u0444\u043B\u044F\u0446\u0438\u0438 \u0432 Personal Income and Outlays. \u041C\u043E\u0436\u0435\u0442 \u0434\u0432\u0438\u0433\u0430\u0442\u044C \u0437\u043E\u043B\u043E\u0442\u043E \u0438 \u043A\u0440\u0438\u043F\u0442\u043E."
    },
    pt: {
      fomc: "FOMC: o Federal Reserve anuncia a decis\xE3o de juros. Movimentos fortes em ouro e cripto s\xE3o comuns em torno da publica\xE7\xE3o.",
      cpi: "CPI: mede a infla\xE7\xE3o ao consumidor nos EUA. Podem ocorrer movimentos grandes em ouro e cripto na divulga\xE7\xE3o.",
      nfp: "NFP / Employment Situation: relat\xF3rio de emprego dos EUA. Costuma mover o d\xF3lar, o ouro e as criptos.",
      pce: "PCE: o indicador de infla\xE7\xE3o preferido do Fed em Personal Income and Outlays. Pode mover ouro e cripto."
    }
  };
  function eventName(e, lang) {
    var L = (lang || "en").toLowerCase();
    if (L.indexOf("pt") === 0) L = "pt";
    else L = L.slice(0, 2);
    var map = names[L] || names.en;
    return map && map[e.kind] || e.name;
  }
  var api = {
    asOf: "2026-12-07",
    events,
    names,
    explain,
    eventName,
    etToUtcIso,
    isUsEasternDst,
    eventsOnlyFromFile: function() {
      return events.slice();
    },
    filterToday: function(nowMs, lang) {
      var start = Date.UTC(new Date(nowMs).getUTCFullYear(), new Date(nowMs).getUTCMonth(), new Date(nowMs).getUTCDate());
      var end = start + 864e5;
      return events.filter(function(e) {
        var t = Date.parse(e.utc);
        return t >= start && t < end;
      });
    },
    filterThisWeek: function(nowMs) {
      var d = new Date(nowMs);
      var dow = d.getUTCDay() === 0 ? 7 : d.getUTCDay();
      var start = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - (dow - 1) * 864e5;
      var end = start + 7 * 864e5;
      return events.filter(function(e) {
        var t = Date.parse(e.utc);
        return t >= start && t < end;
      });
    },
    nextImportant: function(nowMs) {
      var n = nowMs || Date.now();
      for (var i = 0; i < events.length; i++) {
        var t = Date.parse(events[i].utc);
        if (t >= n) return events[i];
      }
      return null;
    }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseCalendar = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
