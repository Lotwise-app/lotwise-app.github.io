"""v3.5.0 "Supply & Demand" – Playwright checks (desktop 1440×900 and phone 390×844 with touch).

- Learn stage 5: 7 lessons, every lesson has Long + Short pictures from candle data, Merksatz, mistake, 2 quiz questions,
  an own Replay exercise with the S&D overlay (ov=d); stage test with ≥3 image questions; 7 languages, Arabic RTL.
- Stage 5 ↔ knowledge lesson "supply-demand-zones" link both ways; lexicon terms link to the lesson.
- Old progress (stages 5–7) is moved to 6–8 on the first visit and nothing is lost.
- /trade/: Supply/Demand checkbox, zones from LearnMath.findSDZones (invalid hidden), tooltip (hover / tap) and
  "Plan" fills side, limit price (proximal) and stop (distal ± buffer) – no order is placed.
- Teacher template "mark 2 demand and 2 supply zones".
"""
from sheet_lib import wrap
import json

LANGS = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
T0 = 1767571200000  # 2026-01-05 00:00 UTC
K = lambda o, h, l, c: {"o": o, "h": h, "l": l, "c": c}
# RBD supply 107.75–108.75 (#3–#4) and DBR demand 103–104 (#8–#9), both tested once
PLAN = [K(105, 105.9, 104.8, 105.7), K(105.7, 106.8, 105.5, 106.6), K(106.6, 107.9, 106.4, 107.8), K(107.8, 108.75, 107.75, 108),
        K(108, 108.6, 107.8, 108.2), K(108.2, 108.3, 105.3, 105.5), K(105.5, 105.7, 104.3, 104.5), K(104.5, 104.7, 103.4, 103.6),
        K(103.6, 104, 103, 103.8), K(103.8, 103.95, 103.2, 103.5), K(103.5, 106.4, 103.4, 106.2), K(106.2, 107.2, 106, 107),
        K(107, 107.2, 106, 106.2), K(106.2, 106.4, 105.1, 105.3), K(105.3, 105.5, 103.9, 104.3), K(104.3, 105.9, 104.1, 105.7),
        K(105.7, 107.1, 105.5, 106.9), K(106.9, 107.9, 106.7, 107.6)]
# same DBR, then a close below the distal edge → invalid
BAD = [K(106, 106.3, 105.1, 105.3), K(105.3, 105.5, 104.3, 104.5), K(104.5, 104.7, 103.4, 103.6), K(103.6, 104, 103.1, 103.8),
       K(103.8, 104.1, 103.2, 103.5), K(103.5, 106.6, 103.4, 106.4), K(106.4, 107.9, 106.2, 107.7), K(107.7, 108, 106.9, 107.1),
       K(107.1, 107.3, 105.9, 106.1), K(106.1, 106.3, 104.9, 105.1), K(105.1, 105.2, 103.9, 104.2), K(104.2, 104.3, 102.4, 102.6),
       K(102.6, 102.9, 101.7, 101.9)]


def series(arr):
    return [dict(c, t=T0 + i * 3600000, v=100) for i, c in enumerate(arr)]


def run_v350(pw, BASE, check, art_dir=None):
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

    # ——— Learn stage 5, every language, desktop + phone ———
    for (w, h, touch, tag) in ((1440, 900, False, "desktop"), (390, 844, True, "phone")):
        ctx = ctx_for(w, h, touch); pg = wrap(ctx.new_page())
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        for lang in LANGS:
            pg.goto(f"{BASE}/{lang}learn/5/", wait_until="load")
            pg.wait_for_selector("#ch-5-7 .ac-ex", timeout=12000)
            info = pg.evaluate("""() => {
              const ids = [...document.querySelectorAll('#learnRoot [id^="ch-5-"]')].map(e => e.id);
              const per = ids.map(id => { const a = document.getElementById(id);
                return { id, figs: a.querySelectorAll('.fig svg').length, long: !!a.querySelector('[data-fig$="-long"]'), short: !!a.querySelector('[data-fig$="-short"]'),
                  quiz: a.querySelectorAll('.qblock').length, ex: (a.querySelector('.ac-ex a.ac-ex-btn') || {}).href || '' }; });
              const d = document.documentElement;
              return { ids, per, qfigs: document.querySelectorAll('#stageTestQs .qfig svg').length, dir: d.getAttribute('dir'),
                over: d.scrollWidth - d.clientWidth, deep: (document.querySelector('#stageLesson a') || {}).href || '',
                nan: [...document.querySelectorAll('#learnRoot svg')].some(s => s.outerHTML.indexOf('NaN') >= 0) };
            }""")
            L = lang or "en/"
            check(len(info["per"]) == 7, f"{tag} {L}learn/5: 7 S&D lessons ({len(info['per'])})")
            check(all(p["figs"] >= 2 and p["long"] and p["short"] for p in info["per"]), f"{tag} {L}learn/5: every lesson has Long + Short pictures")
            check(all(p["quiz"] >= 2 for p in info["per"]), f"{tag} {L}learn/5: 2 quiz questions per lesson")
            check(all("ov=" in p["ex"] and "d" in p["ex"].split("ov=")[1].split("&")[0] and "mode=replay" in p["ex"] for p in info["per"]), f"{tag} {L}learn/5: Replay exercise with the S&D overlay")
            check(info["qfigs"] >= 3, f"{tag} {L}learn/5: stage test with ≥3 image questions ({info['qfigs']})")
            check(not info["nan"], f"{tag} {L}learn/5: no NaN in the pictures")
            check(info["over"] <= 1, f"{tag} {L}learn/5: no horizontal overflow ({info['over']})")
            check("knowledge/supply-demand-zones/" in info["deep"], f"{tag} {L}learn/5: link to the knowledge lesson")
            if lang == "ar/":
                check(info["dir"] == "rtl", f"{tag} ar/learn/5: RTL")
        check(errors == [], f"{tag} learn/5: no page errors {errors[:2]}")
        pg.goto(f"{BASE}/de/learn/5/#ch-5-2", wait_until="load")
        pg.wait_for_selector("#ch-5-2 .quad svg", timeout=10000)
        pg.locator("#ch-5-2").scroll_into_view_if_needed()
        shot(pg, f"v350-learn5-patterns-{tag}", "#ch-5-2 .quad")
        pg.goto(f"{BASE}/de/learn/5/#ch-5-5", wait_until="load")
        pg.wait_for_selector("#ch-5-5 .duo svg", timeout=10000)
        pg.locator("#ch-5-5 .duo").scroll_into_view_if_needed()
        shot(pg, f"v350-learn5-plan-{tag}", "#ch-5-5 .duo")
        pg.goto(f"{BASE}/de/learn/5/", wait_until="load")
        pg.wait_for_selector("#ch-5-1", timeout=10000)
        shot(pg, f"v350-learn5-{tag}")
        # the lesson link opens Replay with only the S&D overlay
        pg.locator("#ch-5-1 .ac-ex a.ac-ex-btn").scroll_into_view_if_needed()
        pg.click("#ch-5-1 .ac-ex a.ac-ex-btn")
        pg.wait_for_url("**/trade/**", timeout=10000)
        pg.wait_for_timeout(500)
        flags = pg.evaluate("['learnStruct','learnFvg','learnOb','learnSd'].map(id => { const e = document.getElementById(id); return e ? e.checked : null; })")
        check(flags == [False, False, False, True], f"{tag} learn 5.1 → Replay: only the Supply/Demand overlay is on ({flags})")
        ctx.close()

    # ——— knowledge lesson → stage 5, lexicon → lesson ———
    ctx = ctx_for(1440, 900); pg = wrap(ctx.new_page())
    for lang in LANGS:
        pg.goto(f"{BASE}/{lang}knowledge/supply-demand-zones/", wait_until="load")
        a = pg.query_selector("a[data-learn-stage='5']")
        check(a is not None, f"{lang or 'en/'}knowledge S&D lesson links to Learn stage 5")
    pg.click("a[data-learn-stage='5']")
    pg.wait_for_url("**/learn/5/**", timeout=10000)
    check("/pt/learn/5/" in pg.url, f"knowledge → stage 5 keeps the language ({pg.url})")
    pg.goto(f"{BASE}/de/learn/", wait_until="load")
    pg.wait_for_selector("#lexList", timeout=10000)
    terms = pg.evaluate("""() => ['supply-zone','demand-zone','rbr','dbr','rbd','dbd','proximal','distal'].map(s => {
      const li = document.getElementById('lex-' + s); return li ? !!li.querySelector('a.lex-lesson[href*="supply-demand-zones"]') : false; })""")
    check(all(terms), f"lexicon: 8 S&D terms with a link to the lesson ({terms})")
    ctx.close()

    # ——— progress migration: old stage 5–7 data → 6–8, nothing lost ———
    ctx = ctx_for(1440, 900); pg = wrap(ctx.new_page())
    pg.goto(f"{BASE}/learn/", wait_until="load")
    old = {"completed": {"1.1": True, "4.9": True, "5.2": True, "6.3": True, "7.4": True}, "stageTests": {"4": {"score": 90, "passed": True}, "5": {"score": 80, "passed": True}, "7": {"score": 60, "passed": False}}}
    pg.evaluate("(o) => { localStorage.setItem('lw_learn_progress', JSON.stringify(o)); localStorage.setItem('lw_learn_last', JSON.stringify({ ch: '6.3', at: '2026-01-01T00:00:00Z' })); }", old)
    pg.goto(f"{BASE}/learn/", wait_until="load")
    pg.wait_for_selector("#learnRoot .stage-card, #learnRoot a", timeout=10000)
    pg.wait_for_timeout(300)
    st = pg.evaluate("() => ({ p: JSON.parse(localStorage.getItem('lw_learn_progress')), l: JSON.parse(localStorage.getItem('lw_learn_last')) })")
    c = st["p"]["completed"]
    check(st["p"].get("cv") == 2 and c.get("6.2") and c.get("7.3") and c.get("8.4") and c.get("1.1") and c.get("4.9") and not c.get("5.2"), f"migration: lessons 5–7 moved to 6–8 ({sorted(c)})")
    check(len(c) == 5, "migration: no lesson lost")
    check(st["p"]["stageTests"].get("6", {}).get("passed") is True and st["p"]["stageTests"].get("8", {}).get("score") == 60 and "5" not in st["p"]["stageTests"], f"migration: stage tests moved ({st['p']['stageTests']})")
    check(st["l"]["ch"] == "7.3", f"migration: last lesson moved 6.3 → 7.3 ({st['l']})")
    pg.goto(f"{BASE}/learn/", wait_until="load")
    pg.wait_for_timeout(300)
    again = pg.evaluate("() => JSON.parse(localStorage.getItem('lw_learn_progress')).completed")
    check(sorted(again) == sorted(c), "migration: runs only once")
    ctx.close()

    # ——— /trade/ overlay: zones, tooltip, Plan (desktop hover + phone tap) ———
    for (w, h, touch, tag) in ((1440, 900, False, "desktop"), (390, 844, True, "phone")):
        ctx = ctx_for(w, h, touch); pg = wrap(ctx.new_page())
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.goto(f"{BASE}/de/trade/", wait_until="load")
        pg.wait_for_selector("#learnSd", timeout=10000)
        check(pg.is_visible("#learnSd") or pg.locator("label:has(#learnSd)").is_visible(), f"{tag} trade: Supply/Demand checkbox next to Structure / FVG / Order Blocks")
        lab = pg.inner_text("label:has(#learnSd)")
        check("Angebot" in lab and "Nachfrage" in lab, f"{tag} trade: checkbox label translated ({lab!r})")
        pg.evaluate("(d) => { chart.setData(d, 3600000); lastPrice = d[d.length - 1].c; chart.offset = 0; chart.draw(); }", series(PLAN))
        # v5.1: new visitors start with the template "Beginner" (structure + supply/demand already on) – on a phone the
        # switch sits in the "⚙ Display" sheet; pg.check opens it like a user
        pg.check("#learnSd")
        pg.wait_for_timeout(200)
        zones = pg.evaluate("LotwiseSdOverlay.zones()")
        kinds = sorted((z["kind"], z["type"], z["status"]) for z in zones)
        check(kinds == [("demand", "DBR", "tested"), ("supply", "RBD", "fresh")], f"{tag} trade: zones from findSDZones ({kinds})")
        same = pg.evaluate("(d) => JSON.stringify(LearnMath.findSDZones(d, d.length - 2).filter(z => z.status !== 'invalid').map(z => [z.type, z.top, z.bottom])) === JSON.stringify(LotwiseSdOverlay.zones().sort((a,b)=>a.baseStart-b.baseStart).map(z => [z.type, z.top, z.bottom]))", series(PLAN))
        check(same, f"{tag} trade: overlay = LearnMath.findSDZones on closed candles (live: forming bar excluded)")
        # open the tooltip on the demand zone (hover on desktop, tap on the phone)
        pg.evaluate("chart.cv.scrollIntoView({ block: 'center' })")
        pg.wait_for_timeout(150)
        rect = pg.evaluate("(() => { const r = chart._sdRects.find(r => r.z.kind === 'demand'); const b = chart.cv.getBoundingClientRect(); return { x: b.left + r.x + Math.min(30, r.w / 2), y: b.top + r.y + r.h / 2 }; })()")
        if touch:
            pg.touchscreen.tap(rect["x"], rect["y"])
        else:
            pg.mouse.move(rect["x"], rect["y"])
        pg.wait_for_timeout(250)
        vis = pg.is_visible("#sdTip")
        check(vis, f"{tag} trade: tooltip opens on {'tap' if touch else 'hover'}")
        if vis:
            txt = pg.inner_text("#sdTip")
            check("Nachfragezone" in txt and "DBR" in txt and "104.00" in txt and "103.00" in txt and "getestet" in txt and "Lernhilfe, kein Signal" in txt,
                  f"{tag} trade: tooltip shows pattern, time, edges, status ({txt[:120]!r})")
            if touch:
                bh = pg.evaluate("document.getElementById('sdPlan').getBoundingClientRect().height")
                check(bh >= 44, f"phone trade: Plan button ≥ 44 px ({bh})")
            shot(pg, f"v350-overlay-{tag}", ".chartwrap")
            snap = "JSON.stringify(Object.keys(localStorage).filter(k => /paper|order|pos/i.test(k)).sort().map(k => [k, localStorage.getItem(k)]))"
            n_open = pg.evaluate(snap)
            pg.click("#sdPlan")
            pg.wait_for_timeout(200)
            form = pg.evaluate("""() => ({ side: (document.querySelector('#orderCard .side button[aria-pressed="true"]') || {}).dataset.side,
              limit: !document.getElementById('limitBox').hidden, price: document.getElementById('oprice').value, sl: document.getElementById('osl').value,
              msg: document.getElementById('omsg').textContent })""")
            exp = pg.evaluate("(() => { const z = LotwiseSdOverlay.zones().find(z => z.kind === 'demand'); return LearnMath.sdPlanOrder(z, pd(), 0.1); })()")
            check(form["side"] == "LONG" and form["limit"] and form["price"] == "104.00" and form["sl"] == exp["stop"] == "102.86",
                  f"{tag} trade: Plan fills LONG limit 104.00, stop 102.86 = distal − buffer ({form})")
            check("selbst" in form["msg"], f"{tag} trade: Plan asks the learner to confirm ({form['msg'][:80]!r})")
            n_after = pg.evaluate(snap)
            check(n_after == n_open, f"{tag} trade: Plan places no order (stored paper data unchanged)")
            shot(pg, f"v350-plan-{tag}", "#orderCard")
        # supply zone → SHORT
        pg.evaluate("LotwiseSdOverlay.plan(LotwiseSdOverlay.zones().findIndex(z => z.kind === 'supply'))")
        f2 = pg.evaluate("({ side: (document.querySelector('#orderCard .side button[aria-pressed=\"true\"]') || {}).dataset.side, price: document.getElementById('oprice').value, sl: document.getElementById('osl').value })")
        check(f2["side"] == "SHORT" and f2["price"] == "107.75" and float(f2["sl"]) > 108.75, f"{tag} trade: supply zone plans a SHORT above the distal edge ({f2})")
        # invalid zones are hidden
        pg.evaluate("(d) => { chart.setData(d, 3600000); chart.draw(); }", series(BAD) + [dict(K(101.9, 102.2, 101.6, 102), t=T0 + 13 * 3600000, v=100)])
        pg.wait_for_timeout(100)
        check(pg.evaluate("LotwiseSdOverlay.zones().length") == 0 and pg.evaluate("LearnMath.findSDZones(chart.data, chart.data.length - 2)[0].status") == "invalid",
              f"{tag} trade: an invalid zone (close beyond distal) is hidden")
        # off → nothing drawn
        pg.uncheck("#learnSd")
        pg.wait_for_timeout(100)
        check(pg.evaluate("(chart._sdRects || []).length") == 0 and not pg.is_visible("#sdTip"), f"{tag} trade: overlay off → no zones, no tooltip")
        check(errors == [], f"{tag} trade: no page errors {errors[:2]}")
        ctx.close()

    # ——— teacher template ———
    ctx = ctx_for(1440, 900); pg = wrap(ctx.new_page())
    pg.goto(f"{BASE}/de/teacher/", wait_until="load")
    pg.wait_for_selector("#tplSd", timeout=10000)
    check("Markiere 2 Nachfrage- und 2 Angebotszonen im Replay" in pg.inner_text("#tplSd"), "teacher: template button (de)")
    pg.wait_for_timeout(500)
    pg.click("#tplSd")
    vals = pg.evaluate("({ t: fTitle.value, i: fInstr.value, ch: fChapter.value, tf: fTf.value, ov: fOverlay.checked })")
    check(vals["ch"] == "5.3" and "Nachfragezonen" in vals["i"] and "Angebotszonen" in vals["i"] and vals["t"], f"teacher: template fills title, instruction and chapter 5.3 ({vals['t']!r}, {vals['ch']})")
    has = pg.evaluate("[...fChapter.options].map(o => o.value).filter(v => /^5\\./.test(v)).length")
    check(has == 7, f"teacher: chapter list has 5.1–5.7 ({has})")
    ctx.close()
    b.close()
