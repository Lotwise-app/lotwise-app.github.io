# Current examples – weekly report

Generated: 2026-12-14T22:59:18.804Z · window: last 30 days · markets: BTC/USDT, ETH/USDT, SOL/USDT, XRP/USDT, BNB/USDT, XAU/USD, XAG/USD · timeframes: 5m, 15m, 1h, 4h, 1d

Same detectors as the chart and the lessons. The choice never looks at the result; every result is shown.

Found: 52660 · passed the quality gate: 33799 · published: 81

## Sources

- BTC/USDT 5m: 8839 candles 2026-11-14 – 2026-12-14
- BTC/USDT 15m: 3079 candles 2026-11-12 – 2026-12-14
- BTC/USDT 1h: 919 candles 2026-11-06 – 2026-12-14
- BTC/USDT 4h: 379 candles 2026-10-12 – 2026-12-14
- BTC/USDT 1d: 229 candles 2026-04-29 – 2026-12-13
- ETH/USDT 5m: 8839 candles 2026-11-14 – 2026-12-14
- ETH/USDT 15m: 3079 candles 2026-11-12 – 2026-12-14
- ETH/USDT 1h: 919 candles 2026-11-06 – 2026-12-14
- ETH/USDT 4h: 379 candles 2026-10-12 – 2026-12-14
- ETH/USDT 1d: 229 candles 2026-04-29 – 2026-12-13
- SOL/USDT 5m: 8839 candles 2026-11-14 – 2026-12-14
- SOL/USDT 15m: 3079 candles 2026-11-12 – 2026-12-14
- SOL/USDT 1h: 919 candles 2026-11-06 – 2026-12-14
- SOL/USDT 4h: 379 candles 2026-10-12 – 2026-12-14
- SOL/USDT 1d: 229 candles 2026-04-29 – 2026-12-13
- XRP/USDT 5m: 8839 candles 2026-11-14 – 2026-12-14
- XRP/USDT 15m: 3079 candles 2026-11-12 – 2026-12-14
- XRP/USDT 1h: 919 candles 2026-11-06 – 2026-12-14
- XRP/USDT 4h: 379 candles 2026-10-12 – 2026-12-14
- XRP/USDT 1d: 229 candles 2026-04-29 – 2026-12-13
- BNB/USDT 5m: 8839 candles 2026-11-14 – 2026-12-14
- BNB/USDT 15m: 3079 candles 2026-11-12 – 2026-12-14
- BNB/USDT 1h: 919 candles 2026-11-06 – 2026-12-14
- BNB/USDT 4h: 379 candles 2026-10-12 – 2026-12-14
- BNB/USDT 1d: 229 candles 2026-04-29 – 2026-12-13
- XAU/USD 5m: 4999 candles 2026-11-27 – 2026-12-14
- XAU/USD 15m: 3080 candles 2026-11-12 – 2026-12-14
- XAU/USD 1h: 920 candles 2026-11-06 – 2026-12-14
- XAU/USD 4h: 380 candles 2026-10-12 – 2026-12-14
- XAU/USD 1d: 230 candles 2026-04-28 – 2026-12-13
- XAG/USD 5m: 4999 candles 2026-11-27 – 2026-12-14
- XAG/USD 15m: 3080 candles 2026-11-12 – 2026-12-14
- XAG/USD 1h: 920 candles 2026-11-06 – 2026-12-14
- XAG/USD 4h: 380 candles 2026-10-12 – 2026-12-14
- XAG/USD 1d: 230 candles 2026-04-28 – 2026-12-13

## Rejected (reason → count)

- too small vs ATR: 9831
- labels would overlap: 6014
- window too long: 1091
- overlaps another chart pattern: 1090
- not reproducible in its own window (detector values ≠ drawn values): 402
- too few candles: 229
- zone too wide vs ATR: 143
- too close to the end (not complete): 61

## Per pattern

| pattern | found | passed | published | results |
|---|---|---|---|---|
| chart:doubleBottom | 118 | 15 | long | fakeout |
| chart:doubleTop | 137 | 23 | short | fakeout |
| chart:tripleBottom | 58 | 4 | long | fakeout |
| chart:tripleTop | 63 | 5 | short | target |
| chart:inverseHeadShoulders | 52 | 11 | long | target |
| chart:headShoulders | 66 | 21 | short | target |
| chart:roundingBottom | 3 | 0 | – (standard picture only) |  |
| chart:roundingTop | 7 | 2 | short | target |
| chart:fallingWedge | 180 | 41 | long | fakeout |
| chart:risingWedge | 209 | 54 | short | target |
| chart:bullFlag | 43 | 14 | long | fakeout |
| chart:bearFlag | 52 | 17 | short | fakeout |
| chart:bullPennant | 8 | 0 | – (standard picture only) |  |
| chart:bearPennant | 13 | 7 | short | fakeout |
| chart:cupHandle | 6 | 1 | long | fakeout |
| chart:inverseCupHandle | 5 | 1 | short | target |
| chart:rectangle | 90 | 16 | long, short | fakeout, fakeout |
| chart:ascTriangle | 159 | 23 | long, short | fakeout, target |
| chart:descTriangle | 165 | 26 | long, short | fakeout, fakeout |
| chart:symTriangle | 228 | 41 | long, short | fakeout, target |
| chart:expTriangle | 41 | 6 | long, short | target, target |
| candle:hammer | 485 | 323 | long | stop |
| candle:hangingMan | 59 | 28 | short | target |
| candle:invertedHammer | 88 | 46 | long | target |
| candle:shootingStar | 586 | 391 | short | target |
| candle:bullMarubozu | 419 | 403 | long | stop |
| candle:bearMarubozu | 436 | 421 | short | target |
| candle:bullBeltHold | 300 | 295 | long | stop |
| candle:bearBeltHold | 277 | 269 | short | target |
| candle:bullEngulfing | 1047 | 932 | long | stop |
| candle:bearEngulfing | 933 | 786 | short | stop |
| candle:bullHarami | 96 | 93 | long | target |
| candle:bearHarami | 68 | 67 | short | target |
| candle:bullHaramiCross | 16 | 14 | long | stop |
| candle:bearHaramiCross | 5 | 5 | short | stop |
| candle:piercingLine | 92 | 90 | long | target |
| candle:darkCloudCover | 65 | 63 | short | target |
| candle:tweezerBottom | 642 | 519 | long | target |
| candle:tweezerTop | 536 | 395 | short | stop |
| candle:bullKicker | 0 | 0 | – (standard picture only) |  |
| candle:bearKicker | 0 | 0 | – (standard picture only) |  |
| candle:matchingLow | 9 | 9 | long | target |
| candle:onNeck | 0 | 0 | – (standard picture only) |  |
| candle:inNeck | 0 | 0 | – (standard picture only) |  |
| candle:bullSeparatingLines | 28 | 26 | long | stop |
| candle:bearSeparatingLines | 43 | 42 | short | target |
| candle:morningStar | 18 | 17 | long | target |
| candle:eveningStar | 25 | 23 | short | stop |
| candle:morningDojiStar | 21 | 20 | long | stop |
| candle:eveningDojiStar | 14 | 14 | short | stop |
| candle:bullAbandonedBaby | 0 | 0 | – (standard picture only) |  |
| candle:bearAbandonedBaby | 0 | 0 | – (standard picture only) |  |
| candle:threeWhiteSoldiers | 33 | 31 | long | target |
| candle:threeBlackCrows | 34 | 32 | short | target |
| candle:identicalThreeCrows | 14 | 13 | short | target |
| candle:threeInsideUp | 21 | 20 | long | target |
| candle:threeInsideDown | 20 | 20 | short | target |
| candle:threeOutsideUp | 452 | 433 | long | open |
| candle:threeOutsideDown | 456 | 444 | short | stop |
| candle:bullThreeLineStrike | 0 | 0 | – (standard picture only) |  |
| candle:bearThreeLineStrike | 0 | 0 | – (standard picture only) |  |
| candle:risingThreeMethods | 3 | 3 | long | target |
| candle:fallingThreeMethods | 3 | 3 | short | target |
| candle:matHold | 0 | 0 | – (standard picture only) |  |
| candle:upsideTasukiGap | 0 | 0 | – (standard picture only) |  |
| candle:downsideTasukiGap | 0 | 0 | – (standard picture only) |  |
| candle:bearIslandReversal | 0 | 0 | – (standard picture only) |  |
| candle:bullIslandReversal | 0 | 0 | – (standard picture only) |  |
| candle:advanceBlock | 2 | 2 | short | target |
| candle:deliberation | 0 | 0 | – (standard picture only) |  |
| candle:stickSandwich | 4 | 3 | long | stop |
| candle:bullTriStar | 0 | 0 | – (standard picture only) |  |
| candle:bearTriStar | 0 | 0 | – (standard picture only) |  |
| candle:uniqueThreeRiver | 0 | 0 | – (standard picture only) |  |
| candle:ladderBottom | 0 | 0 | – (standard picture only) |  |
| candle:homingPigeon | 4 | 4 | long | stop |
| candle:upsideGapTwoCrows | 0 | 0 | – (standard picture only) |  |
| candle:concealingBabySwallow | 0 | 0 | – (standard picture only) |  |
| candle:bullBreakaway | 0 | 0 | – (standard picture only) |  |
| candle:bearBreakaway | 0 | 0 | – (standard picture only) |  |
| smc:BOS | 3790 | 2845 | long, short | info, info |
| smc:CHoCH | 3569 | 2652 | long, short | info, info |
| smc:SWP | 9787 | 6642 | long, short | info, info |
| smc:DISP | 3306 | 3297 | long, short | info, info |
| smc:FVG | 18650 | 8274 | long, short | target, target |
| smc:OB | 1517 | 1235 | long, short | stop, stop |
| smc:BRK | 866 | 485 | long, short | target, stop |
| sd:RBR | 474 | 406 | long | stop |
| sd:DBR | 567 | 457 | long | open |
| sd:RBD | 405 | 323 | short | stop |
| sd:DBD | 609 | 500 | short | stop |
| of:vp | 35 | 35 | both | desc |
| of:vwap | 28 | 21 | both | desc |

Pattern of the week: sd:RBR (long)

Learning aid – not a signal. One example says nothing about the future.
