/* Generated from src/ – do not edit, run npm run build */
(function(root) {
  "use strict";
  var LM = root.LearnMath || (typeof require === "function" ? require("./learn-math.js") : null);
  var SMC = root.LotwiseSMC || (typeof require === "function" ? (function() {
    try {
      return require("./smc.js");
    } catch (e) {
      return null;
    }
  })() : null);
  var PINK = "#F472B6";
  var GREEN = "#22C55E", RED = "#EF4444", GRAY = "#94A3B8", DOJI = "#CBD5E1";
  var AMBER = "#F59E0B", VIOLET = "#A78BFA", BLUE = "#3B82F6", ORANGE = "#F97316";
  var W = 280, H = 140;
  function K(o, h, l, c) {
    return { o, h, l, c };
  }
  var DATA = {
    // 4.2 BOS: swing high (2/2) at #2 = 108, green #6 closes its BODY above 108
    bos: [
      K(100, 102, 99, 101.5),
      K(101.5, 104, 101, 103.5),
      K(103.5, 108, 103, 104.5),
      K(104.5, 105.5, 100.5, 101),
      K(101, 103, 99.5, 102.5),
      K(102.5, 106, 101.5, 105.5),
      K(105.5, 111, 105, 110.5),
      K(110.5, 112, 109, 111.5)
    ],
    // Counter-example: wick above 108, close below → NOT a BOS
    noBos: [
      K(100, 102, 99, 101.5),
      K(101.5, 104, 101, 103.5),
      K(103.5, 108, 103, 104.5),
      K(104.5, 105.5, 100.5, 101),
      K(101, 103, 99.5, 102.5),
      K(102.5, 106, 101.5, 105.5),
      K(105.5, 110, 105, 107.5),
      K(107.5, 108.5, 104, 105)
    ],
    // 4.3 CHoCH up: LH (108) + LL (101), then a close above the last LH
    choch: [
      K(106, 107.5, 105.5, 107),
      K(107, 108.5, 106.5, 108),
      K(108, 110, 106, 106.5),
      K(106.5, 107, 104.8, 105.2),
      K(105.2, 106, 104, 105.6),
      K(105.6, 107, 105, 106.8),
      K(106.8, 108, 106, 106.3),
      K(106.3, 106.6, 103.5, 103.8),
      K(103.8, 104.2, 101, 101.8),
      K(101.8, 103.5, 101.5, 103.2),
      K(103.2, 105.5, 102.8, 105.2),
      K(105.2, 109.5, 104.8, 109),
      K(109, 110.5, 108.5, 110)
    ],
    // 4.1 Swings: HH / HL
    swings: [
      K(100, 101, 99.5, 100.8),
      K(100.8, 102.5, 100.4, 102.2),
      K(102.2, 104, 101.8, 102.6),
      K(102.6, 103, 101, 101.4),
      K(101.4, 102, 100.5, 101.8),
      K(101.8, 104.5, 101.6, 104.2),
      K(104.2, 106.5, 103.9, 105.6),
      K(105.6, 106, 103.6, 103.9),
      K(103.9, 104.4, 102.8, 104.1),
      K(104.1, 107, 103.8, 106.7),
      K(106.7, 108.8, 106.3, 108.4),
      K(108.4, 108.5, 107, 107.4),
      K(107.4, 107.8, 106.4, 107.6)
    ],
    // 4.4 Sweep: swing low 100, wick to 99, close back above
    liq: [
      K(104, 104.5, 102, 102.5),
      K(102.5, 103, 101, 101.5),
      K(101.5, 102.5, 100, 102),
      K(102, 104, 101.5, 103.5),
      K(103.5, 105, 103, 104.5),
      K(104.5, 105, 102.5, 103),
      K(103, 103.5, 101.2, 101.6),
      K(101.6, 102.8, 99, 102.4),
      K(102.4, 104.5, 102, 104)
    ],
    // 4.6 FVG: c1 #1 (High 102), c2 #2, c3 #3 (Low 104) → zone 102–104
    fvg: [
      K(100, 101, 99, 100.5),
      K(100.5, 102, 100, 101.5),
      K(101.5, 107, 101, 106.5),
      K(106.5, 108, 104, 107.5),
      K(107.5, 108.5, 105.5, 106)
    ],
    // 4.7 Order Block: red #4 = OB, green impulse #5–#7 with FVG and BOS over 106
    ob: [
      K(103, 104, 102, 103.5),
      K(103.5, 105.5, 103, 105),
      K(105, 106, 104, 104.5),
      K(104.5, 105, 102.5, 103),
      K(103, 103.5, 101, 101.5),
      K(101.5, 104.5, 101.2, 104.2),
      K(104.2, 108, 103.4, 107.6),
      K(107.6, 110, 107, 109.5)
    ],
    // 4.9 Flow: downtrend → 1 sweep → 2 CHoCH → 3 retest into FVG → 4 stop below sweep low
    flow: [
      K(106, 107.5, 105.5, 107),
      K(107, 108.5, 106.5, 108),
      K(108, 110, 106, 106.5),
      K(106.5, 107, 104.8, 105.2),
      K(105.2, 106, 104, 105.6),
      K(105.6, 107, 105, 106.8),
      K(106.8, 108, 106, 106.3),
      K(106.3, 106.6, 103.5, 103.8),
      K(103.8, 104.2, 101, 101.8),
      K(101.8, 103.6, 101.5, 103.3),
      K(103.3, 104.8, 102.9, 104),
      K(104, 104.3, 102.2, 102.5),
      K(102.5, 103, 100.2, 102.6),
      K(102.6, 105.6, 102.4, 105.4),
      K(105.4, 107.2, 104.6, 106.9),
      K(106.9, 107.3, 105.6, 105.9),
      K(105.9, 106.2, 103.8, 105),
      K(105, 107.5, 104.8, 107.2)
    ],
    // 4.7b Breaker (stored as the short case, the long figure is its mirror – see below): swing high #3, OB #12 (last red candle before the displacement #13 that breaks #3), OB touched #19,
    // close below the OB #20 (invalid), CHoCH down #21 → breaker; retest of the breaker #23–#24
    brkShort: [
      K(100, 100.3, 99.9, 100),
      K(100, 101.1, 99.9, 100.8),
      K(100.8, 101.8, 100.7, 101.5),
      K(101.5, 102.8, 101.4, 102.5),
      K(102.5, 102.6, 101.5, 101.8),
      K(101.8, 101.9, 100.7, 101),
      K(101, 101.1, 99.9, 100.2),
      K(100.2, 100.3, 99.2, 99.5),
      K(99.5, 99.6, 98.5, 98.8),
      K(98.8, 99.8, 98.7, 99.5),
      K(99.5, 100.5, 99.4, 100.2),
      K(100.2, 101.2, 100.1, 100.9),
      K(100.9, 101, 99.7, 100),
      K(100, 104.3, 99.9, 104),
      K(104, 104.9, 103.9, 104.6),
      K(104.6, 105.3, 104.5, 105),
      K(105, 105.1, 104, 104.3),
      K(104.3, 104.4, 103.1, 103.4),
      K(103.4, 103.5, 102.1, 102.4),
      K(102.4, 102.5, 100.7, 101),
      K(101, 101.1, 98.7, 99),
      K(99, 99.1, 97.7, 98),
      K(98, 98.9, 97.9, 98.6),
      K(98.6, 99.7, 98.5, 99.4),
      K(99.4, 100.6, 99.3, 100.3)
    ],
    // 2.1 single candle
    candle: [K(101, 106, 99, 104.5)],
    // 2.3 patterns – the LAST candle is the pattern candle
    bullEngulfing: [K(104, 104.4, 102.8, 103.1), K(102.5, 103, 101.4, 101.6), K(101.4, 103.6, 101, 103.3)],
    bullPin: [K(105, 105.3, 103.6, 103.9), K(103.9, 104.2, 102.6, 102.9), K(103.3, 104, 100, 103.8)],
    doji: [K(100.2, 101, 99.8, 100.9), K(101, 102.5, 100.5, 102.2), K(102, 103.2, 100.9, 102.05)],
    insideBar: [K(100.5, 101, 99.8, 100.2), K(100, 104.5, 99.5, 104), K(103.8, 104.2, 102.6, 103.1)],
    // v3.3.0 supply & demand (mirror → supply versions: DBR ↔ RBD, RBR ↔ DBD)
    // Drop-Base-Rally: leg-in #5, base #6–#7, leg-out #8–#10 with FVG and a close above the swing high #2 (BOS); first return #14
    sdDbr: [
      K(104, 105.4, 103.8, 105.2),
      K(105.2, 107, 105, 106.8),
      K(106.8, 108.4, 106.6, 108.1),
      K(108.1, 108.3, 106.9, 107.1),
      K(107.1, 107.3, 105.2, 105.5),
      K(105.5, 105.7, 103.4, 103.7),
      K(103.7, 104.4, 102.8, 103.9),
      K(103.9, 104.5, 103, 103.6),
      K(103.6, 106.8, 103.3, 106.5),
      K(106.5, 109.4, 106.2, 109.1),
      K(109.1, 110.4, 108.7, 110.1),
      K(110.1, 110.3, 108.4, 108.6),
      K(108.6, 108.8, 106.5, 106.8),
      K(106.8, 107, 104.6, 104.9),
      K(104.9, 105.2, 103.7, 105),
      K(105, 107, 104.8, 106.8)
    ],
    // Rally-Base-Rally: base #3–#5 (3 candles), leg-out #6–#7 with FVG; first return #11
    sdRbr: [
      K(100, 100.4, 99.6, 100.2),
      K(100.2, 101.8, 100, 101.6),
      K(101.6, 103.4, 101.4, 103.2),
      K(103.2, 103.9, 102.6, 103),
      K(103, 103.7, 102.5, 103.3),
      K(103.3, 103.8, 102.7, 103.1),
      K(103.1, 106, 102.9, 105.8),
      K(105.8, 108.2, 105.5, 108),
      K(108, 108.6, 106.9, 107.1),
      K(107.1, 107.3, 105.6, 105.9),
      K(105.9, 106.1, 104.4, 104.7),
      K(104.7, 105, 103.1, 104.6),
      K(104.6, 106.6, 104.4, 106.4)
    ],
    // "Support trap": equal lows at 104.7 (#6, #9) look like support; the demand zone from #2 sits lower and is reached at #12
    sdTrap: [
      K(106, 106.3, 104.1, 104.3),
      K(104.3, 104.5, 102.2, 102.4),
      K(102.4, 103, 101.5, 102.6),
      K(102.6, 105.4, 102.3, 105.1),
      K(105.1, 107.6, 104.9, 107.3),
      K(107.3, 107.5, 105.9, 106.1),
      K(106.1, 106.4, 104.7, 105),
      K(105, 106.6, 104.8, 106.3),
      K(106.3, 106.8, 105.2, 105.4),
      K(105.4, 105.6, 104.7, 105.5),
      K(105.5, 106.9, 105.3, 106.7),
      K(106.7, 106.9, 105, 105.2),
      K(105.2, 105.3, 102.3, 102.8),
      K(102.8, 103.4, 102, 103.2),
      K(103.2, 106, 103, 105.8),
      K(105.8, 108.2, 105.6, 108)
    ],
    // Counter-example: 7 small candles = a range, not a 1–3 candle base → no zone with the default rule
    sdWide: [
      K(106, 106.2, 104, 104.3),
      K(104.3, 104.5, 102.4, 102.7),
      K(102.7, 103.4, 102.2, 102.9),
      K(102.9, 103.6, 102.4, 103.1),
      K(103.1, 103.5, 102.3, 102.8),
      K(102.8, 103.7, 102.5, 103.2),
      K(103.2, 103.6, 102.4, 102.9),
      K(102.9, 103.5, 102.3, 103),
      K(103, 103.6, 102.5, 103.2),
      K(103.2, 106, 103, 105.8),
      K(105.8, 108, 105.6, 107.8)
    ],
    // XAUUSD 1h example: supply 4070–4074 (RBD #2), demand 4040–4046 (DBR #6–#7), return #12, next supply reached #15
    sdExec: [
      K(4058, 4064, 4056, 4063),
      K(4063, 4071, 4062, 4070),
      K(4070, 4074, 4068, 4071),
      K(4071, 4073.5, 4061, 4062),
      K(4062, 4063, 4051, 4052),
      K(4052, 4053, 4044.5, 4045.5),
      K(4045.5, 4047.5, 4040, 4046),
      K(4046, 4046.8, 4041, 4045),
      K(4045, 4056, 4044, 4055),
      K(4055, 4064, 4054, 4063),
      K(4063, 4065, 4058, 4059),
      K(4059, 4060, 4050, 4051),
      K(4051, 4052, 4045, 4047),
      K(4047, 4053, 4044, 4052),
      K(4052, 4061, 4051, 4060),
      K(4060, 4071, 4059, 4069)
    ],
    // XAUUSD 15m inside the 1h demand zone: bullish engulfing #4 = confirmation candle
    sdConfirm: [
      K(4058, 4059, 4054, 4055),
      K(4055, 4056, 4050, 4051),
      K(4051, 4052, 4046.5, 4047.5),
      K(4047.5, 4048, 4043, 4044),
      K(4043.8, 4049.5, 4042.5, 4049),
      K(4049, 4054, 4048.5, 4053.5)
    ],
    // v3.5.0 course stage 5 (Supply & Demand) – zones come from LearnMath.findSDZones, the same rule as the chart overlay.
    // DBR: drop #0–#2, base #3–#4, displacement #5 (body ≥ 1.5 × ATR14), first return #10 → tested. Mirror = RBD supply.
    sd5Dbr: [
      K(106, 106.3, 105.1, 105.3),
      K(105.3, 105.5, 104.3, 104.5),
      K(104.5, 104.7, 103.4, 103.6),
      K(103.6, 104, 103.1, 103.8),
      K(103.8, 104.1, 103.2, 103.5),
      K(103.5, 106.6, 103.4, 106.4),
      K(106.4, 107.9, 106.2, 107.7),
      K(107.7, 108, 106.9, 107.1),
      K(107.1, 107.3, 105.9, 106.1),
      K(106.1, 106.3, 104.9, 105.1),
      K(105.1, 105.2, 103.9, 104.2),
      K(104.2, 105.6, 104, 105.4),
      K(105.4, 106.6, 105.2, 106.4)
    ],
    // RBR: rally #0–#2, base #3–#4, displacement #5, no return yet → fresh. Mirror = DBD supply.
    sd5Rbr: [
      K(100, 100.9, 99.8, 100.7),
      K(100.7, 101.7, 100.5, 101.5),
      K(101.5, 102.6, 101.3, 102.4),
      K(102.4, 102.8, 101.9, 102.2),
      K(102.2, 102.7, 101.8, 102.5),
      K(102.5, 105.6, 102.4, 105.4),
      K(105.4, 106.8, 105.2, 106.6),
      K(106.6, 106.9, 105.8, 106),
      K(106, 106.2, 104.9, 105.1),
      K(105.1, 105.4, 104, 104.3),
      K(104.3, 105.5, 104.1, 105.3)
    ],
    // Same DBR, but #11 closes below the distal edge → the zone is invalid.
    sd5Bad: [
      K(106, 106.3, 105.1, 105.3),
      K(105.3, 105.5, 104.3, 104.5),
      K(104.5, 104.7, 103.4, 103.6),
      K(103.6, 104, 103.1, 103.8),
      K(103.8, 104.1, 103.2, 103.5),
      K(103.5, 106.6, 103.4, 106.4),
      K(106.4, 107.9, 106.2, 107.7),
      K(107.7, 108, 106.9, 107.1),
      K(107.1, 107.3, 105.9, 106.1),
      K(106.1, 106.3, 104.9, 105.1),
      K(105.1, 105.2, 103.9, 104.2),
      K(104.2, 104.3, 102.4, 102.6),
      K(102.6, 102.9, 101.7, 101.9)
    ],
    // Plan: RBD supply 107.75–108.75 (#3–#4), DBR demand 103–104 (#8–#9), return to 104 at #14, rally back to the supply.
    sd5Plan: [
      K(105, 105.9, 104.8, 105.7),
      K(105.7, 106.8, 105.5, 106.6),
      K(106.6, 107.9, 106.4, 107.8),
      K(107.8, 108.75, 107.75, 108),
      K(108, 108.6, 107.8, 108.2),
      K(108.2, 108.3, 105.3, 105.5),
      K(105.5, 105.7, 104.3, 104.5),
      K(104.5, 104.7, 103.4, 103.6),
      K(103.6, 104, 103, 103.8),
      K(103.8, 103.95, 103.2, 103.5),
      K(103.5, 106.4, 103.4, 106.2),
      K(106.2, 107.2, 106, 107),
      K(107, 107.2, 106, 106.2),
      K(106.2, 106.4, 105.1, 105.3),
      K(105.3, 105.5, 103.9, 104.3),
      K(104.3, 105.9, 104.1, 105.7),
      K(105.7, 107.1, 105.5, 106.9),
      K(106.9, 107.9, 106.7, 107.6)
    ],
    // Stop-loss / take-profit / R:R: entry = last close, stop below the lowest wick, target 2R
    levels: [
      K(100, 101.2, 99.6, 100.9),
      K(100.9, 101.4, 99.2, 99.5),
      K(99.5, 100.1, 98.6, 99.8),
      K(99.8, 101.6, 99.6, 101.3),
      K(101.3, 102.2, 100.8, 101.9)
    ]
  };
  var SD_PLAN = {
    sdExec: { zone: 1, buffer: 1.5, entry: "top", target: 0 },
    sdConfirm: { entryClose: 4, zoneTop: 4046, zoneBottom: 4040, buffer: 1.5, target: 4070 }
  };
  DATA.disp = DATA.ob;
  DATA.sd5Draw = DATA.sd5Dbr;
  DATA.sd5Quality = DATA.sd5Plan;
  DATA.sd5All = DATA.sdDbr;
  var SD5_BUFFER = 0.25;
  function isSd5(name) {
    return /^sd5/.test(name);
  }
  function mirror(arr) {
    var hi = -Infinity, lo = Infinity;
    arr.forEach(function(c) {
      hi = Math.max(hi, c.h);
      lo = Math.min(lo, c.l);
    });
    var P = hi + lo;
    function r(x) {
      return Math.round(x * 1e3) / 1e3;
    }
    return arr.map(function(c) {
      return K(r(P - c.o), r(P - c.l), r(P - c.h), r(P - c.c));
    });
  }
  DATA.brk = mirror(DATA.brkShort);
  function candles(name, side) {
    var base = DATA[name];
    if (!base) return null;
    return side === "short" ? mirror(base) : base.map(function(c) {
      return K(c.o, c.h, c.l, c.c);
    });
  }
  function analyzeFig(name, side) {
    var cs = candles(name, side);
    if (!cs || !LM) return null;
    var last = cs.length - 1;
    var out = { candles: cs, name, side: side || "long" };
    out.swings = LM.labelSwings(LM.findSwings(cs, last));
    out.breaks = LM.findStructureBreaks(cs, last);
    out.fvgs = LM.findOpenFvgs(cs, last, 5);
    out.orderBlocks = LM.findOrderBlocks(cs, last, 3);
    out.sweeps = LM.findSweeps(cs, last);
    out.patterns = LM.candlePatternsAt(cs, last);
    if (isSd5(name)) sd5Analyze(out, name);
    else if (/^sd/.test(name) || name === "levels") sdAnalyze(out, name, side);
    if (name === "brk" && SMC) {
      var eng = SMC.run(cs), snap = eng.snapshot(last);
      out.smcOb = snap.filter(function(e) {
        return e.kind === "OB";
      })[0] || null;
      out.smcBrk = snap.filter(function(e) {
        return e.kind === "BRK";
      })[0] || null;
      out.smcBreak = out.smcBrk ? snap.filter(function(e) {
        return e.id === out.smcBrk.breakId;
      })[0] || null : null;
      out.smcRetest = out.smcBrk && out.smcBrk.mitigatedAt != null ? out.smcBrk.mitigatedAt : null;
    }
    if (name === "noBos") {
      var sw = out.swings.filter(function(s) {
        return s.type === (side === "short" ? "low" : "high");
      })[0];
      out.wickOnly = sw ? {
        i: 6,
        level: sw.price,
        swingI: sw.i,
        ok: LM.isWickOnlyBreak(cs[6], sw.price, side === "short" ? "down" : "up")
      } : null;
    }
    if (name === "flow") {
      var dirUp = side !== "short";
      var sweep = out.sweeps.filter(function(s) {
        return s.dir === (dirUp ? "up" : "down");
      })[0] || null;
      var ch = out.breaks.filter(function(e) {
        return e.type === "CHoCH" && e.dir === (dirUp ? "up" : "down") && sweep && e.i > sweep.i;
      })[0] || null;
      var zone = ch ? LM.findOpenFvgs(cs, last, 5).filter(function(f) {
        return f.c1 >= sweep.i;
      })[0] : null;
      var retest = null;
      if (zone) {
        for (var i = zone.c3 + 1; i <= last; i++) {
          if (dirUp ? cs[i].l <= zone.top : cs[i].h >= zone.bottom) {
            retest = i;
            break;
          }
        }
      }
      var stop = sweep ? dirUp ? cs[sweep.i].l : cs[sweep.i].h : null;
      out.flow = { sweep, choch: ch, zone, retest, stopI: sweep ? sweep.i : null, stop };
    }
    return out;
  }
  function r6(x) {
    return Math.round(x * 1e6) / 1e6;
  }
  function sdAnalyze(out, name, side) {
    var cs = out.candles, last = cs.length - 1, up = side !== "short";
    out.zones = LM.findSupplyDemandZones(cs, last);
    if (name === "sdTrap" && out.zones.length) {
      var z = out.zones[0], from = z.legOutEnd + 1, to = (z.firstTouch == null ? last + 1 : z.firstTouch) - 1;
      var ext = up ? Infinity : -Infinity, idx = [];
      for (var i = from; i <= to; i++) ext = up ? Math.min(ext, cs[i].l) : Math.max(ext, cs[i].h);
      for (var j = from; j <= to; j++) if ((up ? cs[j].l : cs[j].h) === ext) idx.push(j);
      out.support = { price: ext, idx, zone: z };
    }
    if (name === "sdExec" && out.zones.length >= 2) {
      var tz = out.zones[out.zones.length - 1];
      var tgt = out.zones.filter(function(q) {
        return q.kind !== tz.kind && q.baseStart < tz.baseStart;
      }).pop() || null;
      var buf = SD_PLAN.sdExec.buffer, dem = tz.kind === "demand";
      var plan = { zone: tz, target: tgt, entry: dem ? tz.top : tz.bottom, stop: r6(dem ? tz.bottom - buf : tz.top + buf), buffer: buf };
      plan.tp = tgt ? dem ? tgt.bottom : tgt.top : null;
      plan.risk = r6(Math.abs(plan.entry - plan.stop));
      plan.reward = plan.tp == null ? null : r6(Math.abs(plan.tp - plan.entry));
      plan.rr = plan.reward == null ? null : r6(plan.reward / plan.risk);
      for (var t = tz.legOutEnd + 1; t <= last; t++) if (dem ? cs[t].l <= plan.entry : cs[t].h >= plan.entry) {
        plan.fillI = t;
        break;
      }
      for (var u = (plan.fillI || last) + 1; u <= last; u++) if (plan.tp != null && (dem ? cs[u].h >= plan.tp : cs[u].l <= plan.tp)) {
        plan.tpI = u;
        break;
      }
      out.plan = plan;
    }
    if (name === "sdConfirm") {
      var ex = analyzeFig("sdExec", "long").plan, ci = SD_PLAN.sdConfirm.entryClose;
      var hiP = -Infinity, loP = Infinity;
      DATA.sdConfirm.forEach(function(c) {
        hiP = Math.max(hiP, c.h);
        loP = Math.min(loP, c.l);
      });
      var M = function(x) {
        return up ? x : r6(hiP + loP - x);
      };
      var zn = { kind: up ? "demand" : "supply", top: up ? ex.zone.top : M(ex.zone.bottom), bottom: up ? ex.zone.bottom : M(ex.zone.top) };
      var p2 = { zone: zn, confirmI: ci, pattern: LM.candlePatternsAt(cs, ci), entry: cs[ci].c, stop: M(ex.stop), tp: M(ex.tp) };
      p2.risk = r6(Math.abs(p2.entry - p2.stop));
      p2.reward = r6(Math.abs(p2.tp - p2.entry));
      p2.rr = r6(p2.reward / p2.risk);
      p2.inZone = up ? cs[ci - 1].l <= zn.top && cs[ci].l <= zn.top && cs[ci].l >= zn.bottom : cs[ci - 1].h >= zn.bottom && cs[ci].h >= zn.bottom && cs[ci].h <= zn.top;
      out.plan = p2;
    }
    if (name === "levels") {
      var e = cs[last].c, lo = Infinity, hi = -Infinity;
      cs.forEach(function(c) {
        lo = Math.min(lo, c.l);
        hi = Math.max(hi, c.h);
      });
      var st = r6(up ? lo - 0.4 : hi + 0.4), rk = r6(Math.abs(e - st));
      out.plan = { entry: e, stop: st, risk: rk, tp: r6(up ? e + 2 * rk : e - 2 * rk), rr: 2 };
    }
  }
  function sd5Analyze(out, name) {
    var cs = out.candles, last = cs.length - 1;
    out.sdz = LM.findSDZones(cs, last);
    if (name === "sd5Plan") {
      var z = out.sdz[out.sdz.length - 1];
      var opp = z ? out.sdz.filter(function(q) {
        return q.kind !== z.kind && q.baseStart < z.baseStart;
      }).pop() : null;
      out.plan = z ? LM.sdPlan(z, SD5_BUFFER, opp ? opp.proximal : null) : null;
      if (out.plan) {
        out.plan.zone = z;
        out.plan.target = opp;
      }
    }
    if (name === "sd5Quality" && out.sdz.length >= 2) {
      var a = out.sdz[out.sdz.length - 1], b = out.sdz[0];
      out.room = { from: a.proximal, to: b.proximal, dist: r6(Math.abs(b.proximal - a.proximal)) };
    }
    if (name === "sd5All") {
      out.ob = LM.findOrderBlocks(cs, last, 5);
      var z0 = out.sdz[0];
      out.fvgIn = null;
      if (z0) for (var f = z0.legOutStart - 1; f <= z0.legOutEnd; f++) {
        var g = LM.fvgAt(cs, f);
        if (g && g.kind === (z0.kind === "demand" ? "bull" : "bear")) {
          out.fvgIn = g;
          break;
        }
      }
    }
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function(ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function n1(x) {
    return Math.round(x * 10) / 10;
  }
  function scale(cs, extra) {
    var hi = -Infinity, lo = Infinity;
    cs.forEach(function(c) {
      hi = Math.max(hi, c.h);
      lo = Math.min(lo, c.l);
    });
    (extra || []).forEach(function(p) {
      if (isFinite(p)) {
        hi = Math.max(hi, p);
        lo = Math.min(lo, p);
      }
    });
    var pad = (hi - lo) * 0.12 || 1;
    hi += pad;
    lo -= pad;
    var top = 14, bottom = H - 12;
    var n = cs.length;
    var step = Math.min(30, (W - 70) / Math.max(1, n));
    var x0 = (W - 50 - step * n) / 2 + step / 2 + 6;
    return {
      y: function(p) {
        return n1(bottom - (p - lo) / (hi - lo) * (bottom - top));
      },
      x: function(i) {
        return n1(x0 + i * step);
      },
      w: Math.max(4, Math.min(14, step * 0.62)),
      step,
      right: W - 8
    };
  }
  function candleColor(c) {
    if (c.c > c.o) return GREEN;
    if (c.c < c.o) return RED;
    return DOJI;
  }
  function drawCandles(cs, sc, opts) {
    var o = opts || {};
    var s = "";
    cs.forEach(function(c, i) {
      var col = o.gray && o.gray.indexOf(i) >= 0 ? GRAY : candleColor(c);
      var x = sc.x(i), w = sc.w;
      var yTop = sc.y(Math.max(c.o, c.c)), yBot = sc.y(Math.min(c.o, c.c));
      s += '<line x1="' + x + '" y1="' + sc.y(c.h) + '" x2="' + x + '" y2="' + sc.y(c.l) + '" stroke="' + col + '" stroke-width="1.5" stroke-linecap="round"/>';
      s += '<rect x="' + n1(x - w / 2) + '" y="' + yTop + '" width="' + w + '" height="' + Math.max(1.5, n1(yBot - yTop)) + '" fill="' + col + '" rx="1" data-i="' + i + '" data-dir="' + (c.c > c.o ? "up" : c.c < c.o ? "down" : "flat") + '"/>';
    });
    return s;
  }
  function text(x, y, str, col, size, anchor) {
    return '<text x="' + n1(x) + '" y="' + n1(y) + '" fill="' + col + '" font-size="' + (size || 10) + '" font-weight="600"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ' font-family="ui-sans-serif,system-ui,sans-serif">' + esc(str) + "</text>";
  }
  function hline(x1, x2, y, col, dash) {
    return '<line x1="' + n1(x1) + '" y1="' + y + '" x2="' + n1(x2) + '" y2="' + y + '" stroke="' + col + '" stroke-width="1.3"' + (dash ? ' stroke-dasharray="4 3"' : "") + "/>";
  }
  function box(x1, x2, yA, yB, fill, stroke) {
    var y = Math.min(yA, yB), h = Math.max(2, Math.abs(yB - yA));
    return '<rect x="' + n1(x1) + '" y="' + n1(y) + '" width="' + n1(Math.max(2, x2 - x1)) + '" height="' + n1(h) + '" fill="' + fill + '" stroke="' + stroke + '"/>';
  }
  function badge(x, y, num, col) {
    return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="7" fill="' + col + '"/>' + text(x, y + 3.5, String(num), "#0B1220", 10, "middle");
  }
  function frame(inner, aria) {
    return '<svg class="lf-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(aria || "") + '" direction="ltr" style="direction:ltr"><rect width="' + W + '" height="' + H + '" fill="#0B1220" rx="6"/>' + inner + "</svg>";
  }
  function drawSd(an, sc, lab, name) {
    var cs = an.candles, under = "", over = "";
    var L = function(k, d) {
      return lab[k] || d;
    };
    var zones = an.zones || [];
    if (name === "sdTrap") zones = an.support ? [an.support.zone] : [];
    if (name === "sdConfirm" || name === "levels") zones = [];
    zones.forEach(function(z) {
      var dem = z.kind === "demand";
      var x1 = sc.x(z.baseStart) - sc.w / 2 - 2;
      under += box(x1, sc.right - 4, sc.y(z.top), sc.y(z.bottom), dem ? "rgba(34,197,94,.16)" : "rgba(239,68,68,.16)", dem ? "rgba(34,197,94,.75)" : "rgba(239,68,68,.75)");
      var zl = (dem ? L("demand", "Demand") : L("supply", "Supply")) + " \xB7 " + z.type;
      if (name === "sdExec") over += text(x1 + 3, Math.min(sc.y(z.top), sc.y(z.bottom)) + 9, zl, dem ? "#86EFAC" : "#FCA5A5", 8);
      else over += text(sc.right - 6, dem ? sc.y(z.bottom) + 10 : sc.y(z.top) - 3, zl, dem ? "#86EFAC" : "#FCA5A5", 9, "end");
      if (name === "sdDbr" || name === "sdRbr" || name === "sdTrap") {
        var bx = sc.x(z.baseStart) - sc.w / 2, bx2 = sc.x(z.baseEnd) + sc.w / 2;
        var lowB = Infinity, hiB = -Infinity;
        for (var i = z.baseStart; i <= z.baseEnd; i++) {
          lowB = Math.min(lowB, cs[i].l);
          hiB = Math.max(hiB, cs[i].h);
        }
        var yb = dem ? sc.y(lowB) + 6 : sc.y(hiB) - 6;
        over += hline(bx, bx2, yb, "#FDE68A", false) + text((bx + bx2) / 2, dem ? yb + 10 : yb - 3, L("base", "Base"), "#FDE68A", 9, "middle");
      }
      if (z.bos && name === "sdDbr") {
        var y = sc.y(z.bosLevel), sw = null;
        for (var k = z.baseStart - 1; k >= 0; k--) if (cs[k].h === z.bosLevel || cs[k].l === z.bosLevel) {
          sw = k;
          break;
        }
        var bi = z.legOutStart;
        for (var m = z.legOutStart; m <= z.legOutEnd; m++) if (dem ? cs[m].c > z.bosLevel : cs[m].c < z.bosLevel) {
          bi = m;
          break;
        }
        if (sw != null) {
          over += hline(sc.x(sw), sc.x(bi) + sc.w, y, AMBER, true);
          over += text((sc.x(sw) + sc.x(bi)) / 2, dem ? y - 4 : y + 11, "BOS", AMBER, 9, "middle");
        }
      }
      if (z.fvg && name === "sdDbr") {
        for (var f = z.legOutStart - 1; f <= z.legOutEnd - 2; f++) {
          var g = LM.fvgAt(cs, f);
          if (g && g.kind === (dem ? "bull" : "bear")) {
            over += box(sc.x(g.c1) - sc.w / 2, sc.x(g.c3) + sc.w / 2 + 2, sc.y(g.top), sc.y(g.bottom), "rgba(167,139,250,.22)", VIOLET);
            over += text(sc.x(g.c3) + sc.w / 2 + 4, sc.y((g.top + g.bottom) / 2) + 3, "FVG", "#C4B5FD", 9);
            break;
          }
        }
      }
      if (z.firstTouch != null && name !== "sdExec") {
        var ft = cs[z.firstTouch];
        over += '<circle cx="' + sc.x(z.firstTouch) + '" cy="' + sc.y(dem ? ft.l : ft.h) + '" r="5" fill="none" stroke="#E6ECF7"/>';
      }
    });
    if (an.support) {
      var ys = sc.y(an.support.price), i0 = an.support.idx[0], i1 = an.support.idx[an.support.idx.length - 1];
      over += hline(sc.x(i0) - sc.w, sc.x(i1) + sc.w * 3, ys, "#93C5FD", true);
      over += text(sc.x(i0) - sc.w, ys - 4, L("support", "Support"), "#93C5FD", 9);
    }
    var P = an.plan;
    if (P && P.entry != null) {
      var xs = sc.x(P.fillI != null ? P.fillI : P.confirmI != null ? P.confirmI : cs.length - 1) - sc.w;
      if (name === "sdConfirm" && P.zone) {
        var zDem = P.zone.kind !== "supply";
        under += box(sc.x(0) - sc.w / 2, sc.right - 4, sc.y(P.zone.top), sc.y(P.zone.bottom), zDem ? "rgba(34,197,94,.16)" : "rgba(239,68,68,.16)", zDem ? "rgba(34,197,94,.75)" : "rgba(239,68,68,.75)");
        over += zDem ? text(sc.x(0) - sc.w / 2 + 2, sc.y(P.zone.bottom) + 10, L("zone1h", "1h demand"), "#86EFAC", 9) : text(sc.x(0) - sc.w / 2 + 2, sc.y(P.zone.top) - 3, L("zone1hS", "1h supply"), "#FCA5A5", 9);
        over += zDem ? text(sc.x(P.confirmI), sc.y(cs[P.confirmI].l) + 12, L("confirm", "Engulfing"), "#FDE68A", 9, "middle") : text(sc.x(P.confirmI), sc.y(cs[P.confirmI].h) - 5, L("confirm", "Engulfing"), "#FDE68A", 9, "middle");
      }
      var yE = sc.y(P.entry), yS = sc.y(P.stop), lx = sc.right - 6;
      over += hline(xs, sc.right - 4, yE, "#E4E8E5", true) + text(lx, yE - 3, L("entry", "Entry"), "#E4E8E5", 9, "end");
      over += hline(xs, sc.right - 4, yS, RED, false) + text(lx, yS + 10, "SL", "#FCA5A5", 9, "end");
      if (P.tp != null) over += hline(xs, sc.right - 4, sc.y(P.tp), GREEN, false) + text(lx, sc.y(P.tp) - 3, "TP", "#86EFAC", 9, "end");
      if (P.rr != null) {
        over += text(lx - 26, (yE + yS) / 2 + 3, "1R", "#FCA5A5", 9, "end");
        over += text(lx - 26, (yE + sc.y(P.tp)) / 2 + 3, Math.round(P.rr * 10) / 10 + "R", "#86EFAC", 9, "end");
      }
    }
    if (name === "sdWide") {
      var lo2 = Infinity, hi2 = -Infinity;
      for (var w = 2; w <= 8; w++) {
        lo2 = Math.min(lo2, cs[w].l);
        hi2 = Math.max(hi2, cs[w].h);
      }
      under += box(sc.x(2) - sc.w / 2 - 2, sc.x(8) + sc.w / 2 + 2, sc.y(hi2), sc.y(lo2), "rgba(148,163,184,.12)", "rgba(148,163,184,.6)");
      over += text((sc.x(2) + sc.x(8)) / 2, sc.y(lo2) + 11, L("range", "Range: 7 candles \u2013 no zone"), "#CBD5E1", 9, "middle");
    }
    return { under, over };
  }
  var SD5L = {
    en: { testedN: "tested {n}\xD7", demand: "Demand", supply: "Supply", base: "Base", out: "Leg-out \u2265 1.5\xD7ATR", prox: "proximal", dist: "distal", fresh: "fresh", tested: "tested", invalid: "invalid", body: "body", wick: "wick", room: "room", entry: "Entry", close: "close beyond distal" },
    de: { testedN: "getestet {n}\xD7", demand: "Nachfrage", supply: "Angebot", base: "Basis", out: "Ausbruch \u2265 1,5\xD7ATR", prox: "proximal", dist: "distal", fresh: "frisch", tested: "getestet", invalid: "ung\xFCltig", body: "K\xF6rper", wick: "Docht", room: "Platz", entry: "Einstieg", close: "Schluss hinter distal" },
    tr: { testedN: "test edildi {n}\xD7", demand: "Talep", supply: "Arz", base: "Taban", out: "\xC7\u0131k\u0131\u015F \u2265 1,5\xD7ATR", prox: "proksimal", dist: "distal", fresh: "taze", tested: "test edildi", invalid: "ge\xE7ersiz", body: "g\xF6vde", wick: "fitil", room: "alan", entry: "Giri\u015F", close: "distal \xF6tesinde kapan\u0131\u015F" },
    ar: { testedN: "\u0645\u064F\u062E\u062A\u0628\u0631\u0629 {n} \u0645\u0631\u0629", demand: "\u0637\u0644\u0628", supply: "\u0639\u0631\u0636", base: "\u0642\u0627\u0639\u062F\u0629", out: "\u062E\u0631\u0648\u062C \u0642\u0648\u064A 1.5\xD7ATR", prox: "\u0642\u0631\u064A\u0628\u0629", dist: "\u0628\u0639\u064A\u062F\u0629", fresh: "\u062C\u062F\u064A\u062F\u0629", tested: "\u0645\u064F\u062E\u062A\u0628\u0631\u0629", invalid: "\u0645\u0644\u063A\u0627\u0629", body: "\u062C\u0633\u0645", wick: "\u0630\u064A\u0644", room: "\u0645\u0633\u0627\u0641\u0629", entry: "\u062F\u062E\u0648\u0644", close: "\u0625\u063A\u0644\u0627\u0642 \u062E\u0644\u0641 \u0627\u0644\u0628\u0639\u064A\u062F\u0629" },
    es: { testedN: "probada {n}\xD7", demand: "Demanda", supply: "Oferta", base: "Base", out: "Salida \u2265 1,5\xD7ATR", prox: "proximal", dist: "distal", fresh: "fresca", tested: "probada", invalid: "inv\xE1lida", body: "cuerpo", wick: "mecha", room: "espacio", entry: "Entrada", close: "cierre tras distal" },
    ru: { testedN: "\u0442\u0435\u0441\u0442 {n}\xD7", demand: "\u0421\u043F\u0440\u043E\u0441", supply: "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435", base: "\u0411\u0430\u0437\u0430", out: "\u0412\u044B\u0445\u043E\u0434 \u2265 1,5\xD7ATR", prox: "\u0431\u043B\u0438\u0436\u043D\u044F\u044F", dist: "\u0434\u0430\u043B\u044C\u043D\u044F\u044F", fresh: "\u0441\u0432\u0435\u0436\u0430\u044F", tested: "\u0442\u0435\u0441\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0430", invalid: "\u043D\u0435\u0434\u0435\u0439\u0441\u0442\u0432.", body: "\u0442\u0435\u043B\u043E", wick: "\u0442\u0435\u043D\u044C", room: "\u043C\u0435\u0441\u0442\u043E", entry: "\u0412\u0445\u043E\u0434", close: "\u0437\u0430\u043A\u0440\u044B\u0442\u0438\u0435 \u0437\u0430 \u0434\u0430\u043B\u044C\u043D\u0435\u0439" },
    pt: { testedN: "testada {n}\xD7", demand: "Demanda", supply: "Oferta", base: "Base", out: "Sa\xEDda \u2265 1,5\xD7ATR", prox: "proximal", dist: "distal", fresh: "fresca", tested: "testada", invalid: "inv\xE1lida", body: "corpo", wick: "pavio", room: "espa\xE7o", entry: "Entrada", close: "fecho al\xE9m da distal" }
  };
  function sd5Label(lang, k) {
    var t = SD5L[lang] || SD5L.en;
    return t[k] || SD5L.en[k] || k;
  }
  function zoneColors(z) {
    var dem = z.kind === "demand";
    var a = z.status === "fresh" ? ".26" : ".12";
    return { fill: dem ? "rgba(34,197,94," + a + ")" : "rgba(239,68,68," + a + ")", line: dem ? GREEN : RED, txt: dem ? "#86EFAC" : "#FCA5A5" };
  }
  function drawSd5(an, sc, name, lang, bare) {
    var cs = an.candles, under = "", over = "";
    var T = function(k) {
      return sd5Label(lang, k);
    };
    (an.sdz || []).forEach(function(z) {
      var dem = z.kind === "demand", col = zoneColors(z);
      var x1 = sc.x(z.baseStart) - sc.w / 2 - 2;
      var x2 = z.status === "invalid" ? sc.x(z.invalidAt) + sc.w / 2 + 2 : sc.right - 4;
      var yT = sc.y(z.top), yB = sc.y(z.bottom), yP = sc.y(z.proximal), yD = sc.y(z.distal);
      if (z.status === "invalid") {
        under += '<rect x="' + n1(x1) + '" y="' + n1(Math.min(yT, yB)) + '" width="' + n1(x2 - x1) + '" height="' + n1(Math.abs(yB - yT)) + '" fill="rgba(148,163,184,.10)" stroke="#94A3B8" stroke-dasharray="3 3"/>';
      } else {
        under += box(x1, x2, yT, yB, col.fill, "none");
        under += '<line x1="' + n1(x1) + '" y1="' + yP + '" x2="' + n1(x2) + '" y2="' + yP + '" stroke="' + col.line + '" stroke-width="2"/>';
      }
      if (bare) return;
      var head = (dem ? T("demand") : T("supply")) + " \xB7 " + z.type;
      var stat = z.status === "tested" ? T("testedN").replace("{n}", z.touches) : T(z.status);
      if (name === "sd5Quality" || name === "sd5Plan") {
        over += text(x1 + 2, dem ? yB + 10 : yT - 3, head + " \xB7 " + stat, col.txt, 8);
      } else if (name === "sd5Bad") {
        var cy = dem ? 24 : H - 22, tc = "#CBD5E1";
        over += text(sc.x(0) - sc.w / 2, cy, head, tc, 9) + text(sc.x(0) - sc.w / 2, cy + 10, stat, tc, 8);
      } else if (name === "sd5Draw") {
        var ly = dem ? 22 : H - 24;
        over += '<rect x="' + (sc.right - 108) + '" y="' + (ly - 7) + '" width="10" height="7" fill="none" stroke="#FDE68A" stroke-dasharray="3 2"/>' + text(sc.right - 94, ly, T("body"), "#FDE68A", 8);
        over += '<rect x="' + (sc.right - 108) + '" y="' + (ly + 4) + '" width="10" height="7" fill="' + col.fill + '" stroke="' + col.line + '"/>' + text(sc.right - 94, ly + 11, T("wick") + " = " + (dem ? T("demand") : T("supply")), col.txt, 8);
      } else if (name !== "sd5All") {
        over += text(sc.right - 6, dem ? yD + 11 : yD - 4, head, z.status === "invalid" ? "#CBD5E1" : col.txt, 9, "end");
        over += text(sc.right - 6, dem ? yD + 21 : yD - 14, stat, z.status === "invalid" ? "#CBD5E1" : col.txt, 8, "end");
      }
      if (name === "sd5Dbr" || name === "sd5Rbr" || name === "sd5Bad") {
        var bx = sc.x(z.baseStart) - sc.w / 2, bx2 = sc.x(z.baseEnd) + sc.w / 2;
        var yb = dem ? yD + 6 : yD - 6;
        over += hline(bx, bx2, yb, "#FDE68A", false) + text((bx + bx2) / 2, dem ? yb + 10 : yb - 3, T("base"), "#FDE68A", 9, "middle");
        var dc = cs[z.dispI];
        over += text(sc.x(z.dispI) + sc.w / 2 + 3, sc.y((dc.o + dc.c) / 2) + 3, T("out"), "#E6ECF7", 8);
      }
      if (name === "sd5Draw") {
        over += text(sc.right - 6, dem ? yP - 3 : yP + 10, T("prox"), col.txt, 8, "end");
        over += text(sc.right - 6, dem ? yD + 10 : yD - 3, T("dist"), col.txt, 8, "end");
        var bt = -Infinity, bb = Infinity;
        for (var i = z.baseStart; i <= z.baseEnd; i++) {
          bt = Math.max(bt, cs[i].o, cs[i].c);
          bb = Math.min(bb, cs[i].o, cs[i].c);
        }
        over += '<rect x="' + n1(sc.x(z.baseStart) - sc.w / 2 - 6) + '" y="' + sc.y(bt) + '" width="' + n1(sc.x(z.baseEnd) - sc.x(z.baseStart) + sc.w + 12) + '" height="' + n1(Math.max(2, sc.y(bb) - sc.y(bt))) + '" fill="none" stroke="#FDE68A" stroke-dasharray="3 2"/>';
      }
      if (z.firstTouch != null && name !== "sd5Plan" && name !== "sd5All") {
        var ft = cs[z.firstTouch];
        over += '<circle cx="' + sc.x(z.firstTouch) + '" cy="' + sc.y(dem ? ft.l : ft.h) + '" r="5" fill="none" stroke="#E6ECF7"/>';
      }
      if (z.status === "invalid") {
        var ic = cs[z.invalidAt];
        over += '<circle cx="' + sc.x(z.invalidAt) + '" cy="' + sc.y(ic.c) + '" r="5" fill="none" stroke="#FCA5A5"/>';
        over += text(sc.x(z.invalidAt) - 8, sc.y(ic.c) + (dem ? 12 : -6), T("close"), "#FCA5A5", 8, "end");
      }
    });
    if (bare) return { under, over };
    if (name === "sd5Quality" && an.room) {
      var xr = sc.right - 16, ya = sc.y(an.room.from), yb2 = sc.y(an.room.to);
      over += '<line x1="' + xr + '" y1="' + ya + '" x2="' + xr + '" y2="' + yb2 + '" stroke="#FDE68A" stroke-width="1.3" marker-start="none"/>';
      over += '<path d="M' + (xr - 3) + " " + n1(yb2 + (yb2 < ya ? 5 : -5)) + " L" + xr + " " + yb2 + " L" + (xr + 3) + " " + n1(yb2 + (yb2 < ya ? 5 : -5)) + '" fill="none" stroke="#FDE68A"/>';
      over += text(xr - 4, (ya + yb2) / 2 + 3, T("room") + " " + an.room.dist, "#FDE68A", 8, "end");
    }
    if (name === "sd5All") {
      var z0 = (an.sdz || [])[0];
      if (z0) {
        var c0 = zoneColors(z0);
        over += text(sc.x(z0.baseStart) - sc.w / 2 - 4, sc.y(z0.distal) + (z0.kind === "demand" ? 10 : -3), "S&D " + z0.type, c0.txt, 9, "end");
      }
      (an.ob || []).forEach(function(b) {
        var bull = b.kind === "bull";
        over += '<rect x="' + n1(sc.x(b.i) - sc.w / 2 - 3) + '" y="' + sc.y(b.top) + '" width="' + n1(sc.right - 8 - sc.x(b.i) + sc.w / 2) + '" height="' + n1(Math.max(2, sc.y(b.bottom) - sc.y(b.top))) + '" fill="none" stroke="' + (bull ? BLUE : ORANGE) + '" stroke-dasharray="4 2"/>';
        over += text(sc.right - 10, bull ? sc.y(b.bottom) - 3 : sc.y(b.top) + 10, "OB", bull ? "#93C5FD" : "#FDBA74", 9, "end");
      });
      var g = an.fvgIn;
      if (g) {
        under += box(sc.x(g.c1) - sc.w / 2, sc.right - 4, sc.y(g.top), sc.y(g.bottom), "rgba(167,139,250,.20)", VIOLET);
        over += text(sc.right - 10, sc.y((g.top + g.bottom) / 2) + 3, "FVG", "#C4B5FD", 9, "end");
      }
    }
    var P = an.plan;
    if (name === "sd5Plan" && P) {
      var xs = sc.x(P.zone.legOutEnd + 1) - sc.w, lx = sc.right - 6;
      var yE = sc.y(P.entry), yS = sc.y(P.stop);
      over += hline(xs, sc.right - 4, yE, "#E4E8E5", true) + text(lx, yE + (P.side === "LONG" ? -3 : 10), T("entry") + " " + P.entry, "#E4E8E5", 8, "end");
      over += hline(xs, sc.right - 4, yS, RED, false) + text(lx, yS + (P.side === "LONG" ? 10 : -3), "SL " + r6(P.stop), "#FCA5A5", 8, "end");
      if (P.tp != null) {
        var yT2 = sc.y(P.tp);
        over += hline(xs, sc.right - 4, yT2, GREEN, false) + text(lx, yT2 + (P.side === "LONG" ? 10 : -3), "TP " + P.tp, "#86EFAC", 8, "end");
        over += text(xs + 2, (yE + yT2) / 2 + 3, "CRV 1:" + Math.round(P.rr * 100) / 100, "#FDE68A", 9);
      }
    }
    return { under, over };
  }
  function render(name, side, opts) {
    var o = opts || {};
    var an = analyzeFig(name, side);
    if (!an) return null;
    var cs = an.candles;
    var extra = [];
    if (an.flow && an.flow.stop != null) extra.push(an.flow.stop + (side === "short" ? 0.6 : -0.6));
    if (an.plan) {
      extra.push(an.plan.stop);
      if (an.plan.tp != null) extra.push(an.plan.tp);
    }
    var sc = scale(cs, extra);
    var last = cs.length - 1;
    var lab = o.labels || {};
    var under = "", over = "";
    var bare = !!o.bare;
    if (!bare) {
      if (name === "fvg" || name === "ob" || name === "disp" || name === "flow") {
        an.fvgs.forEach(function(f) {
          var bull = f.kind === "bull";
          under += box(
            sc.x(f.c1) - sc.w / 2,
            sc.right - 4,
            sc.y(f.top),
            sc.y(f.bottom),
            bull ? "rgba(34,197,94,.20)" : "rgba(239,68,68,.20)",
            bull ? "rgba(34,197,94,.7)" : "rgba(239,68,68,.7)"
          );
          over += text(sc.right - 6, Math.min(sc.y(f.top), sc.y(f.bottom)) - 3, "FVG", bull ? "#86EFAC" : "#FCA5A5", 10, "end");
          if (name === "fvg") {
            ["c1", "c2", "c3"].forEach(function(k) {
              var c = cs[f[k]];
              over += text(sc.x(f[k]), bull ? sc.y(c.l) + 12 : sc.y(c.h) - 5, k, "#93A2C0", 9, "middle");
            });
          }
        });
      }
      if (name === "ob") {
        an.orderBlocks.forEach(function(b) {
          var bull = b.kind === "bull";
          under += box(
            sc.x(b.i) - sc.w / 2 - 2,
            sc.right - 4,
            sc.y(b.top),
            sc.y(b.bottom),
            bull ? "rgba(59,130,246,.18)" : "rgba(249,115,22,.18)",
            bull ? BLUE : ORANGE
          );
          over += text(sc.x(b.i) - sc.w / 2 - 2, bull ? sc.y(b.bottom) + 11 : sc.y(b.top) - 4, "OB", bull ? "#93C5FD" : "#FDBA74", 10);
        });
      }
      if (name === "bos" || name === "choch" || name === "ob" || name === "flow") {
        an.breaks.forEach(function(e) {
          if (name === "flow" && e.type !== "CHoCH") return;
          var col = e.type === "BOS" ? AMBER : VIOLET;
          var y = sc.y(e.level);
          over += hline(sc.x(e.swingI), sc.x(e.i) + sc.w, y, col, true);
          var up = e.dir === "up";
          if (name !== "flow") over += text((sc.x(e.swingI) + sc.x(e.i)) / 2, up ? y - 4 : y + 11, e.type, col, 10, "middle");
        });
      }
      if (name === "swings" || name === "choch") {
        an.swings.forEach(function(s) {
          if (!s.ref) return;
          var hi = s.type === "high";
          over += text(sc.x(s.i), hi ? sc.y(s.price) - 5 : sc.y(s.price) + 12, s.label, hi ? "#93C5FD" : "#FCA5A5", 9, "middle");
        });
      }
      if (name === "liq") {
        an.sweeps.forEach(function(s) {
          var y = sc.y(s.level);
          over += hline(sc.x(s.swingI) - sc.w, sc.x(s.i) + sc.w, y, "#FCA5A5", true);
          var c = cs[s.i];
          over += '<circle cx="' + sc.x(s.i) + '" cy="' + sc.y(s.dir === "up" ? c.l : c.h) + '" r="5" fill="none" stroke="#FCA5A5"/>';
          over += text(sc.x(s.i) + 10, s.dir === "up" ? y + 13 : y - 5, "Sweep", "#FCA5A5", 10);
        });
      }
      if (name === "brk" && an.smcOb) {
        var O = an.smcOb, Bk = an.smcBrk, upO = O.dir === "up";
        var xo1 = sc.x(O.invalidAt != null ? O.invalidAt : last) + sc.w / 2;
        under += box(sc.x(O.i) - sc.w / 2 - 2, xo1, sc.y(O.top), sc.y(O.bottom), "rgba(59,130,246,.16)", BLUE);
        over += text(sc.x(O.i) - sc.w / 2 - 2, upO ? sc.y(O.bottom) + 11 : sc.y(O.top) - 4, "OB " + (upO ? "\u2191" : "\u2193"), "#93C5FD", 10);
        if (O.invalidAt != null) over += '<circle cx="' + sc.x(O.invalidAt) + '" cy="' + sc.y(cs[O.invalidAt].c) + '" r="4" fill="none" stroke="#93C5FD"/>';
        if (Bk) {
          under += box(sc.x(Bk.confirmedAt) - sc.w / 2, sc.right - 4, sc.y(Bk.top), sc.y(Bk.bottom), "rgba(244,114,182,.22)", PINK);
          over += text(sc.right - 6, Bk.dir === "down" ? sc.y(Bk.bottom) + 11 : sc.y(Bk.top) - 4, "BRK " + (Bk.dir === "up" ? "\u2191" : "\u2193"), "#F9A8D4", 10, "end");
          if (an.smcRetest != null) over += '<circle cx="' + sc.x(an.smcRetest) + '" cy="' + sc.y(Bk.dir === "down" ? cs[an.smcRetest].h : cs[an.smcRetest].l) + '" r="5" fill="none" stroke="' + PINK + '"/>';
        }
        if (an.smcBreak) {
          var E = an.smcBreak, yb = sc.y(E.level), colB = E.kind === "BOS" ? AMBER : VIOLET;
          over += hline(sc.x(E.swingI), sc.x(E.i) + sc.w, yb, colB, true);
          over += text((sc.x(E.swingI) + sc.x(E.i)) / 2, E.dir === "up" ? yb - 4 : yb + 11, E.kind, colB, 10, "middle");
        }
        an.breaks.filter(function(e) {
          return !an.smcBreak || e.i !== an.smcBreak.i;
        }).forEach(function(e) {
          var yy = sc.y(e.level);
          over += hline(sc.x(e.swingI), sc.x(e.i) + sc.w, yy, AMBER, true);
          over += text((sc.x(e.swingI) + sc.x(e.i)) / 2, e.dir === "up" ? yy - 4 : yy + 11, e.type, AMBER, 10, "middle");
        });
      }
      if (name === "noBos" && an.wickOnly) {
        var y0 = sc.y(an.wickOnly.level);
        over += hline(sc.x(an.wickOnly.swingI), sc.x(an.wickOnly.i) + sc.w + 4, y0, GRAY, true);
        over += text(sc.x(an.wickOnly.i) + sc.w, side === "short" ? y0 + 12 : y0 - 5, lab.noBos || "No BOS", "#CBD5E1", 10, "end");
      }
      if (name === "flow" && an.flow) {
        var F = an.flow, upF = side !== "short";
        if (F.sweep) {
          var ys = sc.y(F.sweep.level);
          over += hline(sc.x(F.sweep.swingI) - sc.w, sc.x(F.sweep.i) + sc.w, ys, "#FCA5A5", true);
          over += badge(sc.x(F.sweep.i) - 11, upF ? sc.y(cs[F.sweep.i].l) : sc.y(cs[F.sweep.i].h), 1, "#FCA5A5");
        }
        if (F.choch) over += badge(sc.x(F.choch.i), upF ? sc.y(cs[F.choch.i].h) - 10 : sc.y(cs[F.choch.i].l) + 10, 2, VIOLET);
        if (F.retest != null) over += badge(sc.x(F.retest), upF ? sc.y(cs[F.retest].l) + 10 : sc.y(cs[F.retest].h) - 10, 3, "#86EFAC");
        if (F.stop != null) {
          var yst = sc.y(F.stop + (upF ? -0.35 : 0.35));
          var ystop = upF ? yst + 6 : yst - 6;
          over += hline(sc.x(F.stopI) - sc.w, sc.right - 20, ystop, RED, false);
          over += badge(sc.right - 12, ystop, 4, RED);
          over += text(sc.right - 22, upF ? ystop + 11 : ystop - 4, "SL", "#FCA5A5", 9, "end");
        }
      }
      if (isSd5(name)) {
        var s5 = drawSd5(an, sc, name, o.lang || "en", false);
        under += s5.under;
        over += s5.over;
      }
      if (/^sd/.test(name) && !isSd5(name) || name === "levels") {
        var sd = drawSd(an, sc, lab, name);
        under += sd.under;
        over += sd.over;
      }
      if (name === "candle") {
        var c0 = cs[0], xL = sc.x(0) + sc.w / 2 + 6;
        over += text(xL, sc.y(c0.h) + 3, "H", "#C5D0E6", 10);
        over += text(xL, sc.y(c0.l) + 3, "L", "#C5D0E6", 10);
        var hiBody = Math.max(c0.o, c0.c), loBody = Math.min(c0.o, c0.c);
        over += text(xL + 14, sc.y(hiBody) + 3, c0.c > c0.o ? "C" : "O", "#C5D0E6", 10);
        over += text(xL + 14, sc.y(loBody) + 3, c0.c > c0.o ? "O" : "C", "#C5D0E6", 10);
      }
    }
    if (bare && isSd5(name)) {
      var b5 = drawSd5(an, sc, name, o.lang || "en", true);
      under += b5.under;
      over += b5.over;
    }
    if (o.letters) {
      o.letters.forEach(function(L) {
        over += '<circle cx="' + sc.x(L.i) + '" cy="' + sc.y(L.price) + '" r="2.5" fill="#E6ECF7"/>' + text(sc.x(L.i) + (L.dx || 8), sc.y(L.price) + 3.5, L.t, "#FDE68A", 11);
      });
    }
    var gray = name === "noBos" && an.wickOnly ? [an.wickOnly.i] : [];
    return frame(under + drawCandles(cs, sc, { gray }) + over, o.aria || "");
  }
  var api = {
    DATA,
    names: Object.keys(DATA),
    candles,
    mirror,
    analyzeFig,
    candleColor,
    sd5Label,
    SD5_BUFFER,
    drawCandles,
    scale,
    render,
    frame,
    esc,
    text,
    hline,
    box,
    colors: { GREEN, RED, GRAY, AMBER, VIOLET, BLUE, ORANGE }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LearnFigs = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
