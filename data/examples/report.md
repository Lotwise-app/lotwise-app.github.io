# Current examples – weekly report

Generated: 2026-12-19T16:55:26.463Z · window: last 30 days · markets: BTC/USDT, ETH/USDT, SOL/USDT, XRP/USDT, BNB/USDT, XAU/USD, XAG/USD · timeframes: 5m, 15m, 1h, 4h, 1d

Same detectors as the chart and the lessons. The choice never looks at the result; every result is shown.

Found: 52014 · passed the quality gate: 33198 · published: 82

## Sources

- BTC/USDT 5m: 8839 candles 2026-11-19 – 2026-12-19
- BTC/USDT 15m: 3079 candles 2026-11-17 – 2026-12-19
- BTC/USDT 1h: 919 candles 2026-11-11 – 2026-12-19
- BTC/USDT 4h: 379 candles 2026-10-17 – 2026-12-19
- BTC/USDT 1d: 229 candles 2026-05-04 – 2026-12-18
- ETH/USDT 5m: 8839 candles 2026-11-19 – 2026-12-19
- ETH/USDT 15m: 3079 candles 2026-11-17 – 2026-12-19
- ETH/USDT 1h: 919 candles 2026-11-11 – 2026-12-19
- ETH/USDT 4h: 379 candles 2026-10-17 – 2026-12-19
- ETH/USDT 1d: 229 candles 2026-05-04 – 2026-12-18
- SOL/USDT 5m: 8839 candles 2026-11-19 – 2026-12-19
- SOL/USDT 15m: 3079 candles 2026-11-17 – 2026-12-19
- SOL/USDT 1h: 919 candles 2026-11-11 – 2026-12-19
- SOL/USDT 4h: 379 candles 2026-10-17 – 2026-12-19
- SOL/USDT 1d: 229 candles 2026-05-04 – 2026-12-18
- XRP/USDT 5m: 8839 candles 2026-11-19 – 2026-12-19
- XRP/USDT 15m: 3079 candles 2026-11-17 – 2026-12-19
- XRP/USDT 1h: 919 candles 2026-11-11 – 2026-12-19
- XRP/USDT 4h: 379 candles 2026-10-17 – 2026-12-19
- XRP/USDT 1d: 229 candles 2026-05-04 – 2026-12-18
- BNB/USDT 5m: 8839 candles 2026-11-19 – 2026-12-19
- BNB/USDT 15m: 3079 candles 2026-11-17 – 2026-12-19
- BNB/USDT 1h: 919 candles 2026-11-11 – 2026-12-19
- BNB/USDT 4h: 379 candles 2026-10-17 – 2026-12-19
- BNB/USDT 1d: 229 candles 2026-05-04 – 2026-12-18
- XAU/USD 5m: 4999 candles 2026-12-02 – 2026-12-19
- XAU/USD 15m: 3080 candles 2026-11-17 – 2026-12-19
- XAU/USD 1h: 920 candles 2026-11-11 – 2026-12-19
- XAU/USD 4h: 380 candles 2026-10-17 – 2026-12-19
- XAU/USD 1d: 230 candles 2026-05-03 – 2026-12-18
- XAG/USD 5m: 5000 candles 2026-12-02 – 2026-12-19
- XAG/USD 15m: 3080 candles 2026-11-17 – 2026-12-19
- XAG/USD 1h: 920 candles 2026-11-11 – 2026-12-19
- XAG/USD 4h: 380 candles 2026-10-17 – 2026-12-19
- XAG/USD 1d: 230 candles 2026-05-03 – 2026-12-18

## Rejected (reason → count)

- too small vs ATR: 9654
- labels would overlap: 6084
- window too long: 1186
- overlaps another chart pattern: 1112
- not reproducible in its own window (detector values ≠ drawn values): 407
- too few candles: 214
- zone too wide vs ATR: 133
- too close to the end (not complete): 26

## Per pattern

| pattern | found | passed | published | results |
|---|---|---|---|---|
| chart:doubleBottom | 110 | 15 | long | fakeout |
| chart:doubleTop | 139 | 22 | short | fakeout |
| chart:tripleBottom | 56 | 5 | long | fakeout |
| chart:tripleTop | 56 | 7 | short | target |
| chart:inverseHeadShoulders | 57 | 17 | long | target |
| chart:headShoulders | 65 | 20 | short | target |
| chart:roundingBottom | 2 | 0 | – (standard picture only) |  |
| chart:roundingTop | 8 | 3 | short | fakeout |
| chart:fallingWedge | 191 | 45 | long | target |
| chart:risingWedge | 215 | 56 | short | target |
| chart:bullFlag | 54 | 17 | long | fakeout |
| chart:bearFlag | 52 | 15 | short | fakeout |
| chart:bullPennant | 12 | 2 | long | fakeout |
| chart:bearPennant | 14 | 9 | short | fakeout |
| chart:cupHandle | 6 | 1 | long | fakeout |
| chart:inverseCupHandle | 5 | 1 | short | target |
| chart:rectangle | 89 | 16 | long, short | fakeout, fakeout |
| chart:ascTriangle | 168 | 22 | long, short | fakeout, target |
| chart:descTriangle | 168 | 21 | long, short | fakeout, fakeout |
| chart:symTriangle | 224 | 44 | long, short | fakeout, target |
| chart:expTriangle | 44 | 5 | long, short | target, target |
| candle:hammer | 471 | 321 | long | stop |
| candle:hangingMan | 62 | 28 | short | target |
| candle:invertedHammer | 91 | 53 | long | target |
| candle:shootingStar | 582 | 391 | short | target |
| candle:bullMarubozu | 417 | 397 | long | target |
| candle:bearMarubozu | 392 | 378 | short | stop |
| candle:bullBeltHold | 279 | 275 | long | stop |
| candle:bearBeltHold | 242 | 234 | short | target |
| candle:bullEngulfing | 991 | 882 | long | target |
| candle:bearEngulfing | 936 | 795 | short | stop |
| candle:bullHarami | 96 | 94 | long | target |
| candle:bearHarami | 70 | 69 | short | stop |
| candle:bullHaramiCross | 16 | 14 | long | target |
| candle:bearHaramiCross | 5 | 5 | short | stop |
| candle:piercingLine | 95 | 93 | long | target |
| candle:darkCloudCover | 65 | 63 | short | target |
| candle:tweezerBottom | 612 | 502 | long | target |
| candle:tweezerTop | 549 | 404 | short | stop |
| candle:bullKicker | 0 | 0 | – (standard picture only) |  |
| candle:bearKicker | 0 | 0 | – (standard picture only) |  |
| candle:matchingLow | 9 | 9 | long | target |
| candle:onNeck | 0 | 0 | – (standard picture only) |  |
| candle:inNeck | 0 | 0 | – (standard picture only) |  |
| candle:bullSeparatingLines | 30 | 28 | long | stop |
| candle:bearSeparatingLines | 42 | 42 | short | target |
| candle:morningStar | 14 | 13 | long | stop |
| candle:eveningStar | 21 | 20 | short | stop |
| candle:morningDojiStar | 19 | 18 | long | stop |
| candle:eveningDojiStar | 13 | 13 | short | stop |
| candle:bullAbandonedBaby | 0 | 0 | – (standard picture only) |  |
| candle:bearAbandonedBaby | 0 | 0 | – (standard picture only) |  |
| candle:threeWhiteSoldiers | 25 | 22 | long | target |
| candle:threeBlackCrows | 28 | 26 | short | stop |
| candle:identicalThreeCrows | 9 | 8 | short | target |
| candle:threeInsideUp | 17 | 16 | long | target |
| candle:threeInsideDown | 21 | 21 | short | stop |
| candle:threeOutsideUp | 427 | 409 | long | stop |
| candle:threeOutsideDown | 453 | 439 | short | target |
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
| candle:homingPigeon | 4 | 4 | long | stop |
| candle:upsideGapTwoCrows | 0 | 0 | – (standard picture only) |  |
| candle:concealingBabySwallow | 0 | 0 | – (standard picture only) |  |
| candle:bullBreakaway | 0 | 0 | – (standard picture only) |  |
| candle:bearBreakaway | 0 | 0 | – (standard picture only) |  |
| smc:BOS | 3852 | 2888 | long, short | info, info |
| smc:CHoCH | 3483 | 2607 | long, short | info, info |
| smc:SWP | 9884 | 6673 | long, short | info, info |
| smc:DISP | 3190 | 3187 | long, short | info, info |
| smc:FVG | 18401 | 8078 | long, short | target, stop |
| smc:OB | 1426 | 1153 | long, short | stop, stop |
| smc:BRK | 840 | 469 | long, short | target, stop |
| sd:RBR | 465 | 396 | long | stop |
| sd:DBR | 546 | 434 | long | open |
| sd:RBD | 402 | 319 | short | stop |
| sd:DBD | 607 | 495 | short | stop |
| of:vp | 35 | 35 | both | desc |
| of:vwap | 30 | 21 | both | desc |

Pattern of the week: chart:roundingTop (short)

Learning aid – not a signal. One example says nothing about the future.
