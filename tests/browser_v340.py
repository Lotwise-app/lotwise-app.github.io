"""v3.4.0 "Quality audit" – Playwright checks.

Imported by tests/browser_test.py (run_v340). Covers: one timeframe list (1m … 1w) on Practice, Replay, second chart
and teacher tasks; timeframes an exchange does not offer are built from smaller candles (Gate 3m / 2h / 1w);
phone chart controls at 390 px with touch (portrait + landscape): pinch, swipe, double tap, full screen,
collapsible order bar, ≥ 44 px tap targets; the same controls on Markets today; XSS cases (task text, journal notes,
news titles, symbol search) are shown as text only. CSP violations are collected by csp_harness for the whole suite.
"""
from sheet_lib import wrap
import json
import time
import urllib.parse as up

WANT = ["1m", "3m", "5m", "15m", "30m", "1h", "2h", "4h", "1d", "1w"]
MS = {"1m": 60000, "3m": 180000, "5m": 300000, "15m": 900000, "30m": 1800000, "1h": 3600000, "2h": 7200000,
      "4h": 14400000, "1d": 86400000, "1w": 604800000}
QUIET = ("try{localStorage.setItem('lw_tour_calc','no');localStorage.setItem('lw_tour_practice','no');localStorage.setItem('tc_lang_chosen','1');"
         "localStorage.setItem('lw_migrate_hint_seen','1');localStorage.setItem('lw_install_dismiss_until', String(Date.now() + 864e5));"
         "localStorage.setItem('lw_experience','beginner');localStorage.setItem('lw_checklist', JSON.stringify({hidden:true}));}catch(e){}")
XSS = '<img src=x onerror="window.__xss=1">'


def run_v340(pw, BASE, check, route_apis, candle, NOW, FAKE_WS, art_dir=None, hyperliquid=None):
    b = pw.chromium.launch()
    gate_asked = []

    def gate_tf(route, req):
        """Gate mock that honours interval (1m / 5m / 15m / 30m / 1h / 4h / 1d) – records what was asked."""
        u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query))
        hdr = {"Access-Control-Allow-Origin": "*"}
        if "candlesticks" in u.path:
            iv = q.get("interval", "5m"); gate_asked.append(iv)
            ms = MS.get(iv, 300000); lim = int(q.get("limit", 500))
            now = max(NOW, int(time.time() * 1000))  # the full suite runs ~40 min: end at the real clock, not at its start
            last = now - now % ms
            if "to" in q:
                last = min(last, int(q["to"]) * 1000); last -= last % ms
            ts = sorted(last - i * ms for i in range(lim))
            if "from" in q:
                ts = [t for t in ts if t >= int(q["from"]) * 1000]
            data = [{"t": t // 1000, "o": f"{o:.2f}", "h": f"{h:.2f}", "l": f"{l:.2f}", "c": f"{c:.2f}", "v": "1"} for t, o, h, l, c in (candle(t, ms) for t in ts)]
            return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps(data))
        if u.path.endswith("/tickers"):
            return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps([{"last": "100"}]))
        if "/contracts/" in u.path:
            return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({
                "name": "BTC_USDT", "order_price_round": "0.1", "order_size_min": "0.001", "funding_rate": "0.0001",
                "funding_next_apply": NOW // 1000 + 3600, "mark_price": "100"}))
        if "funding_rate" in u.path:
            return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps([{"t": NOW // 1000, "r": "0.0001"}]))
        route.fulfill(status=404, body="")

    def page_errs(errs):
        return [e for e in errs if "ResizeObserver" not in e]

    def new_page(width=1440, height=None, touch=False, init=""):
        ctx = b.new_context(viewport={"width": width, "height": height or (900 if width > 500 else 844)},
                            device_scale_factor=1, service_workers="block", has_touch=touch, is_mobile=touch)
        route_apis(ctx)
        ctx.route("https://api.gateio.ws/**", gate_tf)
        ctx.add_init_script(FAKE_WS)
        ctx.add_init_script(QUIET + init)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def shot(pg, name, full=False):
        if not art_dir:
            return
        try:
            pg.screenshot(path=f"{art_dir}/{name}.png", full_page=full)
        except Exception as e:
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    def wait_live(pg, ex):
        pg.wait_for_function(f"document.getElementById('status').textContent.indexOf('Live') === 0 && chart.data.length > 5 && document.getElementById('ex').value === '{ex}'", timeout=15000)

    def spacing(pg):
        return pg.evaluate("(() => { const d = chart.data; const s = new Set(); for (let i = 1; i < d.length; i++) s.add(d[i].t - d[i-1].t); return [...s]; })()")

    # ——————————————————— timeframes: one list, native + built ———————————————————
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/trade/?ex=binance&sym=BTC", wait_until="load")
    wait_live(pg, "binance")
    opts = pg.evaluate("[...document.querySelectorAll('#tf option')].map(o => o.value)")
    check(opts == WANT, f"timeframes: Practice menu = 1m 3m 5m 15m 30m 1h 2h 4h 1d 1w ({opts})")
    check(pg.evaluate("JSON.stringify(Paper.TF_LIST)") == json.dumps(WANT, separators=(",", ":")), "timeframes: Paper.TF_LIST is the same list")
    for tf in ("3m", "2h", "1w"):
        pg.select_option("#tf", tf)
        pg.wait_for_function(f"chart.tf === {MS[tf]} && chart.data.length > 5", timeout=15000)
        sp = spacing(pg)
        check(sp == [MS[tf]], f"timeframes: Binance {tf} native, candles {MS[tf]} ms apart ({sp[:3]})")
    pg.select_option("#ex", "okx")
    pg.select_option("#tf", "2h")
    pg.wait_for_function("document.getElementById('ex').value === 'okx' && chart.tf === 7200000 && chart.data.length > 5", timeout=15000)
    pg.wait_for_timeout(300)
    sent = pg.evaluate("window.__ws.length ? window.__ws[window.__ws.length-1].sent.join(' ') : ''")
    check("candle2H" in sent, f"timeframes: OKX 2h streams the native candle2H channel ({sent[:80]})")
    # Gate: no 3m / 2h / weekly → built from 1m / 1h / 1d
    for tf, small in (("3m", "1m"), ("2h", "1h"), ("1w", "1d")):
        gate_asked.clear()
        pg.select_option("#ex", "gate")
        pg.select_option("#tf", tf)
        pg.wait_for_function(f"document.getElementById('ex').value === 'gate' && chart.tf === {MS[tf]} && chart.data.length > 5", timeout=15000)
        pg.wait_for_timeout(300)
        sp = spacing(pg)
        check(sp == [MS[tf]], f"timeframes: Gate {tf} built, candles {MS[tf]} ms apart ({sp[:3]})")
        check(small in gate_asked and tf not in gate_asked, f"timeframes: Gate {tf} asked for {small} candles ({sorted(set(gate_asked))})")
        note = pg.inner_text("#exNote")
        check(tf in note and small in note and "Gate" in note, f"timeframes: note says {tf} is built from {small} ({note[:90]})")
        if tf == "1w":
            mon = pg.evaluate("chart.data.every(c => new Date(c.t).getUTCDay() === 1 && c.t % 86400000 === 0)")
            check(mon, "timeframes: built weeks start Monday 00:00 UTC")
        sent = pg.evaluate("window.__ws.length ? window.__ws[window.__ws.length-1].sent.join(' ') : ''")
        check(f'"{small}"' in sent, f"timeframes: Gate {tf} streams {small} and builds the live candle ({sent[:90]})")
    # live aggregation: a 1m update lands in the current 3m candle
    pg.select_option("#tf", "3m")
    pg.wait_for_function("chart.tf === 180000 && chart.data.length > 5", timeout=15000)
    pg.wait_for_timeout(200)
    last_t = pg.evaluate("chart.data[chart.data.length-1].t")
    # send the update and read the candle in the same task, so a mock stream tick cannot overwrite the close in between.
    # The update is the LAST minute of the 3m bucket: an earlier minute would (rightly) not set the close if the mock
    # stream already sent a later minute of the same bucket – that made the test depend on the wall clock.
    lc = pg.evaluate("""(() => { const w = window.__ws[window.__ws.length-1]; const b = Math.floor(Date.now() / 180000) * 180000;
        w.onmessage({ data: JSON.stringify({ channel: 'futures.candlesticks', event: 'update', result: [{ t: (b + 120000) / 1000, o: '1', h: '99999', l: '1', c: '123.45', a: '1' }] }) });
        const c = chart.data[chart.data.length-1]; return { t: c.t, h: +c.h, c: +c.c }; })()""")
    check(lc["t"] % 180000 == 0 and lc["t"] >= last_t and lc["h"] == 99999 and lc["c"] == 123.45,
          f"timeframes: live 1m update builds the current 3m candle ({lc})")
    # second chart offers every higher timeframe
    pg.select_option("#ex", "binance"); pg.select_option("#tf", "5m")
    pg.wait_for_function("chart.tf === 300000", timeout=15000)
    tf2 = pg.evaluate("[...document.querySelectorAll('#ctTf2 option')].map(o => o.value).filter(Boolean)")
    check(tf2 == ["15m", "30m", "1h", "2h", "4h", "1d", "1w"], f"timeframes: second chart offers all higher timeframes ({tf2})")
    # replay with a built timeframe: no future candles
    pg.select_option("#ex", "gate"); pg.select_option("#tf", "2h")
    pg.wait_for_function("chart.tf === 7200000", timeout=15000)
    pg.click("#mode_replay")
    start = NOW - 20 * 86400000
    pg.evaluate(f"document.getElementById('rstart').value = (d => {{ const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth()+1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes()); }})(new Date({start}))")
    pg.click("#rload")
    pg.wait_for_function("document.getElementById('status').textContent.indexOf('Replay') === 0 && chart.data.length > 5", timeout=20000)
    vis_max = pg.evaluate("Math.max.apply(null, chart.data.map(c => c.t))")
    check(vis_max < start, "timeframes: Replay Gate 2h (built) shows no candle after the start")
    check(spacing(pg) == [7200000], f"timeframes: Replay Gate 2h candles 2 h apart ({spacing(pg)[:3]})")
    n0 = pg.evaluate("chart.data.length")
    pg.click("#rstep")
    check(pg.evaluate("chart.data.length") == n0 + 1, "timeframes: Replay step adds one built 2h candle")
    check(page_errs(errs) == [], f"timeframes: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # ——————————————————— CFD brokers: the real price source is named, never the broker ———————————————————
    from browser_v310 import route_ref, FAKE_WS_REF
    for lang, want_src, want_not in (("", "Prices: Kraken, not from IC Markets", "may differ"), ("de/", "Kurse: Kraken, nicht von IC Markets", "können abweichen")):
        ctx = b.new_context(viewport={"width": 1440, "height": 900}, service_workers="block")
        route_ref(ctx, route_apis, hyperliquid)
        ctx.add_init_script(FAKE_WS + FAKE_WS_REF)
        ctx.add_init_script(QUIET)
        pg = wrap(ctx.new_page()); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(f"{BASE}/{lang}trade/?ex=icmarkets&sym=EURUSD", wait_until="load")
        pg.wait_for_function("chart.data.length > 5 && chart.title", timeout=20000)
        title = pg.evaluate("chart.title")
        check(title.startswith(want_src) and want_not in title, f"cfd {lang or 'en/'}: chart names the price source, not the broker ({title})")
        grp = pg.evaluate("[...document.querySelectorAll('#ex optgroup')].map(g => g.label)")
        check(len(grp) == 2 and "Kraken" in grp[1] and "Hyperliquid" in grp[1], f"cfd {lang or 'en/'}: broker group in the menu names the sources ({grp})")
        pg.select_option("#sym", "XAUUSD")
        pg.wait_for_function("chart.title && chart.title.indexOf('XAUUSD') >= 0", timeout=20000)
        check("Hyperliquid" in pg.evaluate("chart.title"), f"cfd {lang or 'en/'}: gold shows Hyperliquid xyz as source ({pg.evaluate('chart.title')})")
        check(page_errs(errs) == [], f"cfd {lang or 'en/'}: no page errors {page_errs(errs)[:2]}")
        ctx.close()

    # ——————————————————— phone chart controls ———————————————————
    for w, h, name in ((390, 844, "portrait"), (844, 390, "landscape")):
        ctx, pg, errs = new_page(w, h, touch=True)
        pg.goto(BASE + "/trade/?ex=binance&sym=BTC", wait_until="load")
        wait_live(pg, "binance")
        box = pg.evaluate("(() => { const r = document.getElementById('chartFs').getBoundingClientRect(); return [r.width, r.height]; })()")
        check(box[0] >= 44 and box[1] >= 44, f"mobile {name}: full-screen button ≥ 44 px ({box})")
        small = pg.evaluate("""[...document.querySelectorAll('#ctBar .ctb, #ctBar .ct-sw, .seg button, .side button, #obarToggle, #chartFs')]
            .filter(e => e.offsetParent).map(e => { const r = e.getBoundingClientRect(); return [e.id || e.dataset.tool || e.textContent.trim().slice(0, 8), Math.round(r.width), Math.round(r.height)]; })
            .filter(x => x[1] < 44 || x[2] < 44)""")
        check(small == [], f"mobile {name}: chart tools and order buttons are ≥ 44 px ({small[:4]})")
        cv = pg.evaluate("(() => { const r = chart.cv.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; })()")
        pg.evaluate("chart.cv.scrollIntoView({block: 'center'})")
        cv = pg.evaluate("(() => { const r = chart.cv.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; })()")
        cdp = ctx.new_cdp_session(pg)
        cx, cy = cv["x"] + cv["w"] / 2, cv["y"] + cv["h"] / 2

        def touch(kind, pts):
            cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [{"x": x, "y": y, "id": i} for i, (x, y) in enumerate(pts)]})

        # pinch out → wider candles
        bw0 = pg.evaluate("chart.bw")
        touch("touchStart", [(cx - 30, cy), (cx + 30, cy)])
        for k in range(1, 6):
            touch("touchMove", [(cx - 30 - 12 * k, cy), (cx + 30 + 12 * k, cy)])
        touch("touchEnd", [])
        bw1 = pg.evaluate("chart.bw")
        check(bw1 > bw0 * 1.5, f"mobile {name}: pinch zooms in ({bw0} → {bw1:.1f})")
        # swipe right → older candles (offset grows)
        off0 = pg.evaluate("chart.offset")
        touch("touchStart", [(cx - 80, cy)])
        for k in range(1, 8):
            touch("touchMove", [(cx - 80 + 25 * k, cy)])
        touch("touchEnd", [])
        off1 = pg.evaluate("chart.offset")
        check(off1 > off0 + 3, f"mobile {name}: swipe moves the chart ({off0} → {off1:.1f})")
        # double tap → reset
        for _ in range(2):
            touch("touchStart", [(cx, cy)]); touch("touchEnd", [])
            pg.wait_for_timeout(60)
        st = pg.evaluate("[chart.bw, chart.offset]")
        check(st == [9, 0], f"mobile {name}: double tap resets zoom and position ({st})")
        # full screen
        pg.click("#chartFs")
        pg.wait_for_timeout(150)
        fs = pg.evaluate("""(() => { const b = document.querySelector('.chartbox').getBoundingClientRect(), c = chart.cv.getBoundingClientRect(),
            o = document.getElementById('orderCard').getBoundingClientRect(), t = document.getElementById('obarToggle');
            return { on: document.querySelector('.chartbox').classList.contains('lw-fs'), bw: b.width, cw: c.width, ch: c.height, vw: innerWidth, vh: innerHeight,
              obarTop: o.top, obarH: o.height, collapsed: document.getElementById('orderCard').classList.contains('obar-collapsed'),
              tog: t.offsetParent !== null, pressed: document.getElementById('chartFs').getAttribute('aria-pressed') }; })()""")
        check(fs["on"] and fs["pressed"] == "true", f"mobile {name}: full screen on ({fs})")
        check(fs["cw"] >= fs["vw"] - 2, f"mobile {name}: chart uses the full width ({fs['cw']} of {fs['vw']})")
        check(fs["ch"] >= fs["vh"] * 0.6, f"mobile {name}: chart uses most of the height ({fs['ch']} of {fs['vh']})")
        check(fs["tog"] and fs["collapsed"] and fs["obarH"] <= 60 and fs["obarTop"] >= fs["vh"] - 62,
              f"mobile {name}: order form is a collapsed bar at the bottom ({fs['obarTop']}, {fs['obarH']})")
        pg.click("#obarToggle")
        ob = pg.evaluate("(() => { const o = document.getElementById('orderCard'); return [o.classList.contains('obar-collapsed'), document.getElementById('oplace').offsetParent !== null, document.getElementById('obarToggle').getAttribute('aria-expanded')]; })()")
        check(ob == [False, True, "true"], f"mobile {name}: tapping the bar opens the order form ({ob})")
        shot(pg, f"v340-fullscreen-order-{name}")
        pg.click("#obarToggle")
        pg.click("#chartFs")
        pg.wait_for_timeout(100)
        off = pg.evaluate("[document.querySelector('.chartbox').classList.contains('lw-fs'), document.documentElement.classList.contains('lw-fs-on'), getComputedStyle(document.getElementById('orderCard')).position]")
        check(off == [False, False, "static"], f"mobile {name}: leaving full screen restores the page ({off})")
        overflow = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        check(overflow <= 1, f"mobile {name}: no horizontal overflow ({overflow})")
        check(page_errs(errs) == [], f"mobile {name}: no page errors {page_errs(errs)[:2]}")
        ctx.close()

    # Replay + student task use the same page and controls
    ctx, pg, errs = new_page(390, touch=True)
    pg.goto(BASE + "/trade/?ex=binance&sym=BTC&tf=1h", wait_until="load")
    wait_live(pg, "binance")
    pg.click("#mode_replay")
    pg.evaluate(f"document.getElementById('rstart').value = (d => {{ const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth()+1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes()); }})(new Date({NOW - 10 * 86400000}))")
    pg.click("#rload")
    pg.wait_for_function("document.getElementById('status').textContent.indexOf('Replay') === 0 && !document.querySelector('.rbar').hidden && chart.data.length > 5", timeout=20000)
    check(pg.is_visible("#chartFs"), "mobile replay: full-screen button")
    pg.click("#chartFs")
    pg.wait_for_timeout(150)
    rb = pg.evaluate("(() => { const r = document.querySelector('.rbar'); const q = r.getBoundingClientRect(); return [!r.hidden, q.top >= 0, q.bottom <= innerHeight]; })()")
    check(rb == [True, True, True], f"mobile replay: Play / Step bar stays on screen in full screen ({rb})")
    shot(pg, "v340-replay-fullscreen-390")
    pg.click("#chartFs")
    check(page_errs(errs) == [], f"mobile replay: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # ——————————————————— every main page: phone landscape (844×390, touch) + portrait RTL ———————————————————
    PAGES = ["", "calculator/", "trade/", "journal/", "learn/", "learn/1/", "knowledge/", "knowledge/leverage/", "markets/", "news/", "pro/",
             "brokers/", "teacher/", "about/", "faq/", "storage/", "legal/", "kontakt/", "datenschutz/"]
    for (w, h, lang, tag) in ((844, 390, "", "landscape"), (844, 390, "ar/", "landscape ar"), (390, 844, "ar/", "portrait ar")):
        ctx, pg, errs = new_page(w, h, touch=True)
        bad = []
        for path in PAGES:
            errs.clear()
            pg.goto(f"{BASE}/{lang}{path}", wait_until="load")
            pg.wait_for_timeout(250)
            ov = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            rtl = pg.evaluate("document.documentElement.dir")
            if ov > 1:
                bad.append(f"{lang}{path}: overflow {ov}")
            if lang == "ar/" and rtl != "rtl":
                bad.append(f"{lang}{path}: dir={rtl}")
            if page_errs(errs):
                bad.append(f"{lang}{path}: {page_errs(errs)[0][:60]}")
        check(bad == [], f"{tag}: {len(PAGES)} pages render without overflow / page errors ({bad[:4]})")
        ctx.close()

    # ——————————————————— Markets today: same controls on the mini charts ———————————————————
    ctx, pg, errs = new_page(390, touch=True)
    pg.goto(BASE + "/markets/", wait_until="load")
    try:
        pg.wait_for_function("[...document.querySelectorAll('canvas.mini')].some(c => c._lw && c._lw.all.length > 10)", timeout=20000)
        ok = True
    except Exception:
        ok = False
    check(ok, "markets: mini charts loaded")
    if ok:
        cdp = ctx.new_cdp_session(pg)

        def touch(kind, pts):
            cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [{"x": x, "y": y, "id": i} for i, (x, y) in enumerate(pts)]})

        def attempt():
            """Cards refresh when data arrives; run the gestures on one canvas and give up on it if it is replaced."""
            pg.wait_for_timeout(800)
            h = pg.evaluate_handle("[...document.querySelectorAll('canvas.mini')].find(c => c._lw && c._lw.all.length > 10)")
            h.as_element().scroll_into_view_if_needed()
            pg.wait_for_timeout(100)
            r = h.as_element().bounding_box()
            cx, cy = r["x"] + r["width"] / 2, r["y"] + r["height"] / 2
            st = lambda: h.evaluate("c => [c.isConnected, c._lw.a, c._lw.n, c._lw.all.length]")
            n0 = st()[2]
            touch("touchStart", [(cx - 20, cy), (cx + 20, cy)])
            for k in range(1, 6):
                touch("touchMove", [(cx - 20 - 15 * k, cy), (cx + 20 + 15 * k, cy)])
            touch("touchEnd", [])
            s1 = st()
            touch("touchStart", [(cx - 60, cy)])
            for k in range(1, 8):
                touch("touchMove", [(cx - 60 + 20 * k, cy)])
            touch("touchEnd", [])
            s2 = st()
            for _ in range(2):
                touch("touchStart", [(cx, cy)]); touch("touchEnd", [])
                pg.wait_for_timeout(60)
            s3 = st()
            return h, n0, s1, s2, s3
        for _ in range(3):
            h, n0, s1, s2, s3 = attempt()
            if s3[0]:
                break
        check(s1[2] < n0, f"markets: pinch zooms the mini chart ({n0} → {s1[2]} candles)")
        check(s2[1] < s1[1], f"markets: swipe shows older candles ({s1[1]} → {s2[1]})")
        check(s3[1] == 0 and s3[2] == s3[3], f"markets: double tap resets ({s3})")
        btn = h.evaluate_handle("c => c.parentNode.querySelector('.lw-fs-btn')").as_element()
        check(btn is not None, "markets: full-screen button next to the chart")
        if btn:
            bb = btn.bounding_box()
            check(bb["width"] >= 43.5 and bb["height"] >= 43.5, f"markets: full-screen button ≥ 44 px ({bb['width']}×{bb['height']})")
            btn.click()
            pg.wait_for_timeout(150)
            fs = pg.evaluate("(() => { const c = document.querySelector('.lw-fs canvas.mini'); if (!c) return [false]; const r = c.getBoundingClientRect(); return [true, r.width, r.height, innerWidth, innerHeight]; })()")
            check(fs[0] and fs[1] >= fs[3] - 40 and fs[2] >= fs[4] * 0.6, f"markets: full screen chart fills the screen ({fs})")
            shot(pg, "v340-markets-fullscreen-390")
            pg.evaluate("document.querySelector('.lw-fs .lw-fs-btn').click()")
            check(pg.evaluate("!document.querySelector('.lw-fs') && !document.documentElement.classList.contains('lw-fs-on')"), "markets: full screen closes again")
    check(page_errs(errs) == [], f"markets: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # ——————————————————— XSS: foreign text is shown as text ———————————————————
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/trade/?ex=binance&sym=BTC", wait_until="load")
    wait_live(pg, "binance")
    # symbol search input
    pg.fill("#symSearch", XSS)
    pg.wait_for_timeout(200)
    check(pg.evaluate("!document.querySelector('#symResults img') && !window.__xss"), "xss: symbol search query is not rendered as HTML")
    # journal note (user input) → journal table and journal page
    last = pg.evaluate("chart.data[chart.data.length-1].c")
    pg.fill("#osl", f"{last * 0.97:.2f}"); pg.click("#osize"); pg.click("#oplace")
    pg.wait_for_function("acc.live.position", timeout=5000)
    pg.evaluate(f"(() => {{ Paper.closePosition(acc.live, String({last}), Date.now(), 'MANUAL'); acc.live.trades[0].note = {json.dumps(XSS)}; save(); renderAll(); }})()")
    pg.wait_for_timeout(100)
    check(pg.evaluate("!document.querySelector('#jt img') && !window.__xss"), "xss: journal note in the practice table stays text")
    pg.goto(BASE + "/journal/", wait_until="load")
    pg.wait_for_timeout(500)
    check(pg.evaluate("!document.querySelector('main img[src=x]') && !window.__xss"), "xss: journal page shows the note as text")
    ctx.close()

    # task link with HTML in title / instructions / school (link data)
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/teacher/", wait_until="load")
    code = pg.evaluate(f"""LotwiseTask.encodeTask({{ v: 1, title: {json.dumps('T ' + XSS)}, instr: {json.dumps(XSS)}, school: {json.dumps(XSS)}, color: Object.keys(LotwiseTask.COLORS)[0],
        ex: 'binance', sym: 'BTC', tf: '1h', start: {NOW - 30 * 86400000 - (NOW % 3600000)}, n: 50, cap: 10000, risk: 1, lev: 5, slReq: true, overlay: false }})""")
    pg.goto(BASE + "/trade/?task=" + code, wait_until="load")
    pg.wait_for_timeout(1500)
    shown = pg.evaluate("document.body.innerText.indexOf('onerror') >= 0")
    check(pg.evaluate("!document.querySelector('img[src=x]') && !window.__xss") and shown, "xss: task title / instructions / school from the link are shown as text")
    ctx.close()

    # exchange CSV import with HTML in the symbol and fee-coin columns (foreign file data)
    import os, tempfile
    tmpd = tempfile.mkdtemp()
    csvp = os.path.join(tmpd, "binance_xss.csv")
    with open(csvp, "w", encoding="utf-8") as fh:
        fh.write("Date(UTC),Symbol,Side,Price,Quantity,Amount,Fee,Fee Coin,Realized Profit,Quote Asset\n")
        fh.write(f"2026-11-02 08:15:00,\"{XSS}USDT\",BUY,60000,0.010,600,0.24,\"{XSS}\",0,USDT\n")
        fh.write(f"2026-11-02 10:40:00,\"{XSS}USDT\",SELL,61200,0.010,612,0.2448,USDT,12,USDT\n")
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/journal/#pro", wait_until="domcontentloaded")
    pg.wait_for_selector("#pjFile", timeout=5000)
    pg.set_input_files("#pjFile", csvp)
    pg.wait_for_timeout(500)
    if pg.query_selector("#pjDoImport"):
        pg.click("#pjDoImport"); pg.wait_for_timeout(400)
    check(pg.evaluate("!document.querySelector('img[src=x]') && !window.__xss"), "xss: exchange CSV import shows file data as text")
    imported = pg.evaluate("JSON.stringify(JSON.parse(localStorage.getItem('lw_pro_journal') || '{}'))")
    print("     csv import stored:", imported[:160])
    check(page_errs(errs) == [], f"xss: CSV import no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # news titles from the feed file
    ctx, pg, errs = new_page(1440)

    def news_json(route, req):
        try:
            resp = route.fetch()
            data = resp.json()
        except Exception:
            return route.continue_()
        items = data.get("items") if isinstance(data, dict) else None
        if isinstance(items, list) and items:
            # every item: the page filters by language and age, so the first items may not be shown at all
            for it in items:
                it["title"] = XSS + " " + str(it.get("title", ""))
                if "summary" in it:
                    it["summary"] = XSS
        return route.fulfill(response=resp, body=json.dumps(data))
    ctx.route("**/data/news.json*", news_json)
    pg.goto(BASE + "/news/", wait_until="load")
    # wait until the (injected) titles are rendered – a fixed pause was too short on slow CI runners
    try:
        pg.wait_for_function("document.body.innerText.indexOf('onerror') >= 0", timeout=15000)
    except Exception:
        pass
    pg.wait_for_timeout(300)
    check(pg.evaluate("!document.querySelector('img[src=x]') && !window.__xss && document.body.innerText.indexOf('onerror') >= 0"),
          "xss: news titles are shown as text (the injected markup is visible as text)")
    ctx.close()

    b.close()
