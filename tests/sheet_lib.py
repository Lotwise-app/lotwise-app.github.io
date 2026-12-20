"""v5.1: on a phone (≤ 600 px) every chart switch of /trade/ sits in the "⚙ Display" bottom sheet.
wrap(pg) makes the older tests act like a user there: when a check / click / select targets a control inside the
sheet, the sheet is opened first (⚙ button) and closed again afterwards (Esc). On the desktop nothing changes."""

_IN = """(s) => { try { const e = document.querySelector(s), b = document.getElementById('ccOpen');
  return !!(e && e.closest('#chartCtrls') && b && getComputedStyle(b).display !== 'none'); } catch (x) { return false; } }"""
_MENU = "(s) => { try { const e = document.querySelector(s); return !!(e && e.getAttribute('aria-haspopup')); } catch (x) { return false; } }"
_OPEN = "() => { const c = document.getElementById('chartCtrls'); return !!(c && c.classList.contains('cc-open')); }"


def wrap(pg):
    if getattr(pg, "_lw_sheet", False):
        return pg
    orig = {n: getattr(pg, n) for n in ("check", "uncheck", "click", "select_option", "set_checked", "is_visible", "is_hidden", "fill", "tap")}

    def inside(sel):
        try:
            return isinstance(sel, str) and pg.evaluate(_IN, sel)
        except Exception:
            return False

    def opened():
        try:
            return pg.evaluate(_OPEN)
        except Exception:
            return False

    def open_():
        if not opened():
            orig["click"]("#ccOpen")
            pg.wait_for_function(_OPEN, timeout=5000)

    def close_():
        if opened():
            pg.keyboard.press("Escape")
            pg.wait_for_timeout(50)

    def action(name):
        def f(sel, *a, **k):
            if not inside(sel):
                return orig[name](sel, *a, **k)
            was = opened()
            open_()
            # a group button opens a menu inside the sheet – keep the sheet open for the next pick
            keep = name == "click" and pg.evaluate(_MENU, sel)
            r = orig[name](sel, *a, **k)
            if not was and not keep:
                pg.wait_for_timeout(60)  # a drawing tool closes the sheet itself – Esc would cancel the tool
                close_()
            return r
        return f

    def probe(name):
        def f(sel, *a, **k):
            if not inside(sel) or opened():
                return orig[name](sel, *a, **k)
            open_()
            r = orig[name](sel, *a, **k)
            close_()
            return r
        return f

    for n in ("check", "uncheck", "click", "select_option", "set_checked", "fill", "tap"):
        setattr(pg, n, action(n))
    for n in ("is_visible", "is_hidden"):
        setattr(pg, n, probe(n))
    wfs = pg.wait_for_selector

    def wait_for_selector(sel, *a, **k):
        # a switch inside the closed sheet is there but not visible: "attached" is what the user can reach via ⚙
        if k.get("state", "visible") == "visible" and isinstance(sel, str):
            kk = dict(k); kk["state"] = "attached"
            h = wfs(sel, *a, **kk)
            if inside(sel):
                return h
        return wfs(sel, *a, **k)
    pg.wait_for_selector = wait_for_selector
    pg._lw_sheet = True
    return pg
