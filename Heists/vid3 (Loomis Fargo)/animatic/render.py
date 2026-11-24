"""Render the 1920x1080 HD code-drawn animatic.
usage: render.py [--stills t1,t2,...|--shots id1,id2|--sheet] [--tag NAME] [--from S --to S] [--pages N] [--out FILE]
--sheet: one still per cut (middle of the cut) -> stills/cut_<n>.jpg + contact sheets sheet_<tag>_<k>.jpg
default: full 1920x1080 HD video (24 fps, narration track)."""
import json, sys, subprocess, base64, pathlib, asyncio
from playwright.async_api import async_playwright

H = pathlib.Path(__file__).resolve().parent
EP = H.parent
MAIN_ROOT = pathlib.Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research")
sys.path.insert(0, str(MAIN_ROOT / "toolkit"))
from tk import CHROME

CUTS = json.load(open(H / "cuts.json"))
FPS = 30
arg = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d


async def page(b):
    pg = await b.new_page(viewport={"width": 1920, "height": 1080})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
    await pg.goto((H / arg("--html", "index.html")).as_uri() + (("?" + arg("--query")) if arg("--query") else ""))
    await pg.evaluate("window.platesReady || 1")
    await pg.evaluate("Promise.all([document.fonts.load('bold 30px Hand'), document.fonts.load('30px Anton')])")
    pg.errs = errs
    return pg


async def grab(pg, t, q=0.86):
    d = await pg.evaluate(f"(()=>{{try{{draw({t})}}catch(e){{return 'ERR'+e.stack}};return document.getElementById('c').toDataURL('image/jpeg',{q}).split(',')[1]}})()")
    if d.startswith("ERR"):
        raise RuntimeError(f"t={t}: {d[3:300]}")
    return base64.b64decode(d)


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        if "--stills" in sys.argv or "--sheet" in sys.argv or "--shots" in sys.argv:
            pg = await page(b)
            out = H / "stills"
            out.mkdir(exist_ok=True)
            cuts = CUTS["cuts"]
            ends = [c["t"] for c in cuts[1:]] + [CUTS["duration"]]
            if "--stills" in sys.argv:
                ts = [(f"t{float(x):07.2f}", float(x)) for x in arg("--stills").split(",")]
            else:
                want = arg("--shots", "").split(",") if "--shots" in sys.argv else None
                ts = [(f"cut_{i:03d}_{c['shot']}_{c['angle']}", c["t"] + 0.58 * (ends[i] - c["t"]))
                      for i, c in enumerate(cuts) if not want or c["shot"] in want]
            for n, t in ts:
                (out / f"{n}.jpg").write_bytes(await grab(pg, t))
            if pg.errs:
                print("PAGE ERRORS:", pg.errs[:5])
            import cv2, numpy as np
            fs = [out / f"{n}.jpg" for n, _ in ts]
            k = 0
            for s in range(0, len(fs), 20):
                im = [cv2.resize(cv2.imread(str(f)), (320, 180)) for f in fs[s:s + 20]]
                for f, m in zip(fs[s:s + 20], im):
                    cv2.putText(m, f.stem[4:34], (4, 14), 0, 0.38, (0, 255, 255), 1)
                while len(im) % 4:
                    im.append(np.zeros_like(im[0]))
                cv2.imwrite(str(H / f"sheet_{arg('--tag', 'all')}_{k}.jpg"),
                            np.vstack([np.hstack(im[i:i + 4]) for i in range(0, len(im), 4)]))
                k += 1
            print(len(ts), "stills,", k, "sheets")
            return

        t0, t1 = float(arg("--from", 0)), float(arg("--to", CUTS["duration"]))
        n = int(arg("--pages", 2))
        frames = list(range(int(t0 * FPS), int(t1 * FPS)))
        chunk = (len(frames) + n - 1) // n
        segs = []

        async def run(k):
            fr = frames[k * chunk:(k + 1) * chunk]
            if not fr:
                return
            pg = await page(b)
            seg = H / f"seg_{k}.mp4"
            segs.append((k, seg))
            ff = subprocess.Popen(
                ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
                 "-c:v", "libx264", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-crf", "20", "-threads", "2", str(seg)],
                stdin=subprocess.PIPE
            )
            for j, f in enumerate(fr):
                ff.stdin.write(await grab(pg, f / FPS))
                if j % 600 == 0:
                    print(f"page {k}: {j}/{len(fr)}", flush=True)
            ff.stdin.close()
            ff.wait()
            if pg.errs:
                print("PAGE ERRORS:", pg.errs[:5])

        await asyncio.gather(*[run(k) for k in range(n)])
        segs.sort()
        (H / "segs.txt").write_text("".join(f"file '{s.name}'\n" for _, s in segs))
        out = H / arg("--out", "loomis_fargo_pb_1080p.mp4" if t0 == 0 and t1 == CUTS["duration"] else f"part_{t0:.0f}_{t1:.0f}.mp4")
        audio = H / "mix.wav" if (H / "mix.wav").exists() else H / "narration.wav"
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(H / "segs.txt"),
             "-ss", str(t0), "-t", str(t1 - t0), "-i", str(audio),
             "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", str(out)],
            check=True
        )
        for _, s in segs:
            s.unlink()
        print("Rendered 1920x1080 HD:", out)


asyncio.run(main())
