"""v3.0.0 design & navigation – Playwright checks.

Imported by tests/browser_test.py (run_v300). Covers: every page × 7 languages at 390 and 1440 px
(no page errors, no horizontal overflow), navigation reachability incl. calculator + Pro, active nav
state, old calculator deep links, palette tokens, loading → error state with retry when APIs fail,
and that v2.2.0 localStorage data (journal, practice, learn) survives the upgrade untouched.
"""
from sheet_lib import wrap
import json
import time
from pathlib import Path

PAGES = ["", "calculator/", "trade/", "journal/", "learn/", "learn/1/", "learn/2/", "learn/3/", "learn/4/", "learn/5/",
         "learn/6/", "learn/7/", "learn/8/", "learn/9/", "markets/", "news/", "pro/", "teacher/", "kontakt/", "datenschutz/", "brokers/"]
LANGS = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
PALETTE = {"--lw-black": "#101412", "--lw-emerald": "#153D2B", "--lw-green": "#35C982", "--lw-grey": "#A1AAA3", "--lw-white": "#F2F4F2"}
MAIN_NAV = ["home", "trade", "learn", "journal", "markets", "news", "teacher", "contact"]
MORE_NAV = ["calc", "brokers", "pro", "privacy"]
EXTERNAL = ["https://fapi.binance.com/**", "https://www.okx.com/**", "https://api.bybit.com/**", "https://api.bitget.com/**",
            "https://api.gateio.ws/**", "https://api.hyperliquid.xyz/**", "https://data-api.binance.vision/**",
            "https://api.frankfurter.dev/**", "https://api.frankfurter.app/**", "https://api.mexc.com/**",
            "https://contract.mexc.com/**", "https://open-api.bingx.com/**", "https://api.binance.com/**", "https://api.kraken.com/**"]
FIXTURE = Path(__file__).resolve().parent / "fixtures" / "v220-storage.json"


def run_v300(pw, BASE, check, route_apis, route_pro, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

    def overflow(pg):
        return pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")

    def new_page(width, routes="trade", init=None):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, device_scale_factor=1)
        if routes == "pro":
            route_pro(ctx)
        elif routes == "trade":
            route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        ctx.add_init_script("try{localStorage.setItem('lw_tour_calc','no');}catch(e){}")
        if init:
            ctx.add_init_script(init)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def shot(pg, name, full=False):
        if art_dir:
            pg.screenshot(path=f"{art_dir}/{name}.png", full_page=full)

    # —— every page × 7 languages × 390 / 1440: no page errors, no horizontal overflow, header + footer ——
    for width in (390, 1440):
        bad = []
        for routes, subset in (("trade", [p for p in PAGES if p not in ("pro/", "markets/")]), ("pro", ["pro/", "markets/"])):
            ctx, pg, errs = new_page(width, routes)
            for lang in LANGS:
                for path in subset:
                    errs.clear()
                    pg.goto(BASE + "/" + lang + path, wait_until="load")
                    pg.wait_for_timeout(200)
                    ov = overflow(pg)
                    hdr = pg.evaluate("!!document.querySelector('.lw-top .brand') && document.querySelectorAll('.lw-nav a[data-nav]').length === 17")
                    if ov > 1 or errs or not hdr:
                        bad.append((lang + path, ov, errs[:1], hdr))
            ctx.close()
        check(bad == [], f"v3 {width}px: {len(PAGES)} pages × 7 languages – no page errors, no overflow, full header ({bad[:4]})")

    # —— palette: CSS tokens are exactly the 5 brand colours; pages use them ——
    ctx, pg, errs = new_page(1440)
    for path in ("", "calculator/", "trade/", "journal/", "learn/", "news/", "teacher/", "kontakt/"):
        pg.goto(BASE + "/de/" + path, wait_until="domcontentloaded")
        tok = pg.evaluate("(names) => { const s = getComputedStyle(document.documentElement); const o = {}; names.forEach(n => o[n] = s.getPropertyValue(n).trim().toUpperCase()); return o; }", list(PALETTE.keys()))
        check(tok == PALETTE, f"palette /de/{path}: tokens = brand colours ({tok})")
        bg = pg.evaluate("getComputedStyle(document.body).backgroundColor")
        check(bg == "rgb(16, 20, 18)", f"palette /de/{path}: page background #101412 ({bg})")
        act = pg.evaluate("(() => { const a = document.querySelector('.lw-nav a[aria-current=page]') || document.querySelector('.lw-more.is-active .lw-more-btn'); return a ? getComputedStyle(a).color : ''; })()")
        if path:
            check(act == "rgb(53, 201, 130)", f"palette /de/{path}: active nav item in #35C982 ({act})")
    ctx.close()

    # —— desktop navigation: all items reachable, More menu, active state ——
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/de/", wait_until="domcontentloaded")
    vis = pg.evaluate("(ids) => ids.map(id => { const a = document.querySelector('.lw-nav a[data-nav=' + id + ']'); return !!a && a.getBoundingClientRect().width > 0; })", MAIN_NAV)
    check(all(vis), f"nav 1440: all 8 main items visible ({dict(zip(MAIN_NAV, vis))})")
    check(pg.get_attribute(".lw-nav a[data-nav=home]", "aria-current") == "page", "nav: Start active on the homepage")
    texts = pg.evaluate("[...document.querySelectorAll('.lw-nav > a')].map(a => a.textContent.trim())")
    check(texts == ["Start", "Trading", "Lernen", "Journal", "Märkte", "News", "Für Lehrer", "Kontakt"], f"nav de: labels ({texts})")
    check(not pg.is_visible("#lwMoreMenu a[data-nav=calc]"), "nav: More menu closed by default")
    pg.click("#lwMoreBtn")
    check(pg.get_attribute("#lwMoreBtn", "aria-expanded") == "true" and pg.is_visible("#lwMoreMenu a[data-nav=calc]") and pg.is_visible("#lwMoreMenu a[data-nav=pro]"), "nav: More opens with Calculator + Pro")
    pg.keyboard.press("Escape")
    check(pg.get_attribute("#lwMoreBtn", "aria-expanded") == "false", "nav: Esc closes More")
    pg.click("#lwMoreBtn"); pg.click("#lwMoreMenu a[data-nav=calc]")
    pg.wait_for_url("**/de/calculator/")
    check(pg.query_selector("#fields") is not None, "nav: Calculator reachable via More")
    check(pg.get_attribute(".lw-nav a[data-nav=calc]", "aria-current") == "page" and pg.evaluate("document.querySelector('.lw-more').classList.contains('is-active')"), "nav: calculator page marks More + Rechner active")
    pg.click("#lwMoreBtn"); pg.click("#lwMoreMenu a[data-nav=pro]")
    pg.wait_for_url("**/de/pro/")
    check(pg.get_attribute(".lw-nav a[data-nav=pro]", "aria-current") == "page", "nav: Pro reachable via More, active")
    for nav, path in (("trade", "trade/"), ("learn", "learn/"), ("journal", "journal/"), ("markets", "markets/"), ("news", "news/"), ("teacher", "teacher/"), ("contact", "kontakt/")):
        pg.click(f".lw-nav a[data-nav={nav}]")
        pg.wait_for_url(f"**/de/{path}")
        cur = pg.evaluate("[...document.querySelectorAll('.lw-nav a[aria-current=page]')].map(a => a.dataset.nav)")
        check(cur == [nav], f"nav: {nav} reachable, only it is active ({cur})")
    pg.goto(BASE + "/de/learn/3/", wait_until="domcontentloaded")
    check(pg.get_attribute(".lw-nav a[data-nav=learn]", "aria-current") == "page", "nav: chapter pages mark Lernen active")
    pg.goto(BASE + "/de/", wait_until="domcontentloaded")
    pg.focus(".lw-nav a[data-nav=home]")
    for _ in range(8):
        pg.keyboard.press("Tab")
    check(pg.evaluate("document.activeElement.id") == "lwMoreBtn", "nav: keyboard Tab reaches More")
    pg.keyboard.press("Enter")
    check(pg.evaluate("document.activeElement.dataset.nav") == "knowledge", "nav: Enter opens More and focuses the first item (Knowledge)")
    pg.keyboard.press("ArrowDown")
    check(pg.evaluate("document.activeElement.dataset.nav") == "calc", "nav: ArrowDown moves inside the More menu")
    ctx.close()

    # —— mobile navigation: drawer, focus, Esc, active item, RTL ——
    for lang, rtl in (("de/", False), ("ar/", True)):
        ctx, pg, errs = new_page(390)
        pg.goto(BASE + "/" + lang + "journal/", wait_until="domcontentloaded")
        check(pg.is_visible("#lwBurger") and not pg.is_visible(".lw-nav a[data-nav=trade]"), f"{lang} 390: burger visible, nav folded")
        bb = pg.evaluate("(() => { const r = document.getElementById('lwBurger').getBoundingClientRect(); return [r.width, r.height]; })()")
        check(min(bb) >= 40, f"{lang} 390: burger tap target ≥ 40 px ({bb})")
        pg.click("#lwBurger")
        pg.wait_for_timeout(250)
        check(pg.get_attribute("#lwBurger", "aria-expanded") == "true", f"{lang} drawer: aria-expanded true")
        check(pg.evaluate("document.activeElement.id") == "lwMenuClose", f"{lang} drawer: focus moves into the menu")
        check(pg.get_attribute("#lwMenu", "role") == "dialog" and pg.get_attribute("#lwMenu", "aria-modal") == "true", f"{lang} drawer: dialog semantics")
        items = MAIN_NAV + MORE_NAV
        vis = pg.evaluate("(ids) => ids.map(id => { const a = document.querySelector('#lwMenu a[data-nav=' + id + ']'); if (!a) return 0; const r = a.getBoundingClientRect(); return r.width > 0 && r.top < innerHeight * 3 ? Math.round(r.height) : 0; })", items)
        check(all(v >= 40 for v in vis), f"{lang} drawer: all 12 items incl. calculator + Pro, ≥ 40 px ({dict(zip(items, vis))})")
        check(pg.get_attribute("#lwMenu a[data-nav=journal]", "aria-current") == "page", f"{lang} drawer: active item marked")
        check(pg.is_visible("#lwMenu #langSelect") and pg.locator("#lwMenu #curSelect").count() == 1, f"{lang} drawer: language + currency inside")
        side = pg.evaluate("(() => { const r = document.getElementById('lwMenu').getBoundingClientRect(); return { l: Math.round(r.left), r: Math.round(innerWidth - r.right) }; })()")
        check((side["l"] <= 1) if rtl else (side["r"] <= 1), f"{lang} drawer: slides from the {'left (RTL)' if rtl else 'right'} edge ({side})")
        check(overflow(pg) <= 1, f"{lang} drawer: no overflow")
        if art_dir and lang == "de/":
            shot(pg, "v300-mobile-nav-open-de-390")
        pg.keyboard.press("Escape")
        pg.wait_for_timeout(250)
        check(pg.get_attribute("#lwBurger", "aria-expanded") == "false" and pg.evaluate("document.activeElement.id") == "lwBurger", f"{lang} drawer: Esc closes, focus back on the burger")
        pg.click("#lwBurger"); pg.wait_for_timeout(200)
        pg.click("#lwMenu a[data-nav=calc]")
        pg.wait_for_url(f"**/{lang}calculator/")
        check(pg.query_selector("#fields") is not None, f"{lang} drawer: calculator reachable")
        check(errs == [], f"{lang} mobile nav: no page errors {errs[:2]}")
        ctx.close()

    # —— currency select in the header: short label + full text as tooltip ——
    ctx, pg, errs = new_page(1440, routes=None, init="try{localStorage.setItem('lw_currency','TRY');}catch(e){}")
    for pat in EXTERNAL:
        ctx.route(pat, lambda r: r.abort())
    pg.goto(BASE + "/tr/journal/", wait_until="domcontentloaded")
    pg.wait_for_selector("#curSelect", state="attached")
    pg.wait_for_timeout(1500)
    lab = pg.evaluate("(() => { const s = document.getElementById('curSelect'); const o = s.options[s.selectedIndex]; return { text: o.textContent, title: s.title, aria: o.getAttribute('aria-label') || '' }; })()")
    check(len(lab["text"]) <= 6, f"currency header: short label ({lab['text']})")
    check("TRY" in lab["title"] and len(lab["title"]) > len(lab["text"]), f"currency header: full state in the tooltip ({lab['title']})")
    ctx.close()

    # —— old calculator deep links redirect to /calculator/ with params + hash ——
    ctx, pg, errs = new_page(1440)
    for src, want in (("/?pair=ETH", "/calculator/?pair=ETH"), ("/#pro", "/calculator/#pro"), ("/#lesson6", "/calculator/#lesson6"),
                      ("/de/?pair=XAU&entry=2400", "/de/calculator/?pair=XAU&entry=2400"), ("/tr/#lesson-12", "/tr/calculator/#lesson-12"),
                      ("/index.html?tour=1", "/calculator/?tour=1"), ("/ar/?pair=BTC#pro", "/ar/calculator/?pair=BTC#pro")):
        pg.goto(BASE + src, wait_until="domcontentloaded")
        pg.wait_for_url("**/calculator/**", timeout=5000)
        got = pg.url.replace(BASE, "")
        check(got == want, f"deep link {src} → {want} ({got})")
    pg.goto(BASE + "/?pair=ETH", wait_until="domcontentloaded")
    pg.wait_for_url("**/calculator/**")
    pg.wait_for_function("document.getElementById('i_pair') && document.getElementById('i_pair').value === 'ETH'", timeout=8000)
    check(True, "deep link ?pair=ETH preselects ETH in the calculator")
    pg.goto(BASE + "/#pro", wait_until="domcontentloaded")
    pg.wait_for_url("**/calculator/#pro")
    pg.wait_for_selector("#proPanel", state="visible", timeout=8000)
    check(True, "deep link #pro opens the Pro tab")
    for keep in ("/", "/?level=1", "/?steps=1", "/#my-data", "/de/#features"):
        pg.goto(BASE + keep, wait_until="domcontentloaded")
        pg.wait_for_timeout(300)
        check("/calculator/" not in pg.url and pg.query_selector("#heroTitle") is not None, f"homepage link {keep} stays on the homepage")
    ctx.close()

    # —— homepage content ——
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/de/", wait_until="domcontentloaded")
    check("LOTWISE" in pg.inner_text("#heroTitle") and pg.inner_text("#heroTitle .tagline").strip() == "Lernen. Üben. Besser werden.", "home de: main line translated (v5.1)")
    check(pg.is_visible(".hero .slogan") and pg.inner_text(".hero .slogan").strip().lower() == "learn. practice. improve." and pg.evaluate("parseFloat(getComputedStyle(document.querySelector('.hero .slogan')).fontSize)") <= 14, "home de: English only as a small slogan")
    check(pg.inner_text(".hero .sub").strip() == "Trading lernen. Ohne echtes Geld zu riskieren.", "home de: hero sub-line")
    check(pg.get_attribute("#ctaPractice", "href").endswith("trade/") and pg.inner_text("#ctaPractice").strip() == "Jetzt kostenlos üben", "home de: CTA practice → /trade/")
    check(pg.get_attribute("#ctaLearn", "href").endswith("learn/") and pg.get_attribute("#ctaCalc", "href").endswith("calculator/"), "home de: CTAs learn + calculator")
    check(pg.evaluate("document.querySelectorAll('#features article svg, #features article .mini').length") >= 4, "home: 4 features with visuals")
    check(pg.evaluate("document.querySelectorAll('.trust li').length") == 5, "home: trust row with 5 points")
    check(pg.query_selector("#lwgExpCard") is not None and pg.query_selector("#homePro") is not None and pg.query_selector("#homeLearn") is not None, "home: experience picker, Pro card, Learn card kept")
    check(pg.query_selector("a[href$='teacher/']") is not None, "home: teacher card reachable")
    ctx.close()
    for lang in ("", "tr/", "ar/", "es/", "ru/", "pt/"):
        ctx, pg, errs = new_page(390)
        pg.goto(BASE + "/" + lang, wait_until="domcontentloaded")
        sub = pg.inner_text(".hero .sub").strip()
        check(sub and "Trading lernen" not in sub and (lang or sub == "Learn trading. Without risking real money."), f"home {lang or 'en/'}: translated sub-line ({sub})")
        tag = pg.inner_text("#heroTitle .tagline").strip()
        check(bool(tag) and (tag == "Learn. Practice. Improve.") == (lang == ""), f"home {lang or 'en/'}: main line in the page language ({tag})")
        check(pg.is_visible(".hero .slogan") == (lang != ""), f"home {lang or 'en/'}: small English slogan only outside en")
        check(pg.evaluate("(() => { const s = document.querySelector('select.lw-cur-select'); return !!s && s.value !== '' && !!s.options[s.selectedIndex] && s.options[s.selectedIndex].textContent.trim() !== ''; })()"), f"home {lang or 'en/'}: currency select in the header not empty")
        if lang == "ar/":
            check(pg.evaluate("document.documentElement.dir") == "rtl", "home ar: RTL")
            check(pg.evaluate("getComputedStyle(document.querySelector('.hero .slogan')).direction") == "ltr", "home ar: English slogan kept left-to-right (no flipped full stop)")
            if art_dir:
                shot(pg, "v300-home-ar-rtl-390")
        ctx.close()

    # —— APIs fail → error state with retry, never an endless spinner ——
    def failing(width=390):
        ctx, pg, errs = new_page(width, routes=None)
        for pat in EXTERNAL:
            ctx.route(pat, lambda r: r.abort())
        return ctx, pg, errs

    ctx, pg, errs = failing()
    t0 = time.time()
    pg.goto(BASE + "/de/markets/", wait_until="domcontentloaded")
    pg.wait_for_function("document.querySelectorAll('.mcard [data-lw-state=error]').length === 4", timeout=10000)
    check(time.time() - t0 < 10.5, f"markets: error state on all 4 cards within 10 s ({time.time() - t0:.1f}s)")
    check(pg.query_selector(".mcard [data-lw-state=loading]") is None, "markets: no spinner left")
    msg = pg.inner_text(".mcard[data-market=BTC] [data-lw-state=error]")
    check("nicht verfügbar" in msg and "Erneut versuchen" in msg, f"markets de: plain message + retry ({msg[:80]})")
    pg.wait_for_function("document.querySelector('#corrBox [data-lw-state=error]')", timeout=10000)
    check(True, "markets: correlation box shows an error state too")
    pg.click(".mcard[data-market=ETH] [data-lw-retry]")
    pg.wait_for_function("document.querySelector('.mcard[data-market=ETH] [data-lw-state=error]')", timeout=10000)
    check(True, "markets: retry runs again and ends in an error state (no endless spinner)")
    if art_dir:
        pg.query_selector(".mcard[data-market=BTC]").scroll_into_view_if_needed()
        shot(pg, "v300-error-state-markets-de-390")
    check(errs == [], f"markets failing: no page errors {errs[:2]}")
    ctx.close()

    ctx, pg, errs = new_page(390, routes=None)
    for pat in EXTERNAL:
        ctx.route(pat, lambda r: None)
    t0 = time.time()
    pg.goto(BASE + "/markets/", wait_until="domcontentloaded")
    pg.wait_for_function("document.querySelectorAll('.mcard [data-lw-state=error]').length === 4", timeout=20000)
    check(time.time() - t0 < 20, f"markets: hanging sources time out into an error state ({time.time() - t0:.1f}s)")
    ctx.close()

    ctx, pg, errs = failing()
    pg.route("**/data/news.json", lambda r: r.abort())
    t0 = time.time()
    pg.goto(BASE + "/tr/news/", wait_until="domcontentloaded")
    pg.wait_for_selector("#newsList [data-lw-state=error]", timeout=10000)
    check(time.time() - t0 < 10.5 and "Tekrar dene" in pg.inner_text("#newsList"), "news tr: error state with retry within 10 s")
    pg.unroute("**/data/news.json")
    pg.click("#newsList [data-lw-retry]")
    pg.wait_for_selector("#newsList .news-list, #newsList p", timeout=10000)
    check(pg.query_selector("#newsList [data-lw-state=error]") is None, "news: retry loads the news after the source is back")
    ctx.close()

    ctx, pg, errs = failing()
    t0 = time.time()
    pg.goto(BASE + "/pro/", wait_until="domcontentloaded")
    pg.wait_for_function("document.querySelectorAll('[data-pro-retry]').length >= 3", timeout=12000)
    check(time.time() - t0 < 12, f"pro: unavailable sections offer 'Try again' ({time.time() - t0:.1f}s)")
    pg.wait_for_function("[...document.querySelectorAll('main .lw-state-loading')].filter(e => e.offsetParent).length === 0", timeout=17000)
    check(time.time() - t0 < 17, f"pro: no spinner left after the timeout ({time.time() - t0:.1f}s)")
    ctx.close()

    ctx, pg, errs = failing()
    t0 = time.time()
    pg.goto(BASE + "/de/trade/", wait_until="domcontentloaded")
    pg.wait_for_selector("#chartState [data-lw-state=error]", timeout=20000)
    check(time.time() - t0 < 20, f"trade: chart shows an error state with retry ({time.time() - t0:.1f}s)")
    check(pg.query_selector("#chartState [data-lw-retry]") is not None, "trade: retry button")
    if art_dir:
        shot(pg, "v300-error-state-trade-de-390")
    pg.click("#chartState [data-lw-retry]")
    pg.wait_for_selector("#chartState [data-lw-state=error]", timeout=20000)
    check(True, "trade: retry ends in a clear state again")
    check(errs == [], f"trade failing: no page errors {errs[:2]}")
    ctx.close()

    # —— Replay not available → say so and suggest an exchange that has it ——
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/de/trade/", wait_until="domcontentloaded")
    pg.wait_for_function("document.getElementById('status').textContent.length > 0", timeout=15000)
    live_only = pg.evaluate("Object.keys(Paper.EXCHANGES).filter(id => Paper.EXCHANGES[id].capabilities && !Paper.EXCHANGES[id].capabilities.replay)")
    if live_only:
        pg.select_option("#ex", live_only[0])
        pg.wait_for_selector("#replayNote:not([hidden])")
        txt = pg.inner_text("#replayNote")
        check("Replay" in txt and "funktioniert mit" in txt, f"replay note: suggests an exchange ({txt[:120]})")
        pg.click("#replaySwitch")
        pg.wait_for_timeout(400)
        st = pg.evaluate("({ ex: document.getElementById('ex').value, mode: mode })")
        check(st["mode"] == "replay" and st["ex"] not in live_only, f"replay note: one click switches to a Replay exchange ({st})")
    else:
        check(True, "replay note: every exchange supports Replay")
    ctx.close()

    # —— v2.2.0 data stays untouched after the upgrade ——
    seed = json.loads(FIXTURE.read_text(encoding="utf-8"))
    init = "(() => { if (sessionStorage.getItem('v220seeded')) return; const d = " + json.dumps(seed) + "; Object.keys(d).forEach(k => localStorage.setItem(k, d[k])); sessionStorage.setItem('v220seeded', '1'); })();"
    ctx, pg, errs = new_page(390, init=init)
    keys = ["lw_journal", "lw_acc_live", "lw_learn_progress", "lw_learn_plan", "lw_experience"]
    for path in ("de/", "de/calculator/", "de/journal/", "de/learn/", "de/learn/1/", "de/markets/", "de/news/", "de/teacher/", "de/trade/", "de/journal/"):
        pg.goto(BASE + "/" + path, wait_until="load")
        pg.wait_for_timeout(500)
    now = pg.evaluate("(ks) => { const o = {}; ks.forEach(k => o[k] = localStorage.getItem(k)); return o; }", keys)
    for k in ("lw_journal", "lw_learn_plan", "lw_experience"):
        check(now[k] == seed[k], f"v2.2.0 data: {k} unchanged after visiting all pages")
    # v3.5.0: learn progress gets the course version (cv: 2); lessons of stages 1–4 keep their ids, nothing is lost
    lp_old, lp_new = json.loads(seed["lw_learn_progress"]), json.loads(now["lw_learn_progress"] or "{}")
    check(lp_new.get("completed") == lp_old["completed"] and lp_new.get("stageTests") == lp_old["stageTests"] and lp_new.get("cv") in (None, 2),
          f"v2.2.0 data: lw_learn_progress kept after visiting all pages ({lp_new})")
    acc_old, acc_new = json.loads(seed["lw_acc_live"]), json.loads(now["lw_acc_live"] or "{}")
    check(acc_new.get("trades") == acc_old["trades"] and acc_new.get("cash") == acc_old["cash"] and acc_new.get("start") == acc_old["start"],
          "v2.2.0 data: practice account (trades, cash, start) unchanged")
    pg.goto(BASE + "/de/journal/", wait_until="load")
    pg.click("[data-tab=list]")
    check("BTCUSDT" in pg.inner_text("main") and "ETHUSDT" in pg.inner_text("main"), "v2.2.0 data: journal trades still listed")
    check(errs == [], f"v2.2.0 data: no page errors {errs[:2]}")
    ctx.close()

    # —— responsive sizes on key pages ——
    bad = []
    for width in (360, 768, 1024):
        ctx, pg, errs = new_page(width)
        for path in ("", "calculator/", "trade/", "journal/", "learn/", "news/", "teacher/"):
            for lang in ("de/", "ar/"):
                errs.clear()
                pg.goto(BASE + "/" + lang + path, wait_until="load")
                pg.wait_for_timeout(150)
                ov = overflow(pg)
                small = pg.evaluate("[...document.querySelectorAll('main p, main li')].filter(e => e.offsetParent && e.textContent.trim().length > 20 && parseFloat(getComputedStyle(e).fontSize) < 12).length")
                if ov > 1 or errs or small:
                    bad.append((width, lang + path, ov, small, errs[:1]))
        ctx.close()
    check(bad == [], f"v3 360/768/1024: no overflow, body text ≥ 12 px, no page errors ({bad[:4]})")

    b.close()
