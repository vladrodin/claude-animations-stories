#!/usr/bin/env python3
"""Frames for polishing ONE scene's sound: what is on screen at each sounding cue of sound/cues/<scene>.json, taken from the
UPLOADED picture (animatic/out/hard_things_sketch.mp4), plus the scene's first, middle and last frame for context.
Cues closer than 0.15 s share a frame. Each frame is named by time + sound(s); sheets of 6 (look.py, 1000 px wide).
Run from Animation/:  .venv/bin/python "2D/Psychology/vid1 (Hard Things)/sound/polish_frames.py" p05 [--every 2] [--at 41.6 50.3 ...]
  --every N: also a frame every N s where no cue frame is near (to find visible actions that have NO cue yet).
  --at: extra frames at these times (e.g. to see a motion just before / after a cue). Put --at last.
Writes animatic/packs/sound/<scene>/frames/*.jpg and sheet_<k>.jpg (open the sheets, not the frames). Media: never in git.
"""
import sys, json, subprocess, re
from pathlib import Path
ANIM = Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation"); v = ANIM / "2D/Psychology/vid1 (Hard Things)"
sc = sys.argv[1]; extra = [float(x) for x in sys.argv[sys.argv.index("--at") + 1:] if x[0].isdigit()] if "--at" in sys.argv else []
every = float(sys.argv[sys.argv.index("--every") + 1]) if "--every" in sys.argv else 0
d = json.loads((v / "sound/cues" / f"{sc}.json").read_text()); MP4 = v / "animatic/out/hard_things_sketch.mp4"
out = v / "animatic/packs/sound" / sc / "frames"; out.mkdir(parents=True, exist_ok=True)
for f in out.glob("*.jpg"): f.unlink()
pts = []
for r in sorted(d["cues"], key=lambda r: r["t"]):
    if not r.get("n"): continue
    if pts and r["t"] - pts[-1][0] < 0.15: pts[-1][1].append(r["n"])
    else: pts.append([r["t"], [r["n"]]])
for t, lab in ((d["t0"] + 0.1, "START"), ((d["t0"] + d["t1"]) / 2, "MID"), (d["t1"] - 0.1, "END")): pts.append([t, [lab]])
for t in extra: pts.append([t, ["AT"]])
if every:                                                    # a frame every N s where no cue frame is near: to find UNCUED actions
    t = d["t0"] + every / 2
    while t < d["t1"]:
        if all(abs(p[0] - t) > every / 3 for p in pts): pts.append([t, ["EVERY"]])
        t += every
pts.sort(key=lambda p: p[0]); files = []
for t, names in pts:
    nm = re.sub(r"[^A-Za-z0-9+._-]", "", f"t{t:07.2f}_" + "+".join(dict.fromkeys(names)))[:80] + ".jpg"
    f = out / nm
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t + 0.04:.3f}", "-i", str(MP4), "-frames:v", "1", "-vf", "scale=640:-2", "-q:v", "4", str(f)], check=True)
    files.append(f)
sheets = []
for k in range(0, len(files), 6):
    s = out.parent / f"sheet_{k // 6 + 1}.jpg"
    subprocess.run([str(ANIM / ".venv/bin/python"), str(ANIM / "_shared/toolkit/look.py"), "sheet", str(s), *map(str, files[k:k + 6]), "--w", "1000", "--cols", "3"], check=True, capture_output=True)
    sheets.append(s)
for s in out.parent.glob("sheet_*.jpg"):
    if s not in sheets: s.unlink()
print(f"{sc}: {len(files)} frames, sheets:", *[str(s) for s in sheets], sep="\n  ")
