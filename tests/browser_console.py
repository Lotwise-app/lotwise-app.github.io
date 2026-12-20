"""v4.3.0 B4: every main page loads without console errors – 7 languages, desktop + phone.

Exchange / FX APIs are faked (route_apis, FAKE_WS) as in the rest of the suite, so a console error here is a bug of the
page, not of the sandbox network. Only 'Failed to load resource' for hosts the sandbox cannot reach is ignored when
the request went to a third-party host (the page must then show an honest 'unavailable' note, tested elsewhere).
"""
from sheet_lib import wrap
from urllib.parse import urlparse

LANGS = ["de", "en", "tr", "ar", "es", "ru", "pt"]
PAGES = ["", "trade/", "calculator/", "learn/", "pro/", "journal/", "markets/", "news/", "knowledge/", "brokers/",
         "tools/paper-trading/", "tools/position-size-calculator/", "tools/replay-trading/", "tools/trading-journal/", "teacher/", "storage/",
         "about/", "faq/", "kontakt/", "datenschutz/", "legal/"]


def run_console(pw, BASE, check, route_apis, FAKE_WS):
    b = pw.chromium.launch()
    host = urlparse(BASE).netloc
    for dev, width, touch in (("desktop", 1366, False), ("phone", 390, True)):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch)
        # every third-party host the suite does not fake is unreachable here (same result offline, in the sandbox and in CI,
        # where some exchanges answer 403 without CORS headers); registered first, so the fakes of route_apis win
        ctx.route(lambda u: urlparse(u).netloc not in ("", host), lambda r: r.abort())
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        bad = []
        cur = {"url": ""}
        third = []

        def on_console(m):
            if m.type != "error":
                return
            txt = m.text
            loc = (m.location or {}).get("url", "")
            if "Failed to load resource" in txt and loc and urlparse(loc).netloc not in ("", host):
                third.append(cur["url"] + " → " + loc)
                return
            bad.append(cur["url"] + ": " + txt[:160])
        pg.on("console", on_console)
        pg.on("pageerror", lambda e: bad.append(cur["url"] + ": pageerror " + str(e)[:160]))
        pg.on("requestfailed", lambda r: (urlparse(r.url).netloc == host) and bad.append(cur["url"] + ": own request failed " + r.url))
        pages = 0
        for lang in LANGS:
            for p in PAGES:
                url = f"{BASE}/{p}" if lang == "en" else f"{BASE}/{lang}/{p}"
                cur["url"] = url.replace(BASE, "")
                r = pg.goto(url, wait_until="load")
                if r is None or r.status >= 400:
                    bad.append(cur["url"] + f": HTTP {r.status if r else '—'}")
                    continue
                pg.wait_for_timeout(700 if p == "trade/" else 250)
                pages += 1
        check(pages == len(LANGS) * len(PAGES), f"console {dev}: {pages} pages loaded")
        check(not bad, f"console {dev}: 0 console errors / page errors / failed own requests ({len(bad)}: {bad[:4]})")
        if third:
            print(f"  (info {dev}: {len(third)} third-party requests not reachable in the sandbox, e.g. {third[:2]})")
        ctx.close()
    b.close()
