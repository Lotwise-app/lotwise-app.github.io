"""v4.3 chart cleanliness helpers (shared by the Playwright test and the before/after screenshots)."""
import json, pathlib

FIX = pathlib.Path(__file__).parent / "fixtures" / "examples"
TF_MS = {"5m": 300000, "1h": 3600000, "4h": 14400000}

# every overlay switch on the trade page: SMC, chart reading history, patterns & day trading, order flow
ALL_ON_JS = """() => {
  const ids = [...document.querySelectorAll('#learnStruct,#learnFvg,#learnOb,#learnSd,#learnBrk,#learnLiq,#learnPd,#learnIdm,#lrHist,[data-pat],#pat_phist,[data-of]')];
  ids.forEach(el => { if (!el.checked) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); } });
  const cf = document.getElementById('pat_cfilter'); if (cf) { cf.value = 'zones'; cf.dispatchEvent(new Event('change', { bubbles: true })); }
  return ids.length;
}"""


def fixture(sym, tf):
    d = json.loads((FIX / f"{sym}-{tf}.json").read_text())
    return [{"t": c[0], "o": c[1], "h": c[2], "l": c[3], "c": c[4], "v": c[5]} for c in d["candles"]]


def inject(pg, candles, tf):
    """Show these candles in Replay mode (no live updates may replace them); the last candle is the replay candle."""
    pg.evaluate("""([arr, ms]) => {
      try { stopLive(); } catch (e) {}
      try { mode = 'replay'; } catch (e) {}
      chart.offset = 0; chart._learnCache = null; chart._lrKey = null;
      chart.setData(arr.map(c => ({ t: c.t, o: +c.o, h: +c.h, l: +c.l, c: +c.c, v: +c.v })), ms);
    }""", [candles, TF_MS[tf]])
    pg.wait_for_timeout(250)

# v4.3: with a shared label / zone budget a kind can be crowded out when everything is on. Tests that need a kind on the
# chart show only that layer (like a learner who switches the others off) and restore the switches afterwards.
KIND_SWITCH = {"fvg": "learnFvg", "ob": "learnOb", "sd": "learnSd", "brk": "learnBrk", "liq": "learnLiq", "idm": "learnIdm",
               "pd": "learnPd", "bos": "learnStruct", "choch": "learnStruct"}
ISOLATE_JS = """(id) => {
  const ids = ['learnStruct','learnFvg','learnOb','learnSd','learnBrk','learnLiq','learnPd','learnIdm'];
  const prev = {}; ids.forEach(i => { const el = document.getElementById(i); prev[i] = !!(el && el.checked); });
  ids.forEach(i => { const el = document.getElementById(i); if (!el) return; const want = i === id;
    if (el.checked !== want) { el.checked = want; el.dispatchEvent(new Event('change', { bubbles: true })); } });
  chart._lrKey = null; chart.draw();
  return prev;
}"""
RESTORE_JS = """(prev) => {
  Object.keys(prev).forEach(i => { const el = document.getElementById(i); if (el && el.checked !== prev[i]) { el.checked = prev[i]; el.dispatchEvent(new Event('change', { bubbles: true })); } });
  chart._lrKey = null; chart.draw();
}"""


def isolate(pg, kind):
    """Only the layer of this kind on; returns the previous switch state (for restore)."""
    prev = pg.evaluate(ISOLATE_JS, KIND_SWITCH[kind])
    pg.wait_for_timeout(150)
    return prev


def restore(pg, prev):
    if prev:
        pg.evaluate(RESTORE_JS, prev)
        pg.wait_for_timeout(150)
