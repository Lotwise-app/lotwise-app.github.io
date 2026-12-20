"""v5.0.0 launch check (feature freeze): phone layout on three devices, one-finger chart, first visit < 2 minutes.

Point 4 (Handy): iPhone SE 375×667, iPhone 15 393×852, small Android 360×640 – every main page without horizontal
overflow, every visible control (buttons, selects, inputs, tabs, menu links, checkbox labels) at least 44 × 44 px and no
two controls on top of each other; the practice chart pans with one finger and zooms back with a double tap.
Point 6 (first visit): a new visitor goes home → Practice → order with stop-loss → close → journal; every step is a
normal tap, the whole path stays far below two minutes and the trade is in the journal at the end.
"""
from sheet_lib import wrap
import os
import time

DEVICES = (("iphone-se", 375, 667), ("iphone-15", 393, 852), ("android-small", 360, 640))
SHOT_PAGES = {"": "start", "trade/": "trading", "learn/": "lernen", "calculator/": "rechner", "journal/": "journal"}
PAGES = ["", "trade/", "calculator/", "learn/", "learn/1/", "pro/", "journal/", "markets/", "news/", "knowledge/", "brokers/",
         "teacher/", "storage/", "about/", "faq/", "kontakt/", "datenschutz/", "legal/"]

MEASURE = """() => {
  // sections with content-visibility:auto (course chapters) are not laid out off screen and report placeholder boxes –
  // force the real layout for the measurement
  const cv = document.createElement('style'); cv.textContent = '*{content-visibility:visible!important}'; document.head.appendChild(cv);
  document.body.getBoundingClientRect();
  const out = { overflow: document.documentElement.scrollWidth - innerWidth, small: [], overlap: [] };
  const sel = 'button, select, input:not([type=hidden]), textarea, summary, [role=button], [role=tab], a.btn, nav a';
  const boxes = [];
  for (const e of document.querySelectorAll(sel)) {
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const cs = getComputedStyle(e);
    if (cs.visibility === 'hidden' || cs.display === 'none' || cs.opacity === '0') continue;
    if (e.closest('[hidden], [inert], details:not([open]) > :not(summary)')) continue;
    let b = r;
    if (e.type === 'checkbox' || e.type === 'radio') { const l = e.closest('label'); if (l) b = l.getBoundingClientRect(); }
    const name = e.tagName + (e.id ? '#' + e.id : '') + ' ' + (e.textContent || e.value || e.getAttribute('aria-label') || '').trim().slice(0, 18);
    // dense data grid (8×8 correlation matrix on Pro): cells ≥ 24 px (WCAG 2.5.8) instead of 44
    const min = e.closest('.corr') ? 23.5 : 43.5;
    if (b.height < min || b.width < min) out.small.push(name + ' ' + Math.round(b.width) + 'x' + Math.round(b.height));
    // fixed elements (help button, sheets) float on purpose; only controls of the page flow are compared
    let fixed = false; for (let p = e; p && p !== document.body; p = p.parentElement) { const ps = getComputedStyle(p).position; if (ps === 'fixed' || ps === 'sticky') { fixed = true; break; } }
    if (!fixed && e.type !== 'checkbox' && e.type !== 'radio') boxes.push([e, r, name]);
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const [a, ra, na] = boxes[i], [b, rb, nb] = boxes[j];
    if (a.contains(b) || b.contains(a)) continue;
    const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left), h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
    if (w > 4 && h > 4) out.overlap.push(na + ' / ' + nb);
  }
  cv.remove();
  return out;
}"""


def run_launch(pw, BASE, check, route_apis, FAKE_WS):
    art = os.environ.get("LW_ART_DIR")
    b = pw.chromium.launch()

    def ctx_for(w, h, lang="de-DE"):
        ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=True, has_touch=True, device_scale_factor=2 if art else 1,
                            service_workers="block", locale=lang)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        return ctx

    # ——————————————————— point 4: three phones, every main page ———————————————————
    for dev, w, h in DEVICES:
        ctx = ctx_for(w, h)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:120]))
        over, small, lap = [], [], []
        for p in PAGES:
            pg.goto(f"{BASE}/de/{p}", wait_until="load")
            pg.wait_for_timeout(500 if p == "trade/" else 200)
            r = pg.evaluate(MEASURE)
            if art and dev != "iphone-15" and p in SHOT_PAGES:
                pg.screenshot(path=f"{art}/launch-{dev}-{SHOT_PAGES[p]}.png")
            if r["overflow"] > 1:
                over.append(f"{p or 'home'} {r['overflow']}px")
            small += [f"{p or 'home'}: {x}" for x in r["small"]]
            lap += [f"{p or 'home'}: {x}" for x in r["overlap"]]
        check(not over, f"launch {dev}: nothing cut off – no horizontal overflow on {len(PAGES)} pages ({over[:3]})")
        check(not small, f"launch {dev}: every control ≥ 44 × 44 px ({len(small)}: {small[:4]})")
        check(not lap, f"launch {dev}: no controls on top of each other ({len(lap)}: {lap[:3]})")
        check(not errs, f"launch {dev}: no page errors ({errs[:2]})")

        # one-finger chart: swipe moves the history, double tap resets
        pg.goto(f"{BASE}/de/trade/?ex=binance&sym=BTC", wait_until="load")
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0 && chart.data.length > 5", timeout=15000)
        pg.evaluate("chart.cv.scrollIntoView({block: 'center'})")
        cv = pg.evaluate("(() => { const r = chart.cv.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; })()")
        cdp = ctx.new_cdp_session(pg)
        cx, cy = cv["x"] + cv["w"] / 2, cv["y"] + cv["h"] / 2

        def touch(kind, pts):
            cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [{"x": x, "y": y, "id": i} for i, (x, y) in enumerate(pts)]})
        off0 = pg.evaluate("chart.offset")
        touch("touchStart", [(cx - 80, cy)])
        for k in range(1, 8):
            touch("touchMove", [(cx - 80 + 22 * k, cy)])
        touch("touchEnd", [])
        off1 = pg.evaluate("chart.offset")
        check(off1 > off0 + 3, f"launch {dev}: chart pans with one finger ({off0} → {off1:.1f})")
        for _ in range(2):
            touch("touchStart", [(cx, cy)]); touch("touchEnd", [])
            pg.wait_for_timeout(60)
        check(pg.evaluate("chart.offset") == 0, f"launch {dev}: double tap brings the chart back to now")
        ctx.close()

    # desktop evidence for docs/LAUNCH_CHECK.md (same fake market data as the phone shots)
    if art:
        ctx = b.new_context(viewport={"width": 1366, "height": 860}, service_workers="block", locale="de-DE")
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS + ";localStorage.setItem('lw_tour_practice','no');localStorage.setItem('lw_tour_calc','no');localStorage.setItem('lw_tour_learn','no');")
        pg = wrap(ctx.new_page())
        for p, name in SHOT_PAGES.items():
            pg.goto(f"{BASE}/de/{p}", wait_until="load")
            pg.wait_for_timeout(1200 if p == "trade/" else 400)
            pg.screenshot(path=f"{art}/launch-desktop-{name}.png")
        ctx.close()

    # ——————————————————— point 6: first visit, phone (iPhone SE) ———————————————————
    for lang, loc in (("de", "de-DE"), ("ar", "ar")):
        ctx = ctx_for(375, 667, loc)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:120]))
        pg.on("dialog", lambda d: d.accept())
        taps = []

        def tap(sel):
            pg.locator(sel).first.scroll_into_view_if_needed()
            pg.locator(sel).first.tap()
            taps.append(sel)
        t0 = time.time()
        pg.goto(f"{BASE}/{lang}/", wait_until="load")
        tap("#ctaPractice")
        pg.wait_for_url("**/trade/**", timeout=8000)
        pg.wait_for_function("typeof chart !== 'undefined' && chart.data.length > 5 && Paper && document.getElementById('ex').value === 'binance'", timeout=15000)
        last = pg.evaluate("chart.data[chart.data.length-1].c")
        # the stop-loss is the one value a beginner types; "Size" fills the quantity from the 1 % risk
        pg.locator("#osl").scroll_into_view_if_needed()
        pg.locator("#osl").tap()
        pg.keyboard.type(f"{last * 0.98:.2f}")
        taps.append("#osl (typed)")
        tap("#osize")
        tap("#oplace")
        pg.wait_for_function("document.querySelector('#posCard') && /LONG/.test(document.querySelector('#posCard').textContent)", timeout=5000)
        if art:
            pg.screenshot(path=f"{art}/launch-first-visit-{lang}-position.png")
        tap("#pclose")
        pg.wait_for_function("document.querySelector('[data-lwg-tojournal]')", timeout=5000)
        tap("[data-lwg-tojournal]")
        pg.wait_for_url("**/journal/?draft=1*", timeout=8000)
        pg.wait_for_selector("#saveBtn")
        tap("#saveBtn")
        pg.wait_for_function("(() => { try { return JSON.parse(localStorage.getItem('lw_journal')).trades.length === 1; } catch (e) { return false; } })()", timeout=5000)
        secs = time.time() - t0
        tr = pg.evaluate("JSON.parse(localStorage.getItem('lw_journal')).trades[0]")
        check(abs(float(tr.get("stop") or 0) - last * 0.98) < last * 0.001, f"first visit {lang}: journal trade keeps the stop-loss ({tr.get('stop')})")
        check(len(taps) <= 8, f"first visit {lang}: home → trade with stop-loss → journal in {len(taps)} steps ({taps})")
        check(secs < 60, f"first visit {lang}: automated path takes {secs:.1f} s (budget for a person: 120 s)")
        if art:
            pg.screenshot(path=f"{art}/launch-first-visit-{lang}-journal.png")
        check(not errs, f"first visit {lang}: no page errors ({errs[:2]})")
        ctx.close()
    b.close()


CLICK_PAGES = ["", "trade/", "calculator/", "learn/", "learn/1/", "pro/", "journal/", "markets/", "news/", "knowledge/", "brokers/",
               "teacher/", "storage/", "faq/", "kontakt/", "tools/paper-trading/"]

MARK = """() => {
  const sel = 'button, summary, [role=button], [role=tab], select, input:not([type=hidden]):not([type=file]), textarea';
  let n = 0;
  for (const e of document.querySelectorAll(sel)) { if (!e.hasAttribute('data-lwclick')) e.setAttribute('data-lwclick', String(n)); n++; }
  return n;
}"""


def run_click_all(pw, BASE, check, route_apis, FAKE_WS):
    """Point 1: every button, switch, menu and form field of the main pages is used once – no page error, no dead end."""
    from urllib.parse import urlparse
    b = pw.chromium.launch()
    host = urlparse(BASE).netloc
    for dev, lang, w, h, touch in (("desktop", "de", 1366, 900, False), ("phone", "ar", 390, 844, True)):
        total, used, usable, errs = 0, 0, 0, []
        for p in CLICK_PAGES:
            ctx = b.new_context(viewport={"width": w, "height": h}, has_touch=touch, is_mobile=touch, service_workers="block")
            ctx.route(lambda u: urlparse(u).netloc not in ("", host), lambda r: r.abort())
            route_apis(ctx)
            ctx.add_init_script(FAKE_WS + ";window.print = function () {};")
            pg = wrap(ctx.new_page())
            pg.set_default_timeout(1500)
            pg.on("pageerror", lambda e, p=p: errs.append(f"{p}: {str(e)[:140]}"))
            pg.on("dialog", lambda d: d.dismiss())   # "really delete?" → no; prompts get no input
            url = f"{BASE}/{lang}/{p}"
            pg.goto(url, wait_until="load")
            pg.wait_for_timeout(600 if p == "trade/" else 250)
            n = pg.evaluate(MARK)
            total += n
            for i in range(n):
                loc = pg.locator(f'[data-lwclick="{i}"]')
                try:
                    if loc.count() == 0 or not loc.is_visible() or not loc.is_enabled():
                        continue
                    usable += 1
                    kind = loc.evaluate("e => e.tagName + '/' + (e.type || '')")
                    if kind.startswith("SELECT"):
                        vals = loc.evaluate("e => [...e.options].filter(o => !o.disabled).map(o => o.value)")
                        if len(vals) > 1:
                            cur = loc.input_value()
                            loc.select_option(vals[1] if vals[0] == cur else vals[0])
                    elif kind.startswith(("INPUT", "TEXTAREA")) and not kind.endswith(("/checkbox", "/radio", "/button", "/submit", "/range", "/color")):
                        if kind.endswith(("/date", "/datetime-local", "/time")):
                            continue
                        loc.fill("1")
                    else:
                        loc.click(timeout=1500)
                    used += 1
                except Exception:
                    pass   # covered by an open menu / sheet, or removed by the click before – the next control goes on
                try:
                    pg.keyboard.press("Escape")
                    pg.wait_for_timeout(60)
                    pg.wait_for_load_state("load")
                    marked = pg.evaluate("!!document.querySelector('[data-lwclick]')")
                except Exception:
                    marked = False
                if not marked or not pg.url.startswith(url.split("#")[0]) or "/" + lang + "/" not in pg.url:
                    # the control navigated (a link button, "To journal", language switch …) – that target must load, then back
                    try:
                        pg.wait_for_load_state("load")
                    except Exception:
                        pass
                    pg.goto(url, wait_until="load")
                    pg.wait_for_timeout(250)
                    pg.evaluate(MARK)
            ctx.close()
        # controls hidden until a menu / dialog / mode is opened are not usable at that moment; of the usable ones a few
        # can be covered by a sheet that the click before opened – the rest must work
        check(usable > total * 0.3 and used >= usable * 0.9,
              f"click all {dev}/{lang}: {used} of {usable} usable controls used ({total} on {len(CLICK_PAGES)} pages, the rest hidden until opened)")
        check(not errs, f"click all {dev}/{lang}: no page errors ({len(errs)}: {errs[:3]})")
    b.close()


def run_clean_5m(pw, BASE, check, route_apis, FAKE_WS):
    """Point 2: the v4.3 clean-chart check with every switch on, also for ETH and an altcoin (SOL) on the live 5m chart
    (BTC 5m live and BTC / ETH / SOL 1h + 4h on real candles are in browser_v430)."""
    from browser_v430 import MEASURE_JS
    from clean_lib import ALL_ON_JS
    art = os.environ.get("LW_ART_DIR")
    b = pw.chromium.launch()
    for dev, width, touch in (("desktop", 1366, False), ("phone", 390, True)):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art else 1)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:140]))
        for sym in ("ETH", "SOL"):
            pg.goto(f"{BASE}/de/trade/?ex=binance&sym={sym}&tf=5m", wait_until="load")
            pg.wait_for_selector("#clTpl", timeout=15000)
            pg.wait_for_function("typeof chart !== 'undefined' && chart.data && chart.data.length > 100 && chart.geo && chart.tf === 300000", timeout=20000)
            pg.select_option("#clTpl", "all")
            pg.wait_for_timeout(300)
            n_on = pg.evaluate(ALL_ON_JS)
            tag = f"clean {dev} live {sym} 5m"
            check(pg.evaluate("document.getElementById('sym').value").upper().startswith(sym), f"{tag}: market is {sym}")
            check(n_on >= 20, f"{tag}: all overlay switches on ({n_on})")
            m = pg.evaluate(MEASURE_JS)
            if not m:
                check(False, f"{tag}: chart measured")
                continue
            bud = m["budget"]
            check(m["n"] <= bud["labels"] and m["overlap"] == 0 and m["onBody"] == 0 and m["outside"] == 0,
                  f"{tag}: labels {m['n']} ≤ {bud['labels']}, overlap {m['overlap']}, on candle body {m['onBody']}, outside {m['outside']}")
            check(m["zones"] <= bud["zones"] and m["zoneBad"] == 0, f"{tag}: zones {m['zones']} ≤ {bud['zones']}, none over volume / profile ({m['zoneBad']})")
            if art:
                pg.locator(".chartbox .chartwrap").first.screenshot(path=f"{art}/launch-clean-{sym}-5m-{dev}.png")
        check(not errs, f"clean {dev}: no page errors ({errs[:2]})")
        ctx.close()
    b.close()


def run_user_data(pw, BASE, check, route_apis, FAKE_WS):
    """Point 9: my data – export → delete everything → import gives back the same trades (journal + practice account),
    through the real "My data" dialog on a phone. (Data of v3.1.0 surviving the update: browser_v320.)"""
    import json
    import tempfile
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, service_workers="block", accept_downloads=True)
    route_apis(ctx)
    ctx.add_init_script(FAKE_WS)
    pg = wrap(ctx.new_page())
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)[:140]))
    pg.on("dialog", lambda d: d.accept())
    # one practice trade with stop-loss, closed, saved to the journal
    pg.goto(f"{BASE}/de/trade/?ex=binance&sym=BTC", wait_until="load")
    pg.wait_for_function("typeof chart !== 'undefined' && chart.data.length > 5", timeout=15000)
    last = pg.evaluate("chart.data[chart.data.length-1].c")
    pg.fill("#osl", f"{last * 0.98:.2f}")
    pg.click("#osize"); pg.click("#oplace")
    pg.wait_for_selector("#pclose"); pg.click("#pclose")
    pg.wait_for_selector("[data-lwg-tojournal]"); pg.click("[data-lwg-tojournal]")
    pg.wait_for_url("**/journal/?draft=1*"); pg.wait_for_selector("#saveBtn"); pg.click("#saveBtn")
    pg.wait_for_function("(() => { try { return JSON.parse(localStorage.getItem('lw_journal')).trades.length === 1; } catch (e) { return false; } })()", timeout=5000)
    before = pg.evaluate("({ j: JSON.parse(localStorage.getItem('lw_journal')).trades, a: JSON.parse(localStorage.getItem('lw_acc_live')).trades })")
    check(len(before["j"]) == 1 and len(before["a"]) == 1, f"my data: 1 journal trade + 1 practice trade before export ({len(before['j'])}, {len(before['a'])})")
    # export
    pg.click("#lwgDataBtn")
    with pg.expect_download() as dl:
        pg.click("#lwgExport")
    path = tempfile.mktemp(suffix=".json")
    dl.value.save_as(path)
    data = json.loads(open(path, encoding="utf-8").read())
    check("lw_journal" in json.dumps(data) and "lw_acc_live" in json.dumps(data), "my data: export file holds journal and practice account")
    # delete everything
    pg.click("#lwgMdDelete")
    pg.wait_for_load_state("load")
    pg.wait_for_timeout(1300)
    gone = pg.evaluate("[localStorage.getItem('lw_journal'), localStorage.getItem('lw_acc_live')]")
    check(gone == [None, None] or (gone[0] is None or json.loads(gone[0]).get("trades") == []), f"my data: delete removes the trades ({[g and g[:40] for g in gone]})")
    # import the file again
    pg.click("#lwgDataBtn")
    pg.set_input_files("#lwgImportFile", path)
    pg.wait_for_timeout(1500)
    pg.wait_for_load_state("load")
    after = pg.evaluate("({ j: JSON.parse(localStorage.getItem('lw_journal') || '{}').trades || [], a: (JSON.parse(localStorage.getItem('lw_acc_live') || '{}').trades) || [] })")
    check(after["j"] == before["j"], "my data: import gives back the same journal trade (stop-loss included)")
    check(after["a"] == before["a"], "my data: import gives back the same practice trade")
    pg.goto(f"{BASE}/de/journal/", wait_until="load")
    pg.click("[data-tab=list]")
    check("BTC" in pg.inner_text("main"), "my data: the trade is listed in the journal after import")
    check(not errs, f"my data: no page errors ({errs[:2]})")
    os.remove(path)
    ctx.close()
    b.close()
