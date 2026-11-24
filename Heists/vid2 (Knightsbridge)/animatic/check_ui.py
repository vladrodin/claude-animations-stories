"""UI overlap check (16 Nov): draws the animatic every 1/4 s and lists frames where a speech bubble touches a tag, counter, stamp
or another bubble, or two tags overlap, or a tag/bubble/counter runs off the frame edge. usage: check_ui.py [from] [to] [html]  (uses the kit's per-frame UI.rects)"""
import sys, json, pathlib, asyncio
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
t0, t1 = float(sys.argv[1]) if len(sys.argv) > 1 else 0, float(sys.argv[2]) if len(sys.argv) > 2 else 1e9
html = sys.argv[3] if len(sys.argv) > 3 else "index_plates.html"
JS = """(t) => { draw(t); const R = UI.rects, out = [], hit = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
  for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) { const a = R[i], b = R[j];
    if (Math.abs(a.x0 - b.x0) < 3 && Math.abs(a.y0 - b.y0) < 3 && Math.abs(a.x1 - b.x1) < 3) continue; if ((a.kind === 'bubble' || b.kind === 'bubble' || (a.kind === 'tag' && b.kind === 'tag')) && hit(a, b)) out.push(a.kind + '/' + b.kind); }
  for (const r of R) if (r.kind !== 'probe' && (r.x0 < 2 || r.y0 < 2 || r.x1 > C.width - 2 || r.y1 > C.height - 2) && (r.kind !== 'tag' || true)) out.push(r.kind + '/edge:' + r.label);
  return out; }"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"]); pg = await b.new_page(viewport={"width": 960, "height": 540})
        await pg.goto((H / html).as_uri()); await pg.evaluate("window.platesReady || 1")
        dur = await pg.evaluate("CUTS.duration"); t, bad = t0, {}
        while t < min(t1, dur):
            r = await pg.evaluate(JS, t)
            if r: cut = await pg.evaluate(f"(c => c.shot + ':' + c.angle)(ctxFor({t}))"); bad.setdefault(cut, []).append((round(t, 2), sorted(set(r))))
            t += 0.25
        for k, v in bad.items(): print(k, len(v), "frames, e.g.", v[0])
        print(len(bad), "cuts with overlaps")
asyncio.run(main())
