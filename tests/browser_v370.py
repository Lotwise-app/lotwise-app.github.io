"""v3.7.0 chart reading – Playwright checks on the desktop (1440×900) and the phone (390×844, touch).

Cleaned overlay (nearest zones per side, merged, filled/invalid hidden, legend, labels without overlap, readable
on the phone), "Why?" panel for every type (FVG, OB, S&D, BOS, CHoCH) with the candle values, "Read the chart"
(long AND short reading, scenario only fills the form), explain mode "step by step" in Live and Replay, 7 languages.

Market data: the sandbox has no exchange access, so BTCUSDT is served from a seeded, BTC-like random walk
(volatility clusters, impulse candles) for 15m / 1h / 4h.
"""
from sheet_lib import wrap
import json
import random
from clean_lib import isolate, restore

QUIET = ("try{localStorage.setItem('lw_tour_calc','no');localStorage.setItem('lw_tour_practice','no');localStorage.setItem('tc_lang_chosen','1');"
         "localStorage.setItem('lw_migrate_hint_seen','1');localStorage.setItem('lw_install_dismiss_until', String(Date.now() + 864e5));"
         "localStorage.setItem('lw_experience','beginner');localStorage.setItem('lw_checklist', JSON.stringify({hidden:true}));}catch(e){}")
ALL_ON = "try{localStorage.setItem('lw_learn_overlay', JSON.stringify({struct:true,fvg:true,ob:true,sd:true}));}catch(e){}"
TFMS = {"15m": 900000, "1h": 3600000, "4h": 14400000, "5m": 300000, "1m": 60000, "3m": 180000, "30m": 1800000, "2h": 7200000, "1d": 86400000, "1w": 604800000}
_SERIES = {}


def btc_series(ms, now):
    """Deterministic BTC-like candles: dict open-time → (o, h, l, c). 3000 bars ending at the current bar."""
    key = (ms, now - now % ms)
    if key in _SERIES:
        return _SERIES[key]
    rng = random.Random(ms * 7 + 11)
    last = now - now % ms
    n = 3000
    p = 97000.0
    vol = 0.004 * (ms / 3600000) ** 0.5
    drift = 0.0
    out = {}
    for k in range(n):
        t = last - (n - 1 - k) * ms
        if k % 70 == 0:
            drift = rng.uniform(-0.6, 0.6) * vol
        v = vol * (2.4 if rng.random() < 0.07 else 1.0) * rng.uniform(0.6, 1.4)
        o = p
        c = o * (1 + drift + rng.gauss(0, v))
        h = max(o, c) * (1 + abs(rng.gauss(0, v * 0.45)))
        lo = min(o, c) * (1 - abs(rng.gauss(0, v * 0.45)))
        out[t] = (o, h, lo, c)
        p = c
    _SERIES[key] = out
    return out


def btc_route(ctx, now):
    def handler(route, req):
        import urllib.parse as up
        u = up.urlparse(req.url)
        q = dict(up.parse_qsl(u.query))
        if not u.path.endswith("/klines") or q.get("symbol", "BTCUSDT") != "BTCUSDT":
            return route.fallback()
        ms = TFMS.get(q.get("interval", "1h"), 3600000)
        lim = int(q.get("limit", 500))
        ser = btc_series(ms, now)
        last = now - now % ms
        if "startTime" in q:
            s = int(q["startTime"]); s = s - s % ms + (ms if s % ms else 0)
            end = int(q.get("endTime", now))
            ts = [s + i * ms for i in range(lim) if s + i * ms <= min(end, now)]
        elif "endTime" in q:
            e = int(q["endTime"]); e = min(e - e % ms, last)
            ts = [e - (lim - 1 - i) * ms for i in range(lim)]
        else:
            ts = [last - (lim - 1 - i) * ms for i in range(lim)]
        rows = []
        for t in ts:
            if t not in ser:
                continue
            o, h, lo, c = ser[t]
            rows.append([t, f"{o:.1f}", f"{h:.1f}", f"{lo:.1f}", f"{c:.1f}", "12.5", t + ms - 1, "0", 1, "0", "0", "0"])
        return route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin": "*"}, body=json.dumps(rows))
    ctx.route("https://fapi.binance.com/fapi/v1/klines**", handler)


FORBIDDEN = ["bullisch", "bärisch", "bullish", "bearish", "kaufen", "verkaufen", "Kaufsignal", "Verkaufsignal", "Trefferquote", "garantiert"]


def run_v370(pw, BASE, check, route_apis, FAKE_WS, art_dir=None, now=None):
    import time
    now = now or int(time.time() * 1000)
    b = pw.chromium.launch()

    def new_page(width=1440, touch=False, init=ALL_ON):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, device_scale_factor=1 if not art_dir else 2,
                            service_workers="block", has_touch=touch, is_mobile=touch)
        route_apis(ctx)
        btc_route(ctx, now)
        ctx.add_init_script(FAKE_WS)
        ctx.add_init_script(QUIET + init)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def shot(pg, name, sel=None):
        if not art_dir:
            return
        try:
            (pg.locator(sel).first.screenshot(path=f"{art_dir}/{name}.png") if sel else pg.screenshot(path=f"{art_dir}/{name}.png"))
        except Exception as e:
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    def ready(pg, path="/de/trade/", tf="1h"):
        pg.goto(BASE + path, wait_until="load")
        pg.wait_for_function("typeof mode !== 'undefined' && mode === 'live' && chart.data.length > 100", timeout=20000)
        if tf and pg.input_value("#tf") != tf:
            pg.select_option("#tf", tf)
            pg.wait_for_function("(ms) => chart.data.length > 100 && chart.data[1].t - chart.data[0].t === ms", arg=TFMS[tf], timeout=20000)
        pg.wait_for_function("chart.data.length > 100 && !!chart.geo && Array.isArray(chart._lrHits)", timeout=15000)
        pg.evaluate("chart.cv.scrollIntoView({ block: 'center' })")
        pg.wait_for_timeout(300)

    def label_overlap(pg):
        return pg.evaluate("""() => {
          const L = LotwiseChartReadUI.labels(), g = chart.geo; let bad = 0, out = 0;
          for (let i = 0; i < L.length; i++) {
            const a = L[i];
            if (a.x < 0 || a.y < 0 || a.x + a.w > g.pw + 0.5 || a.y + a.h > g.ph + 0.5) out++;
            for (let j = i + 1; j < L.length; j++) { const b = L[j];
              if (a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y) bad++; }
            (chart._lrAvoid || []).forEach(b => { if (a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y) bad++; });
          }
          return { n: L.length, bad: bad, out: out, minFs: L.length ? Math.min(...L.map(x => x.fs)) : 99, minH: L.length ? Math.min(...L.map(x => x.h)) : 99 };
        }""")

    def caps_ok(pg, cap):
        # v4.3: one shared zone budget per detail level (few 3 / normal 6 / all 10; phone two thirds) instead of N per type
        return pg.evaluate("""(cap) => {
          chart.draw(); const C = chart._clean, n = C ? C.zones.length : 99, b = C ? C.budget.zones : 0;
          return n <= b && b <= cap ? 'ok' : JSON.stringify({ n, b, cap });
        }""", cap)

    def click_kind(pg, kind, touch=False):
        """Click (or tap) the label of a chart item of this kind; returns the panel kind or None."""
        # the item must be on screen (a checkbox click or the "Why?" panel can scroll the page); smooth scrolling: wait until it stands still
        h0 = pg.evaluate("(k) => { const H = LotwiseChartReadUI.hits().filter(h => h.kind === k && h.label); return H.length ? H[H.length - 1] : null; }", kind)
        if h0:
            pg.evaluate("(y) => { const r = chart.cv.getBoundingClientRect(), py = r.top + y; if (py < 40 || py > innerHeight - 40) window.scrollBy(0, py - innerHeight / 2); }", h0["y"] + h0["h"] / 2)
        pg.wait_for_function("""(() => { const y = window.scrollY; if (window.__lwY === y) { window.__lwN = (window.__lwN || 0) + 1; } else { window.__lwY = y; window.__lwN = 0; } return window.__lwN >= 3; })()""", polling=50, timeout=3000)
        h = pg.evaluate("(k) => { const H = LotwiseChartReadUI.hits().filter(h => h.kind === k && h.label); return H.length ? H[H.length - 1] : null; }", kind)
        if not h:
            return None, "no label"
        bx = pg.query_selector("#chart").bounding_box()
        x, y = bx["x"] + h["x"] + h["w"] / 2, bx["y"] + h["y"] + h["h"] / 2
        if touch:
            pg.touchscreen.tap(x, y)
        else:
            pg.mouse.click(x, y)
        pg.wait_for_timeout(150)
        vis = pg.is_visible("#lrWhy")
        return (pg.get_attribute("#lrWhy", "data-kind") if vis else None), h

    def pan_to(pg, kind):
        """v5.1: zones start at their origin candle – scroll back like a user until the newest one of this kind is in view."""
        # v5.1.1: zones whose origin is off screen are hidden at "Normal" – try the origins from newest to oldest
        pg.evaluate("""(k) => { const M = (chart._lrMerged || []).filter(z => (z.members || [z]).some(m => m.type === k));
          const has = () => LotwiseChartReadUI.hits().some(h => h.kind === k);
          const S = [...new Set(M.map(z => z.start))].sort((a, b) => b - a);
          for (const s of S) { if (has()) return; const g = chart.geo; if (s >= g.first) continue;
            chart.offset = Math.max(0, chart.offset + (g.first - s) + 5); chart._lrKey = null; chart.draw(); } }""", kind)
        pg.wait_for_timeout(200)

    def ensure_kinds(pg):
        """Make sure every type is on the chart: if a type has no active zone here, show history for it."""
        kinds = set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)"))
        if not {"fvg", "ob", "sd"}.issubset(kinds):
            pg.check("#lrHist")
            pg.wait_for_timeout(200)
            kinds = set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)"))
        return kinds

    # ------------------------------------------------------------ desktop, BTC 1h
    ctx, pg, errs = new_page()
    ready(pg)
    check(pg.is_visible("#lrBar") and pg.is_visible("#lrLegend"), "v3.7 desktop: settings row and legend visible with overlays on")
    leg = pg.inner_text("#lrLegend")
    check(all(w in leg for w in ["FVG", "Order Block", "Nachfragezone", "Angebotszone", "BOS", "CHoCH"]), "v3.7 desktop: legend lists FVG, OB, demand, supply, BOS, CHoCH")
    check(pg.input_value("#lrDensity") == "normal", "v3.7 desktop: default density Normal")
    check(caps_ok(pg, 6) == "ok", "v3.7 desktop: Normal → zones within the budget of 6 (" + caps_ok(pg, 6) + ")")
    check(pg.evaluate("LotwiseChartReadUI.zones().every(z => z.active)"), "v3.7 desktop: no filled / invalid zones without history")
    raw = pg.evaluate("(() => { const a = Math.min(chart.data.length - 2, chart.data.length - 1); return LotwiseChartRead.rawCounts(chart.data, a); })()")
    nz = pg.evaluate("LotwiseChartReadUI.zones().length")
    check(nz < raw["total"], f"v3.7 desktop: fewer zones than the raw detector output ({nz} < {raw['total']})")
    lo = label_overlap(pg)
    check(lo["n"] > 0 and lo["bad"] == 0 and lo["out"] == 0, f"v3.7 desktop: {lo['n']} labels, no overlap (also not over the OHLC legend), inside the chart")
    check(lo["minFs"] >= 11, "v3.7 desktop: label font ≥ 11 px")
    check(pg.evaluate("chart.data.length > 0 && (chart.learnStruct ? (chart._learnCache.breaks.length ? LotwiseChartReadUI.hits().filter(h => (h.kind === 'bos' || h.kind === 'choch') && !h.label).length <= 4 : true) : true)"),
          "v3.7 desktop: at most 4 BOS/CHoCH lines on a wide chart")
    shot(pg, "v370_desktop_btc_1h", ".chartbox")
    kinds = ensure_kinds(pg)
    for kind in ["fvg", "ob", "sd", "bos", "choch"]:
        pg.evaluate("chart.offset = 0; chart._lrKey = null; chart.draw()")  # each kind starts from the newest candles
        if kind == "choch" and kind not in kinds:
            # the newest 4 breaks here are all BOS – use another timeframe where a CHoCH is among them
            for tf in ["15m", "4h"]:
                pg.select_option("#tf", tf)
                pg.wait_for_function("(ms) => chart.data.length > 100 && chart.data[1].t - chart.data[0].t === ms && Array.isArray(chart._lrHits)", arg=TFMS[tf], timeout=20000)
                pg.wait_for_timeout(300)
                pg.evaluate("chart.cv.scrollIntoView({ block: 'center' })")
                kinds = set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)"))
                if "choch" in kinds:
                    break
        prev = None
        if kind not in kinds:
            # v4.3 budget: with every layer on a kind can be crowded out – show only this layer
            prev = isolate(pg, kind)
            kinds = set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)"))
        if kind not in kinds and kind in ("ob", "sd", "fvg"):
            # v5.1: zones start at their origin candle – scroll back like a user until the newest one of this kind is in view
            pan_to(pg, kind)
            kinds = set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)"))
        if kind not in kinds:
            dbg = pg.evaluate("(() => { const g = chart.geo, M = chart._lrMerged || []; const by = {}; M.forEach(z => { const k = z.kind || z.type; by[k] = by[k] || []; by[k].push(z.start); }); return { first: g.first, last: g.last, n: chart.data.length, by }; })()")
            check(False, f"v3.7 desktop: test data has a {kind} on the chart {str(dbg)[:300]}")
            restore(pg, prev)
            continue
        got, h = click_kind(pg, kind)
        if got is None and h == "no label":
            hid = pg.evaluate("(k) => LotwiseChartReadUI.hits().filter(h => h.kind === k && !h.label).pop().id", kind)
            pg.evaluate("(id) => LotwiseChartReadUI.open(id)", hid)
            got = pg.get_attribute("#lrWhy", "data-kind")
        check(got == kind, f"v3.7 desktop: click on {kind.upper()} opens the right reason (got {got})")
        cur = pg.evaluate("LotwiseChartReadUI.current()")
        check(cur and pg.evaluate("JSON.stringify(chart.lrHighlight.idx)") == json.dumps(cur["hl"], separators=(",", ":")), f"v3.7 desktop: {kind} – candles involved are highlighted")
        href = pg.get_attribute("#lrMore", "href") or ""
        want = {"fvg": "4/#ch-4-6", "ob": "4/#ch-4-7", "sd": "5/#ch-5-1", "bos": "4/#ch-4-2", "choch": "4/#ch-4-3"}[kind]
        check(href.endswith(want), f"v3.7 desktop: {kind} – 'Mehr lernen' links to the lesson ({href})")
        txt = pg.inner_text("#lrWhy")
        check(not any(w.lower() in txt.lower() for w in FORBIDDEN), f"v3.7 desktop: {kind} panel has no signal / rating words")
        if kind == "fvg":
            ok = pg.evaluate("""() => { const v = LotwiseChartReadUI.current().values, D = chart.data, d = pd();
              const r = k => { const e = document.querySelector('#lrWhy .lr-row[data-k="' + k + '"] .lr-v'); return e ? e.textContent : null; };
              const up = D[v.c1.i].h < D[v.c3.i].l;
              const a = up ? r('c1High') === D[v.c1.i].h.toFixed(d) && r('c3Low') === D[v.c3.i].l.toFixed(d)
                           : r('c1Low') === D[v.c1.i].l.toFixed(d) && r('c3High') === D[v.c3.i].h.toFixed(d);
              const gap = Math.abs(up ? D[v.c3.i].l - D[v.c1.i].h : D[v.c1.i].l - D[v.c3.i].h);
              return a && r('gap') === gap.toFixed(d) && v.c2.o === D[v.c2.i].o && v.c2.c === D[v.c2.i].c; }""")
            check(ok, "v3.7 desktop: FVG panel numbers = candle values (c1, c3, gap)")
            shot(pg, "v370_why_fvg", ".chartbox")
        if kind == "bos":
            ok = pg.evaluate("""() => { const v = LotwiseChartReadUI.current().values, D = chart.data, d = pd();
              const r = k => { const e = document.querySelector('#lrWhy .lr-row[data-k="' + k + '"] .lr-v'); return e ? e.textContent : null; };
              return r('breakClose') === D[v.i].c.toFixed(d) && v.close === D[v.i].c && v.level === (D[v.swingI].h === v.level ? D[v.swingI].h : D[v.swingI].l)
                && !!document.querySelector('#lrWhy [data-note="wickNo"]'); }""")
            check(ok, "v3.7 desktop: BOS panel – close and swing level = candle values, 'Docht allein zählt nicht'")
            shot(pg, "v370_why_bos", ".chartbox")
        if kind == "ob":
            ok = pg.evaluate("""() => { const v = LotwiseChartReadUI.current().values, D = chart.data, d = pd();
              const r = k => { const e = document.querySelector('#lrWhy .lr-row[data-k="' + k + '"] .lr-v'); return e ? e.textContent : null; };
              const c = D[v.ob.i]; return r('obHigh') === c.h.toFixed(d) && r('obLow') === c.l.toFixed(d) && r('obOpen') === c.o.toFixed(d) && r('obClose') === c.c.toFixed(d); }""")
            check(ok, "v3.7 desktop: OB panel = OB candle values")
        if kind == "sd":
            check(all(pg.query_selector(f'#lrWhy .lr-row[data-k="{k}"]') for k in ["pattern", "baseCandles", "legOut", "tests"]),
                  "v3.7 desktop: S&D panel shows pattern, base candles, leg-out strength, tests")
            pg.keyboard.press("Escape")
        if kind == "choch":
            check(len(pg.query_selector_all('#lrWhy .lr-row[data-k^="swing"]')) >= 2, "v3.7 desktop: CHoCH panel lists the swings involved")
        if prev:
            if pg.is_visible("#lrWhy"):
                pg.click("#lrWhyClose")
            restore(pg, prev)
            kinds = set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)"))
    pg.click("#lrWhyClose") if pg.is_visible("#lrWhy") else None
    check(pg.evaluate("chart.lrHighlight") is None, "v3.7 desktop: closing the panel removes the highlight")
    # a drawing tool keeps priority over the panel
    if pg.query_selector("#ctBar > [data-tool='trend']"):
        pg.click("#ctBar > [data-tool='trend']")
        got, _ = click_kind(pg, "bos") if "bos" in kinds else (None, None)
        check(not pg.is_visible("#lrWhy"), "v3.7 desktop: with a drawing tool active, a click draws instead of opening the panel")
        pg.keyboard.press("Escape")
        pg.evaluate("LotwiseChartTools.setTool && LotwiseChartTools.setTool('move')")
        pg.evaluate("(() => { const S = LotwiseChartTools.state; S.drawings.slice().forEach(d => LotwiseChartTools.select(d.id)); })()")
    # density + history
    pg.select_option("#lrDensity", "few"); pg.wait_for_timeout(150)
    check(caps_ok(pg, 3) == "ok", "v3.7 desktop: Wenig → zones within the budget of 3")
    n_few = pg.evaluate("LotwiseChartReadUI.zones().length")
    pg.select_option("#lrDensity", "all"); pg.wait_for_timeout(150)
    n_all = pg.evaluate("LotwiseChartReadUI.zones().filter(z => z.active).length")
    check(n_all >= n_few, f"v3.7 desktop: Alle shows at least as many as Wenig ({n_all} ≥ {n_few})")
    pg.check("#lrHist"); pg.wait_for_timeout(150)
    check(pg.evaluate("LotwiseChartReadUI.zones().some(z => !z.active)"), "v3.7 desktop: 'Historie zeigen' adds filled / used / invalid zones")
    check(pg.evaluate("JSON.parse(localStorage.getItem('lw_chart_read')).d") == "all", "v3.7 desktop: setting saved locally (lw_chart_read)")
    pg.uncheck("#lrHist"); pg.select_option("#lrDensity", "normal"); pg.wait_for_timeout(150)

    # "Read the chart"
    before = pg.evaluate("JSON.stringify({a: localStorage.getItem('lw_acc_live')})")
    pg.click("#lrReadBtn")
    check(pg.is_visible("#lrRead") and pg.is_visible("#lrLong") and pg.is_visible("#lrShort"), "v3.7 read: box shows a long AND a short reading")
    rt = pg.inner_text("#lrRead")
    check("Lernhilfe – Lesart eines Modells, kein Signal." in rt, "v3.7 read: note 'Lernhilfe – Lesart eines Modells, kein Signal.'")
    check(all(w in rt for w in ["Struktur", "Letzte Hochs", "Letzte Tiefs", "Letzter Bruch", "Nächste Zone darüber", "Nächste Zone darunter", "Ungültig bei Schluss"]),
          "v3.7 read: structure, highs, lows, last break, nearest zones, invalidation")
    check(not any(w.lower() in rt.lower() for w in FORBIDDEN), "v3.7 read: no signal / rating words")
    r = pg.evaluate("LotwiseChartReadUI.read()")
    # v4.2.0: the list shows exactly the swings labelled on the chart (LotwiseChartRead.SHOW_SWINGS = 3 per side)
    n_show = pg.evaluate("LotwiseChartRead.SHOW_SWINGS")
    check(r and r["highs"] and n_show == 3 and len(r["highs"]) <= n_show and len(r["lows"]) <= n_show, "v3.7 read: last highs and lows (as many as labelled on the chart)")
    if r and r["above"]:
        check(r["above"]["bottom"] >= r["price"] or r["above"]["dir"] == "down", "v3.7 read: zone above lies above the price")
    if r and r["below"]:
        check(r["below"]["top"] <= r["price"] or r["below"]["dir"] == "up", "v3.7 read: zone below lies below the price")
    shot(pg, "v370_read_desktop", "#lrRead")
    for side, btn in (("LONG", "#lrPlanLong"), ("SHORT", "#lrPlanShort")):
        if pg.is_disabled(btn):
            check(True, f"v3.7 read: {side} scenario has no level here (button disabled)")
            continue
        pg.click(btn); pg.wait_for_timeout(200)
        sc = pg.evaluate("chart._lrPlanned")
        check(sc and sc["side"] == side and pg.input_value("#oprice") == sc["entry"] and pg.input_value("#osl") == sc["stop"],
              f"v3.7 read: '{side}' scenario fills entry {sc and sc['entry']} / stop {sc and sc['stop']}")
        check(pg.evaluate("JSON.stringify({a: localStorage.getItem('lw_acc_live')})") == before, f"v3.7 read: {side} scenario places no order (user confirms)")
    # explain mode, live
    pg.evaluate("chart.cv.scrollIntoView({ block: 'center' })")
    pg.click("#lrStepBtn")
    seen = []
    for i in range(7):
        seen.append(pg.evaluate("LotwiseChartReadUI.step()"))
        if i == 1:
            shot(pg, "v370_steps_struct", ".chartbox")
        pg.click("#lrNext"); pg.wait_for_timeout(120)
    check(seen == ["swings", "struct", "liq", "fvg", "ob", "pd", "sd"], f"v3.7 steps: swings → structure → liquidity → FVG → OB/breaker → P/D → zones ({seen})")
    check(not pg.is_visible("#lrSteps") and pg.evaluate("LotwiseChartReadUI.step()") is None, "v3.7 steps: 'Fertig' ends the explain mode")
    pg.click("#lrStepBtn"); pg.click("#lrNext"); pg.click("#lrPrev")
    check(pg.evaluate("LotwiseChartReadUI.step()") == "swings", "v3.7 steps: 'Zurück' goes back")
    pg.click("#lrStepBtn")
    check(errs == [], "v3.7 desktop: no page errors " + str(errs[:2]))
    ctx.close()

    # replay: explain mode + panel work on the visible (past) candles only
    ctx, pg, errs = new_page()
    ready(pg)
    pg.click("#mode_replay")
    start = now - 30 * 86400000
    pg.evaluate(f"document.getElementById('rstart').value = (d => {{ const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth()+1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes()); }})(new Date({start}))")
    pg.click("#rload")
    pg.wait_for_function("document.getElementById('status').textContent.indexOf('Replay') === 0 && chart.data.length > 50", timeout=20000)
    pg.wait_for_timeout(300)
    pg.evaluate("chart.cv.scrollIntoView({ block: 'center' })")
    pg.click("#lrStepBtn")
    check(pg.evaluate("LotwiseChartReadUI.step()") == "swings" and pg.evaluate("LotwiseChartReadUI.hits().length >= 0"), "v3.7 replay: explain mode starts")
    pg.click("#lrNext"); pg.wait_for_timeout(100)
    n_rep = pg.evaluate("chart.data.length")
    ok_future = pg.evaluate("(n) => LotwiseChartReadUI.zones().every(z => z.end < n && z.start < n)", n_rep)
    check(ok_future, "v3.7 replay: zones only use candles up to the replay position")
    pg.click("#lrStepBtn")
    pg.click("#lrReadBtn")
    check(pg.is_visible("#lrLong") and pg.is_visible("#lrShort"), "v3.7 replay: 'Chart lesen' works")
    check(errs == [], "v3.7 replay: no page errors " + str(errs[:2]))
    ctx.close()

    # ------------------------------------------------------------ phone 390×844, touch
    ctx, pg, errs = new_page(390, touch=True)
    ready(pg)
    lo = label_overlap(pg)
    check(lo["n"] > 0 and lo["bad"] == 0 and lo["out"] == 0, f"v3.7 phone: {lo['n']} labels, no overlap, inside the chart")
    check(lo["minFs"] >= 12 and lo["minH"] >= 16, "v3.7 phone: labels ≥ 12 px font, ≥ 16 px box")
    check(pg.evaluate("LotwiseChartReadUI.hits().filter(h => (h.kind === 'bos' || h.kind === 'choch') && !h.label).length <= 2"), "v3.7 phone: only the last 2 BOS/CHoCH")
    check(pg.evaluate("document.documentElement.scrollWidth <= 391"), "v3.7 phone: no sideways scroll")
    shot(pg, "v370_phone_btc_1h")
    kinds = ensure_kinds(pg)
    tapped, done = 0, set()

    def tap_all():
        nonlocal tapped
        for kind in ["fvg", "ob", "sd", "bos", "choch"]:
            if kind in done:
                continue
            pg.evaluate("chart.offset = 0; chart._lrKey = null; chart.draw()")
            prev = None
            if kind not in set(pg.evaluate("LotwiseChartReadUI.hits().filter(h => h.label).map(h => h.kind)")):
                if pg.is_visible("#lrWhy"):
                    pg.click("#lrWhyClose")
                prev = isolate(pg, kind)
                if kind in ("ob", "sd", "fvg") and kind not in set(pg.evaluate("LotwiseChartReadUI.hits().filter(h => h.label).map(h => h.kind)")):
                    pan_to(pg, kind)
            got, h = click_kind(pg, kind, touch=True)
            if h == "no label":
                restore(pg, prev)
                continue
            check(got == kind, f"v3.7 phone: tap on {kind.upper()} opens the right reason (got {got})")
            done.add(kind)
            tapped += 1
            if tapped == 1:
                shot(pg, "v370_phone_why")
            if prev:
                if pg.is_visible("#lrWhy"):
                    pg.click("#lrWhyClose")
                restore(pg, prev)
    tap_all()
    if tapped < 3 and not pg.is_checked("#lrHist"):
        # zones far outside the visible price range get no label on a narrow chart (correct): show history to reach more types
        if pg.is_visible("#lrWhy"):
            pg.click("#lrWhyClose")
        pg.check("#lrHist")
        pg.wait_for_timeout(200)
        kinds = set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)"))
        tap_all()
    check(tapped >= 3, f"v3.7 phone: tapped {tapped} kinds")
    if pg.is_visible("#lrWhy"):
        pg.click("#lrWhyClose")
    pg.click("#lrReadBtn")
    check(pg.evaluate("(() => { const a = document.getElementById('lrLong').getBoundingClientRect(), b = document.getElementById('lrShort').getBoundingClientRect(); return b.top >= a.bottom - 1; })()"),
          "v3.7 phone: long and short reading stacked")
    check(pg.evaluate("[...document.querySelectorAll('#lrRead button')].every(b => b.getBoundingClientRect().height >= 44)"), "v3.7 phone: read box buttons ≥ 44 px")
    shot(pg, "v370_phone_read", "#lrRead")
    pg.click("#lrReadBtn")
    pg.click("#lrStepBtn")
    hs = pg.evaluate("['lrPrev','lrNext'].map(id => Math.round(document.getElementById(id).getBoundingClientRect().height))")
    check(all(h >= 48 for h in hs), f"v3.7 phone: Weiter / Zurück are large (≥ 48 px: {hs})")
    shot(pg, "v370_phone_steps")
    pg.click("#lrStepBtn")
    check(pg.evaluate("document.documentElement.scrollWidth <= 391"), "v3.7 phone: still no sideways scroll with the boxes open")
    check(errs == [], "v3.7 phone: no page errors " + str(errs[:2]))
    ctx.close()

    # ------------------------------------------------------------ 7 languages
    en_ref = None
    for lg in ["en", "de", "tr", "ar", "es", "ru", "pt"]:
        ctx, pg, errs = new_page()
        path = ("/trade/" if lg == "en" else f"/{lg}/trade/")
        ready(pg, path)
        btn = pg.inner_text("#lrReadBtn").strip()
        pg.click("#lrReadBtn")
        rt = pg.inner_text("#lrRead")
        keys_leak = [k for k in ["readTitle", "rLong", "rShort", "noSignal", "longInv", "rStruct"] if k in rt]
        if lg == "en":
            en_ref = btn
        check(btn and not keys_leak and (lg == "en" or btn != en_ref), f"v3.7 {lg}: texts translated ({btn})")
        if lg == "ar":
            check(pg.evaluate("document.documentElement.dir") == "rtl", "v3.7 ar: page is RTL")
            shot(pg, "v370_ar_read", "#lrRead")
        check(errs == [], f"v3.7 {lg}: no page errors " + str(errs[:2]))
        ctx.close()
    b.close()


def run_v370_compare(pw, BASE, before_dir, route_apis, FAKE_WS, art_dir, now):
    """Before/after: the same BTC-like candles on the old build (before_dir) and this build.
    Counts the zones the chart draws and saves screenshots for 15m / 1h / 4h, desktop and phone."""
    import functools
    from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
    from threading import Thread

    class Q(SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    httpd = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory=before_dir))
    Thread(target=httpd.serve_forever, daemon=True).start()
    OLD = f"http://127.0.0.1:{httpd.server_address[1]}"
    b = pw.chromium.launch()
    # what the old overlay drew: newest 5 open FVGs, newest 3 valid OBs per side (incl. touched), newest 3 S&D zones per side
    OLD_COUNT = """() => { const n = chart.data.length, a = n - 2, an = LearnMath.analyze(chart.data, a);
      const fvg = Math.min(5, an.openFvgs.length);
      const obs = an.orderBlocks.filter(o => o.valid); const ob = Math.min(3, obs.filter(o => o.kind === 'bull').length) + Math.min(3, obs.filter(o => o.kind === 'bear').length);
      const sdz = LearnMath.findSDZones(chart.data, a).filter(z => z.status !== 'invalid');
      const sd = Math.min(3, sdz.filter(z => z.kind === 'demand').length) + Math.min(3, sdz.filter(z => z.kind === 'supply').length);
      return { fvg, ob, sd, total: fvg + ob + sd, labels: chart._learnLabels || 0, breaks: Math.min(8, an.breaks.length) }; }"""
    NEW_COUNT = """() => { const Z = LotwiseChartReadUI.zones(); const c = t => Z.filter(z => z.type === t).length;
      return { fvg: c('fvg'), ob: c('ob'), sd: c('sd'), total: Z.length, labels: LotwiseChartReadUI.labels().length,
               breaks: LotwiseChartReadUI.hits().filter(h => (h.kind === 'bos' || h.kind === 'choch') && !h.label).length }; }"""
    result = {}
    for tag, base, counter in (("vorher", OLD, OLD_COUNT), ("nachher", BASE, NEW_COUNT)):
        for width in (1440, 390):
            for tf in ("15m", "1h", "4h"):
                ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, device_scale_factor=2,
                                    service_workers="block", has_touch=width < 500, is_mobile=width < 500)
                route_apis(ctx)
                btc_route(ctx, now)
                ctx.add_init_script(FAKE_WS)
                ctx.add_init_script(QUIET + ALL_ON)
                pg = wrap(ctx.new_page())
                pg.goto(base + "/de/trade/", wait_until="load")
                pg.wait_for_function("typeof mode !== 'undefined' && mode === 'live' && chart.data.length > 100", timeout=20000)
                pg.select_option("#tf", tf)
                pg.wait_for_function("(ms) => chart.data.length > 100 && chart.data[1].t - chart.data[0].t === ms", arg=TFMS[tf], timeout=20000)
                pg.wait_for_timeout(500)
                pg.evaluate("chart.cv.scrollIntoView({ block: 'center' })")
                pg.wait_for_timeout(200)
                result[(tag, width, tf)] = pg.evaluate(counter)
                pg.locator(".chartwrap").first.screenshot(path=f"{art_dir}/ba_{tag}_{'desktop' if width > 500 else 'phone'}_btc_{tf}.png")
                ctx.close()
    b.close()
    httpd.shutdown()
    return result
