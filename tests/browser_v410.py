"""v4.1.0 all tradable pairs + CoinGecko coin infos – Playwright on the desktop (1366×900) and the phone (390×844, touch).

data/symbols.json is replaced by a fixed file built from tests/fixtures/symbols (real formats of all 8 exchanges), so the
results do not depend on the daily job. data/coins.json is a small fixed file; logos are answered locally.
Checks: search (name, ticker, exchange), default 1 Mio. volume filter, warnings (low liquidity / new listing / spread),
favourites + recently used, coin info with source, date and "Data from CoinGecko", search < 50 ms on the real list,
Practice / calculator / journal / pro / learn use the list, real step sizes, outage → honest message, RTL, no page errors.
"""
from sheet_lib import wrap
import json
import pathlib
import subprocess
import tempfile
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parent.parent
PNG = bytes.fromhex("89504e470d0a1a0a0000000d4948445200000001000000010806000000" "1f15c4890000000d49444154789c6360000000000200015e2c2b9b0000000049454e44ae426082")


def build_fixture():
    out = pathlib.Path(tempfile.mkdtemp(prefix="lwsymb-")) / "symbols.json"
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    subprocess.run(["node", str(ROOT / "scripts/symbols/fetch-symbols.mjs"), "--fixtures", str(ROOT / "tests/fixtures/symbols"),
                    "--out", str(out), "--prev", str(out) + ".none", "--now", now], check=True, capture_output=True)
    sym = json.loads(out.read_text())
    # NEWCOIN: listed 5 days before "now" so the "new" warning is real for the browser clock
    ms = int(datetime.now(timezone.utc).timestamp() * 1000)
    for r in sym["rows"]:
        if r[2] == "NEWCOIN":
            r[12] = ms - 5 * 86400000
    return sym, now


def coins_fixture(now):
    img = "https://coin-images.coingecko.com/coins/images/1/small/{}.png"
    rec = lambda name, sym, rank, price, ath, cat: {"name": name, "sym": sym, "img": img.format(sym.lower()), "rank": rank, "mcap": 1.85e12 / rank, "vol": 4.2e10 / rank,
                                                    "price": price, "circ": 1.98e7, "ath": ath, "athDate": "2025-10-06", "atl": 67.81, "atlDate": "2013-07-06", "cat": cat, "at": now}
    return {"version": 1, "generatedAt": now, "source": "CoinGecko", "url": "https://www.coingecko.com", "attribution": "Daten von CoinGecko",
            "map": {"okx|perp|BTC-USDT-SWAP": "bitcoin", "okx|spot|BTC-USDT": "bitcoin", "mexc|perp|BTC_USDT": "bitcoin", "mexc|spot|TRUMPUSDT": "official-trump",
                    "gate|spot|TRUMP_USDT": "maga", "mexc|perp|SHIB_USDT": "shiba-inu"},
            "coins": {"bitcoin": rec("Bitcoin", "BTC", 1, 94000, 126000, "l1"), "official-trump": rec("Official Trump", "TRUMP", 60, 5, 73, "meme"),
                      "maga": rec("MAGA", "TRUMP", 900, 1, 30, "meme"), "shiba-inu": rec("Shiba Inu", "SHIB", 20, 0.0000085, 0.0000886, "meme")}}


def run_v410(pw, BASE, check, route_apis, FAKE_WS, art_dir=None):
    b = pw.chromium.launch()
    sym, now = build_fixture()
    coins = coins_fixture(now)
    real_n = len(json.loads((ROOT / "data/symbols.json").read_text())["rows"]) if (ROOT / "data/symbols.json").exists() else 0

    def new_page(width=1366, touch=False, lang=None, outage=False, no_coins=False):
        ctx = b.new_context(viewport={"width": width, "height": 900 if width > 500 else 844}, service_workers="block",
                            has_touch=touch, is_mobile=touch, device_scale_factor=2 if art_dir else 1)
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        if outage:
            ctx.route("**/data/symbols.json*", lambda r: r.fulfill(status=404, body="not found"))
        else:
            ctx.route("**/data/symbols.json*", lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps(sym)))
        ctx.route("**/data/coins.json*", lambda r: r.fulfill(status=404, body="") if no_coins else r.fulfill(status=200, content_type="application/json", body=json.dumps(coins)))
        ctx.route("https://coin-images.coingecko.com/**", lambda r: r.fulfill(status=200, content_type="image/png", body=PNG))
        ctx.route("https://api.bybit.com/**", lambda r: r.fulfill(status=403, body="blocked"))
        pg = wrap(ctx.new_page())
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs

    def shot(pg, name, sel=None):
        if not art_dir:
            return
        try:
            (pg.locator(sel).first.screenshot(path=f"{art_dir}/{name}.png") if sel else pg.screenshot(path=f"{art_dir}/{name}.png", full_page=False))
        except Exception as e:
            print("  (screenshot skipped:", name, str(e)[:80], ")")

    def overflow(pg):
        return pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")

    def rows(pg, box):
        return pg.evaluate("(b) => [...document.querySelectorAll(b + ' .lwsym-row')].map(r => r.dataset.key)", box)

    def search(pg, inp, q, box):
        pg.fill(inp, q)
        pg.wait_for_timeout(150)
        return rows(pg, box)

    def markets(label, width, touch):
        ctx, pg, errs = new_page(width, touch)
        pg.goto(f"{BASE}/de/markets/#pairs")
        pg.wait_for_selector("#pairsBox .lwsym-row", timeout=15000)
        check(pg.inner_text("#pairsHeading") == "Alle handelbaren Paare & Coin-Infos", f"{label}: heading German")
        default = rows(pg, "#pairsBox")
        check(len(default) > 5 and not any(k.split("|")[2] in ("DUSK_USDT", "NEWCOINUSDT", "RCVCOUSDT") for k in default), f"{label}: default filter ≥ 1 Mio. hides illiquid pairs")
        check("1 Mio." in pg.inner_text("#pairsBox .lwsym-def"), f"{label}: default explained")
        r = search(pg, "#mksym-q", "trump", "#pairsBox")
        check(r == ["mexc|spot|TRUMPUSDT", "gate|spot|TRUMP_USDT"], f"{label}: ticker search across exchanges {r}")
        names = pg.evaluate("[...document.querySelectorAll('#pairsBox .lwsym-pair small')].map(e => e.textContent)")
        check(names == ["Official Trump", "MAGA"], f"{label}: same ticker, two different coins named {names}")
        check(search(pg, "#mksym-q", "official", "#pairsBox") == ["mexc|spot|TRUMPUSDT"], f"{label}: search by coin name")
        check(search(pg, "#mksym-q", "gate btc", "#pairsBox") == ["gate|perp|BTC_USDT"], f"{label}: search by exchange + ticker")
        check(search(pg, "#mksym-q", "dusk", "#pairsBox") == [] and "Mindestvolumen" in pg.inner_text("#pairsBox .lwsym-list"), f"{label}: illiquid pair hidden, honest hint")
        pg.select_option("#pairsBox select[data-f=minVol]", "0")
        pg.wait_for_timeout(150)
        check(rows(pg, "#pairsBox") == ["gate|perp|DUSK_USDT"], f"{label}: lower minimum → DUSK shown")
        w = pg.inner_text("#pairsBox .lwsym-warn")
        check("Hohes Risiko: geringe Liquidität" in w, f"{label}: warning low liquidity ({w})")
        search(pg, "#mksym-q", "newcoin", "#pairsBox")
        w = pg.inner_text("#pairsBox .lwsym-warn")
        check("geringe Liquidität" in w and "neu gelistet" in w and "großer Spread" in w, f"{label}: new listing + spread warning ({w})")
        pg.select_option("#pairsBox select[data-f=type]", "spot")
        check(search(pg, "#mksym-q", "btc", "#pairsBox") and all("|spot|" in k for k in rows(pg, "#pairsBox")), f"{label}: spot filter")
        pg.select_option("#pairsBox select[data-f=type]", "perp")
        pg.select_option("#pairsBox select[data-f=ex]", "mexc")
        check(search(pg, "#mksym-q", "", "#pairsBox") == ["mexc|perp|BTC_USDT", "mexc|perp|SHIB_USDT"], f"{label}: exchange + perpetual filter")
        pg.select_option("#pairsBox select[data-f=ex]", "")
        pg.select_option("#pairsBox select[data-f=cat]", "meme")
        check(rows(pg, "#pairsBox") == ["mexc|perp|SHIB_USDT"], f"{label}: category filter (CoinGecko category)")
        pg.select_option("#pairsBox select[data-f=cat]", "")
        pg.select_option("#pairsBox select[data-f=minVol]", "1000000")
        pg.select_option("#pairsBox select[data-f=type]", "")
        search(pg, "#mksym-q", "btc", "#pairsBox")
        shot(pg, f"v410_{label}_search", "#pairs")
        # favourite + recently used
        pg.click('#pairsBox .lwsym-row[data-key="okx|perp|BTC-USDT-SWAP"] .lwsym-star')
        check(pg.evaluate("JSON.parse(localStorage.getItem('lw_sym_fav'))") == ["okx|perp|BTC-USDT-SWAP"], f"{label}: favourite stored locally")
        pg.click('#pairsBox .lwsym-row[data-key="okx|perp|BTC-USDT-SWAP"] .lwsym-pick')
        pg.wait_for_selector("#coinBox:not([hidden]) .lwcoin-cg", timeout=5000)
        card = pg.inner_text("#coinBox")
        check("Rang" in card and "#1" in card and "Abstand zum Allzeithoch" in card and "Marktkap." in card, f"{label}: coin info rank, market cap, ATH distance")
        check("Daten von CoinGecko" in card and pg.get_attribute("#coinBox .lwcoin-cg a", "href") == "https://www.coingecko.com/en/coins/bitcoin", f"{label}: attribution with link")
        check("Stand" in card and "Quelle: OKX (BTC-USDT-SWAP)" in card, f"{label}: source + date for pair rules")
        check("0.01 BTC" in card and "0.0001 BTC" in card and "100×" in card, f"{label}: contract size 0.01, step 0.0001, max leverage")
        check("Lernhilfe" in card, f"{label}: learning-aid note")
        check(pg.get_attribute("#coinBox img", "referrerpolicy") == "no-referrer", f"{label}: logo without referrer")
        check("pair=okx%7Cperp%7CBTC-USDT-SWAP" in pg.url, f"{label}: deep link to the coin info")
        shot(pg, f"v410_{label}_coin", "#coinBox")
        check(pg.evaluate("JSON.parse(localStorage.getItem('lw_sym_recent'))[0]") == "okx|perp|BTC-USDT-SWAP", f"{label}: recently used stored")
        pg.click("#pairsBox .lwsym-tabs button[data-tab=fav]")
        check(rows(pg, "#pairsBox") == ["okx|perp|BTC-USDT-SWAP"], f"{label}: favourites tab")
        pg.click("#pairsBox .lwsym-tabs button[data-tab=recent]")
        check(rows(pg, "#pairsBox")[0] == "okx|perp|BTC-USDT-SWAP", f"{label}: recently used tab")
        href = pg.get_attribute("#coinBox .lwcoin-actions a", "href")
        check(href == "../trade/?from=markets&ex=okx&sym=BTC", f"{label}: open in Practice link ({href})")
        check(overflow(pg) <= 1, f"{label}: no horizontal scroll")
        # speed on the REAL daily list (14 000+ pairs)
        if real_n:
            t = pg.evaluate("""(real) => { const st = new LotwiseSymbols.Store(real); let worst = 0; for (const q of ['b', 'btc', 'pepe', 'okx eth', 'zzz', 'sol usdc']) { const t0 = performance.now(); st.search(q, {}); st.search(q, { minVol: 0 }); worst = Math.max(worst, (performance.now() - t0) / 2); } return { n: st.pairs.length, worst }; }""",
                            json.loads((ROOT / "data/symbols.json").read_text()))
            check(t["n"] == real_n and t["worst"] < 50, f"{label}: search on the real list ({t['n']} pairs) < 50 ms ({t['worst']:.1f} ms)")
        check(not errs, f"{label}: no page errors {errs[:2]}")
        ctx.close()

    markets("desktop", 1366, False)
    markets("phone", 390, True)

    # Arabic RTL + warning text
    ctx, pg, errs = new_page(390, True)
    pg.goto(f"{BASE}/ar/markets/?pair=bybit%7Cperp%7CNEWCOINUSDT#pairs")
    pg.wait_for_selector("#coinBox:not([hidden])", timeout=15000)
    check(pg.evaluate("document.documentElement.dir") == "rtl", "ar: RTL page")
    c = pg.inner_text("#coinBox")
    check("مخاطرة عالية" in c and "مدرج حديثًا" in c, "ar: risk warning in Arabic")
    check("لا توجد معلومات عملة" in c, "ar: honest 'no coin info' for an unmapped pair")
    check(overflow(pg) <= 1, "ar phone: no horizontal scroll")
    check(not errs, f"ar: no page errors {errs[:2]}")
    shot(pg, "v410_ar_phone_coin", "#coinBox")
    ctx.close()

    # Practice: all pairs → MEXC SHIB perpetual, real step 1000 (1 contract), coin head
    for label, width, touch in [("desktop", 1366, False), ("phone", 390, True)]:
        ctx, pg, errs = new_page(width, touch)
        pg.goto(f"{BASE}/de/trade/")
        pg.wait_for_function("document.getElementById('status').textContent.length > 0", timeout=15000)
        check(pg.is_visible("#allPairsBtn") and pg.inner_text("#allPairsBtn") == "Alle Paare", f"trade {label}: button 'Alle Paare'")
        check(pg.evaluate("LotwiseSymbols.current() === null"), f"trade {label}: list not loaded at start (no extra work)")
        pg.click("#allPairsBtn")
        pg.wait_for_selector("#allPairsPop .lwsym-row", timeout=10000)
        r = search(pg, "#tradesym-q", "shib", "#allPairsPop")
        check("mexc|perp|SHIB_USDT" in r, f"trade {label}: SHIB found {r}")
        shot(pg, f"v410_trade_{label}_search", "#allPairsPop")
        pg.click('#allPairsPop .lwsym-row[data-key="mexc|perp|SHIB_USDT"] .lwsym-pick')
        pg.wait_for_function("document.getElementById('sym').value === 'SHIB'", timeout=5000)
        check(pg.input_value("#ex") == "mexc" and pg.is_hidden("#allPairsPop"), f"trade {label}: MEXC SHIB selected, panel closed")
        pg.wait_for_function("typeof spec !== 'undefined' && spec && spec.step === '1000'", timeout=8000)
        check(pg.evaluate("spec.contract") == "1000" and not pg.evaluate("!!spec.placeholder"), f"trade {label}: real step 1000 SHIB = 1 contract (not the 0.001 placeholder)")
        check(pg.evaluate("Paper.marketById('SHIB').added === true"), f"trade {label}: SHIB added as market (memory only)")
        pg.evaluate("lwsymHead()")
        pg.wait_for_selector("#coinHead:not([hidden])", timeout=5000)
        h = pg.inner_text("#coinHead")
        check("Shiba Inu" in h and "Rang #20" in h and "Daten von CoinGecko" in h, f"trade {label}: coin head with rank + attribution ({h[:80]})")
        shot(pg, f"v410_trade_{label}_head", "#coinHead")
        # spot-only pair → honest note, nothing switched
        pg.click("#allPairsBtn")
        search(pg, "#tradesym-q", "aleph", "#allPairsPop")
        pg.select_option("#allPairsPop select[data-f=minVol]", "0")
        pg.wait_for_timeout(150)
        pg.click('#allPairsPop .lwsym-row[data-key="gate|spot|ALEPH_USDT"] .lwsym-pick')
        check(pg.is_visible("#allPairsMsg") and "kein Perpetual" in pg.inner_text("#allPairsMsg") and pg.input_value("#sym") == "SHIB", f"trade {label}: spot-only pair → honest note")
        # the normal symbol search finds every perpetual of the list too (reported: "PEPE" → "Kein Symbol gefunden")
        pg.click("#allPairsClose")
        pg.fill("#symSearch", "pepe")
        pg.wait_for_selector('#symResults button[data-kind="pair"]', timeout=8000)
        lab = pg.inner_text("#symResults")
        check("PEPE" in lab and "Kein Symbol" not in lab, f"trade {label}: symbol search 'pepe' finds the PEPE perpetual ({lab[:60]!r})")
        if label == "phone":
            shot(pg, "v420_trade_search_pepe_phone", ".bar")
        pg.click('#symResults button[data-kind="pair"]')
        pg.wait_for_function("document.getElementById('sym').value.indexOf('PEPE') >= 0", timeout=8000)
        check("PEPE" in pg.input_value("#sym"), f"trade {label}: PEPE selected from the symbol search ({pg.input_value('#sym')})")
        check(overflow(pg) <= 1, f"trade {label}: no horizontal scroll")
        check(not errs, f"trade {label}: no page errors {errs[:2]}")
        ctx.close()

    # deep link from the coin page into Practice with a pair that is not built in
    ctx, pg, errs = new_page()
    pg.goto(f"{BASE}/de/trade/?from=markets&ex=gate&sym=DUSK")
    pg.wait_for_function("document.getElementById('sym').value === 'DUSK'", timeout=15000)
    check(pg.input_value("#ex") == "gate", "trade deep link: Gate DUSK opened")
    check(not errs, f"trade deep link: no page errors {errs[:2]}")
    ctx.close()

    # Calculator: all pairs → real step
    for label, width, touch in [("desktop", 1366, False), ("phone", 390, True)]:
        ctx, pg, errs = new_page(width, touch)
        pg.goto(f"{BASE}/de/calculator/")
        pg.wait_for_selector("#calcAllPairs", timeout=10000)
        pg.click("#calcAllPairs")
        pg.wait_for_selector("#calcPairsPop .lwsym-row", timeout=10000)
        search(pg, "#calcsym-q", "link", "#calcPairsPop")
        pg.click('#calcPairsPop .lwsym-row[data-key="bitget|perp|LINKUSDT"] .lwsym-pick')
        pg.wait_for_function("document.getElementById('i_pair') && document.getElementById('i_pair').value === 'LINK'", timeout=8000)
        check(pg.input_value("#i_exchange") == "bitget", f"calc {label}: Bitget LINK chosen")
        check(not errs, f"calc {label}: no page errors {errs[:2]}")
        ctx.close()
    ctx, pg, errs = new_page()
    pg.goto(f"{BASE}/de/calculator/?pair=SHIB&ex=mexc")
    pg.wait_for_function("document.getElementById('i_pair') && document.getElementById('i_pair').value === 'SHIB'", timeout=15000)
    pg.wait_for_function("document.getElementById('i_step') && document.getElementById('i_step').value === '1000'", timeout=8000)
    check(pg.input_value("#i_exchange") == "mexc", "calc deep link: MEXC SHIB with real step 1000")
    check(not errs, f"calc deep link: no page errors {errs[:2]}")
    ctx.close()

    # Journal: suggestions + warning
    ctx, pg, errs = new_page(390, True)
    pg.goto(f"{BASE}/de/journal/")
    pg.select_option("#exchange", "Gate")
    pg.focus("#market")
    pg.fill("#market", "DUSK")
    pg.dispatch_event("#market", "change")
    pg.wait_for_selector("#marketWarn:not([hidden])", timeout=8000)
    check("geringe Liquidität" in pg.inner_text("#marketWarn"), "journal: risk warning for Gate DUSK")
    try:
        pg.wait_for_function("[...document.querySelectorAll('#mktList option')].some(o => o.value === 'DUSK')", timeout=5000); sug = True
    except Exception:
        sug = False
    check(sug, "journal: suggestion from the full list")
    check(not errs, f"journal: no page errors {errs[:2]}")
    ctx.close()

    # Pro data: add a coin from the list
    ctx, pg, errs = new_page()
    pg.goto(f"{BASE}/de/pro/")
    pg.wait_for_selector("#proAllPairs", timeout=10000)
    pg.click("#proAllPairs")
    pg.wait_for_selector("#proPairsPop .lwsym-row", timeout=10000)
    search(pg, "#prosym-q", "link", "#proPairsPop")
    pg.click('#proPairsPop .lwsym-row[data-key="bitget|perp|LINKUSDT"] .lwsym-pick')
    pg.wait_for_selector('#mkts button[data-m="LINK"][aria-selected="true"]', timeout=5000)
    check(pg.evaluate("ProData.market('LINK').sym") == "LINKUSDT" and pg.evaluate("ProData.market('LINK').okx") is None, "pro: LINK added with real instrument names, missing venue = null")
    check(not errs, f"pro: no page errors {errs[:2]}")
    ctx.close()

    # Learn: tip
    ctx, pg, errs = new_page(390, True)
    pg.goto(f"{BASE}/tr/learn/")
    pg.wait_for_selector("#pairsTip:not([hidden])", timeout=8000)
    check("likit" in pg.inner_text("#pairsTip") and pg.get_attribute("#pairsTip a", "href") == "../markets/#pairs", "learn tr: tip to the pair search")
    check(not errs, f"learn: no page errors {errs[:2]}")
    ctx.close()

    # Outage: list missing → honest message, page still works; no coins.json → infos hidden
    ctx, pg, errs = new_page(outage=True)
    pg.goto(f"{BASE}/de/markets/#pairs")
    pg.wait_for_selector("#pairsBox .lw-state-error", timeout=10000)
    check(pg.inner_text("#pairsBox .lw-state-error") == "Daten gerade nicht verfügbar", "outage: honest 'Daten gerade nicht verfügbar'")
    check(pg.is_visible(".mcard[data-market=BTC]"), "outage: rest of the page works")
    pg.goto(f"{BASE}/de/trade/")
    pg.click("#allPairsBtn")
    pg.wait_for_selector("#allPairsPop .lw-state-error", timeout=10000)
    check(pg.evaluate("Paper.MARKETS.length") == 10, "outage: built-in markets unchanged in Practice")
    check(not errs, f"outage: no page errors {errs[:2]}")
    ctx.close()
    ctx, pg, errs = new_page(no_coins=True)
    pg.goto(f"{BASE}/de/markets/?pair=okx%7Cperp%7CBTC-USDT-SWAP#pairs")
    pg.wait_for_selector("#coinBox:not([hidden])", timeout=10000)
    c = pg.inner_text("#coinBox")
    check("CoinGecko" not in c and "Regeln des Paares" in c, "no CoinGecko data → coin infos hidden, pair rules shown")
    check(not errs, f"no coins: no page errors {errs[:2]}")
    ctx.close()
    # Bybit blocked in the job AND in the browser → honest status line
    sym2 = json.loads(json.dumps(sym))
    sym2["status"]["bybit"] = {"ok": False, "stale": True, "errors": ["spot – spot: HTTP 403", "perp – linear: HTTP 403"], "at": now, "spot": 0, "perp": 0}
    sym2["rows"] = [r for r in sym2["rows"] if r[0] != 2]
    ctx, pg, errs = new_page()
    ctx.route("**/data/symbols.json*", lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps(sym2)))
    pg.goto(f"{BASE}/de/markets/#pairs")
    pg.wait_for_selector("#pairsBox .lwsym-row", timeout=10000)
    pg.click("#pairsBox input[type=search], #pairsBox input")  # using the search starts the live refresh of failed parts
    pg.wait_for_function("document.querySelector('#pairsBox .lwsym-status').textContent.includes('Bybit')", timeout=10000)
    s = pg.inner_text("#pairsBox .lwsym-status")
    # v5.1: HTTP 403 / 451 = the exchange blocks the region → say so instead of a bare "not available"
    check("Bybit Perpetual: in deiner Region evtl. nicht verfügbar" in s and "Quelle: öffentliche Börsenlisten" in s, f"exchange outage: honest status with region hint ({s[-120:]})")
    check(len(rows(pg, "#pairsBox")) > 3, "exchange outage: other exchanges still listed")
    check(not errs, f"exchange outage: no page errors {errs[:2]}")
    ctx.close()
    b.close()
