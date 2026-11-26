# Plate test (25 Nov, owner OK'd one 37-gem plate): draws art/img/home_dusk.jpg behind the real code cast at runtime, no scene file changed.
import sys, asyncio, pathlib, cv2
HERE = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(HERE.parent / "animatic"))
import render as R
S = 440 / 855                       # world px per plate px: the plate's house (855 px wide) = the code house (440)
DOOR = (1425, 1084)                 # the plate's doorway: bottom-centre, plate px -> world (640, GROUND + 4)
JS = f"""
window.__plate = new Image(); window.__plate.src = 'file://{HERE / 'img' / 'home_dusk.jpg'}';
await new Promise(r => {{ if (__plate.complete) r(); else __plate.onload = r; }});
PLACES.home_dusk = function (t, o = {{}}) {{
  const s = {S}, x0 = 640 - {DOOR[0]} * s, y0 = GROUND + 4 - {DOOR[1]} * s;
  X.fillStyle = '#1d2848'; X.fillRect(-4000, -4000, 12000, 12000);
  layer(1, () => X.drawImage(__plate, x0, y0, __plate.width * s, __plate.height * s));
  if (o.back) layer(1, () => o.back(t));
  const f = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 7.3); layer(1, () => glowAt(640, GROUND - 116, 260, 0.4 * f * (o.lamp ?? 1)));
  if (o.cast) o.cast(t);
}};
"""
async def go(ts):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, errs = await R.page(p); await pg.evaluate(f"(async () => {{ {JS} }})()")
        for t in ts: cv2.imwrite(str(HERE / "img" / f"test_{t:05.1f}.jpg"), R.decode(await pg.evaluate(f"grab({t}, 1, 0, 0.92)")))
        print("page errors:", sorted(set(errs)) or "none"); await b.close()
R.timing(); asyncio.run(go([float(x) for x in sys.argv[1].split(",")]))
