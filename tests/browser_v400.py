"""v4.0.0 chart + candle patterns and day-trading tools on /trade/ – Playwright on the desktop (1366×900) and the phone (390×844, touch).

Real BTCUSDT 1h candles (tests/fixtures/real, Binance public archive) are put into the chart, so the overlay shows the same
patterns as the Node tests. Default off, at most 2 chart patterns, "Why?" card with rule card + Long AND Short plan,
"Plan in the calculator" fills entry / stop / target / side, candle symbols with filter, day lines, sessions, ORB note,
liquidity window, honest news note, 7 languages, Arabic RTL, no signal words, no page errors.
"""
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
        pg = ctx.new_page()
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
        for k in ["day", "ses", "orb", "liq", "news", "mtf", "cost"]:
            pg.check(f"#pat_{k}")
        pg.wait_for_timeout(400)
        msg = pg.inner_text("#patMsg")
        check("ORB 30 Min braucht Kerzen von 30 Min oder kürzer" in msg, f"{label}: ORB on 1h candles refused honestly")
        check("News: Daten gerade nicht verfügbar" in msg, f"{label}: no news data → 'Daten gerade nicht verfügbar'")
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
    b.close()
