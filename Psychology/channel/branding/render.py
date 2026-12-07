"""render.py: render the branding page's items to PNG (psychology channel branding, 7 Dec 2026).
usage (from Animation/):  .venv/bin/python 2D/Psychology/channel/branding/render.py <page.html> [NAME ...]
The page defines window.ITEMS = {name: [w, h]} and an async window.renderItem(name) that sizes <canvas id="c"> to [w, h],
draws the item and resolves. Writes <page folder>/out/<name>.png and prints every console/page error (an error is a fault).
Uses the kit's browser (_shared/toolkit/tk.py), like style_lab/shoot.py."""
import sys, asyncio, base64, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk
from playwright.async_api import async_playwright

async def main(page_path, names):
    page_path = pathlib.Path(page_path).resolve(); out = page_path.parent / "out"; out.mkdir(exist_ok=True)
    async with async_playwright() as p:
        b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1400, "height": 900}); errs = []
        pg.on("console", lambda m: errs.append(f"console.{m.type}: {m.text}") if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        await pg.goto(page_path.as_uri()); await pg.wait_for_function("!!(window.ITEMS && window.renderItem)", timeout=60000)
        await pg.evaluate("document.fonts.ready.then(() => 1)")
        names = names or await pg.evaluate("Object.keys(window.ITEMS)")
        for n in names:
            await pg.evaluate("n => window.renderItem(n)", n)
            url = await pg.evaluate("document.getElementById('c').toDataURL('image/png')")
            f = out / f"{n}.png"; f.write_bytes(base64.b64decode(url.split(",", 1)[1])); print("wrote", f)
        await b.close()
    for e in errs: print("ERR", e)
    print("errors:", len(errs))

if __name__ == "__main__":
    asyncio.run(main(sys.argv[1], sys.argv[2:]))
