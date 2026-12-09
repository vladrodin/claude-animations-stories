"""LOOK TEST 3: the same two animatic frames in four treatments (25 Nov 2026).
usage (from Animation/):  .venv/bin/python 2D/Kratos/look-test-3/render_options.py [--styles 0,1,2,3]
-> look-test-3/out/opt<k>_f<1|2>.jpg (1920x1080) and out/options_sheet.jpg (rows = treatments, columns = frames)."""
import sys, json, base64, asyncio, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent
REPO = next(p for p in HERE.parents if (p / "_shared" / "toolkit").is_dir())
sys.path.insert(0, str(REPO / "_shared" / "toolkit")); from tk import CHROME
from PIL import Image, ImageDraw, ImageFont
OUT = HERE / "out"; OUT.mkdir(exist_ok=True)
FRAMES = [(1, 43.2), (2, 81.6)]
NAMES = {0: "0 Current", 1: "1 Black-figure vase", 2: "2 Fresco / carved stone", 3: "3 Ink and halftone"}

async def render(styles):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        for k in styles:
            pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
            await pg.goto((HERE / "index.html").as_uri() + f"?style={k}")
            try: await pg.wait_for_function("window.READY===true", timeout=60000)
            except Exception: sys.exit(f"style {k}: page never got ready; errors: " + json.dumps(errs, indent=1))
            for fi, t in FRAMES:
                d = await pg.evaluate(f"(() => {{ draw({t}); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }})()")
                (OUT / f"opt{k}_f{fi}.jpg").write_bytes(base64.b64decode(d))
            print(f"style {k}: errors {sorted(set(errs)) or 'none'}"); await pg.close()
        await b.close()

def labelled(k, fi):
    im = Image.open(OUT / f"opt{k}_f{fi}.jpg").convert("RGB"); d = ImageDraw.Draw(im)
    try: f = ImageFont.truetype(str(REPO / "_shared/toolkit/fonts/Anton-Regular.ttf"), 64)
    except Exception: f = ImageFont.load_default()
    s = f"{NAMES[k]}  ·  frame {fi}"; w = d.textlength(s, font=f)
    d.rectangle([0, 0, w + 48, 100], fill=(16, 12, 10)); d.text((24, 12), s, font=f, fill=(255, 211, 107))
    p = OUT / f"lab{k}_f{fi}.jpg"; im.save(p, quality=90); return str(p)

if __name__ == "__main__":
    a = sys.argv[1:]; styles = [int(x) for x in a[a.index("--styles") + 1].split(",")] if "--styles" in a else [0, 1, 2, 3]
    asyncio.run(render(styles))
    tiles = [labelled(k, fi) for k in [0, 1, 2, 3] for fi, _ in FRAMES if (OUT / f"opt{k}_f{fi}.jpg").exists()]
    subprocess.run([str(REPO / ".venv/bin/python"), str(REPO / "_shared/toolkit/look.py"), "sheet", str(OUT / "options_sheet.jpg"), *tiles, "--w", "1600", "--cols", "2"], check=True)
    for t in tiles: pathlib.Path(t).unlink()
    print("sheet -> out/options_sheet.jpg")
