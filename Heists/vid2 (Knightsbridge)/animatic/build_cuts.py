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
NUM = {"30": "thirty", "1987": "nineteen eighty seven", "1986": "nineteen eighty six"}
words, line_words = [], {}
import difflib
for ln in TL["lines"]:
    # KNIGHTSBRIDGE (17 Nov): Whisper writes numbers as digits and mishears names, so the SCRIPT's own words get Whisper's
    # times by alignment (unmatched words are interpolated between matched neighbours); cut phrases are then found reliably.
    k = ln["id"]; ws = W.get(k, {}).get("words", [])
    st = [x for x in re.split(r"\s+", ln["text"]) if norm(x)]
    a, b = [norm(x) for x in st], [norm(w[0]) for w in ws]
    tt = [None] * len(st)
    for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
        for j in range(blk.size): tt[blk.a + j] = ws[blk.b + j][1]
    end = (ln["end"] - ln["t"]) if "end" in ln else (ws[-1][1] if ws else 1.0)
    known = [(-1, 0.0)] + [(i, x) for i, x in enumerate(tt) if x is not None] + [(len(st), end)]
    changed = True   # drop matches that imply > 1.5 s per word since the previous match (Whisper stops early and puts the last word late)
    while changed:
        changed = False
        for j in range(1, len(known) - 1):
            (i0, t0), (i1, t1) = known[j - 1], known[j]
            if (t1 - t0) / (i1 - i0) > 1.5: known.pop(j); changed = True; break
    for (i0, t0), (i1, t1) in zip(known, known[1:]):
        for i in range(i0 + 1, i1): tt[i] = t0 + (t1 - t0) * (i - i0) / (i1 - i0)
    line_words[k] = [(" ".join(norm(x).split()), ln["t"] + tt[i]) for i, x in enumerate(st)]
    words += [[norm(x), round(ln["t"] + tt[i], 3)] for i, x in enumerate(st)]
shots = [{"id": s["id"], "start": s["start"], "end": s["end"], "plate": s["plate"]} for s in TL["shots"]]
SH = {s["id"]: s for s in shots}
cuts, missing = [], []
for sh in S["shots"]:
    ws = [(p, w[1]) for ln in TL["lines"] if ln["shot"] == sh["id"] for w in line_words[ln["id"]] for p in w[0].split()]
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
# no flash frames: a shot's opening @angle that the first @cut replaces within 0.5 s is dropped; that @cut starts the shot
i = 0
while i + 1 < len(cuts):
    a, b = cuts[i], cuts[i + 1]
    if a["shot"] == b["shot"] and b["t"] - a["t"] < 0.5 and abs(a["t"] - SH[a["shot"]]["start"]) < 1e-3:
        b["t"] = a["t"]; cuts.pop(i); continue
    i += 1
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
