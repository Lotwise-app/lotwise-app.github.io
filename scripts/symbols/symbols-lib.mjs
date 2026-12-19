/**
 * Lotwise v4.1.0 – all USDT / USDC spot + perpetual pairs of the supported exchanges (public lists, no key).
 * Pure parsers (raw exchange JSON → rows) + decimal helpers + validation. Network code: fetch-symbols.mjs.
 *
 * Row (compact array, see COLS):
 *   [exIndex, type (0 spot / 1 perp), base, quote, native symbol, tick, step, minQty, contract, maxLev, vol24hUsd, spreadPct, listedMs]
 * - tick, step, minQty, contract are exact decimal strings. step and minQty are in COINS (contracts already multiplied by
 *   the contract size), contract = coins per contract ("1" for spot). Position sizes are floored to step.
 * - vol24hUsd: 24h turnover in the quote currency (USDT / USDC ≈ USD), rounded; null if the exchange gives none.
 * - spreadPct: (ask − bid) / mid × 100 from the public ticker, null if not given.
 * - listedMs: listing time if the exchange publishes it, else null (then "new" can not be claimed).
 */
export const EXCHANGES = ["okx", "binance", "bybit", "bitget", "gate", "mexc", "bingx", "hyperliquid"];
export const COLS = ["ex", "type", "base", "quote", "sym", "tick", "step", "minQty", "contract", "maxLev", "vol", "spread", "listed"];
export const QUOTES = ["USDT", "USDC"];

/* —— exact decimal strings —— */
export function dec(x) {
  if (x == null || x === "") return null;
  let s = String(x).trim();
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return null;
  if (/e/i.test(s)) {
    const n = Number(s);
    if (!isFinite(n)) return null;
    s = n.toFixed(Math.min(20, Math.max(0, -Math.floor(Math.log10(Math.abs(n) || 1)) + 15)));
  }
  if (s[0] === "+") s = s.slice(1);
  if (s.startsWith(".")) s = "0" + s;
  if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
  s = s.replace(/^(-?)0+(\d)/, "$1$2");
  return s === "-0" ? "0" : s;
}
function split(s) { const [i, f = ""] = s.split("."); return { int: BigInt((i || "0") + f), scale: f.length }; }
function join(int, scale) {
  const neg = int < 0n; let s = (neg ? -int : int).toString();
  if (scale > 0) { s = s.padStart(scale + 1, "0"); s = s.slice(0, -scale) + "." + s.slice(-scale); }
  return dec((neg ? "-" : "") + s);
}
export function mulDec(a, b) {
  a = dec(a); b = dec(b); if (a == null || b == null) return null;
  const x = split(a), y = split(b);
  return join(x.int * y.int, x.scale + y.scale);
}
export function pow10(n) { n = Number(n); if (!isFinite(n)) return null; return n >= 0 ? join(1n, n) : "1" + "0".repeat(-n); }
export function isPos(s) { return s != null && /^\d*\.?\d+$/.test(s) && Number(s) > 0; }
const num = (x) => { const n = Number(x); return isFinite(n) ? n : null; };
const vol = (x) => { const n = num(x); return n != null && n >= 0 ? Math.round(n) : null; };
function spread(bid, ask) {
  const b = num(bid), a = num(ask);
  if (!(b > 0) || !(a > 0) || a < b) return null;
  return Math.round(((a - b) / ((a + b) / 2)) * 100 * 10000) / 10000;
}
const ms = (x, unit = 1) => { const n = num(x); return n && n > 0 ? Math.round(n * unit) : null; };
const up = (s) => String(s || "").toUpperCase();

function row(ex, type, base, quote, sym, tick, step, minQty, contract, maxLev, v, sp, listed) {
  return [EXCHANGES.indexOf(ex), type, up(base), up(quote), String(sym), dec(tick), dec(step), dec(minQty) || dec(step), dec(contract) || "1",
    maxLev != null && num(maxLev) > 0 ? num(maxLev) : null, v, sp, listed];
}
const byKey = (arr, k) => { const m = new Map(); (arr || []).forEach((x) => x && m.set(String(x[k]), x)); return m; };

/* —— OKX —— raw: { spot, swap, spotTickers, swapTickers } (each the API JSON) */
export function parseOkx(r) {
  const out = [];
  const st = byKey(r.spotTickers && r.spotTickers.data, "instId"), wt = byKey(r.swapTickers && r.swapTickers.data, "instId");
  for (const s of (r.spot && r.spot.data) || []) {
    if (s.state !== "live" || !QUOTES.includes(s.quoteCcy)) continue;
    const t = st.get(s.instId) || {};
    out.push(row("okx", 0, s.baseCcy, s.quoteCcy, s.instId, s.tickSz, s.lotSz, s.minSz, "1", null, vol(t.volCcy24h), spread(t.bidPx, t.askPx), ms(s.listTime)));
  }
  for (const s of (r.swap && r.swap.data) || []) {
    if (s.state !== "live" || s.ctType !== "linear" || !QUOTES.includes(s.settleCcy)) continue;
    const t = wt.get(s.instId) || {};
    // SWAP volCcy24h is in the base coin → × last price for USD
    const v = num(t.volCcy24h) != null && num(t.last) != null ? Math.round(num(t.volCcy24h) * num(t.last)) : null;
    out.push(row("okx", 1, s.ctValCcy, s.settleCcy, s.instId, s.tickSz, mulDec(s.ctVal, s.lotSz), mulDec(s.ctVal, s.minSz), s.ctVal, s.lever, v, spread(t.bidPx, t.askPx), ms(s.listTime)));
  }
  return out;
}

/* —— Binance —— raw: { spot (exchangeInfo), spotTickers (24hr), perp (fapi exchangeInfo), perpTickers (24hr), perpBook (bookTicker) } */
function binFilters(s) { const f = {}; (s.filters || []).forEach((x) => { f[x.filterType] = x; }); return f; }
export function parseBinance(r) {
  const out = [];
  const st = byKey(r.spotTickers, "symbol"), pt = byKey(r.perpTickers, "symbol"), pb = byKey(r.perpBook, "symbol");
  for (const s of (r.spot && r.spot.symbols) || []) {
    if (s.status !== "TRADING" || !QUOTES.includes(s.quoteAsset) || s.isSpotTradingAllowed === false) continue;
    const f = binFilters(s), t = st.get(s.symbol) || {};
    out.push(row("binance", 0, s.baseAsset, s.quoteAsset, s.symbol, f.PRICE_FILTER && f.PRICE_FILTER.tickSize, f.LOT_SIZE && f.LOT_SIZE.stepSize,
      f.LOT_SIZE && f.LOT_SIZE.minQty, "1", null, vol(t.quoteVolume), spread(t.bidPrice, t.askPrice), null));
  }
  for (const s of (r.perp && r.perp.symbols) || []) {
    if (s.status !== "TRADING" || s.contractType !== "PERPETUAL" || !QUOTES.includes(s.quoteAsset)) continue;
    const f = binFilters(s), t = pt.get(s.symbol) || {}, b = pb.get(s.symbol) || {};
    const lot = f.MARKET_LOT_SIZE || f.LOT_SIZE || {};
    out.push(row("binance", 1, s.baseAsset, s.quoteAsset, s.symbol, f.PRICE_FILTER && f.PRICE_FILTER.tickSize, lot.stepSize, lot.minQty, "1", null,
      vol(t.quoteVolume), spread(b.bidPrice, b.askPrice), ms(s.onboardDate)));
  }
  return out;
}

/* —— Bybit v5 —— raw: { spot, linear (list arrays, all pages), spotTickers, linearTickers } */
export function parseBybit(r) {
  const out = [];
  const st = byKey(r.spotTickers, "symbol"), lt = byKey(r.linearTickers, "symbol");
  for (const s of r.spot || []) {
    if (s.status !== "Trading" || !QUOTES.includes(s.quoteCoin)) continue;
    const t = st.get(s.symbol) || {}, lf = s.lotSizeFilter || {};
    out.push(row("bybit", 0, s.baseCoin, s.quoteCoin, s.symbol, s.priceFilter && s.priceFilter.tickSize, lf.basePrecision, lf.minOrderQty, "1", null,
      vol(t.turnover24h), spread(t.bid1Price, t.ask1Price), null));
  }
  for (const s of r.linear || []) {
    if (s.status !== "Trading" || s.contractType !== "LinearPerpetual" || !QUOTES.includes(s.settleCoin)) continue;
    const t = lt.get(s.symbol) || {}, lf = s.lotSizeFilter || {};
    out.push(row("bybit", 1, s.baseCoin, s.settleCoin, s.symbol, s.priceFilter && s.priceFilter.tickSize, lf.qtyStep, lf.minOrderQty, "1",
      s.leverageFilter && s.leverageFilter.maxLeverage, vol(t.turnover24h), spread(t.bid1Price, t.ask1Price), ms(s.launchTime)));
  }
  return out;
}

/* —— Bitget v2 —— raw: { spot, spotTickers, usdt, usdc (contracts), usdtTickers, usdcTickers } */
export function parseBitget(r) {
  const out = [];
  const st = byKey(r.spotTickers && r.spotTickers.data, "symbol");
  for (const s of (r.spot && r.spot.data) || []) {
    if (s.status !== "online" || !QUOTES.includes(s.quoteCoin)) continue;
    const t = st.get(s.symbol) || {};
    const step = pow10(-Number(s.quantityPrecision));
    out.push(row("bitget", 0, s.baseCoin, s.quoteCoin, s.symbol, pow10(-Number(s.pricePrecision)), step, isPos(dec(s.minTradeAmount)) ? s.minTradeAmount : step, "1", null,
      vol(t.quoteVolume != null ? t.quoteVolume : t.usdtVolume), spread(t.bidPr, t.askPr), null));
  }
  for (const k of ["usdt", "usdc"]) {
    const tk = byKey(r[k + "Tickers"] && r[k + "Tickers"].data, "symbol");
    for (const s of (r[k] && r[k].data) || []) {
      if ((s.symbolStatus && s.symbolStatus !== "normal") || (s.symbolType && s.symbolType !== "perpetual") || !QUOTES.includes(s.quoteCoin)) continue;
      const t = tk.get(s.symbol) || {};
      const tick = mulDec(s.priceEndStep || "1", pow10(-Number(s.pricePlace)));
      out.push(row("bitget", 1, s.baseCoin, s.quoteCoin, s.symbol, tick, s.sizeMultiplier, s.minTradeNum, "1", s.maxLever,
        vol(t.quoteVolume != null ? t.quoteVolume : t.usdtVolume), spread(t.bidPr, t.askPr), ms(s.launchTime)));
    }
  }
  return out;
}

/* —— Gate v4 —— raw: { spot (currency_pairs), spotTickers, perp (futures/usdt/contracts), perpTickers } */
export function parseGate(r) {
  const out = [];
  const st = byKey(r.spotTickers, "currency_pair"), pt = byKey(r.perpTickers, "contract");
  for (const s of r.spot || []) {
    if (s.trade_status !== "tradable" || !QUOTES.includes(s.quote)) continue;
    const t = st.get(s.id) || {};
    const step = pow10(-Number(s.amount_precision));
    out.push(row("gate", 0, s.base, s.quote, s.id, pow10(-Number(s.precision)), step, isPos(dec(s.min_base_amount)) ? s.min_base_amount : step, "1", null,
      vol(t.quote_volume), spread(t.highest_bid, t.lowest_ask), ms(s.buy_start, 1000)));
  }
  for (const s of r.perp || []) {
    if (s.in_delisting || (s.status && s.status !== "trading") || !/_USDT$/.test(s.name || "")) continue;
    const t = pt.get(s.name) || {};
    const base = s.name.replace(/_USDT$/, "");
    // 1 contract = quanto_multiplier coins; orders in whole contracts
    out.push(row("gate", 1, base, "USDT", s.name, s.order_price_round, s.quanto_multiplier, mulDec(s.quanto_multiplier, s.order_size_min || 1), s.quanto_multiplier,
      s.leverage_max, vol(t.volume_24h_quote), spread(t.highest_bid, t.lowest_ask), ms(s.create_time, 1000)));
  }
  return out;
}

/* —— MEXC —— raw: { spot (v3 exchangeInfo), spotTickers (24hr), perp (contract/detail), perpTickers (contract/ticker) } */
export function parseMexc(r) {
  const out = [];
  const st = byKey(r.spotTickers, "symbol"), pt = byKey(r.perpTickers && r.perpTickers.data, "symbol");
  for (const s of (r.spot && r.spot.symbols) || []) {
    const on = s.status === "1" || s.status === "ENABLED" || s.status === "TRADING";
    if (!on || s.isSpotTradingAllowed === false || !QUOTES.includes(s.quoteAsset)) continue;
    const t = st.get(s.symbol) || {};
    const step = isPos(dec(s.baseSizePrecision)) ? s.baseSizePrecision : pow10(-Number(s.baseAssetPrecision));
    out.push(row("mexc", 0, s.baseAsset, s.quoteAsset, s.symbol, pow10(-Number(s.quotePrecision)), step, step, "1", null,
      vol(t.quoteVolume), spread(t.bidPrice, t.askPrice), null));
  }
  for (const s of (r.perp && r.perp.data) || []) {
    if (s.state !== 0 || !QUOTES.includes(s.settleCoin || s.quoteCoin)) continue;
    const t = pt.get(s.symbol) || {};
    const step = mulDec(s.contractSize, s.volUnit || 1);
    out.push(row("mexc", 1, s.baseCoin, s.settleCoin || s.quoteCoin, s.symbol, s.priceUnit, step, mulDec(s.contractSize, s.minVol || 1), s.contractSize,
      s.maxLeverage, vol(t.amount24), spread(t.bid1, t.ask1), ms(s.openingTime || s.createTime)));
  }
  return out;
}

/* —— BingX —— raw: { spot (common/symbols), spotTickers, perp (swap contracts), perpTickers } */
export function parseBingx(r) {
  const out = [];
  const st = byKey(r.spotTickers && r.spotTickers.data, "symbol"), pt = byKey(r.perpTickers && r.perpTickers.data, "symbol");
  const spot = (r.spot && r.spot.data && r.spot.data.symbols) || [];
  for (const s of spot) {
    const [base, quote] = String(s.symbol || "").split("-");
    if (s.status !== 1 || !QUOTES.includes(quote)) continue;
    const t = st.get(s.symbol) || {};
    out.push(row("bingx", 0, base, quote, s.symbol, s.tickSize, s.stepSize, s.minQty || s.stepSize, "1", null,
      vol(t.quoteVolume), spread(t.bidPrice, t.askPrice), ms(s.timeOnline)));
  }
  for (const s of (r.perp && r.perp.data) || []) {
    const [base, quote] = String(s.symbol || "").split("-");
    if ((s.status != null && s.status !== 1) || !QUOTES.includes(quote)) continue;
    const t = pt.get(s.symbol) || {};
    const step = pow10(-Number(s.quantityPrecision));
    out.push(row("bingx", 1, s.asset || base, quote, s.symbol, pow10(-Number(s.pricePrecision)), step, s.tradeMinQuantity || step, "1",
      s.maxLongLeverage || null, vol(t.quoteVolume), spread(t.bidPrice, t.askPrice), ms(s.launchTime)));
  }
  return out;
}

/* —— Hyperliquid —— raw: { perp: metaAndAssetCtxs, spot: spotMetaAndAssetCtxs } (USDC) */
function hlTick(px, maxDec) {
  // prices: at most 5 significant figures and at most maxDec decimals
  const p = num(px);
  if (!(p > 0)) return pow10(-maxDec);
  const sig = Math.floor(Math.log10(p)) - 4;
  return pow10(Math.max(sig, -maxDec));
}
export function parseHyperliquid(r) {
  const out = [];
  const pm = r.perp && r.perp[0], pc = r.perp && r.perp[1];
  ((pm && pm.universe) || []).forEach((u, i) => {
    if (u.isDelisted) return;
    const c = (pc && pc[i]) || {}, sz = Number(u.szDecimals || 0), step = pow10(-sz);
    const ip = c.impactPxs || [];
    out.push(row("hyperliquid", 1, u.name, "USDC", u.name, hlTick(c.markPx, 6 - sz), step, step, "1", u.maxLeverage, vol(c.dayNtlVlm), spread(ip[0], ip[1]), null));
  });
  const sm = r.spot && r.spot[0], sc = r.spot && r.spot[1];
  const tokens = new Map(((sm && sm.tokens) || []).map((t) => [t.index, t]));
  const ctx = byKey(sc, "coin");
  for (const u of (sm && sm.universe) || []) {
    const [bi, qi] = u.tokens || [];
    const b = tokens.get(bi), q = tokens.get(qi);
    if (!b || !q || !QUOTES.includes(q.name)) continue;
    const c = ctx.get(u.name) || {}, sz = Number(b.szDecimals || 0), step = pow10(-sz);
    out.push(row("hyperliquid", 0, b.name, q.name, u.name, hlTick(c.markPx, 8 - sz), step, step, "1", null, vol(c.dayNtlVlm), null, null));
  }
  return out;
}

export const PARSERS = { okx: parseOkx, binance: parseBinance, bybit: parseBybit, bitget: parseBitget, gate: parseGate, mexc: parseMexc, bingx: parseBingx, hyperliquid: parseHyperliquid };

/** Drop broken rows, dedupe by ex+type+native symbol. Returns { rows, dropped }. */
export function clean(rows) {
  const seen = new Set(), keep = [];
  let dropped = 0;
  for (const r of rows) {
    const ok = r[0] >= 0 && (r[1] === 0 || r[1] === 1) && /^[A-Z0-9][A-Z0-9.\-]{0,19}$/.test(r[2]) && QUOTES.includes(r[3]) && r[4] &&
      isPos(r[5]) && isPos(r[6]) && isPos(r[7]) && isPos(r[8]) && (r[10] == null || r[10] >= 0);
    const k = r[0] + "|" + r[1] + "|" + r[4];
    if (!ok || seen.has(k)) { dropped++; continue; }
    seen.add(k); keep.push(r);
  }
  return { rows: keep, dropped };
}

/** Strict file check (job + tests). */
export function validate(j) {
  const errs = [];
  if (!j || j.version !== 1) errs.push("version");
  if (!j || isNaN(Date.parse(j.generatedAt))) errs.push("generatedAt");
  if (!j || JSON.stringify(j.cols) !== JSON.stringify(COLS)) errs.push("cols");
  if (!j || JSON.stringify(j.exchanges) !== JSON.stringify(EXCHANGES)) errs.push("exchanges");
  const rows = (j && j.rows) || [];
  if (!rows.length) errs.push("no rows");
  const { dropped } = clean(rows);
  if (dropped) errs.push(dropped + " bad rows");
  for (const ex of EXCHANGES) { const s = j && j.status && j.status[ex]; if (!s || typeof s.ok !== "boolean") errs.push("status " + ex); }
  return errs;
}
