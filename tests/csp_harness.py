"""Run the Playwright suite under the site's real Content-Security-Policy.

Every page ships a strict CSP <meta> (no 'unsafe-eval'). Playwright's wait_for_function()
builds its predicate with eval() inside the page, which that CSP correctly refuses, so it is
replaced by polling page.evaluate() (DevTools protocol, not subject to the page CSP).
bypass_csp is refused, and every CSP violation Chromium reports is collected so the suite
can assert there are none.
"""
import time

from playwright.sync_api import Browser, Error as PwError, Frame, Page

VIOLATIONS = {}


def _poll(target, expression, arg=None, polling=None, timeout=None, **_):
    deadline = time.time() + (30000 if timeout is None else timeout) / 1000.0
    step = (polling if isinstance(polling, (int, float)) else 50) / 1000.0
    last = None
    while True:
        try:
            v = target.evaluate(expression, arg) if arg is not None else target.evaluate(expression)
            if v:
                return v
        except PwError as e:
            last = e
        if time.time() > deadline:
            raise PwError(f"Timeout {timeout}ms exceeded (polled wait_for_function)"
                          f"{' – last: ' + str(last)[:120] if last else ''}")
        time.sleep(step)


def _watch(pg):
    def on_console(m):
        if "Content Security Policy" in m.text or "Content-Security-Policy" in m.text:
            k = m.text[:220]
            VIOLATIONS[k] = VIOLATIONS.get(k, 0) + 1
    pg.on("console", on_console)


# v5.3.0: new users size by risk % in Practice. The older sections were written for a user who types the
# (only on Practice pages /trade/ – other pages must stay free of stored data)
# quantity, so every test browser starts as such a user ("Enter quantity myself"), unless the page URL
# contains "lwfresh" (the v5.3.0 section tests the real first visit) or a choice is already stored.
LEGACY_SIZE = ("try{if(/\\/trade\\//.test(location.pathname)&&location.search.indexOf('lwfresh')<0&&!localStorage.getItem('lw-practice-size'))"
               "localStorage.setItem('lw-practice-size','{\"mode\":\"qty\",\"pct\":\"0.5\",\"own\":false}')}catch(e){}")


def install():
    if getattr(Page, "_lw_csp_harness", False):
        return
    Page._lw_csp_harness = True
    Page.wait_for_function = lambda self, expression, **kw: _poll(self, expression, **kw)
    Frame.wait_for_function = lambda self, expression, **kw: _poll(self, expression, **kw)

    orig_ctx = Browser.new_context
    orig_page = Browser.new_page

    def new_context(self, *a, **kw):
        if kw.get("bypass_csp"):
            raise RuntimeError("bypass_csp is not allowed: the suite must run under the real CSP")
        ctx = orig_ctx(self, *a, **kw)
        ctx.on("page", _watch)
        ctx.add_init_script(LEGACY_SIZE)
        return ctx

    def new_page(self, *a, **kw):
        if kw.get("bypass_csp"):
            raise RuntimeError("bypass_csp is not allowed: the suite must run under the real CSP")
        pg = orig_page(self, *a, **kw)
        _watch(pg)
        pg.context.add_init_script(LEGACY_SIZE)
        return pg

    Browser.new_context = new_context
    Browser.new_page = new_page


def report():
    total = sum(VIOLATIONS.values())
    print("=== CSP violations reported by Chromium during the suite:", total)
    for k, n in sorted(VIOLATIONS.items(), key=lambda x: -x[1])[:40]:
        print(f"{n:5d}  {k}")
    return total
