"""Stillness check (base rule: nothing still for over 1 s). Draws the film at 10 fps, shrinks each frame to 160x90 and
compares it with the frame before; a run of near-identical frames longer than 1.0 s is listed with its cut."""
import json, sys, pathlib, asyncio
H = pathlib.Path(sys.argv[1]); ROOT = next(p for p in H.parents if (p / "_shared" / "toolkit").is_dir())
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); from tk import CHROME
from playwright.async_api import async_playwright
D = json.loads((H / "cuts.json").read_text())["duration"]; FPS = 10
JS = """([k0, k1]) => { const cv = document.querySelector('canvas'); const s = window._S || (window._S = Object.assign(document.createElement('canvas'), {width: 160, height: 90}));
 const g = s.getContext('2d', {willReadFrequently: true}); const out = [];
 for (let i = k0; i < k1; i++) { draw(i / %d); g.drawImage(cv, 0, 0, 160, 90); const d = g.getImageData(0, 0, 160, 90).data;
   let diff = 0; if (window._P) { for (let j = 0; j < d.length; j += 4) diff += Math.abs(d[j] - _P[j]) + Math.abs(d[j+1] - _P[j+1]) + Math.abs(d[j+2] - _P[j+2]); diff /= (160*90*3); } else diff = 99;
   window._P = d.slice(); const c = ctxFor(i / %d); out.push([i / %d, diff, c.shot + ':' + c.angle]); } return out; }""" % (FPS, FPS, FPS)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1920, "height": 1080}); await pg.goto((H / "index.html").as_uri())
        n = int(D * FPS); rows = []
        for k in range(0, n, 300): rows += await pg.evaluate(JS, [k, min(n, k + 300)])
        await b.close()
    assert len(rows) > D * FPS * 0.99, f"only {len(rows)} frames drawn"
    json.dump(rows, open(H.parent / "review" / "stillness.json", "w"))
    runs, i = [], 0
    while i < len(rows):
        j = i
        while j + 1 < len(rows) and rows[j + 1][1] < 0.15: j += 1
        if (j - i) / FPS > 1.0: runs.append((round((j - i) / FPS, 1), rows[i][0], rows[i][2]))
        i = j + 1
    for r in sorted(runs, reverse=True): print(f"{r[0]:4.1f} s still at {int(r[1]//60)}:{r[1]%60:04.1f}  {r[2]}")
    print(len(runs), "still stretches over 1 s")
asyncio.run(main())
