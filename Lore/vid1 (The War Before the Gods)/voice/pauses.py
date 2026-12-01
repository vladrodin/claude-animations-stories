"""Add held beats inside a line (voice/pauses.json) to vo.wav and words.json, after voice.py.
The voice as voice.py made it is kept once as vo_nopause.wav / words_nopause.json; every run starts from those, so it can be re-run.
The cut goes at the quietest 5 ms between 0.10 s before the word and 0.03 s into it. Then run timeline.py so the pictures follow.
usage (from the video folder): ../../../.venv/bin/python voice/pauses.py"""
import json, shutil, numpy as np, soundfile as sf
from pathlib import Path
V = Path(__file__).resolve().parent
for a, b in (("vo.wav", "vo_nopause.wav"), ("words.json", "words_nopause.json")):
    if not (V / b).exists(): shutil.copy(V / a, V / b)
vo, sr = sf.read(V / "vo_nopause.wav", dtype="float32"); W = json.load(open(V / "words_nopause.json"))
norm = lambda s: s.lower().strip(",.;:!?\"'")
cuts = []
for p in json.load(open(V / "pauses.json"))["pauses"]:
    i = [k for k, w in enumerate(W) if w["line"] == p["line"] and norm(w["w"]) == p["word"]]
    assert len(i) == 1, (p, i); t0 = W[i[0]]["t0"]
    lo, hi, h = int((t0 - 0.10) * sr), int((t0 + 0.03) * sr), int(0.005 * sr)
    e = [np.sqrt(np.mean(vo[s:s + h] ** 2)) for s in range(lo, hi - h, h // 2)]
    cut = lo + int(np.argmin(e)) * (h // 2) + h // 2
    cuts.append((cut / sr, p["sec"], p, i[0]))                 # i[0]: the word the beat goes before (it and every later word move)
out, t_prev, shift = [], 0, 0.0
for tc, sec, p, _ in sorted(cuts, key=lambda c: c[0]):
    c = int(tc * sr); f = int(0.008 * sr); seg = vo[t_prev:c].copy(); seg[-f:] *= np.linspace(1, 0, f)   # 8 ms fades: no click
    out += [seg, np.zeros(int(sec * sr), np.float32)]; t_prev = c
    print(f"{p['line']} '{p['word']}': {sec} s of silence at {tc + shift:.3f} s (voice level there {20*np.log10(abs(vo[c-h:c+h]).max()+1e-9):.0f} dBFS)")
    shift += sec
# fade the voice back in after each held beat
res = []
for k, seg in enumerate(out):
    if k >= 2 and k % 2 == 0: seg = seg.copy(); f = int(0.008 * sr); seg[:f] *= np.linspace(0, 1, f)
    res.append(seg)
out = res
last = vo[t_prev:].copy(); f = int(0.008 * sr); last[:f] *= np.linspace(0, 1, f); out.append(last); sf.write(V / "vo.wav", np.concatenate(out), sr)
for k, w in enumerate(W):
    d = sum(sec for tc, sec, _, wi in cuts if k >= wi)           # by word order, not time: the cut can fall a few ms inside the word
    w["t0"] = round(w["t0"] + d, 3); w["t1"] = round(w["t1"] + d, 3)
json.dump(W, open(V / "words.json", "w"), indent=1)
print(f"vo.wav +{shift:.2f} s; words.json shifted")
