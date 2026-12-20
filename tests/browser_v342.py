"""v3.4.2 "Learn fix" – Playwright checks.

- Lesson 4.5 shows its own FVG exercise (not the 4.4 one) and links to Replay with ov=f, desktop + phone.
- No two lessons on a stage page show the same exercise text.
- Navigation: never two menu items marked as active at the same time – phone drawer (touch, the tapped item must not
  keep a hover look) and desktop (More menu open), every main page × 7 languages.
"""
from sheet_lib import wrap

LANGS = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
PAGES = ["", "calculator/", "trade/", "journal/", "learn/", "learn/4/", "knowledge/", "markets/", "news/", "pro/", "brokers/",
         "teacher/", "about/", "faq/", "storage/", "legal/", "kontakt/", "datenschutz/"]

# an item "looks active" when it has the active colour/background/underline – computed, so hover/focus leftovers count too
MARKED_JS = """() => {
  const vis = (e) => !!(e.offsetParent || e.getClientRects().length) && getComputedStyle(e).visibility !== 'hidden';
  const items = [...document.querySelectorAll('.lw-top .lw-nav a, .lw-top .lw-more-menu a, .lw-top .lw-more-btn')].filter(vis);
  const ref = document.querySelector('.lw-top .lw-nav a[aria-current="page"]');
  const base = items.find((a) => !a.hasAttribute('aria-current') && a.tagName === 'A');
  const plain = base ? getComputedStyle(base) : null;
  const marked = items.filter((a) => {
    const s = getComputedStyle(a);
    if (!plain) return false;
    return s.backgroundColor !== plain.backgroundColor || s.color !== plain.color || (s.boxShadow !== plain.boxShadow && s.boxShadow !== 'none');
  }).map((a) => a.textContent.trim());
  return { marked, current: [...document.querySelectorAll('.lw-top a[aria-current="page"]')].filter((a) => a.closest('.lw-nav')).length, ref: ref ? ref.textContent.trim() : null };
}"""


def run_v342(pw, BASE, check, art_dir=None):
    b = pw.chromium.launch()

    def shot(pg, name, sel=None):
        if not art_dir:
            return
        try:
            (pg.locator(sel).first.screenshot(path=f"{art_dir}/{name}.png") if sel else pg.screenshot(path=f"{art_dir}/{name}.png"))
        except Exception as e:
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    def ctx_for(w, h, touch=False):
        kw = {"viewport": {"width": w, "height": h}, "service_workers": "block"}
        if touch:
            kw.update(has_touch=True, is_mobile=True, device_scale_factor=2)
        ctx = b.new_context(**kw)
        ctx.route("**/*", lambda r, q: r.continue_() if q.url.startswith(BASE) else r.abort())
        return ctx

    # ——— lesson 4.5: own exercise, Replay ov=f (desktop + phone) ———
    for (w, h, touch, tag) in ((1440, 900, False, "desktop"), (390, 844, True, "phone")):
        ctx = ctx_for(w, h, touch); pg = wrap(ctx.new_page())
        for lang, want in (("", "Turn on the FVG overlay. Look for a strong move made of 1–3 large candles."),
                           ("de/", "Schalte das FVG-Overlay ein. Suche eine starke Bewegung aus 1–3 großen Kerzen.")):
            pg.goto(f"{BASE}/{lang}learn/4/", wait_until="load")
            pg.wait_for_selector("#ch-4-5 .ac-ex .ac-ex-task", timeout=10000)
            t45 = (pg.text_content("#ch-4-5 .ac-ex .ac-ex-task") or "").strip()
            t44 = (pg.text_content("#ch-4-4 .ac-ex .ac-ex-task") or "").strip()
            check(t45.startswith(want), f"{tag} {lang or 'en/'}learn 4.5: own FVG exercise ({t45[:70]})")
            check(t45 != t44, f"{tag} {lang or 'en/'}learn 4.5: exercise differs from 4.4")
            href = pg.get_attribute("#ch-4-5 .ac-ex a.ac-ex-btn", "href")
            check("ch=4.5" in href and "ov=f&" in href and "mode=replay" in href, f"{tag} {lang or 'en/'}learn 4.5: Replay link ov=f ({href})")
            texts = pg.evaluate("[...document.querySelectorAll('.ac-ex .ac-ex-task')].map(e => e.textContent.trim())")
            check(len(texts) == len(set(texts)) and len(texts) >= 8, f"{tag} {lang or 'en/'}learn/4: {len(texts)} exercises, all different")
        pg.goto(f"{BASE}/de/learn/4/#ch-4-5", wait_until="load")
        pg.wait_for_selector("#ch-4-5 .ac-ex", timeout=10000)
        pg.locator("#ch-4-5 .ac-ex").scroll_into_view_if_needed()
        shot(pg, f"v342-lesson-4-5-{tag}", "#ch-4-5 .ac-ex")
        shot(pg, f"v342-lesson-4-5-{tag}-page")
        # the link really opens Replay with only the FVG overlay
        pg.click("#ch-4-5 .ac-ex a.ac-ex-btn")
        pg.wait_for_url("**/trade/**", timeout=10000)
        pg.wait_for_timeout(600)
        flags = pg.evaluate("(() => { const g = (id) => { const e = document.getElementById(id); return e ? e.checked : null; }; return [g('learnStruct'), g('learnFvg'), g('learnOb')]; })()")
        check(flags[1] is True and flags[0] is not True and flags[2] is not True, f"{tag} learn 4.5 → Replay: only the FVG overlay is on ({flags})")
        ctx.close()

    # all stage pages: no duplicate exercise texts, every language
    ctx = ctx_for(1440, 900); pg = wrap(ctx.new_page())
    dup = []
    for lang in LANGS:
        seen = {}
        for st in range(1, 11):
            pg.goto(f"{BASE}/{lang}learn/{st}/", wait_until="load")
            try:
                pg.wait_for_selector(".ac-ex .ac-ex-task", timeout=4000)
            except Exception:
                continue
            for cid, txt in pg.evaluate("[...document.querySelectorAll('.ac-ex')].map(e => [e.closest('[id^=ch-]') ? e.closest('[id^=ch-]').id : '?', e.querySelector('.ac-ex-task').textContent.trim()])"):
                if txt in seen:
                    dup.append((lang or "en/", cid, seen[txt]))
                seen[txt] = cid
    ctx.close()
    check(dup == [], f"learn: no two lessons share an exercise text, 7 languages × 10 stages ({dup[:4]})")

    # ——— navigation: exactly one item marked ———
    bad_phone, bad_desk = [], []
    ctx = ctx_for(390, 844, touch=True); pg = wrap(ctx.new_page())
    for lang in LANGS:
        for path in PAGES:
            pg.goto(f"{BASE}/{lang}{path}", wait_until="load")
            if not pg.query_selector("#lwBurger"):
                continue
            pg.tap("#lwBurger")
            pg.wait_for_timeout(250)
            r = pg.evaluate(MARKED_JS)
            if len(r["marked"]) != 1 or r["current"] != 1:
                bad_phone.append((lang + path, r["marked"]))
            if lang == "tr/" and path in ("", "calculator/"):
                shot(pg, f"v342-menu-tr-{path.strip('/') or 'home'}-390")
    ctx.close()
    check(bad_phone == [], f"phone menu (390 px, touch): exactly one item marked as active on {len(LANGS) * len(PAGES)} pages ({bad_phone[:4]})")

    ctx = ctx_for(1440, 900); pg = wrap(ctx.new_page())
    for lang in LANGS:
        for path in PAGES:
            pg.goto(f"{BASE}/{lang}{path}", wait_until="load")
            pg.mouse.move(5, 600)
            r = pg.evaluate(MARKED_JS)
            if len(r["marked"]) != 1:
                bad_desk.append((lang + path, "closed", r["marked"]))
            if pg.query_selector("#lwMoreBtn") and pg.is_visible("#lwMoreBtn"):
                pg.click("#lwMoreBtn")
                pg.mouse.move(5, 600)
                pg.wait_for_timeout(150)
                r = pg.evaluate(MARKED_JS)
                if len(r["marked"]) > 1:
                    bad_desk.append((lang + path, "more open", r["marked"]))
    ctx.close()
    check(bad_desk == [], f"desktop menu: never two items marked (More closed and open), {len(LANGS) * len(PAGES)} pages ({bad_desk[:4]})")
    b.close()
