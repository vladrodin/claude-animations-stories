"""Render the code-drawn look test (scene.html) to MP4 with the two cold-open narrator lines.
usage: render.py [--stills t1,t2,...]   (stills -> still_<t>.png)"""
import json, sys, subprocess, base64, pathlib
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[4] / "_shared" / "toolkit")); from tk import CHROME
H = pathlib.Path(__file__).resolve().parent; EP = H.parent
words = json.load(open(EP / "voice/words.json"))
GAP = 0.45
d1 = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(EP / "voice/vault_door_1.wav")]))
L2 = d1 + GAP
def wt(line, w, off):
    for x in words[line]["words"]:
        if x[0].strip(",.").lower() == w: return off + x[1]
    raise KeyError(w)
T = {"november": wt("vault_door_1", "november", 0), "twenty": wt("vault_door_1", "20", 0), "morning": wt("vault_door_1", "morning", 0),
     "six": wt("vault_door_1", "six", 0), "stack": wt("vault_door_1", "stack", 0), "plain": wt("vault_door_1", "plain", 0),
     "cash": wt("lid_lift_1", "cash", L2), "what": wt("lid_lift_1", "what", L2), "found": wt("lid_lift_1", "found", L2),
     "three": wt("lid_lift_1", "three", L2), "gold": wt("lid_lift_1", "gold", L2)}
T["end"] = T["gold"] + 1.8
FPS = 24
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CHROME, args=["--allow-file-access-from-files"]); pg = b.new_page(viewport={"width": 1280, "height": 720})
    pg.goto((H / "scene.html").as_uri()); pg.evaluate(f"window.T = {json.dumps(T)}"); pg.evaluate("document.fonts.load('bold 30px Hand').then(()=>document.fonts.ready)")
    grab = lambda t: base64.b64decode(pg.evaluate(f"(draw({t}), document.getElementById('c').toDataURL('image/png').split(',')[1])"))
    if "--stills" in sys.argv:
        for t in sys.argv[sys.argv.index("--stills") + 1].split(","):
            t = float(t) if t[0].isdigit() else T[t] + 0.6
            (H / f"still_{t:05.2f}.png").write_bytes(grab(t))
        sys.exit()
    out = H / "looktest2.mp4"
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
                           "-i", str(EP / "voice/vault_door_1.wav"), "-itsoffset", str(L2), "-i", str(EP / "voice/lid_lift_1.wav"),
                           "-filter_complex", "[1:a][2:a]amix=inputs=2:normalize=0[a]", "-map", "0:v", "-map", "[a]",
                           "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-threads", "3", "-c:a", "aac", "-t", str(T["end"]), str(out)],
                          stdin=subprocess.PIPE)
    for i in range(int(T["end"] * FPS)): ff.stdin.write(grab(i / FPS))
    ff.stdin.close(); ff.wait(); print(out, round(T["end"], 1), "s", T)
