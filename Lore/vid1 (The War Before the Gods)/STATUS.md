# The War Before the Gods: status

Part 1 of the Greek myth saga: Chaos to the Titans locked in Tartarus, told in order, 15-18 min

Order of work: the story pipeline (`_shared/story-kit/PIPELINE.md`), the 2D base (`_shared/rules-2d/`), this channel's choices
(`../CHANNEL.md`). One row per stage. Only the owner moves a row to "approved". Started 26 Nov 2026.

| # | Stage | State | Output | What it means |
|---|---|---|---|---|
| 0 | Channel setup (new channel) | research done 26 Nov; look test NOT started; owner 26 Nov: **sketch now in the plain code look, choose the look after Gate 1** (before the art list) | `../SCRIPT_STRUCTURE.md`, `../CHANNEL.md` | public name, look test (owner picks), look kept distinct from look-alike channels (`../REFERENCE.md`, to write); needed before stage 8 (owner moved it, 26 Nov) |
| 1 | Story brief + facts | **approved 26 Nov** (owner: "Yes, commit it") | `facts.json` (51 claims at approval; 85 ids after the script stage, new ones to OK at the gate), `SOURCES.md`, `REFERENCE_CHECK.md` | every narrated claim sourced (primary sources; quotes are the source's own words); no claim without a source |
| 2 | Script | **approved** v2.1 27 Nov (owner: "Script approved"); v1.3 approved 26 Nov, rewritten after the owner's Gate 1 notes | `script.txt` | written from `_shared/toolkit/SCRIPT_TEMPLATE.md` and the channel's script structure; every shot has `@angle` / `@cut "phrase"` views and story tags |
| 3 | Script checks | v2.1: check_script, check_voice, check_repeats, check_thread 0 failed except S5 and V1 (owner OK'd by name 26 Nov); blind reads thread x2, read-aloud, lore x3, meaning reader (new, R21) applied | `build/review/` | `check_script.py`, `check_voice.py`, `check_repeats.py`, `check_thread.py`, story-logic read, fact check, structure check; 0 failed (a fail is fixed, or the owner accepts it by name) |
| 4 | **Script gate** | **approved** v2.1 27 Nov (notes page version 3) | notes page (`notes_view.py`) | the owner reads, leaves notes inline, approves |
| 5 | Voices | owner 26 Nov: **scratch only for now**: one free narrator voice reads every line, characters too; voice picks moved to the end (before stage 13) | `voice/vo.wav` + word times | free Kokoro scratch; the owner picks each speaker's voice and pace at the end |
| 6 | Free sketch animatic | v1.3 sketch rendered 27 Nov (13:51) and seen by the owner: notes = new narration, more life, fuller pictures, PixelLab sounds; **rebuilding on script v2.1** (approved 27 Nov): re-voice, timeline, scenes; 1 Dec preview seen, sound variety pass + text spacing done, new sounds accepted by the owner 1 Dec ("Take all new"), held beats before 4 big hits; checks/seams/sheets clean; **next: merge into main, full render on the pod** | `animatic/out/<name>_sketch.mp4`, contact sheets | scratch voice + word times, every shot blocked in code on plain places, cues timed on words, sound pass with the sound-design skill |
| 7 | **Gate 1** | | review page | the owner approves the staging, timing and sound |
| 8 | Art list + cost | | `ART_LIST.md` | new characters, props, places; one test painted background first; paid images only after the owner OKs an exact cost |
| 9 | Art in batches | | contact sheet per batch | rig poses and props; painted backgrounds |
| 10 | Shots in colour, act by act | | per-act shot files | acting on the word, cues, the final look |
| 11 | Sound | | spotting list + mix | effects on what is seen, beds, designed moments, −14 LUFS |
| 12 | **Gate 2** | | review page | the owner approves the picture and sound |
| 13 | Paid voice (optional) | | `voice-paid/` | only with the owner's OK on the exact cost, then re-timed |
| 14 | Final render + upload pack | | mp4 + thumbnail + upload fields | 1080p, measured loudness, watched whole |
