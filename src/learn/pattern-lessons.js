/* Lotwise v4.2 – course stage 10: one lesson per chart pattern (pair) and per important candle pattern (pair).
   Shared by the course generator (scripts/learn-content/stage10-patterns.mjs) and the pattern library (pattern-lib.js),
   so the lesson list and the pattern cards on /learn/10/ can never drift apart. Chapter ids 10.1–10.6 stay unchanged
   (stored progress keeps working); the pattern lessons follow as 10.7 … */
var LotwisePatLessons = (function () {
  "use strict";
  var LIST = [
    ["10.7", "chart", ["doubleBottom", "doubleTop"]],
    ["10.8", "chart", ["tripleBottom", "tripleTop"]],
    ["10.9", "chart", ["inverseHeadShoulders", "headShoulders"]],
    ["10.10", "chart", ["roundingBottom", "roundingTop"]],
    ["10.11", "chart", ["cupHandle", "inverseCupHandle"]],
    ["10.12", "chart", ["bullFlag", "bearFlag"]],
    ["10.13", "chart", ["bullPennant", "bearPennant"]],
    ["10.14", "chart", ["ascTriangle", "descTriangle"]],
    ["10.15", "chart", ["symTriangle", "expTriangle"]],
    ["10.16", "chart", ["rectangle"]],
    ["10.17", "chart", ["fallingWedge", "risingWedge"]],
    ["10.18", "candle", ["hammer", "hangingMan"]],
    ["10.19", "candle", ["invertedHammer", "shootingStar"]],
    ["10.20", "candle", ["doji", "spinningTop", "dragonflyDoji", "gravestoneDoji", "longLeggedDoji"]],
    ["10.21", "candle", ["bullMarubozu", "bearMarubozu", "bullBeltHold", "bearBeltHold"]],
    ["10.22", "candle", ["bullEngulfing", "bearEngulfing"]],
    ["10.23", "candle", ["bullHarami", "bearHarami", "bullHaramiCross", "bearHaramiCross"]],
    ["10.24", "candle", ["piercingLine", "darkCloudCover"]],
    ["10.25", "candle", ["tweezerBottom", "tweezerTop"]],
    ["10.26", "candle", ["morningStar", "eveningStar", "morningDojiStar", "eveningDojiStar"]],
    ["10.27", "candle", ["threeWhiteSoldiers", "threeBlackCrows"]],
    ["10.28", "candle", ["threeInsideUp", "threeInsideDown", "threeOutsideUp", "threeOutsideDown"]]
  ];
  /* overview chapters: which pattern lessons they point to */
  var OVERVIEW = { "10.2": ["10.7", "10.8", "10.9", "10.10", "10.11"], "10.3": ["10.12", "10.13", "10.14", "10.15", "10.16", "10.17"],
    "10.4": ["10.18", "10.19", "10.20", "10.21"], "10.5": ["10.22", "10.23", "10.24", "10.25", "10.26", "10.27", "10.28"] };
  var BY_ID = {}; LIST.forEach(function (x) { BY_ID[x[0]] = { id: x[0], kind: x[1], ids: x[2] }; });
  function lessonOf(kind, id) { for (var i = 0; i < LIST.length; i++) if (LIST[i][1] === kind && LIST[i][2].indexOf(id) >= 0) return LIST[i][0]; return null; }
  var api = { LIST: LIST, OVERVIEW: OVERVIEW, BY_ID: BY_ID, lessonOf: lessonOf, ids: LIST.map(function (x) { return x[0]; }) };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  return api;
})();
