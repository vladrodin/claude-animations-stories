"""Render the 1920x1080 HD code-drawn animatic.
usage: render.py [--stills t1,t2,...|--shots id1,id2|--sheet] [--tag NAME] [--from S --to S] [--pages N] [--out FILE]
--sheet: one still per cut (middle of the cut) -> stills/cut_<n>.jpg + contact sheets sheet_<tag>_<k>.jpg
default: full 1920x1080 HD video at 30 fps: 4 motion-blur subframes over half a frame, libx264 CRF 17, the mix.wav track,
then a scan for single-frame jumps that are not planned cuts (written to jumps.json). --blur 1 turns motion blur off for quick tests."""
import json, sys, subprocess, base64, pathlib, asyncio
from playwright.async_api import async_playwright

H = pathlib.Path(__file__).resolve().parent
EP = H.parent
MAIN_ROOT = next(p for p in pathlib.Path(__file__).resolve().parents if (p / "_shared" / "toolkit").is_dir())  # repo root, found from this file
sys.path.insert(0, str(MAIN_ROOT / "_shared" / "toolkit"))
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


BLUR = int(arg("--blur", 4))   # subframes per frame, spread over half a frame (BUILD.md, Finn)


async def grab(pg, t, q=0.86, sub=1):
    # sub > 1: draw sub frames across half a frame and keep their running average (motion blur)
    d = await pg.evaluate(f"""(()=>{{try{{const C=document.getElementById('c');
      if({sub}>1){{if(!window._acc){{window._acc=document.createElement('canvas');window._acc.width=C.width;window._acc.height=C.height}}
        const A=window._acc.getContext('2d');A.setTransform(1,0,0,1,0,0);
        for(let k=0;k<{sub};k++){{draw({t}+k*{0.5 / FPS / max(1, sub)});A.globalAlpha=1/(k+1);A.drawImage(C,0,0)}}
        A.globalAlpha=1;return window._acc.toDataURL('image/jpeg',{q}).split(',')[1]}}
      draw({t})}}catch(e){{return 'ERR'+e.stack}};return document.getElementById('c').toDataURL('image/jpeg',{q}).split(',')[1]}})()""")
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
                 "-c:v", "libx264", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-crf", "17", "-threads", "2", str(seg)],
                stdin=subprocess.PIPE
            )
            for j, f in enumerate(fr):
                ff.stdin.write(await grab(pg, f / FPS, 0.92, BLUR))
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
        scan_jumps(out, t0)


def scan_jumps(video, t0=0.0):
    """BUILD.md: after a render, list single-frame jumps (a big change that is not at a planned cut) -> jumps.json"""
    import numpy as np
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(video), "-vf", "scale=160:90,format=gray", "-f", "rawvideo", "-"],
                         capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.uint8).reshape(-1, 90, 160).astype(np.float32)
    d = np.abs(np.diff(a, axis=0)).mean(axis=(1, 2))
    cuts = np.array([c["t"] for c in CUTS["cuts"]])
    bad = []
    for i in range(1, len(d) - 1):
        t = t0 + (i + 1) / FPS
        if d[i] > 12 and d[i] > 4 * max(d[i - 1], d[i + 1], 1) and not (np.abs(cuts - t) < 0.12).any():
            bad.append({"t": round(t, 3), "diff": round(float(d[i]), 1)})
    (H / "jumps.json").write_text(json.dumps(bad, indent=1))
    print(f"jump scan: {len(bad)} single-frame jumps away from planned cuts" + (f" (first at {bad[0]['t']} s)" if bad else ""))


asyncio.run(main())
