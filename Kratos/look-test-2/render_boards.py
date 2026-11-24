"""Palette board + six cue-style sheets for the Kratos channel (owner, 24 Nov). usage (repo .venv):
python "2D/Kratos/look-test-2/render_boards.py"  ->  out/palettes.jpg, out/cues_1.jpg .. cues_6.jpg, out/cues_overview.jpg, out/cues_report.json"""
import sys, json, base64, asyncio, pathlib
import numpy as np, cv2
HERE = pathlib.Path(__file__).resolve().parent
REPO = next(p for p in HERE.parents if (p / "_shared" / "toolkit").is_dir())
sys.path.insert(0, str(REPO / "_shared" / "toolkit")); from tk import CHROME
OUT = HERE / "out"
def dec(d): return cv2.imdecode(np.frombuffer(base64.b64decode(d), np.uint8), cv2.IMREAD_COLOR)
async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        await pg.goto((HERE / "boards.html").as_uri()); await pg.wait_for_timeout(1200)
        if errs: print("PAGE ERRORS:", errs); await b.close(); return
        await pg.wait_for_function("window.READY===true")
        grab = "(() => document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1])()"
        await pg.evaluate("show('pal')"); cv2.imwrite(str(OUT / "palettes.jpg"), dec(await pg.evaluate(grab)))
        reps, tiles = [], []
        for n in range(1, 7):
            r = await pg.evaluate(f"show('cue{n}')"); reps.append(r); im = dec(await pg.evaluate(grab)); cv2.imwrite(str(OUT / f"cues_{n}.jpg"), im)
            t = cv2.resize(im[70:790, 0:1280], (640, 360)); t = np.vstack([t, np.full((40, 640, 3), (16, 18, 20), np.uint8)])
            cv2.putText(t, f"{n}  {r['style']}", (12, 390), cv2.FONT_HERSHEY_DUPLEX, 0.9, (107, 211, 255), 2); tiles.append(t)
        cv2.imwrite(str(OUT / "cues_overview.jpg"), np.vstack([np.hstack(tiles[:3]), np.hstack(tiles[3:])]))
        (OUT / "cues_report.json").write_text(json.dumps(reps, indent=1))
        for r in reps: print(r["style"], "| main %.1f small %.1f dark %.1f light %.1f | sizes %s | FAILS %s" % (r["minMain"], r["minSmall"], r["dark"], r["light"], r["sizes"], r["fails"]), "| low pairs:", r["pairs"])
        print("PAGE ERRORS:", errs or "none"); await b.close()
asyncio.run(main())
