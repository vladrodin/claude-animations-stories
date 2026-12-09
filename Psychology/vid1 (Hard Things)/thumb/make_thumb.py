"""make_thumb.py: render the Hard Things thumbnail candidates from make_thumb.html (the film's own 3D HOME set), then finish them.
render:  draws thumb A / B at 1920x1080 with the GL supersampled (?ss=3), saves raw_A.png / raw_B.png (lossless), prints every console /
         page error (CHALK FIT FAIL, LIGHT, CHALK FACING, CAMERA ...) and the LIGHT numbers.
finish:  a feed grade (blacks kept, mids lifted, a touch more contrast), downsized by Lanczos to 1280x720 (1.5x supersampled again):
         thumb_X.png + thumb_X.jpg (< 2 MB), the feed sizes (360x202, 246x138), thumb_sizes.jpg, and a timestamp-zone overlay.
usage (from Animation/):
  bash _shared/toolkit/turn.sh .venv/bin/python "2D/Psychology/vid1 (Hard Things)/thumb/make_thumb.py" render [A] [B] [--set '{"A": {...}}']
  .venv/bin/python "2D/Psychology/vid1 (Hard Things)/thumb/make_thumb.py" finish [A] [B]
"""
import asyncio, base64, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D = Path(__file__).resolve().parent; ROOT = D.parents[3]
sys.path.append(str(ROOT / "_shared/toolkit"))
GRADE = {"gamma": 0.80, "black": 0.018, "gain": 1.0, "sat": 1.04}   # the feed grade (owner brief: brighter + more contrast, still Chalk Noir)

EVAL = None
async def render(keys, over):
    from tk import chrome, chrome_args
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=chrome(), args=chrome_args())
        for k in keys:
            errs = []; pg = await b.new_page(viewport={"width": 1920, "height": 1080})
            pg.on("pageerror", lambda e: errs.append("PAGE " + str(e)))
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            await pg.add_init_script(f"window.TH_SET = {json.dumps(over)};")
            await pg.goto((D / "make_thumb.html").as_uri() + "?ss=3")
            try: await pg.wait_for_function("window.READY===true", timeout=60000)
            except Exception: sys.exit("never ready: " + json.dumps(errs))
            info = await pg.evaluate(f"drawThumb('{k}')")
            info = await pg.evaluate(f"drawThumb('{k}')")          # second draw: standees settle (drawn on twos), lights final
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
        im = grade(raw).resize((1280, 720), Image.LANCZOS)
        im.save(D / f"thumb_{k}.png"); im.save(D / f"thumb_{k}.jpg", quality=92, optimize=True)
        kb = (D / f"thumb_{k}.jpg").stat().st_size / 1024
        s360 = im.resize((360, 202), Image.LANCZOS); s246 = im.resize((246, 138), Image.LANCZOS)
        s360.save(D / f"thumb_{k}_360.png"); s246.save(D / f"thumb_{k}_246.png")
        ov = im.copy(); dr = ImageDraw.Draw(ov, "RGBA"); dr.rectangle([1280 - 180, 720 - 90, 1279, 719], outline=(255, 0, 255, 255), width=3)
        dr.rectangle([64, 36, 1280 - 64, 720 - 36], outline=(0, 255, 255, 160), width=2); ov.save(D / f"check_{k}_zones.jpg", quality=88)
        g = np.asarray(im.convert("L")).astype(np.float32)
        print(f"{k}: jpg {kb:.0f} KB  mean luma {g.mean():.1f}  dark(<50) {np.mean(g < 50) * 100:.0f}%  hot(>200) {np.mean(g > 200) * 100:.2f}%  "
              f"luma>235 {np.mean(g > 235) * 100:.3f}%  bottom-right zone mean {g[630:, 1100:].mean():.1f}")
        feed.append((k, im, s360, s246))
    # the sizes sheet: each candidate at 640 wide (the 1280 scaled), 360 and 246 side by side, real pixels for the small ones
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
    sh.save(D / "thumb_sizes.jpg", quality=92); print("sheet:", D / "thumb_sizes.jpg")

if __name__ == "__main__":
    a = sys.argv[1:]; over = {}; EVAL = None
    if "--eval" in a: i = a.index("--eval"); EVAL = a[i + 1]; a = a[:i] + a[i + 2:]
    if "--set" in a: i = a.index("--set"); over = json.loads(a[i + 1]); a = a[:i] + a[i + 2:]
    keys = [k for k in a[1:] if k in ("A", "B")] or ["A", "B"]
    if a and a[0] == "render": asyncio.run(render(keys, over))
    elif a and a[0] == "finish": finish(keys)
    else: print(__doc__)
