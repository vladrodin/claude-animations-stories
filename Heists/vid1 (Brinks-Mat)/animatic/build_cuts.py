"""Cut list + word clock + narration track for the code-drawn animatic.
Reads script.txt (shots, @angle, @cut "phrase"), build/timeline.json (line start times) and voice/words.json (word times).
Writes animatic/cuts.json: {duration, shots:[{id,start,end,plate}], cuts:[{t, shot, angle, desc}], words:[[w, t]]}
and animatic/narration.wav (every voice line placed at its timeline time). usage: build_cuts.py [--no-audio]"""
import sys, json, re, pathlib, subprocess
H = pathlib.Path(__file__).resolve().parent; EP = H.parent
sys.path.insert(0, str(EP.parents[2] / "_shared" / "toolkit")); import scriptfmt
S = scriptfmt.parse(open(EP / "script.txt").read())
TL = json.load(open(EP / "build/timeline.json")); W = json.load(open(EP / "voice/words.json"))
norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()
NUM = {"Mickey": "Micky", "30": "thirty", "20": "twenty", "-7": "seven", "26th": "twenty sixth", "1983": "nineteen eighty three"}
words, line_words = [], {}
for ln in TL["lines"]:
    k = ln["id"]; ws = W.get(k, {}).get("words", [])
    line_words[k] = [(norm(NUM.get(w[0].strip(",.!?"), w[0])), ln["t"] + w[1]) for w in ws]
    words += [[w[0], round(ln["t"] + w[1], 3)] for w in ws]
shots = [{"id": s["id"], "start": s["start"], "end": s["end"], "plate": s["plate"]} for s in TL["shots"]]
SH = {s["id"]: s for s in shots}
cuts, missing = [], []
for sh in S["shots"]:
    ws = [w for ln in TL["lines"] if ln["shot"] == sh["id"] for w in line_words[ln["id"]]]
    seq = [w[0] for w in ws]
    for kind, d in sh["items"]:
        if kind != "dir" or d["key"] not in ("angle", "cut"): continue
        m = re.match(r"\s*\[([a-z0-9_]+)\]\s*(.*)", d["value"]) or re.match(r"()(.*)", d["value"])
        if not m.group(1) and d["key"] == "cut": continue
        m = (m.group(1) or sh["plate"], m.group(2))
        if d["key"] == "angle": t = SH[sh["id"]]["start"]
        else:
            ph = norm(d["phrase"]).split(); t = None
            for i in range(len(seq)):
                if seq[i:i + len(ph)] == ph or (seq[i].startswith(ph[0]) and " ".join(seq[i:i + len(ph)]).startswith(" ".join(ph))):
                    t = ws[i][1]; break
            if t is None: missing.append((sh["id"], d["phrase"])); continue
        cuts.append({"t": round(t, 3), "shot": sh["id"], "angle": m[0], "desc": m[1]})
cuts.sort(key=lambda c: c["t"])
out = {"duration": TL["duration"], "shots": shots, "cuts": cuts, "words": words}
json.dump(out, open(H / "cuts.json", "w"), indent=0)
(H / "cuts.js").write_text("window.CUTS = " + json.dumps(out) + ";\n")
print(len(cuts), "cuts,", len(set(c["angle"] for c in cuts)), "angles; missing phrases:", missing)
holds = [(cuts[i]["angle"], round(cuts[i + 1]["t"] - cuts[i]["t"], 2)) for i in range(len(cuts) - 1)]
print("longest holds:", sorted(holds, key=lambda x: -x[1])[:6])
if "--no-audio" not in sys.argv:
    import numpy as np, wave
    sr = 24000; buf = np.zeros(int((TL["duration"] + 1) * sr), np.float32)
    for ln in TL["lines"]:
        f = EP / "voice" / f"{ln['id']}.wav"
        a = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True).stdout
        x = np.frombuffer(a, np.float32); i = int(ln["t"] * sr); buf[i:i + len(x)] += x[:len(buf) - i]
    with wave.open(str(H / "narration.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes())
    print("narration.wav", round(len(buf) / sr, 1), "s")
