"""vid2 script-gate notes page: notes_view.py on the tagged copy (build/script_check.txt), then plain words for the owner.
run from Animation/: python3 "2D/Psychology/vid2 (Self-Education)/build/make_notes_page.py"  -> review/script_notes.html"""
import json, re, shutil, subprocess, sys, tempfile, pathlib
V = pathlib.Path(__file__).resolve().parent.parent; A = V.parents[2]
SUB = ("Script v1. Every line is the narration as it will be spoken; the grey box under each line says what we will see. "
       "Every claim is checked against the approved facts. The clock beside each shot is an estimate until the voice is recorded.")
with tempfile.TemporaryDirectory() as T:
    T = pathlib.Path(T); shutil.copy(V / "build/script_check.txt", T / "script.txt")
    for f in ("facts.json", "timeline.json"): shutil.copy(V / f, T / f)
    subprocess.run([str(A / ".venv/bin/python"), str(A / "_shared/toolkit/notes_view.py"), str(T), "--name", "Self-Education",
                    "--version", "v1", "--sub", SUB], check=True)
    t = (T / "review/script_notes.html").read_text()
m = re.search(r'(\{"total".*?\})(\s*;)', t, re.S); d = json.loads(m.group(1))
P = {"home": "At home", "cafe": "The café", "attic": "The attic in your head", "lab": "The study room", "gallery": "The gallery", "bus": "On the bus"}
d["pace"] = {"factor": 180 / 187, "who": "the narrator at about 187 words a minute"}   # timing counts 180 wpm; vid1's narrator reads ~187
for s in d["shots"]:
    s["plate"] = P.get(s["plate"], s["plate"])
    for x in s["dirs"]:
        v = re.sub(r'^(\s*\[[a-z0-9_]+\]\s*)?(?:Story|Attic|Result|Explain) · ', lambda k: k.group(1) or "", x[2])
        v = re.sub(r'\bslow (PushIn|PullOut)\b', r'\1', v).replace("CloseUp Insert", "Insert")
        x[2] = v
t = t[:m.start(1)] + json.dumps(d, ensure_ascii=False).replace("</", "<\\/") + t[m.end(1):]
(V / "review").mkdir(exist_ok=True); (V / "review/script_notes.html").write_text(t); print("->", V / "review/script_notes.html")
