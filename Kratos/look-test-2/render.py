"""Kratos look test v2 (Hero Chibi · No Edge): timing -> contact sheet -> 1920x1080 30 fps render with sound.
usage (repo .venv):  python "2D/Kratos/look-test-2/render.py" --sheet      contact sheet + stills only (check before rendering)
                     python "2D/Kratos/look-test-2/render.py"              full render: out/kratos_looktest_v2.mp4
Voice first: .venv-voice/bin/python 2D/Kratos/kit/voice.py 2D/Kratos/look-test-2/voice_job.json 2D/Kratos/look-test-2/voice
2D base: 4 motion-blur subframes over half a frame, libx264 CRF 17, no music, effects ~6 dB under the voice, voice 15+ dB over
the background during speech, two-pass loudnorm to -14 LUFS (wav mastered at -1.5 dBTP), measured again on the mp4."""
import sys, json, base64, subprocess, asyncio, pathlib, re
import numpy as np, cv2, soundfile as sf

HERE = pathlib.Path(__file__).resolve().parent
REPO = next(p for p in HERE.parents if (p / "_shared" / "toolkit").is_dir())
sys.path.insert(0, str(REPO / "_shared" / "toolkit")); from tk import CHROME
SFX = REPO / "_shared" / "sound-pack" / "sfx"
FPS, SR = 30, 48000
BUILD, OUT = HERE / "build", HERE / "out"
BUILD.mkdir(exist_ok=True); OUT.mkdir(exist_ok=True)

def load_audio(path, sr=SR):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()

def timing():
    """build/timing.js: WORDS (script spelling, whisper times) and MOUTH[speaker] (voice loudness at 60 Hz, 0..1)"""
    job = json.loads((HERE / "voice_job.json").read_text()); words = json.loads((HERE / "voice" / "words.json").read_text())
    spk = {L["id"]: L.get("speaker", "NARRATOR") for L in job["lines"]}
    vo = load_audio(HERE / "voice" / "vo.wav", 24000); rate = 60; hop = 24000 // rate
    rms = np.array([np.sqrt(np.mean(vo[i:i + hop] ** 2)) for i in range(0, len(vo), hop)])
    mouth = {}
    for sp in set(spk.values()):
        mask = np.zeros(len(rms))
        for w in words:
            if spk[w["line"]] == sp: mask[int(w["t0"] * rate):int(w["t1"] * rate) + 2] = 1
        a = np.clip(rms / (np.percentile(rms[mask > 0], 90) + 1e-6), 0, 1) * mask if mask.any() else mask
        a = np.convolve(a, np.ones(3) / 3, mode="same")
        mouth[sp] = {"t0": 0, "rate": rate, "a": [round(float(x), 2) for x in a]}
    (BUILD / "timing.js").write_text(f"window.WORDS={json.dumps(words)};\nwindow.MOUTH={json.dumps(mouth)};\n")

async def page(p):
    b = await p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"])
    pg = await b.new_page(viewport={"width": 1920, "height": 1080}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    await pg.goto((HERE / "index.html").as_uri()); await pg.wait_for_function("window.READY===true", timeout=60000)
    await pg.evaluate("""(() => { const c = document.getElementById('c'), b = document.createElement('canvas'); b.width = 1920; b.height = 1080;
      const bx = b.getContext('2d'); window.grab = (t, n, span, q) => {        // n subframes over `span` seconds, averaged exactly
        for (let i = 0; i < n; i++) { draw(Math.max(0, t + (n > 1 ? (i / (n - 1) - 0.5) * span : 0))); bx.globalAlpha = 1 / (i + 1); bx.drawImage(c, 0, 0); }
        bx.globalAlpha = 1; return b.toDataURL('image/jpeg', q).split(',')[1]; }; })()""")
    return b, pg, errs

def decode(d): return cv2.imdecode(np.frombuffer(base64.b64decode(d), np.uint8), cv2.IMREAD_COLOR)

async def sheet():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, errs = await page(p); end = await pg.evaluate("window.END")
        ts = [round(x * 0.5, 2) for x in range(int(end / 0.5) + 1)]
        tiles = []
        for t in ts:
            im = decode(await pg.evaluate(f"grab({t}, 1, 0, 0.9)")); cv2.imwrite(str(BUILD / f"still_{t:05.2f}.jpg"), im)
            im = cv2.resize(im, (480, 270)); cv2.putText(im, f"{t:05.2f}s", (8, 24), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 230, 255), 2); tiles.append(im)
        while len(tiles) % 4: tiles.append(np.zeros_like(tiles[0]))
        cv2.imwrite(str(OUT / "contact_sheet.jpg"), np.vstack([np.hstack(tiles[i:i + 4]) for i in range(0, len(tiles), 4)]), [cv2.IMWRITE_JPEG_QUALITY, 90])
        ev = await pg.evaluate("window.EVENTS"); (BUILD / "sfx.json").write_text(json.dumps(ev, indent=1))
        print(f"contact sheet: {len(ts)} stills every 0.5 s -> out/contact_sheet.jpg; {len(ev)} sound events; PAGE ERRORS: {errs or 'none'}")
        await b.close()

def mix(end, ev, amb):
    n = int(end * SR) + SR // 2
    vo = np.zeros(n, np.float32); v = load_audio(HERE / "voice" / "vo.wav"); vo[:min(n, len(v))] = v[:n]
    fx = np.zeros(n, np.float32); missing = []
    for e in ev:
        f = SFX / f"{e['name']}.mp3"
        if not f.exists(): missing.append(e["name"]); continue
        a = load_audio(f); a = a[: int(1.6 * SR)] if e["name"] not in ("boom-epic-afar", "footsteps-tunnel", "debris-fall") else a[: int(2.4 * SR)]
        pk = int(np.argmax(np.abs(a[: int(0.25 * SR)])))                     # align the sound's attack peak to the event
        i0 = max(0, int(e["t"] * SR) - pk); a = a * (10 ** (-6 / 20)) * e["gain"]
        fade = np.ones(len(a)); fl = min(len(a), int(0.12 * SR)); fade[-fl:] = np.linspace(1, 0, fl); a = a * fade
        fx[i0:i0 + len(a)] += a[: n - i0]
    bed = np.zeros(n, np.float32)
    for b in amb:
        a = load_audio(SFX / f"{b['name']}.mp3"); a = np.tile(a, n // len(a) + 1)[:n] * b["gain"]
        f = np.ones(n); fl = int(0.6 * SR); f[:fl] = np.linspace(0, 1, fl); f[-fl:] = np.linspace(1, 0, fl); bed += a * f
    bg = fx + bed
    # voice 15+ dB over the background during speech (median of 100 ms frames); duck the background where it isn't
    hop = SR // 10; frames = range(0, n - hop, hop)
    def db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
    gains = np.ones(n, np.float32)
    for i in frames:
        dv, dbk = db(vo[i:i + hop]), db(bg[i:i + hop])
        if dv > -50 and dv - dbk < 18: gains[i:i + hop] = 10 ** ((dv - dbk - 18) / 20)
    gains = np.convolve(gains, np.ones(int(0.03 * SR)) / int(0.03 * SR), mode="same")
    bg = bg * gains
    speech = [i for i in frames if db(vo[i:i + hop]) > -45]
    margin = [db(vo[i:i + hop]) - db(bg[i:i + hop]) for i in speech]
    louder = sum(1 for m in margin if m < 0) / max(1, len(margin))
    m = vo + bg; sf.write(BUILD / "mix_raw.wav", m, SR)
    return float(np.median(margin)), louder, missing

def loudnorm(src, dst):
    p1 = subprocess.run(["ffmpeg", "-v", "info", "-i", str(src), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(p1[p1.rindex("{"):p1.rindex("}") + 1])
    af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:"
          f"measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-af", af, "-ar", str(SR), str(dst)], check=True)

def measure(f):
    e = subprocess.run(["ffmpeg", "-v", "info", "-i", str(f), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    I = re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1]; TP = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)[-1]; return float(I), float(TP)

async def render():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, errs = await page(p); end = await pg.evaluate("window.END"); ev = await pg.evaluate("window.EVENTS"); amb = await pg.evaluate("window.AMB")
        (BUILD / "sfx.json").write_text(json.dumps(ev, indent=1))
        med, louder, missing = mix(end, ev, amb); loudnorm(BUILD / "mix_raw.wav", BUILD / "mix.wav")
        nf = int(round(end * FPS)); out = OUT / "kratos_looktest_v2.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-vcodec", "mjpeg", "-r", str(FPS), "-i", "-", "-i", str(BUILD / "mix.wav"),
                               "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "slow", "-crf", "17", "-c:a", "aac", "-b:a", "192k", "-shortest",
                               "-movflags", "+faststart", str(out)], stdin=subprocess.PIPE)
        for fi in range(nf):
            ff.stdin.write(base64.b64decode(await pg.evaluate(f"grab({fi / FPS:.5f}, 4, {0.5 / FPS:.5f}, 0.95)")))
        ff.stdin.close(); ff.wait(); await b.close()
        I, TP = measure(out)
        rep = {"frames": nf, "seconds": end, "fps": FPS, "size": "1920x1080", "page_errors": errs, "sound_events": len(ev), "missing_sounds": missing,
               "voice_over_background_median_db": round(med, 1), "background_louder_than_voice_pct": round(100 * louder, 2),
               "mp4_integrated_lufs": I, "mp4_true_peak_dbfs": TP}
        (OUT / "render_report.json").write_text(json.dumps(rep, indent=1)); print(json.dumps(rep, indent=1))

if __name__ == "__main__":
    timing()
    asyncio.run(sheet() if "--sheet" in sys.argv else render())
