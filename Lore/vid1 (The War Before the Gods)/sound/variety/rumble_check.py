"""Rumble density check (owner rule 1 Dec: no constant bed of rumble/drone).
Reads the last mix (animatic/build/mix_report.json spotting + sfx.json long events) and the measured sound catalog.
A 'rumble' is a sound with a real sub-bass share (under 80 Hz >= 35 % and under 300 Hz >= 70 %), at least 0.8 s long,
not a sharp transient and not a voice/whoosh; or whose name says rumble/groan/quake/thunder-far/thunder-distant. Prints the rumble seconds in every 60 s window (step 10 s) and FAILS any window over CAP,
listing the quietest rumbles there first (the ones to cut). Run from the video folder: ../../../.venv/bin/python sound/variety/rumble_check.py"""
import json, sys, pathlib, numpy as np, soundfile as sf
CAP = 12.0          # seconds of rumble per minute
WIN, STEP = 60.0, 10.0
V = pathlib.Path("."); B = V / "animatic/build"
rep = json.load(open(B / "mix_report.json")); cat = json.load(open(V / "sound/catalog.json"))
lib = json.load(open("../../../_shared/sound-pack/library.json")); lib = lib if isinstance(lib, dict) else {x["name"]: x for x in lib}
written = json.load(open(B / "sfx.json")); durs = {}
for e in written:
    if e.get("dur"): durs[(round(e["t"], 2), e["name"])] = e["dur"]
info = {}
def measure(name):
    if name in info: return info[name]
    m = cat.get(name) or lib.get(name)
    if not m or "bands" not in m:
        f = next((V / "sound/own" / f"{name}{x}" for x in (".wav", ".mp3", ".ogg") if (V / "sound/own" / f"{name}{x}").exists()), None)
        if f is None or f.suffix != ".wav": info[name] = None; return None
        a, sr = sf.read(f); a = a.mean(1) if a.ndim > 1 else a
        S = np.abs(np.fft.rfft(a)) ** 2; fr = np.fft.rfftfreq(len(a), 1 / sr); tot = S.sum() + 1e-12
        env = np.convolve(np.abs(a), np.ones(441) / 441, "same"); act = np.where(env > env.max() * 0.1)[0]
        m = {"bands": {"sub": S[fr < 80].sum() / tot, "low": S[(fr >= 80) & (fr < 300)].sum() / tot}, "len": len(a) / sr,
             "audible": (act[-1] - act[0]) / sr if len(act) else 0, "role": "body"}
    lowness = m["bands"].get("sub", 0) + m["bands"].get("low", 0)
    aud = m.get("audible") or min(m.get("len", 0), (m.get("attack_ms", 0) / 1000) + m.get("tail_s", 0) + 0.2)
    named = any(w in name for w in ("rumble", "groan", "quake", "thunder-far", "thunder-distant")) and not name.startswith("vox-")
    sub = m["bands"].get("sub", 0); human = any(name.startswith(w) for w in ("vox-", "whoosh", "woosh", "breath", "giant-hum", "heartbeat"))
    hit = any(w in name for w in ("crack", "slam", "fist", "hit", "impact", "boom", "title", "chapter", "sting", "thump", "blast", "lore-glow", "step", "lightning", "creak", "fire"))   # sharp or meaningful one-shots: not a rumble bed
    is_r = named or (not human and not hit and sub >= 0.35 and lowness >= 0.7 and aud >= 0.8 and m.get("role") != "transient")
    info[name] = (aud, lowness) if is_r else None
    return info[name]
R = []
for e in rep["spotting"]:
    r = measure(e["sound"])
    if r: R.append({"t": e["t"], "name": e["sound"], "secs": min(durs.get((round(e["t"], 2), e["sound"]), r[0]), 3.0)})
end = max([e["t"] for e in rep["spotting"]] + [60]); fails = []
print(f"rumble sounds placed: {len(R)}, total {sum(x['secs'] for x in R):.0f} s; cap {CAP:.0f} s per minute")
t = 0.0
while t < end:
    inw = [x for x in R if t <= x["t"] < t + WIN]; s = sum(x["secs"] for x in inw)
    flag = s > CAP
    if flag: fails.append((t, s, inw))
    print(f"{int(t)//60}:{int(t)%60:02d}-{int(t+WIN)//60}:{int(t+WIN)%60:02d}  {s:5.1f} s  {'OVER' if flag else 'ok'}")
    t += STEP
by = {}
for x in R: by[x["name"]] = by.get(x["name"], 0) + 1
print("rumble sounds by use:", sorted(by.items(), key=lambda k: -k[1]))
gl = {(round(e["t"], 2), e["name"]): e.get("gain", 1) for e in written}
for t0, s_, inw in fails:
    print(f"  over at {int(t0)//60}:{int(t0)%60:02d}: quietest first:", ", ".join(f'{x["name"]}@{x["t"]:.1f}' for x in sorted(inw, key=lambda x: gl.get((round(x["t"], 2), x["name"]), 1))[:6]))
print("RESULT:", "PASS" if not fails else f"FAIL ({len(fails)} windows over the cap)")
sys.exit(1 if fails else 0)
