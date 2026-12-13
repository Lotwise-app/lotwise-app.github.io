/* Generated from src/ – do not edit, run npm run build */
var ProJournal = (function() {
  "use strict";
  var FIELDS = ["market", "side", "closeTime", "openTime", "entry", "exit", "qty", "pnl", "fee"];
  var REQUIRED = ["market", "side", "closeTime", "exit", "qty", "pnl"];
  var STORAGE_KEY = "lw_pro_journal";
  var PRESETS = {
    binance: {
      name: "Binance Futures",
      kind: "fills",
      map: {
        closeTime: ["date(utc)", "time(utc)", "time", "date"],
        market: ["symbol"],
        side: ["side"],
        exit: ["price"],
        qty: ["quantity", "qty", "executed"],
        fee: ["fee"],
        pnl: ["realized profit", "realized pnl"]
      },
      signature: ["realized profit"]
    },
    bybit: {
      name: "Bybit",
      kind: "closed",
      map: {
        market: ["contracts", "symbol", "market"],
        side: ["closing direction", "direction", "side"],
        qty: ["qty", "quantity", "closed qty", "size"],
        entry: ["entry price", "avg entry price"],
        exit: ["exit price", "avg exit price"],
        pnl: ["closed p&l", "closed pnl", "realized p&l"],
        fee: ["closing fee", "fee"],
        openTime: ["open time"],
        closeTime: ["trade time(utc+0)", "trade time", "create time", "time", "close time"]
      },
      signature: ["closed p&l", "closed pnl", "closing direction"]
    },
    okx: {
      name: "OKX",
      kind: "closed",
      map: {
        market: ["instrument", "instrument id", "symbol"],
        side: ["direction", "position side", "side"],
        entry: ["avg. entry price", "avg entry price", "average open price", "open avg price", "entry price"],
        exit: ["avg. exit price", "avg exit price", "average close price", "close avg price", "exit price"],
        qty: ["closed size", "close amount", "closed amount", "size", "amount"],
        pnl: ["realized pnl", "pnl", "realized p&l"],
        fee: ["fee"],
        openTime: ["time opened", "open time", "opened"],
        closeTime: ["time closed", "close time", "closed", "time"]
      },
      signature: ["instrument", "time closed", "avg. entry price", "realized pnl"]
    }
  };
  function norm(h) {
    return String(h == null ? "" : h).replace(/^\uFEFF/, "").trim().toLowerCase().replace(/\s+/g, " ");
  }
  function detectDelimiter(line) {
    var best = ",", bestN = -1;
    [",", ";", "	"].forEach(function(d) {
      var n = 0, q = false;
      for (var i = 0; i < line.length; i++) {
        var c = line[i];
        if (c === '"') q = !q;
        else if (!q && c === d) n++;
      }
      if (n > bestN) {
        bestN = n;
        best = d;
      }
    });
    return best;
  }
  function parseCSV(text, delim) {
    var s = String(text || "").replace(/^\uFEFF/, "");
    var firstLine = s.split(/\r?\n/)[0] || "";
    var d = delim || detectDelimiter(firstLine);
    var rows = [], row = [], cell = "", q = false;
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (q) {
        if (c === '"') {
          if (s[i + 1] === '"') {
            cell += '"';
            i++;
          } else q = false;
        } else cell += c;
        continue;
      }
      if (c === '"') q = true;
      else if (c === d) {
        row.push(cell);
        cell = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && s[i + 1] === "\n") i++;
        row.push(cell);
        cell = "";
        if (row.length > 1 || row[0] !== "") rows.push(row);
        row = [];
      } else cell += c;
    }
    if (cell !== "" || row.length) {
      row.push(cell);
      if (row.length > 1 || row[0] !== "") rows.push(row);
    }
    return { delimiter: d, rows };
  }
  function parseNum(v) {
    if (v == null) return null;
    var s = String(v).trim().replace(/[\s\u00a0]/g, "").replace(/[A-Za-z$€£%]+$/g, "").replace(/^[A-Za-z$€£]+/g, "");
    s = s.replace(/^\+/, "").replace(/\u2212/g, "-");
    if (!s || s === "-" || s === "--") return null;
    var hasC = s.indexOf(",") >= 0, hasD = s.indexOf(".") >= 0;
    if (hasC && hasD) {
      if (s.lastIndexOf(",") > s.lastIndexOf(".")) s = s.replace(/\./g, "").replace(",", ".");
      else s = s.replace(/,/g, "");
    } else if (hasC) {
      if (/^-?\d{1,3}(,\d{3})+$/.test(s)) s = s.replace(/,/g, "");
      else s = s.replace(",", ".");
    }
    if (!/^-?\d+(\.\d+)?([eE][-+]?\d+)?$/.test(s)) return null;
    var n = Number(s);
    if (!isFinite(n)) return null;
    return s;
  }
  function parseTime(v) {
    if (v == null) return null;
    var s = String(v).trim();
    if (!s) return null;
    if (/^\d{10}$/.test(s)) return Number(s) * 1e3;
    if (/^\d{13}$/.test(s)) return Number(s);
    var m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?(?:\.\d+)?)?\s*(Z|UTC|[+-]\d{2}:?\d{2})?$/i.exec(s);
    var y, mo, d, h, mi, se, tz;
    if (m) {
      y = +m[1];
      mo = +m[2];
      d = +m[3];
      h = +(m[4] || 0);
      mi = +(m[5] || 0);
      se = +(m[6] || 0);
      tz = m[7];
    } else {
      m = /^(\d{1,2})[./](\d{1,2})[./](\d{4})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(s);
      if (!m) {
        var p = Date.parse(s);
        return isFinite(p) ? p : null;
      }
      d = +m[1];
      mo = +m[2];
      y = +m[3];
      h = +(m[4] || 0);
      mi = +(m[5] || 0);
      se = +(m[6] || 0);
    }
    if (mo < 1 || mo > 12 || d < 1 || d > 31 || h > 23 || mi > 59 || se > 59) return null;
    var t = Date.UTC(y, mo - 1, d, h, mi, se);
    if (tz && /^[+-]/.test(tz)) {
      var sign = tz[0] === "-" ? -1 : 1;
      var hh = +tz.slice(1, 3), mm = +tz.slice(-2);
      t -= sign * (hh * 60 + mm) * 6e4;
    }
    return t;
  }
  function baseOf(sym) {
    var s = String(sym || "").toUpperCase().trim().replace(/\s+PERPETUAL$/, "").replace(/\s+/g, "");
    var p = s.split(/[-/_]/);
    if (p.length > 1) return p[0];
    var m = /^(\d*[A-Z0-9]+?)(USDT|USDC|USD|BUSD|PERP)$/.exec(s);
    return m ? m[1] : s;
  }
  function sideOf(v, closingFill) {
    var s = norm(v);
    if (/close long|long|^多/.test(s)) return "LONG";
    if (/close short|short|^空/.test(s)) return "SHORT";
    if (s === "sell" || s === "s") return closingFill ? "LONG" : "SHORT";
    if (s === "buy" || s === "b") return closingFill ? "SHORT" : "LONG";
    return null;
  }
  function headerIndex(headers, aliases) {
    var hn = headers.map(norm);
    for (var a = 0; a < aliases.length; a++) {
      var i = hn.indexOf(aliases[a]);
      if (i >= 0) return i;
    }
    return -1;
  }
  function mappingFor(preset, headers) {
    var p = PRESETS[preset];
    var out = {};
    Object.keys(p.map).forEach(function(f) {
      out[f] = headerIndex(headers, p.map[f]);
    });
    return out;
  }
  function detect(headers) {
    var hn = headers.map(norm);
    var best = null, bestScore = 0;
    Object.keys(PRESETS).forEach(function(id) {
      var p = PRESETS[id];
      var m = mappingFor(id, headers);
      var req = p.kind === "fills" ? ["market", "side", "closeTime", "exit", "qty", "pnl"] : REQUIRED;
      if (req.some(function(f) {
        return m[f] == null || m[f] < 0;
      })) return;
      var score = p.signature.filter(function(s) {
        return hn.indexOf(s) >= 0;
      }).length * 10 + Object.keys(m).filter(function(f) {
        return m[f] >= 0;
      }).length;
      if (score > bestScore) {
        bestScore = score;
        best = id;
      }
    });
    return best;
  }
  function sub(a, b) {
    return String(Number((Number(a) - Number(b)).toPrecision(15)));
  }
  function toTrades(rows, mapping, opts) {
    var o = opts || {};
    var kind = o.kind || "closed";
    var exchange = o.exchange || "";
    var get = function(r, f) {
      var i = mapping[f];
      return i == null || i < 0 ? null : r[i];
    };
    var trades = [], skipped = 0, opening = 0, errors = [];
    var lastOpen = {};
    var data = rows.slice();
    if (kind === "fills") data.sort(function(a, b) {
      return (parseTime(get(a, "closeTime")) || 0) - (parseTime(get(b, "closeTime")) || 0);
    });
    data.forEach(function(r, idx) {
      var market = baseOf(get(r, "market"));
      var t = parseTime(get(r, "closeTime"));
      var qty = parseNum(get(r, "qty"));
      var px = parseNum(get(r, "exit"));
      var pnl = parseNum(get(r, "pnl"));
      if (!market || t == null || qty == null || px == null) {
        skipped++;
        if (errors.length < 5) errors.push(idx + 2);
        return;
      }
      if (kind === "fills") {
        if (pnl == null || Number(pnl) === 0) {
          opening++;
          if (!lastOpen[market]) lastOpen[market] = t;
          return;
        }
        var side = sideOf(get(r, "side"), true);
        if (!side) {
          skipped++;
          return;
        }
        var q = Math.abs(Number(qty));
        var per = Number(pnl) / q;
        var entry = side === "LONG" ? Number(px) - per : Number(px) + per;
        trades.push(mk({
          exchange,
          market,
          side,
          openTime: lastOpen[market] || null,
          closeTime: t,
          entry: String(Number(entry.toPrecision(12))),
          exit: px,
          qty: String(q),
          pnl,
          fee: parseNum(get(r, "fee")),
          derivedEntry: true
        }));
        lastOpen[market] = null;
        return;
      }
      var s2 = sideOf(get(r, "side"), /clos/.test(norm(get(r, "side"))) ? true : o.closingSide === true);
      if (!s2 || pnl == null) {
        skipped++;
        if (errors.length < 5) errors.push(idx + 2);
        return;
      }
      var en = parseNum(get(r, "entry"));
      if (en == null) {
        var pq = Number(pnl) / Math.abs(Number(qty));
        en = String(Number((s2 === "LONG" ? Number(px) - pq : Number(px) + pq).toPrecision(12)));
      }
      trades.push(mk({
        exchange,
        market,
        side: s2,
        openTime: parseTime(get(r, "openTime")),
        closeTime: t,
        entry: en,
        exit: px,
        qty: String(Math.abs(Number(qty))),
        pnl,
        fee: parseNum(get(r, "fee"))
      }));
    });
    return { trades, skipped, opening, errorRows: errors };
  }
  function mk(t) {
    t.fee = t.fee == null ? null : String(Math.abs(Number(t.fee)));
    t.id = dupKey(t);
    return t;
  }
  function dupKey(t) {
    return [t.exchange || "", t.market, t.side, t.closeTime, Number(t.qty), Number(t.exit), Number(t.pnl)].join("|");
  }
  function merge(existing, incoming) {
    var seen = {};
    (existing || []).forEach(function(t) {
      seen[t.id || dupKey(t)] = true;
    });
    var added = [], dups = 0;
    (incoming || []).forEach(function(t) {
      var k = t.id || dupKey(t);
      if (seen[k]) {
        dups++;
        return;
      }
      seen[k] = true;
      added.push(t);
    });
    var merged = (existing || []).concat(added).sort(function(a, b) {
      return a.closeTime - b.closeTime;
    });
    return { merged, added: added.length, duplicates: dups };
  }
  function importText(text, opts) {
    var o = opts || {};
    var parsed = parseCSV(text);
    if (parsed.rows.length < 2) return { error: "EMPTY", headers: parsed.rows[0] || [] };
    var headers = parsed.rows[0];
    var body = parsed.rows.slice(1);
    var preset = o.preset && o.preset !== "auto" && o.preset !== "manual" ? o.preset : null;
    if (!preset && o.preset !== "manual") preset = detect(headers);
    var mapping, kind, exchange;
    if (o.mapping) {
      mapping = o.mapping;
      kind = o.kind || "closed";
      exchange = o.exchange || "";
    } else if (preset) {
      mapping = mappingFor(preset, headers);
      kind = PRESETS[preset].kind;
      exchange = PRESETS[preset].name;
    } else return { error: "UNKNOWN_FORMAT", headers };
    var res = toTrades(body, mapping, { kind, exchange, closingSide: o.closingSide });
    res.preset = preset;
    res.headers = headers;
    res.mapping = mapping;
    res.rows = body.length;
    return res;
  }
  function rOf(t, riskUnit) {
    var u = Number(riskUnit);
    if (!(u > 0)) return null;
    return Number(t.pnl) / u;
  }
  function rHistogram(trades, riskUnit, w, lo, hi) {
    var bw = w || 0.5, a = lo == null ? -3 : lo, b = hi == null ? 5 : hi;
    var n = Math.round((b - a) / bw);
    var bins = [];
    for (var i = 0; i < n; i++) bins.push({ from: a + i * bw, to: a + (i + 1) * bw, count: 0 });
    trades.forEach(function(t) {
      var r = rOf(t, riskUnit);
      if (r == null) return;
      var k = Math.floor((r - a) / bw + 1e-9);
      if (k < 0) k = 0;
      if (k >= n) k = n - 1;
      bins[k].count++;
    });
    return bins;
  }
  function heatmap(trades, riskUnit) {
    var m = [];
    for (var d = 0; d < 7; d++) {
      m.push([]);
      for (var h = 0; h < 24; h++) m[d].push({ count: 0, sumR: 0, pnl: 0 });
    }
    trades.forEach(function(t) {
      var dt = new Date(t.closeTime);
      var wd = (dt.getUTCDay() + 6) % 7;
      var cell = m[wd][dt.getUTCHours()];
      cell.count++;
      cell.pnl += Number(t.pnl);
      var r = rOf(t, riskUnit);
      if (r != null) cell.sumR += r;
    });
    return m;
  }
  function groupBy(trades, keyFn, riskUnit) {
    var map = {};
    trades.forEach(function(t) {
      var k = keyFn(t);
      (map[k] = map[k] || []).push(t);
    });
    return Object.keys(map).sort().map(function(k) {
      var g = map[k];
      var wins = g.filter(function(t) {
        return Number(t.pnl) > 0;
      }).length;
      var pnl = g.reduce(function(s, t) {
        return s + Number(t.pnl);
      }, 0);
      var rs = g.map(function(t) {
        return rOf(t, riskUnit);
      }).filter(function(r) {
        return r != null;
      });
      return { key: k, count: g.length, winRate: g.length ? wins / g.length * 100 : null, pnl: round(pnl), avgR: rs.length ? round(rs.reduce(function(a, b) {
        return a + b;
      }, 0) / rs.length) : null };
    });
  }
  function round(x) {
    return Math.round(x * 1e8) / 1e8;
  }
  function equityCurve(trades, start) {
    var s = Number(start) || 0;
    var sorted = trades.slice().sort(function(a, b) {
      return a.closeTime - b.closeTime;
    });
    var eq = s, peak = s, maxDd = 0, maxDdPct = 0;
    var pts = [{ t: sorted.length ? sorted[0].closeTime : 0, eq: s, dd: 0 }];
    sorted.forEach(function(t) {
      eq = round(eq + Number(t.pnl));
      if (eq > peak) peak = eq;
      var dd = round(peak - eq);
      if (dd > maxDd) maxDd = dd;
      if (peak > 0 && dd / peak * 100 > maxDdPct) maxDdPct = dd / peak * 100;
      pts.push({ t: t.closeTime, eq, dd });
    });
    return { points: pts, maxDd, maxDdPct: round(maxDdPct), end: eq };
  }
  function streaks(trades) {
    var sorted = trades.slice().sort(function(a, b) {
      return a.closeTime - b.closeTime;
    });
    var w = 0, l = 0, bw = 0, bl = 0;
    sorted.forEach(function(t) {
      var p = Number(t.pnl);
      if (p > 0) {
        w++;
        l = 0;
      } else if (p < 0) {
        l++;
        w = 0;
      } else {
        w = 0;
        l = 0;
      }
      if (w > bw) bw = w;
      if (l > bl) bl = l;
    });
    return { win: bw, loss: bl };
  }
  function maeMfe(trade, candles, riskUnit, tfMs) {
    var u = Number(riskUnit);
    if (!(u > 0) || trade.openTime == null || !candles || !candles.length) return null;
    var step = tfMs || 0;
    var inside = candles.filter(function(c) {
      return c.t + step > trade.openTime && c.t <= trade.closeTime;
    });
    if (!inside.length) return null;
    var hi = -Infinity, lo = Infinity;
    inside.forEach(function(c) {
      hi = Math.max(hi, Number(c.h));
      lo = Math.min(lo, Number(c.l));
    });
    var e = Number(trade.entry), q = Number(trade.qty);
    var mae = trade.side === "LONG" ? e - lo : hi - e;
    var mfe = trade.side === "LONG" ? hi - e : e - lo;
    return { mae: round(Math.max(0, mae) * q / u), mfe: round(Math.max(0, mfe) * q / u), candles: inside.length };
  }
  function summary(trades, riskUnit) {
    var n = trades.length;
    var wins = trades.filter(function(t) {
      return Number(t.pnl) > 0;
    });
    var losses = trades.filter(function(t) {
      return Number(t.pnl) < 0;
    });
    var gw = wins.reduce(function(s, t) {
      return s + Number(t.pnl);
    }, 0);
    var gl = -losses.reduce(function(s, t) {
      return s + Number(t.pnl);
    }, 0);
    var rs = trades.map(function(t) {
      return rOf(t, riskUnit);
    }).filter(function(r) {
      return r != null;
    });
    return {
      trades: n,
      winRate: n ? round(wins.length / n * 100) : null,
      pnl: round(gw - gl),
      profitFactor: gl > 0 ? round(gw / gl) : null,
      avgR: rs.length ? round(rs.reduce(function(a, b) {
        return a + b;
      }, 0) / rs.length) : null
    };
  }
  function csvCell(v, delim) {
    var s = v == null ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s) && !/^-?\d+(\.\d+)?$/.test(s)) s = "'" + s;
    if (s.indexOf(delim) >= 0 || /["\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }
  function toCSV(trades, riskUnit, decimalComma) {
    var d = decimalComma ? ";" : ",";
    var fixNum = function(v) {
      return v == null ? "" : decimalComma ? String(v).replace(".", ",") : String(v);
    };
    var head = ["exchange", "market", "side", "open_time_utc", "close_time_utc", "entry", "exit", "qty", "pnl", "fee", "r"];
    var lines = [head.join(d)];
    trades.forEach(function(t) {
      var r = rOf(t, riskUnit);
      lines.push([
        csvCell(t.exchange, d),
        csvCell(t.market, d),
        t.side,
        t.openTime != null ? new Date(t.openTime).toISOString() : "",
        new Date(t.closeTime).toISOString(),
        fixNum(t.entry),
        fixNum(t.exit),
        fixNum(t.qty),
        fixNum(t.pnl),
        fixNum(t.fee),
        fixNum(r == null ? null : round(r))
      ].join(d));
    });
    return lines.join("\r\n") + "\r\n";
  }
  function validTrade(t) {
    return !!t && typeof t.market === "string" && (t.side === "LONG" || t.side === "SHORT") && isFinite(Number(t.closeTime)) && parseNum(t.pnl) != null && parseNum(t.qty) != null && parseNum(t.exit) != null;
  }
  function load(storage) {
    try {
      var raw = JSON.parse(storage.getItem(STORAGE_KEY));
      if (raw && Array.isArray(raw.trades)) {
        return { trades: raw.trades.filter(validTrade), riskUnit: raw.riskUnit || "10", start: raw.start || "1000" };
      }
    } catch (e) {
    }
    return { trades: [], riskUnit: "10", start: "1000" };
  }
  function save(data, storage) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, trades: data.trades, riskUnit: data.riskUnit, start: data.start }));
      return true;
    } catch (e) {
      return false;
    }
  }
  return {
    FIELDS,
    REQUIRED,
    PRESETS,
    STORAGE_KEY,
    parseCSV,
    parseNum,
    parseTime,
    baseOf,
    sideOf,
    detect,
    mappingFor,
    toTrades,
    importText,
    dupKey,
    merge,
    rOf,
    rHistogram,
    heatmap,
    groupBy,
    equityCurve,
    streaks,
    maeMfe,
    summary,
    toCSV,
    validTrade,
    load,
    save,
    sub
  };
})();
if (typeof module !== "undefined" && module.exports) module.exports = ProJournal;
