"""Chibi round 2 (reference proportions). usage (repo .venv): python "2D/Kratos/styles/render_chibi2.py"
Writes out/hero_overview.jpg (all 6 variants) and out/hero_N.jpg (each variant at 6 moments: idle, point + talk, rage,
shock, shrug, bonk, each with its accents)."""
import sys, base64, asyncio, pathlib
import numpy as np, cv2
HERE = pathlib.Path(__file__).resolve().parent
REPO = next(p for p in HERE.parents if (p / "_shared" / "toolkit").is_dir())
sys.path.insert(0, str(REPO / "_shared" / "toolkit")); from tk import CHROME
OUT = HERE / "out"; OUT.mkdir(exist_ok=True)
async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        await pg.goto((HERE / "chibi2.html").as_uri()); await pg.wait_for_timeout(1500)
        if errs: print("PAGE ERRORS:", errs); await b.close(); return
        await pg.wait_for_function("window.READY===true")
        for m in ["overview"] + [str(i) for i in range(1, 7)]:
            d = await pg.evaluate(f"(() => {{ MODE = '{m}'; draw(); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }})()")
            im = cv2.imdecode(np.frombuffer(base64.b64decode(d), np.uint8), cv2.IMREAD_COLOR)
            cv2.imwrite(str(OUT / ("hero_overview.jpg" if m == "overview" else f"hero_{m}.jpg")), im, [cv2.IMWRITE_JPEG_QUALITY, 93])
        print("PAGE ERRORS:", errs or "none"); await b.close()
asyncio.run(main())
