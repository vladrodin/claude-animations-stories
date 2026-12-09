import sys, json, asyncio
sys.path.insert(0, "/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/_shared/story-kit/tools")
import kit, render
async def main(v):
    from playwright.async_api import async_playwright
    S, A, B, O = render.setup(v)
    async with async_playwright() as p:
        b, pg, errs = await render.page(p, A)
        rows = await pg.evaluate("lblT().map(L => ({id: L.id, style: L.style, t0: L.t0, w0: L.w0, w1: L.w1, end: L.end ?? null}))")
        await b.close()
    json.dump(rows, open(sys.argv[2], "w"), indent=0); print(len(rows), "rows; errors:", sorted(set(errs)) or "none")
asyncio.run(main(kit.video(sys.argv[1])))
