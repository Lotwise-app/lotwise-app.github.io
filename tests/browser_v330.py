"""v3.3.0 "Knowledge centre part 1" – Playwright checks.

Imported by tests/browser_test.py (run_v330). Covers: the hub and all 24 lessons in 7 languages at 390 and 1440 px
(no page errors, no overflow, RTL, 11 sections in order), level filter, quizzes with best score, lesson progress
and the backup roundtrip of lw_knowledge, live calculators, term popovers by keyboard and touch on calculator,
brokers, trade and journal, the supply & demand drawing exercise in Replay, search + help + lexicon links.
CSP violations are collected by csp_harness for the whole suite.
"""
from sheet_lib import wrap
import json
import os

from browser_v310 import route_ref, FAKE_WS_REF

LANGS = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
REQUIRED = ["def", "core", "examples", "mistakes", "risks", "sources"]
SECTIONS = ["def", "core", "types", "chart", "steps", "examples", "phases", "combine", "mistakes", "risks", "sources"]
QUIET = ("try{localStorage.setItem('lw_tour_calc','no');localStorage.setItem('lw_tour_practice','no');localStorage.setItem('tc_lang_chosen','1');"
         "localStorage.setItem('lw_migrate_hint_seen','1');localStorage.setItem('lw_install_dismiss_until', String(Date.now() + 864e5));"
         "localStorage.setItem('lw_experience','beginner');localStorage.setItem('lw_checklist', JSON.stringify({hidden:true}));}catch(e){}")
HUB_TITLES = {"": "Knowledge", "de/": "Wissen", "tr/": "Bilgi Merkezi", "ar/": "مركز المعرفة", "es/": "Conocimiento", "ru/": "База знаний", "pt/": "Conhecimento"}


def run_v330(pw, BASE, check, route_apis, hyperliquid, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

    def overflow(pg):
        return pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")

    def page_errs(errs):
        return [e for e in errs if "ResizeObserver" not in e]

    def new_page(width=390, init="", touch=False):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, device_scale_factor=2 if width < 500 else 1,
                            service_workers="block", has_touch=touch, is_mobile=touch)
        route_ref(ctx, route_apis, hyperliquid)
        ctx.add_init_script(FAKE_WS + FAKE_WS_REF)
        ctx.add_init_script(QUIET + init)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def shot(pg, name, el=None, full=False):
        if not art_dir:
            return
        try:
            if el is not None:
                (pg.locator(el) if isinstance(el, str) else el).first.screenshot(path=f"{art_dir}/{name}.png")
            else:
                pg.screenshot(path=f"{art_dir}/{name}.png", full_page=full)
        except Exception as e:  # screenshots are evidence only, never a test result
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    # ——————————————————— hub + every lesson × 7 languages × 390 / 1440 ———————————————————
    ctx, pg, errs = new_page(390)
    pg.goto(BASE + "/knowledge/", wait_until="load")
    slugs = pg.evaluate("[...document.querySelectorAll('.kn-card')].map(c => c.dataset.slug)")
    check(len(slugs) == 24, f"hub: 24 lesson cards ({len(slugs)})")
    ctx.close()
    for width in ((390, 1440) if not os.environ.get('LW_V330_FAST') else ()):
        ctx, pg, errs = new_page(width)
        bad = []
        for lang in LANGS:
            for path in ["knowledge/"] + [f"knowledge/{s}/" for s in slugs]:
                errs.clear()
                pg.goto(BASE + "/" + lang + path, wait_until="load")
                info = pg.evaluate("""() => ({ dir: document.documentElement.dir, lang: document.documentElement.lang,
                    h1: (document.querySelector('h1') || {}).textContent || '',
                    edge: (() => { const r = document.querySelector('.kn-main').getBoundingClientRect(), cs = getComputedStyle(document.querySelector('.kn-main'));
                      return Math.min(r.left + parseFloat(cs.paddingLeft), innerWidth - r.right + parseFloat(cs.paddingRight)); })(),
                    secs: [...document.querySelectorAll('.kn-sec')].map(s => s.id),
                    nav: !!document.querySelector('.lw-nav a[data-nav=knowledge]'), foot: !!document.querySelector('footer a[data-foot=knowledge]'),
                    empty: [...document.querySelectorAll('.kn-main p, .kn-main li, .kn-main td, .kn-main th, .kn-main h2')].filter(e => !e.textContent.trim() && !e.hidden && !e.querySelector('*') && !e.hasAttribute('data-score')).length })""")
                want_dir = "rtl" if lang == "ar/" else "ltr"
                ok = info["dir"] == want_dir and info["h1"].strip() and info["nav"] and info["foot"] and info["edge"] >= 12 and overflow(pg) <= 1 and page_errs(errs) == []
                if path != "knowledge/":
                    ok = ok and info["secs"] == [s for s in SECTIONS if s in info["secs"]] and all(s in info["secs"] for s in REQUIRED)
                else:
                    ok = ok and info["h1"].strip() == HUB_TITLES[lang]
                if not ok or info["empty"]:
                    bad.append((lang + path, info["dir"], info["h1"][:20], info["edge"], len(info["secs"]), overflow(pg), page_errs(errs)[:1], info["empty"]))
        check(bad == [], f"knowledge {width}px: hub + 24 lessons × 7 languages render (dir, title, sections in order, nav/footer link, side margins, no overflow, no page errors) {bad[:3]}")
        ctx.close()

    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/knowledge/supply-demand-zones/", wait_until="load")
    secs = pg.evaluate("[...document.querySelectorAll('.kn-sec')].map(s => s.id)")
    check(secs == SECTIONS, f"S&D lesson: all 11 sections in template order ({secs})")
    figs = pg.evaluate("[...document.querySelectorAll('.kn-fig')].map(f => f.dataset.fig + ':' + f.dataset.side)")
    check(all(f in figs for f in ["sdDbr:long", "sdRbr:long", "sdDbr:short", "sdTrap:long", "sdWide:long", "sdExec:long", "sdConfirm:long"]), f"S&D lesson: own SVG figures ({figs})")
    ex = pg.inner_text("#examples")
    check("4,046.0" in ex and "4,038.5" in ex and "3.2" in ex and "0.13" in ex and "97.50" in ex, "S&D lesson: XAUUSD direct entry numbers (4046 / 4038.5 / 3.2R / 0.13 lot / 97.50)")
    check("4,049" in ex and "2.0" in ex and "1.0819" in ex and "0.55" in ex and "49.50" in ex, "S&D lesson: confirmation entry 2.0R and EURUSD 0.55 lot / 49.50")
    links = pg.evaluate("[...document.querySelectorAll('[data-practice]')].map(a => a.getAttribute('href'))")
    check(len(links) == 2 and "sym=BTC" in links[0] and "sdx=1" in links[0] and "sym=US500" in links[1] and "ex=icmarkets" in links[1],
          f"S&D lesson: Replay exercises for BTC and US500 ({links})")
    check("GER40" in pg.inner_text("#practice"), "S&D lesson: says why US500 replaces the DAX/GER40")
    text = pg.inner_text("main").lower()
    check(not any(p in text for p in ["proves institutional", "trade with the banks", "much higher win rate", "institutional orders sit"]),
          "S&D lesson: none of the forbidden claims")
    check("not provable" in text and "no measured hit rate" in text, "S&D lesson: says 'not provable' and 'no measured hit rate'")
    pg.set_viewport_size({"width": 390, "height": 844})
    pg.goto(BASE + "/knowledge/supply-demand-zones/", wait_until="load")
    shot(pg, "v330-sd-lesson-top-390")
    pg.locator("#types .kn-fig").first.scroll_into_view_if_needed()
    shot(pg, "v330-sd-chart-390", "#types .kn-fig")
    shot(pg, "v330-sd-execution-table-390", "#steps .kn-tbl")
    check(overflow(pg) <= 1, "S&D lesson 390: tables stack without horizontal overflow")
    ctx.close()

    # ——————————————————— hub: filter, quiz + best score, progress ———————————————————
    ctx, pg, errs = new_page(390)
    pg.goto(BASE + "/knowledge/", wait_until="load")
    shot(pg, "v330-hub-390")
    pg.click("[data-filter=expert]")
    vis = pg.evaluate("[...document.querySelectorAll('.kn-card')].filter(c => !c.hidden).map(c => c.dataset.level)")
    check(len(vis) >= 1 and all(v == "expert" for v in vis), f"hub filter: expert shows only expert lessons ({vis})")
    check(pg.get_attribute("[data-filter=expert]", "aria-pressed") == "true", "hub filter: pressed state announced")
    pg.click("[data-filter=all]")
    check(pg.evaluate("[...document.querySelectorAll('.kn-card')].every(c => !c.hidden)"), "hub filter: all shows every lesson again")
    pg.click("#quiz-risk [data-check]")
    check(pg.inner_text("#quiz-risk [data-score]").strip() != "" and pg.evaluate("!localStorage.getItem('lw_knowledge') || !JSON.parse(localStorage.getItem('lw_knowledge')).quiz.risk"),
          "quiz: unanswered questions are not scored")
    # answer everything correctly except the first question
    pg.evaluate("""() => [...document.querySelectorAll('#quiz-risk .kn-q')].forEach((li, i) => {
        const c = Number(li.dataset.c), n = li.querySelectorAll('input').length; li.querySelectorAll('input')[i === 0 ? (c + 1) % n : c].click(); })""")
    pg.click("#quiz-risk [data-check]")
    total = pg.evaluate("document.querySelectorAll('#quiz-risk .kn-q').length")
    check(pg.inner_text("#quiz-risk [data-score]").strip() == f"{total - 1} of {total} correct", f"quiz: score {pg.inner_text('#quiz-risk [data-score]')}")
    check(pg.evaluate("document.querySelectorAll('#quiz-risk .kn-q.is-wrong').length") == 1 and pg.evaluate("[...document.querySelectorAll('#quiz-risk .kn-qx')].every(x => !x.hidden)"),
          "quiz: wrong answer marked, explanations shown")
    img_q = pg.evaluate("[...document.querySelectorAll('.kn-quiz')].map(q => q.querySelectorAll('.kn-q svg').length)")
    check(len(img_q) == 4 and all(n >= 2 for n in img_q), f"quiz: every area has ≥ 2 image questions ({img_q})")
    pg.locator("#quiz-risk .kn-q").nth(4).scroll_into_view_if_needed()
    shot(pg, "v330-quiz-390", "#quiz-risk .kn-q >> nth=4")
    pg.reload(wait_until="load")
    check(f"{total - 1}" in pg.inner_text("#quiz-risk [data-best]") and pg.is_visible("#quiz-risk [data-best]"), "quiz: best result kept after reload")
    # lesson done → hub progress
    pg.goto(BASE + "/knowledge/leverage/", wait_until="load")
    pg.click("[data-done=leverage]")
    check(pg.get_attribute("[data-done=leverage]", "aria-pressed") == "true", "lesson: marked as done")
    pg.goto(BASE + "/knowledge/", wait_until="load")
    check(pg.inner_text("#knProgress").startswith("1 of 24"), f"hub: progress shows the finished lesson ({pg.inner_text('#knProgress')})")
    check(pg.evaluate("document.querySelector('.kn-card[data-slug=leverage]').classList.contains('is-done')"), "hub: finished lesson card marked")
    # backup roundtrip (the same functions the "My data" dialog uses)
    rt = pg.evaluate("""() => { const C = LotwiseGuideCore, before = localStorage.getItem('lw_knowledge');
        const file = JSON.parse(JSON.stringify(C.collect(localStorage, Date.now(), '3.3.0')));
        const sum = C.summarize(file.keys);
        localStorage.removeItem('lw_knowledge');
        const r = C.restore(file, localStorage);
        return { inFile: 'lw_knowledge' in file.keys, cat: C.category('lw_knowledge'), learn: sum && sum.learn, ok: r.ok, same: localStorage.getItem('lw_knowledge') === before }; }""")
    check(rt["inFile"] and rt["cat"] == "learn" and rt["ok"] and rt["same"], f"backup: lw_knowledge exported (category learn) and restored unchanged ({rt})")
    pg.reload(wait_until="load")
    check(pg.inner_text("#knProgress").startswith("1 of 24") and f"{total - 1}" in pg.inner_text("#quiz-risk [data-best]"), "backup: progress and quiz best back after restore")
    check(page_errs(errs) == [], f"hub: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # storage page lists the key
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/storage/", wait_until="load")
    check("lw_knowledge" in pg.inner_text("main"), "storage page: lw_knowledge listed")
    ctx.close()

    # ——————————————————— live calculators ———————————————————
    ctx, pg, errs = new_page(390)
    pg.goto(BASE + "/knowledge/liquidation/", wait_until="load")
    w = "form[data-widget=liq]"
    before = pg.inner_text(f"{w} [data-o=liqPrice]")
    check(before.replace(",", "") == "45250.00", f"widget: default liquidation price 45,250.00 ({before})")
    pg.fill(f"{w} [data-k=leverage]", "20")
    after = pg.inner_text(f"{w} [data-o=liqPrice]")
    check(after.replace(",", "") == "47750.00", f"widget: 20× long → 47,750.00 ({after})")
    pg.select_option(f"{w} [data-k=side]", "SHORT")
    check(pg.inner_text(f"{w} [data-o=liqPrice]").replace(",", "") == "52250.00", f"widget: 20× short → 52,250.00 ({pg.inner_text(w + ' [data-o=liqPrice]')})")
    pg.fill(f"{w} [data-k=leverage]", "abc")
    check(pg.is_visible(f"{w} [data-err]") and pg.get_attribute(f"{w} [data-k=leverage]", "aria-invalid") == "true", "widget: invalid input flagged")
    pg.goto(BASE + "/knowledge/supply-demand-zones/", wait_until="load")
    w = "form[data-widget=sd]"
    pg.select_option(f"{w} [data-k=side]", "SHORT")
    sw = pg.evaluate("""(w) => ({ target: document.querySelector(w + ' [data-k=target]').value, stop: document.querySelector(w + ' [data-o=stop]').textContent,
        rr: document.querySelector(w + ' [data-o=rr]').textContent, err: !document.querySelector(w + ' [data-err]').hidden })""", w)
    check(sw["target"] == "4016" and sw["stop"].replace(",", "") == "4047.50" and sw["rr"] == "3.20" and not sw["err"],
          f"widget: switching to Short mirrors the target, stop above the zone, still 3.2R ({sw})")
    pg.goto(BASE + "/knowledge/risk-per-trade/", wait_until="load")
    pg.locator("form[data-widget]").first.scroll_into_view_if_needed()
    shot(pg, "v330-risk-widget-390", "form[data-widget]")
    check(page_errs(errs) == [], f"widgets: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # ——————————————————— term popovers: keyboard, touch, RTL, 4 pages ———————————————————
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/calculator/", wait_until="load")
    terms = pg.evaluate("[...document.querySelectorAll('[data-lw-terms] .lw-term')].map(b => b.dataset.term)")
    check(terms == ["pip", "stopLoss", "leverage", "margin", "lot", "contractSize", "rr", "positionSize"], f"calculator: 8 term buttons ({terms})")
    pg.focus(".lw-term[data-term=pip]")
    pg.keyboard.press("Enter")
    pg.wait_for_function("!document.getElementById('lwTermPop').hidden", timeout=3000)
    st = pg.evaluate("""() => { const p = document.getElementById('lwTermPop'); return { role: p.getAttribute('role'), focusIn: p.contains(document.activeElement),
        title: p.querySelector('h2').textContent, href: p.querySelector('a').getAttribute('href'), exp: document.querySelector('.lw-term[data-term=pip]').getAttribute('aria-expanded') }; }""")
    check(st["role"] == "dialog" and st["focusIn"] and st["title"] == "Pip" and st["href"] == "/knowledge/pip-tick/" and st["exp"] == "true",
          f"popover: Enter opens the pip dialog, focus inside, links to the lesson ({st})")
    pg.keyboard.press("Tab"); pg.keyboard.press("Tab"); pg.keyboard.press("Tab")
    check(pg.evaluate("document.getElementById('lwTermPop').contains(document.activeElement)"), "popover: Tab stays inside (focus trap)")
    pg.keyboard.press("Shift+Tab"); pg.keyboard.press("Shift+Tab"); pg.keyboard.press("Shift+Tab")
    check(pg.evaluate("document.getElementById('lwTermPop').contains(document.activeElement)"), "popover: Shift+Tab stays inside")
    pg.keyboard.press("Escape")
    check(pg.evaluate("document.getElementById('lwTermPop').hidden && document.activeElement.dataset.term === 'pip'"), "popover: Esc closes and returns focus to the term")
    pg.click(".lw-term[data-term=leverage]")
    pg.mouse.click(5, 880)
    check(pg.evaluate("document.getElementById('lwTermPop').hidden"), "popover: click outside closes")
    pg.click(".lw-term[data-term=pip]")
    box = pg.evaluate("(() => { const r = document.getElementById('lwTermPop').getBoundingClientRect(); return [r.left, r.right, innerWidth]; })()")
    check(box[0] >= 0 and box[1] <= box[2], f"popover 1440: inside the viewport ({box})")
    pg.click("#lwTermPop .lw-term-more")
    pg.wait_for_load_state("load")
    check(pg.url.endswith("/knowledge/pip-tick/"), f"popover: 'Full lesson' opens the lesson ({pg.url})")
    check(page_errs(errs) == [], f"popover calculator: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # touch + bottom sheet (390), all pages, de/en/tr/ar
    for lang in ["", "de/", "tr/", "ar/"]:
        ctx, pg, errs = new_page(390, touch=True)
        for path, term, slug, prep in [("calculator/", "pip", "pip-tick", None), ("brokers/", "spread", "spread", None),
                                       ("trade/", "fees", "commission", None), ("journal/", "rMultiple", "risk-reward", "[data-tab=stats]")]:
            errs.clear()
            pg.goto(BASE + "/" + lang + path, wait_until="load")
            if prep:
                pg.tap(prep)
            sel = f".lw-term[data-term={term}]"
            pg.locator(sel).scroll_into_view_if_needed()
            pg.tap(sel)
            pg.wait_for_function("!document.getElementById('lwTermPop').hidden", timeout=3000)
            info = pg.evaluate("""() => { const p = document.getElementById('lwTermPop'), r = p.getBoundingClientRect();
                return { sheet: p.classList.contains('is-sheet'), l: r.left, r: r.right, b: r.bottom, vw: innerWidth, vh: innerHeight,
                  href: p.querySelector('a').getAttribute('href'), txt: p.querySelector('p').textContent.length }; }""")
            want = ("/" + lang if lang else "/") + "knowledge/" + slug + "/"
            ok = info["sheet"] and info["l"] >= -1 and info["r"] <= info["vw"] + 1 and info["b"] <= info["vh"] + 1 and info["href"] == want and info["txt"] > 20
            check(ok, f"popover touch {lang or 'en/'}{path}: bottom sheet with definition + lesson link ({info})")
            if lang in ("", "ar/") and path in ("calculator/", "brokers/"):
                shot(pg, f"v330-popover-{path.strip('/')}-{(lang or 'en/').strip('/')}-390")
            pg.tap(".lw-term-close")
            check(pg.evaluate("document.getElementById('lwTermPop').hidden"), f"popover touch {lang or 'en/'}{path}: close button")
            check(overflow(pg) <= 1 and page_errs(errs) == [], f"popover {lang or 'en/'}{path}: no overflow, no page errors {page_errs(errs)[:1]}")
        ctx.close()

    # ——————————————————— S&D drawing exercise in Replay ———————————————————
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/trade/?from=learn&kn=1&ex=binance&sym=BTC&tf=1h&mode=replay&ov=s&sdx=1", wait_until="load")
    pg.wait_for_function("window.chart && chart.data && chart.data.length > 30", timeout=20000)
    check(pg.is_visible("#sdxPanel"), "exercise: panel shown in Replay")
    pg.click("#sdxCheck")
    check(pg.get_attribute("#sdxOut", "data-code") == "noRect", f"exercise: asks for a rectangle first ({pg.get_attribute('#sdxOut', 'data-code')})")
    # step forward until the detector finds a zone in the visible candles
    zone = None
    for _ in range(80):
        zone = pg.evaluate("""() => { const cs = chart.data.map(c => ({t:+c.t,o:+c.o,h:+c.h,l:+c.l,c:+c.c}));
            const z = LearnMath.findSupplyDemandZones(cs, cs.length - 1).filter(z => !z.broken).pop();
            return z ? { top: z.top, bottom: z.bottom, i0: z.baseStart, i1: z.legOutStart, kind: z.kind, type: z.type } : null; }""")
        if zone:
            break
        pg.click("#rstep")
    check(zone is not None, f"exercise: a zone is detectable in the replay candles ({zone})")
    if zone:
        def draw(top, bottom, i0, i1):
            if pg.get_attribute("[data-tool=rect]", "aria-pressed") != "true":
                pg.click("#ctMenu_shapes"); pg.click("#ctPop_shapes [data-tool=rect]")
            pg.evaluate("chart.cv.scrollIntoView({block: 'center'})")
            pts = pg.evaluate("""([top, bottom, i0, i1]) => { const g = chart.geo, r = chart.cv.getBoundingClientRect();
                return [[r.left + g.xOf(i0), r.top + g.y(top)], [r.left + g.xOf(i1), r.top + g.y(bottom)]]; }""", [top, bottom, i0, i1])
            pg.mouse.click(pts[0][0], pts[0][1])
            pg.mouse.click(pts[1][0], pts[1][1])

        draw(zone["top"], zone["bottom"], zone["i0"], zone["i1"])
        pg.click("#sdxCheck")
        code = pg.get_attribute("#sdxOut", "data-code")
        check(code == "match", f"exercise: rectangle on the detected zone → match ({code}: {pg.inner_text('#sdxOut')})")
        pg.locator("#sdxPanel").scroll_into_view_if_needed()
        shot(pg, "v330-sd-exercise-1440", "#sdxPanel")
        h = zone["top"] - zone["bottom"]
        # v3.4.0: keep the wide box inside the visible price range – a click outside the plot is (correctly) ignored,
        # and where the zone sits depends on the date of the mock candles
        rng = pg.evaluate("[chart.geo.lo, chart.geo.hi]")
        pad = (rng[1] - rng[0]) * 0.03
        draw(min(zone["top"] + 3 * h, rng[1] - pad), max(zone["bottom"] - 3 * h, rng[0] + pad), zone["i0"], zone["i1"])
        pg.click("#sdxCheck")
        code2 = pg.get_attribute("#sdxOut", "data-code")
        check(code2 == "tooWide", f"exercise: much wider box → 'too wide' feedback ({code2})")
        pg.click("#sdxShow")
        check(pg.evaluate("chart.refLines && chart.refLines.length === 2"), "exercise: detected zone can be shown on the chart")
        st = pg.evaluate("JSON.parse(localStorage.getItem('lw_knowledge')).ex.sd")
        check(st["n"] == 2 and st["last"]["code"] == "tooWide" and st["best"] >= 50, f"exercise: results kept in lw_knowledge ({st})")
    check(page_errs(errs) == [], f"exercise: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # exercise feedback screenshot at 390
    ctx, pg, errs = new_page(390)
    pg.goto(BASE + "/trade/?from=learn&kn=1&ex=binance&sym=BTC&tf=1h&mode=replay&ov=s&sdx=1", wait_until="load")
    pg.wait_for_function("window.chart && chart.data && chart.data.length > 30", timeout=20000)
    z = None
    for _ in range(80):
        z = pg.evaluate("""() => { const cs = chart.data.map(c => ({t:+c.t,o:+c.o,h:+c.h,l:+c.l,c:+c.c}));
            const z = LearnMath.findSupplyDemandZones(cs, cs.length - 1).filter(z => !z.broken).pop();
            return z ? { top: z.top, bottom: z.bottom, t0: cs[z.baseStart].t, t1: cs[z.legOutStart].t } : null; }""")
        if z:
            break
        pg.click("#rstep")
    if z:
        pg.evaluate("""(z) => { const S = LotwiseChartTools.state; S.drawings.push({ id: 'x', type: 'rect', color: '#F59E0B',
            a: { t: z.t0, p: z.top }, b: { t: z.t1, p: z.bottom } }); chart.draw(); }""", z)
        pg.click("#sdxCheck")
        check(pg.get_attribute("#sdxOut", "data-code") == "match", "exercise 390: feedback shown")
        pg.locator("#sdxPanel").scroll_into_view_if_needed()
        shot(pg, "v330-sd-exercise-feedback-390", "#sdxPanel")
    check(overflow(pg) <= 1 and page_errs(errs) == [], f"exercise 390: no overflow, no page errors {page_errs(errs)[:1]}")
    ctx.close()

    # practice links open Replay with the preset market (US500 on IC Markets for the index exercise)
    ctx, pg, errs = new_page(1440)
    # the broker mock market ends at REF_NOW (fixed test data, browser_v310): the page clock must match, or the replay
    # range (start = a week before "now") holds no candles once the real date has moved on
    from browser_v310 import REF_NOW
    pg.clock.install(time=REF_NOW)
    pg.goto(BASE + "/knowledge/supply-demand-zones/", wait_until="load")
    href = pg.evaluate("[...document.querySelectorAll('[data-practice]')][1].href")
    pg.goto(href, wait_until="load")
    pg.wait_for_function("window.chart && chart.data && chart.data.length > 0", timeout=20000)
    mk = pg.evaluate("({ ex: document.getElementById('ex').value, sym: document.getElementById('sym').value, mode: typeof mode !== 'undefined' ? mode : '' })")
    check(mk["ex"] == "icmarkets" and "US500" in mk["sym"] and mk["mode"] == "replay", f"practice link: US500 replay on IC Markets ({mk})")
    check(pg.is_visible("#sdxPanel") and page_errs(errs) == [], f"practice link: exercise panel, no page errors {page_errs(errs)[:1]}")
    ctx.close()

    # ——————————————————— search, help, Learn lexicon ———————————————————
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/de/knowledge/", wait_until="load")
    pg.click("#lwgSearchBtn")
    pg.fill("#lwgQ", "Nachfragezone")
    pg.wait_for_function("document.querySelectorAll('#lwgResults a[data-group=lesson]').length > 0", timeout=3000)
    href = pg.get_attribute("#lwgResults a[data-group=lesson]", "href")
    check("knowledge/supply-demand-zones/" in href and href.startswith("/de/") or "../" in href, f"search: lesson group finds the S&D lesson ({href})")
    pg.goto(BASE + "/learn/", wait_until="load")
    pg.wait_for_function("!!document.querySelector('#lex-pip')", timeout=5000)
    lex = pg.evaluate("({ pip: (document.querySelector('#lex-pip .lex-lesson') || {}).getAttribute ? document.querySelector('#lex-pip .lex-lesson').getAttribute('href') : null, card: !!document.querySelector('#knowledgeCard a'), n: document.querySelectorAll('#lexList li').length, links: document.querySelectorAll('#lexList .lex-lesson').length })")
    check(lex["pip"] and lex["pip"].endswith("knowledge/pip-tick/") and lex["card"] and lex["n"] == 70 and lex["links"] == 20,
          f"learn: 70-term lexicon (47 + 8 S&D + Breaker Block, Mitigation v3.7.0 + 6 order-flow v3.9.0 + 7 pattern terms v4.0.0), 20 terms link to their lesson, knowledge card ({lex})")
    check(page_errs(errs) == [], f"search/learn: no page errors {page_errs(errs)[:1]}")
    ctx.close()
    b.close()
