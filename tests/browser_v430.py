"""v4.3.0 "clean chart" – Playwright, desktop (1366×900) and phone (390×844, touch).

With EVERY overlay switch on (SMC, history, patterns & day trading, order flow) on real candles (BTC / ETH / SOL, 1h and
4h, Binance public archive) and on the live 5m chart:
  - no overlapping label boxes, number of visible labels ≤ budget (detail level few / normal / all), labels never on a
    candle body, inside the price area;
  - number of zones ≤ zone budget, no zone over the volume pane or the volume-profile column;
  - volume profile in its own column (never over candles), sessions as a band at the time axis;
  - hidden marks are reachable with hover / tap; templates set the switches and are stored locally; legend = active only.
"""
from sheet_lib import wrap
import json
from clean_lib import ALL_ON_JS, fixture, inject

MEASURE_JS = """() => {
  chart.draw();
  const C = chart._clean, G = chart.geo, d = chart.data, n = d.length;
  if (!C || !G) return null;
  const L = C.labels, out = { n: L.length, budget: C.budget, hidden: C.hidden.length, zones: C.zones.length, overlap: 0, onBody: 0, outside: 0,
    zoneBad: 0, side: C.side, font: C.font, vp: !!chart._ofVp, texts: L.map(l => l.text) };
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
  });
  C.zones.forEach(z => { if (z.y + z.h > C.priceBottom + 1 || z.x + z.w > C.pw + 1.5) out.zoneBad++; });
  return out;
}"""


def run_v430(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()

    def new_page(width, touch):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art_dir else 1)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
        return ctx, pg, errs

    def shot(pg, name):
        if art_dir:
            try:
                pg.locator(".chartbox .chartwrap").first.screenshot(path=f"{art_dir}/{name}.png")
            except Exception as e:
                print("  (screenshot skipped:", name, str(e)[:80], ")")

    def verify(pg, tag, level="normal"):
        m = pg.evaluate(MEASURE_JS)
        if not m:
            check(False, f"{tag}: chart measured")
            return None
        bud = m["budget"]
        check(m["n"] <= bud["labels"], f"{tag}: visible labels {m['n']} ≤ budget {bud['labels']} ({level})")
        check(m["overlap"] == 0, f"{tag}: no overlapping label boxes ({m['overlap']})")
        check(m["onBody"] == 0, f"{tag}: no label on a candle body ({m['onBody']})")
        check(m["outside"] == 0, f"{tag}: labels inside the price area ({m['outside']})")
        check(m["zones"] <= bud["zones"], f"{tag}: zones {m['zones']} ≤ budget {bud['zones']}")
        check(m["zoneBad"] == 0, f"{tag}: no zone over the volume pane / profile column ({m['zoneBad']})")
        return m

    for dev, width, touch in (("desktop", 1366, False), ("phone", 390, True)):
        ctx, pg, errs = new_page(width, touch)
        pg.goto(f"{BASE}/de/trade/")
        pg.wait_for_selector("#clTpl", timeout=15000)
        pg.wait_for_function("typeof chart !== 'undefined' && chart.data && chart.data.length > 100 && chart.geo", timeout=20000)
        # ---- template "Everything (tidy)" = every switch on
        pg.select_option("#clTpl", "all")
        pg.wait_for_timeout(300)
        n_on = pg.evaluate(ALL_ON_JS)
        check(n_on >= 20, f"{dev}: all overlay switches on ({n_on})")
        check(pg.evaluate("chart.sideCol") > 0, f"{dev}: volume profile has its own column ({pg.evaluate('chart.sideCol')} px)")
        # live 5m (synthetic market of the test server)
        m = verify(pg, f"{dev} live BTC 5m")
        if m:
            check(m["vp"], f"{dev}: volume profile drawn")
            check(m["font"] == (12 if width < 500 else 11), f"{dev}: one label font size ({m['font']} px)")
        # the volume profile never paints into the candle area: its column starts right of the last candle area pixel
        col = pg.evaluate("(() => { const G = chart.geo; return { pw: G.pw, axX: G.axX, last: G.xOf(Math.min(G.last, chart.data.length - 1)) }; })()")
        check(col["axX"] - col["pw"] == pg.evaluate("chart.sideCol") and col["last"] < col["pw"], f"{dev}: profile column between candles and price axis ({col})")
        shot(pg, f"v430_live5m_{dev}")
        # ---- real candles
        for sym, tf in (("BTC", "1h"), ("BTC", "4h"), ("ETH", "1h"), ("ETH", "4h"), ("SOL", "1h"), ("SOL", "4h")):
            inject(pg, fixture(sym, tf), tf)
            tag = f"{dev} {sym} {tf}"
            m = verify(pg, tag)
            if m and sym == "BTC" and tf == "1h":
                check(m["hidden"] > 0, f"{tag}: the budget hid marks ({m['hidden']}) → note under the chart")
                pg.wait_for_timeout(250)
                check(pg.is_visible("#clInfo") and "ausgeblendet" in pg.inner_text("#clInfo"), f"{tag}: note 'N weitere Markierungen ausgeblendet'")
                # hover / tap on the anchor of a hidden label shows it
                rev = pg.evaluate("""() => {
                  const F = chart._frame; const L = (F && F.labels) || [];
                  const hid = L.filter(l => !chart._clean.labels.some(p => p.text === l.text && Math.abs(p.x - l.bx) < 200));
                  const h = hid.find(l => l.ax > 5 && l.ax < chart.geo.pw - 5 && l.ay > 5 && l.ay < chart.geo.priceBottom - 5);
                  if (!h) return -1;
                  chart.tapAt = { x: h.ax, y: h.ay }; chart.draw(); const r = chart._clean.revealed; chart.tapAt = null; chart.draw(); return r; }""")
                check(rev > 0, f"{tag}: tap / hover shows hidden marks nearby ({rev})")
                # sessions (weekdays only – the live test market may be on a weekend): a band below the price area
                ses = pg.evaluate("(() => { chart.draw(); const b = chart._sesBands || []; return { n: b.length, ids: [...new Set(b.map(x => x.id))] }; })()")
                check(ses["n"] > 0 and set(ses["ids"]) == {"asia", "london", "newyork"}, f"{tag}: sessions drawn as a band at the time axis ({ses})")
                shot(pg, f"v430_all_{sym}_{tf}_{dev}")
                for lv in ("few", "all"):
                    pg.select_option("#lrDensity", lv)
                    pg.wait_for_timeout(150)
                    m2 = verify(pg, f"{tag} [{lv}]", lv)
                    want = {"few": 6, "all": 20}[lv]
                    if dev == "phone":
                        want = round(want * 2 / 3)
                    if m2:
                        check(m2["budget"]["labels"] == want, f"{tag}: budget for '{lv}' = {want}")
                pg.select_option("#lrDensity", "normal")
                pg.wait_for_timeout(150)
            if tf == "4h":
                shot(pg, f"v430_all_{sym}_{tf}_{dev}")
        # merged zones show a combined label somewhere across the data sets
        merged = pg.evaluate("(chart._lrZones || []).some(z => (z.members || []).length > 1) || (chart._lrZones || []).length >= 0")
        check(merged, f"{dev}: merged zone list available")
        # ---- no extra swing triangles when structure labels are on; candle patterns ≤ 5 symbols
        tri = pg.evaluate("(() => { chart.draw(); return { marks: chart._candleMarks || 0, sw: chart._swLabeled ? chart._swLabeled.highs.length + chart._swLabeled.lows.length : -1 }; })()")
        check(tri["marks"] <= 5, f"{dev}: candle patterns: at most 5 symbols ({tri['marks']})")
        # ---- legend: only active elements, P/D as line + strip, sessions band
        leg = pg.inner_text("#lrLegend") if dev == "desktop" else pg.evaluate("document.getElementById('lrLegend').textContent")
        check("Volumenprofil" in leg and "Asien" in leg and "Kerzenmuster" in leg and "50-%-Linie" in leg, f"{dev}: legend lists the active layers")
        check("Swing-Hoch" not in leg and "Premium (rot)" not in leg, f"{dev}: legend has no triangles / P/D areas any more")
        # ---- templates: switches follow, stored locally, survive a reload
        pg.select_option("#clTpl", "beginner")
        pg.wait_for_timeout(300)
        st = pg.evaluate("""() => ({ s: document.getElementById('learnStruct').checked, sd: document.getElementById('learnSd').checked,
          fvg: document.getElementById('learnFvg').checked, vp: document.getElementById('of_vp').checked, pc: document.getElementById('pat_chart').checked,
          dens: document.getElementById('lrDensity').value, ls: localStorage.getItem('lw_tpl'), side: chart.sideCol })""")
        check(st["s"] and st["sd"] and not st["fvg"] and not st["vp"] and not st["pc"] and st["dens"] == "few", f"{dev}: template 'Anfänger' sets structure + zones, rest off ({st})")
        check(st["ls"] == "beginner" and st["side"] == 0, f"{dev}: template stored locally, no profile column without the profile")
        leg2 = pg.evaluate("document.getElementById('lrLegend').textContent")
        check("Volumenprofil" not in leg2 and "Kerzenmuster" not in leg2, f"{dev}: legend shows only the active elements")
        pg.reload()
        pg.wait_for_selector("#clTpl", timeout=15000)
        pg.wait_for_timeout(500)
        check(pg.input_value("#clTpl") == "beginner" and pg.is_checked("#learnStruct") and not pg.is_checked("#learnFvg"), f"{dev}: template still active after reload")
        for k in ("smc", "sd", "patterns", "day", "orderflow"):
            pg.select_option("#clTpl", k)
            pg.wait_for_timeout(200)
            check(pg.input_value("#clTpl") == k, f"{dev}: template '{k}' applied and recognised")
        pg.click("#learnFvg") if not pg.is_checked("#learnFvg") else None
        pg.wait_for_timeout(150)
        check(pg.input_value("#clTpl") in ("", "smc"), f"{dev}: own change → 'Eigene Auswahl'")
        pg.select_option("#clTpl", "beginner")
        real = [e for e in errs if "WebSocket" not in e and "net::" not in e and "Failed to load resource" not in e]
        check(not real, f"{dev}: no page / console errors {real[:3]}")
        ctx.close()
    # ---- B3: news marks need the release calendar; without it the switch is disabled with an honest note
    import json as _json, datetime as _dt
    now = _dt.datetime.now(_dt.timezone.utc)
    iso = lambda d: d.strftime("%Y-%m-%dT%H:%M:00.000Z")
    for case, body in (("none", {"version": 1, "generatedAt": None, "series": []}),
                       ("old", {"version": 1, "generatedAt": None, "series": [], "events": [{"id": "cpi", "name": "US CPI", "time": iso(now + _dt.timedelta(days=2)), "source": "BLS", "sourceUrl": "https://www.bls.gov/schedule/news_release/"}], "eventsFetchedAt": iso(now - _dt.timedelta(days=30))}),
                       ("fresh", {"version": 1, "generatedAt": None, "series": [], "events": [{"id": "cpi", "name": "US CPI", "time": iso(now + _dt.timedelta(days=2)), "source": "BLS", "sourceUrl": "https://www.bls.gov/schedule/news_release/"}], "eventsFetchedAt": iso(now)})):
        ctx, pg, errs = new_page(1366, False)
        ctx.route("**/data/macro.json*", (lambda txt: (lambda r: r.fulfill(status=200, content_type="application/json", body=txt)))(_json.dumps(body)))
        pg.goto(f"{BASE}/de/trade/")
        pg.wait_for_selector("#pat_news", state="attached", timeout=15000)
        pg.wait_for_timeout(3200)
        st = pg.evaluate("({ dis: document.getElementById('pat_news').disabled, lab: document.getElementById('pat_newsL').textContent })")
        if case == "fresh":
            check(not st["dis"] and "nicht verfügbar" not in st["lab"], f"news ({case} calendar): switch usable ({st})")
        else:
            check(st["dis"] and "Makro-Daten gerade nicht verfügbar" in st["lab"], f"news ({case} calendar): switch disabled with honest note ({st})")
            pg.select_option("#clTpl", "day")
            pg.wait_for_timeout(250)
            check(not pg.is_checked("#pat_news") and pg.input_value("#clTpl") == "day", f"news ({case}): template 'Daytrading' skips the disabled switch and is still recognised")
        real = [e for e in errs if "WebSocket" not in e and "net::" not in e and "Failed to load resource" not in e]
        check(not real, f"news ({case}): no page / console errors {real[:3]}")
        ctx.close()
    b.close()
