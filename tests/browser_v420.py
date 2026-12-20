"""v4.2.0 fixes from the live review – Playwright on the desktop (1366×900) and the phone (390×844, touch).

1. "Read the chart": structure text, lists and chart swing labels come from the same swings.
2. Finished chart patterns: lines are not drawn to the right edge (hidden, or cut at the end with "History").
3. Zones / patterns never paint into the volume pane (pixels of the volume strip identical with and without layers).
4. Learn start page "1 → 10"; stage 9 has 12 lessons, stage 10 has 28.
"""
from sheet_lib import wrap


def run_v420(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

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

    def shot(pg, name, sel=None):
        if not art_dir:
            return
        try:
            (pg.locator(sel).first.screenshot(path=f"{art_dir}/{name}.png") if sel else pg.screenshot(path=f"{art_dir}/{name}.png", full_page=False))
        except Exception as e:
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    for dev, width, touch in (("desktop", 1366, False), ("phone", 390, True)):
        ctx, pg, errs = new_page(width, touch)
        # ---- 1 + 3: chart reading and clipping on the live chart
        pg.goto(f"{BASE}/de/trade/?learn=1")
        pg.wait_for_selector("#learnStruct", timeout=15000)
        pg.wait_for_function("typeof chart !== 'undefined' && chart.data && chart.data.length > 100 && chart.geo", timeout=20000)
        pg.click("#lrReadBtn")
        pg.wait_for_selector("#lrRead .lr-row[data-k='struct']", timeout=8000)
        res = pg.evaluate("""() => {
          const CR = LotwiseChartRead, asOf = (typeof mode !== 'undefined' && mode === 'live') ? chart.data.length - 2 : chart.data.length - 1; // same as-of as the panel and the chart (live: last closed candle)
          const r = CR.read(chart.data, asOf);
          chart.draw();
          const lab = chart._swLabeled || { highs: [], lows: [] };
          const listH = r.highs.filter(s => s.label).map(s => s.price), listL = r.lows.filter(s => s.label).map(s => s.price);
          const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
          const lastTwo = (l) => l.length >= 2 ? [l[l.length - 2].price, l[l.length - 1].price] : null;
          const h = lastTwo(r.highs), l = lastTwo(r.lows);
          const want = !h || !l ? 'sideways' : (h[1] > h[0] && l[1] > l[0]) ? 'up' : (h[1] < h[0] && l[1] < l[0]) ? 'down' : 'sideways';
          const txt = document.querySelector("#lrRead .lr-row[data-k='struct'] .lr-v").textContent;
          return { trend: r.trend, want, txt, sameH: same(listH, lab.highs), sameL: same(listL, lab.lows), nH: r.highs.length, nL: r.lows.length,
                   labels: r.highs.concat(r.lows).map(s => s.label || '') };
        }""")
        check(res["trend"] == res["want"], f"{dev}: chart reading – structure follows the listed swings ({res['trend']} = {res['want']})")
        word = {"up": "aufwärts", "down": "abwärts", "sideways": "seitwärts"}[res["want"]]
        check(word in res["txt"], f"{dev}: chart reading – structure text matches ({res['txt'][:40]})")
        check(res["sameH"] and res["sameL"], f"{dev}: chart reading – swing labels on the chart = swings in the list")
        check(res["nH"] <= 3 and res["nL"] <= 3, f"{dev}: chart reading – at most 3 highs / lows listed")
        shot(pg, f"v420_chartread_{dev}", "#lrRead")
        # clipping: the volume strip looks the same with every zone layer on as with all layers off
        clip = pg.evaluate("""() => {
          const cv = document.getElementById('chart'), g = cv.getContext('2d');
          const sx = cv.width / cv.getBoundingClientRect().width;
          const strip = () => {
            const G = chart.geo, y0 = Math.ceil((G.priceBottom + 1) * sx), y1 = Math.floor((G.ph - 1) * sx), w = Math.floor(G.pw * sx);
            const d = g.getImageData(0, y0, w, Math.max(1, y1 - y0)).data; let hsh = 0;
            for (let i = 0; i < d.length; i += 7) hsh = (hsh * 31 + d[i]) >>> 0;
            return hsh;
          };
          const keys = ['learnStruct','learnFvg','learnOb','learnSd','learnBrk','learnLiq','learnPd','learnIdm'];
          const save = keys.map(k => chart[k]);
          keys.forEach(k => { chart[k] = true; }); chart.learnOn = true; chart.lrHistory = true; chart._lrKey = null; chart.draw();
          const on = strip(), zones = (chart._lrZones || []).length;
          const below = (chart._lrZones || []).filter(z => chart.geo.y(Math.min(z.top, z.bottom)) > chart.geo.priceBottom).length;
          keys.forEach(k => { chart[k] = false; }); chart.learnOn = false; chart.draw();
          const off = strip();
          keys.forEach((k, i) => { chart[k] = save[i]; }); chart.learnOn = true; chart.lrHistory = false; chart._lrKey = null; chart.draw();
          return { same: on === off, zones, below };
        }""")
        check(clip["zones"] > 0, f"{dev}: clip test has zones on the chart ({clip['zones']}, {clip['below']} reach below the price area)")
        check(clip["same"], f"{dev}: zones / labels never paint into the volume pane")
        shot(pg, f"v420_zones_volume_{dev}", "#chart")
        check(errs == [], f"{dev}: trade – no page errors {errs[:1]}")

        # ---- 2: chart patterns in Replay – finished patterns: no lines to the right edge
        pg.evaluate("localStorage.setItem('lw_pat', JSON.stringify({ chart: true, candle: false, phist: false }))")
        pg.goto(f"{BASE}/de/trade/?from=learn&ex=binance&sym=BTC&tf=4h&at=1709251200000&ov=none&pat=chart&mode=replay")
        pg.wait_for_function("!!window.LotwisePatUI && typeof chart !== 'undefined' && chart.geo && chart.data.length > 100", timeout=20000)
        pg.wait_for_timeout(600)
        st = pg.evaluate("""() => { chart.draw(); const d = chart._patDrawn || [], G = chart.geo;
          return { n: d.length, done: d.filter(p => p.done).length, all: (LotwisePatUI.state && LotwisePatUI.state.chart || []).length,
                   hasSwitch: !!document.getElementById('pat_phist') }; }""")
        check(st["hasSwitch"], f"{dev}: patterns – History switch exists")
        check(st["done"] == 0, f"{dev}: patterns – without History no finished pattern is drawn ({st})")
        pg.evaluate("() => { const c = document.getElementById('pat_phist'); if (!c.checked) c.click(); }")
        pg.wait_for_timeout(300)
        st2 = pg.evaluate("""() => { chart.draw(); const d = chart._patDrawn || [], G = chart.geo;
          const bw = chart.bw || 8;
          return { done: d.filter(p => p.done).length, cut: d.filter(p => p.done).every(p => p.xe <= G.xOf(p.endI) + bw + 1 && p.xe < G.pw - 2),
                   near: d.every(p => p.x0 >= -2 && p.x0 <= G.pw) }; }""")
        lab = pg.evaluate("""() => { const cv = document.getElementById('chart').getBoundingClientRect(), lg = document.getElementById('legend').getBoundingClientRect();
          const L = { x: lg.left - cv.left, y: lg.top - cv.top, w: lg.width, h: lg.height };
          const ls = (chart._patDrawn || []).map(p => p.lab).filter(Boolean);
          const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
          return { n: ls.length, legend: ls.filter(r => hit(r, L)).length, pair: ls.some((a, i) => ls.some((b, j) => j > i && hit(a, b))),
                   inside: ls.every(r => r.y >= 0 && r.y + r.h <= chart.geo.priceBottom + 1) }; }""")
        check(lab["legend"] == 0 and not lab["pair"] and lab["inside"], f"{dev}: pattern labels not on the chart header, not on each other, inside the price area ({lab})")
        check(st2["cut"], f"{dev}: patterns – lines of finished patterns end at the end of the pattern ({st2})")
        if st2["done"] == 0:
            print(f"  (note: {dev}: no finished pattern in this window – cut check had nothing to cut)")
        shot(pg, f"v420_patterns_history_{dev}", "#chart")
        pg.evaluate("() => { const c = document.getElementById('pat_phist'); if (c.checked) c.click(); }")
        check(errs == [], f"{dev}: patterns – no page errors {errs[:1]}")

        # ---- 4: learn start page + stage sizes
        for lang, txt in (("de", "1 → 10"), ("ar", "1"), ("tr", "1 → 10")):
            pg.goto(f"{BASE}/{lang}/learn/")
            pg.wait_for_load_state("domcontentloaded")
            pg.wait_for_timeout(400)
            body = pg.inner_text("body")
            check(txt in body and "1 → 9" not in body and "1 → 7" not in body, f"{dev} {lang}: learn start page says 1 → 10")
            if lang == "ar":
                check("من 1 إلى 10" in body and "من 1 إلى 7" not in body, f"{dev} ar: learn start page says من 1 إلى 10")
        shot(pg, f"v420_learn_start_{dev}")
        pg.goto(f"{BASE}/de/learn/")
        pg.wait_for_timeout(300)
        shot(pg, f"v420_learn_start_de_{dev}")
        for st_n, cnt in ((9, 12), (10, 28)):
            pg.goto(f"{BASE}/de/learn/{st_n}/")
            pg.wait_for_selector(f"#ch-{st_n}-1", timeout=15000)
            n = pg.evaluate(f"document.querySelectorAll('[id^=\"ch-{st_n}-\"]').length")
            ids = pg.evaluate(f"[...document.querySelectorAll('[id^=\"ch-{st_n}-\"]')].map(e => e.id)")
            uniq = len(set(i for i in ids if i.count("-") == 2))
            check(uniq == cnt, f"{dev}: stage {st_n} shows {cnt} lessons (got {uniq})")
            over = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            check(over <= 1, f"{dev}: stage {st_n} – no horizontal overflow ({over})")
            shot(pg, f"v420_stage{st_n}_{dev}")
        pg.goto(f"{BASE}/de/learn/9/#ch-9-5")
        pg.wait_for_selector("#ch-9-5", timeout=15000)
        t95 = pg.inner_text("#ch-9-5")
        check("CVD" in t95 and "Long" in t95 and "Short" in t95, f"{dev}: lesson 9.5 shows text with Long and Short reading")
        pg.goto(f"{BASE}/ar/learn/10/#ch-10-9")
        pg.wait_for_selector("#ch-10-9", timeout=15000)
        check(pg.evaluate("getComputedStyle(document.body).direction") == "rtl", f"{dev}: ar stage 10 is RTL")
        check(pg.evaluate("!!document.querySelector('#ch-10-9 svg')"), f"{dev}: lesson 10.9 has a picture")
        check(errs == [], f"{dev}: learn – no page errors {errs[:1]}")
        ctx.close()
    b.close()
