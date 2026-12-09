"""Cut list + word clock + narration track + YouTube .srt captions for Loomis Fargo 1080p animatic.
Reads script.txt, build/timeline.json, and optional voice/words.json (falls back to clean character-weighted word timing if Whisper hasn't run).
Writes animatic/cuts.json, animatic/cuts.js, animatic/narration.wav, and animatic/captions.srt.
usage: build_cuts.py [--no-audio]"""
import sys, json, re, pathlib, subprocess, difflib

H = pathlib.Path(__file__).resolve().parent
EP = H.parent
MAIN_ROOT = next(p for p in pathlib.Path(__file__).resolve().parents if (p / "_shared" / "toolkit").is_dir())  # repo root, found from this file
sys.path.insert(0, str(MAIN_ROOT / "_shared" / "toolkit"))
import scriptfmt

S = scriptfmt.parse((EP / "script.txt").read_text())
TL = json.load(open(EP / "build/timeline.json"))
wf = EP / "voice/words.json"
W = json.load(open(wf)) if wf.exists() else {}
norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()

words, line_words = [], {}
for ln in TL["lines"]:
    k = ln["id"]
    ws = W.get(k, {}).get("words", [])
    st = [x for x in re.split(r"\s+", ln["text"]) if norm(x)]
    dur_ln = max(0.2, (ln["end"] - ln["t"]) if "end" in ln else (ws[-1][1] if ws else 1.0))
    if ws:
        a, b = [norm(x) for x in st], [norm(w[0]) for w in ws]
        tt = [None] * len(st)
        for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
            for j in range(blk.size):
                tt[blk.a + j] = ws[blk.b + j][1]
        known = [(-1, 0.0)] + [(i, x) for i, x in enumerate(tt) if x is not None] + [(len(st), dur_ln)]
        changed = True
        while changed:
            changed = False
            for j in range(1, len(known) - 1):
                (i0, t0), (i1, t1) = known[j - 1], known[j]
                if (t1 - t0) / (i1 - i0) > 1.5:
                    known.pop(j); changed = True; break
        for (i0, t0), (i1, t1) in zip(known, known[1:]):
            for i in range(i0 + 1, i1):
                tt[i] = t0 + (t1 - t0) * (i - i0) / (i1 - i0)
    else:
        # Clean syllable/character-weighted interpolation for instant Kokoro sketch alignment
        wts = [max(2, len(norm(x))) + (4 if x.endswith((".", "!", "?")) else 2 if x.endswith((",", ";", ":", "—")) else 0) for x in st]
        tot = sum(wts) or 1
        acc = 0
        tt = []
        for wt in wts:
            tt.append(dur_ln * acc / tot)
            acc += wt
    line_words[k] = [(" ".join(norm(x).split()), ln["t"] + tt[i]) for i, x in enumerate(st)]
    words += [[norm(x), round(ln["t"] + tt[i], 3)] for i, x in enumerate(st)]

shots = [{"id": s["id"], "start": s["start"], "end": s["end"], "plate": s["plate"]} for s in TL["shots"]]
SH = {s["id"]: s for s in shots}
cuts, missing = [], []

for sh in S["shots"]:
    ws = [(p, w[1]) for ln in TL["lines"] if ln["shot"] == sh["id"] for w in line_words[ln["id"]] for p in w[0].split()]
    seq = [w[0] for w in ws]
    for kind, d in sh["items"]:
        if kind != "dir" or d["key"] not in ("angle", "cut"):
            continue
        m = re.match(r"\s*\[([a-z0-9_]+)\]\s*(.*)", d["value"]) or re.match(r"()(.*)", d["value"])
        if not m.group(1) and d["key"] == "cut":
            continue
        m = (m.group(1) or sh["plate"], m.group(2))
        if d["key"] == "angle":
            t = SH[sh["id"]]["start"]
        else:
            ph = norm(d["phrase"]).split()
            t = None
            for i in range(len(seq)):
                if seq[i:i + len(ph)] == ph or (seq[i].startswith(ph[0]) and " ".join(seq[i:i + len(ph)]).startswith(" ".join(ph))):
                    t = ws[i][1]
                    break
            if t is None:
                missing.append((sh["id"], d["phrase"]))
                continue
        cuts.append({"t": round(t, 3), "shot": sh["id"], "angle": m[0], "desc": m[1]})

cuts.sort(key=lambda c: c["t"])
i = 0
while i + 1 < len(cuts):
    a, b = cuts[i], cuts[i + 1]
    if a["shot"] == b["shot"] and b["t"] - a["t"] < 0.45 and abs(a["t"] - SH[a["shot"]]["start"]) < 1e-3:
        b["t"] = a["t"]; cuts.pop(i); continue
    i += 1

# Enforce comfortable minimum cut duration within every shot (never moving shot start boundaries!)
MIN_CUT_OVERRIDES = {
    "cold_hook:tape_cu": 2.55,
    "normal_rule_split:cal_flip": 2.30,
    "final_irony:line_2": 2.20,
}
groups = []
for c in cuts:
    if not groups or groups[-1][0]["shot"] != c["shot"]:
        groups.append([c])
    else:
        groups[-1].append(c)
balanced_cuts = []
for gi, g in enumerate(groups):
    s0 = g[0]["t"]
    s1 = groups[gi + 1][0]["t"] if gi + 1 < len(groups) else TL["duration"]
    sdur = s1 - s0
    n = len(g)
    if n > 1 and sdur > 0.5:
        durs = [(g[k + 1]["t"] if k + 1 < n else s1) - g[k]["t"] for k in range(n)]
        mins = [min(MIN_CUT_OVERRIDES.get(f"{g[k]['shot']}:{g[k]['angle']}", 1.85), sdur / n * 0.92) for k in range(n)]
        for _ in range(12):
            deficits = [max(0.0, mins[k] - durs[k]) for k in range(n)]
            tot_def = sum(deficits)
            if tot_def < 1e-4:
                break
            surpluses = [max(0.0, durs[k] - mins[k]) for k in range(n)]
            tot_sur = sum(surpluses)
            if tot_sur < 1e-4:
                break
            take = min(tot_def, tot_sur)
            for k in range(n):
                if deficits[k] > 0:
                    durs[k] += take * (deficits[k] / tot_def)
                elif surpluses[k] > 0:
                    durs[k] -= take * (surpluses[k] / tot_sur)
        cur = s0
        for k in range(n):
            g[k]["t"] = round(cur, 3)
            cur += durs[k]
    balanced_cuts.extend(g)
cuts = balanced_cuts

line_spans = [[round(ln["t"], 3), round(ln["end"], 3), ln["speaker"]] for ln in TL["lines"]]
out = {"duration": TL["duration"], "shots": shots, "cuts": cuts, "words": words, "lines": line_spans}

# Also generate clean YouTube .srt captions from line timings
def fmt_srt(t):
    h, r = divmod(max(0.0, t), 3600)
    m, s = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{int(s):02d},{int((s % 1) * 1000):03d}"

srt_blocks, idx = [], 1
for ln in TL["lines"]:
    sents = [x.strip() for x in re.split(r'(?<=[.!?])\s+', ln["text"].strip()) if x.strip()]
    tot_c = sum(len(x) for x in sents) or 1
    cur = ln["t"]
    dur_ln = ln["end"] - ln["t"]
    prefix = "— " if ln["speaker"] != "NARRATOR" else ""
    for s in sents:
        d_s = dur_ln * len(s) / tot_c
        srt_blocks.append(f"{idx}\n{fmt_srt(cur)} --> {fmt_srt(cur + d_s)}\n{prefix}{s}\n")
        cur += d_s
        idx += 1
(H / "captions.srt").write_text("\n".join(srt_blocks))
print(f"captions.srt ({idx-1} cues)")

if "--no-audio" not in sys.argv:
    import numpy as np, wave, base64
    sr = 24000
    buf = np.zeros(int((TL["duration"] + 1) * sr), np.float32)
    for ln in TL["lines"]:
        f = EP / "voice" / f"{ln['id']}.wav"
        a = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True).stdout
        x = np.frombuffer(a, np.float32)
        i = int(ln["t"] * sr)
        buf[i:i + len(x)] += x[:len(buf) - i]
    with wave.open(str(H / "narration.wav"), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes())
    # 30 fps live RMS amplitude envelope (uint8 base64) for real-time lip-sync mouths!
    hop = sr // 30
    n_fr = int(len(buf) // hop)
    rms = np.sqrt(np.mean(buf[:n_fr * hop].reshape(n_fr, hop) ** 2, axis=1))
    peak = max(0.08, float(np.percentile(rms, 98)))
    amp_u8 = np.clip(rms / peak * 255.0, 0, 255).astype(np.uint8)
    out["amp30"] = base64.b64encode(amp_u8.tobytes()).decode("ascii")
    print("narration.wav", round(len(buf) / sr, 1), "s, amp30 frames:", n_fr)

json.dump(out, open(H / "cuts.json", "w"), indent=0)
(H / "cuts.js").write_text("window.CUTS = " + json.dumps(out) + ";\n")
print(len(cuts), "cuts,", len(set(c["angle"] for c in cuts)), "angles; missing phrases:", missing)
holds = [(cuts[i]["shot"] + ":" + cuts[i]["angle"], round(cuts[i + 1]["t"] - cuts[i]["t"], 2)) for i in range(len(cuts) - 1)]
print("longest holds:", sorted(holds, key=lambda x: -x[1])[:6])
