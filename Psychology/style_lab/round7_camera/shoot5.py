"""shoot5.py: render style-lab round 5 (the thumbnail look as the video look, 10 Dec 2026).
usage (from Animation/):
  stills:  .venv/bin/python 2D/Psychology/style_lab/round7_camera/shoot5.py still A_kitchen@5.0 A_head faces ...
  clips:   bash _shared/toolkit/turn.sh .venv/bin/python 2D/Psychology/style_lab/round7_camera/shoot5.py clip A B C D
A clip = the kitchen moment, 7.0 s at 30 fps, with the real narration under it (vid1 voice 17.92-24.92 s:
"An hour later, the kitchen is spotless. The report is right where you left it: a blank page and a blinking cursor.").
Warm Room in 3D (11 Dec 2026): `still3d W3D@t ...` and `clip3d W3D` render warm3d/warm3d.html (window.renderAt(t), canvas #out) the same way.
Writes out/<name>.png (stills) and out/clip_<look>.mp4. Prints every console / page error (any error is a fault)."""
import sys, asyncio, base64, subprocess, json
from pathlib import Path
D = Path(__file__).resolve().parent; ROOT = D.parents[3]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk
from playwright.async_api import async_playwright
VO = ROOT / "2D/Psychology/vid1 (Hard Things)/voice/vo.wav"
T0, DUR, FPS = 17.92, 7.0, 30
SEQDUR = 40.5   # round 7: B_seq = voice 17.92-58.42 s

async def main(mode, names):
    out = D / "out"; out.mkdir(exist_ok=True)
    async with async_playwright() as p:
        b = await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("console", lambda m: errs.append(f"console.{m.type}: {m.text}") if m.type in ("error", "warning") else None)
        pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
        three = mode.endswith("3d"); mode = mode.replace("3d", "")
        page, ready, cid = (D / "warm3d" / "warm3d.html", "window.READY3D === true", "out") if three else (D / "lab.html", "window.READY === true", "c")
        await pg.goto(page.as_uri()); await pg.wait_for_function(ready, timeout=120000)
        draw = "([k, t]) => window.renderAt(t)" if three else "([k, t]) => window.render(k, t)"
        for n in names:
            if mode == "still":
                key, t = (n.split("@") + ["5.0"])[:2]
                info = await pg.evaluate(draw, [key, float(t)])
                url = await pg.evaluate(f"document.getElementById('{cid}').toDataURL('image/png')")
                f = out / f"{n.replace('@', '_t')}.png"; f.write_bytes(base64.b64decode(url.split(",", 1)[1])); print("wrote", f, json.dumps(info)[:300])
            else:
                f = out / f"clip_{n}.mp4"
                ff = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
                                       "-ss", str(T0), "-t", str(SEQDUR if n.endswith("seq") else DUR), "-i", str(VO), "-map", "0:v", "-map", "1:a",
                                       "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "medium", "-c:a", "aac", "-b:a", "192k", "-shortest", str(f)], stdin=subprocess.PIPE)
                for i in range(int((SEQDUR if n.endswith('seq') else DUR) * FPS)):
                    await pg.evaluate(draw, [n if "_" in n else f"{n}_kitchen", i / FPS])
                    url = await pg.evaluate(f"document.getElementById('{cid}').toDataURL('image/jpeg', 0.94)")
                    ff.stdin.write(base64.b64decode(url.split(",", 1)[1]))
                ff.stdin.close(); ff.wait(); print("wrote", f)
        print("errors:", json.dumps(sorted(set(errs)), indent=1))
        await b.close()

if __name__ == "__main__":
    asyncio.run(main(sys.argv[1], sys.argv[2:]))
