"""v5.2.0 /tiktok/ – Lotwise Poster: the whole TikTok flow on the real page against the real helper code
(tests/tiktok_worker_dev.mjs runs worker/src/index.js locally with a fake TikTok API; the browser reaches it
through *.workers.dev like on the live site). Desktop and phone (390×844 touch).
Checks the TikTok Direct Post UX rules: account name + avatar, privacy without a default, interactions off by
default and greyed out when the account turned them off, commercial content disclosure, music confirmation,
"may take a few minutes" note, post + draft + status, error explanation, disconnect; English first, German below."""
import json
import os
import socket
import subprocess
import time
import urllib.error
import urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
W = "https://lotwise-tiktok-test.workers.dev"


def _free_port():
    s = socket.socket()
    s.bind(("127.0.0.1", 0))
    p = s.getsockname()[1]
    s.close()
    return p


def run(pw, BASE, check, ART_DIR=None):
    port = _free_port()
    dev = subprocess.Popen(["node", os.path.join(ROOT, "tests", "tiktok_worker_dev.mjs"), str(port), BASE], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    try:
        line = dev.stdout.readline()
        check(line.startswith("ready"), f"tiktok: local helper started ({line.strip()!r})")
        H = f"http://127.0.0.1:{port}"
        b = pw.chromium.launch()
        for devname, vp, touch in (("desktop", {"width": 1280, "height": 900}, False), ("phone", {"width": 390, "height": 844}, True)):
            _flow(b, BASE, H, check, ART_DIR, devname, vp, touch)
        b.close()
    finally:
        dev.terminate()


class _KeepRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


_NO_REDIRECT = urllib.request.build_opener(_KeepRedirect)


def _calls(H):
    return json.loads(urllib.request.urlopen(H + "/__test/calls").read())


def _next(H, path, status, body):
    req = urllib.request.Request(H + "/__test/next", data=json.dumps({"path": path, "status": status, "body": body}).encode(), method="POST")
    urllib.request.urlopen(req).read()


def _flow(b, BASE, H, check, ART_DIR, dev, vp, touch):
    ctx = b.new_context(viewport=vp, is_mobile=touch, has_touch=touch, locale="de-DE")
    pg = ctx.new_page()
    logs, errs, foreign = [], [], []
    pg.on("console", lambda m: logs.append(m.type + ": " + m.text) if m.type in ("error", "warning") else None)
    pg.on("pageerror", lambda e: errs.append(str(e)))

    def on_req(r):
        u = r.url
        if not (u.startswith(BASE) or u.startswith(W) or u.startswith("https://www.tiktok.com/v2/auth/authorize/") or u.startswith("data:")):
            foreign.append(u)
    pg.on("request", on_req)

    # 1) helper not set up yet (worker.json without address): honest message, videos still visible
    #    (worker.json is replaced here, so this does not depend on the address stored in the repository)
    empty_cfg = lambda r: r.fulfill(status=200, content_type="application/json", body='{"url": ""}')
    empty_pred = lambda url: url.split("?")[0].endswith("/tiktok/worker.json")
    ctx.route(empty_pred, empty_cfg)
    pg.goto(f"{BASE}/tiktok/", wait_until="load")
    pg.wait_for_selector("#videoList label.vid")
    check(pg.is_visible("#setupBox") and not pg.is_visible("#connectBox") and not pg.is_visible("#composer"), f"tiktok {dev}: helper not set up → clear message, no sign-in button")
    check(pg.locator("#videoList label.vid").count() == 2, f"tiktok {dev}: own videos listed from /media/tiktok/videos.json")
    h1 = pg.inner_text("h1")
    check("Lotwise Poster – post our own learning videos to TikTok" in h1 and "eigene Lern-Videos" in h1, f"tiktok {dev}: title English first, German below")
    check(pg.evaluate("document.documentElement.lang") == "en" and pg.evaluate("[...document.querySelectorAll('.de')].every(e => e.lang === 'de')"), f"tiktok {dev}: lang en, German parts lang=de")
    check(pg.locator('meta[name="robots"][content*="noindex"]').count() == 1, f"tiktok {dev}: noindex")

    # 2) helper configured
    ctx.unroute(empty_pred, empty_cfg)
    ctx.route(lambda url: url.split("?")[0].endswith("/tiktok/worker.json"), lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps({"url": W})))

    def to_helper(route):
        # forwarded by hand (not route.fetch): the redirect from /oauth/start must reach the browser unchanged
        req = route.request
        hdrs = {k: v for k, v in req.all_headers().items() if k.lower() in ("origin", "authorization", "content-type")}
        r = urllib.request.Request(H + req.url[len(W):], data=req.post_data_buffer, method=req.method, headers=hdrs)
        try:
            resp = _NO_REDIRECT.open(r, timeout=20)
            status, rh, body = resp.status, resp.headers, resp.read()
        except urllib.error.HTTPError as e:
            status, rh, body = e.code, e.headers, e.read()
        loc = rh.get("Location") or ""
        if status == 302 and loc.startswith("https://www.tiktok.com/v2/auth/authorize/"):
            # play TikTok's part here (check the authorize request, send the user back with a code), so the browser
            # only follows one redirect to our own page – redirect chains through intercepted hosts differ between versions
            route.fulfill(status=302, headers={"Location": tiktok_back(loc)}, body=b"")
            return
        route.fulfill(status=status, headers={k: v for k, v in rh.items() if k.lower() not in ("content-length", "transfer-encoding", "connection", "date")}, body=body)
    # predicates instead of glob patterns: glob matching of URLs with a query string differs between Playwright versions
    ctx.route(lambda url: url.startswith(W + "/"), to_helper)

    def tiktok_back(url):
        from urllib.parse import urlparse, parse_qs
        q = parse_qs(urlparse(url).query)
        ok = (q.get("scope") == ["user.info.basic,video.publish,video.upload"] and q.get("redirect_uri") == [BASE + "/tiktok/"]
              and q.get("code_challenge_method") == ["S256"] and len(q.get("code_challenge", [""])[0]) == 64 and "client_secret" not in q)
        check(ok, f"tiktok {dev}: TikTok authorize request – 3 scopes, our redirect, PKCE, no secret")
        return f"{BASE}/tiktok/?code=test-code-123&scopes=user.info.basic&state={q['state'][0]}"
    # TikTok itself must never be reached from the test
    ctx.route(lambda url: "tiktok.com" in url.split("/")[2], lambda r: r.abort())

    pg.goto(f"{BASE}/tiktok/", wait_until="load")
    pg.wait_for_selector("#connectBox:not([hidden])")
    scopes = pg.inner_text("#connectBox .scopes")
    check(all(s in scopes for s in ("user.info.basic", "video.publish", "video.upload")), f"tiktok {dev}: the three permissions are explained before sign-in")
    check(not pg.is_visible("#composer") and not pg.is_visible("#setupBox"), f"tiktok {dev}: nothing to post before connecting")
    if ART_DIR:
        pg.screenshot(path=os.path.join(ART_DIR, f"tiktok-{dev}-connect.png"), full_page=True)

    # 3) sign in → back on /tiktok/ with the connected account
    nav = []
    pg.on("framenavigated", lambda f: nav.append(f.url) if f == pg.main_frame else None)
    pg.click("#connect")
    try:
        pg.wait_for_selector("#accountBox:not([hidden])", timeout=20000)
    except Exception:
        print("DEBUG tiktok sign-in: url", pg.url, "| navigations", nav, "| body", pg.inner_text("body")[:600].replace("\n", " "),
              "| helper calls", [c["path"] for c in _calls(H)], "| console", logs[:5], "| errors", errs[:5])
        raise
    pg.wait_for_selector("#composer:not([hidden])")
    check(pg.evaluate("location.search") == "", f"tiktok {dev}: sign-in code removed from the address bar")
    check(pg.inner_text("#displayName") == "Lotwise Test" and pg.evaluate("document.getElementById('avatar').src.startsWith('data:image/')") and pg.is_visible("#avatar"),
          f"tiktok {dev}: connected account – display name + avatar (user.info.basic)")
    sid = pg.evaluate("localStorage.getItem('lw_tiktok_session')")
    check(bool(sid) and len(sid) > 30 and "act." not in sid, f"tiktok {dev}: browser keeps only an opaque connection id, no token")
    check(pg.evaluate("sessionStorage.getItem('lw_tiktok_nonce')") is None, f"tiktok {dev}: one-time browser check removed after sign-in")
    tok = [c for c in _calls(H) if c["path"] == "/v2/oauth/token/"][-1]
    check(tok["body"]["code"] == "test-code-123" and tok["body"]["client_secret"] == "<secret ok>" and len(tok["body"].get("code_verifier", "")) > 40, f"tiktok {dev}: helper exchanged the code with secret + PKCE verifier")
    check("Lotwise Test" in pg.inner_text("#creatorName") and "@lotwise.test" in pg.inner_text("#creatorName") and pg.is_visible("#creatorAvatar"), f"tiktok {dev}: 'Posting to' shows creator nickname, @username and avatar")

    # 4) defaults: no privacy, interactions off, duet greyed out, disclosure off, music unticked, buttons off
    opts = pg.evaluate("[...document.querySelectorAll('#privacy option')].map(o => o.value)")
    check(pg.eval_on_selector("#privacy", "e => e.value") == "" and opts == ["", "PUBLIC_TO_EVERYONE", "MUTUAL_FOLLOW_FRIENDS", "SELF_ONLY"], f"tiktok {dev}: privacy options from creator_info, no default ({opts})")
    inter = pg.evaluate("['allowComment','allowDuet','allowStitch'].map(i => [document.getElementById(i).checked, document.getElementById(i).disabled])")
    check(inter == [[False, False], [False, True], [False, False]], f"tiktok {dev}: comment/duet/stitch unticked; duet greyed out (off in the account) ({inter})")
    check(pg.is_visible("#interNote"), f"tiktok {dev}: note why duet is greyed out")
    check(not pg.is_checked("#disclose") and not pg.is_visible("#discloseBox") and not pg.is_checked("#music"), f"tiktok {dev}: disclosure off, music confirmation unticked")
    check(pg.is_disabled("#postNow") and pg.is_disabled("#sendDraft"), f"tiktok {dev}: post + draft off until a video is chosen")
    check("may take a few minutes" in pg.inner_text("#composer") and "ein paar Minuten" in pg.inner_text("#composer"), f"tiktok {dev}: 'may take a few minutes' note")
    mt = pg.inner_text("#musicText")
    check("Music Usage Confirmation" in mt and pg.locator('#musicText a[href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en"]').count() == 1 and "Branded Content Policy" not in mt, f"tiktok {dev}: music confirmation text + link")

    # 5) choose a video → preview + editable caption; post needs privacy + music
    pg.click("#videoList label.vid >> nth=0")
    check(pg.is_visible("#preview") and pg.evaluate("document.getElementById('preview').src.endsWith('/media/tiktok/position-size.mp4')"), f"tiktok {dev}: preview player for the chosen video")
    pg.wait_for_function("document.getElementById('preview').readyState >= 1", timeout=10000)
    check(pg.evaluate("document.getElementById('preview').duration") > 10, f"tiktok {dev}: preview video loads (duration {pg.evaluate('document.getElementById(\"preview\").duration')})")
    check(pg.input_value("#caption").startswith("Position size in 3 steps"), f"tiktok {dev}: caption prefilled from the video")
    pg.fill("#caption", "Position size in 3 steps – test caption #learning")
    check(pg.inner_text("#capCount") == str(len("Position size in 3 steps – test caption #learning")), f"tiktok {dev}: caption counter")
    check(not pg.is_disabled("#sendDraft") and pg.is_disabled("#postNow"), f"tiktok {dev}: draft possible, post still off")
    check("Choose who can view" in pg.inner_text("#whyOff"), f"tiktok {dev}: says why 'Post now' is off")
    pg.select_option("#privacy", "SELF_ONLY")
    check(pg.is_disabled("#postNow"), f"tiktok {dev}: post still off without music confirmation")
    pg.check("#music")
    check(not pg.is_disabled("#postNow"), f"tiktok {dev}: post on after privacy + music confirmation")

    # 6) commercial content disclosure
    pg.click("#disclose")
    check(pg.is_visible("#discloseBox") and pg.is_visible("#discloseNeed") and pg.is_disabled("#postNow"), f"tiktok {dev}: disclosure on → must choose your brand / branded content, post off")
    pg.check("#brandContent")
    check(pg.eval_on_selector("#privacy", "e => e.value") == "" and pg.evaluate("document.querySelector('#privacy option[value=SELF_ONLY]').disabled") and pg.is_visible("#privacyNote"),
          f"tiktok {dev}: branded content → 'Only me' not allowed, choice cleared")
    check("Paid partnership" in pg.inner_text("#labelHint") and "Branded Content Policy" in pg.inner_text("#musicText"), f"tiktok {dev}: label 'Paid partnership' + Branded Content Policy in the declaration")
    pg.uncheck("#brandContent")
    pg.check("#brandOrganic")
    check("Promotional content" in pg.inner_text("#labelHint") and not pg.evaluate("document.querySelector('#privacy option[value=SELF_ONLY]').disabled"), f"tiktok {dev}: your brand → 'Promotional content', private allowed again")
    pg.uncheck("#brandOrganic")
    pg.click("#disclose")
    pg.select_option("#privacy", "SELF_ONLY")
    pg.check("#allowComment")
    if ART_DIR:
        pg.screenshot(path=os.path.join(ART_DIR, f"tiktok-{dev}-compose.png"), full_page=True)

    # 7) error explained (TikTok has not audited the app yet)
    _next(H, "/v2/post/publish/video/init/", 403, {"error": {"code": "unaudited_client_can_only_post_to_private_accounts", "message": "Please review our integration guidelines", "log_id": "LOG1"}})
    pg.click("#postNow")
    pg.wait_for_selector("#errBox:not([hidden])")
    et = pg.inner_text("#errBox")
    check("not reviewed this app yet" in et and "Only me" in et and "noch nicht geprüft" in et and "LOG1" in et, f"tiktok {dev}: unaudited_client error explained in English + German")
    if ART_DIR:
        pg.screenshot(path=os.path.join(ART_DIR, f"tiktok-{dev}-error.png"), full_page=True)

    # 8) post now → status
    pg.click("#postNow")
    pg.wait_for_selector("#statusList li .okc", timeout=20000)
    st = pg.inner_text("#statusList")
    check("Posted" in st and "Veröffentlicht" in st, f"tiktok {dev}: status shown after 'Post now' ({st[:80]!r})")
    check(pg.is_hidden("#errBox"), f"tiktok {dev}: old error cleared")
    post = [c for c in _calls(H) if c["path"] == "/v2/post/publish/video/init/"][-1]["body"]
    pi = post["post_info"]
    check(post["source_info"] == {"source": "PULL_FROM_URL", "video_url": BASE + "/media/tiktok/position-size.mp4"}, f"tiktok {dev}: PULL_FROM_URL from /media/tiktok/")
    check(pi["privacy_level"] == "SELF_ONLY" and pi["title"] == "Position size in 3 steps – test caption #learning" and pi["disable_comment"] is False and pi["disable_duet"] is True and pi["disable_stitch"] is True
          and pi["brand_content_toggle"] is False and pi["brand_organic_toggle"] is False, f"tiktok {dev}: post settings exactly as chosen ({pi})")

    # 9) send as draft → inbox status
    pg.click("#sendDraft")
    pg.wait_for_function("document.getElementById('statusList').innerText.includes('inbox')", timeout=20000)
    check("TikTok app" in pg.inner_text("#statusList") and "TikTok-App" in pg.inner_text("#statusList"), f"tiktok {dev}: draft → 'open the TikTok app to finish'")
    check(any(c["path"] == "/v2/post/publish/inbox/video/init/" for c in _calls(H)), f"tiktok {dev}: draft uses the inbox upload (video.upload)")
    if ART_DIR:
        pg.screenshot(path=os.path.join(ART_DIR, f"tiktok-{dev}-status.png"), full_page=True)

    # layout on the phone: no sideways scrolling, big enough buttons
    over = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check(over <= 0, f"tiktok {dev}: no horizontal overflow ({over}px)")
    small = pg.evaluate("[...document.querySelectorAll('button')].filter(b => b.offsetParent).filter(b => b.getBoundingClientRect().height < 44).map(b => b.id)")
    check(not small, f"tiktok {dev}: buttons at least 44px high ({small})")

    # 10) disconnect → revoke + forget
    n_before = len([c for c in _calls(H) if c["path"] == "/v2/oauth/revoke/"])
    pg.click("#disconnect")
    pg.wait_for_selector("#connectBox:not([hidden])")
    check(len([c for c in _calls(H) if c["path"] == "/v2/oauth/revoke/"]) == n_before + 1, f"tiktok {dev}: disconnect revokes at TikTok")
    check(pg.evaluate("localStorage.getItem('lw_tiktok_session')") is None and pg.is_hidden("#composer") and pg.is_hidden("#accountBox"), f"tiktok {dev}: disconnected – id forgotten, composer hidden")

    # 11) TikTok sends the user back with an error
    pg.goto(f"{BASE}/tiktok/?error=access_denied&error_description=user%20cancelled&state=x", wait_until="load")
    pg.wait_for_selector("#errBox:not([hidden])")
    check("cancelled the TikTok sign-in" in pg.inner_text("#errText") and "abgebrochen" in pg.inner_text("#errTextDe") and pg.evaluate("location.search") == "", f"tiktok {dev}: access_denied explained, address cleaned")

    check(not errs, f"tiktok {dev}: no page errors ({errs[:3]})")
    # the one expected line: Chromium logs the deliberate 403 of step 7 (TikTok "unaudited" error) as a failed resource
    expected = [l for l in logs if "status of 403" in l]
    rest = [l for l in logs if "status of 403" not in l]
    check(len(expected) <= 1 and not rest, f"tiktok {dev}: no console errors / CSP reports besides the deliberate 403 ({rest[:3]})")
    check(not foreign, f"tiktok {dev}: no requests to other hosts ({foreign[:3]})")
    ctx.close()
