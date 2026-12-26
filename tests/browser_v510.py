"""v5.1.0 phone first + last chart polish.

A (phone, /trade/ ≤ 600 px): straight after loading, the chart with candles is visible without scrolling on iPhone SE,
iPhone 15 and a Pixel; the chart is at least 60 % of the screen height; one compact row (market · timeframe · all pairs);
every chart switch sits behind one "⚙ Anzeige" button (bottom sheet); new visitors get the template "Beginner";
volume profile off by default and at most 15 % wide; the OHLC line is not drawn over the candles.
B (all sizes): with every switch on, no label box (also pattern texts and liquidity labels) overlaps another one, covers
a candle body or leaves the chart; equal highs / lows are one label ("EQH ×3"); zones start at their origin candle.
Screenshots (LW_ART_DIR): phone right after loading, desktop + phone with every switch on.
"""
import os

PHONES = (("iphone-se", 375, 667), ("iphone-15", 393, 852), ("pixel-7", 412, 915))
READY = "typeof chart !== 'undefined' && chart.data && chart.data.length > 100 && chart.geo"


def _ctx(b, w, h, touch, route_apis, FAKE_WS, art, init=""):
    ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=touch, has_touch=touch, service_workers="block",
                        device_scale_factor=2 if art else 1, locale="de-DE")
    route_apis(ctx)
    ctx.add_init_script(FAKE_WS + init)
    return ctx


def shots(pw, BASE, route_apis, FAKE_WS, art, prefix):
    """Screenshots only (before / after): phone right after load, desktop + phone with every switch on."""
    from clean_lib import ALL_ON_JS
    b = pw.chromium.launch()
    for dev, w, h in PHONES:
        ctx = _ctx(b, w, h, True, route_apis, FAKE_WS, art)
        pg = ctx.new_page()
        pg.goto(f"{BASE}/de/trade/", wait_until="load")
        pg.wait_for_function(READY, timeout=20000)
        pg.wait_for_timeout(600)
        pg.screenshot(path=f"{art}/{prefix}-phone-{dev}-load.png")
        if dev == "iphone-15":
            pg.screenshot(path=f"{art}/{prefix}-phone-{dev}-full.png", full_page=True)
        ctx.close()
    for dev, w, h, touch in (("desktop", 1366, 900, False), ("phone", 393, 852, True)):
        ctx = _ctx(b, w, h, touch, route_apis, FAKE_WS, art)
        pg = ctx.new_page()
        pg.goto(f"{BASE}/de/trade/", wait_until="load")
        pg.wait_for_function(READY, timeout=20000)
        pg.evaluate(ALL_ON_JS)
        pg.wait_for_timeout(800)
        pg.locator(".chartbox .chartwrap").first.screenshot(path=f"{art}/{prefix}-{dev}-all-on.png")
        ctx.close()
    b.close()


PHONE_JS = """() => {
  const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height, b: b.bottom, vis: !!(b.width && b.height && getComputedStyle(e).visibility !== 'hidden') }; };
  const G = chart.geo, cv = document.getElementById('chart').getBoundingClientRect();
  const lastX = G ? G.xOf(Math.min(G.last, chart.data.length - 1)) : -1;
  return {
    ih: innerHeight, iw: innerWidth, sy: scrollY, overflow: document.documentElement.scrollWidth - innerWidth,
    cv: { y: cv.top, h: cv.height, w: cv.width, b: cv.bottom }, priceBottom: G ? G.priceBottom : 0, lastX: lastX,
    sym: r('#sym'), tf: r('#tf'), all: r('#allPairsBtn'), cc: r('#ccOpen'), ctrls: r('#chartCtrls'), legend: r('#legend'),
    order: r('#orderCard'), lead: r('main.wrap > .lead'), notice: r('main.wrap > .notice'), coin: r('#coinHead'),
    tpl: (document.getElementById('clTpl') || {}).value, side: chart.sideCol || 0,
    ctrlPos: getComputedStyle(document.getElementById('chartCtrls')).position,
    inSheet: ['#clTpl', '#learnStruct', '#learnMoreOv', '#ofMenu', '#patMenu', '#lrDensity', '#lrLegend', '#ctBar'].filter(s => { const e = document.querySelector(s); return e && document.getElementById('chartCtrls').contains(e); }).length
  };
}"""


def run(pw, BASE, check, route_apis, FAKE_WS):
    art = os.environ.get("LW_ART_DIR")
    b = pw.chromium.launch()
    for dev, w, h in PHONES:
        ctx = _ctx(b, w, h, True, route_apis, FAKE_WS, art)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:140]))
        pg.goto(f"{BASE}/de/trade/", wait_until="load")
        pg.wait_for_function(READY, timeout=20000)
        pg.wait_for_timeout(400)
        m = pg.evaluate(PHONE_JS)
        tag = f"v510 phone {dev}"
        # candles visible right after loading, without scrolling (the price area starts inside the first screen)
        check(m["sy"] == 0 and m["cv"]["y"] < m["ih"] * 0.45 and m["cv"]["y"] + m["priceBottom"] * 0.5 < m["ih"] and 0 < m["lastX"] < m["cv"]["w"],
              f"{tag}: candles visible without scrolling (chart top {round(m['cv']['y'])} of {m['ih']} px)")
        check(m["cv"]["h"] >= 0.6 * m["ih"], f"{tag}: chart height ≥ 60 % of the screen ({round(m['cv']['h'])} / {m['ih']})")
        row = [m["sym"], m["tf"], m["all"]]
        check(all(x and x["vis"] for x in row) and max(x["y"] for x in row) - min(x["y"] for x in row) < 4 and all(x["b"] <= m["cv"]["y"] for x in row),
              f"{tag}: market · timeframe · all pairs in ONE row above the chart ({[round(x['y']) for x in row if x]})")
        check(m["cc"] and m["cc"]["vis"] and m["cc"]["b"] <= m["cv"]["y"] and not m["ctrls"]["vis"], f"{tag}: one '⚙ Anzeige' button above the chart, switches not in the page flow")
        check(m["inSheet"] == 8, f"{tag}: template, learning aid, overlays, order flow, patterns, display, legend, tools all in the sheet ({m['inSheet']}/8)")
        check(m["legend"]["b"] <= m["cv"]["y"] + 0.5, f"{tag}: OHLC line in its own row above the chart (legend bottom {round(m['legend']['b'])}, chart top {round(m['cv']['y'])})")
        check(m["order"]["y"] > m["cv"]["b"] and m["lead"]["y"] > m["order"]["y"] and m["notice"]["y"] > m["cv"]["b"],
              f"{tag}: order: chart → order panel → intro / notice below")
        check(m["tpl"] == "beginner", f"{tag}: new visitor starts with the template 'Anfänger' ({m['tpl']})")
        check(m["side"] == 0, f"{tag}: volume profile off by default ({m['side']} px)")
        check(m["overflow"] <= 0, f"{tag}: no horizontal overflow ({m['overflow']})")
        # the sheet
        pg.click("#ccOpen")
        pg.wait_for_timeout(150)
        s = pg.evaluate(PHONE_JS)
        check(s["ctrls"]["vis"] and s["ctrlPos"] == "fixed" and s["ctrls"]["b"] <= s["ih"] + 1 and pg.get_attribute("#ccOpen", "aria-expanded") == "true"
              and pg.evaluate("document.activeElement && document.activeElement.id") == "ccClose",
              f"{tag}: '⚙ Anzeige' opens a bottom sheet (focus on 'Fertig')")
        if art and dev == "iphone-15":
            pg.screenshot(path=f"{art}/v510-phone-sheet.png")
        # volume profile at most 15 % wide
        pg.evaluate("() => { const e = document.getElementById('of_vp'); if (e && !e.checked) { e.checked = true; e.dispatchEvent(new Event('change', { bubbles: true })); } }")
        pg.wait_for_timeout(150)
        sd = pg.evaluate("chart.sideCol || 0")
        check(0 < sd <= 0.15 * m["cv"]["w"] + 0.5, f"{tag}: volume profile column ≤ 15 % of the chart ({sd} of {round(m['cv']['w'])} px)")
        pg.keyboard.press("Escape")
        pg.wait_for_timeout(100)
        check(not pg.evaluate(PHONE_JS)["ctrls"]["vis"] and pg.evaluate("document.activeElement && document.activeElement.id") == "ccOpen",
              f"{tag}: Escape closes the sheet, focus back on the button")
        # a drawing tool picked in the sheet closes it (the chart is where it is used)
        pg.click("#ccOpen"); pg.wait_for_timeout(100)
        pg.locator("#ctBar button[data-tool]").first.click()
        pg.wait_for_timeout(100)
        check(not pg.evaluate(PHONE_JS)["ctrls"]["vis"], f"{tag}: picking a drawing tool closes the sheet")
        check(not errs, f"{tag}: no page errors ({errs[:2]})")
        ctx.close()
    # desktop: unchanged layout – the switches stay above the chart, no sheet button
    ctx = _ctx(b, 1366, 900, False, route_apis, FAKE_WS, art)
    pg = ctx.new_page()
    pg.goto(f"{BASE}/de/trade/", wait_until="load")
    pg.wait_for_function(READY, timeout=20000)
    m = pg.evaluate(PHONE_JS)
    check(m["ctrls"]["vis"] and m["ctrls"]["b"] <= m["cv"]["y"] + 1 and m["ctrlPos"] == "static" and not (m["cc"] and m["cc"]["vis"])
          and pg.get_attribute("#chartCtrls", "role") is None, "v510 desktop: switches above the chart as before, no sheet button")
    check(m["legend"]["y"] >= m["cv"]["y"] - 1, "v510 desktop: OHLC legend in the chart corner as before")
    ctx.close()
    b.close()


CHART_JS = """() => {
  chart.draw();
  const C = chart._clean, G = chart.geo, d = chart.data, n = d.length;
  if (!C || !G) return null;
  const L = C.labels, out = { n: L.length, overlap: 0, onBody: 0, patOnCandle: 0, outside: 0, cats: {}, zones: 0, zoneLeft: 0, liq: [], pat: [] };
  L.forEach(l => { out.cats[l.cat || '?'] = (out.cats[l.cat || '?'] || 0) + 1; if (l.cat === 'liq') out.liq.push(l.text); if (l.cat === 'pattern') out.pat.push(l.text); });
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const a = L[i], b = L[j];
    if (a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y) out.overlap++;
  }
  const bw = Math.max(1, chart.bw * 0.7);
  L.forEach(l => {
    if (l.x < 0 || l.y < 0 || l.x + l.w > C.pw + 0.5 || l.y + l.h > C.priceBottom + 0.5) out.outside++;
    for (let i = G.first; i <= Math.min(G.last, n - 1); i++) {
      const x = G.xOf(i); if (x + bw / 2 < l.x || x - bw / 2 > l.x + l.w) continue;
      const c = d[i], top = G.y(Math.max(c.o, c.c)), bot = G.y(Math.min(c.o, c.c));
      if (Math.max(1, bot - top) >= 2 && l.y < bot - 0.5 && l.y + l.h > top + 0.5) { out.onBody++; break; }
    }
    if (l.cat === 'pattern') for (let i = G.first; i <= Math.min(G.last, n - 1); i++) {
      const x = G.xOf(i); if (x + bw / 2 < l.x || x - bw / 2 > l.x + l.w) continue;
      const c = d[i]; if (l.y < G.y(c.l) - 0.5 && l.y + l.h > G.y(c.h) + 0.5) { out.patOnCandle++; break; }
    }
  });
  (chart._lrZones || []).forEach(z => { out.zones++; if (G.xOf(z.start) < -chart.bw && !(z.off && z.active)) out.zoneLeft++; });
  return out;
}"""


def run_chart(pw, BASE, check, route_apis, FAKE_WS):
    """B: every switch on, real candles: no overlap (incl. pattern texts + liquidity labels), no label on a candle body,
    pattern texts never on a candle, labels inside the chart, zones from their origin candle."""
    from clean_lib import ALL_ON_JS, fixture, inject
    art = os.environ.get("LW_ART_DIR")
    b = pw.chromium.launch()
    for dev, w, h, touch in (("desktop", 1366, 900, False), ("phone", 393, 852, True)):
        ctx = _ctx(b, w, h, touch, route_apis, FAKE_WS, art)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)[:140]))
        pg.goto(f"{BASE}/de/trade/", wait_until="load")
        pg.wait_for_function(READY, timeout=20000)
        pg.evaluate(ALL_ON_JS)
        pg.wait_for_timeout(300)
        seen = {"pattern": 0, "liq": 0}
        for sym, tf in (("BTC", "1h"), ("BTC", "4h"), ("ETH", "1h"), ("ETH", "4h"), ("SOL", "1h"), ("SOL", "4h")):
            inject(pg, fixture(sym, tf), tf)
            m = pg.evaluate(CHART_JS)
            tag = f"v510 chart {dev} {sym} {tf}"
            if not m:
                check(False, f"{tag}: measured"); continue
            seen["pattern"] += m["cats"].get("pattern", 0); seen["liq"] += m["cats"].get("liq", 0)
            check(m["overlap"] == 0 and m["outside"] == 0, f"{tag}: {m['n']} labels ({m['cats']}) – overlap {m['overlap']}, outside {m['outside']}")
            check(m["onBody"] == 0, f"{tag}: no label rectangle on a candle body ({m['onBody']})")
            check(m["patOnCandle"] == 0, f"{tag}: pattern texts never on a candle ({m['pat']})")
            check(m["zoneLeft"] == 0, f"{tag}: {m['zones']} zones, each starts at its origin candle or is an active zone marked '◂' (origin further left) ({m['zoneLeft']} unmarked at the left edge)")
            if dev == "phone":
                check(all("·" not in p for p in m["pat"]), f"{tag}: phone shows the short pattern form ({m['pat']})")
            # v5.1.1: "◂" zones (origin scrolled out to the left) only at display level "All"; hidden at "Few" / "Normal"
            lv = pg.evaluate("""() => { const r = {}, keep = chart.lrDensity, off = chart.offset;
              chart.offset = Math.max(chart.offset, 60);
              for (const l of ['few', 'normal', 'all']) { chart.lrDensity = l; chart._lrKey = null; chart.draw();
                const Z = chart._lrZones || [], L = (chart._clean && chart._clean.labels) || [];
                r[l] = { off: Z.filter(z => z.off).length, txt: L.filter(x => /^◂/.test(x.text || '')).length }; }
              chart.lrDensity = keep; chart.offset = off; chart._lrKey = null; chart.draw(); return r; }""")
            check(lv["few"]["off"] == 0 and lv["normal"]["off"] == 0 and lv["few"]["txt"] == 0 and lv["normal"]["txt"] == 0,
                  f"{tag}: no '◂' zones at 'Few' / 'Normal' ({lv})")
            if lv["all"]["off"]:
                ma = pg.evaluate("""() => { const keep = chart.lrDensity, off = chart.offset; chart.offset = Math.max(chart.offset, 60);
                  chart.lrDensity = 'all'; chart._lrKey = null; const r = (""" + CHART_JS + """)();
                  chart.lrDensity = keep; chart.offset = off; chart._lrKey = null; chart.draw(); return r; }""")
                check(ma["onBody"] == 0 and ma["overlap"] == 0 and ma["outside"] == 0, f"{tag}: 'All' with '◂' zones – no label on a candle body / overlap / outside ({ma['onBody']}, {ma['overlap']}, {ma['outside']})")
            if art and sym == "BTC" and tf == "1h":
                pg.locator(".chartbox .chartwrap").first.screenshot(path=f"{art}/v510-chart-{dev}-btc-1h.png")
        check(seen["pattern"] > 0 and seen["liq"] > 0, f"v510 chart {dev}: pattern texts and liquidity labels were part of the test ({seen})")
        check(not errs, f"v510 chart {dev}: no page errors ({errs[:2]})")
        ctx.close()
    b.close()


def run_console(pw, BASE, check, route_apis, FAKE_WS):
    """C: /trade/ with every switch on (de/tr/ar × desktop/phone): 0 console errors AND 0 warnings; order book / delta
    show a small "collecting data (m:ss)" line while the stream has no data; OKX book falls back to the public REST
    snapshot when the WebSocket stays silent."""
    import re
    from clean_lib import ALL_ON_JS
    b = pw.chromium.launch()
    of_on = "try{localStorage.setItem('lw_of', JSON.stringify({cvd:true,book:true}));}catch(e){}"
    # the suite blocks service workers on purpose – Playwright's own notice about that is not a page warning
    own = lambda m: "blocked by Playwright" in m.text
    def quiet(ctx):  # hosts the suite does not mock (live pair-list refresh, options) → empty answer, no network error
        for h in ("https://api.bybit.com/**", "https://www.deribit.com/**", "https://data-api.binance.vision/**", "https://api.kraken.com/**", "https://coin-images.coingecko.com/**"):
            ctx.route(h, lambda r, q: r.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin": "*"}, body="{}"))
    for lang in ("de", "tr", "ar"):
        for dev, w, h, touch in (("desktop", 1366, 900, False), ("phone", 390, 844, True)):
            ctx = _ctx(b, w, h, touch, route_apis, FAKE_WS, None, of_on)
            quiet(ctx)
            pg = ctx.new_page()
            msgs = []
            pg.on("console", lambda m: msgs.append((m.type, m.text[:160])) if m.type in ("error", "warning") and not own(m) else None)
            pg.on("pageerror", lambda e: msgs.append(("pageerror", str(e)[:160])))
            pg.goto(f"{BASE}/{lang}/trade/", wait_until="load")
            pg.wait_for_function(READY, timeout=20000)
            pg.evaluate(ALL_ON_JS)
            if touch:
                pg.click("#ccOpen"); pg.wait_for_timeout(300); pg.keyboard.press("Escape")
            pg.wait_for_timeout(2600)
            tag = f"v510 console {lang} {dev}"
            check(msgs == [], f"{tag}: 0 console errors and 0 warnings with every switch on {msgs[:3]}")
            if lang == "de":
                txt = pg.inner_text("#ofPaneMsg_book") if pg.is_visible("#ofPaneMsg_book") else ""
                check(re.search(r"Daten werden gesammelt \(\d+:\d\d\)", txt) is not None and "nicht verfügbar" not in txt,
                      f"{tag}: order book shows 'Daten werden gesammelt (m:ss)' while collecting ({txt!r})")
            ctx.close()
    # OKX: WebSocket open but silent → after a few seconds the public REST snapshot fills the order book
    ctx = _ctx(b, 1366, 900, False, route_apis, FAKE_WS, None, of_on)
    quiet(ctx)
    pg = ctx.new_page()
    msgs = []
    pg.on("console", lambda m: msgs.append((m.type, m.text[:160])) if m.type in ("error", "warning") and not own(m) else None)
    pg.goto(f"{BASE}/de/trade/", wait_until="load")
    pg.wait_for_function(READY, timeout=20000)
    pg.select_option("#ex", "okx")
    pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live · OKX') === 0", timeout=15000)
    ok = True
    try:
        pg.wait_for_function("document.getElementById('ofSrc_book').textContent.indexOf('OKX market/books') >= 0", timeout=20000)
    except Exception:
        ok = False
    src = pg.evaluate("[document.getElementById('ofSrc_book').textContent, document.getElementById('ofPaneMsg_book').textContent, document.getElementById('ofPane_book').hidden].join(' | ')")
    check(ok and pg.is_hidden("#ofPaneMsg_book"), f"v510 okx: order book filled from the public REST snapshot when the stream is silent ({src!r})")
    check(msgs == [], f"v510 okx: 0 console errors / warnings {msgs[:3]}")
    ctx.close()
    b.close()
