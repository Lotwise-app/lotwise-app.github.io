# Current examples – weekly report

Generated: 2026-12-28T14:36:30.495Z · window: last 30 days · markets: BTC/USDT, ETH/USDT, SOL/USDT, XRP/USDT, BNB/USDT, XAU/USD, XAG/USD · timeframes: 5m, 15m, 1h, 4h, 1d

Same detectors as the chart and the lessons. The choice never looks at the result; every result is shown.

Found: 51200 · passed the quality gate: 33072 · published: 85

## Sources

- BTC/USDT 5m: 8839 candles 2026-11-27 – 2026-12-28
- BTC/USDT 15m: 3079 candles 2026-11-26 – 2026-12-28
- BTC/USDT 1h: 919 candles 2026-11-20 – 2026-12-28
- BTC/USDT 4h: 379 candles 2026-10-26 – 2026-12-28
- BTC/USDT 1d: 229 candles 2026-05-13 – 2026-12-27
- ETH/USDT 5m: 8839 candles 2026-11-27 – 2026-12-28
- ETH/USDT 15m: 3079 candles 2026-11-26 – 2026-12-28
- ETH/USDT 1h: 919 candles 2026-11-20 – 2026-12-28
- ETH/USDT 4h: 379 candles 2026-10-26 – 2026-12-28
- ETH/USDT 1d: 229 candles 2026-05-13 – 2026-12-27
- SOL/USDT 5m: 8839 candles 2026-11-27 – 2026-12-28
- SOL/USDT 15m: 3079 candles 2026-11-26 – 2026-12-28
- SOL/USDT 1h: 919 candles 2026-11-20 – 2026-12-28
- SOL/USDT 4h: 379 candles 2026-10-26 – 2026-12-28
- SOL/USDT 1d: 229 candles 2026-05-13 – 2026-12-27
- XRP/USDT 5m: 8839 candles 2026-11-27 – 2026-12-28
- XRP/USDT 15m: 3079 candles 2026-11-26 – 2026-12-28
- XRP/USDT 1h: 919 candles 2026-11-20 – 2026-12-28
- XRP/USDT 4h: 379 candles 2026-10-26 – 2026-12-28
- XRP/USDT 1d: 229 candles 2026-05-13 – 2026-12-27
- BNB/USDT 5m: 8839 candles 2026-11-27 – 2026-12-28
- BNB/USDT 15m: 3079 candles 2026-11-26 – 2026-12-28
- BNB/USDT 1h: 919 candles 2026-11-20 – 2026-12-28
- BNB/USDT 4h: 379 candles 2026-10-26 – 2026-12-28
- BNB/USDT 1d: 229 candles 2026-05-13 – 2026-12-27
- XAU/USD 5m: 4999 candles 2026-12-11 – 2026-12-28
- XAU/USD 15m: 3080 candles 2026-11-26 – 2026-12-28
- XAU/USD 1h: 920 candles 2026-11-20 – 2026-12-28
- XAU/USD 4h: 380 candles 2026-10-26 – 2026-12-28
- XAU/USD 1d: 230 candles 2026-05-12 – 2026-12-27
- XAG/USD 5m: 4999 candles 2026-12-11 – 2026-12-28
- XAG/USD 15m: 3080 candles 2026-11-26 – 2026-12-28
- XAG/USD 1h: 920 candles 2026-11-20 – 2026-12-28
- XAG/USD 4h: 380 candles 2026-10-26 – 2026-12-28
- XAG/USD 1d: 230 candles 2026-05-12 – 2026-12-27

## Rejected (reason → count)

- too small vs ATR: 9055
- labels would overlap: 6021
- window too long: 1155
- overlaps another chart pattern: 1054
- not reproducible in its own window (detector values ≠ drawn values): 442
- too few candles: 183
- zone too wide vs ATR: 163
- too close to the end (not complete): 55

## Per pattern

| pattern | found | passed | published | results |
|---|---|---|---|---|
| chart:doubleBottom | 108 | 16 | long | fakeout |
| chart:doubleTop | 130 | 17 | short | fakeout |
| chart:tripleBottom | 57 | 4 | long | fakeout |
| chart:tripleTop | 60 | 8 | short | fakeout |
| chart:inverseHeadShoulders | 56 | 18 | long | target |
| chart:headShoulders | 56 | 17 | short | target |
| chart:roundingBottom | 5 | 1 | long | fakeout |
| chart:roundingTop | 7 | 3 | short | fakeout |
| chart:fallingWedge | 181 | 42 | long | fakeout |
| chart:risingWedge | 204 | 50 | short | target |
| chart:bullFlag | 36 | 10 | long | fakeout |
| chart:bearFlag | 41 | 16 | short | fakeout |
| chart:bullPennant | 11 | 6 | long | target |
| chart:bearPennant | 13 | 8 | short | fakeout |
| chart:cupHandle | 5 | 1 | long | fakeout |
| chart:inverseCupHandle | 8 | 2 | short | fakeout |
| chart:rectangle | 81 | 10 | long, short | target, fakeout |
| chart:ascTriangle | 160 | 21 | long, short | fakeout, target |
| chart:descTriangle | 152 | 22 | long, short | fakeout, fakeout |
| chart:symTriangle | 210 | 48 | long, short | fakeout, open |
| chart:expTriangle | 48 | 4 | long, short | fakeout, target |
| candle:hammer | 484 | 332 | long | stop |
| candle:hangingMan | 75 | 27 | short | target |
| candle:invertedHammer | 82 | 49 | long | target |
| candle:shootingStar | 558 | 388 | short | target |
| candle:bullMarubozu | 445 | 427 | long | target |
| candle:bearMarubozu | 406 | 386 | short | stop |
| candle:bullBeltHold | 248 | 243 | long | stop |
| candle:bearBeltHold | 252 | 242 | short | target |
| candle:bullEngulfing | 980 | 875 | long | target |
| candle:bearEngulfing | 957 | 832 | short | stop |
| candle:bullHarami | 90 | 86 | long | target |
| candle:bearHarami | 73 | 72 | short | stop |
| candle:bullHaramiCross | 21 | 18 | long | target |
| candle:bearHaramiCross | 8 | 7 | short | stop |
| candle:piercingLine | 92 | 90 | long | target |
| candle:darkCloudCover | 69 | 63 | short | target |
| candle:tweezerBottom | 575 | 474 | long | target |
| candle:tweezerTop | 573 | 430 | short | stop |
| candle:bullKicker | 0 | 0 | – (standard picture only) |  |
| candle:bearKicker | 0 | 0 | – (standard picture only) |  |
| candle:matchingLow | 6 | 6 | long | target |
| candle:onNeck | 0 | 0 | – (standard picture only) |  |
| candle:inNeck | 0 | 0 | – (standard picture only) |  |
| candle:bullSeparatingLines | 25 | 23 | long | target |
| candle:bearSeparatingLines | 36 | 36 | short | target |
| candle:morningStar | 16 | 15 | long | target |
| candle:eveningStar | 16 | 16 | short | stop |
| candle:morningDojiStar | 17 | 16 | long | stop |
| candle:eveningDojiStar | 8 | 7 | short | stop |
| candle:bullAbandonedBaby | 0 | 0 | – (standard picture only) |  |
| candle:bearAbandonedBaby | 0 | 0 | – (standard picture only) |  |
| candle:threeWhiteSoldiers | 27 | 26 | long | target |
| candle:threeBlackCrows | 21 | 20 | short | stop |
| candle:identicalThreeCrows | 6 | 5 | short | target |
| candle:threeInsideUp | 19 | 17 | long | stop |
| candle:threeInsideDown | 23 | 23 | short | target |
| candle:threeOutsideUp | 403 | 388 | long | stop |
| candle:threeOutsideDown | 468 | 460 | short | target |
| candle:bullThreeLineStrike | 0 | 0 | – (standard picture only) |  |
| candle:bearThreeLineStrike | 1 | 1 | short | stop |
| candle:risingThreeMethods | 0 | 0 | – (standard picture only) |  |
| candle:fallingThreeMethods | 4 | 4 | short | target |
| candle:matHold | 0 | 0 | – (standard picture only) |  |
| candle:upsideTasukiGap | 0 | 0 | – (standard picture only) |  |
| candle:downsideTasukiGap | 0 | 0 | – (standard picture only) |  |
| candle:bearIslandReversal | 0 | 0 | – (standard picture only) |  |
| candle:bullIslandReversal | 0 | 0 | – (standard picture only) |  |
| candle:advanceBlock | 3 | 3 | short | target |
| candle:deliberation | 1 | 1 | short | stop |
| candle:stickSandwich | 7 | 6 | long | target |
| candle:bullTriStar | 1 | 1 | long | stop |
| candle:bearTriStar | 0 | 0 | – (standard picture only) |  |
| candle:uniqueThreeRiver | 0 | 0 | – (standard picture only) |  |
| candle:ladderBottom | 0 | 0 | – (standard picture only) |  |
| candle:homingPigeon | 2 | 2 | long | target |
| candle:upsideGapTwoCrows | 0 | 0 | – (standard picture only) |  |
| candle:concealingBabySwallow | 0 | 0 | – (standard picture only) |  |
| candle:bullBreakaway | 0 | 0 | – (standard picture only) |  |
| candle:bearBreakaway | 0 | 0 | – (standard picture only) |  |
| smc:BOS | 3700 | 2779 | long, short | info, info |
| smc:CHoCH | 3395 | 2601 | long, short | info, info |
| smc:SWP | 9490 | 6502 | long, short | info, info |
| smc:DISP | 3287 | 3284 | long, short | info, info |
| smc:FVG | 18387 | 8241 | long, short | stop, target |
| smc:OB | 1381 | 1125 | long, short | stop, stop |
| smc:BRK | 771 | 453 | long, short | target, stop |
| sd:RBR | 480 | 383 | long | stop |
| sd:DBR | 552 | 430 | long | open |
| sd:RBD | 407 | 310 | short | stop |
| sd:DBD | 560 | 467 | short | target |
| of:vp | 35 | 35 | both | desc |
| of:vwap | 28 | 21 | both | desc |

Pattern of the week: candle:bullMarubozu (long)

Learning aid – not a signal. One example says nothing about the future.
