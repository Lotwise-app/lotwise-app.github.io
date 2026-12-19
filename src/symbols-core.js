/**
 * Lotwise v4.3.0 – all tradable USDT / USDC pairs of the supported exchanges (spot + perpetual).
 * ONE module for the daily GitHub job (scripts/symbols/fetch-symbols.mjs) AND the browser:
 * - parsers for the public (keyless) instrument lists of OKX, Binance, Bybit, Bitget, Gate, MEXC, BingX, Hyperliquid
 * - compact rows (data/symbols.json), search index (< 50 ms on a phone), filters, risk warnings
 * - exact rounding of position sizes to the real step size and contract size of a pair (Long and Short)
 * - favourites + recently used (localStorage only)
 *
 * Row (array, see COLS) – numbers that must stay exact are decimal strings:
 *   [ex, type (0 spot / 1 perp), base, quote, sym (null = default format), tick, step, minQty, contract, maxLev,
 *    vol24h (quote currency ≈ USD), spread %, listed ms, name]
 * step and minQty are in COINS (contracts × contract size); contract = coins per contract ("1" for spot).
 * Honesty: a value the exchange does not publish stays null and is shown as "–". Nothing is guessed.
 */
var LotwiseSymbols = (function (root) {
  "use strict";
  var EXCHANGES = ["okx", "binance", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"];
  var EX_NAMES = { okx: "OKX", binance: "Binance", bybit: "Bybit", bitget: "Bitget", gate: "Gate", mexc: "MEXC", bingx: "BingX", hyperliquid: "Hyperliquid" };
  var COLS = ["ex", "type", "base", "quote", "sym", "tick", "step", "minQty", "contract", "maxLev", "vol", "spread", "listed", "name"];
  var QUOTES = ["USDT", "USDC"];
  var MIN_VOL_DEFAULT = 1000000;   // default filter: 24h volume ≥ 1 Mio. USD
  var SPREAD_WARN = 0.5;           // % – "large spread"
  var NEW_DAYS = 30;               // listed less than 30 days ago → "new"
  var MAX_AGE = 24 * 3600 * 1000;  // refresh when older than 24 h
  var DAY = 24 * 3600 * 1000;

  /* ———————————————————————— exact decimal strings ———————————————————————— */
  function dec(x) {
    if (x == null || x === "") return null;
    var s = String(x).trim();
    if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return null;
    if (/e/i.test(s)) {
      var n = Number(s);
      if (!isFinite(n)) return null;
      var m = /^([+-]?)(\d+)(?:\.(\d*))?e([+-]?\d+)$/i.exec(s);
      var digits = m[2] + (m[3] || ""), exp = Number(m[4]) - (m[3] || "").length;
      if (exp >= 0) s = m[1] + digits + new Array(exp + 1).join("0");
      else {
        var k = -exp;
        if (digits.length <= k) digits = new Array(k - digits.length + 2).join("0") + digits;
        s = m[1] + digits.slice(0, digits.length - k) + "." + digits.slice(digits.length - k);
      }
    }
    if (s[0] === "+") s = s.slice(1);
    if (s[0] === ".") s = "0" + s;
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    s = s.replace(/^(-?)0+(\d)/, "$1$2");
    return s === "-0" ? "0" : s;
  }
  function split(s) { var p = s.split("."), f = p[1] || ""; return { int: BigInt((p[0] || "0") + f), scale: f.length }; }
  function join(int, scale) {
    var neg = int < BigInt(0), s = (neg ? -int : int).toString();
    if (scale > 0) { while (s.length < scale + 1) s = "0" + s; s = s.slice(0, -scale) + "." + s.slice(-scale); }
    return dec((neg ? "-" : "") + s);
  }
  function align(a, b) {
    var x = split(a), y = split(b), sc = Math.max(x.scale, y.scale);
    var t = BigInt(10);
    return { a: x.int * pow(t, sc - x.scale), b: y.int * pow(t, sc - y.scale), scale: sc };
  }
  function pow(b, e) { var r = BigInt(1); for (var i = 0; i < e; i++) r *= b; return r; }
  function mulDec(a, b) {
    a = dec(a); b = dec(b); if (a == null || b == null) return null;
    var x = split(a), y = split(b);
    return join(x.int * y.int, x.scale + y.scale);
  }
  function addDec(a, b) { var q = align(dec(a), dec(b)); return join(q.a + q.b, q.scale); }
  function subDec(a, b) { var q = align(dec(a), dec(b)); return join(q.a - q.b, q.scale); }
  function cmpDec(a, b) { var q = align(dec(a), dec(b)); return q.a < q.b ? -1 : q.a > q.b ? 1 : 0; }
  /** a / b rounded toward zero to an integer (BigInt) – a, b ≥ 0 */
  function divInt(a, b) { var q = align(dec(a), dec(b)); if (q.b === BigInt(0)) throw new Error("DIV0"); return q.a / q.b; }
  /** largest multiple of step that is ≤ x (x ≥ 0) */
  function floorTo(x, step) { var n = divInt(x, step); return mulDec(n.toString(), step); }
  /** smallest multiple of step that is ≥ x (x ≥ 0) */
  function ceilTo(x, step) { var f = floorTo(x, step); return cmpDec(f, x) === 0 ? f : addDec(f, step); }
  function pow10(n) { n = Number(n); if (!isFinite(n) || n > 30 || n < -30) return null; return n >= 0 ? "1" + new Array(n + 1).join("0") : join(BigInt(1), -n); }
  function isPos(s) { return s != null && /^\d*\.?\d+$/.test(String(s)) && Number(s) > 0; }

  /* ———————————————————————— parsers (raw public JSON → rows) ———————————————————————— */
  function num(x) { var n = Number(x); return x !== null && x !== "" && isFinite(n) ? n : null; }
  function vol(x) { var n = num(x); return n != null && n >= 0 ? Math.round(n) : null; }
  function spread(bid, ask) {
    var b = num(bid), a = num(ask);
    if (!(b > 0) || !(a > 0) || a < b) return null;
    return Math.round(((a - b) / ((a + b) / 2)) * 100 * 1000) / 1000;
  }
  function ms(x, unit) { var n = num(x); return n && n > 0 ? Math.round(n * (unit || 1)) : null; }
  function up(s) { return String(s == null ? "" : s).toUpperCase(); }
  function defaultSym(ex, type, base, quote) {
    switch (ex) {
      case "okx": return base + "-" + quote + (type ? "-SWAP" : "");
      case "binance": case "bybit": return base + quote;
      case "bitget": return type && quote === "USDC" ? base + "PERP" : base + quote;
      case "gate": return base + "_" + quote;
      case "mexc": return type ? base + "_" + quote : base + quote;
      case "bingx": return base + "-" + quote;
      case "hyperliquid": return type ? base : base + "/" + quote;
    }
    return base + quote;
  }
  function row(ex, type, base, quote, sym, tick, step, minQty, contract, maxLev, v, sp, listed, name) {
    base = up(base); quote = up(quote); sym = String(sym);
    var r = [EXCHANGES.indexOf(ex), type, base, quote, sym === defaultSym(ex, type, base, quote) ? null : sym, dec(tick), dec(step),
      isPos(dec(minQty)) ? dec(minQty) : dec(step), isPos(dec(contract)) ? dec(contract) : "1",
      num(maxLev) > 0 ? num(maxLev) : null, v, sp, listed, name ? String(name).slice(0, 60) : null];
    return r;
  }
  function byKey(arr, k) { var m = {}; (arr || []).forEach(function (x) { if (x && x[k] != null) m[String(x[k])] = x; }); return m; }
  function okQuote(q) { return QUOTES.indexOf(q) >= 0; }

  function parseOkx(r) {
    var out = [], st = byKey(r.spotTickers && r.spotTickers.data, "instId"), wt = byKey(r.swapTickers && r.swapTickers.data, "instId");
    ((r.spot && r.spot.data) || []).forEach(function (s) {
      if (s.state !== "live" || !okQuote(s.quoteCcy)) return;
      var t = st[s.instId] || {};
      out.push(row("okx", 0, s.baseCcy, s.quoteCcy, s.instId, s.tickSz, s.lotSz, s.minSz, "1", null, vol(t.volCcy24h), spread(t.bidPx, t.askPx), ms(s.listTime)));
    });
    ((r.swap && r.swap.data) || []).forEach(function (s) {
      if (s.state !== "live" || s.ctType !== "linear" || !okQuote(s.settleCcy)) return;
      var t = wt[s.instId] || {};
      // linear SWAP: volCcy24h is in the base coin → × last price
      var v = num(t.volCcy24h) != null && num(t.last) != null ? Math.round(num(t.volCcy24h) * num(t.last)) : null;
      out.push(row("okx", 1, s.ctValCcy, s.settleCcy, s.instId, s.tickSz, mulDec(s.ctVal, s.lotSz), mulDec(s.ctVal, s.minSz), s.ctVal, s.lever, v, spread(t.bidPx, t.askPx), ms(s.listTime)));
    });
    return out;
  }
  function binFilters(s) { var f = {}; (s.filters || []).forEach(function (x) { f[x.filterType] = x; }); return f; }
  function parseBinance(r) {
    var out = [], st = byKey(r.spotTickers, "symbol"), pt = byKey(r.perpTickers, "symbol"), pb = byKey(r.perpBook, "symbol");
    ((r.spot && r.spot.symbols) || []).forEach(function (s) {
      if (s.status !== "TRADING" || !okQuote(s.quoteAsset) || s.isSpotTradingAllowed === false) return;
      var f = binFilters(s), t = st[s.symbol] || {};
      out.push(row("binance", 0, s.baseAsset, s.quoteAsset, s.symbol, f.PRICE_FILTER && f.PRICE_FILTER.tickSize, f.LOT_SIZE && f.LOT_SIZE.stepSize,
        f.LOT_SIZE && f.LOT_SIZE.minQty, "1", null, vol(t.quoteVolume), spread(t.bidPrice, t.askPrice), null));
    });
    ((r.perp && r.perp.symbols) || []).forEach(function (s) {
      if (s.status !== "TRADING" || s.contractType !== "PERPETUAL" || !okQuote(s.quoteAsset)) return;
      var f = binFilters(s), t = pt[s.symbol] || {}, b = pb[s.symbol] || {};
      var lot = f.MARKET_LOT_SIZE || f.LOT_SIZE || {};
      out.push(row("binance", 1, s.baseAsset, s.quoteAsset, s.symbol, f.PRICE_FILTER && f.PRICE_FILTER.tickSize, lot.stepSize, lot.minQty, "1", null,
        vol(t.quoteVolume), spread(b.bidPrice, b.askPrice), ms(s.onboardDate)));
    });
    return out;
  }
  function parseBybit(r) {
    var out = [], st = byKey(r.spotTickers, "symbol"), lt = byKey(r.linearTickers, "symbol");
    (r.spot || []).forEach(function (s) {
      if (s.status !== "Trading" || !okQuote(s.quoteCoin)) return;
      var t = st[s.symbol] || {}, lf = s.lotSizeFilter || {};
      out.push(row("bybit", 0, s.baseCoin, s.quoteCoin, s.symbol, s.priceFilter && s.priceFilter.tickSize, lf.basePrecision, lf.minOrderQty, "1", null,
        vol(t.turnover24h), spread(t.bid1Price, t.ask1Price), null));
    });
    (r.linear || []).forEach(function (s) {
      if (s.status !== "Trading" || s.contractType !== "LinearPerpetual" || !okQuote(s.settleCoin)) return;
      var t = lt[s.symbol] || {}, lf = s.lotSizeFilter || {};
      out.push(row("bybit", 1, s.baseCoin, s.settleCoin, s.symbol, s.priceFilter && s.priceFilter.tickSize, lf.qtyStep, lf.minOrderQty, "1",
        s.leverageFilter && s.leverageFilter.maxLeverage, vol(t.turnover24h), spread(t.bid1Price, t.ask1Price), ms(s.launchTime)));
    });
    return out;
  }
  /** Bitget USD volume: quoteVolume (fallback usdtVolume), cross-checked with baseVolume × lastPr.
   *  Some listings (tokenized stocks) report quoteVolume far off; when both differ by more than 3×, the smaller one is taken. */
  function bitgetVol(t) {
    var q = num(t.quoteVolume != null ? t.quoteVolume : t.usdtVolume), b = num(t.baseVolume), l = num(t.lastPr);
    var c = b != null && l != null ? b * l : null;
    if (q == null) return vol(c);
    if (c != null && c >= 0 && q > 3 * c) return vol(c);
    return vol(q);
  }
  function parseBitget(r) {
    var out = [], st = byKey(r.spotTickers && r.spotTickers.data, "symbol");
    ((r.spot && r.spot.data) || []).forEach(function (s) {
      if (s.status !== "online" || !okQuote(s.quoteCoin)) return;
      var t = st[s.symbol] || {}, step = pow10(-Number(s.quantityPrecision));
      out.push(row("bitget", 0, s.baseCoin, s.quoteCoin, s.symbol, pow10(-Number(s.pricePrecision)), step, s.minTradeAmount, "1", null,
        bitgetVol(t), spread(t.bidPr, t.askPr), ms(s.openTime)));
    });
    ["usdt", "usdc"].forEach(function (k) {
      var tk = byKey(r[k + "Tickers"] && r[k + "Tickers"].data, "symbol");
      ((r[k] && r[k].data) || []).forEach(function (s) {
        if ((s.symbolStatus && s.symbolStatus !== "normal") || (s.symbolType && s.symbolType !== "perpetual") || !okQuote(s.quoteCoin)) return;
        var t = tk[s.symbol] || {};
        // price step = priceEndStep × 10^-pricePlace (e.g. 5 × 0.001 = 0.005)
        var tick = mulDec(isPos(s.priceEndStep) ? s.priceEndStep : "1", pow10(-Number(s.pricePlace)));
        out.push(row("bitget", 1, s.baseCoin, s.quoteCoin, s.symbol, tick, s.sizeMultiplier, s.minTradeNum, "1", s.maxLever,
          bitgetVol(t), spread(t.bidPr, t.askPr), ms(s.launchTime || s.openTime)));
      });
    });
    return out;
  }
  function parseGate(r) {
    var out = [], st = byKey(r.spotTickers, "currency_pair"), pt = byKey(r.perpTickers, "contract");
    (r.spot || []).forEach(function (s) {
      if (s.trade_status !== "tradable" || !okQuote(s.quote)) return;
      var t = st[s.id] || {}, step = pow10(-Number(s.amount_precision));
      out.push(row("gate", 0, s.base, s.quote, s.id, pow10(-Number(s.precision)), step, s.min_base_amount, "1", null,
        vol(t.quote_volume), spread(t.highest_bid, t.lowest_ask), ms(s.buy_start, 1000), s.base_name));
    });
    (r.perp || []).forEach(function (s) {
      if (s.in_delisting || (s.status && s.status !== "trading") || !/_USDT$/.test(s.name || "")) return;
      var t = pt[s.name] || {};
      // 1 contract = quanto_multiplier coins; orders in whole contracts
      out.push(row("gate", 1, s.name.replace(/_USDT$/, ""), "USDT", s.name, s.order_price_round, s.quanto_multiplier,
        mulDec(s.quanto_multiplier, s.order_size_min || 1), s.quanto_multiplier, s.leverage_max, vol(t.volume_24h_quote),
        spread(t.highest_bid, t.lowest_ask), ms(s.launch_time || s.create_time, 1000)));
    });
    return out;
  }
  function parseMexc(r) {
    var out = [], st = byKey(r.spotTickers, "symbol"), pt = byKey(r.perpTickers && r.perpTickers.data, "symbol");
    ((r.spot && r.spot.symbols) || []).forEach(function (s) {
      var on = s.status === "1" || s.status === "ENABLED" || s.status === "TRADING";
      if (!on || s.isSpotTradingAllowed === false || !okQuote(s.quoteAsset)) return;
      var t = st[s.symbol] || {};
      var step = isPos(dec(s.baseSizePrecision)) ? s.baseSizePrecision : pow10(-Number(s.baseAssetPrecision));
      out.push(row("mexc", 0, s.baseAsset, s.quoteAsset, s.symbol, pow10(-Number(s.quotePrecision)), step, step, "1", null,
        vol(t.quoteVolume), spread(t.bidPrice, t.askPrice), null, s.fullName));
    });
    ((r.perp && r.perp.data) || []).forEach(function (s) {
      var q = s.settleCoin || s.quoteCoin;
      if (s.state !== 0 || !okQuote(q)) return;
      var t = pt[s.symbol] || {};
      out.push(row("mexc", 1, s.baseCoin, q, s.symbol, s.priceUnit, mulDec(s.contractSize, s.volUnit || 1), mulDec(s.contractSize, s.minVol || 1), s.contractSize,
        s.maxLeverage, vol(t.amount24), spread(t.bid1, t.ask1), ms(s.openingTime || s.createTime)));
    });
    return out;
  }
  function parseBingx(r) {
    var out = [], st = byKey(r.spotTickers && r.spotTickers.data, "symbol"), pt = byKey(r.perpTickers && r.perpTickers.data, "symbol");
    ((r.spot && r.spot.data && r.spot.data.symbols) || []).forEach(function (s) {
      var p = String(s.symbol || "").split("-");
      if (s.status !== 1 || p.length !== 2 || !okQuote(p[1])) return;
      var t = st[s.symbol] || {};
      out.push(row("bingx", 0, p[0], p[1], s.symbol, s.tickSize, s.stepSize, s.minQty, "1", null,
        vol(t.quoteVolume), spread(t.bidPrice, t.askPrice), ms(s.timeOnline)));
    });
    ((r.perp && r.perp.data) || []).forEach(function (s) {
      var p = String(s.symbol || "").split("-");
      if ((s.status != null && s.status !== 1) || p.length !== 2 || !okQuote(p[1])) return;
      var t = pt[s.symbol] || {}, step = pow10(-Number(s.quantityPrecision));
      out.push(row("bingx", 1, p[0], p[1], s.symbol, pow10(-Number(s.pricePrecision)), step, s.tradeMinQuantity, "1",
        s.maxLongLeverage, vol(t.quoteVolume), spread(t.bidPrice, t.askPrice), ms(s.launchTime)));
    });
    return out;
  }
  /* Hyperliquid prices: at most 5 significant figures and at most (6 perp / 8 spot) − szDecimals decimals */
  function hlTick(px, maxDec) {
    var p = num(px);
    if (!(p > 0)) return pow10(-Math.max(0, maxDec));
    return pow10(Math.max(Math.floor(Math.log10(p)) - 4, -Math.max(0, maxDec)));
  }
  function parseHyperliquid(r) {
    var out = [], pm = r.perp && r.perp[0], pc = (r.perp && r.perp[1]) || [];
    ((pm && pm.universe) || []).forEach(function (u, i) {
      if (u.isDelisted) return;
      var c = pc[i] || {}, sz = Number(u.szDecimals || 0), step = pow10(-sz), ip = c.impactPxs || [];
      out.push(row("hyperliquid", 1, u.name, "USDC", u.name, hlTick(c.markPx, 6 - sz), step, step, "1", u.maxLeverage, vol(c.dayNtlVlm), spread(ip[0], ip[1]), null));
    });
    var sm = r.spot && r.spot[0], ctx = byKey(r.spot && r.spot[1], "coin"), tokens = {};
    ((sm && sm.tokens) || []).forEach(function (t) { tokens[t.index] = t; });
    ((sm && sm.universe) || []).forEach(function (u) {
      var b = tokens[(u.tokens || [])[0]], q = tokens[(u.tokens || [])[1]];
      if (!b || !q || !okQuote(q.name)) return;
      var c = ctx[u.name] || {}, sz = Number(b.szDecimals || 0), step = pow10(-sz);
      out.push(row("hyperliquid", 0, b.name, q.name, u.name, hlTick(c.markPx, 8 - sz), step, step, "1", null, vol(c.dayNtlVlm), null, null, b.fullName));
    });
    return out;
  }
  var PARSERS = { okx: parseOkx, binance: parseBinance, bybit: parseBybit, bitget: parseBitget, gate: parseGate, mexc: parseMexc, bingx: parseBingx, hyperliquid: parseHyperliquid };

  /** Drop broken rows, dedupe by exchange + type + symbol. */
  function clean(rows) {
    var seen = {}, keep = [], dropped = 0;
    rows.forEach(function (r) {
      var ok = r && r[0] >= 0 && r[0] < EXCHANGES.length && (r[1] === 0 || r[1] === 1) && /^[A-Z0-9][A-Z0-9.\-]{0,19}$/.test(r[2]) && okQuote(r[3]) &&
        isPos(r[5]) && isPos(r[6]) && isPos(r[7]) && isPos(r[8]) && (r[10] == null || r[10] >= 0);
      var k = r && (r[0] + "|" + r[1] + "|" + (r[4] || defaultSym(EXCHANGES[r[0]], r[1], r[2], r[3])));
      if (!ok || seen[k]) { dropped++; return; }
      seen[k] = 1; keep.push(r);
    });
    return { rows: keep, dropped: dropped };
  }
  function validate(j) {
    var errs = [];
    if (!j || j.version !== 1) errs.push("version");
    if (!j || isNaN(Date.parse(j.generatedAt))) errs.push("generatedAt");
    if (!j || JSON.stringify(j.cols) !== JSON.stringify(COLS)) errs.push("cols");
    if (!j || JSON.stringify(j.exchanges) !== JSON.stringify(EXCHANGES)) errs.push("exchanges");
    var rows = (j && j.rows) || [];
    if (!rows.length) errs.push("no rows");
    var c = clean(rows);
    if (c.dropped) errs.push(c.dropped + " bad rows");
    EXCHANGES.forEach(function (ex) { var s = j && j.status && j.status[ex]; if (!s || typeof s.ok !== "boolean") errs.push("status " + ex); });
    return errs;
  }

  /* ———————————————————————— pairs as objects ———————————————————————— */
  var CATS = ["metals", "stable", "l1", "l2", "meme", "defi", "ai", "gaming", "rwa", "stocks", "exchange", "other"];
  /* Tokenized stocks / ETFs (Binance bStocks, Bitget "Reality" R-tickers, xStocks, Ondo …): own category, not mixed into "all". */
  var STOCK_NAME = /tokeni[sz]ed|xstocks?\b|\bbstocks\b|\(reality\)|\betf\b/i;
  function isStock(p, c) {
    return STOCK_NAME.test((c && c.name) || p.name || "");
  }
  /* Bitget lists its tokenized stocks ("Reality") as R + ticker (RAAPL, RSPY …); CoinGecko knows only part of them.
     When CoinGecko names at least 20 such stocks on Bitget spot, the other unmapped R-tickers there count as stocks too
     (real coins with an R are mapped via CoinGecko). */
  function bitgetStocks(pairs) {
    var known = pairs.filter(function (p) { return p.ex === "bitget" && p.type === "spot" && p.cat === "stocks" && /\(reality\)/i.test(p.name || ""); }).length;
    if (known < 20) return;
    pairs.forEach(function (p) { if (p.ex === "bitget" && p.type === "spot" && !p.coin && /^R[A-Z][A-Z0-9]{0,7}$/.test(p.base)) p.cat = "stocks"; });
  }
  /* Volume plausibility: per exchange + market the BTC/ETH volume is the reference. A coin above 2× of it,
     a tokenized stock above ¼ of it, is not plausible → volume hidden (null) and marked "volBad". */
  var VOL_MAX = 2, VOL_MAX_STOCK = 0.25;
  function checkVolumes(pairs) {
    var ref = {};
    pairs.forEach(function (p) {
      if ((p.base === "BTC" || p.base === "ETH") && p.vol > 0) { var k = p.ex + "|" + p.type; ref[k] = Math.max(ref[k] || 0, p.vol); }
    });
    // group check: when the tokenized stocks of one exchange + market together trade more than 2× BTC/ETH there,
    // that exchange reports their volume in a wrong unit → all of them are not plausible
    var sum = {};
    pairs.forEach(function (p) { if (p.cat === "stocks" && p.vol > 0) { var k = p.ex + "|" + p.type; sum[k] = (sum[k] || 0) + p.vol; } });
    var n = 0;
    pairs.forEach(function (p) {
      var k = p.ex + "|" + p.type, r = ref[k];
      if (r && p.cat === "stocks" && p.vol != null && sum[k] > r * VOL_MAX) { p.volRaw = p.vol; p.vol = null; p.volBad = true; n++; return; }
      if (!r || p.vol == null || p.base === "BTC" || p.base === "ETH") return;
      if (p.vol > r * (p.cat === "stocks" ? VOL_MAX_STOCK : VOL_MAX)) { p.volRaw = p.vol; p.vol = null; p.volBad = true; n++; }
    });
    return n;
  }
  var METALS = { XAU: 1, XAG: 1, PAXG: 1, XAUT: 1, XPT: 1, XPD: 1, GOLD: 1, SILVER: 1 };
  function pair(r, status, coins) {
    var ex = EXCHANGES[r[0]];
    var p = {
      ex: ex, exName: EX_NAMES[ex], type: r[1] ? "perp" : "spot", base: r[2], quote: r[3], sym: r[4] || defaultSym(ex, r[1], r[2], r[3]),
      tick: r[5], step: r[6], minQty: r[7], contract: r[8], maxLev: r[9], vol: r[10], spread: r[11], listed: r[12], name: r[13] || null,
      stale: partStale(status, ex, r[1])
    };
    p.key = ex + "|" + p.type + "|" + p.sym;
    var c = coins ? coinFor(coins, p) : null;
    p.coin = c ? c.id : null;
    p.cat = METALS[p.base] ? "metals" : isStock(p, c) ? "stocks" : (c && c.cat) || (c ? "other" : null);
    if (c && c.name) p.name = c.name;
    p.search = (p.base + " " + p.quote + " " + p.sym + " " + (p.name || "") + " " + p.exName).toLowerCase();
    return p;
  }
  /** a part (spot / perp) of an exchange is stale when the job could not load it (status.errors names the part) */
  function partStale(status, ex, type) {
    var s = status && status[ex];
    if (!s || !s.stale || s["live" + type]) return false;
    var name = type ? "perp" : "spot";
    return !s.errors || s.errors.some(function (e) { return String(e).indexOf(name) === 0; });
  }
  /* CoinGecko mapping (coins.json): per exchange + symbol, never by ticker alone (same ticker ≠ same coin). */
  function coinFor(coins, p) {
    if (!coins || !coins.map) return null;
    var id = coins.map[p.ex + "|" + p.type + "|" + p.sym];
    if (id === undefined && p.type === "perp") id = coins.map[p.ex + "|perp|" + p.base];
    if (!id) return null;
    var c = coins.coins && coins.coins[id];
    return c ? Object.assign({ id: id }, c) : null;
  }

  function Store(data, coins) {
    this.data = data;
    this.coins = coins || null;
    this.status = (data && data.status) || {};
    this.generatedAt = data && data.generatedAt;
    var self = this;
    this.pairs = ((data && data.rows) || []).map(function (r) { return pair(r, self.status, self.coins); });
    bitgetStocks(this.pairs);
    this.volBad = checkVolumes(this.pairs);
    this.byKey = {};
    this.pairs.forEach(function (p) { self.byKey[p.key] = p; });
  }
  Store.prototype.get = function (key) { return this.byKey[key] || null; };
  /** perpetual of base on exchange as the trade adapters name it (USDT; Hyperliquid: USDC) */
  Store.prototype.perp = function (ex, base) {
    var q = ex === "hyperliquid" ? "USDC" : "USDT";
    var hit = this.byKey[ex + "|perp|" + defaultSym(ex, 1, base, q)];
    if (hit) return hit;
    // v4.3: symbols that differ from the default spelling (Hyperliquid "kPEPE" for base KPEPE) → by base + quote
    if (!this._perpByBase) {
      var m = this._perpByBase = {};
      // only Hyperliquid's "k" prefix (kPEPE = 1000 PEPE); other spellings stay unknown (never guessed)
      this.pairs.forEach(function (p) { if (p.type === "perp" && p.ex === "hyperliquid" && /^k[A-Z0-9]+$/.test(p.sym) && p.base === p.sym.toUpperCase()) { var k = p.ex + "|" + p.base + "|" + p.quote; if (!m[k]) m[k] = p; } });
    }
    return this._perpByBase[ex + "|" + String(base).toUpperCase() + "|" + q] || null;
  };
  Store.prototype.exchangesFor = function (base) {
    var self = this;
    return EXCHANGES.filter(function (ex) { return !!self.perp(ex, base); });
  };
  Store.prototype.counts = function () {
    var c = {};
    EXCHANGES.forEach(function (ex) { c[ex] = { spot: 0, perp: 0 }; });
    this.pairs.forEach(function (p) { c[p.ex][p.type]++; });
    return c;
  };
  /**
   * Search + filters. q: name / ticker / exchange. f: { ex: [ids] | id, type: "spot"|"perp"|"", cat, minVol (default 1 Mio.),
   * fav: [keys] (only these) }. Returns at most f.limit (50) pairs: exact ticker first, then prefix, then text; by volume.
   */
  Store.prototype.search = function (q, f) {
    f = f || {};
    q = String(q || "").trim().toLowerCase();
    var exs = f.ex ? [].concat(f.ex) : null, type = f.type || "", cat = f.cat || "";
    var minVol = f.minVol == null ? MIN_VOL_DEFAULT : Number(f.minVol) || 0;
    var only = f.only ? toSet(f.only) : null, limit = f.limit || 50;
    var words = q ? q.split(/[\s\/\-_]+/).filter(Boolean) : [];
    var hits = [];
    for (var i = 0; i < this.pairs.length; i++) {
      var p = this.pairs[i];
      if (only && !only[p.key]) continue;
      if (exs && exs.indexOf(p.ex) < 0) continue;
      if (type && p.type !== type) continue;
      if (cat && (p.cat || "unknown") !== cat) continue;
      if (!cat && !words.length && !only && p.cat === "stocks") continue; // tokenized stocks only via their category or a search
      if (minVol > 0 && !(p.vol >= minVol)) continue;
      var score = 0;
      if (words.length) {
        var b = p.base.toLowerCase(), all = true;
        for (var w = 0; w < words.length; w++) if (p.search.indexOf(words[w]) < 0) { all = false; break; }
        if (!all) continue;
        score = b === words[0] ? 3 : b.indexOf(words[0]) === 0 ? 2 : 1;
      }
      hits.push([score, p]);
    }
    hits.sort(function (a, b) { return b[0] - a[0] || (b[1].vol || 0) - (a[1].vol || 0); });
    return hits.slice(0, limit).map(function (h) { return h[1]; });
  };
  function toSet(list) { var s = {}; (list || []).forEach(function (k) { s[k] = 1; }); return s; }

  /** Risk warnings for beginners: codes volBad, lowVol, noVol, spread, new, stale. */
  function warnings(p, now) {
    now = now || Date.now();
    var w = [];
    if (p.volBad) w.push("volBad");
    else if (p.vol == null) w.push("noVol");
    else if (p.vol < MIN_VOL_DEFAULT) w.push("lowVol");
    if (p.spread != null && p.spread > SPREAD_WARN) w.push("spread");
    if (p.listed && now - p.listed < NEW_DAYS * DAY && now >= p.listed) w.push("new");
    if (p.stale) w.push("stale");
    return w;
  }

  /* ———————————————————————— rounding to the real pair rules ———————————————————————— */
  /** Quantity (coins) floored to the pair's step (= lot × contract size). Same for Long and Short: never more than asked. */
  function roundQty(p, qty) {
    var q = dec(qty);
    if (q == null || Number(q) < 0) return { qty: "0", contracts: "0", belowMin: true };
    var out = floorTo(q, p.step);
    // contracts may be fractional (OKX: 0.01 contract steps) – exact check, else null
    var contracts = dec((Number(out) / Number(p.contract)).toFixed(10));
    if (contracts == null || cmpDec(mulDec(contracts, p.contract), out) !== 0) contracts = null;
    return { qty: out, contracts: contracts, belowMin: cmpDec(out, p.minQty) < 0 };
  }
  /** price to tick: dir "down" | "up" | "near" */
  function roundPrice(p, price, dir) {
    var x = dec(price); if (x == null) return null;
    var dn = floorTo(x, p.tick);
    if (dir === "down" || cmpDec(dn, x) === 0) return dn;
    var upP = addDec(dn, p.tick);
    if (dir === "up") return upP;
    return cmpDec(subDec(x, dn), subDec(upP, x)) < 0 ? dn : upP;
  }
  /**
   * Position size from risk: the stop is rounded to the tick AWAY from the entry (Long down, Short up), the size is
   * floored to the step – so the real risk is never larger than the planned risk. Long and Short are mirror images.
   */
  function sizeFor(p, o) {
    var side = o.side === "SHORT" ? "SHORT" : "LONG";
    var entry = roundPrice(p, o.entry, "near");
    var stop = roundPrice(p, o.stop, side === "LONG" ? "down" : "up");
    if (!entry || !stop) return { ok: false, error: "INPUT" };
    var dist = side === "LONG" ? subDec(entry, stop) : subDec(stop, entry);
    if (!(Number(dist) > 0)) return { ok: false, error: "STOP_SIDE" };
    var raw = Number(dec(o.risk)) / Number(dist);
    // exact floor: start from a safe decimal string of raw and floor to the step
    var r = roundQty(p, raw.toFixed(12));
    while (Number(r.qty) > 0 && Number(mulDec(r.qty, dist)) > Number(dec(o.risk)) + 1e-12) r = roundQty(p, subDec(r.qty, p.step));
    return { ok: true, side: side, entry: entry, stop: stop, qty: r.qty, contracts: r.contracts, belowMin: r.belowMin,
      risk: mulDec(r.qty, dist), notional: mulDec(r.qty, entry) };
  }

  /* ———————————————————————— favourites + recently used (localStorage) ———————————————————————— */
  var FAV = "lw_sym_fav", RECENT = "lw_sym_recent";
  function ls() { try { return root.localStorage || null; } catch (e) { return null; } }
  function readList(k) { try { var s = ls(); var v = s && JSON.parse(s.getItem(k) || "[]"); return Array.isArray(v) ? v.filter(function (x) { return typeof x === "string" && x.length < 80; }) : []; } catch (e) { return []; } }
  function writeList(k, v) { try { var s = ls(); if (s) s.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function favourites() { return readList(FAV); }
  function isFav(key) { return favourites().indexOf(key) >= 0; }
  function toggleFav(key) { var l = favourites(), i = l.indexOf(key); if (i >= 0) l.splice(i, 1); else l.unshift(key); writeList(FAV, l.slice(0, 100)); return i < 0; }
  function recent() { return readList(RECENT); }
  function touch(key) { var l = recent().filter(function (k) { return k !== key; }); l.unshift(key); writeList(RECENT, l.slice(0, 12)); }

  /* ———————————————————————— loading in the browser ———————————————————————— */
  /* Live refresh in the browser only for hosts the pages already allow (CSP) – used when the daily file is older than
     24 h for an exchange or the job could not reach it (Binance futures and Bybit block the GitHub servers). */
  var LIVE = {
    okx: [{ spot: "https://www.okx.com/api/v5/public/instruments?instType=SPOT", spotTickers: "https://www.okx.com/api/v5/market/tickers?instType=SPOT" },
      { swap: "https://www.okx.com/api/v5/public/instruments?instType=SWAP", swapTickers: "https://www.okx.com/api/v5/market/tickers?instType=SWAP" }],
    binance: [{ spot: "https://data-api.binance.vision/api/v3/exchangeInfo?permissions=SPOT&symbolStatus=TRADING", spotTickers: "https://data-api.binance.vision/api/v3/ticker/24hr" },
      { perp: "https://fapi.binance.com/fapi/v1/exchangeInfo", perpTickers: "https://fapi.binance.com/fapi/v1/ticker/24hr", perpBook: "https://fapi.binance.com/fapi/v1/ticker/bookTicker" }],
    bybit: [{ spot: "bybit:spot", spotTickers: "https://api.bybit.com/v5/market/tickers?category=spot" },
      { linear: "bybit:linear", linearTickers: "https://api.bybit.com/v5/market/tickers?category=linear" }],
    bitget: [{ spot: "https://api.bitget.com/api/v2/spot/public/symbols", spotTickers: "https://api.bitget.com/api/v2/spot/market/tickers" },
      { usdt: "https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES", usdtTickers: "https://api.bitget.com/api/v2/mix/market/tickers?productType=USDT-FUTURES",
        usdc: "https://api.bitget.com/api/v2/mix/market/contracts?productType=USDC-FUTURES", usdcTickers: "https://api.bitget.com/api/v2/mix/market/tickers?productType=USDC-FUTURES" }],
    gate: [{ spot: "https://api.gateio.ws/api/v4/spot/currency_pairs", spotTickers: "https://api.gateio.ws/api/v4/spot/tickers" },
      { perp: "https://api.gateio.ws/api/v4/futures/usdt/contracts", perpTickers: "https://api.gateio.ws/api/v4/futures/usdt/tickers" }],
    hyperliquid: [{ spot: { type: "spotMetaAndAssetCtxs" } }, { perp: { type: "metaAndAssetCtxs" } }]
  };
  function unwrap(ex, j) {
    if (ex === "bybit") { if (!j || j.retCode !== 0) throw new Error("bybit"); return j.result.list; }
    if (ex === "okx" && (!j || j.code !== "0")) throw new Error("okx");
    if (ex === "bitget" && (!j || j.code !== "00000")) throw new Error("bitget");
    return j;
  }
  function liveGroup(ex, type, getJSON) {
    var g = LIVE[ex] && LIVE[ex][type];
    if (!g) return Promise.reject(new Error("NO_LIVE"));
    var keys = Object.keys(g);
    return Promise.all(keys.map(function (k) {
      var u = g[k];
      if (typeof u === "object") return getJSON({ url: "https://api.hyperliquid.xyz/info", method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(u) });
      if (/^bybit:/.test(u)) return bybitPages(u.slice(6), getJSON);
      return getJSON(u).then(function (j) { return unwrap(ex, j); });
    })).then(function (vals) {
      var raw = {}; keys.forEach(function (k, i) { raw[k] = vals[i]; });
      var rows = clean(PARSERS[ex](raw).filter(function (r) { return r[1] === type; })).rows;
      if (!rows.length) throw new Error("EMPTY");
      return rows;
    });
  }
  function bybitPages(cat, getJSON) {
    var list = [];
    function next(cursor, n) {
      return getJSON("https://api.bybit.com/v5/market/instruments-info?category=" + cat + "&limit=1000" + (cursor ? "&cursor=" + encodeURIComponent(cursor) : ""))
        .then(function (j) { var r = unwrap("bybit", { retCode: j.retCode, result: { list: j.result && j.result.list } }); list = list.concat(r || []);
          var c = j.result && j.result.nextPageCursor; return c && n < 10 ? next(c, n + 1) : list; });
    }
    return next("", 0);
  }
  function defaultGetJSON(req) {
    var url = typeof req === "string" ? req : req.url;
    var init = typeof req === "string" ? {} : { method: req.method, headers: req.headers, body: req.body };
    return fetch(url, init).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
  }

  var state = { store: null, promise: null, error: null, live: {} };
  /** age of a part (ms) – from the file status */
  function partAge(st, ex, type, now) {
    var s = st && st[ex], at = s && (s[type ? "at_perp" : "at_spot"] || s.at);
    return at ? now - Date.parse(at) : Infinity;
  }
  /**
   * Load data/symbols.json (+ data/coins.json if present). Refetches the file when it is older than 24 h.
   * opt: { base: "/", getJSON, now, live: true } → Promise<Store>. Never throws for coins.json (optional).
   */
  function load(opt) {
    opt = opt || {};
    if (state.promise && !opt.force) return state.promise;
    var base = opt.base || "/", getJSON = opt.getJSON || defaultGetJSON;
    var now = opt.now || Date.now();
    var file = function (name, reload) { return getJSON(reload ? { url: base + "data/" + name + "?r=" + Math.floor(now / 3600000), method: "GET" } : base + "data/" + name); };
    state.promise = file("symbols.json").then(function (j) {
      if (validate(j).length) throw new Error("INVALID");
      if (now - Date.parse(j.generatedAt) > MAX_AGE) return file("symbols.json", true).then(function (k) { return validate(k).length ? j : k; }, function () { return j; });
      return j;
    }).then(function (j) {
      return file("coins.json").then(function (c) { return c && c.version === 1 && c.coins && c.map ? c : null; }, function () { return null; })
        .then(function (coins) { state.store = new Store(j, coins); state.error = null; return state.store; });
    }).catch(function (e) { state.error = e; state.promise = null; throw e; });
    return state.promise;
  }
  /** Live refresh of parts older than 24 h or marked stale (only CSP-allowed hosts). Resolves with { ex: "ok"|"fail" }. */
  function refreshStale(opt) {
    opt = opt || {};
    var st = state.store, getJSON = opt.getJSON || defaultGetJSON, now = opt.now || Date.now();
    if (!st) return Promise.resolve({});
    var jobs = [];
    EXCHANGES.forEach(function (ex) {
      [0, 1].forEach(function (type) {
        var s = st.status[ex] || {};
        var old = partAge(st.status, ex, type, now) > MAX_AGE || (s.errors || []).some(function (e) { return e.indexOf(type ? "perp" : "spot") === 0; });
        if (!old || !LIVE[ex] || state.live[ex + type]) return;
        state.live[ex + type] = "loading";
        jobs.push(liveGroup(ex, type, getJSON).then(function (rows) {
          var ei = EXCHANGES.indexOf(ex);
          st.data.rows = st.data.rows.filter(function (r) { return !(r[0] === ei && r[1] === type); }).concat(rows);
          st.status[ex] = Object.assign({}, st.status[ex], { live: true });
          st.status[ex]["live" + type] = true;
          st.status[ex][type ? "at_perp" : "at_spot"] = new Date(now).toISOString();
          state.live[ex + type] = "ok";
        }, function () { state.live[ex + type] = "fail"; }));
      });
    });
    return Promise.all(jobs).then(function () {
      if (jobs.length) { var s2 = new Store(st.data, st.coins); state.store = s2; state.promise = Promise.resolve(s2); }
      var out = {}; Object.keys(state.live).forEach(function (k) { out[k] = state.live[k]; });
      return out;
    });
  }
  function current() { return state.store; }
  function _reset() { state = { store: null, promise: null, error: null, live: {} }; }

  var api = {
    EXCHANGES: EXCHANGES, EX_NAMES: EX_NAMES, COLS: COLS, QUOTES: QUOTES, CATS: CATS, MIN_VOL_DEFAULT: MIN_VOL_DEFAULT,
    SPREAD_WARN: SPREAD_WARN, NEW_DAYS: NEW_DAYS, MAX_AGE: MAX_AGE, PARSERS: PARSERS, LIVE: LIVE,
    dec: dec, mulDec: mulDec, addDec: addDec, subDec: subDec, cmpDec: cmpDec, floorTo: floorTo, ceilTo: ceilTo, pow10: pow10, isPos: isPos,
    defaultSym: defaultSym, clean: clean, validate: validate, Store: Store, pair: pair, isStock: isStock, checkVolumes: checkVolumes, bitgetVol: bitgetVol, coinFor: coinFor, warnings: warnings,
    roundQty: roundQty, roundPrice: roundPrice, sizeFor: sizeFor,
    favourites: favourites, isFav: isFav, toggleFav: toggleFav, recent: recent, touch: touch,
    partStale: partStale, load: load, refreshStale: refreshStale, current: current, _reset: _reset
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  return api;
})(typeof window !== "undefined" ? window : globalThis);
