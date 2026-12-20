"""v3.9.0 order flow & volume on /trade/ – Playwright on the desktop (1366×900) and the phone (390×844, touch).

Default off (no extra stream opened), volume profile + VWAP from candles, footprint + delta/CVD from a fake public
aggTrade stream, order book pane from a fake depth stream (source + time shown), Replay says honestly "live only",
at most 2 sub-panes on a phone, strategy tester (Long and Short, costs, disclaimer, < 100 ms), 7 languages, no page errors.
"""
from sheet_lib import wrap

LANGS = ["de", "en", "tr", "ar", "es", "ru", "pt"]


def run_v390(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

    def new_page(width=1366, touch=False, init=""):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art_dir else 1)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS + init)
        pg = wrap(ctx.new_page())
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

    # v4.3.0: OKX order flow over the public OKX WebSocket (trades + books), contract size from data/symbols.json
    ctx, pg, errs = new_page(init="try{localStorage.setItem('lw_of', JSON.stringify({fp:true,cvd:true,book:true}));}catch(e){}")
    ready(pg, f"{BASE}/de/trade/")
    pg.select_option("#ex", "okx")
    pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live · OKX') === 0", timeout=10000)
    sub_js = "(ch) => (window.__ws || []).filter(w => String(w.url).indexOf('ws.okx.com') >= 0 && (w.sent || []).some(m => String(m).indexOf('\"channel\":\"' + ch + '\"') >= 0))"
    try:
        pg.wait_for_function(f"({sub_js})('trades').length > 0 && ({sub_js})('books').length > 0", timeout=8000)
        subbed = True
    except Exception:
        subbed = False
    check(subbed, "OKX: public trades + books subscriptions sent (no key, no login)")
    feeds = pg.evaluate("[LotwiseOFUI.streams.trade && LotwiseOFUI.streams.trade.__feed, LotwiseOFUI.streams.depth && LotwiseOFUI.streams.depth.__feed, String(LotwiseOFUI.streams.trade && LotwiseOFUI.streams.trade.url)]")
    check(feeds[0] == "OKX" and feeds[1] == "OKX" and "ws.okx.com" in feeds[2], f"OKX: open streams are OKX's, not Binance's ({feeds})")
    ct = pg.evaluate("(() => { const s = LotwiseSymbols.current(); const p = s && s.perp('okx', document.getElementById('sym').value); return p ? Number(p.contract) : null; })()")
    check(ct and ct > 0, f"OKX: contract size known from the pair list ({ct})")
    px = pg.evaluate("chart.data[chart.data.length-1].c")
    now = pg.evaluate("Date.now()")
    msg_t = {"arg": {"channel": "trades", "instId": "BTC-USDT-SWAP"}, "data": [{"px": str(px), "sz": "300", "side": "buy", "ts": str(now)}, {"px": str(px), "sz": "100", "side": "sell", "ts": str(now + 1)}]}
    msg_b = {"arg": {"channel": "books", "instId": "BTC-USDT-SWAP"}, "action": "snapshot", "data": [{"bids": [[str(px * (1 - i * 0.0005)), "500", "0", "1"] for i in range(1, 21)], "asks": [[str(px * (1 + i * 0.0005)), "400", "0", "1"] for i in range(1, 21)]}]}
    pg.evaluate("([js, t, b]) => { const f = eval(js); const w1 = f('trades').pop(), w2 = f('books').pop(); w1.onmessage({ data: JSON.stringify(t) }); w2.onmessage({ data: JSON.stringify(b) }); }", [sub_js, msg_t, msg_b])
    pg.wait_for_timeout(300)
    d = pg.evaluate("(() => { const fp = LotwiseOFUI.fp(), c = fp ? fp.cvd() : []; return { n: c.length, delta: c.length ? c[c.length-1].delta : null, book: !!LotwiseOFUI.book(), src: document.getElementById('ofSrc_cvd').textContent, src2: document.getElementById('ofSrc_book').textContent, msg: document.getElementById('ofMsg').textContent }; })()")
    check(d["n"] >= 1 and abs(d["delta"] - (300 - 100) * ct) < 1e-9, f"OKX: delta in coins = (300 − 100) contracts × {ct} ({d})")
    check(d["book"] and "OKX" in d["src"] and "OKX" in d["src2"] and "Quelle" in d["src"], f"OKX: CVD + order book panes with source OKX and time ({d['src']} / {d['src2']})")
    check(not d["msg"], f"OKX: no 'not available' note ({d['msg']})")
    shot(pg, "v430_okx_orderflow", ".chartbox")
    check(not errs, f"OKX: no page errors {errs[:2]}")
    # MEXC: no usable public stream (compressed frames) → honest note, no stream
    pg.select_option("#ex", "mexc")
    pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live · MEXC') === 0", timeout=10000)
    pg.evaluate("LotwiseOFUI.sync()")
    note = pg.inner_text("#ofMsg")
    check("MEXC" in note and "nicht verfügbar" in note and not pg.evaluate("LotwiseOFUI.streams.trade"), f"MEXC: honest note, no stream ({note[:90]})")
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


def run_v390_pro(pw, BASE, check, route_pro, art_dir=None):
    """/pro/ options (Deribit, faked) + macro card (data/macro.json): desktop + phone, 7 languages, honest 'unavailable'."""
    import json, datetime
    MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
    today = datetime.datetime.now(datetime.timezone.utc)

    def inst(cur, days, strike, typ):
        d = today + datetime.timedelta(days=days)
        return f"{cur}-{d.day}{MON[d.month - 1]}{d.year % 100:02d}-{strike}-{typ}"

    def book(cur):
        base = 100000 if cur == "BTC" else 4000
        st = [int(base * 0.9), base, int(base * 1.1)]
        rows = []
        for days in (3, 30):
            for i, s in enumerate(st):
                rows.append({"instrument_name": inst(cur, days, s, "C"), "open_interest": [10, 20, 30][i], "mark_iv": 50 + i, "underlying_price": base + 500, "volume": 1})
                rows.append({"instrument_name": inst(cur, days, s, "P"), "open_interest": [15, 10, 5][i], "mark_iv": 52 + i, "underlying_price": base + 500, "volume": 1})
        return rows  # calls 60 + 60 = 120, puts 30 + 30 = 60 → PCR 0.50

    state = {"deribit_fail": False, "macro": None, "deribit_calls": 0}

    def deribit(route, req):
        state["deribit_calls"] += 1
        if state["deribit_fail"]:
            return route.fulfill(status=503, body="")
        cur = "ETH" if "currency=ETH" in req.url else "BTC"
        route.fulfill(status=200, content_type="application/json", body=json.dumps({"jsonrpc": "2.0", "result": book(cur)}))

    MACRO = {"version": 1, "generatedAt": "2026-12-12T06:17:00.000Z", "series": [
        {"id": "us10y", "unit": "pct", "freq": "daily", "source": "FRED (St. Louis Fed)", "sourceUrl": "https://fred.stlouisfed.org/series/DGS10", "yoy": False,
         "date": "2026-12-11", "value": 4.21, "prevDate": "2026-12-10", "prev": 4.18, "fetchedAt": "2026-12-12T06:17:00.000Z"},
        {"id": "uscpi", "unit": "pct", "freq": "monthly", "source": "FRED (St. Louis Fed)", "sourceUrl": "https://fred.stlouisfed.org/series/CPIAUCSL", "yoy": True,
         "date": "2026-10-01", "value": 2.9, "prevDate": "2026-09-01", "prev": 3.0, "fetchedAt": "2026-12-12T06:17:00.000Z"},
        {"id": "ecbdfr", "unit": "pct", "freq": "event", "source": "ECB Data Portal", "sourceUrl": "https://data.ecb.europa.eu/data/datasets/FM/FM.B.U2.EUR.4F.KR.DFR.LEV", "yoy": False,
         "date": "2026-12-12", "value": 2.0, "prevDate": "2026-12-11", "prev": 2.0, "fetchedAt": "2026-12-12T06:17:00.000Z"}]}

    def macro(route, req):
        if state["macro"] is None:
            # an empty file, as committed before the first job run (the real file is filled by the daily job now)
            return route.fulfill(status=200, content_type="application/json", body=json.dumps({"version": 1, "generatedAt": None, "series": []}))
        route.fulfill(status=200, content_type="application/json", body=json.dumps(state["macro"]))

    b = pw.chromium.launch()

    def page(width, touch, lang=""):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art_dir else 1)
        route_pro(ctx)
        ctx.route("https://www.deribit.com/**", deribit)
        ctx.route("**/data/macro.json", macro)
        pg = wrap(ctx.new_page())
        errs, csp = [], []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: csp.append(m.text) if "Content Security Policy" in m.text or "Refused to" in m.text else None)
        pg.goto(f"{BASE}/{lang}pro/", wait_until="domcontentloaded")
        pg.wait_for_function("!!window.LotwiseProExtra", timeout=20000)
        return ctx, pg, errs, csp

    def wait_opt(pg):
        pg.wait_for_function("!document.querySelector('#optBody .lw-state-loading')", timeout=20000)

    def wait_macro(pg):
        pg.wait_for_function("!document.querySelector('#macroBody .lw-state-loading')", timeout=20000)

    SIGNAL = ["bullish", "bearish", "bullisch", "bärisch", "kaufsignal", "verkaufssignal", "buy signal", "sell signal", "kaufen!", "empfehlung:"]

    for label, width, touch in [("desktop", 1366, False), ("phone", 390, True)]:
        state["macro"] = MACRO; state["deribit_fail"] = False
        ctx, pg, errs, csp = page(width, touch, "de/")
        wait_opt(pg); wait_macro(pg)
        o = pg.evaluate("""() => ({
            h: document.querySelector('#options h2').textContent, toc: [...document.querySelectorAll('nav.toc a')].map(a => a.getAttribute('href')),
            pcr: (document.getElementById('optPcr') || {}).textContent, rows: document.querySelectorAll('#optTable tbody tr').length,
            src: (document.querySelector('#optBody .src') || {}).textContent || '', note: (document.querySelector('#optBody .note') || {}).textContent || '',
            mp: [...document.querySelectorAll('#optTable tbody tr')].map(r => r.children[3].textContent),
            mrows: [...document.querySelectorAll('#macroTable tbody tr')].map(r => r.dataset.id),
            m10: (document.querySelector('#macroTable tr[data-id=us10y]') || {}).textContent || '',
            mlink: (document.querySelector('#macroTable tr[data-id=us10y] a') || {}).href || '',
            cpi: (document.querySelector('#macroTable tr[data-id=uscpi]') || {}).textContent || '',
            text: (document.getElementById('options').textContent + document.getElementById('macro').textContent).toLowerCase(),
            ow: document.documentElement.scrollWidth - document.documentElement.clientWidth })""")
        check(o["h"].startswith("Optionen (Deribit)"), f"v3.9 pro {label}: options card in German ({o['h']!r})")
        check("#options" in o["toc"] and "#macro" in o["toc"], f"v3.9 pro {label}: section links for options + macro")
        check(o["pcr"] == "0,50", f"v3.9 pro {label}: put/call ratio = 60/120 = 0,50 ({o['pcr']!r})")
        check(o["rows"] == 2, f"v3.9 pro {label}: one row per future expiry ({o['rows']})")
        check(all("100.000" in m for m in o["mp"]), f"v3.9 pro {label}: max pain per expiry = 100.000 ({o['mp']})")
        check("Deribit" in o["src"] and "Stand" in o["src"], f"v3.9 pro {label}: options source + time ({o['src'][:60]!r})")
        check("keine Prognose" in o["note"], f"v3.9 pro {label}: 'no forecast' note on options")
        check(o["mrows"] == ["us10y", "uscpi", "ecbdfr"], f"v3.9 pro {label}: macro rows in fixed order ({o['mrows']})")
        check("4,21 %" in o["m10"] and "2026-12-11" in o["m10"] and "FRED" in o["m10"] and "4,18 %" in o["m10"], f"v3.9 pro {label}: macro value, date, source, previous")
        check(o["mlink"].startswith("https://fred.stlouisfed.org/"), f"v3.9 pro {label}: macro source link")
        check("ggü. Vorjahr" in o["cpi"], f"v3.9 pro {label}: CPI marked as year-over-year change")
        check(not any(w in o["text"] for w in SIGNAL), f"v3.9 pro {label}: no signal / rating words")
        check(o["ow"] <= 1, f"v3.9 pro {label}: no horizontal overflow ({o['ow']})")
        pg.click("#options .seg button[data-cur=ETH]")
        wait_opt(pg)
        e = pg.evaluate("() => [...document.querySelectorAll('#optTable tbody tr')].map(r => r.children[3].textContent)")
        check(len(e) == 2 and all("4.000" in m for m in e), f"v3.9 pro {label}: ETH switch → ETH strikes ({e})")
        pg.click("#options .seg button[data-cur=BTC]"); wait_opt(pg)
        if art_dir:
            for sid in ("options", "macro"):
                try: pg.locator("#" + sid).screenshot(path=f"{art_dir}/v390_pro_{sid}_{label}.png")
                except Exception as ex: print("  (screenshot skipped:", sid, str(ex)[:80], ")")
        check(not errs, f"v3.9 pro {label}: no page errors ({errs[:2]})")
        check(not csp, f"v3.9 pro {label}: no CSP violations ({csp[:2]})")
        ctx.close()

    # Honest failure: Deribit blocked, macro file still empty (as committed before the first job run).
    state["deribit_fail"] = True; state["macro"] = None
    ctx, pg, errs, csp = page(390, True, "de/")
    wait_opt(pg); wait_macro(pg)
    u = pg.evaluate("() => [document.getElementById('optBody').textContent, document.getElementById('macroBody').textContent]")
    check("Daten gerade nicht verfügbar" in u[0], f"v3.9 pro: Deribit blocked → 'Daten gerade nicht verfügbar' ({u[0][:60]!r})")
    check("Daten gerade nicht verfügbar" in u[1] and "GitHub" in u[1], f"v3.9 pro: macro without data → honest 'unavailable' + job note")
    check(not errs and not csp, "v3.9 pro: failure path without page/CSP errors")
    ctx.close()

    # 7 languages (ar RTL).
    state["deribit_fail"] = False; state["macro"] = MACRO
    import importlib
    heads = {}
    for lang in ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]:
        ctx, pg, errs, csp = page(1366, False, lang)
        wait_opt(pg); wait_macro(pg)
        r = pg.evaluate("() => [document.querySelector('#options h2 span').textContent, document.querySelector('#macro h2 span').textContent, document.documentElement.dir, document.querySelector('#macroTable tr[data-id=us10y] td').textContent]")
        heads[lang or "en/"] = r
        check(not errs, f"v3.9 pro {lang or 'en/'}: no page errors")
        ctx.close()
    check(len(set(h[0] for h in heads.values())) >= 6, f"v3.9 pro: options heading translated ({[h[0] for h in heads.values()]})")
    check(len(set(h[3] for h in heads.values())) == 7, "v3.9 pro: macro row label differs in all 7 languages")
    check(heads["ar/"][2] == "rtl" and "الخيارات" in heads["ar/"][0], f"v3.9 pro ar: RTL + Arabic heading ({heads['ar/']})")
    # Course stage 9 "Order flow & volume": 4 lessons with own figures (Long + Short), stage test, no overflow.
    for label, width, touch in [("desktop", 1366, False), ("phone", 390, True)]:
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art_dir else 1)
        pg = wrap(ctx.new_page()); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(f"{BASE}/de/learn/9/", wait_until="domcontentloaded")
        pg.wait_for_selector("#learnRoot article", timeout=20000)
        r = pg.evaluate("""() => ({
            ids: [...document.querySelectorAll('#learnRoot article[id^="ch-9-"]')].map(a => a.id),
            figs: [...document.querySelectorAll('#learnRoot article[id^="ch-9-"] .duo .fig svg')].length,
            h1: (document.querySelector('h1[data-stage-head]') || document.querySelector('#learnRoot h1') || {}).textContent || '',
            ow: document.documentElement.scrollWidth - document.documentElement.clientWidth })""")
        # v4.2.0: stage 9 has 12 lessons (9.5–9.12 added)
        check(r["ids"] == ["ch-9-%d" % i for i in range(1, 13)], f"v3.9 learn/9 {label}: lessons 9.1–9.12 ({r['ids']})")
        check(r["figs"] == 24, f"v3.9 learn/9 {label}: Long + Short figure per lesson ({r['figs']})")
        check("Order Flow" in r["h1"], f"v3.9 learn/9 {label}: stage title ({r['h1']!r})")
        check(r["ow"] <= 1, f"v3.9 learn/9 {label}: no horizontal overflow ({r['ow']})")
        check(not errs, f"v3.9 learn/9 {label}: no page errors ({errs[:2]})")
        if art_dir:
            try: pg.locator("#ch-9-1").screenshot(path=f"{art_dir}/v390_learn9_{label}.png")
            except Exception as ex: print("  (screenshot skipped:", str(ex)[:80], ")")
        ctx.close()
    b.close()

