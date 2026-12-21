# Current examples – weekly report

Generated: 2026-12-21T13:17:40.316Z · window: last 30 days · markets: BTC/USDT, ETH/USDT, SOL/USDT, XRP/USDT, BNB/USDT, XAU/USD, XAG/USD · timeframes: 5m, 15m, 1h, 4h, 1d

Same detectors as the chart and the lessons. The choice never looks at the result; every result is shown.

Found: 51552 · passed the quality gate: 33076 · published: 82

## Sources

- BTC/USDT 5m: 8839 candles 2026-11-20 – 2026-12-21
- BTC/USDT 15m: 3079 candles 2026-11-19 – 2026-12-21
- BTC/USDT 1h: 919 candles 2026-11-13 – 2026-12-21
- BTC/USDT 4h: 379 candles 2026-10-19 – 2026-12-21
- BTC/USDT 1d: 229 candles 2026-05-06 – 2026-12-20
- ETH/USDT 5m: 8839 candles 2026-11-20 – 2026-12-21
- ETH/USDT 15m: 3079 candles 2026-11-19 – 2026-12-21
- ETH/USDT 1h: 919 candles 2026-11-13 – 2026-12-21
- ETH/USDT 4h: 379 candles 2026-10-19 – 2026-12-21
- ETH/USDT 1d: 229 candles 2026-05-06 – 2026-12-20
- SOL/USDT 5m: 8839 candles 2026-11-20 – 2026-12-21
- SOL/USDT 15m: 3079 candles 2026-11-19 – 2026-12-21
- SOL/USDT 1h: 919 candles 2026-11-13 – 2026-12-21
- SOL/USDT 4h: 379 candles 2026-10-19 – 2026-12-21
- SOL/USDT 1d: 229 candles 2026-05-06 – 2026-12-20
- XRP/USDT 5m: 8839 candles 2026-11-20 – 2026-12-21
- XRP/USDT 15m: 3079 candles 2026-11-19 – 2026-12-21
- XRP/USDT 1h: 919 candles 2026-11-13 – 2026-12-21
- XRP/USDT 4h: 379 candles 2026-10-19 – 2026-12-21
- XRP/USDT 1d: 229 candles 2026-05-06 – 2026-12-20
- BNB/USDT 5m: 8839 candles 2026-11-20 – 2026-12-21
- BNB/USDT 15m: 3079 candles 2026-11-19 – 2026-12-21
- BNB/USDT 1h: 919 candles 2026-11-13 – 2026-12-21
- BNB/USDT 4h: 379 candles 2026-10-19 – 2026-12-21
- BNB/USDT 1d: 229 candles 2026-05-06 – 2026-12-20
- XAU/USD 5m: 4999 candles 2026-12-04 – 2026-12-21
- XAU/USD 15m: 3080 candles 2026-11-19 – 2026-12-21
- XAU/USD 1h: 920 candles 2026-11-13 – 2026-12-21
- XAU/USD 4h: 380 candles 2026-10-19 – 2026-12-21
- XAU/USD 1d: 230 candles 2026-05-05 – 2026-12-20
- XAG/USD 5m: 4999 candles 2026-12-04 – 2026-12-21
- XAG/USD 15m: 3080 candles 2026-11-19 – 2026-12-21
- XAG/USD 1h: 920 candles 2026-11-13 – 2026-12-21
- XAG/USD 4h: 380 candles 2026-10-19 – 2026-12-21
- XAG/USD 1d: 230 candles 2026-05-05 – 2026-12-20

## Rejected (reason → count)

- too small vs ATR: 9436
- labels would overlap: 5983
- window too long: 1180
- overlaps another chart pattern: 1081
- not reproducible in its own window (detector values ≠ drawn values): 400
- too few candles: 202
- zone too wide vs ATR: 154
- too close to the end (not complete): 40

## Per pattern

| pattern | found | passed | published | results |
|---|---|---|---|---|
| chart:doubleBottom | 102 | 14 | long | fakeout |
| chart:doubleTop | 136 | 21 | short | fakeout |
| chart:tripleBottom | 54 | 5 | long | fakeout |
| chart:tripleTop | 57 | 7 | short | target |
| chart:inverseHeadShoulders | 54 | 15 | long | target |
| chart:headShoulders | 65 | 20 | short | target |
| chart:roundingBottom | 2 | 0 | – (standard picture only) |  |
| chart:roundingTop | 8 | 3 | short | fakeout |
| chart:fallingWedge | 186 | 42 | long | target |
| chart:risingWedge | 209 | 54 | short | target |
| chart:bullFlag | 45 | 13 | long | fakeout |
| chart:bearFlag | 53 | 15 | short | fakeout |
| chart:bullPennant | 8 | 3 | long | fakeout |
| chart:bearPennant | 13 | 9 | short | fakeout |
| chart:cupHandle | 6 | 1 | long | fakeout |
| chart:inverseCupHandle | 6 | 1 | short | target |
| chart:rectangle | 91 | 15 | long, short | fakeout, fakeout |
| chart:ascTriangle | 155 | 21 | long, short | fakeout, target |
| chart:descTriangle | 171 | 24 | long, short | fakeout, fakeout |
| chart:symTriangle | 217 | 43 | long, short | fakeout, target |
| chart:expTriangle | 43 | 5 | long, short | target, target |
| candle:hammer | 474 | 320 | long | stop |
| candle:hangingMan | 65 | 29 | short | target |
| candle:invertedHammer | 91 | 53 | long | target |
| candle:shootingStar | 573 | 392 | short | target |
| candle:bullMarubozu | 415 | 394 | long | target |
| candle:bearMarubozu | 396 | 379 | short | stop |
| candle:bullBeltHold | 272 | 269 | long | stop |
| candle:bearBeltHold | 256 | 247 | short | target |
| candle:bullEngulfing | 998 | 883 | long | stop |
| candle:bearEngulfing | 949 | 811 | short | stop |
| candle:bullHarami | 92 | 89 | long | target |
| candle:bearHarami | 72 | 71 | short | stop |
| candle:bullHaramiCross | 21 | 17 | long | target |
| candle:bearHaramiCross | 5 | 4 | short | stop |
| candle:piercingLine | 96 | 94 | long | target |
| candle:darkCloudCover | 61 | 59 | short | target |
| candle:tweezerBottom | 599 | 496 | long | target |
| candle:tweezerTop | 572 | 423 | short | stop |
| candle:bullKicker | 0 | 0 | – (standard picture only) |  |
| candle:bearKicker | 0 | 0 | – (standard picture only) |  |
| candle:matchingLow | 7 | 7 | long | target |
| candle:onNeck | 0 | 0 | – (standard picture only) |  |
| candle:inNeck | 0 | 0 | – (standard picture only) |  |
| candle:bullSeparatingLines | 28 | 26 | long | stop |
| candle:bearSeparatingLines | 39 | 39 | short | target |
| candle:morningStar | 13 | 11 | long | stop |
| candle:eveningStar | 20 | 20 | short | stop |
| candle:morningDojiStar | 17 | 15 | long | stop |
| candle:eveningDojiStar | 9 | 9 | short | stop |
| candle:bullAbandonedBaby | 0 | 0 | – (standard picture only) |  |
| candle:bearAbandonedBaby | 0 | 0 | – (standard picture only) |  |
| candle:threeWhiteSoldiers | 22 | 20 | long | target |
| candle:threeBlackCrows | 29 | 27 | short | stop |
| candle:identicalThreeCrows | 10 | 9 | short | target |
| candle:threeInsideUp | 15 | 14 | long | target |
| candle:threeInsideDown | 23 | 23 | short | stop |
| candle:threeOutsideUp | 438 | 421 | long | stop |
| candle:threeOutsideDown | 452 | 443 | short | target |
| candle:bullThreeLineStrike | 0 | 0 | – (standard picture only) |  |
| candle:bearThreeLineStrike | 0 | 0 | – (standard picture only) |  |
| candle:risingThreeMethods | 2 | 2 | long | stop |
| candle:fallingThreeMethods | 4 | 4 | short | target |
| candle:matHold | 0 | 0 | – (standard picture only) |  |
| candle:upsideTasukiGap | 0 | 0 | – (standard picture only) |  |
| candle:downsideTasukiGap | 0 | 0 | – (standard picture only) |  |
| candle:bearIslandReversal | 0 | 0 | – (standard picture only) |  |
| candle:bullIslandReversal | 0 | 0 | – (standard picture only) |  |
| candle:advanceBlock | 3 | 3 | short | target |
| candle:deliberation | 0 | 0 | – (standard picture only) |  |
| candle:stickSandwich | 6 | 5 | long | target |
| candle:bullTriStar | 0 | 0 | – (standard picture only) |  |
| candle:bearTriStar | 0 | 0 | – (standard picture only) |  |
| candle:uniqueThreeRiver | 0 | 0 | – (standard picture only) |  |
| candle:ladderBottom | 0 | 0 | – (standard picture only) |  |
| candle:homingPigeon | 2 | 2 | long | target |
| candle:upsideGapTwoCrows | 0 | 0 | – (standard picture only) |  |
| candle:concealingBabySwallow | 0 | 0 | – (standard picture only) |  |
| candle:bullBreakaway | 0 | 0 | – (standard picture only) |  |
| candle:bearBreakaway | 0 | 0 | – (standard picture only) |  |
| smc:BOS | 3780 | 2832 | long, short | info, info |
| smc:CHoCH | 3477 | 2609 | long, short | info, info |
| smc:SWP | 9858 | 6720 | long, short | info, info |
| smc:DISP | 3162 | 3157 | long, short | info, info |
| smc:FVG | 18188 | 8041 | long, short | target, stop |
| smc:OB | 1400 | 1136 | long, short | stop, stop |
| smc:BRK | 821 | 465 | long, short | target, stop |
| sd:RBR | 458 | 385 | long | stop |
| sd:DBR | 529 | 408 | long | open |
| sd:RBD | 403 | 317 | short | stop |
| sd:DBD | 585 | 489 | short | stop |
| of:vp | 35 | 35 | both | desc |
| of:vwap | 29 | 21 | both | desc |

Pattern of the week: chart:roundingTop (short)

Learning aid – not a signal. One example says nothing about the future.
