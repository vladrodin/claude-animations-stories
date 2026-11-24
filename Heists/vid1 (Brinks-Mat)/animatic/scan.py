"""Run draw(t) over the whole episode (no encoding) and list every error with its time and cut. usage: scan.py [fps=6]"""
import json, sys, pathlib, asyncio
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
D = json.load(open(H / "cuts.json"))["duration"]; FPS = float(sys.argv[1]) if len(sys.argv) > 1 else 6
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"]); pg = await b.new_page()
        await pg.goto((H / (sys.argv[2] if len(sys.argv) > 2 else "index.html")).as_uri())
        r = await pg.evaluate(f"""(()=>{{const out={{}};for(let i=0;i<{D}*{FPS};i++){{const t=i/{FPS};try{{draw(t)}}catch(e){{const c=ctxFor(t),k=c.shot+':'+c.angle+' '+String(e.message).slice(0,90);(out[k]=out[k]||[]).push(+t.toFixed(2))}}}};return out}})()""")
        for k, v in r.items(): print(k, '| t =', v[0], '..', v[-1], f'({len(v)} frames)')
        print(len(r), 'error kinds')
asyncio.run(main())
