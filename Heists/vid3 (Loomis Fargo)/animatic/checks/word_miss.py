import json, sys, pathlib, asyncio
H = pathlib.Path(sys.argv[1]); ROOT = next(p for p in H.parents if (p / "_shared" / "toolkit").is_dir())
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); from tk import CHROME
from playwright.async_api import async_playwright
D = json.loads((H / "cuts.json").read_text())["duration"]
HOOK = """window._MISS = {}; const _c = window.ctxFor; window.ctxFor = t => { const c = _c(t); const w0 = c.w;
 c.w = (word, from) => { const r = w0(word, from); if (r >= 1e8) { const k = c.shot + ':' + c.angle + ' | ' + word; window._MISS[k] = (window._MISS[k] || 0) + 1; } return r; };
 c.since = (word, from) => t - c.w(word, from); return c; };"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1920, "height": 1080}); await pg.goto((H / "index.html").as_uri())
        await pg.evaluate(HOOK)
        for k in range(0, int(D * 6), 300): await pg.evaluate(f"(()=>{{for(let i={k};i<{min(int(D*6), k+300)};i++)draw(i/6)}})()")
        m = await pg.evaluate("window._MISS")
        try: await asyncio.wait_for(b.close(), 15)   # 25 Nov: browser close sometimes never returns; results are already in hand
        except asyncio.TimeoutError: pass
    for k, v in sorted(m.items()): print(v, k)
    print(len(m), "word lookups that never find their word")
asyncio.run(main())
