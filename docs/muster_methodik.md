# Chart patterns, candle patterns, day-trading tools – method (v4.0.0)

Everything runs in the browser. No server, no account, no API key. These are **readings of a model – no signals, no
buy/sell recommendations, no promised hit rates**. Every pattern shows a Long AND a Short reading. Every number that
the statistics show comes from Lotwise's own backtest of exactly these rules (method, period, sample size, costs are
shown next to it) – never from books, websites or cheat sheets. Past ≠ future.

No outside images or texts are used. Every pattern picture in the course and in the cheat sheet is drawn by Lotwise
as SVG from candles, and the picture is checked by the **same detector** that runs on the chart.

Code: `src/candle-patterns.js` (`LotwiseCandles`) · `src/chart-patterns.js` (`LotwiseChartPatterns`) ·
`src/daytrade.js` (`LotwiseDaytrade`) · tests `tests/candle_patterns_test.mjs`, `tests/chart_patterns_test.mjs`,
`tests/daytrade_test.mjs` · synthetic shapes `tests/fixtures/pattern-cases.mjs` · real candles `tests/fixtures/real/`.

## Common rules

- **ATR** = Wilder ATR(14) of the candles up to the pattern. All sizes are in ATR or in % of the candle range, so the
  rules work on every market and timeframe.
- **No look-ahead.** A candle pattern that ends at candle *i* is known on the close of *i*. A chart pattern uses swing
  points that are confirmed 3 candles after the swing (pivot with 3 candles on each side); its status is updated candle
  by candle. The engine never reads a candle after "as of". Tests cut off **and** change the future and compare.
  Live = Replay (same function, same answer).
- **Candidate until a close.** A chart pattern is a *candidate* until a candle **closes** beyond its trigger line. A
  wick beyond the line without a close is counted as "possible fakeout" and does not confirm.
- **Context.** The prior trend is taken from the course's structure detector (`LearnMath.findSwings → labelSwings →
  inferTrend`: HH + HL = up, LH + LL = down) on the candles **before** the pattern. If the structure is still sideways,
  a price move of ≥ 3 ATR over 30 candles counts as up / down (shown as "from the move", not "from the structure").
  Reversal patterns **require** the opposite prior trend (a double bottom needs a fall before it).
- **Gaps.** Crypto trades 24/7 and nearly never has a real gap (open beyond the previous candle). Patterns that need a
  gap (kicker, on/in-neck, abandoned baby, mat hold, Tasuki gap, island reversal, upside-gap two crows, concealing baby
  swallow, breakaway) only run on markets with real gaps (CFD / gold / indices over the weekend). On crypto the panel
  says so instead of showing them.

## Candle patterns (`LotwiseCandles`)

Notation: r = range (high − low), b = body, us / ls = upper / lower shadow, "long" = b ≥ 0.6 r and b ≥ 0.8 ATR.
Context: close of the candle before the pattern minus the close 10 candles earlier, in ATR: ≥ +1 up, ≤ −1 down, else
sideways. Patterns with "any" need at least 11 candles of history.

| Pattern | Candles | Rule (numbers) | Context |
|---|---|---|---|
| Hammer / Hanging man | 1 | r ≥ 0.5 ATR, ls ≥ 2 b, us ≤ 0.1 r, b ≤ 0.35 r | hammer after a fall, hanging man after a rise (same shape) |
| Inverted hammer / Shooting star | 1 | r ≥ 0.5 ATR, us ≥ 2 b, ls ≤ 0.1 r, b ≤ 0.35 r | after a fall / after a rise |
| Doji | 1 | b ≤ 0.1 r, r ≥ 0.3 ATR, none of the special forms | any |
| Dragonfly / Gravestone doji | 1 | doji + us ≤ 0.1 r and ls ≥ 0.6 r (dragonfly), mirrored (gravestone) | any |
| Long-legged doji | 1 | doji + both shadows ≥ 0.3 r, r ≥ 1 ATR | any |
| Spinning top | 1 | 0.1 r < b ≤ 0.3 r, both shadows ≥ b, r ≥ 0.5 ATR | any |
| Marubozu | 1 | b ≥ 0.95 r, r ≥ 1 ATR | any |
| Belt hold | 1 | opens at the extreme (shadow on that side ≤ 0.02 r), b ≥ 0.6 r, r ≥ 1 ATR, not a marubozu | bull after a fall, bear after a rise |
| Engulfing | 2 | 2nd body covers the 1st body completely and is larger, opposite colours | reversal context |
| Harami / Harami cross | 2 | 1st long, 2nd inside the 1st (high/low), 2nd body ≤ 0.5 × 1st (cross: 2nd is a doji) | reversal context |
| Piercing line / Dark cloud cover | 2 | 1st long, 2nd opens at/beyond the 1st close and closes beyond the middle of the 1st body, not beyond its open | reversal context |
| Tweezer bottom / top | 2 | opposite colours, lows (highs) within 0.1 ATR, 1st r ≥ 0.5 ATR | reversal context |
| Kicker | 2 (gap) | both long, opposite colours, 2nd opens beyond the 1st open | any |
| Matching low | 2 | two bearish closes within 0.05 ATR, 1st long | after a fall |
| On-neck / In-neck | 2 (gap) | 1st long bearish, 2nd opens below its low; closes at its low ±0.05 ATR (on) or just into the body ≤ 10 % (in) | after a fall (continuation) |
| Separating lines | 2 | opposite colours, same open ±0.05 ATR, 2nd long | in the trend (continuation) |
| Morning / Evening star (+ doji star) | 3 | 1st long, small 2nd (≤ 0.3 × 1st body; doji for the doji star) beyond the 1st close, 3rd closes beyond the middle of the 1st body | reversal context |
| Abandoned baby | 3 (gap) | doji star whose whole range gaps away from both neighbours | reversal context |
| Three white soldiers / black crows | 3 | three bodies ≥ 0.6 r and ≥ 0.5 ATR, small shadow on the close side (≤ 0.25 r), each opens inside the previous body and closes further | after a fall or sideways / after a rise or sideways |
| Identical three crows | 3 | three crows, each opens at the previous close (±0.05 ATR) | after a rise |
| Three inside up / down | 3 | harami + 3rd closes beyond the 1st open | reversal context |
| Three outside up / down | 3 | engulfing + 3rd closes further | reversal context |
| Three-line strike | 4 | three candles in the trend, 4th opens beyond and closes back over all three (body ≥ 1 ATR) | in the trend |
| Rising / Falling three methods | 5 | 1st long; three small candles (≤ 0.5 × 1st body) inside its range, drifting against it; 5th long, closes beyond the 1st close | in the trend |
| Mat hold | 5 (gap) | 1st long bullish, 2nd gaps up, 2nd–4th small and above the 1st body middle, 5th closes above them | uptrend |
| Upside / Downside Tasuki gap | 3 (gap) | two candles with a gap, 3rd opposite colour opens inside the 2nd body and closes inside the gap | in the trend |
| Island reversal | 4 (gap) | two candles separated by a gap on both sides | reversal context |
| Advance block | 3 | three rising bullish candles with shrinking bodies and a growing upper shadow (≥ 0.5 × body) | after a rise |
| Deliberation | 3 | two long bullish candles, 3rd small (≤ 0.4 × 2nd body) near the 2nd close | after a rise |
| Stick sandwich | 3 | bear – bull – bear, both bearish closes within 0.05 ATR | after a fall |
| Tri-star | 3 | three dojis, the middle one gapped (body) beyond both neighbours | reversal context |
| Unique three river | 3 | long bearish; bearish inside-body candle with a new low and lower shadow ≥ 2 body; small bullish 3rd below the 2nd close | after a fall |
| Ladder bottom | 5 | four falling bearish candles (4th with upper shadow ≥ body), 5th bullish opens above the 4th body and closes above its open | after a fall |
| Homing pigeon | 2 | 1st long bearish, 2nd bearish inside it, body ≤ 0.6 × 1st | after a fall |
| Upside-gap two crows | 3 (gap) | long bullish; bearish candle gapped above; 3rd bearish engulfs the 2nd but closes above the 1st close | after a rise |
| Concealing baby swallow | 4 (gap) | two bearish marubozu; 3rd gaps down with an upper shadow into the 2nd; 4th bearish engulfs the 3rd including shadows | after a fall |
| Breakaway | 5 (gap) | long candle, gap, two more in the trend, 5th long opposite candle closes into the gap but not beyond the 1st close | reversal context |

Every pattern has a positive case, a near miss that breaks one number (must NOT be found), and a price-mirror test
(Long ↔ Short: o' = K − o, h' = K − l, l' = K − h, c' = K − c must give the opposite pattern).

**Overlay "Candles":** small symbols at the candle, filter reversal / continuation / "at zones only". Default = at zones
only: the candle touches an S/R level, order block, FVG or supply/demand zone of the chart-reading layer. Tap → name,
rule with the measured values, context.

**What happened after a candle pattern (`outcome`, statistics only):** directional patterns only. Trigger = pattern
high (Long) / low (Short); confirmed = a close beyond the trigger within 3 candles (entry = that close); stop = the
other end of the pattern; target = entry ± pattern height. Stop before confirmation = invalid; no close beyond in 3
candles = expired. Stop and target in one candle → stop. After 50 candles the trade is closed at the close.
`LotwiseCandles.stats()` gives the same columns as the chart-pattern statistics.

## Learning images and course statistics (`scripts/gen-pattern-lib.mjs`)

Every image in the course, the cheat sheet and the practice modes is drawn from **real candles**: Binance spot klines
from the public data archive (10 coins, 1h / 4h / 1d, 2021-01-01 – 2024-12-31, about 450,000 candles). For each
pattern the first example (readable timeframes first) is kept **only if the same detector finds it again** in the
stored window (same id, place, status; for candles with only the candles up to the pattern). Prices are stored
relative to the window (0 … 20,000 steps); `tests/pattern_lib_test.mjs` re-runs the detectors on the stored data.
Patterns without a real example in this sample (all gap patterns – crypto trades 24/7 – plus tri-star and unique
three river) get **no invented picture**: the course says so. Where a pattern exists in one direction only, the other
reading is shown on the same real candles mirrored (o' = K − o …) and marked "mirrored".
The course statistics are the same backtest on all these candles: per timeframe found / confirmed / target before
stop / stop / closed / Ø R after costs (0.1 % fee round trip + 2 × 0.05 % slippage); fewer than 30 closed = small
sample. "Without retest" is only known after the trade – that split is descriptive, not something to act on.

## Chart patterns (`LotwiseChartPatterns`)

Swing points: pivot high / low with 3 candles on each side (`LearnMath.isSwingHigh/Low`, n = 3), known 3 candles
later. Two highs (lows) in a row: the more extreme one is kept. Tolerance **tol = 0.6 ATR**. Maximum width 150 candles.
All rules are written once for the bullish shape; the bearish shape is the price mirror (same code, prices negated) –
so Long and Short always use identical numbers.

| Pattern | Pivots | Rules | Trigger (close beyond) | Stop / invalid | Target (measured move) |
|---|---|---|---|---|---|
| Double bottom / top | L1 H L2 | \|L1 − L2\| ≤ tol, H − low ≥ 2 ATR, 6–150 candles apart, prior trend opposite | neckline H | below the lower low | neckline ± (neckline − low) = **height** |
| Triple bottom / top | L1 H1 L2 H2 L3 | lows within 1.5 tol, height ≥ 2 ATR | highest of H1, H2 | lowest low | neckline ± height |
| Inverse H&S / H&S | L1 H1 L2 H2 L3 | head ≥ tol beyond both shoulders, head ≥ 2 ATR from the neckline, shoulders similar (≤ max(2 tol, ½ head depth)), neckline slope ≤ 60 % of the depth, time symmetry 1:3 – 3:1 | neckline through H1–H2 (may slope) | beyond the right shoulder | neckline at the break ± (head − neckline at the head) |
| Rounding bottom / top | rim H … rim H | 25–150 candles, quadratic fit of the closes R² ≥ 0.75, opening up, vertex in the middle 30–70 %, lowest low in the middle 25–75 %, depth ≥ 4 ATR, rims within 30 % of the depth | the higher rim | half the depth below the rim | rim ± **depth** |
| Cup & handle (+ inverse) | rim H … rim H, handle L | cup as above, prior trend in the pattern direction; handle retraces 10–50 % of the depth, lasts 3 … ½ cup width | rim | below the handle low | rim ± **cup depth** |
| Bull / bear flag | Ls H0 F1 F2 | pole ≥ 4 ATR in 2–15 candles (≥ 0.5 ATR per candle); flag retraces ≤ 50 % of the pole, upper line H0→F2 flat or against the pole, F2 in the upper half of the flag | flag line | below the flag low | breakout ± **pole length** |
| Pennant | Ls P0 P1 P2 P3 | pole as above, lower highs AND higher lows (≥ 0.3 ATR) – converging | upper pennant line | below the first pennant low | breakout ± **pole length** |
| Falling / rising wedge | last 5 pivots | both lines falling (rising), converging (end gap < 85 % of the start gap), the steeper line on the outside, every pivot within tol of its line | upper (lower) line | beyond the last low (high) | the **start of the wedge** |
| Rectangle | last 5 pivots | both lines flat (change over the width ≤ tol), height ≥ 1.5 ATR | close beyond either side | the opposite side | ± **height** |
| Ascending / descending triangle | last 5 pivots | one flat line, the other rising (falling) ≥ 0.5 ATR, converging | close beyond either side (two-sided) | the opposite line | ± **height of the base** (gap between the lines at the first pivot) – not the width |
| Symmetrical triangle | last 5 pivots | upper falling, lower rising (≥ 0.5 ATR each), converging | either side | the opposite line | ± height of the base |
| Expanding triangle | last 5 pivots | upper rising, lower falling, diverging (end gap > 115 %) | either side | the opposite line | ± height of the base |

**Status:** candidate → confirmed (close beyond the trigger) → *target reached* (a high/low touches the target) or
*invalid* (stop). Before the break: a close beyond the stop level = invalid; too long without a break (the pattern's
own width, at least 10 candles after the last pivot) = expired. If one candle touches both stop and target, the stop
counts (conservative). A gap through the stop exits at the open.
**Known only after the last pivot:** a pattern exists from the candle on which its last pivot is confirmed
(`foundAt` = last pivot + 3 candles). Candles between the last pivot and `foundAt` can stop or expire it, but a break
there does **not** confirm it (nobody could have acted on it); it counts as a wick. Confirmation starts at `foundAt`,
the **entry is the close of the confirming candle** (not the line) – that is the price a learner could really get.
The measured-move target is still counted from the trigger line (`level`). Tests: no confirmation before `foundAt`,
and cutting the data right after the confirming candle gives the same confirmation and entry (v4.0.0 fix found by the
learning-image test).
**Fakeout:** a close back inside within 3 candles after the break → invalid ("fakeout").
**Retest:** within 15 candles after the break a low (high) comes within 0.25 ATR of the trigger line: closes on the
break side → "retest held", closes back inside → "retest failed".
**Volume:** volume of the break candle ÷ average of the 20 candles before. ≥ 1.5 → "confirmed by volume", otherwise
"not confirmed". Crypto volume is split across many exchanges – Lotwise sees only the volume of the selected exchange.
**Higher timeframe (MTF filter):** trend of the next higher timeframe from the same structure detector, using closed
higher-TF candles only. Shown as "with / against the higher trend".

The overlay shows **at most 2 active patterns** (confirmed before candidates, newest first, never two that overlap in
time), with lines, label, status and a "Why?" panel (rule card with the measured values).

## Rule card and learning plan

Each pattern card shows: prior trend (mandatory for reversals), trigger, confirmation (close; a wick = possible
fakeout), invalidation/stop, target (measured move as in the table), retest, volume. Then a **learning plan, Long AND
Short**, never a signal:

- textbook reading: entry at the confirming close (before the break: the trigger line), stop at the stop level ± 0.1 ATR buffer, target = measured move;
- opposite reading: the shape fails – entry at its stop level, stop back at the trigger line, target = the same height.
- Two-sided patterns (triangles, rectangle): a Long plan for the break up and a Short plan for the break down.
- R:R gross and **after costs** (fee round trip + 2 × slippage, % of the entry). R:R after costs below 1 is marked in
  red. Button "Plan in the calculator" fills the calculator – it never places an order.

## Statistics (own backtest)

`LotwiseChartPatterns.stats(analyze(candles), costs)` on the candles that are loaded (market, timeframe and period are
shown). Per pattern: found, confirmed, target before stop, stop, fakeout, still open, Ø R after costs
(R = (exit − entry − costs) / (entry − stop) at the break), split by volume confirmation and retest, and by timeframe
when the learner runs it on several. Fewer than **30 closed trades = small sample** – shown with a warning ("anecdote,
not a statistic"). Always with the note "past ≠ future".

## Day-trading tools (`LotwiseDaytrade`)

All switchable, all off by default.

- **Day lines:** previous UTC day high/low, daily open (open of the 00:00 UTC candle, shown in local time), weekly open
  (Monday 00:00 UTC), round numbers (step 1/2/5 × 10^k close to price/50: BTC 1,000, ETH 50, gold 50).
- **Sessions:** Tokyo 09:00–15:00 (Asia/Tokyo), London 08:00–16:30 (Europe/London), New York 09:30–16:00
  (America/New_York) – real local exchange hours, each with its own daylight-saving dates (Intl time zones). Weekends:
  none. Crypto trades 24/7; the sessions are shown as orientation for when the traditional markets are open.
- **Opening range breakout (ORB):** box = high/low of the candles in the first 15 / 30 / 60 minutes after the session
  start; break = first **close** outside the box after it is complete; wicks outside = possible fakeout. Needs a candle
  interval ≤ the box (15-min box on 1h candles is refused).
- **MTF filter:** see above.
- **Liquidity window:** Ø volume per hour of day over the last 30 days (UTC hours, shown in local time).
- **News marks:** events from `data/macro.json` (job, see `docs/data-sources.md`); ±15 min around an event shows a
  warning. No events available → "Data currently unavailable".
- **Cost check:** fees + spread + slippage against the distance to the target; > 20 % → warning.

## Data used by the tests

`tests/fixtures/real/*.json`: BTCUSDT 1h (Q1 2024), ETHUSDT 4h (2024), BTCUSDT 1d (2022–2024) from the Binance public
market data archive (data.binance.vision, spot klines), fetched 13 Dec 2026. Golden test: what both detectors find on
the first 1,000 candles of each file is stored in `golden-patterns.json`; a rule change has to update it on purpose
(`node scripts/gen-pattern-golden.mjs`) and be explained here.
Speed (CI machine class): all chart + candle patterns on 1,000 candles well below 150 ms (measured ~10–30 ms).

## Current real examples (weekly job)

Code: `src/learn/examples-core.js` (`LotwiseExamples`, Node + browser) · `scripts/examples/scan-examples.mjs` ·
`scripts/examples/validate-examples.mjs` · `src/learn/examples-ui.js` · workflow `.github/workflows/examples.yml` ·
tests `tests/examples_test.mjs`, Playwright section "v4.0.0 examples" · fixtures `tests/fixtures/examples/`.

**Sources (keyless, public).** Binance spot klines from `data-api.binance.vision` (BTC, ETH, SOL, XRP, BNB / USDT) and
Hyperliquid `candleSnapshot` for `xyz:GOLD` / `xyz:SILVER` (the same XAU / XAG references the chart uses). Timeframes
5m, 15m, 1h, 4h, 1d; last 30 days plus 200 candles of history for context. Only closed candles; rows with high < low or
off-grid times are dropped. A source that fails is named in the report – the job never invents data.

**Detection.** The same functions as the chart and the lessons: `LotwiseChartPatterns.analyze`, `LotwiseCandles.scan`
+ `outcome` (directional patterns), `LotwiseSMC` events (BOS, CHoCH, sweep, displacement, FVG, order block, breaker),
`LearnMath.findSDZones` (RBR, DBR, RBD, DBD) and `LotwiseOrderflow` (volume profile of the last 96 candles, session
VWAP ±1σ/±2σ – descriptions, no result).

**Result.** Chart patterns: the detector's own status (target / stop / fakeout / still open). Candle patterns:
`CA.outcome` (close beyond the pattern → measured target, stop behind it). Zones (FVG, OB, breaker, S&D): learning plan
entry at the proximal edge, stop 0.1 ATR behind the distal edge, target 2R; stop is checked before target inside the
same candle. BOS / CHoCH / sweep / displacement: "confirmed" only.

**Choice – no cherry-picking.** Per pattern and reading (Long / Short) the example with the highest clarity score is
taken; ties → the more recent one. The score uses size in ATR, completeness and readability – **never the result**.
So winners and losers are published the same way, and the result is printed on the picture.

**Quality gate (before publishing).**
1. The example is cut into its own window (30 candles before → result + 6) and stored quantised (20 000 steps).
   The detector runs again on these stored candles and must return exactly the drawn values (plan, marks, result) –
   `validate-examples.mjs` fails the job otherwise.
2. Minimum size: chart ≥ 1.2 ATR, candle ≥ 0.8 ATR, SMC zone ≥ 0.15 ATR, S&D zone ≥ 0.2 ATR; zones ≤ 3 ATR; chart
   patterns ≥ 12 candles and not overlapping another chart pattern.
3. At least 3 candles after the confirmation; window ≤ 170 candles (phone).
4. Entry / stop / target lines at least 9 px apart in the 360 × 200 figure (no label overlap); text ≥ 9 px.
Everything rejected is counted with its reason in `data/examples/report.md`. No clean example → the lesson shows only
the checked standard picture and "Diese Woche kein klares Beispiel gefunden".

**No look-ahead.** Tests cut the source series right after the confirmation candle: the detector must already report
the example there. The Replay link (`pause=1`) stops on the candle **before** the confirmation; the trade page loads
nothing after that candle until the user steps on.

**Storage.** `data/examples/<family>-<id>/<date>-<long|short|both>.json` (+ `.svg` in English for the report),
`data/examples/index.json` (current, archive, missing, "pattern of the week" with texts in 7 languages). Old
examples stay 12 weeks ("Frühere Beispiele"), then the files are deleted. Figures in the lessons are drawn in the page
language from the stored candles. Only `data/examples/` may change in the job; it fails closed.
