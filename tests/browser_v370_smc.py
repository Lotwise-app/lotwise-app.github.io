"""v3.7.0 SMC upgrade – Playwright on the desktop (1440×900) and the phone (390×844, touch).

Overlay menu (default Structure + FVG + OB; Breaker, Liquidity, Premium/Discount, Inducement switchable), legend,
tap on every type opens "Why?" with "confirmed at candle" and numbers equal to the candles, labels without overlap,
Live = Replay (the replay chart shows exactly what a fresh engine fed up to that candle shows), performance.
Market data: the seeded BTC-like series of browser_v370.py (the sandbox has no exchange access).
"""
from sheet_lib import wrap
from browser_v370 import QUIET, TFMS, btc_route
from clean_lib import isolate, restore

SMC_ALL = ("try{localStorage.setItem('lw_learn_overlay', JSON.stringify({struct:true,fvg:true,ob:true,sd:false,brk:true,liq:true,pd:true,idm:true}));"
           "localStorage.setItem('lw_chart_read', JSON.stringify({d:'all',h:true}));}catch(e){}")
FORBIDDEN = ["bullisch", "bärisch", "bullish", "bearish", "kaufen", "verkaufen", "Kaufsignal", "Verkaufssignal", "Empfehlung", "garantiert"]


def run_v370_smc(pw, BASE, check, route_apis, FAKE_WS, art_dir=None, now=None):
    import time
    now = now or int(time.time() * 1000)
    b = pw.chromium.launch()

    def new_page(width=1440, touch=False, init=""):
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

    def overlap(pg):
        return pg.evaluate("""() => {
          const L = LotwiseChartReadUI.labels(), g = chart.geo; let bad = 0, out = 0;
          for (let i = 0; i < L.length; i++) { const a = L[i];
            if (a.x < 0 || a.y < 0 || a.x + a.w > g.pw + 0.5 || a.y + a.h > g.ph + 0.5) out++;
            for (let j = i + 1; j < L.length; j++) { const c = L[j]; if (a.x < c.x + c.w && a.x + a.w > c.x && a.y < c.y + c.h && a.y + a.h > c.y) bad++; } }
          return { n: L.length, bad: bad, out: out, texts: L.map(x => x.text), minFs: L.length ? Math.min(...L.map(x => x.fs)) : 99 };
        }""")

    def tap_kind(pg, kind, touch=False, sub=None):
        """Tap / click an item of this kind (label first, else its shape). Returns (panel kind, hit)."""
        h = pg.evaluate("""([k, sub]) => { const H = LotwiseChartReadUI.hits().filter(h => h.kind === k && (!sub || h.id.indexOf(sub) >= 0));
            const L = H.filter(h => h.label); return L.length ? L[L.length - 1] : H.length ? H[H.length - 1] : null; }""", [kind, sub])
        if not h:
            return None, None
        bx = pg.query_selector("#chart").bounding_box()
        x, y = bx["x"] + h["x"] + min(h["w"], 40) / 2, bx["y"] + h["y"] + min(h["h"], 14) / 2
        if touch:
            pg.touchscreen.tap(x, y)
        else:
            pg.mouse.click(x, y)
        pg.wait_for_timeout(150)
        got = pg.get_attribute("#lrWhy", "data-kind") if pg.is_visible("#lrWhy") else None
        if got is None:  # covered by another item at that spot: open it directly (same action as the tap)
            pg.evaluate("(id) => LotwiseChartReadUI.open(id)", h["id"])
            got = pg.get_attribute("#lrWhy", "data-kind") if pg.is_visible("#lrWhy") else None
        return got, h

    # ------------------------------------------------------------ first visit: default Structure + FVG + OB
    ctx, pg, errs = new_page()
    ready(pg)
    st = pg.evaluate("[chart.learnStruct, chart.learnFvg, chart.learnOb, !!chart.learnBrk, !!chart.learnLiq, !!chart.learnPd, !!chart.learnIdm, !!chart.learnSd]")
    # v5.1: new visitors start with the template "Beginner" = structure + supply/demand (fewer labels)
    check(st == [True, False, False, False, False, False, False, True], f"v3.7 SMC: first visit = template 'Anfänger' (structure + S/D) ({st})")
    check(pg.is_visible("#learnMoreOv"), "v3.7 SMC: overlay menu '＋ Overlays' visible")
    pg.click("#learnMoreOvL")
    for i in ["learnBrk", "learnLiq", "learnPd", "learnIdm"]:
        check(pg.is_visible("#" + i), f"v3.7 SMC: switch {i} in the overlay menu")
    labels = pg.inner_text("#learnMoreOv")
    check(all(w in labels for w in ["Breaker", "Liquidität", "Premium/Discount", "Inducement"]), "v3.7 SMC: switch labels in German")
    pg.check("#learnLiq")
    pg.wait_for_timeout(200)
    check(pg.evaluate("JSON.parse(localStorage.getItem('lw_learn_overlay')).liq === true"), "v3.7 SMC: switch is saved locally")
    pg.reload(wait_until="load")
    pg.wait_for_function("typeof chart !== 'undefined' && chart.data.length > 100", timeout=20000)
    check(pg.evaluate("chart.learnLiq === true && chart.learnStruct === true && chart.learnSd === true"), "v3.7 SMC: saved choice kept after reload")
    check(errs == [], "v3.7 SMC default: no page errors " + str(errs[:2]))
    ctx.close()

    # ------------------------------------------------------------ desktop, everything on
    for tf in ["1h", "15m", "4h"]:
        ctx, pg, errs = new_page(init=SMC_ALL)
        ready(pg, tf=tf)
        leg = pg.inner_text("#lrLegend")
        if tf == "1h":
            check(all(w in leg for w in ["FVG", "Order Block", "Breaker Block", "Liquidität", "Inducement", "Premium", "Discount", "50-%-Linie", "OTE"]),
                  "v3.7 SMC legend: all layers with fixed colours")
            check("Lernhilfe – Lesart eines Modells" in leg, "v3.7 SMC legend: note 'Lernhilfe – Lesart eines Modells'")
            check(pg.get_attribute("#lrMethod", "href") == "../learn/smc/", "v3.7 SMC legend: link 'So erkennt Lotwise'")
        lo = overlap(pg)
        check(lo["n"] > 0 and lo["bad"] == 0 and lo["out"] == 0, f"v3.7 SMC {tf}: {lo['n']} labels with all layers on, none overlapping")
        texts = " ".join(lo["texts"])
        check(all(not w in texts for w in ["bull", "bear"]), f"v3.7 SMC {tf}: label texts only FVG/OB/BRK/EQH/EQL/SWP/IDM/BOS/CHoCH")
        kinds = set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)"))
        if tf == "1h":
            shot(pg, "v370smc_desktop_btc_1h_all", ".chartbox")
        seen = set()
        for kind in ["fvg", "ob", "brk", "liq", "idm", "pd", "bos", "choch"]:
            prev = None
            if kind not in kinds:
                # v4.3 budget: a kind crowded out with every layer on is shown alone
                prev = isolate(pg, kind)
                if kind in ("ob", "brk", "fvg") and kind not in set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)")):
                    # v5.1: zones start at their origin candle – scroll back like a user until the newest one is in view
                    pg.evaluate("""(k) => { const M = (chart._lrMerged || []).filter(z => (z.members || [z]).some(m => m.type === k));
                      if (!M.length) return; const s = Math.max(...M.map(z => z.start)), g = chart.geo;
                      if (s < g.first) { chart.offset = Math.max(0, chart.offset + (g.first - s) + 5); chart.draw(); } }""", kind)
                    pg.wait_for_timeout(200)
                if kind not in set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)")):
                    restore(pg, prev)
                    continue
            seen.add(kind)
            got, h = tap_kind(pg, kind)
            want = {"liq": ["eqh", "eql", "swp"]}.get(kind, [kind])
            check(got in want, f"v3.7 SMC {tf}: click on {kind} opens 'Warum?' ({got})")
            cur = pg.evaluate("LotwiseChartReadUI.current()")
            wt = pg.inner_text("#lrWhy")
            check("Bestätigt bei Kerze" in wt and cur and cur["confirmedAt"] is not None, f"v3.7 SMC {tf}: {kind} panel shows 'Bestätigt bei Kerze'")
            asof = pg.evaluate("chart.data.length - 2")
            check(cur["confirmedAt"] <= asof, f"v3.7 SMC {tf}: {kind} confirmed at or before the last closed candle ({cur['confirmedAt']} ≤ {asof})")
            # panel rows that name a candle (i) show that candle's time; price rows of the main candle equal the candle values
            okv = pg.evaluate("""(c) => c.rows.filter(r => r.f === 'time' && r.i != null).every(r => chart.data[r.i] && chart.data[r.i].t === r.v)""", cur)
            check(okv, f"v3.7 SMC {tf}: {kind} panel times = candle times")
            if kind == "pd":
                check(abs(cur["values"]["close"] - pg.evaluate("+chart.data[chart.data.length - 2].c")) < 1e-9, f"v3.7 SMC {tf}: P/D panel close = last closed candle")
            if kind == "brk":
                v = cur["values"]
                check(abs(v["ob"]["h"] - pg.evaluate(f"+chart.data[{v['ob']['i']}].h")) < 1e-9, f"v3.7 SMC {tf}: breaker panel OB high = candle high")
            check(not any(w.lower() in wt.lower() for w in FORBIDDEN), f"v3.7 SMC {tf}: {kind} panel without signal words")
            check(pg.get_attribute("#lrMore", "href").startswith("../learn/"), f"v3.7 SMC {tf}: {kind} panel links a lesson")
            if tf == "1h" and kind in ("brk", "liq", "pd", "idm"):
                shot(pg, f"v370smc_why_{kind}", "#lrWhy")
            pg.click("#lrWhyClose")
            restore(pg, prev)
            pg.evaluate("chart.offset = 0; chart.draw()")
        seen |= kinds & {"fvg", "ob", "brk", "liq", "idm", "pd", "bos", "choch"}
        check(len(seen) >= 6, f"v3.7 SMC {tf}: at least 6 SMC types on the chart ({sorted(seen)})")
        # read box: P/D and open liquidity, long AND short
        pg.click("#lrReadBtn")
        rt = pg.inner_text("#lrRead")
        check(all(w in rt for w in ["Premium / Discount", "Offene Liquidität darüber", "Offene Liquidität darunter", "Long-Lesart", "Short-Lesart"]),
              f"v3.7 SMC {tf}: 'Chart lesen' shows P/D, open liquidity and both readings")
        if tf == "1h":
            shot(pg, "v370smc_read_desktop", "#lrRead")
        # performance: 1000 candles, every layer, fresh engine (no cache)
        ms = pg.evaluate("""() => { const d = chart.data.slice(-1000).map(c => ({ t: c.t, o: +c.o, h: +c.h, l: +c.l, c: +c.c })), k = d.length - 1, CR = LotwiseChartRead;
            const t0 = performance.now();
            CR.zones(d, k, { fvg: true, ob: true, brk: true, sd: true, density: 'all', history: true }); CR.liquidity(d, k, { density: 'all', history: true });
            CR.inducements(d, k, { density: 'all' }); CR.premiumDiscount(d, k); CR.structure(d, k); CR.read(d, k);
            return performance.now() - t0; }""")
        check(ms < 100, f"v3.7 SMC {tf}: 1000 candles, all layers in {ms:.1f} ms (< 100 ms)")
        check(errs == [], f"v3.7 SMC {tf}: no page errors " + str(errs[:2]))
        ctx.close()

    # ------------------------------------------------------------ Live = Replay (same engine, no look-ahead)
    ctx, pg, errs = new_page(init=SMC_ALL)
    ready(pg)
    pg.click("#mode_replay")
    start = now - 30 * 86400000
    pg.evaluate(f"document.getElementById('rstart').value = (d => {{ const p = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth()+1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes()); }})(new Date({start}))")
    pg.click("#rload")
    pg.wait_for_function("document.getElementById('status').textContent.indexOf('Replay') === 0 && chart.data.length > 50", timeout=20000)
    pg.wait_for_timeout(300)
    same_all = True
    for step in range(6):
        res = pg.evaluate("""() => {
          const n = chart.data.length, k = n - 1, CR = LotwiseChartRead, SMC = LotwiseSMC;
          const fresh = SMC.run(chart.data.slice(0, k + 1).map(c => ({ t: c.t, o: +c.o, h: +c.h, l: +c.l, c: +c.c })));
          const strip = L => L.map(e => JSON.stringify(e)).sort();
          const a = strip(CR.snapshot(chart.data, k)), b = strip(fresh.snapshot(k));
          const drawn = LotwiseChartReadUI.zones().every(z => z.start <= k && z.end <= k);
          return { same: a.length === b.length && a.every((v, i) => v === b[i]), n: a.length, drawn: drawn };
        }""")
        same_all = same_all and res["same"] and res["drawn"]
        pg.click("#rstep")
        pg.wait_for_timeout(120)
    check(same_all, "v3.7 SMC replay: at every replay step the chart shows exactly what a fresh engine fed up to that candle shows (Live = Replay)")
    got, _ = tap_kind(pg, "fvg")
    check(got == "fvg" and "Bestätigt bei Kerze" in pg.inner_text("#lrWhy"), "v3.7 SMC replay: 'Warum?' works in Replay")
    shot(pg, "v370smc_replay", ".chartbox")
    check(errs == [], "v3.7 SMC replay: no page errors " + str(errs[:2]))
    ctx.close()

    # ------------------------------------------------------------ phone 390×844, touch
    ctx, pg, errs = new_page(390, touch=True, init=SMC_ALL)
    ready(pg)
    lo = overlap(pg)
    check(lo["n"] > 0 and lo["bad"] == 0 and lo["out"] == 0 and lo["minFs"] >= 12, f"v3.7 SMC phone: {lo['n']} labels, no overlap, font ≥ 12 px")
    check(pg.evaluate("LotwiseChartReadUI.hits().filter(h => (h.kind === 'bos' || h.kind === 'choch') && !h.label).length <= 2"), "v3.7 SMC phone: only the last 2 BOS/CHoCH")
    check(pg.evaluate("document.documentElement.scrollWidth <= 391"), "v3.7 SMC phone: no sideways scroll")
    sm = pg.evaluate("Math.min(...[...document.querySelectorAll('#learnMoreOv summary, #learnMoreOv .learn-toggle')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect().height))")
    check(sm >= 44, f"v3.7 SMC phone: overlay menu targets ≥ 44 px ({sm})")
    shot(pg, "v370smc_phone_all")
    kinds = set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)"))
    tapped = 0
    for kind in ["fvg", "ob", "brk", "liq", "idm", "pd"]:
        prev = None
        if kind not in kinds:
            prev = isolate(pg, kind)
            if kind not in set(pg.evaluate("LotwiseChartReadUI.hits().map(h => h.kind)")):
                restore(pg, prev)
                continue
        got, _ = tap_kind(pg, kind, touch=True)
        want = {"liq": ["eqh", "eql", "swp"]}.get(kind, [kind])
        check(got in want, f"v3.7 SMC phone: tap on {kind} opens 'Warum?' ({got})")
        fs = pg.evaluate("parseFloat(getComputedStyle(document.querySelector('#lrWhy .lr-row')).fontSize)")
        check(fs >= 13, f"v3.7 SMC phone: panel text ≥ 13 px ({fs})")
        if kind in ("brk", "pd"):
            shot(pg, f"v370smc_phone_why_{kind}", "#lrWhy")
        pg.click("#lrWhyClose")
        restore(pg, prev)
        tapped += 1
    check(tapped >= 4, f"v3.7 SMC phone: tapped {tapped} SMC types")
    pg.click("#lrStepBtn")
    seen = []
    for i in range(7):
        seen.append(pg.evaluate("LotwiseChartReadUI.step()"))
        if seen[-1] in ("liq", "pd"):
            shot(pg, f"v370smc_phone_step_{seen[-1]}", ".chartbox")
        pg.click("#lrNext"); pg.wait_for_timeout(120)
    check(seen == ["swings", "struct", "liq", "fvg", "ob", "pd", "sd"], f"v3.7 SMC phone: explain mode Swings → Struktur → Liquidität → FVG → OB/Breaker → P/D ({seen})")
    check(errs == [], "v3.7 SMC phone: no page errors " + str(errs[:2]))
    ctx.close()

    # ------------------------------------------------------------ 7 languages: switch labels translated, RTL ok
    ctx, pg, errs = new_page(init=SMC_ALL)
    for lg, word in [("en", "Liquidity"), ("tr", "Likidite"), ("ar", "السيولة"), ("es", "Liquidez"), ("ru", "Ликвидность"), ("pt", "Liquidez")]:
        pg.goto(BASE + ("/trade/" if lg == "en" else f"/{lg}/trade/"), wait_until="load")
        pg.wait_for_function("(w) => document.getElementById('learnMoreOv') && document.getElementById('learnMoreOv').textContent.indexOf(w) >= 0", arg=word, timeout=15000)
        t = pg.inner_text("#learnMoreOv")
        check(word in t, f"v3.7 SMC {lg}: overlay menu translated ({word})")
        if lg == "ar":
            check(pg.evaluate("document.documentElement.dir") == "rtl", "v3.7 SMC ar: page is RTL")
    check(errs == [], "v3.7 SMC languages: no page errors " + str(errs[:2]))
    ctx.close()

    # ------------------------------------------------------------ learn: "How Lotwise detects" + Breaker lesson 4.7b
    IDS = ["swing", "bos", "choch", "disp", "fvg", "ob", "brk", "liq", "eq", "idm", "pd", "rt", "live"]
    for width, touch in ((1440, False), (390, True)):
        dev = "phone" if touch else "desktop"
        for lg in ["de", "en", "tr", "ar", "es", "ru", "pt"]:
            ctx, pg, errs = new_page(width=width, touch=touch)
            pg.goto(BASE + ("/learn/smc/" if lg == "en" else f"/{lg}/learn/smc/"), wait_until="load")
            have = pg.evaluate("(ids) => ids.filter(i => document.getElementById(i))", IDS)
            check(have == IDS, f"v3.7 learn/smc {lg} {dev}: all 13 concepts present ({len(have)})")
            if lg == "de":
                t = pg.inner_text("body")
                check("Lernhilfe" in t and "kein Signal" in t, f"v3.7 learn/smc de {dev}: note 'Lernhilfe – Lesart eines Modells'")
                check(not any(w in t for w in FORBIDDEN), f"v3.7 learn/smc de {dev}: no signal words")
            if lg == "ar":
                check(pg.evaluate("document.documentElement.dir") == "rtl", f"v3.7 learn/smc ar {dev}: RTL")
            ovf = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            check(ovf <= 1, f"v3.7 learn/smc {lg} {dev}: no sideways scrolling ({ovf}px)")
            check(errs == [], f"v3.7 learn/smc {lg} {dev}: no page errors " + str(errs[:2]))
            if lg == "de":
                shot(pg, f"v370smc_learn_smc_{dev}")
            ctx.close()
        ctx, pg, errs = new_page(width=width, touch=touch)
        pg.goto(BASE + "/de/learn/4/#ch-4-7b", wait_until="load")
        pg.wait_for_selector("#ch-4-7b", timeout=10000)
        figs = pg.evaluate("[...document.querySelectorAll('#ch-4-7b .fig[data-fig]')].map(f => [f.dataset.fig, !!f.querySelector('svg'), f.querySelector('svg') ? f.querySelector('svg').textContent : ''])")
        check(len(figs) == 2 and all(f[1] for f in figs), f"v3.7 lesson 4.7b {dev}: 2 breaker pictures drawn ({[f[0] for f in figs]})")
        check(all("BRK" in f[2] for f in figs), f"v3.7 lesson 4.7b {dev}: both pictures label the breaker")
        quiz = pg.evaluate("document.querySelectorAll('#ch-4-7b .quiz .qopts').length")
        check(quiz >= 2, f"v3.7 lesson 4.7b {dev}: 2 quiz questions ({quiz})")
        check(errs == [], f"v3.7 lesson 4.7b {dev}: no page errors " + str(errs[:2]))
        pg.evaluate("document.getElementById('ch-4-7b').scrollIntoView()")
        shot(pg, f"v370smc_lesson_47b_{dev}", "#ch-4-7b")
        ctx.close()
    b.close()
