"""v3.8.0 growth + sharing – Playwright checks on the desktop (1440×900) and the phone (390×844, touch).

1. Anonymous statistics (GoatCounter, cookieless): no cookies on any page, nothing sent without a code, with a code
   only path/source/screen class + 6 anonymous events, opt-out on "My data" stops everything, DNT/GPC respected,
   privacy page explains it in 7 languages.
2. Trade cards ("Share as image"): journal, practice (paper), replay and calculator; values for LONG and SHORT equal
   the trade; 9:16 and 1:1; prices can be hidden; money only on request; PNG download.
3. /teacher/ "Free for your students" (7 languages, example task fills the form).
4. SEO landing pages (/tools/…): 7 languages, JSON-LD, tool link, phone layout.
5. /staging/ test copy: noindex, test bar, paths stay inside /staging/, statistics off.
Beacons are captured by a stub of navigator.sendBeacon – no request leaves the test browser.
"""
from sheet_lib import wrap
import json
import os
import re

QUIET = ("try{localStorage.setItem('lw_tour_calc','no');localStorage.setItem('lw_tour_practice','no');localStorage.setItem('tc_lang_chosen','1');"
         "localStorage.setItem('lw_migrate_hint_seen','1');localStorage.setItem('lw_install_dismiss_until', String(Date.now() + 864e5));"
         "localStorage.setItem('lw_experience','beginner');localStorage.setItem('lw_checklist', JSON.stringify({hidden:true}));}catch(e){}")
BEACON = "window.__beacons=[];try{Object.defineProperty(Navigator.prototype,'sendBeacon',{configurable:true,value:function(u){window.__beacons.push(String(u));return true;}});}catch(e){}"
WITH_CODE = "window.LOTWISE_GC_CODE='lwtest';window.LOTWISE_STATS_TEST=true;"
LANGS = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
JOURNAL_SEED = """(() => { if (localStorage.getItem('lw_journal')) return;
  const base = { checklist: {}, ruleBreaks: [], feeling: 'calm', setup: 'fvg', note: 'secret note', equity: '12345', exchange: 'Binance' };
  const trades = [
    Object.assign({ id: 1, openedAt: '2026-11-02T10:00:00.000Z', closedAt: '2026-11-02T12:00:00.000Z', side: 'LONG', market: 'BTCUSDT',
      entry: '100', stop: '95', tp: '115', exit: '110', qty: '2', resultUsdt: '20', resultR: '2' }, base),
    Object.assign({ id: 2, openedAt: '2026-11-03T10:00:00.000Z', closedAt: '2026-11-03T12:00:00.000Z', side: 'SHORT', market: 'ETHUSDT',
      entry: '100', stop: '104', tp: '92', exit: '106', qty: '2', resultUsdt: '-12', resultR: '-1.5' }, base)];
  localStorage.setItem('lw_journal', JSON.stringify({ version: 1, trades: trades, checklist: [], customSetups: [], lastBackupAt: Date.now(), seq: 2 }));
})();"""


def run_v380(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()
    out_dir = art_dir or os.environ.get("LW_ART_DIR")

    def new_page(width=1440, touch=False, init="", accept_downloads=True):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, device_scale_factor=1 if not out_dir else 2,
                            service_workers="block", has_touch=touch, is_mobile=touch, accept_downloads=accept_downloads)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        ctx.add_init_script(QUIET + BEACON + init)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def shot(pg, name, sel=None):
        if not out_dir:
            return
        try:
            (pg.locator(sel).first.screenshot(path=f"{out_dir}/{name}.png") if sel else pg.screenshot(path=f"{out_dir}/{name}.png"))
        except Exception as e:
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    def card_png(pg, name):
        if not out_dir:
            return
        try:
            import base64
            d = pg.evaluate("document.getElementById('lwCardCv').toDataURL('image/png')")
            open(f"{out_dir}/{name}.png", "wb").write(base64.b64decode(d.split(",")[1]))
        except Exception as e:
            print("  (card png skipped:", name, str(e)[:80], ")")

    beacons = lambda pg: pg.evaluate("window.__beacons.slice()")

    # ———————————————————————————————— 1. statistics: no cookies, no code → nothing sent
    ctx, pg, errs = new_page()
    cookie_pages = ["/", "/de/trade/", "/de/calculator/", "/de/journal/", "/de/storage/", "/de/datenschutz/", "/de/tools/paper-trading/", "/de/teacher/", "/de/learn/"]
    doc_cookies = []
    for p in cookie_pages:
        pg.goto(BASE + p, wait_until="load")
        pg.wait_for_timeout(250)
        doc_cookies.append(pg.evaluate("document.cookie"))
    check(ctx.cookies() == [] and all(c == "" for c in doc_cookies), f"stats: no cookies on {len(cookie_pages)} pages ({ctx.cookies()[:1]}, {[c for c in doc_cookies if c][:1]})")
    check(pg.evaluate("LotwiseStats.reason()") == "nocode" and beacons(pg) == [], "stats: without a GoatCounter code nothing is sent")
    gc_script = pg.evaluate("[...document.scripts].filter(s => /lotwise-stats\\.js/.test(s.src)).length")
    check(gc_script == 1, f"stats: lotwise-stats.js on every page (1 script tag, got {gc_script})")
    csp = pg.evaluate("(document.querySelector('meta[http-equiv=Content-Security-Policy]') || {}).content || ''")
    check("goatcounter" not in csp, "stats: CSP unchanged while no code is set (no GoatCounter host)")
    check(errs == [], f"stats: no page errors {errs[:2]}")
    ctx.close()

    # ———————————————————————————————— with a code: pageview, return category, events, no personal data
    ctx, pg, errs = new_page(init=WITH_CODE + "try{localStorage.setItem('lw_last_use','2026-12-01')}catch(e){}")
    pg.goto(BASE + "/de/calculator/?entry=12345&name=max", referer="https://www.tiktok.com/@someone/video/1", wait_until="load")
    pg.wait_for_function("window.__beacons.length >= 2", timeout=5000)
    bc = beacons(pg)
    pv = bc[0]
    check(pv.startswith("https://lwtest.goatcounter.com/count?") and "p=%2Fde%2Fcalculator%2F" in pv and "r=tiktok" in pv and "s=" in pv,
          f"stats: pageview = path + source + screen class ({pv[:140]})")
    check(not re.search(r"12345|name=max|someone|video", " ".join(bc)), "stats: no query string, no referrer path, no personal data in the beacons")
    check(any("p=visit-30d" in u for u in bc), f"stats: returning visitor category from the local date only (visit-30d) ({[u[38:60] for u in bc]})")
    check(re.fullmatch(r"\d{4}-\d{2}-\d{2}", pg.evaluate("localStorage.getItem('lw_last_use')") or "") is not None, "stats: only a date is kept on the device")
    for k, v in (("#i_equity", "1000"), ("#i_risk", "1"), ("#i_entry", "100"), ("#i_stop", "95")):
        if pg.query_selector(k):
            pg.fill(k, v)
    pg.wait_for_timeout(400)
    ev = [u for u in beacons(pg) if "event-" in u]
    check(len([u for u in ev if "p=event-calc" in u]) == 1 and all("e=true" in u for u in ev), f"stats: 'calculation done' counted once per page view ({len(ev)})")
    ctx.close()

    # events from the other pages are wired (paper trade, replay, lesson, teacher task, card) – checked via the API names
    ctx, pg, errs = new_page(init=WITH_CODE)
    pg.goto(BASE + "/de/storage/", wait_until="load")
    check(pg.is_visible("#statsCard") and pg.is_checked("#statsAllow"), "stats opt-out: switch on 'Meine Daten' (on by default)")
    check("an" in pg.inner_text("#statsStatus").lower(), f"stats opt-out: status line ({pg.inner_text('#statsStatus')[:60]})")
    shot(pg, "v380_storage_optout", "#statsCard")
    pg.uncheck("#statsAllow")
    check(pg.evaluate("localStorage.getItem('lw_stats_optout')") == "1" and "aus" in pg.inner_text("#statsStatus"), "stats opt-out: switching off is stored on this device")
    pg.evaluate("window.__beacons.length = 0")
    for p in ("/de/calculator/", "/de/trade/", "/"):
        pg.goto(BASE + p, wait_until="load")
        pg.wait_for_timeout(300)
        check(beacons(pg) == [] and pg.evaluate("LotwiseStats.reason()") == "optout" and pg.evaluate("LotwiseStats.event('card-shared')") is False,
              f"stats opt-out: nothing sent on {p}")
    pg.goto(BASE + "/de/storage/", wait_until="load")
    pg.check("#statsAllow")
    check(pg.evaluate("localStorage.getItem('lw_stats_optout')") is None, "stats opt-out: switching on again removes the flag")
    ctx.close()

    ctx, pg, errs = new_page(init=WITH_CODE + "try{Object.defineProperty(Navigator.prototype,'globalPrivacyControl',{get:function(){return true}})}catch(e){}")
    pg.goto(BASE + "/de/", wait_until="load")
    pg.wait_for_timeout(300)
    check(beacons(pg) == [] and pg.evaluate("LotwiseStats.reason()") == "dnt", "stats: Global Privacy Control / Do Not Track → nothing sent")
    ctx.close()

    # privacy page, 7 languages
    ctx, pg, errs = new_page()
    heads = []
    for L in LANGS:
        pg.goto(BASE + "/" + L + "datenschutz/", wait_until="load")
        heads.append(pg.inner_text("#stats h2") if pg.query_selector("#stats h2") else "")
        if L == "de/":
            check("GoatCounter" in pg.inner_text("#stats") and "Cookie" in pg.inner_text("#stats") and pg.inner_text("#pStatsStatus").strip() != "",
                  "privacy de: statistics section names GoatCounter, cookies, opt-out status")
            shot(pg, "v380_privacy_stats", "#stats")
    check(all(heads) and len(set(heads)) == 7, f"privacy: statistics section in 7 languages ({heads})")
    ctx.close()

    # ———————————————————————————————— 2. trade cards
    def open_card_check(pg, side, expect, label, png=None):
        pg.wait_for_selector("#lwCardDlg[open]", timeout=5000)
        cur = pg.evaluate("LotwiseCard.current()")
        ok = all(str(cur.get(k)) == str(v) for k, v in expect.items()) and cur["side"] == side
        check(ok, f"card {label}: values = trade ({ {k: cur.get(k) for k in list(expect) + ['side']} })")
        wh = pg.evaluate("[document.getElementById('lwCardCv').width, document.getElementById('lwCardCv').height]")
        check(wh == [1080, 1920], f"card {label}: 9:16 image 1080×1920 ({wh})")
        if png:
            card_png(pg, png)
        return cur

    ctx, pg, errs = new_page(init=JOURNAL_SEED + WITH_CODE)
    pg.goto(BASE + "/de/journal/", wait_until="load")
    pg.click('[data-tab="list"]') if pg.query_selector('[data-tab="list"]') else None
    pg.wait_for_selector("[data-card]", timeout=8000)
    check(pg.locator("[data-card]").count() == 2 and pg.inner_text("[data-card]").strip() == "Als Bild teilen", "card journal: 'Als Bild teilen' on every trade")
    pg.click('[data-card="1"]')
    c = open_card_check(pg, "LONG", {"entry": "100", "stop": "95", "tp": "115", "exit": "110", "crv": "3.00", "r": "2.00", "rText": "+2.00 R"}, "journal LONG", "v380_card_long_story")
    check(c["money"] is None, "card journal: no money amount by default")
    dump = json.dumps(c)
    check("secret" not in dump and "12345" not in dump, "card: no note, no account size on the card")
    pg.click('input[name="lwcf"][value="square"]')
    check(pg.evaluate("[document.getElementById('lwCardCv').width, document.getElementById('lwCardCv').height]") == [1080, 1080], "card: 1:1 image 1080×1080")
    card_png(pg, "v380_card_long_square")
    pg.check("#lwCardHide")
    h = pg.evaluate("LotwiseCard.current()")
    check(h["entry"] is None and h["stop"] is None and h["exit"] is None and h["r"] == "2.00", "card: 'Preise ausblenden' hides prices, keeps R")
    pg.uncheck("#lwCardHide")
    pg.check("#lwCardMoney")
    check(pg.evaluate("LotwiseCard.current().money") == "+20.00 USDT", "card: money only when the user ticks it")
    pg.evaluate("window.__beacons.length = 0")
    with pg.expect_download(timeout=8000) as dl:
        pg.click("#lwCardDl")
    d = dl.value
    check(d.suggested_filename.endswith(".png") and "long" in d.suggested_filename, f"card: PNG download ({d.suggested_filename})")
    if out_dir:
        d.save_as(f"{out_dir}/v380_card_download.png")
    check(any("p=event-card-shared" in u for u in beacons(pg)), "card: anonymous 'card shared' event")
    pg.click("#lwCardClose")
    pg.click('[data-card="2"]')
    open_card_check(pg, "SHORT", {"entry": "100", "stop": "104", "tp": "92", "exit": "106", "crv": "2.00", "r": "-1.50", "rText": "−1.50 R"}, "journal SHORT", "v380_card_short_story")
    pg.click("#lwCardClose")
    check(errs == [], f"card journal: no page errors {errs[:2]}")
    ctx.close()

    # practice (paper) + replay: closed trades in the practice journal table
    ctx, pg, errs = new_page()
    pg.goto(BASE + "/de/trade/", wait_until="load")
    pg.wait_for_function("typeof mode !== 'undefined' && typeof A === 'function' && chart.data.length > 50", timeout=20000)
    pg.evaluate("""() => { const a = A(); const t0 = chart.data[chart.data.length - 40].t, t1 = chart.data[chart.data.length - 5].t;
      a.trades.push({ id: 'v380L', symbol: 'BTC', exchange: 'binance', side: 'LONG', qty: '0.5', entry: '100', exit: '110', sl: '95', tp: '115',
        openTime: t0, closeTime: t1, reason: 'Manual', gross: '5', fees: '0.1', net: '4.9', r: '1.96' });
      a.trades.push({ id: 'v380S', symbol: 'BTC', exchange: 'binance', side: 'SHORT', qty: '0.5', entry: '100', exit: '92', sl: '104', tp: '92',
        openTime: t0, closeTime: t1, reason: 'TP', gross: '4', fees: '0.1', net: '3.9', r: '1.95' });
      renderJournal(); }""")
    pg.wait_for_selector('#jt [data-card="v380L"]', timeout=5000)
    pg.click('#jt [data-card="v380L"]')
    c = open_card_check(pg, "LONG", {"entry": "100.00", "stop": "95.00", "tp": "115.00", "exit": "110.00", "crv": "3.00", "r": "1.96"}, "paper LONG", "v380_card_paper_long")
    check(c["kind"] == "paper", "card paper: footer 'Paper Trading – kein echtes Geld'")
    pg.click("#lwCardClose")
    pg.click('#jt [data-card="v380S"]')
    open_card_check(pg, "SHORT", {"entry": "100.00", "stop": "104.00", "tp": "92.00", "exit": "92.00", "crv": "2.00", "r": "1.95", "rText": "+1.95 R"}, "paper SHORT")
    pg.click("#lwCardClose")
    check(errs == [], f"card paper: no page errors {errs[:2]}")
    ctx.close()

    ctx, pg, errs = new_page()
    pg.goto(BASE + "/de/trade/", wait_until="load")
    pg.wait_for_function("typeof mode !== 'undefined' && mode === 'live' && chart.data.length > 50", timeout=20000)
    pg.click("#mode_replay")
    pg.wait_for_function("mode === 'replay'", timeout=10000)
    pg.evaluate("""() => { const a = A(); a.trades.push({ id: 'v380R', symbol: 'BTC', exchange: 'binance', side: 'SHORT', qty: '1', entry: '3000', exit: '2880',
        sl: '3060', tp: '2880', openTime: Date.now() - 864e5, closeTime: Date.now() - 36e5, reason: 'TP', gross: '120', fees: '1', net: '119', r: '1.98' }); renderJournal(); }""")
    pg.wait_for_selector('#jt [data-card="v380R"]', timeout=5000)
    pg.click('#jt [data-card="v380R"]')
    c = open_card_check(pg, "SHORT", {"crv": "2.00", "r": "1.98"}, "replay SHORT", "v380_card_replay_short")
    check(c["kind"] == "replay", "card replay: footer 'Replay-Übung – kein echtes Geld'")
    ctx.close()

    # calculator (plan card: CRV, no result)
    ctx, pg, errs = new_page()
    pg.goto(BASE + "/de/calculator/", wait_until="load")
    for side, vals, crv in (("LONG", ("100", "95", "110"), "2.00"), ("SHORT", ("100", "105", "90"), "2.00")):
        pg.click(f'button[data-side="{side}"]')
        pg.fill("#i_entry", vals[0]); pg.fill("#i_stop", vals[1]); pg.fill("#i_tp", vals[2])
        pg.wait_for_selector("#calcCard", timeout=5000)
        pg.click("#calcCard")
        c = open_card_check(pg, side, {"entry": vals[0], "stop": vals[1], "tp": vals[2], "crv": crv}, f"calculator {side}")
        check(c["kind"] == "calc" and c["r"] is None and c["closed"] is False, f"card calculator {side}: plan only, no result")
        pg.click("#lwCardClose")
    check(errs == [], f"card calculator: no page errors {errs[:2]}")
    ctx.close()

    # phone: dialog fits, big buttons, 7 languages of the button
    ctx, pg, errs = new_page(390, touch=True, init=JOURNAL_SEED)
    pg.goto(BASE + "/de/journal/", wait_until="load")
    pg.click('[data-tab="list"]') if pg.query_selector('[data-tab="list"]') else None
    pg.wait_for_selector("[data-card]", timeout=8000)
    pg.tap('[data-card="2"]')
    pg.wait_for_selector("#lwCardDlg[open]")
    box = pg.evaluate("(() => { const r = document.getElementById('lwCardDlg').getBoundingClientRect(); return [r.left, r.right, innerWidth]; })()")
    btn = pg.evaluate("Math.min(...[...document.querySelectorAll('#lwCardDlg button, #lwCardDlg label')].map(b => b.getBoundingClientRect().height))")
    check(box[0] >= 0 and box[1] <= box[2] + 0.5 and btn >= 44, f"card phone: dialog fits 390 px, controls ≥ 44 px ({box}, {btn})")
    shot(pg, "v380_phone_card_dialog")
    ctx.close()
    ctx, pg, errs = new_page(init=JOURNAL_SEED)
    names = []
    for L in LANGS:
        pg.goto(BASE + "/" + L + "journal/", wait_until="load")
        pg.click('[data-tab="list"]') if pg.query_selector('[data-tab="list"]') else None
        pg.wait_for_selector("[data-card]", timeout=8000)
        names.append(pg.inner_text("[data-card]").strip())
    check(len(set(names)) == 7, f"card: button in 7 languages ({names})")
    ctx.close()

    # ———————————————————————————————— 3. teacher
    ctx, pg, errs = new_page()
    hs = []
    for L in LANGS:
        pg.goto(BASE + "/" + L + "teacher/", wait_until="load")
        hs.append(pg.inner_text("#hFree"))
    check(len(set(hs)) == 7, f"teacher: 'Kostenlos für deine Schüler' in 7 languages ({hs})")
    pg.goto(BASE + "/de/teacher/", wait_until="load")
    check(pg.locator("#free .free-list li").count() == 3 and pg.locator('#free a[href="../kontakt/"]').count() == 1, "teacher: 3 advantages + contact page link")
    pg.click("#freeExBtn")
    check(pg.input_value("#fTitle") == "Supply & Demand: 4 Zonen markieren" and pg.input_value("#fN") == "150" and pg.is_checked("#fSlReq"),
          f"teacher: example task fills the form ({pg.input_value('#fTitle')})")
    shot(pg, "v380_teacher_free", "#free")
    pg.goto(BASE + "/es/teacher/", wait_until="load")
    pg.click("#tplSd")
    check("Oferta" in pg.input_value("#fTitle"), f"teacher es: S&D template now translated ({pg.input_value('#fTitle')})")
    check(errs == [], f"teacher: no page errors {errs[:2]}")
    ctx.close()

    # ———————————————————————————————— 4. landing pages
    ctx, pg, errs = new_page()
    titles = []
    for L in LANGS:
        for slug in ("position-size-calculator", "paper-trading", "trading-journal", "replay-trading"):
            pg.goto(BASE + "/" + L + "tools/" + slug + "/", wait_until="load")
            titles.append(pg.title())
            if slug == "position-size-calculator":
                ld = pg.evaluate("JSON.parse(document.querySelector('script[type=\"application/ld+json\"]').textContent)")
                types = sorted(g["@type"] for g in ld["@graph"])
                check(types == ["BreadcrumbList", "FAQPage", "WebApplication"], f"landing {L or 'en/'}: JSON-LD {types}")
    check(len(set(titles)) == 28, f"landing: 28 pages with their own title ({len(set(titles))})")
    pg.goto(BASE + "/de/tools/position-size-calculator/", wait_until="load")
    check("0,016667 BTC" in pg.inner_text("[data-lp-example]"), "landing de: example = calculator engine (0,016667 BTC)")
    pg.click("[data-lp-tool]")
    pg.wait_for_url("**/de/calculator/", timeout=8000)
    check(True, "landing: tool link opens the calculator")
    check(errs == [], f"landing: no page errors {errs[:2]}")
    ctx.close()
    ctx, pg, errs = new_page(390, touch=True)
    pg.goto(BASE + "/de/tools/paper-trading/", wait_until="load")
    ow = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check(ow <= 1, f"landing phone: no horizontal overflow ({ow})")
    shot(pg, "v380_phone_landing")
    ctx.close()

    # ———————————————————————————————— 5. staging copy (if built)
    import pathlib
    root = pathlib.Path(__file__).resolve().parent.parent
    if (root / "staging" / "index.html").is_file():
        ctx, pg, errs = new_page(init=WITH_CODE)
        pg.goto(BASE + "/staging/de/trade/", wait_until="load")
        pg.wait_for_function("typeof mode !== 'undefined' && chart.data.length > 50", timeout=20000)
        _v = __import__("re").search(r'var VERSION = "([0-9.]+)"', (root / "src" / "lotwise-guide.js").read_text()).group(1)
        check(pg.is_visible("#lwStagingBar") and f"TESTSEITE v{_v}" in pg.inner_text("#lwStagingBar"), f"staging: test bar with version {_v}")
        check(pg.evaluate("document.querySelector('meta[name=robots]').content") == "noindex,nofollow", "staging: noindex")
        check(pg.evaluate("LotwiseStats.reason()") == "staging" and beacons(pg) == [], "staging: statistics off")
        local = pg.evaluate("[...document.querySelectorAll('script[src], link[href]')].map(e => e.getAttribute('src') || e.getAttribute('href')).filter(u => u.startsWith('/') && !u.startsWith('/staging/'))")
        check(local == [], f"staging: scripts/styles load from /staging/ ({local[:3]})")
        lang_url = pg.evaluate("typeof LotwiseLang !== 'undefined' && LotwiseLang.urlFor ? LotwiseLang.urlFor('tr') : ''")
        check(lang_url in ("", "/staging/tr/trade/"), f"staging: language switch stays in /staging/ ({lang_url})")
        hrefs = pg.evaluate("[...document.querySelectorAll('a[href^=\"/\"]')].map(a => a.getAttribute('href')).filter(h => !h.startsWith('/staging/'))")
        check(hrefs == [], f"staging: no link back to the live site ({hrefs[:3]})")
        shot(pg, "v380_staging_trade")
        check(errs == [], f"staging: no page errors {errs[:2]}")
        ctx.close()
        robots = (root / "robots.txt").read_text()
        check("Disallow: /staging/" in robots, "staging: robots.txt disallows /staging/")
    b.close()
