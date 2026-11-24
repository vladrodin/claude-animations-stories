"""Render the code-drawn sets with no people, as layout references for the painted backgrounds (one ref each)."""
import json, sys, base64, pathlib, asyncio
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).resolve().parent; A = H.parent / "animatic"
sys.path.insert(0, str(H.parents[3] / "_shared" / "toolkit")); from tk import CHROME
SETS = {
 "kb_front":  "ks_street(5, {notice:0, traffic:0, shoppers:0, queue:0, couple:0})",
 "kb_across": "ks_street(5, {view:'across', traffic:0, shoppers:0})",
 "kb_lobby":  "ks_lobby(5, {})",
 "kb_door_in":"ks_doorIn(5, {open:0, notice:0})",
 "kb_vault":  "ks_vault(5, {smashed:0, lit:0.3})",
 "kb_vault_high": "ks_vault(5, {high:1, smashed:0, lit:0.3})",
 "kb_vault_wall": "ks_vaultWall(5, {smashed:0, lit:0.3})",
 "office":    "ks_office(5, {latif:null, bills:0.6})",
 "ascoli":    "ks_ascoli(5, {})",
 "road":      "ks_road(5, {police:0, blue:0})",
 "hotel":     "ks_hotel(5, {doorman:0})",
}
SHOTS = {"italy_street": "italy_life:office_door", "prison_room": "brixton:prison_room", "party_door": "london_life:party_door"}
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"]); pg = await b.new_page(viewport={"width": 960, "height": 540})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto((A / "index.html").as_uri()); await pg.evaluate("document.fonts.load('bold 30px Hand')")
        cuts = json.load(open(A / "cuts.json"))["cuts"]
        for n, call in SETS.items():
            d = await pg.evaluate(f"(()=>{{X.setTransform(R,0,0,R,0,0);X.fillStyle='#000';X.fillRect(0,0,W,H);uiReset&&uiReset();{call};return C.toDataURL('image/png').split(',')[1]}})()")
            (H / "layout" / f"{n}.png").write_bytes(base64.b64decode(d))
        for n, key in SHOTS.items():
            sh, an = key.split(":"); c = next(c for c in cuts if c["shot"] == sh and c["angle"] == an)
            d = await pg.evaluate(f"(()=>{{draw({c['t'] + 0.3});return C.toDataURL('image/png').split(',')[1]}})()")
            (H / "layout" / f"{n}.png").write_bytes(base64.b64decode(d))
        print("errors:", errs[:5])
asyncio.run(main())
