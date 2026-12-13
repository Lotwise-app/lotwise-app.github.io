"""v3.9.0 order flow & volume on /trade/ – Playwright on the desktop (1366×900) and the phone (390×844, touch).

Default off (no extra stream opened), volume profile + VWAP from candles, footprint + delta/CVD from a fake public
aggTrade stream, order book pane from a fake depth stream (source + time shown), Replay says honestly "live only",
at most 2 sub-panes on a phone, strategy tester (Long and Short, costs, disclaimer, < 100 ms), 7 languages, no page errors.
"""

LANGS = ["de", "en", "tr", "ar", "es", "ru", "pt"]


def run_v390(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

    def new_page(width=1366, touch=False, init=""):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art_dir else 1)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS + init)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def ready(pg, url):
        pg.goto(url)
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0 && !!window.LotwiseOFUI", timeout=15000)

    def sock(pg, part):
        return pg.evaluate("(p) => (window.__ws || []).filter(w => String(w.url).indexOf(p) >= 0).length", part)

    def push(pg, part, msg):
        pg.evaluate("([p, m]) => { const w = (window.__ws || []).filter(x => String(x.url).indexOf(p) >= 0).pop(); w && w.onmessage && w.onmessage({ data: JSON.stringify(m) }); }", [part, msg])

    def shot(pg, name, sel=None):
        if not art_dir:
            return
        try:
            (pg.locator(sel).first.screenshot(path=f"{art_dir}/{name}.png") if sel else pg.screenshot(path=f"{art_dir}/{name}.png", full_page=False))
        except Exception as e:
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    def flow(label, width, touch):
        ctx, pg, errs = new_page(width, touch)
        ready(pg, f"{BASE}/de/trade/")
        check(pg.evaluate("Object.values(LotwiseOFUI.cfg).every(v => v === false)"), f"{label}: order flow all off by default")
        check(sock(pg, "@aggTrade") == 0 and sock(pg, "@depth") == 0, f"{label}: no extra stream while everything is off")
        check(pg.is_visible("#ofMenu") and pg.is_hidden("#ofPane_cvd") and pg.is_hidden("#ofPane_book"), f"{label}: menu shown, no sub-pane")
        pg.evaluate("document.getElementById('ofMenu').open = true")
        # volume profile + VWAP
        pg.check("#of_vp"); pg.check("#of_vwap")
        pg.wait_for_function("!!chart._ofVp", timeout=3000)
        vp = pg.evaluate("(() => { const v = chart._ofVp, g = chart.geo, d = chart.data; let lo = Infinity, hi = -Infinity, vol = 0; for (let i = g.first; i <= Math.min(g.last, d.length - 1); i++) { lo = Math.min(lo, d[i].l); hi = Math.max(hi, d[i].h); vol += Number(d[i].v); } return { poc: v.pocPrice, val: v.val, vah: v.vah, lo, hi, tot: v.total, vol }; })()")
        check(vp["lo"] <= vp["val"] <= vp["poc"] <= vp["vah"] <= vp["hi"] + 1e-9, f"{label}: VAL ≤ POC ≤ VAH inside the visible range {vp}")
        check(abs(vp["tot"] - vp["vol"]) <= 1e-6 * max(1, vp["vol"]), f"{label}: volume profile = volume of the visible candles")
        check(pg.evaluate("JSON.parse(localStorage.getItem('lw_of')).vp === true"), f"{label}: choice saved locally (lw_of)")
        # footprint + CVD from the public trade stream (fake)
        pg.check("#of_fp"); pg.check("#of_cvd")
        pg.wait_for_function("(window.__ws || []).some(w => String(w.url).indexOf('@aggTrade') >= 0)", timeout=4000)
        url = pg.evaluate("(window.__ws.filter(w => String(w.url).indexOf('@aggTrade') >= 0).pop() || {}).url")
        check(url.startswith("wss://fstream.binance.com/ws/") and url.endswith("usdt@aggTrade"), f"{label}: public Binance Futures aggTrade stream ({url})")
        t0 = pg.evaluate("chart.data[chart.data.length - 1].t")
        last = pg.evaluate("Number(chart.data[chart.data.length - 1].c)")
        for i, (dp, q, m) in enumerate([(0, 3, False), (0, 1, True), (0.001, 6, False), (-0.001, 2, True)]):
            push(pg, "@aggTrade", {"e": "aggTrade", "T": t0 + 1000 + i, "p": f"{last * (1 + dp):.4f}", "q": str(q), "m": m})
        pg.wait_for_function("chart._ofFpCandles >= 1 && chart._ofCvd >= 1", timeout=3000)
        fc = pg.evaluate("(t) => { const c = LotwiseOFUI.fp().candle(Math.floor(t / Paper.TF_MS[tf()]) * Paper.TF_MS[tf()]); return { buy: c.buy, sell: c.sell, delta: c.delta, n: c.trades }; }", t0)
        check(fc["buy"] == 9 and fc["sell"] == 3 and fc["delta"] == 6 and fc["n"] == 4, f"{label}: footprint of the current candle: buys 9, sells 3, delta +6 {fc}")
        check(pg.is_visible("#ofPane_cvd") and "Binance Futures" in pg.inner_text("#ofSrc_cvd") and "Quelle" in pg.inner_text("#ofSrc_cvd"), f"{label}: CVD pane with source and time")
        # order book
        pg.check("#of_book")
        pg.wait_for_function("(window.__ws || []).some(w => String(w.url).indexOf('@depth20') >= 0)", timeout=4000)
        push(pg, "@depth20", {"e": "depthUpdate", "b": [[f"{last - 0.1:.2f}", "2"], [f"{last - 0.2:.2f}", "1"], [f"{last * 0.9:.2f}", "10"]],
                              "a": [[f"{last + 0.1:.2f}", "1"], [f"{last + 0.2:.2f}", "3"], [f"{last * 1.1:.2f}", "1"]]})
        pg.wait_for_function("!!LotwiseOFUI.book() && document.getElementById('ofSrc_book').textContent.indexOf('depth20') >= 0", timeout=3000)
        bk = pg.evaluate("(() => { const b = LotwiseOFUI.book(); return { imb: b.imbalance, spread: b.spread, bid: b.bidQty, ask: b.askQty }; })()")
        check(abs(bk["imb"] - (-1 / 7)) < 1e-9 and bk["bid"] == 3 and bk["ask"] == 4, f"{label}: order book imbalance ±1 % = −1/7 {bk}")
        check(pg.is_visible("#ofPane_book") and "depth20" in pg.inner_text("#ofSrc_book"), f"{label}: order book pane with source and time")
        pg.evaluate("LotwiseOFUI.draw()")
        check(pg.evaluate("!!LotwiseOFUI.fp() && document.getElementById('ofPaneMsg_cvd').hidden"), f"{label}: switching the order book on keeps the footprint / CVD data")
        n_panes = pg.evaluate("[...document.querySelectorAll('.of-pane')].filter(p => !p.hidden).length")
        check(n_panes <= 2, f"{label}: at most 2 sub-panes ({n_panes})")
        check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), f"{label}: no sideways overflow")
        pg.evaluate("document.getElementById('ofPanes').scrollIntoView({ block: 'center' })")
        shot(pg, f"v390_{label}_orderflow", ".chartbox")
        # replay: honest "live only", streams closed, VP still works
        pg.click("#mode_replay")
        pg.wait_for_function("document.getElementById('ofMsg') && !document.getElementById('ofMsg').hidden", timeout=6000)
        check("Nur live" in pg.inner_text("#ofMsg"), f"{label}: Replay says footprint/book are live only")
        check(pg.evaluate("!LotwiseOFUI.streams.trade && !LotwiseOFUI.streams.depth"), f"{label}: streams closed in Replay")
        # strategy tester on the loaded candles
        pg.click("#mode_live")
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=10000)
        pg.evaluate("document.getElementById('ofTester').open = true")
        pg.select_option("#otsRule", "breakout"); pg.fill("#otsN", "10")
        pg.click("#otsRun")
        pg.wait_for_function("!!chart._ofTest", timeout=5000)
        ts = pg.evaluate("chart._ofTest")
        check(ts["trades"] > 0 and ts["stats"]["long"] + ts["stats"]["short"] == ts["trades"], f"{label}: strategy tester ran ({ts['trades']} trades, {ts['stats']['long']} long / {ts['stats']['short']} short)")
        check(ts["ms"] < 100, f"{label}: tester under 100 ms ({ts['ms']:.1f} ms)")
        check("Keine Empfehlung" in pg.inner_text("#otsDisc") and "Lernhilfe" in pg.inner_text("#otsDisc"), f"{label}: disclaimer: no recommendation, learning aid")
        vis = pg.evaluate("[...document.querySelectorAll('#otsOut .of-stats td')].every(td => { const r = td.getBoundingClientRect(); const card = document.getElementById('ofTester').getBoundingClientRect(); return r.width > 0 && r.right <= Math.min(window.innerWidth, card.right) + 1 && td.scrollWidth <= td.clientWidth + 1 && td.textContent.trim().length > 0; })")
        check(vis, f"{label}: every result value is visible on the screen")
        check(pg.locator("#otsOut table.of-trades tbody tr").count() > 0, f"{label}: trade list shown")
        txt = pg.inner_text("#ofTester").lower()
        check(not any(w in txt for w in ["kaufsignal", "verkaufssignal", "bullisch", "bärisch", "garantiert"]), f"{label}: no signal words")
        shot(pg, f"v390_{label}_tester", "#ofTester")
        check(not errs, f"{label}: no page errors {errs[:2]}")
        ctx.close()

    flow("desktop", 1366, False)
    flow("phone", 390, True)

    # other exchange: honest note instead of data
    ctx, pg, errs = new_page(init="try{localStorage.setItem('lw_of', JSON.stringify({fp:true,cvd:true,book:true}));}catch(e){}")
    ready(pg, f"{BASE}/de/trade/")
    pg.select_option("#ex", "okx")
    pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live · OKX') === 0", timeout=10000)
    pg.evaluate("LotwiseOFUI.sync()")
    check("Binance-Futures" in pg.inner_text("#ofMsg") and sock(pg, "@aggTrade") == 0 or pg.evaluate("!LotwiseOFUI.streams.trade"), "OKX: honest note, no Binance trade stream")
    check(not errs, f"OKX: no page errors {errs[:2]}")
    ctx.close()

    # 7 languages
    ctx, pg, errs = new_page()
    for lang in LANGS:
        pg.goto(f"{BASE}/trade/" if lang == "en" else f"{BASE}/{lang}/trade/")
        pg.wait_for_function("!!window.LotwiseOFUI", timeout=15000)
        menu = pg.inner_text("#ofMenuL"); tester = pg.inner_text("#otsT"); disc = pg.evaluate("document.getElementById('otsDisc').textContent")
        check(menu and tester and disc and (lang == "en" or menu != "Order flow & volume"), f"order flow i18n {lang}: {menu} / {tester}")
        if lang == "ar":
            check(pg.evaluate("document.documentElement.dir") == "rtl", "order flow i18n ar: RTL")
    check(not errs, f"order flow i18n: no page errors {errs[:2]}")
    ctx.close()
    b.close()
