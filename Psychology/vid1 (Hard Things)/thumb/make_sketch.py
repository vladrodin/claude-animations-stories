"""make_sketch.py: render the flat chalk-on-graphite thumbnail SKETCHES (sketch.html, no 3D set, no shot from the video), then finish them.
Owner, 10 Dec 2026: "the thumbnail needs to be simple and should not be a shot from our video. Make sketches."
render:  draws sketch H1, H2 at 1920x1080, saves raw_H1.png etc (lossless), prints every console / page error (CHALK FIT FAIL ...).
finish:  the same feed grade as make_thumb.py, downsized to 1280x720, feed sizes (360x202, 246x138), sketch_sizes.jpg, zone overlay.
usage (from Animation/):
  bash _shared/toolkit/turn.sh .venv/bin/python "2D/Psychology/vid1 (Hard Things)/thumb/make_sketch.py" render [H1] [H2] ...
  .venv/bin/python "2D/Psychology/vid1 (Hard Things)/thumb/make_sketch.py" finish [H1] [H2] ...
"""
import asyncio, base64, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D = Path(__file__).resolve().parent; ROOT = D.parents[3]
sys.path.append(str(ROOT / "_shared/toolkit"))
GRADE = {"gamma": 0.80, "black": 0.018, "gain": 1.0, "sat": 1.04}   # same feed grade as make_thumb.py (still Chalk Noir)
KEYS = ("H1", "H2", "L1", "B1", "T1", "T2", "T3", "R", "P1", "P2", "P3", "Q1", "Q2", "Q3")  # P* = PsychToons-format stick thumbnails in stick.html, white, no grade (10 Dec)  # R = rough pencil concept sheet in roughs.html (10 Dec); T* = cartoon thumbnails in toon.html (PsychToons format, 10 Dec)

EVAL = None

async def render(keys):
    from tk import chrome, chrome_args
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=chrome(), args=chrome_args())
        for k in keys:
            errs = []; pg = await b.new_page(viewport={"width": 1920, "height": 1080})
            pg.on("pageerror", lambda e: errs.append("PAGE " + str(e)))
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            await pg.goto((D / ("roughs.html" if k == "R" else "stick.html" if k[0] in "PQ" else "toon.html" if k.startswith("T") else "sketch.html")).as_uri())
            try: await pg.wait_for_function("window.READY===true", timeout=60000)
            except Exception: sys.exit("never ready: " + json.dumps(errs))
            info = await pg.evaluate(f"drawSketch('{k}')")
            d = await pg.evaluate("document.getElementById('c').toDataURL('image/png').split(',')[1]")
            (D / f"raw_{k}.png").write_bytes(base64.b64decode(d))
            if EVAL: print("EVAL:", await pg.evaluate(EVAL))
            print(f"{k}: {info}"); print(f"   errors: {json.dumps(sorted(set(errs)), indent=1)}"); await pg.close()
        await b.close()

def grade(im):
    a = np.asarray(im.convert("RGB")).astype(np.float32) / 255
    a = np.clip((a - GRADE["black"]) / (1 - GRADE["black"]), 0, 1) ** GRADE["gamma"] * GRADE["gain"]
    l = a @ np.array([0.2126, 0.7152, 0.0722], np.float32); a = l[..., None] + (a - l[..., None]) * GRADE["sat"]
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))

def finish(keys):
    feed = []
    for k in keys:
        raw = Image.open(D / f"raw_{k}.png").convert("RGB")
        im = (raw if k[0] in "PQ" else grade(raw)).resize((1280, 720), Image.LANCZOS)
        im.save(D / f"sketch_{k}.png"); im.save(D / f"sketch_{k}.jpg", quality=92, optimize=True)
        kb = (D / f"sketch_{k}.jpg").stat().st_size / 1024
        s360 = im.resize((360, 202), Image.LANCZOS); s246 = im.resize((246, 138), Image.LANCZOS)
        s360.save(D / f"sketch_{k}_360.png"); s246.save(D / f"sketch_{k}_246.png")
        ov = im.copy(); dr = ImageDraw.Draw(ov, "RGBA"); dr.rectangle([1280 - 180, 720 - 90, 1279, 719], outline=(255, 0, 255, 255), width=3)
        dr.rectangle([64, 36, 1280 - 64, 720 - 36], outline=(0, 255, 255, 160), width=2); ov.save(D / f"check_{k}_zones.jpg", quality=88)
        g = np.asarray(im.convert("L")).astype(np.float32)
        print(f"{k}: jpg {kb:.0f} KB  mean luma {g.mean():.1f}  dark(<50) {np.mean(g < 50) * 100:.0f}%  hot(>200) {np.mean(g > 200) * 100:.2f}%  "
              f"luma>235 {np.mean(g > 235) * 100:.3f}%  bottom-right zone mean {g[630:, 1100:].mean():.1f}")
        feed.append((k, im, s360, s246))
    W = 640 + 360 + 246 + 4 * 24; H = len(feed) * (360 + 40) + 24
    sh = Image.new("RGB", (W, H), (236, 236, 236)); dr = ImageDraw.Draw(sh)
    try: fnt = ImageFont.truetype(str(ROOT / "_shared/fonts/Kalam-Regular.ttf"), 18)
    except Exception: fnt = None
    y = 24
    for k, im, s360, s246 in feed:
        x = 24
        for lab, img in ((f"{k}: 1280x720 (shown 640)", im.resize((640, 360), Image.LANCZOS)), (f"{k}: 360x202", s360), (f"{k}: 246x138", s246)):
            dr.text((x, y - 2), lab, fill=(40, 40, 40), font=fnt); sh.paste(img, (x, y + 22)); x += img.width + 24
        y += 360 + 40
    sh.save(D / "sketch_sizes.jpg", quality=92); print("sheet:", D / "sketch_sizes.jpg")

if __name__ == "__main__":
    a = sys.argv[1:]; EVAL = None
    if "--eval" in a: i = a.index("--eval"); EVAL = a[i + 1]; a = a[:i] + a[i + 2:]
    keys = [k for k in a[1:] if k in KEYS] or list(KEYS)
    if a and a[0] == "render": asyncio.run(render(keys))
    elif a and a[0] == "finish": finish(keys)
    else: print(__doc__)
