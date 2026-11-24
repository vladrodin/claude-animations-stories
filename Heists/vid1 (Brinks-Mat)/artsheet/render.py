"""Render an art sheet page to PNG (1920x1080). usage: .venv/bin/python render.py [sheet|cameras]"""
import sys, pathlib, base64
from playwright.sync_api import sync_playwright
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"]); pg = b.new_page(viewport={"width": 1920, "height": 1080})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
    name = sys.argv[1] if len(sys.argv) > 1 else "sheet"; pg.goto((H / f"{name}.html").as_uri()); pg.evaluate("window.ready")
    png = pg.evaluate("(sheet(), document.getElementById('c').toDataURL('image/png').split(',')[1])")
    (H / f"{name}.png").write_bytes(base64.b64decode(png)); print(f"{name}.png", errs or "no errors")
