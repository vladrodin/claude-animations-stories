"""FREE VOICE for the Kratos channel: Kokoro lines -> one narration wav + word times spelled as in the script.
usage: .venv-voice/bin/python "2D/Kratos/kit/voice.py" job.json outdir

job.json = {
  "voice": "am_onyx", "speed": 1.0, "lang": "en-us",        # Kokoro voice, its own speed setting (never atempo)
  "lead_in": 0.3, "gap": 0.16, "chapter_gap": 0.5,          # 2D base: 0.3 s lead-in, pauses 0.16 s, 0.5 s at chapter breaks
  "lines": [{"id": "b1", "text": "...", "start": 0.2 (optional, else placed after the previous line), "chapter": false,
             "pause_before": 0.0, "voice": "...", "speed": 1.0, "speaker": "NARRATOR"}]   # voice/speed override per line
}
Writes outdir/lines/<id>.wav, outdir/vo.wav (24 kHz mono), outdir/words.json = [{"w", "t0", "t1", "line"}] and
outdir/whisper_diff.txt. Word times come from faster-whisper; each word's TEXT comes from the script (difflib alignment),
so a mis-hearing ("Crotto's", "Aries") can never reach the picture. Unheard words get times interpolated from neighbours.
"""
import sys, json, re, difflib, pathlib
import numpy as np, soundfile as sf

REPO = next(p for p in pathlib.Path(__file__).resolve().parents if (p / "_shared" / "toolkit").is_dir())
MODELS = REPO / "_shared" / "voice-models"
SR = 24000

def trim(a, sr):
    env = np.convolve(np.abs(a), np.ones(240) / 240, mode="same"); on = np.where(env > 0.008)[0]
    if not len(on): return a
    return a[max(on[0] - int(0.06 * sr), 0):on[-1] + int(0.075 * sr)]

def cut_pauses(a, sr, cap):
    """shorten silences inside a line to `cap` seconds (2D base: pauses over 0.24 s -> 0.16 s)"""
    env = np.convolve(np.abs(a), np.ones(240) / 240, mode="same"); quiet = env < 0.006
    out, i, n = [], 0, len(a)
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]: j += 1
            run = j - i
            out.append(a[i:j] if run <= int(0.24 * sr) else np.concatenate([a[i:i + int(cap * sr / 2)], a[j - int(cap * sr / 2):j]]))
            i = j
        else:
            j = i
            while j < n and not quiet[j]: j += 1
            out.append(a[i:j]); i = j
    return np.concatenate(out) if out else a

def norm(w): return re.sub(r"[^a-z0-9']", "", w.lower().replace("’", "'"))

def align(script_words, heard):
    """script_words: [(word, line_id)], heard: [(word, t0, t1)] -> [{"w","t0","t1","line"}] with script spelling"""
    a = [norm(w) for w, _ in script_words]; b = [norm(w) for w, _, _ in heard]
    T = [None] * len(a)
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == "equal" or (tag == "replace" and i2 - i1 == j2 - j1):
            for k in range(i2 - i1): T[i1 + k] = heard[j1 + k][1:]
        elif tag == "replace":                       # n script words heard as m words: spread the span evenly
            t0, t1 = heard[j1][1], heard[j2 - 1][2]; n = i2 - i1
            for k in range(n): T[i1 + k] = (t0 + (t1 - t0) * k / n, t0 + (t1 - t0) * (k + 1) / n)
    for i in range(len(T)):                         # unheard words: interpolate between neighbours
        if T[i] is None:
            p = next((T[j][1] for j in range(i - 1, -1, -1) if T[j]), 0.0)
            q = next((T[j][0] for j in range(i + 1, len(T)) if T[j]), p + 0.3)
            T[i] = (p, max(p + 0.05, q))
    return [{"w": w, "t0": round(t[0], 3), "t1": round(t[1], 3), "line": lid} for (w, lid), t in zip(script_words, T)]

def main(job_path, outdir):
    from kokoro_onnx import Kokoro
    from faster_whisper import WhisperModel
    J = json.load(open(job_path)); out = pathlib.Path(outdir); (out / "lines").mkdir(parents=True, exist_ok=True)
    k = Kokoro(str(MODELS / "kokoro-v1.0.onnx"), str(MODELS / "voices-v1.0.bin"))
    voice, speed, lang = J.get("voice", "am_onyx"), J.get("speed", 1.0), J.get("lang", "en-us")
    gap, cgap, t = J.get("gap", 0.16), J.get("chapter_gap", 0.5), J.get("lead_in", 0.3)
    placed = []
    for L in J["lines"]:
        a, sr = k.create(L["text"], voice=L.get("voice", voice), speed=L.get("speed", speed), lang=lang)
        assert sr == SR, sr
        a = cut_pauses(trim(a, sr), sr, gap); sf.write(out / "lines" / f"{L['id']}.wav", a, sr)
        t += L.get("pause_before", 0)                     # a held beat before a line (e.g. before a character speaks)
        if L.get("start") is not None: t = float(L["start"])
        elif placed and L.get("chapter"): t += cgap - gap
        placed.append((L, t, a)); t += len(a) / sr + gap
    total = max(J.get("total", 0), t + 0.4)
    mix = np.zeros(int(total * SR) + 1, np.float32)
    for L, t0, a in placed:
        i = int(t0 * SR); mix[i:i + len(a)] += a[:len(mix) - i]
    sf.write(out / "vo.wav", mix, SR)
    # word times: whisper per line (offset by its start), text from the script
    M = WhisperModel("small.en", device="cpu", compute_type="int8")
    heard, script_words, diff = [], [], []
    for L, t0, a in placed:
        segs, _ = M.transcribe(a.astype(np.float32) if SR == 16000 else _resample(a), word_timestamps=True, language="en")
        hw = [(w.word.strip(), t0 + w.start, t0 + w.end) for s in segs for w in s.words]
        heard += hw; script_words += [(w, L["id"]) for w in L["text"].split()]
        said = " ".join(w for w, _, _ in hw)
        if [norm(w) for w in said.split()] != [norm(w) for w in L["text"].split()]:
            diff.append(f"{L['id']}\n  script : {L['text']}\n  whisper: {said}")
    words = align(script_words, heard)
    json.dump(words, open(out / "words.json", "w"), indent=1)
    (out / "whisper_diff.txt").write_text("\n".join(diff) + "\n" if diff else "whisper matches the script word for word\n")
    print(f"voice {voice} x{speed}: {len(placed)} lines, {total:.2f} s -> {out/'vo.wav'}; {len(diff)} lines differ from whisper (see whisper_diff.txt)")

def _resample(a):
    x = np.linspace(0, len(a) - 1, int(len(a) * 16000 / SR)); return np.interp(x, np.arange(len(a)), a).astype(np.float32)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
