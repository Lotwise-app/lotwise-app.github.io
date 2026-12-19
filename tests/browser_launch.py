"""v5.0.0 launch check (feature freeze): phone layout on three devices, one-finger chart, first visit < 2 minutes.

Point 4 (Handy): iPhone SE 375×667, iPhone 15 393×852, small Android 360×640 – every main page without horizontal
overflow, every visible control (buttons, selects, inputs, tabs, menu links, checkbox labels) at least 44 × 44 px and no
two controls on top of each other; the practice chart pans with one finger and zooms back with a double tap.
Point 6 (first visit): a new visitor goes home → Practice → order with stop-loss → close → journal; every step is a
normal tap, the whole path stays far below two minutes and the trade is in the journal at the end.
"""
import os
import time

DEVICES = (("iphone-se", 375, 667), ("iphone-15", 393, 852), ("android-small", 360, 640))
PAGES = ["", "trade/", "calculator/", "learn/", "learn/1/", "pro/", "journal/", "markets/", "news/", "knowledge/", "brokers/",
         "teacher/", "storage/", "about/", "faq/", "kontakt/", "datenschutz/", "legal/"]

MEASURE = """() => {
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
    if (b.height < 43.5 || b.width < 43.5) out.small.push(name + ' ' + Math.round(b.width) + 'x' + Math.round(b.height));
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
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:120]))
        over, small, lap = [], [], []
        for p in PAGES:
            pg.goto(f"{BASE}/de/{p}", wait_until="load")
            pg.wait_for_timeout(500 if p == "trade/" else 200)
            r = pg.evaluate(MEASURE)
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

    # ——————————————————— point 6: first visit, phone (iPhone SE) ———————————————————
    for lang, loc in (("de", "de-DE"), ("ar", "ar")):
        ctx = ctx_for(375, 667, loc)
        pg = ctx.new_page()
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
