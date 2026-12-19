/* Lotwise v2.1 – pure logic for onboarding, connections and "My data":
   insights from the user's own journal, weekly review, backup/restore of all local data,
   the global search index, the first-steps checklist and clearly separated sample data.
   No DOM, no network – works in the browser (global LotwiseGuideCore) and in Node tests. */
var LotwiseGuideCore = (function () {
  "use strict";

  var DAY = 86400000;
  var MIN_INSIGHT_TRADES = 10;

  function num(x) {
    if (x === null || x === undefined || x === "") return null;
    var n = Number(String(x).replace(",", "."));
    return isFinite(n) ? n : null;
  }
  function round2(x) { var r = Math.round(x * 100) / 100; return r === 0 ? 0 : r; }
  function avg(list) {
    if (!list.length) return null;
    var s = 0;
    for (var i = 0; i < list.length; i++) s += list[i];
    return round2(s / list.length);
  }
  function rOf(t) { return num(t && t.resultR); }
  function timeOf(t) { var ms = Date.parse(t && t.openedAt); return isFinite(ms) ? ms : null; }
  function localHour(ms) { return new Date(ms).getHours(); }
  function dayKey(ms) {
    var d = new Date(ms);
    return d.getFullYear() + "-" + (d.getMonth() < 9 ? "0" : "") + (d.getMonth() + 1) + "-" + (d.getDate() < 10 ? "0" : "") + d.getDate();
  }
  function closedTrades(trades) {
    return (trades || []).filter(function (t) { return rOf(t) !== null; });
  }
  function sourceOf(t) { return t && t.source === "practice" ? "practice" : "real"; }
  function filterSource(trades, which) {
    if (which !== "real" && which !== "practice") return (trades || []).slice();
    return (trades || []).filter(function (t) { return sourceOf(t) === which; });
  }

  /* ───────────── insights (descriptive, own data only) ───────────── */
  var RULE_BREAK_IDS = ["early", "chase", "movedSl", "highLev", "bigRisk", "revenge", "ignorePlan", "overtrade"];

  /**
   * Descriptive statistics from the user's own closed journal trades (with result in R).
   * opts: { min (default 10), groupMin (default 3), checklistIds: [...], hourOf: fn(ms) }
   * Returns { count, min, enough, items: [...] }. Every item carries its trade counts.
   */
  function insights(trades, opts) {
    var o = opts || {};
    var min = o.min || MIN_INSIGHT_TRADES, gmin = o.groupMin || 3;
    var hourOf = o.hourOf || localHour;
    var closed = closedTrades(trades);
    var out = { count: closed.length, min: min, enough: closed.length >= min, items: [] };
    if (!out.enough) return out;
    var items = out.items;

    RULE_BREAK_IDS.forEach(function (id) {
      var w = [], wo = [];
      closed.forEach(function (t) { ((t.ruleBreaks || []).indexOf(id) >= 0 ? w : wo).push(rOf(t)); });
      if (w.length >= gmin && wo.length >= gmin) {
        items.push({ type: "ruleBreak", id: id, withN: w.length, withAvg: avg(w), withoutN: wo.length, withoutAvg: avg(wo) });
      }
    });

    var losses = closed.filter(function (t) { return rOf(t) < 0 && timeOf(t) !== null; });
    if (losses.length >= 5) {
      var byHour = [];
      for (var h = 0; h < 24; h++) byHour.push(0);
      losses.forEach(function (t) { byHour[hourOf(timeOf(t))] += 1; });
      var best = -1, bestN = 0;
      for (var s = 0; s < 24; s++) {
        var n2 = byHour[s] + byHour[(s + 1) % 24];
        if (n2 > bestN) { bestN = n2; best = s; }
      }
      var pct = Math.round(bestN / losses.length * 100);
      if (bestN >= 3 && pct >= 40) items.push({ type: "lossHours", from: best, to: (best + 2) % 24, n: bestN, losses: losses.length, pct: pct });
    }

    var ids = o.checklistIds || [];
    if (ids.length) {
      var full = [], part = [];
      closed.forEach(function (t) {
        var c = t.checklist || {};
        var all = ids.every(function (id) { return !!c[id]; });
        (all ? full : part).push(rOf(t));
      });
      if (full.length >= gmin && part.length >= gmin) items.push({ type: "checklist", fullN: full.length, fullAvg: avg(full), partN: part.length, partAvg: avg(part) });
    }

    var feel = Object.create(null);
    closed.forEach(function (t) { var f = t.feeling || "calm"; (feel[f] = feel[f] || []).push(rOf(t)); });
    var worstF = null;
    Object.keys(feel).sort().forEach(function (f) {
      if (feel[f].length < gmin || closed.length - feel[f].length < gmin) return;
      var a = avg(feel[f]);
      if (worstF === null || a < worstF.avg) worstF = { id: f, n: feel[f].length, avg: a };
    });
    if (worstF) {
      var rest = closed.filter(function (t) { return (t.feeling || "calm") !== worstF.id; }).map(rOf);
      if (avg(rest) > worstF.avg) items.push({ type: "feeling", id: worstF.id, n: worstF.n, avg: worstF.avg, otherN: rest.length, otherAvg: avg(rest) });
    }

    var setups = Object.create(null);
    closed.forEach(function (t) { var k = t.setup || "other"; (setups[k] = setups[k] || []).push(rOf(t)); });
    var rows = Object.keys(setups).sort().filter(function (k) { return setups[k].length >= gmin; })
      .map(function (k) { return { id: k, n: setups[k].length, avg: avg(setups[k]) }; });
    if (rows.length >= 2) {
      rows.sort(function (a, b) { return b.avg - a.avg || (a.id < b.id ? -1 : 1); });
      var top = rows[0], low = rows[rows.length - 1];
      if (top.avg !== low.avg) items.push({ type: "setup", best: top, worst: low });
    }

    var ordered = closed.filter(function (t) { return timeOf(t) !== null; }).sort(function (a, b) { return timeOf(a) - timeOf(b); });
    var after = [], other = [];
    ordered.forEach(function (t, i) {
      var prev = i > 0 ? ordered[i - 1] : null;
      if (prev && rOf(prev) < 0 && dayKey(timeOf(prev)) === dayKey(timeOf(t))) after.push(rOf(t)); else other.push(rOf(t));
    });
    if (after.length >= gmin && other.length >= gmin) items.push({ type: "afterLoss", n: after.length, avg: avg(after), otherN: other.length, otherAvg: avg(other) });

    return out;
  }

  /* ───────────── weekly review ───────────── */
  /** Monday 00:00 (local time) of the week that contains nowMs. */
  function weekStart(nowMs) {
    var d = new Date(nowMs);
    d.setHours(0, 0, 0, 0);
    var wd = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - wd);
    return d.getTime();
  }
  function addDays(ms, n) { var d = new Date(ms); d.setDate(d.getDate() + n); return d.getTime(); }
  /** ISO-like week key (local Monday date) used to store the review note. */
  function weekKey(startMs) { return dayKey(startMs); }

  /**
   * Weekly review for the week starting at startMs (local Monday).
   * Daily limit = at most 2 losses and not below −2 R on one day.
   */
  function weekly(trades, startMs) {
    var endMs = addDays(startMs, 7);
    var list = (trades || []).filter(function (t) { var ms = timeOf(t); return ms !== null && ms >= startMs && ms < endMs; })
      .sort(function (a, b) { return timeOf(a) - timeOf(b); });
    var closed = closedTrades(list);
    var sumR = 0, breaks = 0, breakCounts = Object.create(null), best = null, worst = null, days = Object.create(null);
    closed.forEach(function (t) {
      var r = rOf(t);
      sumR += r;
      if (!best || r > rOf(best)) best = t;
      if (!worst || r < rOf(worst)) worst = t;
    });
    list.forEach(function (t) {
      (t.ruleBreaks || []).forEach(function (id) { breaks += 1; breakCounts[id] = (breakCounts[id] || 0) + 1; });
      var k = dayKey(timeOf(t));
      var d = days[k] = days[k] || { losses: 0, r: 0, n: 0 };
      d.n += 1;
      var r2 = rOf(t);
      if (r2 !== null) { d.r += r2; if (r2 < 0) d.losses += 1; }
    });
    var dayKeys = Object.keys(days).sort();
    var kept = dayKeys.filter(function (k) { return days[k].losses <= 2 && days[k].r >= -2 - 1e-9; }).length;
    return {
      from: startMs, to: addDays(startMs, 6), key: weekKey(startMs),
      trades: list.length, closed: closed.length, sumR: round2(sumR),
      breaks: breaks, breakCounts: breakCounts,
      best: closed.length ? best : null, worst: closed.length ? worst : null,
      days: dayKeys.length, daysKept: kept
    };
  }
  /** Show the in-page notice Mon–Wed for last week, once per week, if the journal has trades. */
  function reviewNoticeDue(trades, nowMs, seenKey) {
    var d = new Date(nowMs).getDay();
    if (!(d === 1 || d === 2 || d === 3)) return false;
    if (!(trades || []).length) return false;
    var last = weekStart(addDays(weekStart(nowMs), -7));
    return seenKey !== weekKey(last);
  }

  /* ───────────── backup / restore ───────────── */
  var BACKUP_KIND = "lotwise-backup";
  var EXCLUDE = ["lw_binance_blocked", "lw_install_dismiss_until", "lw_backup_snooze"];
  var ACC_KEYS = ["lw_acc_live", "lw_acc_replay", "lw_acc_cfd_live", "lw_acc_cfd_replay"];
  function isDataKey(k) {
    if (typeof k !== "string" || !/^(lw_|tc_)/.test(k)) return false;
    if (/^lw_sample/.test(k) || /^lw_ex_blocked_/.test(k)) return false;
    return EXCLUDE.indexOf(k) < 0;
  }
  function storageKeys(storage) {
    var out = [];
    if (!storage) return out;
    if (typeof storage.length === "number" && typeof storage.key === "function") {
      for (var i = 0; i < storage.length; i++) { var k = storage.key(i); if (k != null) out.push(k); }
    } else if (typeof storage.keys === "function") out = storage.keys();
    return out.sort();
  }
  function category(k) {
    if (k === "lw_journal" || k === "lw_journal_equity") return "journal";
    if (/^lw_acc_/.test(k)) return "practice";
    if (k === "lw_learn_plan") return "plan";
    if (/^lw_learn_/.test(k) || k === "lw_knowledge") return "learn";
    if (/^lw_draw(ings)?_/.test(k) || /^lw_chart_/.test(k)) return "drawings";
    if (/^lw_teacher_/.test(k) || /^lw_task_/.test(k)) return "teacher";
    if (/^lw_pro_/.test(k)) return "pro";
    return "settings";
  }
  function collect(storage, nowMs, appVersion) {
    var keys = {};
    storageKeys(storage).forEach(function (k) {
      if (!isDataKey(k)) return;
      var v = storage.getItem(k);
      if (typeof v === "string") keys[k] = v;
    });
    return { lotwise: BACKUP_KIND, format: 1, app: appVersion || "", exported: new Date(nowMs || Date.now()).toISOString(), keys: keys };
  }
  /** Removes every Lotwise key (lw_ / tc_) from this browser. Returns how many were removed. */
  function wipeAll(storage) {
    var n = 0;
    storageKeys(storage).forEach(function (k) {
      if (!/^(lw_|tc_)/.test(k)) return;
      try { storage.removeItem(k); n += 1; } catch (e) {}
    });
    return n;
  }
  function summarize(keys) {
    var c = { journal: 0, practice: 0, learn: 0, plan: 0, drawings: 0, teacher: 0, pro: 0, settings: 0 };
    Object.keys(keys || {}).forEach(function (k) { if (isDataKey(k)) c[category(k)] += 1; });
    return c;
  }
  function parseJSON(s) { try { return JSON.parse(s); } catch (e) { return null; } }
  function isAccount(a) { return !!a && typeof a === "object" && Array.isArray(a.trades) && Array.isArray(a.orders); }
  function detectKind(obj) {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return null;
    if (obj.lotwise === BACKUP_KIND && obj.keys && typeof obj.keys === "object") return "backup";
    if (obj.lotwise === "journal" && obj.data && Array.isArray(obj.data.trades)) return "journal";
    if (obj.lotwise === "accounts" && isAccount(obj.live) && isAccount(obj.replay)) return "accounts";
    if (obj.lotwise === "learn-plan" && typeof obj.plan === "string") return "plan";
    if (obj.completed && typeof obj.completed === "object" && !obj.lotwise) return "learn";
    return null;
  }
  /**
   * Restore a file into storage. Supports the v2.1 backup and the older journal,
   * learn-progress, learn-plan and practice-account exports.
   * A full backup replaces all Lotwise data keys (sample data is never touched).
   */
  function restore(obj, storage) {
    var kind = detectKind(obj);
    if (!kind || !storage) return { ok: false, kind: null, written: 0 };
    var written = 0;
    function put(k, v) { storage.setItem(k, v); written += 1; }
    if (kind === "backup") {
      var incoming = {};
      Object.keys(obj.keys).forEach(function (k) { if (isDataKey(k) && typeof obj.keys[k] === "string") incoming[k] = obj.keys[k]; });
      if (!Object.keys(incoming).length) return { ok: false, kind: kind, written: 0 };
      storageKeys(storage).forEach(function (k) { if (isDataKey(k) && !(k in incoming)) storage.removeItem(k); });
      Object.keys(incoming).sort().forEach(function (k) { put(k, incoming[k]); });
    } else if (kind === "journal") {
      var d = obj.data;
      var learnOnly = d.note === "learn-progress-export" && !d.trades.length;
      if (!learnOnly) {
        var store = Object.assign({}, d);
        if (!store.version) store.version = 1;
        if (!Array.isArray(store.checklist)) delete store.checklist;
        put("lw_journal", JSON.stringify(store));
      }
      if (obj.learn && typeof obj.learn === "object") put("lw_learn_progress", JSON.stringify(obj.learn));
    } else if (kind === "accounts") {
      put("lw_acc_live", JSON.stringify(obj.live));
      put("lw_acc_replay", JSON.stringify(obj.replay));
      if (obj.cfd && isAccount(obj.cfd.live) && isAccount(obj.cfd.replay)) {
        put("lw_acc_cfd_live", JSON.stringify(obj.cfd.live));
        put("lw_acc_cfd_replay", JSON.stringify(obj.cfd.replay));
      }
    } else if (kind === "plan") {
      put("lw_learn_plan", obj.plan);
    } else if (kind === "learn") {
      // cv 2 = course numbering with Supply & Demand as stage 5; older files are moved when the Learn page reads them
      var lp = { completed: obj.completed, stageTests: obj.stageTests || {} };
      if (obj.cv === 2) lp.cv = 2;
      put("lw_learn_progress", JSON.stringify(lp));
    }
    return { ok: written > 0, kind: kind, written: written };
  }
  function lastBackupAt(storage) {
    var a = num(storage && storage.getItem("lw_backup_at"));
    var j = parseJSON(storage && storage.getItem("lw_journal"));
    var b = j && num(j.lastBackupAt);
    if (a === null) return b;
    if (b === null) return a;
    return Math.max(a, b);
  }
  function hasUserData(storage) {
    if (!storage) return false;
    var j = parseJSON(storage.getItem("lw_journal"));
    if (j && Array.isArray(j.trades) && j.trades.length) return true;
    var acc = ACC_KEYS.some(function (k) { var a = parseJSON(storage.getItem(k)); return a && Array.isArray(a.trades) && a.trades.length > 0; });
    if (acc) return true;
    var l = parseJSON(storage.getItem("lw_learn_progress"));
    if (l && l.completed && Object.keys(l.completed).length) return true;
    var plan = storage.getItem("lw_learn_plan");
    if (plan && String(plan).trim()) return true;
    var p = parseJSON(storage.getItem("lw_pro_journal"));
    return !!(p && Array.isArray(p.trades) && p.trades.length);
  }
  /** Backup reminder (v3.7.0): data exists and the last backup (or first use) is more than 7 days ago.
      The learner can switch it off on "My data" (lw_backup_remind = "off"). */
  var REMIND_DAYS = 7;
  function backupReminderOff(storage) { return !!storage && storage.getItem("lw_backup_remind") === "off"; }
  function backupReminderDue(storage, nowMs) {
    if (!hasUserData(storage)) return false;
    if (backupReminderOff(storage)) return false;
    var snooze = num(storage.getItem("lw_backup_snooze"));
    if (snooze !== null && snooze > nowMs) return false;
    var base = lastBackupAt(storage);
    if (base === null) base = num(storage.getItem("lw_first_seen"));
    if (base === null) return false;
    return nowMs - base > REMIND_DAYS * DAY;
  }
  function daysSince(ms, nowMs) { return ms === null ? null : Math.floor((nowMs - ms) / DAY); }

  /* ───────────── search ───────────── */
  function fold(s) {
    var x = String(s == null ? "" : s).toLowerCase();
    if (x.normalize) x = x.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return x.replace(/ı/g, "i").replace(/ß/g, "ss").replace(/ё/g, "е")
      .replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي")
      .replace(/[\s.,;:!?¿¡()[\]{}"'«»“”„‘’\/\\|<>+=*&^#@~`_–—·…-]+/g, " ").trim();
  }
  var GROUP_ORDER = { page: 0, feature: 1, chapter: 2, lexicon: 3 };
  /** entries: [{ group, title, text, kw, url }] → index */
  function buildIndex(entries) {
    return (entries || []).filter(function (e) { return e && e.title && e.url; }).map(function (e) {
      return { group: e.group, title: e.title, text: e.text || "", url: e.url,
        ft: fold(e.title), fk: fold(e.kw || ""), fx: fold(e.text || "") };
    });
  }
  function search(index, q, limit) {
    var fq = fold(q);
    if (!fq) return [];
    var toks = fq.split(" ").filter(Boolean);
    var hits = [];
    (index || []).forEach(function (e) {
      var hay = e.ft + " " + e.fk + " " + e.fx;
      var score = 0;
      for (var i = 0; i < toks.length; i++) {
        var tk = toks[i];
        if (hay.indexOf(tk) < 0) return;
        if ((" " + e.ft).indexOf(" " + tk) >= 0) score += 5;
        else if (e.ft.indexOf(tk) >= 0) score += 3;
        if ((" " + e.fk).indexOf(" " + tk) >= 0) score += 3;
        if (e.fx.indexOf(tk) >= 0) score += 1;
      }
      if (e.ft === fq) score += 20;
      else if (e.ft.indexOf(fq) === 0) score += 8;
      hits.push({ e: e, s: score });
    });
    hits.sort(function (a, b) {
      return b.s - a.s || GROUP_ORDER[a.e.group] - GROUP_ORDER[b.e.group] || (a.e.title < b.e.title ? -1 : a.e.title > b.e.title ? 1 : 0);
    });
    return hits.slice(0, limit || 12).map(function (h) { return { group: h.e.group, title: h.e.title, text: h.e.text, url: h.e.url, score: h.s }; });
  }

  /* ───────────── first-steps checklist ───────────── */
  var STEPS = ["calc", "practice", "journal", "stats", "learn", "plan", "backup"];
  var CHECK_KEY = "lw_checklist";
  function checklistRaw(storage) {
    var j = parseJSON(storage && storage.getItem(CHECK_KEY));
    return j && typeof j === "object" ? { done: j.done && typeof j.done === "object" ? j.done : {}, hidden: !!j.hidden } : { done: {}, hidden: false };
  }
  function derivedSteps(storage) {
    var d = {};
    ACC_KEYS.forEach(function (k) {
      var a = parseJSON(storage.getItem(k));
      if (a && Array.isArray(a.trades) && a.trades.some(function (t) { return t && t.sl != null && t.sl !== ""; })) d.practice = true;
    });
    var j = parseJSON(storage.getItem("lw_journal"));
    if (j && Array.isArray(j.trades) && j.trades.some(function (t) {
      var c = t && t.checklist;
      return t && String(t.note || "").trim() && c && Object.keys(c).some(function (k) { return !!c[k]; });
    })) d.journal = true;
    var l = parseJSON(storage.getItem("lw_learn_progress"));
    if (l && l.stageTests && Object.keys(l.stageTests).some(function (k) { return l.stageTests[k] && l.stageTests[k].passed; })) d.learn = true;
    var plan = storage.getItem("lw_learn_plan");
    if (plan && String(plan).trim()) d.plan = true;
    if (lastBackupAt(storage) !== null) d.backup = true;
    return d;
  }
  function checklist(storage) {
    var raw = checklistRaw(storage), der = derivedSteps(storage);
    var steps = STEPS.map(function (id) { return { id: id, done: !!(raw.done[id] || der[id]) }; });
    var n = steps.filter(function (s) { return s.done; }).length;
    return { steps: steps, done: n, total: STEPS.length, hidden: raw.hidden };
  }
  function tick(storage, id) {
    if (STEPS.indexOf(id) < 0 || !storage) return false;
    var raw = checklistRaw(storage);
    if (raw.done[id]) return false;
    raw.done[id] = true;
    try { storage.setItem(CHECK_KEY, JSON.stringify(raw)); } catch (e) {}
    return true;
  }
  function setHidden(storage, hidden) {
    var raw = checklistRaw(storage);
    raw.hidden = !!hidden;
    try { storage.setItem(CHECK_KEY, JSON.stringify(raw)); } catch (e) {}
  }

  /* ───────────── sample data (separate keys, never mixed with real data) ───────────── */
  var SAMPLE = { journal: "lw_sample_journal", practice: "lw_sample_practice", pro: "lw_sample_pro_journal", teacher: "lw_sample_teacher" };
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  /** 24 deterministic example journal trades over the last 3 weeks before nowMs. */
  function sampleJournal(nowMs) {
    var rand = rng(2101);
    var setups = ["sweep_choch", "bos", "fvg", "breakout"];
    var feelings = ["calm", "calm", "impatient", "fomo", "calm", "unsure"];
    var markets = ["BTC", "ETH", "SOL", "XAU"];
    var base = weekStart(nowMs) - 14 * DAY;
    var trades = [];
    for (var i = 0; i < 24; i++) {
      var day = Math.floor(i * 20 / 24);
      var hour = [9, 10, 14, 15, 15, 16, 20][i % 7];
      var opened = base + day * DAY + hour * 3600000 + Math.floor(rand() * 50) * 60000;
      var moved = i % 5 === 2 || i % 7 === 4;
      var early = i % 6 === 1;
      var full = i % 3 !== 0;
      var r = moved ? -(0.6 + rand() * 0.8) : (rand() < 0.72 ? 0.8 + rand() * 1.6 : -(0.5 + rand() * 0.5));
      if (hour >= 14 && hour < 16 && r > 0 && i % 3 === 0) r = -0.7;
      r = round2(r);
      var side = i % 3 === 1 ? "SHORT" : "LONG";
      var mk = markets[i % markets.length];
      var px = { BTC: 60000, ETH: 3000, SOL: 150, XAU: 2650 }[mk];
      var dist = px * 0.01;
      var entry = px + Math.round((rand() - 0.5) * px * 0.04);
      var stop = side === "LONG" ? entry - dist : entry + dist;
      var exit = side === "LONG" ? entry + r * dist : entry - r * dist;
      var qty = round2(10 / dist * 100) / 100;
      var chk = { trend: full, confirm: full || i % 2 === 0, rr: true, slLiq: full, liqBehind: true, news: full, btc: full };
      var breaks = [];
      if (moved) breaks.push("movedSl");
      if (early) breaks.push("early");
      trades.push({
        id: i + 1, sample: true, openedAt: new Date(opened).toISOString(), exchange: ["Binance", "OKX", "Bybit"][i % 3], market: mk, side: side,
        entry: String(entry), stop: String(stop), tp: String(side === "LONG" ? entry + 2 * dist : entry - 2 * dist), exit: String(round2(exit)),
        qty: String(qty), lev: "5", feeIn: null, feeOut: null, equity: "1000", setup: setups[i % setups.length],
        feeling: feelings[i % feelings.length], checklist: chk, ruleBreaks: breaks,
        note: "", screenshot: "", closedAt: new Date(opened + 3 * 3600000).toISOString(),
        riskUsdt: "10", riskPercent: "1", plannedRR: "2", plannedNetRR: "2",
        resultUsdt: String(round2(r * 10)), resultR: String(r), liq: null, liqBeforeSl: false, source: i % 4 === 3 ? "practice" : "real"
      });
    }
    var checklistDef = ["trend", "confirm", "rr", "slLiq", "liqBehind", "news", "btc"].map(function (id) {
      return { id: id, key: "chk" + id.charAt(0).toUpperCase() + id.slice(1) };
    });
    return { version: 1, sample: true, trades: trades, checklist: checklistDef, customSetups: [], lastBackupAt: null, seq: trades.length };
  }
  function samplePractice(nowMs) {
    var rand = rng(77);
    var out = [];
    for (var i = 0; i < 8; i++) {
      var open = nowMs - (8 - i) * DAY;
      var side = i % 2 ? "SHORT" : "LONG";
      var entry = 60000 + Math.round((rand() - 0.5) * 3000);
      var r = round2(rand() < 0.5 ? -(0.4 + rand() * 0.6) : 0.6 + rand() * 1.6);
      var dist = 600, exit = side === "LONG" ? entry + r * dist : entry - r * dist;
      out.push({ id: i + 1, sample: true, symbol: "BTC", exchange: "okx", mode: "replay", side: side, qty: "0.016", lev: "5",
        entry: String(entry), exit: String(exit), openTime: open, closeTime: open + 2 * 3600000, reason: r < 0 ? "SL" : "TP",
        gross: String(round2(r * 10)), fees: "0", funding: "0", net: String(round2(r * 10)), r: String(r),
        sl: String(side === "LONG" ? entry - dist : entry + dist), tp: null, uncertain: false, note: "" });
    }
    return out;
  }
  function samplePro(nowMs) {
    var rand = rng(31);
    var trades = [];
    var mk = ["BTC", "ETH", "SOL"];
    for (var i = 0; i < 20; i++) {
      var close = nowMs - (20 - i) * DAY + (8 + (i % 9)) * 3600000;
      var side = i % 3 ? "LONG" : "SHORT";
      var pnl = round2(rand() < 0.5 ? -(4 + rand() * 6) : 5 + rand() * 15);
      var m = mk[i % 3], px = { BTC: 60000, ETH: 3000, SOL: 150 }[m], qty = { BTC: "0.01", ETH: "0.2", SOL: "4" }[m];
      var exit = px + Math.round((rand() - 0.5) * px * 0.03);
      var per = pnl / Number(qty), entry = side === "LONG" ? exit - per : exit + per;
      var t = { exchange: ["Binance", "Bybit", "OKX"][i % 3], market: m, side: side, openTime: close - 3 * 3600000, closeTime: close,
        entry: String(round2(entry)), exit: String(exit), qty: qty, pnl: String(pnl), fee: "0.3", sample: true };
      t.id = [t.exchange, m, side, close, Number(qty), exit, pnl].join("|");
      trades.push(t);
    }
    return { v: 1, trades: trades, riskUnit: "10", start: "1000" };
  }
  function loadSample(storage, nowMs) {
    var now = nowMs || Date.now();
    storage.setItem(SAMPLE.journal, JSON.stringify(sampleJournal(now)));
    storage.setItem(SAMPLE.practice, JSON.stringify(samplePractice(now)));
    storage.setItem(SAMPLE.pro, JSON.stringify(samplePro(now)));
    storage.setItem(SAMPLE.teacher, "1");
  }
  function hasSample(storage) {
    return storageKeys(storage).some(function (k) { return /^lw_sample/.test(k); });
  }
  /** One click: removes every sample key and nothing else. */
  function removeSample(storage) {
    var n = 0;
    storageKeys(storage).forEach(function (k) { if (/^lw_sample/.test(k)) { storage.removeItem(k); n += 1; } });
    return n;
  }
  function sampleJournalStore(storage) {
    var j = parseJSON(storage && storage.getItem(SAMPLE.journal));
    return j && Array.isArray(j.trades) ? j : null;
  }

  /* ───────────── connections ───────────── */
  var EX_IDS = { binance: "binance", okx: "okx", bybit: "bybit", bitget: "bitget", gate: "gate", mexc: "mexc", bingx: "bingx", hyperliquid: "hyperliquid" };
  function exchangeId(name) {
    var k = String(name || "").toLowerCase().replace(/[^a-z]/g, "");
    if (k === "gateio") k = "gate";
    return EX_IDS[k] || null;
  }
  function qs(params) {
    return Object.keys(params).filter(function (k) { return params[k] !== null && params[k] !== undefined && params[k] !== ""; })
      .map(function (k) { return encodeURIComponent(k) + "=" + encodeURIComponent(String(params[k])); }).join("&");
  }
  function parseQs(search) {
    var out = {};
    String(search || "").replace(/^\?/, "").split("&").forEach(function (p) {
      if (!p) return;
      var i = p.indexOf("=");
      var k = decodeURIComponent((i < 0 ? p : p.slice(0, i)).replace(/\+/g, " "));
      out[k] = i < 0 ? "" : decodeURIComponent(p.slice(i + 1).replace(/\+/g, " "));
    });
    return out;
  }
  /** Journal trade → Replay deep link parameters (Replay at entry time with markers). */
  function replayParams(trade) {
    var ms = timeOf(trade);
    if (ms === null) return null;
    var mk = String(trade.market || "").toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/(USDT|USDC|USD|PERP)$/, "");
    if (!mk) return null;
    return { mode: "replay", ex: exchangeId(trade.exchange) || "", sym: mk, tf: "15m", at: String(ms), side: trade.side === "SHORT" ? "SHORT" : "LONG",
      mkE: trade.entry || "", mkS: trade.stop || "", mkT: trade.tp || "", mkX: trade.exit || "" };
  }
  /** Learn chapter that matches a journal setup id / rule-break id. */
  var SETUP_CHAPTER = { sweep_choch: "4.4", bos: "4.2", fvg: "4.6", breakout: "2.4", other: "4.9" };
  var BREAK_CHAPTER = { early: "4.9", chase: "7.6", movedSl: "7.1", highLev: "1.6", bigRisk: "7.7", revenge: "7.6", ignorePlan: "7.3", overtrade: "7.2" };
  function chapterHref(id) { var p = String(id).split("."); return "learn/" + p[0] + "/#ch-" + p[0] + "-" + p[1]; }
  /** Learn chapter → feature where it can be applied ("Apply now"). */
  var APPLY = {
    "1.1": "calc", "1.2": "calc", "1.3": "practice", "1.4": "calc", "1.5": "practice", "1.6": "calc", "1.7": "proFunding",
    "2.1": "replay", "2.2": "practice", "2.3": "replay", "2.4": "chartTools", "2.5": "chartTools", "2.6": "practice",
    "3.1": "chartTools", "3.2": "chartTools", "3.3": "practice", "3.4": "chartTools", "3.5": "atr", "3.6": "practice", "3.7": "practice",
    "4.1": "overlay", "4.2": "overlay", "4.3": "overlay", "4.4": "overlay", "4.5": "overlay", "4.6": "overlay", "4.7": "overlay", "4.7b": "overlay", "4.8": "chartTools", "4.9": "overlay",
    "5.1": "sdOverlay", "5.2": "sdOverlay", "5.3": "chartTools", "5.4": "sdOverlay", "5.5": "sdOverlay", "5.6": "overlay", "5.7": "sdOverlay",
    "6.1": "markets", "6.2": "markets", "6.3": "proCorr", "6.4": "markets",
    "7.1": "calc", "7.2": "review", "7.3": "journal", "7.4": "journal", "7.5": "replay", "7.6": "journalGuide", "7.7": "calc",
    "8.1": "privacy", "8.2": "privacy", "8.3": "privacy", "8.4": "calc",
    "9.1": "practice", "9.2": "practice", "9.3": "practice", "9.4": "proOptions",
    "9.5": "practice", "9.6": "practice", "9.7": "practice", "9.8": "practice", "9.9": "proLiq", "9.10": "proOptions", "9.11": "news", "9.12": "replay",
    "10.1": "patChart", "10.2": "patChart", "10.3": "patChart", "10.4": "patCandle", "10.5": "patCandle", "10.6": "dayTools",
    "10.7": "patChart", "10.8": "patChart", "10.9": "patChart", "10.10": "patChart", "10.11": "patChart", "10.12": "patChart", "10.13": "patChart",
    "10.14": "patChart", "10.15": "patChart", "10.16": "patChart", "10.17": "patChart",
    "10.18": "patCandle", "10.19": "patCandle", "10.20": "patCandle", "10.21": "patCandle", "10.22": "patCandle", "10.23": "patCandle",
    "10.24": "patCandle", "10.25": "patCandle", "10.26": "patCandle", "10.27": "patCandle", "10.28": "patCandle"
  };
  var FEATURE_PATH = {
    calc: "calculator/", practice: "trade/", replay: "trade/#replay", chartTools: "trade/", overlay: "trade/?mode=replay&learn=1",
    sdOverlay: "trade/?from=learn&ex=okx&sym=BTC&tf=1h&ov=d&mode=replay", atr: "calculator/#pro",
    markets: "markets/", proFunding: "pro/#funding", proCorr: "pro/#corr", proOptions: "pro/#options", proLiq: "pro/#liq",
    patChart: "trade/?from=learn&ex=binance&sym=BTC&tf=4h&ov=none&pat=chart&mode=replay",
    patCandle: "trade/?from=learn&ex=binance&sym=BTC&tf=1h&ov=none&pat=candle&mode=replay",
    dayTools: "trade/?from=learn&ex=binance&sym=BTC&tf=15m&ov=none&pat=day&mode=replay", review: "journal/#review", journal: "journal/",
    journalGuide: "journal/#guide", privacy: "datenschutz/", stats: "journal/#stats", teacher: "teacher/", news: "news/", pro: "pro/", learn: "learn/",
    proCalc: "calculator/#pro", proJournal: "journal/#pro", myData: "#my-data"
  };

  return {
    MIN_INSIGHT_TRADES: MIN_INSIGHT_TRADES, RULE_BREAK_IDS: RULE_BREAK_IDS, STEPS: STEPS, SAMPLE: SAMPLE,
    insights: insights, closedTrades: closedTrades, filterSource: filterSource, sourceOf: sourceOf,
    weekStart: weekStart, weekly: weekly, weekKey: weekKey, addDays: addDays, reviewNoticeDue: reviewNoticeDue,
    isDataKey: isDataKey, category: category, collect: collect, wipeAll: wipeAll, summarize: summarize, restore: restore, detectKind: detectKind,
    lastBackupAt: lastBackupAt, hasUserData: hasUserData, backupReminderDue: backupReminderDue, backupReminderOff: backupReminderOff, REMIND_DAYS: REMIND_DAYS, daysSince: daysSince,
    fold: fold, buildIndex: buildIndex, search: search,
    checklist: checklist, tick: tick, setHidden: setHidden,
    sampleJournal: sampleJournal, samplePractice: samplePractice, samplePro: samplePro,
    loadSample: loadSample, hasSample: hasSample, removeSample: removeSample, sampleJournalStore: sampleJournalStore,
    exchangeId: exchangeId, qs: qs, parseQs: parseQs, replayParams: replayParams,
    SETUP_CHAPTER: SETUP_CHAPTER, BREAK_CHAPTER: BREAK_CHAPTER, chapterHref: chapterHref, APPLY: APPLY, FEATURE_PATH: FEATURE_PATH,
    round2: round2
  };
})();
if (typeof module !== "undefined" && module.exports) module.exports = LotwiseGuideCore;
