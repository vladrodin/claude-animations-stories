# The War Before the Gods: status

Part 1 of the Greek myth saga: Chaos to the Titans locked in Tartarus, told in order, 15-18 min

Order of work: the story pipeline (`_shared/story-kit/PIPELINE.md`), the 2D base (`_shared/rules-2d/`), this channel's choices
(`../CHANNEL.md`). One row per stage. Only the owner moves a row to "approved". Started 26 Nov 2026.

| # | Stage | State | Output | What it means |
|---|---|---|---|---|
| 0 | Channel setup (new channel) | research done 26 Nov; look test NOT started | `../SCRIPT_STRUCTURE.md`, `../CHANNEL.md` | public name, look test (owner picks), look kept distinct from look-alike channels (`../REFERENCE.md`, to write); needed before stage 6 |
| 1 | Story brief + facts | **approved 26 Nov** (owner: "Yes, commit it") | `facts.json` (51 claims), `SOURCES.md`, `REFERENCE_CHECK.md` | every narrated claim sourced (primary sources; quotes are the source's own words); no claim without a source |
| 2 | Script | | `script.txt` | written from `_shared/toolkit/SCRIPT_TEMPLATE.md` and the channel's script structure; every shot has `@angle` / `@cut "phrase"` views and story tags |
| 3 | Script checks | | `build/review/` | `check_script.py`, `check_voice.py`, `check_repeats.py`, `check_thread.py`, story-logic read, fact check, structure check; 0 failed (a fail is fixed, or the owner accepts it by name) |
| 4 | **Script gate** | | notes page (`notes_view.py`) | the owner reads, leaves notes inline, approves |
| 5 | Voices | | voice samples page | free Kokoro voices; the owner picks each speaker's voice and pace |
| 6 | Free sketch animatic | | `animatic/out/<name>_sketch.mp4`, contact sheets | scratch voice + word times, every shot blocked in code on plain places, cues timed on words, sound pass with the sound-design skill |
| 7 | **Gate 1** | | review page | the owner approves the staging, timing and sound |
| 8 | Art list + cost | | `ART_LIST.md` | new characters, props, places; one test painted background first; paid images only after the owner OKs an exact cost |
| 9 | Art in batches | | contact sheet per batch | rig poses and props; painted backgrounds |
| 10 | Shots in colour, act by act | | per-act shot files | acting on the word, cues, the final look |
| 11 | Sound | | spotting list + mix | effects on what is seen, beds, designed moments, −14 LUFS |
| 12 | **Gate 2** | | review page | the owner approves the picture and sound |
| 13 | Paid voice (optional) | | `voice-paid/` | only with the owner's OK on the exact cost, then re-timed |
| 14 | Final render + upload pack | | mp4 + thumbnail + upload fields | 1080p, measured loudness, watched whole |
