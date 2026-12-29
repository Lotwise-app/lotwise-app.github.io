## v5.4.0 – Practice: several take-profits (as many as you want)

- Order form (paper trading + replay, crypto and CFD): one TP field by default; **"+ Add target"** adds TP2, TP3 … up to TP10, every target has a × to remove it. Per target: price + share of the position in %. Adding spreads the shares evenly; quick picks 50/50, 50/30/20, 33/33/34.
- Shares must add up to 100 %, otherwise a clear note and the place button is locked. A target on the wrong side of the entry is refused with an explanation (the row is marked). Two targets at one price are refused.
- The last target can be **"Let the rest run"** (no price: closed only by the stop or the trailing stop – needs one of them).
- Targets are sorted automatically (Long ascending, Short descending), with a note. The quantity per target is rounded DOWN to the market step; the rounding rest goes to the last target; a part below the smallest quantity gives a message instead of an order.
- Preview per target: price, quantity, profit and R (start risk), plus the total (the weighted average R). The 2R note uses the farthest target.
- Options after a target (off by default): "After TP1: stop to entry (+ fees)" – rounded to the price grid on the safe side – and "Move the stop to the previous target". A moved stop counts from the next candle. R always uses the start risk.
- Open position: chart lines TP1, TP2 … (live and replay); open targets can be dragged (applied after confirmation) or changed in the position card (price + share of the rest), added, removed; reached targets are ticked off with time, price and quantity. Every target is a limit order for its part (its price, maker fee; better price on a gap at the open). Stop and target in the same candle → the stop first (marked "uncertain"). Liquidation and margin are worked out again after every partial close; a manual partial close shrinks the last targets.
- Journal: a trade stays ONE entry with every partial fill (target, time, price, quantity, result); total R = sum of the parts ÷ start risk. New column "Targets reached" (e.g. 2/3, tap for the fills) and the line "How often each target was reached" (TP1: 3 of 4 …). Old trades with one TP load as before and show "–".
- New: `src/trade/targets-i18n.js` (7 languages incl. Arabic RTL); target logic in `src/risk-coach.js` and `src/paper.js`; tests `tests/multi_tp_test.mjs` (unit, incl. the example 25/30/40 USDT = 0.5/0.6/0.8 R = 1.9 R, Short mirrored, replay without look-ahead) and `tests/browser_v540.py` (desktop + phone, de + ar).

## v5.3.0 – Practice: the same risk on every trade, an honest journal

- Order form (paper trading + replay): two ways to size – **"Risk %"** (default for new users) and **"Enter quantity myself"**. The choice is kept in this browser; who already has trades keeps typing the quantity until switching.
- Risk way: 0.25 % / 0.5 % / 1 % / own value (default 0.5 %). Quantity = account × risk % ÷ (entry–stop distance + fees in and out + slippage per unit), always rounded DOWN to the market step – the loss at the stop is never above the chosen risk. Long and Short, Market, Limit (with the limit price) and Stop.
- Preview before opening: quantity, position value, margin, loss at the stop (USDT and %), target in R, liquidation (estimated).
- The stop-loss is required on the risk way (button locked with a short note). Stop on the wrong side or equal to the entry is always refused. "Enter quantity myself" without a stop asks first: "Set stop" (highlighted) or "Open anyway".
- Not enough balance for the margin, or even the smallest quantity too big for the risk: clear note, no order, nothing changed silently.
- Target below 2R: calm yellow note (the trade stays allowed); several targets → the farthest; no TP → no note.
- Liquidation before the stop or too close to it: red note "Lower the leverage", plus "leverage does not change your risk – only the margin and the distance to liquidation". Locked on the risk way, a question on the manual way (a stop behind the liquidation is still refused by the engine, as before).
- The start risk (entry → first stop) and the account at the open are stored with each trade and never change when the stop is moved; R always uses that start risk.
- Journal: new tile "Total in R", new column "Risk %" per trade; at most two calm hints (one trade > 50 % of the profit from 5 trades, biggest risk > 3 × median risk, fewer than 30 trades); "X trades without a stop, not measurable in R". Old trades without the new values show "–" – nothing estimated, nothing deleted.
- Version shown everywhere from ONE place: `package.json` → the build stamps it into every footer (“Lotwise vX.Y.Z”), the guide and the service-worker cache (footers still said v5.2.0).
- New: `src/risk-coach.js` (pure logic) + `src/trade/risk-i18n.js` (7 languages incl. Arabic RTL); tests `tests/risk_coach_test.mjs` (unit) and `tests/browser_v530.py` (desktop + phone, de + ar). The older browser sections start as a user who types the quantity (`tests/csp_harness.py`).

## v5.2.2 – Operator privacy: no private address, name or e-mail

- Lotwise is presented as a private, non-commercial learning project (no advertising, no affiliate links, no income). Contact everywhere: direct message on TikTok @lotwise_official – no e-mail, no form, no postal address.
- Privacy page (controller), legal page (operator, licence), footers, contact page, help answers, guide and page descriptions updated in all 7 languages; legal page carries the comment `VOLLSTÄNDIGES IMPRESSUM VOR MONETARISIERUNG EINTRAGEN`.
- `config/operator.json` is empty; LICENSE and footers say “© 2026 Lotwise · MIT”.
- Contact page: one “Message on TikTok” button only (GitHub, Fiverr and chat cards removed); calculator: personal Fiverr box removed.
- New check in `tests/launch_test.mjs`: no private name, address or e-mail in any site or doc file.

## v5.2.1 – TikTok helper deploy: clear errors instead of a silent stop

- `worker/deploy.sh` stopped without any output when Wrangler could not list the KV storage (its error was hidden, `set -e` ended the script). Rewritten in 7 checked steps (inputs → token → account → workers.dev subdomain → KV → upload → TikTok secrets); every failure prints a German message: which step, why, what to do – also as a GitHub error and in the job summary.
- Secrets are trimmed (spaces, line breaks from copy & paste), masked in the log and never printed; TikTok keys go to Cloudflare via its API from a temporary file, not via the command line.
- The workers.dev subdomain and the KV storage are checked and created automatically if missing; the helper address is printed at the end.
- Deploy workflow runs on Node.js 22 (Wrangler 4.177 needs >= 22.19; on Node 20 it stopped in step 6/7); deploy.sh checks the Node version first with a German message.
- New test `tests/tiktok_deploy_test.mjs` (fake Cloudflare API + fake Wrangler, 36 checks incl. 9 error cases).

## v5.2.0 – TikTok integration live on the website (Lotwise Poster)

- New page `/tiktok/` – "Lotwise Poster – post our own learning videos to TikTok" (English first, German below, `noindex`,
  no statistics): Login Kit sign-in → connected account (user.info.basic: name + avatar) → choose one of our own videos
  (preview) → edit caption → privacy from creator_info with **no default** → comment / duet / stitch (off by default,
  greyed out when the account turned them off) → commercial content disclosure ("Your brand" → "Promotional content",
  "Branded content" → "Paid partnership", not "Only me") → Music Usage Confirmation (+ Branded Content Policy) →
  "Post now" (video.publish, Direct Post) and "Send as draft" (video.upload) → status → Disconnect.
- New helper `worker/` (Cloudflare Worker, free plan, no dependencies, no secrets in the repo): `/oauth/start` (state +
  PKCE, bound to the browser), `/oauth/callback`, `/user`, `/creator_info`, `/post`, `/draft`, `/status`, `/disconnect`
  (revoke). Tokens only in Workers KV, AES-GCM encrypted, at most 7 days. CORS only for https://lotwise-app.github.io,
  rate limits, clear error messages (e.g. `unaudited_client_can_only_post_to_private_accounts`). Videos go to TikTok with
  PULL_FROM_URL from `https://lotwise-app.github.io/media/tiktok/`.
- Deploy by click: GitHub Action "Deploy TikTok helper (Cloudflare Worker)" (only on "Run workflow"), or `bash worker/deploy.sh`.
- Two own learning videos in `/media/tiktok/` (no music, no third-party footage), built by `scripts/gen-tiktok-videos.py`.
- Privacy page and legal page (terms of use) explain the TikTok poster in 7 languages; storage page lists the two keys.
- Step-by-step guide in German: `docs/TIKTOK_LIVE_SETUP.md`. `/tiktok-callback/` stays unchanged.

## v5.1.2 – TikTok sign-in page in English + German

- `/tiktok-callback/` is bilingual: English first ("TikTok sign-in: code received", "Paste this code in the terminal at
  bot.tiktok_auth exchange", "Copy"), German smaller below; the same for every error message.
- Fix (found by the drawing-tools test): picking a drawing tool also closes a supply / demand zone card that was already
  open (pinned) – it could sit over the chart and catch the clicks.

## v5.1.1 – TikTok sign-in page + "◂" zones only at "All"

- **"◂" zones** (still active zone whose origin candle is scrolled out to the left) only at display level "All";
  hidden at "Few" and "Normal". Small and subtle (pale arrow, lowest label priority – dropped first when space is
  short), never over a candle (the arrow is skipped where the first visible candle sits, labels keep the
  candle-body check). Test: `browser_v510.py` (6 real candle sets × desktop / phone).
- **Fix: drawing over a supply / demand zone.** With a drawing tool active, the zone card (hover / click) stays closed –
  it used to open over the chart and catch the drawing clicks (long / short position, text, note). Found by the
  drawing-tools test (`browser_v360.py`) with today's candles.

- **New page `/tiktok-callback/`** (German only, no translations): target of the TikTok sign-in. It reads `code`,
  `state` and `error` from the address, shows the code large with a "Kopieren" button and the hint "Diesen Code im
  Terminal bei bot.tiktok_auth tausch einfügen."; with `error` a clear message (e.g. sign-in cancelled).
- **Private by design:** the code is not stored, not sent, not logged; no statistics, strict CSP (nothing loads,
  nothing connects), no referrer, `noindex`, not in the sitemap, never cached by the service worker; the code is removed
  from the address bar right after loading.
- **Verification files protected:** `tiktokdnAssxr9xSpWBuvABTFap1mxGAnRfgej.txt` joins `google39e7b221d6f55c40.html`
  – never delete or move. The Pages deploy now publishes it explicitly (it only copied `.html`/`.js`/… and
  `robots.txt` from the root before), `check-site.mjs` requires both files, `launch_test.mjs` checks presence, content
  and publishing.

## v5.1.0 – Phone first + last chart polish

No new features – layout, polish, small fixes. Learning aid, a model's reading – no signals.

- **Phone /trade/ (≤ 600 px): the chart is visible right after loading.** Order: compact header (market ·
  timeframe · all pairs in one row) → chart → order panel → the rest; intro text, "virtual money only" note and the
  CoinGecko row move small below the chart. Chart height 62 % of the screen; the full-screen button stays visible.
  Tested on iPhone SE, iPhone 15 and Pixel 7: candles visible without scrolling (`tests/browser_v510.py`).
- **One "⚙ Display" button on phones** opens a bottom sheet with every chart switch (template, learning aid,
  overlays, order flow, patterns, display, legend, tools); Esc / backdrop / "Done" close it, focus stays inside.
  New visitors start with the template "Beginner" (saved choices are never touched).
- **Volume profile on phones** at most 15 % of the chart width and off by default; the OHLC line sits in its own row
  above the chart instead of over the candles.
- **Liquidity labels merged:** equal / near highs and lows (within max(0.1 %, ATR/4)) become one label ("EQH ×3");
  no label outside the chart.
- **Pattern texts never over candles** (also wicks); on phones only the short form ("Double top?").
- **Zones start at their origin candle**, not at the left edge. Zones whose origin is visible come first; a still
  active zone near price whose origin is scrolled out may fill a free slot and is marked "◂" at the left edge
  (origin further left).
- Fix (found by the phone tests): the supply/demand exercise panel stays in the page flow on phones instead of inside
  the closed "⚙ Display" sheet. New visitors only get the "Beginner" template when no chart setting at all is saved
  (also order flow).
- **Collision test extended:** pattern texts and liquidity labels included, plus "no label box covers a candle body".
- **Order book / Delta:** a small "Collecting data (0:30)" line while the stream has no data instead of an error;
  "not available" only after a minute without data (with a region hint when the exchange keeps closing). **OKX order
  book:** when the WebSocket book stays silent, the public REST snapshot (`market/books`) fills it – source shown.
- **Console on /trade/:** 0 errors and 0 warnings with every switch on (de/tr/ar × desktop/phone, new test).
- **Home:** main line translated in every language ("Lernen. Üben. Besser werden."); English only as a small slogan.
  The currency select in the header is never empty (ar shows "USDT" until a currency is chosen).
- **Binance Perpetual / Bybit in the pair list:** the daily list job gets HTTP 451 / 403 – the exchanges block the
  job's server region. The browser loads the list live; if that fails too, the list says "may not be available in
  your region" (7 languages).
- **Phone loading stays calm (Lighthouse):** the touch hint ("Pinch to zoom · …") is part of the page from the start
  instead of being inserted later, the "start tour" offer sits in its place below the chart instead of a fixed bar,
  and the first row (title + "⚙ Display") keeps its height when the button appears. Layout shift on /trade/ 0.009
  (main: 0.004, limit 0.1); Lighthouse performance unchanged at 99–100.

## v5.0.1 – Imprint: postal code

- Operator address now includes the postal code 10100 (supplied by the operator), on the imprint and the privacy
  page in all 7 languages. Version 5.0.1 so the service worker refreshes cached pages.

## v5.0.0 – Launch version

All 10 points of the launch check pass (`docs/LAUNCH_CHECK.md`). Feature freeze: no new features. Learning aid, a
model's reading – no signals.

- **Imprint complete:** operator address and e-mail from `config/operator.json` on `/legal/#operator` (7 languages).
- **Privacy policy:** new section "Controller" (Art. 4(7) GDPR) with name, address, e-mail and a link to the
  imprint, in all 7 languages (`scripts/chrome.mjs`, marker `<!--LW_CONTROLLER-->` in `src/datenschutz/`).
- Version 5.0.0 in footers, service-worker cache (`lotwise-v5.0.0`), guide and knowledge file.
- Test: `launch_test.mjs` checks address, e-mail and operator name on imprint and privacy pages in all 7 languages.

## v4.3.1 – Launch check (feature freeze): phone, speed, texts, tests

No new features – fixes, texts, speed, phone. Learning aid, a model's reading – no signals. The launch check
(`docs/LAUNCH_CHECK.md`) is green except the imprint (operator address / e-mail missing), so the version is **not**
5.0.0 yet.

- **Phone: every control ≥ 44 × 44 px** on iPhone SE (375×667), iPhone 15 (393×852) and a small Android (360×640):
  coarse-pointer rule in `lotwise-chrome.css` (buttons, selects, inputs, tabs, menu links), trust-page links,
  journal filter chips, "To journal" button, currency switch on Markets. No horizontal overflow, no controls on top
  of each other, one-finger pan + double tap on the chart (`tests/browser_launch.py`).
- **No layout shift on first paint** (Lighthouse phone: Start 98, Trading 100, Learn 98, Calculator 100; a11y 100,
  SEO 100, best practices 96 everywhere): the room for the floating help button is reserved in CSS (it was added
  after load and re-wrapped the whole page), the tour bar has a reserved slot, the language / currency suggestion
  and the tour offer are bottom sheets over the page, the trade bar has fixed two-column rows on phones and the
  status line keeps its height, the course root keeps its height until rendered.
- **First visit < 2 min**: home → "Jetzt kostenlos üben" → stop-loss → "Nach Risiko" → open → close → "Ins Journal" →
  save = 7 steps (test in de + ar). The tour step "Order aufgeben" now names the real buttons in 3 numbered steps
  (7 languages; it said "Größe", the button says "Nach Risiko").
- **"Learning aid, not a signal"** line in every footer, 7 languages (`scripts/chrome.mjs`).
- **Footers of the trust pages** (about / FAQ / your data / legal) showed v4.0.0 – the version now comes from the app.
- **New tests**: `tests/launch_test.mjs` (dead internal links, footer version = sw cache = app version,
  security.txt, Google file, no profit promises, tour names the real button, footer note per language) and
  `tests/browser_launch.py` (3 phones, first visit, click every control on 16 pages de desktop + ar phone,
  clean chart ETH / SOL live 5m with every switch on, export → delete → import of my data).

## v4.3.0 – Clean chart (also with every switch on) + fixes from the v4.2.0 review

No new features – tidying and repairs. Learning aid, a model's reading – no signals.

- **One label engine for the whole chart** (`src/chart-clean.js`, `Chart.prototype._layoutLabels`): every mark
  (SMC, structure, patterns, candles, liquidity, day lines, ORB, news, VWAP, profile) has a priority
  (1 = structure break / zone near the price … 5 = old / far details). A fixed budget is drawn in the visible area:
  detail level Few / Normal / All = 6 / 12 / 20 labels and 3 / 6 / 10 zones (phone: two thirds). Labels never overlap,
  never cover candle bodies, are moved with a thin leader line or hidden; hidden marks appear on hover / tap and a
  note under the chart says how many are hidden. One font size (11 px, 12 px on narrow charts).
- **No doubles**: with structure labels (HH/HL/LH/LL) there are no extra swing triangles; candle patterns are one small
  symbol, only the newest 5, by default only at zones.
- **Zones merged**: overlapping zones (also of different types) become one zone with a combined label
  ("OB + FVG ↓"); thin borders, very light fill; only the nearest zones above / below the price, history zones in
  their own small share of the budget.
- **Premium / Discount** is a thin dashed 50 % line with a small label; **OTE** a narrow strip at the right edge.
- **Volume profile in its own column** on the right (the candle area gets narrower), never over candles; zones and
  lines are clipped at the price area (volume pane below stays free).
- **Sessions** are a thin colour band at the time axis instead of background areas; day lines thin and dashed,
  labels only at the right edge.
- **One colour per category** for all overlays; the legend shows only active elements, with the chart's own symbol
  (on phones folded).
- **Templates**: "Anfänger", "SMC", "Supply & Demand", "Muster", "Daytrading", "Order Flow", "Alles (aufgeräumt)" –
  only set the existing switches, stored locally (`lw_tpl`), "Eigene Auswahl" after a manual change.
- **Automatic cleanliness test** (`tests/browser_v430.py`, desktop + phone, BTC/ETH/SOL 1h/4h + live 5m, all switches
  on): no overlapping label boxes, labels ≤ budget, no label on a candle body, zones ≤ budget, no zone over the volume
  pane or the profile column; before / after screenshots.
- **"Alle Paare": 24h volume plausible** (`src/symbols-core.js`): Bitget volume = quoteVolume cross-checked with
  baseVolume × last price (the smaller one when they differ > 3×); plausibility check per exchange + market against
  the BTC/ETH volume there – implausible values are hidden and marked "Volumen unplausibel" (Bitget's tokenized stocks
  showed 78.9 bn $). OKX BTC perp 6.4 bn $ was correct (volCcy24h × last).
- **Tokenized stocks** (Binance bStocks, Bitget "Reality" R-tickers, xStocks …) are their own category
  "Tokenisierte Aktien" and no longer at the top of "Alle" (still found by search). 7 languages.
- **Order flow beyond Binance** (`src/orderflow-feeds.js`): footprint, delta / CVD and order book also from the public
  WebSockets of **OKX** (trades + books, contracts × contract size), **Bybit**, **Bitget**, **Gate** (quanto multiplier)
  and **Hyperliquid** – no key, no login. MEXC / BingX send compressed frames → honest "not available" note.
- **Macro data**: the Action logs showed FRED answering HTTP 403 for 7 of 8 series and BLS for the release calendar.
  The job now retries with back-off and uses keyless official alternatives (U.S. Treasury yield curve, New York Fed
  EFFR, Cboe VIX history, BLS API v1) – the entry names the real source. Without a current release calendar the
  "News-Marken" switch is disabled with "Makro-Daten gerade nicht verfügbar" instead of staying silently empty.
- **0 console errors**: new test loads all main pages × 7 languages × desktop + phone (`tests/browser_console.py`);
  fixed a script that broke the VM script-chain test.
- **Hyperliquid "kPEPE"** in the search now shows its exchange (was "Börsen: 0") and loads with the right coin name.
- v4.0.0 review points re-checked (structure text = swings, finished pattern lines end, "Stufen 1 → 10", pattern of
  the week current, stages 9 + 10 expanded) – regression tests green.

## v4.2.0 – Fixes from the live review of v4.0.0 + more lessons

- **"Chart lesen": structure from the same swings** (`src/chart-read.js`): the structure text is computed from the
  last confirmed swings that the list and the chart labels show (`lastSwings`, `swingTrend`): LH + LL = down,
  HH + HL = up, otherwise "mixed / sideways". The chart labels use the same `lastSwings`, so a marked LL is always in
  the list. Unit tests for all four combinations, the reported BTC 5m case and a consistency test on real candles
  (chart labels = summary).
- **Chart patterns: lines end with the pattern** (`src/trade/patterns-ui.js`): finished patterns (target reached,
  stop hit, invalid, or older than 60 candles) no longer draw stop / target / boundary lines to the right edge; they
  are hidden, or – with the new "History" switch – drawn faintly and cut at the end of the pattern. Line labels sit
  next to the pattern instead of at the chart edge.
- **Zones and patterns stay above the volume pane**: FVG / OB / S&D zones, day lines, ORB and chart / candle patterns
  are clipped to the price area; labels are laid out only there.
- **Learn start page: "Stufen 1 → 10"** in all 7 languages (Arabic said 1 → 7) + test that the stage count is the same
  everywhere (`tests/stage_count_test.mjs`).
- **"Muster der Woche" is current or honest**: the weekly job only features an example from the last 7 days; the tile
  shows the date of the last scan and, if there is no fresh clear example, "Diese Woche kein klares Beispiel".
- **Stage 9 expanded (4 → 12 lessons)**: delta & CVD divergence, imbalance, absorption, order book walls and spoofing
  suspicion, liquidations, options basics, macro dates, honest backtesting – each with Long AND Short reading, picture
  and quiz, in 7 languages.
- **Stage 10 expanded (6 → 28 lessons)**: one lesson per chart pattern (10.7–10.17) and per important candle pattern
  (10.18–10.28) – rule card, Long AND Short picture, quiz and Replay exercise; the overview chapters link to them.
- **Learn pages load faster**: the stage title and lead are pre-rendered into the HTML at build time, lessons further
  down render lazily (`content-visibility`), the page reserves its height (no footer jump), quiz radio buttons are
  24 px (tap target), and the build writes UTF-8 instead of `\u` escapes (course data 2.55 MB → 1.58 MB).
- Includes v4.1.0 (all tradable pairs + coin infos).

## v4.1.0 – All tradable pairs + coin infos (CoinGecko)

No signals, no recommendations: the pair list and the coin infos are **context data**. Every figure shows its source
and time; if a source is blocked the page says "Daten gerade nicht verfügbar" and the rest keeps working.

- **All pairs from the exchanges (daily job)** – `.github/workflows/symbols.yml` (03:41 UTC + manual),
  `scripts/symbols/fetch-symbols.mjs`: public lists (no keys) of all USDT/USDC spot and perpetual pairs of OKX,
  Binance, Bybit, Bitget, Gate, MEXC, BingX and Hyperliquid → `data/symbols.json` (compact rows, ~280 KB gzip).
  Per pair: symbol, exchange, spot/perp, tick size, min qty / step, contract size, max leverage (where public),
  24h volume, spread, listing date. Fail-closed per exchange part: a part that cannot be loaded keeps its previous
  rows and is marked "stale" with the error. Exchanges that block GitHub runners (Binance perps, Bybit) are
  refreshed live in the browser.
- **Browser** (`src/symbols-core.js`, shared with the job): refreshes `symbols.json` on start if older than 24 h,
  live-refreshes stale parts; candles are only loaded for the pair that is opened.
- **Search & filters** (`src/symbols-ui.js`): search over all pairs (ticker, name, exchange) < 50 ms, favourites and
  recently used (local), filters exchange / spot-perp / category / minimum 24h volume – **default ≥ 1 Mio. USD**
  (adjustable). Warnings "Hohes Risiko: geringe Liquidität / neu gelistet" for low volume, wide spread or listed
  < 30 days.
- **Used everywhere**: Practice (Live + Replay, "Alle Paare"), calculator (pair picker + deep link), journal
  (suggestions + warning), Pro data (any pair as tab), markets (pair list + coin info page), learn (tip).
  Position size is always rounded to the real step and contract size of the pair (Long and Short; stop rounded
  away from entry, quantity rounded down – risk never above plan). Fixes: Gate step = quanto multiplier, real
  steps for Bybit / MEXC / BingX / Hyperliquid instead of placeholders, exact Bitget tick.
- **Coin infos from CoinGecko** (`.github/workflows/coins.yml`, `scripts/coins/`): daily job → `data/coins.json`
  (name, logo, market cap, rank, circulating supply, category, ATH/ATL with date). Key only as GitHub secret
  `COINGECKO_API_KEY` (never in the browser or code), rate limits respected. Tickers mapped per exchange via
  CoinGecko's exchange tickers; same ticker for different coins (e.g. TRUMP on Gate vs MEXC) is kept apart,
  unclear mapping → no info instead of wrong info. Shown in the chart head and on the coin info page with
  "Daten von CoinGecko" + link + date. Without key: infos hidden, everything else works. Guide:
  `docs/coingecko_setup.md`.
- Service worker: `/data/` is network-first (fresh pair list, offline fallback).
- Tests: `symbols_test.mjs` (210), `coins_test.mjs` (56), `symbols_ui_test.mjs` (600), browser section
  "v4.1.0 pairs" (desktop + phone, RTL, outages).

## v4.0.0 – Chart patterns, candle patterns, day-trading tools, current real examples

Readings of a model – **no signals, no buy/sell recommendations, no promised hit rates**. Every pattern: Long AND Short
reading, "Lernhilfe – Lesart eines Modells". Method: `docs/muster_methodik.md`. All pictures drawn by Lotwise from real
candles and checked by the same detector as the chart – no outside images or texts.

- **Practice / Replay – layer "Patterns"** (off by default): chart patterns (double/triple top+bottom, head & shoulders,
  rounding, cup & handle, flags, pennants, triangles, rectangle, wedges) with candidate → confirmed (close beyond the
  line) → target / stop / fakeout; at most 2 at a time; "Why?" card with rule card and Long + Short learning plan;
  "Plan in the calculator". Candle patterns with symbols, context and filter. No look-ahead: overlay as of the Replay
  candle = detector on the data up to that candle.
- **Day-trading tools**: previous day high/low/close, sessions (Asia / London / New York), opening range (ORB note),
  liquidity windows; news line from the BLS release calendar (CPI, NFP, PPI, JOLTS, ECI) via the daily macro job –
  if the calendar cannot be fetched: "News: Daten gerade nicht verfügbar".
- **Learn – stage 10 "Chart & candle patterns"** (6 lessons, pattern library with a card per pattern: standard picture
  from real candles, rule card, honest own statistics with sample size and costs, quiz, "Open in Replay"); lessons
  "5 rules" and "Day trading with patterns"; 4-step plan on the overview. The course now has 10 stages, 62 chapters.
- **Cheat sheet** `/learn/patterns/` (print + PNG share) and practice modes "Recognise patterns" and "50 patterns"
  (graded against the rule card: name + reading).
- **Current real examples (weekly job)** – `.github/workflows/examples.yml`, `scripts/examples/scan-examples.mjs`:
  BTC, ETH, SOL, XRP, BNB (Binance spot) and XAU, XAG (Hyperliquid xyz) on 5m/15m/1h/4h/1d, last 30 days, same
  detectors. The clearest example per pattern and reading (score never looks at the result); "Ziel erreicht",
  "Stopp getroffen", "noch offen" and fakeouts are all shown. Quality gate: re-detection on the stored candles must
  give exactly the drawn values, minimum size in ATR, enough candles, no label overlap. Without a clean example:
  "Diese Woche kein klares Beispiel gefunden". `data/examples/index.json`, one JSON + SVG per example,
  `data/examples/report.md` (found / rejected with reason); 12-week archive "Frühere Beispiele", then deleted.
  - Lessons 4.2–4.7b (SMC), 5.2/5.5 (S&D), 9.1/9.2 (order flow) and every stage 10 card show
    "Aktuelles Beispiel dieser Woche" with date, caption (market · exchange · timeframe · local time ·
    "Echter Chart – automatisch erkannt") and "Im Replay öffnen": Replay pauses on the candle before the
    confirmation (`pause=1`), no later candle on the chart.
  - "Muster der Woche" tile on the home page and the learn overview; teacher page: "Als Aufgabe verschicken".
- **Lexicon** +7 terms; **teacher templates** "Find 2 chart patterns" / "Read 3 candle patterns" (now translated in
  all 7 languages).
- Tests: `candle_patterns_test.mjs`, `chart_patterns_test.mjs`, `daytrade_test.mjs`, `pattern_*_test.mjs`,
  `examples_test.mjs` (fixtures, quality gate, no look-ahead, archive, 7 languages); Playwright `tests/browser_v400.py`
  (sections "v4.0.0 patterns", "v4.0.0 examples": desktop + phone 390×844, 7 languages, ar RTL).

## v3.9.0 – Order flow, volume, options, macro, strategy tester

All switchable, **off by default**, no server, no key. Method: `docs/orderflow_methodik.md`. Readings of data – no signals.

- **Practice / Replay – menu “Order flow & volume”** (`src/orderflow.js`, `src/trade/orderflow-ui.js`, 7 languages):
  - Volume profile of the visible candles (POC, value area 70 %, VAH / VAL) – an estimate from candles, said so.
  - Session VWAP (00:00 UTC) with ±1σ / ±2σ bands, no look-ahead.
  - Footprint (sells × buys per price, delta per candle) and a Delta / CVD sub-pane from the public Binance
    `aggTrade` stream; order-book sub-pane (`depth20`, imbalance in ±1 %, source + time). Live and Binance only;
    Replay says honestly “live only” and closes the streams.
  - Phone: at most 2 sub-panes. Nothing is opened while every switch is off.
- **Strategy tester** under the chart (visible history): MA cross, breakout, VWAP cross; Long / Short / both; ATR stop,
  R:R target, fees and slippage; entry at the next open, stop-first on same-candle hits (“uncertain”), gap exits;
  trades, sum / average R, max drawdown, equity curve, trade list, sample size and “past ≠ future”. < 100 ms.
- **/pro/ – Options (Deribit)**: BTC / ETH open interest, put/call ratio, max pain and ATM IV per expiry, source + time.
- **/pro/ – Macro data**: daily GitHub job (`.github/workflows/macro.yml`, keyless FRED CSV + ECB Data Portal) →
  `data/macro.json` (strict schema, fail closed). Each row: value, date, previous value, source link, fetch time.
  Until the first job run: “Data currently unavailable”.
- **Learn – stage 9 “Order flow & volume”** (4 lessons, own SVG figures Long + Short, stage test with 8 questions,
  6 lexicon terms, Replay exercises for 9.1 / 9.2, “Apply now” targets). The course now has 9 stages.
- CSP: `https://www.deribit.com` added to `connect-src`.
- Tests: `tests/orderflow_test.mjs` (now part of `npm test`), `tests/macro_test.mjs`, Playwright `tests/browser_v390.py`
  (sections “v3.9.0 order flow”, “v3.9.0 pro options macro”: desktop + phone 390×844, 7 languages).

## v3.8.0 – Measurable growth + sharing (no accounts, no server)

- **Anonymous statistics (GoatCounter, cookieless)** – `src/lotwise-stats.js`, `docs/metrics.md`.
  - Page views with source (TikTok / Google / direct …, or `?ref=` of a shared link), screen width class; country and device come from GoatCounter. No cookies, no ID, no query strings, no cross-page tracking.
  - Six anonymous events: calculation done, paper trade opened, replay started, lesson done, teacher task created, trade card shared.
  - Returning visitors as a category (new / 7 days / 30 days / later) from a local date only (`lw_last_use`), never an ID.
  - Off without a configured code (default), on DNT / Global Privacy Control, on `/staging/`, locally – and with the new switch on **“My data”** (`lw_stats_optout`).
  - CSP is extended by the one GoatCounter host only once a code is set in `config/site.json`.
  - Privacy page: new section “Anonymous statistics” in 7 languages with a live status line; the meta descriptions mention it.
- **Trade cards “Share as image”** – `src/trade-card.js`.
  - In the journal list, the practice journal (paper and replay trades) and the calculator result (plan card).
  - Local PNG in 9:16 (1080×1920) and 1:1 (1080×1080): market, Long/Short, entry / stop / target / exit, CRV, result in R, mini chart, small logo, site address, “Paper trading – no real money”.
  - Money result only when ticked; “Hide prices” keeps only R and CRV. No name, no note, no account size.
  - Web Share API (phone share sheet) or download. 7 languages.
- **/teacher/: “Free for your students”** – 3 advantages, an example task (fills the form), contact via the contact page. `docs/coach_outreach.md` (de / tr / en, honest, no promises).
  - Fix: the supply & demand template texts were still English in ar / es / ru / pt (they were edited in the page instead of `src/i18n/teacher.json`); now translated.
- **SEO landing pages** `/tools/…` in 7 languages: position size calculator crypto, paper trading free, trading journal free, replay trading free.
  - Real content, an example calculation computed by the calculator engine, FAQ, tool link.
  - Own title / description per language, canonical + hreflang, JSON-LD (WebApplication, FAQPage, BreadcrumbList), sitemap with hreflang alternates.
- **Own domain = one setting**: `config/site.json` → `origin` (canonical, hreflang, sitemap, JSON-LD, cards); CNAME is written automatically. Steps, DNS, redirects and the localStorage caveat: `docs/domain.md`.
- **Test copy `/staging/`** – `scripts/build-staging.mjs`: noindex, test bar, all paths inside `/staging/`, statistics off; `robots.txt` disallows `/staging/`.
- Tests: `tests/stats_test.mjs`, `tests/trade_card_test.mjs`, `tests/landing_test.mjs`, Playwright `tests/browser_v380.py` (desktop + phone).
- Test fixes: the reference-price mock no longer ages (index cards failed 4 days after the fixed mock date); phone long-press waits for the menu instead of a fixed 750 ms.
## v3.7.0 – SMC upgrade: detect correctly, draw cleanly, explain

One SMC library for everything: `src/smc.js` (built on `learn-math.js`). Course pictures, chart overlay, “Why?” panel, “Read the chart”, Replay, lessons, lexicon and the new methodology page use the same engine, and a unit test checks this. Learning aid – a model's reading, not a signal.
- **Methodology**
  - New page **“How Lotwise detects”** (`/learn/smc/`, 7 languages) and `docs/smc_methodik.md`.
  - 13 concepts, each with its rule, default values and convention differences: swings (2/2, settable 2–5), BOS on the close, CHoCH, displacement (body ≥ 1.5 × ATR 14, small wick), FVG (open / partly filled % / filled at), order block (with displacement; fresh / mitigated / invalid), breaker, sweep, EQH/EQL (tolerance 0.1 % or 0.1 × ATR), inducement, premium/discount (50 % line, OTE 0.62–0.79), retest.
- **No look-ahead**
  - The engine works candle by candle (`push`). Live and Replay use the same incremental path.
  - Every mark carries “confirmed at candle X”, and a status is always shown as of the candle being looked at.
- **Overlay menu**
  - Layers: structure, FVG, OB, breaker, liquidity (EQH/EQL, sweeps), premium/discount, inducement.
  - On the first visit only structure + FVG + OB are on. Saved choices are kept.
  - Legend with fixed colours; labels “BRK ↑”, “EQH”, “SWP”, “IDM”. A partly filled FVG is drawn paler.
- **“Why?”** for every type: breaker, sweep, EQH/EQL, inducement and premium/discount, with real candle values, “Confirmed at candle …” and “Learn more” (to the lesson and to the methodology page).
- **“Read the chart”** now also shows premium/discount and open liquidity above and below. The explain mode goes swings → structure → liquidity → FVG → OB/breaker → P/D.
- **Learning**
  - New lesson **4.7b Breaker Block** after the order block lesson: 2 pictures drawn by the engine, rule to remember, common mistake, 2 quiz questions and a Replay exercise with the breaker layer.
  - Lexicon: Breaker Block, Mitigation; Equal Highs/Lows now gives the tolerance; Retest is linked.
  - Lesson 4.4 opens Replay with the liquidity layer, 4.8 with premium/discount.
  - Existing chapter IDs stay the same, so saved progress is kept.
- **Tests**
  - `tests/smc_test.mjs`: hand-built Long and Short cases with edge cases, no look-ahead (incremental = full, also for BTC/ETH/XAU-like data on 5m/15m/1h/4h), the same detectors as the course, and 1,000 candles in about 7 ms.
  - `tests/smc_method_test.mjs`: the page, the markdown and the engine defaults agree, in 7 languages.
  - Playwright `tests/browser_v370_smc.py` (desktop + phone 390 × 844 touch): tap each zone type, no label overlap, panel numbers = candle values, layer switches, Live = Replay.

## v3.7.0 – Practice: order types, exits, backup

- **Order types in practice** (crypto and CFD, Long and Short)
  - **Stop entry** (buy stop above / sell stop below the market): reserved like a limit order, filled as a taker with slippage; a gap fills at the open; refused with a clear message if the cash is not enough at the fill.
  - **Trailing stop** in % or in price, when placing the order or later on the open position. The stop only moves toward the price. The candle that makes a new best price still counts with the old stop (no look-ahead), and a trail never moves on the fill candle.
  - **OCO**: stop-loss and take-profit on one position; when one is hit the other is cancelled (now said in the position card).
  - **Partial close** 25 / 50 / 75 % or any percentage, rounded to the exchange step. Every exit is stored; the trade's exit is the quantity-weighted average. Fees, slippage and funding stay exact (decimal maths).
- **Journal**
  - Field for several exits (“qty@price; …”); the exit is then the average. List shows “Ø … (n×)”.
  - CSV export has a new column `exits`. **CSV import** (Lotwise CSV) adds trades; the JSON backup works as before.
  - Bug fix: a numeric “last backup” time was dropped when the journal was saved.
- **Backup reminder**: after more than 7 days without a backup a hint “Last backup X days ago” appears; it can be switched off in “My data” or directly on the hint.
- **/brokers/**: new note that none of the links are advertising or affiliate links (a test checks all outbound links).
- **Tests**: `tests/paper_orders_test.js` (hand-computed Long and Short cases), journal CSV round trip and averages, `tests/no_affiliate_test.mjs`, `tests/orders_i18n_test.mjs` (7 languages), Playwright `tests/browser_v370_orders.py` (desktop + phone 390 × 844 touch).

## v3.7.0 – Chart reading: clean zones + “Why?”

The learning overlay in Practice (Live + Replay) is tidier and explains itself. It uses the same detectors as the course (`learn-math.js`); a unit test proves this.
- **Clean-up**
  - Setting **Few / Normal / All**: at most 1 / 2 / any zones per type above and below the price (the nearest ones).
  - Overlapping zones of the same type and direction are merged (label “×2”).
  - Filled FVGs and touched or invalid order blocks / S&D zones are hidden. **“Show history”** shows them dashed; boxes end where they were filled or became invalid.
  - Fixed colours per type (FVG blue, OB violet, demand green, supply red, BOS amber, CHoCH light) plus a **legend**. Labels like “FVG ↑”, “OB ↓”, “RBR ↑”.
  - Labels never overlap (and never cover the price legend), have a dark background and are at least 11 px (12 px on the phone). On a small chart only the newest 2 BOS/CHoCH are drawn (4 on a wide one); swing labels only for the newest highs and lows, and only for confirmed swings (2 candles on each side).
  - BOS/CHoCH lines run from the broken swing to the break candle.
- **“Why?” panel** on click / tap of a zone or line; the candles involved are marked yellow.
  - FVG: candle 1 and 3 values, gap, impulse body as n × ATR, status open / partly filled % / filled date.
  - BOS: broken level, close of the break candle – “a wick alone does not count”. CHoCH: the swings involved.
  - OB: the last opposite candle (O/H/L/C), the broken level, where it becomes invalid.
  - S&D: pattern, base candles, leg-out strength, number of tests.
  - “Learn more” opens the matching lesson.
- **“Read the chart”**: structure (up / down / sideways) with the last 2 highs and lows, last BOS/CHoCH, nearest zone above and below with range and % distance, and always both a **long reading and a short reading** (what would have to happen, where it would no longer hold). Note “A model's reading – not a signal.” Buttons fill entry / stop of the order form only; the learner confirms.
- **Explain mode “Step by step”**: swings → structure/BOS → FVG → OB → zones with Back / Next (large buttons on the phone), in Live and Replay.
- Settings stored locally in `lw_chart_read`.
- New files: `src/chart-read.js` (pure logic, `tests/chart_read_test.mjs`), `src/trade/chart-read-ui.js`, `src/trade/chart-read-i18n.js` (7 languages), Playwright section `tests/browser_v370.py`.
## v3.6.1 – Toolbar tidy-up, CI green again

- **Drawing toolbar: one button per group.** Before, “Fib” and “Fib▾”, “T” and “T▾”, a trend line button and “Lines▾” stood side by side. Now there is one button each for Lines, Shapes, Fibonacci and Text. It opens a submenu with every tool of the group and shows the tool you chose last there (stored locally in `lw_chart_grp`, listed on “Your data”). Select, Measure, Long and Short stay single buttons. Keyboard shortcuts, drawings and settings are unchanged.
- **CI**: the test “live 1m update builds the current 3m candle” sent a stream message and read the candle 100 ms later. In that time the simulated exchange could answer a heartbeat with its own candle (close 101), so the test sometimes failed. It now sends and reads in the same step. The app behaviour is unchanged: the newest tick wins, as before.
- New `docs/branch-protection.md`: how to make the CI check required before merging into `main`.

## v3.6.0 – Drawing tools

New drawing tools in Practice (Live + Replay), like in a charting app. Everything stays in this browser.
- **Lines:** trend line, ray, extended line, vertical line, horizontal line, horizontal ray, parallel channel (3 points), arrow.
- **Shapes:** rectangle with “extend to the right”, ellipse, brush (freehand).
- **Fibonacci:** retracement and extension (3 points). Each level can be switched on and off.
- **Measure:** Δ price, Δ %, number of candles and duration (exact decimals).
- **Long / Short position:** drag entry, stop, target and the right edge.
  - The box shows CRV (also net of costs), distance in price and in %, risk in USDT and in your own currency, and the quantity.
  - The numbers come from the same engine as the calculator and the order form: account, risk %, fees, slippage and the exchange's quantity step. A unit test and a browser test check that they are exactly equal, for Long and Short.
  - **“Als Übungsorder übernehmen”** fills side, limit price, stop, target and quantity into the order form. Nothing is placed: the learner checks the values and places the practice order.
  - It is a learning aid, not a signal.
- **Text, note, price label.**
- **Editing:**
  - undo / redo (Ctrl/⌘+Z, Ctrl/⌘+Shift+Z or Ctrl+Y, plus buttons);
  - copy / paste (Ctrl/⌘+C / V), duplicate (Ctrl/⌘+D);
  - lock, hide, bring forward / send backward;
  - magnet weak / strong (snaps to the candle's open, high, low or close);
  - style per drawing: colour, width, solid / dashed / dotted, opacity, text size;
  - “show on all timeframes”;
  - object list with show / hide / delete.
- **Phone:**
  - draw with one finger (drag), with a magnifier that shows the exact point and price;
  - handles are at least 44 px;
  - a long press on a drawing opens its menu;
  - the page does not scroll while drawing, and a hint recommends full screen;
  - every button is at least 44 px.
- **Storage:** drawings are saved per market (`lw_drawings_<exchange>_<market>`); each drawing remembers its timeframe.
  - Old drawings (`lw_draw_<exchange>_<market>_<timeframe>`) are moved once and automatically, keeping timeframe and colour. The old keys are removed only after the new store was saved; if the storage is full, they stay.
  - JSON export / import in the object list.
- **Teachers** can attach up to 20 drawings (a JSON file exported in Practice) to a task. Students see them locked, on every timeframe, apart from their own drawings.
- Fix: the chart no longer jumps while drawing. The style panel sits below the chart, and the placing hint sits on the chart.
- New files:
  - `src/trade/draw-core.js` (pure logic, tested by `tests/draw_core_test.mjs`, 103 checks);
  - `src/trade/draw-i18n.js` (7 languages);
  - Playwright section `tests/browser_v360.py`.

## v3.5.0 – Supply & Demand

- **New course stage 5 “Supply & Demand”** after stage 4 (SMC). The old stages 5–7 are now stages 6–8.
  - 7 lessons in 7 languages. Each has: an explanation, 2 pictures (Long + Short) drawn from real candle data with the same detector as the chart overlay (`LearnMath.findSDZones`), a key sentence, a common mistake, 2 quiz questions and its own Replay exercise with the S&D overlay (`ov=d`).
  - Stage test with 9 questions, 4 of them with pictures.
  - **Progress migration:** saved progress, stage tests and the “continue” lesson from the old stages 5–7 move to 6–8 on the first visit (`cv: 2`). Nothing is lost; the migration runs once. Old teacher task links with chapters 5–7 still open the right lesson.
- **Chart overlay “Supply/Demand”** in Practice (Live + Replay):
  - Base of 1–3 candles, then a displacement candle with a body ≥ 1.5 × ATR 14. Zone = base high–low; the proximal edge is drawn as a line.
  - Demand green, supply red. Fresh = strong colour, tested = paler, invalid (close beyond the distal edge) = hidden.
  - Tooltip (hover, or tap on the phone) with pattern, base time, proximal / distal edge, status and “Lernhilfe, kein Signal”.
  - **“Plan”** fills side, limit price (proximal edge) and stop (distal edge ± 0.1 × ATR, at least 1 tick) into the order form with exact tick arithmetic. Nothing is placed: the learner checks the values and places the practice order.
  - Unit tests with fixed candles for RBR, DBR, RBD, DBD, tested and invalid (`tests/sd_zones_test.mjs`).
- **Links:** 8 new lexicon entries (Supply Zone, Demand Zone, RBR, DBR, RBD, DBD, Proximal, Distal) link to the knowledge lesson. The knowledge lesson links to stage 5 and back. New teacher template “Markiere 2 Nachfrage- und 2 Angebotszonen im Replay”.
- New Playwright section `tests/browser_v350.py` (desktop 1440 px and phone 390 × 844 with touch).

## v3.4.2 – Learn course fix

- **Lesson 4.5, Displacement & imbalance:** the practical exercise was a copy of 4.4 (liquidity). It now has its own FVG exercise: “Turn on the FVG overlay. Look for a strong move made of 1–3 large candles. Check: did it leave an FVG? Note whether price came back into the gap within the next 20 candles – without calling it right or wrong.” Its Replay link opens with `ov=f` (FVG overlay only).
- **One exercise per lesson:** before, several lessons shared one template, for example all of stage 3 and five lessons of stage 1. Now every lesson with an exercise has its own task, in all 7 languages (`src/learn/academy-ex.js`).
  - The exercises ask only for indicators the chart really has. For MACD and Bollinger they say so and use EMA / ATR instead.
  - The Replay presets fit each topic, for example lesson 4.8 (premium / discount) now opens with the Structure overlay instead of FVG.
- **New automatic test** `tests/academy_ex_test.mjs` (part of `npm test`, 869 checks). It checks every lesson:
  - no two lessons have the same exercise text, in any language;
  - every text is translated;
  - the Replay link's overlay fits the topic and what the text asks to turn on.
- **Menu:** two menu items could look active at the same time.
  - **Phone:** after tapping the menu button, the item under the finger (for example “Ana sayfa”) kept its hover look next to the current page (“Hesaplayıcı”). Hover effects now apply only to a real mouse.
  - **Desktop:** with the “More” menu open, the More button is no longer marked together with the current item.
  - New Playwright check: exactly one item marked on 126 pages (18 pages × 7 languages), on the phone (touch) and on the desktop.

## v3.4.1 – Security hardening

Security only; there are no feature changes.
- **XSS fuzz test** (`tests/browser_xss_fuzz.py`). It poisons every input that can come from someone else:
  - URL parameters and the hash (63 pages: 21 pages in en, de and ar);
  - every `localStorage` key, including `__proto__` / `constructor` keys;
  - a restored backup;
  - imported journal, account and backup files;
  - a student's result file and result code shown to the teacher.

  Result: there were no findings. On every page the payload stays text: it never becomes HTML, never runs, never adds a `javascript:` link and never pollutes a prototype. A control check confirms that the payload really reaches 21 pages.
- `/.well-known/security.txt` (RFC 9116) with the private reporting link.
- Dependabot for the pinned GitHub Actions and the npm dev dependency.
- `SECURITY.md` describes the new checks.

## v3.4.0 – Quality audit and open items

Lotwise v3.4.0 is a quality release:
- Every function was audited as PASS / FAIL / NOT TESTED, on desktop at 1440 px and on a 390 px phone in portrait and landscape. The results are in `QA_REPORT.md`: 79 functions, before 52 / 24 / 3, after 79 / 0 / 0.
- Every FAIL was fixed in this release.
- Nothing was removed. Storage keys and file formats are unchanged.

### Timeframes
- The same 10 timeframes everywhere: 1m, 3m, 5m, 15m, 30m, 1h, 2h, 4h, 1d, 1w. This covers Live, Replay, the second chart and teacher tasks.
- When an exchange has no native candles for a timeframe, they are built correctly from smaller candles (OHLCV, exact decimals). Weeks start on Monday 00:00 UTC. This works for:
  - REST history;
  - Replay;
  - the REST poll;
  - the live WebSocket stream.
- The chart says when a timeframe is built.
- The unit test `tests/timeframe_test.js` has 242 checks.

### Phone charts
- On Practice, Replay, teacher charts and Markets today:
  - pinch = zoom;
  - swipe = move;
  - double tap = reset;
  - a full-screen button.
- Landscape uses the full width.
- In full screen, the order form becomes a collapsible bar at the bottom, and the Replay controls stay on screen.
- Tap targets for chart tools, indicators and order buttons are now at least 44 px on touch screens.
- New shared helper `chart-touch.js`, plus `trade/chart-mobile.js`.

### CFD brokers
- The chart title now names the real price source: “Prices: Kraken, not from IC Markets – may differ”.
- The broker group in the menu says “prices from Kraken / Hyperliquid, not from the broker”.
- None of the six brokers has a public, keyless price API. The details are in `docs/data-sources.md` and `QA_REPORT.md`.

### Legal
- The placeholder boxes are replaced with “Operator: Lotwise · Contact via the contact page.” in 7 languages.
- New `config/operator.json`. If it is empty, nothing is shown. If it is filled, the address, email or phone appear on the legal page after a build.
- New `LICENSE` (MIT, Copyright (c) 2026 Lotwise).
- Every footer shows “© 2026 Lotwise · MIT” and links to the same repository as the legal page. Before, footers pointed to the old repository.

### Security
- `npm audit`: 0 vulnerabilities.
- New secret scan (`scripts/secret-scan.mjs`) inside `npm test`.
- XSS test cases for the symbol search, journal notes, teacher links, CSV import and news headlines.
- `SECURITY.md` has a new section on these checks.
- The CSP is unchanged: hash-based, on every page.

### Tests
- New Playwright section `v3.4.0 audit` (`tests/browser_v340.py`):
  - timeframes;
  - the CFD source;
  - phone portrait and landscape gestures;
  - full screen and the order bar;
  - 19 pages in landscape, including Arabic;
  - Markets today gestures;
  - XSS.
- The teacher chart has new zoom, reset and full-screen checks.
- Two tests no longer depend on the date or the network:
  - The S&D exercise box stays inside the visible price range.
  - Markets today in the own-currency section now mocks Kraken.

## v3.3.0 – Knowledge centre, part 1

Lotwise v3.3.0 adds a knowledge centre with 24 full lessons in all 7 languages, explanations for trading terms directly where they are used, and a supply & demand drawing exercise in Replay. Nothing was removed; existing storage keys and formats are unchanged (one new additive key, `lw_knowledge`). The plan and inventory written before coding are in `docs/v330-plan.md`.

### Knowledge centre
- New hub `/knowledge/` (en “Knowledge”, de “Wissen”, tr “Bilgi Merkezi”, ar “مركز المعرفة”, es “Conocimiento”, ru “База знаний”, pt “Conhecimento”) and one page per lesson at `/knowledge/<slug>/`, each with canonical, hreflang and sitemap entries. Linked from the navigation (More → Knowledge), the footer and the Learn page.
- 24 lessons in four areas:
  - **Basics:** trading, exchange and broker; CFD; forex; cryptocurrencies; futures and perpetual futures; long and short; market price and order types.
  - **Risk:** leverage, margin, liquidation, stop-loss, take-profit, risk per trade, risk/reward and R-multiple, position size, drawdown and risk of ruin.
  - **Costs:** spread, commission and fees, pip and tick, lot and contract size, slippage, funding, swap and overnight fees.
  - **Supply and demand zones**, built on the owner’s template.
- Every lesson has a difficulty tag and, in this order, the sections definition, core idea, types, chart, steps, worked examples, phases, combination with other tools, common mistakes, risks and sources. The supply and demand lesson has all 11; the other lessons use the ones that apply, and at least six.
- Tables (they turn into labelled rows on phones), own SVG figures drawn from candle data, and worked examples. Every example number is computed with the exact-decimal engine at build time, and the build fails if a number written in the text is wrong.
- Live calculators in the lessons, for example position size, risk/reward, liquidation, margin, pip value, spread, commission, slippage, funding, swap, drawdown and the supply and demand plan. Switching Long/Short mirrors the stop and target, so the plan stays valid.
- One quiz per area with six questions each, including at least two picture questions. The best result is kept.
- A filter by difficulty, a “Mark as done” button and a progress bar on the hub.
- Practice in Replay: lessons link to Replay with the market, timeframe and overlays preset.
- Sources: every lesson lists regulator, exchange or broker documentation. No studies or hit rates are invented.

### Supply and demand zones
- New detector `LearnMath.findSupplyDemandZones` for drop-base-rally (DBR), rally-base-rally (RBR), rally-base-drop (RBD) and drop-base-drop (DBD) zones:
  - a base of 1–3 small-body candles and a strong leg-out;
  - flags for a fair value gap (FVG), a break of structure (BOS) and fresh / tested / used / broken zones;
  - it never reads candles after the current Replay position.
- The lesson presents zones as a reading of the chart, not a fact. It says that institutional orders are **not provable** from prices and that there is **no measured hit rate**. 1–2 % risk per trade is called a common guideline, not advice.
- Worked examples:
  - XAUUSD 1h zone 4040–4046 with a 1.5 buffer and target 4070: direct entry at 4046.0, stop 4038.5, 3.2R, 0.13 lot at 1 % of 10,000, loss at the stop 97.50.
  - 15m confirmation entry at 4049: 2.0R.
  - EURUSD: 0.55 lot, 49.50 at the stop, 2.0R.
- **Drawing exercise in Replay** (BTC and US500): draw a rectangle with the chart’s rectangle tool, then press “Check my zone”. The box is compared with the detected zones with a 50 % overlap tolerance, and the feedback is one of match, too wide, too narrow, offset or miss. “Show the detected zone” draws its lines. Results are kept in `lw_knowledge`.
- There is no keyless DAX/GER40 data source, so the index exercise uses US500, and the lesson explains why.

### Terms where you need them
- Term chips with accessible popovers:
  - Calculator: pip, stop-loss, leverage, margin, lot, contract size, R:R, position size.
  - Brokers: spread, commission, lot, margin, swap.
  - Practice: fees, slippage, funding, liquidation.
  - Journal statistics: R-multiple, drawdown, risk per trade.
- Each popover has a short definition and a “Full lesson →” link. They open with the keyboard (Enter/Space), keep focus inside while open, close with Esc and return focus to the term. On phones they open as a bottom sheet. They work right-to-left and need no inline code under the CSP.

### Search, help and Learn
- Global search has a new “Lessons” group. The help assistant also answers from the lesson summaries, ranked below existing answers.
- The Learn lexicon keeps all 47 terms. The 12 terms that now have a full lesson get a “Full lesson →” link, and Learn shows a card linking to the knowledge centre.
- “My data” backups include `lw_knowledge` (category Learn), and `/storage/` lists it.

### Fixes
- The short (mirrored) version of the confirmation-entry figure now mirrors the zone, entry, stop and target too. Before, it reused the long levels.

### Tests and CI
- New `tests/knowledge_test.mjs`, about 270 checks:
  - the content validator, and proof that it catches empty translations, forbidden phrases, missing sections or sources, and wrong numbers;
  - every example and widget recomputed;
  - hand-written checks of the headline numbers and the quiz answers;
  - detector results on every lesson figure, a no-look-ahead check, and all exercise feedback cases;
  - the backup roundtrip, and no forbidden phrases in any of the 175 rendered pages.
- New Playwright section `v3.3.0 knowledge`:
  - the hub and 24 lessons × 7 languages at 390 and 1440 px, with no page errors, no horizontal overflow and correct RTL;
  - the filter, quiz scoring and best result, progress, the backup roundtrip and the widgets;
  - popovers by keyboard and touch on all four pages in en/de/tr/ar;
  - the drawing exercise (match and too wide) and the practice links;
  - search and the lexicon links.
- `scripts/check-sources.mjs` re-checks every source link in CI. 404/410 fail; timeouts and blocked requests are only reported.
- Service worker cache `lotwise-v3.3.0`, with the knowledge files precached.

## v3.2.1 – Security hardening

Lotwise v3.2.1 is a security release. It changes no features, storage keys or data formats; existing journals, practice accounts, Learn progress and backups keep working. Imported files are now cleaned before they are used, so a crafted file can no longer run code in the app.

### Security
- **News links (high):** headline links are only used when they are `http(s)` URLs; anything else (for example `javascript:`) is shown as plain text, in the browser and in the news bot. The bot strips HTML and control characters from titles, enforces length limits, validates the whole `data/news.json` against a strict schema and **fails closed** (it keeps the previous file and the workflow fails) when anything is wrong.
- **Imported data (medium):** journal exports, “My data” backups, practice account files, Learn progress and stored data are cleaned before use: ids must be simple tokens, sides are LONG/SHORT, rule breaks, psychology tags and feelings must be known values, `__proto__` / `constructor` / `prototype` keys are dropped, nesting depth, string length and trade count are capped. Imports larger than 10 MB are refused without being read. Statistics use prototype-free maps, so odd setup or tag names can no longer break the dashboard.
- **Content-Security-Policy on every page** (all 7 languages, generated at build time with script hashes): `default-src 'self'`, no `unsafe-inline` / `unsafe-eval` for scripts, an exact list of the market, currency and exchange hosts in `connect-src` (including the WebSocket streams), `img-src 'self' data: blob:`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-src 'none'`, `upgrade-insecure-requests`. Plus `<meta name="referrer" content="strict-origin-when-cross-origin">`.
- **External links** open with `rel="noopener noreferrer"`; inline event handlers were removed.
- **Framing:** Lotwise pages hide themselves when shown inside another site’s frame (meta CSP cannot set `frame-ancestors`).
- **Service worker:** only same-origin requests are handled and only successful same-origin responses are cached; third-party responses are never stored. Cache `lotwise-v3.2.1`.
- **Published files:** the old v1.4 web copy inside the iOS project and the Android `.aab` are no longer in the repository (both are build outputs; see `apps/README.md` and `STORE.md` for how to regenerate them). The source copies under `/src/` redirect to the real page, and the legacy `/redirect-old/` pages do nothing on this site. A new `pages.yml` workflow can publish an allowlisted site (SHA-pinned actions, least privilege) once the repository’s Pages source is switched to “GitHub Actions”.
- **CI:** new `ci.yml` runs the unit tests, the news validator, the site allowlist check and the full browser suite on every push and pull request. All workflow actions are pinned to commit SHAs with minimal permissions.
- **Android App Links:** `assetlinks.json` lists only real certificate fingerprints.
- **Privacy page** (7 languages) now names exactly which hosts each page contacts and when.
- **`SECURITY.md`** explains how to report a vulnerability privately.
- CSV exports guard against spreadsheet formula injection.

### Tests
- New `tests/csp_test.mjs` (CSP present and hash-correct on every page, no inline handlers, external links hardened), sanitizer and prototype tests for journal, practice and news, and a news validator test.
- The browser suite runs with the CSP enforced and fails on any CSP violation; it no longer rewrites the tracked `tests/_results/providers.json`.

## v3.2.0 – Journal, academy, trust

Lotwise v3.2.0 turns the journal into a dashboard, rebuilds Learn as an academy with exercises, makes every price and headline say where it comes from and how old it is, and adds plain-language pages about what Lotwise is, what it stores and what it is not. Nothing was removed; storage keys and formats are unchanged (one new additive key, `lw_learn_last`).

### Journal dashboard
- Key numbers on top: total PnL (plus a line in your own currency when one is set), win rate, profit factor, average R-multiple and max. drawdown. Every number has a “?” popover with a plain explanation and a link to the lexicon or the matching Learn chapter.
- Equity curve with drawdown shading (account size + cumulative result; cumulative R when no account size was entered).
- **Fix: max. drawdown** was measured against the PnL sum and could show nonsense such as 423.5 % on the sample data. It is now measured against the account equity at the previous high (6.75 % on the same data), or in R when no account size exists. Covered by unit tests.
- Rule breaks: count, list and R impact (sum of R of those trades minus what the same number of trades without any rule break averaged).
- Psychology tags with count and average R; per-strategy table (trades, win rate, avg R, PF, net, sum R). On phones the table becomes stacked rows with labels; readable at 360/390 px.

### Learn academy
- Overview: overall progress, “Continue where you left off” (`lw_learn_last`), a beginner path 1 → 7, and stage cards with a progress ring, status (new / in progress / done / test passed) and a “recommended” marker.
- Uniform lesson layout: explanation, figures, takeaway, typical mistake, a comprehension question, the quiz, and a **practical exercise** with a “Practice in Replay” deep link that presets market, timeframe and chart overlays (`/trade/?from=learn&ch=…&sym=…&tf=…&ov=…&mode=replay`). Learn overlays chosen by the link are not saved as your preference.
- All existing chapters, figures, quizzes and stage tests are kept.

### Markets and news
- Uniform market cards: source, “Updated hh:mm” in local time, a stale marker (no new price for 2 h, or the page was not refreshed for 10 min), an error message naming the source, and a retry button. No spinner stays forever.
- New reference cards for EUR/USD, GBP/USD, USD/JPY, US500 and NAS100 from the v3.1 keyless sources (Kraken, Hyperliquid xyz), labelled as reference prices.
- News cards: source, relative and absolute time, original link (`rel="noopener"`, external icon), an “Older than 24 h” marker, mobile layout and a clear error state.

### Trust pages (7 languages, sitemap + hreflang)
- `/about/` – what Lotwise is and is not; virtual trading explained (practice, replay, CFD reference prices, why real trading differs).
- `/faq/` – answers based on what the app actually does, with a button that opens the help assistant.
- `/storage/` (“Your data”) – a live count of Lotwise entries in this browser, every `localStorage` key per feature, what is never uploaded, export / import / delete via “My data”, and the data sources (from `docs/data-sources.md`).
- `/legal/` – disclaimer, no investment advice, risk warning for leverage and CFDs, no affiliation with brokers or exchanges, licences. There is no licence file and no published operator information in the repository, so both are **clearly marked placeholders** instead of invented details.
- Linked from the footer, the “More” menu and the homepage trust row; contact and privacy pages use the same card design and share a “More about Lotwise” block with the new pages.
- “My data” gained **Delete all Lotwise data** (with confirmation; removes only `lw_` / `tc_` keys).

### Smaller changes
- Help assistant matches questions in Arabic, Spanish, Russian and Portuguese too (page-language synonyms, Arabic letter variants, question words ignored) and refuses buy/sell/signal requests in all 7 languages. Unit tests per language.
- The “new address” banner only appears for visitors coming from the old host (or with `?migrate=1`) and is more compact.
- New app icon, favicons (SVG, 32 px, `favicon.ico`), PWA and native app icons, splash screens and Open Graph images in the v3 palette, generated locally from SVG (`scripts/gen-brand-images.py`).
- Tap targets of at least 40 px on touch devices (tour buttons, calculator toggles, chart options, Pro tabs, source links).
- `/brokers/`: the compatibility table keeps its header row and provider column visible while scrolling on phones.

### Tests
- New Playwright section `tests/browser_v320.py`: journal metrics on a seeded set at 390/1440 px, academy progress / continue / replay deep link, market and news stale and error states with mocked failures, every new page × 7 languages × 390/1440 (no page errors, no overflow, RTL), help assistant in 7 languages, migration banner logic, and v3.1.0 data intact after the upgrade.

### Meta
- Version and service worker cache `lotwise-v3.2.0`.

## v3.1.0 – Brokers & markets

Lotwise now covers CFD and forex practice next to crypto. CFD and forex brokers are **profiles with neutral reference prices** – Lotwise never connects to a broker, never sees an account and never sends an order. Every CFD price is labelled “Reference price (source X), not your broker's feed – spread/commission are simulated from the broker profile”. Lotwise is not affiliated with any broker or exchange.

### Symbols across asset classes
- 24 CFD/forex symbols: 12 forex pairs (EURUSD, GBPUSD, USDJPY, USDCHF, USDCAD, AUDUSD, EURGBP, EURJPY, EURCHF, EURAUD, EURCAD, AUDJPY), gold and silver, US and UK oil, US500, NAS100, JP225 and five US shares (AAPL, TSLA, NVDA, MSFT, AMZN).
- Symbol search on `/trade/` across all providers: type “gold”, “eur” or “btc” and pick any crypto exchange or CFD broker that lists it. Keyboard friendly (arrows, Enter, Esc).
- US30, GER40 and UK100 are not offered: no keyless public source could be verified. They are listed as missing on `/brokers/` instead of being approximated.

### Broker profiles
- IC Markets, Pepperstone, VT Markets, Exness, FP Markets and XM, each with two account types (`src/brokers-data.js`). Contract size, minimum lot, lot step, published spreads, commission per lot and side, leverage, stop-out level, account currencies and trading hours.
- **Every value has a source URL and a check date.** Values we could not read on the broker's own pages are shown as “not verified” and never guessed; where a calculation needs one, a clearly labelled common default is used and named next to the result.
- Not added because their data is not publicly readable: Admirals (HTTP 403), OANDA (tables filled by script), IG (login / region pages), Plus500 (HTTP 403).
- Swap (overnight fee) is shown as “not modelled”.

### Calculator: new “CFD / Forex” tab
- Broker + account + symbol → lots, with exact decimal arithmetic throughout: contract size, pip/point value, conversion into the account currency, rounding down to the broker's minimum lot and step (and the real risk after rounding), margin by leverage (ESMA retail, broker maximum or custom), spread and commission in money and in R, loss at stop including costs, R:R and stop-out level.
- Warnings when even the minimum lot exceeds the chosen risk, when a value is not verified, or when no spread is published (your own spread can be entered).
- “Practise this trade” opens `/trade/` with broker, account, symbol, side, stop, target and lots filled in. Deep link: `/calculator/#cfd` and `?broker=&acct=&sym=&entry=&stop=…`.
- The futures/crypto calculator and the Pro tab are unchanged.

### Practice (`/trade/`): CFD paper trading
- Pick a CFD broker in the exchange list: bid/ask from the profile spread (or your own spread per broker/account/symbol), commission per lot and side, slippage setting, lot sizing with the broker's min/step, trading hours (orders are refused while the broker is closed), separate virtual CFD accounts for Live and Replay.
- Live: reference prices over WebSocket (Kraken v2 for forex, Hyperliquid xyz for everything else). Replay works on all CFD symbols (Kraken keeps the last 720 candles per timeframe, Hyperliquid xyz up to 5000).
- Crypto practice is unchanged; the crypto accounts are not touched when you only use CFDs.
- Fix: position buttons (close, edit SL/TP) acted on a stale account after stepping back in Replay.

### New page `/brokers/` (7 languages)
- Compatibility table for all 8 crypto exchanges and 6 CFD brokers × chart, timeframes, live updates, paper trading, replay, calculator, symbol search, trading hours and data source. ✅ works, ⚠️ works with limits (with the reason), ❌ not available, — not needed.
- **The table is generated, not typed:** `tests/browser_v310.py` records a result per provider × feature against mocked prices (`tests/_results/providers.json`), `tests/live_sources_smoke.py` records one real request per data source (`tests/_live/sources.json`), and `scripts/provider-status.mjs` builds `provider-status.js` from both. It refuses to build if any test failed; `npm test` fails if the file is out of date.
- Broker profiles with every source link and check date, the not-added brokers with reasons, data sources, and a not-affiliated note. Linked from the header “More” menu, the footer, Markets, the practice CFD info and the calculator. Sitemap and hreflang for all 7 languages.

### Data sources
All public, keyless and called directly from the browser (details in `docs/data-sources.md`):

| Source | Used for | Live check |
|---|---|---|
| Kraken spot REST + WebSocket v2 | Forex reference prices, history, conversion | ✅ |
| Hyperliquid `xyz` (HIP-3) REST + WebSocket | Metals, oil, indices, shares | ✅ |
| Frankfurter (ECB) | Missing currency conversions (daily) | ✅ |
| Pyth Benchmarks / Hermes | evaluated, not used (unreachable in the live check) | ❌ |
| Pyth Pro | not used (needs an API key) | – |

### Per-provider status (from the automated tests)

| Provider | Chart | Timeframes | Live updates | Paper trading | Replay | Calculator | Symbol search | Trading hours | Data source (live check) |
|---|---|---|---|---|---|---|---|---|---|
| Binance | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — | ⚠️ |
| OKX | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| Bybit | ⚠️ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | — | ✅ |
| Bitget | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| Gate | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| MEXC | ⚠️ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | — | ✅ |
| BingX | ⚠️ | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | — | ✅ |
| Hyperliquid | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| IC Markets | ⚠️ | ✅ | ✅ | ⚠️ | ⚠️ | ✅ | ✅ | ⚠️ | ✅ |
| Pepperstone | ⚠️ | ✅ | ✅ | ⚠️ | ⚠️ | ✅ | ✅ | ⚠️ | ✅ |
| VT Markets | ⚠️ | ✅ | ✅ | ⚠️ | ⚠️ | ✅ | ✅ | ⚠️ | ✅ |
| Exness | ⚠️ | ✅ | ✅ | ⚠️ | ⚠️ | ✅ | ✅ | ⚠️ | ✅ |
| FP Markets | ⚠️ | ✅ | ✅ | ⚠️ | ⚠️ | ✅ | ✅ | ⚠️ | ✅ |
| XM | ⚠️ | ✅ | ✅ | ⚠️ | ⚠️ | ✅ | ✅ | ⚠️ | ✅ |

Reasons for ⚠️/❌:
- Data source (live check) – Binance: Live check failed from our test machine (Binance USDT-M REST, Binance WebSocket). This is often a regional block and may work for you.
- Chart – Bybit, MEXC, BingX: Chart history is borrowed from OKX; live prices come from this exchange.
- Replay – Bybit, MEXC, BingX: No public candle history from the browser, so Replay is off. Lotwise suggests another exchange.
- Chart – IC Markets, Pepperstone, VT Markets, Exness, FP Markets, XM: Prices come from a neutral reference source, not from the broker.
- Paper trading – IC Markets: Spread published for 4 of 24 symbols – the rest uses 0 or your own value.
- Paper trading – IC Markets: Commission verified for 17 of 24 symbols – the rest uses 0 or your own value.
- Replay – IC Markets, Pepperstone, VT Markets, Exness, FP Markets, XM: Forex replay only covers the last 720 candles per timeframe (Kraken).
- Trading hours – IC Markets: Broker trading hours known for 19 of 24 symbols – common market hours for the rest.
- Paper trading – Pepperstone: Spread published for 2 of 24 symbols – the rest uses 0 or your own value.
- Paper trading – Pepperstone: Commission verified for 18 of 24 symbols – the rest uses 0 or your own value.
- Trading hours – Pepperstone, VT Markets, Exness, FP Markets, XM: Broker trading hours known for 0 of 24 symbols – common market hours for the rest.
- Paper trading – VT Markets, Exness: Spread published for 1 of 24 symbols – the rest uses 0 or your own value.
- Paper trading – VT Markets: Commission verified for 16 of 24 symbols – the rest uses 0 or your own value.
- Paper trading – Exness: Commission verified for 15 of 24 symbols – the rest uses 0 or your own value.
- Paper trading – FP Markets: Spread published for 8 of 24 symbols – the rest uses 0 or your own value.
- Paper trading – XM: Spread published for 0 of 24 symbols – the rest uses 0 or your own value.
- Paper trading – XM: Commission verified for 0 of 24 symbols – the rest uses 0 or your own value.

### Help, search and lexicon
- Help answers (7 languages): which brokers are supported and whether prices are from my broker, how lots are calculated, how spread/commission/swap are handled, why a CFD order is refused (trading hours).
- Global search: `/brokers/`, “CFD / forex calculator” and “Practise CFDs and forex”.
- Lexicon A–Z (7 languages): Pip, Lot, Contract size, Spread, Commission, Swap, Margin, Trading hours.

### Storage
- New keys only: `lw_acc_cfd_live`, `lw_acc_cfd_replay` (virtual CFD accounts), `lw_cfd_spread` (your own spreads), `lw_cfd_calc` (calculator CFD tab). Existing keys and formats are unchanged; “My data” backup/restore includes the CFD accounts.
- Service worker cache `lotwise-v3.1.0`; Kraken hosts are never cached.

### Known limits
- Reference prices are not a broker's quotes; spreads are taken from published (often minimum or average) values.
- Swap and public holidays are not modelled. P&L conversion uses the current reference rate.
- Bybit, MEXC and BingX have no public history from the browser, so Replay is not available there (unchanged).

### Tests
- New: `tests/brokers_data_test.js`, `tests/cfd_math_test.js`, `tests/cfd_paper_test.js`, `tests/refdata_test.js`, `tests/provider_status_test.mjs`, `tests/browser_v310.py` (every provider with mocked prices, closed markets, replay, calculator, search, `/brokers/` in 7 languages at 390/1440 px, RTL), `tests/live_sources_smoke.py` (one live request per source).
- Existing suites green at 390/768/1440 px, Arabic RTL, no page errors.

## v3.0.0 – Design & navigation

### New corporate design on every page
- One token system in the new shared stylesheet `lotwise-theme.css`, built on exactly five brand colours: `#101412` (background), `#153D2B` (surfaces / active), `#35C982` (primary, active navigation, positive values), `#A1AAA3` (secondary text) and `#F2F4F2` (headings). Only the neutrals that are needed are derived from them (surface steps, borders, body text). Red stays for losses, short and errors; amber stays for warnings.
- The old blue/purple accents were replaced in all pages and widgets: calculator, practice (Live + Replay), journal, Learn course and chapters, markets, news, Pro data, teacher mode, contact, privacy, 404, the help widget, search, “My data”, tours, banners and notices. Chart drawing colours that are stored with saved drawings, indicator colours, and the colours the Learn figures describe in their text were deliberately left unchanged.
- Matte look: no gloss, no heavy gradients, no neon. Unified buttons (primary, secondary, ghost, danger), cards, badges, tabs, forms and tables. Text meets WCAG AA contrast. Animations respect `prefers-reduced-motion`.
- System font stack only. No web fonts and nothing loaded from a CDN.

### New homepage
- Hero “LOTWISE – Learn. Practice. Improve.” (the brand line stays in English) with the sub-line “Learn trading. Without risking real money.” in all 7 languages. Three calls to action: practise for free (→ `/trade/`), learn trading (→ `/learn/`) and open the calculator (→ `/calculator/`).
- Trust row: free, no login, no API keys, data stays in your browser, no signals.
- Four feature cards, each with its own small UI or SVG visual: position-size calculator and risk, paper trading with virtual money, historical chart replay, and journal and analysis.
- The experience picker, first-steps checklist, Pro card, Learn course card and teacher card stay on the homepage, ordered by experience level as before.

### Calculator moved to `/calculator/`
- The position-size calculator (incl. Pro tab and the 12 lessons) now lives at `/calculator/` in all 7 languages (`/de/calculator/`, `/tr/calculator/`, …), with canonical, hreflang and sitemap entries.
- Old deep links keep working: the homepage forwards calculator URLs (`/?pair=ETH`, `/#pro`, `/#lesson6`, `/de/?pair=XAU&entry=…`, `?tour=1`, …) to `/calculator/` with all parameters and the hash preserved. Homepage links (`/#my-data`, `?level=1`, `?steps=1`) stay on the homepage. Help answers, search results, checklist steps, market cards and Pro links point to the new address.

### Navigation
- New header on every page: logo, main navigation Home · Trade · Learn · Journal · Markets · News · For teachers · Contact (translated), a “More” menu with Calculator, Pro data and Privacy, plus search, “My data”, language and currency. The current page is marked (`aria-current="page"`, in green).
- Mobile and tablet (≤ 1199 px): compact header with search, “My data” and a menu button. The menu opens as a side panel with large tap targets, the active item marked, and language and currency at the bottom. It works with the keyboard (focus moves into the menu and is kept there, Esc closes it, focus returns to the button), has dialog semantics for screen readers, and opens from the left in Arabic (RTL).
- The header currency select now shows only the short code (e.g. “TRY”); the full state (“TRY – rate not available”) is in the tooltip and the accessible name. This fixes the cut-off label on small screens.

### Loading and error states
- New shared module `lotwise-state.js` (7 languages): a spinner while loading, then, after a timeout, a plain-language message (“Data currently unavailable – OKX / Binance is not responding.”) with a “Try again” button. There are no endless spinners any more.
- Markets: 6 s timeout per request, cards load in parallel, and each card and the correlation box gets its own error state with retry. News: timeout plus an error state with retry; outdated news shows the time of the last update. Pro data: unavailable sections offer “Try again”, and spinners that are still running are replaced after 15 s. Practice: a load error shows an error state with retry over the chart.
- Practice: when the chosen exchange has no Replay, the note now names an exchange that has it, with a one-click switch (“Use OKX for Replay”).

### Unchanged
- No storage keys or formats changed. Data from v2.2.0 (journal, practice accounts, Learn progress and plan, settings) is used as is. A browser test seeds real v2.2.0 data and checks that it is untouched.
- No features or content removed. All calculations, texts and disclaimers are the same.

### Tests
- New `tests/browser_v300.py`:
  - all 18 pages × 7 languages at 390 and 1440 px (no page errors, no horizontal overflow, full header);
  - 360, 768 and 1024 px on key pages;
  - palette tokens;
  - desktop and mobile navigation reachability (incl. Calculator and Pro), active state, keyboard and RTL;
  - old deep links;
  - homepage content in 7 languages;
  - error states with mocked failing and hanging APIs;
  - the replay suggestion;
  - v2.2.0 data preservation.
- `tests/browser_test.py`: calculator URLs moved to `/calculator/`; each section now runs isolated, so a crash counts as a failure without stopping the run; `LW_ONLY=<name>` runs selected sections locally.
- Service worker cache `lotwise-v3.0.0`.

## v2.2.0

### Own currency (display & input)
- All calculations stay **internal in USDT/USDC with exact decimals**; the chosen currency is only used for input and display. Journal, practice accounts, teacher mode and result files keep storing/showing USDT.
- New setting **“My currency”** in the header next to the language select and in the **“My data”** panel (`localStorage` key `lw_currency`). The setting is part of the one-file backup (export/import in “My data”). Offered: USD, EUR, TRY, GBP, CHF, BRL, AED, SAR, EGP, RUB, PLN, INR, plus **“Show USDT only”**. Currencies without a public rate source are greyed out with “Rate not available” (currently SAR and EGP).
- Defaults until the user chooses: de → EUR, tr → TRY, pt → BRL, es → EUR, en → USD, ru → RUB (USD if no RUB rate), ar → a short picker banner instead of a guess.
- Every converted value comes with **rate · source · time** (e.g. “1 USDT ≈ 34.12 TRY · Binance · 10:42”) and a one-time notice “Conversion is approximate; your exchange calculates in USDT.” Rate older than 15 min → “rate outdated”; older than 24 h → conversion switched off, USDT only.

### Rate sources (public, no API key)
- Order: **Binance spot → OKX spot → ECB (Frankfurter)**, per currency, using only pairs that were checked to exist:
  - Binance (`data-api.binance.vision/api/v3/ticker/price`, one batch request): `USDTTRY`, `USDTBRL`, `USDTPLN`, `USDTRUB`, `USDTAED`, `EURUSDT` (inverted), `GBPUSDT` (inverted). No `USDTINR`, `USDTEGP`, `USDTCHF`, `USDTSAR`.
  - OKX (`www.okx.com/api/v5/market/ticker`): `USDT-USD`, `USDT-EUR`, `USDT-TRY`, `USDT-BRL`, `USDT-AED`.
  - ECB reference rates via Frankfurter (`api.frankfurter.dev/v1/latest?from=USD`): USD, EUR, TRY, GBP, CHF, BRL, PLN, INR – shown with the hint “USDT ≈ USD assumed”. No AED, SAR, EGP, RUB.
- `sessionStorage` cache for 10 minutes, at most one refresh round per minute (max. one request per source), 7 s timeout. A failing source falls through to the next; if all fail, old rates keep their old timestamp (and age into “outdated”/off) – otherwise USDT only, no error dialogs. No rates are fetched while “USDT only” is selected.
- Privacy page (7 languages) names the three sources in a new section “Exchange rates for My currency”. The site has no CSP, so nothing to update there; the service worker treats the new hosts as network-only.

### Where the currency appears
- **Calculator**: account size and risk amount can be entered in USDT or own currency (`USDT | TRY` toggle, remembered); the input is converted to USDT before the engine runs, so the position size is identical. Result shows loss at stop, profit at TP, position value and margin (with leverage) in own currency, plus ≈ USDT under the inputs.
- **Practice**: equity, free balance, result and uPnL get a smaller second line in own currency (not in teacher tasks, not for USDC markets).
- **Journal**: total, average result and risk get a second line; the **weekly review** gets a “Result (USDT)” total with a second line. R values (incl. insights, which are R only) stay unchanged; storage stays USDT.
- **Pro calculator**: loss at stop and total net (take-profits), notional and total risk (scaled entries) and total portfolio risk get a second line.
- **Markets**: optional toggle “Also show prices in {currency}”.
- **Gold**: XAU card shows the price **per gram** = ounce / 31.1034768, labelled “Gram of gold (calculated from XAU/USDT, not a jeweller’s/bank price)”.
- Formatting with `Intl.NumberFormat` per locale (Latin digits in Arabic), amounts wrapped in `<bdi dir="ltr">` for correct RTL.
- Help assistant knows the feature (“Can I see amounts in my own currency?”, steps + button to “My data”); global search has “My currency”; the calculator tour mentions the currency switch.
- New module `src/lotwise-currency.js`; all new strings in all 7 languages.
- Tests: `tests/currency_test.js` (conversion round-trips, rounding, formatting, stale/off, gram, defaults, source fallback order, cache and rate limit, i18n completeness); Playwright with mocked rates: TRY/EUR input gives the same size as USDT, Practice, Journal, weekly review and Pro calculator show both values, picker in the My data panel, currency setting survives backup export → import, failing sources → USDT only without errors, stale/old cache, ar RTL, 390 px, no console errors.
- Version and service worker cache `lotwise-v2.2.0`.

## v2.1.0

### Everything usable and connected
- New shared layer for every page (`src/lotwise-guide.js`, logic in `src/lotwise-guide-core.js`, texts in `src/lotwise-guide-i18n.js` – 265 strings in 7 languages). It only adds guidance and links between existing features; the calculator, Practice, Journal, Learn, Markets, News, Pro and Teacher pages keep working as before. No server, no API keys, no new network requests, all data stays in `localStorage`.

### Experience picker and first steps (homepage)
- First visit: “How much experience do you have?” – **Beginner**, **Intermediate** or **Pro** (`lw_experience`). It only changes the **order** of the homepage (Learn first for beginners, Practice + Journal for intermediate, Pro data first for pros); every feature stays available, and the level can be changed any time (homepage or “My data”).
- **First steps** checklist with 7 steps (calculate a position size, practice trade with a stop-loss, journal a trade with note and checklist, open the statistics, pass a Learn stage test, write a trading plan, make a backup). Steps tick themselves from the data already in the browser (e.g. a practice trade with SL, a passed stage test, a saved plan); progress “x of 7 done”; can be hidden and shown again.

### Guided tours
- Short tours on Calculator, Practice, Journal, Markets, News, Pro, Teacher and Learn (4–7 steps each). The current element is highlighted, the step box never covers it and always stays inside the screen (also at 390 px and in Arabic RTL). Next / Back / End, arrow keys (mirrored in RTL), Esc; focus moves into the step.
- Offered once on the first visit (“Start tour” / “No thanks”, remembered per page); afterwards the “How it works” button under the page title starts it again. `?tour=1` starts a tour directly (used by the help assistant and search).

### Connections between features
- **Calculator → Practice**: “Open in Practice” takes exchange, market, side, stop-loss, take-profit, size and leverage to /trade/ (notice “From the calculator: …”). **Calculator → Journal**: “Add to journal” opens a prefilled journal entry.
- **Practice → Journal**: “To journal” on every closed practice trade prefills the journal with entry, stop, exit, size and time; it is saved with the **source “Practice”**. The journal list and statistics have a filter **All / Real / Practice**.
- **Journal → Replay**: “View in Replay” opens /trade/ in Replay at the entry time (20 candles before) with entry, stop-loss, take-profit and exit drawn as lines and the entry time marked. If the exchange of the trade has no history API, another exchange is used and the notice says so.
- Journal setups and rule breaks link to the matching **Learn chapter** (e.g. “Moved SL” → 6.1, FVG setup → 4.6). Every Learn chapter has **“Apply now”**, which opens the place where the chapter is used (calculator, Practice/Replay, overlay, Markets, Pro, Journal, weekly review).
- **Markets** cards have “Practice on chart”; **Pro** has “Open in calculator” and “Practice on chart” for the selected market.

### Insights and weekly review (journal)
- **Insights from your trades** in the statistics: appear from **10 closed trades** (before that: “Insights appear from 10 closed trades. You have n.”). Purely descriptive comparisons of the user’s own trades, each with its trade counts: rule break vs. without (avg R), loss clusters by hour, fully ticked checklist vs. not, feeling, best vs. weakest setup, trades after a loss on the same day. No recommendations, no forecasts.
- New tab **Weekly review**: trades, sum in R, rule breaks (with Learn links), best and worst trade, days on which the daily limit was kept (max. 2 losses and not below −2 R), previous/next week, and “**What do I take away?**” saved per week in the journal store. Monday–Wednesday after a week with trades a short notice links to the review once per week.

### Empty states and sample data
- Empty Journal, statistics, weekly review, Practice journal, Pro journal and Teacher review show a short explanation, the next step and **“Load sample data”**.
- Sample data (24 journal trades, 8 practice trades, 20 Pro-journal trades, a sample class) is stored in **separate keys** (`lw_sample_*`), marked with a banner and “Sample” tags, never mixed with real data, never exported in a backup and removed everywhere with **one click** (“Remove sample data”). Saving the first real trade leaves sample mode.

### Help assistant and global search
- The help assistant knows every feature: Teacher mode, Pro data, chart tools, Pro calculator, CSV import, tours, My data/backup, sample data, weekly review, insights, search and the calculator ↔ Practice ↔ Journal connections – each answer in 2–4 numbered steps with a button to the place.
- **Global search** in the header of every page (magnifier or the `/` key): pages, features, all 44 Learn chapters and the lexicon in the current language (English terms also match), grouped results, arrow keys + Enter, Esc. The index is generated at build time (`scripts/gen-search-index.mjs` → `src/search-data.js`) and searched locally.

### My data
- “**My data**” button in the header of every page: what is stored in this browser (by category), **Export everything** into one file (`lotwise-backup-YYYY-MM-DD.json`: journal, practice accounts, learning progress, plan, drawings, teacher, Pro journal, settings), **Import file** (the new backup and the older journal, learning-progress, plan and practice-account files), clear notice that data leaves the device only through this file.
- Reminder after **14 days** without a backup (“Export now” / “Later”, snoozes 3 days). The journal’s existing 7-day banner stays, and is not shown for sample data.

### Tests
- Unit tests: `tests/guide_core_test.js` (insights only from 10 trades and their averages/counts, weekly review, backup collect → restore round trip, older file formats, 14-day reminder, search index and folding of accents/Turkish letters, checklist auto-ticks, sample data separation and removal, journal → Replay parameters, every Learn chapter has an “Apply now” target), `tests/guide_i18n_test.js` (all keys in 7 languages, same placeholders, tours 4–7 steps, no signal/promise wording); `help_test.js` checks every new feature answer, its steps and its link.
- Playwright: new-user flow (experience picker → calculator → “Open in Practice” → practice trade with SL → “To journal” → statistics → checklist 4 of 7 → Replay from the journal with markers), global search, My data export + import into a fresh browser + old journal export, backup reminder, insights only from 10 trades with checked numbers, weekly review + notice on a Tuesday, empty states + sample data removal, every tour clicked through (no overlap, inside the screen, keyboard), Arabic RTL tour/search/My data, and all 17 pages × 7 languages at 390 px without overflow or page errors.
- Version and service worker cache `lotwise-v2.1.0`.

## v2.0.0

### Pro area – data and tools for experienced traders
- New page **/pro/** (“Pro data”, 7 languages, in the header of every page, in sitemap with hreflang, own Open Graph image `img/og-pro.png`). Markets: BTC, ETH, SOL, XRP, BNB, DOGE, gold (XAU) and silver (XAG) USDT perpetuals. Only data and tools – no signals, no buy/sell recommendations, no market judgements, no forecasts.
- Everything runs in the browser against **public** exchange endpoints (no server, no API keys). Max. 1 request per second per exchange (queue), results cached in `sessionStorage` with timestamp, auto-update every 60 s plus “Update now”. Every number shows **source and time**; a failed source shows “Data currently unavailable” (7 languages) and is never replaced by older data. A source that just failed is not asked again before the next refresh.
- **Funding comparison** across OKX, Bybit, Binance, Bitget, Gate and Hyperliquid: rate per period, the **correct interval** per market (from the API where available – e.g. Bybit `fundingInterval`, Binance `fundingInfo`, Bitget `fundingRateInterval`, Gate `funding_interval`; Hyperliquid documented 1 h), annualized rate (rate × payments per year, no compounding), next funding in local time (UTC on hover), a matrix for all markets and a 7-day history chart per exchange.
- **Open interest**: current value from OKX (contracts, coins, USD); 1 h / 24 h change and 7-day chart from Gate `contract_stats` (hourly).
- **Long/short ratio** (accounts) with a plain explanation; Gate hourly history, fallback Bitget. OKX Rubik statistics were requested but send no CORS header, so browsers cannot read them – documented on the page.
- **Liquidations**: latest filled liquidation orders from OKX (largest, sums for 1 h / 24 h, covered time span shown) plus Gate hourly long/short liquidation sums; an honest note that public feeds are incomplete.
- **Basis**: perpetual vs. spot (OKX) and quarterly futures vs. index with annualized basis (BTC, ETH, SOL – OKX lists quarterly futures only for these).
- **Volatility**: ATR(14) on 1 h / 4 h / 1 d and realized volatility 7 / 30 days (annualized). Candles: OKX, fallback Bybit, then Binance; only closed candles are used.
- **Correlation matrix** 30 / 90 days of daily returns incl. gold and silver (blue = moves together, orange = opposite); click a cell for the scatter plot with r.
- Every metric has a “?” with a short explanation and a link to the new Learn lexicon entries (Annualized funding, Basis, Correlation, Fibonacci, Liquidation, Long/Short Ratio, Open Interest, Realized volatility; lexicon now sorted A–Z with anchors `#lex-…`).

### Chart tools on /trade/
- Drawing toolbar: horizontal line, trendline, rectangle, Fibonacci (0 / 0.236 / 0.382 / 0.5 / 0.618 / 0.705 / 0.79 / 1) and text; select, move, recolour (6 colours), delete, delete all. Saved per exchange, market and timeframe in `localStorage` (the same drawings appear in Live and Replay).
- Indicators, all **off by default**: EMA 20 / 50 / 200, VWAP (resets 00:00 UTC), RSI 14 and ATR 14 strips.
- **Second chart** with a higher timeframe (15m / 1h / 4h / 1d). In Replay it shows only candles complete at the current replay time; the forming candle is built from the visible candles only – no future data.
- Keyboard shortcuts B (long), S (short), Space (play/pause), → (next candle), Esc, H (horizontal line), ? (list) – ignored while typing in a field.
- Drag the SL/TP lines on the chart; the new value is applied only after **Apply** (Discard restores it).

### Pro calculator (tab on the calculator page)
- Up to 4 take-profits with share per TP: weighted R:R and profit per TP after fees; up to 4 scaled entries with average entry, size and risk; ATR stop helper (loads ATR(14) with source); portfolio risk across open positions with a hint when two markets correlate above 0.7 (90 days). Exact decimal arithmetic (`src/pro-calc.js`).
- Homepage card “For experienced traders: Pro data, chart tools, pro calculator →” (7 languages).

### Pro journal (tab on the journal page)
- **CSV import** for Binance Futures (trade history), Bybit (closed P&L), OKX (position history) or any CSV via manual column mapping; preview, duplicate detection, data stays in the browser (`lw_pro_journal`), hint to export regularly.
- Analyses: summary (win rate, net, avg R, profit factor, max. drawdown, streaks), R histogram, equity curve with drawdown, heatmap hour × weekday (UTC), results by side and market, **MAE/MFE in R** computed from public OKX candles with scatter plot. CSV export (semicolon + decimal comma outside en/ar).
- Sample files in `tests/fixtures/`.

### Tests
- Unit tests: `pro_math_test.js` (funding annualization/intervals, OI change, ATR, realized vol, Pearson/correlation matrix, basis, synced candles, indicators), `pro_calc_test.js`, `pro_journal_test.js` (parsers, mapping, duplicates, analyses, MAE/MFE), `pro_i18n_test.js` (all keys in 7 languages, placeholders, no signal words).
- Playwright: /pro/ with mocked APIs in all 7 languages, one exchange failing → “unavailable” row while the others show data, candle fallback, first render from cache < 2 s, 390 px without overflow, Arabic RTL; chart tools + second timeframe in Replay without future data; pro calculator; pro journal import/duplicates/mapping/analyses/export.
- Version and service worker cache `lotwise-v2.0.0`.

## v1.9.0

### Teacher mode for trading schools – no server
- New page **/teacher/** (“For teachers”, 7 languages, linked in every footer and from /learn/, in sitemap with hreflang).
- **Create a task**: title, instruction (plain text, max. 500), school/course name (max. 40), 6 accent colours, exchange (only Replay-capable), market, timeframe, start time (UTC), 20–500 candles, starting capital, max. risk %, max. leverage, stop-loss required, learning overlay allowed, optional Learn chapter (short quiz), optional due date (display only).
- The task lives **inside the link**: `/trade/?task=1.<…>` = JSON with short keys, compressed with LZW, base64url, format version prefix. Task ID = hash of the canonical task (stable). “Copy link” and a **QR code drawn locally** (`src/vendor/qrcode.js`, MIT, bundled – no CDN).
- Opening a link validates **strictly** (known fields only, ranges, exchange/market lists, start in the past); everything is rendered as text; an invalid link shows a clear error and the page stays usable.
- **Student mode** on /trade/: banner with school, title, instruction, rules and “Candle x of N”; exchange/market/timeframe/start locked; Live, Back, Load, Import/Export/Reset and settings hidden; **own account per task** (`lw_task_<id>`) – the normal practice accounts are never written; “Your name” stays local.
- Rule breaks are recorded automatically (not blocked): no SL (when required), risk above max., leverage above max., SL moved further away (or removed), trade without a note.
- End after N candles or with **Hand in** (open position closed at the last price, orders cancelled) → optional chapter quiz → download `Name_Task.lotwise-result.json` + short text code `LWR1.…`. Contains task ID, name, time, all trades (entry, exit, SL, TP, size, leverage, result, R, note), metrics (trades, win rate, avg R, profit factor, max. DD, final capital), rule breaks, quiz result and a checksum (UI says: not protection against cheating).
- **Review results**: add several files and/or paste codes; only the matching task ID counts (others → warning); sortable table (name, trades, win rate, avg R, net, max. DD, rule breaks, quiz %); row → detail with trade list and SVG chart of the task candles with the student’s entries, exits and stops; class overview (averages, most common rule breaks); CSV export (semicolon + decimal comma for de/tr, formula-safe) and print view. “Nothing is uploaded.”
- Metrics in the table are always recomputed from the trades, not taken from the file.
- Privacy page: new section on teacher mode (7 languages).
- Tests: `tests/teacher_core_test.js` (roundtrip, validation, stable ID, each rule-break type, metrics, checksum, CSV); Playwright: teacher creates → 2 students (one trade without SL, one auto-end) → hand in (file + code) → teacher imports → table incl. rule breaks, detail chart, CSV; 7 languages, RTL, 390 px.
- Version and service worker cache `lotwise-v1.9.0`.

## v1.8.1

Fixes only – no new features.

### Learn diagrams (A1)
- All Learn SVGs are now drawn from real candle data (`{o,h,l,c}`) with **one** drawing function (`src/learn-figs.js`). Colour rule as on the chart: close above open = green, close below open = red (the old schematic candles had the colours swapped).
- Every mark in a diagram (BOS, CHoCH, FVG, Order Block, sweep, swing labels, flow numbers 1–4) comes from the same `learn-math.js` detection the Practice overlay uses. New unit test `tests/learn_figs_test.js` checks each diagram against these functions.
- New/fixed figures: BOS long/short + **“No BOS”** counter-example (wick above, close below, gray); CHoCH up/down; FVG zones High(c1)–Low(c3) / Low(c1)–High(c3) (were empty); sweep at previous low/high; Order Block with impulse, FVG and BOS; 4.9 flow on real candles; 2.3 patterns (Engulfing, Pin Bar, Doji, Inside Bar) tested against their definitions.
- `learn-math.js`: each swing level breaks only once, swing labels carry `ref` (only confirmed labels are shown), Order Blocks get `mitigatedAt`, new `findSweeps`, candle-pattern helpers.

### Practice overlay (A2)
- Toggle bar sits **above** the chart; the OHLC line no longer covers it.
- At most one label per candle, collision check, no duplicate texts; only the last 3 valid Order Blocks per direction and the last 5 open FVGs; boxes end at mitigation/fill; swing labels only when confirmed. “Learning aid” translated in all 7 languages.

### Course content (A3–A5)
- All 44 chapters, quizzes and the A–Z lexicon written in **all 7 languages** (before, most chapters fell back to English in tr/ar/es/ru/pt). German without Denglisch (e.g. “Schlusskurs über/unter”, “Stops sammeln sich”, “Übungs-Ablauf”). Inducement = “small liquidity before the actual zone that is taken first”.
- Stage tests now have **their own 9 questions per stage** (not copies of chapter quizzes), each with ≥3 image questions (`src/learn-quiz-figs.js`) and realistic wrong answers. Mini-quiz distractors rewritten (no joke answers).
- Stage 6 gets its missing 7th chapter: **6.7 Position size from risk %** (6.1–6.7, 44 chapters in total).
- Content lives in `scripts/learn-content/*.mjs`; `scripts/gen-learn-course.mjs` validates and generates `src/learn/course-data.js`. New test `tests/learn_course_test.js`.
- Version and service worker cache `lotwise-v1.8.1`.

## v1.8.0

### Learn – complete beginner course
- **/learn/** is now a **7-stage** beginner course (overview with stage cards, progress “x of y chapters”, lexicon A–Z with search, export/import of `lw_learn_progress`).
- Subpages `/learn/1/` … `/learn/7/` (× 7 langs): chapters with SVG diagrams (Long/Short), takeaways, common mistakes, mini-quizzes, stage tests (≥80%, random order, localStorage only).
- Stage 4 maps former v1.7 market-structure chapters (candles → 2.1); anchors e.g. `#ch-4-7` Order Block.
- Concepts only – **no trading signals**, buy/sell advice, or profit promises.

### Practice overlay
- Three toggles: **Structure · FVG · Order Blocks** (default off; `?learn=1` enables all; persisted as JSON in `lw_learn_overlay`).
- `learn-math.js` detects Order Blocks (displacement + BOS, last opposite candle, invalidate on close beyond, asOf-safe, deduped); `analyze()` returns `orderBlocks`.

### Links & chrome
- Homepage card “Trading lernen – Kurs für Anfänger →” (7 langs); journal Setup `?` → Stage 4 chapters; journal JSON export/import includes `learn`; help Q&As for RSI/ATR/API keys + updated chapter links; SW/sitemap precache stages; version `lotwise-v1.8.0`.

## v1.7.0

### Learn
- New **/learn/** page in EN/DE/TR/AR/ES/RU/PT: market structure & Smart Money terms for beginners (candles, swings, BOS, CHoCH, liquidity/sweep, FVG, Order Block, retest, premium/discount, combined study flow, A–Z glossary).
- Chapters include Long/Short diagram pairs, takeaways, common mistakes, mini-quizzes, and “Practice in Replay →” (`?mode=replay&learn=1`).
- Concepts only – **no trading signals** or buy/sell recommendations.

### Practice overlay
- Toggle **Learning aid: Structure · FVG** on the Practice chart (default off, persisted as `lw_learn_overlay`).
- Draws swings (HH/HL/LH/LL), BOS/CHoCH, and open FVGs on **closed** candles only; Replay-safe `asOf` via `learn-math.js`.

### Links & chrome
- Nav/footer Learn link; sitemap `/learn/` × 7 langs; SW precache; homepage lesson 12; journal Setup `?` → Learn chapter; help Q&As for FVG/BOS/CHoCH/Order Block/Sweep/Liquidity/HH-HL (refuses “Should I buy the FVG?”).
- Version and service worker cache `lotwise-v1.7.0`.

# Changelog

## v1.6.6

### Help assistant
- Fixed `chatAvailable` boolean shadowing the `chatAvailable()` function (`chatAvailable is not a function`), which silently broke Live-Chat queries.
- Renamed the UI flag to `showLiveChatBtn`; configuration checks go through `isChatConfigured()`.
- Chat intents (Live-Chat / chat / sohbet / دردشة / …) without a TAWK id return `chatUnavailable` with a GitHub/Fiverr message in all 7 languages and a Contact link; when configured, show the chat answer plus a live-chat action.
- `ask()` and `addBotFromResult` never leave a blank answer (fallback to `t.empty` + Contact).
- `LotwiseHelp.isChatQuery` is exposed for tests and callers.

### Calculator console
- If Binance is already blocked at init, `calcEx` / `marketDataEx` start on OKX.
- `fetchTickerPriceOnly`: on preferred failure try OKX and only then `setExchangeBlocked(preferred, true)`; both-down does not set `lw_binance_blocked`. No Binance probe after another venue’s network failure.
- `loadPairSpec` skips `tryEx('binance')` when already blocked; `loadPairSpec(pair).finally(() => seedExamplePrices(pair))` so the block flag can land before ticker seed.

### Site chrome
- Service worker cache `lotwise-v1.6.6`.

## v1.6.5

### Live-Chat
- `TAWK_PROPERTY_ID` / alias `TAWK_ID` default empty; empty and `BITTE_EINTRAGEN` stay unset. Test override via `window.__LW_TAWK_ID`.
- Confirm dialog mentions tawk.to, IP and cookies; script loads only after confirm.
- Help “?” shows “Live-Chat starten” (7 langs) when configured; assistant chat/live/sohbet/دردشة/чат → Start-live-chat action (else Contact, no circular tip).
- Contact hides `#chatCard` when unset (`leadNoChat`); Privacy `id="hChat"` / `id="pChat"` hidden when unset.

### News tagging
- Topics from title (+ optional RSS description) only — source `topicsHint` ignored.
- New `silver` topic; gold uses Unicode-safe Turkish boundaries + deny list (“Doların altını gördü” is not gold).
- Markets cards: XAU = gold only, XAG = silver only (no macro-only).
- Fetcher retags existing `news.json` on load; `--retag-only`; `retagItem` helper.

### Calculator
- Remembered `lw_pair` and untouched pair/exchange changes use the same live-price gate as `?pair=` (clear levels, “Price is loading…”, result shows loading).
- API failure leaves fields empty with `priceFailed` — no BTC 47000 flash.

### redirect-old
- `detectLang()` prefers URL path `/(de|tr|ar|es|ru|pt)/` over localStorage.

### Site chrome
- Dark scrollbars for `.tablewrap`, help panel, practice journal.
- Service worker cache `lotwise-v1.6.5`.

## v1.6.4

### Practice (live position panel)
- Open-position panel no longer rebuilds SL/TP inputs and Close/Save on every live tick; mark / uPnL / funding update in place so typed values and clicks are kept.
- Browser test: type into `#psl` under continuous mock ticks, close via `#pclose`, assert journal trade.

### Help & chat
- Live chat is offered from the Help “?” dialog only (no floating chat button). `LotwiseChat.available() / openConfirm() / load()` for all 7 languages.
- Contact / Privacy hide Live-Chat sections while `TAWK_PROPERTY_ID` is unset; copy points to Help.

### Calculator
- Deep link `?pair=` shows “Price is loading…” and does not inject BTC/fallback example levels before the live price returns; failure clears fields with `priceFailed`.

### News
- Gold tagger: word-boundary / unambiguous terms; Turkish `altın` with deny list for `altına|altında|…`.
- Source `topicsHint` never applies crypto tags without title keyword hits; items with no topics are dropped.
- Added Goldreporter, Investing.com commodities, and Yahoo GC=F feeds (WGC + Kitco kept).

### Journal
- Empty rule-break stats use `noRuleBreaks` when trades exist; weekday labels via `Intl`; equity persists in `lw_journal_equity` across save/reset.
- Checklist stat rows keep a clear space before the number cell.

### Markets today
- Funding rows for XAU/XAG when OKX returns data; session labels show local-time ranges + “(your time)” (UTC in tooltip).

### RTL / mobile
- Arabic layout uses logical `padding-inline-end` instead of a left padding hack; 390px overflow checks for all ar pages.

### Site chrome
- Unified footer links (Calculator · Practice · Journal · Markets · News · Contact · Privacy · GitHub · bug · translation) on all pages.
- Dark scrollbar styling for journal/help panels; custom `404.html`; redirect-old meta refresh delayed so query/hash survive.
- Help lesson 11 link uses `path || href` → `/#lesson-11`.
- Service worker cache `lotwise-v1.6.4`.

## v1.6.3

### Markets dates & funding
- Event times and “Next funding” show the user’s local time with a “(your time)” suffix in all 7 languages; UTC is available as a tooltip.

### News
- Items older than 14 days are never shown (fetcher + UI).
- World Gold Council: skip thank-you / invitation pages; keep research/articles.
- Gold cards keep the empty state “Keine aktuellen Gold-News” (localized).

### Markets today
- The two top hint boxes are merged into a single disclaimer.

### Calculator
- XAU/USDT and XAG/USDT pairs (OKX only, same as paper trading).
- `?pair=XAU` / `?pair=XAG` selects the pair and sets the exchange to OKX.

### Import
- Journal / Practice / migrate banner accept the redirect-page `lotwise-migrate.json` backup format; covered by a fixture unit test.

### Meta
- Version and service worker cache `lotwise-v1.6.3`.

## v1.6.2

### Top banners (mobile)
- At most one top banner at a time. Priority: “New address” → language suggest → install app. The next banner only appears after the previous one is dismissed.

### Gold news sources
- Kitco category RSS still returns HTML (not XML) → skipped by the fetcher; entry kept for when Kitco restores a real feed.
- Added World Gold Council official RSS (`https://www.gold.org/rss.xml`) as a working gold industry source; source `topicsHint` fills gold/macro when the title has no keyword hit.
- News merge reserves slots for gold-tagged items so slower WGC updates are not pushed out of the top 100 by high-volume crypto feeds.

## v1.6.1

### Site move to lotwise-app.github.io
- Absolute URLs (canonical, hreflang, Open Graph, sitemap, robots, manifest `id`/`start_url`/`scope`, service worker, Digital Asset Links references, STORE.md / store copy) now point to `https://lotwise-app.github.io`.
- Footer “Changes” and “Report a translation issue” link to `Lotwise-app/lotwise-app.github.io`; GitHub / bug links stay on `trading-companion`.
- `redirect-old/` pack for the personal `denizyaman752-commits.github.io` host: per-page redirects (7 languages × calculator/trade/journal/markets/news/kontakt/datenschutz), `404.html`, cache-clearing `sw.js`, Google verification file, and a data-export gate when Journal/Paper data is still in `localStorage`.
- First visit on the new host with empty Journal + Paper: dismissible migrate hint (7 languages) plus JSON import (`lotwise-migrate.json` / journal / accounts). Journal and Practice import also accept the migrate bundle.
- Service worker cache `lotwise-v1.6.1`.

### News & correlation fixes
- News language default stays page language + English; other languages only via the `/news/` filter.
- Markets gold/silver cards show only gold or pure-macro headlines (crypto+macro excluded). Example: “Smarter Web sells 805 BTC” never appears on gold; empty state “No recent gold news” / localized equivalents when nothing matches. BTC/ETH cards stay topic-matched. Kitco News source entry kept (URL still HTML today); BBC Economy + Fed cover EN macro.
- Correlation up/down rows show BTC and the coin on the same days, e.g. `BTC Ø −3,73 % · DOGE Ø −3,38 %`.
- Beta copy is dynamic (stronger / similar / weaker vs BTC over 30d) in all 7 languages; general corr blurb updated for strong-phase memecoin moves.
- Tests cover topic/language market matching, BTC comparison averages, and betaStrength buckets.

## v1.6

### Correlation & Beta
- Markets today: “How do coins follow BTC?” for ETH, SOL, XRP, BNB, DOGE, ADA, LINK, PEPE, SHIB, WIF, BONK (OKX daily candles, 30/90d). Correlation (word + number), beta (30d), separate averages on BTC-up vs BTC-down days, scatter + up/down bar charts. Fixed past-values disclaimer.
- Lesson 11 “Correlation and Beta” (all 7 languages) with a simple scatter sketch and calculator link.
- Help assistant: four new Q&As (correlation, beta, memecoins vs BTC, why alts fall harder) — both sides, no recommendations.
- Unit tests for correlation/beta on fixed series (identical → corr 1 / beta 1; doubled → beta 2; up/down days split).

### Crypto & gold news
- GitHub Action (every 30 min) pulls public RSS feeds into `data/news.json` (title, source, link, time, language, topics only — no article text/images). Sources documented in `data/news-sources.json` (Kitco RSS unavailable → omitted; Fed monetary RSS for EN macro).
- New `/news/` page in all 7 languages with topic + source-language filters (default: page language + English), relative times, and external links (`rel="noopener"`).
- Markets today shows up to 3 matching headlines per card; stale hint if `news.json` is older than 2 hours; fixed external-source disclaimer.
- Privacy: news loaded from GitHub-hosted JSON; clicking a headline leaves Lotwise.

### Translation fixes
- Arabic: chart wording uses «رسوم بيانية» (not bare «رسوم», which also means fees) in practice CTA, trade meta, help, and glossary (`chart`).
- Markets today: calendar event names (FOMC / CPI / NFP / PCE), importance (high/medium), countdown units, and metal labels (Gold/Silver) are localized in all 7 languages.
- Language selector `aria-label` / visually-hidden label localized; calculator tab and risk-unit aria labels localized.
- Install banner strings remain fully localized in `lotwise-pwa.js` (including Arabic).
- Service worker cache `lotwise-v1.6`.

## v1.5.1

### Live-test fixes (Markets today / mobile / prices)
- Mobile (&lt;760px): header nav is a horizontal scroll strip so long labels (AR/RU) no longer force a page-wide scrollbar; logo keeps normal side padding.
- Markets cards: every prior-day / week / month value is labeled (High / Low / Close or High / Low / Current); sessions show labeled High / Low.
- Single disclaimer only (“Information only…”) – lead no longer repeats the prediction warning.
- Prices use locale thousand separators (markets, calculator ticket, practice).
- “Open in calculator” keeps the current language path (`/de/…`, `/ar/…`, …).
- Service worker cache `lotwise-v1.5.1`.

## v1.5

### Languages (ar / es / ru / pt-BR)
- New locales under `/ar/`, `/es/`, `/ru/`, `/pt/` (calculator, practice, journal, markets, contact, privacy).
- Arabic uses `dir="rtl"` with mirrored chrome; numbers, prices, charts and tickers stay LTR with Western digits. Local Noto Sans / Noto Sans Arabic fonts (no Google Fonts fetch).
- Language select lists all 7 languages by native name; first visit may suggest the browser language (no auto-redirect); choice stored in `localStorage`.
- Glossary terms from official Binance / OKX / Bybit help pages (with source URLs). Footer link “Report a translation issue”.
- Übersetzungen ar/es/ru/pt: maschinell, Fachbegriffe aus offiziellen Börsen-Seiten, Rückübersetzung geprüft. Meldungen willkommen.

### Markets today
- New `/markets/` page (EN/DE/TR/AR/ES/RU/PT): BTC, ETH, gold (XAU), silver (XAG) with price, change since 00:00 UTC, prior-day / week / month highs–lows, UTC session ranges, crypto funding, mini 1h chart, and “Open in calculator”.
- Static US calendar (FOMC, CPI, NFP, PCE) from federalreserve.gov / bls.gov / bea.gov only; offline-capable explanations; prices stay online-only.
- Help assistant: CPI, NFP, FOMC, prior-day high, active session (+ Markets today overview).
- Service worker cache `lotwise-v1.5`; update bar still prompts reload after a new version activates.

## v1.4.1

### Live-test fixes (mobile / help / prices)
- Mobile (&lt;760px): “Install app” is a top banner + footer row (not a floating control). “Later” or install hides it for 30 days. “Questions?” is a small round “?” bottom-right; pages keep extra bottom padding so fields stay clear at 390px.
- Help liquidation answers (EN/DE/TR) match lesson 6: Long ≈ Entry × (1 − 1/leverage + maintenance), Short ≈ Entry × (1 + 1/leverage − maintenance), with the 45,250 example. R:R / fees / drawdown numbers aligned with lessons 3, 4 and 8.
- Auto-filled prices drop needless trailing “.0” and show DE/TR with a comma; inputs still accept comma or dot.

## v1.4

### Help assistant
- Offline “Questions?” helper on every page: local FAQ (≥30 Q&A EN/DE/TR), fuzzy keyword search, starter chips, related questions, deep links to lessons / Practice / Journal / Privacy.
- Refuses buy/sell, signal, coin-pick and forecast questions; points to the calculator for risk math. No network and no persistence (transcript cleared on close).

### Native store apps (prepared, not submitted)
- Android TWA in `apps/android/` (Bubblewrap, package `io.github.denizyaman752.lotwise`) with signed test `.aab`; keystore gitignored.
- Capacitor iOS in `apps/ios/` with **local** web assets, Share / Filesystem / Haptics / StatusBar for App Store 4.2.
- `STORE.md` beginner guide (DE), Data Safety / App Privacy notes, listings EN/DE/TR (category Education).
- Store screenshots (iPhone 6.7" + Android) and opaque `store/icon-1024.png`.
- `.well-known/assetlinks.json` for the new package id (+ SHA placeholder for Play App Signing).

### Store preparation
- Earlier: `STORE.md` draft, assetlinks placeholder, `.nojekyll`, phone screenshots.

### PWA
- `manifest.webmanifest`, icons (192/512/maskable/apple-touch), service worker caching the app shell (never market-data APIs), install button + iOS tip, update banner.

### Live chat (tawk.to)
- Optional Chat button (EN/DE/TR). tawk.to loads only after an explicit “Start chat” confirmation. Hidden while `TAWK_PROPERTY_ID` is `BITTE_EINTRAGEN` (`lotwise-config.js`).
- Privacy and Contact pages document the chat provider and consent flow.

### Calculator / Hyperliquid / Privacy
- Calculator example levels use the fallback exchange (OKX) live price when the selected venue is blocked or unreachable, instead of fixed table values.
- Paper-trading account amounts show USDC when a Hyperliquid (USDC) market is selected.
- Privacy “Go to Contact” link uses page ink styling.

### Live-only history fix
- Live ticks append/update candles in place and never replace borrowed OKX/Binance history.
- Chart title stays `History: OKX · Live: Bybit · BTC/USDT · 5m` after the first live tick; status becomes `Live · Bybit` without a “waiting for first candle” message when history is already shown.

## v1.3

### Live-only chart history
- Bybit / MEXC / BingX load candle history from OKX (fallback Binance) for the same market and timeframe, then continue with live candles from the selected venue.
- Chart title shows `History: OKX · Live: Bybit` (EN/DE/TR); a thin vertical line marks the boundary. Paper trades use live venue prices only.
- If neither OKX nor Binance has the market: no history, note “No history available – chart fills from now”.

### Exchanges
- Added Bitget, Gate, and Hyperliquid (Live + Replay) via public REST/WebSocket adapters.
- Added Bybit, MEXC, and BingX as **live only** (browser CORS blocks their REST candle APIs; WebSocket works). Replay is hidden for these venues.
- **KuCoin Futures not included:** public REST and the WS bullet-token endpoint fail CORS in the browser (`Failed to fetch`), so neither Live nor Replay can run from a static GitHub Pages origin.
- Per-exchange unreachable / geo markers (`lw_ex_blocked_*`) with automatic OKX fallback. Live-only venues also fall back to OKX if no tick arrives within 10 seconds.
- Honest copy when the browser cannot tell location-block from a network failure; genuine HTTP 451/403 still says the venue is unavailable in your location.
- Calculator exchange select with standard taker fee presets and account-tier hint.
- Journal exchange dropdown includes all integrated venues plus Other (free text).

### Hyperliquid
- Markets labeled as `BTC/USDC` (quote is USDC).
- Funding shown with the next hourly payment time.
- Chart titles use a shared readable format for every exchange: `OKX · BTC/USDT Perpetual · 5m`.

### UX / copy
- Calculator mobile (<760px): form first, result ticket below (desktop stays side-by-side).
- Practice footer: public market data from Binance, OKX, Bybit and other exchanges (EN/DE/TR).
- Calculator footer: liquidation is only an estimate (lesson 6).
- Privacy (DE): market data wording uses “bei Binance, OKX, Bybit und weiteren Börsen”.
- Privacy “Go to Contact” link uses page ink color (not default blue).

### Tests
- Simulated Playwright coverage for new exchanges (candles, live-only, block fallback, fees, journal).
- Mobile layout order check at 390px width.

## v1.2

- Journal equity field height aligned with sibling inputs.
- Calculator live-price seed, RR preview, lessons 6–10.
- Static `/de/` and `/tr/` pages, contact and privacy pages.
- Binance geo-block fallback to OKX with persistent marker and manual reselect.
