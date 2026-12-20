/*
 * Lotwise – public order-flow feeds (v4.3.0): trades + order book of perpetual futures over the exchanges' own PUBLIC
 * WebSockets. No account, no key, nothing leaves the browser except the subscription. Supported: Binance Futures,
 * OKX, Bybit, Bitget, Gate, Hyperliquid (MEXC and BingX send compressed / binary frames → honestly "not available"). Each feed turns the exchange's messages into one shape:
 *   trades → [{ T: ms, p: price, q: quantity in coins, m: true when the seller was the aggressor }]
 *   book   → { b: [[price, coins]…], a: [[price, coins]…] } (best 20 per side)
 * Quantities in contracts (OKX, Gate) are converted with the pair's contract size (from data/symbols.json);
 * when it is unknown, the feed is not used (honest "not available" instead of wrong numbers).
 */
var LotwiseOFFeeds = (function () {
  "use strict";
  var DEPTH = 20;
  function n(x) { var v = Number(x); return isFinite(v) ? v : null; }
  function json(raw) { if (typeof raw !== "string") return raw; try { return JSON.parse(raw); } catch (e) { return null; } }
  function top(levels, desc) {
    return levels.filter(function (l) { return l[0] != null && l[1] > 0; })
      .sort(function (x, y) { return desc ? y[0] - x[0] : x[0] - y[0]; }).slice(0, DEPTH);
  }
  /** incremental book (OKX "books"): snapshot replaces, update merges, size 0 removes */
  function merge(state, side, rows, k) {
    var m = state[side] || (state[side] = {});
    rows.forEach(function (r) { var p = n(r[0]), q = n(r[1]); if (p == null || q == null) return; if (q === 0) delete m[p]; else m[p] = q * k; });
  }
  function fromMap(m, desc) { return top(Object.keys(m || {}).map(function (p) { return [Number(p), m[p]]; }), desc); }

  var FEEDS = {
    binance: {
      name: "Binance Futures", needsContract: false,
      url: function (base, kind) { return "wss://fstream.binance.com/ws/" + base.toLowerCase() + "usdt@" + (kind === "trade" ? "aggTrade" : "depth20@500ms"); },
      sub: function () { return null; },
      label: { trade: "aggTrade", book: "depth20" },
      trades: function (raw) {
        var m = json(raw); if (!m || m.p == null) return null;
        return [{ T: n(m.T), p: n(m.p), q: n(m.q), m: !!m.m }];
      },
      book: function (raw) {
        var m = json(raw); if (!m) return null; var b = m.b || m.bids, a = m.a || m.asks; if (!b || !a) return null;
        return { b: top(b.map(function (l) { return [n(l[0]), n(l[1])]; }), true), a: top(a.map(function (l) { return [n(l[0]), n(l[1])]; }), false) };
      }
    },
    okx: {
      name: "OKX", needsContract: true, ping: { every: 25000, msg: "ping" },
      url: function () { return "wss://ws.okx.com:8443/ws/v5/public"; },
      inst: function (base) { return base.toUpperCase() + "-USDT-SWAP"; },
      sub: function (base, kind) { return JSON.stringify({ op: "subscribe", args: [{ channel: kind === "trade" ? "trades" : "books", instId: this.inst(base) }] }); },
      label: { trade: "trades", book: "books" },
      // v5.1: public REST snapshot as a fallback when the WebSocket book stays silent (same data, polled)
      rest: {
        book: function (base) { return "https://www.okx.com/api/v5/market/books?instId=" + base.toUpperCase() + "-USDT-SWAP&sz=" + DEPTH; },
        label: "market/books",
        parse: function (j, ctx) {
          var d = j && j.code === "0" && j.data && j.data[0]; if (!d) return null;
          var f = function (l) { return [n(l[0]), n(l[1]) * ctx.contract]; };
          return { b: top((d.bids || []).map(f), true), a: top((d.asks || []).map(f), false) };
        }
      },
      trades: function (raw, ctx) {
        var m = json(raw); if (!m || !m.arg || m.arg.channel !== "trades" || !m.data) return null;
        return m.data.map(function (d) { return { T: n(d.ts), p: n(d.px), q: n(d.sz) * ctx.contract, m: d.side === "sell" }; });
      },
      book: function (raw, ctx, state) {
        var m = json(raw); if (!m || !m.arg || m.arg.channel !== "books" || !m.data || !m.data[0]) return null;
        var d = m.data[0];
        if (m.action === "snapshot") { state.bids = {}; state.asks = {}; }
        else if (!state.bids) return null; // updates before the snapshot are useless
        merge(state, "bids", d.bids || [], ctx.contract); merge(state, "asks", d.asks || [], ctx.contract);
        return { b: fromMap(state.bids, true), a: fromMap(state.asks, false) };
      }
    },
    bitget: {
      name: "Bitget", needsContract: false, ping: { every: 25000, msg: "ping" },
      url: function () { return "wss://ws.bitget.com/v2/ws/public"; },
      inst: function (base) { return base.toUpperCase() + "USDT"; },
      sub: function (base, kind) { return JSON.stringify({ op: "subscribe", args: [{ instType: "USDT-FUTURES", channel: kind === "trade" ? "trade" : "books15", instId: this.inst(base) }] }); },
      label: { trade: "trade", book: "books15" },
      trades: function (raw) {
        var m = json(raw); if (!m || !m.arg || m.arg.channel !== "trade" || !m.data) return null;
        return m.data.map(function (d) { return { T: n(d.ts), p: n(d.price), q: n(d.size), m: d.side === "sell" }; });
      },
      book: function (raw) {
        var m = json(raw); if (!m || !m.arg || m.arg.channel !== "books15" || !m.data || !m.data[0]) return null;
        var d = m.data[0], f = function (l) { return [n(l[0]), n(l[1])]; };
        return { b: top((d.bids || []).map(f), true), a: top((d.asks || []).map(f), false) };
      }
    },
    bybit: {
      name: "Bybit", needsContract: false, ping: { every: 20000, msg: JSON.stringify({ op: "ping" }) },
      url: function () { return "wss://stream.bybit.com/v5/public/linear"; },
      inst: function (base) { return base.toUpperCase() + "USDT"; },
      sub: function (base, kind) { return JSON.stringify({ op: "subscribe", args: [(kind === "trade" ? "publicTrade." : "orderbook.50.") + this.inst(base)] }); },
      label: { trade: "publicTrade", book: "orderbook.50" },
      trades: function (raw) {
        var m = json(raw); if (!m || !/^publicTrade\./.test(m.topic || "") || !m.data) return null;
        return m.data.map(function (d) { return { T: n(d.T), p: n(d.p), q: n(d.v), m: d.S === "Sell" }; });
      },
      book: function (raw, ctx, state) {
        var m = json(raw); if (!m || !/^orderbook\./.test(m.topic || "") || !m.data) return null;
        if (m.type === "snapshot") { state.bids = {}; state.asks = {}; }
        else if (!state.bids) return null;
        merge(state, "bids", m.data.b || [], 1); merge(state, "asks", m.data.a || [], 1);
        return { b: fromMap(state.bids, true), a: fromMap(state.asks, false) };
      }
    },
    hyperliquid: {
      name: "Hyperliquid", needsContract: false, ping: { every: 30000, msg: JSON.stringify({ method: "ping" }) },
      url: function () { return "wss://api.hyperliquid.xyz/ws"; },
      sub: function (base, kind) { return JSON.stringify({ method: "subscribe", subscription: { type: kind === "trade" ? "trades" : "l2Book", coin: base.toUpperCase() } }); },
      label: { trade: "trades", book: "l2Book" },
      trades: function (raw) {
        var m = json(raw); if (!m || m.channel !== "trades" || !m.data) return null;
        // side = the aggressor (taker): "B" bought, "A" sold
        return m.data.map(function (d) { return { T: n(d.time), p: n(d.px), q: n(d.sz), m: d.side === "A" }; });
      },
      book: function (raw) {
        var m = json(raw); if (!m || m.channel !== "l2Book" || !m.data || !m.data.levels) return null;
        var f = function (l) { return [n(l.px), n(l.sz)]; };
        return { b: top((m.data.levels[0] || []).map(f), true), a: top((m.data.levels[1] || []).map(f), false) };
      }
    },
    gate: {
      name: "Gate", needsContract: true, ping: { every: 25000, msg: function () { return JSON.stringify({ time: Math.floor(Date.now() / 1000), channel: "futures.ping" }); } },
      url: function () { return "wss://fx-ws.gateio.ws/v4/ws/usdt"; },
      inst: function (base) { return base.toUpperCase() + "_USDT"; },
      sub: function (base, kind) {
        var id = this.inst(base);
        return JSON.stringify({ time: Math.floor(Date.now() / 1000), channel: kind === "trade" ? "futures.trades" : "futures.order_book", event: "subscribe", payload: kind === "trade" ? [id] : [id, "20", "0"] });
      },
      label: { trade: "futures.trades", book: "futures.order_book" },
      trades: function (raw, ctx) {
        var m = json(raw); if (!m || m.channel !== "futures.trades" || m.event !== "update" || !m.result) return null;
        return [].concat(m.result).map(function (d) {
          var s = n(d.size);
          return { T: n(d.create_time_ms) || n(d.create_time) * 1000, p: n(d.price), q: Math.abs(s) * ctx.contract, m: s < 0 };
        });
      },
      book: function (raw, ctx) {
        var m = json(raw); if (!m || m.channel !== "futures.order_book" || m.event !== "all" || !m.result) return null;
        var f = function (l) { return [n(l.p), n(l.s) * ctx.contract]; };
        return { b: top((m.result.bids || []).map(f), true), a: top((m.result.asks || []).map(f), false) };
      }
    }
  };
  function valid(t) { return t && t.T > 0 && t.p > 0 && t.q > 0; }
  /** feed for an exchange id, or null (then order flow is honestly "not available" there) */
  function get(ex) { return FEEDS[ex] || null; }
  var api = { FEEDS: FEEDS, get: get, valid: valid, ids: Object.keys(FEEDS) };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  return api;
})();
