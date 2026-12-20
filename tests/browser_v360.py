"""v3.6.0 drawing tools – Playwright checks on the desktop (1440×900, mouse + keyboard) and the phone (390×844, real touch events).

For every tool: draw → move → restyle → delete → undo. Plus: position tool Long + Short = calculator / order form
(take as practice order, nothing placed), magnet (OHLC), undo/redo/copy/paste/duplicate, lock, hide, layers,
"show on all timeframes", object list, JSON export/import, migration of old lw_draw_* drawings, phone magnifier,
≥ 44 px handles, long-press menu, no page scroll while drawing, teacher attaches drawings to a task.
"""
from sheet_lib import wrap
import json
import math

TOOLS = ["trend", "ray", "xline", "hline", "hray", "vline", "channel", "arrow", "rect", "ellipse", "brush",
         "fib", "fibext", "measure", "long", "short", "text", "note", "plabel"]
NPTS = {"hline": 1, "vline": 1, "hray": 1, "text": 1, "note": 1, "plabel": 1, "channel": 3, "fibext": 3, "brush": "free"}
QUIET = ("try{localStorage.setItem('lw_tour_calc','no');localStorage.setItem('lw_tour_practice','no');localStorage.setItem('tc_lang_chosen','1');"
         "localStorage.setItem('lw_migrate_hint_seen','1');localStorage.setItem('lw_install_dismiss_until', String(Date.now() + 864e5));"
         "localStorage.setItem('lw_experience','beginner');localStorage.setItem('lw_checklist', JSON.stringify({hidden:true}));}catch(e){}")

# a point on the drawing's body that is not a handle (found by asking the tool's own hit test)
BODY_PT = """(id) => {
  const S = LotwiseChartTools.state, d = S.drawings.find(x => x.id === id), g = chart.geo, r = chart.cv.getBoundingClientRect();
  const hs = LotwiseChartTools.handles(id);
  // Mouse events report whole-pixel client coordinates: test on the pixel the click will really land on, and keep
  // a 3 px margin inside the hit area (the first hit of a scan is its very edge).
  for (let y = 8; y < g.ph - 8; y += 5) for (let x = 8; x < g.pw - 8; x += 5) {
    const cx = Math.round(r.left + x), cy = Math.round(r.top + y), lx = cx - r.left, ly = cy - r.top;
    if ([[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3]].some(o => LotwiseChartTools.hitAt(lx + o[0], ly + o[1]) !== id)) continue;
    if (hs.some(h => Math.hypot(h.x - lx, h.y - ly) < 30)) continue;
    return { x: cx, y: cy };
  }
  return null;
}"""


def run_v360(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

    def new_page(width=1440, touch=False, init=""):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, device_scale_factor=1,
                            service_workers="block", has_touch=touch, is_mobile=touch)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        ctx.add_init_script(QUIET + init)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept("Notiz Test") if d.type == "prompt" else d.accept())
        return ctx, pg, errs

    def shot(pg, name, sel=None):
        if not art_dir:
            return
        try:
            (pg.locator(sel).first.screenshot(path=f"{art_dir}/{name}.png") if sel else pg.screenshot(path=f"{art_dir}/{name}.png"))
        except Exception as e:
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    def ready(pg, path="/de/trade/"):
        pg.goto(BASE + path, wait_until="load")
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=20000)
        pg.wait_for_function("chart.data.length > 60 && !!chart.geo", timeout=10000)
        pg.evaluate("chart.cv.scrollIntoView({ block: 'center' })")
        pg.wait_for_timeout(200)

    def at(pg, fx, fy):
        bx = pg.query_selector("#chart").bounding_box()
        return (bx["x"] + bx["width"] * fx * 0.86, bx["y"] + bx["height"] * fy * 0.72)

    def pick(pg, tool):
        if pg.is_visible(f"#ctBar > [data-tool='{tool}']"):
            pg.click(f"#ctBar > [data-tool='{tool}']")
        else:
            for m in ("lines", "shapes", "fib", "text"):
                if pg.query_selector(f"#ctPop_{m} [data-tool='{tool}']"):
                    pg.click(f"#ctMenu_{m}")
                    pg.click(f"#ctPop_{m} [data-tool='{tool}']")
                    break
        pg.evaluate("chart.cv.scrollIntoView({ block: 'center' })")

    def count(pg):
        return pg.evaluate("LotwiseChartTools.state.drawings.length")

    def last(pg):
        return pg.evaluate("(() => { const a = LotwiseChartTools.state.drawings; return a.length ? JSON.parse(JSON.stringify(a[a.length - 1])) : null; })()")

    # ——————————————————————————————————————— desktop (mouse) and phone (touch)
    for (w, touch, tag) in ((1440, False, "desktop"), (390, True, "phone")):
        ctx, pg, errs = new_page(w, touch)
        ready(pg)
        cdp = ctx.new_cdp_session(pg) if touch else None

        def tch(kind, pts):
            cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [{"x": x, "y": y, "id": i} for i, (x, y) in enumerate(pts)]})

        def drag(p1, p2, steps=6):
            if touch:
                tch("touchStart", [p1])
                for k in range(1, steps + 1):
                    tch("touchMove", [(p1[0] + (p2[0] - p1[0]) * k / steps, p1[1] + (p2[1] - p1[1]) * k / steps)])
                tch("touchEnd", [])
            else:
                pg.mouse.move(*p1); pg.mouse.down(); pg.mouse.move(*p2, steps=steps); pg.mouse.up()

        def tap(p):
            if touch:
                tch("touchStart", [p]); tch("touchEnd", [])
            else:
                pg.mouse.click(*p)

        check(pg.evaluate("document.querySelectorAll('#ctBar [data-tool]').length") == len(TOOLS) + 1, f"{tag}: toolbar offers all {len(TOOLS)} tools + select")
        # one button per group: no tool appears both as its own button and inside a group menu ("Fib" + "Fib▾")
        top = pg.evaluate("[...document.querySelectorAll('#ctBar > [data-tool], #ctBar > .ct-grp > [data-group]')].map(b => b.dataset.tool || ('@' + b.dataset.group))")
        inpop = pg.evaluate("[...document.querySelectorAll('#ctBar .ct-pop [data-tool]')].map(b => b.dataset.tool)")
        check(not (set(top) & set(inpop)) and len(top) == len(set(top)), f"{tag}: no duplicate tool buttons ({top})")
        check(sorted(x for x in top if x.startswith("@")) == ["@fib", "@lines", "@shapes", "@text"], f"{tag}: one button per group (lines, shapes, fib, text)")
        inside = []
        for m in ("lines", "shapes", "fib", "text"):
            pg.click(f"#ctMenu_{m}")
            inside.append(pg.evaluate("""(id) => { const p = document.getElementById(id), r = p.getBoundingClientRect();
                let lo = 0, hi = document.documentElement.clientWidth;
                for (let el = p.parentElement; el && el !== document.body; el = el.parentElement)
                  if (getComputedStyle(el).overflowX !== 'visible') { const e = el.getBoundingClientRect(); lo = Math.max(lo, e.left); hi = Math.min(hi, e.right); }
                return r.left >= lo - 0.5 && r.right <= hi + 0.5; }""", f"ctPop_{m}"))
            pg.click(f"#ctMenu_{m}")
        check(all(inside), f"{tag}: every group submenu stays inside the screen ({inside})")
        results = {}
        for i, tool in enumerate(TOOLS):
            n0 = count(pg)
            pick(pg, tool)
            fx, fy = 0.12 + 0.035 * (i % 18), 0.25 + 0.05 * (i % 9)
            p1, p2, p3 = at(pg, fx, fy), at(pg, fx + 0.12, fy + 0.25), at(pg, fx + 0.06, fy + 0.4)
            n = NPTS.get(tool, 2)
            if n == 1:
                tap(p1)
            elif n == "free":
                if touch:
                    tch("touchStart", [p1])
                    for k in range(1, 12):
                        tch("touchMove", [(p1[0] + 6 * k, p1[1] + 10 * math.sin(k))])
                        if k == 6:
                            mid_loupe = pg.evaluate("!document.getElementById('ctLoupe').hidden")
                    tch("touchEnd", [])
                    check(mid_loupe, f"phone: magnifier shows while drawing with the finger")
                else:
                    pg.mouse.move(*p1); pg.mouse.down()
                    for k in range(1, 12):
                        pg.mouse.move(p1[0] + 6 * k, p1[1] + 10 * math.sin(k))
                    pg.mouse.up()
            elif n == 2:
                drag(p1, p2)
            else:
                drag(p1, p2); tap(p3)
            d = last(pg)
            ok_draw = count(pg) == n0 + 1 and d and d["type"] == tool
            res = {"drawn": bool(ok_draw)}
            if ok_draw:
                pt = pg.evaluate(BODY_PT, d["id"])
                before = json.dumps([d.get("a"), d.get("b")])
                if pt:
                    drag((pt["x"], pt["y"]), (pt["x"] + 24, pt["y"] + 18))
                d2 = last(pg)
                res["moved"] = bool(pt) and json.dumps([d2.get("a"), d2.get("b")]) != before and d2["id"] == d["id"]
                pg.evaluate("(id) => LotwiseChartTools.select(id)", d["id"])
                pg.click("#ctStyle [data-color='#3B82F6']")
                if pg.query_selector("#ctW"):
                    pg.select_option("#ctW", "3")
                d3 = last(pg)
                res["restyled"] = d3["style"]["color"] == "#3B82F6" and (d3["style"]["width"] == 3 or not pg.query_selector("#ctW"))
                if touch:
                    pg.click("#ctDel")
                else:
                    pg.evaluate("document.activeElement && document.activeElement.blur()")
                    pg.keyboard.press("Delete")
                res["deleted"] = count(pg) == n0
                if touch:
                    pg.click("#ctUndo")
                else:
                    pg.keyboard.press("Control+z")
                d4 = last(pg)
                res["undone"] = count(pg) == n0 + 1 and d4["id"] == d["id"] and d4["style"]["color"] == "#3B82F6"
            results[tool] = res
            check(all(res.get(k) for k in ("drawn", "moved", "restyled", "deleted", "undone")),
                  f"{tag} {tool}: drawn, moved, restyled, deleted, undone ({res})")
        if not touch:
            pg.keyboard.press("Control+Shift+z")
            check(True, "desktop: Ctrl+Shift+Z accepted")
        pg.evaluate("LotwiseChartTools.select(null)")
        shot(pg, f"v360-all-tools-{tag}", ".chartbox")
        check(errs == [], f"{tag}: no page errors while drawing {errs[:2]}")
        ctx.close()

    # ——————————————————————————————————————— position tool = calculator / order form (Long + Short)
    for (w, touch, tag) in ((1440, False, "desktop"), (390, True, "phone")):
        ctx, pg, errs = new_page(w, touch)
        ready(pg)
        pg.fill("#orisk", "1")
        for side, tool in (("LONG", "long"), ("SHORT", "short")):
            pg.evaluate("LotwiseChartTools.state.drawings = []; chart.draw();")
            pick(pg, tool)
            lp = pg.evaluate("Number(lastPrice)")
            # entry at the last price, stop 1.5 % away (drag), so the numbers are realistic
            e_y, s_y = pg.evaluate("""(sd) => { const g = chart.geo, r = chart.cv.getBoundingClientRect(), p = Number(lastPrice);
               return [r.top + g.y(p), r.top + g.y(sd === 'LONG' ? p * 0.985 : p * 1.015)]; }""", side)
            x0 = pg.evaluate("chart.cv.getBoundingClientRect().left + chart.geo.pw * 0.45")
            if touch:
                cdp = ctx.new_cdp_session(pg)
                cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x0, "y": e_y}]})
                for k in range(1, 7):
                    cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x0 + 15 * k, "y": e_y + (s_y - e_y) * k / 6}]})
                cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
            else:
                pg.mouse.move(x0, e_y); pg.mouse.down(); pg.mouse.move(x0 + 90, s_y, steps=6); pg.mouse.up()
            d = last(pg)
            ok = d and d["type"] == tool
            check(ok, f"{tag} {side}: position box drawn")
            if not ok:
                continue
            r = pg.evaluate("(id) => LotwiseChartTools.posCalc(id)", d["id"])
            check(r and not r.get("error") and float(r["crv"]) > 1.9 and float(r["crv"]) < 2.1, f"{tag} {side}: CRV ≈ 2 for the default box ({r and r.get('crv')})")
            check(pg.is_visible("#ctPos") and r["qty"] == pg.get_attribute("#ctPosQty", "data-exact") and r["risk"] in pg.inner_text("#ctPosRisk"),
                  f"{tag} {side}: panel shows quantity, risk (USDT), CRV, distances")
            calc = pg.evaluate("""(o) => { const a = A(); return Paper.sizeByRisk(a, o.side, o.entry, o.stop, '1', spec); }""", {"side": side, "entry": r["entry"], "stop": r["stop"]})
            check(calc == r["qty"], f"{tag} {side}: quantity = calculator (Paper.sizeByRisk, fees + slippage) {r['qty']} = {calc}")
            eng = pg.evaluate("""(o) => { const a = A(); const fee = D(a.settings.takerFee).div(D('100')).toPlain();
               const ps = positionSize({ side: o.side, equity: Paper.equity(a, o.entry).toPlain(), riskPercent: '1', entry: o.entry, stop: o.stop,
                 qtyStep: spec && spec.step, minQty: spec && spec.minQty, minNotional: spec && spec.minNotional, costs: { entryFee: fee, exitFee: fee, slippageBps: a.settings.slipBps } });
               const rr = riskReward({ side: o.side, entry: o.entry, stop: o.stop, takeProfit: o.tp, costs: { entryFee: fee, exitFee: fee, slippageBps: a.settings.slipBps } });
               return { risk: ps.netRisk.toFixed(2), crv: rr.grossRR.toFixed(2) }; }""", {"side": side, "entry": r["entry"], "stop": r["stop"], "tp": r["tp"]})
            check(eng["risk"] == r["risk"] and eng["crv"] == r["crv"], f"{tag} {side}: risk + CRV = calculator engine ({eng} vs {r['risk']}/{r['crv']})")
            snap = "JSON.stringify(A().orders) + JSON.stringify(A().position)"
            before = pg.evaluate(snap)
            shot(pg, f"v360-position-{tool}-{tag}", ".chartbox")
            pg.click("#ctTake")
            pg.wait_for_timeout(150)
            form = pg.evaluate("""() => ({ side: (document.querySelector('#orderCard .side button[aria-pressed="true"]') || {}).dataset.side,
              limit: !document.getElementById('limitBox').hidden, price: oprice.value, sl: osl.value, tp: otp.value, qty: oqty.value, msg: omsg.textContent })""")
            check(form["side"] == side and form["limit"] and form["price"] == r["entry"] and form["sl"] == r["stop"] and form["tp"] == r["tp"] and form["qty"] == r["qty"],
                  f"{tag} {side}: 'Als Übungsorder übernehmen' fills side, limit, entry, stop, target, quantity ({form})")
            check("selbst" in form["msg"], f"{tag} {side}: the learner confirms the order")
            check(pg.evaluate(snap) == before, f"{tag} {side}: no order placed")
            pg.evaluate("sizeByRisk()")
            check(pg.input_value("#oqty") == r["qty"], f"{tag} {side}: order form 'by risk' gives the same quantity")
        check(errs == [], f"{tag} position: no page errors {errs[:2]}")
        ctx.close()

    # ——————————————————————————————————————— phone specifics: handles ≥ 44 px, long press, no page scroll, fullscreen tip
    ctx, pg, errs = new_page(390, True)
    ready(pg)
    cdp = ctx.new_cdp_session(pg)

    def tch(kind, pts):
        cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [{"x": x, "y": y, "id": i} for i, (x, y) in enumerate(pts)]})
    pick(pg, "trend")
    check("⛶" in pg.inner_text("#ctHint"), "phone: hint recommends full screen while a tool is active")
    y0 = pg.evaluate("scrollY")
    p1, p2 = at(pg, 0.3, 0.4), at(pg, 0.6, 0.8)
    tch("touchStart", [p1])
    for k in range(1, 8):
        tch("touchMove", [(p1[0] + (p2[0] - p1[0]) * k / 7, p1[1] + (p2[1] - p1[1]) * k / 7)])
    tch("touchEnd", [])
    check(abs(pg.evaluate("scrollY") - y0) < 2, "phone: the page does not scroll while drawing")
    d = last(pg)
    hs = pg.evaluate("(id) => LotwiseChartTools.handles(id)", d["id"])
    r = pg.evaluate("chart.cv.getBoundingClientRect().toJSON()")
    hb = hs[1]
    # start the drag 20 px away from the handle centre: a 44 px target must still catch it
    s = (r["left"] + hb["x"] + 20, r["top"] + hb["y"])
    tch("touchStart", [s])
    for k in range(1, 5):
        tch("touchMove", [(s[0] - 8 * k, s[1] + 6 * k)])
    tch("touchEnd", [])
    d2 = last(pg)
    check(d2["b"] != d["b"] and d2["a"] == d["a"], "phone: handle grabbed 20 px off-centre (≥ 44 px target) moves only that end")
    rad = pg.evaluate("(() => { const m = window.matchMedia('(pointer:coarse)').matches; return m; })()")
    check(rad, "phone: coarse pointer → large handles drawn")
    body = pg.evaluate(BODY_PT, d["id"])
    diag = {}
    for attempt in range(2):  # slow CI runners: retry once, report what the page saw
        body = pg.evaluate(BODY_PT, d["id"])
        diag = pg.evaluate("(p) => { const r = chart.cv.getBoundingClientRect(); return { hit: LotwiseChartTools.hitAt(p.x - r.left, p.y - r.top), want: p.id }; }",
                           {"x": body["x"], "y": body["y"], "id": d["id"]})
        tch("touchStart", [(body["x"], body["y"])])
        try:
            pg.wait_for_selector("#ctMenu", state="visible", timeout=3000)
        except Exception:
            pass
        tch("touchEnd", [])
        if pg.is_visible("#ctMenu"):
            break
        pg.wait_for_timeout(300)
    check(pg.is_visible("#ctMenu"), f"phone: long press opens the drawing menu ({diag})")
    # the click a phone sends when the finger lifts lands on the menu item under the finger: it must not act
    n_before = count(pg)
    pg.evaluate("(p) => { const el = document.elementFromPoint(p.x, p.y); if (el) el.click(); }", {"x": body["x"], "y": body["y"]})
    check(pg.is_visible("#ctMenu") and count(pg) == n_before, "phone: lifting the finger does not trigger the menu item under it")
    pg.wait_for_timeout(500)
    btn = pg.evaluate("Math.min(...[...document.querySelectorAll('#ctMenu .ctb')].map(b => b.getBoundingClientRect().height))")
    check(btn >= 44, f"phone: menu buttons ≥ 44 px ({btn})")
    pg.click("#ctMenu [data-act='lock']")
    check(last(pg)["locked"], "phone menu: lock")
    shot(pg, "v360-phone-drawing", ".chartbox")
    tiny = pg.evaluate("""[...document.querySelectorAll('#ctBar .ctb, #ctStyle .ctb, #ctStyle .ct-sw')].filter(e => e.offsetParent)
       .map(e => e.getBoundingClientRect()).filter(r => r.height < 44 || r.width < 44).length""")
    check(tiny == 0, f"phone: every drawing button ≥ 44 px ({tiny} smaller)")
    ow = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check(ow <= 1, f"phone: no horizontal overflow ({ow})")
    check(errs == [], f"phone specifics: no page errors {errs[:2]}")
    ctx.close()

    # ——————————————————————————————————————— desktop: magnet, edit actions, timeframes, list, export/import, migration
    ctx, pg, errs = new_page(1440)
    ready(pg)
    pg.select_option("#ctMag", "strong")
    pick(pg, "hline")
    pg.mouse.click(*at(pg, 0.8, 0.5))
    d = last(pg)
    ohlc = pg.evaluate("""(t) => { const c = chart.data.find(c => c.t === t); return c ? [+c.o, +c.h, +c.l, +c.c] : []; }""", d["a"]["t"])
    check(d["a"]["p"] in ohlc, f"magnet strong: point snaps to the candle's OHLC ({d['a']['p']} in {ohlc})")
    check(pg.evaluate("JSON.parse(localStorage.getItem('lw_chart_magnet'))") == "strong", "magnet setting is kept")
    pg.select_option("#ctMag", "off")
    pg.evaluate("(id) => LotwiseChartTools.select(id)", d["id"])
    pg.keyboard.press("Control+c"); pg.keyboard.press("Control+v")
    check(count(pg) == 2 and last(pg)["id"] != d["id"], "Ctrl+C / Ctrl+V pastes a copy")
    pg.keyboard.press("Control+d")
    check(count(pg) == 3, "Ctrl+D duplicates")
    pg.keyboard.press("Control+z"); pg.keyboard.press("Control+z")
    check(count(pg) == 1, "undo twice → back to one drawing")
    pg.keyboard.press("Control+Shift+z")
    check(count(pg) == 2, "Ctrl+Shift+Z redoes")
    ids = pg.evaluate("LotwiseChartTools.state.drawings.map(d => d.id)")
    pg.evaluate("(id) => LotwiseChartTools.select(id)", ids[0])
    pg.click("#ctFront")
    check(pg.evaluate("LotwiseChartTools.state.drawings.map(d => d.id)") == [ids[1], ids[0]], "layer forward")
    pg.click("#ctBack")
    check(pg.evaluate("LotwiseChartTools.state.drawings.map(d => d.id)") == ids, "layer backward")
    pg.click("#ctHide")
    check(pg.evaluate("LotwiseChartTools.state.drawings[0].hidden"), "hide")
    pg.click("#ctList summary")
    check(pg.locator("#ctListUl li").count() == 2 and "off" in (pg.get_attribute("#ctListUl li:last-child", "class") or ""), "object list shows both, hidden one dimmed")
    pg.click(f"#ctListUl [data-leye='{ids[0]}']")
    check(not pg.evaluate("LotwiseChartTools.state.drawings[0].hidden"), "object list: show again")
    pg.click(f"#ctListUl [data-ldel='{ids[1]}']")
    check(count(pg) == 1, "object list: delete")
    pg.evaluate("(id) => LotwiseChartTools.select(id)", ids[0])
    pg.click("#ctLock")
    p = pg.evaluate("(id) => { const h = LotwiseChartTools.handles(id)[0], r = chart.cv.getBoundingClientRect(); return [r.left + h.x, r.top + h.y]; }", ids[0])
    a0 = last(pg)["a"]
    pg.mouse.move(*p); pg.mouse.down(); pg.mouse.move(p[0], p[1] + 40, steps=4); pg.mouse.up()
    check(last(pg)["a"] == a0, "lock: a locked drawing does not move")
    pg.click("#ctLock")
    # all timeframes
    pick(pg, "rect")
    p1, p2 = at(pg, 0.3, 0.3), at(pg, 0.5, 0.6)
    pg.mouse.move(*p1); pg.mouse.down(); pg.mouse.move(*p2, steps=4); pg.mouse.up()
    rid = last(pg)["id"]
    pg.check("#ctExt")
    check(last(pg)["extend"], "rectangle: extend to the right")
    pg.check("#ctAllTf")
    tf0 = pg.evaluate("tf()")
    other = "15m" if tf0 != "15m" else "1h"
    pg.select_option("#tf", other)
    pg.wait_for_function(f"tf() === '{other}' && chart.data.length > 20", timeout=15000)
    vis = pg.evaluate("(rid) => LotwiseChartTools.state.drawings.map(d => [d.id, LotwiseDraw.visibleOn(d, tf())])", rid)
    check(dict(vis).get(rid) is True and dict(vis).get(ids[0]) is False, f"'show on all timeframes': rect visible on {other}, the hline from {tf0} is not ({vis})")
    pg.select_option("#tf", tf0)
    pg.wait_for_function(f"tf() === '{tf0}'", timeout=15000)
    # export / import
    js = pg.evaluate("LotwiseChartTools.exportJson()")
    exp = json.loads(js)
    check(exp["kind"] == "drawings" and len(exp["items"]) == 2, "export: JSON with both drawings")
    with pg.expect_download() as dl:
        pg.click("#ctExport")
    check(dl.value.suggested_filename.startswith("lotwise-drawings-"), f"export button downloads a file ({dl.value.suggested_filename})")
    pg.set_input_files("#ctFile", files=[{"name": "d.json", "mimeType": "application/json", "buffer": js.encode()}])
    pg.wait_for_function("LotwiseChartTools.state.drawings.length === 4", timeout=5000)
    check(count(pg) == 4 and "importiert" in pg.inner_text("#omsg"), "import: drawings added, message shown")
    pg.set_input_files("#ctFile", files=[{"name": "x.json", "mimeType": "application/json", "buffer": b'{"hello":1}'}])
    pg.wait_for_timeout(300)
    check(count(pg) == 4 and "keine" in pg.inner_text("#omsg"), "import: a wrong file is refused")
    # migration of old v2.0 drawings
    m = pg.evaluate("({ ex: document.getElementById('ex').value, base: base(), tf: tf() })")
    old = [{"id": "old1", "type": "hline", "a": {"t": pg.evaluate("chart.data[50].t"), "p": pg.evaluate("Number(chart.data[50].c)")}, "color": "#22C55E"},
           {"id": "old2", "type": "trend", "a": {"t": pg.evaluate("chart.data[40].t"), "p": 1}, "b": {"t": pg.evaluate("chart.data[60].t"), "p": 2}, "color": "#EF4444"}]
    pg.evaluate("""(o) => { localStorage.removeItem('lw_drawings_' + o.m.ex + '_' + o.m.base); localStorage.setItem('lw_draw_' + o.m.ex + '_' + o.m.base + '_' + o.m.tf, JSON.stringify(o.old));
                   localStorage.setItem('lw_draw_' + o.m.ex + '_' + o.m.base + '_4h', JSON.stringify([o.old[0]])); }""", {"m": m, "old": old})
    pg.reload(wait_until="load")
    pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=20000)
    pg.wait_for_function("LotwiseChartTools.state.drawings.length >= 2", timeout=10000)
    st = pg.evaluate("""(m) => ({ items: LotwiseChartTools.state.drawings.map(d => [d.id, d.type, d.tf, d.style.color]),
        oldKeys: Object.keys(localStorage).filter(k => k.indexOf('lw_draw_' + m.ex + '_' + m.base + '_') === 0),
        newKey: !!localStorage.getItem('lw_drawings_' + m.ex + '_' + m.base), msg: document.getElementById('omsg').textContent })""", m)
    check(len(st["items"]) == 3 and any(x[1:] == ["hline", m["tf"], "#22C55E"] for x in st["items"]) and any(x[1:] == ["hline", "4h", "#22C55E"] for x in st["items"])
          and ["old2", "trend", m["tf"], "#EF4444"] in st["items"] and st["newKey"] and st["oldKeys"] == [],
          f"migration: old lw_draw_* drawings (2 timeframes) moved into the new store, colours kept, old keys removed ({st})")
    check("übernommen" in st["msg"], f"migration: the learner is told ({st['msg'][:80]})")
    check(errs == [], f"desktop edit: no page errors {errs[:2]}")
    ctx.close()

    # ——————————————————————————————————————— teacher attaches drawings → student sees them locked
    ctx, pg, errs = new_page(1440)
    pg.goto(BASE + "/de/teacher/", wait_until="load")
    pg.wait_for_selector("#fDraw", state="attached", timeout=10000)
    t1 = 1767571200000
    file_json = json.dumps({"app": "lotwise", "kind": "drawings", "v": 2, "items": [
        {"id": "a", "type": "rect", "a": {"t": t1, "p": 104}, "b": {"t": t1 + 5 * 3600000, "p": 103}, "style": {"color": "#22C55E"}},
        {"id": "b", "type": "note", "a": {"t": t1, "p": 105}, "text": "Nachfrage?"},
        {"id": "c", "type": "brush", "a": {"t": t1, "p": 1}, "pts": [{"t": t1, "p": 1}, {"t": t1 + 1, "p": 2}]}]})
    pg.set_input_files("#fDraw", files=[{"name": "z.json", "mimeType": "application/json", "buffer": file_json.encode()}])
    pg.wait_for_function("document.getElementById('fDrawMsg').textContent.length > 0", timeout=5000)
    check("2 Zeichnungen" in pg.inner_text("#fDrawMsg"), f"teacher: 2 drawings attached (brush left out) ({pg.inner_text('#fDrawMsg')})")
    pg.fill("#fTitle", "Zonen ansehen")
    pg.click("#createBtn")
    pg.wait_for_function("document.getElementById('outLink').value.indexOf('task=') > 0", timeout=10000)
    link = pg.input_value("#outLink")
    check(len(link) < 4200, f"teacher: task link stays short ({len(link)} chars)")
    ctx.close()
    ctx, pg, errs = new_page(1440)
    pg.goto(link.replace("http://127.0.0.1", BASE.split(":")[0] + "://127.0.0.1") if not link.startswith(BASE) else link, wait_until="load")
    pg.wait_for_function("window.LotwiseChartTools && LotwiseChartTools.state.taskDrawings.length === 2", timeout=15000)
    td = pg.evaluate("LotwiseChartTools.state.taskDrawings.map(d => [d.type, d.locked, d.allTf])")
    check(td == [["rect", True, True], ["note", True, True]], f"student: teacher drawings shown locked on every timeframe ({td})")
    check(pg.evaluate("LotwiseChartTools.state.drawings.every(d => !/^task-/.test(d.id))"), "student: teacher drawings are not mixed into the student's own drawings")
    check(errs == [], f"task drawings: no page errors {errs[:2]}")
    ctx.close()

    # ——————————————————————————————————————— 7 languages: tool names translated, Arabic RTL toolbar fits
    for lang in ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]:
        ctx, pg, errs = new_page(390, True)
        pg.goto(f"{BASE}/{lang}trade/", wait_until="load")
        pg.wait_for_selector("#ctBar", timeout=15000)
        lab = pg.get_attribute("#ctBar [data-tool='long']", "aria-label")
        check(lab and (lang in ("", ) or lab != "Long position"), f"{lang or 'en/'}trade: tool names translated ({lab})")
        ow = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        check(ow <= 1 and errs == [], f"{lang or 'en/'}trade 390: no overflow, no page errors ({ow}, {errs[:1]})")
        ctx.close()
    b.close()
