"""Word times for every voiced line (faster-whisper via _shared/toolkit/word_times.py), then a diff of what whisper heard against
the script (STORY.md: whisper's text is diffed against the script before any picture is built).
usage: .venv/bin/python animatic/word_times_job.py      writes voice/words.json and voice/whisper_diff.txt"""
import json, pathlib, re, subprocess, difflib
H = pathlib.Path(__file__).resolve().parent; EP = H.parent
ROOT = next(p for p in H.parents if (p / "_shared" / "toolkit").is_dir())  # repo root, found from this file
TL = json.loads((EP / "build/timeline.json").read_text())
job = [[L["id"], str(EP / "voice" / f"{L['id']}.wav")] for L in TL["lines"]]
(EP / "build/words_job.json").write_text(json.dumps(job))
raw = EP / "build/words_raw.json"
subprocess.run([str(ROOT / ".venv-voice/bin/python"), str(ROOT / "_shared/toolkit/word_times.py"), str(EP / "build/words_job.json"), str(raw)], check=True)
R = json.loads(raw.read_text())
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def say(n):
    """an integer in words (US), years 1900-2099 read in pairs, as a narrator says them"""
    if 1900 <= n <= 2099 and n % 100: return say(n // 100) + " " + (say(n % 100) if n % 100 >= 10 else "oh " + ONES[n % 100])
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " and " + say(n % 100))
    for k, w in ((10**9, "billion"), (10**6, "million"), (1000, "thousand")):
        if n >= k: return say(n // k) + " " + w + ("" if n % k == 0 else " " + say(n % k))
def words(s):
    s = s.lower().replace(",", "").replace("-", " ")
    s = re.sub(r"\$([\d.]+)", r"\1 dollars", s).replace("%", " percent")
    s = re.sub(r"(\d+)\.(\d+)", lambda m: say(int(m.group(1))) + " point " + " ".join(ONES[int(c)] for c in m.group(2)), s)
    s = re.sub(r"\d+", lambda m: say(int(m.group())), s)
    return s
norm = lambda s: re.sub(r"[^a-z]+", " ", words(s)).split()
out, report, worst = {}, [], []
for L in TL["lines"]:
    ws = R.get(L["id"], []); out[L["id"]] = {"words": ws}
    a, b = norm(L["text"]), norm("".join(w[0] if w[0][:1] in ".," else " " + w[0] for w in ws))   # whisper splits "3.3" into "3" ".3"
    r = difflib.SequenceMatcher(None, a, b, autojunk=False).ratio()
    if r < 0.97:
        report.append(f"{L['id']}  match {r:.2f}\n  script : {' '.join(a)}\n  whisper: {' '.join(b)}\n")
    worst.append((r, L["id"]))
(EP / "voice/words.json").write_text(json.dumps(out))
(EP / "voice/whisper_diff.txt").write_text(f"{len(report)} of {len(TL['lines'])} lines below 0.97 word match\n\n" + "\n".join(report))
print(f"words.json: {len(out)} lines; {len(report)} below 0.97 match; worst: {sorted(worst)[:5]}")
