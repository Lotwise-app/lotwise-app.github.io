/* Generated from src/ – do not edit, run npm run build */
const BIG = typeof BigInt === "function";
const I = BIG ? (function() {
  const Z = BigInt(0);
  return {
    from: (x) => BigInt(x),
    add: (a, b) => a + b,
    sub: (a, b) => a - b,
    mul: (a, b) => a * b,
    div: (a, b) => a / b,
    neg: (a) => -a,
    cmp: (a, b) => a < b ? -1 : a > b ? 1 : 0,
    sign: (a) => a < Z ? -1 : a > Z ? 1 : 0,
    str: (a) => a.toString(),
    pow10: (n) => BigInt("1" + "0".repeat(n))
  };
})() : /* @__PURE__ */ (function() {
  const BASE = 1e7, W = 7;
  const norm = (s, d) => {
    while (d.length && d[d.length - 1] === 0) d.pop();
    return { s: d.length ? s : 0, d };
  };
  const from = (x) => {
    let t = String(x).trim(), s = 1;
    if (t[0] === "-") {
      s = -1;
      t = t.slice(1);
    } else if (t[0] === "+") {
      t = t.slice(1);
    }
    t = t.replace(/^0+/, "");
    const d = [];
    for (let i = t.length; i > 0; i -= W) d.push(parseInt(t.slice(Math.max(0, i - W), i), 10));
    return norm(s, d);
  };
  const cmpM = (a, b) => {
    if (a.length !== b.length) return a.length < b.length ? -1 : 1;
    for (let i = a.length - 1; i >= 0; i--) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
    return 0;
  };
  const addM = (a, b) => {
    const r = [];
    let c = 0;
    for (let i = 0; i < Math.max(a.length, b.length) || c; i++) {
      const v = (a[i] || 0) + (b[i] || 0) + c;
      r.push(v % BASE);
      c = Math.floor(v / BASE);
    }
    return r;
  };
  const subM = (a, b) => {
    const r = [];
    let c = 0;
    for (let i = 0; i < a.length; i++) {
      let v = a[i] - (b[i] || 0) - c;
      c = 0;
      if (v < 0) {
        v += BASE;
        c = 1;
      }
      r.push(v);
    }
    return r;
  };
  const mulSmall = (a, k) => {
    const r = [];
    let c = 0;
    for (let i = 0; i < a.length || c; i++) {
      const v = (a[i] || 0) * k + c;
      r.push(v % BASE);
      c = Math.floor(v / BASE);
    }
    return r;
  };
  const mulM = (a, b) => {
    const r = new Array(a.length + b.length).fill(0);
    for (let i = 0; i < a.length; i++) {
      let c = 0;
      for (let j = 0; j < b.length || c; j++) {
        const v = r[i + j] + a[i] * (b[j] || 0) + c;
        r[i + j] = v % BASE;
        c = Math.floor(v / BASE);
      }
    }
    return r;
  };
  const trim = (d) => {
    while (d.length && d[d.length - 1] === 0) d.pop();
    return d;
  };
  const divM = (a, b) => {
    const q = new Array(a.length).fill(0);
    let r = [];
    for (let i = a.length - 1; i >= 0; i--) {
      r.unshift(a[i]);
      trim(r);
      let lo = 0, hi = BASE - 1;
      while (lo < hi) {
        const m = Math.ceil((lo + hi) / 2);
        if (cmpM(trim(mulSmall(b, m)), r) <= 0) lo = m;
        else hi = m - 1;
      }
      if (lo) r = trim(subM(r, trim(mulSmall(b, lo))));
      q[i] = lo;
    }
    return q;
  };
  const add = (a, b) => {
    if (!a.s) return b;
    if (!b.s) return a;
    if (a.s === b.s) return norm(a.s, addM(a.d, b.d));
    const c = cmpM(a.d, b.d);
    if (c === 0) return { s: 0, d: [] };
    return c > 0 ? norm(a.s, subM(a.d, b.d)) : norm(b.s, subM(b.d, a.d));
  };
  const neg = (a) => ({ s: -a.s, d: a.d });
  return {
    from,
    add,
    sub: (a, b) => add(a, neg(b)),
    neg,
    mul: (a, b) => norm(a.s * b.s, mulM(a.d, b.d)),
    div: (a, b) => norm(a.s * b.s, divM(a.d, b.d)),
    cmp: (a, b) => {
      if (a.s !== b.s) return a.s < b.s ? -1 : 1;
      return a.s === 0 ? 0 : a.s * cmpM(a.d, b.d);
    },
    sign: (a) => a.s,
    str: (a) => {
      if (!a.s) return "0";
      let t = String(a.d[a.d.length - 1]);
      for (let i = a.d.length - 2; i >= 0; i--) t += String(a.d[i]).padStart(W, "0");
      return (a.s < 0 ? "-" : "") + t;
    },
    pow10: (n) => from("1" + "0".repeat(n))
  };
})();
const SCALE_DIGITS = 30;
const SCALE = I.pow10(SCALE_DIGITS);
const I0 = I.from(0), I1 = I.from(1), I2 = I.from(2);
class Dec {
  constructor(raw) {
    this.v = raw;
  }
  // raw = big integer scaled by SCALE
  static of(x) {
    if (x instanceof Dec) return x;
    let s = String(x).trim().replace(",", ".");
    if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) throw new CalcError("INVALID_DECIMAL", "invalid number");
    let exp = 0;
    const ei = s.toLowerCase().indexOf("e");
    if (ei >= 0) {
      exp = parseInt(s.slice(ei + 1), 10);
      s = s.slice(0, ei);
    }
    const neg = s.charAt(0) === "-";
    s = s.replace(/^[+-]/, "");
    const parts = s.split("."), ip = parts[0], fp = parts[1] || "";
    const digits = I.from((ip || "0") + fp);
    const scale = fp.length - exp;
    const raw = scale <= SCALE_DIGITS ? I.mul(digits, I.pow10(SCALE_DIGITS - scale)) : I.div(digits, I.pow10(scale - SCALE_DIGITS));
    return new Dec(neg ? I.neg(raw) : raw);
  }
  add(o) {
    return new Dec(I.add(this.v, Dec.of(o).v));
  }
  sub(o) {
    return new Dec(I.sub(this.v, Dec.of(o).v));
  }
  mul(o) {
    return new Dec(I.div(I.mul(this.v, Dec.of(o).v), SCALE));
  }
  div(o) {
    const b = Dec.of(o).v;
    if (I.sign(b) === 0) throw new CalcError("DIVISION_BY_ZERO", "division by zero");
    return new Dec(I.div(I.mul(this.v, SCALE), b));
  }
  neg() {
    return new Dec(I.neg(this.v));
  }
  abs() {
    return I.sign(this.v) < 0 ? this.neg() : this;
  }
  cmp(o) {
    return I.cmp(this.v, Dec.of(o).v);
  }
  lt(o) {
    return this.cmp(o) < 0;
  }
  gt(o) {
    return this.cmp(o) > 0;
  }
  le(o) {
    return this.cmp(o) <= 0;
  }
  ge(o) {
    return this.cmp(o) >= 0;
  }
  isZero() {
    return I.sign(this.v) === 0;
  }
  floorToStep(step) {
    step = Dec.of(step);
    let q = I.div(this.v, step.v);
    if (I.sign(this.v) < 0 && I.cmp(I.mul(q, step.v), this.v) !== 0) q = I.sub(q, I1);
    return new Dec(I.mul(q, step.v));
  }
  ceilToStep(step) {
    step = Dec.of(step);
    let q = I.div(this.v, step.v);
    if (I.sign(this.v) > 0 && I.cmp(I.mul(q, step.v), this.v) !== 0) q = I.add(q, I1);
    return new Dec(I.mul(q, step.v));
  }
  toFixed(n) {
    const neg = I.sign(this.v) < 0;
    let a = neg ? I.neg(this.v) : this.v;
    const f = I.pow10(SCALE_DIGITS - n);
    a = I.div(I.add(a, I.div(f, I2)), f);
    const s = I.str(a).padStart(n + 1, "0");
    const out = n > 0 ? s.slice(0, -n) + "." + s.slice(-n) : s;
    return (neg && I.sign(a) !== 0 ? "-" : "") + out;
  }
  toPlain() {
    let s = this.toFixed(SCALE_DIGITS);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    return s === "-0" ? "0" : s;
  }
  toNumber() {
    return Number(this.toFixed(12));
  }
}
const D = (x) => Dec.of(x);
const ZERO = D("0"), ONE = D("1"), HUNDRED = D("100");
class CalcError extends Error {
  constructor(code, msg) {
    super(msg);
    this.code = code;
  }
}
function positive(v, name) {
  const d = D(v);
  if (d.le(ZERO)) throw new CalcError("VALIDATION_ERROR", name + "_POSITIVE");
  return d;
}
function nonNeg(v, name) {
  const d = D(v);
  if (d.lt(ZERO)) throw new CalcError("VALIDATION_ERROR", name + "_NEGATIVE");
  return d;
}
function opt(v, check, name) {
  return v === null || v === void 0 || String(v).trim() === "" ? null : check(v, name);
}
function validateStop(side, E, S) {
  if (side === "LONG" && !S.lt(E)) throw new CalcError("INVALID_STOP_DIRECTION", "STOP_LONG");
  if (side === "SHORT" && !S.gt(E)) throw new CalcError("INVALID_STOP_DIRECTION", "STOP_SHORT");
}
function validateTP(side, E, T) {
  if (T === null) return;
  if (side === "LONG" && !T.gt(E)) throw new CalcError("INVALID_TAKE_PROFIT_DIRECTION", "TP_LONG");
  if (side === "SHORT" && !T.lt(E)) throw new CalcError("INVALID_TAKE_PROFIT_DIRECTION", "TP_SHORT");
}
function makeCosts(c = {}) {
  const fe = opt(c.entryFee, nonNeg, "FEE"), fx = opt(c.exitFee, nonNeg, "FEE");
  const sb = opt(c.slippageBps, nonNeg, "SLIPPAGE");
  const fr = c.funding === null || c.funding === void 0 || String(c.funding).trim() === "" ? null : D(c.funding);
  for (const r of [fe, fx]) if (r !== null && r.ge(ONE)) throw new CalcError("VALIDATION_ERROR", "FEE_TOO_HIGH");
  const warnings = [];
  if (fe === null || fx === null) warnings.push("FEES_NOT_INCLUDED");
  if (sb === null) warnings.push("SLIPPAGE_NOT_INCLUDED");
  if (fr === null) warnings.push("FUNDING_NOT_INCLUDED");
  else warnings.push("FUNDING_ESTIMATED");
  return { fe: fe != null ? fe : ZERO, fx: fx != null ? fx : ZERO, slip: sb === null ? ZERO : sb.div("10000"), funding: fr != null ? fr : ZERO, warnings };
}
const advEntry = (side, p, s) => side === "LONG" ? p.mul(ONE.add(s)) : p.mul(ONE.sub(s));
const advExit = (side, p, s) => side === "LONG" ? p.mul(ONE.sub(s)) : p.mul(ONE.add(s));
function positionSize({ side, equity, riskPercent, entry, stop, multiplier = "1", qtyStep = null, leverage = null, minQty = null, minNotional = null, costs = {} }) {
  const eq = positive(equity, "EQUITY"), rp = positive(riskPercent, "RISK");
  if (rp.gt(HUNDRED)) throw new CalcError("VALIDATION_ERROR", "RISK_MAX");
  const E = positive(entry, "ENTRY"), S = positive(stop, "STOP"), M = positive(multiplier, "MULT");
  const L = opt(leverage, positive, "LEVERAGE"), step = opt(qtyStep, positive, "STEP");
  const minQ = opt(minQty, nonNeg, "MIN_QTY"), minN = opt(minNotional, nonNeg, "MIN_NOTIONAL");
  const c = makeCosts(costs);
  validateStop(side, E, S);
  const warnings = [];
  const riskCash = eq.mul(rp).div(HUNDRED);
  const ae = advEntry(side, E, c.slip), aStop = advExit(side, S, c.slip);
  const priceLossPU = (side === "LONG" ? ae.sub(aStop) : aStop.sub(ae)).mul(M);
  const feePU = ae.mul(M).mul(c.fe).add(aStop.mul(M).mul(c.fx));
  const fundPU = ae.mul(M).mul(c.funding);
  const riskPU = priceLossPU.add(feePU).add(fundPU);
  if (riskPU.le(ZERO)) throw new CalcError("VALIDATION_ERROR", "RISK_PER_UNIT");
  const qRaw = riskCash.div(riskPU);
  let q;
  if (step) q = qRaw.floorToStep(step);
  else {
    q = qRaw;
    warnings.push("NO_QUANTITY_STEP");
  }
  if (q.le(ZERO)) throw new CalcError("ORDER_BELOW_MINIMUM", "QTY_ZERO");
  if (minQ && q.lt(minQ)) throw new CalcError("ORDER_BELOW_MINIMUM", "MIN_QTY");
  const notional = q.mul(E).mul(M);
  if (minN && notional.lt(minN)) throw new CalcError("ORDER_BELOW_MINIMUM", "MIN_NOTIONAL");
  const stopDist = E.sub(S).abs();
  const gross = q.mul(stopDist).mul(M);
  const netRisk = q.mul(riskPU);
  let margin = null;
  if (L) {
    margin = notional.div(L);
    if (margin.gt(eq)) warnings.push("MARGIN_EXCEEDS_EQUITY");
  }
  if (rp.gt(D("5"))) warnings.push("HIGH_RISK_PERCENT");
  warnings.push(...c.warnings, "ESTIMATE_MARGIN");
  return {
    riskBudget: riskCash,
    quantity: q,
    quantityRaw: qRaw,
    notional,
    margin,
    stopDistance: stopDist,
    stopDistancePercent: stopDist.div(E).mul(HUNDRED),
    grossLoss: gross,
    fees: q.mul(feePU),
    slippage: q.mul(priceLossPU).sub(gross),
    funding: q.mul(fundPU),
    netRisk,
    riskPerUnit: riskPU,
    budgetUsedPercent: netRisk.div(riskCash).mul(HUNDRED),
    warnings
  };
}
function roundPriceToTick(price, tick) {
  const p = D(price);
  if (tick == null || String(tick).trim() === "") return p.toPlain();
  const t = D(tick);
  if (t.le(ZERO)) return p.toPlain();
  const rounded = D(p.div(t).toFixed(0)).mul(t);
  const s = String(tick);
  let dp = 0;
  if (s.indexOf(".") >= 0) {
    const frac = s.replace(/0+$/, "").split(".")[1] || "";
    dp = frac.length;
  }
  return rounded.toFixed(dp);
}
function exampleTradeLevels({ side, entry, tick = null, stopPct = "1", tpPct = "2" }) {
  const E = positive(entry, "ENTRY");
  const sp = D(stopPct).div(HUNDRED);
  const tp = D(tpPct).div(HUNDRED);
  const stop = side === "LONG" ? E.mul(ONE.sub(sp)) : E.mul(ONE.add(sp));
  const takeProfit = side === "LONG" ? E.mul(ONE.add(tp)) : E.mul(ONE.sub(tp));
  return {
    entry: roundPriceToTick(E.toPlain(), tick),
    stop: roundPriceToTick(stop.toPlain(), tick),
    takeProfit: roundPriceToTick(takeProfit.toPlain(), tick)
  };
}
function riskReward({ side, entry, stop, takeProfit, multiplier = "1", costs = {} }) {
  const E = positive(entry, "ENTRY"), S = positive(stop, "STOP"), T = positive(takeProfit, "TP"), M = positive(multiplier, "MULT");
  const c = makeCosts(costs);
  validateStop(side, E, S);
  validateTP(side, E, T);
  const ae = advEntry(side, E, c.slip), aStop = advExit(side, S, c.slip), aTp = advExit(side, T, c.slip);
  const sign = side === "LONG" ? ONE : ONE.neg();
  const entryFee = ae.mul(M).mul(c.fe), fund = ae.mul(M).mul(c.funding);
  const netRisk = sign.mul(ae.sub(aStop)).mul(M).add(entryFee).add(aStop.mul(M).mul(c.fx)).add(fund);
  const netReward = sign.mul(aTp.sub(ae)).mul(M).sub(entryFee).sub(aTp.mul(M).mul(c.fx)).sub(fund);
  const warnings = [...c.warnings];
  let netRR = null;
  if (netRisk.le(ZERO) || netReward.le(ZERO)) warnings.push("NO_POSITIVE_NET_RR");
  else netRR = netReward.div(netRisk);
  const grossRisk = E.sub(S).abs().mul(M), grossReward = T.sub(E).abs().mul(M);
  return { grossRR: grossReward.div(grossRisk), netRR, netRiskPU: netRisk, netRewardPU: netReward, warnings };
}
function tradePnl({ side, quantity, entry, exit, multiplier = "1", entryFee = null, exitFee = null, funding = "0", initialRisk = null }) {
  const q = positive(quantity, "QTY"), E = positive(entry, "ENTRY"), X = positive(exit, "EXIT"), M = positive(multiplier, "MULT");
  const gross = side === "LONG" ? q.mul(M).mul(X.sub(E)) : q.mul(M).mul(E.sub(X));
  const fund = D(funding === null || String(funding).trim() === "" ? "0" : funding);
  const fe = opt(entryFee, nonNeg, "FEE"), fx = opt(exitFee, nonNeg, "FEE");
  const warnings = [];
  let fees = null, known = ZERO;
  if (fe !== null) known = known.add(q.mul(E).mul(M).mul(fe));
  if (fx !== null) known = known.add(q.mul(X).mul(M).mul(fx));
  if (fe === null || fx === null) {
    warnings.push("FEES_INCOMPLETE");
    if (!known.isZero()) fees = known;
  } else fees = known;
  const net = gross.sub(fees != null ? fees : ZERO).sub(fund);
  const ir = opt(initialRisk, (x) => D(x), "RISK");
  const r = ir && ir.gt(ZERO) ? net.div(ir) : null;
  return { gross, fees, funding: fund, net, r, warnings };
}
function breakEven({ side, entry, multiplier = "1", entryFee = null, exitFee = null, extraCostPerUnit = "0" }) {
  var _a, _b;
  const E = positive(entry, "ENTRY"), M = positive(multiplier, "MULT");
  const warnings = [];
  if (entryFee === null || exitFee === null || String(entryFee).trim() === "" || String(exitFee).trim() === "") warnings.push("FEES_NOT_INCLUDED");
  const fe = (_a = opt(entryFee, nonNeg, "FEE")) != null ? _a : ZERO, fx = (_b = opt(exitFee, nonNeg, "FEE")) != null ? _b : ZERO, c = D(extraCostPerUnit);
  if (fx.ge(ONE)) throw new CalcError("VALIDATION_ERROR", "FEE_TOO_HIGH");
  const price = side === "LONG" ? E.mul(ONE.add(fe)).add(c.div(M)).div(ONE.sub(fx)) : E.mul(ONE.sub(fe)).sub(c.div(M)).div(ONE.add(fx));
  if (price.le(ZERO)) throw new CalcError("VALIDATION_ERROR", "BREAK_EVEN_INVALID");
  warnings.push("ESTIMATE_COSTS");
  return { price, movePercent: price.sub(E).abs().div(E).mul(HUNDRED), warnings };
}
if (typeof module !== "undefined") module.exports = { Dec, D, CalcError, positionSize, riskReward, tradePnl, breakEven, validateStop, validateTP, roundPriceToTick, exampleTradeLevels };
