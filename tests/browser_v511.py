"""v5.1.1 /tiktok-callback/: shows ?code= large with a copy button, a clear message for ?error=, nothing stored,
sent or logged (no requests after the page itself, no storage, no console output), code removed from the address bar.
Desktop and phone (390×844 touch)."""
import json


def run(pw, BASE, check, ART_DIR=None):
    b = pw.chromium.launch()
    for dev, vp, touch in (("desktop", {"width": 1280, "height": 800}, False), ("phone", {"width": 390, "height": 844}, True)):
        ctx = b.new_context(viewport=vp, is_mobile=touch, has_touch=touch, locale="de-DE")
        ctx.grant_permissions(["clipboard-read", "clipboard-write"], origin=BASE)
        pg = ctx.new_page()
        reqs, logs, errs = [], [], []
        pg.on("request", lambda r: reqs.append(r.url))
        pg.on("console", lambda m: logs.append(m.type + ": " + m.text))
        pg.on("pageerror", lambda e: errs.append(str(e)))
        code = "act.EXAMPLE_code-123*!_xyz"
        pg.goto(f"{BASE}/tiktok-callback/?code={code.replace('*', '%2A').replace('!', '%21')}&state=s42&scopes=user.info.basic", wait_until="load")
        pg.wait_for_timeout(300)
        check(pg.is_visible("#okBox") and not pg.is_visible("#errBox"), f"tiktok-callback {dev}: code box shown")
        check(pg.inner_text("#code") == code, f"tiktok-callback {dev}: code shown exactly ({pg.inner_text('#code')!r})")
        fs = pg.evaluate("parseFloat(getComputedStyle(document.getElementById('code')).fontSize)")
        check(fs >= 20, f"tiktok-callback {dev}: code is large ({fs}px)")
        ok_t = pg.inner_text("#okBox")
        check("TikTok sign-in: code received" in ok_t and "Paste this code in the terminal at bot.tiktok_auth exchange" in ok_t, f"tiktok-callback {dev}: English title + terminal hint")
        check("TikTok-Anmeldung: Code erhalten" in ok_t and "bot.tiktok_auth tausch" in ok_t, f"tiktok-callback {dev}: German below")
        lay = pg.evaluate("""() => { const h = document.querySelector('#okBox h1'), de = h.querySelector('.de'), p = document.querySelector('#okBox p .de');
          const fs = e => parseFloat(getComputedStyle(e).fontSize), r = e => e.getBoundingClientRect();
          const en = document.createRange(); en.selectNodeContents(h.firstChild);
          return { enFirst: en.getBoundingClientRect().bottom <= r(de).top + 1, small: fs(de) < fs(h) && fs(p) < fs(p.parentElement),
                   btn: document.getElementById('copy').innerText.split('\\n').map(x => x.trim()).filter(Boolean), lang: document.documentElement.lang,
                   deLang: [...document.querySelectorAll('.de')].every(e => e.lang === 'de') }; }""")
        check(lay["enFirst"] and lay["small"] and lay["lang"] == "en" and lay["deLang"], f"tiktok-callback {dev}: English first, German smaller below ({lay})")
        check(lay["btn"] == ["Copy", "Kopieren"], f"tiktok-callback {dev}: button 'Copy' with small 'Kopieren' ({lay['btn']})")
        check("state: s42" in pg.inner_text("#okBox"), f"tiktok-callback {dev}: state shown")
        check(pg.evaluate("location.search") == "", f"tiktok-callback {dev}: code removed from the address bar")
        box = pg.locator("#copy").bounding_box()
        check(box and box["height"] >= 44 and box["y"] + box["height"] <= vp["height"], f"tiktok-callback {dev}: copy button ≥ 44 px, visible ({box})")
        if touch: pg.tap("#copy")
        else: pg.click("#copy")
        pg.wait_for_timeout(200)
        check("Copied" in pg.inner_text("#copied") and "Kopiert" in pg.inner_text("#copied"), f"tiktok-callback {dev}: copy confirmed ({pg.inner_text('#copied')!r})")
        check(pg.evaluate("navigator.clipboard.readText()") == code, f"tiktok-callback {dev}: clipboard holds the code")
        st = pg.evaluate("({ls: localStorage.length, ss: sessionStorage.length, ck: document.cookie})")
        check(st == {"ls": 0, "ss": 0, "ck": ""}, f"tiktok-callback {dev}: nothing stored ({st})")
        sw = pg.evaluate("navigator.serviceWorker ? navigator.serviceWorker.getRegistrations().then(r => r.length) : 0")
        check(sw == 0, f"tiktok-callback {dev}: no service worker registered by this page")
        others = [u for u in reqs if "/tiktok-callback/" not in u]
        check(others == [] and len(reqs) == 1, f"tiktok-callback {dev}: no request besides the page itself ({reqs})")
        check(logs == [] and errs == [], f"tiktok-callback {dev}: no console output / errors ({logs} {errs})")
        robots = pg.get_attribute("meta[name=robots]", "content") or ""
        check("noindex" in robots, f"tiktok-callback {dev}: noindex")
        ov = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
        check(ov <= 0, f"tiktok-callback {dev}: no horizontal scrolling ({ov})")
        if ART_DIR: pg.screenshot(path=f"{ART_DIR}/tiktok-callback-{dev}-code.png")

        # error from TikTok (user cancelled) – readable message, no code box; text is never parsed as HTML
        pg.goto(f"{BASE}/tiktok-callback/?error=access_denied&error_description=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E", wait_until="load")
        pg.wait_for_timeout(200)
        check(pg.is_visible("#errBox") and not pg.is_visible("#okBox"), f"tiktok-callback {dev}: error box shown")
        check("cancelled" in pg.inner_text("#errText") and "abgebrochen" in pg.inner_text("#errTextDe"), f"tiktok-callback {dev}: access_denied explained, English + German ({pg.inner_text('#errText')!r})")
        check("Sign-in not completed" in pg.inner_text("#errBox h1") and "Anmeldung nicht abgeschlossen" in pg.inner_text("#errBox h1 .de"), f"tiktok-callback {dev}: error title English, German below")
        check(pg.locator("#errBox img").count() == 0 and "<img" in pg.inner_text("#errRaw"), f"tiktok-callback {dev}: error text shown as text, not HTML")
        pg.goto(f"{BASE}/tiktok-callback/?error=something_new", wait_until="load")
        check("error" in pg.inner_text("#errText") and "Fehler" in pg.inner_text("#errTextDe") and "something_new" in pg.inner_text("#errRaw"), f"tiktok-callback {dev}: unknown error → general message + raw code")
        if ART_DIR: pg.screenshot(path=f"{ART_DIR}/tiktok-callback-{dev}-error.png")
        pg.goto(f"{BASE}/tiktok-callback/", wait_until="load")
        check(pg.is_visible("#emptyBox"), f"tiktok-callback {dev}: no parameters → short explanation")
        ctx.close()

    # a visitor who already has the site's service worker: the callback page is never cached
    ctx = b.new_context()
    pg = ctx.new_page()
    pg.goto(f"{BASE}/", wait_until="load")
    pg.evaluate("navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready)")
    pg.reload(wait_until="load")
    pg.wait_for_function("navigator.serviceWorker.controller !== null", timeout=15000)
    pg.goto(f"{BASE}/tiktok-callback/?code=SECRET_CODE_1", wait_until="load")
    pg.wait_for_timeout(500)
    keys = pg.evaluate("caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.keys()).then(rs => rs.map(r => r.url))))).then(a => [].concat.apply([], a))")
    hits = [u for u in keys if "tiktok-callback" in u or "SECRET_CODE_1" in u]
    check(hits == [], f"tiktok-callback: service worker cache holds no callback page / code ({hits})")
    ctx.close()
    b.close()
