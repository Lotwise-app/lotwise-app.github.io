/**
 * Lotwise v4.1.0 – CoinGecko coin infos (additional data only). Pure functions, no network (see fetch-coins.mjs).
 *
 * Ticker mapping rule (same ticker ≠ same coin):
 * 1. Per exchange: CoinGecko's own ticker list of that exchange says which coin a pair is (base + USDT/USDC → coin_id).
 *    If the same base maps to more than one coin on that exchange → ambiguous → NO info.
 * 2. A perpetual uses the coin of the same base on the SAME exchange's spot list (prefix 1000 / 10000 / 100000 / 1000000
 *    removed: 1000PEPE → PEPE). If that exchange has no CoinGecko list (or no spot pair for it):
 * 3. Fallback only when the base maps to exactly ONE coin on every exchange CoinGecko knows AND at least two exchanges
 *    agree. Otherwise no info. Better no info than wrong info.
 */
export const CG_EXCHANGES = {
  okx: ["okex"], binance: ["binance"], bybit: ["bybit_spot"], bitget: ["bitget"], gate: ["gate"],
  mexc: ["mxc"], bingx: ["bingx"], hyperliquid: ["hyperliquid_spot", "hyperliquid-spot"],
};
export const CG_NAMES = { okx: "OKX", binance: "Binance", bybit: "Bybit", bitget: "Bitget", gate: "Gate", mexc: "MEXC", bingx: "BingX", hyperliquid: "Hyperliquid" };
/* CoinGecko category id → our short category (first match in this order wins) */
export const CATEGORIES = [
  ["stablecoins", "stable"], ["tokenized-gold", "metals"], ["meme-token", "meme"], ["artificial-intelligence", "ai"],
  ["layer-1", "l1"], ["layer-2", "l2"], ["decentralized-finance-defi", "defi"], ["gaming", "gaming"],
  ["real-world-assets-rwa", "rwa"], ["exchange-based-tokens", "exchange"],
];
const PREFIX = /^(1000000|100000|10000|1000)(?=[A-Z][A-Z0-9]{1,})/;
export function stripPrefix(base) { return String(base).replace(PREFIX, ""); }

/** pick the CoinGecko exchange id for each of our exchanges from /exchanges/list */
export function pickExchanges(list) {
  const ids = new Set((list || []).map((e) => e.id));
  const out = {};
  for (const [ex, cands] of Object.entries(CG_EXCHANGES)) {
    out[ex] = cands.find((c) => ids.has(c)) || null;
    if (!out[ex]) {
      const byName = (list || []).filter((e) => String(e.name || "").toLowerCase() === CG_NAMES[ex].toLowerCase());
      if (byName.length === 1) out[ex] = byName[0].id;
    }
  }
  return out;
}

/** tickers: { ex: [ { base, target, coin_id } ] } → { ex: { BASE: Set(coin_id) } } (USDT / USDC targets only) */
export function baseMaps(tickers) {
  const out = {};
  for (const [ex, list] of Object.entries(tickers || {})) {
    if (!list) continue;
    const m = (out[ex] = {});
    for (const t of list) {
      if (!t || !t.coin_id || !/^(USDT|USDC)$/i.test(t.target || "")) continue;
      const b = String(t.base || "").toUpperCase();
      if (!b || b.length > 20 || /^0X/.test(b)) continue;
      (m[b] || (m[b] = new Set())).add(t.coin_id);
    }
  }
  return out;
}

/**
 * symbols: data/symbols.json, tickers: per exchange CoinGecko tickers (null = not available).
 * Returns { map: { "ex|type|sym": coinId }, ids: [coinIds], ambiguous: [...] }
 */
export function mapPairs(symbols, tickers) {
  const bm = baseMaps(tickers);
  const known = Object.keys(bm);
  const S = symbols.exchanges, map = {}, ambiguous = new Set();
  const unique = (ex, base) => { const s = bm[ex] && bm[ex][base]; if (!s) return undefined; if (s.size !== 1) { ambiguous.add(ex + "|" + base); return null; } return [...s][0]; };
  const global = (base) => {
    let id = null, agree = 0;
    for (const ex of known) {
      const s = bm[ex][base];
      if (!s) continue;
      if (s.size !== 1) return null;
      const v = [...s][0];
      if (id && v !== id) return null;
      id = v; agree++;
    }
    return agree >= 2 ? id : null;
  };
  for (const r of symbols.rows) {
    const ex = S[r[0]], type = r[1], base = r[2], quote = r[3];
    const sym = r[4] || defaultSym(ex, type, base, quote);
    let id;
    if (bm[ex]) {
      id = unique(ex, base);
      if (id === undefined && type === 1) id = unique(ex, stripPrefix(base));
      if (id === null) continue; // ambiguous on this exchange → never guess
    }
    if (!id) {
      if (bm[ex] && type === 0) continue; // CoinGecko knows this exchange but not this spot pair → no info
      id = global(base) || (stripPrefix(base) !== base ? global(stripPrefix(base)) : null);
    }
    if (id) map[ex + "|" + (type ? "perp" : "spot") + "|" + sym] = id;
  }
  return { map, ids: [...new Set(Object.values(map))].sort(), ambiguous: [...ambiguous].sort() };
}
function defaultSym(ex, type, base, quote) {
  switch (ex) {
    case "okx": return base + "-" + quote + (type ? "-SWAP" : "");
    case "bitget": return type && quote === "USDC" ? base + "PERP" : base + quote;
    case "gate": return base + "_" + quote;
    case "mexc": return type ? base + "_" + quote : base + quote;
    case "bingx": return base + "-" + quote;
    case "hyperliquid": return type ? base : base + "/" + quote;
    default: return base + quote;
  }
}

const n = (x) => (x == null || !isFinite(Number(x)) ? null : Number(x));
const day = (s) => (s && !isNaN(Date.parse(s)) ? new Date(s).toISOString().slice(0, 10) : null);
/** /coins/markets rows + category id lists → compact coin records */
export function coinRecords(markets, cats) {
  const catOf = {};
  for (const [cgCat, short] of CATEGORIES) for (const id of (cats && cats[cgCat]) || []) if (!catOf[id]) catOf[id] = short;
  const out = {};
  for (const m of markets || []) {
    if (!m || !m.id) continue;
    const img = typeof m.image === "string" && /^https:\/\/(coin-images|assets)\.coingecko\.com\//.test(m.image) ? m.image.replace("/large/", "/small/") : null;
    out[m.id] = {
      name: String(m.name || "").slice(0, 60), sym: String(m.symbol || "").toUpperCase().slice(0, 20), img,
      rank: n(m.market_cap_rank), mcap: n(m.market_cap), vol: n(m.total_volume), price: n(m.current_price), circ: n(m.circulating_supply),
      ath: n(m.ath), athDate: day(m.ath_date), atl: n(m.atl), atlDate: day(m.atl_date), cat: catOf[m.id] || null,
      at: m.last_updated && !isNaN(Date.parse(m.last_updated)) ? new Date(m.last_updated).toISOString() : null,
    };
  }
  return out;
}

export function validateCoins(j) {
  const errs = [];
  if (!j || j.version !== 1) errs.push("version");
  if (!j || isNaN(Date.parse(j.generatedAt))) errs.push("generatedAt");
  if (!j || j.source !== "CoinGecko" || !/coingecko\.com/.test(j.url || "")) errs.push("attribution");
  const coins = (j && j.coins) || {}, map = (j && j.map) || {};
  if (!Object.keys(coins).length) errs.push("no coins");
  for (const [k, id] of Object.entries(map)) if (!coins[id]) { errs.push("map " + k + " → missing coin " + id); break; }
  for (const [id, c] of Object.entries(coins)) {
    if (c.img && !/^https:\/\/(coin-images|assets)\.coingecko\.com\//.test(c.img)) { errs.push("img " + id); break; }
    if (!c.name) { errs.push("name " + id); break; }
  }
  return errs;
}
