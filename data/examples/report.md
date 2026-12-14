# Current examples – weekly report

Generated: 2026-12-14T02:29:31.151Z · window: last 30 days · markets: BTC/USDT, ETH/USDT, SOL/USDT, XRP/USDT, BNB/USDT, XAU/USD, XAG/USD · timeframes: 5m, 15m, 1h, 4h, 1d

Same detectors as the chart and the lessons. The choice never looks at the result; every result is shown.

Found: 52549 · passed the quality gate: 33627 · published: 81

## Sources

- BTC/USDT 5m: 8839 candles 2026-11-13 – 2026-12-14
- BTC/USDT 15m: 3079 candles 2026-11-12 – 2026-12-14
- BTC/USDT 1h: 919 candles 2026-11-05 – 2026-12-14
- BTC/USDT 4h: 379 candles 2026-10-11 – 2026-12-13
- BTC/USDT 1d: 229 candles 2026-04-29 – 2026-12-13
- ETH/USDT 5m: 8839 candles 2026-11-13 – 2026-12-14
- ETH/USDT 15m: 3079 candles 2026-11-12 – 2026-12-14
- ETH/USDT 1h: 919 candles 2026-11-05 – 2026-12-14
- ETH/USDT 4h: 379 candles 2026-10-11 – 2026-12-13
- ETH/USDT 1d: 229 candles 2026-04-29 – 2026-12-13
- SOL/USDT 5m: 8839 candles 2026-11-13 – 2026-12-14
- SOL/USDT 15m: 3079 candles 2026-11-12 – 2026-12-14
- SOL/USDT 1h: 919 candles 2026-11-05 – 2026-12-14
- SOL/USDT 4h: 379 candles 2026-10-11 – 2026-12-13
- SOL/USDT 1d: 229 candles 2026-04-29 – 2026-12-13
- XRP/USDT 5m: 8839 candles 2026-11-13 – 2026-12-14
- XRP/USDT 15m: 3079 candles 2026-11-12 – 2026-12-14
- XRP/USDT 1h: 919 candles 2026-11-05 – 2026-12-14
- XRP/USDT 4h: 379 candles 2026-10-11 – 2026-12-13
- XRP/USDT 1d: 229 candles 2026-04-29 – 2026-12-13
- BNB/USDT 5m: 8839 candles 2026-11-13 – 2026-12-14
- BNB/USDT 15m: 3079 candles 2026-11-12 – 2026-12-14
- BNB/USDT 1h: 919 candles 2026-11-05 – 2026-12-14
- BNB/USDT 4h: 379 candles 2026-10-11 – 2026-12-13
- BNB/USDT 1d: 229 candles 2026-04-29 – 2026-12-13
- XAU/USD 5m: 4999 candles 2026-11-26 – 2026-12-14
- XAU/USD 15m: 3080 candles 2026-11-12 – 2026-12-14
- XAU/USD 1h: 920 candles 2026-11-05 – 2026-12-14
- XAU/USD 4h: 380 candles 2026-10-11 – 2026-12-13
- XAU/USD 1d: 230 candles 2026-04-28 – 2026-12-13
- XAG/USD 5m: 4999 candles 2026-11-26 – 2026-12-14
- XAG/USD 15m: 3080 candles 2026-11-12 – 2026-12-14
- XAG/USD 1h: 920 candles 2026-11-05 – 2026-12-14
- XAG/USD 4h: 380 candles 2026-10-11 – 2026-12-13
- XAG/USD 1d: 230 candles 2026-04-28 – 2026-12-13

## Rejected (reason → count)

- too small vs ATR: 9837
- labels would overlap: 6080
- overlaps another chart pattern: 1071
- window too long: 1037
- not reproducible in its own window (detector values ≠ drawn values): 420
- too few candles: 227
- zone too wide vs ATR: 148
- too close to the end (not complete): 102

## Per pattern

| pattern | found | passed | published | results |
|---|---|---|---|---|
| chart:doubleBottom | 119 | 15 | long | fakeout |
| chart:doubleTop | 133 | 22 | short | fakeout |
| chart:tripleBottom | 57 | 4 | long | fakeout |
| chart:tripleTop | 65 | 4 | short | target |
| chart:inverseHeadShoulders | 49 | 10 | long | target |
| chart:headShoulders | 64 | 21 | short | target |
| chart:roundingBottom | 3 | 0 | – (standard picture only) |  |
| chart:roundingTop | 6 | 1 | short | target |
| chart:fallingWedge | 176 | 39 | long | fakeout |
| chart:risingWedge | 205 | 52 | short | target |
| chart:bullFlag | 41 | 13 | long | fakeout |
| chart:bearFlag | 49 | 17 | short | fakeout |
| chart:bullPennant | 8 | 0 | – (standard picture only) |  |
| chart:bearPennant | 12 | 7 | short | target |
| chart:cupHandle | 6 | 1 | long | fakeout |
| chart:inverseCupHandle | 5 | 1 | short | target |
| chart:rectangle | 88 | 16 | long, short | fakeout, fakeout |
| chart:ascTriangle | 152 | 23 | long, short | fakeout, target |
| chart:descTriangle | 166 | 29 | long, short | fakeout, fakeout |
| chart:symTriangle | 232 | 44 | long, short | fakeout, target |
| chart:expTriangle | 43 | 6 | long, short | target, target |
| candle:hammer | 484 | 321 | long | stop |
| candle:hangingMan | 59 | 29 | short | target |
| candle:invertedHammer | 89 | 46 | long | target |
| candle:shootingStar | 573 | 380 | short | target |
| candle:bullMarubozu | 417 | 400 | long | stop |
| candle:bearMarubozu | 428 | 412 | short | target |
| candle:bullBeltHold | 304 | 297 | long | stop |
| candle:bearBeltHold | 270 | 262 | short | target |
| candle:bullEngulfing | 1050 | 932 | long | stop |
| candle:bearEngulfing | 937 | 788 | short | stop |
| candle:bullHarami | 92 | 88 | long | target |
| candle:bearHarami | 67 | 66 | short | target |
| candle:bullHaramiCross | 14 | 12 | long | stop |
| candle:bearHaramiCross | 5 | 5 | short | stop |
| candle:piercingLine | 89 | 87 | long | target |
| candle:darkCloudCover | 63 | 61 | short | target |
| candle:tweezerBottom | 640 | 515 | long | target |
| candle:tweezerTop | 536 | 392 | short | stop |
| candle:bullKicker | 0 | 0 | – (standard picture only) |  |
| candle:bearKicker | 0 | 0 | – (standard picture only) |  |
| candle:matchingLow | 9 | 8 | long | target |
| candle:onNeck | 0 | 0 | – (standard picture only) |  |
| candle:inNeck | 0 | 0 | – (standard picture only) |  |
| candle:bullSeparatingLines | 28 | 26 | long | stop |
| candle:bearSeparatingLines | 39 | 39 | short | target |
| candle:morningStar | 16 | 14 | long | target |
| candle:eveningStar | 25 | 23 | short | stop |
| candle:morningDojiStar | 20 | 19 | long | stop |
| candle:eveningDojiStar | 14 | 14 | short | stop |
| candle:bullAbandonedBaby | 0 | 0 | – (standard picture only) |  |
| candle:bearAbandonedBaby | 0 | 0 | – (standard picture only) |  |
| candle:threeWhiteSoldiers | 32 | 30 | long | open |
| candle:threeBlackCrows | 34 | 32 | short | target |
| candle:identicalThreeCrows | 14 | 13 | short | target |
| candle:threeInsideUp | 20 | 19 | long | target |
| candle:threeInsideDown | 18 | 18 | short | target |
| candle:threeOutsideUp | 453 | 433 | long | stop |
| candle:threeOutsideDown | 451 | 439 | short | stop |
| candle:bullThreeLineStrike | 0 | 0 | – (standard picture only) |  |
| candle:bearThreeLineStrike | 0 | 0 | – (standard picture only) |  |
| candle:risingThreeMethods | 3 | 3 | long | target |
| candle:fallingThreeMethods | 4 | 4 | short | stop |
| candle:matHold | 0 | 0 | – (standard picture only) |  |
| candle:upsideTasukiGap | 0 | 0 | – (standard picture only) |  |
| candle:downsideTasukiGap | 0 | 0 | – (standard picture only) |  |
| candle:bearIslandReversal | 0 | 0 | – (standard picture only) |  |
| candle:bullIslandReversal | 0 | 0 | – (standard picture only) |  |
| candle:advanceBlock | 1 | 1 | short | target |
| candle:deliberation | 0 | 0 | – (standard picture only) |  |
| candle:stickSandwich | 4 | 3 | long | stop |
| candle:bullTriStar | 0 | 0 | – (standard picture only) |  |
| candle:bearTriStar | 0 | 0 | – (standard picture only) |  |
| candle:uniqueThreeRiver | 0 | 0 | – (standard picture only) |  |
| candle:ladderBottom | 0 | 0 | – (standard picture only) |  |
| candle:homingPigeon | 5 | 3 | long | stop |
| candle:upsideGapTwoCrows | 0 | 0 | – (standard picture only) |  |
| candle:concealingBabySwallow | 0 | 0 | – (standard picture only) |  |
| candle:bullBreakaway | 0 | 0 | – (standard picture only) |  |
| candle:bearBreakaway | 0 | 0 | – (standard picture only) |  |
| smc:BOS | 3809 | 2860 | long, short | info, info |
| smc:CHoCH | 3553 | 2626 | long, short | info, info |
| smc:SWP | 9651 | 6571 | long, short | info, info |
| smc:DISP | 3345 | 3329 | long, short | info, info |
| smc:FVG | 18653 | 8238 | long, short | target, target |
| smc:OB | 1548 | 1241 | long, short | stop, stop |
| smc:BRK | 863 | 481 | long, short | target, stop |
| sd:RBR | 476 | 406 | long | stop |
| sd:DBR | 568 | 451 | long | open |
| sd:RBD | 399 | 314 | short | stop |
| sd:DBD | 635 | 509 | short | stop |
| of:vp | 35 | 35 | both | desc |
| of:vwap | 28 | 7 | both | desc |

Pattern of the week: sd:RBR (long)

Learning aid – not a signal. One example says nothing about the future.
