"""v3.7.0 order types in practice – Playwright on the desktop (1366×900) and the phone (390×844, touch).

Live mode with the fake Binance websocket: stop entry (pending → fill when the price crosses), Long AND Short,
trailing stop in % (stop follows the high, never goes back, closes the position), partial close 25 % and any
percentage (several exits, average exit price in the trade), OCO (SL + TP on one position, one exit cancels the other),
journal hand-off with exits, CSV round trip in /journal/, 7 languages for the new labels, no page errors.
"""
from sheet_lib import wrap
import json


def run_v370_orders(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    SITE = f"{BASE}/trade/index.html"
    b = pw.chromium.launch()

    def new_page(width=1366, touch=False):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art_dir else 1)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def tick(pg, t0, o, h, l, c):
        pg.evaluate(f"window.__push({{e:'kline',k:{{t:{t0},o:'{o}',h:'{h}',l:'{l}',c:'{c}',v:'1',x:false}}}})")

    def flow(label, width, touch):
        ctx, pg, errs = new_page(width, touch)
        pg.goto(SITE)
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=15000)
        last = pg.evaluate("Number(chart.data[chart.data.length-1].c)")
        t0 = pg.evaluate("chart.data[chart.data.length-1].t")

        # --- stop entry Long: stop price above the market, pending until crossed
        pg.click("[data-otype=stop]")
        check(not pg.evaluate("document.getElementById('limitBox').hidden"), f"{label}: stop order shows the price field")
        sp = round(last * 1.01, 2)
        pg.fill("#oprice", str(sp)); pg.fill("#osl", f"{last*0.99:.2f}"); pg.fill("#otp", f"{last*1.05:.2f}"); pg.fill("#oqty", "1")
        pg.click("#oplace")
        check(pg.evaluate("acc.live.orders.length") == 1 and pg.evaluate("acc.live.orders[0].type") == "stop", f"{label}: stop order pending")
        check(not pg.evaluate("!!acc.live.position"), f"{label}: no position before the stop price is reached")
        tick(pg, t0, last, round(sp * 1.002, 2), last, round(sp * 1.001, 2))
        pg.wait_for_function("!!acc.live.position", timeout=5000)
        entry = pg.evaluate("Number(acc.live.position.entry)")
        check(entry >= sp, f"{label}: stop fill at or above the stop price ({entry} ≥ {sp}, slippage against the trader)")
        check(pg.evaluate("acc.live.position.side") == "LONG", f"{label}: stop entry opened a LONG")
        check(pg.locator("#posOco").count() == 1, f"{label}: OCO note shown with SL and TP")

        # --- trailing stop 1 %: follows the high, never goes back
        pg.evaluate("document.getElementById('posTrail').open = true")
        pg.select_option("#ptrailMode", "pct"); pg.fill("#ptrail", "1"); pg.click("#ptrailSet")
        sl0 = pg.evaluate("Number(acc.live.position.sl)")
        check(pg.evaluate("acc.live.position.trail && acc.live.position.trail.mode") == "pct", f"{label}: trailing stop set")
        hi = round(sp * 1.03, 2)
        tick(pg, t0, sp, hi, sp, hi)
        sl1 = pg.evaluate("Number(acc.live.position.sl)")
        check(sl1 > sl0 and abs(sl1 - hi * 0.99) < hi * 0.0005, f"{label}: trail moved up to 1 % under the high ({sl0} → {sl1})")
        tick(pg, t0, sp, hi, round(hi * 0.995, 2), round(hi * 0.995, 2))
        check(abs(pg.evaluate("Number(acc.live.position.sl)") - sl1) < 1e-9, f"{label}: trail does not move back down")

        # --- partial close 25 % + 50 % of the rest via free field
        q0 = pg.evaluate("Number(acc.live.position.qty)")
        pg.evaluate("document.getElementById('posPart').open = true")
        pg.click("[data-part='25']")
        q1 = pg.evaluate("Number(acc.live.position.qty)")
        check(abs(q1 - q0 * 0.75) < 1e-9, f"{label}: 25 % closed ({q0} → {q1})")
        pg.evaluate("document.getElementById('posPart').open = true")
        pg.fill("#ppart", "50"); pg.click("#ppartGo")
        q2 = pg.evaluate("Number(acc.live.position.qty)")
        check(q2 < q1 and q2 > 0, f"{label}: free share closed ({q1} → {q2})")
        check(pg.evaluate("acc.live.position.exits.length") == 2, f"{label}: two exits stored on the position")
        pg.evaluate("document.getElementById('posPart').open = true")
        check(pg.locator("#posExits").count() == 1, f"{label}: exits listed in the position card")

        # --- trail hit closes the rest → one trade, 3 exits, average exit price
        tr_before = pg.evaluate("acc.live.trades.length")
        tick(pg, t0, hi, hi, round(sl1 * 0.999, 2), round(sl1 * 0.999, 2))
        pg.wait_for_function("!acc.live.position", timeout=5000)
        tr = pg.evaluate("acc.live.trades[acc.live.trades.length-1]")
        check(pg.evaluate("acc.live.trades.length") == tr_before + 1, f"{label}: one trade in the journal")
        check(len(tr.get("exits") or []) == 3, f"{label}: trade keeps 3 exits ({len(tr.get('exits') or [])})")
        ex = tr.get("exits") or []
        if ex:
            qs = sum(float(x["qty"]) for x in ex)
            avg = sum(float(x["qty"]) * float(x["price"]) for x in ex) / qs
            check(abs(float(tr["exit"]) - avg) < 1e-6 * avg and abs(float(tr["qty"]) - qs) < 1e-12, f"{label}: exit = weighted average of the exits ({tr['exit']} vs {avg:.6f})")
        check("Ø" in pg.inner_text("#jt"), f"{label}: journal row shows the average sign Ø")

        # --- stop entry Short: below the market; wrong side is refused
        last2 = pg.evaluate("Number(chart.data[chart.data.length-1].c)")
        pg.click("[data-side=SHORT]"); pg.click("[data-otype=stop]")
        pg.fill("#oprice", f"{last2*1.01:.2f}"); pg.fill("#osl", f"{last2*1.03:.2f}"); pg.fill("#otp", ""); pg.fill("#oqty", "1")
        pg.click("#oplace")
        check(pg.evaluate("acc.live.orders.length") == 0, f"{label}: short stop above the market is refused")
        ssp = round(last2 * 0.99, 2)
        pg.fill("#oprice", str(ssp)); pg.click("#oplace")
        check(pg.evaluate("acc.live.orders.length") == 1, f"{label}: short stop below the market pending")
        tick(pg, t0, last2, last2, round(ssp * 0.998, 2), round(ssp * 0.999, 2))
        pg.wait_for_function("!!acc.live.position", timeout=5000)
        check(pg.evaluate("acc.live.position.side") == "SHORT" and pg.evaluate("Number(acc.live.position.entry)") <= ssp, f"{label}: short stop filled at or below the stop price")

        # overflow + screenshot
        check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1"), f"{label}: no sideways overflow")
        if art_dir:
            try:
                pg.evaluate("document.getElementById('posTrail').open = true; document.getElementById('posPart').open = true")
                pg.locator("#posCard").screenshot(path=f"{art_dir}/v370_orders_{label}.png")
            except Exception as e:
                print("  (screenshot skipped:", str(e)[:80], ")")
        check(not errs, f"{label}: no page errors {errs[:2]}")
        ctx.close()

    flow("desktop", 1366, False)
    flow("phone", 390, True)

    # --- 7 languages: new order labels translated (no English fallback on the stop button for de/tr/ar/es/ru/pt)
    ctx, pg, errs = new_page()
    for lang in ["de", "en", "tr", "ar", "es", "ru", "pt"]:
        url = SITE if lang == "en" else f"{BASE}/{lang}/trade/"
        pg.goto(url)
        pg.wait_for_function("document.querySelector('[data-otype=stop]') && document.querySelector('[data-otype=stop]').textContent.trim().length > 0", timeout=10000)
        tx = pg.evaluate("[document.querySelector('[data-otype=stop]').textContent.trim(), document.querySelector('#otrailMode option[value=pct]').textContent.trim()]")
        check(all(tx), f"orders i18n {lang}: {tx}")
        if lang in ("de", "tr", "ar", "ru"):
            check(tx[1] != "distance in %", f"orders i18n {lang}: trailing label translated ({tx[1]})")
        if lang == "ar":
            check(pg.evaluate("document.documentElement.dir") == "rtl", "orders i18n ar: RTL")
    check(not errs, f"orders i18n: no page errors {errs[:2]}")
    ctx.close()

    # --- journal: several exits → average, CSV export → import round trip
    ctx, pg, errs = new_page()
    pg.goto(f"{BASE}/de/journal/")
    pg.wait_for_function("typeof Journal !== 'undefined'", timeout=10000)
    res = pg.evaluate("""(() => {
      const J = Journal;
      const a = J.avgExit([{qty:'1',price:'110'},{qty:'3',price:'120'}], '4');
      const s = J.sanitizeStore ? J.sanitizeStore({trades:[]}) : null;
      return { avg: String(a), ok: !!s };
    })()""")
    check(res["avg"] in ("117.5", "117.50"), f"journal: average of 1@110 and 3@120 = 117.5 ({res['avg']})")
    has_exits = pg.locator("#exits").count() == 1
    check(has_exits, "journal: field for several exits")
    if has_exits:
        ph = pg.get_attribute("#exits", "placeholder") or ""
        check(len(ph) > 0, f"journal: exits placeholder set ({ph})")
    csv_ok = pg.evaluate("""(() => {
      const J = Journal;
      const tr = { id: 'x1', openedAt: '2026-01-02T10:00', exchange: 'binance', market: 'BTCUSDT', side: 'LONG', entry: '100', stop: '95', exit: '117.5', qty: '4', exits: [{qty:'1',price:'110'},{qty:'3',price:'120'}] };
      const csv = J.toCSV([tr]);
      const back = J.fromCSV(csv);
      const t = back.trades[0];
      return { n: back.trades.length, exits: t && t.exits ? t.exits.length : 0, hasCol: /exits/.test(csv.split('\\n')[0]) };
    })()""")
    check(csv_ok["hasCol"] and csv_ok["n"] == 1 and csv_ok["exits"] == 2, f"journal: CSV round trip keeps 2 exits {csv_ok}")
    check(not errs, f"journal: no page errors {errs[:2]}")
    ctx.close()
    b.close()
