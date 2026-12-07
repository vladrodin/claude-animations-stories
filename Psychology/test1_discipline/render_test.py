"""render_test.py: the psychology motion test (PRIVATE TEST, 7 Dec 2026). Run from Animation/ with the repo .venv.
  .venv/bin/python "2D/Psychology/test1_discipline/render_test.py" --check            page errors, arrival gaps (calm: 0.8 s+), move lengths (1.2 s+)
  ... --stills 1.2,6.5,...  [--tag NAME]                                          frames at those times -> out/stills_NAME.jpg (one sheet, 480 px tiles)
  ... --time [--ss 2]                                                             ms per frame (draw + grab), measured over 20 frames
  ... --preview                                                                   out/preview.mp4: 960x540, ss=1 (half the drawing), 1 subframe, with voice
  ... --final [--blur N] [--segs 3,4]                                             out/discipline_test1.mp4: 1920x1080 30 fps, ss=2, N subframes (default 2),
                                                                                  5 s segments in out/segments (--segs = redraw only those, then join)
Heavy runs go through _shared/toolkit/turn.sh (take turns). Look at sheets with _shared/toolkit/look.py, never raw frames."""
import sys, json, time, base64, asyncio, pathlib, subprocess
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "_shared" / "toolkit")); import tk, blocks
import numpy as np, cv2
from playwright.async_api import async_playwright
FPS, OUT = 30, HERE / "out"; OUT.mkdir(exist_ok=True)

GRAB = """(() => { const c = document.getElementById('c'), b = document.createElement('canvas'); window.grab = (t, n, span, q, w, h) => {
  b.width = w; b.height = h; const bx = b.getContext('2d'); bx.imageSmoothingQuality = 'high';
  for (let i = 0; i < n; i++) { draw(Math.max(0, t + (n > 1 ? (i / (n - 1) - 0.5) * span : 0))); bx.globalAlpha = 1 / (i + 1); bx.drawImage(c, 0, 0, w, h); }
  bx.globalAlpha = 1; return b.toDataURL('image/jpeg', q).split(',')[1]; }; })()"""

async def open_page(p, ss=2, browser=None):
    b = browser or await tk.launch(p); pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
    pg.on("pageerror", lambda e: errs.append(f"pageerror: {e}"))
    pg.on("console", lambda m: errs.append(f"console.{m.type}: {m.text}") if m.type in ("error", "warning") else None)
    await pg.goto((HERE / "index.html").as_uri() + f"?ss={ss}")
    try: await pg.wait_for_function("window.READY === true", timeout=90000)
    except Exception: sys.exit("page never got ready: " + json.dumps(errs, indent=1))
    await pg.evaluate(GRAB); return b, pg, errs

def decode(d): return cv2.imdecode(np.frombuffer(base64.b64decode(d), np.uint8), cv2.IMREAD_COLOR)

async def check():
    async with async_playwright() as p:
        b, pg, errs = await open_page(p, 1); end = await pg.evaluate("window.END")
        arr = await pg.evaluate("window.ARRIVALS"); mv = await pg.evaluate("window.MOVES")
        for t in np.arange(0, end, 0.5): await pg.evaluate(f"draw({t})")
        await b.close()
    T = sorted(arr); close = [(round(a, 2), round(c, 2)) for a, c in zip(T, T[1:]) if 0.2 < c - a < 0.8]
    short = [m for m in mv if m[0].rstrip("2") != m[1].rstrip("2") and m[2] < 1.2]
    print(json.dumps({"end_s": end, "page_errors": errs, "arrivals_closer_than_0.8s": close, "moves_under_1.2s": short, "moves": mv}, indent=1))

def label(im, s): cv2.putText(im, s, (8, 26), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 0), 4); cv2.putText(im, s, (8, 26), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 230, 255), 2); return im

async def stills(ts, tag, ss):
    async with async_playwright() as p:
        b, pg, errs = await open_page(p, ss); tiles = []
        for t in ts:
            im = decode(await pg.evaluate(f"grab({t}, 1, 0, 0.9, 1920, 1080)")); cv2.imwrite(str(OUT / f"still_{t:.2f}.jpg"), im, [cv2.IMWRITE_JPEG_QUALITY, 92])
            tiles.append(label(cv2.resize(im, (640, 360), interpolation=cv2.INTER_AREA), f"{t:.2f}s"))
        await b.close()
    cols = 3
    while len(tiles) % cols: tiles.append(np.zeros_like(tiles[0]))
    sheet = np.vstack([np.hstack(tiles[i:i + cols]) for i in range(0, len(tiles), cols)])
    f = OUT / f"stills_{tag}.jpg"; cv2.imwrite(str(f), sheet, [cv2.IMWRITE_JPEG_QUALITY, 88]); print(f, "errors:", errs or 0)

async def timing(ss, n=20):
    async with async_playwright() as p:
        b, pg, errs = await open_page(p, ss)
        for k, label_ in ((1, "1 subframe"), (2, "2 subframes")):
            await pg.evaluate(f"grab(10, {k}, 0.0167, 0.95, 1920, 1080)"); t0 = time.time()
            for i in range(n): await pg.evaluate(f"grab({10 + i / FPS}, {k}, 0.0167, 0.95, 1920, 1080)")
            print(f"ss={ss} {label_}: {(time.time() - t0) / n * 1000:.0f} ms per frame (draw + jpeg grab, one page)")
        await b.close(); print("errors:", errs or 0)

def mux(video, out):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-i", str(HERE / "voice" / "vo.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                    "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(out)], check=True)

async def movie(preview, blur, only):
    ss, n, w, h, crf, preset = (1, 1, 960, 540, 23, "veryfast") if preview else (2, blur, 1920, 1080, 17, "medium")
    parts = OUT / ("preview_segments" if preview else "segments")
    async with async_playwright() as p:
        b, pg, errs = await open_page(p, ss); end = await pg.evaluate("window.END"); await b.close()
        nf = int(round(end * FPS)); segs = blocks.plan_segments(nf, 150); allerr = []
        M = blocks.read_manifest(parts)
        if only and (not M or M.get("nf") != nf or M.get("blur") != n): sys.exit("--segs: no matching segments yet (frame count or blur changed): run --final")
        todo = [(k, a, bb) for k, (a, bb) in enumerate(segs) if not only or k in only]
        async def op():
            b2, pg2, e2 = await open_page(p, ss); allerr.append(e2)
            async def close(_): await b2.close(); return None
            return pg2, close
        t0 = time.time()
        await blocks.render_segments(op, lambda i: f"grab({i / FPS:.5f}, {n}, {0.5 / FPS:.5f}, 0.95, {w}, {h})", todo, FPS, parts, crf, preset=preset, log_every=300)
        el = time.time() - t0
        blocks.write_manifest(parts, nf=nf, blur=n, fps=FPS)
        video = parts / "video_only.mp4"; blocks.join_segments(parts, segs, video)
        out = OUT / ("preview.mp4" if preview else "discipline_test1.mp4"); mux(video, out)
    drawn = sum(bb - a for _, a, bb in todo)
    rep = {"file": str(out.relative_to(HERE)), "frames": nf, "seconds": end, "size": f"{w}x{h}", "ss": ss, "subframes": n, "frames_drawn_now": drawn,
           "wall_min": round(el / 60, 2), "wall_ms_per_frame": round(el / max(1, drawn) * 1000), "page_errors": sorted({e for es in allerr for e in es})}
    (OUT / ("preview_report.json" if preview else "render_report.json")).write_text(json.dumps(rep, indent=1)); print(json.dumps(rep, indent=1))

if __name__ == "__main__":
    a = sys.argv[1:]; ss = int(a[a.index("--ss") + 1]) if "--ss" in a else 2
    if "--check" in a: asyncio.run(check())
    elif "--stills" in a: asyncio.run(stills([float(x) for x in a[a.index("--stills") + 1].split(",")], a[a.index("--tag") + 1] if "--tag" in a else "x", ss))
    elif "--time" in a: asyncio.run(timing(ss))
    elif "--preview" in a: asyncio.run(movie(True, 1, None))
    elif "--final" in a: asyncio.run(movie(False, int(a[a.index("--blur") + 1]) if "--blur" in a else 2, [int(x) for x in a[a.index("--segs") + 1].split(",")] if "--segs" in a else None))
    else: print(__doc__)
