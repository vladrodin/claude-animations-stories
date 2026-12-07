"""Fish Audio audition for Hard Things: 8 voices x (p01 + p14) on the free model s2.1-pro-free ($0). Writes mp3s, a Whisper
word check and a picking page into <video>/voice/samples/fish/."""
import sys, json, re, html, difflib, subprocess, pathlib
A = pathlib.Path("/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation")
sys.path.insert(0, str(A / "_shared/toolkit")); from eleven_voice import fish_tts
V = A / "2D/Psychology/vid1 (Hard Things)"; OUT = V / "voice/samples/fish"; OUT.mkdir(parents=True, exist_ok=True)
P = [re.sub(r"\s+", " ", p).strip() for p in (V / "script.txt").read_text().split("\n\n") if p.strip()]
TEXT = P[0] + "\n\n" + P[13]; ALL = sum(len(p.split()) for p in P); MODEL = "s2.1-pro-free"
VOICES = [("Adrian", "bf322df2096a46f18c579d0baa36f41d", "Fish official: a steady and reliable narrator"),
          ("Calm storyteller", "e686ae649ee44f219a108aacba206c1a", "deep, authoritative, calm, measured; documentaries"),
          ("Horror", "ef9c79b62ef34530bf452c0e50e3c260", "deep, serious, calm, mysterious; suspense and documentaries"),
          ("Slax (measured)", "c5f56a6cc2ec4fa8920cb4c5889a3fb7", "clear, precise, measured narration; educational"),
          ("Slax (elderly)", "8867e81f31bc48d591749b1af0ac6fe0", "elderly, deep, clear, measured"),
          ("Dramatic male", "7a18a1851d2649108c48ec9f2c80eb2c", "deep, commanding; dramatic narration"),
          ("Ethan", "536d3a5e000945adb7038665781a4aca", "Fish official: a curious explainer"),
          ("Sawyer", "fa4c9eb3dccc4806b382b40d61c6b10a", "Fish official: natural American male narrator")]
from faster_whisper import WhisperModel
wm = WhisperModel("small.en", compute_type="int8")
norm = lambda s: re.sub(r"[^a-z' ]", " ", s.lower().replace("’", "'")).split()
rows = []
for name, vid, desc in VOICES:
    key = re.sub(r"\W+", "_", name.lower()).strip("_"); mp3 = OUT / f"{key}.mp3"
    if not mp3.exists(): print("fish", name, flush=True); fish_tts(TEXT, vid, MODEL, mp3)
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp3)]))
    segs, _ = wm.transcribe(str(mp3), word_timestamps=True); words = [w for s in segs for w in s.words]
    heard = " ".join(w.word for w in words); spoken = words[-1].end - words[0].start
    a, b = norm(TEXT), norm(heard.replace("1", "one"))
    miss = [" ".join(a[i1:i2]) + " -> " + " ".join(b[j1:j2]) for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b).get_opcodes() if op != "equal"]
    wpm = round(len(a) / spoken * 60)
    rows.append(dict(name=name, id=vid, desc=desc, file=mp3.name, wpm=wpm, film=ALL / wpm * 60, miss=miss, dur=dur))
    print(name, wpm, "wpm", len(miss), "diffs", miss[:4], flush=True)
json.dump(rows, open(OUT / "audition.json", "w"), indent=1)
cards = "\n".join(f'<article class="card"><h2>{html.escape(r["name"])}</h2><p class="d">{html.escape(r["desc"])}</p>'
                  f'<audio controls preload="none" src="{r["file"]}"></audio>'
                  f'<small>{r["wpm"]} words a minute · film about {int(r["film"]//60)}:{int(r["film"]%60):02d} · '
                  f'{"every word right" if not r["miss"] else "misheard: " + html.escape("; ".join(r["miss"][:3]))}</small></article>' for r in rows)
(OUT / "index.html").write_text(f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hard Things: Fish voices</title>
<meta name="claude:search" content="A voice picking page for a narrated psychology video. Eight Fish Audio narrator voices each read the same two script passages, with words a minute and the film length each would give. Plain cards with audio players.">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#efebe4,#1b1916);--card:light-dark(#faf8f4,#26231f);--edge:light-dark(#cfc7ba,#433d35);--ink:light-dark(#26221e,#ece6db);--mute:light-dark(#6a6158,#aba090);--acc:light-dark(#a8281f,#e0574a)}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}} body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 system-ui,-apple-system,sans-serif;padding:24px max(16px,4vw) 40px}}
main{{max-width:900px;margin:0 auto;display:grid;gap:14px}} h1{{margin:0;font-size:clamp(26px,3.4vw,36px);line-height:1.1}}
.lead{{color:var(--mute);margin:0}} .card{{background:var(--card);border:1px solid var(--edge);border-left:6px solid var(--acc);border-radius:8px;padding:14px 16px;display:grid;gap:8px}}
.card h2{{margin:0;font-size:20px}} .d{{margin:0;color:var(--mute)}} audio{{width:100%}} small{{color:var(--mute)}}
</style></head><body><main><h1>Hard Things: pick a Fish voice</h1>
<p class="lead">Fish Audio, free model, normal settings. Every card reads the Sunday-night opening, then the "now compare the two sides" passage. Tell me the voice.</p>
{cards}
</main></body></html>""")
print("page", OUT / "index.html")
