"""Before/after listening page for the sound variety pass: the owner's noted spots first, then the designed big moments.
Reuses the sound-design skill's moments_page (clips + page). Run from the video folder:
  ../../../.venv/bin/python sound/variety/listen_page.py --before OLD.mp4 --after NEW.mp4 --out sound_test/variety
After the held beats (1 Dec, voice/pauses.json) the film is longer than the preview picture: pass --picture PREVIEW.mp4 --mix mix.wav
instead of --after. The "after" clips then take the preview picture at the OLD time with the new sound at the NEW time, and the four
hits with a beat take freshly rendered frames (--frames: still_<t>.jpg every 1/15 s from 2.5 s before the hit); old clips are kept."""
import argparse, json, pathlib, sys, html
sys.path.insert(0, "/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/.claude/skills/sound-design/scripts")
import moments_page as mp
POINTS = [  # id, what, time (s), clip before/after, the owner's note -> what changed
 ("war", "The war in the sky (0:27)", 27.0, 3.0, 2.5, "Your note: cheap. Now one new sound for the clash of the two armies; the stacked thunder, roar, hammer and whoosh are gone."),
 ("title", "The title, then the first chapter card (0:36)", 35.8, 1.5, 4.0, "Your note: no title sound. Now a deep bronze boom with a ring on the title, and a softer drum + ring on every chapter card."),
 ("gaia", "Gaia comes out of Chaos (0:39)", 39.0, 2.0, 3.0, "Your note: too much rumbling. The dust and rumble under her are gone; her own stone whisper stays."),
 ("eros", "Eros appears (0:53)", 53.2, 2.5, 2.5, "Your note: bad and cheap. Now a warm rising glow made for Eros; the same sound comes back whenever Eros glows."),
 ("ouranos", "Ouranos's face forms in the sky (1:22)", 83.1, 2.0, 3.0, "Your note: the same shining sound again. Now a sound only Ouranos has (cold, starry, wide); the shared shimmer is gone everywhere."),
 ("night", "Night, then Day (1:05)", 66.0, 1.0, 6.0, "New: the darkness swells with its own hush, and Day breaks with a clear rising tone."),
]
import subprocess
ap = argparse.ArgumentParser(); [ap.add_argument("--" + k) for k in ("before", "after", "out", "picture", "mix", "frames")]
o = ap.parse_args(); out = pathlib.Path(o.out); out.mkdir(parents=True, exist_ok=True)
PZ = json.load(open("voice/pauses.json"))["pauses"]; W0 = json.load(open("voice/words_nopause.json")) if o.picture else []
BEATS = sorted(next(w["t0"] for w in W0 if w["line"] == p["line"] and w["w"].lower().strip(",.") == p["word"]) for p in PZ) if o.picture else []
BEAT_IDS = {"sickle_strike", "ground_splits", "zeus_full_power", "anvil_lands"}
def old_t(t):                                                  # new time -> the preview's time (each beat before it added 0.35 s)
    for b in BEATS:
        if t > b + 0.35: t -= 0.35
    return t
ENC = ["-vf", "scale=1280:-2", "-c:v", "libx264", "-preset", "medium", "-b:v", "550k", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart"]
def new_clip(pid, t, pre=2.5, post=1.5):
    dst = out / f"new_{pid}.mp4"
    if not o.picture: return mp.clip(o.after, t, dst, pre, post)
    if pid in BEAT_IDS:                                        # fresh frames: the picture changed with the beat
        fr = sorted(pathlib.Path(o.frames).glob("still_*.jpg")); fr = [f for f in fr if t - pre - 0.01 <= float(f.stem[6:]) < t + post - 0.01]
        lst = out / f"_{pid}.txt"; lst.write_text("".join(f"file '{f.resolve()}'\nduration {1/15:.6f}\n" for f in fr))
        cmd = ["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-ss", f"{t - pre:.3f}", "-t", f"{pre + post:.3f}", "-i", o.mix, "-map", "0:v", "-map", "1:a", "-r", "15", "-shortest"]
        subprocess.run(cmd + ENC + [str(dst)], check=True); lst.unlink(); return
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{old_t(t) - pre:.3f}", "-t", f"{pre + post:.3f}", "-i", o.picture, "-ss", f"{t - pre:.3f}", "-t", f"{pre + post:.3f}", "-i", o.mix,
                    "-map", "0:v", "-map", "1:a"] + ENC + [str(dst)], check=True)
def old_clip(pid, t, pre=2.5, post=1.5):
    if (out / f"old_{pid}.mp4").exists() and o.picture: return   # keep the preview clips already made
    mp.clip(o.before, t, out / f"old_{pid}.mp4", pre, post)
rows = []
for pid, what, t, pre, post, note in POINTS:
    old_clip(pid, t, pre, post); new_clip(pid, t, pre, post)
    rows.append([pid, what, f"{int(t // 60)}:{t % 60:04.1f}", note])
ms = json.load(open("sound/moments.json"))["moments"]; rep = {r["id"]: r for r in json.load(open("animatic/build/mix_report.json")).get("moments", [])}
for m in ms:
    r = rep.get(m["id"])
    if not r: continue
    old_clip(m["id"], old_t(r["t"])); new_clip(m["id"], r["t"])
    beat = " The narrator now holds a short beat just before it." if m["id"] in BEAT_IDS and o.picture else ""
    rows.append([m["id"], m.get("what", m["id"])[:1].upper() + m.get("what", m["id"])[1:], f"{int(r['t'] // 60)}:{r['t'] % 60:04.1f}", "Big moment." + beat + " New: " + mp.plain(r) + "."])
title = "The War Before the Gods"
page = (mp.TEMPLATE.replace("__ALTNOTE__", '""').replace("__ALT__", '""').replace("__TITLE__", html.escape(title)).replace("__ROWS__", json.dumps(rows))
        .replace("__KEY__", "sound-variety-war-before-gods").replace("Before (round 4)", "Before (preview)").replace("· Sound moments", "· New sounds")
        .replace("Each big moment from the old cut beside the new one.", "Your noted spots first, then the big hits: the preview's sound beside the new sound."))
(out / "index.html").write_text(page); print(len(rows), "rows ->", out / "index.html")
