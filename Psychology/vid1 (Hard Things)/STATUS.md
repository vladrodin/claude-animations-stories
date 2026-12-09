# Hard Things: status

Why the brain fights effort and how to retrain it to crave it (first own video)

Order of work: the story pipeline (`_shared/story-kit/PIPELINE.md`), the 2D base (`_shared/rules-2d/`), this channel's choices
(`../CHANNEL.md`). One row per stage. Only the owner moves a row to "approved". Started 7 Dec 2026.

| # | Stage | State | Output | What it means |
|---|---|---|---|---|
| 1 | Story brief + facts | done 7 Dec (RESEARCH.md, outline approved by owner 7 Dec) | `facts.json`, `SOURCES.md` | every narrated claim sourced (primary sources; quotes are the source's own words); no claim without a source |
| 2 | Script | **approved by the owner 7 Dec (v2.1)**: four v2 reviews + fresh fact check applied; 1,892 words (~12:35), no digits. **Shot plan done 7 Dec** (owner: "Separate plan", proposed pace): 222 views in `build/shots.py`, tagged copy `build/script_check.txt`, script.txt untouched (hash `0bd10f62`, guarded) | `script.txt` | written from `_shared/toolkit/SCRIPT_TEMPLATE.md` and the channel's script structure; every shot has `@angle` / `@cut "phrase"` views and story tags |
| 3 | Script checks | v2.1 run 7 Dec: voice / repeats / thread 0 failed; with the shot plan (7 Dec): story check 2 failed, both S5 jokes (N/A by the owner's rule "less humour"; the owner accepts by name), S6 / S10 / S11 pass, thread 0 failed (T6 fixed on the picture side); S9 warns on "eight o'clock" (a time, not a stat); timeline N/A (owner to accept); reviews in `build/review/v2_*.json` + `v2_1_fact_check.json` | `build/review/` | `check_script.py`, `check_voice.py`, `check_repeats.py`, `check_thread.py`, `check_timeline.py` (with `timeline.json`), story-logic read, timeline read, fact check, structure check; 0 failed (a fail is fixed, or the owner accepts it by name) |
| 4 | **Script gate** | | notes page (`notes_view.py`) | the owner reads, leaves notes inline, approves |
| 5 | Voices | **owner picked Fish "Adrian" on S3 Pro, 12% faster, 7 Dec**; whole-film take not made yet | voice samples page | free Kokoro voices; the owner picks each speaker's voice and pace |
| 6 | Free sketch animatic | in progress (7 Dec: CONTINUITY, Chalk Noir places/cast, pilot p14 drawn; not yet shown) | `animatic/out/<name>_sketch.mp4`, contact sheets | scratch voice + word times, every shot blocked in code on plain places, cues timed on words, sound pass with the sound-design skill |
| 7 | **Gate 1** | | review page | the owner approves the staging, timing and sound |
| 8 | Art list + cost | | `ART_LIST.md` | new characters, props, places; one test painted background first; paid images only after the owner OKs an exact cost |
| 9 | Art in batches | | contact sheet per batch | rig poses and props; painted backgrounds |
| 10 | Shots in colour, act by act | | per-act shot files | acting on the word, cues, the final look |
| 11 | Sound | | spotting list + mix | effects on what is seen, beds, designed moments, −14 LUFS |
| 12 | **Gate 2** | | review page | the owner approves the picture and sound |
| 13 | Paid voice (optional) | | `voice-paid/` | only with the owner's OK on the exact cost, then re-timed |
| 14 | Final render + upload pack | | mp4 + thumbnail + upload fields | 1080p, measured loudness, watched whole |
