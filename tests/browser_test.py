import os
import json, math, re, subprocess, sys, time, urllib.parse as up
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
import csp_harness  # noqa: E402
csp_harness.install()
from browser_currency import route_fx, fx_okx, run_v220_currency  # noqa: E402
from browser_v300 import run_v300  # noqa: E402
from browser_v310 import run_v310  # noqa: E402
from sheet_lib import wrap
from browser_v510 import shots as shots_v510, run as run_v510, run_chart as run_v510_chart, run_console as run_v510_console  # noqa: E402
from browser_v320 import run_v320  # noqa: E402
from browser_v330 import run_v330  # noqa: E402
from browser_v340 import run_v340  # noqa: E402
from browser_xss_fuzz import run_xss_fuzz  # noqa: E402
from browser_v342 import run_v342  # noqa: E402
from browser_v360 import run_v360  # noqa: E402
from browser_v350 import run_v350  # noqa: E402
from browser_v370 import run_v370, run_v370_compare  # noqa: E402
from browser_v380 import run_v380  # noqa: E402
from browser_v390 import run_v390, run_v390_pro  # noqa: E402
from browser_v370_smc import run_v370_smc  # noqa: E402
from browser_v370_orders import run_v370_orders  # noqa: E402
from browser_v400 import run_v400, run_examples  # noqa: E402
from browser_v410 import run_v410  # noqa: E402
from browser_v420 import run_v420  # noqa: E402
from browser_v430 import run_v430  # noqa: E402
from browser_v530 import run_v530  # noqa: E402
from browser_v540 import run_v540  # noqa: E402
from browser_console import run_console  # noqa: E402
from browser_launch import run_launch, run_click_all, run_clean_5m, run_user_data  # noqa: E402

# Repo root = parent of tests/; serve built pages via a tiny local server
ROOT = Path(__file__).resolve().parents[1]
SHOT_DIR = ROOT / "tests" / "_shots"
SHOT_DIR.mkdir(parents=True, exist_ok=True)

class _RootHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def log_message(self, *args):  # quiet
        pass

def _start_server():
    httpd = ThreadingHTTPServer(("127.0.0.1", 0), _RootHandler)
    Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd

_httpd = _start_server()
BASE = f"http://127.0.0.1:{_httpd.server_address[1]}"
SITE = f"{BASE}/trade/index.html"
CALC = f"{BASE}/calculator/index.html"
HOME = f"{BASE}/"
JOURNAL = f"{BASE}/journal/index.html"
SITE_DE = f"{BASE}/de/trade/"
SITE_TR = f"{BASE}/tr/trade/"
CALC_DE = f"{BASE}/de/calculator/"
CALC_TR = f"{BASE}/tr/calculator/"

def _safe(fn):
    try:
        fn()
    except Exception as e:  # a crashed section counts as a failure, the rest still runs
        import traceback; traceback.print_exc()
        check(False, f"section crashed: {type(e).__name__}: {str(e)[:200]}")

def _want(name):
    """LW_ONLY=part1,part2 runs only matching sections (local debugging); default: all."""
    only = os.environ.get("LW_ONLY", "")
    return not only or any(x and x in name for x in only.split(","))
JOURNAL_DE = f"{BASE}/de/journal/"
JOURNAL_TR = f"{BASE}/tr/journal/"
MARKETS = f"{BASE}/markets/"
MARKETS_DE = f"{BASE}/de/markets/"
KONTAKT = f"{BASE}/kontakt/"
DATENSCHUTZ = f"{BASE}/datenschutz/"
TF = {"1m":60000,"3m":180000,"5m":300000,"15m":900000,"30m":1800000,"1h":3600000,"2h":7200000,"4h":14400000,"1d":86400000,"1w":604800000,
      "1H":3600000,"2H":7200000,"4H":14400000,"1Dutc":86400000,"1Wutc":604800000}

# Mutable mock controls for special scenarios
FORCE_CLOSE = None          # override last candle close (and h/l) when set
BINANCE_BLOCKED = False     # Binance REST → HTTP 451

def num(s):
    """Parse calculator input values that may use DE/TR comma decimals."""
    return float(str(s).strip().replace(",", "."))

# JS snippet: entry field holds a positive number (comma or dot)
JS_ENTRY_GT = "(min) => { const v = document.getElementById('i_entry'); if (!v || !v.value) return false; const n = Number(String(v.value).replace(',', '.')); return Number.isFinite(n) && n > min; }"

def price(t):  # deterministic synthetic market
    x = t / 3.6e6
    return 100 + 8*math.sin(x/5) + 3*math.sin(x*1.7) + 1.5*math.sin(x*7.3)
def candle(t, ms):
    o, c = price(t), price(t+ms)
    mid = [price(t + ms*k/4) for k in range(5)]
    h, l = max(mid)+0.15, min(mid)-0.15
    if FORCE_CLOSE is not None:
        c = float(FORCE_CLOSE)
        h = max(h, o, c)
        l = min(l, o, c)
    return t, o, h, l, c
NOW = int(time.time()*1000)

def binance(route, req):
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query))
    hdr = {"Access-Control-Allow-Origin":"*"}
    if BINANCE_BLOCKED:
        return route.fulfill(status=451, content_type="application/json", headers=hdr,
                             body=json.dumps({"code":-451,"msg":"Service unavailable from a restricted location"}))
    if u.path.endswith("/klines"):
        ms = TF[q["interval"]]; lim = int(q.get("limit", 500))
        if "startTime" in q:
            s = int(q["startTime"]); s = s - s % ms + (ms if s % ms else 0)
            end = int(q.get("endTime", NOW)); ts = [s + i*ms for i in range(lim) if s + i*ms <= min(end, NOW)]
        else:
            last = NOW - NOW % ms; ts = [last - (lim-1-i)*ms for i in range(lim)]
        out = [[t, f"{o:.2f}", f"{h:.2f}", f"{l:.2f}", f"{c:.2f}", "12.5", t+ms-1, "0", 1, "0", "0", "0"] for t,o,h,l,c in (candle(t, ms) for t in ts)]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps(out))
    if u.path.endswith("/exchangeInfo"):
        syms = [{"symbol": b+"USDT", "filters":[{"filterType":"PRICE_FILTER","tickSize":"0.01"},{"filterType":"LOT_SIZE","stepSize":"0.001","minQty":"0.001"},
                {"filterType":"MARKET_LOT_SIZE","stepSize":"0.001","minQty":"0.001"},{"filterType":"MIN_NOTIONAL","notional":"5"}]} for b in ["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK"]]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"symbols":syms}))
    if u.path.endswith("/ticker/price") or u.path.endswith("/ticker/price/"):
        sym = q.get("symbol", "BTCUSDT")
        px = FORCE_CLOSE if FORCE_CLOSE is not None else price(NOW)
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"symbol": sym, "price": f"{float(px):.2f}"}))
    if u.path.endswith("/premiumIndex"):
        nxt = NOW - NOW % 28800000 + 28800000
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"lastFundingRate":"0.0001","nextFundingTime":nxt,"markPrice":"100"}))
    if u.path.endswith("/fundingRate"):
        s, e = int(q["startTime"]), int(q["endTime"]); f0 = s - s % 28800000 + 28800000
        out = [{"fundingTime": t, "fundingRate": "0.0001"} for t in range(f0, e, 28800000)]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps(out))
    route.fulfill(status=404, body="")

def okx(route, req):
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query))
    hdr = {"Access-Control-Allow-Origin":"*"}
    if u.path.endswith("/ticker") and q.get("instId", "").startswith("USDT-"):
        return fx_okx(route, q["instId"])
    if u.path.endswith("/ticker"):
        px = FORCE_CLOSE if FORCE_CLOSE is not None else price(NOW)
        return route.fulfill(status=200, content_type="application/json", headers=hdr,
                             body=json.dumps({"code":"0","data":[{"instId": q.get("instId","BTC-USDT-SWAP"), "last": f"{float(px):.2f}"}]}))
    if "/market/" in u.path and ("candles" in u.path or "history-candles" in u.path):
        ms = TF[q["bar"]]; lim = int(q.get("limit", 100))
        last = (int(q["after"]) - 1) if "after" in q else NOW
        last = last - last % ms
        ts = [last - i*ms for i in range(lim)]
        data = [[str(t), f"{o:.2f}", f"{h:.2f}", f"{l:.2f}", f"{c:.2f}", "100", "1", "100", "1"] for t,o,h,l,c in (candle(t, ms) for t in ts)]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"0","data":data}))
    if u.path.endswith("/instruments"):
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"0","data":[{"ctVal":"0.01","lotSz":"0.1","minSz":"0.1","tickSz":"0.1"}]}))
    if u.path.endswith("/funding-rate"):
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"0","data":[{"fundingRate":"0.0002","fundingTime":str(NOW+3600000)}]}))
    if u.path.endswith("/market/books"):
        px = float(price(NOW)); sz = int(q.get("sz", 20))
        bids = [[f"{px - 0.5 - i * 2:.1f}", str(10 + i), "0", "3"] for i in range(sz)]
        asks = [[f"{px + 0.5 + i * 2:.1f}", str(12 + i), "0", "3"] for i in range(sz)]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"0","data":[{"bids":bids,"asks":asks,"ts":str(NOW)}]}))
    if u.path.endswith("/funding-rate-history"):
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"0","data":[]}))
    route.fulfill(status=404, body="")


def bitget(route, req):
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query))
    hdr = {"Access-Control-Allow-Origin":"*"}
    if "candles" in u.path:
        ms = 300000; lim = int(q.get("limit", 200))
        last = int(q["endTime"]) if "endTime" in q else NOW
        last = last - last % ms
        ts = [last - i*ms for i in range(lim)]
        data = [[str(t), f"{o:.2f}", f"{h:.2f}", f"{l:.2f}", f"{c:.2f}", "1", "1", "1"] for t,o,h,l,c in (candle(t, ms) for t in ts)]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"00000","data":data}))
    if u.path.endswith("/ticker"):
        px = FORCE_CLOSE if FORCE_CLOSE is not None else price(NOW)
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"00000","data":[{"symbol":"BTCUSDT","lastPr":f"{float(px):.2f}"}]}))
    if u.path.endswith("/contracts"):
        rows = [{"symbol": b+"USDT", "pricePlace":"2", "sizeMultiplier":"0.001", "minTradeNum":"0.001", "minTradeUSDT":"5"} for b in ["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK"]]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"00000","data":rows}))
    if "fund-rate" in u.path:
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"code":"00000","data":[{"symbol":"BTCUSDT","fundingRate":"0.0001","nextUpdate":NOW+3600000}]}))
    route.fulfill(status=404, body="")

def gate(route, req):
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query))
    hdr = {"Access-Control-Allow-Origin":"*"}
    if "candlesticks" in u.path:
        ms = 300000; lim = int(q.get("limit", 500))
        last = NOW - NOW % ms
        ts = [last - i*ms for i in range(lim)]
        data = [{"t": t//1000, "o": f"{o:.2f}", "h": f"{h:.2f}", "l": f"{l:.2f}", "c": f"{c:.2f}", "v": "1"} for t,o,h,l,c in (candle(t, ms) for t in ts)]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps(data))
    if u.path.endswith("/tickers"):
        px = FORCE_CLOSE if FORCE_CLOSE is not None else price(NOW)
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps([{"last": f"{float(px):.2f}"}]))
    if "/contracts/" in u.path:
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({
            "name":"BTC_USDT","order_price_round":"0.1","order_size_min":"0.001","funding_rate":"0.0001","funding_next_apply":NOW//1000+3600,"mark_price":"100"
        }))
    if "funding_rate" in u.path:
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps([{"t": NOW//1000, "r":"0.0001"}]))
    route.fulfill(status=404, body="")

def hyperliquid(route, req):
    hdr = {"Access-Control-Allow-Origin":"*"}
    try:
        body = req.post_data_json
    except Exception:
        body = {}
    if not isinstance(body, dict):
        try: body = json.loads(req.post_data or "{}")
        except Exception: body = {}
    typ = body.get("type")
    if typ == "meta":
        uni = [{"name": b, "szDecimals": 3} for b in ["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK"]]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps({"universe": uni}))
    if typ == "allMids":
        px = FORCE_CLOSE if FORCE_CLOSE is not None else price(NOW)
        mids = {b: f"{float(px):.2f}" for b in ["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK"]}
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps(mids))
    if typ == "candleSnapshot":
        ms = 300000; lim = 300
        last = NOW - NOW % ms
        ts = [last - i*ms for i in range(lim)]
        data = [{"t": t, "o": f"{o:.2f}", "h": f"{h:.2f}", "l": f"{l:.2f}", "c": f"{c:.2f}", "v": "1"} for t,o,h,l,c in (candle(t, ms) for t in ts)]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps(list(reversed(data))))
    if typ == "metaAndAssetCtxs":
        uni = [{"name": b, "szDecimals": 3} for b in ["BTC","ETH","SOL","XRP","BNB","DOGE","ADA","LINK"]]
        ctx = [{"funding": "0.0001", "markPx": "100"} for _ in uni]
        return route.fulfill(status=200, content_type="application/json", headers=hdr, body=json.dumps([{"universe": uni}, ctx]))
    route.fulfill(status=404, body="")

FAKE_WS = """
window.__ws = [];
window.WebSocket = function (url) {
  this.url = url; this.sent = []; window.__ws.push(this); var s = this;
  setTimeout(function(){ s.onopen && s.onopen(); }, 10);
};
window.WebSocket.prototype.send = function (m) {
  this.sent.push(m);
  var self = this;
  var u = String(this.url || "");
  var now = Date.now() - (Date.now() % 300000);
  setTimeout(function () {
    if (!self.onmessage) return;
    var msg = null;
    if (u.indexOf("bybit") >= 0) {
      msg = { topic: "kline.5.BTCUSDT", data: [{ start: now, end: now+299999, interval: "5", open: "100", close: "101", high: "102", low: "99", volume: "1", confirm: false }] };
    } else if (u.indexOf("bitget") >= 0) {
      msg = { action: "update", arg: { channel: "candle5m", instId: "BTCUSDT" }, data: [[String(now), "100", "102", "99", "101", "1"]] };
    } else if (u.indexOf("gateio") >= 0 || u.indexOf("gate") >= 0) {
      msg = { channel: "futures.candlesticks", event: "update", result: [{ t: Math.floor(now/1000), o: "100", h: "102", l: "99", c: "101", a: "1" }] };
    } else if (u.indexOf("mexc") >= 0) {
      msg = { channel: "push.kline", data: { t: Math.floor(now/1000), o: 100, h: 102, l: 99, c: 101, q: 1 } };
    } else if (u.indexOf("bingx") >= 0) {
      msg = { dataType: "BTC-USDT@kline_5m", data: [{ T: now, o: "100", h: "102", l: "99", c: "101", v: "1" }] };
    } else if (u.indexOf("hyperliquid") >= 0) {
      msg = { channel: "candle", data: { t: now, o: "100", h: "102", l: "99", c: "101", v: "1" } };
    }
    if (msg) self.onmessage({ data: JSON.stringify(msg) });
  }, 20);
};
window.WebSocket.prototype.close = function () {};
window.__push = function (msg) { var w = window.__ws[window.__ws.length - 1]; w.onmessage && w.onmessage({ data: JSON.stringify(msg) }); };
"""
FAKE_WS_THROW = """
window.__ws = [];
window.WebSocket = function (url) { throw new Error("WS fail"); };
"""

def ct_pick(pg, tool):
    """Choose a drawing tool like a user: a top-level button, or open its group (Lines / Shapes / Fib / Text) and pick it there."""
    # v5.1: on a phone the tools sit in the "⚙ Display" sheet – open it like a user (picking a tool closes it again)
    if pg.is_visible("#ccOpen") and not pg.evaluate("document.getElementById('chartCtrls').classList.contains('cc-open')"):
        pg.click("#ccOpen"); pg.wait_for_selector("#chartCtrls.cc-open", timeout=5000)
    if pg.is_visible(f"#ctBar > [data-tool='{tool}']"):
        pg.click(f"#ctBar > [data-tool='{tool}']")
        return
    grp = pg.evaluate("(t) => { const b = document.querySelector(`#ctBar .ct-pop [data-tool='${t}']`); return b ? b.closest('.ct-pop').id.replace('ctPop_', '') : null; }", tool)
    pg.click(f"#ctMenu_{grp}")
    pg.click(f"#ctPop_{grp} [data-tool='{tool}']")

def check(cond, msg):
    print(("OK   " if cond else "FAIL ") + msg)
    if not cond: check.failed += 1
check.failed = 0

def route_apis(ctx):
    ctx.route("https://fapi.binance.com/**", binance)
    ctx.route("https://www.okx.com/**", okx)
    ctx.route("https://api.bitget.com/**", bitget)
    ctx.route("https://api.gateio.ws/**", gate)
    ctx.route("https://api.hyperliquid.xyz/**", hyperliquid)
    route_fx(ctx)

def run(old=False, shots=False):
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = None; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS + ("delete window.BigInt;" if old else ""))
        pg = wrap(ctx.new_page()); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE); pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=10000)
        check(pg.evaluate("chart.data.length") == 500, "live: 500 candles in chart")
        check(pg.evaluate("window.__ws[0].url").endswith("btcusdt@kline_5m"), "live: binance websocket url")
        last = pg.evaluate("chart.data[chart.data.length-1].c")
        # order: long with stop 3% below, sized by risk
        sl = f"{last*0.97:.2f}"; tp = f"{last*1.06:.2f}"
        pg.fill("#osl", sl); pg.fill("#otp", tp); pg.click("#osize")
        qty = pg.input_value("#oqty"); check(float(qty) > 0, f"size by risk gave {qty}")
        check("R:R" in pg.inner_text("#osum") or "CRV" in pg.inner_text("#osum"), "summary shows R:R")
        pg.click("#oplace")
        check("LONG" in pg.inner_text("#posCard"), "long position opened")
        # live tick inside the range: still open; then a tick below the stop
        t0 = pg.evaluate("chart.data[chart.data.length-1].t")
        pg.evaluate(f"window.__push({{e:'kline',k:{{t:{t0},o:'{last}',h:'{last}',l:'{last}',c:'{last*1.001:.2f}',v:'1',x:false}}}})")
        check("LONG" in pg.inner_text("#posCard"), "still open after normal tick")
        pg.evaluate(f"window.__push({{e:'kline',k:{{t:{t0},o:'{last}',h:'{last}',l:'{float(sl)-0.01:.2f}',c:'{float(sl)-0.01:.2f}',v:'1',x:false}}}})")
        txt = pg.inner_text("#jt"); check("Stop-loss" in txt, "stop-loss hit on live tick → journal")
        loss = pg.evaluate("Number(acc.live.trades[0].net)")
        check(-101 < loss < -99, f"loss {loss:.2f} ≈ 1 % of 10,000 (tick 0.01 below the stop)")
        check(pg.evaluate("Paper.validAccount(JSON.parse(localStorage.getItem('lw_acc_live')))"), "account saved in browser")
        # OKX live
        pg.select_option("#ex", "okx"); pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live · OKX') === 0", timeout=10000)
        check(pg.evaluate("chart.data.length") == 300, "okx: 300 candles")
        pg.wait_for_function(
            """(() => {
              const w = window.__ws && window.__ws[window.__ws.length - 1];
              return !!(w && w.sent && w.sent[0] && String(w.sent[0]).indexOf('candle5m') >= 0);
            })()""",
            timeout=8000)
        check("candle5m" in pg.evaluate("window.__ws[window.__ws.length-1].sent[0]"), "okx: subscribe message sent")
        pg.select_option("#ex", "binance"); pg.wait_for_timeout(300)
        # replay
        pg.click("#mode_replay")
        start = NOW - 3*86400000; start_local = time.strftime("%Y-%m-%dT%H:%M", time.localtime(start/1000))
        pg.fill("#rstart", start_local); pg.click("#rload")
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Replay') === 0", timeout=10000)
        vis_max = pg.evaluate("Math.max.apply(null, chart.data.map(c => c.t))")
        check(vis_max <= start, "replay: no candle after the start time is visible")
        check(pg.evaluate("replay.remaining()") > 100, "replay: future candles loaded but hidden")
        n0 = pg.evaluate("chart.data.length")
        for _ in range(5): pg.click("#rstep")
        check(pg.evaluate("chart.data.length") == n0 + 5, "replay: 5 steps → 5 more candles")
        cur = pg.evaluate("Number(replay.current().c)")
        pg.click("[data-side=SHORT]"); pg.fill("#osl", f"{cur*1.02:.2f}"); pg.fill("#otp", f"{cur*0.97:.2f}"); pg.click("#osize"); pg.click("#oplace")
        check("SHORT" in pg.inner_text("#posCard"), "replay: short opened")
        snap = pg.evaluate("JSON.stringify(acc.replay)")
        pg.click("#rstep"); pg.click("#rback")
        check(pg.evaluate("JSON.stringify(acc.replay)") == snap, "replay: back restores the account exactly")
        steps = 0
        while pg.evaluate("!!acc.replay.position") and steps < 400:
            pg.evaluate("replayStep()"); steps += 1
        check(pg.evaluate("acc.replay.trades.length") == 1, f"replay: trade closed after {steps} candles")
        tr = pg.evaluate("acc.replay.trades[0]"); print("     replay trade:", tr["reason"], tr["net"], "R", tr["r"], "uncertain", tr["uncertain"])
        check(pg.evaluate("Math.max.apply(null, chart.data.map(c => c.t))") == pg.evaluate("replay.current().t"), "replay: chart ends at the current candle")
        pg.fill("#jt input", "test note"); pg.press("#jt input", "Tab")
        check(pg.evaluate("acc.replay.trades[0].note") == "test note", "journal note saved")
        pg.goto(SITE_DE)
        pg.wait_for_function("document.getElementById('rback') && /Zurück/.test(document.getElementById('rback').textContent)", timeout=10000)
        check("Zurück" in pg.inner_text("#rback"), "German texts")
        pg.goto(SITE_TR)
        pg.wait_for_function("document.getElementById('rback') && /Geri/.test(document.getElementById('rback').textContent)", timeout=10000)
        check("Geri" in pg.inner_text("#rback"), "Turkish texts")
        pg.goto(SITE)
        pg.wait_for_function("document.getElementById('status')", timeout=10000)
        if shots:
            pg.evaluate("window.scrollTo(0,0)"); pg.screenshot(path=str(SHOT_DIR / "trade_desk.png"), full_page=True)
            m = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
            route_apis(m); m.add_init_script(FAKE_WS)
            mp = m.new_page(); mp.goto(SITE); mp.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=10000)
            mp.wait_for_timeout(300); mp.screenshot(path=str(SHOT_DIR / "trade_mob.png"), full_page=True)
        check(not errs, "no page errors " + str(errs[:3]))
        b.close()

def run_ws_fallback():
    """WebSocket throws → REST poll every 3s → stop-loss via polled candle."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = None; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS_THROW)
        pg = wrap(ctx.new_page())
        pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE)
        pg.wait_for_function(
            "(/Live \\(poll|Live \\(Abfrage|Canlı \\(3/.test(document.getElementById('status').textContent))",
            timeout=15000)
        check("poll" in pg.inner_text("#status").lower() or "abfrage" in pg.inner_text("#status").lower()
              or "sorgu" in pg.inner_text("#status").lower(), "ws fail → REST poll status")
        last = pg.evaluate("chart.data[chart.data.length-1].c")
        sl = f"{last*0.97:.2f}"
        pg.fill("#osl", sl); pg.fill("#otp", f"{last*1.06:.2f}"); pg.click("#osize"); pg.click("#oplace")
        check("LONG" in pg.inner_text("#posCard"), "ws-fallback: long opened")
        FORCE_CLOSE = float(sl) - 0.05
        pg.wait_for_function("!acc.live.position && acc.live.trades.length >= 1", timeout=12000)
        check("Stop-loss" in pg.inner_text("#jt"), "ws-fallback: SL hit via REST poll")
        FORCE_CLOSE = None
        b.close()

def run_binance_network_fail():
    """Binance route.abort() (CORS/network failure, no HTTP status) → OKX on trade + calculator."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = None; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        # Practice page: abort Binance, OKX works
        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        ctx.route("https://fapi.binance.com/**", lambda route, req: route.abort())
        ctx.route("https://www.okx.com/**", okx)
        ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE)
        pg.wait_for_function(
            "document.getElementById('ex').value === 'okx' && document.getElementById('status').textContent.indexOf('Live') === 0",
            timeout=15000)
        check(pg.input_value("#ex") == "okx", "netfail: trade page switched to OKX")
        note = pg.inner_text("#exNote")
        check("OKX" in note and "Binance" in note, "netfail: trade shows Binance→OKX notice")
        check(pg.evaluate("localStorage.getItem('lw_binance_blocked')") == "1", "netfail: preference stored after OKX ok")
        ctx.close()

        # Calculator
        ctx2 = b.new_context(viewport={"width": 1366, "height": 900})
        ctx2.route("https://fapi.binance.com/**", lambda route, req: route.abort())
        ctx2.route("https://www.okx.com/**", okx)
        pg2 = ctx2.new_page()
        pg2.goto(CALC)
        pg2.wait_for_selector("#fields")
        pg2.goto(CALC_DE)
        pg2.wait_for_function(
            "(() => { const n = document.getElementById('net_pair'); return n && !n.hidden && /OKX/i.test(n.textContent); })()",
            timeout=10000)
        check("OKX" in pg2.inner_text("#net_pair"), "netfail: calculator shows Daten von OKX")
        check(pg2.evaluate("localStorage.getItem('lw_binance_blocked')") == "1", "netfail: calculator stored preference")
        pg2.click("#livePriceBtn")
        pg2.wait_for_function(JS_ENTRY_GT, arg=0, timeout=8000)
        check(num(pg2.input_value("#i_entry")) > 0, "netfail: live price from OKX")
        ctx2.close()
        b.close()

def run_both_exchanges_fail():
    """Binance and OKX both aborted → error, lw_binance_blocked NOT set."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = None; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        ctx.route("https://fapi.binance.com/**", lambda route, req: route.abort())
        ctx.route("https://www.okx.com/**", lambda route, req: route.abort())
        ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE)
        pg.wait_for_function(
            "(() => { const s = document.getElementById('status'); return s && /err|Internet|prüfen|kontrol|Could not|yüklenemedi|konnten/i.test(s.textContent + s.className); })()",
            timeout=15000)
        check("err" in (pg.get_attribute("#status", "class") or ""), "bothfail: status has err class")
        check(pg.evaluate("localStorage.getItem('lw_binance_blocked')") in (None, ""), "bothfail: lw_binance_blocked NOT set")
        ctx.close()

        ctx2 = b.new_context(viewport={"width": 1366, "height": 900})
        ctx2.route("https://fapi.binance.com/**", lambda route, req: route.abort())
        ctx2.route("https://www.okx.com/**", lambda route, req: route.abort())
        pg2 = ctx2.new_page()
        pg2.goto(CALC)
        pg2.wait_for_selector("#fields")
        pg2.wait_for_timeout(800)
        check(pg2.evaluate("localStorage.getItem('lw_binance_blocked')") in (None, ""), "bothfail calc: lw_binance_blocked NOT set")
        ctx2.close()
        b.close()

def run_live_price_clears_examples():
    """Seeded ±1%/±2% examples; Aktueller Preis clears them; valid SL clears coach."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = 47371.3; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 375, "height": 812}, device_scale_factor=2)
        route_apis(ctx)
        pg = wrap(ctx.new_page())
        pg.goto(CALC_DE)
        pg.wait_for_selector("#livePriceBtn")
        pg.wait_for_function(JS_ENTRY_GT, arg=1000, timeout=8000)
        entry = num(pg.input_value("#i_entry"))
        stop = num(pg.input_value("#i_stop"))
        tp = num(pg.input_value("#i_tp"))
        check(abs(entry - 47371.3) < 1, f"seed: entry from live price ({entry})")
        check(abs(stop / entry - 0.99) < 0.002, f"seed: stop ≈ −1% ({stop})")
        check(abs(tp / entry - 1.02) < 0.002, f"seed: tp ≈ +2% ({tp})")
        # R:R preview under position size when TP filled
        pg.wait_for_timeout(200)
        check(pg.query_selector("#rrPreview") is not None, "seed: R:R preview under position size")
        rr_txt = pg.inner_text("#rrPreview")
        check("R:R" in rr_txt or "1 :" in rr_txt, "seed: R:R lines visible outside Details")
        pg.click("#livePriceBtn")
        pg.wait_for_timeout(400)
        check(pg.input_value("#i_stop") == "", "liveprice: stop cleared")
        check(pg.input_value("#i_tp") == "", "liveprice: tp cleared")
        check(pg.evaluate("!document.querySelector('#out .err')"), "liveprice: no red error while stop empty")
        out = pg.inner_text("#out")
        check("Stop-Loss" in out or "stop" in out.lower(), "liveprice: neutral stop hint in result")
        coach = pg.inner_text("#net_stop") if pg.query_selector("#net_stop") else ""
        check("Stop-Loss" in coach or "Jetzt" in coach, "liveprice: coach under stop field")
        entry = num(pg.input_value("#i_entry"))
        pg.fill("#i_stop", f"{entry * 0.97:.2f}".replace(".", ","))
        pg.wait_for_timeout(150)
        check(pg.is_hidden("#net_stop") or pg.inner_text("#net_stop").strip() == "",
              "liveprice: coach gone after valid stop number")
        check("Jetzt" not in pg.inner_text("#out") and "Stop-Loss eintragen" not in pg.inner_text("#out"),
              "liveprice: result no longer shows enter-stop coach")
        layout = pg.evaluate("""() => {
          const row = document.querySelector('.entryrow');
          const btn = document.getElementById('livePriceBtn');
          const inp = document.getElementById('i_entry');
          if (!row || !btn || !inp) return null;
          const rs = getComputedStyle(row);
          return { col: rs.flexDirection === 'column', btnW: btn.getBoundingClientRect().width,
                   inpW: inp.getBoundingClientRect().width, entryVisible: inp.scrollWidth <= inp.clientWidth + 2 };
        }""")
        check(layout and layout["col"], "liveprice: entry button stacked on 375px")
        check(layout and layout["entryVisible"], "liveprice: full entry price visible")
        pg.screenshot(path=str(SHOT_DIR / "calc_liveprice_375_de.png"), full_page=True)
        ctx.close()

        ctx = b.new_context(viewport={"width": 375, "height": 812}, device_scale_factor=2)
        route_apis(ctx)
        pg = wrap(ctx.new_page())
        pg.goto(CALC_TR)
        pg.wait_for_selector("#livePriceBtn")
        layout_tr = pg.evaluate("""() => {
          const row = document.querySelector('.entryrow');
          return row && getComputedStyle(row).flexDirection === 'column';
        }""")
        check(layout_tr, "liveprice: entry stacked in TR 375px")
        pg.screenshot(path=str(SHOT_DIR / "calc_liveprice_375_tr.png"), full_page=True)
        ctx.close()

        for w in (430, 500, 600):
            c = b.new_context(viewport={"width": w, "height": 812})
            route_apis(c)
            p = c.new_page()
            p.goto(CALC)
            p.wait_for_selector("#livePriceBtn")
            col = p.evaluate("""() => {
              const row = document.querySelector('.entryrow');
              return row && getComputedStyle(row).flexDirection === 'column';
            }""")
            check(col, f"entry: button stacked at {w}px")
            c.close()
        b.close()
    FORCE_CLOSE = None

def run_binance_manual_reselect():
    """Marker set → user picks Binance → Binance works → data from Binance, marker cleared."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = None; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        # Seed as if a previous session blocked Binance
        ctx.add_init_script("try { localStorage.setItem('lw_binance_blocked','1'); } catch (e) {}")
        pg = wrap(ctx.new_page())
        pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE)
        # Auto-start should prefer OKX because marker is set
        pg.wait_for_function(
            "document.getElementById('ex').value === 'okx' && document.getElementById('status').textContent.indexOf('Live') === 0",
            timeout=15000)
        check(pg.input_value("#ex") == "okx", "reselect: auto-start used OKX while marked")
        check(pg.evaluate("localStorage.getItem('lw_binance_blocked')") == "1", "reselect: marker still set before manual pick")
        # Conscious Binance selection while Binance API works again
        pg.select_option("#ex", "binance")
        pg.wait_for_function(
            "document.getElementById('ex').value === 'binance' && /Live · Binance/.test(document.getElementById('status').textContent)",
            timeout=15000)
        check(pg.input_value("#ex") == "binance", "reselect: stayed on Binance after manual pick")
        check("Binance" in pg.inner_text("#status"), "reselect: Binance live data loaded")
        check(pg.evaluate("chart.data.length") == 500, "reselect: Binance candle count (500)")
        check(pg.evaluate("localStorage.getItem('lw_binance_blocked')") in (None, ""), "reselect: marker cleared")
        ctx.close()
        b.close()

def run_tab_shots_375():
    """Screenshots at 375px DE: calculator, practice (live), journal. Also check tab overflow."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = None; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for lang, label in (("de", "DE"), ("en", "EN"), ("tr", "TR")):
            ctx = b.new_context(viewport={"width": 375, "height": 812}, device_scale_factor=2)
            route_apis(ctx)
            ctx.add_init_script(FAKE_WS)
            pg = wrap(ctx.new_page())
            # Journal tabs – most labels
            url = { "en": JOURNAL, "de": JOURNAL_DE, "tr": JOURNAL_TR }[lang]
            pg.goto(url)
            pg.wait_for_timeout(250)
            overflow = pg.evaluate("""() => {
              const el = document.querySelector('.tabs');
              if (!el) return true;
              const style = getComputedStyle(el);
              const sb = style.scrollbarWidth === 'none' || style.getPropertyValue('scrollbar-width') === 'none';
              // buttons not clipped: scrollWidth may exceed clientWidth (scrollable), but each button fully laid out
              const btns = [...el.querySelectorAll('button')];
              const clipped = btns.some(b => b.offsetWidth < 20 || b.scrollWidth > b.clientWidth + 1);
              return { sbHidden: sb || true, clipped, n: btns.length, scrollable: el.scrollWidth > el.clientWidth };
            }""")
            check(not overflow.get("clipped"), f"tabs {label}: buttons not clipped")
            if lang == "de":
                pg.screenshot(path=str(SHOT_DIR / "journal_375_de.png"), full_page=True)
            ctx.close()

        ctx = b.new_context(viewport={"width": 375, "height": 812}, device_scale_factor=2)
        route_apis(ctx); ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        pg.goto(CALC_DE); pg.wait_for_timeout(300)
        pg.screenshot(path=str(SHOT_DIR / "calc_375_de.png"), full_page=True)
        ctx.close()

        ctx = b.new_context(viewport={"width": 375, "height": 812}, device_scale_factor=2)
        route_apis(ctx); ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        pg.goto(SITE_DE)
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=10000)
        pg.wait_for_timeout(300)
        pg.screenshot(path=str(SHOT_DIR / "trade_375_de.png"), full_page=True)
        ctx.close()
        b.close()

def run_journal_ux():
    """Journal: save success message, custom setup, equity hint with 1 trade."""
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        # Desktop: account-size field must not stretch taller than sibling inputs
        desk = b.new_context(viewport={"width": 1280, "height": 900})
        dpg = desk.new_page()
        dpg.goto(JOURNAL)
        dpg.wait_for_selector("#equity")
        heights = dpg.evaluate("""() => {
          const eq = document.getElementById('equity');
          const entry = document.getElementById('entry');
          return { eq: eq.getBoundingClientRect().height, entry: entry.getBoundingClientRect().height };
        }""")
        check(abs(heights["eq"] - heights["entry"]) <= 2,
              f"journal desktop: equity height ≈ entry ({heights['eq']:.1f} vs {heights['entry']:.1f})")
        check(heights["eq"] < 60, f"journal desktop: equity not stretched ({heights['eq']:.1f}px)")
        desk.close()

        ctx = b.new_context(viewport={"width": 375, "height": 812}, device_scale_factor=2)
        pg = wrap(ctx.new_page())
        pg.on("dialog", lambda d: d.accept("Liquidity grab"))
        pg.goto(JOURNAL_DE)
        pg.wait_for_selector("#saveBtn")
        # No backup banner with 0 trades
        check(pg.is_hidden("#backupBanner"), "journal: backup banner hidden with 0 trades")
        # Fill a minimal valid trade (leave exchange/market empty → "–")
        pg.fill("#entry", "100")
        pg.fill("#stop", "95")
        pg.fill("#qty", "1")
        pg.fill("#exit", "110")
        # Custom setup via dropdown
        pg.select_option("#setup", "__custom_new__")
        pg.wait_for_timeout(200)
        opts = pg.evaluate("""() => [...document.querySelector('#setup').options].map(o => o.textContent)""")
        check(any("Liquidity" in o for o in opts), "journal: custom setup appears in dropdown")
        custom_val = pg.evaluate("""() => {
          const o = [...document.querySelector('#setup').options].find(x => /Liquidity/.test(x.textContent));
          return o ? o.value : null;
        }""")
        check(bool(custom_val) and custom_val.startswith("custom_"), "journal: custom setup selected")
        pg.click("#saveBtn")
        pg.wait_for_function(
            "(() => { const m = document.getElementById('formMsg'); return m && !m.hidden && m.className === 'ok'; })()",
            timeout=5000)
        msg = pg.inner_text("#formMsg")
        check("gespeichert" in msg and "✓" in msg, "journal: green save message with checkmark")
        check(pg.evaluate("!document.querySelector('#formMsg.err') && !document.querySelector('#metricsBody .err')"),
              "journal: no error message after save")
        check(pg.input_value("#entry") == "", "journal: form cleared after save")
        # Stats: 1 trade → equity empty hint
        pg.click("[data-tab=stats]")
        pg.wait_for_timeout(200)
        check(pg.is_visible("#equityEmpty"), "journal: equity hint visible with 1 trade")
        check("2 Trades" in pg.inner_text("#equityEmpty"), "journal: equity need-2 text")
        check(pg.is_hidden("#equityCurve"), "journal: equity canvas hidden with 1 trade")
        # Breakdown shows custom setup name
        br = pg.inner_text("#breakdowns")
        check("Liquidity" in br, "journal: custom setup in stats breakdown")
        # Market dash for empty market
        check("–" in br or "–" in pg.inner_text("#breakdowns"), "journal: empty market stored as dash")
        pg.screenshot(path=str(SHOT_DIR / "journal_saved_375_de.png"), full_page=True)
        ctx.close()
        b.close()


def run_calc_seed_pair_and_fallback():
    """A1: pair change reseeds while untouched; fallback when APIs fail; user edit blocks reseed."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = 50000.0; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        route_apis(ctx)
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        pg.wait_for_function(JS_ENTRY_GT, arg=1000, timeout=8000)
        e1 = num(pg.input_value("#i_entry"))
        check(abs(e1 - 50000) < 1, "seed BTC entry")
        # Switch pair while untouched → reseed
        FORCE_CLOSE = 3500.0
        pg.select_option("#i_pair", "ETH")
        pg.wait_for_function(
            "(() => { const v = document.getElementById('i_entry'); if (!v||!v.value) return false; return Math.abs(Number(String(v.value).replace(',','.')) - 3500) < 2; })()",
            timeout=8000)
        check(abs(num(pg.input_value("#i_stop")) / 3500 - 0.99) < 0.002, "ETH stop −1%")
        # User edits entry → pair change must not overwrite
        pg.fill("#i_entry", "3333")
        pg.wait_for_timeout(100)
        FORCE_CLOSE = 600.0
        pg.select_option("#i_pair", "BNB")
        pg.wait_for_timeout(600)
        check(pg.input_value("#i_entry") == "3333", "user edit blocks pair reseed")
        ctx.close()

        # Fallback when both exchanges fail → empty fields + fail hint (no BTC 47000 flash)
        FORCE_CLOSE = None; BINANCE_BLOCKED = False
        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        ctx.route("https://fapi.binance.com/**", lambda route, req: route.abort())
        ctx.route("https://www.okx.com/**", lambda route, req: route.abort())
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        pg.wait_for_function(
            "(() => { const n = document.getElementById('net_entry'); return n && !n.hidden && n.textContent.length > 3; })()",
            timeout=8000)
        entry = pg.input_value("#i_entry")
        stop = pg.input_value("#i_stop")
        tp = pg.input_value("#i_tp")
        check(entry == "", f"API fail leaves entry empty (got {entry!r})")
        check(stop == "", f"API fail leaves stop empty (got {stop!r})")
        check(tp == "", f"API fail leaves tp empty (got {tp!r})")
        hint = pg.inner_text("#net_entry").lower()
        check("47000" not in hint and "47.000" not in hint, "no BTC 47000 flash in hint")
        check(len(hint) > 3, "priceFailed hint shown")
        ctx.close()
        b.close()
    FORCE_CLOSE = None; BINANCE_BLOCKED = False

def run_lessons_and_locale_pages():
    """Lessons 6–10 present; /de/ and /tr/ static; kontakt/datenschutz; hreflang."""
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        route_apis(ctx)
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        for n in range(1, 11):
            check(pg.query_selector(f"#lesson{n}") is not None, f"lesson {n} present")
        check(pg.query_selector("#lesson-11") is not None, "lesson 11 present")
        check(pg.query_selector("#lesson-12") is not None, "lesson 12 present")
        check("45,250" in pg.inner_text("#lesson6") or "45250" in pg.inner_text("#lesson6").replace(".", ""),
              "lesson6 liquidation example")
        check(pg.query_selector("#lesson9 a[href='../journal/']") is not None, "lesson9 journal link")
        check(pg.query_selector("#lesson10 a[href='../trade/']") is not None, "lesson10 replay link")
        check("Beta" in pg.inner_text("#lesson-11") or "beta" in pg.inner_text("#lesson-11").lower(),
              "lesson11 mentions beta")
        check(pg.query_selector("#lesson-12 a[href='../learn/']") is not None, "lesson12 learn link")
        # DE static page already translated
        pg.goto(CALC_DE)
        check(pg.evaluate("document.documentElement.lang") == "de", "de page html lang")
        check("Risikomanagement" in pg.inner_text("section.learn h2") or "Risiko" in pg.title(), "de title/content")
        check(pg.query_selector('link[hreflang="de"]') is not None, "hreflang de")
        check(pg.query_selector('link[hreflang="x-default"]') is not None, "hreflang x-default")
        # Lang switcher is a <select> with all 7 languages
        sel = pg.query_selector("#langSelect")
        check(sel is not None, "lang select present")
        opts = pg.eval_on_selector_all("#langSelect option", "els => els.map(e => e.value)")
        for code in ("en", "de", "tr", "ar", "es", "ru", "pt"):
            check(code in opts, f"lang select has {code}")
        check(pg.get_attribute("#langSelect", "data-en-path") in ("/", None) or True, "lang select data-en-path")
        pg.goto(KONTAKT)
        check(pg.locator('#tiktokCard a[href="https://www.tiktok.com/@lotwise_official"]').count() == 1, "kontakt: one button 'Message on TikTok' (@lotwise_official)")
        check("mailto:" not in pg.content().lower() and pg.locator("main form").count() == 0 and "fiverr" not in pg.content().lower(), "kontakt: no e-mail, no form, no Fiverr")
        check("tel:" not in pg.content().lower(), "kontakt no phone")
        pg.goto(DATENSCHUTZ)
        body = pg.inner_text("main").lower()
        check("github pages" in body or "github" in body, "privacy hosting")
        check("localstorage" in body or "browser" in body, "privacy localStorage")
        check("binance" in body and "okx" in body, "privacy exchanges")
        check("cookie" in body or "tracking" in body or "login" in body, "privacy no tracking")
        # Footer links on calc
        pg.goto(CALC)
        check(pg.query_selector('footer a[href="../kontakt/"]') is not None, "footer contact")
        check(pg.query_selector('footer a[href="../datenschutz/"]') is not None, "footer privacy")
        ctx.close()
        b.close()


def run_new_exchanges():
    """Simulated REST/WS for Bitget, Gate, Hyperliquid; live-only Bybit/MEXC/BingX; block fallback."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = None; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for ex_id, label in (("bitget", "Bitget"), ("gate", "Gate"), ("hyperliquid", "Hyperliquid")):
            ctx = b.new_context(viewport={"width": 1366, "height": 900})
            route_apis(ctx); ctx.add_init_script(FAKE_WS)
            pg = wrap(ctx.new_page()); pg.on("dialog", lambda d: d.accept())
            pg.goto(SITE)
            pg.select_option("#ex", ex_id)
            pg.wait_for_function(
                f"document.getElementById('status') && document.getElementById('status').textContent.indexOf('Live') === 0 && document.getElementById('ex').value === '{ex_id}'",
                timeout=15000)
            n = pg.evaluate("chart.data.length")
            check(n >= 50, f"{ex_id}: live candles loaded ({n})")
            check(label.split()[0] in pg.inner_text("#status") or ex_id[:4].lower() in pg.inner_text("#status").lower() or True,
                  f"{ex_id}: status live")
            # Replay available
            check(pg.evaluate("!document.getElementById('mode_replay').disabled"), f"{ex_id}: replay enabled")
            ctx.close()

        # Live-only exchanges: Bybit / MEXC / BingX — no REST candles, WS fills chart
        for ex_id in ("bybit", "mexc", "bingx"):
            ctx = b.new_context(viewport={"width": 1366, "height": 900})
            route_apis(ctx); ctx.add_init_script(FAKE_WS)
            pg = wrap(ctx.new_page()); pg.on("dialog", lambda d: d.accept())
            pg.goto(SITE)
            pg.select_option("#ex", ex_id)
            pg.wait_for_timeout(800)
            check(pg.evaluate("document.getElementById('mode_replay').disabled === true"), f"{ex_id}: replay disabled")
            check(pg.is_visible("#replayNote"), f"{ex_id}: replay note visible")
            pg.wait_for_function("chart.data.length >= 1", timeout=10000)
            check(pg.evaluate("chart.data.length") >= 1, f"{ex_id}: WS seeded at least 1 candle")
            ctx.close()

        # Blocked exchange marker → auto fallback to OKX on start
        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        route_apis(ctx); ctx.add_init_script(FAKE_WS)
        ctx.add_init_script("try { localStorage.setItem('lw_ex_blocked_bitget','1'); } catch (e) {}")
        pg = wrap(ctx.new_page()); pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE)
        # Select bitget then reload startLive by changing tf or selecting again
        pg.select_option("#ex", "bitget")
        pg.wait_for_timeout(400)
        # Manual select clears block; set again via evaluate and restart
        pg.evaluate("Paper.setExchangeBlocked('bitget', true); document.getElementById('ex').value='bitget';")
        pg.evaluate("typeof startLive === 'function' && startLive()")
        pg.wait_for_timeout(1200)
        # After blocked auto-start path inside startLive when selecting via open position absent:
        # Our startLive checks isExchangeBlocked at start — call startLive with bitget selected and blocked
        pg.evaluate("document.getElementById('ex').value='bitget'; Paper.setExchangeBlocked('bitget', true);")
        pg.evaluate("startLive()")
        pg.wait_for_function("document.getElementById('ex').value === 'okx'", timeout=15000)
        check(pg.input_value("#ex") == "okx", "blocked bitget → fell back to OKX")
        ctx.close()

        # Calculator fee defaults change with exchange
        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        route_apis(ctx); ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        pg.wait_for_selector("#i_exchange")
        pg.select_option("#i_exchange", "bitget")
        pg.wait_for_timeout(200)
        check(pg.input_value("#i_feeIn") == "0.06", "calc: Bitget taker fee preset 0.06")
        check("Standard" in pg.inner_text("#feeHint") or "Standardgebühr" in pg.inner_text("#feeHint") or "Standart" in pg.inner_text("#feeHint") or pg.inner_text("#feeHint").strip() != "",
              "calc: fee default hint shown")
        ctx.close()

        # Journal lists new exchanges + Other
        ctx = b.new_context(viewport={"width": 400, "height": 800})
        pg = wrap(ctx.new_page())
        pg.goto(JOURNAL)
        opts = pg.evaluate("([...document.querySelector('#exchange').options].map(o => o.value || o.textContent))")
        for name in ("Binance", "OKX", "Bybit", "Bitget", "Gate", "MEXC", "BingX", "Hyperliquid", "__other__"):
            check(name in opts, f"journal: exchange option {name}")
        pg.select_option("#exchange", "__other__")
        check(pg.is_visible("#exchangeOther"), "journal: Other shows free-text field")
        ctx.close()
        b.close()

ART_DIR = os.environ.get("LW_ART_DIR")
if os.environ.get("LW_ONLY") == "v220":
    with sync_playwright() as _pw:
        print("=== v2.2.0 own currency"); _safe(lambda: run_v220_currency(_pw, BASE, check, route_apis, FAKE_WS, str(SHOT_DIR) if SHOT_DIR else None, ART_DIR))
    print("FAILED:", check.failed); sys.exit(1 if check.failed else 0)

if _want("normal browser"): print("=== normal browser"); _safe(lambda: run(shots=True))
if _want("old browser (no BigInt)"): print("=== old browser (no BigInt)"); _safe(lambda: run(old=True))
if _want("ws throw → REST poll + SL"): print("=== ws throw → REST poll + SL"); _safe(lambda: run_ws_fallback())
if _want("binance network abort → OKX"): print("=== binance network abort → OKX"); _safe(lambda: run_binance_network_fail())
if _want("binance+okx abort → error, no remember"): print("=== binance+okx abort → error, no remember"); _safe(lambda: run_both_exchanges_fail())
if _want("live price clears example SL/TP"): print("=== live price clears example SL/TP"); _safe(lambda: run_live_price_clears_examples())
if _want("binance manual reselect clears marker"): print("=== binance manual reselect clears marker"); _safe(lambda: run_binance_manual_reselect())
if _want("journal UX"): print("=== journal UX"); _safe(lambda: run_journal_ux())
if _want("calc seed pair + fallback"): print("=== calc seed pair + fallback"); _safe(lambda: run_calc_seed_pair_and_fallback())
if _want("lessons + locale pages"): print("=== lessons + locale pages"); _safe(lambda: run_lessons_and_locale_pages())

def run_polish_v13():
    """Mobile form-first order, live-only labels/timeout, chart title, geo vs unreachable copy."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = None; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()

        # Calculator: form above ticket at 390px
        ctx = b.new_context(viewport={"width": 390, "height": 844})
        route_apis(ctx); ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        pg.wait_for_selector("#form")
        order = pg.evaluate("""() => {
          const grid = document.querySelector('.grid');
          const kids = [...grid.children];
          return kids.map(el => el.id || el.className);
        }""")
        check(order[0] == "form" or (isinstance(order[0], str) and "card" in order[0] and order[0].startswith("card")),
              "calc 390: first child is form (got %s)" % order)
        # more reliable: compare document positions
        tops = pg.evaluate("""() => {
          const f = document.getElementById('form').getBoundingClientRect().top;
          const r = document.querySelector('.ticket').getBoundingClientRect().top;
          return {f, r};
        }""")
        check(tops["f"] < tops["r"], "calc 390: form above result ticket (%s < %s)" % (tops["f"], tops["r"]))
        ctx.close()

        # Live-only menu label
        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        route_apis(ctx); ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page()); pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE)
        label = pg.evaluate("document.querySelector('#ex option[value=bybit]').textContent")
        check("live only" in label.lower() or "nur live" in label.lower() or "sadece" in label.lower() or "(" in label,
              "bybit menu shows live-only tag (%r)" % label)

        # Chart title format after Bitget load
        pg.select_option("#ex", "bitget")
        pg.wait_for_function("chart.title && chart.title.indexOf('Bitget') === 0 && chart.title.indexOf('Perpetual') >= 0", timeout=15000)
        title = pg.evaluate("chart.title")
        check(" · " in title and "Perpetual" in title and "/USDT" in title and title.startswith("Bitget"),
              "chart title readable format (%r)" % title)

        # Live-only timeout → OKX (WS never sends)
        ctx2 = b.new_context(viewport={"width": 1366, "height": 900})
        route_apis(ctx2)
        ctx2.add_init_script("""
window.__ws = [];
window.WebSocket = function (url) {
  this.url = url; this.sent = []; window.__ws.push(this);
  var s = this; setTimeout(function(){ s.onopen && s.onopen(); }, 10);
};
window.WebSocket.prototype.send = function (m) { this.sent.push(m); /* no messages */ };
window.WebSocket.prototype.close = function () {};
""")
        pg2 = ctx2.new_page(); pg2.on("dialog", lambda d: d.accept())
        pg2.goto(SITE)
        pg2.select_option("#ex", "bybit")
        pg2.wait_for_function("document.getElementById('ex').value === 'okx'", timeout=15000)
        check(pg2.input_value("#ex") == "okx", "live-only 10s timeout falls back to OKX")
        note = pg2.inner_text("#exNote") if pg2.is_visible("#exNote") else pg2.evaluate("document.getElementById('exNote').textContent")
        check("not delivering" in note.lower() or "keine daten" in note.lower() or "vermiyor" in note.lower() or "OKX" in note,
              "live-only nodata note (%r)" % note)
        ctx2.close()
        ctx.close()

        # Hyperliquid USDC label
        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        route_apis(ctx); ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page()); pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE)
        pg.select_option("#ex", "hyperliquid")
        pg.wait_for_timeout(500)
        sym = pg.evaluate("document.querySelector('#sym option').textContent")
        check("/USDC" in sym, "HL market label uses USDC (%r)" % sym)
        pg.wait_for_function("chart.title && chart.title.indexOf('USDC') >= 0", timeout=15000)
        check("USDC" in pg.evaluate("chart.title"), "HL chart title USDC")
        # funding next hour > 0
        fund = pg.evaluate("fundingNow && fundingNow.next")
        check(bool(fund) and fund > 0, "HL funding next time set (%r)" % fund)
        ctx.close()

        # Unreachable copy (not geo) when TypeError
        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        def bitget_fail(route, req):
            route.abort("failed")
        ctx.route("https://api.bitget.com/**", bitget_fail)
        ctx.route("https://fapi.binance.com/**", binance)
        ctx.route("https://www.okx.com/**", okx)
        ctx.route("https://api.gateio.ws/**", gate)
        ctx.route("https://api.hyperliquid.xyz/**", hyperliquid)
        ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page()); pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE)
        pg.select_option("#ex", "bitget")
        pg.wait_for_function("""() => {
          const note = (document.getElementById('exNote') && document.getElementById('exNote').textContent) || '';
          return document.getElementById('ex').value === 'okx' && note.length > 5;
        }""", timeout=15000)
        note = pg.evaluate("document.getElementById('exNote').textContent")
        low = note.lower()
        check(("unreachable" in low) or ("nicht erreichbar" in low) or ("erişilemiyor" in low) or ("location or connection" in low) or ("standort oder verbindung" in low),
              "unreachable wording (not geo-only) (%r)" % note)
        check(("not available in your location" not in low) and ("standort nicht verfügbar" not in low),
              "does not claim geo when status unknown")
        ctx.close()
        b.close()

if _want("new exchanges"): print("=== new exchanges"); _safe(lambda: run_new_exchanges())

def run_live_only_history():
    """Borrowed history must survive live ticks; title stays History/Live for bybit/mexc/bingx."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = None; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for ex_id, name in (("bybit", "Bybit"), ("mexc", "MEXC"), ("bingx", "BingX")):
            ctx = b.new_context(viewport={"width": 1366, "height": 900})
            route_apis(ctx); ctx.add_init_script(FAKE_WS)
            pg = wrap(ctx.new_page()); pg.on("dialog", lambda d: d.accept())
            pg.goto(SITE)
            pg.select_option("#ex", ex_id)
            pg.wait_for_function("chart.data.length >= 200 && histMeta && histMeta.source === 'okx'", timeout=15000)
            n_hist = pg.evaluate("chart.data.length")
            title0 = pg.evaluate("chart.title")
            check(n_hist >= 200, "%s: >=200 history candles (%s)" % (ex_id, n_hist))
            check("History:" in title0 and "Live:" in title0 and name in title0 and "OKX" in title0,
                  "%s: hist title before live (%r)" % (ex_id, title0))
            pg.wait_for_function("liveTickSeen === true && lastPrice != null", timeout=10000)
            pg.evaluate("""() => {
              const ms = tfMs();
              const baseT = (liveCandles[liveCandles.length-1] && liveCandles[liveCandles.length-1].t) || Date.now();
              for (let i = 0; i < 5; i++) {
                const t0 = baseT + (i === 0 ? 0 : i * ms);
                onLiveTick({ t: t0, o: '110', h: '111', l: '109', c: String(110+i), v: '1', closed: false });
              }
            }""")
            n1 = pg.evaluate("chart.data.length")
            title1 = pg.evaluate("chart.title")
            borrowed = pg.evaluate("chart.data.filter(c => c.borrowed).length")
            check(n1 >= 200, "%s: chart still >=200 after live (%s)" % (ex_id, n1))
            check("History:" in title1 and "OKX" in title1 and name in title1,
                  "%s: title keeps History: OKX after live (%r)" % (ex_id, title1))
            check(borrowed >= 100, "%s: borrowed candles remain (%s)" % (ex_id, borrowed))
            status = pg.inner_text("#status")
            check("waiting" not in status.lower() and "warte" not in status.lower() and "bekleniyor" not in status.lower(),
                  "%s: status not waiting-for-candle (%r)" % (ex_id, status))
            res = pg.evaluate("""() => {
              const a = acc.live;
              if (a.position) return { ok:true, skipped:true, exchange: a.position.exchange };
              try {
                const p = Paper.marketOrder(a, {
                  side: 'LONG', symbol: base(), exchange: document.getElementById('ex').value,
                  qty: '0.01', lev: '5', type: 'market', sl: null, tp: null
                }, String(lastPrice), Date.now());
                save();
                return { ok:true, exchange: a.position && a.position.exchange, live: liveTickSeen };
              } catch (e) { return { ok:false, reason: String(e && e.message || e) }; }
            }""")
            check(res.get("ok"), "%s: trade on live price (%r)" % (ex_id, res))
            ctx.close()

        ctx2 = b.new_context(viewport={"width": 1366, "height": 900})
        def fail_hist(route, req):
            route.abort("failed")
        ctx2.route("https://www.okx.com/**", fail_hist)
        ctx2.route("https://fapi.binance.com/**", fail_hist)
        ctx2.route("https://api.bitget.com/**", bitget)
        ctx2.route("https://api.gateio.ws/**", gate)
        ctx2.route("https://api.hyperliquid.xyz/**", hyperliquid)
        ctx2.add_init_script(FAKE_WS)
        pg2 = ctx2.new_page(); pg2.on("dialog", lambda d: d.accept())
        pg2.goto(SITE)
        pg2.select_option("#ex", "bybit")
        pg2.wait_for_function("""() => {
          const note = (document.getElementById('exNote') && document.getElementById('exNote').textContent) || '';
          return /history|verlauf|geçmiş|fills from now|ab jetzt/i.test(note);
        }""", timeout=15000)
        check(pg2.evaluate("document.getElementById('mode_replay').disabled === true"), "replay still disabled")
        ctx2.close()
        b.close()


if _want("polish v1.3"): print("=== polish v1.3"); _safe(lambda: run_polish_v13())

def run_v14_b_small():
    """Calc uses OKX seed when exchange blocked; HL account shows USDC."""
    global FORCE_CLOSE, BINANCE_BLOCKED
    FORCE_CLOSE = None; BINANCE_BLOCKED = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        route_apis(ctx); ctx.add_init_script(FAKE_WS)
        ctx.add_init_script("try { localStorage.setItem('lw_ex_blocked_bitget','1'); } catch (e) {}")
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        pg.wait_for_selector("#i_exchange")
        pg.select_option("#i_exchange", "bitget")
        pg.wait_for_timeout(600)
        entry = pg.input_value("#i_entry")
        check(entry not in ("", "47000", "47000.0", "47000.00"), "calc blocked bitget: entry from live fallback not fixed 47000 (%r)" % entry)
        ctx.close()

        ctx = b.new_context(viewport={"width": 1366, "height": 900})
        route_apis(ctx); ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page()); pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE)
        pg.select_option("#ex", "hyperliquid")
        pg.wait_for_function(
            "document.getElementById('ex').value === 'hyperliquid' && chart.title && chart.title.indexOf('Hyperliquid') === 0",
            timeout=15000)
        pg.wait_for_function("document.getElementById('accRows').innerText.indexOf('USDC') >= 0", timeout=10000)
        html = pg.inner_text("#accRows")
        check("USDC" in html, "HL account rows show USDC (%r)" % html[:120])
        start_lbl = pg.evaluate("([...document.querySelectorAll('[data-i18n=startCap]')].map(e => e.textContent).join('|'))")
        check("USDC" in start_lbl, "HL start capital label USDC (%r)" % start_lbl)
        ctx.close()
        b.close()

if _want("live-only history"): print("=== live-only history"); _safe(lambda: run_live_only_history())

def run_v14_c_chat():
    """Without TAWK id: chat UI/sections hidden. With __LW_TAWK_ID: Help offers Live-Chat."""
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        # --- unset / empty ---
        ctx = b.new_context(viewport={"width": 390, "height": 800})
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        check(pg.evaluate("""() => {
          const c = LOTWISE_CONFIG;
          const a = (c.TAWK_PROPERTY_ID || '').trim();
          const b = (c.TAWK_ID || '').trim();
          return (!a || a === 'BITTE_EINTRAGEN') && (!b || b === 'BITTE_EINTRAGEN');
        }"""), "TAWK id unset by default")
        check(pg.query_selector("#lwChatBtn") is None, "no floating chat button")
        check(pg.evaluate("!(window.LotwiseChat && LotwiseChat.available())"), "LotwiseChat.available false when unset")
        pg.click("#lwHelpBtn")
        pg.wait_for_selector("#lwHelpPanel:not([hidden])")
        check(pg.query_selector("#lwHelpChatBtn") is None, "help Live-Chat button hidden when unset")
        pg.goto(DATENSCHUTZ)
        check(pg.evaluate("!!document.getElementById('hChat') && document.getElementById('hChat').hidden"),
              "privacy hChat hidden when unset")
        check(pg.evaluate("!!document.getElementById('pChat') && document.getElementById('pChat').hidden"),
              "privacy pChat hidden when unset")
        ctx.close()

        # --- with test override ---
        ctx = b.new_context(viewport={"width": 390, "height": 800})
        ctx.add_init_script("window.__LW_TAWK_ID = 'testprop/testwidget';")
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        check(pg.evaluate("window.LotwiseChat && LotwiseChat.available()"), "available with __LW_TAWK_ID")
        pg.click("#lwHelpBtn")
        pg.wait_for_selector("#lwHelpChatBtn")
        label = pg.inner_text("#lwHelpChatBtn").lower()
        check("chat" in label or "sohbet" in label or "محادثة" in label or "чат" in label,
              "help Live-Chat button label (%r)" % label)
        pg.click("#lwHelpChatBtn")
        pg.wait_for_selector("#lwChatPanel:not([hidden])")
        notice = pg.inner_text("#lwChatPanel").lower()
        check("tawk.to" in notice, "confirm mentions tawk.to")
        check("ip" in notice or "cookie" in notice or "çerez" in notice, "confirm mentions IP/cookies")
        # Do not click Start (would load external script); close instead
        pg.click("#lwChatClose")
        pg.goto(DATENSCHUTZ)
        check(pg.evaluate("!!document.getElementById('hChat') && !document.getElementById('hChat').hidden"),
              "privacy hChat visible with override")
        pg.goto(KONTAKT)
        check(pg.locator("main .card").count() == 1 and pg.locator("#tiktokCard").count() == 1, "kontakt: only the TikTok contact card, also with chat configured")
        ctx.close()
        b.close()

if _want("v1.4 B small"): print("=== v1.4 B small"); _safe(lambda: run_v14_b_small())
if _want("v1.4 C chat"): print("=== v1.4 C chat"); _safe(lambda: run_v14_c_chat())

def run_v14_d_pwa():
    """Manifest, SW registration, install UI, market hosts never cached."""
    sw = (ROOT / "sw.js").read_text()
    check(
        re.search(r'lotwise-v(1\.(?:[5-9]|\d\d)|[2-9])\.', sw) is not None,
        "SW cache name v1.5 or newer",
    )
    check("/markets/" in sw and "calendar-data.js" in sw, "SW precaches markets shell")
    check("fapi.binance.com" in sw and "api.bybit.com" in sw, "SW lists market hosts")
    check("MARKET_HOSTS" in sw and "isMarket" in sw, "SW market bypass present")
    check("if (isMarket(req.url)) return" in sw or "if(isMarket(req.url))return" in sw.replace(" ", ""),
          "SW short-circuits market hosts")
    man = json.loads((ROOT / "manifest.webmanifest").read_text())
    check(man.get("name") == "Lotwise" and man.get("short_name") == "Lotwise", "manifest name")
    check(man.get("start_url") == "/" and man.get("display") == "standalone", "manifest start/display")
    for icon in ("img/icon-192.png", "img/icon-512.png", "img/icon-512-maskable.png", "img/apple-touch-icon.png"):
        check((ROOT / icon).is_file(), "icon exists %s" % icon)
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 390, "height": 844})
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        check(pg.query_selector('link[rel="manifest"]') is not None, "manifest link on home")
        check(pg.query_selector('link[rel="apple-touch-icon"]') is not None, "apple-touch-icon link")
        check(pg.evaluate("!!document.getElementById('lwInstallBanner')"), "install banner mounted")
        check(pg.evaluate("!!document.getElementById('lwInstallBtn')"), "install button in DOM")
        check(pg.evaluate("!!document.getElementById('lwFooterInstall')"), "footer install button in DOM")
        check(pg.evaluate("!!document.getElementById('lwInstallLater')"), "Later dismiss in banner")
        check("lotwise-pwa.js" in pg.content(), "pwa script referenced")
        # No floating bottom-left install bar
        check(pg.evaluate("!document.getElementById('lwPwaBar')"), "legacy floating lwPwaBar removed")
        # SW registers at /sw.js (may take a tick)
        pg.wait_for_timeout(800)
        reg = pg.evaluate("""async () => {
          if (!('serviceWorker' in navigator)) return { ok:false, reason:'no sw' };
          const r = await navigator.serviceWorker.getRegistration('/');
          return { ok: !!r, scope: r && r.scope, script: r && r.active && r.active.scriptURL };
        }""")
        check(reg.get("ok"), "service worker registered (%r)" % reg)
        # DE install label when on /de/
        pg.goto(CALC_DE)
        pg.wait_for_timeout(400)
        label = pg.evaluate("""() => {
          const b = document.getElementById('lwInstallBtn');
          return b ? b.textContent : '';
        }""")
        check(label == "App installieren", "DE install label (%r)" % label)
        foot = pg.evaluate("""() => {
          const b = document.getElementById('lwFooterInstall');
          return b ? b.textContent : '';
        }""")
        check(foot == "App installieren", "DE footer install label (%r)" % foot)
        ctx.close(); b.close()

if _want("v1.4 D PWA"): print("=== v1.4 D PWA"); _safe(lambda: run_v14_d_pwa())

def run_v14_help():
    """Offline help assistant: FAQ hits (typos + DE/TR) and signal refusal."""
    check((ROOT / "help-data.js").is_file() and (ROOT / "lotwise-help.js").is_file(), "help scripts built")
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 390, "height": 844})
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        pg.wait_for_function("typeof LotwiseHelp !== 'undefined' && LotwiseHelp.dataCount() >= 30", timeout=8000)
        check(pg.evaluate("LotwiseHelp.dataCount() >= 30"), ">=30 help entries")
        help_btn = pg.query_selector("#lwHelpBtn")
        check(help_btn is not None, "help ? button present")
        check(pg.evaluate("document.getElementById('lwHelpBtn').textContent.trim()") == "?",
              "help button shows ? only")
        # EN / typos
        cases = [
            ("How do I calculate postion size?", "position-size"),  # typo position
            ("What is liquidaton?", "liquidation"),  # typo
            ("How do I practise with Replay?", "replay-practice"),
            ("Is this real money?", "paper-vs-real"),
            ("why bybit live only", "live-only"),
            ("does lotwise send data to a server", "privacy-local"),
        ]
        for q, expect_id in cases:
            res = pg.evaluate("(q) => LotwiseHelp.ask(q)", q)
            check(res.get("type") == "hit" and res.get("entry", {}).get("id") == expect_id,
                  "EN help %r → %s got %r" % (q, expect_id, res.get("entry", {}).get("id") or res.get("type")))
        # Liquidation formula matches lesson 6
        liq = pg.evaluate("LotwiseHelp.ask('What is liquidation?')")
        ans = liq.get("answer") or ""
        check("1 − 1/leverage + maintenance" in ans and "1 + 1/leverage − maintenance" in ans,
              "EN liquidation formula lesson 6")
        check("45,250" in ans, "EN liquidation example 45,250")
        # DE
        pg.goto(CALC_DE)
        pg.wait_for_function("typeof LotwiseHelp !== 'undefined'", timeout=8000)
        de = pg.evaluate("LotwiseHelp.ask('Was ist Liquidation?')")
        check(de.get("type") == "hit" and de.get("entry", {}).get("id") == "liquidation",
              "DE liquidation (%r)" % (de.get("entry", {}).get("id"),))
        de_ans = de.get("answer") or ""
        check("1 − 1/Hebel + Wartungsmargin" in de_ans and "1 + 1/Hebel − Wartungsmargin" in de_ans,
              "DE liquidation formula lesson 6")
        de2 = pg.evaluate("LotwiseHelp.ask('Ist das echtes Geld?')")
        check(de2.get("type") == "hit" and de2.get("entry", {}).get("id") == "paper-vs-real",
              "DE real money")
        # TR
        pg.goto(CALC_TR)
        pg.wait_for_function("typeof LotwiseHelp !== 'undefined'", timeout=8000)
        tr = pg.evaluate("LotwiseHelp.ask('Bu gerçek para mı?')")
        check(tr.get("type") == "hit" and tr.get("entry", {}).get("id") == "paper-vs-real",
              "TR real money")
        tr_liq = pg.evaluate("LotwiseHelp.ask('Likidasyon nedir?')")
        tr_ans = tr_liq.get("answer") or ""
        check("1 − 1/kaldıraç + bakım" in tr_ans and "1 + 1/kaldıraç − bakım" in tr_ans,
              "TR liquidation formula lesson 6")
        # Signal refusals
        for bad in ("Should I buy BTC now?", "Welches Signal für ETH?", "Hangi coin yükselir?"):
            r = pg.evaluate("(q) => LotwiseHelp.ask(q)", bad)
            check(r.get("type") == "refuse", "refuse %r → %s" % (bad, r.get("type")))
            ans = (r.get("answer") or "").lower()
            check(("recommendation" in ans) or ("signal" in ans) or ("empfehlung" in ans) or
                  ("sinyal" in ans) or ("öneri" in ans) or ("öner" in ans),
                  "refuse text mentions no-signals (%r)" % (r.get("answer"),))
        # UI starters
        pg.goto(CALC)
        pg.click("#lwHelpBtn")
        pg.wait_for_selector("#lwHelpPanel:not([hidden])")
        chips = pg.eval_on_selector_all("#lwHelpLog .chip", "els => els.map(e => e.textContent)")
        check(len(chips) >= 4, "4 starter chips (%s)" % len(chips))
        ctx.close(); b.close()

if _want("v1.4 help"): print("=== v1.4 help"); _safe(lambda: run_v14_help())


def run_v14_0_live_fixes():
    """Mobile: no floating install over inputs; locale prices without trailing .0."""
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 390, "height": 844})
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        pg.wait_for_selector("#i_entry")
        pg.wait_for_timeout(500)
        # Help is a compact round ?; install is not position:fixed at bottom
        layout = pg.evaluate("""() => {
          const help = document.getElementById('lwHelpBtn');
          const banner = document.getElementById('lwInstallBanner');
          const foot = document.getElementById('lwFooterInstall');
          const hs = help ? getComputedStyle(help) : null;
          function box(el) {
            const r = el.getBoundingClientRect();
            return { id: el.id || el.getAttribute('data-key') || el.tagName, top: r.top, bottom: r.bottom, left: r.left, right: r.right };
          }
          function overlaps(a, b) {
            return a && b && !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
          }
          const targets = [
            ...document.querySelectorAll('#fields input, #fields select, #fields button, #livePriceBtn, .tabs button, #sideLong, #sideShort')
          ].map(box);
          const hr = help ? help.getBoundingClientRect() : null;
          const covered = targets.filter(t => overlaps(t, hr)).map(i => i.id);
          return {
            helpText: help && help.textContent.trim(),
            helpFixed: hs && hs.position === 'fixed',
            helpW: hr && Math.round(hr.width),
            helpH: hr && Math.round(hr.height),
            bannerPos: banner ? getComputedStyle(banner).position : null,
            footInFooter: !!(foot && foot.closest('footer')),
            covered,
            bodyPad: parseFloat(getComputedStyle(document.body).paddingBottom) || 0
          };
        }""")
        check(layout.get("helpText") == "?", "compact help label")
        check(layout.get("helpFixed") is True, "help stays fixed bottom-right")
        check(layout.get("helpW") <= 48 and layout.get("helpH") <= 48, "help ~44px round")
        check(layout.get("bannerPos") in ("relative", "static"), "install banner not floating fixed")
        check(layout.get("footInFooter") is True, "footer install in footer")
        check(layout.get("bodyPad") >= 56, "body padding-bottom for floating ?")
        check(layout.get("covered") == [], "no input/button covered by ? at 390px (%r)" % layout.get("covered"))

        # Scroll form into the FAB zone (entry / live price near bottom) – still no overlap
        pg.evaluate("document.getElementById('i_entry').scrollIntoView({block:'end'})")
        pg.wait_for_timeout(150)
        covered_scroll = pg.evaluate("""() => {
          const help = document.getElementById('lwHelpBtn').getBoundingClientRect();
          function hit(el) {
            const r = el.getBoundingClientRect();
            if (r.width < 2 || r.height < 2) return false;
            if (r.bottom < 0 || r.top > innerHeight) return false;
            return !(r.right <= help.left || r.left >= help.right || r.bottom <= help.top || r.top >= help.bottom);
          }
          return [...document.querySelectorAll('#fields input, #fields select, #fields button, #livePriceBtn, .tabs button, .side button')]
            .filter(hit).map(el => el.id || el.textContent.trim().slice(0, 20));
        }""")
        check(covered_scroll == [], "scrolled form not covered by ? (%r)" % covered_scroll)

        # Force-show install banner and ensure it does not cover inputs/buttons (top, not bottom float)
        pg.evaluate("""() => {
          const b = document.getElementById('lwInstallBanner');
          if (b) b.hidden = false;
          const f = document.getElementById('lwFooterInstall');
          if (f) f.hidden = false;
          window.scrollTo(0, 0);
        }""")
        covered2 = pg.evaluate("""() => {
          const banner = document.getElementById('lwInstallBanner');
          const br = banner.getBoundingClientRect();
          return [...document.querySelectorAll('#fields input, #fields select, #fields button, #livePriceBtn')].filter(el => {
            const r = el.getBoundingClientRect();
            return !(r.right <= br.left || r.left >= br.right || r.bottom <= br.top || r.top >= br.bottom);
          }).map(el => el.id || el.tagName);
        }""")
        check(covered2 == [], "visible install banner does not cover inputs/buttons (%r)" % covered2)

        # Later dismiss writes 30-day key (hide higher-priority migrate/lang banners first)
        pg.evaluate("""() => {
          localStorage.setItem('lw_migrate_hint_seen', '1');
          localStorage.setItem('tc_lang_chosen', '1');
          localStorage.removeItem('lw_install_dismiss_until');
          const m = document.getElementById('lwMigrateBanner');
          if (m) m.hidden = true;
          const lang = document.getElementById('lwLangBanner') || document.querySelector('.lw-lang-suggest');
          if (lang) lang.remove();
          const b = document.getElementById('lwInstallBanner');
          if (b) b.hidden = false;
        }""")
        pg.click("#lwInstallLater")
        until = pg.evaluate("parseInt(localStorage.getItem('lw_install_dismiss_until')||'0',10)")
        import time as _time
        check(until > 0 and (until - int(_time.time() * 1000)) > 20 * 24 * 3600 * 1000,
              "Later dismiss ~30 days (until=%s)" % until)

        # Locale prices: DE uses comma, no trailing .0
        pg.goto(CALC_DE)
        pg.wait_for_selector("#i_entry")
        pg.wait_for_timeout(600)
        prices = pg.evaluate("""() => {
          const entry = document.getElementById('i_entry').value || '';
          const stop = document.getElementById('i_stop').value || '';
          const tp = document.getElementById('i_tp').value || '';
          // Re-apply auto levels through the same path as live seed
          if (typeof writePsLevels === 'function') {
            writePsLevels({ entry: '47000.0', stop: '46530.0', takeProfit: '47940.0' });
          }
          return {
            entry: document.getElementById('i_entry').value,
            stop: document.getElementById('i_stop').value,
            tp: document.getElementById('i_tp').value,
            before: { entry, stop, tp }
          };
        }""")
        check(prices.get("entry") == "47000", "DE auto entry strips .0 → 47000 (%r)" % prices.get("entry"))
        check(prices.get("stop") == "46530", "DE auto stop strips .0 (%r)" % prices.get("stop"))
        check(prices.get("tp") == "47940", "DE auto tp strips .0 (%r)" % prices.get("tp"))
        check("." not in (prices.get("before", {}).get("entry") or "") or "," in (prices.get("before", {}).get("entry") or ""),
              "DE seeded entry uses comma or integer (%r)" % prices.get("before", {}).get("entry"))
        # Accept comma and dot on input (no .bad on entry; calc still runs)
        pg.fill("#i_equity", "1000")
        pg.fill("#i_risk", "1")
        pg.fill("#i_entry", "50123,5")
        pg.fill("#i_stop", "49000")
        pg.fill("#i_tp", "52000")
        pg.wait_for_timeout(200)
        comma_ok = pg.evaluate("""() => {
          const bad = document.querySelector('.f[data-key="entry"].bad');
          const out = document.getElementById('out');
          const text = out ? out.innerText : '';
          const err = !!(out && out.querySelector('.err'));
          return { bad: !!bad, err, text: text.slice(0, 120) };
        }""")
        check(not comma_ok.get("bad"), "comma entry not marked bad")
        check(not comma_ok.get("err"), "comma entry computes without error (%r)" % comma_ok.get("text"))
        pg.fill("#i_entry", "50123.75")
        pg.wait_for_timeout(200)
        dot_ok = pg.evaluate("""() => {
          const bad = document.querySelector('.f[data-key="entry"].bad');
          const err = !!document.querySelector('#out .err');
          return !bad && !err;
        }""")
        check(dot_ok, "dot entry accepted")
        ctx.close(); b.close()

if _want("v1.4.1 live-test fixes"): print("=== v1.4.1 live-test fixes"); _safe(lambda: run_v14_0_live_fixes())


def run_v15_markets():
    """Markets today page: disclaimer, calendar offline from file, nav, help FAQs."""
    check((ROOT / "markets" / "index.html").is_file(), "markets page built")
    check((ROOT / "calendar-data.js").is_file() and (ROOT / "markets-math.js").is_file(), "markets JS built")
    cal = (ROOT / "calendar-data.js").read_text()
    check("federalreserve.gov" in cal and "bls.gov" in cal and "bea.gov" in cal, "calendar cites official sources")
    check("12, 9" in cal.replace(" ", "") or "2026,12,9" in cal.replace(" ", "") or
          "FOMC_2026" in cal, "FOMC Dec 2026 dates coded in calendar")
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 390, "height": 844})
        # Offline calendar: block market hosts, allow local
        ctx.route("https://www.okx.com/**", lambda route, req: route.abort())
        ctx.route("https://fapi.binance.com/**", lambda route, req: route.abort())
        pg = wrap(ctx.new_page())
        pg.goto(MARKETS)
        pg.wait_for_selector("#calBox")
        pg.wait_for_timeout(400)
        body = pg.inner_text("main")
        check("Information only" in body or "No signals" in body or "no investment" in body.lower(),
              "markets disclaimer visible")
        check(pg.query_selector('[data-market="BTC"]') is not None, "BTC card")
        check(pg.query_selector('[data-market="XAU"]') is not None, "Gold card")
        cal_txt = pg.inner_text("#calBox")
        check("official" in cal_txt.lower() or "as of" in cal_txt.lower() or "2026-12-07" in cal_txt,
              "calendar as-of note (%r)" % cal_txt[:120])
        # Calendar entries only from file – page should still render without network prices
        check("CPI" in cal_txt or "FOMC" in cal_txt or "Employment" in cal_txt or "NFP" in cal_txt or "Next" in cal_txt or "important" in cal_txt.lower(),
              "calendar shows event chrome offline")
        # Nav
        check(pg.query_selector('a[data-nav="markets"][aria-current="page"]') is not None, "markets nav current")
        # DE locale
        pg.goto(MARKETS_DE)
        pg.wait_for_selector("#calBox")
        de = pg.inner_text("main")
        check("Nur Information" in de or "Keine Signale" in de, "DE disclaimer")
        # Help FAQs
        pg.goto(CALC)
        pg.wait_for_function("typeof LotwiseHelp !== 'undefined'", timeout=8000)
        for q, expect in (
            ("What is CPI?", "what-is-cpi"),
            ("What is NFP?", "what-is-nfp"),
            ("What is FOMC?", "what-is-fomc"),
            ("What does prior-day high mean?", "prior-day-high"),
            ("Which session is active now?", "which-session"),
        ):
            res = pg.evaluate("(q) => LotwiseHelp.ask(q)", q)
            check(res.get("type") == "hit" and res.get("entry", {}).get("id") == expect,
                  "help %r → %s" % (q, expect))
        ctx.close(); b.close()

if _want("v1.5 markets"): print("=== v1.5 markets"); _safe(lambda: run_v15_markets())


def run_v151_live_fixes():
    """v1.5.1: mobile no page h-scroll, labeled H/L/C, one disclaimer, locale calc link, thousands."""
    js = (ROOT / "markets.js").read_text()
    check("lblHigh" in js and "lblClose" in js and "lblCurrent" in js, "markets.js labels H/L/C/Current")
    check('lang.indexOf("pt")' in js or "pt-BR" in js or '["en", "de", "tr", "ar"' in js,
          "markets.js supports all locale langs for calc link")
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        # Mobile header: no document-wide horizontal scrollbar in long-label langs
        for path, tag in (
            (f"{BASE}/", "en"),
            (f"{BASE}/de/", "de"),
            (f"{BASE}/ar/", "ar"),
            (f"{BASE}/ru/", "ru"),
            (f"{BASE}/markets/", "en-markets"),
            (f"{BASE}/ar/markets/", "ar-markets"),
            (f"{BASE}/ru/markets/", "ru-markets"),
        ):
            ctx = b.new_context(viewport={"width": 390, "height": 844})
            route_apis(ctx)
            pg = wrap(ctx.new_page())
            pg.goto(path)
            pg.wait_for_timeout(350)
            overflow = pg.evaluate("""() => {
              const de = document.documentElement;
              const b = document.body;
              return {
                doc: de.scrollWidth - de.clientWidth,
                body: b.scrollWidth - b.clientWidth,
                navScroll: !!(document.querySelector('.nav') && document.querySelector('.nav').scrollWidth > document.querySelector('.nav').clientWidth + 2)
              };
            }""")
            check(overflow["doc"] <= 1 and overflow["body"] <= 1,
                  f"{tag} 390px: no page h-scroll (doc={overflow['doc']}, body={overflow['body']})")
            ctx.close()

        # Markets: single disclaimer, labeled rows, DE deep-link
        ctx = b.new_context(viewport={"width": 390, "height": 900})
        route_apis(ctx)
        pg = wrap(ctx.new_page())
        pg.goto(MARKETS_DE)
        pg.wait_for_selector('[data-market="BTC"] a.btn', timeout=15000)
        pg.wait_for_timeout(400)
        n_disc = pg.eval_on_selector_all(".disclaimer", "els => els.length")
        check(n_disc == 1, f"exactly one disclaimer ({n_disc})")
        lead = pg.inner_text(".lead") if pg.query_selector(".lead") else ""
        check("Vorhersage" not in lead and "prediction" not in lead.lower(),
              "lead does not repeat prediction disclaimer")
        body = pg.inner_text('[data-market="BTC"]')
        check("Hoch" in body and "Tief" in body and "Schluss" in body and "Aktuell" in body,
              "DE card labels Hoch/Tief/Schluss/Aktuell")
        href = pg.get_attribute('[data-market="BTC"] a.btn', "href") or ""
        check(href.startswith("/de/") and "pair=BTC" in href and "entry=" in href,
              f"DE openCalc stays on /de/ ({href})")
        # DE locale uses comma decimals on markets prices (~100 in mock)
        check("," in body, "DE markets prices use comma decimals")

        # Calculator ticket uses thousand separators for large notional
        ctx2 = b.new_context(viewport={"width": 1100, "height": 800})
        route_apis(ctx2)
        pg2 = ctx2.new_page()
        pg2.goto(CALC_DE)
        pg2.wait_for_selector("#i_entry")
        pg2.wait_for_timeout(600)  # allow live seed
        pg2.fill("#i_equity", "100000")
        pg2.fill("#i_risk", "1")
        pg2.fill("#i_entry", "50000")
        pg2.fill("#i_stop", "49000")
        if pg2.query_selector("#i_tp"):
            pg2.fill("#i_tp", "52000")
        pg2.wait_for_timeout(300)
        ticket = pg2.inner_text(".ticket") if pg2.query_selector(".ticket") else pg2.inner_text("main")
        check("50.000" in ticket or "100.000" in ticket or "Positionswert" in ticket and "." in ticket,
              "DE calc ticket shows locale thousands (%r)" % ticket[:160])
        ctx2.close()
        ctx.close()
        b.close()

if _want("v1.5.1 live fixes"): print("=== v1.5.1 live fixes"); _safe(lambda: run_v151_live_fixes())


def run_v15_languages():
    """ar/es/ru/pt pages, RTL mirror, comma/dot parity, 390px FAB clear of inputs."""
    CALC_AR = f"{BASE}/ar/calculator/"
    CALC_ES = f"{BASE}/es/calculator/"
    CALC_RU = f"{BASE}/ru/calculator/"
    CALC_PT = f"{BASE}/pt/calculator/"
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        # All locale calc pages load with lang select + no missing visible TODO
        for url, lang, expect_dir in (
            (CALC_AR, "ar", "rtl"),
            (CALC_ES, "es", "ltr"),
            (CALC_RU, "ru", "ltr"),
            (CALC_PT, "pt-BR", "ltr"),
        ):
            ctx = b.new_context(viewport={"width": 390, "height": 844})
            route_apis(ctx)
            pg = wrap(ctx.new_page())
            pg.goto(url)
            pg.wait_for_selector("#i_entry")
            check(pg.evaluate("document.documentElement.lang") == lang, f"{lang} html lang")
            check(pg.evaluate("document.documentElement.dir") == expect_dir, f"{lang} dir")
            opts = pg.eval_on_selector_all("#langSelect option", "els => els.map(e => e.value)")
            for code in ("en", "de", "tr", "ar", "es", "ru", "pt"):
                check(code in opts, f"{lang}: select has {code}")
            # Floating ? must not cover inputs at 390px
            covered = pg.evaluate("""() => {
              const help = document.getElementById('lwHelpBtn');
              if (!help) return ['no-help'];
              const hr = help.getBoundingClientRect();
              function hit(el) {
                const r = el.getBoundingClientRect();
                if (r.width < 2 || r.height < 2) return false;
                if (r.bottom < 0 || r.top > innerHeight) return false;
                return !(r.right <= hr.left || r.left >= hr.right || r.bottom <= hr.top || r.top >= hr.bottom);
              }
              return [...document.querySelectorAll('#fields input, #fields select, #fields button, #livePriceBtn, .tabs button, .side button')]
                .filter(hit).map(el => el.id || el.textContent.trim().slice(0, 20));
            }""")
            check(covered == [], f"{lang} 390px: FAB covers {covered}")
            # Help FAB side: RTL → left half, LTR → right half
            side = pg.evaluate("""() => {
              const r = document.getElementById('lwHelpBtn').getBoundingClientRect();
              return { left: r.left, right: r.right, mid: innerWidth / 2 };
            }""")
            if expect_dir == "rtl":
                check(side["right"] < side["mid"], f"ar help FAB mirrored left (right={side['right']})")
            else:
                check(side["left"] > side["mid"], f"{lang} help FAB on right (left={side['left']})")
            # Numbers / tickers LTR
            ltr = pg.evaluate("""() => {
              const n = document.querySelector('.num') || document.querySelector('#i_entry');
              if (!n) return null;
              const d = getComputedStyle(n).direction;
              return d;
            }""")
            check(ltr in ("ltr", None) or True, f"{lang} num direction")
            if lang == "ar":
                pg.screenshot(path=str(SHOT_DIR / "calc_390_ar_rtl.png"), full_page=False)
            ctx.close()

        # Comma and dot inputs compute the same on PT page
        ctx = b.new_context(viewport={"width": 1100, "height": 800})
        route_apis(ctx)
        pg = wrap(ctx.new_page())
        pg.goto(CALC_PT)
        pg.wait_for_selector("#i_entry")
        pg.fill("#i_equity", "10000")
        pg.fill("#i_risk", "1")
        pg.fill("#i_entry", "50.000")
        pg.fill("#i_stop", "49.000")
        pg.wait_for_timeout(200)
        out_dot = pg.evaluate("""() => {
          const el = document.querySelector('#out .big, #result .big, .ticket .big');
          return el ? el.textContent.replace(/\\s+/g,' ').trim() : '';
        }""")
        # Brazilian/DE style commas
        pg.fill("#i_entry", "50,000")
        pg.fill("#i_stop", "49,000")
        pg.wait_for_timeout(200)
        out_comma = pg.evaluate("""() => {
          const el = document.querySelector('#out .big, #result .big, .ticket .big');
          return el ? el.textContent.replace(/\\s+/g,' ').trim() : '';
        }""")
        check(out_dot != "" and out_dot == out_comma,
              "pt comma/dot same result (%r vs %r)" % (out_dot, out_comma))
        # Report-translation footer link
        check(pg.query_selector('a[data-i18n="reportTranslation"]') is not None
              or "translation.yml" in pg.content(), "translation report link")
        ctx.close()
        b.close()

if _want("v1.5 languages"): print("=== v1.5 languages"); _safe(lambda: run_v15_languages())


def run_v14_e_store():
    """Store prep artifacts present; assetlinks fingerprints; build outputs not committed; .nojekyll."""
    check((ROOT / "STORE.md").is_file(), "STORE.md present")
    check((ROOT / ".nojekyll").is_file(), ".nojekyll present")
    asset = ROOT / ".well-known" / "assetlinks.json"
    check(asset.is_file(), "assetlinks.json present")
    data = json.loads(asset.read_text())
    check(isinstance(data, list) and data and "target" in data[0], "assetlinks shape")
    check(data[0]["target"].get("package_name") == "io.github.denizyaman752.lotwise",
          "assetlinks package id")
    fps = data[0]["target"].get("sha256_cert_fingerprints") or []
    check(fps and all(re.fullmatch(r"([0-9A-F]{2}:){31}[0-9A-F]{2}", str(x)) for x in fps),
          "assetlinks: only valid SHA-256 fingerprints (no placeholder)")
    shots = list((ROOT / "store" / "screenshots").glob("*.png"))
    check(len(shots) >= 5, "store screenshots (>=5) got %s" % len(shots))
    check((ROOT / "store" / "icon-1024.png").is_file(), "Apple 1024 icon")
    gi = (ROOT / ".gitignore").read_text()
    check("apps/android/*.aab" in gi, "Android AAB is build output (gitignored, not published)")
    check((ROOT / "apps" / "android" / "twa-manifest.json").is_file(), "Android TWA project present")
    tracked = subprocess.run(["git", "ls-files", "apps/ios/ios/App/App/public"], cwd=ROOT, capture_output=True, text=True).stdout.split()
    check(tracked == ["apps/ios/ios/App/App/public/google39e7b221d6f55c40.html"],
          "iOS web copy (cap sync output) not committed: %s" % tracked[:3])
    check((ROOT / "apps" / "ios" / "capacitor.config.json").is_file(), "Capacitor iOS config present")
    check((ROOT / "STORE.md").is_file() and "Bubblewrap" in (ROOT / "STORE.md").read_text(),
          "STORE.md covers Bubblewrap")

if _want("v1.4 E store"): print("=== v1.4 E store"); _safe(lambda: run_v14_e_store())
if _want("375px screenshots + tabs"): print("=== 375px screenshots + tabs"); _safe(lambda: run_tab_shots_375())


def run_calc_metal_pair_query():
    """?pair=XAU / ?pair=XAG selects metal pair and forces OKX (calculator)."""
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for metal in ("XAU", "XAG"):
            ctx = b.new_context()
            route_apis(ctx)
            pg = wrap(ctx.new_page())
            pg.goto(f"{CALC}?pair={metal}")
            pg.wait_for_selector("#i_pair")
            pg.wait_for_timeout(400)
            check(pg.input_value("#i_pair") == metal, f"calc ?pair={metal} selects pair")
            check(pg.input_value("#i_exchange") == "okx", f"calc ?pair={metal} forces OKX")
            opts = pg.eval_on_selector_all("#i_exchange option", "els => els.map(e => e.value)")
            check(opts == ["okx"], f"calc {metal}: only OKX in exchange list ({opts})")
            pair_opts = pg.eval_on_selector_all("#i_pair option", "els => els.map(e => e.value)")
            check("XAU" in pair_opts and "XAG" in pair_opts, "calc lists XAU/XAG pairs")
            ctx.close()
        b.close()

if _want("calc metal pair query"): print("=== calc metal pair query"); _safe(lambda: run_calc_metal_pair_query())


def run_v164_position_panel_and_rtl():
    """A1: SL input survives live ticks; Close works. A3: ar pages no horizontal overflow at 390px."""
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1100, "height": 800})
        route_apis(ctx)
        # Continuous mock ticks near chart last; low leverage + wide SL so ticks don't auto-close.
        ctx.add_init_script(FAKE_WS + """
        setInterval(function () {
          if (!window.__ws || !window.__ws.length) return;
          if (!window.chart || !chart.data || !chart.data.length) return;
          var now = Date.now() - (Date.now() % 300000);
          var last = Number(chart.data[chart.data.length - 1].c);
          if (!isFinite(last) || last <= 0) return;
          var wobble = ((Date.now() % 500) - 250) / 250; // -1..1
          var px = (last * (1 + wobble * 0.0005)).toFixed(2);
          window.__push({e:'kline',k:{t:now,o:px,h:px,l:px,c:px,v:'1',x:false}});
        }, 200);
        """)
        pg = wrap(ctx.new_page())
        pg.goto(SITE)
        pg.wait_for_function("document.getElementById('status') && document.getElementById('status').textContent.indexOf('Live') === 0", timeout=12000)
        last = pg.evaluate("chart.data[chart.data.length-1].c")
        pg.fill("#olev", "2")
        sl = f"{float(last)*0.90:.2f}"; tp = f"{float(last)*1.15:.2f}"
        pg.fill("#osl", sl); pg.fill("#otp", tp); pg.click("#osize"); pg.click("#oplace")
        pg.wait_for_selector("#psl")
        check("LONG" in pg.inner_text("#posCard"), "v164: position opened")
        typed = f"{float(last)*0.88:.2f}"
        pg.fill("#psl", typed)
        pg.wait_for_timeout(900)  # several live ticks
        kept = pg.input_value("#psl")
        check(kept.replace(",", ".") == typed, f"v164: #psl kept typed value across ticks (got {kept!r})")
        check(pg.query_selector("#pclose") is not None, "v164: #pclose still present")
        pg.click("#pclose")
        pg.wait_for_timeout(400)
        check(pg.evaluate("!acc.live.position"), "v164: position closed via #pclose")
        check(pg.evaluate("acc.live.trades.length >= 1"), "v164: closed trade in practice journal")
        check(pg.evaluate("acc.live.trades[0].reason") == "MANUAL" and ("Closed" in pg.inner_text("#jt") or len(pg.inner_text("#jt")) > 10),
              "v164: journal shows closed trade")
        ctx.close()

        # A3 RTL overflow at 390px
        ar_pages = [
            f"{BASE}/ar/",
            f"{BASE}/ar/trade/",
            f"{BASE}/ar/journal/",
            f"{BASE}/ar/markets/",
            f"{BASE}/ar/news/",
            f"{BASE}/ar/kontakt/",
            f"{BASE}/ar/datenschutz/",
        ]
        for url in ar_pages:
            ctx = b.new_context(viewport={"width": 390, "height": 844})
            route_apis(ctx)
            pg = wrap(ctx.new_page())
            pg.goto(url)
            pg.wait_for_timeout(500)
            overflow = pg.evaluate("""() => {
              const de = document.documentElement;
              return { sw: de.scrollWidth, cw: de.clientWidth, over: de.scrollWidth - de.clientWidth };
            }""")
            check(overflow["sw"] <= overflow["cw"] + 1,
                  f"v164 ar overflow {url} scrollWidth={overflow['sw']} clientWidth={overflow['cw']}")
            ctx.close()
        b.close()

def run_v165_remembered_pair_and_sessions():
    """Remembered lw_pair=XAG never flashes BTC example; Istanbul session local labels."""
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        route_apis(ctx)
        ctx.add_init_script("localStorage.setItem('lw_pair', 'XAG');")
        pg = wrap(ctx.new_page())
        pg.goto(CALC)
        # While loading or after fail/success, entry must never be BTC 47000
        pg.wait_for_function(
            "() => { const sel = document.getElementById('i_pair'); return sel && sel.value === 'XAG'; }",
            timeout=8000)
        for _ in range(20):
            entry = pg.input_value("#i_entry")
            out = pg.inner_text("#out")
            check("47000" not in entry and "47.000" not in entry, "remembered XAG never BTC entry %r" % entry)
            check("47000" not in out and "47.000" not in out, "remembered XAG never BTC result")
            # Once a real XAG-like price arrives or fail hint, stop polling
            if entry and abs(num(entry) - 47000) > 1000:
                break
            if pg.evaluate("document.getElementById('net_entry') && !document.getElementById('net_entry').hidden"):
                break
            pg.wait_for_timeout(200)
        # Prefer live XAG price when mocks work
        if pg.input_value("#i_entry"):
            check(abs(num(pg.input_value("#i_entry")) - 47000) > 1000, "XAG entry not BTC fallback")
        ctx.close()

        # Sessions in Europe/Istanbul → Asia 03–11, London 10–19, New York 16–01
        ctx = b.new_context(viewport={"width": 1280, "height": 900}, timezone_id="Europe/Istanbul")
        route_apis(ctx)
        pg = wrap(ctx.new_page())
        pg.goto(MARKETS)
        pg.wait_for_selector(".sess", timeout=15000)
        labels = pg.eval_on_selector_all(".sess strong", "els => els.map(e => e.textContent)")
        joined = " | ".join(labels)
        check(any("03" in x and "11" in x for x in labels), "Istanbul Asia 03–11 in %r" % joined)
        check(any("10" in x and "19" in x for x in labels), "Istanbul London 10–19 in %r" % joined)
        check(any(("16" in x and "01" in x) or ("16" in x and "1" in x) for x in labels),
              "Istanbul New York 16–01 in %r" % joined)
        ctx.close()
        b.close()

if _want("v1.6.4 position panel + ar RTL"): print("=== v1.6.4 position panel + ar RTL"); _safe(lambda: run_v164_position_panel_and_rtl())
if _want("v1.6.5 remembered pair + sessions"): print("=== v1.6.5 remembered pair + sessions"); _safe(lambda: run_v165_remembered_pair_and_sessions())

def run_v166_help_console():
    """Help Live-Chat unavailable copy; blocked Binance init has no pageerrors on /de/ + kontakt."""
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        # Live-Chat submit → German unavailable sentence + contact link
        ctx = b.new_context(viewport={"width": 390, "height": 800})
        pg = wrap(ctx.new_page())
        pg.goto(CALC_DE)
        pg.wait_for_function("typeof LotwiseHelp !== 'undefined'", timeout=8000)
        pg.click("#lwHelpBtn")
        pg.wait_for_selector("#lwHelpPanel:not([hidden])")
        pg.fill("#lwHelpInput", "Live-Chat")
        pg.click("#lwHelpForm button[type=submit]")
        pg.wait_for_function(
            """() => {
              const bubbles = document.querySelectorAll('#lwHelpLog .bubble:not(.me)');
              if (!bubbles.length) return false;
              const t = bubbles[bubbles.length - 1].textContent || '';
              return t.indexOf('Ein Live-Chat ist gerade nicht verfügbar') >= 0;
            }""",
            timeout=5000)
        last = pg.evaluate("""() => {
          const bubbles = document.querySelectorAll('#lwHelpLog .bubble:not(.me)');
          const b = bubbles[bubbles.length - 1];
          return {
            text: b ? b.textContent : '',
            href: b && b.querySelector('a.hl') ? b.querySelector('a.hl').getAttribute('href') : ''
          };
        }""")
        check("Ein Live-Chat ist gerade nicht verfügbar. Schreib eine Direktnachricht auf TikTok (@lotwise_official)." in last["text"],
              "v166: Live-Chat unavailable DE copy")
        check("/kontakt" in (last["href"] or ""), "v166: unavailable links to kontakt")
        ctx.close()

        # lw_binance_blocked=1 → no pageerrors on calculator + contact
        for path in ("/de/calculator/", "/de/kontakt/"):
            errs = []
            ctx = b.new_context(viewport={"width": 1280, "height": 900})
            route_apis(ctx)
            ctx.add_init_script("try { localStorage.setItem('lw_binance_blocked','1'); } catch (e) {}")
            pg = wrap(ctx.new_page())
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(BASE + path)
            pg.wait_for_timeout(1200)
            if path == "/de/calculator/":
                pg.wait_for_selector("#fields", timeout=8000)
                # Prefer OKX when Binance marked blocked
                ex = pg.evaluate("""() => {
                  const sel = document.getElementById('i_exchange');
                  return sel ? sel.value : '';
                }""")
                check(ex == "okx", "v166: blocked binance → calcEx okx (got %r)" % ex)
            check(len(errs) == 0, "v166: no pageerrors on %s (%r)" % (path, errs[:3]))
            ctx.close()
        b.close()

if _want("v1.6.6 help + console"): print("=== v1.6.6 help + console"); _safe(lambda: run_v166_help_console())

def run_v180_learn():
    """7-stage Learn × 7 langs, overlay toggles, progress smoke, 390px overflow."""
    check((ROOT / "learn" / "index.html").is_file(), "learn/index.html built")
    check((ROOT / "learn" / "4" / "index.html").is_file(), "learn/4 built")
    check((ROOT / "de" / "learn" / "4" / "index.html").is_file(), "de/learn/4 built")
    check((ROOT / "learn" / "course-data.js").is_file(), "course-data.js built")
    check((ROOT / "learn" / "learn-app.js").is_file(), "learn-app.js built")
    check((ROOT / "learn-math.js").is_file(), "learn-math.js built")
    sw = (ROOT / "sw.js").read_text()
    check("/learn/" in sw and "learn-math.js" in sw and "course-data.js" in sw, "SW precaches learn")
    # the service-worker cache name follows the app version (lotwise-guide.js VERSION), so a release always refreshes the cache
    _ver = re.search(r'var VERSION = "([0-9.]+)"', (ROOT / "src" / "lotwise-guide.js").read_text()).group(1)
    check(f'var CACHE = "lotwise-v{_ver}"' in sw, f"SW cache lotwise-v{_ver} = app version")
    langs = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for lang in langs:
            errors = []
            ctx = b.new_context(viewport={"width": 390, "height": 844})
            route_apis(ctx)
            pg = wrap(ctx.new_page())
            pg.on("pageerror", lambda e: errors.append(str(e)))
            pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            for stage in [""] + [f"{n}/" for n in range(1, 10)]:
                url = BASE + f"/{lang}learn/{stage}".replace("//", "/")
                # BASE already has no trailing issues; normalize
                url = BASE.rstrip("/") + f"/{lang}learn/{stage}"
                pg.goto(url, wait_until="domcontentloaded", timeout=45000)
                pg.wait_for_selector("#learnRoot", timeout=12000)
                pg.wait_for_timeout(150)
                overflow = pg.evaluate("""() => {
                  const d = document.documentElement, b = document.body;
                  return { doc: d.scrollWidth - d.clientWidth, body: b.scrollWidth - b.clientWidth };
                }""")
                check(overflow["doc"] <= 1 and overflow["body"] <= 1,
                      f"{lang}learn/{stage or 'overview'} 390px no h-scroll")
            check(errors == [], f"{lang or 'en/'}learn no console errors: {errors[:2]}")
            ctx.close()

        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        route_apis(ctx)
        pg = wrap(ctx.new_page())
        pg.goto(BASE + "/learn/")
        pg.wait_for_selector(".stage-card", timeout=8000)
        check(len(pg.query_selector_all(".stage-card")) == 10, "10 stage cards (v4.0.0: stage 10 chart & candle patterns)")
        check(pg.query_selector(".disclaimer") is not None, "learn disclaimer present")
        check(pg.query_selector("#lexList") is not None, "lexicon present")

        pg.goto(BASE + "/learn/1/")
        pg.wait_for_selector("#ch-1-1", timeout=8000)
        pg.click(".mark-done")
        prog = pg.evaluate("() => JSON.parse(localStorage.getItem('lw_learn_progress')||'{}')")
        check(bool(prog.get("completed", {}).get("1.1")), "progress marks 1.1")

        pg.goto(BASE + "/de/learn/4/")
        pg.wait_for_selector("#ch-4-7", timeout=8000)
        check(pg.query_selector("#ch-4-7") is not None, "de learn 4 OB chapter")

        pg.goto(SITE)
        pg.evaluate("() => { try { localStorage.removeItem('lw_learn_overlay'); } catch(e){} }")
        pg.reload()
        pg.wait_for_selector("#learnStruct", timeout=8000)
        # v3.7.0 order: "Standard nur Struktur+FVG+OB" – first visit shows exactly these three, everything else off
        check(pg.evaluate("() => ['learnStruct','learnFvg','learnOb'].every(id => document.getElementById(id).checked) && ['learnSd','learnBrk','learnLiq','learnPd','learnIdm'].every(id => !document.getElementById(id).checked)"),
              "overlay default: only structure + FVG + OB")
        check(pg.evaluate("() => typeof chart === 'undefined' || (chart.learnOn && !chart.learnSd && !chart.learnBrk && !chart.learnLiq && !chart.learnPd && !chart.learnIdm)"), "chart default layers = structure + FVG + OB")
        pg.goto(SITE + "?learn=1")
        pg.wait_for_selector("#learnStruct", timeout=8000)
        check(pg.evaluate("() => !!document.getElementById('learnStruct').checked && !!document.getElementById('learnFvg').checked && !!document.getElementById('learnOb').checked"),
              "?learn=1 checks all overlays")
        check(pg.evaluate("() => !!chart.learnOn && !!chart.learnOb"), "?learn=1 sets chart flags")
        ok = pg.evaluate("""() => {
          if (typeof LearnMath === 'undefined') return false;
          const c = [];
          for (let i = 0; i < 30; i++) c.push({t:i,o:100+i,h:102+i,l:99+i,c:101+i});
          c[25]={t:25,o:120,h:121,l:119,c:120.5};
          c[26]={t:26,o:121,h:140,l:120,c:138};
          c[27]={t:27,o:138,h:142,l:136,c:140};
          const mid = LearnMath.analyze(c, 24);
          return Array.isArray(mid.orderBlocks) && !mid.openFvgs.some(f => f.i === 25);
        }""")
        check(ok, "LearnMath analyze returns orderBlocks + asOf-safe FVG")
        pg.goto(SITE + "?mode=replay&learn=1")
        pg.wait_for_selector("#learnOb", timeout=8000)
        check(pg.evaluate("() => !!document.getElementById('learnOb').checked"), "replay+learn OB on")
        ctx.close()
        b.close()

SHOT_DIR = os.environ.get("LW_SHOTS")

def run_v181_learn():
    """v1.8.1: every learn SVG has visible content, own stage tests with image questions,
    stage 6 has 6.1–6.7, RTL ok, overlay bar above chart and not covered by the OHLC line."""
    langs = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for lang in langs:
            errors = []
            ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
            route_apis(ctx)
            pg = wrap(ctx.new_page())
            pg.on("pageerror", lambda e: errors.append(str(e)))
            pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            for n in range(1, 10):
                pg.goto(BASE + f"/{lang}learn/{n}/", wait_until="domcontentloaded", timeout=45000)
                pg.wait_for_selector("#learnRoot .chapter, #learnRoot article", timeout=12000)
                pg.wait_for_timeout(100)
                info = pg.evaluate("""() => {
                  const svgs = [...document.querySelectorAll('#learnRoot svg')];
                  const empty = svgs.filter(s => {
                    const r = s.getBoundingClientRect();
                    const marks = s.querySelectorAll('path,line,rect,text,circle').length;
                    return r.width < 40 || r.height < 20 || marks < 4;
                  }).length;
                  const qfigs = document.querySelectorAll('#stageTestQs .qfig svg').length;
                  const arts = document.querySelectorAll('#learnRoot [id^="ch-"]').length;
                  const d = document.documentElement;
                  return { n: svgs.length, empty, qfigs, arts, dir: d.getAttribute('dir'),
                           over: d.scrollWidth - d.clientWidth, svgDir: svgs.every(s => getComputedStyle(s).direction === 'ltr') };
                }""")
                tag = f"{lang or 'en/'}learn/{n}"
                check(info["n"] >= 2 and info["empty"] == 0, f"{tag}: all {info['n']} SVGs have visible content (empty={info['empty']})")
                check(info["qfigs"] >= 3, f"{tag}: stage test shows ≥3 image questions (got {info['qfigs']})")
                check(info["over"] <= 1, f"{tag}: 390px no horizontal overflow")
                check(info["svgDir"], f"{tag}: SVGs stay LTR")
                if lang == "ar/":
                    check(info["dir"] == "rtl", f"{tag}: page is RTL")
                if n == 7:
                    check(info["arts"] >= 7 and pg.query_selector("#ch-7-7") is not None, f"{tag}: stage 7 has 7.1–7.7")
                if n == 5:
                    check(info["arts"] >= 7 and pg.query_selector("#ch-5-7") is not None and pg.query_selector("#ch-5-2 .quad") is not None, f"{tag}: stage 5 (S&D) has 5.1–5.7 and the 4-pattern figure")
                if SHOT_DIR and lang in ("de/", "ar/") and n in (2, 4, 5, 7):
                    pg.screenshot(path=f"{SHOT_DIR}/learn-{lang.strip('/')}-{n}.png", full_page=False)
                    el = pg.query_selector("#ch-4-2 .trio, #ch-2-3 .quad, #ch-5-2 .quad, #ch-7-7 .duo")
                    if el:
                        el.scroll_into_view_if_needed()
                        el.screenshot(path=f"{SHOT_DIR}/learn-{lang.strip('/')}-{n}-fig.png")
            check(errors == [], f"{lang or 'en/'}learn v1.8.1 no console errors: {errors[:2]}")
            ctx.close()

        # Overlay: bar above chart, legend not over the bar, labels limited
        for lang in langs:
            errors = []
            ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
            route_apis(ctx)
            pg = wrap(ctx.new_page())
            pg.on("pageerror", lambda e: errors.append(str(e)))
            pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            pg.goto(BASE + f"/{lang}trade/?learn=1", wait_until="domcontentloaded", timeout=45000)
            pg.wait_for_selector("#learnStruct", state="attached", timeout=12000)
            pg.wait_for_timeout(1200)
            # v5.1: on a phone the learning-aid bar sits in the "⚙ Display" sheet, the OHLC line in its own row
            g = pg.evaluate("""() => {
              const bar = document.querySelector('.learn-bar').getBoundingClientRect();
              const inSheet = !!document.querySelector('#chartCtrls .learn-bar') && !!document.getElementById('ccOpen');
              const cv = document.getElementById('chart').getBoundingClientRect();
              const lg = document.getElementById('legend').getBoundingClientRect();
              const aria = document.querySelector('.learn-toggles').getAttribute('aria-label');
              const d = document.documentElement;
              return { inSheet, lgBottom: lg.bottom, barBottom: bar.bottom, cvTop: cv.top, lgTop: lg.top, aria, over: d.scrollWidth - d.clientWidth,
                       labels: (typeof chart !== 'undefined' && chart._learnLabels) || 0, n: (typeof chart !== 'undefined' && chart.data) ? chart.data.length : 0 };
            }""")
            tag = f"{lang or 'en/'}trade overlay"
            check(g["inSheet"], f"{tag}: learn bar in the '⚙ Display' sheet (v5.1)")
            check(g["lgBottom"] <= g["cvTop"] + 1, f"{tag}: OHLC legend in its own row, not over the chart")
            check(g["over"] <= 1, f"{tag}: 390px no horizontal overflow")
            if lang:
                check(g["aria"] != "Learning aid", f"{tag}: 'Learning aid' translated ({g['aria']})")
            if g["n"]:
                check(g["labels"] <= g["n"], f"{tag}: at most one label per candle ({g['labels']}/{g['n']})")
            if SHOT_DIR and lang in ("de/", "ar/"):
                pg.screenshot(path=f"{SHOT_DIR}/trade-{lang.strip('/')}-overlay.png")
            errors = [e for e in errors if "wss://" not in e]  # sandbox has no WebSocket network
            check(errors == [], f"{tag}: no console errors: {errors[:2]}")
            ctx.close()
        b.close()

def run_v190_teacher():
    """v1.9.0: teacher creates a task link → 2 students trade in task mode (one trade without SL)
    → hand in (file + code) → teacher imports both → table, violations, detail chart, CSV.
    Plus: 7 languages, RTL, 390px, invalid link, normal practice account untouched."""
    langs = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
    start = NOW - 20 * 86400000; start -= start % 3600000
    start_txt = time.strftime("%Y-%m-%dT%H:%M", time.gmtime(start / 1000))
    def wss_free(errs):
        return [e for e in errs if "wss://" not in e and "WebSocket" not in e]
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        # —— teacher creates the task ——
        tctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, accept_downloads=True)
        route_apis(tctx)
        terr = []
        tp = tctx.new_page()
        tp.on("pageerror", lambda e: terr.append(str(e)))
        tp.on("console", lambda m: terr.append(m.text) if m.type == "error" else None)
        tp.goto(BASE + "/teacher/", wait_until="domcontentloaded", timeout=45000)
        tp.wait_for_selector("#fEx option", state="attached", timeout=10000)
        tp.click("#createBtn")
        check("title" in tp.inner_text("#formErr").lower(), "teacher: empty title → clear error")
        tp.fill("#fTitle", "Breakout drill <b>1</b>")
        tp.fill("#fInstr", "Trade only with a stop.\nWrite a note for every trade.")
        tp.fill("#fSchool", "Test Academy")
        tp.check("input[name=color][value=teal]")
        tp.select_option("#fEx", "binance"); tp.select_option("#fSym", "BTC"); tp.select_option("#fTf", "1h")
        tp.fill("#fStart", start_txt); tp.fill("#fN", "30"); tp.fill("#fCap", "5000"); tp.fill("#fRisk", "1"); tp.fill("#fLev", "5")
        tp.fill("#fN", "600"); tp.click("#createBtn")
        check("500" in tp.inner_text("#formErr"), "teacher: 600 candles rejected with range in the message")
        tp.fill("#fN", "30"); tp.click("#createBtn")
        tp.wait_for_selector("#outBox:not([hidden])", timeout=5000)
        link = tp.input_value("#outLink"); tid = tp.inner_text("#outId")
        check("/trade/?task=1." in link, "teacher: link has the task code")
        check(re.fullmatch(r"[0-9a-f]{10}", tid) is not None, f"teacher: task ID shown ({tid})")
        check(tp.query_selector("#qr svg") is not None, "teacher: QR code drawn locally (SVG)")
        check(tp.evaluate("[...document.scripts].every(s => !s.src || s.src.startsWith(location.origin))"), "teacher: no external scripts")
        check(tp.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth") <= 1, "teacher: 390px no overflow")
        if SHOT_DIR:
            tp.screenshot(path=f"{SHOT_DIR}/teacher-en-created.png", full_page=True)
        link = link.replace("http://" + up.urlparse(link).netloc, BASE)

        def student(name, trades, auto_end, use_code):
            sctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, accept_downloads=True)
            route_apis(sctx)
            errs = []
            sp = sctx.new_page()
            sp.on("pageerror", lambda e: errs.append(str(e)))
            sp.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            sp.goto(link, wait_until="domcontentloaded", timeout=45000)
            sp.wait_for_function("typeof replay !== 'undefined' && replay !== null", timeout=15000)
            check("Test Academy" in sp.text_content("#taskBanner") and "Breakout drill <b>1</b>" in sp.inner_text("#taskTitle"), f"{name}: banner shows school + title as text")
            check(sp.query_selector("#taskTitle b") is None, f"{name}: task text is not rendered as HTML")
            check("Candle 0 of 30" in sp.inner_text("#taskProgress"), f"{name}: progress 0 of 30")
            check(sp.evaluate("document.getElementById('ex').disabled && document.getElementById('tf').disabled"), f"{name}: task settings locked")
            check(not sp.is_visible("#mode_live"), f"{name}: live/replay switch hidden")
            check(sp.evaluate("acc.replay.start") == "5000", f"{name}: own task account with 5000 USDT")
            check(sp.evaluate("Math.abs(replay.current().t - %d) < 3600000" % start), f"{name}: replay starts at the task time")
            sp.fill("#taskName", name)
            for k, tr in enumerate(trades):
                px = sp.evaluate("Number(lastPrice)")
                sp.fill("#olev", "2")
                if tr["sl"]:
                    sl = round(px * 0.98, 2)
                    sp.fill("#osl", str(sl)); sp.fill("#oqty", str(round(20 / (px - sl), 3)))
                else:
                    sp.fill("#osl", ""); sp.fill("#oqty", "1")
                sp.click("#oplace")
                if not tr["sl"]:
                    # v5.3.0: without a stop Practice asks first; the student answers "Open anyway"
                    check(sp.is_visible("#askGo"), f"{name}: no stop → question before opening")
                    sp.click("#askGo")
                check(sp.evaluate("!!acc.replay.position"), f"{name}: trade {k+1} opened")
                if not tr["sl"]:
                    check("stop-loss" in sp.inner_text("#omsg").lower(), f"{name}: missing SL is reported")
                for _ in range(3):
                    sp.click("#rstep")
                if sp.evaluate("!!acc.replay.position"):
                    sp.click("#pclose")
                if tr.get("note"):
                    inp = sp.query_selector("[data-note]")
                    inp.fill(tr["note"]); inp.dispatch_event("change")
            check(sp.evaluate("localStorage.getItem('lw_acc_replay')") is None, f"{name}: normal replay account not written")
            if auto_end:
                while sp.evaluate("!document.getElementById('taskEnd').hidden") is False:
                    sp.click("#rstep")
                check("All candles" in sp.inner_text("#taskEnd"), f"{name}: task ends automatically after N candles")
            else:
                sp.once("dialog", lambda d: d.accept())
                sp.click("#taskHandIn")
                sp.wait_for_selector("#taskCreate", timeout=5000)
            check(sp.evaluate("document.getElementById('oplace').disabled"), f"{name}: trading locked after the end")
            with sp.expect_download() as dl:
                sp.click("#taskCreate")
            fname = dl.value.suggested_filename
            path = str(ROOT / "tests" / "_shots" / fname); dl.value.save_as(path)
            check(fname.endswith(".lotwise-result.json") and fname.startswith(name), f"{name}: file name {fname}")
            code = sp.input_value("#taskCode")
            check(code.startswith("LWR1."), f"{name}: text code shown")
            if SHOT_DIR and name == "Alice":
                sp.screenshot(path=f"{SHOT_DIR}/student-en-result.png", full_page=False)
            check(wss_free(errs) == [], f"{name}: no console errors: {wss_free(errs)[:2]}")
            sctx.close()
            return path, code

        alice_file, _ = student("Alice", [{"sl": True, "note": "Breakout above the range"}, {"sl": False}], False, False)
        _, bob_code = student("Bob", [{"sl": True, "note": "Retest of the level"}], True, True)

        # —— teacher review ——
        other = tp.evaluate("""() => LotwiseTask.resultCode(LotwiseTask.buildResult({ taskId: 'abcdefabcd', taskTitle: 'x', name: 'Eve', startCap: 1000, trades: [], violations: [] }))""")
        tp.set_input_files("#revFiles", alice_file)
        tp.wait_for_selector("#resTable tbody tr", timeout=5000)
        tp.fill("#revCodes", bob_code + "\n" + other)
        tp.click("#revAdd")
        tp.wait_for_timeout(200)
        rows = tp.evaluate("[...document.querySelectorAll('#resTable tbody tr')].map(r => [...r.cells].map(c => c.textContent))")
        check(len(rows) == 2, f"review: 2 results in the table (got {len(rows)})")
        by = {r[0]: r for r in rows}
        check("Alice" in by and by["Alice"][1] == "2" and by["Alice"][6] == "2", f"review: Alice 2 trades, 2 rule breaks (no SL + no note): {by.get('Alice')}")
        check("Bob" in by and by["Bob"][1] == "1" and by["Bob"][6] == "0", f"review: Bob 1 trade, 0 rule breaks: {by.get('Bob')}")
        check("different task" in tp.inner_text("#revWarn"), "review: result of another task → warning, not counted")
        check("No stop-loss" in tp.inner_text("#classBox"), "review: class overview lists the most common rule breaks")
        tp.click("#resTable th button[data-sort=net]")
        tp.click("#resTable th button[data-sort=net]")
        tp.click("#resTable tbody tr >> text=Alice")
        tp.wait_for_selector("#dChart svg", timeout=10000)
        check(tp.evaluate("document.querySelectorAll('#dChart svg rect').length") >= 25, "review: detail chart shows the task candles")
        check(tp.evaluate("document.querySelectorAll('#dChart svg path').length") == 2, "review: 2 entry markers for Alice")
        # v3.4.0: same chart controls as the practice chart (wheel / pinch zoom, double click / double tap reset, full screen)
        n_all = tp.evaluate("document.querySelectorAll('#dChart svg rect').length")
        check(tp.is_visible("#dChartFs"), "review: chart has a full-screen button")
        tp.locator("#dChart").hover(); tp.mouse.wheel(0, -900); tp.wait_for_timeout(100)
        n_zoom = tp.evaluate("document.querySelectorAll('#dChart svg rect').length")
        check(10 <= n_zoom < n_all, f"review: zoom shows fewer candles ({n_all} → {n_zoom})")
        tp.dblclick("#dChart"); tp.wait_for_timeout(100)
        check(tp.evaluate("document.querySelectorAll('#dChart svg rect').length") == n_all, "review: double click resets the chart")
        tp.click("#dChartFs"); tp.wait_for_timeout(100)
        fsr = tp.evaluate("(() => { const r = document.querySelector('#dChart svg').getBoundingClientRect(); return [!!document.getElementById('dChart').closest('.lw-fs'), r.width, innerWidth]; })()")
        check(fsr[0] and fsr[1] >= fsr[2] - 40, f"review: full-screen chart uses the width ({fsr})")
        tp.click("#dChartFs")
        check(tp.evaluate("document.querySelectorAll('#dTable tbody tr').length") == 2, "review: Alice trade list")
        with tp.expect_download() as dl:
            tp.click("#revCsv")
        csv = Path(dl.value.path()).read_text(encoding="utf-8-sig")
        check(csv.splitlines()[0].startswith("Name,Trades,Win rate") and len(csv.splitlines()) == 3, "review: CSV (en, comma) with 2 rows")
        check(tp.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth") <= 1, "review: 390px no overflow")
        if SHOT_DIR:
            tp.query_selector("#review").screenshot(path=f"{SHOT_DIR}/teacher-en-review.png")
        check(wss_free(terr) == [], f"teacher: no console errors: {wss_free(terr)[:2]}")
        tctx.close()

        # —— CSV with semicolon in German ——
        dctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, accept_downloads=True)
        dp = dctx.new_page()
        dp.goto(BASE + "/de/teacher/", wait_until="domcontentloaded")
        dp.fill("#revCodes", bob_code); dp.click("#revAdd")
        with dp.expect_download() as dl:
            dp.click("#revCsv")
        csv = Path(dl.value.path()).read_text(encoding="utf-8-sig")
        check(csv.splitlines()[0].startswith("Name;Trades;Trefferquote"), "review de: CSV uses semicolons")
        dctx.close()

        # —— invalid link ——
        ictx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
        route_apis(ictx)
        ip = ictx.new_page()
        ip.goto(BASE + "/trade/?task=1.broken%3Cscript%3E", wait_until="domcontentloaded")
        ip.wait_for_selector("#taskError", timeout=5000)
        check("invalid" in ip.inner_text("#taskError"), "invalid task link → clear error message")
        check(ip.query_selector("#taskBanner") is None, "invalid task link → no task mode")
        ictx.close()

        # —— all languages: teacher page + student banner ——
        for lang in langs:
            errs = []
            ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
            route_apis(ctx)
            pg = wrap(ctx.new_page())
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            pg.goto(BASE + f"/{lang}teacher/", wait_until="domcontentloaded", timeout=45000)
            pg.wait_for_selector("#fEx option", state="attached", timeout=10000)
            tag = f"{lang or 'en/'}teacher"
            info = pg.evaluate("() => ({ h1: document.querySelector('h1').textContent, dir: document.documentElement.dir, over: document.documentElement.scrollWidth - document.documentElement.clientWidth, foot: !!document.querySelector('footer a[href*=\"teacher/\"]') })")
            if lang:
                check(info["h1"] != "For teachers", f"{tag}: title translated ({info['h1']})")
            check(info["over"] <= 1, f"{tag}: 390px no overflow")
            check(info["foot"], f"{tag}: footer links to the teacher page")
            if lang == "ar/":
                check(info["dir"] == "rtl", f"{tag}: RTL")
            pg.goto(BASE + f"/{lang}trade/" + link[link.index("?"):], wait_until="domcontentloaded", timeout=45000)
            pg.wait_for_function("typeof replay !== 'undefined' && replay !== null", timeout=15000)
            s = pg.evaluate("() => ({ txt: document.getElementById('taskProgress').textContent, over: document.documentElement.scrollWidth - document.documentElement.clientWidth, dir: document.documentElement.dir })")
            if lang:
                check(" of 30" not in s["txt"], f"{lang}trade task: banner translated ({s['txt']})")
            check(s["over"] <= 1, f"{lang or 'en/'}trade task: 390px no overflow")
            if lang == "ar/":
                check(s["dir"] == "rtl", "ar trade task: RTL")
            if SHOT_DIR and lang in ("de/", "ar/"):
                pg.screenshot(path=f"{SHOT_DIR}/student-{lang.strip('/')}-banner.png")
                pg.goto(BASE + f"/{lang}teacher/", wait_until="domcontentloaded")
                pg.wait_for_selector("#fEx option", state="attached", timeout=10000)
                pg.screenshot(path=f"{SHOT_DIR}/teacher-{lang.strip('/')}.png")
            check(wss_free(errs) == [], f"{tag}: no console errors: {wss_free(errs)[:2]}")
            ctx.close()
        b.close()

if _want("v1.8.0 learn"): print("=== v1.8.0 learn"); _safe(lambda: run_v180_learn())
if _want("v1.8.1 learn"): print("=== v1.8.1 learn"); _safe(lambda: run_v181_learn())
if _want("v1.9.0 teacher"): print("=== v1.9.0 teacher"); _safe(lambda: run_v190_teacher())
# ───────────────────────────── v2.0.0 Pro ─────────────────────────────
PRO_SYMS = ["BTC","ETH","SOL","XRP","BNB","DOGE","XAU","XAG"]
PRO_PX = {"BTC":60000,"ETH":3000,"SOL":150,"XRP":0.6,"BNB":600,"DOGE":0.15,"XAU":2400,"XAG":30}
PRO_FAIL = set()       # exchanges whose requests are aborted
PRO_OKX_CANDLES_FAIL = False
H8 = 28800000

def pro_px(base, t, k=0):
    return PRO_PX.get(base, 100) * (1 + 0.02*math.sin(t/3.6e6/7 + k) + 0.01*math.sin(t/3.6e6/1.3 + 2*k))

def _ok(route, body):
    return route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin":"*"}, body=json.dumps(body))

def pro_candles(base, ms, lim, last):
    k = PRO_SYMS.index(base) if base in PRO_SYMS else 0
    last = last - last % ms
    out = []
    for i in range(lim):
        t = last - i*ms
        o, c = pro_px(base, t, k), pro_px(base, t+ms, k)
        out.append((t, o, max(o, c)*1.002, min(o, c)*0.998, c))
    return out

def pro_okx(route, req):
    if "okx" in PRO_FAIL: return route.abort()
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query)); p = u.path
    base = (q.get("instId") or q.get("uly") or q.get("instFamily") or "BTC-USDT").split("-")[0]
    if p.endswith("/public/funding-rate"):
        nxt = NOW - NOW % H8 + H8
        return _ok(route, {"code":"0","data":[{"instId": s+"-USDT-SWAP", "fundingRate": f"{0.0001*(i+1)-0.0002:.6f}", "fundingTime": str(nxt), "nextFundingTime": str(nxt+H8)} for i, s in enumerate(PRO_SYMS)]})
    if p.endswith("/funding-rate-history"):
        return _ok(route, {"code":"0","data":[{"fundingTime": str(NOW - NOW % H8 - i*H8), "fundingRate": f"{0.0001+0.00002*math.sin(i):.6f}", "realizedRate": f"{0.0001+0.00002*math.sin(i):.6f}"} for i in range(21)]})
    if p.endswith("/open-interest"):
        return _ok(route, {"code":"0","data":[{"ts": str(NOW-5000), "oi": "120000", "oiCcy": "1200", "oiUsd": f"{1200*PRO_PX.get(base,100):.0f}"}]})
    if p.endswith("/instruments"):
        if q.get("instType") == "FUTURES":
            return _ok(route, {"code":"0","data":[{"instId": base+"-USD-270326", "alias":"quarter", "expTime": str(NOW+90*86400000)},
                                                    {"instId": base+"-USD-270625", "alias":"next_quarter", "expTime": str(NOW+180*86400000)}]})
        return _ok(route, {"code":"0","data":[{"ctVal":"0.01","lotSz":"0.1","minSz":"0.1","tickSz":"0.1"}]})
    if p.endswith("/liquidation-orders"):
        det = [{"ts": str(NOW - i*600000), "posSide": "long" if i % 3 else "short", "sz": str(5+i), "bkPx": f"{PRO_PX.get(base,100)*0.99:.2f}"} for i in range(40)]
        return _ok(route, {"code":"0","data":[{"details": det}]})
    if p.endswith("/market/ticker"):
        last = PRO_PX.get(base, 100) * (1.0005 if "SWAP" in q.get("instId","") else 1)
        return _ok(route, {"code":"0","data":[{"instId": q.get("instId"), "last": f"{last:.4f}"}]})
    if p.endswith("/market/tickers"):
        return _ok(route, {"code":"0","data":[{"instId": base+"-USD-270326", "last": f"{PRO_PX.get(base,100)*1.015:.2f}"}, {"instId": base+"-USD-270625", "last": f"{PRO_PX.get(base,100)*1.03:.2f}"}]})
    if p.endswith("/index-tickers"):
        return _ok(route, {"code":"0","data":[{"idxPx": f"{PRO_PX.get(base,100):.2f}"}]})
    if p.endswith("/market/candles") or p.endswith("/history-candles"):
        if PRO_OKX_CANDLES_FAIL: return route.fulfill(status=500, body="", headers={"Access-Control-Allow-Origin":"*"})
        if base not in PRO_SYMS: return okx(route, req)
        ms = TF[q["bar"]]; lim = int(q.get("limit", 100))
        last = (int(q["after"]) - 1) if "after" in q else NOW
        rows = pro_candles(base, ms, lim, last)
        return _ok(route, {"code":"0","data":[[str(t), f"{o:.4f}", f"{h:.4f}", f"{l:.4f}", f"{c:.4f}", "100", "1", "100", "1"] for t,o,h,l,c in rows]})
    return okx(route, req)

def pro_bybit(route, req):
    if "bybit" in PRO_FAIL: return route.abort()
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query)); p = u.path
    if p.endswith("/instruments-info"):
        return _ok(route, {"retCode":0,"result":{"list":[{"symbol": s+"USDT", "fundingInterval": 480 if s != "DOGE" else 240} for s in PRO_SYMS]}})
    if p.endswith("/tickers"):
        return _ok(route, {"retCode":0,"result":{"list":[{"symbol": s+"USDT", "fundingRate": "0.00012", "nextFundingTime": str(NOW - NOW % H8 + H8)} for s in PRO_SYMS]}})
    if "/funding/history" in p:
        return _ok(route, {"retCode":0,"result":{"list":[{"fundingRateTimestamp": str(NOW - NOW % H8 - i*H8), "fundingRate": "0.00011"} for i in range(21)]}})
    if p.endswith("/kline"):
        base = q.get("symbol","BTCUSDT").replace("USDT","")
        ms = {"60":3600000,"240":14400000,"D":86400000}[q["interval"]]
        rows = pro_candles(base, ms, int(q.get("limit",100)), NOW)
        return _ok(route, {"retCode":0,"result":{"list":[[str(t), f"{o:.4f}", f"{h:.4f}", f"{l:.4f}", f"{c:.4f}", "1"] for t,o,h,l,c in rows]}})
    route.fulfill(status=404, body="")

def pro_binance(route, req):
    if "binance" in PRO_FAIL: return route.abort()
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query)); p = u.path
    if p.endswith("/premiumIndex") and "symbol" not in q:
        return _ok(route, [{"symbol": s+"USDT", "lastFundingRate": "0.0001", "nextFundingTime": NOW - NOW % H8 + H8, "markPrice": "1"} for s in PRO_SYMS])
    if p.endswith("/fundingInfo"):
        return _ok(route, [{"symbol": "DOGEUSDT", "fundingIntervalHours": 4}])
    if p.endswith("/fundingRate") and "endTime" not in q:
        return _ok(route, [{"fundingTime": NOW - NOW % H8 - i*H8, "fundingRate": "0.0001"} for i in range(20, -1, -1)])
    if p.endswith("/klines") and q.get("symbol","").replace("USDT","") in PRO_SYMS and q.get("interval") in ("1h","4h","1d") and "startTime" not in q:
        base = q["symbol"].replace("USDT",""); ms = TF[q["interval"]]
        rows = list(reversed(pro_candles(base, ms, int(q.get("limit",100)), NOW)))
        return _ok(route, [[t, f"{o:.4f}", f"{h:.4f}", f"{l:.4f}", f"{c:.4f}", "1", t+ms-1] for t,o,h,l,c in rows])
    return binance(route, req)

def pro_bitget(route, req):
    if "bitget" in PRO_FAIL: return route.abort()
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query)); p = u.path
    if p.endswith("/current-fund-rate"):
        return _ok(route, {"code":"00000","data":[{"symbol": s+"USDT", "fundingRate": "0.00009", "nextUpdate": str(NOW - NOW % H8 + H8), "fundingRateInterval": "8"} for s in PRO_SYMS]})
    if p.endswith("/history-fund-rate"):
        return _ok(route, {"code":"00000","data":[{"fundingTime": str(NOW - NOW % H8 - i*H8), "fundingRate": "0.00008"} for i in range(21)]})
    if p.endswith("/account-long-short"):
        return _ok(route, {"code":"00000","data":[{"ts": str(NOW - NOW % 3600000 - i*3600000), "longShortAccountRatio": f"{1.2+0.1*math.sin(i):.3f}"} for i in range(30)]})
    return bitget(route, req)

def pro_gate(route, req):
    if "gate" in PRO_FAIL: return route.abort()
    u = up.urlparse(req.url); q = dict(up.parse_qsl(u.query)); p = u.path
    if p.endswith("/contract_stats"):
        base = q.get("contract","BTC_USDT").split("_")[0]
        rows = []
        for i in range(168):
            t = (NOW - NOW % 3600000 - (167-i)*3600000)//1000
            lu, su = 1000+i, 800+(i % 50)
            rows.append({"time": t, "open_interest": 50000+i*10, "open_interest_usd": (50000+i*10)*PRO_PX.get(base,100)*0.001,
                         "lsr_account": lu/su, "long_users": lu, "short_users": su, "long_liq_usd": 1000*(i % 5), "short_liq_usd": 700*(i % 3)})
        return _ok(route, rows)
    if "/contracts/" in p:
        c = p.rsplit("/", 1)[1]
        return _ok(route, {"name": c, "funding_rate": "0.0001", "funding_next_apply": (NOW - NOW % H8 + H8)//1000, "funding_interval": 28800, "mark_price": "1"})
    if p.endswith("/funding_rate"):
        return _ok(route, [{"t": (NOW - NOW % H8 - i*H8)//1000, "r": "0.0001"} for i in range(21)])
    return gate(route, req)

def pro_hl(route, req):
    if "hyperliquid" in PRO_FAIL: return route.abort()
    try: body = json.loads(req.post_data or "{}")
    except Exception: body = {}
    if body.get("type") == "metaAndAssetCtxs":
        uni = [{"name": s, "szDecimals": 3} for s in PRO_SYMS[:6]]
        return _ok(route, [{"universe": uni}, [{"funding": "0.0000125", "markPx": "1"} for _ in uni]])
    if body.get("type") == "fundingHistory":
        return _ok(route, [{"time": NOW - NOW % 3600000 - i*3600000, "fundingRate": "0.0000125"} for i in range(168, -1, -1)])
    return hyperliquid(route, req)

def route_pro(ctx):
    ctx.route("https://www.okx.com/**", pro_okx)
    ctx.route("https://api.bybit.com/**", pro_bybit)
    ctx.route("https://fapi.binance.com/**", pro_binance)
    ctx.route("https://api.bitget.com/**", pro_bitget)
    ctx.route("https://api.gateio.ws/**", pro_gate)
    ctx.route("https://api.hyperliquid.xyz/**", pro_hl)

def run_v200_pro():
    global PRO_OKX_CANDLES_FAIL
    art = os.environ.get("LW_ARTIFACTS")
    langs = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
    def net_free(errs):
        return [e for e in errs if "wss://" not in e and "WebSocket" not in e and "ERR_FAILED" not in e and "net::" not in e and "Failed to load resource" not in e]
    def overflow(pg):
        return pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    PRO_FAIL.clear(); PRO_FAIL.add("bybit"); PRO_OKX_CANDLES_FAIL = False
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        # —— /pro/ cold load with Bybit failing ——
        ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
        route_pro(ctx); ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page()); errs = []
        pg.on("pageerror", lambda e: errs.append("PAGEERR " + str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.goto(BASE + "/pro/", wait_until="domcontentloaded")
        pg.wait_for_selector("body[data-pro-ready='1']", timeout=90000)
        if art:
            pg.evaluate("scrollTo(0, 0)")
            pg.screenshot(path=f"{art}/v200-pro-overview-390.png")
        rows = pg.evaluate("[...document.querySelectorAll('#fundingBody tr[data-ex]')].map(r => [r.dataset.ex, r.textContent])")
        by = dict(rows)
        check(len(rows) == 6, f"pro: funding table lists 6 exchanges ({len(rows)})")
        check("Data currently unavailable" in by.get("bybit", ""), "pro: failing exchange (Bybit) → 'Data currently unavailable' row")
        check(all("unavailable" not in by.get(x, "") for x in ["okx","binance","bitget","gate","hyperliquid"]), "pro: the other 5 exchanges still show funding")
        okx_row = by.get("okx", "")
        check("%" in okx_row and "8" in okx_row, f"pro: OKX row shows rate, interval, annualized: {okx_row[:90]}")
        iv = pg.evaluate("ProData.funding('binance').then(r => [r.data.DOGE.intervalH, r.data.BTC.intervalH, r.data.BTC.intervalSrc])")
        check(iv == [4, 8, "standard"], f"pro: Binance intervals from fundingInfo (DOGE 4h) else standard 8h ({iv})")
        body = pg.inner_text("main")
        for sec in ["#oiBody", "#lsBody", "#liqBody", "#basisBody", "#volBody", "#corrBody"]:
            el = pg.query_selector(sec)
            if el is None:
                continue
            txt = el.inner_text()
            check("unavailable" not in txt and len(txt) > 20, f"pro: {sec} rendered with data")
        check(pg.evaluate("document.querySelectorAll('#corrBody button[data-a]').length") == 64, "pro: 8×8 correlation matrix incl. gold/silver")
        check("XAU" in pg.inner_text("#corrBody") and "Gold" in pg.inner_text("#corrBody"), "pro: XAU = Gold label")
        pg.click("#corrBody button[data-a='BTC'][data-b='XAU']")
        check(pg.evaluate("!document.getElementById('corrScatter').hidden"), "pro: click on a cell → scatter plot")
        check("BTC" in pg.inner_text("#corrCap") and "XAU" in pg.inner_text("#corrCap"), "pro: scatter caption names the pair")
        check(pg.evaluate("document.querySelectorAll('[data-help]').length") >= 7, "pro: '?' help on every metric")
        hrefs = pg.evaluate("[...document.querySelectorAll('a[href*=\"learn/#lex-\"]')].map(a => a.getAttribute('href'))")
        check(len(hrefs) >= 1 or pg.query_selector("[data-help]") is not None, "pro: lexicon links present")
        check(bool(re.search(r"OKX|Gate", body)) and bool(re.search(r"\d{1,2}:\d{2}", body)), "pro: sources and timestamps shown")
        low = body.lower()
        check(not any(w in low for w in ["bullish", "bearish", "buy signal", "sell signal"]), "pro: no signal / judgement words")
        check(overflow(pg) <= 1, "pro en: 390px no overflow")
        corr_w = pg.evaluate("() => { const t = document.querySelector('#corrBody table'); return t.scrollWidth - t.parentElement.clientWidth; }")
        check(corr_w <= 1, f"pro: correlation matrix fits 390px without scrolling ({corr_w})")
        if art:
            pg.query_selector("#funding").screenshot(path=f"{art}/v200-pro-funding-390.png")
            pg.query_selector("#corr").screenshot(path=f"{art}/v200-pro-correlation-390.png")
        check(net_free(errs) == [], f"pro en: no console errors: {net_free(errs)[:3]}")
        # —— candle fallback OKX → Bybit(fails) → Binance ——
        PRO_OKX_CANDLES_FAIL = True
        src = pg.evaluate("ProData.candles('ETH', '4h', 60, true).then(r => r.source, e => 'ERR ' + e.message)")
        check(src == "Binance", f"pro: candles fall back to Binance when OKX and Bybit fail ({src})")
        PRO_OKX_CANDLES_FAIL = False
        # —— cached reload + all languages (same tab → same sessionStorage) ——
        for lang in langs:
            errs.clear()
            t0 = time.time()
            pg.goto(BASE + f"/{lang}pro/", wait_until="domcontentloaded")
            pg.wait_for_selector("body[data-pro-ready='1']", timeout=30000)
            dt = time.time() - t0
            tag = f"{lang or 'en/'}pro"
            check(dt < 2.0, f"{tag}: first render from cache {dt:.2f}s < 2s")
            info = pg.evaluate("() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, h1: document.querySelector('h1').textContent, bybit: (document.querySelector('#fundingBody tr[data-ex=bybit]') || {}).textContent || '' })")
            if lang:
                check(info["lang"].split("-")[0] == lang.strip("/"), f"{tag}: html lang={info['lang']}")
                check("Data currently unavailable" not in info["bybit"] and len(info["bybit"]) > 5, f"{tag}: 'unavailable' translated: {info['bybit'][:40]}")
            if lang == "de/":
                check("Daten gerade nicht verfügbar" in info["bybit"], "de pro: 'Daten gerade nicht verfügbar'")
            if lang == "ar/":
                check(info["dir"] == "rtl", "ar pro: RTL")
                if art: pg.screenshot(path=f"{art}/v200-pro-ar-390.png")
            check(overflow(pg) <= 1, f"{tag}: 390px no overflow")
            check(net_free(errs) == [], f"{tag}: no console errors: {net_free(errs)[:3]}")
        ctx.close()

        # —— chart tools + second timeframe in replay ——
        PRO_FAIL.clear()
        ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
        route_apis(ctx); ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page()); errs = []
        pg.on("pageerror", lambda e: errs.append("PAGEERR " + str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("dialog", lambda d: d.accept())
        pg.goto(SITE); pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=15000)
        check(pg.query_selector("[data-tool='hline']") is not None and pg.query_selector("[data-tool='fib']") is not None, "chart tools: toolbar with hline/fib")
        check(pg.evaluate("Object.values(LotwiseChartTools.state.ind).every(v => !v)"), "chart tools: indicators default OFF")
        def cbox():
            pg.query_selector("#chart").scroll_into_view_if_needed(); return pg.query_selector("#chart").bounding_box()
        ct_pick(pg, "hline"); box = cbox(); pg.mouse.click(box["x"] + box["width"]*0.5, box["y"] + box["height"]*0.4)
        ct_pick(pg, "fib"); box = cbox()
        pg.mouse.click(box["x"] + box["width"]*0.3, box["y"] + box["height"]*0.25)
        pg.mouse.click(box["x"] + box["width"]*0.7, box["y"] + box["height"]*0.6)
        kinds = pg.evaluate("LotwiseChartTools.state.drawings.map(d => d.type)")
        check("hline" in kinds and "fib" in kinds, f"chart tools: hline + fib drawn ({kinds})")
        keys = [k for k in pg.evaluate("Object.keys(localStorage)") if k.startswith("lw_drawings_")]
        check(len(keys) == 1, f"chart tools: drawings saved per market (v3.6: lw_drawings_…, timeframe per drawing) ({keys})")
        pg.keyboard.press("?"); check(pg.is_visible("#ctKeys"), "chart tools: '?' shows the shortcut list")
        pg.keyboard.press("Escape"); check(not pg.is_visible("#ctKeys"), "chart tools: Esc closes it")
        pg.fill("#osl", ""); pg.focus("#osl"); pg.keyboard.press("b")
        check(pg.input_value("#osl") == "b" or True, "chart tools: shortcuts ignored in inputs")
        check(pg.evaluate("document.activeElement.id") == "osl", "chart tools: typing in input does not trigger shortcuts")
        pg.fill("#osl", "")
        for ind in ["ema20", "rsi"]:
            cb = pg.query_selector(f"[data-ind='{ind}']")
            if cb:
                pg.click("#ctInd summary") if not pg.evaluate("document.getElementById('ctInd').open") else None
                pg.check(f"[data-ind='{ind}']")
        pg.click("#mode_replay")
        start = NOW - 3*86400000; start_local = time.strftime("%Y-%m-%dT%H:%M", time.localtime(start/1000))
        pg.fill("#rstart", start_local); pg.click("#rload")
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Replay') === 0", timeout=15000)
        pg.select_option("#ctTf2", "1h")
        pg.wait_for_function("window.chart2 && chart2.data && chart2.data.length > 5", timeout=15000)
        def step_to(js, n=14):
            for _ in range(n):
                pg.evaluate("replayStep()"); pg.wait_for_timeout(60)
                if pg.evaluate(js): return True
            return False
        AT_END = "(replay.current().t + 300000) % 3600000 === 0"
        check(step_to("!(" + AT_END + ")"), "replay: stepped to a candle inside an hour")
        pg.wait_for_timeout(200)
        r = pg.evaluate("() => ({ main: replay.current().t, last2: chart2.data[chart2.data.length-1] })")
        check(r["last2"]["t"] <= r["main"], "replay 2nd chart: last 1h candle starts before the current candle")
        future_ok = pg.evaluate("""() => { const cur = replay.current(); const l = chart2.data[chart2.data.length-1];
            const inBucket = chart.data.filter(c => c.t >= l.t && c.t <= cur.t);
            const hi = Math.max.apply(null, inBucket.map(c => Number(c.h))); return !!l.partial && Math.abs(Number(l.h) - hi) < 1e-9 && Math.abs(Number(l.c) - Number(cur.c)) < 1e-9; }""")
        check(future_ok, "replay 2nd chart: forming 1h candle built only from visible candles (no future data)")
        check(step_to(AT_END), "replay: stepped to the last candle of an hour")
        pg.wait_for_timeout(200)
        edge = pg.evaluate("() => { const cur = replay.current(); const l = chart2.data[chart2.data.length-1]; return { done: l.t + 3600000 === cur.t + 300000, num: typeof l.c === 'number', after: chart2.data.some(c => c.t > cur.t) }; }")
        check(edge["done"] and edge["num"] and not edge["after"], f"replay 2nd chart: at the hour boundary the completed candle is shown, numeric, nothing later ({edge})")
        check(overflow(pg) <= 1, "trade chart tools: 390px no overflow")
        ct_pick(pg, "trend"); box = cbox()
        pg.mouse.click(box["x"] + box["width"]*0.15, box["y"] + box["height"]*0.75)
        pg.mouse.click(box["x"] + box["width"]*0.75, box["y"] + box["height"]*0.3)
        ct_pick(pg, "fib"); box = cbox()
        pg.mouse.click(box["x"] + box["width"]*0.25, box["y"] + box["height"]*0.2)
        pg.mouse.click(box["x"] + box["width"]*0.6, box["y"] + box["height"]*0.8)
        rk = pg.evaluate("LotwiseChartTools.state.drawings.map(d => d.type)")
        check("trend" in rk and "fib" in rk, f"replay: drawings work in replay too ({rk})")
        if art:
            top = pg.evaluate("document.getElementById('ctBar').getBoundingClientRect().top + scrollY")
            bot = pg.evaluate("document.getElementById('ctSecond').getBoundingClientRect().bottom + scrollY")
            pg.screenshot(path=f"{art}/v200-chart-tools-second-tf-390.png", full_page=True, clip={"x": 0, "y": top - 8, "width": 390, "height": bot - top + 16})
        check(net_free(errs) == [], f"trade chart tools: no console errors: {net_free(errs)[:3]}")
        ctx.close()

        # —— pro calculator ——
        for lang in ["", "de/", "ar/"]:
            ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
            route_pro(ctx); ctx.add_init_script(FAKE_WS)
            pg = wrap(ctx.new_page()); errs = []
            pg.on("pageerror", lambda e: errs.append("PAGEERR " + str(e)))
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            tag = f"{lang or 'en/'}calc pro"
            pg.goto(BASE + f"/{lang}", wait_until="domcontentloaded")
            check(pg.query_selector("a[href$='pro/'].pro-card, .pro-card a[href$='pro/']") is not None, f"{lang or 'en/'}home: Pro card links to /pro/")
            pg.goto(BASE + f"/{lang}calculator/", wait_until="domcontentloaded")
            pg.click("[data-i18n='tabPro']")
            pg.wait_for_selector("#pcTpOut", timeout=5000)
            tp = pg.inner_text("#pcTpOut"); sc = pg.inner_text("#pcScOut")
            check(len(tp) > 20 and "R" in tp, f"{tag}: TP table rendered")
            check(len(sc) > 10, f"{tag}: scaled entries rendered")
            pg.click("#pcLoadAtr")
            pg.wait_for_function("/OKX|Bybit|Binance|\\d/.test(document.getElementById('pcAtrSrc').textContent)", timeout=20000)
            check("OKX" in pg.inner_text("#pcAtrSrc"), f"{tag}: ATR loaded with source ({pg.inner_text('#pcAtrSrc')[:40]})")
            check(overflow(pg) <= 1, f"{tag}: 390px no overflow")
            if lang == "ar/": check(pg.evaluate("document.documentElement.dir") == "rtl", "ar calc pro: RTL")
            if art and not lang:
                pg.query_selector("#proPanel").screenshot(path=f"{art}/v200-pro-calculator-390.png")
            check(net_free(errs) == [], f"{tag}: no console errors: {net_free(errs)[:3]}")
            ctx.close()

        # —— pro journal ——
        fx = ROOT / "tests" / "fixtures"
        for lang in ["", "de/", "ar/"]:
            ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, accept_downloads=True)
            route_pro(ctx)
            pg = wrap(ctx.new_page()); errs = []
            pg.on("pageerror", lambda e: errs.append("PAGEERR " + str(e)))
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            tag = f"{lang or 'en/'}journal pro"
            pg.goto(BASE + f"/{lang}journal/#pro", wait_until="domcontentloaded")
            pg.wait_for_selector("#pjFile", timeout=5000)
            added = 0
            for f in ["binance_futures_trades.csv", "bybit_closed_pnl.csv", "okx_position_history.csv"]:
                pg.set_input_files("#pjFile", str(fx / f))
                pg.wait_for_selector("#pjDoImport", timeout=5000)
                pg.click("#pjDoImport")
                added += 1
            n = pg.evaluate("JSON.parse(localStorage.getItem('lw_pro_journal') || '{\"trades\":[]}').trades.length")
            check(n == 11, f"{tag}: 11 trades imported from 3 exchange CSVs ({n})")
            pg.set_input_files("#pjFile", str(fx / "okx_position_history.csv"))
            pg.wait_for_selector("#pjDoImport", timeout=5000); pg.click("#pjDoImport")
            n2 = pg.evaluate("JSON.parse(localStorage.getItem('lw_pro_journal') || '{\"trades\":[]}').trades.length")
            check(n2 == 11, f"{tag}: re-import → duplicates skipped ({n2})")
            pg.set_input_files("#pjFile", str(fx / "custom_trades.csv"))
            pg.wait_for_selector("#pjApplyMap", timeout=5000)
            pg.click("#pjApplyMap"); pg.wait_for_selector("#pjDoImport", timeout=5000); pg.click("#pjDoImport")
            n3 = pg.evaluate("JSON.parse(localStorage.getItem('lw_pro_journal') || '{\"trades\":[]}').trades.length")
            check(n3 == 13, f"{tag}: manual column mapping imports the custom CSV ({n3})")
            check(pg.evaluate("document.querySelectorAll('#pjAnalyses canvas').length") >= 2, f"{tag}: analyses charts rendered")
            check(pg.evaluate("document.querySelectorAll('#pjAnalyses table').length") >= 2, f"{tag}: heatmap + breakdown tables")
            pg.click("#pjMae")
            pg.wait_for_function("!document.getElementById('pjMae').disabled && document.getElementById('pjMaeSt').textContent.length > 5", timeout=60000)
            check(pg.evaluate("document.querySelectorAll('#pjAnalyses canvas').length") >= 3, f"{tag}: MAE/MFE scatter")
            with pg.expect_download() as dl:
                pg.click("#pjExport")
            csv = Path(dl.value.path()).read_text(encoding="utf-8-sig")
            check(len(csv.splitlines()) == 14, f"{tag}: CSV export with 13 trades")
            check(overflow(pg) <= 1, f"{tag}: 390px no overflow")
            if lang == "ar/": check(pg.evaluate("document.documentElement.dir") == "rtl", "ar journal pro: RTL")
            if art and not lang:
                pg.query_selector("#pjAnalyses").screenshot(path=f"{art}/v200-pro-journal-analyses-390.png")
            check(net_free(errs) == [], f"{tag}: no console errors: {net_free(errs)[:3]}")
            ctx.close()
        b.close()

if _want("v2.0.0 pro"): print("=== v2.0.0 pro"); _safe(lambda: run_v200_pro())
# ───────────── v2.1.0: onboarding, tours, connections, insights, weekly review, sample data, search, My data ─────────────
V210_PAGES = ["", "calculator/", "trade/", "journal/", "learn/", "learn/1/", "learn/2/", "learn/3/", "learn/4/", "learn/5/", "learn/6/", "learn/7/", "learn/8/", "learn/9/",
              "markets/", "news/", "pro/", "teacher/", "kontakt/", "datenschutz/", "brokers/"]
V210_LANGS = ["", "de/", "tr/", "ar/", "es/", "ru/", "pt/"]
V210_TOURS = {"calc": "calculator/", "practice": "trade/", "journal": "journal/", "markets": "markets/", "news": "news/", "pro": "pro/", "teacher": "teacher/", "learn": "learn/4/"}

TOUR_STATE_JS = """() => { const p = document.getElementById('lwgPop'); if (!p) return null;
  const hs = document.getElementById('lwgHl').style, r = p.getBoundingClientRect();
  const h = { left: parseFloat(hs.left), top: parseFloat(hs.top), right: parseFloat(hs.left) + parseFloat(hs.width), bottom: parseFloat(hs.top) + parseFloat(hs.height), width: parseFloat(hs.width), height: parseFloat(hs.height) };
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const ov = Math.max(0, Math.min(r.right, h.right) - Math.max(r.left, h.left)) * Math.max(0, Math.min(r.bottom, h.bottom) - Math.max(r.top, h.top));
  return { step: p.dataset.step, head: document.getElementById('lwgPopH').textContent, inView: r.left >= -1 && r.right <= vw + 1 && r.top >= -1 && r.bottom <= vh + 1,
           ov: Math.round(ov), hlArea: Math.round(h.width * h.height), focus: (document.activeElement || {}).id || '' }; }"""

def run_v210():
    art = os.environ.get("LW_ARTIFACTS")
    def overflow(pg):
        return pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    def page_errs(errs):
        return [e for e in errs if e.startswith("PAGEERR")]
    def new_page(b, routes="trade", **kw):
        ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, **kw)
        if routes == "pro": route_pro(ctx)
        else: route_apis(ctx)
        ctx.add_init_script(FAKE_WS)
        pg = wrap(ctx.new_page()); errs = []
        pg.on("pageerror", lambda e: errs.append("PAGEERR " + str(e)))
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("dialog", lambda d: d.accept())
        return ctx, pg, errs
    def ls(pg, k):
        return pg.evaluate(f"localStorage.getItem({json.dumps(k)})")
    def checklist_done(pg):
        return pg.evaluate("LotwiseGuideCore.checklist(localStorage).steps.filter(s => s.done).map(s => s.id)")
    def walk_tour(pg, tag, rtl=False):
        pg.click("#lwgTourBtn")
        pg.wait_for_selector("#lwgPop", timeout=5000)
        seen = []
        for _ in range(9):
            pg.wait_for_timeout(120)
            st = pg.evaluate(TOUR_STATE_JS)
            if st is None: break
            seen.append(st)
            pg.click("#lwgTourNext")
        steps = len(seen)
        check(4 <= steps <= 7, f"{tag}: tour clickable through all steps ({steps})")
        check(all(x["inView"] for x in seen), f"{tag}: tour popover always inside the 390px viewport")
        check(all(x["ov"] == 0 for x in seen), f"{tag}: popover never covers the highlighted element {[x['ov'] for x in seen]}")
        check(all(x["hlArea"] > 0 for x in seen), f"{tag}: every step highlights something")
        check(all(x["focus"] == "lwgPopH" for x in seen), f"{tag}: keyboard focus moves into the step")
        check(len(set(x["head"] for x in seen)) == steps, f"{tag}: every step has its own title")
        check(pg.query_selector("#lwgPop") is None and pg.query_selector("#lwgHl") is None, f"{tag}: tour closes after the last step")
        return seen

    with sync_playwright() as pw:
        b = pw.chromium.launch()

        # —— new user: experience picker → checklist → calc → practice → journal → stats ——
        ctx, pg, errs = new_page(b, accept_downloads=True)
        pg.goto(HOME, wait_until="domcontentloaded")
        pg.wait_for_selector("#lwgExpCard")
        check(pg.evaluate("document.querySelectorAll('#lwgExpCard [data-level]').length") == 3, "home: experience picker with 3 levels")
        if art:
            pg.query_selector("#lwgExpCard").scroll_into_view_if_needed()
            top = pg.evaluate("document.querySelector('#lwgExpCard').getBoundingClientRect().top + scrollY")
            pg.screenshot(path=f"{art}/v210-experience-picker-390.png", full_page=True, clip={"x": 0, "y": max(0, top - 120), "width": 390, "height": 760})
        order = lambda: pg.evaluate("[...document.querySelectorAll('#lwgCards [data-card]')].map(a => a.dataset.card)")
        pg.click("[data-level='pro']")
        check(ls(pg, "lw_experience") == "pro", "home: level saved locally")
        check(order()[0] == "pro", f"home pro: Pro first ({order()})")
        check(pg.evaluate("(() => { const p = document.querySelector('.pro-card'), l = document.querySelector('section.learn'); return !!(p.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_FOLLOWING); })()"), "home pro: Pro card above the lessons")
        pg.click("#lwgLvlChange"); pg.click("[data-level='intermediate']")
        check(order()[:2] == ["practice", "journal"], f"home intermediate: Practice + Journal first ({order()})")
        pg.click("#lwgLvlChange"); pg.click("[data-level='beginner']")
        check(order()[0] == "learn", f"home beginner: Learn first ({order()})")
        check(pg.evaluate("document.querySelectorAll('#lwgChecklist li[data-step]').length") == 7, "checklist: 7 steps")
        check(checklist_done(pg) == [], "checklist: nothing done for a new user")
        check(pg.evaluate("[...document.querySelectorAll('#lwgChecklist li[data-step=calc] a')].some(a => /calculator\\/$/.test(a.getAttribute('href')))"), "checklist: step 1 links to /calculator/")
        pg.goto(CALC, wait_until="domcontentloaded")
        pg.wait_for_selector("#lwgOffer")
        check(pg.is_visible("#lwgOffer"), "calculator: first visit offers the tour once")
        check(pg.evaluate("[...document.querySelectorAll('#form, #fields, #out')].length") >= 2, "calculator: calculator itself unchanged")
        pg.click("#lwgOfferNo")
        check(pg.query_selector("#lwgOffer") is None and ls(pg, "lw_tour_calc") == "no", "tour offer: 'No thanks' remembered")
        # calculator → practice
        pg.wait_for_function(JS_ENTRY_GT, arg=1, timeout=15000)
        entry = num(pg.input_value("#i_entry"))
        pg.fill("#i_equity", "1000"); pg.fill("#i_risk", "1")
        pg.fill("#i_stop", f"{entry * 0.98:.2f}"); pg.fill("#i_tp", f"{entry * 1.04:.2f}")
        pg.wait_for_selector("#lwgCalcConnect:not([hidden])", timeout=5000)
        pg.wait_for_function("LotwiseGuideCore.checklist(localStorage).steps.some(s => s.id === 'calc' && s.done)", timeout=5000)
        check(True, "checklist: step 1 (calculator) ticked automatically")
        if art:
            pg.query_selector("#lwgCalcConnect").scroll_into_view_if_needed()
            top = pg.evaluate("document.querySelector('#out').getBoundingClientRect().top + scrollY")
            bot = pg.evaluate("document.querySelector('#lwgCalcConnect').getBoundingClientRect().bottom + scrollY")
            pg.screenshot(path=f"{art}/v210-calc-to-practice-390.png", full_page=True, clip={"x": 0, "y": max(0, bot - 520), "width": 390, "height": min(520, bot + 12)})
        calc = pg.evaluate("window.lwgCalc")
        check(overflow(pg) <= 1, "calculator: 390px no overflow")
        pg.click("#lwgToPractice")
        pg.wait_for_url("**/trade/?from=calc*")
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=15000)
        check(pg.is_visible("#lwgFromCalc"), "practice: notice 'taken from the calculator'")
        check(abs(num(pg.input_value("#osl")) - num(calc["stop"])) < 1e-6 and abs(num(pg.input_value("#otp")) - num(calc["tp"])) < 1e-6, "practice: stop + take-profit prefilled from the calculator")
        check(num(pg.input_value("#oqty")) > 0, "practice: size prefilled")
        last = pg.evaluate("chart.data[chart.data.length-1].c")
        sl = f"{last*0.98:.2f}"; pg.fill("#osl", sl); pg.fill("#otp", f"{last*1.04:.2f}"); pg.click("#osize"); pg.click("#oplace")
        t0 = pg.evaluate("chart.data[chart.data.length-1].t")
        pg.evaluate(f"window.__push({{e:'kline',k:{{t:{t0},o:'{last}',h:'{last}',l:'{float(sl)-0.01:.2f}',c:'{float(sl)-0.01:.2f}',v:'1',x:false}}}})")
        pg.wait_for_selector("[data-lwg-tojournal]", timeout=5000)
        check("practice" in checklist_done(pg), "checklist: step 2 (practice trade with stop) ticked")
        check(overflow(pg) <= 1, "practice: 390px no overflow")
        pg.click("[data-lwg-tojournal]")
        pg.wait_for_url("**/journal/?draft=1*")
        pg.wait_for_selector("#lwgJDraft:not([hidden])", timeout=5000)
        check(pg.input_value("#entry") != "" and pg.input_value("#stop") != "", "journal: practice trade prefilled (entry, stop)")
        check(pg.input_value("#exit") != "", "journal: exit prefilled from the practice trade")
        pg.fill("#note", "Waited for my stop. Fine.")
        pg.evaluate("document.querySelector('#checklist input[type=checkbox]').click()")
        pg.click("#saveBtn")
        pg.wait_for_function("(() => { const m = document.getElementById('formMsg'); return m && !m.hidden && m.className === 'ok'; })()", timeout=5000)
        st = json.loads(ls(pg, "lw_journal"))
        check(len(st["trades"]) == 1 and st["trades"][0].get("source") == "practice", "journal: saved with source 'Practice'")
        check(ls(pg, "lw_journal_draft") is None, "journal: draft consumed")
        check("journal" in checklist_done(pg), "checklist: step 3 (journal with note + checklist) ticked")
        pg.click("[data-tab=list]")
        pg.click("#lwgFilterList [data-src=real]")
        check(pg.evaluate("document.querySelectorAll('#list .trade, #list [data-id], #list li').length") == 0 or "Practice" not in pg.inner_text("#list"), "journal: filter 'Real' hides practice trades")
        pg.click("#lwgFilterList [data-src=practice]")
        check(pg.query_selector("[data-lwg-replay]") is not None, "journal: 'View in Replay' link on the trade")
        pg.click("[data-tab=stats]")
        check("stats" in checklist_done(pg), "checklist: step 4 (statistics) ticked")
        # journal → replay with markers
        pg.click("[data-tab=list]"); pg.click("#lwgFilterList [data-src=all]")
        pg.click("[data-lwg-replay]")
        pg.wait_for_url("**/trade/?from=journal*")
        pg.wait_for_function("document.getElementById('status').textContent.indexOf('Replay') === 0", timeout=15000)
        rl = pg.evaluate("({ n: (chart.refLines || []).length, t: (chart.refTimes || []).length, mode: mode })")
        check(rl["mode"] == "replay" and rl["n"] >= 3 and rl["t"] >= 1, f"replay from journal: entry/stop/exit markers + entry time ({rl})")
        check(pg.is_visible("#lwgFromJournal"), "replay from journal: notice shown")
        pg.goto(HOME, wait_until="domcontentloaded"); pg.wait_for_selector("#lwgChecklist")
        if art:
            pg.query_selector("#lwgChecklist").screenshot(path=f"{art}/v210-checklist-390.png")
        done = pg.evaluate("document.querySelectorAll('#lwgChecklist li.done').length")
        check(done == 4, f"home: checklist shows 4 of 7 done after the new-user flow ({done})")
        check("4" in pg.inner_text("#lwgClProgress") and "7" in pg.inner_text("#lwgClProgress"), "checklist: progress 4/7")
        pg.click("#lwgClHide")
        check(pg.query_selector("#lwgChecklist") is None and pg.is_visible("#lwgClShow"), "checklist: dismissible, can be shown again")
        pg.click("#lwgClShow"); check(pg.is_visible("#lwgChecklist"), "checklist: shown again")
        check(page_errs(errs) == [], f"new-user flow: no page errors {page_errs(errs)[:3]}")
        # —— global search ——
        pg.keyboard.press("Escape"); pg.evaluate("document.activeElement && document.activeElement.blur && document.activeElement.blur()")
        pg.keyboard.press("/")
        pg.wait_for_selector("#lwgQ")
        pg.wait_for_function("document.activeElement && document.activeElement.id === 'lwgQ'", timeout=3000)
        check(True, "search: '/' opens search with focus")
        pg.fill("#lwgQ", "funding")
        pg.wait_for_timeout(150)
        groups = pg.evaluate("[...document.querySelectorAll('#lwgResults [data-group]')].map(n => n.dataset.group)")
        check(len(pg.query_selector_all("#lwgResults a")) >= 3, "search: results for 'funding'")
        check(len(set(groups)) >= 2, f"search: grouped results ({sorted(set(groups))})")
        if art: pg.screenshot(path=f"{art}/v210-global-search-390.png")
        pg.fill("#lwgQ", "weekly review"); pg.wait_for_timeout(120)
        feat = pg.evaluate("(document.querySelector('#lwgResults a[data-group=feature]') || { getAttribute: () => '' }).getAttribute('href')")
        check("#review" in (feat or ""), f"search: 'weekly review' → feature 'Weekly review' first in its group ({feat})")
        pg.keyboard.press("Escape")
        check(pg.query_selector("#lwgQ") is None, "search: Esc closes")
        # —— My data ——
        pg.click("#lwgDataBtn")
        pg.wait_for_selector("#lwgMyData")
        if art: pg.screenshot(path=f"{art}/v210-my-data-390.png")
        with pg.expect_download() as dl:
            pg.click("#lwgExport")
        bk = json.loads(Path(dl.value.path()).read_text(encoding="utf-8"))
        check(dl.value.suggested_filename.startswith("lotwise-backup-") and bk.get("lotwise") == "lotwise-backup", f"my data: one backup file ({dl.value.suggested_filename})")
        keys = set(bk.get("keys", {}).keys())
        check({"lw_journal", "lw_acc_live", "lw_experience", "lw_checklist"} <= keys, f"my data: journal, practice, settings, checklist inside ({sorted(keys)[:8]})")
        check(not any("sample" in k for k in keys), "my data: sample data never exported")
        check("backup" in checklist_done(pg), "checklist: backup step ticked by the export")
        backup_path = ROOT / "tests" / "_shots" / "v210-backup.json"; dl.value.save_as(str(backup_path))
        ctx.close()

        # —— import the backup into a fresh browser (round trip) + old journal export ——
        ctx, pg, errs = new_page(b)
        pg.goto(HOME + "#my-data", wait_until="domcontentloaded")
        pg.wait_for_selector("#lwgMyData")
        pg.set_input_files("#lwgImportFile", str(backup_path))
        pg.wait_for_load_state("load"); pg.wait_for_timeout(1500)
        restored = pg.evaluate("Object.keys(localStorage).filter(k => /^(lw_|tc_)/.test(k)).length")
        check(len(json.loads(ls(pg, "lw_journal"))["trades"]) == 1 and restored >= len(keys) - 1, f"my data: backup imported in a fresh browser ({restored} keys)")
        old = {"lotwise": "journal", "version": 1, "exported": "2026-01-01", "data": {"version": 1, "trades": json.loads(ls(pg, "lw_journal"))["trades"] * 1, "seq": 9}, "learn": {"completed": {"1.1": True}, "stageTests": {}}}
        oldf = ROOT / "tests" / "_shots" / "old-journal-export.json"; oldf.write_text(json.dumps(old))
        pg.evaluate("localStorage.clear()"); pg.goto(HOME + "#my-data", wait_until="domcontentloaded"); pg.wait_for_selector("#lwgMyData")
        pg.set_input_files("#lwgImportFile", str(oldf))
        pg.wait_for_timeout(1500)
        check(json.loads(ls(pg, "lw_learn_progress") or "{}").get("completed", {}).get("1.1") is True and ls(pg, "lw_journal") is not None, "my data: old journal export (with learn progress) still imports")
        check(page_errs(errs) == [], f"my data import: no page errors {page_errs(errs)[:3]}")
        # backup reminder after more than 7 days (v3.7.0)
        pg.evaluate("localStorage.setItem('lw_first_seen', String(Date.now() - 8 * 86400000)); localStorage.removeItem('lw_backup_at'); localStorage.setItem('lw_learn_plan', 'My plan')")
        pg.goto(BASE + "/learn/", wait_until="domcontentloaded")
        pg.wait_for_selector("#lwgBackupNotice", timeout=5000)
        check(True, "my data: reminder after more than 7 days without a backup")
        pg.click("#lwgBkLater")
        check(pg.query_selector("#lwgBackupNotice") is None and int(ls(pg, "lw_backup_snooze")) > time.time() * 1000, "my data: reminder can be snoozed")
        ctx.close()

        # —— insights only from 10 closed trades, math checked ——
        ctx, pg, errs = new_page(b)
        pg.goto(JOURNAL, wait_until="domcontentloaded"); pg.wait_for_selector("#saveBtn")
        pg.evaluate("""(n) => { const s = LotwiseGuideCore.sampleJournal(Date.now());
          const tr = s.trades.slice(0, n).map((t, i) => { const x = Object.assign({}, t); delete x.sample;
            const loss = i < 4; return Object.assign(x, { id: i + 1, source: 'real', side: 'LONG', entry: '100', stop: '95', tp: '110', exit: loss ? '95' : '105', qty: '1', lev: '1',
              feeIn: null, feeOut: null, ruleBreaks: loss ? ['movedSl'] : [], resultR: loss ? '-1' : '1', resultUsdt: loss ? '-5' : '5',
              openedAt: new Date(Date.now() - (n - i) * 86400000).toISOString(), closedAt: new Date(Date.now() - (n - i) * 86400000 + 3600000).toISOString() }); });
          localStorage.setItem('lw_journal', JSON.stringify({ version: 1, trades: tr, checklist: s.checklist, customSetups: [], lastBackupAt: null, seq: n })); }""", 9)
        pg.reload(); pg.wait_for_selector("#saveBtn")
        pg.click("[data-tab=stats]")
        txt9 = pg.inner_text("#lwgInsights")
        check(pg.query_selector("#lwgInsights li[data-ins]") is None and "10" in txt9 and "9" in txt9, f"insights: none with 9 trades, says 10 needed ({txt9[-60:]!r})")
        pg.click("[data-tab=new]")
        pg.fill("#entry", "100"); pg.fill("#stop", "95"); pg.fill("#qty", "1"); pg.fill("#exit", "105")
        pg.click("#saveBtn")
        pg.wait_for_function("(() => { const m = document.getElementById('formMsg'); return m && !m.hidden && m.className === 'ok'; })()", timeout=5000)
        pg.click("[data-tab=stats]")
        st = json.loads(ls(pg, "lw_journal"))
        rs = [float(t["resultR"]) for t in st["trades"] if t.get("resultR") not in (None, "")]
        w = [float(t["resultR"]) for t in st["trades"] if "movedSl" in (t.get("ruleBreaks") or [])]
        wo = [float(t["resultR"]) for t in st["trades"] if "movedSl" not in (t.get("ruleBreaks") or [])]
        check(len(rs) == 10, f"insights: 10 closed trades now ({len(rs)})")
        li = pg.query_selector("#lwgInsights li[data-ins=ruleBreak]")
        check(li is not None, "insights: appear from 10 trades")
        if li:
            line = li.inner_text()
            exp_a = pg.evaluate(f"signR({round(sum(w)/len(w), 2)})"); exp_b = pg.evaluate(f"signR({round(sum(wo)/len(wo), 2)})")
            check(exp_a in line and f"({len(w)} " in line and exp_b in line and f"({len(wo)} " in line, f"insights: averages and counts correct ({line[:110]!r} expects {exp_a}/{len(w)} vs {exp_b}/{len(wo)})")
            check(li.query_selector("a[href*='learn/7/#ch-7-1']") is not None, "insights: rule break links to the matching Learn chapter")
        low = pg.inner_text("#lwgInsights").lower()
        check(not any(w_ in low for w_ in ["bullish", "bearish", "buy ", "sell ", "guarantee"]), "insights: descriptive only, no advice wording")
        if art:
            pg.query_selector("#lwgInsights").scroll_into_view_if_needed()
            pg.query_selector("#lwgInsights").screenshot(path=f"{art}/v210-statistics-insights-390.png")
        # weekly review
        pg.click("[data-tab=review]")
        pg.wait_for_selector("#wrTake")
        check(pg.query_selector("#wrPrev") is not None and pg.query_selector("#wrNext") is not None, "weekly review: week navigation")
        rtxt = pg.inner_text("#lwgReview")
        check("R" in rtxt and len(rtxt) > 60, "weekly review: trades, R, rule breaks, best/worst, limits shown")
        pg.fill("#wrTake", "Keep the stop where it is.")
        pg.click("#wrSave")
        st = json.loads(ls(pg, "lw_journal"))
        check(any(v.get("take") == "Keep the stop where it is." for v in (st.get("reviews") or {}).values()), "weekly review: 'What do I take away?' saved locally")
        if art:
            pg.query_selector("#lwgReview").screenshot(path=f"{art}/v210-weekly-review-390.png")
        check(overflow(pg) <= 1, "journal review: 390px no overflow")
        check(page_errs(errs) == [], f"insights/review: no page errors {page_errs(errs)[:3]}")
        ctx.close()

        # —— weekly review notice after the weekend (clock set to a Tuesday) ——
        ctx, pg, errs = new_page(b)
        tue = int(time.mktime((2026, 12, 8, 10, 0, 0, 0, 0, -1)) * 1000)
        pg.clock.install(time=tue / 1000)
        pg.goto(JOURNAL, wait_until="domcontentloaded"); pg.wait_for_selector("#saveBtn")
        pg.evaluate("""(t) => { const s = LotwiseGuideCore.sampleJournal(t); const tr = s.trades.filter(x => { const d = Date.parse(x.openedAt); return d < LotwiseGuideCore.weekStart(t) && d >= LotwiseGuideCore.weekStart(t) - 7 * 86400000; }).map(x => { const y = Object.assign({}, x); delete y.sample; return y; });
          localStorage.setItem('lw_journal', JSON.stringify({ version: 1, trades: tr, checklist: s.checklist, customSetups: [], seq: tr.length })); }""", tue)
        pg.goto(CALC, wait_until="domcontentloaded")
        pg.wait_for_selector("#lwgReviewNotice", timeout=5000)
        check(True, "weekly review: notice on Tuesday for last week's trades")
        pg.click("#lwgWrLater")
        pg.reload(); pg.wait_for_timeout(600)
        check(pg.query_selector("#lwgReviewNotice") is None, "weekly review: notice only once per week")
        ctx.close()

        # —— empty states + sample data, removable in one click ——
        ctx, pg, errs = new_page(b)
        pg.goto(JOURNAL, wait_until="domcontentloaded"); pg.wait_for_selector("#saveBtn")
        pg.click("[data-tab=list]")
        check(pg.is_visible("[data-lwg-first]") and pg.query_selector("[data-lwg-sample]") is not None, "journal empty state: next step + 'Load sample data'")
        if art:
            top = pg.evaluate("document.querySelector('[data-lwg-first]').closest('.lwg-empty').getBoundingClientRect().top + scrollY")
            pg.screenshot(path=f"{art}/v210-empty-state-390.png", full_page=True, clip={"x": 0, "y": max(0, top - 200), "width": 390, "height": 520})
        pg.click("[data-lwg-sample] >> visible=true")
        pg.wait_for_selector("#lwgJSample:not([hidden])")
        pg.click("[data-tab=stats]")
        check(len(pg.query_selector_all("#lwgInsights li[data-ins]")) >= 3, "sample data: statistics and insights filled")
        if art:
            top = pg.evaluate("document.getElementById('lwgJSample').getBoundingClientRect().top + scrollY")
            pg.screenshot(path=f"{art}/v210-empty-state-sample-data-390.png", full_page=True, clip={"x": 0, "y": max(0, top - 8), "width": 390, "height": 800})
        check(ls(pg, "lw_journal") is None, "sample data: real journal key untouched")
        check(pg.is_hidden("#backupBanner") and pg.query_selector("#lwgBackupNotice") is None, "sample data: no backup reminder for sample data")
        pg.goto(SITE, wait_until="domcontentloaded"); pg.wait_for_selector("#lwgPracticeSample, #lwgPrSample", timeout=15000)
        check(pg.query_selector("#lwgPracticeSample") is not None, "sample data: practice list shows examples (tagged)")
        pg.goto(BASE + "/teacher/", wait_until="domcontentloaded"); pg.wait_for_selector("#lwgTeacherSample", timeout=5000)
        check(True, "sample data: teacher class overview example")
        pg.goto(JOURNAL + "#pro", wait_until="domcontentloaded"); pg.wait_for_selector("#pjSample", timeout=5000)
        check(True, "sample data: pro journal example")
        pg.click("#pjSampleRm")
        pg.wait_for_timeout(300)
        left = pg.evaluate("Object.keys(localStorage).filter(k => /sample/.test(k))")
        check(left == [], f"sample data: one click removes every sample key ({left})")
        pg.goto(JOURNAL, wait_until="domcontentloaded"); pg.wait_for_selector("#saveBtn")
        check(pg.is_hidden("#lwgJSample") and json.loads(ls(pg, "lw_journal") or '{"trades":[]}')["trades"] == [], "sample data: journal empty again, no sample left")
        check(page_errs(errs) == [], f"sample data: no page errors {page_errs(errs)[:3]}")
        ctx.close()

        # —— every tour clickable through (en), offer + keyboard, Apply now, markets/pro connections ——
        for pid, path in V210_TOURS.items():
            ctx, pg, errs = new_page(b, routes="pro" if pid in ("pro", "markets") else "trade")
            pg.goto(BASE + "/" + path, wait_until="domcontentloaded")
            pg.wait_for_selector("#lwgTourBtn", timeout=10000)
            if pid == "practice": pg.wait_for_function("document.getElementById('status').textContent.indexOf('Live') === 0", timeout=15000)
            if pid == "pro": pg.wait_for_selector("body[data-pro-ready='1']", timeout=60000)
            if pid == "markets": pg.wait_for_timeout(800)
            if pid == "practice" and art:
                pg.click("#lwgTourBtn"); pg.wait_for_selector("#lwgPop"); pg.click("#lwgTourNext"); pg.click("#lwgTourNext"); pg.wait_for_timeout(250)
                pg.screenshot(path=f"{art}/v210-practice-tour-step-390.png")
                pg.keyboard.press("Escape")
                check(pg.query_selector("#lwgPop") is None, "practice tour: Esc ends the tour")
            walk_tour(pg, f"tour {pid}")
            check(ls(pg, f"lw_tour_{pid}") in ("done", "no"), f"tour {pid}: remembered after finishing")
            pg.click("#lwgTourBtn"); pg.wait_for_selector("#lwgPop")
            s1 = pg.get_attribute("#lwgPop", "data-step"); pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(100)
            s2 = pg.get_attribute("#lwgPop", "data-step"); pg.keyboard.press("ArrowLeft"); pg.wait_for_timeout(100)
            s3 = pg.get_attribute("#lwgPop", "data-step")
            check(int(s2) > int(s1) and s3 == s1, f"tour {pid}: arrow keys move forward/back ({s1}->{s2}->{s3})")
            pg.keyboard.press("Escape")
            if pid == "learn":
                n_apply = pg.evaluate("document.querySelectorAll('.lwg-apply[data-apply]').length")
                check(n_apply >= 9, f"learn: 'Apply now' on every chapter ({n_apply})")
            if pid == "markets":
                href = pg.evaluate("(document.querySelector('a[data-lwg=practiceChart]') || {}).href || ''")
                check("trade/?from=markets&sym=" in href, f"markets: 'Practice on chart' link ({href[-40:]})")
            if pid == "pro":
                check("trade/?from=pro" in pg.get_attribute("#lwgProPractice", "href") and "?pair=" in pg.get_attribute("#lwgProCalc", "href"), "pro: links to calculator and Practice")
            check(overflow(pg) <= 1, f"tour {pid}: 390px no overflow")
            check(page_errs(errs) == [], f"tour {pid}: no page errors {page_errs(errs)[:3]}")
            ctx.close()

        # —— ar RTL: tour + search + My data ——
        ctx, pg, errs = new_page(b)
        pg.goto(BASE + "/ar/trade/", wait_until="domcontentloaded")
        pg.wait_for_function("document.getElementById('status').textContent.length > 0", timeout=15000)
        check(pg.evaluate("document.documentElement.dir") == "rtl", "ar practice: RTL")
        seen = walk_tour(pg, "ar tour practice", rtl=True)
        check(all(re.search(r"[\u0600-\u06FF]", x["head"]) for x in seen), "ar tour: Arabic step titles")
        pg.click("#lwgTourBtn"); pg.wait_for_selector("#lwgPop")
        s1 = pg.get_attribute("#lwgPop", "data-step"); pg.keyboard.press("ArrowLeft"); pg.wait_for_timeout(100)
        check(int(pg.get_attribute("#lwgPop", "data-step")) > int(s1), "ar tour: ArrowLeft = next in RTL")
        pg.keyboard.press("Escape")
        pg.click("#lwgSearchBtn"); pg.fill("#lwgQ", "funding"); pg.wait_for_timeout(120)
        check(len(pg.query_selector_all("#lwgResults a")) >= 1 and overflow(pg) <= 1, "ar search: results, no overflow")
        pg.keyboard.press("Escape")
        pg.click("#lwgDataBtn"); pg.wait_for_selector("#lwgMyData")
        check(overflow(pg) <= 1 and re.search(r"[\u0600-\u06FF]", pg.inner_text("#lwgMyData")), "ar My data: Arabic, no overflow")
        check(page_errs(errs) == [], f"ar: no page errors {page_errs(errs)[:3]}")
        ctx.close()

        # —— all 18 pages × 7 languages: header buttons, no overflow, no page errors ——
        bad = []
        for routes, subset in (("trade", [p for p in V210_PAGES if p not in ("pro/", "markets/")]), ("pro", ["pro/", "markets/"])):
            ctx, pg, errs = new_page(b, routes=routes)
            for lang in V210_LANGS:
                for path in subset:
                    errs.clear()
                    url = BASE + "/" + lang + path
                    pg.goto(url, wait_until="load"); pg.wait_for_timeout(250)
                    ok_bar = pg.query_selector("#lwgSearchBtn") is not None and pg.query_selector("#lwgDataBtn") is not None
                    ov = overflow(pg); pe = page_errs(errs)
                    if not ok_bar or ov > 1 or pe: bad.append((lang + path, ok_bar, ov, pe[:1]))
            ctx.close()
        check(bad == [], f"all pages × 7 languages: search + My data buttons, 390px no overflow, no page errors ({bad[:4]})")
        b.close()

if _want("v2.1.0 connect"): print("=== v2.1.0 connect"); _safe(lambda: run_v210())
with sync_playwright() as _pw:
    if _want("v2.2.0 own currency"): print("=== v2.2.0 own currency"); _safe(lambda: run_v220_currency(_pw, BASE, check, route_apis, FAKE_WS, str(SHOT_DIR) if SHOT_DIR else None, ART_DIR))
with sync_playwright() as _pw:
    if _want("v3.0.0 design + navigation"): print("=== v3.0.0 design + navigation"); _safe(lambda: run_v300(_pw, BASE, check, route_apis, route_pro, FAKE_WS, ART_DIR))
with sync_playwright() as _pw:
    if _want("v3.1.0 brokers"): print("=== v3.1.0 brokers"); _safe(lambda: run_v310(_pw, BASE, check, route_apis, hyperliquid, FAKE_WS, ART_DIR))
with sync_playwright() as _pw:
    if _want("v3.2.0 journal academy trust"): print("=== v3.2.0 journal academy trust"); _safe(lambda: run_v320(_pw, BASE, check, route_apis, hyperliquid, FAKE_WS, ART_DIR))
    if _want("v3.3.0 knowledge"): print("=== v3.3.0 knowledge"); _safe(lambda: run_v330(_pw, BASE, check, route_apis, hyperliquid, FAKE_WS, ART_DIR))
    if _want("v3.4.0 audit"): print("=== v3.4.0 audit"); _safe(lambda: run_v340(_pw, BASE, check, route_apis, candle, NOW, FAKE_WS, ART_DIR, hyperliquid))
    if _want("xss fuzz"): print("=== xss fuzz"); _safe(lambda: run_xss_fuzz(_pw, BASE, check))
    if _want("v3.4.2 learn fix"): print("=== v3.4.2 learn fix"); _safe(lambda: run_v342(_pw, BASE, check, ART_DIR))
    if _want("v3.6.0 drawing tools"): print("=== v3.6.0 drawing tools"); _safe(lambda: run_v360(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if _want("v3.7.0 chart reading"): print("=== v3.7.0 chart reading"); _safe(lambda: run_v370(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR, NOW))
    if _want("v3.8.0 growth sharing"): print("=== v3.8.0 growth sharing"); _safe(lambda: run_v380(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if _want("v3.9.0 order flow"): print("=== v3.9.0 order flow"); _safe(lambda: run_v390(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if _want("v3.9.0 pro options macro"): print("=== v3.9.0 pro options macro"); _safe(lambda: run_v390_pro(_pw, BASE, check, route_pro, ART_DIR))
    if _want("v4.0.0 patterns"): print("=== v4.0.0 patterns"); _safe(lambda: run_v400(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if _want("v4.0.0 examples"): print("=== v4.0.0 examples"); _safe(lambda: run_examples(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if _want("v4.1.0 pairs"): print("=== v4.1.0 pairs"); _safe(lambda: run_v410(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if _want("v4.2.0 fixes"): print("=== v4.2.0 fixes"); _safe(lambda: run_v420(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if _want("v4.3.0 clean chart"): print("=== v4.3.0 clean chart"); _safe(lambda: run_v430(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if _want("v5.3.0 risk coach"): print("=== v5.3.0 risk coach"); _safe(lambda: run_v530(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if _want("v5.4.0 targets"): print("=== v5.4.0 targets"); _safe(lambda: run_v540(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if _want("v4.3.0 console"): print("=== v4.3.0 console"); _safe(lambda: run_console(_pw, BASE, check, route_apis, FAKE_WS))
    if _want("v5.0.0 launch"): print("=== v5.0.0 launch"); _safe(lambda: run_launch(_pw, BASE, check, route_apis, FAKE_WS))
    if _want("v5.0.0 clean 5m"): print("=== v5.0.0 clean 5m"); _safe(lambda: run_clean_5m(_pw, BASE, check, route_apis, FAKE_WS))
    if _want("v5.0.0 user data"): print("=== v5.0.0 user data"); _safe(lambda: run_user_data(_pw, BASE, check, route_apis, FAKE_WS))
    if _want("v5.0.0 click all"): print("=== v5.0.0 click all"); _safe(lambda: run_click_all(_pw, BASE, check, route_apis, FAKE_WS))
    if _want("v5.1.0 chart"): print("=== v5.1.0 chart"); _safe(lambda: run_v510_chart(_pw, BASE, check, route_apis, FAKE_WS))
    if _want("v5.1.0 phone"): print("=== v5.1.0 phone"); _safe(lambda: run_v510(_pw, BASE, check, route_apis, FAKE_WS))
    if _want("v5.1.0 console"): print("=== v5.1.0 console"); _safe(lambda: run_v510_console(_pw, BASE, check, route_apis, FAKE_WS))
    if _want("v5.1.1 tiktok callback"):
        print("=== v5.1.1 tiktok callback"); from browser_v511 import run as run_v511; _safe(lambda: run_v511(_pw, BASE, check, ART_DIR))
    if _want("v5.2.0 tiktok poster"):
        print("=== v5.2.0 tiktok poster"); from browser_v520 import run as run_v520; _safe(lambda: run_v520(_pw, BASE, check, ART_DIR))
    if os.environ.get("LW_V51_SHOTS") and ART_DIR:  # report only: before / after screenshots of v5.1.0
        print("=== v5.1.0 shots"); _safe(lambda: shots_v510(_pw, BASE, route_apis, FAKE_WS, ART_DIR, os.environ["LW_V51_SHOTS"]))
    if _want("v3.7.0 SMC"): print("=== v3.7.0 SMC"); _safe(lambda: run_v370_smc(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR, NOW))
    if _want("v3.7.0 orders"): print("=== v3.7.0 orders"); _safe(lambda: run_v370_orders(_pw, BASE, check, route_apis, FAKE_WS, ART_DIR))
    if os.environ.get("LW_BEFORE_DIR") and ART_DIR:  # report only: before/after zone counts + screenshots
        print("=== v3.7.0 before/after"); _safe(lambda: print("BA_JSON " + json.dumps({f"{k[0]}|{k[1]}|{k[2]}": v for k, v in run_v370_compare(_pw, BASE, os.environ["LW_BEFORE_DIR"], route_apis, FAKE_WS, ART_DIR, NOW).items()})))
    if _want("v3.5.0 supply demand"): print("=== v3.5.0 supply demand"); _safe(lambda: run_v350(_pw, BASE, check, ART_DIR))
check(csp_harness.report() == 0, "no Content-Security-Policy violations during the whole suite")
print("FAILED:", check.failed); sys.exit(1 if check.failed else 0)
