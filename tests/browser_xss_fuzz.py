"""XSS fuzz: poison every untrusted input Lotwise reads, then open every page.

Inputs that can come from outside the user's own typing:
  - URL query parameters and the hash (links others send, e.g. teacher tasks)
  - localStorage (backup files are restored into it; an old or edited backup can contain anything)
  - imported files (backup restore)

A finding is any element carrying the marker attribute `data-xss` (payload parsed as HTML),
`window.__xss` set (payload executed), or a page error caused by the payload.
Run standalone:  python3 tests/browser_xss_fuzz.py   (exit code 1 on findings)
or from browser_test.py via run_xss_fuzz(pw, BASE, check).
"""
import json
import urllib.parse as up

P = "\"'><img src=x data-xss=1 onerror=\"window.__xss=1\"><svg data-xss=1 onload=\"window.__xss=1\"></svg>"
P_URL = up.quote(P, safe="")

PAGES = ["", "calculator/", "trade/", "journal/", "learn/", "learn/1/", "learn/5/", "learn/8/", "knowledge/", "knowledge/leverage/",
         "knowledge/supply-demand-zones/", "markets/", "news/", "pro/", "brokers/", "teacher/", "about/", "faq/", "storage/",
         "legal/", "kontakt/", "datenschutz/"]
LANGS = ["", "de/", "ar/"]

QUERY_KEYS = ["sym", "ex", "tf", "task", "from", "ch", "ov", "ccy", "q", "lang", "mode", "broker", "acct", "lots", "sym2",
              "market", "pair", "id", "s", "lesson", "tab", "start", "learn", "review", "class", "code", "replay", "t"]

# Poison every string inside the sample data (keeps the shapes the app expects, so normalisers let most of it through).
POISON_JS = r"""
(P) => {
  const G = window.LotwiseGuideCore;
  const out = {};
  const num = (s) => /^-?\d+(\.\d+)?$/.test(s) || /^\d{4}-\d\d-\d\dT/.test(s);
  const poison = (v, k) => {
    if (typeof v === "string") return num(v) ? v : (v + P);
    if (Array.isArray(v)) return v.map((x) => poison(x, k));
    if (v && typeof v === "object") { const o = {}; for (const kk of Object.keys(v)) o[kk] = poison(v[kk], kk); return o; }
    return v;
  };
  if (G && G.loadSample) {
    const mem = { _d: {}, setItem(k, v) { this._d[k] = String(v); }, getItem(k) { return this._d[k] || null; }, removeItem(k) { delete this._d[k]; }, key(i) { return Object.keys(this._d)[i]; }, get length() { return Object.keys(this._d).length; } };
    G.loadSample(mem, Date.now());
    const j = JSON.parse(mem._d.lw_sample_journal);
    j.sample = false; j.trades.forEach((t) => { t.sample = false; t.note = P; t.screenshot = "javascript:window.__xss=1"; });
    j.customSetups = [P, { id: P, label: P }];
    out.lw_journal = JSON.stringify(poison(j));
    // "soft" copy: valid shapes, payload only in free-text fields (survives strict import normalisers)
    const sj = JSON.parse(mem._d.lw_sample_journal); sj.sample = false;
    sj.trades.forEach((t) => { t.sample = false; t.note = P; t.exchange = P.slice(0, 40); t.market = P.slice(0, 30); });
    sj.customSetups = [P.slice(0, 40)];
    out._softJournal = JSON.stringify(sj);
    const pr = JSON.parse(mem._d.lw_sample_pro_journal); pr.trades.forEach((t) => { t.sample = false; });
    out.lw_pro_journal = JSON.stringify(poison(pr));
    const hist = JSON.parse(mem._d.lw_sample_practice).map((t) => Object.assign(t, { sample: false, note: P }));
    const ptr = poison(hist);
    const acc = { version: 1, start: "10000", cash: "10000", seq: 9, settings: {}, position: { id: 99, side: "LONG", qty: "0.1", entry: "100", lev: "5", sl: "90", tp: "120", note: P, symbol: P },
                  orders: [{ id: 98, side: "LONG", type: "LIMIT", price: "95", qty: "0.1", lev: "5", note: P }], trades: ptr, equity: [] };
    out.lw_acc_live = JSON.stringify(acc); out.lw_acc_replay = JSON.stringify(acc);
    out.lw_acc_cfd_live = JSON.stringify(acc); out.lw_acc_cfd_replay = JSON.stringify(acc);
  }
  const str = ["lw_pair", "lw_currency", "lw_lang", "tc_lang", "lw_task_name", "lw_risk_unit", "lw_experience", "lw_pro_market",
               "lw_markets_entry", "lw_calc_input_cur", "lw_chart_tf2", "lw_learn_last", "lw_cfd_spread", "lw_fx_markets"];
  str.forEach((k) => { out[k] = P; });
  const objs = ["lw_chart_ind", "lw_pro_calc", "lw_cfd_calc", "lw_checklist", "lw_learn_progress", "lw_learn_plan", "lw_knowledge",
                "lw_teacher_review", "lw_teacher_last", "lw_journal_draft", "lw_journal_equity", "lw_fx_cache", "lw_migrate_ctx", "lw_learn_overlay"];
  const pp = () => { const o = {}; Object.defineProperty(o, "__proto__", { value: { lwPolluted: 1 }, enumerable: true }); o.constructor = { prototype: { lwPolluted: 1 } }; return o; };
  objs.forEach((k) => { out[k] = JSON.stringify(Object.assign(pp(), { name: P, title: P, note: P, label: P, text: P, items: [P, pp()], [P]: P, v: 1 })); });
  if (out.lw_journal) { const j = JSON.parse(out.lw_journal); j.trades.push(Object.assign(pp(), j.trades[0], { id: 999 })); out.lw_journal = JSON.stringify(Object.assign(pp(), j)); }
  ["binance", "okx", "gate", "kraken"].forEach((ex) => ["BTC", "EURUSD"].forEach((b) => ["5m", "1h"].forEach((tf) => {
    out["lw_draw_" + ex + "_" + b + "_" + tf] = JSON.stringify([{ type: "text", t: Date.now() - 3600000, p: "100", text: P, label: P },
      { type: "hline", p: "100", label: P }]);
  })));
  return out;
}
"""

DETECT_JS = "() => ({ polluted: ({}).lwPolluted === 1 || [].lwPolluted === 1, marks: document.querySelectorAll('[data-xss]').length, ran: !!window.__xss, " \
            "js: [...document.querySelectorAll('a[href]')].filter(a => /^\\s*javascript:/i.test(a.getAttribute('href'))).length, " \
            "shown: (document.body.innerText.match(/data-xss=1/g) || []).length + [...document.querySelectorAll('input,textarea,select')].filter(e => String(e.value).indexOf('data-xss') >= 0).length })"


def run_xss_fuzz(pw, BASE, check):
    b = pw.chromium.launch()
    findings = []
    shown_on = []

    def new_ctx(w=1440, h=900):
        ctx = b.new_context(viewport={"width": w, "height": h}, service_workers="block")
        # only our own origin; every exchange / feed request is refused so pages run their error paths too
        ctx.route("**/*", lambda r, q: r.continue_() if q.url.startswith(BASE) else r.abort())
        return ctx

    def visit(pg, url, tag):
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        try:
            pg.goto(url, wait_until="load", timeout=20000)
            pg.wait_for_timeout(500)
            # open common UI that renders stored data
            pg.evaluate("""() => { for (const s of ['#lwgMyData', '[data-open=mydata]', '.lwg-search-btn']) { const e = document.querySelector(s); if (e) try { e.click(); } catch (x) {} } }""")
            pg.wait_for_timeout(150)
            r = pg.evaluate(DETECT_JS)
        except Exception as e:  # navigation crash is a finding too
            r = {"marks": -1, "ran": False, "js": 0, "err": str(e)[:120]}
        shown_on.append((tag, url.replace(BASE, ""), r.get("shown", 0)))
        bad = r["marks"] != 0 or r.get("polluted") or r["ran"] or r["js"]
        perr = [e for e in errs if "xss" in e.lower() or "data-xss" in e]
        if bad or perr:
            findings.append((tag, url.replace(BASE, ""), r, perr[:2]))
        return r

    # 1) URL parameters + hash on every page
    ctx = new_ctx(); pg = ctx.new_page()
    qs = "&".join(f"{k}={P_URL}" for k in QUERY_KEYS)
    for lang in LANGS:
        for path in PAGES:
            visit(pg, f"{BASE}/{lang}{path}?{qs}#{P_URL}", "url")
    ctx.close()
    check(not [f for f in findings if f[0] == "url"], f"xss fuzz: {len(PAGES) * len(LANGS)} pages × {len(QUERY_KEYS)} URL parameters + hash – payload never parsed as HTML ({[f for f in findings if f[0]=='url'][:3]})")

    # 2) poisoned localStorage (what a restored backup can contain)
    ctx = new_ctx(); pg = ctx.new_page()
    pg.goto(BASE + "/storage/", wait_until="load")
    pg.wait_for_timeout(300)
    data = pg.evaluate(POISON_JS, P)
    pg.evaluate("(d) => { for (const k of Object.keys(d)) localStorage.setItem(k, d[k]); }", data)
    for lang in LANGS:
        for path in PAGES + ["trade/?ex=okx&sym=BTC&tf=5m", "trade/?mode=replay", "journal/?tab=stats", "pro/#journal"]:
            visit(pg, f"{BASE}/{lang}{path}", "storage")
    n_keys = len(data)
    ctx.close()
    vis = sorted({u for (t, u, n) in shown_on if t == "storage" and n > 0})
    print("  poisoned data visible as text on:", vis)
    check(any("journal" in u for u in vis) and any("trade" in u for u in vis), f"xss fuzz: control – the poisoned data really reaches journal and practice pages, as text ({len(vis)} pages)")
    check(not [f for f in findings if f[0] == "storage"], f"xss fuzz: {n_keys} poisoned (incl. __proto__ / constructor keys, no prototype pollution) localStorage keys × {len(LANGS)} languages – shown as text only ({[f for f in findings if f[0]=='storage'][:3]})")

    # 3) backup file restore with the same poisoned data
    ctx = new_ctx(); pg = ctx.new_page()
    pg.goto(BASE + "/storage/", wait_until="load")
    data = pg.evaluate(POISON_JS, P)
    backup = {"lotwise": "lotwise-backup", "format": 1, "app": P, "exported": P, "keys": data}
    r = pg.evaluate("""(b) => { const G = window.LotwiseGuideCore; if (!G) return 'no-core';
        try { const x = G.restore(b, localStorage); return 'written ' + x.written; } catch (e) { return 'threw:' + e.message; } }""", backup)
    for path in ("", "journal/", "trade/", "pro/", "learn/", "knowledge/", "teacher/", "storage/"):
        visit(pg, f"{BASE}/{path}", "backup")
    ctx.close()
    check(not [f for f in findings if f[0] == "backup"], f"xss fuzz: restored poisoned backup ({r}) – pages show it as text ({[f for f in findings if f[0]=='backup'][:3]})")

    # 4) files other people send: a student's result file / code to the teacher, journal / account / backup files
    ctx = new_ctx(); pg = ctx.new_page()
    pg.goto(BASE + "/storage/", wait_until="load")
    data = pg.evaluate(POISON_JS, P)
    ctx.close()
    S = "<img src=x data-xss=1>"  # fits the 40-character name limit
    res = {"lotwise": "task-result", "v": 1, "taskId": "abcdef12", "taskTitle": S, "name": S, "finishedAt": P,
           "startCap": 10000, "candles": {"seen": 10, "total": 20},
           "trades": [{"side": "LONG", "entry": P, "exit": "101", "sl": "99", "tp": "103", "qty": "1", "lev": "5", "net": "1", "r": "0.5",
                       "note": P, "open": 1, "close": 2, "reason": P}],
           "metrics": {"pnl": P, "winRate": P}, "violations": [{"type": "noNote", "trade": 1, "at": 2}], "quiz": {"correct": P, "total": P},
           "checksum": P}
    files = [
        ("teacher/", "#revFiles", "student.lotwise-result.json", res),
        ("journal/", "#importFile", "journal.json", {"lotwise": "journal", "data": json.loads(data["_softJournal"])}),
        ("trade/", "#afile", "accounts.json", {"lotwise": "accounts", "live": json.loads(data["lw_acc_live"]), "replay": json.loads(data["lw_acc_replay"])}),
        ("storage/", "#lwgImportFile", "backup.json", {"lotwise": "lotwise-backup", "format": 1, "app": P, "exported": P, "keys": data}),
    ]
    for lang in ("", "ar/"):
        for path, sel, name, obj in files:
            ctx = new_ctx(); pg = ctx.new_page()
            pg.on("dialog", lambda d: d.accept())
            pg.goto(f"{BASE}/{lang}{path}" + ("#my-data" if sel == "#lwgImportFile" else ""), wait_until="load")
            pg.wait_for_timeout(500)
            el = pg.query_selector(sel)
            if el is None:
                findings.append(("file", f"{lang}{path}", {"missing input": sel}, []))
                ctx.close(); continue
            el.set_input_files(files=[{"name": name, "mimeType": "application/json", "buffer": json.dumps(obj).encode()}])
            pg.wait_for_timeout(800)
            # open the first row / detail the import produced (teacher: the student's result)
            pg.evaluate("() => { const r = document.querySelector('tr.pick[data-idx]'); if (r) r.click(); }")
            pg.wait_for_timeout(400)
            r = pg.evaluate(DETECT_JS)
            shown_on.append(("file", f"{lang}{path}", r.get("shown", 0)))
            if r["marks"] or r["ran"] or r.get("polluted"):
                findings.append(("file", f"{lang}{path} right after import", r, []))
            visit(pg, pg.url, "file")  # reload: what was stored is rendered again
            ctx.close()
    if True:
        ctx = new_ctx(); pg = ctx.new_page()
        pg.goto(BASE + "/teacher/", wait_until="load")
        code = pg.evaluate("(r) => LotwiseTask.RESULT_PREFIX + LotwiseTask.pack(JSON.stringify(r))", res)
        pg.evaluate("(c) => { document.getElementById('revCodes').value = c; document.getElementById('revAdd').click(); }", code)
        pg.wait_for_timeout(500)
        pg.evaluate("() => { const r = document.querySelector('tr.pick[data-idx]'); if (r) r.click(); }")
        pg.wait_for_timeout(400)
        r = pg.evaluate(DETECT_JS)
        print("  teacher result code: payload visible as text", r.get("shown"), "times")
        if True:
            if r["marks"] or r["ran"]:
                findings.append(("file", "teacher/ result code", r, []))
        ctx.close()
    print("  imported data visible as text:", [x for x in shown_on if x[0] == "file"])
    check(not [f for f in findings if f[0] == "file"], f"xss fuzz: imported files (student result file + code → teacher, journal, accounts, backup; en + ar) shown as text ({[f for f in findings if f[0]=='file'][:3]})")

    b.close()
    return findings


if __name__ == "__main__":
    import sys
    from pathlib import Path
    from threading import Thread
    from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
    from playwright.sync_api import sync_playwright
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import csp_harness
    csp_harness.install()
    root = Path(__file__).resolve().parents[1]

    class H(SimpleHTTPRequestHandler):
        def __init__(self, *a, **k): super().__init__(*a, directory=str(root), **k)
        def log_message(self, *a): pass
    srv = ThreadingHTTPServer(("127.0.0.1", 0), H); Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_address[1]}"
    fails = []

    def check(ok, msg):
        print(("OK   " if ok else "FAIL ") + msg)
        if not ok: fails.append(msg)
    with sync_playwright() as pw:
        f = run_xss_fuzz(pw, base, check)
    for x in f:
        print("  finding:", x)
    check(csp_harness.report() == 0, "xss fuzz: no CSP violations")
    sys.exit(1 if fails else 0)
