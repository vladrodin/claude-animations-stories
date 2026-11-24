"""8-style board for the Kratos channel. usage (repo .venv): python "2D/Kratos/styles/render_styles.py" [--video]
Writes out/board_A.jpg, out/board_B.jpg (styles 1-4, 5-8 at the 'points and talks' moment), out/style_N.jpg (each full size),
out/timeline_N.jpg (each style at 8 moments of its 6 s loop: idle, blink, tag, point, talk, rage, back) and, with --video,
out/styles_8.mp4 (board A 6 s then board B 6 s, 1920x1080, 30 fps, 4 motion-blur subframes, no sound)."""
import sys, base64, subprocess, asyncio, pathlib
import numpy as np, cv2
HERE = pathlib.Path(__file__).resolve().parent
REPO = next(p for p in HERE.parents if (p / "_shared" / "toolkit").is_dir())
sys.path.insert(0, str(REPO / "_shared" / "toolkit")); from tk import CHROME
OUT = HERE / "out"; OUT.mkdir(exist_ok=True)
def dec(d): return cv2.imdecode(np.frombuffer(base64.b64decode(d), np.uint8), cv2.IMREAD_COLOR)
async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        await pg.goto((HERE / "board.html").as_uri()); await pg.wait_for_function("window.READY===true")
        await pg.evaluate("""(() => { const c = document.getElementById('c'), b = document.createElement('canvas'); b.width = 1920; b.height = 1080; const bx = b.getContext('2d');
          window.grab = (mode, t, n, span, q) => { MODE = mode; for (let i = 0; i < n; i++) { draw(Math.max(0, t + (n > 1 ? (i / (n - 1) - 0.5) * span : 0))); bx.globalAlpha = 1 / (i + 1); bx.drawImage(c, 0, 0); } bx.globalAlpha = 1; return b.toDataURL('image/jpeg', q).split(',')[1]; }; })()""")
        for m in "AB": cv2.imwrite(str(OUT / f"board_{m}.jpg"), dec(await pg.evaluate(f"grab('{m}', 2.75, 1, 0, 0.92)")), [cv2.IMWRITE_JPEG_QUALITY, 92])
        ts = [0.5, 1.4, 2.0, 2.4, 2.75, 3.9, 4.6, 5.8]
        for i in range(1, 9):
            cv2.imwrite(str(OUT / f"style_{i}.jpg"), dec(await pg.evaluate(f"grab('{i}', 2.75, 1, 0, 0.92)")))
            tiles = []
            for t in ts:
                im = cv2.resize(dec(await pg.evaluate(f"grab('{i}', {t}, 1, 0, 0.9)")), (480, 270)); cv2.putText(im, f"{t:.2f}s", (8, 24), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 230, 255), 2); tiles.append(im)
            cv2.imwrite(str(OUT / f"timeline_{i}.jpg"), np.vstack([np.hstack(tiles[:4]), np.hstack(tiles[4:])]))
        if "--video" in sys.argv:
            ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-vcodec", "mjpeg", "-r", "30", "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "17", "-movflags", "+faststart", str(OUT / "styles_8.mp4")], stdin=subprocess.PIPE)
            for m in "AB":
                for f in range(180): ff.stdin.write(base64.b64decode(await pg.evaluate(f"grab('{m}', {f / 30:.5f}, 4, {0.5 / 30:.5f}, 0.93)")))
            ff.stdin.close(); ff.wait()
        print("PAGE ERRORS:", errs or "none"); await b.close()
asyncio.run(main())
