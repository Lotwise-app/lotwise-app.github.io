/* Lotwise v4.3.0 – order flow & volume on /trade/ (Live and Replay). Everything is off by default.
   - Volume profile (visible candles, POC, 70 % value area) and session VWAP with ±1σ/±2σ – from candles, so Replay
     shows only what was known at the current candle.
   - Footprint (aggressive sells × buys per price) and Delta/CVD – from the public Binance Futures trade stream; live only.
   - Order book pane – public Binance Futures depth (20 levels); live only.
   - Sub-panes: at most 2 on a phone.
   - Strategy tester card: a simple rule on the loaded candles (src/orderflow.js), honest about costs and uncertainty.
   Source + time next to every number. Learning aid – a model's reading, never a signal. */
(function () {
  "use strict";
  if (typeof chart === "undefined" || typeof LotwiseOF === "undefined" || typeof LotwiseOFI18n === "undefined") return;
  var OF = LotwiseOF, t = LotwiseOFI18n.t;
  var cv = chart.cv || document.getElementById("chart");
  var box = cv && cv.closest ? cv.closest(".chartbox") : null;
  var wrapEl = cv && cv.parentNode;
  if (!cv || !box || !wrapEl) return;
  var FEEDS = typeof LotwiseOFFeeds !== "undefined" ? LotwiseOFFeeds : null;
  function feed() { return FEEDS ? FEEDS.get(exId()) : null; }
  function srcName() { var f = feed(); return f ? f.name : ""; }
  var KEYS = ["vp", "vwap", "fp", "cvd", "book"], PANES = ["cvd", "book"];
  var cfg = { vp: false, vwap: false, fp: false, cvd: false, book: false };
  try { var raw = JSON.parse(localStorage.getItem("lw_of") || "null"); if (raw && typeof raw === "object") KEYS.forEach(function (k) { cfg[k] = !!raw[k]; }); } catch (e) {}
  function save() { try { localStorage.setItem("lw_of", JSON.stringify(cfg)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function isPhone() { return window.innerWidth < 700; }
  function liveMode() { return typeof mode === "undefined" || mode === "live"; }
  function exId() { var e = document.getElementById("ex"); return e ? e.value : ""; }
  function exName() { var e = document.getElementById("ex"); var o = e && e.options[e.selectedIndex]; return o ? o.textContent : exId(); }
  function sym() { var s = document.getElementById("sym"); return s ? s.value : ""; }
  function tfMs() { try { return Paper.TF_MS[tf()] || 60000; } catch (e) { return 60000; } }
  function clock(ms) { try { return typeof fmtTime === "function" ? fmtTime(ms, false) : new Date(ms).toISOString().slice(11, 19); } catch (e) { return "—"; } }
  function when(ms) { try { return typeof fmtTime === "function" ? fmtTime(ms, true) : new Date(ms).toISOString(); } catch (e) { return "—"; } }
  function dec() { try { return typeof pd === "function" ? pd() : 2; } catch (e) { return 2; } }
  function fx(x, d) { return x == null || !isFinite(x) ? "—" : Number(x).toLocaleString(document.documentElement.lang || "en", { minimumFractionDigits: d == null ? dec() : d, maximumFractionDigits: d == null ? dec() : d }); }
  function qty(x) { var a = Math.abs(x); return a >= 1000 ? fx(x / 1000, 1) + "k" : fx(x, a >= 100 ? 0 : a >= 1 ? 1 : 3); }

  /* ---------------------------------------------------------------- menu */
  var menu = document.createElement("details");
  menu.className = "of-menu"; menu.id = "ofMenu";
  menu.innerHTML = '<summary id="ofMenuL"></summary><div class="of-list">' +
    KEYS.map(function (k) { return '<label class="learn-toggle"><input type="checkbox" id="of_' + k + '" data-of="' + k + '"> <span id="of_' + k + 'L"></span></label>'; }).join("") +
    '<p class="hint of-note" id="ofNote"></p></div>';
  var learnBar = document.querySelector(".learn-bar");
  if (learnBar && learnBar.parentNode) learnBar.parentNode.insertBefore(menu, learnBar.nextSibling);
  else box.insertBefore(menu, wrapEl);
  var msg = document.createElement("p"); msg.className = "hint of-msg"; msg.id = "ofMsg"; msg.hidden = true;
  var panes = document.createElement("div"); panes.className = "of-panes"; panes.id = "ofPanes";
  panes.innerHTML = PANES.map(function (k) {
    return '<div class="of-pane" id="ofPane_' + k + '" hidden><div class="of-pane-h"><b id="ofPaneT_' + k + '"></b> <span class="of-src" id="ofSrc_' + k + '"></span></div><canvas id="ofCv_' + k + '"></canvas><p class="hint of-pane-msg" id="ofPaneMsg_' + k + '" hidden></p></div>';
  }).join("");
  wrapEl.parentNode.insertBefore(msg, wrapEl.nextSibling);
  wrapEl.parentNode.insertBefore(panes, msg.nextSibling);

  function texts() {
    document.getElementById("ofMenuL").textContent = t("ofMenu");
    KEYS.forEach(function (k) { document.getElementById("of_" + k + "L").textContent = t(k); });
    document.getElementById("ofNote").textContent = t("ofNote");
    document.getElementById("ofPaneT_cvd").textContent = t("cvd");
    document.getElementById("ofPaneT_book").textContent = t("book");
    testerTexts();
  }
  KEYS.forEach(function (k) {
    var el = document.getElementById("of_" + k);
    el.checked = cfg[k];
    el.addEventListener("change", function () {
      cfg[k] = el.checked;
      if (el.checked && PANES.indexOf(k) >= 0) limitPanes(k);
      save(); sync(); chart.draw();
    });
  });
  /* At most 2 sub-panes on a phone: the oldest other pane is switched off with a note. */
  var paneOrder = PANES.filter(function (k) { return cfg[k]; });
  function limitPanes(k) {
    paneOrder = paneOrder.filter(function (x) { return x !== k && cfg[x]; }); paneOrder.push(k);
    var max = isPhone() ? 2 : 3;
    while (paneOrder.length > max) {
      var off = paneOrder.shift(); cfg[off] = false; document.getElementById("of_" + off).checked = false;
      say(t("maxPanes", { name: t(off) }));
    }
  }
  function say(s) { msg.textContent = s || ""; msg.hidden = !s; }

  /* ------------------------------------------- public streams (v4.3: Binance Futures, OKX, Bitget, Gate – orderflow-feeds.js) */
  var streams = { trade: null, depth: null }, pings = { trade: 0, depth: 0 }, fp = null, fpKey = "", fpSince = 0, book = null, bookAt = 0, tradeAt = 0;
  // v5.1: while a stream connects/collects the pane shows "collecting data (m:ss)"; only after a real failure "not available"
  var depthSince = 0, fails = { trade: 0, depth: 0 }, bookVia = "", restAt = 0, restBusy = false;
  var WAIT_MS = 60000, REST_AFTER = 8000, REST_EVERY = 5000;
  function mmss(ms) { var x = Math.max(0, Math.floor(ms / 1000)); return Math.floor(x / 60) + ":" + (x % 60 < 10 ? "0" : "") + (x % 60); }
  /** message for a pane that has no data yet: counter while waiting, honest "not available" (+ region hint) after that */
  function waitMsg(k, since) {
    var el = Date.now() - (since || Date.now());
    if (el < WAIT_MS) return t("gathering", { s: mmss(el) });
    return fails[k] >= 2 ? t("regionHint", { ex: exName() }) : t("unavailable");
  }
  /** contract size of the perpetual (OKX, Gate trade in contracts) from data/symbols.json; null = unknown */
  function contract() {
    var f = feed(); if (!f || !f.needsContract) return 1;
    try {
      var st = typeof LotwiseSymbols !== "undefined" ? LotwiseSymbols.current() : null;
      if (!st && typeof LotwiseSymbols !== "undefined") LotwiseSymbols.load().then(function () { sync(); }, function () {});
      var p = st ? st.perp(exId(), sym()) : null, c = p ? Number(p.contract) : NaN;
      return c > 0 ? c : null;
    } catch (e) { return null; }
  }
  /** order flow possible on this exchange: a public feed exists and (for contract markets) the contract size is known */
  function feedOk() { var f = feed(); return !!f && contract() != null; }
  function needTrades() { return (cfg.fp || cfg.cvd) && liveMode() && feedOk(); }
  function needDepth() { return cfg.book && liveMode() && feedOk(); }
  function close(k) {
    var s = streams[k]; if (s) { try { s.onmessage = null; s.onclose = null; s.close(); } catch (e) {} } streams[k] = null;
    if (pings[k]) { clearInterval(pings[k]); pings[k] = 0; }
  }
  function open(k, kind, onmsg) {
    close(k);
    var f = feed(), base = sym(), s, ctx = { contract: contract() }, state = {};
    if (!f || ctx.contract == null) return;
    try { s = new WebSocket(f.url(base, kind)); } catch (e) { return; }
    streams[k] = s; s.__lw = k; s.__feed = f.name;
    var sub = f.sub(base, kind);
    s.onopen = function () {
      if (streams[k] !== s) return;
      try { if (sub) s.send(sub); } catch (e) {}
      if (f.ping) pings[k] = setInterval(function () { try { if (streams[k] === s) s.send(typeof f.ping.msg === "function" ? f.ping.msg() : f.ping.msg); } catch (e) {} }, f.ping.every);
    };
    s.onmessage = function (ev) { if (streams[k] !== s) return; try { onmsg(f, ev.data, ctx, state); } catch (e) {} };
    s.onclose = function () { if (streams[k] === s) { if (k === "depth" ? !book : !fp) fails[k]++; close(k); setTimeout(sync, 3000); } };
  }
  function tickFor(p) {
    var raw = p * 0.0004, m = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), f = raw / m;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * m;
  }
  var lastKey = "";
  /** v4.3: volume profile on → the chart gets a column on the right for it (the candle area gets narrower) */
  // v5.1: on a phone the profile column is at most 15 % of the chart width
  function sideCol() { var w = cfg.vp ? (isPhone() ? Math.min(44, Math.floor((chart.cv.clientWidth || 400) * 0.15)) : 72) : 0; if ((chart.sideCol || 0) !== w) { chart.sideCol = w; chart.draw(); } }
  function sync() {
    sideCol();
    // market, mode or timeframe changed → old data no longer belongs to the chart; switching one layer never resets another
    var key = [exId(), sym(), liveMode() ? "L" : "R", tf()].join("|");
    var wantT = needTrades(), wantD = needDepth();
    if (key !== lastKey) {
      lastKey = key;
      close("trade"); close("depth"); fp = null; book = null;
      fpSince = 0; depthSince = 0; fails.trade = 0; fails.depth = 0; bookVia = ""; restAt = 0;
    }
    if (!wantT && fp) fp = null;
    if (!wantD && book) book = null;
    if (!wantT) fpSince = 0;
    if (!wantD) { depthSince = 0; bookVia = ""; }
    if (wantT && !streams.trade) {
      if (!fpSince) fpSince = Date.now(); tradeAt = 0;
      open("trade", "trade", function (f, raw, ctx) {
        var list = (f.trades(raw, ctx) || []).filter(FEEDS.valid); if (!list.length) return;
        if (!fp) { fp = OF.footprint(tfMs(), tickFor(list[0].p)); fpKey = key; }
        list.forEach(function (x) { fp.add(x); }); fp.trim(400); tradeAt = Date.now(); drawPanes(); schedule();
      });
    }
    if (!wantT) close("trade");
    if (wantD && !streams.depth) {
      if (!depthSince) depthSince = Date.now();
      open("depth", "book", function (f, raw, ctx, state) {
        var r = f.book(raw, ctx, state); if (!r || !r.b.length || !r.a.length) return;
        book = OF.bookStats(r.b, r.a, 1); bookAt = Date.now(); bookVia = "ws"; fails.depth = 0; drawPanes(); schedule();
      });
    }
    if (wantD) restBook(key);
    if (!wantD) close("depth");
    // panes + honest notes
    var phoneShown = 0;
    PANES.forEach(function (k) {
      var on = cfg[k] && (!isPhone() || ++phoneShown <= 2);
      document.getElementById("ofPane_" + k).hidden = !on;
    });
    var note = "";
    if ((cfg.fp || cfg.cvd || cfg.book) && !liveMode()) note = t("liveOnly");
    else if ((cfg.fp || cfg.cvd || cfg.book) && !feedOk()) note = t(feed() ? "contractUnknown" : "feedNone", { ex: exName() });
    say(note);
  }
  /** public REST snapshot (OKX) when the WebSocket book has been silent for a few seconds – same numbers, polled */
  function restBook(key) {
    var f = feed(), now = Date.now();
    if (!f || !f.rest || !f.rest.book || restBusy || typeof fetch !== "function") return;
    if (now - (book && bookVia === "ws" ? bookAt : depthSince) < REST_AFTER || now - restAt < REST_EVERY) return;
    var ctx = { contract: contract() }; if (ctx.contract == null) return;
    restBusy = true; restAt = now;
    fetch(f.rest.book(sym()), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      restBusy = false; if (key !== lastKey || !needDepth()) return;
      if (book && bookVia === "ws" && Date.now() - bookAt < REST_AFTER) return;
      var r = j && f.rest.parse(j, ctx); if (!r || !r.b.length || !r.a.length) return;
      book = OF.bookStats(r.b, r.a, 1); bookAt = Date.now(); bookVia = "rest"; drawPanes(); schedule();
    }, function () { restBusy = false; });
  }
  var pending = false;
  function schedule() { if (pending) return; pending = true; requestAnimationFrame(function () { pending = false; chart.draw(); }); }
  setInterval(function () { sync(); if (cfg.cvd || cfg.book) drawPanes(); }, 2000);

  /* ---------------------------------------------------------------- drawing on the price chart */
  var vwCache = { k: "", v: null };
  function vwapSeries() {
    var d = chart.data, n = d.length, k = n ? n + "|" + d[0].t + "|" + d[n - 1].t + "|" + d[n - 1].c + "|" + d[n - 1].v : "";
    if (k !== vwCache.k) vwCache = { k: k, v: OF.vwap(d) };
    return vwCache.v;
  }
  function layer(g, geo) {
    if (!geo || !chart.data.length) return;
    var d = chart.data;
    if (cfg.vwap) {
      var w = vwapSeries(), lines = [["vwap", "rgba(250,204,21,.95)", []], ["up1", "rgba(250,204,21,.55)", [4, 3]], ["dn1", "rgba(250,204,21,.55)", [4, 3]], ["up2", "rgba(250,204,21,.3)", [2, 4]], ["dn2", "rgba(250,204,21,.3)", [2, 4]]];
      lines.forEach(function (L) {
        g.strokeStyle = L[1]; g.lineWidth = L[0] === "vwap" ? 1.6 : 1; g.setLineDash(L[2]); g.beginPath();
        var pen = false;
        for (var i = geo.first; i <= Math.min(geo.last, d.length - 1); i++) {
          var v = w[i] && w[i][L[0]];
          var newDay = i > 0 && Math.floor(d[i].t / 86400000) !== Math.floor(d[i - 1].t / 86400000);
          if (v == null || !isFinite(v)) { pen = false; continue; }
          var x = geo.xOf(i), y = geo.y(v);
          if (!pen || newDay) { g.moveTo(x, y); pen = true; } else g.lineTo(x, y);
        }
        g.stroke();
      });
      g.setLineDash([]); g.lineWidth = 1;
      var li = Math.min(geo.last, d.length - 1), lw = w[li];
      if (lw && geo.label && isFinite(lw.vwap)) {
        var vy = geo.y(lw.vwap), vx = geo.xOf(li);
        geo.label({ text: "VWAP", bx: Math.min(geo.pw - 48, vx - 44), by: vy - (geo.lh || 16) - 3, ax: vx, ay: vy, dir: -1, prio: 3, order: li, col: (window.LotwiseClean ? LotwiseClean.COLORS.vwap : "#FACC15"), cat: "of" });
      }
    }
    if (cfg.vp) {
      // v4.3: the profile has its own column right of the candles (chart.sideCol) – it never covers a candle
      var vp = OF.volumeProfile(d, geo.first, Math.min(geo.last, d.length - 1), isPhone() ? 24 : 40);
      var col0 = geo.pw, colW = geo.side || 0;
      if (vp && vp.total > 0 && colW > 0) {
        var maxV = 0; vp.bins.forEach(function (b) { maxV = Math.max(maxV, b.v); });
        var pb = geo.priceBottom || geo.ph, wMax = colW - 4;
        g.save(); g.beginPath(); g.rect(col0, 0, colW, pb); g.clip();
        g.fillStyle = "rgba(148,163,184,.05)"; g.fillRect(col0, 0, colW, pb);
        vp.bins.forEach(function (b, i) {
          var y0 = geo.y(b.p1), y1 = geo.y(b.p0), h = Math.max(1, y1 - y0 - 1), w2 = maxV > 0 ? wMax * b.v / maxV : 0;
          g.fillStyle = i === vp.poc ? "rgba(248,250,252,.75)" : b.inVa ? "rgba(148,163,184,.45)" : "rgba(148,163,184,.2)";
          g.fillRect(col0 + 2, y0, w2, h);
        });
        g.font = "600 " + (geo.fs || 11) + "px ui-monospace,Menlo,monospace"; g.textBaseline = "middle";
        var used = [];
        [["POC", vp.pocPrice, "rgba(248,250,252,.95)"], ["VAH", vp.vah, "rgba(203,213,225,.85)"], ["VAL", vp.val, "rgba(203,213,225,.85)"]].forEach(function (L) {
          var y = Math.round(geo.y(L[1])) + 0.5; if (y < 2 || y > pb - 2) return;
          g.strokeStyle = L[2]; g.setLineDash(L[0] === "POC" ? [] : [3, 3]); g.beginPath(); g.moveTo(col0, y); g.lineTo(col0 + colW, y); g.stroke(); g.setLineDash([]);
          var ty = y + (L[0] === "VAL" ? 8 : -8);
          if (used.some(function (u) { return Math.abs(u - ty) < (geo.fs || 11) + 2; })) return; // no overlapping column labels
          used.push(ty);
          g.fillStyle = L[2]; g.fillText(L[0], col0 + colW - g.measureText(L[0]).width - 2, ty);
        });
        g.restore(); g.textBaseline = "middle";
        chart._ofVp = vp;
      } else chart._ofVp = vp && vp.total > 0 ? vp : null;
    } else chart._ofVp = null;
    if (cfg.fp && fp && liveMode()) {
      var ms = tfMs(), lv = 0;
      for (var i = geo.first; i <= Math.min(geo.last, d.length - 1); i++) {
        var c = fp.candle(Math.floor(d[i].t / ms) * ms); if (!c) continue;
        lv++;
        var x = geo.xOf(i), bw = chart.bw;
        if (bw >= 46) {
          g.font = "10px ui-monospace,Menlo,monospace";
          c.levels.forEach(function (L) {
            var y = geo.y(L.p + fp.tick / 2); if (y < 0 || y > geo.ph) return;
            var s = qty(L.sell) + "×" + qty(L.buy);
            g.fillStyle = L.buyImb ? "#35C982" : L.sellImb ? "#F87171" : L.p === c.poc ? "#F472B6" : "rgba(226,232,240,.85)";
            g.fillText(s, x - g.measureText(s).width / 2, y + 3);
          });
        }
        var dy = geo.y(Math.min(d[i].l, d[i].o, d[i].c)) + 14;
        if (bw >= 16 && dy < geo.ph) { g.font = "600 10px ui-monospace,Menlo,monospace"; var ds = (c.delta > 0 ? "+" : "") + qty(c.delta); g.fillStyle = c.delta >= 0 ? "#35C982" : "#F87171"; g.fillText(ds, x - g.measureText(ds).width / 2, dy); }
        else { g.fillStyle = c.delta >= 0 ? "#35C982" : "#F87171"; g.fillRect(x - 1.5, Math.min(geo.ph - 4, dy - 6), 3, 3); }
      }
      chart._ofFpCandles = lv;
    }
    drawPanes();
  }
  chart.layers = chart.layers || [];
  chart.layers.push(layer);
  window.addEventListener("resize", sideCol);

  /* ---------------------------------------------------------------- sub-panes */
  function sizeCv(c, h) {
    var dpr = window.devicePixelRatio || 1, W = c.clientWidth || cv.clientWidth;
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(h * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(h * dpr); c.style.height = h + "px"; }
    var g = c.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, h); return { g: g, W: W, H: h };
  }
  function paneMsg(k, s) { var p = document.getElementById("ofPaneMsg_" + k); p.textContent = s || ""; p.hidden = !s; }
  function drawPanes() {
    var H = isPhone() ? 70 : 90, geo = chart.geo;
    if (cfg.cvd && !document.getElementById("ofPane_cvd").hidden) {
      var C = sizeCv(document.getElementById("ofCv_cvd"), H), g = C.g;
      var src = document.getElementById("ofSrc_cvd");
      if (!liveMode() || !feedOk()) { paneMsg("cvd", liveMode() ? t(feed() ? "contractUnknown" : "feedNone", { ex: exName() }) : t("liveOnly")); src.textContent = ""; }
      else if (!fp || !geo) { paneMsg("cvd", waitMsg("trade", fpSince)); src.textContent = ""; }
      else {
        paneMsg("cvd", "");
        src.textContent = t("source", { src: srcName() + " " + feed().label.trade, time: clock(tradeAt) });
        var ms = tfMs(), d = chart.data, vals = [], maxA = 0, cum = 0, cmin = 0, cmax = 0;
        fp.cvd().forEach(function (r) { cum = r.cvd; });
        var cv2 = fp.cvd(), byT = {}; cv2.forEach(function (r) { byT[r.t] = r; });
        for (var i = geo.first; i <= Math.min(geo.last, d.length - 1); i++) {
          var r = byT[Math.floor(d[i].t / ms) * ms]; if (!r) continue;
          vals.push({ x: geo.xOf(i), d: r.delta, c: r.cvd }); maxA = Math.max(maxA, Math.abs(r.delta)); cmin = Math.min(cmin, r.cvd); cmax = Math.max(cmax, r.cvd);
        }
        var mid = H / 2, bwid = Math.max(1, chart.bw * 0.7);
        g.strokeStyle = "rgba(148,163,184,.3)"; g.beginPath(); g.moveTo(0, mid + .5); g.lineTo(geo.pw, mid + .5); g.stroke();
        vals.forEach(function (v) { var h = maxA > 0 ? (H / 2 - 6) * v.d / maxA : 0; g.fillStyle = v.d >= 0 ? "rgba(53,201,130,.75)" : "rgba(248,113,113,.75)"; g.fillRect(v.x - bwid / 2, h >= 0 ? mid - h : mid, bwid, Math.abs(h)); });
        if (vals.length > 1 && cmax > cmin) {
          g.strokeStyle = "#E2E8F0"; g.lineWidth = 1.4; g.beginPath();
          vals.forEach(function (v, j) { var y = H - 4 - (H - 8) * (v.c - cmin) / (cmax - cmin); if (j) g.lineTo(v.x, y); else g.moveTo(v.x, y); }); g.stroke(); g.lineWidth = 1;
        }
        g.fillStyle = "#CBD5E1"; g.font = "10px ui-monospace,Menlo,monospace"; g.fillText("CVD " + qty(cum), geo.pw + 4, 12);
        chart._ofCvd = vals.length;
      }
    }
    if (cfg.book && !document.getElementById("ofPane_book").hidden) {
      var B = sizeCv(document.getElementById("ofCv_book"), H), g2 = B.g, src2 = document.getElementById("ofSrc_book");
      if (!liveMode() || !feedOk()) { paneMsg("book", liveMode() ? t(feed() ? "contractUnknown" : "feedNone", { ex: exName() }) : t("liveOnly")); src2.textContent = ""; }
      else if (!book) { paneMsg("book", waitMsg("depth", depthSince)); src2.textContent = ""; }
      else {
        paneMsg("book", "");
        src2.textContent = t("source", { src: srcName() + " " + (bookVia === "rest" && feed().rest ? feed().rest.label : feed().label.book), time: clock(bookAt) });
        var lo = book.mid * 0.99, hi = book.mid * 1.01, Wp = Math.min(B.W, geo ? geo.pw : B.W) - 4;
        var X = function (p) { return 2 + Wp * (p - lo) / (hi - lo); };
        var qmax = 0; book.cumBids.concat(book.cumAsks).forEach(function (x) { if (x[0] >= lo && x[0] <= hi) qmax = Math.max(qmax, x[1]); });
        var Y = function (q) { return H - 16 - (H - 26) * (qmax > 0 ? q / qmax : 0); };
        [[book.cumBids, "rgba(53,201,130,.35)", "#35C982"], [book.cumAsks, "rgba(248,113,113,.35)", "#F87171"]].forEach(function (S) {
          var pts = S[0].filter(function (x) { return x[0] >= lo && x[0] <= hi; }); if (!pts.length) return;
          g2.fillStyle = S[1]; g2.strokeStyle = S[2]; g2.beginPath(); g2.moveTo(X(pts[0][0]), H - 16);
          pts.forEach(function (x) { g2.lineTo(X(x[0]), Y(x[1])); }); g2.lineTo(X(pts[pts.length - 1][0]), H - 16); g2.closePath(); g2.fill(); g2.stroke();
        });
        g2.fillStyle = "#CBD5E1"; g2.font = "10px ui-monospace,Menlo,monospace";
        var line = t("spread") + " " + fx(book.spread) + " (" + fx(book.spreadBps, 1) + " bps) · " + t("imb") + " " + (book.imbalance >= 0 ? "+" : "") + fx(book.imbalance * 100, 0) + " %";
        g2.fillText(line, 4, H - 4);
        if (book.walls.length) { var wl = t("walls") + ": " + book.walls.slice(0, 2).map(function (w) { return qty(w.qty) + " @ " + fx(w.price); }).join(" · "); g2.fillText(wl, 4, 10); }
        chart._ofBook = book;
      }
    }
  }

  /* ---------------------------------------------------------------- strategy tester */
  var tester = document.createElement("details");
  tester.className = "card of-tester"; tester.id = "ofTester";
  tester.innerHTML =
    '<summary><b id="otsT"></b></summary>' +
    '<p class="hint" id="otsLead"></p>' +
    '<div class="grid2 of-grid">' +
    '<label class="f"><span id="otsRuleL"></span><select id="otsRule"><option value="ma" id="otsRuleMa"></option><option value="breakout" id="otsRuleBo"></option><option value="vwap" id="otsRuleVw"></option></select></label>' +
    '<label class="f"><span id="otsSideL"></span><select id="otsSide"><option value="both" id="otsBoth"></option><option value="long" id="otsLong"></option><option value="short" id="otsShort"></option></select></label>' +
    '<label class="f ots-ma"><span id="otsFastL"></span><input id="otsFast" inputmode="numeric" value="20"></label>' +
    '<label class="f ots-ma"><span id="otsSlowL"></span><input id="otsSlow" inputmode="numeric" value="50"></label>' +
    '<label class="f ots-bo" hidden><span id="otsNL"></span><input id="otsN" inputmode="numeric" value="20"></label>' +
    '<label class="f"><span id="otsAtrL"></span><input id="otsAtr" inputmode="decimal" value="1.5"></label>' +
    '<label class="f"><span id="otsRrL"></span><input id="otsRr" inputmode="decimal" value="2"></label>' +
    '<label class="f"><span id="otsRiskL"></span><input id="otsRisk" inputmode="decimal" value="1"></label>' +
    '<label class="f"><span id="otsFeeL"></span><input id="otsFee" inputmode="decimal" value="0.05"></label>' +
    '<label class="f"><span id="otsSlipL"></span><input id="otsSlip" inputmode="decimal" value="0.02"></label>' +
    '</div><button type="button" class="btn primary" id="otsRun"></button>' +
    '<div id="otsOut" class="of-out" aria-live="polite"></div>' +
    '<p class="hint" id="otsDisc"></p>';
  box.appendChild(tester);
  function testerTexts() {
    var S = function (id, k) { var e = document.getElementById(id); if (e) e.textContent = t(k); };
    S("otsT", "tester"); S("otsLead", "testerLead"); S("otsRuleL", "rule"); S("otsRuleMa", "ruleMa"); S("otsRuleBo", "ruleBo"); S("otsRuleVw", "ruleVwap");
    S("otsSideL", "side"); S("otsBoth", "both"); S("otsLong", "longOnly"); S("otsShort", "shortOnly"); S("otsFastL", "fast"); S("otsSlowL", "slow"); S("otsNL", "nBars");
    S("otsAtrL", "atrMult"); S("otsRrL", "rr"); S("otsRiskL", "riskPct"); S("otsFeeL", "feePct"); S("otsSlipL", "slipPct"); S("otsRun", "run"); S("otsDisc", "disclaimer");
  }
  var ruleSel = document.getElementById("otsRule");
  ruleSel.addEventListener("change", function () {
    tester.querySelectorAll(".ots-ma").forEach(function (e) { e.hidden = ruleSel.value !== "ma"; });
    tester.querySelectorAll(".ots-bo").forEach(function (e) { e.hidden = ruleSel.value !== "breakout"; });
  });
  function num(id, def, lo, hi) { var v = Number(String(document.getElementById(id).value).replace(",", ".")); return isFinite(v) && v >= lo && v <= hi ? v : def; }
  function runTest() {
    var out = document.getElementById("otsOut");
    var d = chart.data || [], n = liveMode() ? d.length - 1 : d.length; // live: the forming candle is not used
    var c = d.slice(0, Math.max(0, n));
    var rule = ruleSel.value === "ma" ? { type: "ma", fast: Math.round(num("otsFast", 20, 2, 400)), slow: Math.round(num("otsSlow", 50, 3, 800)) }
      : ruleSel.value === "breakout" ? { type: "breakout", n: Math.round(num("otsN", 20, 2, 400)) } : { type: "vwap" };
    if (rule.type === "ma" && rule.fast >= rule.slow) rule.fast = Math.max(2, rule.slow - 1);
    var need = (rule.slow || rule.n || 20) + 20;
    if (c.length < need) { out.innerHTML = '<p class="hint">' + esc(t("tooFew", { n: need })) + "</p>"; return; }
    var opts = { side: document.getElementById("otsSide").value, atrMult: num("otsAtr", 1.5, 0.1, 20), rr: num("otsRr", 2, 0.1, 20), riskPct: num("otsRisk", 1, 0.01, 100),
      feePct: num("otsFee", 0.05, 0, 5), slipPct: num("otsSlip", 0.02, 0, 5), equity: 10000 };
    var t0 = performance.now(), r = OF.backtest(c, rule, opts), ms = performance.now() - t0, s = r.stats;
    chart._ofTest = { stats: s, ms: ms, trades: r.trades.length };
    var row = function (k, v) { return "<tr><th scope=\"row\">" + esc(t(k)) + "</th><td class=\"num\">" + v + "</td></tr>"; };
    var pct = function (x) { return x == null ? "—" : fx(x * 100, 1) + " %"; };
    var html = '<p class="hint">' + esc(t("candles", { n: c.length, from: when(c[0].t), to: when(c[c.length - 1].t) })) + "</p>" +
      '<div class="tbl-wrap"><table class="of-stats"><tbody>' +
      row("trades", fx(s.n, 0) + "<br><small>" + esc(t("longShort", { l: s.long, s: s.short })) + "</small>") +
      row("winRate", pct(s.winRate)) + row("avgR", s.avgR == null ? "—" : fx(s.avgR, 2)) +
      row("pf", s.profitFactor == null ? "—" : s.profitFactor === Infinity ? "∞" : fx(s.profitFactor, 2)) +
      row("ret", (s.returnPct >= 0 ? "+" : "") + fx(s.returnPct, 2) + " %<br><small>" + (s.net >= 0 ? "+" : "") + fx(s.net, 2) + " · " + esc(t("costs", { x: fx(s.fees, 2) })) + "</small>") +
      row("maxDD", fx(s.maxDDPct, 2) + " %") + "</tbody></table></div>" +
      (s.uncertain ? '<p class="hint">' + esc(t("uncertainN", { n: s.uncertain })) + "</p>" : "") +
      '<canvas id="otsCurve" height="80"></canvas>' +
      '<div class="tbl-wrap"><table class="of-trades"><thead><tr><th>#</th><th>' + esc(t("thSide")) + "</th><th>" + esc(t("thIn")) + "</th><th>" + esc(t("thOut")) + "</th><th>" + esc(t("thR")) + "</th><th>" + esc(t("thWhy")) + "</th></tr></thead><tbody>" +
      r.trades.slice(-30).map(function (x, i) {
        return "<tr><td>" + (r.trades.length - Math.min(30, r.trades.length) + i + 1) + "</td><td>" + x.side + "</td><td class=\"num\">" + fx(x.entry) + "</td><td class=\"num\">" + fx(x.exit) + "</td><td class=\"num " + (x.r >= 0 ? "pos" : "neg") + "\">" + fx(x.r, 2) + "</td><td>" + esc(t(x.reason === "stop" ? "rStop" : x.reason === "target" ? "rTarget" : "rEnd")) + (x.uncertain ? " *" : "") + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    out.innerHTML = html;
    var cc = document.getElementById("otsCurve"), C = sizeCv(cc, 80), g = C.g, eq = r.curve;
    if (eq.length > 1) {
      var lo2 = Infinity, hi2 = -Infinity; eq.forEach(function (p) { lo2 = Math.min(lo2, p.eq); hi2 = Math.max(hi2, p.eq); }); if (hi2 === lo2) hi2 = lo2 + 1;
      g.strokeStyle = "#35C982"; g.lineWidth = 1.5; g.beginPath();
      eq.forEach(function (p, j) { var x = 4 + (C.W - 8) * j / (eq.length - 1), y = 76 - 72 * (p.eq - lo2) / (hi2 - lo2); if (j) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke();
    }
    try { window.LotwiseStats && LotwiseStats.event("strategy-test"); } catch (e) {}
  }
  document.getElementById("otsRun").addEventListener("click", runTest);

  texts();
  ruleSel.dispatchEvent(new Event("change"));
  document.addEventListener("lw:langchange", texts);
  sync();
  window.LotwiseOFUI = { cfg: cfg, sync: sync, draw: drawPanes, streams: streams, run: runTest, fp: function () { return fp; }, book: function () { return book; } };
})();
