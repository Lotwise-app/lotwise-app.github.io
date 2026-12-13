# Order flow, volume, options, macro, strategy tester – method (v3.9.0)

Everything runs in the browser or in a public GitHub job. No server, no account, no API key. Every number shows its
source and time; a blocked source shows “Data currently unavailable”. These are readings of data – **no signals, no
buy/sell recommendations, no hit rates**. Every lesson and panel names a Long and a Short reading.

Code: `src/orderflow.js` (`LotwiseOF`, pure functions) · UI `src/trade/orderflow-ui.js` · `/pro/` `src/pro/pro-extra.js` ·
job `scripts/macro/*` · tests `tests/orderflow_test.mjs`, `tests/macro_test.mjs`, Playwright `tests/browser_v390.py`.

## Switches (Practice / Replay)

Menu “Order flow & volume” above the chart: Volume profile, VWAP, Footprint, Delta / CVD, Order book. **All off by
default** (`lw_of` in localStorage). With everything off no extra stream is opened. On a phone (< 600 px) at most
**2 sub-panes** (CVD, order book) are open at once; a third switch shows a note instead.

## Volume profile

- Range: the visible candles. Bins: 24 (default) between the lowest low and the highest high.
- Each candle's volume is spread **evenly** across its high–low range (overlap share per bin). This is a model – real
  trade prices inside a candle are unknown without tick data. Called “estimate” in the UI and the lesson.
- POC = bin with the most volume (ties: lower bin). Value area = start at the POC, add the larger neighbour bin until
  ≥ 70 % of the volume is inside; edges VAH / VAL.
- No look-ahead: in Replay the visible candles end at the current candle.

## VWAP

- Typical price (H + L + C) / 3, weighted by volume, cumulated from the session start **00:00 UTC**.
- Bands ±1σ / ±2σ: σ = √(Σ v·tp² / Σ v − VWAP²) of the same session.
- Each value uses candles up to the current one only (checked by a prefix test: values never change when later
  candles are added).

## Footprint, delta, CVD (live only)

- Source: public Binance USDⓈ-M futures stream `wss://fstream.binance.com/ws/<sym>usdt@aggTrade` – only while the
  page is open, only in **Live** mode and only for Binance. Replay and other exchanges: honest note “live only /
  Binance only”.
- `m = true` (buyer is the maker) → aggressive **sell**; otherwise aggressive buy. Price bucket = tick size.
- Delta per candle = aggressive buys − aggressive sells; CVD = running sum from the first collected candle
  (“collecting since …”).
- Imbalance marker: diagonal comparison, one side ≥ 3 × the other.

## Order book (live only)

- Source: `wss://fstream.binance.com/ws/<sym>usdt@depth20@500ms` (top 20 levels, every 500 ms).
- Imbalance = (bids − asks) / (bids + asks) within ±1 % of the mid price, range −1 … +1. Source and time shown.
- Limit: orders can be cancelled at any time (lesson 9.4).

## Options (Deribit, `/pro/`)

- `GET https://www.deribit.com/api/v2/public/get_book_summary_by_currency?currency=BTC|ETH&kind=option` (public).
- Instrument names `BTC-27DEC26-100000-C` → expiry 08:00 UTC, strike, call/put. Expired instruments are ignored.
- Put/call ratio = put OI / call OI (in coins), total and per expiry.
- Max pain per expiry = strike S with the smallest Σ OI × payout (calls max(0, S − K), puts max(0, K − S)); ties → lower strike.
- ATM IV = mean mark IV of the instruments at the strike closest to the underlying price.
- Cached 5 min (sessionStorage); failures are not replaced by older data.

## Macro (`data/macro.json`)

- Job `.github/workflows/macro.yml`, daily 06:17 UTC, plus manual start. Keyless sources:
  FRED CSV download (`fredgraph.csv?id=…`: DFF, DGS2, DGS10, T10Y2Y, CPIAUCSL as change vs. previous year, UNRATE,
  DTWEXBGS, VIXCLS) and the ECB Data Portal (deposit facility rate).
- Per series: value + observation date, previous value + date, source + link, fetch time. No rating.
- A failed source is left out (never kept from an older run). Strict schema check (`validate-macro.mjs`) before the
  commit; on any error nothing is committed. Until the first run the page shows “Data currently unavailable”.

## Strategy tester (Replay, visible history)

- Rules (examples, no recommendation): moving-average cross (fast / slow), breakout of the last N highs / lows,
  close across VWAP. Side: both / Long / Short.
- Signal on the **close** of candle i → entry at the **open** of candle i + 1 (no look-ahead).
- Stop = entry ∓ ATR multiple, target = entry ± R:R × risk. Stop and target in the same candle → stop counts
  (conservative), trade marked “uncertain”. Gap through the stop → exit at the open. Open trade at the end → “end”.
- Costs: fee % per side of the notional + slippage % against the trader on entry and stop exits.
- Output: trades, wins / losses, sum R, average R, max drawdown, equity curve, trade list – with sample size and the
  note “past ≠ future, not an indication of future results”.
- Speed: < 100 ms for 1,000 candles (unit test).
