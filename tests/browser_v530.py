"""v5.3.0 risk coach in Practice – Playwright, desktop (1366×900) and phone (390×844, touch), de + ar.

First visit ("?lwfresh=1": the suite's start-as-old-user seeding is skipped):
  - the size way "Risk %" is on, 0.5 % chosen, the quantity is worked out and read-only;
  - no stop → button locked with a short note; wrong side / leverage behind the stop → red note, locked;
  - quantity = the same plan as LotwiseRisk.plan (rounded down to the step), loss at the stop ≤ the risk;
  - target below 2R → yellow note, from 2R none; opening works and stores the start risk + account at the open;
  - "Enter quantity myself": no stop → question with "Set stop" / "Open anyway"; the choice survives a reload;
  - who already has trades (old data without the new fields) starts with "Enter quantity myself";
  - journal: "Total in R", column "Risk %" ("–" for old trades), at most 2 hints, line for trades without a stop;
  - no page errors, no console errors, no horizontal overflow on the phone; Arabic right to left.
"""
from sheet_lib import wrap
import json

OLD_ACC = {"version": 1, "start": "10000", "cash": "10100", "seq": 2,
           "settings": {"takerFee": "0.05", "makerFee": "0.02", "slipBps": "5", "mmr": "0.5"},
           "position": None, "orders": [], "equity": [],
           "trades": [{"id": 1, "symbol": "BTC", "exchange": "binance", "mode": "live", "side": "LONG", "qty": "1", "lev": "5",
                       "entry": "100", "exit": "110", "openTime": 1, "closeTime": 2, "reason": "TP", "gross": "10", "fees": "0",
                       "funding": "0", "net": "100", "r": None, "sl": None, "tp": "110", "uncertain": False, "note": ""}]}


def run_v530(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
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
        try:
            pg.wait_for_function("Number(lastPrice) > 0", timeout=15000)
        except Exception:
            print("  DEBUG status:", pg.evaluate("[document.getElementById('status').textContent, String(typeof lastPrice), location.href]"))
            raise

    def shot(pg, sel, name):
        if art_dir:
            try:
                pg.locator(sel).first.screenshot(path=f"{art_dir}/{name}.png")
            except Exception as e:
                print("  (screenshot skipped:", name, str(e)[:80], ")")

    coach = "() => [...document.querySelectorAll('#ocoach [data-coach]')].map(e => e.dataset.coach)"
    locked = "() => document.getElementById('oplace').classList.contains('blocked')"

    for width, touch, tag in ((1366, False, "desktop"), (390, True, "phone")):
        ctx, pg, errs = new_page(width, touch)
        live(pg, f"{BASE}/de/trade/?lwfresh=1")
        last = float(pg.evaluate("lastPrice"))
        check(pg.is_visible("#sizeMode"), f"{tag}: size way switch visible")
        check(pg.get_attribute("#smRisk", "aria-pressed") == "true", f"{tag}: new user → 'Risiko %' is on")
        check(pg.inner_text("#smRisk").strip() == "Risiko %" and "Menge selbst" in pg.inner_text("#smQty"), f"{tag}: German labels")
        check(pg.get_attribute("[data-rp='0.5']", "aria-pressed") == "true", f"{tag}: 0,5 % is the default")
        check(pg.inner_text("[data-rp='0.25']").strip() == "0,25 %", f"{tag}: presets in German number format")
        check(pg.evaluate("document.getElementById('oqty').readOnly"), f"{tag}: quantity is read-only on the risk way")
        tap = pg.evaluate("[...document.querySelectorAll('#sizeMode button, .rp-btns button')].map(b => b.getBoundingClientRect().height)")
        check(min(tap) >= 36, f"{tag}: switch and preset buttons tall enough to tap ({min(tap):.0f}px)")
        check(not pg.is_visible("#osize"), f"{tag}: no extra size button on the risk way")
        # no stop → locked with a note, a click does nothing
        check(pg.evaluate(locked), f"{tag}: no stop → button locked")
        check("NO_SL" in pg.evaluate(coach), f"{tag}: no stop → short note")
        pg.click("#oplace", force=True)   # aria-disabled: a real click still arrives, it must open nothing
        check(pg.evaluate("acc.live.position") is None, f"{tag}: locked button opens nothing")
        check(pg.evaluate("document.activeElement.id") == "osl" and pg.inner_text("#omsg").strip() == "", f"{tag}: locked click goes to the stop field, no second message")
        # stop 2 % below → quantity from the plan
        sl = f"{last * 0.98:.2f}"
        pg.fill("#osl", sl)
        q = pg.input_value("#oqty")
        plan = pg.evaluate("""() => { const p = LotwiseRisk.plan({ side: 'LONG', entry: String(lastPrice), sl: document.getElementById('osl').value,
            lev: document.getElementById('olev').value, type: 'market', settings: acc.live.settings, spec: spec || {},
            equity: Paper.equity(acc.live, lastPrice).toPlain(), cash: acc.live.cash, riskPct: '0.5' });
            return { q: p.qty && p.qty.toPlain(), loss: p.loss && p.loss.toNumber(), budget: p.riskBudget && p.riskBudget.toNumber(), block: p.block }; }""")
        check(q and float(q) > 0 and q == plan["q"], f"{tag}: quantity {q} = plan {plan['q']}")
        check(plan["loss"] <= plan["budget"] + 1e-9, f"{tag}: loss at stop {plan['loss']:.4f} ≤ risk {plan['budget']}")
        check(abs(float(q) * 1000 - round(float(q) * 1000)) < 1e-6, f"{tag}: quantity on the 0.001 step")
        txt = pg.inner_text("#osum")
        check("Menge" in txt and "Verlust" in txt and "Liquidation" in txt, f"{tag}: preview shows quantity, loss at stop, liquidation")
        check(not pg.evaluate(locked), f"{tag}: with a stop the button is free")
        # target 1R → yellow note; 2.5R → none
        pg.fill("#otp", f"{last * 1.02:.2f}")
        check("LOW_R" in pg.evaluate(coach), f"{tag}: target ~1R → yellow note")
        check("Ziel" in pg.inner_text("#osum") and " R" in pg.inner_text("#osum"), f"{tag}: preview shows the target in R")
        check(not pg.evaluate(locked), f"{tag}: low target is still allowed")
        pg.fill("#otp", f"{last * 1.05:.2f}")
        check("LOW_R" not in pg.evaluate(coach), f"{tag}: target 2.5R → no note")
        # leverage 100x → liquidation before the stop: red, locked, short leverage explanation
        pg.fill("#olev", "100")
        check("LIQ" in pg.evaluate(coach) and pg.evaluate(locked), f"{tag}: 100x → liquidation note, locked")
        check("Hebel ändert dein Risiko nicht" in pg.inner_text("#ocoach"), f"{tag}: leverage explanation shown")
        shot(pg, "#orderCard", f"v530-{tag}-liq")
        pg.fill("#olev", "5")
        check("LIQ" not in pg.evaluate(coach), f"{tag}: 5x → ok")
        # wrong side
        pg.fill("#osl", f"{last * 1.01:.2f}")
        check("SL_LONG" in pg.evaluate(coach) and pg.evaluate(locked), f"{tag}: stop above a Long entry → refused")
        # Short mirrored
        pg.click("[data-side='SHORT']")
        pg.fill("#osl", f"{last * 1.02:.2f}"); pg.fill("#otp", f"{last * 0.95:.2f}")
        check(float(pg.input_value("#oqty") or 0) > 0 and not pg.evaluate(locked), f"{tag}: Short with stop above → quantity")
        shot(pg, "#orderCard", f"v530-{tag}-order")
        pg.click("#oplace")
        pos = pg.evaluate("acc.live.position")
        check(pos is not None and pos["side"] == "SHORT", f"{tag}: Short opened on the risk way")
        check(pos and pos.get("eq0") and pos.get("plannedRisk"), f"{tag}: start risk + account at the open stored")
        if pos:
            check(float(pos["plannedRisk"]) <= 50.0 + 1e-9, f"{tag}: start risk {pos['plannedRisk']} ≤ 0.5 % of 10 000")
        # "Enter quantity myself"
        pg.evaluate("() => { Paper.closePosition(acc.live, lastPrice, Date.now(), 'MANUAL'); save(); renderAll(); }")
        pg.click("#smQty")
        check(json.loads(pg.evaluate("localStorage.getItem('lw-practice-size')"))["mode"] == "qty", f"{tag}: choice stored")
        check(not pg.evaluate("document.getElementById('oqty').readOnly") and pg.is_visible("#osize"), f"{tag}: quantity editable, size button back")
        pg.click("[data-side='LONG']")
        pg.fill("#osl", ""); pg.fill("#otp", ""); pg.fill("#oqty", "0.1")
        pg.click("#oplace")
        check(pg.is_visible("#askText") and "Kein Stop gesetzt" in pg.inner_text("#askText"), f"{tag}: no stop → question")
        check(pg.evaluate("acc.live.position") is None, f"{tag}: question first, nothing opened")
        check(pg.inner_text("#askFix").strip() == "Stop setzen" and pg.inner_text("#askGo").strip() == "Trotzdem öffnen", f"{tag}: both answers")
        check("hl" in (pg.get_attribute("#askFix", "class") or ""), f"{tag}: 'Stop setzen' is highlighted")
        pg.click("#askFix")
        check(pg.evaluate("document.activeElement.id") == "osl", f"{tag}: 'Stop setzen' goes to the stop field")
        pg.click("#oplace"); pg.click("#askGo")
        check(pg.evaluate("acc.live.position") is not None, f"{tag}: 'Trotzdem öffnen' opens")
        tr_pos = pg.evaluate("acc.live.position")
        check(tr_pos and tr_pos.get("plannedRisk") is None, f"{tag}: no stop → no start risk")
        pg.evaluate("() => { Paper.closePosition(acc.live, lastPrice, Date.now(), 'MANUAL'); save(); renderAll(); }")
        # manual way: leverage 60x with a stop close to the liquidation → question; 100x behind the stop → refused by the engine
        pg.fill("#osl", f"{last * 0.99:.2f}"); pg.fill("#olev", "90")
        check("LIQ" in pg.evaluate(coach), f"{tag}: manual way shows the liquidation note")
        pg.fill("#olev", "5")
        # reload: the choice stays
        pg.reload(); pg.wait_for_function("Number(lastPrice) > 0", timeout=15000)
        check(pg.get_attribute("#smQty", "aria-pressed") == "true", f"{tag}: choice survives a reload")
        # journal with made-up trades: one big winner + one trade without stop + one old trade
        pg.evaluate("""() => {
          const T = (id, net, r, risk0, eq0) => ({ id, symbol: 'BTC', exchange: 'binance', mode: 'live', side: 'LONG', qty: '1', lev: '5', entry: '100', exit: '101',
            openTime: id, closeTime: id + 1, reason: 'MANUAL', gross: net, fees: '0', funding: '0', net: net, r: r, sl: null, tp: null, uncertain: false, note: '',
            ...(risk0 ? { risk0: risk0, eq0: eq0 } : {}) });
          acc.live.trades = [T(101, '300', '6', '50', '10000'), T(102, '10', '0.2', '50', '10000'), T(103, '10', '0.2', '50', '10000'),
            T(104, '-20', '-0.4', '50', '10000'), T(105, '5', null), T(106, '20', '0.4')];
          renderJournal(); }""")
        stats = pg.inner_text("#stats")
        check("Gesamt in R" in stats and "6,40 R" in stats, f"{tag}: tile 'Gesamt in R' = 6,40 R")
        heads = pg.eval_on_selector_all("#jt thead th", "els => els.map(e => e.textContent.trim())")
        check("Risiko %" in heads, f"{tag}: column 'Risiko %'")
        cells = pg.eval_on_selector_all("#jt tbody tr", "rows => rows.map(r => r.children[8].textContent.trim())")
        check("0,50 %" in cells and "–" in cells, f"{tag}: risk % per trade, '–' for missing values ({cells})")
        hints = pg.eval_on_selector_all("#jhints .jhint", "els => els.map(e => e.dataset.hint)")
        check(hints == ["ONE_TRADE", "SAMPLE"], f"{tag}: at most 2 hints in order ({hints})")
        check("Ein einziger Trade macht" in pg.inner_text("#jhints") and "Noch 24 Trades bis 30" in pg.inner_text("#jhints"), f"{tag}: hint texts")
        check("1 Trade ohne Stop, nicht in R messbar" in pg.inner_text("#jhints"), f"{tag}: line for trades without a stop")
        shot(pg, ".journal", f"v530-{tag}-journal")
        if width < 500:
            ov = pg.evaluate("document.scrollingElement.scrollWidth")
            check(ov <= 391, f"phone: no horizontal overflow ({ov})")
            box = pg.evaluate("(() => { const r = document.getElementById('orderCard').getBoundingClientRect(); return [r.left, r.right]; })()")
            check(box[0] >= -1 and box[1] <= 391, f"phone: order card inside the screen {box}")
        check(not errs, f"{tag}: no page or console errors {errs[:3]}")
        ctx.close()

    # old data: an account with trades from before v5.3.0 and no stored choice → "Enter quantity myself", nothing lost
    init = f"try{{localStorage.setItem('lw_acc_live', {json.dumps(json.dumps(OLD_ACC))});}}catch(e){{}}"
    ctx, pg, errs = new_page(1366, False, init)
    live(pg, f"{BASE}/de/trade/?lwfresh=1")
    check(pg.get_attribute("#smQty", "aria-pressed") == "true", "old data: who has trades keeps 'Menge selbst eingeben'")
    check(pg.evaluate("acc.live.trades.length") >= 1, "old data: trades still there")
    check("Gesamt in R" in pg.inner_text("#stats"), "old data: journal renders with the new tile")
    check("1 Trade ohne Stop" in pg.inner_text("#jhints"), "old data: old trade counted as not measurable in R")
    check(not errs, f"old data: no errors {errs[:3]}")
    ctx.close()

    # Arabic, right to left
    ctx, pg, errs = new_page(390, True)
    live(pg, f"{BASE}/ar/trade/?lwfresh=1")
    check(pg.evaluate("document.documentElement.dir") == "rtl", "ar: page is right to left")
    check(pg.inner_text("#smRisk").strip() == "المخاطرة %" and "بنفسي" in pg.inner_text("#smQty"), "ar: size way labels in Arabic")
    check("ستوب" in pg.inner_text("#ocoach") or "وقف الخسارة" in pg.inner_text("#ocoach"), "ar: stop note in Arabic")
    check(pg.evaluate("document.scrollingElement.scrollWidth") <= 391, "ar phone: no horizontal overflow")
    shot(pg, "#orderCard", "v530-ar-phone-order")
    check(not errs, f"ar: no errors {errs[:3]}")
    ctx.close()
    b.close()
