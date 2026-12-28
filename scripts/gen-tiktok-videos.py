#!/usr/bin/env python3
"""Builds the short Lotwise learning videos in src/media/tiktok/ (own content, own drawings, no music):
each scene is an HTML card (1080×1920) rendered with Playwright, then ffmpeg joins the scenes with short fades
and a silent audio track (H.264 + AAC, 30 fps, faststart – the format TikTok's PULL_FROM_URL accepts).
Also writes src/media/tiktok/videos.json (list shown on /tiktok/ and checked by the helper).

Usage: python3 scripts/gen-tiktok-videos.py   (needs Playwright + Chromium and ffmpeg; output is committed)
"""
import json
import os
import subprocess
import tempfile

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "src", "media", "tiktok")
FONT = "file://" + os.path.join(ROOT, "src", "fonts", "NotoSans-Regular.woff2")
SCENE_S, FADE_S = 3.6, 0.5

CSS = """
@font-face{font-family:Noto;src:url('%s') format('woff2')}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1920px;background:#101412;color:#E4E8E5;font-family:Noto,system-ui,sans-serif;
  display:flex;flex-direction:column;justify-content:center;padding:120px 96px;gap:44px}
.brand{position:absolute;top:96px;left:96px;font-size:44px;font-weight:800;color:#35C982;letter-spacing:.5px}
.step{font-size:40px;color:#35C982;font-weight:700;letter-spacing:2px;text-transform:uppercase}
h1{font-size:96px;line-height:1.08;font-weight:800}
h2{font-size:72px;line-height:1.12;font-weight:800}
.de{font-size:40px;color:#A1AAA3;line-height:1.3;margin-top:-20px}
.big{font-size:64px;line-height:1.25}
.box{background:#151B18;border:3px solid #2A3630;border-radius:36px;padding:56px}
.mono{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:60px;color:#E4E8E5}
.ok{color:#35C982}.bad{color:#F0726B}
.note{position:absolute;bottom:96px;left:96px;right:96px;font-size:34px;color:#A1AAA3;line-height:1.35}
""" % FONT


def page(body, note="Learning aid – no investment advice · Lernhilfe – keine Anlageberatung"):
    return f"<!DOCTYPE html><html><head><meta charset='utf-8'><style>{CSS}</style></head><body><div class='brand'>Lotwise</div>{body}<p class='note'>{note}</p></body></html>"


def candles_svg(highlight=None):
    """Own deterministic example candles (no market data), optional zone and reading arrow."""
    import math
    w, h, n = 760, 760, 26
    closes, o = [], 100.0
    for i in range(n):
        c = o + math.sin(i * 0.7) * 1.6 + (0.9 if i > 15 else -0.35)
        closes.append((o, c))
        o = c
    lo = min(min(a, b) for a, b in closes) - 2.5
    hi = max(max(a, b) for a, b in closes) + 2.5
    y = lambda v: h - (v - lo) / (hi - lo) * h
    cw = w / n
    parts = [f"<svg width='{w}' height='{h}' viewBox='0 0 {w} {h}' xmlns='http://www.w3.org/2000/svg'>"]
    zl, zh = 96.2, 97.6
    parts.append(f"<rect x='0' y='{y(zh):.1f}' width='{w}' height='{y(zl) - y(zh):.1f}' fill='#35C98226' stroke='#35C982' stroke-dasharray='10 8' stroke-width='3'/>")
    for i, (a, b) in enumerate(closes):
        x = i * cw + cw * 0.18
        col = "#35C982" if b >= a else "#F0726B"
        wick_hi, wick_lo = max(a, b) + 0.7 + (i % 3) * 0.25, min(a, b) - 0.7 - (i % 2) * 0.3
        parts.append(f"<line x1='{x + cw * 0.32:.1f}' x2='{x + cw * 0.32:.1f}' y1='{y(wick_hi):.1f}' y2='{y(wick_lo):.1f}' stroke='{col}' stroke-width='4'/>")
        top, bot = y(max(a, b)), y(min(a, b))
        parts.append(f"<rect x='{x:.1f}' y='{top:.1f}' width='{cw * 0.64:.1f}' height='{max(4, bot - top):.1f}' rx='4' fill='{col}'/>")
    last_x = w - 90
    if highlight == "long":
        parts.append(f"<path d='M{last_x - 60:.0f} {y(zh) - 40:.0f} l60 -170 l60 170' fill='none' stroke='#35C982' stroke-width='10' stroke-linecap='round' stroke-dasharray='18 14'/>")
    if highlight == "short":
        parts.append(f"<path d='M{last_x - 60:.0f} {y(zl) + 40:.0f} l60 170 l60 -170' fill='none' stroke='#F0726B' stroke-width='10' stroke-linecap='round' stroke-dasharray='18 14'/>")
    parts.append("</svg>")
    return "".join(parts)


VIDEOS = [
    {
        "file": "position-size.mp4",
        "title_en": "Position size in 3 steps",
        "title_de": "Positionsgröße in 3 Schritten",
        "caption": "Position size in 3 steps: risk per trade, stop distance, size. Learning aid – no investment advice. #trading #learning #riskmanagement",
        "scenes": [
            "<p class='step'>Lotwise · learn</p><h1>Position size in 3&nbsp;steps</h1><p class='de'>Positionsgröße in 3 Schritten</p>",
            "<p class='step'>Step 1 · Schritt 1</p><h2>Risk per trade</h2><p class='de'>Risiko pro Trade</p>"
            "<div class='box'><p class='mono'>1,000 × 1 % = <span class='ok'>10</span></p><p class='de' style='margin-top:16px'>Account 1,000 USDT, risk 1 % → 10 USDT · Konto 1.000 USDT, Risiko 1 % → 10 USDT</p></div>",
            "<p class='step'>Step 2 · Schritt 2</p><h2>Stop distance</h2><p class='de'>Abstand zum Stop</p>"
            "<div class='box'><p class='mono'>100 → 98 = <span class='bad'>2 %</span></p><p class='de' style='margin-top:16px'>Entry 100, stop 98 · Einstieg 100, Stop 98</p></div>",
            "<p class='step'>Step 3 · Schritt 3</p><h2>Position size</h2><p class='de'>Positionsgröße</p>"
            "<div class='box'><p class='mono'>10 ÷ 2 % = <span class='ok'>500</span></p><p class='de' style='margin-top:16px'>If the stop is hit, you lose about 10 USDT – not more. · Wird der Stop erreicht, verlierst du etwa 10 USDT.</p></div>",
            "<h2>Leverage changes the margin – not the risk.</h2><p class='de'>Der Hebel ändert die Margin – nicht das Risiko.</p>"
            "<p class='big' style='color:#35C982'>lotwise-app.github.io</p><p class='de'>Free calculator in the browser · Kostenloser Rechner im Browser</p>",
        ],
    },
    {
        "file": "long-short.mp4",
        "title_en": "One chart – two readings (long and short)",
        "title_de": "Ein Chart – zwei Lesarten (Long und Short)",
        "caption": "One chart, two readings: the long reading and the short reading of the same zone. Learning aid – reading of a model, no signal. #trading #learning #chartreading",
        "scenes": [
            "<p class='step'>Lotwise · learn</p><h1>One chart – two readings</h1><p class='de'>Ein Chart – zwei Lesarten</p>",
            f"<h2>A zone from earlier lows</h2><p class='de'>Eine Zone aus früheren Tiefs</p><div class='box'>{candles_svg()}</div>",
            f"<p class='step ok'>Long reading · Long-Lesart</p><div class='box'>{candles_svg('long')}</div>"
            "<p class='big'>If price holds above the zone, a model reads it as support.</p><p class='de'>Hält der Kurs über der Zone, liest ein Modell sie als Unterstützung.</p>",
            f"<p class='step bad'>Short reading · Short-Lesart</p><div class='box'>{candles_svg('short')}</div>"
            "<p class='big'>If price closes below the zone, a model reads it as broken.</p><p class='de'>Schließt der Kurs unter der Zone, liest ein Modell sie als gebrochen.</p>",
            "<h2>Both readings at once – no signal.</h2><p class='de'>Immer beide Lesarten – kein Signal.</p>"
            "<p class='big' style='color:#35C982'>lotwise-app.github.io</p><p class='de'>Practise with virtual money · Mit virtuellem Geld üben</p>",
        ],
        "note": "Learning aid – reading of a model · Lernhilfe – Lesart eines Modells",
    },
]


def render(pw, tmp, v):
    b = pw.chromium.launch()
    pg = b.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
    pngs = []
    for i, body in enumerate(v["scenes"]):
        html = os.path.join(tmp, f"{v['file']}.{i}.html")
        with open(html, "w", encoding="utf-8") as f:
            f.write(page(body, v.get("note", "Learning aid – no investment advice · Lernhilfe – keine Anlageberatung")))
        pg.goto("file://" + html)
        pg.evaluate("document.fonts.ready")
        png = os.path.join(tmp, f"{v['file']}.{i}.png")
        pg.screenshot(path=png)
        pngs.append(png)
    b.close()
    return pngs


def encode(pngs, out):
    args = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
    for p in pngs:
        args += ["-loop", "1", "-framerate", "30", "-t", str(SCENE_S), "-i", p]
    args += ["-f", "lavfi", "-t", str(len(pngs) * SCENE_S), "-i", "anullsrc=channel_layout=stereo:sample_rate=44100"]
    chain, last = [], "[0:v]"
    for i in range(1, len(pngs)):
        lab = f"[x{i}]"
        chain.append(f"{last}[{i}:v]xfade=transition=fade:duration={FADE_S}:offset={i * (SCENE_S - FADE_S):.2f}{lab}")
        last = lab
    chain.append(f"{last}format=yuv420p[v]")
    args += ["-filter_complex", ";".join(chain), "-map", "[v]", "-map", f"{len(pngs)}:a",
             "-c:v", "libx264", "-preset", "slow", "-crf", "26", "-r", "30", "-pix_fmt", "yuv420p", "-profile:v", "high",
             "-c:a", "aac", "-b:a", "48k", "-shortest", "-movflags", "+faststart", "-map_metadata", "-1", "-fflags", "+bitexact", out]
    subprocess.run(args, check=True)


def duration(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path], capture_output=True, text=True, check=True)
    return round(float(r.stdout.strip()), 1)


def main():
    os.makedirs(OUT, exist_ok=True)
    listing = []
    with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
        for v in VIDEOS:
            out = os.path.join(OUT, v["file"])
            encode(render(pw, tmp, v), out)
            listing.append({"file": v["file"], "title_en": v["title_en"], "title_de": v["title_de"], "caption": v["caption"],
                            "duration": duration(out), "width": 1080, "height": 1920, "bytes": os.path.getsize(out)})
            print(v["file"], listing[-1]["duration"], "s", listing[-1]["bytes"], "bytes")
    with open(os.path.join(OUT, "videos.json"), "w", encoding="utf-8") as f:
        json.dump({"note": "Own Lotwise learning videos (no music, no third-party footage). Built by scripts/gen-tiktok-videos.py.",
                   "videos": listing}, f, ensure_ascii=False, indent=2)
        f.write("\n")


if __name__ == "__main__":
    main()
