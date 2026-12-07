"""shoot.py: render a style-lab page's frames to PNG (psychology channel style lab, 7 Dec 2026).
usage (from Animation/):  .venv/bin/python 2D/Psychology/style_lab/shoot.py <page.html> [NAME ...]
The page must define window.FRAMES (list of frame names, e.g. ['A', 'B']) and an async window.renderFrame(name) that draws
the whole frame into <canvas id="c" width="1920" height="1080"> and resolves when it is done.
Writes <page folder>/out/<NAME>.png (1920x1080) and prints every console error and page error (a frame with errors is a fault).
Uses the kit's browser (_shared/toolkit/tk.py: file:// modules allowed, so three.js loads from kit_b/vendor through an import map)."""
import sys, asyncio, base64, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk
from playwright.async_api import async_playwright

async def main(page_path, names):
    page_path = pathlib.Path(page_path).resolve(); out = page_path.parent / "out"; out.mkdir(exist_ok=True)
    async with async_playwright() as p:
        b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("console", lambda m: errs.append(f"console.{m.type}: {m.text}") if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        await pg.goto(page_path.as_uri()); await pg.wait_for_function("!!(window.FRAMES && window.renderFrame)", timeout=60000)   # !! : a function value would be CALLED by Playwright
        await pg.evaluate("document.fonts.ready.then(() => 1)")
        names = names or await pg.evaluate("window.FRAMES")
        for n in names:
            await pg.evaluate("n => window.renderFrame(n)", n)
            url = await pg.evaluate("document.getElementById('c').toDataURL('image/png')")
            f = out / f"{n}.png"; f.write_bytes(base64.b64decode(url.split(",", 1)[1])); print("wrote", f)
        await b.close()
    for e in errs: print("ERR", e)
    print("errors:", len(errs))

if __name__ == "__main__":
    asyncio.run(main(sys.argv[1], sys.argv[2:]))
