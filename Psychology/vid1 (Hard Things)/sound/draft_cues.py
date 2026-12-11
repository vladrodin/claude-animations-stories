#!/usr/bin/env python3
"""Draft every scene's hand cue list (sound/cues/<scene>.json) and the bed list (sound/beds.json) for hand_mix.py.
Owner 11 Dec 2026: the one-minute test (sound/test_minute.py, 7:30-8:31) won with piano ("Piano wins"); this spreads its
choices over the film as a STARTING POINT. Each scene's list is then polished by hand (look at the frames, fix the sound,
level, length or layer where the default is wrong) - edit the JSON, never this script, once a scene is polished.

Every cue the scenes fire (build/sfx.json) gets one row, so nothing is lost silently:
  {"t", "src" (the scene's sound name), "n" (what plays), "db" (vs the voice's active level), "cap" (s, then a 0.12 s fade),
   "snap" ("hit": first strong transient on the frame | "on": the sound's start on the frame), "cents", "why"}
  "n": null = deliberately silent (owner bans: chalk scribble on words, erasers). Extra rows with "layer": true add layers.
Scenes p34-p38 are copied from the approved test. Existing files are NEVER overwritten unless --force <scene ...> is given.
Run from Animation/:  .venv/bin/python "2D/Psychology/vid1 (Hard Things)/sound/draft_cues.py" [--force p01 p02 ...]
"""
import sys, json
from pathlib import Path
HERE = Path(__file__).resolve().parent; V = HERE.parent; BLD = V / "animatic/build"; CUES = HERE / "cues"; CUES.mkdir(exist_ok=True)
sys.path.insert(0, "/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/_shared/story-kit/tools")
import kit, mix as M
v = kit.video("2D/Psychology/vid1 (Hard Things)"); S = kit.story(v); mx = M.Mixer(v, S); sw = mx.sw
force = sys.argv[sys.argv.index("--force") + 1:] if "--force" in sys.argv else []
shots = json.loads((BLD / "timeline.json").read_text())["shots"]; EV = sorted(json.loads((BLD / "sfx.json").read_text()), key=lambda e: e["t"])
def scene_of(t): return next((s for s in shots if s["t0"] <= t < s["t1"]), shots[-1])
def view_of(t):
    s = scene_of(t); return next((x["v"] for x in s["views"] if x["t"] <= t < x["t1"]), s["views"][-1]["v"])

SILENT = {"chalk-line", "chalk-word", "chalk-phrase", "chalk-circle", "chalk-eraser"}      # owner 10 Dec: no scribble / eraser
# per sound (what plays): dB vs voice, cap s, snap  (from the approved test minute; others by kind below)
TUNED = {"pop-explainer": (-13, .2, "hit"), "service-bell": (-12, .75, "hit"), "hook-lift": (-17, .35, "on"), "hook-lift-b": (-17, .4, "on"),
         "wood-hard-hit": (-9, .3, "hit"), "clock-tick-1": (-13, .3, "hit"), "plate-rack": (-12, .5, "hit"), "footstep-stone": (-17, .3, "hit"),
         "laptop-lid": (-14, .6, "on"), "walk-indoor": (-18, 1.5, "on"), "run-indoor": (-18, 1.5, "on"), "chalk-tick": (-15, .25, "hit"),
         "pop-bubble": (-20, .2, "hit"), "rewind-tape-fast": (-19, .6, "on"), "scale-creak-rest": (-18, .8, "on"), "metal-tap-pin": (-14, .25, "hit"),
         "brass-weight": (-9, .45, "hit"), "iron-weight": (-9, .45, "hit"), "beam-clunk": (-8, .6, "hit"), "pen-writing": (-17, .6, "on"),
         "pen-signing": (-16, .45, "on"), "paper-page-big": (-15, .5, "on"), "lock-tap": (-15, .22, "hit"), "paper-slide": (-17, .6, "on"),
         "door-creak": (-16, 1.0, "on"), "pulse-thud": (-11, .5, "hit"), "pop-long": (-14, .35, "hit"), "iron-chain-swing": (-15, .9, "on"),
         "coin-ding": (-14, .5, "hit"), "keyboard-typing": (-19, 1.2, "on"), "glass-tone": (-15, .9, "hit"), "stamp-thud": (-10, .4, "hit"),
         "light-switch": (-14, .2, "hit"), "wood-plank-pile": (-13, .9, "on"), "tap-drip": (-18, .4, "hit"), "cloth-wipe": (-18, .6, "on")}
KIND = {"hit": (-11, .45, "hit"), "move": (-16, .7, "on"), "ui": (-15, .3, "hit"), "step": (-17, .3, "hit"), "voice": (-14, 1.2, "on")}
STEP_SWAP = {"wood-porch-step", "grass-step"}     # the test: indoor steps = the stone-floor takes, alternating
TAKES = {"footstep-stone": ["footstep-stone", "footstep-stone-b"], "clock-tick-1": ["clock-tick-1", "clock-tick-2", "clock-tick-3"],
         "lock-tap": ["lock-tap", "lock-tap-b", "metal-tap-pin", "lock-tap-b"]}
for k, vs in sw.get("variants", {}).items(): TAKES.setdefault(k, [k] + vs)
CENTS = [0, -90, 70, -40, 110]
PAN_LANDS = {"brass-weight", "iron-weight", "plate-rack", "wood-hard-hit"}   # a weight onto a pan: + the pan's creak after it (test)

def played(name, t):
    s = scene_of(t)["id"]; return sw.get("scene", {}).get(s, {}).get(name) or sw.get("all", {}).get(name, name)

# the approved test minute, exactly
tm = (HERE / "test_minute.py").read_text().split("# ------------------------------------------------------------------ build")[0]
g = {"__file__": str(HERE / "test_minute.py"), "__name__": "test_minute_cues"}; sys.argv = [sys.argv[0], "piano"]; exec(compile(tm, "test_minute", "exec"), g)
TEST = g["FX"]; TA, TB = g["A"], g["B"]

def draft(s):
    rows, runs = [], {}
    evs = [e for e in EV if s["t0"] <= e["t"] < s["t1"]]
    if TA <= s["t0"] < TB:                                   # copy the test minute
        used = set()
        for e in evs:
            m = next((i for i, c in enumerate(TEST) if i not in used and abs(c["t"] - e["t"]) < 0.004), None)
            if m is None: rows.append({"t": round(e["t"], 3), "src": e["name"], "n": None, "why": "silent in the approved test (chalk write-on / eraser / not seen)"}); continue
            used.add(m); c = TEST[m]
            rows.append({"t": round(e["t"], 3), "src": e["name"], "n": c["n"], "db": c["db"], "cap": c["cap"], "snap": c["snap"], "cents": c["cents"], "why": c["why"]})
        for i, c in enumerate(TEST):
            if i not in used and s["t0"] <= c["t"] < s["t1"]:
                rows.append({"t": round(c["t"], 3), "src": None, "layer": True, "n": c["n"], "db": c["db"], "cap": c["cap"], "snap": c["snap"], "cents": c["cents"], "why": c["why"]})
        return sorted(rows, key=lambda r: r["t"])
    for e in evs:
        t = round(e["t"], 3); vw = view_of(e["t"])
        if e["name"] in SILENT: rows.append({"t": t, "src": e["name"], "n": None, "why": f"{vw}: chalk write-on/eraser, silent (owner 10 Dec)"}); continue
        n = "footstep-stone" if e["name"] in STEP_SWAP else played(e["name"], e["t"])
        db, cap, snap = TUNED.get(n) or KIND[mx.sclass(n)[0]]
        fam = n; prev = runs.get(fam)
        k = prev[1] + 1 if prev and e["t"] - prev[0] < 2.0 else 0     # position in a run of the same sound (gaps under 2 s)
        runs[fam] = (e["t"], k)
        take = TAKES.get(n, [n])[k % len(TAKES.get(n, [n]))]
        fast = prev and e["t"] - prev[0] < 0.7
        rows.append({"t": t, "src": e["name"], "n": take, "db": db - (2 if fast and k % 2 else 0) - (3 if fast and n.startswith("clock") else 0),
                     "cap": min(cap, 0.15) if fast and n.startswith("clock") else cap, "snap": snap, "cents": CENTS[k % 5] if k else 0,
                     "why": f"{vw}: {e['name']}" + (f" -> {n}" if n != e["name"] else "") + (f" (run #{k + 1}: take + pitch vary)" if k else "") + " [DRAFT]"})
        if n in PAN_LANDS and s["place"] == "room":
            rows.append({"t": round(t + 0.06, 3), "src": None, "layer": True, "n": "scale-creak-rest", "db": -20, "cap": .8, "snap": "on", "cents": 0,
                         "why": f"{vw}: the pan dips after the landing (tail layer) [DRAFT]"})
    return rows

made = 0
for s in shots:
    f = CUES / f"{s['id']}.json"
    if f.exists() and s["id"] not in force: continue
    rows = draft(s)
    f.write_text(json.dumps({"scene": s["id"], "place": s["place"], "t0": s["t0"], "t1": s["t1"], "polished": TA <= s["t0"] < TB,
                             "cues": rows}, indent=1)); made += 1

# beds: by place (the test: home = city-night far off, lab/desk = office room, the dark scale room = music only); the
# owner-kept cave drips stay where the old mix had them (swaps.json extra_beds / scene beds)
bf = HERE / "beds.json"
write_beds = False   # owner 11 Dec: NO background beds at all ("Remove all of them"); city-night was the 10 Dec "wind". Never re-draft beds.
if write_beds:
    PLACE = {"home": ("city-night", -30, "home at night: the city far off through the window"), "wall": ("city-night", -32, "the home hall at night"),
             "lab": ("office-ambience", -30, "the lab: a quiet room of people"), "desk": ("office-ambience", -30, "the office desk room (the old mix's office bed)")}
    beds = []
    for s in shots:
        if s["id"] in ("p34", "p35", "p36", "p37", "p38"):
            continue
        if s["place"] in PLACE: nm, db, why = PLACE[s["place"]]; beds.append({"t0": s["t0"], "t1": s["t1"], "name": nm, "db": db, "why": f"{s['id']}: {why} [DRAFT]"})
    for b in g["BEDS"]: beds.append({"t0": round(b[0], 3), "t1": round(b[1], 3), "name": b[2], "db": b[3], "why": b[4] + " (approved test)"})
    amb = json.loads((BLD / "amb.json").read_text()); _, amb2 = mx.swap([], amb, shots)
    for b in amb2:
        if b["name"] == "bed-cave-drips": beds.append({"t0": b["t0"], "t1": b["t1"], "name": "bed-cave-drips", "db": -26, "why": "the owner-kept cave drips (old mix) [DRAFT]"})
    bf.write_text(json.dumps({"music": {"file": "music/sad-piano-reflections.mp3", "start_s": 20.0, "db": -15, "duck_db": 7, "why": "owner 11 Dec: 'Piano wins'"},
                              "beds": sorted(beds, key=lambda b: b["t0"])}, indent=1))
print("drafted", made, "scene cue lists;", "beds.json", "written" if write_beds else "kept")
