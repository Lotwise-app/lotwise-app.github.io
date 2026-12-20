/**
 * Lotwise /markets/ – fetch public candles/funding and render cards.
 * Prices online only; calendar + explanations work offline.
 */
(function () {
  "use strict";
  if (typeof document === "undefined") return;

  var MathH = typeof LotwiseMarketsMath !== "undefined" ? LotwiseMarketsMath : null;
  var Cal = typeof LotwiseCalendar !== "undefined" ? LotwiseCalendar : null;
  var lang = (document.documentElement.getAttribute("lang") || "en").toLowerCase();
  if (lang.indexOf("pt") === 0) lang = "pt";
  else lang = lang.slice(0, 2);
  if (["en", "de", "tr", "ar", "es", "ru", "pt"].indexOf(lang) < 0) lang = "en";

  var MARKETS = [
    { id: "BTC", label: "BTC/USDT", kind: "crypto", okx: "BTC", binance: "BTC" },
    { id: "ETH", label: "ETH/USDT", kind: "crypto", okx: "ETH", binance: "ETH" },
    { id: "XAU", label: "XAU/USDT", kind: "metal", okx: "XAU", binance: null },
    { id: "XAG", label: "XAG/USDT", kind: "metal", okx: "XAG", binance: null }
  ];

  function t(key) {
    var dict = (window.LOTWISE_MARKETS_I18N && window.LOTWISE_MARKETS_I18N[lang]) || {};
    return dict[key] != null ? dict[key] : key;
  }

  function marketTitle(mkt) {
    if (mkt.id === "XAU") return "XAU/USDT (" + t("metalGold") + ")";
    if (mkt.id === "XAG") return "XAG/USDT (" + t("metalSilver") + ")";
    return mkt.label;
  }

  function importanceLabel(imp) {
    if (imp === "high") return t("imp_high");
    if (imp === "medium") return t("imp_medium");
    return imp;
  }

  function eventLabel(e) {
    if (Cal && typeof Cal.eventName === "function") return Cal.eventName(e, lang);
    return e.name;
  }

  function fmtNumber(n, digits) {
    if (n == null || !isFinite(n)) return "—";
    var d = digits != null ? digits : 2;
    var s = Number(n).toFixed(d);
    var neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    var parts = s.split(".");
    var i = parts[0];
    var f = parts[1] || "";
    f = f.replace(/0+$/, "");
    var th = (lang === "en" || lang === "ar") ? "," : (lang === "ru" ? "\u00a0" : ".");
    var dp = (lang === "en" || lang === "ar") ? "." : ",";
    i = i.replace(/\B(?=(\d{3})+(?!\d))/g, th);
    return (neg ? "−" : "") + i + (f ? dp + f : "");
  }

  function fmtPrice(n, digits) {
    if (n == null || !isFinite(n)) return "—";
    var d = digits != null ? digits : (Math.abs(n) >= 1000 ? 2 : Math.abs(n) >= 1 ? 4 : 6);
    // Trim trailing zeros after locale formatting by choosing digits, then fmtNumber
    var raw = Number(n).toFixed(d).replace(/\.?0+$/, "");
    var frac = raw.indexOf(".") >= 0 ? raw.split(".")[1].length : 0;
    return fmtNumber(n, frac);
  }

  function fmtPct(n) {
    if (n == null || !isFinite(n)) return "—";
    var sign = n > 0 ? "+" : "";
    return sign + fmtNumber(n, 2) + " %";
  }

  function fmtFunding(n) {
    if (n == null || !isFinite(n)) return "—";
    return fmtNumber(n * 100, 4) + " %";
  }

  function escAttr(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
  }

  function fmtUtcTooltip(d) {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        timeZone: "UTC",
        dateStyle: "medium",
        timeStyle: "short"
      }).format(d) + " UTC";
    } catch (e) {
      return d.toISOString().replace(/\.\d{3}Z$/, "Z") + " UTC";
    }
  }

  /** Local wall time + "(your time)" label; UTC string as title tooltip. */
  function fmtLocal(isoOrMs) {
    var d = new Date(typeof isoOrMs === "number" ? isoOrMs : Date.parse(isoOrMs));
    if (!isFinite(d.getTime())) return "—";
    var locale =
      lang === "tr" ? "tr-TR" :
      lang === "de" ? "de-DE" :
      lang === "es" ? "es-ES" :
      lang === "ru" ? "ru-RU" :
      lang === "pt" ? "pt-BR" :
      lang === "ar" ? "ar" : "en-GB";
    var local;
    try {
      local = new Intl.DateTimeFormat(locale, {
        dateStyle: "medium", timeStyle: "short"
      }).format(d);
    } catch (e) {
      local = d.toISOString();
    }
    var tip = fmtUtcTooltip(d);
    var suffix = t("yourTime");
    return "<span class=\"local-time\" title=\"" + escAttr(tip) + "\">" +
      escAttr(local) + " " + escAttr(suffix) + "</span>";
  }

  function countdown(ms) {
    if (ms <= 0) return t("now");
    var s = Math.floor(ms / 1000);
    var d = Math.floor(s / 86400); s -= d * 86400;
    var h = Math.floor(s / 3600); s -= h * 3600;
    var m = Math.floor(s / 60);
    var ud = t("cd_d");
    var uh = t("cd_h");
    var um = t("cd_m");
    if (d > 0) return d + ud + " " + h + uh;
    if (h > 0) return h + uh + " " + m + um;
    return m + um;
  }

  var ST = typeof LotwiseState !== "undefined" ? LotwiseState : null;
  var SOURCE = "OKX / Binance";
  async function fetchJson(url) {
    var res = ST ? await ST.fetchTimeout(url, { cache: "no-store" }, 6000) : await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  }

  function mapOkxCandles(rows) {
    // OKX: [ts, o, h, l, c, ...] newest first
    return (rows || []).map(function (r) {
      return { t: Number(r[0]), o: Number(r[1]), h: Number(r[2]), l: Number(r[3]), c: Number(r[4]) };
    }).sort(function (a, b) { return a.t - b.t; });
  }

  function mapBinanceCandles(rows) {
    return (rows || []).map(function (r) {
      return { t: Number(r[0]), o: Number(r[1]), h: Number(r[2]), l: Number(r[3]), c: Number(r[4]) };
    }).sort(function (a, b) { return a.t - b.t; });
  }

  async function fetchCandles(mkt, bar, limit) {
    var lim = limit || 300;
    try {
      var okxBar = bar === "1D" ? "1Dutc" : bar;
      var url = "https://www.okx.com/api/v5/market/candles?instId=" + mkt.okx + "-USDT-SWAP&bar=" + okxBar + "&limit=" + lim;
      var j = await fetchJson(url);
      if (j && j.code === "0" && j.data && j.data.length) {
        return { candles: mapOkxCandles(j.data), source: "OKX" };
      }
    } catch (e) {}
    if (mkt.binance) {
      var iv = bar === "1D" ? "1d" : "1h";
      var burl = "https://fapi.binance.com/fapi/v1/klines?symbol=" + mkt.binance + "USDT&interval=" + iv + "&limit=" + lim;
      var rows = await fetchJson(burl);
      return { candles: mapBinanceCandles(rows), source: "Binance" };
    }
    throw new Error("no data");
  }

  async function fetchMoreHistory(mkt, bar, afterTs, have) {
    // OKX history-candles: after = earlier than
    try {
      var okxBar = bar === "1D" ? "1Dutc" : bar;
      var url = "https://www.okx.com/api/v5/market/history-candles?instId=" + mkt.okx +
        "-USDT-SWAP&bar=" + okxBar + "&limit=100&after=" + afterTs;
      var j = await fetchJson(url);
      if (j && j.code === "0" && j.data && j.data.length) {
        var more = mapOkxCandles(j.data);
        var map = {};
        have.concat(more).forEach(function (c) { map[c.t] = c; });
        return Object.keys(map).map(Number).sort(function (a, b) { return a - b; }).map(function (t) { return map[t]; });
      }
    } catch (e) {}
    return have;
  }

  async function fetchFunding(mkt) {
    // Crypto and OKX metal swaps (XAU/XAG-USDT-SWAP) both expose funding.
    try {
      var j = await fetchJson("https://www.okx.com/api/v5/public/funding-rate?instId=" + mkt.okx + "-USDT-SWAP");
      var d = j && j.data && j.data[0];
      if (d) return { rate: Number(d.fundingRate), next: Number(d.fundingTime), source: "OKX" };
    } catch (e) {}
    if (mkt.binance) {
      try {
        var b = await fetchJson("https://fapi.binance.com/fapi/v1/premiumIndex?symbol=" + mkt.binance + "USDT");
        return { rate: Number(b.lastFundingRate), next: Number(b.nextFundingTime), source: "Binance" };
      } catch (e2) {}
    }
    return null;
  }

  /* v3.4.0: same touch controls as the practice chart – pinch = zoom, swipe = move, double tap = reset,
     full-screen button per chart. The visible window is a slice of the loaded candles. */
  function drawMiniChart(canvas, candles, lines) {
    if (!canvas || !candles || !candles.length) return;
    var st = canvas._lw;
    if (!st || st.all !== candles) {
      st = canvas._lw = { all: candles, lines: lines, a: 0, n: candles.length };
      // keep the user's zoom when the card refreshes with the same amount of candles
      var card0 = canvas.closest ? canvas.closest(".mcard, .rcard") : null, v = card0 && card0._lwView;
      if (v && v.len === candles.length) { st.a = v.a; st.n = v.n; }
    }
    st.lines = lines;
    paintMini(canvas, candles.slice(st.a, st.a + st.n), lines);
    bindMini(canvas);
  }
  function miniClamp(st) {
    var len = st.all.length;
    st.n = Math.max(Math.min(8, len), Math.min(len, Math.round(st.n)));
    st.a = Math.max(0, Math.min(len - st.n, Math.round(st.a)));
  }
  function miniRedraw(canvas) {
    var st = canvas._lw; if (!st) return;
    var card = canvas.closest ? canvas.closest(".mcard, .rcard") : null;
    if (card) card._lwView = { a: st.a, n: st.n, len: st.all.length };
    paintMini(canvas, st.all.slice(st.a, st.a + st.n), st.lines);
  }
  function bindMini(canvas) {
    if (canvas._lwBound || typeof LotwiseChartTouch === "undefined") return;
    canvas._lwBound = true;
    var CT = LotwiseChartTouch, rest = 0;
    function zoomAt(f, x) {
      var st = canvas._lw; if (!st) return;
      var frac = Math.max(0, Math.min(1, x / (canvas.clientWidth || 1))), mid = st.a + st.n * frac;
      st.n = st.n / f; miniClamp(st); st.a = mid - st.n * frac; miniClamp(st); miniRedraw(canvas);
    }
    CT.gestures(canvas, {
      zoom: zoomAt,
      pan: function (dx) {
        var st = canvas._lw; if (!st) return;
        rest += dx / ((canvas.clientWidth || 1) / st.n);
        var step = Math.trunc(rest); if (!step) return;
        rest -= step; st.a -= step; miniClamp(st); miniRedraw(canvas);
      },
      reset: function () { var st = canvas._lw; if (!st) return; st.a = 0; st.n = st.all.length; miniRedraw(canvas); }
    });
    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      var r = canvas.getBoundingClientRect();
      zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left);
    }, { passive: false });
    var card = canvas.closest ? canvas.closest(".mcard, .rcard") : null;
    if (card) {
      CT.fullscreen(card, { host: canvas.parentNode, before: canvas, grow: canvas, reserve: 120,
        onChange: function () { setTimeout(function () { var c = card.querySelector("canvas.mini"); if (c) miniRedraw(c); }, 30); } });
    }
  }
  function paintMini(canvas, candles, lines) {
    if (!canvas || !candles || !candles.length) return;
    var ctx = canvas.getContext("2d");
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || 320;
    var h = canvas.clientHeight || 140;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#101412";
    ctx.fillRect(0, 0, w, h);

    var padL = 8, padR = 52, padT = 10, padB = 18;
    var plotW = w - padL - padR, plotH = h - padT - padB;
    var lo = Infinity, hi = -Infinity;
    candles.forEach(function (c) {
      if (c.l < lo) lo = c.l;
      if (c.h > hi) hi = c.h;
    });
    (lines || []).forEach(function (ln) {
      if (ln.value != null && isFinite(ln.value)) {
        if (ln.value < lo) lo = ln.value;
        if (ln.value > hi) hi = ln.value;
      }
    });
    if (!isFinite(lo) || !isFinite(hi) || hi === lo) { hi = lo + 1; }
    var span = hi - lo;
    lo -= span * 0.05; hi += span * 0.05;
    span = hi - lo;

    function y(v) { return padT + (1 - (v - lo) / span) * plotH; }
    function x(i) { return padL + (i / Math.max(1, candles.length - 1)) * plotW; }

    // grid
    ctx.strokeStyle = "#2A3630";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + plotH); ctx.lineTo(padL + plotW, padT + plotH);
    ctx.stroke();

    // candles
    var bw = Math.max(1, plotW / candles.length * 0.6);
    candles.forEach(function (c, i) {
      var cx = x(i);
      var up = c.c >= c.o;
      ctx.strokeStyle = up ? "#35C982" : "#EF4444";
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.moveTo(cx, y(c.h));
      ctx.lineTo(cx, y(c.l));
      ctx.stroke();
      var top = y(Math.max(c.o, c.c)), bot = y(Math.min(c.o, c.c));
      ctx.fillRect(cx - bw / 2, top, bw, Math.max(1, bot - top));
    });

    // labeled lines
    (lines || []).forEach(function (ln) {
      if (ln.value == null || !isFinite(ln.value)) return;
      var yy = y(ln.value);
      ctx.strokeStyle = ln.color || "#A1AAA3";
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(padL, yy);
      ctx.lineTo(padL + plotW, yy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = ln.color || "#A1AAA3";
      ctx.font = "11px Inter,system-ui,sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(ln.label, padL + plotW + 4, yy + 3);
    });
  }

  function hlRow(label, stats, thirdKind) {
    // thirdKind: "close" (prior day) or "current" (week/month ongoing)
    if (!stats) return "<div class=\"row\"><span>" + label + "</span><span>—</span></div>";
    var thirdLbl = thirdKind === "close" ? t("lblClose") : t("lblCurrent");
    var thirdVal = stats.close != null ? fmtPrice(stats.close) : "—";
    return "<div class=\"row\"><span>" + label + "</span><span class=\"num\">" +
      t("lblHigh") + " " + fmtPrice(stats.high) +
      " · " + t("lblLow") + " " + fmtPrice(stats.low) +
      " · " + thirdLbl + " " + thirdVal +
      "</span></div>";
  }


  function sessionBaseName(id) {
    var map = { asia: t("sessAsia"), london: t("sessLondon"), newyork: t("sessNewYork") };
    if (map[id]) return map[id];
    var raw = t("sess_" + id);
    return String(raw || id).replace(/\s*\d.*$/, "").trim() || id;
  }
  function sessionLocalLabel(startH, endH) {
    function fmtH(utcH) {
      var d = new Date(Date.UTC(2020, 0, 5, utcH, 0, 0));
      var h = d.getHours();
      return String(h).padStart(2, "0");
    }
    try {
      return fmtH(startH) + "–" + fmtH(endH);
    } catch (e) {
      return String(startH).padStart(2, "0") + "–" + String(endH).padStart(2, "0");
    }
  }
  /* ---- own currency (display only) ---- */
  var FX = typeof LotwiseCurrency !== "undefined" ? LotwiseCurrency : null;
  var FX_PREF_KEY = "lw_fx_markets";
  var lastPrices = {};
  function fxMarketsOn() {
    try { return localStorage.getItem(FX_PREF_KEY) !== "0"; } catch (e) { return true; }
  }
  /** Price in own currency (optional) and, for XAU, price per gram. */
  function fxPriceHtml(mkt, last) {
    if (!FX || last == null || !isFinite(last)) return "";
    var a = FX.active();
    var html = "";
    try {
      if (a && fxMarketsOn()) {
        html += "<p class=\"fx-price num\" data-fx-price>≈ " + FX.moneyHtml(FX.toFiat(String(last), a.rate), a.code) + "</p>";
      }
      if (mkt.id === "XAU") {
        var useFiat = !!a;
        var g = FX.gramPrice(String(last), useFiat ? a.rate : null);
        html += "<div class=\"fx-gram\" data-fx-gram><span class=\"fx-gram-val num\">1 g ≈ " +
          FX.moneyHtml(g, useFiat ? a.code : "USDT") + "</span><small>" + FX.esc(FX.t("gram")) + "</small></div>";
      }
    } catch (e) { return ""; }
    return html;
  }
  function renderFxToggle() {
    var box = document.getElementById("fxMarkets");
    if (!box || !FX) return;
    var a = FX.active();
    if (!a) {
      var hint = FX.rateHtml();
      box.innerHTML = hint;
      box.hidden = !hint;
      return;
    }
    box.hidden = false;
    box.innerHTML = "<label class=\"lw-check\"><input type=\"checkbox\" id=\"fxMarketsToggle\"" + (fxMarketsOn() ? " checked" : "") + "> <span>" +
      FX.esc(FX.t("showMarkets").replace("{cur}", a.code)) + "</span></label>" + FX.rateHtml();
    var cb = document.getElementById("fxMarketsToggle");
    cb.addEventListener("change", function () {
      try { localStorage.setItem(FX_PREF_KEY, cb.checked ? "1" : "0"); } catch (e) {}
      refreshFxSlots();
    });
  }
  function refreshFxSlots() {
    for (var i = 0; i < MARKETS.length; i++) {
      var m = MARKETS[i];
      var slot = document.querySelector('[data-market="' + m.id + '"] .fx-slot');
      if (slot && lastPrices[m.id] != null) slot.innerHTML = fxPriceHtml(m, lastPrices[m.id]);
    }
  }
  if (FX) FX.onChange(function () { renderFxToggle(); refreshFxSlots(); });

  function renderCard(mkt, data) {
    var el = document.querySelector('[data-market="' + mkt.id + '"]');
    if (!el) return;
    if (data && !data.error) lastPrices[mkt.id] = data.last;
    if (!data || data.error) {
      showFail(el.querySelector(".m-body"), function () { loadCard(mkt); });
      return;
    }
    var now = data.now;
    var last = data.last;
    var chg = data.changePct;
    var chgCls = chg > 0 ? "up" : chg < 0 ? "down" : "";
    var sessions = (data.sessions || []).map(function (s) {
      var localRange = sessionLocalLabel(s.startH, s.endH);
      var name = t("sess_" + s.id + "_name") || t("sess_" + s.id);
      // Prefer "Asia 01–09 (your time)" style when we have dedicated name keys; else append range.
      var label = localRange ? (sessionBaseName(s.id) + " " + localRange + " " + t("yourTime")) : t("sess_" + s.id);
      var tip = "UTC " + String(s.startH).padStart(2, "0") + ":00–" + String(s.endH).padStart(2, "0") + ":00";
      var act = s.active ? " active" : "";
      var hl = (s.high != null)
        ? (t("lblHigh") + " " + fmtPrice(s.high) + " · " + t("lblLow") + " " + fmtPrice(s.low))
        : "—";
      return "<div class=\"sess" + act + "\" title=\"" + tip + "\"><strong>" + label + "</strong><span class=\"num\">" + hl + "</span>" +
        (s.active ? "<em>" + t("liveSession") + "</em>" : "") + "</div>";
    }).join("");

    var fundHtml = "";
    if (data.funding && (data.funding.rate != null || data.funding.next)) {
      fundHtml = "<div class=\"row\"><span>" + t("funding") + "</span><span class=\"num\">" +
        fmtFunding(data.funding && data.funding.rate) + "</span></div>" +
        "<div class=\"row\"><span>" + t("nextFunding") + "</span><span>" +
        (data.funding && data.funding.next ? fmtLocal(data.funding.next) : "—") + "</span></div>";
    }

    var calcHref = (lang === "en" ? "/" : "/" + lang + "/") + "calculator/?pair=" + encodeURIComponent(mkt.id) +
      "&entry=" + encodeURIComponent(String(last));
    var practiceHref = (lang === "en" ? "/" : "/" + lang + "/") + "trade/?from=markets&sym=" + encodeURIComponent(mkt.id);

    el.querySelector(".m-body").innerHTML =
      metaLine(data.source, data.now, data.lastT) +
      "<div class=\"price-line\"><span class=\"big num\">" + fmtPrice(last) + "</span>" +
      "<span class=\"chg " + chgCls + "\">" + fmtPct(chg) + " <small>" + t("sinceUtc") + "</small></span></div>" +
      "<div class=\"fx-slot\">" + fxPriceHtml(mkt, last) + "</div>" +
      hlRow(t("prevDay"), data.prevDay, "close") +
      hlRow(t("thisWeek"), data.week, "current") +
      hlRow(t("thisMonth"), data.month, "current") +
      "<div class=\"sess-wrap\"><div class=\"sess-title\">" + t("sessions") + "</div>" + sessions + "</div>" +
      fundHtml +
      "<canvas class=\"mini\" height=\"140\" aria-label=\"" + mkt.label + " chart\"></canvas>" +
      "<div class=\"lwg-row\"><a class=\"btn\" href=\"" + calcHref + "\">" + t("openCalc") + "</a>" +
      "<a class=\"btn\" data-lwg=\"practiceChart\" href=\"" + practiceHref + "\">" + (typeof lwgT === "function" ? lwgT("practiceChart") : "") + "</a></div>";

    var canvas = el.querySelector("canvas.mini");
    drawMiniChart(canvas, data.chart, [
      { label: t("linePrevH"), value: data.prevDay && data.prevDay.high, color: "#F59E0B" },
      { label: t("linePrevL"), value: data.prevDay && data.prevDay.low, color: "#F59E0B" },
      { label: t("lineWeekH"), value: data.week && data.week.high, color: "#A1AAA3" },
      { label: t("lineWeekL"), value: data.week && data.week.low, color: "#A1AAA3" }
    ]);

    el.querySelector("a.btn").addEventListener("click", function () {
      try {
        localStorage.setItem("lw_pair", mkt.id);
        localStorage.setItem("lw_markets_entry", String(last));
      } catch (e) {}
    });
    wireStale(el, function () { loadCard(mkt); });
  }

  /* ---- uniform card header: source · updated hh:mm (local) · stale badge ---- */
  var STALE_PRICE_MS = 2 * 3600000;
  var STALE_PAGE_MS = 10 * 60000;
  function metaLine(source, fetchedAt, lastT) {
    var html = ST ? ST.metaHtml({ source: source, updated: fetchedAt }) : "<p class=\"src\">" + t("dataFrom") + " " + (source || "") + "</p>";
    return html.replace("data-lw-meta", "data-lw-meta data-last-t=\"" + (isFinite(lastT) ? lastT : "") + "\"") +
      "<div class=\"m-stale-note\" hidden></div>";
  }
  /** Marks a card stale when the newest candle is old (source paused / market closed) or the page has not refreshed for a while. */
  function checkStale(card) {
    if (!ST || !card) return;
    var meta = card.querySelector("[data-lw-meta]");
    var note = card.querySelector(".m-stale-note");
    if (!meta || !note) return;
    var now = Date.now();
    var fetched = Number(meta.getAttribute("data-updated"));
    var lastT = Number(meta.getAttribute("data-last-t") || NaN);
    var msg = "";
    if (isFinite(lastT) && lastT > 0 && now - lastT > STALE_PRICE_MS) msg = ST.t("noNewPrice", { time: ST.fmtTime(lastT) });
    else if (isFinite(fetched) && now - fetched > STALE_PAGE_MS) msg = ST.t("stale", { time: ST.fmtTime(fetched) });
    var badge = meta.querySelector("[data-lw-stale]");
    if (badge) badge.hidden = !msg;
    card.classList.toggle("is-stale", !!msg);
    if (!msg) { note.hidden = true; note.innerHTML = ""; return; }
    if (note.getAttribute("data-msg") === msg && !note.hidden) return;
    note.setAttribute("data-msg", msg);
    note.hidden = false;
    note.innerHTML = "<div class=\"lw-state lw-state-stale\" role=\"status\" data-lw-state=\"stale\"><span class=\"lw-state-msg\">" + ST.esc(msg) +
      "</span><button type=\"button\" class=\"lw-btn lw-btn-secondary lw-btn-sm\" data-lw-retry>" + ST.esc(ST.t("retry")) + "</button></div>";
    var btn = note.querySelector("[data-lw-retry]");
    if (btn && typeof card._lwRetry === "function") btn.addEventListener("click", card._lwRetry);
  }
  function wireStale(card, retry) {
    if (!card) return;
    card._lwRetry = retry;
    checkStale(card);
  }
  function checkAllStale() {
    var cards = document.querySelectorAll(".mcard, .rcard");
    for (var i = 0; i < cards.length; i++) checkStale(cards[i]);
  }
  window.LotwiseMarketsStale = { check: checkAllStale, STALE_PRICE_MS: STALE_PRICE_MS, STALE_PAGE_MS: STALE_PAGE_MS };

  /* ---- forex & indices: neutral reference prices (Kraken spot FX, Hyperliquid "xyz"), see docs/data-sources.md ---- */
  var Ref = typeof LotwiseRef !== "undefined" ? LotwiseRef : null;
  var REF_MARKETS = [
    { id: "EURUSD", label: "EUR/USD" }, { id: "GBPUSD", label: "GBP/USD" }, { id: "USDJPY", label: "USD/JPY" },
    { id: "US500", label: "US500" }, { id: "NAS100", label: "NAS100" }
  ];
  async function fetchRefCandles(id) {
    var req = Ref.adapter.klinesUrl(id, "1h", { limit: 80 });
    if (!req) throw new Error("NO_SYMBOL");
    var res;
    if (typeof req === "string") res = ST ? await ST.fetchTimeout(req, { cache: "no-store" }, 8000) : await fetch(req, { cache: "no-store" });
    else {
      var o = { method: req.method, headers: req.headers, body: req.body, cache: "no-store" };
      res = ST ? await ST.fetchTimeout(req.url, o, 8000) : await fetch(req.url, o);
    }
    if (!res.ok) throw new Error("HTTP " + res.status);
    var rows = Ref.adapter.parseKlines(await res.json());
    return rows.map(function (k) { return { t: k.t, o: Number(k.o), h: Number(k.h), l: Number(k.l), c: Number(k.c) }; })
      .filter(function (k) { return isFinite(k.c) && k.c > 0; });
  }
  function refSourceName(id) {
    var src = Ref && Ref.adapter.source(id);
    return src ? src.name : "";
  }
  function renderRefCard(r, candles, fetchedAt) {
    var el = document.querySelector('.rcard[data-ref="' + r.id + '"]');
    if (!el) return;
    var body = el.querySelector(".m-body");
    var sym = LotwiseBrokers.symbol(r.id);
    var digits = sym && sym.digits != null ? sym.digits : 2;
    var last = candles[candles.length - 1].c;
    var lastT = candles[candles.length - 1].t;
    var chg = MathH.changeSinceUtcMidnight(candles, last, fetchedAt);
    var prev = MathH.prevDayStats(candles, fetchedAt);
    var chgCls = chg > 0 ? "up" : chg < 0 ? "down" : "";
    var isKraken = sym && sym.ref && sym.ref.src === "kraken";
    var practiceHref = (lang === "en" ? "/" : "/" + lang + "/") + "trade/?sym=" + encodeURIComponent(r.id);
    body.innerHTML = metaLine(refSourceName(r.id), fetchedAt, lastT) +
      "<div class=\"price-line\"><span class=\"big num\">" + fmtNumber(last, digits) + "</span>" +
      "<span class=\"chg " + chgCls + "\">" + fmtPct(chg) + " <small>" + t("sinceUtc") + "</small></span></div>" +
      "<p class=\"muted ref-note\">" + (ST ? ST.esc(ST.t("refNote") + " " + ST.t(isKraken ? "refKraken" : "refHl")) : "") + "</p>" +
      (prev ? "<div class=\"row\"><span>" + t("prevDay") + "</span><span class=\"num\">" + t("lblHigh") + " " + fmtNumber(prev.high, digits) +
        " · " + t("lblLow") + " " + fmtNumber(prev.low, digits) + "</span></div>" : "") +
      "<canvas class=\"mini\" height=\"140\" aria-label=\"" + r.label + " chart\"></canvas>" +
      "<div class=\"lwg-row\"><a class=\"btn\" data-lwg=\"practiceChart\" href=\"" + practiceHref + "\">" + (typeof lwgT === "function" ? lwgT("practiceChart") : "") + "</a></div>";
    drawMiniChart(body.querySelector("canvas.mini"), MathH.chartWindow(candles, fetchedAt, 3), [
      { label: t("linePrevH"), value: prev && prev.high, color: "#F59E0B" },
      { label: t("linePrevL"), value: prev && prev.low, color: "#F59E0B" }
    ]);
    wireStale(el, function () { loadRefCard(r); });
  }
  async function loadRefCard(r) {
    var el = document.querySelector('.rcard[data-ref="' + r.id + '"] .m-body');
    if (!el) return;
    showLoading(el);
    try {
      var candles = ST ? await ST.withTimeout(fetchRefCandles(r.id), 12000) : await fetchRefCandles(r.id);
      if (!candles.length) throw new Error("no data");
      renderRefCard(r, candles, Date.now());
    } catch (e) {
      if (!ST) { el.innerHTML = "<p class=\"err\">" + t("loadFail") + "</p>"; return; }
      ST.show(el, "error", { source: refSourceName(r.id), onRetry: function () { loadRefCard(r); } });
    }
  }
  function bootRef() {
    var box = document.getElementById("refGrid");
    if (!box) return;
    if (!Ref || typeof LotwiseBrokers === "undefined") { box.closest("section").hidden = true; return; }
    box.innerHTML = REF_MARKETS.map(function (r) {
      return "<article class=\"rcard\" data-ref=\"" + r.id + "\"><h2>" + r.label + "</h2><div class=\"m-body\"></div></article>";
    }).join("");
    return Promise.all(REF_MARKETS.map(loadRefCard));
  }

  async function loadMarket(mkt) {
    var now = Date.now();
    var daily = await fetchCandles(mkt, "1D", 45);
    var candles1d = daily.candles;
    if (candles1d.length && candles1d[0].t > now - 40 * 86400000) {
      candles1d = await fetchMoreHistory(mkt, "1D", candles1d[0].t, candles1d);
    }
    var hourly = await fetchCandles(mkt, "1H", 100);
    var c1h = hourly.candles;
    var source = daily.source;
    var last = c1h.length ? c1h[c1h.length - 1].c : (candles1d.length ? candles1d[candles1d.length - 1].c : null);
    var funding = await fetchFunding(mkt);
    return {
      now: now,
      lastT: c1h.length ? c1h[c1h.length - 1].t : NaN,
      last: last,
      source: source,
      changePct: MathH.changeSinceUtcMidnight(c1h.length ? c1h : candles1d, last, now),
      prevDay: MathH.prevDayStats(candles1d, now),
      week: MathH.weekStats(candles1d, now),
      month: MathH.monthStats(candles1d, now),
      sessions: MathH.sessionStats(c1h, now),
      chart: MathH.chartWindow(c1h, now, 3),
      funding: funding
    };
  }

  function renderCalendar() {
    var box = document.getElementById("calBox");
    if (!box || !Cal) return;
    var now = Date.now();
    var today = Cal.filterToday(now);
    var week = Cal.filterThisWeek(now);
    var next = Cal.nextImportant(now);
    var expl = (Cal.explain[lang] || Cal.explain.en);

    var html = "";
    html += "<p class=\"cal-note\">" + t("calDisclaimer").replace("%s", Cal.asOf) + "</p>";
    if (next) {
      var left = Date.parse(next.utc) - now;
      html += "<div class=\"cal-next\"><strong>" + t("nextEvent") + "</strong> " + eventLabel(next) +
        " · " + fmtLocal(next.utc) + " · " + countdown(left) +
        "<div class=\"explain\">" + (expl[next.kind] || "") + "</div></div>";
    }
    html += "<h3>" + t("today") + "</h3>";
    html += listEvents(today, expl) || "<p class=\"muted\">" + t("noneToday") + "</p>";
    html += "<h3>" + t("thisWeekCal") + "</h3>";
    html += listEvents(week, expl) || "<p class=\"muted\">" + t("noneWeek") + "</p>";
    box.innerHTML = html;
  }

  function listEvents(list, expl) {
    if (!list || !list.length) return "";
    return "<ul class=\"cal-list\">" + list.map(function (e) {
      return "<li><span class=\"imp " + e.importance + "\">" + importanceLabel(e.importance) + "</span> " +
        "<strong>" + eventLabel(e) + "</strong> · " + fmtLocal(e.utc) +
        " <a href=\"" + escAttr(e.sourceUrl) + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + escAttr(e.source) + "</a>" +
        "<div class=\"explain\">" + (expl[e.kind] || "") + "</div></li>";
    }).join("") + "</ul>";
  }

  var FOLLOW_COINS = [
    { id: "ETH", okx: "ETH" },
    { id: "SOL", okx: "SOL" },
    { id: "XRP", okx: "XRP" },
    { id: "BNB", okx: "BNB" },
    { id: "DOGE", okx: "DOGE" },
    { id: "ADA", okx: "ADA" },
    { id: "LINK", okx: "LINK" },
    { id: "PEPE", okx: "PEPE" },
    { id: "SHIB", okx: "SHIB" },
    { id: "WIF", okx: "WIF" },
    { id: "BONK", okx: "BONK" }
  ];

  function newsPath() {
    return lang === "en" ? "/news/" : "/" + lang + "/news/";
  }

  function corrWordLabel(word) {
    if (word === "strong") return t("corrStrong");
    if (word === "medium") return t("corrMedium");
    if (word === "weak") return t("corrWeak");
    return "—";
  }

  function fmtCorr(r) {
    if (r == null || !isFinite(r)) return "—";
    return fmtNumber(r, 2);
  }

  function fmtBeta(b) {
    if (b == null || !isFinite(b)) return "—";
    return fmtNumber(b, 2);
  }

  function drawScatter(canvas, points, betaVal) {
    if (!canvas || !points || !points.length) return;
    var ctx = canvas.getContext("2d");
    var w = canvas.width = canvas.clientWidth || 280;
    var h = canvas.height = 160;
    ctx.clearRect(0, 0, w, h);
    var pad = 18;
    var xs = points.map(function (p) { return p.x; });
    var ys = points.map(function (p) { return p.y; });
    var minX = Math.min.apply(null, xs.concat([0]));
    var maxX = Math.max.apply(null, xs.concat([0]));
    var minY = Math.min.apply(null, ys.concat([0]));
    var maxY = Math.max.apply(null, ys.concat([0]));
    if (minX === maxX) { minX -= 1; maxX += 1; }
    if (minY === maxY) { minY -= 1; maxY += 1; }
    function X(v) { return pad + ((v - minX) / (maxX - minX)) * (w - pad * 2); }
    function Y(v) { return h - pad - ((v - minY) / (maxY - minY)) * (h - pad * 2); }
    ctx.strokeStyle = "#2A3630";
    ctx.beginPath();
    ctx.moveTo(pad, Y(0)); ctx.lineTo(w - pad, Y(0));
    ctx.moveTo(X(0), pad); ctx.lineTo(X(0), h - pad);
    ctx.stroke();
    ctx.fillStyle = "#7FE0B0";
    points.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(X(p.x), Y(p.y), 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
    if (betaVal != null && isFinite(betaVal)) {
      ctx.strokeStyle = "#F59E0B";
      ctx.beginPath();
      ctx.moveTo(X(minX), Y(betaVal * minX));
      ctx.lineTo(X(maxX), Y(betaVal * maxX));
      ctx.stroke();
    }
  }

  function drawUpDownBars(canvas, avgUp, avgDown) {
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var w = canvas.width = canvas.clientWidth || 280;
    var h = canvas.height = 160;
    ctx.clearRect(0, 0, w, h);
    var vals = [avgUp == null ? 0 : avgUp, avgDown == null ? 0 : avgDown];
    var maxAbs = Math.max(1, Math.abs(vals[0]), Math.abs(vals[1]));
    var mid = h / 2;
    var bw = Math.min(64, w * 0.28);
    var gap = bw * 1.4;
    var cx = w / 2 - gap / 2;
    [[vals[0], "#35C982"], [vals[1], "#EF4444"]].forEach(function (pair, i) {
      var v = pair[0];
      var color = pair[1];
      var barH = (Math.abs(v) / maxAbs) * (h * 0.38);
      var x = cx + i * gap - bw / 2;
      ctx.fillStyle = color;
      if (v >= 0) ctx.fillRect(x, mid - barH, bw, Math.max(2, barH));
      else ctx.fillRect(x, mid, bw, Math.max(2, barH));
      ctx.fillStyle = "#E4E8E5";
      ctx.font = "11px Inter,system-ui,sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(fmtPct(v), x + bw / 2, v >= 0 ? mid - barH - 6 : mid + barH + 14);
    });
    ctx.strokeStyle = "#2A3630";
    ctx.beginPath();
    ctx.moveTo(16, mid); ctx.lineTo(w - 16, mid); ctx.stroke();
  }

  async function loadDailySeries(okxId) {
    var mkt = { id: okxId, okx: okxId, binance: null, kind: "crypto" };
    var daily = await fetchCandles(mkt, "1D", 100);
    var candles = daily.candles || [];
    if (candles.length && candles[0].t > Date.now() - 100 * 86400000) {
      candles = await fetchMoreHistory(mkt, "1D", candles[0].t, candles);
    }
    return candles;
  }

  function showLoading(el) {
    if (el && ST) el.innerHTML = ST.loadingHtml(t("loading"));
  }
  function showFail(el, retry) {
    if (!el) return;
    if (!ST) { el.innerHTML = "<p class=\"err\">" + t("loadFail") + "</p>"; return; }
    ST.show(el, "error", { source: SOURCE, onRetry: retry });
  }

  async function renderCorrelation() {
    var box = document.getElementById("corrBox");
    if (!box || !MathH || !MathH.btcFollowStats) return;
    showLoading(box);
    try {
      var btc = await loadDailySeries("BTC");
      var html = "<div class=\"corr-grid\">";
      var cards = [];
      for (var i = 0; i < FOLLOW_COINS.length; i++) {
        var c = FOLLOW_COINS[i];
        try {
          var series = await loadDailySeries(c.okx);
          var s30 = MathH.btcFollowStats(btc, series, 30);
          var s90 = MathH.btcFollowStats(btc, series, 90);
          cards.push({ id: c.id, s30: s30, s90: s90 });
        } catch (e) {
          /* skip unavailable */
        }
      }
      if (!cards.length) {
        showFail(box, renderCorrelation);
        return;
      }
      cards.forEach(function (card, idx) {
        var s30 = card.s30;
        var s90 = card.s90;
        var strength = MathH.betaStrength ? MathH.betaStrength(s30.beta) : "na";
        var betaCopy = strength === "stronger" ? t("betaStronger")
          : strength === "weaker" ? t("betaWeaker")
          : strength === "similar" ? t("betaSimilar")
          : "—";
        var upLine = "BTC Ø " + fmtPct(s30.avgUpBtc) + " · " + card.id + " Ø " + fmtPct(s30.avgUp);
        var downLine = "BTC Ø " + fmtPct(s30.avgDownBtc) + " · " + card.id + " Ø " + fmtPct(s30.avgDown);
        html += "<article class=\"ccard\" data-corr=\"" + card.id + "\"><h3>" + card.id + "/USDT</h3>" +
          "<div class=\"row\"><span>" + t("corr30") + "</span><span>" + corrWordLabel(s30.corrWord) + " (" + fmtCorr(s30.corr) + ")</span></div>" +
          "<div class=\"row\"><span>" + t("corr90") + "</span><span>" + corrWordLabel(s90.corrWord) + " (" + fmtCorr(s90.corr) + ")</span></div>" +
          "<div class=\"row\"><span>" + t("beta30") + "</span><span>" + (s30.beta == null ? "—" : fmtBeta(s30.beta)) + "</span></div>" +
          "<p class=\"muted\" style=\"margin:4px 0 8px;font-size:13px\">" + betaCopy + "</p>" +
          "<div class=\"row\"><span>" + t("onBtcUp") + "</span><span class=\"num\">" + upLine + "</span></div>" +
          "<div class=\"row\"><span>" + t("onBtcDown") + "</span><span class=\"num\">" + downLine + "</span></div>" +
          "<div class=\"corr-charts\">" +
          "<canvas class=\"sc\" aria-label=\"scatter\"></canvas>" +
          "<canvas class=\"bd\" aria-label=\"up down bars\"></canvas>" +
          "</div>" +
          "<p class=\"muted\" style=\"margin:6px 0 0;font-size:12px\">" + t("scatterCaption") + " · " + t("barsCaption") + "</p>" +
          "</article>";
      });
      html += "</div>";
      box.innerHTML = html;
      cards.forEach(function (card) {
        var el = box.querySelector('[data-corr="' + card.id + '"]');
        if (!el) return;
        drawScatter(el.querySelector("canvas.sc"), card.s30.points, card.s30.beta);
        drawUpDownBars(el.querySelector("canvas.bd"), card.s30.avgUp, card.s30.avgDown);
      });
    } catch (e) {
      showFail(box, renderCorrelation);
    }
  }

  function renderHeadlines(mkt, items, newsApi) {
    var el = document.querySelector('[data-market="' + mkt.id + '"] .m-body');
    if (!el || !newsApi) return;
    var langs = [lang, "en"].filter(function (x, i, a) { return a.indexOf(x) === i; });
    var list = newsApi.headlinesForMarket(items, mkt.id, 3, { langs: langs });
    var emptyMsg = (mkt.id === "XAU" || mkt.id === "XAG") ? t("noGoldNews") : t("noCryptoNews");
    var html = "<div class=\"m-news\"><h3>" + t("headlines") + "</h3>";
    if (!list.length) {
      html += "<p class=\"muted\">" + emptyMsg + "</p>";
    } else {
      html += "<ul class=\"news-list\">";
      list.forEach(function (it) { html += newsApi.itemHtml(it, Date.now(), { topics: false }); });
      html += "</ul>";
    }
    html += "<a class=\"more\" href=\"" + newsPath() + "\">" + t("moreNews") + "</a></div>";
    el.insertAdjacentHTML("beforeend", html);
  }

  async function boot() {
    if (!MathH) {
      document.getElementById("marketsRoot").innerHTML = "<p class=\"err\">math missing</p>";
      return;
    }
    renderFxToggle();
    MARKETS.forEach(function (mk) { showLoading(document.querySelector('.mcard[data-market="' + mk.id + '"] .m-body')); });
    for (var j = 0; j < MARKETS.length; j++) {
      var card = document.querySelector('.mcard[data-market="' + MARKETS[j].id + '"] h2');
      if (card) card.textContent = marketTitle(MARKETS[j]);
    }
    renderCalendar();
    renderCorrelation();
    bootRef();
    setInterval(checkAllStale, 60000);
    var newsApi = typeof LotwiseNews !== "undefined" ? LotwiseNews : null;
    var newsItems = [];
    if (newsApi) {
      try {
        var payload = await newsApi.loadNews();
        newsItems = payload.items || [];
        var staleEl = document.getElementById("newsStale");
        if (staleEl) staleEl.hidden = !newsApi.isStale(payload.fetchedAt);
        // Prefer page-lang translations for relative time on markets
        if (window.LOTWISE_MARKETS_I18N && window.LOTWISE_MARKETS_I18N[lang]) {
          window.LOTWISE_NEWS_I18N = window.LOTWISE_NEWS_I18N || {};
          window.LOTWISE_NEWS_I18N[lang] = Object.assign({}, window.LOTWISE_NEWS_I18N[lang] || {}, {
            justNow: t("justNow"),
            minsAgo: t("minsAgo"),
            hoursAgo: t("hoursAgo"),
            daysAgo: t("daysAgo")
          });
        }
      } catch (e) {
        newsItems = [];
      }
    }
    lastNews = { items: newsItems, api: newsApi };
    await Promise.all(MARKETS.map(function (m) { return loadCard(m); }));
  }

  var lastNews = { items: [], api: null };
  async function loadCard(m) {
    var el = document.querySelector('.mcard[data-market="' + m.id + '"] .m-body');
    showLoading(el);
    try {
      var data = ST ? await ST.withTimeout(loadMarket(m), 15000) : await loadMarket(m);
      renderCard(m, data);
      renderHeadlines(m, lastNews.items, lastNews.api);
    } catch (e) {
      renderCard(m, { error: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
