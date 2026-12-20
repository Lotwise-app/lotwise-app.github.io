"""v4.0.0 chart + candle patterns and day-trading tools on /trade/ – Playwright on the desktop (1366×900) and the phone (390×844, touch).

Real BTCUSDT 1h candles (tests/fixtures/real, Binance public archive) are put into the chart, so the overlay shows the same
patterns as the Node tests. Default off, at most 2 chart patterns, "Why?" card with rule card + Long AND Short plan,
"Plan in the calculator" fills entry / stop / target / side, candle symbols with filter, day lines, sessions, ORB note,
liquidity window, honest news note, 7 languages, Arabic RTL, no signal words, no page errors.
"""
from sheet_lib import wrap
import datetime
import json
import pathlib
import re

LANGS = ["de", "en", "tr", "ar", "es", "ru", "pt"]
ROOT = pathlib.Path(__file__).resolve().parent
FORBID = re.compile(r"\b(bullish|bearish|bullisch|bärisch|kaufen|verkaufen|buy now|sell now|garantiert|guaranteed|Trefferquote)\b|alcista|bajista|бычь|медвеж", re.I)


def run_v400(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()
    real = json.loads((ROOT / "fixtures" / "real" / "btcusdt-1h-2024q1.json").read_text())["candles"]
    candles = [{"t": r[0], "o": r[1], "h": r[2], "l": r[3], "c": r[4], "v": r[5]} for r in real[:600]]

    def new_page(width=1366, touch=False):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art_dir else 1)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def ready(pg, url):
        pg.goto(url)
        pg.wait_for_function("!!window.LotwisePatUI && chart.data && chart.data.length > 50", timeout=20000)

    def load_real(pg):
        # replace the live candles by real history; freeze the feed so the test sees exactly these candles
        pg.evaluate("""(cs) => { const s = document.getElementById('tf'); if (s) s.value = '1h'; chart.data = cs.map(c => Object.assign({}, c)); chart.offset = 0; chart.draw(); }""", candles)

    def shot(pg, name, sel=None):
        if not art_dir:
            return
        try:
            (pg.locator(sel).first.screenshot(path=f"{art_dir}/{name}.png") if sel else pg.screenshot(path=f"{art_dir}/{name}.png", full_page=False))
        except Exception as e:
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    def overflow(pg):
        return pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")

    def click_hit(pg, kind):
        pg.evaluate("(k) => { const x = LotwisePatUI.hits().filter(h => h.kind === k).pop(); if (!x) return; const r = chart.cv.getBoundingClientRect(); window.scrollBy(0, r.top + x.y - innerHeight / 2); }", kind)
        pg.wait_for_timeout(100)
        h = pg.evaluate("(k) => { const r = chart.cv.getBoundingClientRect(); const x = LotwisePatUI.hits().filter(h => h.kind === k).pop(); return x ? { x: r.left + x.x + x.w / 2, y: r.top + x.y - x.h / 2 } : null; }", kind)
        if h:
            pg.mouse.click(h["x"], h["y"])
        return h

    def flow(label, width, touch):
        ctx, pg, errs = new_page(width, touch)
        ready(pg, f"{BASE}/de/trade/")
        cfg = pg.evaluate("LotwisePatUI.cfg")
        check(all(cfg[k] is False for k in ["chart", "candle", "day", "ses", "orb", "mtf", "liq", "news", "cost"]), f"{label}: patterns + day-trading tools all off by default")
        check(pg.is_visible("#patMenu") and pg.is_hidden("#patWhy"), f"{label}: menu 'Muster & Daytrading' shown, no card")
        load_real(pg)
        pg.evaluate("document.getElementById('patMenu').open = true")
        pg.check("#pat_chart")
        pg.wait_for_function("LotwisePatUI.hits().some(h => h.kind === 'chart')", timeout=5000)
        same = pg.evaluate("(() => { const C = LotwisePatUI.compute(); const a = LotwiseChartPatterns.analyze(chart.data.slice(0, C.e + 1), C.e); return { ui: C.pats.length, lib: a.length, e: C.e, n: chart.data.length }; })()")
        check(same["ui"] == same["lib"] and same["ui"] > 5 and same["e"] == same["n"] - 2, f"{label}: overlay = library on the closed candles (live: last closed candle) {same}")
        n_lab = pg.evaluate("LotwisePatUI.hits().filter(h => h.kind === 'chart').length")
        check(1 <= n_lab <= 2, f"{label}: at most 2 chart patterns drawn ({n_lab})")
        ov = pg.evaluate("(() => { const h = LotwisePatUI.hits().filter(h => h.kind === 'chart'); return h.length < 2 || !(h[0].x < h[1].x + h[1].w && h[0].x + h[0].w > h[1].x && h[0].y - h[0].h < h[1].y && h[0].y > h[1].y - h[1].h); })()")
        check(ov, f"{label}: pattern labels do not overlap")
        check(pg.evaluate("JSON.parse(localStorage.getItem('lw_pat')).chart === true"), f"{label}: choice saved locally (lw_pat)")
        pg.evaluate("['learnStruct','learnFvg','learnOb','learnSd'].forEach(id => { const e = document.getElementById(id); if (e && e.checked) e.click(); })"); pg.wait_for_timeout(200)
        shot(pg, f"v400_{label}_chart", ".chartbox")
        click_hit(pg, "chart")
        pg.wait_for_selector("#patWhy:not([hidden])", timeout=3000)
        txt = pg.inner_text("#patWhy")
        check(all(k in txt for k in ["Vortrend", "Auslöser", "Bestätigung", "Ungültig / Stop", "Ziel (Measured Move)", "Retest", "Volumen", "Lernplan (kein Signal)"]), f"{label}: Why card shows the full rule card")
        check("Long" in txt and "Short" in txt and pg.locator("#patWhy .pat-plan").count() == 2, f"{label}: learning plan Long AND Short")
        check("CRV" in txt and "nach Kosten" in txt, f"{label}: R:R before and after costs")
        check(not FORBID.search(txt), f"{label}: no signal / rating words in the card")
        hrefs = pg.evaluate("[...document.querySelectorAll('#patWhy a.pat-calc')].map(a => a.getAttribute('href'))")
        check(len(hrefs) == 2 and all(re.search(r"calculator/\?pair=\w+&entry=[0-9.]+&stop=[0-9.]+&tp=[0-9.]+&side=(LONG|SHORT)", h) for h in hrefs), f"{label}: 'Im Rechner planen' links carry entry/stop/target/side {hrefs[:1]}")
        btn = pg.evaluate("Math.min(...[...document.querySelectorAll('#patWhy a.pat-calc')].map(a => a.getBoundingClientRect().height))")
        check(btn >= 44, f"{label}: calculator button ≥ 44 px ({btn})")
        pg.click("#patWhy .pat-statbox summary")
        st = pg.inner_text("#patWhy .pat-statbox")
        check("Lotwise-Backtest" in st and "Vergangenheit ≠ Zukunft" in st and "Ø R nach Kosten" in st, f"{label}: statistics with method, period, costs, 'past ≠ future'")
        shot(pg, f"v400_{label}_why", "#patWhy")
        # candles
        pg.check("#pat_candle")
        pg.select_option("#pat_cfilter", "all")
        pg.wait_for_function("LotwisePatUI.hits().some(h => h.kind === 'candle')", timeout=4000)
        n_all = pg.evaluate("LotwisePatUI.hits().filter(h => h.kind === 'candle').length")
        pg.select_option("#pat_cfilter", "zones")
        pg.wait_for_timeout(150)
        n_z = pg.evaluate("LotwisePatUI.hits().filter(h => h.kind === 'candle').length")
        check(n_all > 0 and n_z <= n_all, f"{label}: candle symbols, 'at zones only' shows fewer ({n_z} ≤ {n_all})")
        check("Lückenmuster sind aus" in pg.inner_text("#patMsg"), f"{label}: crypto → gap patterns off, said honestly")
        pg.select_option("#pat_cfilter", "all")
        pg.wait_for_timeout(150)
        click_hit(pg, "candle")
        pg.wait_for_function("document.querySelector('#patWhy .pat-candle')", timeout=3000)
        ctxt = pg.inner_text("#patWhy")
        check("Kontext" in ctxt and "Gemessene Werte" in ctxt, f"{label}: tap on a candle symbol → name, context, measured values")
        shot(pg, f"v400_{label}_candle_card", "#patWhy")
        # day-trading tools
        # v4.3: without a release calendar the news switch is disabled with an honest note (not silently empty)
        pg.wait_for_function("document.getElementById('pat_news').disabled", timeout=6000)
        for k in ["day", "ses", "orb", "liq", "mtf", "cost"]:
            pg.check(f"#pat_{k}")
        pg.wait_for_timeout(400)
        msg = pg.inner_text("#patMsg")
        check("ORB 30 Min braucht Kerzen von 30 Min oder kürzer" in msg, f"{label}: ORB on 1h candles refused honestly")
        check("Makro-Daten gerade nicht verfügbar" in pg.inner_text("#pat_newsL") and not pg.is_checked("#pat_news"), f"{label}: no news data → switch off with 'Makro-Daten gerade nicht verfügbar'")
        check("Höherer Zeitrahmen (4h)" in msg, f"{label}: higher-timeframe trend shown (4h from closed 1h candles)")
        check(pg.is_visible("#patLiq svg") and pg.locator("#patLiq rect").count() == 24, f"{label}: liquidity window with 24 hours")
        check(overflow(pg) <= 1, f"{label}: no horizontal overflow")
        shot(pg, f"v400_{label}_all", ".chartbox")
        check(errs == [], f"{label}: no page errors {errs[:2]}")
        # calculator from the card
        click_hit(pg, "chart")
        pg.wait_for_selector("#patWhy:not([hidden]) a.pat-calc", timeout=3000)
        href = pg.get_attribute("#patWhy a.pat-calc", "href")
        q = dict(re.findall(r"(\w+)=([^&]+)", href.split("?", 1)[1]))
        pg.goto(BASE + href)
        pg.wait_for_function("document.getElementById('i_stop') && document.getElementById('i_stop').value !== ''", timeout=10000)
        vals = pg.evaluate("({ e: document.getElementById('i_entry').value, s: document.getElementById('i_stop').value, t: document.getElementById('i_tp').value, side: document.querySelector('.side button[aria-pressed=true]').dataset.side })")
        num = lambda x: float(str(x).replace(",", ".").replace(" ", "").replace(" ", ""))
        check(abs(num(vals["e"]) - float(q["entry"])) < 1e-6 and abs(num(vals["s"]) - float(q["stop"])) < 1e-6 and abs(num(vals["t"]) - float(q["tp"])) < 1e-6 and vals["side"] == q["side"],
              f"{label}: calculator takes the plan (entry/stop/target/side) {vals} vs {q}")
        ctx.close()

    flow("desktop", 1366, False)
    flow("phone", 390, True)

    # 7 languages + RTL
    for lang in LANGS:
        ctx, pg, errs = new_page(390, True)
        ready(pg, f"{BASE}/{'' if lang == 'en' else lang + '/'}trade/")
        load_real(pg)
        pg.evaluate("document.getElementById('patMenu').open = true")
        pg.check("#pat_chart")
        pg.wait_for_function("LotwisePatUI.hits().some(h => h.kind === 'chart')", timeout=5000)
        click_hit(pg, "chart")
        pg.wait_for_selector("#patWhy:not([hidden])", timeout=3000)
        menu = pg.inner_text("#patMenuL")
        txt = pg.inner_text("#patWhy")
        exp = {"de": "Muster & Daytrading", "en": "Patterns & day trading", "tr": "Formasyonlar", "ar": "الأنماط", "es": "Patrones", "ru": "Паттерны", "pt": "Padrões"}[lang]
        check(exp in menu, f"{lang}: menu translated ({menu})")
        check(not FORBID.search(txt) and len(txt) > 200, f"{lang}: card translated, no signal / rating words")
        if lang == "ar":
            check(pg.evaluate("getComputedStyle(document.getElementById('patWhy')).direction") == "rtl", "ar: card RTL")
            shot(pg, "v400_ar_why", "#patWhy")
        check(overflow(pg) <= 1 and errs == [], f"{lang}: 390 px no overflow, no page errors {errs[:1]}")
        ctx.close()

    # Replay: the overlay reads up to the Replay candle (same function – no look-ahead)
    ctx, pg, errs = new_page()
    ready(pg, f"{BASE}/de/trade/")
    load_real(pg)
    r = pg.evaluate("""(() => { const all = chart.data; const k = 400; chart.data = all.slice(0, k); window.mode = 'replay';
        try { mode = 'replay'; } catch (e) {}
        LotwisePatUI.cfg.chart = true; const C = LotwisePatUI.compute();
        const lib = LotwiseChartPatterns.analyze(all, k - 1);
        try { mode = 'live'; } catch (e) {}
        return { e: C.e, ui: JSON.stringify(C.pats), lib: JSON.stringify(lib) }; })()""")
    check(r["e"] == 399 and r["ui"] == r["lib"], "replay: overlay as of the Replay candle = library as of that candle on the full data (no look-ahead)")
    ctx.close()

    # ——— Learn: stage 10 library cards, cheat sheet + practice, 4-step plan, Replay hand-over, teacher templates
    for label, width, touch in (("desktop", 1366, False), ("phone", 390, True)):
        ctx, pg, errs = new_page(width, touch)
        pg.goto(f"{BASE}/de/learn/10/")
        pg.wait_for_selector(".pl-card", timeout=15000)
        n = pg.evaluate("document.querySelectorAll('.pl-card').length")
        check(n >= 80, f"learn 10 {label}: pattern library cards ({n})")
        # v4.2.0: chart pattern cards sit in their own lessons (10.7+) – the first chart card is the one checked here
        card = pg.query_selector('.pl-card[data-kind="chart"]')
        card.scroll_into_view_if_needed(); card.query_selector("summary").click()
        pg.wait_for_function("document.querySelector('.pl-card[open] svg')", timeout=5000)
        body = pg.inner_text(".pl-card[open]")
        check("Long-Lesart" in body and "Short-Lesart" in body and "Echte Kerzen" in body and "Signal" in body,
              f"learn 10 {label}: card shows Long AND Short picture from real candles")
        check(not FORBID.search(body), f"learn 10 {label}: no signal / rating words")
        answers = pg.evaluate("[...document.querySelectorAll('.pl-card[open] .pl-a')].map(b => b.textContent.trim())")
        check(len(answers) == 6 and all(answers), f"learn 10 {label}: 2 quiz questions with 3 non-empty answers ({answers[:3]})")
        href = pg.get_attribute(".pl-card[open] a[href*='from=learn']", "href") or ""
        check("at=" in href and "pat=chart" in href, f"learn 10 {label}: Replay link carries time + pattern layer ({href[:80]})")
        if art_dir and label == "phone": shot(pg, "v400_learn10_card_phone", ".pl-card[open]")
        check(overflow(pg) <= 1 and errs == [], f"learn 10 {label}: no overflow, no page errors {errs[:1]}")
        # cheat sheet + practice
        pg.goto(f"{BASE}/de/learn/patterns/")
        pg.wait_for_selector(".ps-item", timeout=15000)
        items = pg.evaluate("document.querySelectorAll('.ps-item').length")
        check(items == pg.evaluate("Object.keys(LotwiseChartPatterns.DEF).length + LotwiseCandles.DEF.length"), f"cheat sheet {label}: every pattern once ({items})")
        if art_dir: shot(pg, f"v400_sheet_{label}")
        pg.click("#psTab_fifty"); pg.click("#psStart")
        pg.click('.ps-opts[data-q="name"] .ps-a >> nth=0'); pg.click('.ps-opts[data-q="read"] .ps-a >> nth=0'); pg.click("#psCheck")
        fb = pg.inner_text("#psFb")
        check("Regelkarte" in fb, f"50 patterns {label}: answer graded against the rule card")
        if art_dir: shot(pg, f"v400_fifty_{label}")
        for _ in range(49):
            pg.click("#psCheck")
            pg.click('.ps-opts[data-q="name"] .ps-a >> nth=1'); pg.click('.ps-opts[data-q="read"] .ps-a >> nth=2'); pg.click("#psCheck")
        pg.click("#psCheck")
        done = pg.inner_text(".ps-done")
        store = pg.evaluate("JSON.parse(localStorage.getItem('lw_pat50') || 'null')")
        check("von 100 Punkten" in done and store and store["last"]["y"] == 100, f"50 patterns {label}: round of 50 ends with a score, saved locally ({done})")
        check(overflow(pg) <= 1 and errs == [], f"cheat sheet {label}: no overflow, no page errors {errs[:1]}")
        ctx.close()
    # PNG share (desktop, download path)
    ctx, pg, errs = new_page()
    pg.goto(f"{BASE}/learn/patterns/")
    pg.wait_for_selector(".ps-item", timeout=15000)
    pg.click("#psPng")
    pg.wait_for_function("!!(window.LotwisePatPractice && window.LotwisePatPractice._lastBlob)", timeout=20000)
    size = pg.evaluate("window.LotwisePatPractice._lastBlob.size")
    check(size > 50000, f"cheat sheet: PNG image created ({size} bytes)")
    # 4-step plan on the course start page, 7 languages, Arabic RTL
    for lang in LANGS:
        pg.goto(f"{BASE}/{'' if lang == 'en' else lang + '/'}learn/")
        pg.wait_for_selector("#plan4", timeout=15000)
        links = pg.evaluate("[...document.querySelectorAll('#plan4 a')].map(a => a.getAttribute('href'))")
        check(len(links) == 4 and any("patterns/" in h for h in links) and any("10/" in h for h in links), f"{lang}: 4-step plan links stage 10 + cheat sheet")
        if lang == "ar":
            check(pg.evaluate("getComputedStyle(document.getElementById('plan4')).direction") == "rtl", "ar: plan RTL")
    # Replay hand-over: at + pat=chart turns the layer on for this visit only
    pg.evaluate("localStorage.setItem('lw_pat', JSON.stringify({ chart: false, candle: false }))")
    at = 1709251200000
    pg.goto(f"{BASE}/de/trade/?from=learn&ex=binance&sym=BTC&tf=4h&at={at}&ov=none&pat=chart&mode=replay")
    pg.wait_for_function("!!window.LotwisePatUI", timeout=20000)
    st = pg.evaluate("({ on: LotwisePatUI.cfg.chart, saved: JSON.parse(localStorage.getItem('lw_pat')).chart, start: document.getElementById('rstart').value })")
    check(st["on"] is True and st["saved"] is False, f"replay hand-over: pattern layer on for this visit, saved choice unchanged ({st})")
    check(st["start"].startswith("2024-02-2"), f"replay hand-over: Replay starts 40 candles before the example ({st['start']})")
    # teacher templates
    pg.goto(f"{BASE}/de/teacher/")
    pg.wait_for_selector("#tplPat", timeout=15000)
    pg.click("#tplPat")
    tv = pg.evaluate("({ t: document.getElementById('fTitle').value, ch: document.getElementById('fChapter').value, i: document.getElementById('fInstr').value })")
    check(tv["ch"] == "10.2" and "Chartmuster" in tv["t"] and "Long- UND Short" in tv["i"] and len(tv["i"]) <= 500, f"teacher: chart pattern template ({tv['t']})")
    pg.click("#tplCandle")
    check(pg.evaluate("document.getElementById('fChapter').value") == "10.4", "teacher: candle pattern template → chapter 10.4")
    check(errs == [], f"learn/teacher: no page errors {errs[:1]}")
    ctx.close()
    b.close()


def run_examples(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    """v4.0.0 current real examples: lesson slot, stage 10 card, pattern of the week, teacher, Replay pause, honest fallbacks.

    data/examples is produced by the weekly job; here the scanner runs on the fixed fixtures (tests/fixtures/examples) into a
    temp folder that is served for /data/examples/ – the page code is the real one.
    """
    import os
    import subprocess
    import tempfile
    import time
    repo = ROOT.parent
    tmp = tempfile.mkdtemp(prefix="lwexb-")
    out = pathlib.Path(tmp) / "examples"
    subprocess.run(["node", str(repo / "scripts/examples/scan-examples.mjs"), "--fixtures", str(ROOT / "fixtures/examples"),
                    "--now", "1735689600000", "--out", str(out)], check=True, capture_output=True)
    ix = json.loads((out / "index.json").read_text())
    mode = {"v": "ok"}

    def serve(route, req):
        rel = req.url.split("/data/examples/", 1)[1].split("?")[0]
        f = out / rel
        if mode["v"] == "down" or not f.is_file() or ".." in rel:
            return route.fulfill(status=404, body="")
        route.fulfill(status=200, content_type="application/json", body=f.read_bytes())

    b = pw.chromium.launch()

    def new_page(width=1366, touch=False):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art_dir else 1)
        route_apis(ctx)
        ctx.route("**/data/examples/**", serve)
        ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        return ctx, pg, errs

    WEEK = {"de": "Aktuelles Beispiel dieser Woche", "en": "Current example this week", "tr": "Bu haftanın güncel örneği", "ar": "المثال الحالي لهذا الأسبوع",
            "es": "Ejemplo actual de esta semana", "ru": "Актуальный пример этой недели", "pt": "Exemplo atual desta semana"}
    AUTO = {"de": "Echter Chart – automatisch erkannt", "en": "Real chart – detected automatically", "tr": "Gerçek grafik – otomatik tespit",
            "ar": "رسم حقيقي – اكتُشف تلقائيًا", "es": "Gráfico real – detectado automáticamente", "ru": "Реальный график – найден автоматически",
            "pt": "Gráfico real – detectado automaticamente"}
    for touch in (False, True):
        dev = "phone" if touch else "desktop"
        ctx, pg, errs = new_page(390 if touch else 1366, touch)
        for lang in LANGS:
            pre = "" if lang == "en" else "/" + lang
            pg.goto(f"{BASE}{pre}/learn/4/#ch-4-6")
            pg.wait_for_selector("article[data-ch='4.6'] .ex-slot .ex-fig svg", timeout=20000)
            s = pg.evaluate("""(() => { const el = document.querySelector("article[data-ch='4.6'] .ex-slot");
                const svg = el.querySelector('svg'); const r = svg.getBoundingClientRect();
                return { t: el.innerText, n: el.querySelectorAll('.ex-fig').length, w: r.width, vw: innerWidth,
                  href: el.querySelector('.ex-act a').getAttribute('href'), dir: getComputedStyle(el).direction,
                  ovf: document.documentElement.scrollWidth - document.documentElement.clientWidth }; })()""")
            check(WEEK[lang] in s["t"] and AUTO[lang] in s["t"], f"examples {dev} {lang}: lesson 4.6 shows the current example with caption")
            check(s["n"] == 2, f"examples {dev} {lang}: FVG Long AND Short example ({s['n']})")
            check("&pause=1" in s["href"] and "from=learn" in s["href"], f"examples {dev} {lang}: 'Open in Replay' pauses before the confirmation")
            check(s["ovf"] <= 1 and s["w"] <= s["vw"], f"examples {dev} {lang}: figure fits the screen ({s['w']:.0f}/{s['vw']})")
            check(not FORBID.search(s["t"]), f"examples {dev} {lang}: no signal words")
            if lang == "ar":
                check(s["dir"] == "rtl", "examples ar: RTL")
            if lang in ("de", "ar") and art_dir:
                pg.locator("article[data-ch='4.6'] .ex-slot").screenshot(path=str(pathlib.Path(art_dir) / f"v400_example_{dev}_{lang}.png"))
        # stage 10 card: chart pattern example below the standard picture
        pg.goto(f"{BASE}/de/learn/10/#pat-inverseHeadShoulders")
        pg.wait_for_selector("#pat-inverseHeadShoulders[open] .ex-slot .ex-fig svg", timeout=20000)
        c = pg.evaluate("document.querySelector('#pat-inverseHeadShoulders .ex-slot').innerText")
        check("Ziel erreicht" in c and "Long-Lesart" in c, f"examples {dev}: stage 10 card shows the real example with its result")
        # a pattern without a clean example → standard picture only, honest note
        pg.goto(f"{BASE}/de/learn/10/?r=2#pat-doubleBottom")  # new load (a hash change alone does not reload)
        pg.wait_for_selector("#pat-doubleBottom[open] .ex-slot .ex-none", timeout=20000)
        check(pg.locator("#pat-doubleBottom .pl-body svg").count() >= 1, f"examples {dev}: no example → standard picture still shown + 'kein klares Beispiel'")
        # pattern of the week: home + learn overview (v4.2: the tile only shows an example from the last 7 days → the
        # browser clock is set to the fixture scan date, 2025-01-01)
        pg.clock.set_system_time(datetime.datetime(2025, 1, 2, tzinfo=datetime.timezone.utc))
        for path in ("/de/", "/de/learn/", "/ar/"):
            pg.goto(BASE + path)
            pg.wait_for_selector("#potw .potw-card", timeout=20000)
            tt = pg.evaluate("document.querySelector('#potw').textContent")
            exp = ix["featured"]["text"]["ar" if path == "/ar/" else "de"]
            check(exp["potw"] in tt and exp["name"] in tt and exp["result"] in tt, f"examples {dev} {path}: pattern of the week tile ({tt[:40]!r})")
            check(pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth") <= 1, f"examples {dev} {path}: no overflow")
            if art_dir and path == "/de/":
                pg.locator("#potw").screenshot(path=str(pathlib.Path(art_dir) / f"v400_potw_{dev}.png"))
        # v4.2: an old index (job did not run, or the example is older than a week) → honest "no clear example this week"
        pg.clock.set_system_time(datetime.datetime(2025, 1, 25, tzinfo=datetime.timezone.utc))
        pg.goto(BASE + "/de/")
        pg.wait_for_selector("#potw .potw-none", timeout=20000)
        tt = pg.evaluate("document.querySelector('#potw').innerText")
        check("Diese Woche kein klares Beispiel" in tt and "Letzter Scan: 01.01.2025" in tt, f"examples {dev}: stale week → 'kein klares Beispiel' + date of the last scan ({tt[:70]!r})")
        if art_dir:
            pg.locator("#potw").screenshot(path=str(pathlib.Path(art_dir) / f"v420_potw_none_{dev}.png"))
        # data unavailable → honest note
        mode["v"] = "down"
        ctx.clear_cookies()
        pg.goto(f"{BASE}/de/learn/5/#ch-5-2")
        pg.wait_for_selector("article[data-ch='5.2'] .ex-slot .ex-na", timeout=20000)
        check("Daten gerade nicht verfügbar" in pg.evaluate("document.querySelector(\"article[data-ch='5.2'] .ex-slot\").innerText"), f"examples {dev}: source down → 'Daten gerade nicht verfügbar'")
        pg.goto(BASE + "/de/")
        pg.wait_for_selector("#potw:not([hidden])", timeout=20000)
        check("nicht verfügbar" in pg.evaluate("document.querySelector('#potw').innerText"), f"examples {dev}: tile says unavailable when the data is missing")
        mode["v"] = "ok"
        check(errs == [], f"examples {dev}: no page errors {errs[:1]}")
        ctx.close()

    # Replay jump: pause exactly on the candle before the confirmation, no later candle on the chart
    ctx, pg, errs = new_page()
    now = int(time.time() * 1000)
    at = now - now % 3600000 - 30 * 3600000
    pg.goto(f"{BASE}/de/trade/?from=learn&ch=4.6&ex=binance&sym=BTC&tf=1h&at={at}&pause=1&ov=none&mode=replay")
    pg.wait_for_function("typeof replay !== 'undefined' && replay && chart.data && chart.data.length > 50", timeout=25000)
    r = pg.evaluate("({ cur: replay.current().t, last: chart.data[chart.data.length - 1].t, maxT: Math.max.apply(null, chart.data.map(c => c.t)) })")
    check(r["cur"] == at and r["last"] == at and r["maxT"] == at, f"replay pause: chart ends at the pause candle, nothing after it ({r}, at={at})")
    # teacher: send an example as a task
    pg.goto(f"{BASE}/de/teacher/")
    pg.wait_for_selector("#exTeach [data-ex-i]", timeout=20000)
    pg.click("#exTeach [data-ex-i='0']")
    pg.wait_for_function("document.getElementById('fTitle').value.indexOf('Beispiel:') === 0", timeout=10000)
    tv = pg.evaluate("({ t: fTitle.value, sym: fSym.value, tf: fTf.value, start: fStart.value, ch: fChapter.value })")
    check(tv["sym"] and tv["tf"] in ("1h", "4h", "1d") and tv["start"].startswith("2024-1") and tv["ch"], f"teacher: example fills the task form ({tv})")
    check(errs == [], f"examples replay/teacher: no page errors {errs[:1]}")
    ctx.close()
    b.close()
