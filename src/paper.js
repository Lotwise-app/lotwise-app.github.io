/* Lotwise Paper Trading engine – pure logic: no page, no network, no real orders.
   Same inputs → same results (deterministic). All money and prices are exact decimals (engine.js).

   Fill rules (written down so nobody has to guess):
   - Market order: fills at the given price, worse by the slippage, taker fee.
   - Limit entry: fills at the candle OPEN if the open is already better than the limit, otherwise at the limit
     when the candle touches it. Maker fee, no slippage.
   - Stop-loss: stop-market. If the candle OPENS beyond the stop (price gap), it fills at the open, not at the stop.
     Otherwise at the stop. Both are worse by the slippage. Taker fee.
   - Take-profit: limit order. Fills at the open if the open is already beyond it, otherwise exactly at the TP.
     Maker fee, no slippage.
   - Stop-loss AND take-profit inside the same candle: the order of prices inside a candle is unknown, so we take
     the stop-loss (the worse case) and mark the trade as "uncertain".
   - A limit entry that fills inside a candle: if the same candle also reaches the stop-loss, the stop is taken
     (marked "uncertain"); the take-profit is only checked from the next candle on.
   - Isolated margin. Estimated liquidation price = entry × (1 − 1/leverage + maintenance margin) for Long,
     entry × (1 + 1/leverage − maintenance margin) for Short. At liquidation the whole margin is lost.
     Orders whose stop-loss lies behind the liquidation price are refused.
   - Funding at each funding time: position value at that price × rate. Long pays a positive rate, Short receives it.
   v3.7.0 order types:
   - Stop entry (stop-market): triggers when a candle reaches the stop price (Long: high ≥ stop, Short: low ≤ stop).
     If the candle OPENS beyond the stop (gap), it fills at the open. Worse by the slippage, taker fee.
     If the account cannot pay margin + fee at the fill price, the order is rejected (event REJECT), nothing opens.
   - Trailing stop: distance in % or in price. After each candle the stop moves to (best price since the trail
     started) − distance for Long, (+ distance) for Short, and only ever towards the price. The candle that makes a
     new best price is first checked against the OLD stop; the moved stop counts from the next candle (no look-ahead).
   - OCO: stop-loss and take-profit of a position are one OCO pair – when one fills, the other is gone.
   - Partial close: closes part of the quantity at market (slippage + taker fee). Margin is released pro rata.
     The trade in the journal keeps every exit (exits[]) and shows the average exit price weighted by quantity.
   v5.4.0 several take-profits: o.tps = [{ price, qty }] (nearest first, up to 10; price null = "let the rest run"),
     quantities add up to the order quantity. Each target is a limit order for its part: it fills at the open if the open
     is already beyond it, otherwise exactly at its price (maker fee, no slippage) – the same rule as the single TP.
   - Stop and a target inside the same candle: the order of prices inside a candle is unknown → the stop is taken
     for the whole remaining position (marked "uncertain"). Targets are checked from the candle after the fill on.
   - Options (o.tpOpts): be = after TP1 the stop goes to the entry plus costs (break-even), trail = after TP2 the stop goes
     to TP1, after TP3 to TP2 … A moved stop counts from the NEXT candle (no look-ahead). The start risk for R never changes.
   - The trade stays ONE journal entry; every target fill is an exit (exits[] with target n), R = total net ÷ start risk.
*/
var Paper = (function () {
  "use strict";
  var ENG = (typeof module !== "undefined" && typeof require === "function") ? require("./engine.js")
    : { D: D, CalcError: CalcError, positionSize: positionSize, tradePnl: tradePnl };
  var Dd = ENG.D, CalcError_ = ENG.CalcError;
  var ZERO = Dd("0"), ONE = Dd("1"), HUNDRED = Dd("100"), TENK = Dd("10000");

  /* ------------------------------------------------------------------ market data ---- */
  /* v3.4.0: one timeframe list everywhere (Live, Replay, second chart, teacher tasks). */
  var TF_LIST = ["1m", "3m", "5m", "15m", "30m", "1h", "2h", "4h", "1d", "1w"];
  var TF_MS = { "1m": 60000, "3m": 180000, "5m": 300000, "15m": 900000, "30m": 1800000, "1h": 3600000,
    "2h": 7200000, "4h": 14400000, "1d": 86400000, "1w": 604800000 };
  /* Weekly candles start Monday 00:00 UTC (1970-01-05), like Binance / OKX (1Wutc) / Bybit. */
  var WEEK_ANCHOR = 345600000;
  /* Smaller timeframe used to build a timeframe an exchange does not offer itself. */
  var TF_BUILD = { "3m": "1m", "30m": "15m", "2h": "1h", "1w": "1d" };
  /** Start (ms, UTC) of the candle of timeframe tf that contains time t. */
  function tfFloor(t, tf) {
    var ms = typeof tf === "number" ? tf : TF_MS[tf];
    if (!ms) return t;
    var off = ms === TF_MS["1w"] ? WEEK_ANCHOR : 0;
    return Math.floor((t - off) / ms) * ms + off;
  }
  function decMax(a, b) { return Dd(a).cmp(Dd(b)) >= 0 ? a : b; }
  function decMin(a, b) { return Dd(a).cmp(Dd(b)) <= 0 ? a : b; }
  function decAdd(a, b) {
    try { return Dd(a || "0").add(Dd(b || "0")).toPlain(); } catch (e) { return String((Number(a) || 0) + (Number(b) || 0)); }
  }
  /**
   * Build candles of timeframe tf from smaller candles (OHLCV): open = first open, high = highest high,
   * low = lowest low, close = last close, volume = sum. Prices stay decimal strings.
   * Each result carries n (number of small candles) and complete (all small candles present).
   */
  function aggregateCandles(candles, tf, smallTf) {
    var ms = TF_MS[tf], sms = TF_MS[smallTf] || 0, need = sms ? Math.round(ms / sms) : 0;
    var rows = (candles || []).slice().sort(function (a, b) { return a.t - b.t; });
    var out = [], cur = null, lastT = null;
    for (var i = 0; i < rows.length; i++) {
      var c = rows[i];
      if (c.t === lastT) continue; // duplicate small candle
      lastT = c.t;
      var b = tfFloor(c.t, tf);
      if (!cur || cur.t !== b) {
        if (cur) out.push(cur);
        cur = { t: b, o: String(c.o), h: String(c.h), l: String(c.l), c: String(c.c), v: String(c.v != null ? c.v : "0"), n: 1, closed: !!c.closed };
      } else {
        cur.h = decMax(cur.h, String(c.h));
        cur.l = decMin(cur.l, String(c.l));
        cur.c = String(c.c);
        cur.v = decAdd(cur.v, c.v != null ? String(c.v) : "0");
        cur.n++;
        cur.closed = !!c.closed;
      }
    }
    if (cur) out.push(cur);
    out.forEach(function (x) { x.complete = need ? x.n >= need : true; x.closed = x.closed && x.complete; });
    return out;
  }
  /** Timeframes the adapter E offers itself (all of TF_LIST when it does not say). */
  function nativeTfs(E, base) {
    if (!E) return TF_LIST.slice();
    if (E.tfsFor) return E.tfsFor(base);
    return E.tfs ? E.tfs.slice() : TF_LIST.slice();
  }
  /**
   * How to load timeframe tf: { tf, native: true } or { tf: smallTf, native: false, factor }.
   * null = this timeframe cannot be shown for this exchange (greyed out in the menu).
   */
  function tfPlan(E, base, tf) {
    if (!TF_MS[tf]) return null;
    var nat = nativeTfs(E, base);
    if (nat.indexOf(tf) >= 0) return { tf: tf, native: true, factor: 1 };
    var small = TF_BUILD[tf];
    if (small && nat.indexOf(small) >= 0) return { tf: small, native: false, factor: Math.round(TF_MS[tf] / TF_MS[small]) };
    return null;
  }
  /** Fetch + parse recent candles for tf, building them from smaller ones when needed. opt.limit = wanted count. */
  function loadKlines(E, base, tf, opt, getJSON) {
    var plan = tfPlan(E, base, tf);
    if (!plan) return Promise.reject(new Error("TF_UNSUPPORTED"));
    opt = opt || {};
    var req = E.klinesUrl(base, plan.tf, opt);
    if (!req) return Promise.resolve([]);
    return Promise.resolve(getJSON(req)).then(function (raw) {
      var rows = E.parseKlines(raw);
      return plan.native ? rows : aggregateCandles(rows, tf, plan.tf);
    });
  }
  /**
   * Live stream helper for a built timeframe: feed every small candle update, get the current big candle.
   * Keeps only the small candles of the current big candle.
   */
  function liveAggregator(tf, smallTf) {
    var bucket = null, parts = {};
    return {
      push: function (k) {
        if (!k) return null;
        var b = tfFloor(k.t, tf);
        if (bucket === null || b > bucket) { bucket = b; parts = {}; }
        else if (b < bucket) return null; // late update of an older candle
        parts[k.t] = k;
        var list = Object.keys(parts).map(function (x) { return parts[x]; });
        var agg = aggregateCandles(list, tf, smallTf)[0];
        if (agg) agg.closed = !!(k.closed && k.t + TF_MS[smallTf] >= b + TF_MS[tf]);
        return agg || null;
      }
    };
  }
  /* Markets: category + which exchanges offer them. Crypto on Binance+OKX; precious metals OKX-only. */
  var MARKETS = [
    { id: "BTC", category: "crypto", exchanges: ["binance", "okx", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"] },
    { id: "ETH", category: "crypto", exchanges: ["binance", "okx", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"] },
    { id: "SOL", category: "crypto", exchanges: ["binance", "okx", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"] },
    { id: "XRP", category: "crypto", exchanges: ["binance", "okx", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"] },
    { id: "BNB", category: "crypto", exchanges: ["binance", "okx", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"] },
    { id: "DOGE", category: "crypto", exchanges: ["binance", "okx", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"] },
    { id: "ADA", category: "crypto", exchanges: ["binance", "okx", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"] },
    { id: "LINK", category: "crypto", exchanges: ["binance", "okx", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"] },
    { id: "XAU", category: "metals", exchanges: ["okx"] },
    { id: "XAG", category: "metals", exchanges: ["okx"] }
  ];
  /* Crypto base list – same as before so calculator pairs / old localStorage stay valid. */
  var SYMBOLS = MARKETS.filter(function (m) { return m.category === "crypto"; }).map(function (m) { return m.id; });

  function marketsForExchange(exchange) {
    return MARKETS.filter(function (m) { return m.exchanges.indexOf(exchange) >= 0; });
  }
  function symbolsForExchange(exchange) {
    return marketsForExchange(exchange).map(function (m) { return m.id; });
  }
  function marketById(id) {
    for (var i = 0; i < MARKETS.length; i++) if (MARKETS[i].id === id) return MARKETS[i];
    return null;
  }

  /* v4.1.0: any USDT perpetual of the daily pair list (data/symbols.json) can be added as a market. Only the markets
     above are built in; added ones live in memory (favourites / recent / the opened pair) – user data is not touched. */
  var MARKET_ID = /^[A-Z0-9]{1,20}$/;
  function addMarket(id, exchanges, category) {
    id = String(id || "").toUpperCase();
    if (!MARKET_ID.test(id)) return null;
    var ex = (exchanges || []).filter(function (e) { return EXCHANGE_ORDER_ALL.indexOf(e) >= 0; });
    if (!ex.length) return null;
    var m = marketById(id);
    if (m) { ex.forEach(function (e) { if (m.exchanges.indexOf(e) < 0) m.exchanges.push(e); }); return m; }
    m = { id: id, category: category === "metals" ? "metals" : "crypto", exchanges: ex, added: true };
    MARKETS.push(m);
    return m;
  }
  var EXCHANGE_ORDER_ALL = ["binance", "okx", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"];
  /* Real pair rules from the daily list (LotwiseSymbols) – tick, step (coins), min size, contract size. */
  function listSpec(exId, base) {
    var LS = typeof LotwiseSymbols !== "undefined" ? LotwiseSymbols : null;
    var st = LS && LS.current && LS.current();
    var p = st && st.perp(exId, base);
    if (!p) return null;
    return { tick: p.tick, step: p.step, minQty: p.minQty, minNotional: null, contract: p.contract, maxLev: p.maxLev, source: "list" };
  }

  /** v4.3: Hyperliquid names some coins differently from their base (kPEPE = 1000 PEPE) → real name from the pair list */
  function hlCoin(base) {
    var LS = typeof LotwiseSymbols !== "undefined" ? LotwiseSymbols : null;
    var st = LS && LS.current && LS.current(), p = st && st.perp("hyperliquid", base);
    return p && p.sym ? p.sym : base;
  }
  function num(x) { return String(x); }

  var EXCHANGES = {
    binance: {
      name: "Binance",
      market: "USDT-M perpetual",
      maxPerRequest: 1500,
      tfs: TF_LIST.slice(),
      symbol: function (base) { return base + "USDT"; },
      klinesUrl: function (base, tf, opt) {
        var u = "https://fapi.binance.com/fapi/v1/klines?symbol=" + base + "USDT&interval=" + tf + "&limit=" + (opt.limit || 1500);
        if (opt.start != null) u += "&startTime=" + opt.start;
        if (opt.end != null) u += "&endTime=" + opt.end;
        return u;
      },
      parseKlines: function (json) {
        if (!Array.isArray(json)) throw new Error("BAD_DATA");
        return json.map(function (k) { return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[5]) }; });
      },
      wsUrl: function (base, tf) { return "wss://fstream.binance.com/ws/" + (base + "usdt").toLowerCase() + "@kline_" + tf; },
      wsSubscribe: null,
      parseWs: function (msg) {
        if (!msg || msg.e !== "kline" || !msg.k) return null;
        var k = msg.k;
        return { t: Number(k.t), o: num(k.o), h: num(k.h), l: num(k.l), c: num(k.c), v: num(k.v), closed: !!k.x };
      },
      specUrl: function () { return "https://fapi.binance.com/fapi/v1/exchangeInfo"; },
      parseSpec: function (json, base) {
        var s = (json.symbols || []).filter(function (x) { return x.symbol === base + "USDT"; })[0];
        if (!s) throw new Error("NO_SYMBOL");
        var f = {}; (s.filters || []).forEach(function (x) { f[x.filterType] = x; });
        return {
          tick: f.PRICE_FILTER ? f.PRICE_FILTER.tickSize : null,
          step: f.MARKET_LOT_SIZE ? f.MARKET_LOT_SIZE.stepSize : (f.LOT_SIZE ? f.LOT_SIZE.stepSize : null),
          minQty: f.MARKET_LOT_SIZE ? f.MARKET_LOT_SIZE.minQty : (f.LOT_SIZE ? f.LOT_SIZE.minQty : null),
          minNotional: f.MIN_NOTIONAL ? (f.MIN_NOTIONAL.notional || f.MIN_NOTIONAL.minNotional) : null
        };
      },
      fundingNowUrl: function (base) { return "https://fapi.binance.com/fapi/v1/premiumIndex?symbol=" + base + "USDT"; },
      parseFundingNow: function (json) { return { rate: num(json.lastFundingRate), next: Number(json.nextFundingTime), mark: num(json.markPrice) }; },
      fundingHistUrl: function (base, start, end) {
        return "https://fapi.binance.com/fapi/v1/fundingRate?symbol=" + base + "USDT&startTime=" + start + "&endTime=" + end + "&limit=1000";
      },
      parseFundingHist: function (json) {
        return (json || []).map(function (x) { return { t: Number(x.fundingTime), rate: num(x.fundingRate) }; })
          .sort(function (a, b) { return a.t - b.t; });
      }
    },
    okx: {
      name: "OKX",
      market: "USDT perpetual swap",
      maxPerRequest: 100,
      tfs: TF_LIST.slice(),
      bar: { "1m": "1m", "3m": "3m", "5m": "5m", "15m": "15m", "30m": "30m", "1h": "1H", "2h": "2H", "4h": "4H", "1d": "1Dutc", "1w": "1Wutc" },
      symbol: function (base) { return base + "-USDT-SWAP"; },
      klinesUrl: function (base, tf, opt) {
        // recent candles: /market/candles ; older: /market/history-candles with after = "earlier than"
        var path = opt.history ? "history-candles" : "candles";
        var u = "https://www.okx.com/api/v5/market/" + path + "?instId=" + base + "-USDT-SWAP&bar=" + this.bar[tf] + "&limit=" + (opt.limit || (opt.history ? 100 : 300));
        if (opt.before != null) u += "&after=" + opt.before;   // OKX "after" = records older than this time
        return u;
      },
      parseKlines: function (json) {
        if (!json || json.code !== "0" || !Array.isArray(json.data)) throw new Error("BAD_DATA");
        return json.data.map(function (k) { return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[6]), closed: k[8] === "1" }; })
          .sort(function (a, b) { return a.t - b.t; });
      },
      wsUrl: function () { return "wss://ws.okx.com:8443/ws/v5/business"; },
      wsSubscribe: function (base, tf) {
        return JSON.stringify({ op: "subscribe", args: [{ channel: "candle" + this.bar[tf], instId: base + "-USDT-SWAP" }] });
      },
      parseWs: function (msg) {
        if (!msg || !msg.arg || !Array.isArray(msg.data) || !msg.data[0]) return null;
        var k = msg.data[0];
        return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[6]), closed: k[8] === "1" };
      },
      specUrl: function (base) { return "https://www.okx.com/api/v5/public/instruments?instType=SWAP&instId=" + base + "-USDT-SWAP"; },
      parseSpec: function (json) {
        var s = json && json.data && json.data[0];
        if (!s) throw new Error("NO_SYMBOL");
        // we trade in coins: 1 contract = ctVal coins
        var ct = Dd(s.ctVal);
        return { tick: s.tickSz, step: ct.mul(s.lotSz).toPlain(), minQty: ct.mul(s.minSz).toPlain(), minNotional: null };
      },
      fundingNowUrl: function (base) { return "https://www.okx.com/api/v5/public/funding-rate?instId=" + base + "-USDT-SWAP"; },
      parseFundingNow: function (json) {
        var d = json && json.data && json.data[0];
        return { rate: num(d.fundingRate), next: Number(d.fundingTime), mark: null };
      },
      fundingHistUrl: function (base, start, end) {
        return "https://www.okx.com/api/v5/public/funding-rate-history?instId=" + base + "-USDT-SWAP&after=" + (end + 1) + "&limit=100";
      },
      parseFundingHist: function (json) {
        return ((json && json.data) || []).map(function (x) { return { t: Number(x.fundingTime), rate: num(x.realizedRate || x.fundingRate) }; })
          .sort(function (a, b) { return a.t - b.t; });
      }
    },

    /* ---- new exchanges (browser CORS probed 2026-12-07) ---- */
    bybit: {
      name: "Bybit",
      market: "USDT perpetual linear",
      maxPerRequest: 1000,
      capabilities: { rest: false, ws: true, replay: false },
      rangeStyle: "none",
      wsBinary: null,
      defaultFees: { taker: "0.055", maker: "0.02" },
      defaultTicks: { BTC: "0.10", ETH: "0.01", SOL: "0.01", XRP: "0.0001", BNB: "0.01", DOGE: "0.00001", ADA: "0.0001", LINK: "0.001" },
      symbol: function (base) { return base + "USDT"; },
      klinesUrl: function () { return null; },
      parseKlines: function () { throw new Error("NO_REST"); },
      wsUrl: function () { return "wss://stream.bybit.com/v5/public/linear"; },
      wsSubscribe: function (base, tf) {
        var map = { "1m": "1", "3m": "3", "5m": "5", "15m": "15", "30m": "30", "1h": "60", "2h": "120", "4h": "240", "1d": "D", "1w": "W" };
        var iv = map[tf] || "5";
        return JSON.stringify({ op: "subscribe", args: ["kline." + iv + "." + base + "USDT", "tickers." + base + "USDT"] });
      },
      parseWs: function (msg) {
        if (!msg || !msg.topic) return null;
        if (msg.topic.indexOf("kline.") === 0 && msg.data && msg.data[0]) {
          var k = msg.data[0];
          return { t: Number(k.start), o: num(k.open), h: num(k.high), l: num(k.low), c: num(k.close), v: num(k.volume), closed: !!k.confirm };
        }
        return null;
      },
      parseWsTicker: function (msg) {
        if (!msg || !msg.topic || msg.topic.indexOf("tickers.") !== 0 || !msg.data) return null;
        var d = msg.data;
        return { price: num(d.lastPrice), tick: null, fundingRate: d.fundingRate != null ? num(d.fundingRate) : null, nextFunding: d.nextFundingTime != null ? Number(d.nextFundingTime) : null };
      },
      specUrl: function () { return null; },
      parseSpec: function (json, base) {
        var ls = listSpec("bybit", base);
        if (ls) return ls;
        var tick = (this.defaultTicks && this.defaultTicks[base]) || "0.01";
        return { tick: tick, step: "0.001", minQty: "0.001", minNotional: "5", placeholder: true };
      },
      fundingNowUrl: function () { return null; },
      parseFundingNow: function () { return null; },
      fundingHistUrl: function () { return null; },
      parseFundingHist: function () { return []; }
    },

    bitget: {
      name: "Bitget",
      market: "USDT-FUTURES",
      maxPerRequest: 200,
      capabilities: { rest: true, ws: true, replay: true },
      rangeStyle: "end_limit",
      wsBinary: null,
      defaultFees: { taker: "0.06", maker: "0.02" },
      symbol: function (base) { return base + "USDT"; },
      /* no 2H on Bitget; 3m is not offered on the public candle WebSocket → both are built */
      tfs: ["1m", "5m", "15m", "30m", "1h", "4h", "1d", "1w"],
      bar: { "1m": "1m", "5m": "5m", "15m": "15m", "30m": "30m", "1h": "1H", "4h": "4H", "1d": "1D", "1w": "1W" },
      klinesUrl: function (base, tf, opt) {
        var u = "https://api.bitget.com/api/v2/mix/market/candles?productType=USDT-FUTURES&symbol=" + base + "USDT&granularity=" + (this.bar[tf] || "5m") + "&limit=" + (opt.limit || 200);
        if (opt.end != null) u += "&endTime=" + opt.end;
        if (opt.start != null) u += "&startTime=" + opt.start;
        return u;
      },
      parseKlines: function (json) {
        if (!json || json.code !== "00000" || !Array.isArray(json.data)) throw new Error("BAD_DATA");
        return json.data.map(function (k) {
          return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[5]) };
        }).sort(function (a, b) { return a.t - b.t; });
      },
      wsUrl: function () { return "wss://ws.bitget.com/v2/ws/public"; },
      wsSubscribe: function (base, tf) {
        var ch = { "1m": "candle1m", "5m": "candle5m", "15m": "candle15m", "30m": "candle30m", "1h": "candle1H", "4h": "candle4H", "1d": "candle1D", "1w": "candle1W" }[tf] || "candle5m";
        return JSON.stringify({ op: "subscribe", args: [{ instType: "USDT-FUTURES", channel: ch, instId: base + "USDT" }] });
      },
      parseWs: function (msg) {
        if (!msg || !msg.arg || !Array.isArray(msg.data) || !msg.data[0]) return null;
        var k = msg.data[0];
        return { t: Number(k[0]), o: num(k[1]), h: num(k[2]), l: num(k[3]), c: num(k[4]), v: num(k[5]), closed: false };
      },
      wsPing: function () { return "ping"; },
      specUrl: function () { return "https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES"; },
      parseSpec: function (json, base) {
        var rows = (json && json.data) || [];
        var s = null;
        for (var i = 0; i < rows.length; i++) if (rows[i].symbol === base + "USDT") { s = rows[i]; break; }
        if (!s) throw new Error("NO_SYMBOL");
        // v4.1.0: tick = priceEndStep × 10^-pricePlace, exact (no "1e-7" strings)
        var pp = Number(s.pricePlace);
        var unit = pp >= 0 ? (pp === 0 ? "1" : "0." + new Array(pp).join("0") + "1") : null;
        return { tick: unit ? Dd(s.priceEndStep && Number(s.priceEndStep) > 0 ? s.priceEndStep : "1").mul(unit).toPlain() : (s.tickSize || null),
          step: s.sizeMultiplier || s.minTradeNum || "0.001",
          minQty: s.minTradeNum || null,
          minNotional: s.minTradeUSDT || null };
      },
      fundingNowUrl: function (base) { return "https://api.bitget.com/api/v2/mix/market/current-fund-rate?productType=USDT-FUTURES&symbol=" + base + "USDT"; },
      parseFundingNow: function (json) {
        var d = json && json.data && json.data[0];
        if (!d) throw new Error("BAD_DATA");
        return { rate: num(d.fundingRate), next: Number(d.nextUpdate), mark: null };
      },
      fundingHistUrl: function (base, start, end) {
        return "https://api.bitget.com/api/v2/mix/market/history-fund-rate?productType=USDT-FUTURES&symbol=" + base + "USDT&pageSize=100";
      },
      parseFundingHist: function (json) {
        return ((json && json.data) || []).map(function (x) { return { t: Number(x.fundingTime), rate: num(x.fundingRate) }; })
          .sort(function (a, b) { return a.t - b.t; });
      },
      tickerUrl: function (base) { return "https://api.bitget.com/api/v2/mix/market/ticker?productType=USDT-FUTURES&symbol=" + base + "USDT"; },
      parseTicker: function (json) {
        var d = json && json.data && json.data[0];
        if (!d || d.lastPr == null) throw new Error("BAD_DATA");
        return { price: num(d.lastPr) };
      }
    },

    gate: {
      name: "Gate",
      market: "USDT perpetual",
      maxPerRequest: 2000,
      capabilities: { rest: true, ws: true, replay: true },
      rangeStyle: "forward",
      wsBinary: null,
      defaultFees: { taker: "0.05", maker: "0.015" },
      symbol: function (base) { return base + "_USDT"; },
      /* Gate has no 3m / 2h; its weekly candle ("7d") is not Monday-aligned → 3m, 2h, 1w are built */
      tfs: ["1m", "5m", "15m", "30m", "1h", "4h", "1d"],
      bar: { "1m": "1m", "5m": "5m", "15m": "15m", "30m": "30m", "1h": "1h", "4h": "4h", "1d": "1d" },
      klinesUrl: function (base, tf, opt) {
        var u = "https://api.gateio.ws/api/v4/futures/usdt/candlesticks?contract=" + base + "_USDT&interval=" + (this.bar[tf] || "5m") + "&limit=" + (opt.limit || 500);
        if (opt.start != null) u += "&from=" + Math.floor(opt.start / 1000);
        if (opt.end != null) u += "&to=" + Math.floor(opt.end / 1000);
        return u;
      },
      parseKlines: function (json) {
        if (!Array.isArray(json)) throw new Error("BAD_DATA");
        return json.map(function (k) {
          return { t: Number(k.t) * (String(k.t).length < 13 ? 1000 : 1), o: num(k.o), h: num(k.h), l: num(k.l), c: num(k.c), v: num(k.v != null ? k.v : k.sum) };
        }).sort(function (a, b) { return a.t - b.t; });
      },
      wsUrl: function () { return "wss://fx-ws.gateio.ws/v4/ws/usdt"; },
      wsSubscribe: function (base, tf) {
        return JSON.stringify({ time: Math.floor(Date.now() / 1000), channel: "futures.candlesticks", event: "subscribe", payload: [this.bar[tf] || "5m", base + "_USDT"] });
      },
      parseWs: function (msg) {
        if (!msg || msg.channel !== "futures.candlesticks" || msg.event !== "update" || !msg.result || !msg.result[0]) return null;
        var k = msg.result[0];
        return { t: Number(k.t) * 1000, o: num(k.o), h: num(k.h), l: num(k.l), c: num(k.c), v: num(k.v != null ? k.v : k.a), closed: false };
      },
      specUrl: function (base) { return "https://api.gateio.ws/api/v4/futures/usdt/contracts/" + base + "_USDT"; },
      parseSpec: function (json) {
        if (!json || json.name == null) throw new Error("NO_SYMBOL");
        // v4.1.0: orders are whole contracts of quanto_multiplier coins (BTC: 0.0001) – the step is in coins
        var qm = json.quanto_multiplier != null && Number(json.quanto_multiplier) > 0 ? String(json.quanto_multiplier) : "1";
        var mn = json.order_size_min != null ? String(json.order_size_min) : "1";
        return { tick: json.order_price_round || json.mark_price_round || null, step: Dd(qm).toPlain(), minQty: Dd(qm).mul(mn).toPlain(), minNotional: null, contract: Dd(qm).toPlain() };
      },
      fundingNowUrl: function (base) { return "https://api.gateio.ws/api/v4/futures/usdt/contracts/" + base + "_USDT"; },
      parseFundingNow: function (json) {
        return { rate: num(json.funding_rate), next: json.funding_next_apply ? Number(json.funding_next_apply) * 1000 : 0, mark: json.mark_price != null ? num(json.mark_price) : null };
      },
      fundingHistUrl: function (base, start, end) {
        return "https://api.gateio.ws/api/v4/futures/usdt/funding_rate?contract=" + base + "_USDT&limit=100";
      },
      parseFundingHist: function (json) {
        return (json || []).map(function (x) { return { t: Number(x.t) * 1000, rate: num(x.r) }; }).sort(function (a, b) { return a.t - b.t; });
      },
      tickerUrl: function (base) { return "https://api.gateio.ws/api/v4/futures/usdt/tickers?contract=" + base + "_USDT"; },
      parseTicker: function (json) {
        var d = Array.isArray(json) ? json[0] : json;
        if (!d || d.last == null) throw new Error("BAD_DATA");
        return { price: num(d.last) };
      }
    },

    mexc: {
      name: "MEXC",
      market: "USDT perpetual",
      maxPerRequest: 0,
      capabilities: { rest: false, ws: true, replay: false },
      rangeStyle: "none",
      wsBinary: null,
      tfs: ["1m", "5m", "15m", "30m", "1h", "4h", "1d", "1w"],
      defaultFees: { taker: "0.02", maker: "0" },
      defaultTicks: { BTC: "0.1", ETH: "0.01", SOL: "0.01", XRP: "0.0001", BNB: "0.01", DOGE: "0.00001", ADA: "0.0001", LINK: "0.001" },
      symbol: function (base) { return base + "_USDT"; },
      klinesUrl: function () { return null; },
      parseKlines: function () { throw new Error("NO_REST"); },
      wsUrl: function () { return "wss://contract.mexc.com/edge"; },
      wsSubscribe: function (base, tf) {
        var map = { "1m": "Min1", "5m": "Min5", "15m": "Min15", "30m": "Min30", "1h": "Min60", "4h": "Hour4", "1d": "Day1", "1w": "Week1" };
        return JSON.stringify({ method: "sub.kline", param: { symbol: base + "_USDT", interval: map[tf] || "Min5" } });
      },
      parseWs: function (msg) {
        if (!msg || msg.channel !== "push.kline" || !msg.data) return null;
        var k = msg.data;
        return { t: Number(k.t) * 1000, o: num(k.o), h: num(k.h), l: num(k.l), c: num(k.c), v: num(k.q != null ? k.q : k.a), closed: false };
      },
      specUrl: function () { return null; },
      parseSpec: function (json, base) {
        var ls = listSpec("mexc", base);
        if (ls) return ls;
        var tick = (this.defaultTicks && this.defaultTicks[base]) || "0.01";
        return { tick: tick, step: "0.001", minQty: "0.001", minNotional: "5", placeholder: true };
      },
      fundingNowUrl: function () { return null; },
      parseFundingNow: function () { return null; },
      fundingHistUrl: function () { return null; },
      parseFundingHist: function () { return []; }
    },

    bingx: {
      name: "BingX",
      market: "USDT-M swap",
      maxPerRequest: 0,
      capabilities: { rest: false, ws: true, replay: false },
      rangeStyle: "none",
      wsBinary: "gzip",
      defaultFees: { taker: "0.05", maker: "0.02" },
      defaultTicks: { BTC: "0.10", ETH: "0.01", SOL: "0.01", XRP: "0.0001", BNB: "0.01", DOGE: "0.00001", ADA: "0.0001", LINK: "0.001" },
      symbol: function (base) { return base + "-USDT"; },
      klinesUrl: function () { return null; },
      parseKlines: function () { throw new Error("NO_REST"); },
      wsUrl: function () { return "wss://open-api-swap.bingx.com/swap-market"; },
      wsSubscribe: function (base, tf) {
        return JSON.stringify({ id: String(Date.now()), reqType: "sub", dataType: base + "-USDT@kline_" + tf });
      },
      parseWs: function (msg) {
        if (!msg || !msg.dataType || String(msg.dataType).indexOf("@kline_") < 0) return null;
        var row = Array.isArray(msg.data) ? msg.data[0] : msg.data;
        if (!row) return null;
        return { t: Number(row.T || row.t), o: num(row.o), h: num(row.h), l: num(row.l), c: num(row.c), v: num(row.v), closed: false };
      },
      specUrl: function () { return null; },
      parseSpec: function (json, base) {
        var ls = listSpec("bingx", base);
        if (ls) return ls;
        var tick = (this.defaultTicks && this.defaultTicks[base]) || "0.01";
        return { tick: tick, step: "0.001", minQty: "0.001", minNotional: "5", placeholder: true };
      },
      fundingNowUrl: function () { return null; },
      parseFundingNow: function () { return null; },
      fundingHistUrl: function () { return null; },
      parseFundingHist: function () { return []; }
    },

    hyperliquid: {
      name: "Hyperliquid",
      market: "perpetual",
      maxPerRequest: 5000,
      capabilities: { rest: true, ws: true, replay: true },
      rangeStyle: "hl_snapshot",
      wsBinary: null,
      defaultFees: { taker: "0.035", maker: "0.01" },
      symbol: function (base) { return hlCoin(base); },
      tfs: TF_LIST.slice(),
      bar: { "1m": "1m", "3m": "3m", "5m": "5m", "15m": "15m", "30m": "30m", "1h": "1h", "2h": "2h", "4h": "4h", "1d": "1d", "1w": "1w" },
      klinesReq: function (base, tf, opt) {
        var end = opt.end != null ? opt.end : Date.now();
        var start = opt.start != null ? opt.start : (end - (opt.limit || 300) * (TF_MS[tf] || 300000));
        return {
          url: "https://api.hyperliquid.xyz/info",
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "candleSnapshot", req: { coin: hlCoin(base), interval: this.bar[tf] || "5m", startTime: start, endTime: end } })
        };
      },
      klinesUrl: function (base, tf, opt) { return this.klinesReq(base, tf, opt); },
      parseKlines: function (json) {
        if (!Array.isArray(json)) throw new Error("BAD_DATA");
        return json.map(function (k) { return { t: Number(k.t), o: num(k.o), h: num(k.h), l: num(k.l), c: num(k.c), v: num(k.v) }; })
          .sort(function (a, b) { return a.t - b.t; });
      },
      wsUrl: function () { return "wss://api.hyperliquid.xyz/ws"; },
      wsSubscribe: function (base, tf) {
        return JSON.stringify({ method: "subscribe", subscription: { type: "candle", coin: hlCoin(base), interval: this.bar[tf] || "5m" } });
      },
      parseWs: function (msg) {
        if (!msg || msg.channel !== "candle" || !msg.data) return null;
        var k = msg.data;
        return { t: Number(k.t), o: num(k.o), h: num(k.h), l: num(k.l), c: num(k.c), v: num(k.v), closed: false };
      },
      specReq: function () {
        return { url: "https://api.hyperliquid.xyz/info", method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "meta" }) };
      },
      specUrl: function () { return this.specReq(); },
      parseSpec: function (json, base) {
        var uni = (json && json.universe) || [];
        var s = null;
        for (var i = 0; i < uni.length; i++) if (uni[i].name === hlCoin(base)) { s = uni[i]; break; }
        if (!s) throw new Error("NO_SYMBOL");
        var dp = Number(s.szDecimals != null ? s.szDecimals : 3);
        var step = dp === 0 ? "1" : "0." + new Array(dp).join("0") + "1";
        var ls = listSpec("hyperliquid", base); // real tick (5 significant figures) from the daily list
        return { tick: ls ? ls.tick : "0.1", step: step, minQty: step, minNotional: null };
      },
      fundingNowReq: function () {
        return { url: "https://api.hyperliquid.xyz/info", method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "metaAndAssetCtxs" }) };
      },
      fundingNowUrl: function () { return this.fundingNowReq(); },
      parseFundingNow: function (json, base) {
        var uni = json && json[0] && json[0].universe;
        var ctx = json && json[1];
        if (!uni || !ctx) throw new Error("BAD_DATA");
        var idx = -1;
        for (var i = 0; i < uni.length; i++) if (uni[i].name === hlCoin(base)) { idx = i; break; }
        if (idx < 0 || !ctx[idx]) throw new Error("NO_SYMBOL");
        var c = ctx[idx];
        // Hyperliquid pays funding hourly
        return { rate: num(c.funding), next: nextHourMs(), mark: c.markPx != null ? num(c.markPx) : null };
      },
      fundingHistUrl: function () { return null; },
      parseFundingHist: function () { return []; },
      tickerReq: function () {
        return { url: "https://api.hyperliquid.xyz/info", method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "allMids" }) };
      },
      tickerUrl: function () { return this.tickerReq(); },
      parseTicker: function (json, base) {
        if (!json || json[base] == null) throw new Error("BAD_DATA");
        return { price: num(json[base]) };
      }
    }
  };

  var EXCHANGE_ORDER = ["binance", "okx", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"];
  var FALLBACK_EX = "okx";

  function annotateExchange(id, extra) {
    var e = EXCHANGES[id];
    if (!e) return;
    Object.keys(extra).forEach(function (k) { e[k] = extra[k]; });
  }
  function pairLabel(exId, base) {
    var e = EXCHANGES[exId];
    if (e && e.cfd) return base;
    var q = (e && e.quote) || "USDT";
    return base + "/" + q;
  }
  function chartTitle(exId, base, tf) {
    var e = EXCHANGES[exId];
    var name = (e && e.name) || exId;
    if (e && e.cfd) {
      var src = e.source ? e.source(base) : null;
      return name + " · " + base + " CFD" + (src ? " (" + src.name + ")" : "") + " · " + tf;
    }
    return name + " · " + pairLabel(exId, base) + " Perpetual · " + tf;
  }
  /* CFD / forex brokers (v3.1.0): registered only on pages that load the broker profiles, never in EXCHANGE_ORDER. */
  var CFD_ORDER = [];
  function registerCfd(id, venue) {
    EXCHANGES[id] = venue;
    if (CFD_ORDER.indexOf(id) < 0) CFD_ORDER.push(id);
    return venue;
  }
  function isCfd(exId) { var e = EXCHANGES[exId]; return !!(e && e.cfd); }
  function nextHourMs(now) {
    now = now == null ? Date.now() : now;
    return Math.floor(now / 3600000) * 3600000 + 3600000;
  }

  // Annotate legacy adapters with capabilities + fees
  annotateExchange("binance", {
    capabilities: { rest: true, ws: true, replay: true },
    rangeStyle: "forward", wsBinary: null, quote: "USDT",
    defaultFees: { taker: "0.05", maker: "0.02" },
    tickerUrl: function (base) { return "https://fapi.binance.com/fapi/v1/ticker/price?symbol=" + base + "USDT"; },
    parseTicker: function (json) { if (!json || json.price == null) throw new Error("BAD_DATA"); return { price: num(json.price) }; },
    wsPing: null
  });
  annotateExchange("okx", {
    capabilities: { rest: true, ws: true, replay: true },
    rangeStyle: "backward", wsBinary: null, quote: "USDT",
    defaultFees: { taker: "0.05", maker: "0.02" },
    tickerUrl: function (base) { return "https://www.okx.com/api/v5/market/ticker?instId=" + base + "-USDT-SWAP"; },
    parseTicker: function (json) {
      var d = json && json.data && json.data[0];
      if (!d || d.last == null) throw new Error("BAD_DATA");
      return { price: num(d.last) };
    },
    wsPing: function () { return "ping"; }
  });
  annotateExchange("bybit", { quote: "USDT" });
  annotateExchange("bitget", { quote: "USDT" });
  annotateExchange("gate", { quote: "USDT" });
  annotateExchange("mexc", { quote: "USDT" });
  annotateExchange("bingx", { quote: "USDT" });
  annotateExchange("hyperliquid", { quote: "USDC" });

  /* --------------------------------------------------------------------- account ---- */
  var DEFAULT_SETTINGS = { takerFee: "0.05", makerFee: "0.02", slipBps: "5", mmr: "0.5" };   // percent / bps

  function newAccount(start, settings) {
    var st = { version: 1, start: num(start || "10000"), cash: num(start || "10000"), seq: 0,
      settings: Object.assign({}, DEFAULT_SETTINGS, settings || {}),
      position: null, orders: [], trades: [], equity: [] };
    return st;
  }
  function pct(x) { return Dd(x).div(HUNDRED); }
  function err(code) { throw new CalcError_("PAPER", code); }
  function isLong(side) { return side === "LONG"; }

  function liqPrice(side, entry, lev, mmrPct) {
    var e = Dd(entry), inv = ONE.div(lev), m = pct(mmrPct);
    return isLong(side) ? e.mul(ONE.sub(inv).add(m)) : e.mul(ONE.add(inv).sub(m));
  }
  function slipped(side, price, bps, opening) {
    // opening Long / closing Short buys → pay more; opening Short / closing Long sells → get less
    var s = Dd(bps).div(TENK), buy = opening ? isLong(side) : !isLong(side);
    return buy ? Dd(price).mul(ONE.add(s)) : Dd(price).mul(ONE.sub(s));
  }

  /* ---- CFD / forex (v3.1.0): o.cfd = { contract, half, slip, qc, commUnit, commRate, levMax, stopOut } ----
     half = half the simulated spread (price), slip = slippage (price), qc = quote → account currency,
     commUnit = commission per unit and side (account currency), commRate = commission per side as share of notional.
     Long buys at ask (mid + half) and sells at bid (mid − half); Short the other way round. */
  function cfdComm(cfd, q, price) {
    return q.mul(cfd.commUnit || "0").add(q.mul(price).mul(cfd.qc).mul(cfd.commRate || "0"));
  }
  function cfdEntry(side, mid, cfd, market) {
    var adj = Dd(cfd.half).add(market ? cfd.slip || "0" : "0");
    return isLong(side) ? Dd(mid).add(adj) : Dd(mid).sub(adj);
  }
  function cfdExitSide(side, mid, cfd) { return isLong(side) ? Dd(mid).sub(cfd.half) : Dd(mid).add(cfd.half); }
  function cfdSlipExit(side, px, cfd) { return isLong(side) ? Dd(px).sub(cfd.slip || "0") : Dd(px).add(cfd.slip || "0"); }
  /* Stop-out (cross margin): equity = cash + margin + P&L falls to stopOut × margin. Price on the closing side. */
  function cfdLiq(side, entry, q, cfd, cashAfter, margin) {
    var buf = Dd(cashAfter).add(margin).sub(Dd(cfd.stopOut || "0.5").mul(margin));
    var d = buf.div(q.mul(cfd.qc));
    var x = isLong(side) ? Dd(entry).sub(d) : Dd(entry).add(d);
    return x.lt(ZERO) ? ZERO : x;
  }
  function shiftCandle(c, by) {
    return { o: Dd(c.o).add(by).toPlain(), h: Dd(c.h).add(by).toPlain(), l: Dd(c.l).add(by).toPlain(), c: Dd(c.c).add(by).toPlain(), t: c.t };
  }

  /* Checks an order before it is placed. Returns { margin, liq } or throws a CalcError with a code. */
  function checkOrder(st, o, refPrice) {
    if (st.position) err("POSITION_OPEN");
    if (st.orders.length) err("ORDER_PENDING");
    if (o.trail) checkTrail(o.trail);
    var q = Dd(o.qty), lev = Dd(o.lev || "1"), p = Dd(refPrice);
    if (q.le(ZERO)) err("QTY");
    if (o.cfd) return checkCfdOrder(st, o, q, lev, p);
    if (lev.lt(ONE) || lev.gt(Dd("125"))) err("LEVERAGE");
    if (o.spec && o.spec.minQty && q.lt(o.spec.minQty)) err("MIN_QTY");
    if (o.spec && o.spec.minNotional && q.mul(p).lt(o.spec.minNotional)) err("MIN_NOTIONAL");
    if (o.spec && o.spec.step && !q.floorToStep(o.spec.step).sub(q).isZero()) err("STEP");
    if (o.sl) { if (isLong(o.side) ? !Dd(o.sl).lt(p) : !Dd(o.sl).gt(p)) err(isLong(o.side) ? "SL_LONG" : "SL_SHORT"); }
    if (o.tp) { if (isLong(o.side) ? !Dd(o.tp).gt(p) : !Dd(o.tp).lt(p)) err(isLong(o.side) ? "TP_LONG" : "TP_SHORT"); }
    if (o.tps) checkTargets(o, p, o.spec);
    var liq = liqPrice(o.side, p, lev, st.settings.mmr);
    if (o.sl && (isLong(o.side) ? Dd(o.sl).le(liq) : Dd(o.sl).ge(liq))) err("SL_BEYOND_LIQ");
    var margin = q.mul(p).div(lev);
    var fee = q.mul(p).mul(pct(o.type === "limit" ? st.settings.makerFee : st.settings.takerFee));
    if (margin.add(fee).gt(st.cash)) err("CASH");
    return { margin: margin, liq: liq };
  }
  function checkCfdOrder(st, o, q, lev, p) {
    var cfd = o.cfd, L = isLong(o.side);
    if (lev.lt(ONE) || lev.gt(Dd(cfd.levMax || "30"))) err("LEVERAGE");
    if (o.spec && o.spec.minQty && q.lt(o.spec.minQty)) err("MIN_QTY");
    if (o.spec && o.spec.step && !q.floorToStep(o.spec.step).sub(q).isZero()) err("STEP");
    if (o.sl) { if (L ? !Dd(o.sl).lt(p) : !Dd(o.sl).gt(p)) err(L ? "SL_LONG" : "SL_SHORT"); }
    if (o.tp) { if (L ? !Dd(o.tp).gt(p) : !Dd(o.tp).lt(p)) err(L ? "TP_LONG" : "TP_SHORT"); }
    if (o.tps) checkTargets(o, p, o.spec);
    var entry = o.type === "limit" ? p : cfdEntry(o.side, p, cfd, true);
    var margin = q.mul(entry).mul(cfd.qc).div(lev);
    var fee = cfdComm(cfd, q, entry);
    if (margin.add(fee).gt(st.cash)) err("CASH");
    var liq = cfdLiq(o.side, entry, q, cfd, Dd(st.cash).sub(margin).sub(fee), margin);
    if (o.sl && (L ? Dd(o.sl).le(liq) : Dd(o.sl).ge(liq))) err("SL_BEYOND_LIQ");
    return { margin: margin, liq: liq, fee: fee, entry: entry };
  }

  /* ---- v5.4.0 several take-profits ---- */
  function hasPrice(x) { return x !== null && x !== undefined && String(x).trim() !== ""; }
  /** Checks o.tps against the reference price; quantities must add up to o.qty. Throws a CalcError code. */
  function checkTargets(o, ref, spec) {
    var L = isLong(o.side), list = o.tps, tot = ZERO, runner = 0, last = null;
    if (!Array.isArray(list) || !list.length || list.length > 10) err("TARGETS");
    list.forEach(function (x, i) {
      var q = Dd(x.qty);
      if (!q.gt(ZERO)) err("TARGET_QTY");
      if (spec && spec.minQty && q.lt(spec.minQty)) err("TARGET_MIN");
      tot = tot.add(q);
      if (!hasPrice(x.price)) { runner++; if (i !== list.length - 1) err("RUNNER_LAST"); return; }
      var px = Dd(x.price);
      if (L ? !px.gt(ref) : !px.lt(ref)) err(L ? "TP_LONG" : "TP_SHORT");
      if (last && (L ? !px.gt(last) : !px.lt(last))) err("TARGET_ORDER");
      last = px;
    });
    if (runner > 1) err("RUNNER_LAST");
    if (runner && !o.sl && !o.trail) err("RUNNER_STOP");
    if (tot.cmp(Dd(o.qty)) !== 0) err("TARGET_SUM");
  }
  function initTargets(st, o) {
    var p = st.position;
    if (!o.tps) return;
    p.tps = o.tps.map(function (x, i) { return { n: i + 1, price: hasPrice(x.price) ? Dd(x.price).toPlain() : null, qty: Dd(x.qty).toPlain(), hit: false }; });
    p.tp = null;
    p.tpOpts = { be: !!(o.tpOpts && o.tpOpts.be), trail: !!(o.tpOpts && o.tpOpts.trail) };
    p.qty0 = p.qty;
    if (o.spec && o.spec.tick) p.tick = String(o.spec.tick);
  }
  /** Stop price at which closing the rest loses nothing (entry + entry fee + exit fee + slippage). */
  function breakEvenStop(st, p) {
    var e = Dd(p.entry), L = isLong(p.side);
    if (p.cfd) {
      var c = p.cfd, perUnit = Dd(c.commUnit || "0").mul("2").div(c.qc).add(e.mul(c.commRate || "0").mul("2")).add(c.slip || "0");
      return L ? e.add(perUnit) : e.sub(perUnit);
    }
    var fIn = pct(p.entryRate || st.settings.takerFee), fOut = pct(st.settings.takerFee), s = Dd(st.settings.slipBps).div(TENK);
    return L ? e.mul(ONE.add(fIn)).div(ONE.sub(s).mul(ONE.sub(fOut))) : e.mul(ONE.sub(fIn)).div(ONE.add(s).mul(ONE.add(fOut)));
  }
  /** Keeps the open targets within the remaining quantity (after a manual partial close the last targets get smaller). */
  function fitTargets(p) {
    if (!p.tps) return;
    var open = p.tps.filter(function (x) { return !x.hit && Dd(x.qty).gt(ZERO); }), rest = Dd(p.qty), sum = ZERO;
    open.forEach(function (x) { sum = sum.add(x.qty); });
    for (var i = open.length - 1; i >= 0 && sum.gt(rest); i--) {
      var cut = decMin(open[i].qty, sum.sub(rest).toPlain());
      open[i].qty = Dd(open[i].qty).sub(cut).toPlain(); sum = sum.sub(cut);
    }
    // a "let the rest run" target (or the last open one) takes what is left over
    if (sum.lt(rest) && open.length) { var lastT = open[open.length - 1]; lastT.qty = Dd(lastT.qty).add(rest.sub(sum)).toPlain(); }
  }
  /** v5.4.0: change the open targets of a position. list = [{ price, qty }] for the targets not reached yet. */
  function setTargets(st, list, price, opts) {
    var p = st.position; if (!p) err("NO_POSITION");
    var hit = (p.tps || []).filter(function (x) { return x.hit; });
    if (!Array.isArray(list) || hit.length + list.length > 10) err("TARGETS");
    checkTargets({ side: p.side, tps: list, qty: p.qty, sl: p.sl, trail: p.trail }, Dd(price), null);
    var n0 = hit.length;
    p.tps = hit.concat(list.map(function (x, i) { return { n: n0 + i + 1, price: hasPrice(x.price) ? Dd(x.price).toPlain() : null, qty: Dd(x.qty).toPlain(), hit: false }; }));
    p.tp = null;
    if (!p.qty0) p.qty0 = p.qty;
    if (opts) p.tpOpts = { be: !!opts.be, trail: !!opts.trail };
    else if (!p.tpOpts) p.tpOpts = { be: false, trail: false };
    return p;
  }
  /** Fills target t at rawPrice (already on the closing side). Returns the closed trade when nothing is left, else null. */
  function fillTarget(st, t, rawPrice, time) {
    var p = st.position, k = decMin(t.qty, p.qty);
    t.hit = true; t.time = time; t.fill = Dd(rawPrice).toPlain();
    if (Dd(k).cmp(Dd(p.qty)) >= 0) { p._tgt = t.n; return closePosition(st, rawPrice, time, "TP"); }
    takePart(st, Dd(k), rawPrice, time, t.n);
    return null;
  }

  function openPosition(st, o, fillPrice, time, maker) {
    if (o.cfd) return openCfdPosition(st, o, fillPrice, time);
    var q = Dd(o.qty), lev = Dd(o.lev || "1"), fp = Dd(fillPrice);
    var margin = q.mul(fp).div(lev);
    var fee = q.mul(fp).mul(pct(maker ? st.settings.makerFee : st.settings.takerFee));
    var eq0 = equity(st, fp).toPlain();                           // v5.3.0: account at the open (for risk % per trade)
    st.cash = Dd(st.cash).sub(margin).sub(fee).toPlain();
    st.seq += 1;
    st.position = { id: st.seq, side: o.side, qty: q.toPlain(), entry: fp.toPlain(), lev: lev.toPlain(), margin: margin.toPlain(),
      sl: o.sl || null, tp: o.tp || null, liq: liqPrice(o.side, fp, lev, st.settings.mmr).toPlain(),
      entryFee: fee.toPlain(), entryRate: (maker ? st.settings.makerFee : st.settings.takerFee), funding: "0",
      openTime: time, symbol: o.symbol || "", exchange: o.exchange || "", mode: o.mode || "",
      plannedRisk: o.sl ? plannedRisk(o.side, q, fp, Dd(o.sl), st.settings).toPlain() : null, uncertain: false, eq0: eq0 };
    initTrail(st, o, fp);
    initTargets(st, o);
    return st.position;
  }
  function initTrail(st, o, fp) {
    if (!o.trail) return;
    var p = st.position, sl = trailStop(p.side, fp, o.trail);
    p.trail = { mode: o.trail.mode, dist: Dd(o.trail.dist).toPlain(), best: Dd(fp).toPlain() };
    if (!p.sl || (isLong(p.side) ? sl.gt(p.sl) : sl.lt(p.sl))) p.sl = sl.toPlain();
    if (!p.plannedRisk) p.plannedRisk = (p.cfd ? cfdPlannedRisk(p.side, Dd(p.qty), fp, Dd(p.sl), p.cfd) : plannedRisk(p.side, Dd(p.qty), fp, Dd(p.sl), st.settings)).toPlain();
  }
  function openCfdPosition(st, o, fillPrice, time) {
    var cfd = o.cfd, q = Dd(o.qty), lev = Dd(o.lev || "1"), fp = Dd(fillPrice);
    var margin = q.mul(fp).mul(cfd.qc).div(lev);
    var fee = cfdComm(cfd, q, fp);
    var eq0 = equity(st, fp).toPlain();
    st.cash = Dd(st.cash).sub(margin).sub(fee).toPlain();
    st.seq += 1;
    st.position = { id: st.seq, side: o.side, qty: q.toPlain(), entry: fp.toPlain(), lev: lev.toPlain(), margin: margin.toPlain(),
      sl: o.sl || null, tp: o.tp || null, liq: cfdLiq(o.side, fp, q, cfd, st.cash, margin).toPlain(),
      entryFee: fee.toPlain(), entryRate: "cfd", funding: "0",
      openTime: time, symbol: o.symbol || "", exchange: o.exchange || "", mode: o.mode || "",
      plannedRisk: o.sl ? cfdPlannedRisk(o.side, q, fp, Dd(o.sl), cfd).toPlain() : null, uncertain: false, cfd: cfd, eq0: eq0 };
    initTrail(st, o, fp);
    initTargets(st, o);
    return st.position;
  }
  function cfdPlannedRisk(side, q, entry, sl, cfd) {
    var exit = cfdSlipExit(side, sl, cfd);
    var gross = (isLong(side) ? exit.sub(entry) : entry.sub(exit)).mul(q).mul(cfd.qc);
    return gross.neg().add(cfdComm(cfd, q, entry)).add(cfdComm(cfd, q, exit));
  }
  /* What the trader planned to lose at the stop incl. costs – used for the result in R. */
  function plannedRisk(side, q, entry, sl, settings) {
    var exit = slipped(side, sl, settings.slipBps, false);
    var gross = isLong(side) ? exit.sub(entry).mul(q) : entry.sub(exit).mul(q);
    return gross.neg().add(q.mul(exit).mul(pct(settings.takerFee))).add(q.mul(entry).mul(pct(settings.takerFee)));
  }

  /* Market order at the current price. */
  function marketOrder(st, o, price, time) {
    checkOrder(st, o, price);
    var fill = o.cfd ? cfdEntry(o.side, price, o.cfd, true) : slipped(o.side, price, st.settings.slipBps, true);
    return openPosition(st, o, fill, time, false);
  }
  /* Limit order: waits until a candle reaches the price. Margin + fee stay reserved. */
  function limitOrder(st, o, time) {
    var chk = checkOrder(st, Object.assign({}, o, { type: "limit" }), o.price);
    var fee = o.cfd ? chk.fee : Dd(o.qty).mul(o.price).mul(pct(st.settings.makerFee));
    var reserved = chk.margin.add(fee);
    st.cash = Dd(st.cash).sub(reserved).toPlain();
    st.seq += 1;
    var ord = Object.assign({ id: st.seq, type: "limit", created: time, reserved: reserved.toPlain() }, o);
    st.orders.push(ord);
    return ord;
  }
  /* v3.7.0: stop entry (stop-market). price = trigger; ref = current price (the stop must lie beyond it). */
  function stopOrder(st, o, ref, time) {
    var L = isLong(o.side), sp = Dd(o.price), r = Dd(ref);
    if (L ? !sp.gt(r) : !sp.lt(r)) err(L ? "STOP_LONG" : "STOP_SHORT");
    var chk = checkOrder(st, Object.assign({}, o, { type: "stop" }), o.price);
    var fee = o.cfd ? chk.fee : Dd(o.qty).mul(o.price).mul(pct(st.settings.takerFee));
    var reserved = chk.margin.add(fee);
    st.cash = Dd(st.cash).sub(reserved).toPlain();
    st.seq += 1;
    var ord = Object.assign({}, o, { id: st.seq, type: "stop", created: time, reserved: reserved.toPlain() });
    st.orders.push(ord);
    return ord;
  }
  /* v3.7.0: trailing stop. trail = { mode: "pct" | "price", dist }. Sets the first stop from the current price. */
  function trailStop(side, best, trail) {
    var d = Dd(trail.dist), b = Dd(best);
    if (trail.mode === "pct") return isLong(side) ? b.mul(ONE.sub(pct(d))) : b.mul(ONE.add(pct(d)));
    return isLong(side) ? b.sub(d) : b.add(d);
  }
  function checkTrail(trail) {
    if (!trail || (trail.mode !== "pct" && trail.mode !== "price")) err("TRAIL");
    var d = Dd(trail.dist);
    if (!d.gt(ZERO) || (trail.mode === "pct" && !d.lt(HUNDRED))) err("TRAIL");
  }
  function setTrail(st, trail, price) {
    var p = st.position; if (!p) err("NO_POSITION");
    if (!trail) { p.trail = null; return p; }
    checkTrail(trail);
    var L = isLong(p.side), sl = trailStop(p.side, price, trail);
    if (L ? !sl.lt(price) : !sl.gt(price)) err("TRAIL");
    if (L ? sl.le(p.liq) : sl.ge(p.liq)) err("SL_BEYOND_LIQ");
    p.trail = { mode: trail.mode, dist: Dd(trail.dist).toPlain(), best: Dd(price).toPlain() };
    if (!p.sl || (L ? sl.gt(p.sl) : sl.lt(p.sl))) p.sl = sl.toPlain();
    return p;
  }
  /* after a candle: best price + stop move (only towards the price) */
  function moveTrail(st, c) {
    var p = st.position; if (!p || !p.trail) return null;
    var L = isLong(p.side), best = Dd(p.trail.best), x = L ? Dd(c.h) : Dd(c.l);
    if (p.cfd) x = L ? x.sub(p.cfd.half) : x.add(p.cfd.half);     // the side the position closes on
    if (L ? x.gt(best) : x.lt(best)) { best = x; p.trail.best = best.toPlain(); }
    var sl = trailStop(p.side, best, p.trail);
    if (!p.sl || (L ? sl.gt(p.sl) : sl.lt(p.sl))) { p.sl = sl.toPlain(); return p.sl; }
    return null;
  }
  /* v3.7.0: close part of the position at market. part = quantity (string). */
  function closePart(st, part, rawPrice, time) {
    var p = st.position; if (!p) err("NO_POSITION");
    var q = Dd(p.qty), k = Dd(part);
    if (!k.gt(ZERO) || !k.lt(q)) err("PART");
    var x = takePart(st, k, rawPrice, time, null);
    fitTargets(p);
    return x;
  }
  /* part of the position out: at market (manual, slippage + taker fee) or as target n (limit: its price, maker fee, no slippage) */
  function takePart(st, k, rawPrice, time, target) {
    var p = st.position, q = Dd(p.qty);
    var cfd = p.cfd || null, entry = Dd(p.entry), exit, fee, gross;
    if (cfd) {
      exit = target ? Dd(rawPrice) : cfdSlipExit(p.side, cfdExitSide(p.side, rawPrice, cfd), cfd);
      gross = (isLong(p.side) ? exit.sub(entry) : entry.sub(exit)).mul(k).mul(cfd.qc);
      fee = cfdComm(cfd, k, exit);
    } else {
      exit = target ? Dd(rawPrice) : slipped(p.side, rawPrice, st.settings.slipBps, false);
      fee = k.mul(exit).mul(pct(target ? st.settings.makerFee : st.settings.takerFee));
      gross = isLong(p.side) ? exit.sub(entry).mul(k) : entry.sub(exit).mul(k);
    }
    var mPart = Dd(p.margin).mul(k).div(q);
    st.cash = Dd(st.cash).add(mPart).add(gross).sub(fee).toPlain();
    if (!p.qty0) p.qty0 = p.qty;
    p.qty = q.sub(k).toPlain();
    p.margin = Dd(p.margin).sub(mPart).toPlain();
    var ex = { qty: k.toPlain(), price: exit.toPlain(), time: time, kind: target ? "TP" : "PARTIAL", gross: gross.toPlain(), fee: fee.toPlain() };
    if (target) ex.target = target;
    p.exits = (p.exits || []).concat([ex]);
    // liquidation and margin again after every partial close (isolated crypto: same price; CFD stop-out moves)
    p.liq = cfd ? cfdLiq(p.side, entry, Dd(p.qty), cfd, st.cash, Dd(p.margin)).toPlain() : liqPrice(p.side, entry, p.lev, st.settings.mmr).toPlain();
    return ex;
  }
  /* quantity for a share of the open position (25 / 50 / 75 % or any %), rounded down to the exchange step */
  function partQty(st, sharePct, step) {
    var p = st.position; if (!p) err("NO_POSITION");
    var k = Dd(p.qty).mul(pct(sharePct));
    if (step) k = k.floorToStep(step);
    return k.toPlain();
  }
  function cancelOrder(st, id) {
    var i = st.orders.findIndex(function (x) { return x.id === id; });
    if (i < 0) return false;
    st.cash = Dd(st.cash).add(st.orders[i].reserved).toPlain();
    st.orders.splice(i, 1);
    return true;
  }
  function setStops(st, sl, tp, price) {
    var p = st.position; if (!p) err("NO_POSITION");
    var ref = Dd(price);
    if (sl) { if (isLong(p.side) ? !Dd(sl).lt(ref) : !Dd(sl).gt(ref)) err(isLong(p.side) ? "SL_LONG" : "SL_SHORT");
      if (isLong(p.side) ? Dd(sl).le(p.liq) : Dd(sl).ge(p.liq)) err("SL_BEYOND_LIQ"); }
    if (tp) { if (isLong(p.side) ? !Dd(tp).gt(ref) : !Dd(tp).lt(ref)) err(isLong(p.side) ? "TP_LONG" : "TP_SHORT"); }
    p.sl = sl || null; p.tp = p.tps ? null : (tp || null);   // v5.4.0: with several targets the targets are changed with setTargets
  }

  /* Closes the position. kind: "SL" | "TP" | "MANUAL" | "LIQ" | "END". rawPrice = price before slippage. */
  function closePosition(st, rawPrice, time, kind, uncertain) {
    var p = st.position; if (!p) err("NO_POSITION");
    var q = Dd(p.qty), entry = Dd(p.entry), margin = Dd(p.margin), exit, fee, gross, net;
    var cfd = p.cfd || null;
    if (cfd) {
      /* MANUAL / END get the mid price; SL / TP / LIQ get a price that is already on the closing side. */
      if (kind === "MANUAL" || kind === "END") exit = cfdSlipExit(p.side, cfdExitSide(p.side, rawPrice, cfd), cfd);
      else if (kind === "SL") exit = cfdSlipExit(p.side, rawPrice, cfd);
      else exit = Dd(rawPrice);
      gross = (isLong(p.side) ? exit.sub(entry) : entry.sub(exit)).mul(q).mul(cfd.qc);
      fee = cfdComm(cfd, q, exit);
    } else if (kind === "LIQ") {
      exit = Dd(p.liq); fee = ZERO; gross = margin.neg();     // whole isolated margin lost
    } else {
      var maker = kind === "TP";
      exit = maker ? Dd(rawPrice) : slipped(p.side, rawPrice, st.settings.slipBps, false);
      fee = q.mul(exit).mul(pct(maker ? st.settings.makerFee : st.settings.takerFee));
      gross = isLong(p.side) ? exit.sub(entry).mul(q) : entry.sub(exit).mul(q);
    }
    st.cash = Dd(st.cash).add(margin).add(gross).sub(fee).toPlain();
    var exitPx = exit, qtyAll = p.qty, exits = null;
    if (p.exits && p.exits.length) {
      // v3.7.0: earlier partial closes – one trade with every exit and the quantity-weighted average exit price
      var lastEx = { qty: p.qty, price: exit.toPlain(), time: time, kind: kind, gross: gross.toPlain(), fee: fee.toPlain() };
      if (p._tgt) lastEx.target = p._tgt;
      exits = p.exits.concat([lastEx]);
      var qa = ZERO, val = ZERO;
      exits.forEach(function (x) { qa = qa.add(x.qty); val = val.add(Dd(x.qty).mul(x.price)); });
      p.exits.forEach(function (x) { gross = gross.add(x.gross); fee = fee.add(x.fee); });
      exitPx = val.div(qa); qtyAll = qa.toPlain();
    }
    var fees = Dd(p.entryFee).add(fee), funding = Dd(p.funding);
    net = gross.sub(fees).sub(funding);
    var tr = { id: p.id, symbol: p.symbol, exchange: p.exchange, mode: p.mode, side: p.side, qty: qtyAll, lev: p.lev,
      entry: p.entry, exit: exitPx.toPlain(), openTime: p.openTime, closeTime: time, reason: kind,
      gross: gross.toPlain(), fees: fees.toPlain(), funding: funding.toPlain(), net: net.toPlain(),
      r: p.plannedRisk && Dd(p.plannedRisk).gt(ZERO) ? net.div(p.plannedRisk).toPlain() : null,
      sl: p.sl, tp: p.tp, uncertain: !!(uncertain || p.uncertain), note: "" };
    // v5.3.0: start risk (entry → FIRST stop, fixed at the open – a moved stop never changes it) and the account at the open
    if (p.plannedRisk) tr.risk0 = p.plannedRisk;
    if (p.eq0) tr.eq0 = p.eq0;
    // v5.4.0: targets of the trade (price, quantity, reached) and "reached / planned" (targets with a price)
    if (p.tps) {
      tr.tps = p.tps.map(function (x) { var y = { n: x.n, price: x.price, qty: x.qty, hit: !!x.hit }; if (x.time) y.time = x.time; if (x.fill) y.fill = x.fill; return y; });
      var priced = p.tps.filter(function (x) { return x.price; });
      tr.targets = { hit: priced.filter(function (x) { return x.hit; }).length, n: priced.length };
      if (p.tpOpts) tr.tpOpts = p.tpOpts;
      if (p.qty0) tr.qty = p.qty0;
      if (!exits && p._tgt) tr.exits = [{ qty: p.qty, price: exit.toPlain(), time: time, kind: kind, gross: gross.toPlain(), fee: fee.toPlain(), target: p._tgt }];
    }
    delete p._tgt;
    if (exits) tr.exits = exits;
    if (p.trail) tr.trail = { mode: p.trail.mode, dist: p.trail.dist };
    if (cfd) {
      tr.lots = Dd(qtyAll).div(cfd.contract).toPlain();
      tr.spread = Dd(qtyAll).mul(cfd.half).mul("2").mul(cfd.qc).toPlain();
      tr.cfd = { broker: cfd.broker || "", account: cfd.account || "" };
    }
    st.trades.push(tr);
    st.position = null;
    return tr;
  }

  function applyFunding(st, rate, price) {
    var p = st.position; if (!p) return null;
    var pay = Dd(p.qty).mul(price).mul(rate);            // > 0: Long pays, Short receives
    if (!isLong(p.side)) pay = pay.neg();
    st.cash = Dd(st.cash).sub(pay).toPlain();
    p.funding = Dd(p.funding).add(pay).toPlain();
    return pay.toPlain();
  }

  /* Checks SL / TP / liquidation for an open position against one candle (o,h,l,c as strings). */
  function checkExits(st, c, time, sameCandleAsEntry) {
    var p = st.position; if (!p) return null;
    if (p.cfd) c = shiftCandle(c, isLong(p.side) ? Dd(p.cfd.half).neg() : Dd(p.cfd.half));   // bid for Long, ask for Short
    var L = isLong(p.side), o = Dd(c.o), h = Dd(c.h), l = Dd(c.l);
    var sl = p.sl ? Dd(p.sl) : null, tp = p.tp ? Dd(p.tp) : null, liq = Dd(p.liq);
    var worse = function (a, b) { return L ? a.le(b) : a.ge(b); };   // a is at or beyond b against the trader
    var better = function (a, b) { return L ? a.ge(b) : a.le(b); };
    if (p.tps) return checkTargetsExits(st, p, o, h, l, sl, liq, worse, better, L, time, sameCandleAsEntry);
    // 1. gap at the open
    if (!sameCandleAsEntry) {
      // opened beyond the liquidation price: with isolated margin the loss is capped at the margin → liquidation
      if (worse(o, liq)) return closePosition(st, o, time, "LIQ");
      if (sl && worse(o, sl)) return closePosition(st, o, time, "SL");
      if (tp && better(o, tp)) return closePosition(st, o, time, "TP");
    }
    // 2. inside the candle
    var ext = L ? l : h, fav = L ? h : l;
    var hitSL = sl && worse(ext, sl), hitLiq = worse(ext, liq), hitTP = !sameCandleAsEntry && tp && better(fav, tp);
    if (hitSL) return closePosition(st, sl, time, "SL", hitTP || sameCandleAsEntry);
    if (hitLiq) return closePosition(st, liq, time, "LIQ", hitTP || sameCandleAsEntry);
    if (hitTP) return closePosition(st, tp, time, "TP");
    return null;
  }

  /* v5.4.0: one candle against stop, liquidation and several targets (nearest first). Conservative: stop before targets. */
  function checkTargetsExits(st, p, o, h, l, sl, liq, worse, better, L, time, same) {
    var open = function () { return p.tps.filter(function (x) { return !x.hit && x.price && Dd(x.qty).gt(ZERO); }); };
    var hits = [], tr = null;
    if (!same) {
      if (worse(o, liq)) return closePosition(st, o, time, "LIQ");
      if (sl && worse(o, sl)) return closePosition(st, o, time, "SL");
      var gap = open().filter(function (x) { return better(o, Dd(x.price)); });
      for (var i = 0; i < gap.length; i++) { hits.push(gap[i]); tr = fillTarget(st, gap[i], o, time); if (tr) return tr; }
    }
    var ext = L ? l : h, fav = L ? h : l;
    var reach = same ? [] : open().filter(function (x) { return better(fav, Dd(x.price)); });
    if (sl && worse(ext, sl)) return closePosition(st, sl, time, "SL", reach.length > 0 || same);
    if (worse(ext, liq)) return closePosition(st, liq, time, "LIQ", reach.length > 0 || same);
    for (var j = 0; j < reach.length; j++) { hits.push(reach[j]); tr = fillTarget(st, reach[j], Dd(reach[j].price), time); if (tr) return tr; }
    if (hits.length) moveStopAfterTargets(st, p, hits);
    return null;
  }
  /* after targets were reached in this candle: break-even after TP1 and/or stop to the previous target (only towards the price) */
  function moveStopAfterTargets(st, p, hits) {
    var opts = p.tpOpts || {}, L = isLong(p.side), cand = [];
    hits.forEach(function (t) {
      if (opts.be && t.n === 1) cand.push(breakEvenStop(st, p));
      if (opts.trail && t.n >= 2) {
        var prev = p.tps.filter(function (x) { return x.n === t.n - 1 && x.price; })[0];
        if (prev) cand.push(Dd(prev.price));
      }
    });
    // on the price grid of the market: Long rounds up, Short down (never a stop that loses a little)
    if (p.tick && Dd(p.tick).gt(ZERO)) cand = cand.map(function (x) {
      var f = x.floorToStep(p.tick);
      if (L && f.lt(x)) f = f.add(p.tick);
      return f;
    });
    cand.forEach(function (x) {
      if (!p.sl || (L ? x.gt(p.sl) : x.lt(p.sl))) { p.sl = x.toPlain(); p.slMoved = true; }
    });
  }

  /* Processes one finished candle (replay) or one price (live: pass o=h=l=c=price).
     funding: optional [{t, rate}] list; every funding time in (prevTime, candle end] is applied at the close. */
  function onCandle(st, c, time, opts) {
    opts = opts || {};
    var events = [];
    if (opts.closed) {                                          // CFD market closed at the broker: no fills, no exits
      st.equity.push([time, equity(st, c.c).toPlain()]);
      if (st.equity.length > 5000) st.equity.splice(0, st.equity.length - 5000);
      return [{ type: "CLOSED" }];
    }
    // pending limit order
    if (!st.position && st.orders.length) {
      var od = st.orders[0], L = isLong(od.side), lim = Dd(od.price), isStop = od.type === "stop";
      var oc = od.cfd ? shiftCandle(c, L ? Dd(od.cfd.half) : Dd(od.cfd.half).neg()) : c;   // ask for Long, bid for Short
      var o = Dd(oc.o), l = Dd(oc.l), h = Dd(oc.h), fill = null;
      if (isStop) {
        var raw = null;
        if (L ? o.ge(lim) : o.le(lim)) raw = o;                 // gap through the stop: the open
        else if (L ? h.ge(lim) : l.le(lim)) raw = lim;          // reached during the candle
        if (raw) fill = od.cfd ? (L ? raw.add(od.cfd.slip || "0") : raw.sub(od.cfd.slip || "0")) : slipped(od.side, raw, st.settings.slipBps, true);
      } else if (L ? o.le(lim) : o.ge(lim)) fill = o;           // opened already better than the limit
      else if (L ? l.le(lim) : h.ge(lim)) fill = lim;           // touched during the candle
      if (fill && isStop) {
        var qq = Dd(od.qty), need = od.cfd ? qq.mul(fill).mul(od.cfd.qc).div(od.lev || "1").add(cfdComm(od.cfd, qq, fill))
          : qq.mul(fill).div(od.lev || "1").add(qq.mul(fill).mul(pct(st.settings.takerFee)));
        if (need.gt(Dd(st.cash).add(od.reserved))) {
          st.cash = Dd(st.cash).add(od.reserved).toPlain();
          st.orders.splice(0, 1);
          events.push({ type: "REJECT", id: od.id, price: fill.toPlain(), code: "CASH" });
          fill = null;
        }
      }
      if (fill) {
        st.cash = Dd(st.cash).add(od.reserved).toPlain();
        st.orders.splice(0, 1);
        var pos = openPosition(st, od, fill, time, !isStop);
        events.push({ type: "FILL", price: fill.toPlain(), id: pos.id });
        var ex = checkExits(st, c, time, true);
        if (ex) { events.push({ type: "CLOSE", trade: ex }); }
      }
    } else if (st.position) {
      var p0 = st.position, nEx = (p0.exits || []).length, sl0 = p0.sl;
      var tr = checkExits(st, c, time, false);
      // v5.4.0: one event per target reached (also when the last one closes the trade) and the moved stop
      var exl = tr ? (tr.exits || []) : (p0.exits || []);
      exl.slice(nEx).forEach(function (x) { if (x.target) events.push({ type: "TARGET", n: x.target, qty: x.qty, price: x.price }); });
      if (tr) events.push({ type: "CLOSE", trade: tr });
      else if (st.position && st.position.sl !== sl0) events.push({ type: "STOP_MOVED", sl: st.position.sl });
    }
    // the fill candle does not move a fresh trailing stop: its high/low may have come before the fill
    if (st.position && st.position.trail && !events.some(function (e) { return e.type === "FILL"; })) {
      var moved = moveTrail(st, c);
      if (moved) events.push({ type: "TRAIL", sl: moved });
    }
    if (opts.fundingRate != null && st.position && !st.position.cfd) {
      var pay = applyFunding(st, opts.fundingRate, c.c);
      events.push({ type: "FUNDING", amount: pay });
    }
    st.equity.push([time, equity(st, c.c).toPlain()]);
    if (st.equity.length > 5000) st.equity.splice(0, st.equity.length - 5000);
    return events;
  }

  function unrealized(st, price) {
    var p = st.position; if (!p) return ZERO;
    var q = Dd(p.qty), e = Dd(p.entry), x = Dd(price);
    if (p.cfd) { x = cfdExitSide(p.side, x, p.cfd); return (isLong(p.side) ? x.sub(e) : e.sub(x)).mul(q).mul(p.cfd.qc); }
    return isLong(p.side) ? x.sub(e).mul(q) : e.sub(x).mul(q);
  }
  function equity(st, price) {
    var eq = Dd(st.cash);
    if (st.position) eq = eq.add(st.position.margin).add(unrealized(st, price));
    st.orders.forEach(function (o) { eq = eq.add(o.reserved); });
    return eq;
  }

  /* Position size from risk %, using the tested Lotwise engine (fees + slippage included, rounded down). */
  function sizeByRisk(st, side, entry, sl, riskPct, spec) {
    var r = ENG.positionSize({ side: side, equity: equity(st, entry).toPlain(), riskPercent: riskPct, entry: entry, stop: sl,
      qtyStep: spec && spec.step, minQty: spec && spec.minQty, minNotional: spec && spec.minNotional,
      costs: { entryFee: pct(st.settings.takerFee).toPlain(), exitFee: pct(st.settings.takerFee).toPlain(), slippageBps: st.settings.slipBps } });
    return r.quantity.toPlain();
  }

  /* ------------------------------------------------------------------- statistics ---- */
  function stats(st) {
    var tr = st.trades, n = tr.length, wins = 0, grossWin = ZERO, grossLoss = ZERO, total = ZERO, rs = [], unc = 0;
    tr.forEach(function (t) {
      var x = Dd(t.net); total = total.add(x);
      if (x.gt(ZERO)) { wins++; grossWin = grossWin.add(x); } else grossLoss = grossLoss.add(x.neg());
      if (t.r != null) rs.push(Dd(t.r));
      if (t.uncertain) unc++;
    });
    var peak = Dd(st.start), maxDd = ZERO, bal = Dd(st.start);
    tr.forEach(function (t) { bal = bal.add(t.net); if (bal.gt(peak)) peak = bal; var dd = peak.sub(bal).div(peak).mul(HUNDRED); if (dd.gt(maxDd)) maxDd = dd; });
    var avgR = rs.length ? rs.reduce(function (a, b) { return a.add(b); }, ZERO).div(String(rs.length)) : null;
    return { trades: n, wins: wins, winRate: n ? Dd(String(wins)).div(String(n)).mul(HUNDRED) : null,
      profitFactor: grossLoss.gt(ZERO) ? grossWin.div(grossLoss) : null, total: total,
      expectancy: n ? total.div(String(n)) : null, avgR: avgR, maxDrawdown: maxDd, uncertain: unc };
  }

  /* ------------------------------------------------------------------------ replay ---- */
  /* Holds all loaded candles but only ever hands out the ones up to the current one. */
  function Replay(candles, startIndex) {
    this._all = candles.slice();
    this.i = Math.max(0, Math.min(startIndex, this._all.length - 1));
    this._snapshots = [];
  }
  Replay.prototype.visible = function () { return this._all.slice(0, this.i + 1); };
  Replay.prototype.current = function () { return this._all[this.i]; };
  Replay.prototype.canStep = function () { return this.i + 1 < this._all.length; };
  Replay.prototype.append = function (more) {             // more future candles arrive from the network
    var last = this._all.length ? this._all[this._all.length - 1].t : -Infinity;
    for (var k = 0; k < more.length; k++) if (more[k].t > last) { this._all.push(more[k]); last = more[k].t; }
  };
  Replay.prototype.remaining = function () { return this._all.length - 1 - this.i; };
  /* step: reveals the next candle and runs the account against it. snapshot = JSON of the account before. */
  /* isClosed(t): optional, true while the (CFD) market is closed at the candle's start time. */
  Replay.prototype.step = function (st, tfMs, fundingList, isClosed) {
    if (!this.canStep()) return null;
    this._snapshots.push({ i: this.i, st: JSON.stringify(st) });
    if (this._snapshots.length > 1000) this._snapshots.shift();
    this.i += 1;
    var c = this._all[this.i], end = c.t + tfMs, rate = null;
    if (fundingList) fundingList.forEach(function (f) { if (f.t > c.t && f.t <= end) rate = rate === null ? Dd(f.rate) : rate.add(f.rate); });
    return onCandle(st, c, end, { fundingRate: rate === null ? null : rate.toPlain(), closed: isClosed ? !!isClosed(c.t) : false });
  };
  /* back: restores the account and position from before the last step. Returns the restored account or null. */
  Replay.prototype.back = function () {
    var s = this._snapshots.pop(); if (!s) return null;
    this.i = s.i; return JSON.parse(s.st);
  };

  /* --------------------------------------------------------------- import/export ---- */
  function validAccount(x) {
    return !!x && x.version === 1 && typeof x.cash === "string" && Array.isArray(x.trades) && Array.isArray(x.orders);
  }

  /* Imported/stored JSON is untrusted: drop prototype keys, cap depth, sizes and string length,
     and keep the fields that end up in HTML attributes (id, side) to a safe alphabet. */
  var UNSAFE_KEYS = { "__proto__": 1, "constructor": 1, "prototype": 1 };
  var SAFE_ID = /^[A-Za-z0-9_.:-]{1,80}$/;
  function cleanJson(v, depth, key) {
    depth = depth || 0;
    if (v === null || typeof v === "boolean") return v;
    if (typeof v === "number") return isFinite(v) ? v : null;
    if (typeof v === "string") {
      if (key === "side") return v === "SHORT" ? "SHORT" : "LONG";
      if (key === "id" && !SAFE_ID.test(v)) return null;
      return v.length > 4000 ? v.slice(0, 4000) : v;
    }
    if (depth > 8 || typeof v !== "object") return null;
    if (Array.isArray(v)) {
      return v.slice(0, 50000).map(function (x) { return cleanJson(x, depth + 1, null); });
    }
    var out = {};
    Object.keys(v).slice(0, 200).forEach(function (k) {
      if (UNSAFE_KEYS[k] === 1 || k.length > 80) return;
      out[k] = cleanJson(v[k], depth + 1, k);
    });
    return out;
  }
  function sanitizeAccount(x) {
    if (!validAccount(x)) return x;
    var a = cleanJson(x, 0, null);
    [a.trades, a.orders].forEach(function (list) {
      list.forEach(function (row, i) {
        if (row && typeof row === "object" && row.id === null) row.id = "x" + i;
      });
    });
    if (a.position && typeof a.position === "object" && a.position.id === null) a.position.id = "p0";
    return a;
  }

  /* Geo/network blocks often return no CORS headers → fetch throws TypeError ("Failed to fetch"). */
  var BINANCE_BLOCKED_KEY = "lw_binance_blocked"; // legacy single-flag (kept)
  var EX_BLOCKED_PREFIX = "lw_ex_blocked_";
  function isExchangeUnavailable(err) {
    if (!err) return false;
    if (err.restricted) return true;
    var st = err.status || 0;
    if (st === 451 || st === 403) return true;
    var name = err.name || "";
    var msg = String(err.message || err.body || "");
    if (typeof TypeError !== "undefined" && err instanceof TypeError) return true;
    if (name === "TypeError" || name === "AbortError") return true;
    if (/Failed to fetch/i.test(msg) || /NetworkError/i.test(msg) || /Load failed/i.test(msg)) return true;
    if (/TIMEOUT/i.test(msg) || /aborted/i.test(msg) || /network/i.test(msg)) return true;
    if (/restricted\s+location/i.test(msg)) return true;
    return false;
  }
  function isBinanceUnavailable(err) { return isExchangeUnavailable(err); }
  function isExchangeBlocked(exId, storage) {
    storage = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!storage) return false;
    try {
      if (exId === "binance" && storage.getItem(BINANCE_BLOCKED_KEY) === "1") return true;
      return storage.getItem(EX_BLOCKED_PREFIX + exId) === "1";
    } catch (e) { return false; }
  }
  function setExchangeBlocked(exId, on, storage) {
    storage = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!storage || !exId) return;
    try {
      if (exId === "binance") {
        if (on) storage.setItem(BINANCE_BLOCKED_KEY, "1");
        else storage.removeItem(BINANCE_BLOCKED_KEY);
      }
      if (on) storage.setItem(EX_BLOCKED_PREFIX + exId, "1");
      else storage.removeItem(EX_BLOCKED_PREFIX + exId);
    } catch (e) {}
  }
  function preferOkxStored(storage) { return isExchangeBlocked("binance", storage); }
  function setBinanceBlocked(on, storage) { setExchangeBlocked("binance", on, storage); }
  function caps(exId) {
    var e = EXCHANGES[exId];
    return (e && e.capabilities) || { rest: true, ws: true, replay: true };
  }
  function exchangeIds() { return EXCHANGE_ORDER.slice(); }
  function exchangeNames() {
    return EXCHANGE_ORDER.map(function (id) { return EXCHANGES[id].name; });
  }

  return { TF_MS: TF_MS, TF_LIST: TF_LIST, TF_BUILD: TF_BUILD, tfFloor: tfFloor, aggregateCandles: aggregateCandles,
    nativeTfs: nativeTfs, tfPlan: tfPlan, loadKlines: loadKlines, liveAggregator: liveAggregator, SYMBOLS: SYMBOLS, MARKETS: MARKETS, EXCHANGES: EXCHANGES, EXCHANGE_ORDER: EXCHANGE_ORDER,
    FALLBACK_EX: FALLBACK_EX, DEFAULT_SETTINGS: DEFAULT_SETTINGS,
    marketsForExchange: marketsForExchange, symbolsForExchange: symbolsForExchange, marketById: marketById, addMarket: addMarket, listSpec: listSpec,
    newAccount: newAccount, liqPrice: liqPrice, checkOrder: checkOrder, marketOrder: marketOrder, limitOrder: limitOrder, stopOrder: stopOrder, setTrail: setTrail, moveTrail: moveTrail, trailStop: trailStop,
    closePart: closePart, partQty: partQty, setTargets: setTargets, checkTargets: checkTargets, breakEvenStop: breakEvenStop,
    cancelOrder: cancelOrder, setStops: setStops, closePosition: closePosition, applyFunding: applyFunding,
    onCandle: onCandle, unrealized: unrealized, equity: equity, sizeByRisk: sizeByRisk, stats: stats,
    Replay: Replay, validAccount: validAccount, sanitizeAccount: sanitizeAccount, cleanJson: cleanJson,
    isBinanceUnavailable: isBinanceUnavailable, isExchangeUnavailable: isExchangeUnavailable,
    preferOkxStored: preferOkxStored, setBinanceBlocked: setBinanceBlocked,
    isExchangeBlocked: isExchangeBlocked, setExchangeBlocked: setExchangeBlocked,
    caps: caps, exchangeIds: exchangeIds, exchangeNames: exchangeNames,
    pairLabel: pairLabel, chartTitle: chartTitle, nextHourMs: nextHourMs,
    CFD_ORDER: CFD_ORDER, registerCfd: registerCfd, isCfd: isCfd, cfdEntry: cfdEntry, cfdExitSide: cfdExitSide, cfdComm: cfdComm,
    cfdLiq: cfdLiq, cfdPlannedRisk: cfdPlannedRisk,
    BINANCE_BLOCKED_KEY: BINANCE_BLOCKED_KEY };
})();
if (typeof module !== "undefined") module.exports = Paper;
