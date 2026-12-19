/**
 * Lotwise pro data layer – public exchange endpoints only, straight from the browser.
 * - max. 1 request per second per exchange (queue)
 * - sessionStorage cache with timestamp; data older than its TTL is never returned as current
 * - OKX primary; candles fall back to Bybit, then Binance
 * No API keys, no server.
 */
var ProData = (function () {
  "use strict";
  var M = typeof LotwiseProMath !== "undefined" ? LotwiseProMath : null;
  var MIN_GAP = 1000;
  var TIMEOUT = 12000;
  var HOUR = 3600000, DAY = 86400000;
  var PREFIX = "lw_pro:";

  var EXCHANGES = ["okx", "bybit", "binance", "bitget", "gate", "hyperliquid"];
  var EX_NAMES = { okx: "OKX", bybit: "Bybit", binance: "Binance", bitget: "Bitget", gate: "Gate", hyperliquid: "Hyperliquid" };
  var HOSTS = {
    okx: "https://www.okx.com",
    bybit: "https://api.bybit.com",
    binance: "https://fapi.binance.com",
    bitget: "https://api.bitget.com",
    gate: "https://api.gateio.ws",
    hyperliquid: "https://api.hyperliquid.xyz"
  };

  var MARKETS = [
    { id: "BTC", okx: "BTC-USDT-SWAP", uly: "BTC-USDT", spot: "BTC-USDT", inv: "BTC-USD", sym: "BTCUSDT", gate: "BTC_USDT", hl: "BTC" },
    { id: "ETH", okx: "ETH-USDT-SWAP", uly: "ETH-USDT", spot: "ETH-USDT", inv: "ETH-USD", sym: "ETHUSDT", gate: "ETH_USDT", hl: "ETH" },
    { id: "SOL", okx: "SOL-USDT-SWAP", uly: "SOL-USDT", spot: "SOL-USDT", inv: "SOL-USD", sym: "SOLUSDT", gate: "SOL_USDT", hl: "SOL" },
    { id: "XRP", okx: "XRP-USDT-SWAP", uly: "XRP-USDT", spot: "XRP-USDT", inv: null, sym: "XRPUSDT", gate: "XRP_USDT", hl: "XRP" },
    { id: "BNB", okx: "BNB-USDT-SWAP", uly: "BNB-USDT", spot: "BNB-USDT", inv: null, sym: "BNBUSDT", gate: "BNB_USDT", hl: "BNB" },
    { id: "DOGE", okx: "DOGE-USDT-SWAP", uly: "DOGE-USDT", spot: "DOGE-USDT", inv: null, sym: "DOGEUSDT", gate: "DOGE_USDT", hl: "DOGE" },
    { id: "XAU", okx: "XAU-USDT-SWAP", uly: "XAU-USDT", spot: null, inv: null, sym: "XAUUSDT", gate: "XAU_USDT", hl: null },
    { id: "XAG", okx: "XAG-USDT-SWAP", uly: "XAG-USDT", spot: null, inv: null, sym: "XAGUSDT", gate: "XAG_USDT", hl: null }
  ];
  function market(id) { for (var i = 0; i < MARKETS.length; i++) if (MARKETS[i].id === id) return MARKETS[i]; return null; }
  /* v4.1.0: add any coin from the daily pair list (LotwiseSymbols store) – instrument names come from that list,
     a venue without the pair stays null (shown as "not available"), nothing is guessed. */
  function addMarket(st, base) {
    base = String(base || "").toUpperCase();
    if (!st || !/^[A-Z0-9]{1,20}$/.test(base)) return null;
    var have = market(base); if (have) return have;
    var okx = st.perp("okx", base), sp = st.get("okx|spot|" + base + "-USDT");
    var any = st.perp("binance", base) || st.perp("bybit", base) || st.perp("bitget", base);
    var gt = st.perp("gate", base), hl = st.perp("hyperliquid", base);
    if (!okx && !any && !gt && !hl) return null;
    var m = { id: base, okx: okx ? okx.sym : null, uly: okx ? base + "-USDT" : null, spot: sp ? sp.sym : null, inv: null,
      sym: any ? base + "USDT" : null, gate: gt ? gt.sym : null, hl: hl ? hl.sym : null, added: true };
    MARKETS.push(m);
    return m;
  }

  // ------------------------------------------------------------ throttle queue
  var queues = {};
  var log = [];
  function throttle(ex, fn) {
    var q = queues[ex] || (queues[ex] = { last: 0, chain: Promise.resolve() });
    var run = q.chain.then(function () {
      var wait = Math.max(0, q.last + MIN_GAP - Date.now());
      return new Promise(function (r) { setTimeout(r, wait); });
    }).then(function () {
      q.last = Date.now();
      log.push({ ex: ex, t: q.last });
      if (log.length > 500) log.shift();
      return fn();
    });
    q.chain = run.then(function () {}, function () {});
    return run;
  }

  function httpError(status) {
    var e = new Error("HTTP " + status);
    e.status = status;
    return e;
  }

  function fetchJson(ex, path, opts) {
    return throttle(ex, function () {
      var url = HOSTS[ex] + path;
      var o = { cache: "no-store" };
      if (opts && opts.body) {
        o.method = "POST";
        o.headers = { "Content-Type": "application/json" };
        o.body = JSON.stringify(opts.body);
      }
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      if (ctrl) o.signal = ctrl.signal;
      var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIMEOUT);
      return fetch(url, o).then(function (r) {
        clearTimeout(timer);
        if (!r.ok) throw httpError(r.status);
        return r.json();
      }, function (e) { clearTimeout(timer); throw e; });
    });
  }

  // ------------------------------------------------------------------- cache
  function cacheGet(key, ttl) {
    try {
      var raw = sessionStorage.getItem(PREFIX + key);
      if (!raw) return null;
      var j = JSON.parse(raw);
      if (!j || typeof j.ts !== "number") return null;
      if (Date.now() - j.ts > ttl) return null;
      return j;
    } catch (e) { return null; }
  }
  function cacheSet(key, val) {
    try { sessionStorage.setItem(PREFIX + key, JSON.stringify(val)); } catch (e) {}
  }

  /**
   * Cached loader. Returns { data, ts, source, cached }.
   * A failed load throws – the caller shows "data currently unavailable", never older data.
   */
  function cached(key, ttl, loader, force) {
    var errTtl = Math.min(ttl, 60000);
    if (!force) {
      var c = cacheGet(key, ttl);
      if (c) return Promise.resolve({ data: c.d, ts: c.ts, source: c.s, cached: true });
      // A source that just failed is not asked again before the next refresh.
      if (cacheGet("err:" + key, errTtl)) return Promise.reject(new Error("RECENT_FAIL"));
    }
    return loader().then(function (res) {
      var v = { ts: Date.now(), d: res.data, s: res.source };
      cacheSet(key, v);
      try { sessionStorage.removeItem(PREFIX + "err:" + key); } catch (e) {}
      return { data: v.d, ts: v.ts, source: v.s, cached: false };
    }, function (e) {
      cacheSet("err:" + key, { ts: Date.now() });
      throw e;
    });
  }
  /** Synchronous peek at a fresh cache entry (for the first render). */
  function peek(key, ttl) {
    var c = cacheGet(key, ttl);
    return c ? { data: c.d, ts: c.ts, source: c.s, cached: true } : null;
  }

  function okxData(j) {
    if (!j || String(j.code) !== "0" || !Array.isArray(j.data)) throw new Error("OKX_BAD");
    return j.data;
  }
  function n(x) { var v = Number(x); return isFinite(v) ? v : null; }

  // ----------------------------------------------------------------- funding
  /** Current funding per market for one exchange: { BTC: { rate, next, intervalH, intervalSrc } }. */
  var fundingLoaders = {
    okx: function () {
      return fetchJson("okx", "/api/v5/public/funding-rate?instId=ANY").then(function (j) {
        var rows = okxData(j), out = {};
        MARKETS.forEach(function (m) {
          var r = rows.filter(function (x) { return x.instId === m.okx; })[0];
          if (!r) return;
          out[m.id] = {
            rate: n(r.fundingRate), next: n(r.fundingTime),
            intervalH: M.intervalFromTimes(r.fundingTime, r.nextFundingTime), intervalSrc: "api"
          };
        });
        return out;
      });
    },
    bybit: function () {
      return fetchJson("bybit", "/v5/market/instruments-info?category=linear&limit=1000").then(function (inst) {
        var iv = {};
        ((inst && inst.result && inst.result.list) || []).forEach(function (x) { iv[x.symbol] = n(x.fundingInterval); });
        return fetchJson("bybit", "/v5/market/tickers?category=linear").then(function (j) {
          var list = (j && j.result && j.result.list) || [], out = {};
          if (j && j.retCode !== 0 && j.retCode != null) throw new Error("BYBIT_BAD");
          MARKETS.forEach(function (m) {
            var r = list.filter(function (x) { return x.symbol === m.sym; })[0];
            if (!r || r.fundingRate === "" || r.fundingRate == null) return;
            var mins = iv[m.sym];
            var h = mins ? mins / 60 : n(r.fundingIntervalHour);
            out[m.id] = { rate: n(r.fundingRate), next: n(r.nextFundingTime), intervalH: h, intervalSrc: h ? "api" : null };
          });
          return out;
        });
      });
    },
    binance: function () {
      return fetchJson("binance", "/fapi/v1/premiumIndex").then(function (all) {
        return fetchJson("binance", "/fapi/v1/fundingInfo").then(function (info) { return [all, info]; }, function () { return [all, null]; });
      }).then(function (pair) {
        var all = Array.isArray(pair[0]) ? pair[0] : [], info = Array.isArray(pair[1]) ? pair[1] : null, out = {};
        MARKETS.forEach(function (m) {
          var r = all.filter(function (x) { return x.symbol === m.sym; })[0];
          if (!r) return;
          var fi = info ? info.filter(function (x) { return x.symbol === m.sym; })[0] : null;
          // Binance lists only symbols with a non-standard interval in fundingInfo; all others settle every 8h.
          out[m.id] = {
            rate: n(r.lastFundingRate), next: n(r.nextFundingTime),
            intervalH: fi ? n(fi.fundingIntervalHours) : (info ? 8 : null),
            intervalSrc: fi ? "api" : (info ? "standard" : null)
          };
        });
        return out;
      });
    },
    bitget: function () {
      return fetchJson("bitget", "/api/v2/mix/market/current-fund-rate?productType=usdt-futures").then(function (j) {
        if (!j || j.code !== "00000") throw new Error("BITGET_BAD");
        var out = {};
        MARKETS.forEach(function (m) {
          var r = (j.data || []).filter(function (x) { return x.symbol === m.sym; })[0];
          if (!r) return;
          out[m.id] = { rate: n(r.fundingRate), next: n(r.nextUpdate), intervalH: n(r.fundingRateInterval), intervalSrc: r.fundingRateInterval ? "api" : null };
        });
        return out;
      });
    },
    gate: function () {
      var out = {};
      var chain = Promise.resolve();
      var okAny = false, lastErr = null;
      MARKETS.forEach(function (m) {
        chain = chain.then(function () {
          return fetchJson("gate", "/api/v4/futures/usdt/contracts/" + m.gate).then(function (c) {
            okAny = true;
            if (!c || c.funding_rate == null) return;
            out[m.id] = {
              rate: n(c.funding_rate), next: c.funding_next_apply ? n(c.funding_next_apply) * 1000 : null,
              intervalH: c.funding_interval ? n(c.funding_interval) / 3600 : null, intervalSrc: c.funding_interval ? "api" : null
            };
          }, function (e) { lastErr = e; if (e && e.status !== 404 && e.status !== 400) throw e; });
        });
      });
      return chain.then(function () { if (!okAny && lastErr) throw lastErr; return out; });
    },
    hyperliquid: function () {
      return fetchJson("hyperliquid", "/info", { body: { type: "metaAndAssetCtxs" } }).then(function (j) {
        if (!Array.isArray(j) || !j[0] || !Array.isArray(j[1])) throw new Error("HL_BAD");
        var uni = j[0].universe || [], ctx = j[1], out = {};
        MARKETS.forEach(function (m) {
          if (!m.hl) return;
          for (var i = 0; i < uni.length; i++) {
            if (uni[i].name === m.hl && ctx[i]) {
              // Hyperliquid pays funding every hour (documented; no interval field in the API).
              out[m.id] = { rate: n(ctx[i].funding), next: M.nextFundingOnGrid(Date.now(), 1), intervalH: 1, intervalSrc: "doc" };
            }
          }
        });
        return out;
      });
    }
  };

  function funding(ex, force) {
    return cached("funding:" + ex, 60000, function () {
      return fundingLoaders[ex]().then(function (d) { return { data: d, source: EX_NAMES[ex] }; });
    }, force);
  }

  /** 7-day funding history for one market on one exchange: [{ t, rate }] oldest first. */
  function fundingHistory(ex, id, force) {
    var m = market(id);
    var since = Date.now() - 7 * DAY;
    var loaders = {
      okx: function () {
        return fetchJson("okx", "/api/v5/public/funding-rate-history?instId=" + m.okx + "&limit=100").then(function (j) {
          return okxData(j).map(function (r) { return { t: n(r.fundingTime), rate: n(r.realizedRate != null && r.realizedRate !== "" ? r.realizedRate : r.fundingRate) }; });
        });
      },
      bybit: function () {
        return fetchJson("bybit", "/v5/market/funding/history?category=linear&symbol=" + m.sym + "&startTime=" + since + "&endTime=" + Date.now() + "&limit=200").then(function (j) {
          return ((j && j.result && j.result.list) || []).map(function (r) { return { t: n(r.fundingRateTimestamp), rate: n(r.fundingRate) }; });
        });
      },
      binance: function () {
        return fetchJson("binance", "/fapi/v1/fundingRate?symbol=" + m.sym + "&startTime=" + since + "&limit=1000").then(function (j) {
          return (Array.isArray(j) ? j : []).map(function (r) { return { t: n(r.fundingTime), rate: n(r.fundingRate) }; });
        });
      },
      bitget: function () {
        return fetchJson("bitget", "/api/v2/mix/market/history-fund-rate?symbol=" + m.sym + "&productType=usdt-futures&pageSize=100").then(function (j) {
          if (!j || j.code !== "00000") throw new Error("BITGET_BAD");
          return (j.data || []).map(function (r) { return { t: n(r.fundingTime), rate: n(r.fundingRate) }; });
        });
      },
      gate: function () {
        return fetchJson("gate", "/api/v4/futures/usdt/funding_rate?contract=" + m.gate + "&limit=200").then(function (j) {
          return (Array.isArray(j) ? j : []).map(function (r) { return { t: n(r.t) * 1000, rate: n(r.r) }; });
        });
      },
      hyperliquid: function () {
        if (!m.hl) return Promise.resolve([]);
        return fetchJson("hyperliquid", "/info", { body: { type: "fundingHistory", coin: m.hl, startTime: since } }).then(function (j) {
          return (Array.isArray(j) ? j : []).map(function (r) { return { t: n(r.time), rate: n(r.fundingRate) }; });
        });
      }
    };
    return cached("fhist:" + ex + ":" + id, 5 * 60000, function () {
      return loaders[ex]().then(function (rows) {
        var d = rows.filter(function (r) { return r.t != null && r.rate != null && r.t >= since; }).sort(function (a, b) { return a.t - b.t; });
        return { data: d, source: EX_NAMES[ex] };
      });
    }, force);
  }

  // ------------------------------------------------------- market statistics
  // OKX Rubik statistics (/api/v5/rubik/…) send no CORS header, so browsers cannot read them.
  // Hourly history (open interest, account long/short ratio, liquidation sums) comes from
  // Gate's contract_stats, which allows browser access.
  function gateStats(id, force) {
    var m = market(id);
    return cached("gstats:" + id, 60000, function () {
      return fetchJson("gate", "/api/v4/futures/usdt/contract_stats?contract=" + m.gate + "&interval=1h&limit=168").then(function (j) {
        if (!Array.isArray(j) || !j.length) throw new Error("NO_DATA");
        var d = j.map(function (x) {
          return {
            t: n(x.time) * 1000, oi: n(x.open_interest), oiUsd: n(x.open_interest_usd), lsr: n(x.lsr_account),
            longUsers: n(x.long_users), shortUsers: n(x.short_users), longLiq: n(x.long_liq_usd), shortLiq: n(x.short_liq_usd)
          };
        }).filter(function (x) { return x.t; }).sort(function (a, b) { return a.t - b.t; });
        return { data: d, source: "Gate" };
      });
    }, force);
  }

  function openInterest(id, force) {
    var m = market(id);
    var out = { cur: null, curTs: null, hist: null, histTs: null };
    var okx = cached("oi:" + id, 60000, function () {
      return fetchJson("okx", "/api/v5/public/open-interest?instType=SWAP&instId=" + m.okx).then(function (j) {
        var r = okxData(j)[0];
        if (!r) throw new Error("NO_DATA");
        return { data: { t: n(r.ts), oi: n(r.oi), oiCcy: n(r.oiCcy), oiUsd: n(r.oiUsd) }, source: "OKX" };
      });
    }, force).then(function (r) { out.cur = r.data; out.curTs = r.ts; }, function () {});
    var gate = gateStats(id, force).then(function (r) { out.hist = r.data; out.histTs = r.ts; }, function () {});
    return Promise.all([okx, gate]).then(function () {
      if (!out.cur && !out.hist) throw new Error("NO_DATA");
      return out;
    });
  }

  /** Account long/short ratio: Gate (hourly, 7 days), fallback Bitget. [{ t, v }] */
  function longShort(id, force) {
    var m = market(id);
    return gateStats(id, force).then(function (r) {
      var d = r.data.filter(function (p) { return p.lsr != null && p.lsr > 0; }).map(function (p) { return { t: p.t, v: p.lsr }; });
      if (!d.length) throw new Error("NO_DATA");
      return { data: d, ts: r.ts, source: "Gate" };
    }).catch(function () {
      return cached("ls:bitget:" + id, 60000, function () {
        return fetchJson("bitget", "/api/v2/mix/market/account-long-short?symbol=" + m.sym + "&period=1h").then(function (j) {
          if (!j || j.code !== "00000" || !Array.isArray(j.data)) throw new Error("BITGET_BAD");
          var d = j.data.map(function (x) { return { t: n(x.ts), v: n(x.longShortAccountRatio) }; }).filter(function (p) { return p.t && p.v; }).sort(function (a, b) { return a.t - b.t; });
          if (!d.length) throw new Error("NO_DATA");
          return { data: d, source: "Bitget" };
        });
      }, force);
    });
  }

  function ctVal(id) {
    var m = market(id);
    return cached("ctval:" + id, 6 * HOUR, function () {
      return fetchJson("okx", "/api/v5/public/instruments?instType=SWAP&instId=" + m.okx).then(function (j) {
        var r = okxData(j)[0];
        return { data: r ? n(r.ctVal) : null, source: "OKX" };
      });
    });
  }

  /** Latest liquidation orders (OKX, filled). Up to 3 pages of 100. */
  function liquidations(id, force) {
    var m = market(id);
    return cached("liq:" + id, 60000, function () {
      return ctVal(id).then(function (cv) {
        var val = cv.data || 0;
        var all = [];
        function page(after, left) {
          var q = "/api/v5/public/liquidation-orders?instType=SWAP&uly=" + m.uly + "&state=filled&limit=100" + (after ? "&after=" + after : "");
          return fetchJson("okx", q).then(function (j) {
            var rows = [];
            okxData(j).forEach(function (blk) { (blk.details || []).forEach(function (d) { rows.push(d); }); });
            rows.forEach(function (d) {
              var t = n(d.ts || d.time), sz = n(d.sz), px = n(d.bkPx);
              if (t == null || sz == null || px == null) return;
              all.push({ t: t, side: d.posSide === "short" ? "short" : "long", px: px, sz: sz, usd: sz * val * px });
            });
            if (rows.length >= 100 && left > 1) {
              var oldest = Math.min.apply(null, rows.map(function (d) { return n(d.ts || d.time); }));
              if (oldest > Date.now() - DAY) return page(oldest, left - 1);
            }
            return null;
          });
        }
        return page(null, 3).then(function () {
          all.sort(function (a, b) { return b.t - a.t; });
          var coveredFrom = all.length ? all[all.length - 1].t : null;
          return { data: { list: all, coveredFrom: coveredFrom, ctVal: val }, source: "OKX" };
        });
      });
    }, force);
  }

  /** Perp vs spot and quarterly futures basis (OKX). */
  function basis(id, force) {
    var m = market(id);
    return cached("basis:" + id, 60000, function () {
      var out = { perp: null, spot: null, futures: [], index: null };
      return fetchJson("okx", "/api/v5/market/ticker?instId=" + m.okx).then(function (j) {
        var r = okxData(j)[0]; out.perp = r ? n(r.last) : null;
        if (!m.spot) return null;
        return fetchJson("okx", "/api/v5/market/ticker?instId=" + m.spot).then(function (s) { var x = okxData(s)[0]; out.spot = x ? n(x.last) : null; });
      }).then(function () {
        if (!m.inv) return null;
        return fetchJson("okx", "/api/v5/public/instruments?instType=FUTURES&instFamily=" + m.inv).then(function (ij) {
          var inst = okxData(ij).filter(function (x) { return x.alias === "quarter" || x.alias === "next_quarter"; });
          if (!inst.length) return null;
          return fetchJson("okx", "/api/v5/market/tickers?instType=FUTURES&instFamily=" + m.inv).then(function (tj) {
            var tk = okxData(tj);
            inst.forEach(function (x) {
              var t = tk.filter(function (y) { return y.instId === x.instId; })[0];
              if (t) out.futures.push({ instId: x.instId, alias: x.alias, exp: n(x.expTime), last: n(t.last) });
            });
            return fetchJson("okx", "/api/v5/market/index-tickers?instId=" + m.inv).then(function (ix) { var x = okxData(ix)[0]; out.index = x ? n(x.idxPx) : null; });
          });
        });
      }).then(function () { return { data: out, source: "OKX" }; });
    }, force);
  }

  // ----------------------------------------------------------------- candles
  var BAR = {
    "1h": { okx: "1H", bybit: "60", binance: "1h", ms: HOUR },
    "4h": { okx: "4H", bybit: "240", binance: "4h", ms: 4 * HOUR },
    "1d": { okx: "1Dutc", bybit: "D", binance: "1d", ms: DAY }
  };
  function mapRows(rows) {
    return rows.map(function (r) { return { t: n(r[0]), o: n(r[1]), h: n(r[2]), l: n(r[3]), c: n(r[4]), v: n(r[5]) }; })
      .filter(function (c) { return c.t != null && c.c != null; }).sort(function (a, b) { return a.t - b.t; });
  }
  var candleLoaders = {
    okx: function (m, b, lim) {
      return fetchJson("okx", "/api/v5/market/candles?instId=" + m.okx + "&bar=" + BAR[b].okx + "&limit=" + lim).then(function (j) { return mapRows(okxData(j)); });
    },
    bybit: function (m, b, lim) {
      return fetchJson("bybit", "/v5/market/kline?category=linear&symbol=" + m.sym + "&interval=" + BAR[b].bybit + "&limit=" + lim).then(function (j) {
        if (!j || j.retCode !== 0) throw new Error("BYBIT_BAD");
        return mapRows((j.result && j.result.list) || []);
      });
    },
    binance: function (m, b, lim) {
      return fetchJson("binance", "/fapi/v1/klines?symbol=" + m.sym + "&interval=" + BAR[b].binance + "&limit=" + lim).then(function (j) { return mapRows(Array.isArray(j) ? j : []); });
    }
  };
  /** Closed candles only (the forming candle is dropped). Fallback chain OKX → Bybit → Binance. */
  function candles(id, bar, limit, force) {
    var m = market(id), lim = limit || 100, ms = BAR[bar].ms;
    var ttl = bar === "1d" ? 30 * 60000 : (bar === "4h" ? 10 * 60000 : 5 * 60000);
    return cached("c:" + id + ":" + bar + ":" + lim, ttl, function () {
      var order = ["okx", "bybit", "binance"];
      var i = 0;
      function next(lastErr) {
        if (i >= order.length) return Promise.reject(lastErr || new Error("NO_DATA"));
        var ex = order[i++];
        return candleLoaders[ex](m, bar, lim + 1).then(function (rows) {
          var now = Date.now();
          var closed = rows.filter(function (c) { return c.t + ms <= now; });
          if (closed.length < Math.min(20, lim)) throw new Error("NO_DATA");
          return { data: closed.slice(-lim), source: EX_NAMES[ex] };
        }).catch(function (e) { return next(e); });
      }
      return next(null);
    }, force);
  }

  /** Historical OKX candles covering [from, to] for any USDT perpetual (journal MAE/MFE). Max. 100 candles. */
  var HIST_BARS = [["5m", 300000], ["15m", 900000], ["1H", HOUR], ["4H", 4 * HOUR], ["1Dutc", DAY]];
  function candlesRange(base, from, to) {
    var span = Math.max(1, to - from), pick = HIST_BARS[HIST_BARS.length - 1];
    for (var i = 0; i < HIST_BARS.length; i++) { if (span / HIST_BARS[i][1] <= 96) { pick = HIST_BARS[i]; break; } }
    var inst = String(base).toUpperCase() + "-USDT-SWAP", ms = pick[1];
    var key = "hc:" + inst + ":" + pick[0] + ":" + Math.floor(from / ms) + ":" + Math.floor(to / ms);
    return cached(key, 24 * HOUR, function () {
      return fetchJson("okx", "/api/v5/market/history-candles?instId=" + inst + "&bar=" + pick[0] + "&after=" + (Math.floor(to / ms) * ms + ms + 1) + "&limit=100").then(function (j) {
        var rows = mapRows(okxData(j)).filter(function (c) { return c.t + ms > from && c.t <= to; });
        return { data: { candles: rows, tfMs: ms, bar: pick[0] }, source: "OKX" };
      });
    });
  }

  function requestLog() { return log.slice(); }
  function clearCache() {
    try {
      var keys = [];
      for (var i = 0; i < sessionStorage.length; i++) { var k = sessionStorage.key(i); if (k && k.indexOf(PREFIX) === 0) keys.push(k); }
      keys.forEach(function (k) { sessionStorage.removeItem(k); });
    } catch (e) {}
  }

  return {
    MIN_GAP: MIN_GAP, EXCHANGES: EXCHANGES, EX_NAMES: EX_NAMES, MARKETS: MARKETS, market: market, addMarket: addMarket,
    throttle: throttle, fetchJson: fetchJson, cached: cached, peek: peek,
    funding: funding, fundingHistory: fundingHistory, gateStats: gateStats, openInterest: openInterest, longShort: longShort,
    liquidations: liquidations, basis: basis, candles: candles, candlesRange: candlesRange, requestLog: requestLog, clearCache: clearCache
  };
})();
