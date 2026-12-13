"""v2.2.0 own currency – Playwright checks with mocked rate sources.

Imported by tests/browser_test.py (route mocks + run_v220_currency).
Rates: 1 USDT = 34.12 TRY (Binance USDTTRY), 1 USDT = 0.8 EUR (Binance EURUSDT 1.25).
"""
import json
import os
import re
import time
import urllib.parse as up

FX = {"fail": False}
HDR = {"Access-Control-Allow-Origin": "*"}
FX_BIN = {"USDTTRY": "34.12000000", "USDTBRL": "5.80000000", "EURUSDT": "1.25000000", "GBPUSDT": "1.25000000",
          "USDTPLN": "4.00000000", "USDTRUB": "90.00000000", "USDTAED": "3.67000000"}
FX_OKX = {"USDT-TRY": "34.12", "USDT-BRL": "5.8", "USDT-EUR": "0.8", "USDT-AED": "3.67", "USDT-USD": "1"}
FX_ECB = {"EUR": 0.8, "TRY": 34.0, "GBP": 0.79, "CHF": 0.86, "BRL": 5.7, "PLN": 4.1, "INR": 92.5}


def fx_binance(route, req):
    if FX["fail"]:
        return route.abort()
    q = dict(up.parse_qsl(up.urlparse(req.url).query))
    syms = json.loads(q.get("symbols", "[]"))
    rows = [{"symbol": s, "price": FX_BIN[s]} for s in syms if s in FX_BIN]
    return route.fulfill(status=200, content_type="application/json", headers=HDR, body=json.dumps(rows))


def fx_okx(route, inst):
    """Called from the OKX mock for USDT-<fiat> spot tickers."""
    if FX["fail"]:
        return route.abort()
    if inst not in FX_OKX:
        return route.fulfill(status=200, content_type="application/json", headers=HDR,
                             body=json.dumps({"code": "51001", "data": [], "msg": "Instrument ID doesn't exist."}))
    return route.fulfill(status=200, content_type="application/json", headers=HDR,
                         body=json.dumps({"code": "0", "data": [{"instType": "SPOT", "instId": inst, "last": FX_OKX[inst]}]}))


def fx_frankfurter(route, req):
    if FX["fail"]:
        return route.abort()
    q = dict(up.parse_qsl(up.urlparse(req.url).query))
    to = [c for c in q.get("to", "").split(",") if c in FX_ECB]
    return route.fulfill(status=200, content_type="application/json", headers=HDR,
                         body=json.dumps({"amount": 1.0, "base": "USD", "date": "2026-12-10", "rates": {c: FX_ECB[c] for c in to}}))


def route_fx(ctx):
    ctx.route("https://data-api.binance.vision/**", fx_binance)
    ctx.route("https://api.frankfurter.dev/**", fx_frankfurter)
    ctx.route("https://api.frankfurter.app/**", fx_frankfurter)


def _num(s):
    return float(str(s).strip().replace("\u00a0", "").replace(".", "").replace(",", ".")) if "," in str(s) else float(str(s).replace(",", ""))


def run_v220_currency(pw, BASE, check, route_apis, FAKE_WS, shot_dir=None, art_dir=None):
    """Calculator TRY/EUR input, Practice + Journal second values, markets gold per gram,
    rate source failure, stale/old rates, ar RTL prompt, 390 px, no console errors."""
    b = pw.chromium.launch()

    def new_page(cur=None, extra_js="", lang_prefix=""):
        ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
        route_apis(ctx)
        # v3.4.0: the markets page also loads Kraken reference prices – mocked, so the test never depends on the network
        from browser_v310 import kraken as _kraken
        ctx.route("https://api.kraken.com/**", _kraken)
        init = FAKE_WS + "try{localStorage.setItem('tc_lang_chosen','1');localStorage.setItem('lw_install_dismiss_until', String(Date.now() + 864e5));localStorage.setItem('lw_migrate_hint_seen','1');}catch(e){}"
        if cur:
            init += "try{if(!sessionStorage.getItem('__lwInit')){localStorage.setItem('lw_currency','%s');sessionStorage.setItem('__lwInit','1');}}catch(e){}" % cur
        ctx.add_init_script(init + extra_js)
        pg = ctx.new_page()
        errs = []
        pg.on("pageerror", lambda e: errs.append("pageerror: " + str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        return ctx, pg, errs

    def real_errors(errs, allow_network=False):
        out = []
        for e in errs:
            if "wss://" in e or "WebSocket" in e:
                continue
            if allow_network and "Failed to load resource" in e:
                continue
            out.append(e)
        return out

    def overflow(pg):
        return pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")

    def save_png(name, data):
        for d in (shot_dir, art_dir):
            if not d:
                continue
            for i in range(6):
                try:
                    with open(f"{d}/{name}.png", "wb") as fh:
                        fh.write(data)
                    break
                except OSError:
                    time.sleep(0.5 * (i + 1))
            else:
                print(f"WARN screenshot {name} not written to {d}")

    def shot(pg, name, locator=None, **kw):
        data = locator.screenshot() if locator is not None else pg.screenshot(**kw)
        save_png(name, data)

    def calc_qty(pg):
        pg.wait_for_function("() => { const b = document.querySelector('#out .big'); return !!b && /\\d/.test(b.textContent); }", timeout=10000)
        return pg.evaluate("document.querySelector('#out .big').firstChild.textContent.trim()")

    def setup_calc(pg, url):
        """url = language root (BASE + "/de/"); the calculator lives at <root>calculator/ since v3.0.0."""
        pg.goto(url + "calculator/", wait_until="domcontentloaded")
        pg.wait_for_selector("#i_entry", timeout=10000)
        pg.wait_for_function("() => { const e = document.getElementById('i_entry'); return e && e.value; }", timeout=10000)
        pg.fill("#i_entry", "100")
        pg.fill("#i_stop", "98")
        pg.fill("#i_tp", "104")

    FX["fail"] = False

    # —— calculator in TRY: same position size as the equivalent USDT amount ——
    ctx, pg, errs = new_page("TRY")
    setup_calc(pg, BASE + "/")
    pg.wait_for_selector("#curUnit [data-in-cur=TRY]", timeout=10000)
    pg.fill("#i_equity", "1000")
    pg.fill("#i_risk", "1")
    q_usdt = calc_qty(pg)
    check("₺" in pg.inner_text("#fxBox"), "calc: result box shows TRY (₺)")
    rate_txt = pg.inner_text("#fxBox .lw-fx-rate")
    check("1 USDT ≈ 34.12 TRY" in rate_txt and "Binance" in rate_txt, f"calc: rate · source · time line ({rate_txt})")
    check(pg.locator(".lw-fx-notice").count() >= 1, "calc: one-time approximation notice shown")
    pg.click("#curUnit [data-in-cur=TRY]")
    check(pg.input_value("#i_equity") == "34120", f"calc: 1000 USDT converts to 34120 TRY ({pg.input_value('#i_equity')})")
    check("TRY" in pg.inner_text("label[for=i_equity]"), "calc: equity label shows TRY")
    q_try = calc_qty(pg)
    check(q_try == q_usdt, f"calc: TRY input same position size ({q_try} vs {q_usdt})")
    pg.fill("#i_equity", "")
    pg.type("#i_equity", "34120")
    check(calc_qty(pg) == q_usdt, "calc: typed 34120 TRY → same size as 1000 USDT")
    check("1,000.00 USDT" in pg.inner_text("#fx_equity"), f"calc: input shows USDT equivalent ({pg.inner_text('#fx_equity')})")
    # risk as amount in TRY: 341.2 TRY == 10 USDT
    pg.click("[data-risk-unit=USDT]")
    check(pg.inner_text("[data-risk-unit=USDT]").strip() == "TRY", "calc: risk amount button says TRY")
    pg.fill("#i_risk", "341.2")
    check(calc_qty(pg) == q_usdt, "calc: 341.2 TRY risk = 10 USDT risk → same size")
    loss_txt = pg.inner_text("#fxBox [data-fx-row]")
    loss = float(re.sub(r"[^0-9.]", "", loss_txt))
    check(330 < loss <= 341.2 and "₺" in loss_txt, f"calc: loss at stop ≈ risk in TRY ({loss_txt})")
    shot(pg, "v220-calculator-try-390", pg.locator("#panel"))
    check(overflow(pg) <= 1, "calc TRY: 390px no overflow")
    pg.click("[data-risk-unit=\"%\"]")
    pg.click("#curUnit [data-in-cur=USDT]")
    check(pg.input_value("#i_equity") == "1000", "calc: back to USDT restores 1000")
    pg.click(".lw-fx-notice [data-lw-fx-ok]")
    check(pg.locator(".lw-fx-notice").count() == 0, "calc: notice dismissed")
    check(pg.evaluate("localStorage.getItem('lw_fx_notice_seen')") == "1", "calc: notice remembered")
    check(real_errors(errs) == [], f"calc TRY: no console errors {real_errors(errs)[:2]}")
    ctx.close()

    # —— calculator in EUR (German page) ——
    ctx, pg, errs = new_page("EUR")
    setup_calc(pg, BASE + "/de/")
    pg.wait_for_selector("#curUnit [data-in-cur=EUR]", timeout=10000)
    pg.fill("#i_equity", "1000")
    q_usdt = calc_qty(pg)
    pg.click("#curUnit [data-in-cur=EUR]")
    check(pg.input_value("#i_equity") == "800", f"calc de: 1000 USDT → 800 EUR ({pg.input_value('#i_equity')})")
    check(calc_qty(pg) == q_usdt, "calc de: EUR input same position size")
    box = pg.inner_text("#fxBox")
    check("€" in box and "Verlust beim Stop" in box, "calc de: EUR result box in German")
    check("1 USDT ≈ 0,8000 EUR · Binance" in box, f"calc de: rate line ({box.splitlines()[-1] if box else ''})")
    shot(pg, "v220-calculator-eur-390", pg.locator("#panel"))
    check(overflow(pg) <= 1, "calc EUR: 390px no overflow")
    check(real_errors(errs) == [], f"calc EUR: no console errors {real_errors(errs)[:2]}")
    ctx.close()

    # —— currency picker: header (next to language) + "My data" panel; backup includes it ——
    ctx, pg, errs = new_page("TRY")
    pg.goto(BASE + "/de/datenschutz/", wait_until="domcontentloaded")
    pg.wait_for_selector("#curSelect", state="attached", timeout=10000)
    check(pg.get_attribute("#curSelect", "aria-label") == "Meine Währung", "picker: header select next to language")
    check(pg.locator("#myData, #fxMyData").count() == 0, "privacy: temporary 'Meine Daten' section removed")
    check("Binance" in pg.inner_text("main") and "api.frankfurter.dev" in pg.inner_text("main"), "privacy: rate sources named")
    pg.click("#lwgDataBtn")
    pg.wait_for_selector("#lwgMyData #curSelectMyData", timeout=10000)
    pg.wait_for_function("() => { const o = document.querySelector('#curSelectMyData option[value=SAR]'); return o && o.disabled; }", timeout=10000)
    opts = pg.evaluate("Array.from(document.querySelectorAll('#curSelectMyData option')).map(o => ({v: o.value, d: o.disabled, t: o.textContent}))")
    by = {o["v"]: o for o in opts}
    check(by["USDT"]["t"] == "Nur USDT anzeigen", "picker: 'Nur USDT anzeigen' option")
    check(by["SAR"]["d"] and "Kurs nicht verfügbar" in by["SAR"]["t"], "picker: SAR greyed out 'Kurs nicht verfügbar'")
    check(by["EGP"]["d"], "picker: EGP greyed out")
    check(all(not by[c]["d"] for c in ["USD", "EUR", "TRY", "GBP", "CHF", "BRL", "AED", "RUB", "PLN", "INR"]), "picker: currencies with a source enabled")
    pg.select_option("#curSelectMyData", "BRL")
    check(pg.evaluate("localStorage.getItem('lw_currency')") == "BRL", "picker (My data): choice stored in localStorage")
    check(pg.input_value("#curSelect") == "BRL", "picker: header picker follows")
    pg.wait_for_selector("#lwgMyData [data-lw-fx-rate]", timeout=10000)
    check("BRL" in pg.inner_text("#lwgMyData [data-lw-fx-rate]"), "picker (My data): rate line")
    with pg.expect_download() as dl:
        pg.click("#lwgExport")
    bk = json.loads(open(dl.value.path(), encoding="utf-8").read())
    _gsrc = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "lotwise-guide.js"), encoding="utf-8").read()
    _ver = re.search(r'var VERSION = "([^"]+)"', _gsrc).group(1)
    check(bk.get("lotwise") == "lotwise-backup" and bk.get("app") == _ver, f"backup: header app {_ver} ({bk.get('app')})")
    check(bk.get("keys", {}).get("lw_currency") == "BRL", "backup: export contains lw_currency")
    pg.evaluate("(() => { const s = document.getElementById('curSelectMyData'); s.size = 13; s.style.height = 'auto'; })()")
    shot(pg, "v220-currency-picker-mydata-390", pg.locator("#lwgMyData"))
    check(overflow(pg) <= 1, "My data: 390px no overflow")
    pg.keyboard.press("Escape")
    pg.evaluate("window.scrollTo(0,0)")
    shot(pg, "v220-currency-header-390", pg.locator("header"))
    check(overflow(pg) <= 1, "privacy: 390px no overflow")
    check(real_errors(errs) == [], f"privacy: no console errors {real_errors(errs)[:2]}")
    ctx.close()

    # —— Pro calculator tab: money totals also in TRY ——
    ctx, pg, errs = new_page("TRY")
    setup_calc(pg, BASE + "/")
    pg.click("#tab_pro")
    pg.wait_for_selector("#pcTpOut .lw-fx", timeout=10000)
    tp = pg.inner_text("#pcTpOut")
    check(tp.count("₺") >= 2, "pro calc: loss at stop + total net also in TRY")
    check("1 USDT ≈ 34.12 TRY" in tp, "pro calc: rate line")
    check(pg.inner_text("#pcScOut").count("₺") >= 2, "pro calc: notional + total risk also in TRY")
    check("₺" in pg.inner_text("#pcPfOut"), "pro calc: portfolio risk also in TRY")
    check(re.search(r"1 : \d", tp) is not None, "pro calc: R:R unchanged")
    check(overflow(pg) <= 1, "pro calc: 390px no overflow")
    check(real_errors(errs) == [], f"pro calc: no console errors {real_errors(errs)[:2]}")
    ctx.close()

    # —— markets: price in own currency + gold per gram ——
    ctx, pg, errs = new_page("TRY")
    pg.goto(BASE + "/de/markets/", wait_until="domcontentloaded")
    pg.wait_for_selector("[data-market=XAU] [data-fx-gram]", timeout=20000)
    gram = pg.inner_text("[data-market=XAU] [data-fx-gram]")
    check("Gramm Gold (rechnerisch aus XAU/USDT, nicht Juwelier-/Bankpreis)" in gram, "markets: gram label")
    check("₺" in gram, f"markets: gram price in TRY ({gram.splitlines()[0]})")
    xau = pg.evaluate("Number(document.querySelector('[data-market=XAU] .big').textContent.replace(/\\./g,'').replace(',','.'))")
    gtxt = pg.evaluate("document.querySelector('[data-market=XAU] .fx-gram-val').textContent")
    gnum = float(gtxt.split("≈")[1].replace("₺", "").replace("\u00a0", "").strip().replace(".", "").replace(",", "."))
    check(abs(gnum - xau * 34.12 / 31.1034768) < 0.02, f"markets: gram = ounce × 34.12 / 31.1034768 ({gnum} vs {xau})")
    check(pg.locator("[data-market=BTC] [data-fx-price]").count() == 1, "markets: BTC price also in TRY")
    pg.click("#fxMarketsToggle")
    check(pg.locator("[data-fx-price]").count() == 0, "markets: toggle hides own-currency prices")
    check(pg.locator("[data-fx-gram]").count() == 1, "markets: gram stays visible")
    pg.click("#fxMarketsToggle")
    pg.locator("[data-market=XAU]").scroll_into_view_if_needed()
    shot(pg, "v220-gold-per-gram-390", pg.locator("[data-market=XAU]"))
    check(overflow(pg) <= 1, "markets: 390px no overflow")
    check(real_errors(errs) == [], f"markets: no console errors {real_errors(errs)[:2]}")
    ctx.close()

    # —— practice: equity, free balance, result, uPnL in TRY ——
    ctx, pg, errs = new_page("TRY")
    pg.goto(BASE + "/trade/", wait_until="domcontentloaded")
    pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=15000)
    pg.wait_for_selector("#accRows .lw-fx", timeout=10000)
    acc = pg.inner_text("#accRows")
    check(acc.count("₺") >= 2, "practice: equity + free balance also in TRY")
    check("1 USDT ≈ 34.12 TRY" in acc, "practice: rate line under account")
    last = pg.evaluate("chart.data[chart.data.length-1].c")
    pg.fill("#osl", f"{last*0.97:.2f}"); pg.fill("#otp", f"{last*1.06:.2f}"); pg.click("#osize"); pg.click("#oplace")
    pg.wait_for_selector("#posUpnlFx .lw-fx", timeout=10000)
    check("₺" in pg.inner_text("#posUpnlFx"), "practice: unrealized PnL also in TRY")
    pg.wait_for_timeout(300)
    box = pg.evaluate("""() => { const card = e => e.closest('section, .card, .panel') || e;
      const a = card(document.getElementById('posUpnlFx')).getBoundingClientRect(), c = card(document.getElementById('accRows')).getBoundingClientRect();
      const top = Math.min(a.top, c.top) + scrollY, bottom = Math.max(a.bottom, c.bottom) + scrollY;
      return {x: 0, y: Math.max(0, top - 8), width: innerWidth, height: Math.min(1600, bottom - top + 16)}; }""")
    shot(pg, "v220-practice-both-values-390", full_page=True, clip=box)
    eq_usdt = pg.evaluate("Number(Paper.equity(acc.live, lastPrice).toPlain())")
    check(abs(pg.evaluate("Number(acc.live.cash)") - eq_usdt) < 1e9, "practice: account stays in USDT")
    check(pg.evaluate("typeof JSON.parse(localStorage.getItem('lw_acc_live')).cash") == "string", "practice: stored account unchanged (USDT strings)")
    check(overflow(pg) <= 1, "practice: 390px no overflow")
    check(real_errors(errs) == [], f"practice: no console errors {real_errors(errs)[:2]}")
    ctx.close()

    # —— practice task mode stays USDT ——
    ctx, pg, errs = new_page("TRY")
    pg.goto(BASE + "/trade/?task=1.broken", wait_until="domcontentloaded")
    pg.wait_for_selector("#taskError", timeout=8000)
    pg.wait_for_timeout(600)
    check(pg.locator("#accRows .lw-fx").count() == 0, "task mode: no own-currency values")
    ctx.close()

    # —— journal: risk, result, totals in TRY; storage stays USDT ——
    ctx, pg, errs = new_page("TRY")
    pg.goto(BASE + "/journal/", wait_until="domcontentloaded")
    pg.wait_for_selector("#entry", timeout=8000)
    pg.fill("#market", "BTC"); pg.fill("#entry", "100"); pg.fill("#stop", "98"); pg.fill("#exit", "104"); pg.fill("#qty", "5"); pg.fill("#equity", "1000")
    pg.wait_for_selector("#metricsBody .lw-fx", timeout=8000)
    met = pg.inner_text("#metricsBody")
    check(met.count("₺") >= 2, "journal: risk and result also in TRY")
    check(re.search(r"\d[.,]\d\d R", met) is not None, "journal: R shown unchanged (no currency)")
    pg.click("#saveBtn")
    pg.click("[data-tab=stats]")
    pg.wait_for_selector("[data-stat=total] .lw-fx", timeout=8000)
    tot = pg.inner_text("[data-stat=total]")
    check("USDT" in tot and "₺" in tot, f"journal stats: total in USDT and TRY ({tot!r})")
    check("₺" in pg.inner_text("[data-stat=avg]"), "journal stats: average result in TRY")
    pg.click("[data-tab=review]")
    pg.wait_for_selector("#lwgReview [data-wr=usdt] .lw-fx", timeout=8000)
    wr = pg.inner_text("#lwgReview")
    check("USDT" in pg.inner_text("#lwgReview [data-wr=usdt]") and "₺" in pg.inner_text("#lwgReview [data-wr=usdt]"), "weekly review: result total in USDT and TRY")
    check(re.search(r"\d[.,]\d\d R", wr) is not None, "weekly review: sum stays in R")
    stored = pg.evaluate("JSON.parse(localStorage.getItem('lw_journal')).trades[0]")
    check(19 < float(stored.get("resultUsdt")) < 20 and "TRY" not in json.dumps(stored) and "₺" not in json.dumps(stored), f"journal: stored in USDT ({stored.get('resultUsdt')})")
    check(overflow(pg) <= 1, "journal: 390px no overflow")
    check(real_errors(errs) == [], f"journal: no console errors {real_errors(errs)[:2]}")
    ctx.close()

    # —— rate sources fail → USDT only, page works ——
    FX["fail"] = True
    ctx, pg, errs = new_page("TRY")
    setup_calc(pg, BASE + "/")
    calc_qty(pg)
    pg.wait_for_function("() => !!document.querySelector('#out [data-lw-fx-rate]')", timeout=15000)
    check(pg.locator("#curUnit").count() == 0, "fail: no TRY input toggle")
    check(pg.locator("#fxBox").count() == 0 and pg.locator(".lw-fx").count() == 0, "fail: USDT only")
    check("TRY: rate not available – USDT only" in pg.inner_text("#out"), "fail: clear hint")
    check(real_errors(errs, allow_network=True) == [], f"fail: no script errors {real_errors(errs, True)[:2]}")
    ctx.close()
    ctx, pg, errs = new_page("TRY")
    pg.goto(BASE + "/journal/", wait_until="domcontentloaded")
    pg.fill("#entry", "100"); pg.fill("#stop", "98"); pg.fill("#qty", "5")
    pg.wait_for_timeout(1500)
    check(pg.locator(".lw-fx").count() == 0 and "USDT" in pg.inner_text("#metricsBody"), "fail journal: USDT only")
    check(real_errors(errs, allow_network=True) == [], f"fail journal: no script errors {real_errors(errs, True)[:2]}")
    ctx.close()
    FX["fail"] = False

    # —— stale (> 15 min) and old (> 24 h) cached rates, refresh rate-limited ——
    def cache_js(age_ms):
        return ("(function(){var n=Date.now();var r={TRY:{rate:'34.12',source:'binance',pair:'USDTTRY',ts:n-%d,assumed:false}};"
                "sessionStorage.setItem('lw_fx_cache',JSON.stringify({v:1,at:n-%d,rates:r}));sessionStorage.setItem('lw_fx_last_try',String(n));})();") % (age_ms, age_ms)
    ctx, pg, errs = new_page("TRY", cache_js(20 * 60000))
    setup_calc(pg, BASE + "/")
    calc_qty(pg)
    rl = pg.inner_text("#fxBox .lw-fx-rate")
    check("Rate outdated" in rl, f"stale: 'Rate outdated' after 20 min ({rl})")
    ctx.close()
    ctx, pg, errs = new_page("TRY", cache_js(25 * 3600000))
    setup_calc(pg, BASE + "/")
    calc_qty(pg)
    check(pg.locator("#fxBox").count() == 0 and pg.locator("#curUnit").count() == 0, "old: > 24 h → conversion off")
    check("older than 24 h" in pg.inner_text("#out"), "old: hint shown")
    ctx.close()

    # —— Arabic: picker instead of a guess, RTL, 390 px ——
    ctx, pg, errs = new_page(None)
    setup_calc(pg, BASE + "/ar/")
    pg.wait_for_selector("#lwCurPrompt select", timeout=10000)
    check(pg.evaluate("localStorage.getItem('lw_currency')") is None, "ar: no currency guessed")
    check(pg.locator("#fxBox").count() == 0, "ar: USDT only until chosen")
    check(overflow(pg) <= 1, "ar prompt: 390px no overflow")
    pg.select_option("#lwCurPrompt select", "AED")
    pg.wait_for_selector("#fxBox", timeout=10000)
    check(pg.locator("#lwCurPrompt").count() == 0, "ar: prompt closes after choice")
    check(pg.evaluate("document.documentElement.dir") == "rtl", "ar: RTL")
    check(pg.locator("#fxBox bdi[dir=ltr]").count() >= 3, "ar: amounts isolated LTR in bdi")
    check("AED" in pg.inner_text("#fxBox") and not any("\u0660" <= ch <= "\u0669" for ch in pg.inner_text("#fxBox")), "ar: AED amounts with Latin digits")
    check(overflow(pg) <= 1, "ar calc AED: 390px no overflow")
    shot(pg, "v220-calculator-ar-aed-390")
    check(real_errors(errs) == [], f"ar: no console errors {real_errors(errs)[:2]}")
    ctx.close()

    # —— all languages: no overflow, translated picker, no console errors ——
    for lang, cur, pick in [("", "USD", "My currency"), ("de/", "EUR", "Meine Währung"), ("tr/", "TRY", "Para birimim"),
                            ("es/", "EUR", "Mi moneda"), ("ru/", "RUB", "Моя валюта"), ("pt/", "BRL", "Minha moeda")]:
        ctx, pg, errs = new_page(None)
        setup_calc(pg, BASE + "/" + lang)
        pg.wait_for_selector("#curUnit", timeout=10000)
        check(pg.get_attribute("#curSelect", "aria-label") == pick, f"{lang or 'en/'}: picker label {pick}")
        check(pg.locator(f"#curUnit [data-in-cur={cur}]").count() == 1, f"{lang or 'en/'}: default currency {cur}")
        check(overflow(pg) <= 1, f"{lang or 'en/'}: 390px no overflow")
        check(real_errors(errs) == [], f"{lang or 'en/'}: no console errors {real_errors(errs)[:2]}")
        ctx.close()
    b.close()


if __name__ == "__main__":
    import sys
    sys.argv = [sys.argv[0]]
    print("run via tests/browser_test.py (LW_ONLY=v220 python3 tests/browser_test.py)")
