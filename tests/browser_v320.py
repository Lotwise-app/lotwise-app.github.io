"""v3.2.0 "Journal, Academy, Trust" – Playwright checks.

Imported by tests/browser_test.py (run_v320). Covers: journal dashboard metrics on a seeded set (drawdown vs
equity, profit factor, avg R, per-setup table, psychology tags) at 390 and 1440 px; academy progress, continue
and the Replay deep link; markets/news cards with fresh, stale and failing sources; the trust pages in 7
languages; the help assistant in 7 languages; the migration banner logic; v3.1.0 data intact after the upgrade.
"""
from sheet_lib import wrap
import json
import time
from datetime import datetime, timezone
from pathlib import Path

from browser_v310 import route_ref, FAKE_WS_REF, REF_NOW

LANGS = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
EXTERNAL = ["https://fapi.binance.com/**", "https://www.okx.com/**", "https://api.hyperliquid.xyz/**", "https://api.kraken.com/**",
            "https://api.frankfurter.dev/**", "https://api.frankfurter.app/**", "https://data-api.binance.vision/**", "https://api.binance.com/**"]
QUIET = ("try{localStorage.setItem('lw_tour_calc','no');localStorage.setItem('lw_tour_practice','no');localStorage.setItem('tc_lang_chosen','1');"
         "localStorage.setItem('lw_migrate_hint_seen','1');localStorage.setItem('lw_install_dismiss_until', String(Date.now() + 864e5));}catch(e){}")
TRUST = ["about", "faq", "storage", "legal"]
FIXTURE_V310 = Path(__file__).resolve().parent / "fixtures" / "v310-storage.json"
JOURNAL_SEED = """(() => { if (sessionStorage.getItem('jSeed') || localStorage.getItem('lw_journal')) return; sessionStorage.setItem('jSeed', '1');
  const mk = (i, usdt, r, setup, extra) => Object.assign({ id: i, openedAt: '2026-01-0' + i + 'T10:00:00.000Z', closedAt: '2026-01-0' + i + 'T12:00:00.000Z',
    side: 'LONG', market: 'BTCUSDT', exchange: 'Binance', setup: setup, feeling: 'calm', ruleBreaks: [], note: '', checklist: {},
    equity: i === 1 ? '1000' : null, resultUsdt: String(usdt), resultR: String(r) }, extra || {});
  const trades = [mk(1, 20, 2, 'fvg'), mk(2, -10, -1, 'fvg', { feeling: 'fomo', ruleBreaks: ['chase'] }),
    mk(3, -10, -1, 'bos', { ruleBreaks: ['movedSl'], tags: ['revenge'] }), mk(4, 5, 0.5, 'bos', { note: 'waited too long #hesitation' }),
    mk(5, -10, -1, 'fvg', { ruleBreaks: ['movedSl'] })];
  localStorage.setItem('lw_journal', JSON.stringify({ version: 1, trades: trades, checklist: [], customSetups: [], lastBackupAt: Date.now(), seq: 5 }));
})();"""


def news_fixture(now_ms):
    iso = lambda ms: datetime.fromtimestamp(ms / 1000, tz=timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    items = [
        {"title": "Bitcoin fixture headline (fresh)", "link": "https://example.org/btc-fresh", "source": "Example Wire", "sourceId": "ex",
         "lang": "en", "topics": ["btc"], "publishedAt": iso(now_ms - 2 * 3600000)},
        {"title": "Gold fixture headline (older than a day)", "link": "https://example.org/gold-old", "source": "Example Metals", "sourceId": "ex2",
         "lang": "en", "topics": ["gold"], "publishedAt": iso(now_ms - 30 * 3600000)},
        {"title": "Ethereum Testmeldung", "link": "https://example.org/eth-de", "source": "Beispiel", "sourceId": "ex3",
         "lang": "de", "topics": ["eth"], "publishedAt": iso(now_ms - 3600000)},
    ]
    return {"fetchedAt": iso(now_ms - 10 * 60000), "items": items}


def run_v320(pw, BASE, check, route_apis, hyperliquid, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

    def overflow(pg):
        return pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")

    def page_errs(errs):
        return [e for e in errs if "ResizeObserver" not in e]

    def new_page(width=390, init="", routes=True, when=None, quiet=QUIET):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, device_scale_factor=2 if width < 500 else 1,
                            service_workers="block")
        if routes:
            route_ref(ctx, route_apis, hyperliquid)
        ctx.add_init_script(FAKE_WS + FAKE_WS_REF)
        ctx.add_init_script(quiet + init)
        pg = wrap(ctx.new_page())
        if when is not None:
            pg.clock.install(time=when)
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

    def route_news(pg, now_ms):
        body = json.dumps(news_fixture(now_ms))
        pg.route("**/data/news.json", lambda r: r.fulfill(status=200, content_type="application/json", body=body))

    # ——————————————————— markets: uniform cards, fresh / stale / failing ———————————————————
    now_ms = int(time.time() * 1000)
    ctx, pg, errs = new_page(390)
    route_news(pg, now_ms)
    pg.goto(BASE + "/markets/", wait_until="domcontentloaded")
    pg.wait_for_function("document.querySelectorAll('.mcard [data-lw-meta]').length === 4", timeout=20000)
    pg.wait_for_function("document.querySelectorAll('.rcard [data-lw-meta], .rcard [data-lw-state=error]').length === 5", timeout=20000)
    info = pg.evaluate("""() => [...document.querySelectorAll('.mcard')].map(c => ({ id: c.dataset.market,
        src: (c.querySelector('.lw-meta-src') || {}).textContent || '', upd: (c.querySelector('.lw-meta-upd') || {}).textContent || '',
        stale: !c.querySelector('[data-lw-stale]').hidden }))""")
    check(all(i["src"].startswith("Source: ") and ("OKX" in i["src"] or "Binance" in i["src"]) for i in info), f"markets: every card names its source ({[i['src'] for i in info]})")
    check(all(i["upd"].startswith("Updated ") and ":" in i["upd"] for i in info), f"markets: every card shows 'Updated hh:mm' ({[i['upd'] for i in info][:2]})")
    check(not any(i["stale"] for i in info), "markets: fresh crypto/metal cards are not marked stale")
    check(pg.query_selector(".mcard [data-lw-state=loading], .rcard [data-lw-state=loading]") is None, "markets: no spinner left on the cards after loading")
    ref = pg.evaluate("""() => [...document.querySelectorAll('.rcard')].map(c => ({ id: c.dataset.ref, ok: !!c.querySelector('[data-lw-meta]'),
        src: (c.querySelector('.lw-meta-src') || {}).textContent || '', stale: c.classList.contains('is-stale'),
        note: (c.querySelector('.m-stale-note') || {}).textContent || '', price: (c.querySelector('.big') || {}).textContent || '' }))""")
    check([r["id"] for r in ref] == ["EURUSD", "GBPUSD", "USDJPY", "US500", "NAS100"] and all(r["ok"] for r in ref),
          f"markets: forex + index reference cards rendered ({[(r['id'], r['ok']) for r in ref]})")
    check(all(("Kraken" in r["src"]) == r["id"].endswith(("USD", "JPY")) or r["id"] in ("US500", "NAS100") for r in ref)
          and all("Hyperliquid" in r["src"] for r in ref if r["id"] in ("US500", "NAS100")), "markets: reference cards name Kraken / Hyperliquid xyz")
    # the mocked reference market ends at REF_NOW (in the past) → no new price → stale marker with retry
    check(all(r["stale"] and "No new price since" in r["note"] for r in ref), f"markets: old reference prices are marked stale ({[r['note'][:40] for r in ref][:2]})")
    check(pg.query_selector(".rcard .m-stale-note [data-lw-retry]") is not None, "markets: stale card offers 'Try again'")
    check("Reference price, not your broker" in pg.inner_text(".rcard[data-ref=US500]"), "markets: reference note on index card")
    check(overflow(pg) <= 1 and page_errs(errs) == [], f"markets 390: no overflow, no page errors {page_errs(errs)[:2]}")
    hl = pg.evaluate("""() => [...document.querySelectorAll('.mcard .m-news .ncard')].map(li => ({ a: li.querySelector('a.ntitle').getAttribute('rel'),
        t: li.querySelector('a.ntitle').getAttribute('target'), ext: !!li.querySelector('svg.lw-ext'), time: !!li.querySelector('time[datetime]') }))""")
    check(len(hl) >= 1 and all(h["a"] and "noopener" in h["a"] and h["t"] == "_blank" and h["ext"] and h["time"] for h in hl),
          f"markets: headlines open the original in a new tab with rel=noopener + external icon ({hl[:1]})")
    pg.query_selector(".mcard[data-market=BTC]").scroll_into_view_if_needed()
    shot(pg, "v320-markets-cards-390", ".mcard[data-market=BTC]")
    shot(pg, "v320-markets-ref-stale-390", ".rcard[data-ref=EURUSD]")
    ctx.close()

    # page left open for >10 min → cards say the data may be outdated (clock pinned to the mocked reference time)
    ctx, pg, errs = new_page(390, when=REF_NOW)
    pg.goto(BASE + "/de/markets/", wait_until="domcontentloaded")
    pg.wait_for_function("document.querySelectorAll('.rcard [data-lw-meta]').length === 5", timeout=20000)
    check(pg.evaluate("[...document.querySelectorAll('.rcard')].every(c => !c.classList.contains('is-stale'))"), "markets: current reference prices are not stale")
    check("Quelle: Kraken" in pg.inner_text(".rcard[data-ref=EURUSD]") and "Aktualisiert" in pg.inner_text(".rcard[data-ref=EURUSD]"), "markets de: source + updated in German")
    pg.clock.fast_forward("11:00")
    pg.wait_for_timeout(300)
    note = pg.evaluate("(document.querySelector('.rcard[data-ref=EURUSD] .m-stale-note') || {}).textContent || ''")
    check("Letzte Aktualisierung" in note and pg.evaluate("!document.querySelector('.rcard[data-ref=EURUSD] [data-lw-stale]').hidden"),
          f"markets de: after 11 min without refresh the card is marked outdated ({note[:60]})")
    ctx.close()

    # every source fails → error state with retry on every card, never an endless spinner
    ctx, pg, errs = new_page(390, routes=False)
    for pat in EXTERNAL:
        ctx.route(pat, lambda r: r.abort())
    t0 = time.time()
    pg.goto(BASE + "/tr/markets/", wait_until="domcontentloaded")
    pg.wait_for_function("document.querySelectorAll('.mcard [data-lw-state=error]').length === 4 && document.querySelectorAll('.rcard [data-lw-state=error]').length === 5", timeout=20000)
    check(time.time() - t0 < 16, f"markets: all 9 cards in error state within 16 s ({time.time() - t0:.1f}s)")
    check(pg.query_selector("[data-lw-state=loading]") is None, "markets fail: no spinner left")
    msg = pg.inner_text(".rcard[data-ref=US500] [data-lw-state=error]")
    check("Hyperliquid" in msg and "Tekrar dene" in msg, f"markets tr: reference card names the source + retry ({msg[:70]})")
    pg.click(".rcard[data-ref=EURUSD] [data-lw-retry]")
    pg.wait_for_function("document.querySelector('.rcard[data-ref=EURUSD] [data-lw-state=error]')", timeout=15000)
    check(True, "markets: retry on a reference card ends in an error state again (no endless spinner)")
    shot(pg, "v320-markets-error-390", ".rcard[data-ref=EURUSD]")
    check(page_errs(errs) == [], f"markets fail: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # ——————————————————— news cards ———————————————————
    for width in (390, 1440):
        ctx, pg, errs = new_page(width)
        route_news(pg, now_ms)
        pg.goto(BASE + "/news/", wait_until="domcontentloaded")
        pg.wait_for_selector("#newsList .ncard", timeout=10000)
        cards = pg.evaluate("""() => [...document.querySelectorAll('#newsList .ncard')].map(li => ({ src: li.querySelector('.nsrc').textContent,
            rel: li.querySelector('a.ntitle').getAttribute('rel'), target: li.querySelector('a.ntitle').getAttribute('target'),
            href: li.querySelector('a.ntitle').getAttribute('href'), ext: !!li.querySelector('svg.lw-ext'), old: li.dataset.old,
            badge: (li.querySelector('.nold') || {}).textContent || '', time: (li.querySelector('time') || {}).textContent || '',
            dt: (li.querySelector('time') || {getAttribute(){return ''}}).getAttribute('datetime') }))""")
        check(len(cards) == 2, f"news {width}: page-language + English items listed ({len(cards)})")
        fresh = [c for c in cards if "btc" in c["href"]]
        old = [c for c in cards if "gold" in c["href"]]
        check(fresh and fresh[0]["src"] == "Example Wire" and fresh[0]["old"] == "0" and "h ago" in fresh[0]["time"] and "·" in fresh[0]["time"],
              f"news {width}: source + relative · absolute time ({fresh[:1]})")
        check(old and old[0]["old"] == "1" and "Older than 24 h" in old[0]["badge"], f"news {width}: item older than 24 h is marked ({old[:1]})")
        check(all(c["rel"] and "noopener" in c["rel"] and c["target"] == "_blank" and c["ext"] and c["dt"] for c in cards), "news: links open the original with rel=noopener + external icon")
        check(overflow(pg) <= 1 and page_errs(errs) == [], f"news {width}: no overflow, no page errors {page_errs(errs)[:2]}")
        if width == 390:
            shot(pg, "v320-news-cards-390", "#newsList")
        ctx.close()
    ctx, pg, errs = new_page(390)
    pg.route("**/data/news.json", lambda r: r.abort())
    pg.goto(BASE + "/ar/news/", wait_until="domcontentloaded")
    pg.wait_for_selector("#newsList [data-lw-state=error] [data-lw-retry]", timeout=12000)
    check(pg.evaluate("document.documentElement.dir") == "rtl" and overflow(pg) <= 1, "news ar: error state with retry, RTL, no overflow")
    ctx.close()

    # ——————————————————— journal dashboard on a hand-calculated set ———————————————————
    # Equity 1000 → 1020 (peak) → 1010 → 1000 → 1005 → 995: drawdown 25 / 1020 = 2.45 %, PF 25/30, avg R −0.1 (tests/journal_test.js).
    for width in (390, 1440):
        ctx, pg, errs = new_page(width, JOURNAL_SEED)
        pg.goto(BASE + "/journal/#stats", wait_until="load")
        pg.wait_for_selector("[data-jd=maxDd] .jd-v", timeout=10000)
        v = pg.evaluate("() => Object.fromEntries([...document.querySelectorAll('[data-jd]')].map(c => [c.dataset.jd, c.querySelector('.jd-v').textContent.trim()]))")
        check(v.get("total") == "−5.00 USDT" and v.get("winRate") == "40.0 %" and v.get("pf") == "0.83" and v.get("avgR") == "−0.10 R",
              f"journal {width}: total, win rate, PF, avg R on the seeded set ({v})")
        check(v.get("maxDd") == "2.5 %", f"journal {width}: max drawdown measured against equity (2.45 % → 2.5 %, not 125 %) ({v.get('maxDd')})")
        strat = pg.evaluate("() => [...document.querySelectorAll('#jdStratTable tbody tr')].map(r => [...r.children].map(td => td.textContent.trim()))")
        check(len(strat) == 2 and strat[0][1] == "3" and strat[0][2] == "33.3 %" and strat[1][1] == "2" and strat[1][3] == "−0.25 R",
              f"journal {width}: per-strategy table (FVG 3 trades 33.3 %, BOS 2 trades −0.25 R) ({strat})")
        psy = pg.evaluate("() => Object.fromEntries([...document.querySelectorAll('#jdPsychTable tbody tr')].map(r => [r.dataset.tag, r.children[1].textContent.trim()]))")
        check(psy.get("movedStop") == "2" and psy.get("fomo") == "1" and psy.get("revenge") == "1" and psy.get("hesitation") == "1",
              f"journal {width}: psychology tags with counts ({psy})")
        check("3 of 5 closed trades had a rule break" in pg.inner_text("#jdRbCount") and pg.query_selector("#jdRbList li[data-rb]") is not None,
              f"journal {width}: rule breaks counted and listed")
        n_q = pg.evaluate("document.querySelectorAll('.jd-card .jd-q').length")
        n_cards = pg.evaluate("document.querySelectorAll('.jd-card').length")
        check(n_q == n_cards and n_q >= 6, f"journal {width}: a '?' on every metric ({n_q}/{n_cards})")
        pg.click("[data-jd=pf] .jd-q")
        pop = pg.evaluate("(() => { const p = document.querySelector('[data-jd=pf] .jd-pop'); return p && !p.hidden ? [p.textContent, (p.querySelector('a') || {}).getAttribute ? p.querySelector('a').getAttribute('href') : ''] : null; })()")
        check(pop is not None and pop[0].strip() != "" and ("lexicon" in (pop[1] or "") or "learn" in (pop[1] or "")),
              f"journal {width}: '?' opens a plain explanation with a lexicon/Learn link ({pop and pop[1]})")
        check(overflow(pg) <= 1 and page_errs(errs) == [], f"journal {width}: no overflow, no page errors {page_errs(errs)[:2]}")
        if width == 390:
            pg.click("[data-jd=pf] .jd-q")
            shot(pg, "v320-journal-dashboard-390", "#statCards")
            pg.query_selector("#jdStrategy").scroll_into_view_if_needed()
            shot(pg, "v320-journal-strategy-390", "#jdStrategy")
            shot(pg, "v320-journal-psychology-390", "#jdPsych")
            shot(pg, "v320-journal-equity-390", "#jdEquityCard")
        ctx.close()

    # ——————————————————— Learn academy: progress, continue, exercise deep link ———————————————————
    prog = json.dumps({"completed": {"1.1": True, "1.2": True, "1.3": True, "1.4": True, "1.5": True, "1.6": True, "2.1": True},
                       "stageTests": {"1": {"score": 9, "total": 10, "passed": True}}})
    seed_learn = ("(() => { if (sessionStorage.getItem('acSeed')) return; localStorage.setItem('lw_learn_progress', %s);"
                  "localStorage.setItem('lw_learn_last', JSON.stringify({ ch: '2.2', at: Date.now() })); sessionStorage.setItem('acSeed', '1'); })();") % json.dumps(prog)
    for width in (390, 1440):
        ctx, pg, errs = new_page(width, seed_learn)
        pg.goto(BASE + "/learn/", wait_until="load")
        pg.wait_for_selector("#acContinue", timeout=10000)
        cont = pg.evaluate("(() => { const a = document.getElementById('acContinue'); return [a.dataset.ch, a.getAttribute('href') || '']; })()")
        check(cont[0] == "2.2" and "2/#ch-2-2" in cont[1], f"academy {width}: 'Continue' points to the last opened chapter 2.2 ({cont})")
        st = pg.evaluate("() => Object.fromEntries([...document.querySelectorAll('.stage-card')].map(c => [c.dataset.stage, c.dataset.status]))")
        check(st.get("1") == "test" and st.get("2") == "progress" and st.get("3") == "new" and len(st) == 10, f"academy {width}: stage status new / in progress / test passed ({st})")
        pct = pg.evaluate("Number((document.querySelector('.ac-overall .ac-ring') || {dataset: {}}).dataset.pct)")
        check(pct and 0 < pct < 100, f"academy {width}: overall progress ring ({pct} %)")
        check(pg.query_selector(".stage-card[data-stage='1'] .ac-ring") is not None, f"academy {width}: progress ring per stage card")
        check(overflow(pg) <= 1 and page_errs(errs) == [], f"academy {width}: no overflow, no page errors {page_errs(errs)[:2]}")
        if width == 390:
            shot(pg, "v320-academy-overview-390")
        ctx.close()

    ctx, pg, errs = new_page(390)
    pg.goto(BASE + "/learn/", wait_until="load")
    pg.wait_for_selector("#acContinue", timeout=10000)
    check(pg.evaluate("document.getElementById('acContinue').dataset.ch") == "1.1", "academy: a fresh profile starts at chapter 1.1")
    pg.goto(BASE + "/learn/4/#ch-4-6", wait_until="load")
    pg.wait_for_selector("#ch-4-6 .ac-ex a.ac-ex-btn", timeout=10000)
    href = pg.get_attribute("#ch-4-6 .ac-ex a.ac-ex-btn", "href")
    check(all(x in href for x in ("trade/?", "from=learn", "ch=4.6", "mode=replay", "sym=", "tf=", "ov=")), f"academy: exercise links to Replay with a preset ({href})")
    check(pg.query_selector("#ch-4-6 .ac-comp") is not None and pg.query_selector("#ch-4-6 .quiz, #ch-4-6 [class*=quiz]") is not None,
          "academy: lesson has a comprehension question and the quiz")
    pg.click("#ch-4-6 .ac-comp-btn[data-ans=no]")
    fb = pg.evaluate("(() => { const c = document.querySelector('#ch-4-6 .ac-comp'); return c ? c.innerText : ''; })()")
    check(len(fb) > 40, f"academy: comprehension answer gives feedback ({fb[-60:]!r})")
    pg.wait_for_timeout(1600)
    last = pg.evaluate("JSON.parse(localStorage.getItem('lw_learn_last') || 'null')")
    check(last and last.get("ch") == "4.6", f"academy: opening a chapter remembers it for 'Continue' ({last})")
    pg.locator("#ch-4-6 .ac-ex").scroll_into_view_if_needed()
    shot(pg, "v320-academy-lesson-exercise-390")
    shot(pg, "v320-academy-exercise-card-390", "#ch-4-6 .ac-ex")
    pg.click("#ch-4-6 .ac-ex a.ac-ex-btn")
    pg.wait_for_url("**/trade/?*", timeout=10000)
    pg.wait_for_function("(() => { const b = document.querySelector('.modes button[data-mode=replay]'); return b && b.getAttribute('aria-selected') === 'true'; })()", timeout=15000)
    q = dict(x.split("=", 1) for x in href.split("?", 1)[1].split("&"))
    tr = pg.evaluate("() => ({ sym: (window.lwgTrade && lwgTrade.sym) || '', tf: document.getElementById('tf').value, saved: localStorage.getItem('lw_learn_overlay'),"
                     " s: document.getElementById('learnStruct').checked, f: document.getElementById('learnFvg').checked, o: document.getElementById('learnOb').checked })")
    want_ov = q.get("ov", "none")
    check(tr["tf"] == q["tf"], f"academy → trade: timeframe preset {q['tf']} applied ({tr['tf']})")
    check(tr["s"] == ("s" in want_ov) and tr["f"] == ("f" in want_ov) and tr["o"] == ("o" in want_ov) and tr["saved"] is None,
          f"academy → trade: overlays from the exercise ({want_ov}) applied without saving a preference ({tr})")
    check(page_errs(errs) == [], f"academy deep link: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # ——————————————————— trust pages × 7 languages × 390/1440 ———————————————————
    sitemap = (Path(__file__).resolve().parent.parent / "sitemap.xml").read_text(encoding="utf-8")
    bad_sitemap = [f"{l}{d}" for d in TRUST for l in LANGS if f"https://lotwise-app.github.io/{l}{d}/</loc>" not in sitemap]
    check(bad_sitemap == [], f"trust pages: every page × language in sitemap.xml (missing {bad_sitemap[:4]})")
    for width in (390, 1440):
        ctx, pg, errs = new_page(width)
        problems = []
        for d in TRUST:
            for l in LANGS:
                errs.clear()
                pg.goto(BASE + "/" + l + d + "/", wait_until="load")
                lang = (l[:-1] or "en")
                r = pg.evaluate("""(lang) => ({ h1: document.querySelector('h1').textContent.trim(), want: T[lang].title, en: T.en.title,
                    lang: document.documentElement.lang, dir: document.documentElement.dir, alt: document.querySelectorAll('link[rel=alternate][hreflang]').length,
                    canon: (document.querySelector('link[rel=canonical]') || {}).href || '', nav: document.querySelectorAll('.lw-trustnav a').length,
                    cur: (document.querySelector('.lw-trustnav a[aria-current=page]') || {dataset: {}}).dataset.trustLink || '',
                    foot: !!document.querySelector('footer a[data-foot=about]') && !!document.querySelector('footer a[data-foot=legal]'),
                    more: !!document.querySelector('.lw-more-menu a[data-nav=faq]'), cards: document.querySelectorAll('main section.card').length })""", lang)
                where = f"{l or 'en/'}{d} @{width}"
                if r["h1"] != r["want"] or (lang != "en" and r["h1"] == r["en"]):
                    problems.append(f"{where}: h1 not translated ({r['h1'][:30]})")
                if not r["lang"].startswith(lang) or (r["dir"] == "rtl") != (lang == "ar"):
                    problems.append(f"{where}: lang/dir {r['lang']}/{r['dir']}")
                if r["alt"] != 8 or not r["canon"].endswith("/" + l + d + "/"):
                    problems.append(f"{where}: hreflang {r['alt']} / canonical {r['canon']}")
                if r["nav"] != 6 or r["cur"] != d or not r["foot"] or not r["more"] or r["cards"] < 3:
                    problems.append(f"{where}: links nav={r['nav']} cur={r['cur']} foot={r['foot']} more={r['more']} cards={r['cards']}")
                if overflow(pg) > 1:
                    problems.append(f"{where}: overflow {overflow(pg)}")
                if page_errs(errs):
                    problems.append(f"{where}: page error {page_errs(errs)[0][:80]}")
                if width == 390 and l == "" and d in ("about", "faq", "storage", "legal"):
                    shot(pg, f"v320-{d}-390", full=True)
        check(problems == [], f"trust pages {width}: 4 pages × 7 languages render translated, linked, RTL-correct, no overflow/errors ({problems[:4]})")
        ctx.close()

    ctx, pg, errs = new_page(390)
    pg.goto(BASE + "/legal/", wait_until="load")
    # v3.4.0: the placeholders are replaced by the operator's own statement; further details only from config/operator.json
    check(pg.evaluate("document.querySelectorAll('[data-placeholder]').length") == 0, "legal: no placeholder boxes left")
    op = pg.inner_text("#operator")
    check("private, non-commercial project without income" in op and "@lotwise_official" in op and pg.locator('#operator a[href="https://www.tiktok.com/@lotwise_official"]').count() == 1, f"legal: operator statement = private, non-commercial, TikTok contact ({op[:80]})")
    check("<!-- VOLLSTÄNDIGES IMPRESSUM VOR MONETARISIERUNG EINTRAGEN -->" in pg.content(), "legal: placeholder comment for a full imprint before monetisation")
    _opj = json.loads((Path(__file__).resolve().parent.parent / "config" / "operator.json").read_text(encoding="utf-8"))
    _opv = [str(_opj.get(k) or "").strip() for k in ("address", "email", "phone")]
    _opv = [v for v in _opv if v]
    _extra = pg.evaluate("(document.querySelector('[data-operator-extra]') || {}).innerText || ''")
    if _opv:   # v5.0.0: exactly the operator's own data from config/operator.json, nothing else
        check(all(v in _extra for v in _opv) and len([x for x in _extra.splitlines() if x.strip()]) == len(_opv), f"legal: operator details = config/operator.json ({_extra[:80]})")
    else:
        check(_extra == "", "legal: no further operator details while config/operator.json is empty (nothing invented)")
    lic = pg.inner_text("#license")
    check("MIT" in lic and "Copyright (c) 2026 Lotwise" in lic, f"legal: MIT licence, Copyright (c) 2026 Lotwise ({lic[:80]})")
    foot = pg.inner_text("footer")
    check("© 2026 Lotwise · MIT" in foot, "legal: footer says the same (© 2026 Lotwise · MIT)")
    for l, want in (("de/", "privates, nicht-kommerzielles Projekt ohne Einnahmen"), ("ar/", "مشروع خاص وغير تجاري")):
        pg.goto(BASE + "/" + l + "legal/", wait_until="load")
        check(want in pg.inner_text("#operator"), f"legal {l}: operator statement translated")
        check("© 2026 Lotwise · MIT" in pg.inner_text("footer"), f"legal {l}: same footer statement")
    pg.goto(BASE + "/calculator/", wait_until="load")
    check("© 2026 Lotwise · MIT" in pg.inner_text("footer"), "footer: operator + licence on the calculator too")
    pg.goto(BASE + "/legal/", wait_until="load")
    txt = pg.inner_text("main")
    check("not investment advice" in txt.lower() or "no investment advice" in txt.lower(), "legal: no-investment-advice statement")
    check("CFD" in txt and "leverage" in txt.lower(), "legal: leverage / CFD risk warning")
    pg.goto(BASE + "/storage/", wait_until="load")
    rows = pg.evaluate("[...document.querySelectorAll('table.keys tbody tr')].map(r => r.dataset.keys)")
    check(len(rows) >= 8 and any("lw_journal" in r for r in rows) and any("lw_learn_last" in r for r in rows), f"storage: localStorage keys per feature ({len(rows)} rows)")
    check(any(ch.isdigit() for ch in pg.inner_text("#lwLiveCount")), "storage: live count of Lotwise entries in this browser")
    pg.click("#lwOpenMyData")
    pg.wait_for_selector("#lwgMyData #lwgMdDelete", timeout=5000)
    check(True, "storage: 'Open My data' opens the panel with export, import and delete")
    pg.goto(BASE + "/ar/faq/", wait_until="load")
    check(pg.evaluate("document.querySelectorAll('details.qa').length") >= 8, "faq ar: questions as expandable answers")
    pg.click("#lwOpenHelp")
    pg.wait_for_selector("#lwHelpPanel:not([hidden])", timeout=5000)
    check(True, "faq: 'Ask the help assistant' opens the help panel")
    shot(pg, "v320-faq-ar-help-390")
    for path, cur, cards in (("de/kontakt/", "contact", 1), ("tr/datenschutz/", "privacy", 2)):   # contact: only the TikTok card
        pg.goto(BASE + "/" + path, wait_until="load")
        r = pg.evaluate("[document.querySelectorAll('.lw-trustnav a').length, (document.querySelector('.lw-trustnav a[aria-current=page]') || {dataset: {}}).dataset.trustLink, document.querySelectorAll('main .card').length]")
        check(r[0] == 6 and r[1] == cur and r[2] >= cards, f"{path}: card design + cross-links to the trust pages ({r})")
    pg.goto(BASE + "/de/", wait_until="load")
    tr_links = pg.evaluate("[...document.querySelectorAll('ul.trust a')].map(a => a.pathname + a.hash)")
    check(tr_links == ["/de/about/", "/de/faq/#basics", "/de/storage/#keys", "/de/storage/", "/de/legal/#advice"], f"homepage trust row links to the trust pages ({tr_links})")
    check(page_errs(errs) == [], f"trust extras: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # My data → delete everything (confirm dialog accepted by new_page)
    ctx, pg, errs = new_page(390, JOURNAL_SEED)
    pg.goto(BASE + "/storage/", wait_until="load")
    check(pg.evaluate("!!localStorage.getItem('lw_journal')"), "delete: journal seeded")
    pg.click("#lwOpenMyData")
    pg.click("#lwgMdDelete")
    pg.wait_for_timeout(1500)
    left = pg.evaluate("Object.keys(localStorage).filter(k => /^lw_journal$/.test(k))")
    check(left == [], f"My data: 'Delete all Lotwise data' removes the journal ({left})")
    ctx.close()

    # ——————————————————— help assistant in 7 languages (in the page) ———————————————————
    HELP = [("", "How do I back up all my data?"), ("de/", "Backup auf neues Gerät"), ("tr/", "yedek"), ("ar/", "نسخة احتياطية"),
            ("es/", "copia de seguridad de mis datos"), ("ru/", "резервная копия"), ("pt/", "backup dos meus dados")]
    ctx, pg, errs = new_page(390)
    for l, question in HELP:
        pg.goto(BASE + "/" + l + "faq/", wait_until="load")
        r = pg.evaluate("(q) => { const a = LotwiseHelp.ask(q); return [a.type, a.entry && a.entry.id, a.link && a.link.href]; }", question)
        check(r[0] == "hit" and r[1] == "my-data" and r[2] == "/" + l + "#my-data", f"help {l or 'en/'}: '{question}' → my-data in the page language ({r})")
        pg.click("#lwOpenHelp")
        pg.wait_for_selector("#lwHelpPanel:not([hidden])", timeout=5000)
        n0 = pg.evaluate("document.querySelectorAll('#lwHelpLog .bubble').length")
        pg.fill("#lwHelpInput", question)
        pg.press("#lwHelpInput", "Enter")
        pg.wait_for_function("(n) => document.querySelectorAll('#lwHelpLog .bubble').length >= n + 2", arg=n0, timeout=5000)
        hrefs = pg.evaluate("[...document.querySelectorAll('#lwHelpLog .bubble')].pop().querySelectorAll('a').length")
        check(hrefs >= 1, f"help {l or 'en/'}: answer bubble shows a link")
        sig = pg.evaluate("(q) => LotwiseHelp.ask(q).type", {"": "Should I buy bitcoin now?", "de/": "Soll ich jetzt kaufen?", "tr/": "hangi coin yükselir",
                          "ar/": "أعطني إشارة", "es/": "¿Debo comprar bitcoin?", "ru/": "дай сигнал", "pt/": "devo comprar bitcoin?"}[l])
        check(sig == "refuse", f"help {l or 'en/'}: buy/signal question is refused ({sig})")
    check(page_errs(errs) == [], f"help 7 languages: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # ——————————————————— migration banner: only when plausibly relevant ———————————————————
    no_hint = QUIET.replace("localStorage.setItem('lw_migrate_hint_seen','1');", "")
    ctx, pg, errs = new_page(390, quiet=no_hint)
    pg.goto(BASE + "/de/", wait_until="load")
    pg.wait_for_timeout(700)
    check(pg.evaluate("document.getElementById('lwMigrateBanner').hidden"), "migrate banner: hidden for a normal first visit (no old-host referrer)")
    pg.goto(BASE + "/de/", wait_until="load", referer="https://denizyaman752-commits.github.io/de/")
    pg.wait_for_timeout(700)
    mb = pg.evaluate("(() => { const m = document.getElementById('lwMigrateBanner'); const r = m.getBoundingClientRect();"
                     " return { shown: !m.hidden, h: r.height, btn: Math.min(...[...m.querySelectorAll('button')].map(b => b.getBoundingClientRect().height)),"
                     " x: document.getElementById('lwMigrateDismiss').getAttribute('aria-label') }; })()")
    check(mb["shown"] and mb["h"] <= 90 and mb["btn"] >= 40 and mb["x"] == "Verstanden", f"migrate banner: shown for visitors from the old host, compact, 40 px buttons ({mb})")
    shot(pg, "v320-migrate-banner-390", "#lwMigrateBanner")
    pg.goto(BASE + "/de/journal/", wait_until="load")
    pg.wait_for_timeout(700)
    check(not pg.evaluate("document.getElementById('lwMigrateBanner').hidden"), "migrate banner: stays for the rest of that visit")
    pg.click("#lwMigrateDismiss")
    pg.goto(BASE + "/de/", wait_until="load", referer="https://denizyaman752-commits.github.io/de/")
    pg.wait_for_timeout(700)
    check(pg.evaluate("document.getElementById('lwMigrateBanner').hidden"), "migrate banner: never again after dismissing")
    ctx.close()
    ctx, pg, errs = new_page(390, quiet=no_hint)
    pg.goto(BASE + "/?migrate=1", wait_until="load")
    pg.wait_for_timeout(700)
    check(not pg.evaluate("document.getElementById('lwMigrateBanner').hidden"), "migrate banner: ?migrate=1 shows it on request")
    ctx.close()
    ctx, pg, errs = new_page(390, JOURNAL_SEED, quiet=no_hint)
    pg.goto(BASE + "/", wait_until="load", referer="https://denizyaman752-commits.github.io/")
    pg.wait_for_timeout(700)
    check(pg.evaluate("document.getElementById('lwMigrateBanner').hidden"), "migrate banner: hidden when this browser already has journal data")
    check(page_errs(errs) == [], f"migrate banner: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # ——————————————————— v3.1.0 data intact after the upgrade ———————————————————
    seed = json.loads(FIXTURE_V310.read_text(encoding="utf-8"))
    init = ("(() => { if (sessionStorage.getItem('v310seeded')) return; const d = " + json.dumps(seed) +
            "; Object.keys(d).forEach(k => localStorage.setItem(k, d[k])); sessionStorage.setItem('v310seeded', '1'); })();")
    ctx, pg, errs = new_page(390, init)
    for path in ("de/", "de/journal/", "de/journal/#stats", "de/learn/", "de/learn/2/", "de/markets/", "de/news/", "de/storage/", "de/about/", "de/faq/",
                 "de/legal/", "de/brokers/", "de/calculator/", "de/trade/"):
        pg.goto(BASE + "/" + path, wait_until="load")
        pg.wait_for_timeout(400)
    now = pg.evaluate("(ks) => { const o = {}; ks.forEach(k => o[k] = localStorage.getItem(k)); return o; }", list(seed))
    for k in ("lw_journal", "lw_learn_plan", "lw_experience", "lw_acc_cfd_live", "lw_currency", "lw_cfd_spread", "lw_learn_overlay", "lw_first_seen"):
        check(now[k] == seed[k], f"v3.1.0 data: {k} unchanged after visiting the v3.2.0 pages")
    # v3.5.0: the learn progress may get the course version (cv: 2) – the lessons and tests stay the same
    lp_old, lp_new = json.loads(seed["lw_learn_progress"]), json.loads(now["lw_learn_progress"] or "{}")
    keep = lambda o: {k: v for k, v in o.items() if k != "cv"}
    lp_mig = keep(lp_new)
    check(lp_mig.get("completed") == {(("%d.%s" % (int(k.split(".")[0]) + 1, k.split(".")[1])) if 5 <= int(k.split(".")[0]) <= 7 else k): v for k, v in lp_old.get("completed", {}).items()}
          and lp_new.get("cv") in (None, 2), f"v3.1.0 data: lw_learn_progress kept (stages 5–7 moved to 6–8) ({lp_new})")
    acc_old, acc_new = json.loads(seed["lw_acc_live"]), json.loads(now["lw_acc_live"] or "{}")
    check(acc_new.get("trades") == acc_old["trades"] and acc_new.get("cash") == acc_old["cash"] and acc_new.get("start") == acc_old["start"],
          "v3.1.0 data: practice account (trades, cash, start) unchanged")
    pg.goto(BASE + "/de/learn/", wait_until="load")
    pg.wait_for_selector(".stage-card[data-stage='1']")
    check(pg.evaluate("document.querySelector(\".stage-card[data-stage='1']\").dataset.status") == "test", "v3.1.0 data: Learn progress shown in the new academy overview")
    pg.goto(BASE + "/de/journal/", wait_until="load")
    pg.click("[data-tab=list]")
    check("BTCUSDT" in pg.inner_text("main"), "v3.1.0 data: journal trades still listed")
    check(page_errs(errs) == [], f"v3.1.0 data: no page errors {page_errs(errs)[:2]}")
    ctx.close()

    # ——————————————————— brand images (evidence) ———————————————————
    if art_dir:
        ctx, pg, errs = new_page(1440, routes=False)
        pg.goto(BASE + "/img/lotwise.png")
        shot(pg, "v320-og-image")
        pg.goto(BASE + "/404.html", wait_until="load")
        pg.evaluate("""(base) => { document.body.innerHTML = '<div id="icons" style="display:flex;gap:24px;padding:24px;align-items:center;background:#2A3630">' +
          '<img src="' + base + '/img/icon-512.png" width="256"><img src="' + base + '/img/icon-512-maskable.png" width="256" style="border-radius:50%">' +
          '<img src="' + base + '/img/apple-touch-icon.png" width="120"><img src="' + base + '/img/favicon-32.png" width="32"></div>'; }""", BASE)
        pg.wait_for_timeout(500)
        shot(pg, "v320-app-icon", "#icons")
        ctx.close()

    b.close()
