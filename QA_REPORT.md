# Lotwise – QA report v3.4.0 (PASS / FAIL / NOT TESTED)

Audit of every function named in the v3.4 order, before and after the fixes on branch `claude/v3.4-qa-audit`.

- **Before** = `main` at v3.3.0 (commit 142a215).
  - Unit tests: `npm test`, all passed.
  - Full Playwright suite: 2130 OK / 3 FAIL. Log: one run of `tests/browser_test.py` under the real CSP.
  - Plus a review of each item in the order against the code.
- **After** = this branch, v3.4.0.
  - `npm test`: all passed, including the new `timeframe_test.js` and the secret scan.
  - Full Playwright suite: 2224 OK / 0 FAIL (see "Test runs after the fixes").
  - New section `tests/browser_v340.py`: 82 checks.

The status is per function. If a function is checked in several viewports, it is PASS only if every listed viewport passes.

**Viewports**

| Code | Meaning |
|---|---|
| D | Desktop 1440 px |
| P | Phone 390 × 844, touch emulation (`has_touch`, `is_mobile`), portrait |
| L | Phone 844 × 390, touch emulation, landscape |

**Where the tests live**

| Short form | File and section |
|---|---|
| `bt:` | a section of `tests/browser_test.py` (`=== …`) |
| `v3xx:` | the checks in `tests/browser_v3xx.py` |
| `unit:` | a file in `tests/` run by `npm test` |

**No network in the sandbox.** This sandbox cannot reach exchanges. Every browser test of live data uses recorded payload shapes (mocks). Real network results come from the live smoke test `tests/live_sources_smoke.py`. Its last recorded run is `tests/_live/sources.json` from 2026-12-11, made on the live origin. That run could not be repeated here.

## Totals

| | PASS | FAIL | NOT TESTED | Functions |
|---|---:|---:|---:|---:|
| Before (v3.3.0) | 52 | 24 | 3 | 79 |
| After (v3.4.0) | 79 | 0 | 0 | 79 |

**Playwright suite**

| Run | OK | FAIL |
|---|---:|---:|
| Before | 2130 | 3 |
| After | 2224 | 0 (see "Test runs after the fixes") |

The 3 failures before:
- 2 came from the supply-and-demand drawing test. It depended on the date of the mock data: the wide box was clicked outside the plot, and the chart correctly ignores such clicks.
- 1 was a console error on Markets today. The page asked the real Kraken API, which is not reachable in the sandbox.

Both are fixed in the tests (row 79), not by changing behaviour.

---

## 1. Calculator

| # | Function | View | Before | After | Reason / test |
|---|---|---|---|---|---|
| 1 | Crypto tab: position size, leverage, liquidation, R:R | D P L | PASS | PASS | `bt: normal browser`, `calc seed pair + fallback`, `375px screenshots + tabs`; `unit: paper_engine_test` (12 582 checks). L: `v340: landscape: 19 pages …` |
| 2 | Forex / CFD tab: lots, pip value, broker profile | D P | PASS | PASS | `v310: v310 calc …` (practice link carries broker, account, lots); `unit: cfd_math_test`, `brokers_data_test` |
| 3 | Pro calculator | D P | PASS | PASS | `bt: v2.0.0 pro`; `unit: pro_calc_test` |
| 4 | Own currency (TRY / EUR …) | D P | PASS | PASS | `bt: v2.2.0 own currency` (calc TRY/EUR, markets per gram); `unit: currency_test` |

## 2. Live data per exchange (each entry in the menu on its own)

| # | Exchange | Before | After | Reason / test |
|---|---|---|---|---|
| 5 | Binance (REST + WS) | PASS | PASS | Mock: `bt: normal browser` (500 candles, `btcusdt@kline_5m`). Live smoke: REST and WS blocked from the test machine (geo block), so the page falls back to OKX: `bt: binance network abort → OKX` |
| 6 | OKX (REST + WS) | PASS | PASS | Mock: `bt: normal browser` (300 candles, `candle5m` subscribe). Live smoke: `okx_rest` 5 candles, `okx_ws` close received |
| 7 | Bybit (WS + borrowed history) | PASS | PASS | Mock: `bt: new exchanges`, `live-only history` ("borrowed candles remain"). Live smoke: `bybit_ws` OK; REST blocked from the test machine, and the page does not use it |
| 8 | Bitget (REST + WS) | PASS | PASS | Mock: `bt: new exchanges`. Live smoke: `bitget_rest`, `bitget_ws` OK |
| 9 | Gate (REST + WS) | PASS | PASS | Mock: `bt: new exchanges`. `v340`: Gate 3m / 2h / 1w built from 1m / 1h / 1d. Live smoke: `gate_rest`, `gate_ws` OK |
| 10 | MEXC (WS) | PASS | PASS | Mock: `bt: new exchanges`. Live smoke: `mexc_ws` OK |
| 11 | BingX (WS, gzip) | PASS | PASS | Mock: `bt: new exchanges`. Live smoke: `bingx_ws` OK |
| 12 | Hyperliquid (REST + WS) | PASS | PASS | Mock: `bt: new exchanges` (HL funding, USDC account). Live smoke: `hl_rest`, `hl_ws` OK |
| 13 | Fallback chain (exchange down → OKX, both down → error, nothing remembered) | PASS | PASS | `bt: binance network abort → OKX`, `binance+okx abort → error, no remember`, `ws throw → REST poll + SL` |
| 14 | CFD reference prices (Kraken FX, Hyperliquid xyz) | PASS | PASS | `v310` (brokers section); `unit: refdata_test` (4588 checks). Live smoke: `kraken_rest/ws`, `hl_xyz_rest/ws/meta/mids` OK |

## 3. Timeframes (1m 3m 5m 15m 30m 1h 2h 4h 1d 1w)

| # | Function | View | Before | After | Reason / test |
|---|---|---|---|---|---|
| 15 | One list of all 10 timeframes in Live, Replay, second chart and teacher tasks | D | FAIL (only 1m 5m 15m 1h 4h 1d) | PASS | `v340: timeframes: Practice menu = …`; `unit: timeframe_test` (lists of Paper, teacher, refdata identical) |
| 16 | Timeframe the exchange does not offer → built from smaller candles (OHLCV) | D | FAIL (did not exist) | PASS | `unit: timeframe_test` (hand-checked aggregation, partial buckets, duplicates, Monday weeks, live aggregation). `v340: Gate 3m/2h/1w built …`, "note says … built from …", "live 1m update builds the current 3m candle" |
| 17 | Second chart offers every higher timeframe | D | FAIL (15m 1h 4h 1d only) | PASS | `v340: second chart offers all higher timeframes` |
| 18 | Replay with a built timeframe: no future data | D | FAIL (did not exist) | PASS | `v340: Replay Gate 2h (built) shows no candle after the start`, step adds one candle |
| 19 | Teacher tasks accept every timeframe | D | FAIL (`2h` was rejected) | PASS | `unit: timeframe_test` (validateTask for all 10, `7m` rejected); `unit: teacher_core_test` |

Native support per exchange is based on the public API documentation; it could not be checked against the live APIs here.

| Exchange | Built here (small timeframe → target) |
|---|---|
| Binance, OKX, Bybit, BingX, Hyperliquid | nothing (all 10 native) |
| Bitget | 3m from 1m, 2h from 1h |
| Gate | 3m from 1m, 2h from 1h, 1w from 1d (Gate's "7d" is not Monday-aligned) |
| MEXC | 3m from 1m, 2h from 1h |
| Kraken FX (CFD) | 3m from 1m, 2h from 1h, 1w from 1d |

Weeks start on Monday 00:00 UTC everywhere. When a timeframe is built, the chart says so ("Gate has no 3m candles – they are built here from 1m candles …").

## 4. Replay

| # | Function | View | Before | After | Reason / test |
|---|---|---|---|---|---|
| 20 | Load | D P | PASS | PASS | `bt: normal browser` ("replay: no candle after the start time is visible", "future candles loaded but hidden") |
| 21 | Play | D P | PASS | PASS | `bt: v1.4.1 live-test fixes` / `v1.6.x` replay play checks; `v340: mobile replay: Play / Step bar stays on screen in full screen` |
| 22 | Step | D P | PASS | PASS | `bt: normal browser` ("5 steps → 5 more candles"); `v340` built-2h step |
| 23 | Back | D | PASS | PASS | `bt: normal browser` ("back restores the account exactly") |
| 24 | No future data (chart and second chart) | D | PASS | PASS | `bt: normal browser` ("chart ends at the current candle"); `unit: pro_math_test` (syncedCandles) |

## 5. Paper trading – one calculation per function, checked by hand

Defaults (`Paper.DEFAULT_SETTINGS`):

| Setting | Value |
|---|---|
| Taker fee | 0.05 % |
| Maker fee | 0.02 % |
| Slippage | 5 bps |
| Maintenance margin | 0.5 % |

Start capital is 10 000. The engine values below were produced with `paper.js` and re-checked by hand.

| # | Function | Example | Before | After | Reason / test |
|---|---|---|---|---|---|
| 25 | Market | Long 0.1 BTC at 60 000, leverage 10. Fill 60 000 × 1.0005 = **60 030**. Margin 0.1 × 60 030 / 10 = **600.30**. Cash 10 000 − 600.30 − 3.0015 = **9 396.6985** | PASS | PASS | `bt: normal browser` (size by risk, long opened); `unit: paper_engine_test` |
| 26 | Limit | Long 0.2 BTC limit 59 000, leverage 5. Reserved margin 2 360 + maker fee 0.2 × 59 000 × 0.0002 = 2.36 → **2 362.36**. Fills at exactly 59 000, no slippage, when the low reaches 58 900 | PASS | PASS | `unit: paper_engine_test`; `bt: v1.4 B small` |
| 27 | Stop-loss | The long from row 25 with SL 58 000. Exit 58 000 × 0.9995 = **57 971**. Gross (57 971 − 60 030) × 0.1 = **−205.90**. Fees 3.0015 + 2.89855 = 5.90005. Net **−211.80005** = **−1.00 R** | PASS | PASS | `bt: normal browser` ("loss ≈ 1 % of 10,000"); `bt: ws throw → REST poll + SL` |
| 28 | Take-profit | Short 1 ETH at 3 000. Fill 2 998.5, TP 2 800 (maker, no slippage). Gross **198.50**. Fees 1.49925 + 0.56 = 2.05925. Net **196.44075** | PASS | PASS | `unit: paper_engine_test` |
| 29 | Liquidation | Long 0.1 BTC, leverage 20, entry 60 030. Liq = 60 030 × (1 − 1/20 + 0.005) = **57 328.65**. A candle low of 57 000 → LIQ, the whole margin **300.15** is lost, net −303.1515 | PASS | PASS | `unit: paper_engine_test` (gap and inside-candle rules) |
| 30 | Fees | Taker 0.1 × 60 030 × 0.0005 = **3.0015**; maker 0.2 × 59 000 × 0.0002 = **2.36** | PASS | PASS | `unit: paper_engine_test` |
| 31 | Slippage | 5 bps against the trader: buy 60 000 → 60 030, sell 3 000 → 2 998.5, stop 58 000 → 57 971 | PASS | PASS | `unit: paper_engine_test` |
| 32 | Funding | Long 1 ETH, mark 3 010, rate 0.01 % → pays **0.301**; a short receives it | PASS | PASS | `bt: new exchanges` (HL funding time); `unit: paper_engine_test` |

## 6. Chart: overlay, tools, indicators, second chart

| # | Function | View | Before | After | Reason / test |
|---|---|---|---|---|---|
| 33 | Overlay: structure, FVG, order blocks (learning aid, no signal) | D P | PASS | PASS | `bt: v1.8.0 learn`, `v1.8.1 learn` ("overlay toggles off by default", "?learn=1 checks all overlays", 48 checks); `unit: learn_math_test` |
| 34 | Drawing tools (hline, trend, rectangle, fib, text, move) – desktop | D | PASS | PASS | `bt: v2.0.0 pro` ("chart tools: hline + fib drawn"); `v330` S&D exercise draws rectangles |
| 35 | Drawing tools by touch, tap targets ≥ 44 px | P L | FAIL (36–40 px) | PASS | `v340: mobile portrait/landscape: chart tools and order buttons are ≥ 44 px` |
| 36 | Indicators (EMA / SMA / BB / VWAP / RSI) | D | PASS | PASS | `bt: v2.0.0 pro` chart tools; `unit: pro_math_test` |
| 37 | Indicators by touch (checkboxes and menu ≥ 44 px) | P L | FAIL (40 px) | PASS | `v340` tap-target check (theme rule raised from 40 to 44 px); `bt: v3.0.0 design + navigation` |
| 38 | Second chart (live and Replay, synchronised, no future data) | D | PASS | PASS | `bt: v2.0.0 pro`; `unit: pro_math_test`; `v340` row 17 |

## 7. Phone chart controls (Practice, Replay, teacher, Markets today)

| # | Function | View | Before | After | Reason / test |
|---|---|---|---|---|---|
| 39 | Pinch = zoom (Practice / Replay / task) | P L | PASS | PASS | `v340: mobile …: pinch zooms in (9 → 27)`. Pinch already existed but only measured the horizontal distance; now it uses the real distance between the fingers |
| 40 | Swipe = pan (Practice / Replay / task) | P L | PASS | PASS | `v340: mobile …: swipe moves the chart` |
| 41 | Double tap = reset zoom and position | P L | FAIL (only a mouse double click, and it reset the position, not the zoom) | PASS | `v340: mobile …: double tap resets zoom and position ([9, 0])` |
| 42 | Full-screen button (≥ 44 px) | P L D | FAIL (did not exist) | PASS | `v340: full-screen button ≥ 44 px`, "full screen on", "leaving full screen restores the page" |
| 43 | Landscape uses the full width | L | FAIL (did not exist) | PASS | `v340: mobile landscape: chart uses the full width (842 of 844)`, "uses most of the height" |
| 44 | Order form in full screen as a collapsible bar | P L | FAIL (did not exist) | PASS | `v340: order form is a collapsed bar at the bottom`, "tapping the bar opens the order form". Screenshots `v340-fullscreen-order-portrait/landscape` |
| 45 | Replay controls stay usable in full screen | P | FAIL (no full screen) | PASS | `v340: mobile replay: Play / Step bar stays on screen in full screen` |
| 46 | Teacher chart: zoom, double tap / double click reset, full screen | D P | FAIL (static picture) | PASS | `bt: v1.9.0 teacher` ("review: zoom shows fewer candles", "double click resets", "full-screen chart uses the width") |
| 47 | Markets today charts: pinch, swipe, double tap, full screen | P | FAIL (static picture) | PASS | `v340: markets: pinch zooms the mini chart`, "swipe shows older candles", "double tap resets", "full screen chart fills the screen" |

## 8. Journal

| # | Function | Before | After | Reason / test |
|---|---|---|---|---|
| 48 | Save trades and notes | PASS | PASS | `bt: journal UX` ("journal note saved", 142 journal checks) |
| 49 | Statistics (win rate, PF, R, drawdown, weekly review) | PASS | PASS | `bt: v3.2.0 journal academy trust`; `unit: journal_test`, `pro_journal_test` |
| 50 | CSV import per exchange (Binance, Bybit, OKX, manual column mapping, duplicates skipped) | PASS | PASS | `bt: v2.0.0 pro` ("11 trades imported from 3 exchange CSVs", "re-import → duplicates skipped", "manual column mapping"); `v340: xss: exchange CSV import shows file data as text` |
| 51 | Export (JSON / CSV) | PASS | PASS | `bt: v2.0.0 pro` (export download); `bt: v1.9.0 teacher` (CSV en/de) |

## 9. Teacher mode, Markets today, news, pro data

| # | Function | Before | After | Reason / test |
|---|---|---|---|---|
| 52 | Teacher mode, full flow (create → link / QR → student → result file / code → review → class overview → CSV) | PASS | PASS | `bt: v1.9.0 teacher` (78 checks) |
| 53 | Markets today (prices, sessions, prior day / week, gold per gram) | PASS | PASS | `bt: v1.5 markets`, `v1.5.1 live fixes`, `v2.2.0 own currency` |
| 54 | News (RSS headlines, filters, no signals) | PASS | PASS | `bt: v1.x news` / `v3.0.0` news checks; `unit: news_test` |
| 55 | Pro data page | PASS | PASS | `bt: v2.0.0 pro`; `unit: pro_math_test`, `pro_i18n_test` |

## 10. Learning, knowledge, brokers

| # | Function | Before | After | Reason / test |
|---|---|---|---|---|
| 56 | Learn: all 7 stages + tests / quizzes | PASS | PASS | `bt: v1.8.0 learn`, `v1.8.1 learn`, `lessons + locale pages`; `unit: learn_course_test`, `learn_figs_test`, `learn_math_test` |
| 57 | Knowledge centre (24 lessons × 7 languages, quizzes, live calculators) | PASS | PASS | `v330` (hub + every lesson in 7 languages at 390 / 1440); `unit: knowledge_test` |
| 58 | Brokers page (profiles, compatibility table) | PASS | PASS | `v310` brokers; `unit: brokers_data_test` (1139 checks) |

## 11. My data, help, search, tour

| # | Function | Before | After | Reason / test |
|---|---|---|---|---|
| 59 | My data: export / import (backup file) | PASS | PASS | `bt: v3.0.0 …` ("my data: one backup file"), `v330` backup roundtrip of `lw_knowledge`; `unit: migrate_test`, `guide_core_test` |
| 60 | Help assistant | PASS | PASS | `bt: v1.4 help`, `v1.6.6 help + console`; `unit: help_test` |
| 61 | Search | PASS | PASS | `bt: v3.0.0 design + navigation` ("search: '/' opens search with focus", results) |
| 62 | Tour (per page, inside the 390 px viewport) | PASS | PASS | `bt: v3.0.0 …` (101 tour checks) |

## 12. Languages, RTL, offline

| # | Function | Before | After | Reason / test |
|---|---|---|---|---|
| 63 | All 7 languages (en de tr ar es ru pt) | PASS | PASS | `unit: i18n_test`, `no_en_ui_test`, `markets_i18n_test`, `guide_i18n_test`, `pro_i18n_test`; `bt: v1.5 languages`. New v3.4 strings in all 7 languages (timeframe note, chart source, full screen, operator) |
| 64 | RTL (Arabic) | PASS | PASS | `bt: v1.6.4 position panel + ar RTL`, `ar/learn/*: page is RTL`; `v340: landscape ar / portrait ar: 19 pages` |
| 65 | Offline / PWA (manifest, service worker precache, update bar) | PASS | PASS | `bt: v1.4 D PWA` (manifest, SW cache `lotwise-v3.4.0`); new files `chart-touch.js`, `trade/chart-mobile.js` are precached |
| 66 | All main pages in phone landscape | NOT TESTED | PASS | `v340: landscape: 19 pages render without overflow / page errors` |

## 13. CFD brokers in the chart – where do the prices really come from?

| # | Function | Before | After | Reason / test |
|---|---|---|---|---|
| 67 | The chart names the real price source, never the broker as the source | FAIL – the title was "IC Markets · EURUSD CFD (Kraken) · 5m", broker first | PASS – "Prices: Kraken, not from IC Markets – may differ · EURUSD CFD · 5m" (7 languages) | `v340: cfd en/ / de/: chart names the price source, not the broker` |
| 68 | The broker group in the exchange menu names the sources | FAIL – "CFD & forex brokers (profile + reference price)" | PASS – "CFD & forex brokers – prices from Kraken / Hyperliquid, not from the broker" | `v340: cfd …: broker group in the menu names the sources` |

**Research result.** None of the six brokers offers an official, public, keyless price API that a browser could call:
- IC Markets
- Pepperstone
- VT Markets
- Exness
- FP Markets
- XM

Their prices come through MetaTrader 4/5, cTrader or their own platform, all of which need an account or login. FIX / REST APIs exist only for clients.

So Lotwise keeps the broker only as a **cost profile**: spread, commission, contract size, trading hours and leverage. Prices come from:

| Symbols | Price source |
|---|---|
| Forex (EURUSD, GBPUSD, USDJPY, …) | **Kraken** spot (public REST `/0/public/OHLC`, WebSocket v2) |
| Metals, oil, indices, shares | **Hyperliquid HIP-3 market "xyz"** (public `/info` `candleSnapshot`, WebSocket `candle`) |
| Conversion rates when Kraken has no pair | Frankfurter (ECB daily) |

Where the source is shown:
- in the chart title;
- in the menu group;
- in the CFD info bar ("Reference price (Kraken), not your broker's feed …");
- on Markets today ("Reference price, not your broker's feed").

These prices can differ from the broker's own quotes. Details are in `docs/data-sources.md`.

## 14. Legal

| # | Function | Before | After | Reason / test |
|---|---|---|---|---|
| 69 | No yellow placeholder boxes; neutral operator statement | FAIL – 2 placeholder boxes (licence, operator) | PASS – "Operator: Deniz Yaman · Contact via the contact page." (de: "Betreiber: Deniz Yaman · Kontakt über die Kontaktseite.") in 7 languages | `v320: legal: no placeholder boxes left`, "operator statement", "legal de/ / ar/: operator statement translated" |
| 70 | `config/operator.json` (empty = not shown) | FAIL (did not exist) | PASS – fields `address`, `email`, `phone`, all empty, so nothing is published. A filled field appears under "Operator" after `npm run build` | `v320: legal: no further operator details while config/operator.json is empty`; checked by hand with a test email (shown, then removed) |
| 71 | LICENSE MIT, "Copyright (c) 2026 Deniz Yaman" | FAIL (no licence file) | PASS – `LICENSE`; the legal page says "MIT license – Copyright (c) 2026 Deniz Yaman" and links to the file | `v320: legal: MIT licence, Copyright (c) 2026 Deniz Yaman` |
| 72 | Legal page and footer say the same everywhere | FAIL – footers linked "GitHub" / "Report a bug" to the old repository `denizyaman752-commits/trading-companion`, the legal page to `Lotwise-app/lotwise-app.github.io`; no operator or licence statement in the footer | PASS – all footers link to `Lotwise-app/lotwise-app.github.io`, and every footer with the trust links shows "© 2026 Deniz Yaman · MIT" (→ `/legal/#operator`) | `v320: legal: footer says the same`, "footer: operator + licence on the calculator too" |

## 15. Security

| # | Function | Before | After | Reason / test |
|---|---|---|---|---|
| 73 | `npm audit`: no high / critical vulnerabilities | PASS (0 of any level) | PASS (0) | `npm audit --json` → info 0, low 0, moderate 0, high 0, critical 0 (only dev dependency: esbuild) |
| 74 | CSP `<meta>` on all pages; only needed sources; tawk.to only when configured; no inline script without a hash | PASS | PASS | `unit: csp_test.mjs`; the whole browser suite runs under the real CSP (`csp_harness.py`): "no Content-Security-Policy violations during the whole suite". The new code is in external files; the only new inline style is a `<style>` element (`style-src 'unsafe-inline'`, as before) |
| 75 | User input, link data and news titles shown only as text – proven with XSS cases | NOT TESTED (no explicit cases) | PASS | `v340` with payload `<img src=x onerror=…>`: symbol search, journal note (practice and journal page), task title / instructions / school from the link, exchange CSV import, news titles (the markup is visible as text). No `img` element and no `window.__xss` |
| 76 | No secrets in the repo | NOT TESTED | PASS | New `scripts/secret-scan.mjs` (private keys, AWS, GitHub, Slack, Google, Stripe, OpenAI / Anthropic keys, passwords in URLs, assigned secrets), part of `npm test`: 739 files, nothing found. Lotwise uses no API keys |
| 77 | SECURITY.md: how to report | PASS | PASS | `SECURITY.md` (private vulnerability reporting, fallback contact, testing rules), plus a v3.4 section on the automated checks |

## 16. Test reliability

| # | Function | Before | After | Reason / test |
|---|---|---|---|---|
| 78 | Markets today without console errors (test independent of the network) | FAIL in the sandbox (`ERR_TUNNEL_CONNECTION_FAILED` – the test asked the real Kraken API) | PASS | `bt: v2.2.0 own currency` now mocks Kraken like the other sections |
| 79 | S&D drawing exercise "too wide" and saved result | FAIL (test depended on the date of the mock data) | PASS | `v330`: the wide box stays inside the visible price range. A click outside the plot is ignored, which is correct behaviour |

## Changed during this audit (all FAIL items above)

- **Timeframes:**
  - `paper.js`: `TF_LIST`, `tfPlan`, `aggregateCandles`, `liveAggregator`, `loadKlines`, `tfFloor`.
  - `refdata.js`, `teacher-core.js`, `trade/index.html` (history, Replay, REST poll, WebSocket).
  - `teacher/teacher-app.js`, `trade/chart-tools.js`, `pro-math.js` (Monday weeks).
- **Phone charts:**
  - new `chart-touch.js` and `trade/chart-mobile.js`;
  - `markets.js`, `teacher/teacher-app.js`;
  - tap targets raised to 44 px in `lotwise-theme.css` and `chart-tools.js`.
- **CFD:** `cfd-i18n.js` (`exGroupCfd`, `chartSrc`), chart title in `trade/index.html`.
- **Legal:**
  - `scripts/trust-content.mjs`, `scripts/gen-trust-pages.mjs`, `scripts/chrome.mjs`;
  - `LICENSE`, `config/operator.json`;
  - repository links in all footers.
- **Security:** `scripts/secret-scan.mjs`, XSS cases, `SECURITY.md`.

## Test runs after the fixes

- **`npm test`:** all passed. This includes:
  - `timeframe_test.js` (242 / 0);
  - the secret scan (739 files);
  - the CSP check;
  - the second build, identical (292 files).
- **`npm audit`:** 0 vulnerabilities.
- **Full Playwright suite on this branch:** 2222 OK / 2 FAIL. Both failures were test problems, now fixed:
  - **`markets: no console errors`:** the real Kraken API was not reachable from the sandbox. This is item 78; Kraken is now mocked.
  - **`timeframes: Gate 3m built …`:** the mock delivered candles only up to the suite's start time. About 40 minutes later, the real live candle left a real data gap of one bucket, and the chart showed it correctly. The mock now delivers candles up to the current time.
- **Re-run of the changed sections** (`v2.2.0 own currency`, `v3.3.0 knowledge`, `v3.4.0 audit`): 298 OK / 0 FAIL. Then `v3.4.0 audit` alone, 3 times: 0 FAIL.
- **Total after the fixes:** 2224 OK / 0 FAIL. 0 CSP violations.

## Addendum v3.4.1 – security hardening

| # | Function | Status | Reason / test |
|---|---|---|---|
| 80 | XSS through URL parameters and the hash (28 parameters, 21 pages × en / de / ar) | PASS | `xss fuzz: 63 pages × 28 URL parameters + hash` |
| 81 | XSS through stored data and restored backups (51 keys) | PASS | `xss fuzz: … poisoned localStorage keys`, `restored poisoned backup`. Control check: the payload is visible as text on 21 pages |
| 82 | Prototype pollution through `__proto__` / `constructor` keys | PASS | `xss fuzz` checks `({}).lwPolluted` on every page |
| 83 | Files from other people (a student's result file and code for the teacher, journal / account / backup import; en + ar) | PASS | `xss fuzz: imported files …` (the student's name and notes are visible as text in the teacher review) |
| 84 | Security contact (`/.well-known/security.txt`) and dependency updates (Dependabot) | PASS | The file is copied into the deployed site (`assemble-site.mjs` copies `.well-known`) |

Also checked by reading the code, with no findings:
- **GitHub Actions:** pinned to SHAs, `contents: read`, `persist-credentials: false`, no `pull_request_target`.
- **Navigation:** no open redirect; every `location` target is relative.
- **News links:** only `http(s)` URLs, with `rel="noopener noreferrer"`.
- **Service worker:** caches same-origin GET requests only, never market data; it only accepts the message `SKIP_WAITING`.
- **tawk.to chat:** off. It loads nothing without a property ID and the visitor's consent.

## Addendum v3.4.2 – learn course fix

| # | Function | View | Before | After | Reason / test |
|---|---|---|---|---|---|
| 85 | Lesson 4.5 has its own practical exercise (FVG), Replay `ov=f` | D P | FAIL (copy of 4.4, Replay with the Structure overlay) | PASS | `v3.4.2 learn fix: … learn 4.5: own FVG exercise`, “Replay link ov=f”, “→ Replay: only the FVG overlay is on” (en + de, desktop + phone) |
| 86 | No two lessons with the same exercise text | D | FAIL (shared templates, for example stage 3 ×6) | PASS | `unit: academy_ex_test.mjs` (7 languages); `v3.4.2: no two lessons share an exercise text, 7 languages × 7 stages` |
| 87 | The overlay in the exercise link fits the topic | – | FAIL (4.5 Structure instead of FVG; 4.8 FVG instead of Structure) | PASS | `unit: academy_ex_test.mjs` (topic → overlay, text → overlay) |
| 88 | Phone menu: never two items marked as active | P | FAIL (tapped item kept its hover look, for example “Ana sayfa” + “Hesaplayıcı”) | PASS | `v3.4.2: phone menu (390 px, touch): exactly one item marked on 126 pages` |
| 89 | Desktop menu: never two items marked (More open) | D | FAIL (“More” + current item) | PASS | `v3.4.2: desktop menu: never two items marked` |

## Addendum v3.5.0 – Supply & Demand

| # | Function | View | Before | After | Reason / test |
|---|---|---|---|---|---|
| 90 | Course stage 5 “Supply & Demand”: 7 lessons, Long + Short pictures, quiz, Replay exercise with the S&D overlay, 7 languages, Arabic RTL | D P | NOT PRESENT | PASS | `v3.5.0: … learn/5` (7 languages × desktop + phone); `unit: learn_course_test.js` |
| 91 | Stage test with ≥ 3 picture questions | D P | NOT PRESENT | PASS | `v3.5.0: … stage test with ≥3 image questions` |
| 92 | Progress migration old stages 5–7 → 6–8, nothing lost, only once | D | NOT PRESENT | PASS | `v3.5.0: migration: …`; `unit: academy_ex_test.mjs` |
| 93 | S&D overlay: detection, colours, invalid hidden, same detector as the course | D P | NOT PRESENT | PASS | `unit: sd_zones_test.mjs` (RBR, DBR, RBD, DBD, tested, invalid); `v3.5.0: trade: overlay = LearnMath.findSDZones` |
| 94 | Tooltip (hover / tap) with pattern, time, edges, status, “kein Signal” | D P | NOT PRESENT | PASS | `v3.5.0: trade: tooltip …` |
| 95 | “Plan” fills entry / stop exactly, places no order, Long + Short | D P | NOT PRESENT | PASS | `v3.5.0: trade: Plan fills LONG …`, `supply zone plans a SHORT`, `Plan places no order` |
| 96 | Lexicon (8 terms), knowledge ↔ stage 5 links, teacher template | D | NOT PRESENT | PASS | `v3.5.0: lexicon …`, `knowledge … links to Learn stage 5`, `teacher: template …` |

## Addendum v3.6.0 – Drawing tools

| # | Function | View | Before | After | Reason / test |
|---|---|---|---|---|---|
| 97 | Lines (trend, ray, extended, vertical, horizontal, horizontal ray, channel, arrow), shapes (rectangle, ellipse, brush), Fibonacci retracement + extension with switchable levels, measure | D P | PARTLY (trend, horizontal, rectangle, Fib) | PASS | `v3.6.0: <tool>: drawn / moved / restyled / deleted / undone` for all 19 tools, desktop + phone |
| 98 | Position Long / Short = calculator (risk, quantity, fees, slippage, CRV net), exact decimals | D P | NOT PRESENT | PASS | `unit: draw_core_test.mjs` (Long + Short = positionSize / riskReward); `v3.6.0: position LONG/SHORT = Paper.sizeByRisk` |
| 99 | “Als Übungsorder übernehmen” fills the form, places nothing | D P | NOT PRESENT | PASS | `v3.6.0: take order fills … / no order placed` |
| 100 | Undo / redo (Ctrl/⌘+Z, Shift+Z, Y), copy / paste / duplicate, lock, hide, layers | D | NOT PRESENT | PASS | `v3.6.0: undo / redo …`, `unit: History` |
| 101 | Magnet weak / strong snaps to OHLC | D P | PARTLY (on/off) | PASS | `unit: snap`, `v3.6.0: magnet …` |
| 102 | Style per drawing, “show on all timeframes”, object list | D P | NOT PRESENT | PASS | `v3.6.0: style …`, `all timeframes …`, `object list …` |
| 103 | Phone: magnifier, handles ≥ 44 px, long-press menu, no page scroll, full-screen hint | P | NOT PRESENT | PASS | `v3.6.0 phone: …` (CDP touch events) |
| 104 | Storage per market, JSON export / import, migration of old `lw_draw_*` without loss | D | per timeframe, no export | PASS | `unit: migrateOld / load / importJson (hostile input)`; `v3.6.0: migration …`, `export / import …` |
| 105 | Teacher attaches drawings to a task, student sees them locked | D | NOT PRESENT | PASS | `unit: teacher packDrawings / unpackDrawings`; `v3.6.0: teacher → student drawings` |
| 106 | 7 languages, Arabic RTL | D | – | PASS | `v3.6.0: <lang>: toolbar translated` |
## Addendum v3.7.0 – Chart reading

| # | Function | View | Before | After | Reason / test |
|---|---|---|---|---|---|
| 107 | Max 1 / 2 / all zones per type above and below the price (Few / Normal / All) | D P | up to 5 FVG + 3+3 OB + 3+3 S&D, newest, not nearest | PASS | `unit: chart_read_test.mjs` (density caps); `v3.7 desktop: Normal → max 2 …`, `Wenig → max 1 …` |
| 108 | Overlapping zones merged, filled / invalid hidden, “show history” | D | NOT PRESENT | PASS | `unit: merge, hiding filled FVG / invalid OB`; `v3.7 desktop: 'Historie zeigen' …` |
| 109 | Fixed colours + legend, labels “FVG ↑” / “OB ↓”, no label overlap, ≥ 11 px (12 px phone) | D P | labels 10 px, could cover the price legend, no legend | PASS | `unit: layoutLabels`; `v3.7 desktop/phone: … labels, no overlap …` (bounding boxes) |
| 110 | Only the last 2 BOS/CHoCH on a small chart; confirmed swings only; line swing → break candle | D P | last 8 | PASS | `v3.7 phone: only the last 2 BOS/CHoCH` |
| 111 | “Why?” panel per type with candle values, highlight, lesson link | D P | S&D tooltip only | PASS | `unit: panel numbers = candle values` (Long + Short); `v3.7 desktop: click on FVG/OB/SD/BOS/CHoCH opens the right reason`, `phone: tap …` |
| 112 | “Chart lesen”: structure, last break, nearest zones, long AND short reading, no signal; scenario fills form only | D P | NOT PRESENT | PASS | `v3.7 read: …` |
| 113 | Explain mode step by step, Live + Replay, large buttons on the phone | D P | NOT PRESENT | PASS | `v3.7 steps: …`, `v3.7 replay: …`, `v3.7 phone: Weiter / Zurück ≥ 48 px` |
| 114 | Same detector library as the course | – | – | PASS | `unit: chart-read uses the learn-math.js detectors (same object)` |

Before / after, same BTC-like test candles (the sandbox has no exchange access), all four overlays on, zones drawn / BOS-CHoCH lines:

| Timeframe | Desktop before | Desktop after (Normal) | Phone before | Phone after (Normal) |
|---|---|---|---|---|
| 15m | 15 zones / 8 lines | 11 / 4 | 15 / 8 | 11 / 2 |
| 1h | 13 / 8 | 11 / 4 | 13 / 8 | 11 / 2 |
| 4h | 16 / 8 | 12 / 4 | 16 / 8 | 12 / 2 |

With “Few” at most 6 zones are drawn. Before, labels could overlap each other and the price legend; after, the bounding-box test finds 0 overlaps.


## Addendum v3.8.0 – Measurable growth + sharing

| # | Function | View | Before | After | Reason / test |
|---|---|---|---|---|---|
| 115 | Cookieless statistics (GoatCounter): page view, source, screen class; no cookies, no ID, no query string | D P | NOT PRESENT | PASS | `unit: stats_test.mjs`; `v3.8 stats: no cookies on 9 pages`, `pageview = path + source + screen class`, `no query string … no personal data` |
| 116 | 6 anonymous events (calc, paper-open, replay-start, lesson-done, teacher-task, card-shared) | D | NOT PRESENT | PASS | `unit: once per page view`; `v3.8 stats: 'calculation done' counted once`, `card: anonymous 'card shared' event` |
| 117 | Returning visitors new / 7 / 30 days from a local date only | D | NOT PRESENT | PASS | `unit: return categories`; `v3.8 stats: visit-30d`, `only a date is kept` |
| 118 | Opt-out on “My data”, DNT/GPC, staging, no code → nothing sent | D | NOT PRESENT | PASS | `v3.8 stats opt-out: …` (3 pages), `GPC → nothing sent`, `without a code nothing is sent` |
| 119 | Privacy page + meta descriptions, 7 languages | D | no statistics (none existed) | PASS | `v3.8 privacy: statistics section in 7 languages` |
| 120 | CSP: GoatCounter host only when a code is configured; 0 violations | D P | – | PASS | `v3.8 stats: CSP unchanged while no code is set`; suite: `CSP violations: 0` |
| 121 | Trade card in journal, paper, replay, calculator; values = trade (LONG and SHORT) | D P | NOT PRESENT | PASS | `unit: trade_card_test.mjs`; `v3.8 card journal LONG/SHORT`, `paper LONG/SHORT`, `replay SHORT`, `calculator LONG/SHORT` |
| 122 | PNG 9:16 + 1:1, hide prices, money only on request, no personal data, share/download | D P | NOT PRESENT | PASS | `v3.8 card: 1:1 …`, `'Preise ausblenden' …`, `money only when …`, `no note, no account size`, `PNG download`, `phone: dialog fits 390 px` |
| 123 | /teacher/ “Free for your students” + example task, 7 languages; S&D template translated | D | template English in ar/es/ru/pt | PASS | `v3.8 teacher: … 7 languages`, `example task fills the form`, `teacher es: S&D template now translated` |
| 124 | 4 SEO landing pages × 7 languages, JSON-LD, hreflang, sitemap, example = engine | D P | NOT PRESENT | PASS | `unit: landing_test.mjs` (1501 checks); `v3.8 landing: 28 pages with their own title`, `JSON-LD`, `example = calculator engine`, `phone: no overflow` |
| 125 | Domain move = one setting (origin → canonical, hreflang, sitemap, cards, CNAME) | – | hard-coded in 4 generators | PASS | manual build with `origin = https://lotwise.app` (docs/domain.md) |
| 126 | /staging/ test copy: noindex, bar, paths inside /staging/, stats off, robots | D | NOT PRESENT | PASS | `v3.8 staging: …` |
| 127 | Test data must not age (reference mock), CI-robust long press | – | 4 FAIL from 2026-12-13 on, CI flake | PASS | `v3.2.0 markets …` 0 FAIL; `v3.6.0 phone: long press …` |
## Addendum v3.7.0 – SMC upgrade

One library (`src/smc.js` on top of `src/learn-math.js`) for course pictures, chart overlay, “Why?”, “Read the chart”, Replay, lessons, lexicon and `/learn/smc/`. Views: D = desktop 1440 px, P = phone 390 × 844 with touch.

| Concept | Lesson | Lexicon | Chart (D P) | Why? (D P) | Tests |
|---|---|---|---|---|---|
| Swing high / low (2/2, settable 2–5) | PASS (1.x, 4.1) | PASS | PASS | PASS (“confirmed at candle i + n”) | PASS `unit: smc_test A, E, H`; `v3.7.0 SMC: steps` |
| BOS (on the close) | PASS 4.2 | PASS | PASS | PASS | PASS `unit: smc_test A, G`; `v3.7.0 SMC: tap bos` |
| CHoCH | PASS 4.3 | PASS | PASS | PASS | PASS `unit: smc_test B, G`; `v3.7.0 SMC: tap choch` |
| Displacement (body ≥ 1.5 × ATR 14, wick ≤ 35 %) | PASS 4.5 | PASS | PASS (OB only with displacement) | PASS (n × ATR row) | PASS `unit: smc_test B` |
| FVG (open / partial % / filled at) | PASS 4.5–4.6 | PASS | PASS (partial drawn paler, box ends at fill) | PASS | PASS `unit: smc_test F`, `chart_read_test`; `v3.7.0 SMC: tap fvg` |
| Order block (fresh / mitigated / invalid) | PASS 4.7 | PASS (+ Mitigation) | PASS | PASS | PASS `unit: smc_test B, B2`; `v3.7.0 SMC: tap ob` |
| Breaker | PASS 4.7b (new) | PASS (new) | PASS (“BRK ↑/↓”) | PASS | PASS `unit: smc_test B, L`; `v3.7.0 SMC: tap brk` |
| Liquidity sweep | PASS 4.4 (opens the liquidity layer) | PASS | PASS (“SWP”) | PASS | PASS `unit: smc_test A, D`; `v3.7.0 SMC: tap swp` |
| EQH / EQL (0.1 % or 0.1 × ATR) | PASS 4.4 | PASS (tolerance named) | PASS (“EQH/EQL”) | PASS | PASS `unit: smc_test D` (tolerance edge cases) |
| Inducement | PASS 4.5 | PASS | PASS (“IDM”) | PASS | PASS `unit: smc_test C`; `v3.7.0 SMC: tap idm` |
| Premium / discount, 50 %, OTE 0.62–0.79 | PASS 4.8 (opens the P/D layer) | PASS | PASS | PASS | PASS `unit: smc_test B, K`; `v3.7.0 SMC: pd` |
| Retest | PASS 4.7b | PASS | PASS (in the Why? rows) | PASS | PASS `unit: smc_test B` |
| No look-ahead, Live = Replay | PASS (method page) | – | PASS | PASS (“confirmed at candle …”) | PASS `unit: smc_test I, I2` (BTC/ETH/XAU-like data, 5m/15m/1h/4h); `v3.7.0 SMC: Live = Replay` |

Other items of the order:

| Item | Result | Test |
|---|---|---|
| Methodology page `/learn/smc/` + `docs/smc_methodik.md`, 7 languages | PASS | `unit: smc_method_test.mjs` (page = markdown = engine defaults) |
| One library everywhere | PASS | `unit: smc_test L` (course figure = engine = overlay, script order on every page) |
| Overlay default: only structure + FVG + OB; switches saved | PASS | `bt: v1.8.1 learn`, `v3.7.0 SMC: first visit` |
| Density, merge, history, legend, no label overlap, max 2 BOS/CHoCH on small charts | PASS | `v3.7.0 chart reading`, `v3.7.0 SMC: labels do not overlap` |
| Panel numbers = candle values | PASS | `unit: chart_read_test`; `v3.7.0 SMC: times = candle times` |
| “Read the chart”: Long AND Short reading, P/D, open liquidity, no signal | PASS | `v3.7.0 SMC: read box`, forbidden-words check |
| Explain mode in Live, Replay and on the phone | PASS | `v3.7.0 SMC: steps (phone)` |
| Performance: 1,000 candles < 100 ms | PASS (about 7 ms in Node, about 8 ms in the browser) | `unit: smc_test J`; `v3.7.0 SMC: perf` |
| Existing user data: progress, overlay choice, drawings | PASS (chapter IDs unchanged, new lesson as 4.7b, saved choices kept) | `unit: learn_course_test`, `guide_core_test`; `bt: v3.6.0` |
| Golden tests with **real** historical candles | **NOT TESTED** | The sandbox cannot reach any exchange, and fetching fixtures with a GitHub Actions job needs the owner's approval. All chart tests use generated BTC/ETH/XAU-like candles. |

Before / after screenshots (`/de/trade/`, structure + FVG + OB on; the same generated candles; “before” = main at v3.6.0): BTC 1h, ETH 15m, XAU 4h, desktop and phone.

## Addendum v3.7.0 – Practice: order types, journal exits, backup, brokers

| Check | Result | Evidence |
|---|---|---|
| Stop entry Long and Short (pending → fill, gap, cash refused) | PASS | `tests/paper_orders_test.js` (hand-computed), Playwright `v3.7.0 orders` desktop + phone |
| Trailing stop % and price, only toward the price, no look-ahead, not on the fill candle | PASS | `paper_orders_test.js`, Playwright desktop + phone |
| OCO (SL + TP, one exit cancels the other) | PASS | `paper_engine_test.js`, `paper_orders_test.js`; note in the position card |
| Partial close 25/50/75 % and free %, several exits, weighted average exit | PASS | `paper_orders_test.js` Long + Short, Playwright (3 exits → Ø in the journal) |
| Exact decimals, fees, slippage, funding | PASS | `paper_engine_test.js` 112, `cfd_paper_test.js` 57, `paper_orders_test.js` 72 |
| Journal: several exits, CSV export column `exits`, CSV import, JSON backup unchanged | PASS | `journal_test.js` 111, Playwright CSV round trip |
| Backup reminder after more than 7 days, can be switched off | PASS | `guide_core_test.js`, browser test (8 days) |
| /brokers/: no advertising or affiliate links (33 outbound links checked) | PASS | `tests/no_affiliate_test.mjs` 46 |
| New labels in 7 languages, Arabic RTL | PASS | `tests/orders_i18n_test.mjs` 197, Playwright i18n |
| Golden tests with real candles | NOT TESTED | Exchange hosts are blocked in the sandbox; the GitHub Actions job to fetch public Binance files was not approved in this session. Generated BTC/ETH/XAU-like data is used instead. |

### Lighthouse v3.7.0 vs main v3.6.1 (performance not worse)

Lighthouse 12 (mobile preset, simulated throttling), both trees served locally **with gzip** like GitHub Pages; exchange hosts are blocked in the sandbox for both. Median of the runs (Performance / Accessibility / Best practices / SEO):

| Page | main v3.6.1 | v3.7.0 | Runs |
|---|---|---|---|
| `/` | 99 / 100 / 96 / 100, LCP 1.2 s | 99 / 100 / 96 / 100, LCP 1.2 s | 3 |
| `/de/trade/` | 76, LCP 1.50 s, CLS 0.72 | **78**, LCP 1.38 s, CLS 0.31–0.51 | 7 |
| `/de/learn/`, `/de/calculator/` | 75 / 75 | 75 / 75 (same LCP, TBT, CLS) | 1 (no gzip) |
| `/de/journal/` | 65 | 81 | 1 (no gzip) |
| `/de/learn/4/` | 72.5 | 73.5 (CLS equal 1.116) | 4 (no gzip) |

Without gzip the practice page carries +237 KB of uncompressed script (SMC engine, order texts); with gzip `smc.js` is 5.9 KB on the wire. Accessibility, best practices and SEO are unchanged everywhere.

## Addendum v3.9.0 – Order flow, volume, options, macro, strategy tester

Views: D = desktop 1366 px, P = phone 390×844 with touch. Live exchange hosts are blocked in the sandbox; streams and
Deribit are faked in Playwright with the real message formats. Method: `docs/orderflow_methodik.md`.

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 128 | All order-flow switches off by default, no extra stream opened | D P | NOT PRESENT | PASS | `v3.9 … default off`, `no aggTrade/depth socket` |
| 129 | Volume profile inside the visible range, Σ bins = visible volume, POC / VA (unit, hand-computed) | D P | NOT PRESENT | PASS | `unit: orderflow_test.mjs` (52); `v3.9 VP …` |
| 130 | VWAP session reset 00:00 UTC, bands, no look-ahead (prefix test) | – | NOT PRESENT | PASS | `unit: vwap …`, `prefix unchanged` |
| 131 | Footprint buys 9 / sells 3 / delta 6 from a fake `aggTrade`; CVD pane with source | D P | NOT PRESENT | PASS | `v3.9 footprint …`, `CVD pane source` |
| 132 | Order book imbalance −1/7 with source + time; switching the book keeps the footprint data | D P | NOT PRESENT | PASS | `v3.9 book …` |
| 133 | Phone: at most 2 sub-panes; no horizontal overflow | P | – | PASS | `v3.9 phone: max 2 panes`, `no overflow` |
| 134 | Replay: “live only”, streams closed; OKX: “Binance only” | D | – | PASS | `v3.9 replay …`, `OKX note` |
| 135 | Strategy tester Long + Short, costs, stop-first, gap exit, < 100 ms, disclaimer, no signal words | D P | NOT PRESENT | PASS | `unit: backtest …`; `v3.9 tester …` |
| 136 | /pro/ options: PCR 0.50, max pain per expiry, ATM IV, ETH switch, source + time | D P | NOT PRESENT | PASS | `v3.9 pro desktop/phone: …` |
| 137 | /pro/ Deribit blocked → “Daten gerade nicht verfügbar”; macro without data → honest + job note | P | – | PASS | `v3.9 pro: Deribit blocked …`, `macro without data …` |
| 138 | Macro: value, date, previous, source link, YoY label; fixed order | D P | NOT PRESENT | PASS | `v3.9 pro …: macro …` |
| 139 | Macro job: parsers (FRED/ECB real formats), YoY, strict schema, no key in any URL, fail closed | – | NOT PRESENT | PASS | `unit: macro_test.mjs` (20) |
| 140 | Course stage 9: 4 lessons, Long + Short figure each, stage test 8 questions (5 with figures), 7 languages | D P | NOT PRESENT | PASS | `unit: learn_course_test.js`; `v3.9 learn/9 …` |
| 141 | 7 languages incl. ar RTL for menu, panes, tester, /pro/ cards | D | – | PASS | `v3.9 … 7 languages`, `v3.9 pro ar: RTL` |
| 142 | 0 CSP violations, 0 page errors (Deribit added to `connect-src`) | D P | – | PASS | suite: `CSP violations: 0` |
| 143 | Real Deribit / Binance / FRED responses | – | – | **NOT TESTED** | Hosts are blocked in the sandbox; formats follow the public docs. Checked after going live with the live smoke test (the page must show data or the honest “unavailable” line). |
| 144 | First run of the macro job on GitHub | – | – | **NOT TESTED** | Runs only on `main` (schedule / manual start); until then the card says “Daten gerade nicht verfügbar”. |

## Addendum v4.0.0 – Chart & candle patterns, day-trading tools, current real examples

Views: D = desktop 1366 px, P = phone 390×844 with touch. Method: `docs/muster_methodik.md`. Full Playwright suite on
this branch: **3407 OK / 0 FAIL, 0 CSP violations**. `npm test`: all passed (incl. `examples_test.mjs` 1110 checks).

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 145 | Pattern layer off by default; at most 2 chart patterns; candidate → confirmed → target / stop / fakeout | D P | NOT PRESENT | PASS | `bt: v4.0.0 patterns`; `unit: chart_patterns_test.mjs` |
| 146 | No look-ahead: overlay at the Replay candle = detector on data up to that candle | D | NOT PRESENT | PASS | `v4.0 replay: … (no look-ahead)` |
| 147 | "Why?" card: rule card, Long AND Short plan, "Plan in the calculator" fills entry / stop / target / side | D P | NOT PRESENT | PASS | `v4.0 why card …`, `calculator …` |
| 148 | Candle patterns: symbols, context, filter; rule texts in 7 languages | D P | NOT PRESENT | PASS | `unit: candle_patterns_test.mjs`, `pattern_i18n_test.mjs` |
| 149 | Day tools: day lines, sessions (DST), ORB, liquidity window, news line from BLS or honest "unavailable" | D P | NOT PRESENT | PASS | `unit: daytrade_test.mjs`, `macro_test.mjs` (34) |
| 150 | Course stage 10 (6 lessons), pattern library cards, quiz without empty answers, Replay hand-over | D P | NOT PRESENT | PASS | `unit: learn_course_test.js`, `pattern_lib_ui_test.mjs`; `v4.0 learn 10 …` |
| 151 | Cheat sheet (print, PNG), "Recognise patterns", "50 patterns", 4-step plan, 7 languages + RTL | D P | NOT PRESENT | PASS | `unit: pattern_practice_test.mjs` (507); `v4.0 cheat sheet …` |
| 152 | Teacher templates (chart / candle) in 7 languages; chapters 9.x / 10.x | D | NOT PRESENT | PASS | `unit: teacher_core_test`; `teacher: chart pattern template …` |
| 153 | Current examples: scanner on fixtures finds the expected examples, rejects bad ones with a reason, report.md | – | NOT PRESENT | PASS | `unit: examples_test.mjs` |
| 154 | Current examples: drawn values = detector values on the stored candles; gate rejects tampered plan / result / candles / pause | – | NOT PRESENT | PASS | `validate-examples.mjs`; `examples_test.mjs` |
| 155 | Current examples: no look-ahead (confirmed on the series cut after the confirmation); no cherry-picking (target AND stop published) | – | NOT PRESENT | PASS | `examples_test.mjs` |
| 156 | Lessons 4.x / 5.x / 9.x / stage 10 cards show "Aktuelles Beispiel dieser Woche", caption, result; figure fits the phone; 7 languages + RTL | D P | NOT PRESENT | PASS | `bt: v4.0.0 examples` |
| 157 | "Im Replay öffnen" pauses on the candle before the confirmation – no later candle on the chart | D | NOT PRESENT | PASS | `replay pause: chart ends at the pause candle …` |
| 158 | No clean example → standard picture + "kein klares Beispiel"; source down / job not run yet → "Daten gerade nicht verfügbar", no console error | D P | NOT PRESENT | PASS | `bt: v4.0.0 examples`; `teacher: no console errors` |
| 159 | "Muster der Woche" tile (home, learn) and teacher "Als Aufgabe verschicken" | D P | NOT PRESENT | PASS | `bt: v4.0.0 examples` |
| 160 | 12-week archive, then files deleted | – | NOT PRESENT | PASS | `examples_test.mjs` |
| 161 | Lighthouse not worse than v3.9 (`/` 99/100/96/100, de/trade 80–84, de/journal 85–86, de/learn 75; new de/learn/10 93) | D | – | PASS | local Lighthouse, same runner, 2 runs each |
| 162 | First run of the weekly examples job against Binance / Hyperliquid | – | – | **NOT TESTED** | Hosts are blocked in the sandbox; started by hand after the merge, result in `data/examples/report.md`. |
| 163 | BLS calendar against the real bls.gov | – | – | **NOT TESTED** | Host blocked in the sandbox; parser tested on the real iCalendar format; on failure the page says "unavailable". |

## Addendum v4.1.0 – All tradable pairs + coin infos (CoinGecko)

Views: D = desktop 1366 px, P = phone 390×844 with touch. Full Playwright suite on this branch: **3511 OK**, 0 CSP
violations; the 3 failures of the first run were fixed and their sections re-run green (data files no longer go through
the service worker; live refresh of blocked exchange parts only when the search is used; macro test no longer depends on
the committed file being empty). `npm test`: all passed (symbols 210, coins 57, symbols UI 600 checks).

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 164 | Daily job loads all USDT/USDC spot + perp pairs of 8 exchanges without keys; per part fail-closed (previous rows kept, marked stale) | – | NOT PRESENT | PASS | `unit: symbols_test.mjs`; run 50470975109: 14,359 pairs |
| 165 | Per pair: tick, step / min qty, contract size, max leverage (where public), 24h volume, spread, listing date | – | NOT PRESENT | PASS | `symbols_test.mjs` (real formats of all 8 exchanges) |
| 166 | Position size rounded to the real step and contract size, Long AND Short, 8 pairs on 6 exchanges; risk never above plan | – | placeholder steps for Bybit / MEXC / BingX, Gate step wrong | PASS | `symbols_test.mjs`, `symbols_ui_test.mjs`; `v4.1.0 pairs: trade SHIB MEXC step 1000` |
| 167 | Search over all pairs < 50 ms (20,000 rows), favourites, recently used, filters exchange / type / category / min. volume (default ≥ 1 Mio. USD) | D P | NOT PRESENT | PASS | `symbols_test.mjs`; `bt: v4.1.0 pairs` |
| 168 | Warnings "Hohes Risiko: geringe Liquidität / neu gelistet" for low volume, wide spread, listed < 30 days | D P | NOT PRESENT | PASS | `symbols_test.mjs`, `bt: v4.1.0 pairs` |
| 169 | Practice (Live + Replay), calculator, journal, Pro, markets, learn use the list; deep links | D P | 10 markets | PASS | `bt: v4.1.0 pairs` |
| 170 | CoinGecko mapping per exchange; same ticker / other coin (TRUMP on Gate vs MEXC) kept apart; unclear → no info | – | NOT PRESENT | PASS | `unit: coins_test.mjs` |
| 171 | Coin info in chart head + coin page with "Daten von CoinGecko" + link + date; without key / file → hidden, rest works | D P | NOT PRESENT | PASS | `coins_test.mjs`, `bt: v4.1.0 pairs (no coins)` |
| 172 | Outage of one exchange or CoinGecko → honest "Daten gerade nicht verfügbar", rest works | D P | NOT PRESENT | PASS | `symbols_test.mjs`, `bt: exchange outage` |
| 173 | 7 languages + RTL, no signal / rating words | D P | – | PASS | `symbols_ui_test.mjs` (i18n parity, signal words); `bt: ar RTL` |
| 174 | Key only as GitHub secret, never logged / in the browser | – | – | PASS | `coins_test.mjs` (key never in output); `docs/coingecko_setup.md` |
| 175 | Lighthouse not worse than v4.0 (`/` 99/100/96/100; de/trade 79–84 vs 80–84; de/markets 87; de/calculator 88; de/learn 75) | D | – | PASS | local Lighthouse, same runner, 3 runs on de/trade (CLS varies with timing in both versions) |
| 176 | Binance perps and Bybit from GitHub runners | – | – | **NOT TESTED** | Runners get HTTP 451 / 403 (geo-block); these parts are loaded live in the browser when the search is used. |
| 177 | CoinGecko job against the real API | – | – | **NOT TESTED** | Host blocked in the sandbox; started by hand after the merge with the secret `COINGECKO_API_KEY`. |

## Addendum v4.2.0 – Fixes from the live review of v4.0.0 + stage 9 / 10 lessons

Views: D = desktop 1366 px, P = phone 390×844 with touch. `npm test`: all passed (chart reading 225, stage count 15,
examples 1115, learn course 23,295, pattern library 225 + UI 1043 checks). Playwright: new section `v4.2.0 fixes`
(desktop + phone) green; full suite see row 191. Lighthouse: local, same runner, main (v4.0.0) vs this branch, several
runs where the values vary.

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 178 | "Chart lesen": structure text computed from the listed swings (LH+LL down, HH+HL up, else mixed / sideways) | D P | FAIL (BTC 5m: "abwärts" with HL → HL) | PASS | `chart_read_test.mjs` (4 combinations + reported case + real BTC 1h); `bt: v4.2.0 fixes – chart reading` |
| 179 | Swing labels on the chart = swings in the list (same last 3 confirmed per side) | D P | FAIL (LL on the chart missing in the list) | PASS | `chart_read_test.mjs` consistency test; `bt: swing labels on the chart = swings in the list` |
| 180 | Finished chart patterns (target / stop / invalid / older than 60 candles): no lines to the right edge; "History" switch draws them faintly, cut at their end | D P | FAIL (lines ran to the edge) | PASS | `bt: v4.2.0 fixes – patterns` (`xe ≤ end of pattern`) |
| 181 | Pattern labels next to the pattern, never on the chart header or on each other, inside the price area | D P | FAIL (label at the chart edge / on the header) | PASS | `bt: pattern labels not on the chart header …` |
| 182 | FVG / OB / S&D zones, day lines, ORB, patterns never paint into the volume pane | D P | FAIL (zones over the volume bars) | PASS | `bt: zones / labels never paint into the volume pane` (pixels of the volume strip identical with all layers on / off) |
| 183 | Learn start page "1 → 10" in 7 languages; stage count test | D P | FAIL ("1 → 9", ar "1 إلى 7") | PASS | `stage_count_test.mjs`; `bt: learn start page says 1 → 10` |
| 184 | "Muster der Woche": only an example from the last 7 days, else "Diese Woche kein klares Beispiel" + date of the last scan | D P | FAIL (29.11. shown on 19.12.) | PASS | `examples_test.mjs`, `bt: v4.0.0 examples` (stale index → honest text) |
| 185 | Weekly examples job runs | – | PASS (runs 49414500895, 49198745441 green) | PASS | started by hand after the merge, see report |
| 186 | Stage 9: 12 lessons (delta & CVD, imbalance, absorption, order book / spoofing suspicion, liquidations, options basics, macro dates, honest backtesting added) with Long AND Short reading, picture, quiz | D P | 4 lessons | PASS | `learn_course_test.js`; `bt: stage 9 shows 12 lessons` |
| 187 | Stage 10: 28 lessons – one per chart pattern and per important candle pattern (rule card, Long AND Short picture from real candles, quiz, Replay exercise) | D P | 6 lessons | PASS | `learn_course_test.js`, `pattern_lib_test`; `bt: stage 10 shows 28 lessons` |
| 188 | Every learn chapter has an "Apply now" target | – | – | PASS | `guide_core_test.js` |
| 189 | Lighthouse not worse than v4.0.0 – learn stage pages: title + lead in the HTML, lessons below the screen rendered lazily, footer no longer jumps, 24 px answer buttons; built JS keeps UTF-8 (course data 2.5 → 1.6 MB) | D | de/learn/1 75 · de/learn/9 75–94 · de/learn/10 93 · de/learn 73–75 | PASS | this branch: de/learn/1 95–99 · de/learn/9 83–96 · de/learn/10 93–95 · de/learn 79–80 · `/` 99 · de/trade 79–80 · de/calculator 93 · de/markets 90; accessibility 100 on the stage pages |
| 190 | 7 languages, RTL, no signal / rating words in the new lessons | D P | – | PASS | `learn_course_test.js` (translation + signal-word checks); `bt: ar stage 10 is RTL` |
| 191 | Full Playwright suite | D P | – | PASS | 3559 checks OK; the 9 first-run failures fixed or re-run green (learn 4.5 test reads `textContent` because lessons below the fold render lazily; icmarkets live tick was a timing flake, 547 OK on re-run); 0 CSP violations, 0 page errors |

## Addendum v4.3.0 – Clean chart (all switches on) + fixes from the v4.2.0 review

Views: D = desktop 1366 px, P = phone 390×844 with touch. `npm test`: all passed (new: `chart_clean_test.js` 33,
`orderflow_feeds_test.mjs` 37, `symbols_test` 233, `macro_test` 46). Playwright: new sections `v4.3.0 clean chart`
and `v4.3.0 console`; full suite see row 205. Lighthouse: local, main (v4.2.0) vs this branch, 2 runs each.

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 192 | All switches on (SMC, S&D, structure, liquidity, P/D, patterns, candles, day lines, sessions, ORB, news, VWAP, profile): labels ≤ budget (Few / Normal / All = 6 / 12 / 20; phone ⅔), no two label boxes overlap, no label on a candle body, all inside the price area | D P | FAIL (≈ 40–70 labels, overlaps, labels on candles – screenshots `v43before`) | PASS | `bt: v4.3.0 clean chart` – BTC/ETH/SOL 1h + 4h fixtures + live 5m, desktop + phone |
| 193 | Zones ≤ budget (3 / 6 / 10), overlapping zones merged with a combined label ("OB + FVG ↓"), only nearest above / below the price; never over the volume pane or the profile column | D P | FAIL (up to 20 zones, zones over the volume bars) | PASS | `chart_clean_test.js` (merge, pick, budget); `bt: zones … not over volume / column` |
| 194 | Hidden marks reachable: hover (D) / tap (P) shows the hidden labels near the pointer; note "N weitere Markierungen ausgeblendet" | D P | – | PASS | `bt: hidden note + tap reveal` |
| 195 | Structure labels on → no swing triangles; candle patterns one symbol, newest 5, at zones by default | D P | FAIL (triangles + labels, many candle labels) | PASS | `bt: candle marks ≤ 5`, legend test |
| 196 | P/D = thin 50 % line + label, OTE = narrow strip at the right edge | D P | FAIL (large areas) | PASS | screenshots `e430/v430_*`, legend "50-%-Linie" |
| 197 | Volume profile in its own right column (chart narrower), sessions as band at the time axis, day lines dashed with label at the right edge | D P | FAIL (profile over candles, session areas) | PASS | `bt: VP column`, `bt: sessions band (BTC 1h)` |
| 198 | One colour per category, legend only active elements, symbol = chart symbol | D P | partly | PASS | `bt: legend lists the active layers / only active` |
| 199 | Templates (Anfänger, SMC, S&D, Muster, Daytrading, Order Flow, Alles) set the switches, stored locally, survive reload, "Eigene Auswahl" after a change; disabled switches skipped | D P | – | PASS | `bt: template …` (desktop + phone) |
| 200 | "Alle Paare" 24h volume in USD quote volume, plausible against BTC/ETH per exchange + market; implausible values hidden + "Volumen unplausibel"; tokenized stocks own category, not on top of "Alle" | – | FAIL (RANT/USDT 78.9 bn $, 3,095 Bitget stock pairs above BTC) | PASS | `symbols_test` §10 (synthetic + real `data/symbols.json`: no shown volume above 2× BTC/ETH, top 10 of "Alle" = crypto); OKX BTC perp 6.4 bn $ verified correct |
| 201 | Footprint / delta / CVD / order book for OKX (public WebSocket trades + books, contracts × contract size); also Bybit, Bitget, Gate, Hyperliquid; MEXC / BingX honest note | D | FAIL ("nur Binance") | PASS | `orderflow_feeds_test.mjs` (parsers of all 6, contract conversion, incremental books, CSP); `bt: v3.9.0 order flow – OKX` (delta = 200 contracts × 0.01), MEXC note |
| 202 | Macro: job retries + keyless alternatives (Treasury, NY Fed, Cboe, BLS API v1); without a current release calendar the news switch is disabled with "Makro-Daten gerade nicht verfügbar" | D | FAIL (7 of 8 series HTTP 403, news switch silently empty) | PASS | `macro_test` (46); `bt: news (none / old / fresh calendar)`; job run 50539248841 on the branch: 9 of 9 series (before 2; fedfunds via NY Fed, CPI via BLS API), release calendar still HTTP 403 → switch disabled honestly |
| 203 | 0 console errors / page errors / failed own requests on all main pages × 7 languages × desktop + phone (294 page loads) | D P | 1 (VM chain: `window` in a new script) | PASS | `bt: v4.3.0 console`; live: only `/tools/` (no page, not linked) 404 |
| 204 | v4.0.0 points re-checked: structure text = swings, finished pattern lines end, "Stufen 1 → 10", pattern of the week current (scan 19.12.2026), stages 9 + 10 | D P | PASS (v4.2.0) | PASS | `bt: v4.2.0 fixes`, `stage_count_test`, `examples_test` |
| 205 | Full Playwright suite | D P | – | PASS | 3,740 checks OK; 4 first-run failures fixed and re-run green (2 version checks ran before the rebuild after the version bump; the v4.0 news test now expects the disabled switch with "Makro-Daten gerade nicht verfügbar" instead of the old silent note); 0 CSP violations, 0 page errors |
| 206 | Lighthouse not worse than v4.2.0 (local, 2 runs each, perf/a11y/bp/seo) | D | `/` 99 · de/trade 77–79 · de/learn 87–93 · de/calculator 88 | PASS | this branch: `/` 99 · de/trade 77–79 · de/learn 90–92 · de/calculator 88–96; accessibility 100, SEO 100 everywhere |

## Addendum v4.3.1 – Launch check (feature freeze)

Views: D = desktop 1366 px, P = phones iPhone SE 375×667 / iPhone 15 393×852 / Android 360×640 with touch (390×844 where
noted). `npm test`: all passed (new `launch_test.mjs` 18). Playwright: new sections `v5.0.0 launch`, `v5.0.0 clean 5m`,
`v5.0.0 user data`, `v5.0.0 click all`. Report with ✅/❌ per point: `docs/LAUNCH_CHECK.md`.

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 207 | Controls ≥ 44 × 44 px on 18 pages × 3 phones (8×8 matrix cells ≥ 24 px) | P | journal 17, trust pages 6, markets 1 too small | 0 | `bt: v5.0.0 launch` |
| 208 | No horizontal overflow, no overlapping controls, one-finger pan + double tap | P | PASS | PASS | `bt: v5.0.0 launch` |
| 209 | Lighthouse phone (perf/a11y/bp/seo) | D | `/` 99 · trade 77–79 · learn 81–93 · calc 88–96 | `/` 98 · trade 100 · learn 98 · calc 100; a11y/seo 100, bp 96 (sandbox blocks exchange hosts) | local Lighthouse |
| 210 | First visit: home → trade with stop-loss → journal | P | 7 steps, tour named "Größe" | 7 steps, tour names the real button (7 languages) | `bt: v5.0.0 launch`, `launch_test` |
| 211 | Every control used once on 16 pages (de desktop, ar phone) | D P | – | 563 of 566 / 562 of 565 usable controls used, 0 page errors | `bt: v5.0.0 click all` |
| 212 | Clean chart ETH / SOL live 5m, every switch on | D P | – | labels ≤ budget, 0 overlap, zones ≤ budget | `bt: v5.0.0 clean 5m` |
| 213 | My data: export → delete → import | P | – | same journal + practice trade back | `bt: v5.0.0 user data` |
| 214 | "Learning aid, not a signal" in every footer (7 languages); no dead links; footer version = app version | – | missing on 7 page types; trust footers v4.0.0 | PASS | `launch_test.mjs` |
| 215 | Imprint complete (address + e-mail of the operator) | – | missing | **open** – operator data needed in `config/operator.json` | `docs/LAUNCH_CHECK.md` §7 |
| 216 | Full Playwright suite | D P | – | PASS | 3,798 OK on the first run; 1 failure (Pro 8×8 matrix wider than 390 px after the 44 px rule) fixed, sections `v2.0.0 pro` + `v5.0.0 launch` re-run green. CI (other fonts) found 3 more: `#oqty` 38 px wide on 360 px (now min-width 44), placeholder boxes of `content-visibility:auto` chapters counted as overlap (test now forces real layout), click-all ratio now of usable controls; CI run 2: `v310 crypto bybit: futures calculator preset` timing flake (fixed 150 ms wait → wait for the preset, check unchanged) |

## Addendum v5.0.0 – Launch version

The operator supplied address and e-mail; row 215 of the v4.3.1 addendum is now PASS. Report: `docs/LAUNCH_CHECK.md`
(10 of 10 ✅).

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 215 | Imprint complete (address + e-mail of the operator) | – | missing | PASS – `/legal/#operator`, 7 languages | `launch_test.mjs` |
| 217 | Privacy policy names the controller (name, address, e-mail, link to imprint) | – | missing | PASS – `/datenschutz/#controller`, 7 languages | `launch_test.mjs` |
| 218 | Version 5.0.0 in footers, service worker, guide, knowledge file | – | 4.3.1 | PASS | `launch_test.mjs` |
| 219 | `npm test`, full Playwright suite, CI | D P | – | PASS | local: 3,798 OK, 1 failure – old check "no operator details while operator.json is empty" now checks the details equal `config/operator.json`; CI run 1 also: `v310 crypto hyperliquid: futures calculator preset` (preset waits for the WS ticker, up to 8 s – wait 5 s → 15 s, check unchanged); both sections re-run green |

## Addendum v5.0.1 – Imprint postal code

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 220 | Imprint and privacy page show the full address with postal code 10100 (7 languages) | – | no postal code | PASS | `launch_test.mjs` |

## Addendum v5.1.0 – Phone first + chart polish

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 221 | Phone /trade/: header row → chart → order panel; candles visible without scrolling (iPhone SE / 15 / Pixel 7) | P | chart below intro + controls | PASS | `browser_v510.py` |
| 222 | All chart switches in the "⚙ Display" sheet; template "Beginner" for new visitors only | P | long switch list above the chart | PASS | `browser_v510.py`, `browser_v370_smc.py` |
| 223 | Chart ≥ 60 % screen height, full-screen button visible, VP ≤ 15 % and off, OHLC not over candles | P | – | PASS | `browser_v510.py` |
| 224 | Liquidity labels merged ("EQH ×3"), none outside the chart; pattern texts never over candles | D P | separate labels | PASS | `chart_read_test.mjs`, collision test |
| 225 | Zones start at their origin candle ("◂" when the origin is scrolled out) | D P | left edge | PASS | `browser_v370.py`, `browser_v350.py` |
| 226 | Order book / delta: "Collecting data (0:30)"; OKX book via REST snapshot when the stream is silent | D P | "not available" | PASS | `orderflow_feeds_test.mjs`, v5.1.0 console |
| 227 | /trade/ 0 console errors / warnings, all switches on (de/tr/ar × desktop/phone) | D P | – | PASS | v5.1.0 console |
| 228 | Home main line translated; header currency never empty; Binance Perp / Bybit region hint | D P | English line; empty select | PASS | `browser_v510.py`, i18n test |
| 229 | Lighthouse phone not worse than v5.0.1 (trade, home, learn, calculator) | P | 99–100 / CLS 0.004 | PASS – 99–100 / CLS 0.009 | `docs/LAUNCH_CHECK.md` |
| 230 | `npm test`, Playwright (affected sections + full suite in CI) | D P | – | PASS | local 475 OK / 0 FAIL (affected sections), earlier full run fixed; CI on PR |

## Addendum v5.1.1 – TikTok sign-in page

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 231 | `/tiktok-callback/?code=…&state=…` shows the code large, "Kopieren" copies it, terminal hint shown | D P | – | PASS | `browser_v511.py` |
| 232 | `?error=…` shows a clear message (known codes explained, unknown → general text + raw code as text) | D P | – | PASS | `browser_v511.py` |
| 233 | Nothing stored / sent / logged: no request besides the page, no storage, no console output, no statistics, strict CSP, no referrer, SW never caches it | D P | – | PASS | `browser_v511.py`, `csp_test.mjs`, `launch_test.mjs` |
| 234 | `noindex`, not in the sitemap, no locale copies | – | – | PASS | `launch_test.mjs` |
| 235 | Verification files `google39e7b221d6f55c40.html` + `tiktokdnAssxr9xSpWBuvABTFap1mxGAnRfgej.txt` present, unchanged, published | – | TikTok file not in the deploy allowlist | PASS | `launch_test.mjs`, `check-site.mjs` |
| 236 | "◂" zones only at display level "All" (none at "Few" / "Normal"); at "All" no label on a candle body, no overlap | D P | shown at every level | PASS | `browser_v510.py` |
| 237 | Drawing tools work over a supply / demand zone (zone card stays closed while a tool is active) | D | card caught the clicks | PASS | `browser_v360.py` |

## Addendum v5.1.2 – TikTok sign-in page bilingual

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 238 | `/tiktok-callback/`: English first, German smaller below (title, hint, button, errors, privacy note) | D P | German only | PASS | `browser_v511.py` |
| 239 | Picking a drawing tool closes an already open (pinned) S&D zone card | D | card stayed over the chart | PASS | `browser_v360.py` |

## Addendum v5.2.0 – TikTok integration live (Lotwise Poster)

| # | Check | View | Before | After | Evidence |
|---|---|---|---|---|---|
| 240 | `/tiktok/`: whole flow sign-in → account → video → caption → privacy (no default) → interactions → disclosure → music confirmation → post + draft → status → disconnect, against the real helper code | D P | demo on 127.0.0.1 only | PASS | `browser_v520.py` |
| 241 | Helper: CORS only for our site, state + PKCE + browser binding, encrypted tokens in KV (≤ 7 days), own videos only, privacy from creator_info, branded content not private, music confirmation, rate limits, revoke on disconnect, no logs | – | – | PASS | `tiktok_worker_test.mjs` (73 checks) |
| 242 | `/tiktok/` strict CSP (connects only to itself + *.workers.dev), noindex, no statistics, no locale copies, service worker never caches page or videos | – | – | PASS | `csp_test.mjs`, `launch_test.mjs` |
| 243 | Privacy + terms of use for the TikTok poster in 7 languages; storage keys listed | – | – | PASS | `launch_test.mjs` |
| 244 | Phone 390×844: no sideways scrolling, buttons ≥ 44 px | P | – | PASS | `browser_v520.py` |
