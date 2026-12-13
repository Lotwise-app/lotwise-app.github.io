/* v2.1 guide core: insights math, weekly review, backup roundtrip (incl. old export formats),
   search index, first-steps checklist, sample data separation, connection helpers. */
"use strict";
const path = require("path");
const root = path.resolve(process.argv[2] || ".");
const C = require(path.join(root, "lotwise-guide-core.js"));

let pass = 0, failN = 0;
function ok(cond, msg) { if (cond) pass += 1; else { failN += 1; console.log("FAIL:", msg); } }
function eq(a, b, msg) { ok(JSON.stringify(a) === JSON.stringify(b), msg + " (got " + JSON.stringify(a) + ", want " + JSON.stringify(b) + ")"); }

function mem(init) {
  const m = new Map(Object.entries(init || {}));
  return {
    get length() { return m.size; },
    key(i) { return Array.from(m.keys())[i] === undefined ? null : Array.from(m.keys())[i]; },
    getItem(k) { return m.has(k) ? m.get(k) : null; },
    setItem(k, v) { m.set(k, String(v)); },
    removeItem(k) { m.delete(k); },
    dump() { return Object.fromEntries(m); }
  };
}
function at(day, hour) { return new Date(2026, 10, day, hour, 0, 0).toISOString(); }

/* ── insights only from 10 closed trades ── */
{
  const nine = [];
  for (let i = 0; i < 9; i++) nine.push({ resultR: "1", openedAt: at(2 + i, 10), ruleBreaks: [] });
  const r9 = C.insights(nine);
  ok(r9.enough === false && r9.items.length === 0 && r9.count === 9 && r9.min === 10, "no insights below 10 trades");
  const open = nine.concat([{ resultR: null, openedAt: at(20, 10) }]);
  eq(C.insights(open).enough, false, "open trades (no result) do not count");
}

/* ── rule-break averages and counts ── */
{
  const trades = [];
  [-1, -1, -0.5, -0.7].forEach((r, i) => trades.push({ resultR: String(r), ruleBreaks: ["movedSl"], openedAt: at(2 + i, 9), setup: "bos", feeling: "calm" }));
  [0.5, 0.5, 0.2, 0.2, 0.3, 0.3, 0.1, 0.3].forEach((r, i) => trades.push({ resultR: String(r), ruleBreaks: [], openedAt: at(10 + i, 9), setup: "bos", feeling: "calm" }));
  const res = C.insights(trades);
  ok(res.enough && res.count === 12, "12 closed trades are enough");
  const rb = res.items.filter((x) => x.type === "ruleBreak" && x.id === "movedSl")[0];
  ok(!!rb, "rule-break insight present");
  eq([rb.withN, rb.withAvg, rb.withoutN, rb.withoutAvg], [4, -0.8, 8, 0.3], "movedSl avg −0.8 R (4) vs +0.3 R (8)");
  ok(!res.items.some((x) => x.type === "ruleBreak" && x.id === "early"), "no insight for a break that never happened");
  ok(!res.items.some((x) => x.type === "setup"), "single setup → no setup comparison");
  const small = trades.slice(0, 2).concat(trades.slice(4));
  ok(!C.insights(small).items.some((x) => x.type === "ruleBreak"), "group smaller than 3 → no rule-break insight");
}

/* ── loss clustering by local hour ── */
{
  const trades = [];
  for (let i = 0; i < 4; i++) trades.push({ resultR: "-1", openedAt: at(2 + i, 14) });
  for (let i = 0; i < 2; i++) trades.push({ resultR: "-1", openedAt: at(8 + i, 15) });
  trades.push({ resultR: "-1", openedAt: at(12, 9) });
  for (let i = 0; i < 5; i++) trades.push({ resultR: "1", openedAt: at(14 + i, 10) });
  const lh = C.insights(trades).items.filter((x) => x.type === "lossHours")[0];
  ok(!!lh, "loss cluster found");
  eq([lh.from, lh.to, lh.n, lh.losses, lh.pct], [14, 16, 6, 7, 86], "losses cluster 14–16 h (6 of 7)");
  const spread = [];
  for (let h = 0; h < 6; h++) spread.push({ resultR: "-1", openedAt: at(2 + h, h * 4) });
  for (let i = 0; i < 6; i++) spread.push({ resultR: "1", openedAt: at(10 + i, 12) });
  ok(!C.insights(spread).items.some((x) => x.type === "lossHours"), "evenly spread losses → no cluster");
}

/* ── checklist, feeling, setup, after-loss ── */
{
  const ids = ["a", "b"];
  const trades = [];
  for (let i = 0; i < 6; i++) trades.push({ resultR: "1", checklist: { a: true, b: true }, feeling: "calm", setup: "bos", openedAt: at(2 + i, 9) });
  for (let i = 0; i < 4; i++) trades.push({ resultR: "-1", checklist: { a: true, b: false }, feeling: "fomo", setup: "fvg", openedAt: at(10 + i, 9) });
  const res = C.insights(trades, { checklistIds: ids });
  const ch = res.items.filter((x) => x.type === "checklist")[0];
  eq([ch.fullN, ch.fullAvg, ch.partN, ch.partAvg], [6, 1, 4, -1], "checklist full vs partial");
  const fe = res.items.filter((x) => x.type === "feeling")[0];
  eq([fe.id, fe.n, fe.avg, fe.otherN, fe.otherAvg], ["fomo", 4, -1, 6, 1], "feeling fomo vs others");
  const se = res.items.filter((x) => x.type === "setup")[0];
  eq([se.best.id, se.best.avg, se.worst.id, se.worst.avg], ["bos", 1, "fvg", -1], "best/worst setup");
  const day = [];
  for (let d = 0; d < 4; d++) { day.push({ resultR: "-1", openedAt: at(2 + d, 9) }); day.push({ resultR: "-0.5", openedAt: at(2 + d, 11) }); }
  for (let i = 0; i < 4; i++) day.push({ resultR: "1", openedAt: at(20 + i, 9) });
  const al = C.insights(day).items.filter((x) => x.type === "afterLoss")[0];
  eq([al.n, al.avg, al.otherN, al.otherAvg], [4, -0.5, 8, 0], "same-day trades after a loss");
}

/* ── insights never contain market/direction advice fields ── */
{
  const s = C.sampleJournal(Date.UTC(2026, 11, 9, 12));
  const res = C.insights(s.trades, { checklistIds: s.checklist.map((c) => c.id) });
  ok(res.enough && res.items.length >= 3, "sample data yields several insights");
  ok(res.items.every((x) => !("market" in x) && !("side" in x)), "insights carry no market/direction recommendation");
  ok(res.items.every((x) => JSON.stringify(x).match(/"(n|withN|fullN|losses)":\d+/)), "every insight carries a trade count");
}

/* ── filter real / practice ── */
{
  const tr = [{ id: 1 }, { id: 2, source: "practice" }, { id: 3, source: "real" }];
  eq(C.filterSource(tr, "practice").map((x) => x.id), [2], "practice filter");
  eq(C.filterSource(tr, "real").map((x) => x.id), [1, 3], "real filter (missing source = real)");
  eq(C.filterSource(tr, "all").length, 3, "all filter");
}

/* ── weekly review ── */
{
  const mon = new Date(2026, 10, 2, 0, 0, 0).getTime();
  eq(C.weekStart(new Date(2026, 10, 5, 15).getTime()), mon, "weekStart = local Monday");
  eq(C.weekStart(new Date(2026, 10, 8, 23).getTime()), mon, "Sunday belongs to the same week");
  const trades = [
    { resultR: "2", openedAt: at(2, 9), side: "LONG", market: "BTC", ruleBreaks: [] },
    { resultR: "-1", openedAt: at(3, 9), ruleBreaks: ["movedSl"] },
    { resultR: "-1", openedAt: at(3, 10), ruleBreaks: ["movedSl", "early"] },
    { resultR: "-1", openedAt: at(3, 11), ruleBreaks: [] },
    { resultR: "0.5", openedAt: at(6, 9), ruleBreaks: [] },
    { resultR: "3", openedAt: at(9, 9), ruleBreaks: [] }
  ];
  const w = C.weekly(trades, mon);
  eq([w.trades, w.closed, w.sumR, w.breaks, w.days, w.daysKept], [5, 5, -0.5, 3, 3, 2], "weekly counts, R sum, breaks, days kept");
  eq(w.breakCounts, { movedSl: 2, early: 1 }, "break counts");
  eq([Number(w.best.resultR), Number(w.worst.resultR)], [2, -1], "best/worst trade");
  eq(w.key, "2026-11-02", "week key");
  const empty = C.weekly([], mon);
  ok(empty.trades === 0 && empty.best === null, "empty week");
  const wed = new Date(2026, 10, 11, 10).getTime(), fri = new Date(2026, 10, 13, 10).getTime();
  ok(C.reviewNoticeDue(trades, wed, null) === true, "notice due Mon–Wed");
  ok(C.reviewNoticeDue(trades, wed, "2026-11-02") === false, "notice only once per week");
  ok(C.reviewNoticeDue(trades, fri, null) === false, "no notice on Friday");
  ok(C.reviewNoticeDue([], wed, null) === false, "no notice without trades");
}

/* ── backup roundtrip ── */
{
  const src = mem({
    lw_journal: JSON.stringify({ version: 1, trades: [{ id: 1, note: "x" }], checklist: [], seq: 1 }),
    lw_acc_live: JSON.stringify({ trades: [], orders: [] }), lw_acc_replay: JSON.stringify({ trades: [], orders: [] }),
    lw_learn_progress: JSON.stringify({ completed: { "1.1": true }, stageTests: {} }), lw_learn_plan: "My plan",
    lw_draw_okx_BTC: "[]", lw_task_abc: "{}", lw_teacher_review: "{}", lw_pro_journal: "{}", lw_experience: "pro", tc_lang: "de",
    lw_sample_journal: "{}", lw_ex_blocked_binance: "1", lw_backup_snooze: "1", other_key: "nope"
  });
  const b = C.collect(src, Date.UTC(2026, 11, 1), "2.1.0");
  eq([b.lotwise, b.format, b.app], ["lotwise-backup", 1, "2.1.0"], "backup header");
  ok(!("lw_sample_journal" in b.keys) && !("other_key" in b.keys) && !("lw_ex_blocked_binance" in b.keys) && !("lw_backup_snooze" in b.keys), "sample/foreign/transient keys excluded");
  eq(Object.keys(b.keys).length, 11, "11 data keys exported");
  eq(C.summarize(b.keys), { journal: 1, practice: 2, learn: 1, plan: 1, drawings: 1, teacher: 2, pro: 1, settings: 2 }, "summary by category");
  const dst = mem({ lw_journal: "OLD", lw_stale: "remove me", lw_sample_pro_journal: "keep", foreign: "keep" });
  const res = C.restore(JSON.parse(JSON.stringify(b)), dst);
  ok(res.ok && res.kind === "backup" && res.written === 11, "backup restored");
  Object.keys(b.keys).forEach((k) => ok(dst.getItem(k) === b.keys[k], "roundtrip " + k));
  ok(dst.getItem("lw_stale") === null, "full backup replaces old Lotwise keys");
  ok(dst.getItem("lw_sample_pro_journal") === "keep" && dst.getItem("foreign") === "keep", "sample and foreign keys untouched");
  const again = C.collect(dst, Date.UTC(2026, 11, 1), "2.1.0");
  eq(again.keys, b.keys, "collect → restore → collect is identical");
}

/* ── backward compatible imports ── */
{
  const s1 = mem();
  const j = { lotwise: "journal", version: 1, exported: "x", data: { version: 1, trades: [{ id: 5 }], seq: 5 }, learn: { completed: { "2.1": true } } };
  const r1 = C.restore(j, s1);
  ok(r1.ok && r1.kind === "journal", "old journal export");
  eq(JSON.parse(s1.getItem("lw_journal")).trades[0].id, 5, "journal trades imported");
  eq(JSON.parse(s1.getItem("lw_learn_progress")).completed, { "2.1": true }, "learn progress inside journal export");
  const s2 = mem({ lw_journal: "KEEP" });
  const r2 = C.restore({ lotwise: "journal", version: 1, data: { trades: [], note: "learn-progress-export" }, learn: { completed: { "3.1": true } } }, s2);
  ok(r2.ok && s2.getItem("lw_journal") === "KEEP", "learn-progress export does not wipe the journal");
  const s3 = mem();
  ok(C.restore({ lotwise: "learn-plan", version: "2.0.0", plan: "Plan text" }, s3).ok && s3.getItem("lw_learn_plan") === "Plan text", "plan export");
  const s4 = mem();
  const acc = { trades: [{ id: 1 }], orders: [] };
  ok(C.restore({ lotwise: "accounts", version: 1, live: acc, replay: acc }, s4).ok && JSON.parse(s4.getItem("lw_acc_replay")).trades.length === 1, "practice accounts export");
  ok(s4.getItem("lw_acc_cfd_live") === null, "practice accounts export without CFD part leaves CFD keys alone");
  const s4b = mem();
  const cfdAcc = { trades: [{ id: 2, lots: "0.1" }], orders: [] };
  ok(C.restore({ lotwise: "accounts", version: 1, live: acc, replay: acc, cfd: { live: cfdAcc, replay: cfdAcc } }, s4b).ok
    && JSON.parse(s4b.getItem("lw_acc_cfd_live")).trades[0].lots === "0.1" && JSON.parse(s4b.getItem("lw_acc_live")).trades[0].id === 1, "practice accounts export with CFD accounts (v3.1.0)");
  ok(C.hasUserData(mem({ lw_acc_cfd_replay: JSON.stringify(cfdAcc) })), "CFD practice trades count as user data");
  const s5 = mem();
  ok(C.restore({ completed: { "1.1": true }, stageTests: { 1: { passed: true } } }, s5).ok, "bare learn progress object");
  eq(C.detectKind({ foo: 1 }), null, "unknown file rejected");
  ok(!C.restore({ lotwise: "lotwise-backup", keys: { foreign: "x" } }, mem()).ok, "backup without Lotwise keys rejected");
}

/* ── backup reminder after more than 7 days (v3.7.0 order: "nach >7 Tagen", can be switched off) ── */
{
  const DAY = 86400000, t0 = Date.UTC(2026, 10, 1);
  const s = mem({ lw_first_seen: String(t0) });
  ok(!C.backupReminderDue(s, t0 + 20 * DAY), "no reminder without user data");
  s.setItem("lw_learn_plan", "x");
  ok(!C.backupReminderDue(s, t0 + 7 * DAY), "no reminder at exactly 7 days");
  ok(C.backupReminderDue(s, t0 + 7 * DAY + 1), "reminder after more than 7 days since first use");
  s.setItem("lw_backup_at", String(t0 + 10 * DAY));
  ok(!C.backupReminderDue(s, t0 + 17 * DAY) && C.backupReminderDue(s, t0 + 18 * DAY), "reminder more than 7 days after the last backup");
  s.setItem("lw_backup_remind", "off");
  ok(!C.backupReminderDue(s, t0 + 40 * DAY), "switched off: no reminder");
  s.removeItem("lw_backup_remind");
  s.setItem("lw_backup_snooze", String(t0 + 30 * DAY));
  ok(!C.backupReminderDue(s, t0 + 25 * DAY), "snooze respected");
  eq(C.daysSince(t0, t0 + 15 * DAY + 5), 15, "days since");
}

/* ── search index ── */
{
  const idx = C.buildIndex([
    { group: "page", title: "Journal", text: "Real trades and statistics", kw: "Journal", url: "/journal/" },
    { group: "feature", title: "Wochenrückblick", text: "", kw: "Weekly review", url: "/journal/#review" },
    { group: "chapter", title: "4.6 FVG – Fair Value Gap", text: "Three-candle gap", kw: "FVG – Fair Value Gap", url: "/learn/4/#ch-4-6" },
    { group: "lexicon", title: "Funding", text: "Periodic payment between longs and shorts", kw: "", url: "/learn/#lex-funding" },
    { group: "feature", title: "Funding-Vergleich", text: "", kw: "Funding comparison", url: "/pro/#funding" },
    { group: "page", title: "Ölçek", text: "", kw: "", url: "/x/" },
    { title: "no url" }
  ]);
  eq(idx.length, 6, "entries without url dropped");
  eq(C.search(idx, "wochenruckblick")[0].url, "/journal/#review", "diacritics folded");
  eq(C.search(idx, "weekly")[0].url, "/journal/#review", "English keywords match in every language");
  eq(C.search(idx, "fair value")[0].url, "/learn/4/#ch-4-6", "multi-word query (all tokens)");
  eq(C.search(idx, "fair zebra").length, 0, "every token must match");
  const fu = C.search(idx, "funding");
  eq(fu.length, 2, "two funding hits");
  eq(fu[0].group, "lexicon", "exact title match ranks first");
  eq(C.search(idx, "olcek")[0].url, "/x/", "Turkish letters folded");
  eq(C.search(idx, "  ").length, 0, "blank query → no results");
  eq(C.fold("İstanbul ÉTÉ Größe"), "istanbul ete grosse", "fold");
}

/* ── generated search data covers all chapters and lexicon ── */
{
  const D = require(path.join(root, "search-data.js"));
  ok(D.chapters.length >= 40 && D.lexicon.length >= 30, "search data has chapters and lexicon");
  ok(D.chapters.every((c) => ["en", "de", "tr", "ar", "es", "ru", "pt"].every((l) => c.t[l])), "chapter titles in 7 languages");
  ok(D.chapters.some((c) => c.id === "6.3") && D.lexicon.every((x) => /^[a-z0-9-]+$/.test(x.slug)), "chapter ids and lexicon slugs");
}

/* ── first-steps checklist ── */
{
  const s = mem();
  let cl = C.checklist(s);
  eq([cl.done, cl.total, cl.hidden], [0, 7, false], "empty checklist");
  ok(C.tick(s, "calc") === true && C.tick(s, "calc") === false && C.tick(s, "nope") === false, "tick once, unknown ignored");
  s.setItem("lw_acc_replay", JSON.stringify({ trades: [{ id: 1, sl: null }], orders: [] }));
  ok(!C.checklist(s).steps.filter((x) => x.id === "practice")[0].done, "practice trade without stop does not count");
  s.setItem("lw_acc_live", JSON.stringify({ trades: [{ id: 1, sl: "100" }], orders: [] }));
  s.setItem("lw_journal", JSON.stringify({ version: 1, trades: [{ note: "learned", checklist: { trend: true } }] }));
  s.setItem("lw_learn_progress", JSON.stringify({ completed: {}, stageTests: { 2: { passed: true } } }));
  s.setItem("lw_learn_plan", "plan");
  s.setItem("lw_backup_at", "1");
  C.tick(s, "stats");
  cl = C.checklist(s);
  eq(cl.steps.map((x) => x.done), [true, true, true, true, true, true, true], "all steps auto-ticked from data");
  C.setHidden(s, true);
  ok(C.checklist(s).hidden === true, "checklist dismissible");
  const s2 = mem({ lw_journal: JSON.stringify({ version: 1, trades: [{ note: "", checklist: { trend: true } }, { note: "x", checklist: { trend: false } }] }) });
  ok(!C.checklist(s2).steps.filter((x) => x.id === "journal")[0].done, "journal step needs note AND checklist");
}

/* ── sample data: separate keys, fully removable ── */
{
  const s = mem({ lw_journal: "REAL", lw_acc_live: "REAL" });
  ok(!C.hasSample(s), "no sample initially");
  C.loadSample(s, Date.UTC(2026, 11, 9));
  ok(C.hasSample(s), "sample loaded");
  ok(s.getItem("lw_journal") === "REAL" && s.getItem("lw_acc_live") === "REAL", "real data untouched by sample");
  const st = C.sampleJournalStore(s);
  ok(st && st.sample === true && st.trades.length === 24 && st.trades.every((t) => t.sample === true), "sample journal flagged");
  ok(Object.keys(C.collect(s, 0, "x").keys).every((k) => !/sample/.test(k)), "sample never exported in backup");
  const n = C.removeSample(s);
  ok(n === 4 && !C.hasSample(s), "one call removes every sample key");
  eq(s.dump(), { lw_journal: "REAL", lw_acc_live: "REAL" }, "only real data left");
  eq(JSON.stringify(C.sampleJournal(1e12)), JSON.stringify(C.sampleJournal(1e12)), "sample deterministic");
}

/* ── My data: delete everything Lotwise stored, nothing else ── */
{
  const s = mem({ lw_journal: "J", tc_lang: "de", lw_sample_journal: "S", lw_install_dismiss_until: "1", other_app: "keep" });
  ok(C.wipeAll(s) === 4, "wipeAll removes every lw_/tc_ key");
  eq(s.dump(), { other_app: "keep" }, "foreign keys stay untouched");
}

/* ── connections ── */
{
  const p = C.replayParams({ openedAt: "2026-11-03T10:15:00.000Z", exchange: "Binance", market: "btc/usdt", side: "SHORT", entry: "60000", stop: "60600", tp: "58800", exit: "59000" });
  eq([p.mode, p.ex, p.sym, p.tf, p.at, p.side, p.mkE, p.mkS, p.mkT, p.mkX], ["replay", "binance", "BTC", "15m", String(Date.parse("2026-11-03T10:15:00.000Z")), "SHORT", "60000", "60600", "58800", "59000"], "journal → replay params");
  eq(C.replayParams({ market: "BTC" }), null, "no time → no replay link");
  eq(C.replayParams({ openedAt: "2026-11-03T10:15:00Z", market: "–" }), null, "no market → no replay link");
  eq(C.exchangeId("Gate.io"), "gate", "exchange id");
  eq(C.exchangeId("Unknown"), null, "unknown exchange");
  eq(C.qs({ a: "1 2", b: "", c: null, d: "x&y" }), "a=1%202&d=x%26y", "query string skips empty");
  eq(C.parseQs("?a=1%202&b=&c"), { a: "1 2", b: "", c: "" }, "parse query string");
  eq(C.chapterHref("4.6"), "learn/4/#ch-4-6", "chapter href");
  ok(Object.keys(C.SETUP_CHAPTER).every((k) => /^\d\.\d$/.test(C.SETUP_CHAPTER[k])), "setup → chapter map");
  ok(C.RULE_BREAK_IDS.every((k) => /^\d\.\d$/.test(C.BREAK_CHAPTER[k])), "every rule break has a Learn chapter");
  const D = require(path.join(root, "search-data.js"));
  ok(D.chapters.every((c) => C.APPLY[c.id] && C.FEATURE_PATH[C.APPLY[c.id]] !== undefined), "every Learn chapter has an “Apply now” target");
}

console.log(pass + " passed, " + failN + " failed");
process.exit(failN ? 1 : 0);
