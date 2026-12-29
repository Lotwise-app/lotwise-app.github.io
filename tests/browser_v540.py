"""v5.4.0 several take-profits in Practice – Playwright, desktop (1366×900) and phone (390×844, touch), de + ar.

  - one TP field by default; "+ Ziel hinzufügen" adds TP2 … up to 10, every row has a × to remove it;
  - shares are spread evenly on adding; quick picks 50/50, 50/30/20, 33/33/34;
  - shares ≠ 100 % or a target on the wrong side → clear note, the place button is locked;
  - targets are sorted by price (a note says so), the preview shows price, quantity, profit and R per target + the total;
  - opening stores the targets (quantities add up, rounded to the step) and the options; chart lines TP1, TP2, TP3;
  - a target reached → ticked off in the position card, message, stop to entry; the open targets can be changed and saved;
  - journal: ONE trade with the partial fills, column "Ziele erreicht" (1/3), statistic per target; old trades "–";
  - no page errors, no console errors, no horizontal overflow on the phone; Arabic right to left.
"""
from sheet_lib import wrap
import json

OLD_ACC = {"version": 1, "start": "10000", "cash": "10100", "seq": 2,
           "settings": {"takerFee": "0.05", "makerFee": "0.02", "slipBps": "5", "mmr": "0.5"},
           "position": None, "orders": [], "equity": [],
           "trades": [{"id": 1, "symbol": "BTC", "exchange": "binance", "mode": "live", "side": "LONG", "qty": "1", "lev": "5",
                       "entry": "100", "exit": "110", "openTime": 1, "closeTime": 2, "reason": "TP", "gross": "10", "fees": "0",
                       "funding": "0", "net": "10", "r": "1", "sl": "90", "tp": "110", "uncertain": False, "note": ""}]}


def run_v540(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

    def new_page(width, touch, init=None):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art_dir else 1)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        if init:
            ctx.add_init_script(init)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
        return ctx, pg, errs

    def live(pg, url):
        pg.goto(url)
        pg.wait_for_function("Number(lastPrice) > 0", timeout=15000)

    def shot(pg, sel, name):
        if art_dir:
            try:
                pg.locator(sel).first.screenshot(path=f"{art_dir}/{name}.png")
            except Exception as e:
                print("  (screenshot skipped:", name, str(e)[:80], ")")

    rows = "() => document.querySelectorAll('#tpRows .tprow').length"
    shares = "() => [...document.querySelectorAll('#tpRows [data-tgs]')].map(e => e.value)"
    locked = "() => document.getElementById('oplace').classList.contains('blocked')"
    coach = "() => [...document.querySelectorAll('#ocoach [data-coach]')].map(e => e.dataset.coach)"

    for width, touch, tag in ((1366, False, "desktop"), (390, True, "phone")):
        ctx, pg, errs = new_page(width, touch)
        live(pg, f"{BASE}/de/trade/?lwfresh=1")
        pg.click("#smQty")
        last = float(pg.evaluate("lastPrice"))
        P = lambda f: f"{last * f:.2f}"  # noqa: E731
        # 1 TP field by default
        check(pg.is_visible("#otp") and pg.evaluate(rows) == 0, f"{tag}: one TP field by default")
        check(pg.inner_text("#tpAdd").strip() == "+ Ziel hinzufügen", f"{tag}: button '+ Ziel hinzufügen'")
        pg.fill("#osl", P(0.98))
        pg.fill("#oqty", "0.1")
        pg.fill("#otp", P(1.01))
        pg.click("#tpAdd")
        check(pg.evaluate(rows) == 2 and pg.evaluate(shares) == ["50", "50"], f"{tag}: TP2 added, shares 50/50")
        check(not pg.is_visible("#otpBox") and pg.input_value("[data-tgp='0']") == P(1.01), f"{tag}: TP1 moves into the list with its price")
        check(pg.evaluate("document.activeElement.dataset.tgp") == "1", f"{tag}: focus in the new price field")
        pg.click("#tpAdd")
        check(pg.evaluate(shares) == ["33", "33", "34"], f"{tag}: 3 targets → 33/33/34")
        pg.click("[data-tq='50/30/20']")
        check(pg.evaluate(shares) == ["50", "30", "20"], f"{tag}: quick pick 50/30/20")
        pg.fill("[data-tgp='1']", P(1.04))   # entered out of order on purpose
        pg.fill("[data-tgp='2']", P(1.02))
        check("sortiert" in pg.inner_text("#tpSum"), f"{tag}: note that the targets were sorted")
        prev = pg.evaluate("[...document.querySelectorAll('#tgPrev .row')].map(r => r.firstElementChild.textContent)")
        check(len(prev) == 4 and prev[0].startswith("TP1") and prev[3].startswith("Alle Ziele"), f"{tag}: preview 3 targets + total ({prev})")
        pp = pg.evaluate("[...document.querySelectorAll('#tgPrev .row.tgp')].map(r => r.textContent)")
        check(all(" R" in x for x in pp) and all("USDT" in x for x in pp), f"{tag}: preview shows profit (USDT) and R per target")
        check("gewichtet" in pg.inner_text("#tgPrev"), f"{tag}: total R marked as weighted")
        check(not pg.evaluate(locked), f"{tag}: everything fine → button free")
        # chart lines TP1 … TP3 from the form
        labels = pg.evaluate("chart.lines.map(l => l.label)")
        check(all(x in labels for x in ("TP1", "TP2", "TP3")), f"{tag}: chart lines TP1–TP3 ({labels})")
        # sum ≠ 100 → locked
        pg.fill("[data-tgs='2']", "10")
        check(pg.evaluate(locked) and "TARGETS" in pg.evaluate(coach), f"{tag}: 90 % → button locked with a note")
        check("90 %" in pg.inner_text("#ocoach") and "100 %" in pg.inner_text("#ocoach"), f"{tag}: note names the sum ({pg.inner_text('#ocoach')[:80]})")
        check("bad" in pg.get_attribute("#tpSum", "class"), f"{tag}: sum line red")
        pg.click("#oplace", force=True)
        check(pg.evaluate("acc.live.position") is None, f"{tag}: locked → nothing opened")
        pg.fill("[data-tgs='2']", "20")
        check(not pg.evaluate(locked), f"{tag}: 100 % again → free")
        # wrong side
        pg.fill("[data-tgp='1']", P(0.99))
        check(pg.evaluate(locked) and "TP2" in pg.inner_text("#ocoach") and "über dem Einstieg" in pg.inner_text("#ocoach"), f"{tag}: target below the entry → refused with an explanation")
        check(pg.evaluate("document.querySelector('[data-tgrow=\"1\"]').classList.contains('bad')"), f"{tag}: the row with the problem is marked")
        pg.fill("[data-tgp='1']", P(1.04))
        # part below the minimum quantity
        step = pg.evaluate("spec && spec.minQty")
        if step:
            pg.fill("#oqty", str(step))
            check(pg.evaluate(locked) and "kleinsten Menge" in pg.inner_text("#ocoach"), f"{tag}: part below the minimum → message, no order")
            pg.fill("#oqty", "0.1")
        # 10 targets, remove one, add again
        for _ in range(7):
            pg.click("#tpAdd")
        check(pg.evaluate(rows) == 10 and pg.is_disabled("#tpAdd"), f"{tag}: 10 targets, then the button is off")
        check(pg.evaluate(shares) == ["10"] * 10, f"{tag}: 10 × 10 %")
        pg.click("[data-tgx='4']")
        check(pg.evaluate(rows) == 9 and not pg.is_disabled("#tpAdd"), f"{tag}: removed one → 9")
        pg.click("#tpAdd")
        check(pg.evaluate(rows) == 10, f"{tag}: added again → 10")
        if width < 500:
            tap = pg.evaluate("Math.min(...[...document.querySelectorAll('.tpx')].map(b => Math.min(b.getBoundingClientRect().width, b.getBoundingClientRect().height)))")
            check(tap >= 40, f"phone: × buttons big enough to tap ({tap:.0f}px)")
            ov = pg.evaluate("document.scrollingElement.scrollWidth")
            check(ov <= 391, f"phone: 10 targets, no horizontal overflow ({ov})")
        pg.click("[data-tq='50/30/20']")
        check(pg.evaluate(rows) == 3, f"{tag}: quick pick back to 3 targets")
        pg.fill("[data-tgp='1']", P(1.02))
        pg.fill("[data-tgp='2']", P(1.04))
        pg.check("#tpBe")
        shot(pg, "#orderCard", f"v540-{tag}-order")
        pg.click("#oplace")
        pos = pg.evaluate("acc.live.position")
        check(pos is not None and len(pos.get("tps") or []) == 3, f"{tag}: opened with 3 targets")
        if pos:
            qs = pg.evaluate("acc.live.position.tps.map(x => x.qty)")
            check(pg.evaluate("acc.live.position.tps.reduce((s, x) => s.add(x.qty), D('0')).toPlain()") == pg.evaluate("acc.live.position.qty"), f"{tag}: target quantities add up ({qs})")
            check([float(x) for x in pg.evaluate("acc.live.position.tps.map(x => x.price)")] == [float(P(1.01)), float(P(1.02)), float(P(1.04))], f"{tag}: targets sorted ascending")
            check(pg.evaluate("acc.live.position.tpOpts") == {"be": True, "trail": False}, f"{tag}: option 'stop to entry' stored")
            check(pg.evaluate(rows) == 0 and pg.is_visible("#otp"), f"{tag}: form back to one TP field")
            labels = pg.evaluate("chart.lines.map(l => l.label)")
            check(all(x in labels for x in ("TP1", "TP2", "TP3")), f"{tag}: position lines TP1–TP3")
            check(pg.evaluate("document.querySelectorAll('#posTg .ptg[data-ptgrow]').length") == 3, f"{tag}: position card lists 3 open targets")
            check(pg.inner_text("#posTgHit").strip() == "0/3", f"{tag}: 0/3 reached")
            # TP1 reached: one candle through TP1 only
            pg.evaluate(f"""(() => {{ const a = acc.live, p = '{P(1.015)}';
                handleEvents(Paper.onCandle(a, {{ o: String(lastPrice), h: p, l: String(lastPrice), c: p }}, Date.now())); save(); renderAll(); }})()""")
            check(pg.evaluate("acc.live.position.tps[0].hit"), f"{tag}: TP1 reached")
            check("TP1 erreicht" in pg.inner_text("#omsg") and "Stop verschoben" in pg.inner_text("#omsg"), f"{tag}: message for TP1 and the moved stop ({pg.inner_text('#omsg')[:80]})")
            check(pg.inner_text("#posTgHit").strip() == "1/3" and pg.locator("#posTg .ptg.hit").count() == 1, f"{tag}: TP1 ticked off in the position card")
            check(float(pg.input_value("#psl")) > float(pos["entry"]), f"{tag}: stop now above the entry (fees)")
            check(any(l == "TP1 ✓" for l in pg.evaluate("chart.lines.map(l => l.label)")), f"{tag}: chart line TP1 ticked off")
            check(pg.evaluate("acc.live.position.plannedRisk") == pos["plannedRisk"], f"{tag}: start risk unchanged")
            # change an open target in the card and save
            pg.fill("[data-ptgp='0']", P(1.03))
            pg.click("#ptgSave")
            check(float(pg.evaluate("acc.live.position.tps[1].price")) == float(P(1.03)), f"{tag}: open target changed in the card")
            # remove TP3 in the card → TP2 takes the whole rest
            pg.click("[data-ptgx='1']")
            pg.click("#ptgSave")
            check(pg.evaluate("acc.live.position.tps.length") == 2 and pg.evaluate("acc.live.position.tps[1].qty") == pg.evaluate("acc.live.position.qty"), f"{tag}: target removed, the rest goes to TP2")
            shot(pg, "#posCard", f"v540-{tag}-position")
            pg.click("#pclose")
            check(pg.evaluate("acc.live.trades.length") == 1, f"{tag}: one journal entry")
            tr = pg.evaluate("acc.live.trades[0]")
            check(len(tr.get("exits") or []) == 2 and tr["exits"][0].get("target") == 1, f"{tag}: partial fills in the trade (TP1 + rest)")
            check(tr.get("targets") == {"hit": 1, "n": 2}, f"{tag}: targets reached 1/2 ({tr.get('targets')})")
            pg.click("#tab-journal") if pg.locator("#tab-journal").count() else None
            check("Ziele erreicht" in pg.inner_text("#jt thead"), f"{tag}: journal column 'Ziele erreicht'")
            check(pg.inner_text(f"[data-tghit='{tr['id']}'] summary").strip() == "1/2", f"{tag}: journal shows 1/2")
            pg.click(f"[data-tghit='{tr['id']}'] summary")
            fills = pg.inner_text(f"[data-tghit='{tr['id']}'] .tgfills")
            check("TP1" in fills and fills.count("\n") >= 1, f"{tag}: partial fills listed ({fills[:60]})")
            check("TP1: 1 von 1" in pg.inner_text("#jhints"), f"{tag}: statistic per target ({pg.inner_text('#jhints')[:120]})")
            shot(pg, ".journal", f"v540-{tag}-journal")
        if width < 500:
            ov = pg.evaluate("document.scrollingElement.scrollWidth")
            check(ov <= 391, f"phone: no horizontal overflow at the end ({ov})")
        check(not errs, f"{tag}: no page or console errors {errs[:3]}")
        ctx.close()

    # old data: trades with one TP load, the new column shows "–"
    init = f"try{{localStorage.setItem('lw_acc_live', {json.dumps(json.dumps(OLD_ACC))});}}catch(e){{}}"
    ctx, pg, errs = new_page(1366, False, init)
    live(pg, f"{BASE}/de/trade/?lwfresh=1")
    check(pg.evaluate("acc.live.trades.length") == 1, "old data: the trade is still there")
    check(pg.inner_text("[data-tghit='1']").strip() == "–", "old data: 'Ziele erreicht' shows –")
    check(not pg.locator("#tgStat").count(), "old data: no target statistic")
    check(not errs, f"old data: no errors {errs[:3]}")
    ctx.close()

    # Arabic, right to left, phone
    ctx, pg, errs = new_page(390, True)
    live(pg, f"{BASE}/ar/trade/?lwfresh=1")
    check(pg.evaluate("document.documentElement.dir") == "rtl", "ar: right to left")
    check(pg.inner_text("#tpAdd").strip() == "+ إضافة هدف", "ar: add button in Arabic")
    pg.click("#tpAdd")
    pg.click("#tpAdd")
    check(pg.evaluate(rows) == 3 and "100 %" in pg.inner_text("#tpSum"), "ar: 3 targets, sum line")
    check(pg.evaluate("document.scrollingElement.scrollWidth") <= 391, "ar phone: no horizontal overflow")
    shot(pg, "#orderCard", "v540-ar-phone-order")
    check(not errs, f"ar: no errors {errs[:3]}")
    ctx.close()
    b.close()
