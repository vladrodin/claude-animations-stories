"""Render the 41s True Finn + 2.5D Camera Look Test:
- Contact sheet (--sheet) -> sheet_finn_test.jpg
- 1920x1080 30fps MP4 with subframe motion blur (CRF 17) muxed with ../pb_test/mix.wav -> finn_looktest_30s.mp4"""
import json, sys, pathlib, base64, subprocess, asyncio
import cv2, numpy as np
from playwright.async_api import async_playwright

DIR = pathlib.Path(__file__).resolve().parent
MAIN = next(p for p in pathlib.Path(__file__).resolve().parents if (p / "_shared" / "toolkit").is_dir())  # repo root, found from this file
sys.path.insert(0, str(MAIN / "_shared" / "toolkit"))
from tk import CHROME

META = json.loads((DIR.parent / "pb_test/meta.json").read_text())
DUR = float(META["duration"])
FPS = 30

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1920, "height": 1080})
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        await pg.goto((DIR / "index.html").as_uri())
        await pg.evaluate("window.assetsReady")
        await pg.evaluate("Promise.all([document.fonts.load('bold 36px Hand'), document.fonts.load('30px Anton')])")

        if "--sheet" in sys.argv:
            ts = [2.6, 4.5, 6.8, 8.6, 10.2, 13.5, 17.6, 20.0, 22.8, 28.5, 32.5, 40.2]
            imgs = []
            for t in ts:
                d = await pg.evaluate(f"(()=>{{draw({t:.4f});return document.getElementById('c').toDataURL('image/jpeg',0.90).split(',')[1]}})()")
                im = cv2.resize(cv2.imdecode(np.frombuffer(base64.b64decode(d), np.uint8), cv2.IMREAD_COLOR), (480, 270))
                cv2.putText(im, f"{t:04.1f}s", (10, 26), cv2.FONT_HERSHEY_SIMPLEX, 0.75, (0, 230, 255), 2)
                imgs.append(im)
            rows = [np.hstack(imgs[i:i+4]) for i in range(0, 12, 4)]
            cv2.imwrite(str(DIR / "sheet_finn_test.jpg"), np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 92])
            print("Saved sheet_finn_test.jpg; PAGE ERRORS:", errs)
            await b.close()
            return

        # Full 1920x1080 30fps MP4 render with 2-subframe motion blur (±0.25 frame) + CRF 17
        n_frames = int(round(DUR * FPS))
        out_mp4 = DIR / "finn_looktest_30s.mp4"
        cmd = [
            "ffmpeg", "-y", "-v", "error",
            "-f", "image2pipe", "-vcodec", "mjpeg", "-r", str(FPS), "-i", "-",
            "-i", str(DIR.parent / "pb_test/mix.wav"),
            "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "fast", "-crf", "17",
            "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
            str(out_mp4),
        ]
        await pg.evaluate("""(() => {
          const b = document.createElement('canvas'); b.width = 1920; b.height = 1080;
          const bx = b.getContext('2d');
          const c = document.getElementById('c');
          window.grabBlur = (t, dt) => {
            bx.clearRect(0, 0, 1920, 1080);
            draw(Math.max(0, t - dt));
            bx.globalAlpha = 1.0; bx.drawImage(c, 0, 0);
            draw(t + dt);
            bx.globalAlpha = 0.5; bx.drawImage(c, 0, 0);
            bx.globalAlpha = 1.0;
            return b.toDataURL('image/jpeg', 0.90).split(',')[1];
          };
        })()""")
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        dt_blur = 0.25 / FPS
        for fi in range(n_frames):
            t = fi / FPS
            d = await pg.evaluate(f"window.grabBlur({t:.4f}, {dt_blur:.5f})")
            proc.stdin.write(base64.b64decode(d))
            if fi % 180 == 0:
                print(f"frame {fi}/{n_frames}", flush=True)
        proc.stdin.close()
        proc.wait()
        assert proc.returncode == 0, f"ffmpeg failed: {proc.returncode}"
        print(f"Rendered {out_mp4} ({n_frames} frames @ {FPS}fps w/ motion blur); PAGE ERRORS:", errs)
        await b.close()

asyncio.run(main())
