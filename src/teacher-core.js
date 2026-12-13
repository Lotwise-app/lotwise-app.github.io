/**
 * Lotwise teacher mode – core logic without any server.
 * - Tasks travel inside the link: /trade/?task=1.<LZW-compressed JSON, base64url>
 * - Results travel back as a file (*.lotwise-result.json) or a text code (LWR1.<…>)
 * - Strict validation, stable task ID (hash), metrics, rule violations, checksum.
 * The checksum only detects accidental changes – it is NOT protection against cheating.
 * Works in the browser (global LotwiseTask) and in Node (module.exports) for tests.
 */
(function (root) {
  "use strict";

  var FORMAT = "1";
  var RESULT_PREFIX = "LWR1.";
  var COLORS = { blue: "#3B82F6", green: "#22C55E", violet: "#A78BFA", amber: "#F59E0B", rose: "#F43F5E", teal: "#14B8A6" };
  /* v3.4.0: same timeframe list as Live / Replay / second chart (order = menu order). */
  var TFS = { "1m": 60000, "3m": 180000, "5m": 300000, "15m": 900000, "30m": 1800000, "1h": 3600000,
    "2h": 7200000, "4h": 14400000, "1d": 86400000, "1w": 604800000 };
  var LIMITS = { title: 80, instr: 500, school: 40, name: 40, note: 500, minN: 20, maxN: 500, minCap: 100, maxCap: 10000000,
    minRisk: 0.1, maxRisk: 10, minLev: 1, maxLev: 125, maxTrades: 1000 };
  var MIN_START = Date.UTC(2017, 0, 1);
  var VIOLATIONS = ["noSl", "riskOver", "levOver", "slWidened", "noNote"];
  // wire format: short keys, fixed order
  var KEYS = [["v", "v"], ["title", "t"], ["instr", "i"], ["school", "s"], ["color", "c"], ["ex", "e"], ["sym", "m"], ["tf", "f"],
    ["start", "a"], ["n", "n"], ["cap", "k"], ["risk", "r"], ["lev", "l"], ["slReq", "q"], ["overlay", "o"], ["chapter", "h"], ["due", "d"], ["cv", "w"], ["draw", "g"]];
  // v3.6.0: drawings a teacher attaches to a task (exported from the chart tools as JSON), compact and capped
  var DRAW_TYPES = ["trend", "ray", "xline", "vline", "hline", "hray", "channel", "arrow", "rect", "ellipse", "fib", "fibext", "measure", "long", "short", "text", "note", "plabel"];
  var DRAW_PTS = { hline: 1, vline: 1, hray: 1, text: 1, note: 1, plabel: 1, channel: 3, fibext: 3 };
  var MAX_DRAW = 20;
  function validDrawPt(q) { return Array.isArray(q) && q.length === 2 && isNum(q[0]) && isNum(q[1]) && Math.floor(q[0]) === q[0] && q[0] > 0; }
  function validDraw(arr) {
    if (!Array.isArray(arr) || arr.length > MAX_DRAW) return false;
    for (var i = 0; i < arr.length; i++) {
      var d = arr[i];
      if (!d || typeof d !== "object" || Array.isArray(d)) return false;
      for (var k in d) if (Object.prototype.hasOwnProperty.call(d, k) && ["y", "a", "b", "c", "x", "k", "z", "e"].indexOf(k) < 0) return false;
      if (DRAW_TYPES.indexOf(d.y) < 0 || !validDrawPt(d.a)) return false;
      var n = DRAW_PTS[d.y] || 2;
      if (n >= 2 && !validDrawPt(d.b)) return false;
      if (n === 3 && !validDrawPt(d.c)) return false;
      if (d.x != null && !isStr(d.x, 80)) return false;
      if ((d.y === "text" || d.y === "note") && !(typeof d.x === "string" && d.x.trim())) return false;
      if (d.k != null && !(typeof d.k === "string" && /^#[0-9a-fA-F]{6}$/.test(d.k))) return false;
      if ((d.y === "long" || d.y === "short") !== isNum(d.z)) return false;
      if (d.e != null && d.e !== 1) return false;
    }
    return true;
  }
  /** Chart-tool drawings (LotwiseDraw items) → compact task form; brush strokes and hidden drawings are left out. */
  function packDrawings(items) {
    var out = [];
    (Array.isArray(items) ? items : []).forEach(function (d) {
      if (!d || DRAW_TYPES.indexOf(d.type) < 0 || d.hidden || out.length >= MAX_DRAW) return;
      var P = function (q) { return q ? [Math.round(q.t), Number(Number(q.p).toPrecision(10))] : null; };
      var o = { y: d.type, a: P(d.a) };
      if (d.b) o.b = P(d.b);
      if (d.c) o.c = P(d.c);
      if (d.text) o.x = String(d.text).slice(0, 80);
      if (d.style && d.style.color) o.k = d.style.color;
      if (d.tp != null) o.z = Number(Number(d.tp).toPrecision(10));
      if (d.extend) o.e = 1;
      if (validDraw([o])) out.push(o);
    });
    return out;
  }
  /** Compact task drawings → chart-tool items (locked, shown on every timeframe). */
  function unpackDrawings(arr) {
    if (!validDraw(arr)) return [];
    return arr.map(function (d, i) {
      var P = function (q) { return q ? { t: q[0], p: q[1] } : undefined; };
      return { id: "task-" + i, type: d.y, a: P(d.a), b: P(d.b), c: P(d.c), text: d.x, tp: d.z, extend: d.e === 1,
        style: { color: d.k || "#A78BFA" }, locked: true, allTf: true, task: true };
    });
  }

  /* ───────────── UTF-8 + base64url ───────────── */
  function utf8(str) {
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        var d = str.charCodeAt(i + 1);
        if (d >= 0xdc00 && d <= 0xdfff) { c = 0x10000 + ((c - 0xd800) << 10) + (d - 0xdc00); i++; }
      }
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
      else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return out;
  }
  function fromUtf8(bytes) {
    var s = "", i = 0;
    while (i < bytes.length) {
      var b = bytes[i++], c;
      if (b < 0x80) c = b;
      else if (b >= 0xc0 && b < 0xe0) c = ((b & 31) << 6) | (bytes[i++] & 63);
      else if (b >= 0xe0 && b < 0xf0) c = ((b & 15) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63);
      else if (b >= 0xf0 && b < 0xf8) c = ((b & 7) << 18) | ((bytes[i++] & 63) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63);
      else throw new Error("UTF8");
      if (c > 0xffff) { c -= 0x10000; s += String.fromCharCode(0xd800 + (c >> 10), 0xdc00 + (c & 1023)); }
      else s += String.fromCharCode(c);
    }
    return s;
  }
  var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  function b64urlEncode(bytes) {
    var s = "";
    for (var i = 0; i < bytes.length; i += 3) {
      var n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8) | (bytes[i + 2] || 0);
      s += B64[(n >> 18) & 63] + B64[(n >> 12) & 63];
      if (i + 1 < bytes.length) s += B64[(n >> 6) & 63];
      if (i + 2 < bytes.length) s += B64[n & 63];
    }
    return s;
  }
  function b64urlDecode(str) {
    if (!/^[A-Za-z0-9_-]*$/.test(str) || str.length % 4 === 1) throw new Error("B64");
    var out = [], buf = 0, bits = 0;
    for (var i = 0; i < str.length; i++) {
      buf = (buf << 6) | B64.indexOf(str[i]); bits += 6;
      if (bits >= 8) { bits -= 8; out.push((buf >> bits) & 255); }
    }
    return out;
  }

  /* ───────────── LZW (9–12 bit codes) ───────────── */
  var MAXDICT = 4096;
  function bitsFor(size) { var b = 9; while ((1 << b) < size) b++; return b; }
  function lzwCompress(bytes) {
    var out = [], acc = 0, nb = 0;
    function emit(code, width) {
      acc |= code << nb; nb += width;
      while (nb >= 8) { out.push(acc & 255); acc >>>= 8; nb -= 8; }
    }
    if (!bytes.length) return out;
    var dict = new Map(), size = 256, w = bytes[0], j = 0;
    for (var i = 1; i < bytes.length; i++) {
      var k = w * 256 + bytes[i];
      var hit = dict.get(k);
      if (hit !== undefined) { w = hit; continue; }
      emit(w, bitsFor(Math.min(256 + j, MAXDICT))); j++;
      if (size < MAXDICT) dict.set(k, size++);
      w = bytes[i];
    }
    emit(w, bitsFor(Math.min(256 + j, MAXDICT)));
    if (nb > 0) out.push(acc & 255);
    return out;
  }
  function lzwDecompress(bytes, maxOut) {
    if (!bytes.length) return [];
    var pos = 0, acc = 0, nb = 0;
    function read(width) {
      while (nb < width) {
        if (pos >= bytes.length) return -1;
        acc |= bytes[pos++] << nb; nb += 8;
      }
      var v = acc & ((1 << width) - 1); acc >>>= width; nb -= width; return v;
    }
    var dict = [];
    for (var c = 0; c < 256; c++) dict.push([c]);
    var j = 0, prev = read(bitsFor(256)); j++;
    if (prev < 0 || prev > 255) throw new Error("LZW");
    var out = dict[prev].slice();
    for (;;) {
      var code = read(bitsFor(Math.min(256 + j, MAXDICT))); j++;
      if (code < 0) break;
      var entry;
      if (code < dict.length) entry = dict[code];
      else if (code === dict.length) entry = dict[prev].concat(dict[prev][0]);
      else throw new Error("LZW");
      for (var x = 0; x < entry.length; x++) out.push(entry[x]);
      if (out.length > (maxOut || 200000)) throw new Error("TOO_BIG");
      if (dict.length < MAXDICT) dict.push(dict[prev].concat(entry[0]));
      prev = code;
    }
    return out;
  }
  function pack(str) { return b64urlEncode(lzwCompress(utf8(str))); }
  function unpack(str, maxOut) { return fromUtf8(lzwDecompress(b64urlDecode(str), maxOut)); }

  /* ───────────── hash (FNV-1a, two seeds) ───────────── */
  function fnv(bytes, seed) {
    var h = seed >>> 0;
    for (var i = 0; i < bytes.length; i++) { h ^= bytes[i]; h = Math.imul(h, 16777619) >>> 0; }
    return h;
  }
  function hashHex(str, len) {
    var b = utf8(str);
    var a = ("00000000" + fnv(b, 2166136261).toString(16)).slice(-8);
    var c = ("00000000" + fnv(b, 0x9747b28c).toString(16)).slice(-8);
    return (a + c).slice(0, len || 12);
  }
  /** Canonical JSON: object keys sorted, so the same data always gives the same text. */
  function canon(x) {
    if (x === null || typeof x !== "object") return JSON.stringify(x);
    if (Array.isArray(x)) return "[" + x.map(canon).join(",") + "]";
    return "{" + Object.keys(x).sort().filter(function (k) { return x[k] !== undefined; })
      .map(function (k) { return JSON.stringify(k) + ":" + canon(x[k]); }).join(",") + "}";
  }

  /* ───────────── task validation ───────────── */
  function cleanText(s) { return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim(); }
  function isStr(x, max, min) { return typeof x === "string" && x.length <= max && x.length >= (min || 0) && !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(x); }
  function isNum(x) { return typeof x === "number" && isFinite(x); }
  function fail(code, field) { return { ok: false, error: code, field: field || null }; }

  /**
   * Validate a task object. opts: { exchanges: [ids], markets: fn(ex)->[ids], now: ms }
   * Returns { ok: true, task } (normalised copy) or { ok: false, error, field }.
   */
  function validateTask(t, opts) {
    opts = opts || {};
    if (!t || typeof t !== "object" || Array.isArray(t)) return fail("FORMAT");
    var known = KEYS.map(function (k) { return k[0]; });
    for (var key in t) if (Object.prototype.hasOwnProperty.call(t, key) && known.indexOf(key) < 0) return fail("UNKNOWN_FIELD", key);
    if (t.v !== 1) return fail("VERSION", "v");
    if (!isStr(t.title, LIMITS.title, 1) || !cleanText(t.title)) return fail("TITLE", "title");
    if (!isStr(t.instr, LIMITS.instr)) return fail("INSTR", "instr");
    if (!isStr(t.school, LIMITS.school)) return fail("SCHOOL", "school");
    if (!Object.prototype.hasOwnProperty.call(COLORS, t.color)) return fail("COLOR", "color");
    if (typeof t.ex !== "string" || !/^[a-z]{2,16}$/.test(t.ex)) return fail("EXCHANGE", "ex");
    if (opts.exchanges && opts.exchanges.indexOf(t.ex) < 0) return fail("EXCHANGE", "ex");
    if (typeof t.sym !== "string" || !/^[A-Z0-9]{2,12}$/.test(t.sym)) return fail("MARKET", "sym");
    if (opts.markets && opts.markets(t.ex).indexOf(t.sym) < 0) return fail("MARKET", "sym");
    if (!Object.prototype.hasOwnProperty.call(TFS, t.tf)) return fail("TIMEFRAME", "tf");
    if (!isNum(t.start) || Math.floor(t.start) !== t.start || t.start < MIN_START) return fail("START", "start");
    if (!isNum(t.n) || Math.floor(t.n) !== t.n || t.n < LIMITS.minN || t.n > LIMITS.maxN) return fail("CANDLES", "n");
    var now = opts.now || Date.now();
    if (t.start + t.n * TFS[t.tf] > now) return fail("START_FUTURE", "start");
    if (!isNum(t.cap) || t.cap < LIMITS.minCap || t.cap > LIMITS.maxCap) return fail("CAPITAL", "cap");
    if (!isNum(t.risk) || t.risk < LIMITS.minRisk || t.risk > LIMITS.maxRisk) return fail("RISK", "risk");
    if (!isNum(t.lev) || Math.floor(t.lev) !== t.lev || t.lev < LIMITS.minLev || t.lev > LIMITS.maxLev) return fail("LEVERAGE", "lev");
    if (typeof t.slReq !== "boolean") return fail("FORMAT", "slReq");
    if (typeof t.overlay !== "boolean") return fail("FORMAT", "overlay");
    if (t.chapter != null && (typeof t.chapter !== "string" || !/^(?:[1-9]|10)\.[1-9]$/.test(t.chapter))) return fail("CHAPTER", "chapter");
    // cv = course numbering. Missing = the old 7-stage course (stages 5–7 are now 6–8), 2 = 8 stages with Supply & Demand as stage 5.
    if (t.cv != null && t.cv !== 2) return fail("FORMAT", "cv");
    if (t.cv == null && t.chapter != null && /^(?:8|9|10)\./.test(t.chapter)) return fail("CHAPTER", "chapter");
    if (t.draw != null && (!validDraw(t.draw) || !t.draw.length)) return fail("DRAWINGS", "draw");
    if (t.due != null) {
      if (typeof t.due !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t.due) || isNaN(Date.parse(t.due + "T00:00:00Z"))) return fail("DUE", "due");
    }
    var out = {};
    KEYS.forEach(function (k) { if (t[k[0]] !== undefined && t[k[0]] !== null && t[k[0]] !== "") out[k[0]] = t[k[0]]; });
    out.title = cleanText(out.title); out.instr = cleanText(t.instr || ""); out.school = cleanText(t.school || "");
    return { ok: true, task: out };
  }

  /** Chapter id in today's course numbering. Old task links (no cv) were made when stages 5–7 had the numbers that are 6–8 now. */
  function courseChapter(task) {
    if (!task || typeof task.chapter !== "string") return null;
    if (task.cv === 2) return task.chapter;
    var m = /^([1-7])\.([1-9])$/.exec(task.chapter);
    if (!m) return null;
    var n = +m[1];
    return (n >= 5 ? n + 1 : n) + "." + m[2];
  }

  function taskId(task) { return hashHex(canon(task), 10); }

  function encodeTask(task, opts) {
    var v = validateTask(task, opts);
    if (!v.ok) throw new Error("INVALID_TASK:" + v.error);
    var wire = {};
    KEYS.forEach(function (k) { if (v.task[k[0]] !== undefined) wire[k[1]] = v.task[k[0]]; });
    return FORMAT + "." + pack(JSON.stringify(wire));
  }
  /** Returns { ok, task, id } or { ok:false, error }. Never throws. */
  function decodeTask(str, opts) {
    if (typeof str !== "string" || str.length < 3 || str.length > 4000) return fail("FORMAT");
    var dot = str.indexOf(".");
    if (dot < 1) return fail("FORMAT");
    if (str.slice(0, dot) !== FORMAT) return fail("VERSION");
    var wire;
    try { wire = JSON.parse(unpack(str.slice(dot + 1), 20000)); } catch (e) { return fail("FORMAT"); }
    if (!wire || typeof wire !== "object" || Array.isArray(wire)) return fail("FORMAT");
    var t = {};
    var shorts = KEYS.map(function (k) { return k[1]; });
    for (var key in wire) {
      if (!Object.prototype.hasOwnProperty.call(wire, key)) continue;
      var i = shorts.indexOf(key);
      if (i < 0) return fail("UNKNOWN_FIELD", key);
      t[KEYS[i][0]] = wire[key];
    }
    var v = validateTask(t, opts);
    if (!v.ok) return v;
    return { ok: true, task: v.task, id: taskId(v.task) };
  }

  /* ───────────── rule checks ───────────── */
  /** order: { side:"LONG"|"SHORT", qty, entry, sl, lev }, equity: number → list of violation types */
  function checkOrder(task, order, equity) {
    var v = [];
    var qty = Number(order.qty), entry = Number(order.entry), lev = Number(order.lev || 1);
    var sl = order.sl === null || order.sl === undefined || order.sl === "" ? null : Number(order.sl);
    if (sl === null) { if (task.slReq) v.push("noSl"); }
    else if (isFinite(equity) && equity > 0) {
      var riskPct = Math.abs(entry - sl) * qty / equity * 100;
      if (riskPct > task.risk + 1e-9) v.push("riskOver");
    }
    if (lev > task.lev) v.push("levOver");
    return v;
  }
  /** True when the stop is moved further away from the entry, or removed. */
  function stopWidened(side, oldSl, newSl) {
    if (oldSl === null || oldSl === undefined || oldSl === "") return false;
    if (newSl === null || newSl === undefined || newSl === "") return true;
    var o = Number(oldSl), n = Number(newSl);
    return side === "LONG" ? n < o : n > o;
  }
  function riskPercent(order, equity) {
    if (order.sl == null || order.sl === "" || !(equity > 0)) return null;
    return Math.abs(Number(order.entry) - Number(order.sl)) * Number(order.qty) / equity * 100;
  }

  /* ───────────── metrics ───────────── */
  function r4(x) { return Math.round(x * 10000) / 10000; }
  function metrics(trades, startCap) {
    var n = trades.length, wins = 0, gw = 0, gl = 0, net = 0, rs = [];
    var eq = startCap, peak = startCap, maxDd = 0;
    trades.forEach(function (t) {
      var x = Number(t.net) || 0;
      net += x;
      if (x > 0) { wins++; gw += x; } else gl += -x;
      if (t.r !== null && t.r !== undefined && t.r !== "" && isFinite(Number(t.r))) rs.push(Number(t.r));
      eq += x; if (eq > peak) peak = eq;
      if (peak > 0) maxDd = Math.max(maxDd, (peak - eq) / peak * 100);
    });
    return {
      trades: n,
      winRate: n ? r4(wins / n * 100) : null,
      avgR: rs.length ? r4(rs.reduce(function (a, b) { return a + b; }, 0) / rs.length) : null,
      profitFactor: gl > 0 ? r4(gw / gl) : null,
      net: r4(net),
      maxDd: r4(maxDd),
      endCap: r4(startCap + net)
    };
  }

  /* ───────────── results ───────────── */
  function str(x) { return x === null || x === undefined ? null : String(x); }
  function tradeOut(t) {
    return { side: t.side === "SHORT" ? "SHORT" : "LONG", entry: str(t.entry), exit: str(t.exit), sl: str(t.sl), tp: str(t.tp),
      qty: str(t.qty), lev: str(t.lev), net: str(t.net), r: str(t.r), note: cleanText(t.note || "").slice(0, LIMITS.note),
      open: Number(t.openTime) || 0, close: Number(t.closeTime) || 0, reason: String(t.reason || "") };
  }
  /** Build the result object (incl. checksum). */
  function buildResult(o) {
    var trades = (o.trades || []).slice(0, LIMITS.maxTrades).map(tradeOut);
    var viol = (o.violations || []).filter(function (v) { return VIOLATIONS.indexOf(v.type) >= 0; })
      .map(function (v) { return { type: v.type, trade: v.trade == null ? null : Number(v.trade), at: Number(v.at) || 0 }; });
    trades.forEach(function (t, i) { if (!t.note) viol.push({ type: "noNote", trade: i + 1, at: t.close }); });
    var res = {
      lotwise: "task-result", v: 1,
      taskId: String(o.taskId), taskTitle: cleanText(o.taskTitle || "").slice(0, LIMITS.title),
      name: cleanText(o.name || "").slice(0, LIMITS.name) || "—",
      finishedAt: o.finishedAt || new Date().toISOString(),
      startCap: Number(o.startCap), candles: { seen: Number(o.seen) || 0, total: Number(o.total) || 0 },
      trades: trades, metrics: metrics(trades, Number(o.startCap)),
      violations: viol, quiz: o.quiz ? { correct: Number(o.quiz.correct) || 0, total: Number(o.quiz.total) || 0 } : null
    };
    res.checksum = checksumOf(res);
    // the task itself travels along in the file (for the teacher's chart); it is not part of the checksum
    if (o.task) { var vt = validateTask(o.task); if (vt.ok) res.task = vt.task; }
    return res;
  }
  /** Checksum over everything except the checksum itself and the attached task copy. */
  function checksumOf(res) {
    var c = {};
    Object.keys(res).forEach(function (k) { if (k !== "checksum" && k !== "task" && k.charAt(0) !== "_") c[k] = res[k]; });
    return hashHex(canon(JSON.parse(JSON.stringify(c))), 16);
  }
  /** Short text code: the result without the task copy (the teacher has the task link). */
  function resultCode(res) {
    var c = {};
    Object.keys(res).forEach(function (k) { if (k !== "task" && k.charAt(0) !== "_") c[k] = res[k]; });
    return RESULT_PREFIX + pack(JSON.stringify(c));
  }
  function resultFileName(res) {
    function safe(s) { return String(s).normalize ? String(s).normalize("NFKD").replace(/[̀-ͯ]/g, "") : String(s); }
    var a = safe(res.name).replace(/[^A-Za-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || "student";
    var b = safe(res.taskTitle).replace(/[^A-Za-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || "task";
    return a.slice(0, 40) + "_" + b.slice(0, 40) + ".lotwise-result.json";
  }
  /**
   * Parse a result from a file text (JSON) or a text code. Never throws.
   * → { ok, result, checksumOk } or { ok:false, error }
   */
  function parseResult(text) {
    var s = String(text || "").trim(), obj;
    try {
      if (s.charAt(0) === "{") obj = JSON.parse(s);
      else if (s.indexOf(RESULT_PREFIX) === 0) obj = JSON.parse(unpack(s.slice(RESULT_PREFIX.length).replace(/\s+/g, ""), 2000000));
      else return fail("FORMAT");
    } catch (e) { return fail("FORMAT"); }
    if (!obj || obj.lotwise !== "task-result" || obj.v !== 1) return fail("FORMAT");
    if (typeof obj.taskId !== "string" || !/^[0-9a-f]{6,16}$/.test(obj.taskId)) return fail("FORMAT");
    if (!isStr(obj.name, LIMITS.name) || !isStr(obj.taskTitle || "", LIMITS.title)) return fail("FORMAT");
    if (!Array.isArray(obj.trades) || obj.trades.length > LIMITS.maxTrades) return fail("FORMAT");
    if (!Array.isArray(obj.violations) || !isNum(obj.startCap)) return fail("FORMAT");
    for (var i = 0; i < obj.trades.length; i++) {
      var t = obj.trades[i];
      if (!t || (t.side !== "LONG" && t.side !== "SHORT") || !isFinite(Number(t.net)) || !isStr(t.note || "", LIMITS.note)) return fail("FORMAT");
    }
    for (var j = 0; j < obj.violations.length; j++) {
      if (!obj.violations[j] || VIOLATIONS.indexOf(obj.violations[j].type) < 0) return fail("FORMAT");
    }
    if (obj.task !== undefined) {
      var vt = validateTask(obj.task);
      if (!vt.ok || taskId(vt.task) !== obj.taskId) delete obj.task; else obj.task = vt.task;
    }
    var checksumOk = typeof obj.checksum === "string" && obj.checksum === checksumOf(obj);
    // metrics are always recomputed from the trades – the table never trusts stored numbers
    obj.metrics = metrics(obj.trades, obj.startCap);
    return { ok: true, result: obj, checksumOk: checksumOk };
  }

  /* ───────────── class overview + CSV ───────────── */
  function violationCounts(res) {
    var c = {};
    VIOLATIONS.forEach(function (k) { c[k] = 0; });
    res.violations.forEach(function (v) { c[v.type] = (c[v.type] || 0) + 1; });
    return c;
  }
  function quizPct(res) { return res.quiz && res.quiz.total ? Math.round(res.quiz.correct / res.quiz.total * 100) : null; }
  function classSummary(results) {
    function avg(list) { var xs = list.filter(function (x) { return x !== null && isFinite(x); }); return xs.length ? r4(xs.reduce(function (a, b) { return a + b; }, 0) / xs.length) : null; }
    var totals = {};
    VIOLATIONS.forEach(function (k) { totals[k] = 0; });
    results.forEach(function (r) { r.violations.forEach(function (v) { totals[v.type]++; }); });
    var top = VIOLATIONS.filter(function (k) { return totals[k] > 0; }).sort(function (a, b) { return totals[b] - totals[a]; });
    return {
      students: results.length,
      trades: avg(results.map(function (r) { return r.metrics.trades; })),
      winRate: avg(results.map(function (r) { return r.metrics.winRate; })),
      avgR: avg(results.map(function (r) { return r.metrics.avgR; })),
      net: avg(results.map(function (r) { return r.metrics.net; })),
      maxDd: avg(results.map(function (r) { return r.metrics.maxDd; })),
      quiz: avg(results.map(quizPct)),
      violations: totals, topViolations: top
    };
  }
  function csvSep(lang) { return lang === "de" || lang === "tr" ? ";" : ","; }
  function csvNum(x, lang) {
    if (x === null || x === undefined || x === "") return "";
    var s = String(x);
    return csvSep(lang) === ";" ? s.replace(".", ",") : s;
  }
  function csvCell(x, sep) {
    var s = String(x === null || x === undefined ? "" : x);
    if (/^[=+\-@\t\r]/.test(s) && isNaN(Number(s.replace(",", ".")))) s = "'" + s;       // no formulas in spreadsheets
    return s.indexOf(sep) >= 0 || /["\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  /** headers: [label × 8], results → CSV text */
  function buildCsv(results, headers, lang) {
    var sep = csvSep(lang);
    var rows = [headers.map(function (h) { return csvCell(h, sep); }).join(sep)];
    results.forEach(function (r) {
      var m = r.metrics;
      rows.push([r.name, m.trades, csvNum(m.winRate, lang), csvNum(m.avgR, lang), csvNum(m.net, lang), csvNum(m.maxDd, lang),
        r.violations.length, csvNum(quizPct(r), lang)].map(function (x) { return csvCell(x, sep); }).join(sep));
    });
    return "﻿" + rows.join("\r\n") + "\r\n";
  }

  var api = {
    FORMAT: FORMAT, RESULT_PREFIX: RESULT_PREFIX, COLORS: COLORS, TFS: TFS, LIMITS: LIMITS, VIOLATIONS: VIOLATIONS,
    pack: pack, unpack: unpack, hashHex: hashHex, canon: canon,
    validateTask: validateTask, encodeTask: encodeTask, decodeTask: decodeTask, taskId: taskId, courseChapter: courseChapter, packDrawings: packDrawings, unpackDrawings: unpackDrawings, MAX_DRAW: MAX_DRAW,
    checkOrder: checkOrder, stopWidened: stopWidened, riskPercent: riskPercent,
    metrics: metrics, buildResult: buildResult, resultCode: resultCode, resultFileName: resultFileName, parseResult: parseResult,
    violationCounts: violationCounts, quizPct: quizPct, classSummary: classSummary, buildCsv: buildCsv, csvSep: csvSep,
    _lzw: { compress: lzwCompress, decompress: lzwDecompress, utf8: utf8, fromUtf8: fromUtf8 }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LotwiseTask = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
