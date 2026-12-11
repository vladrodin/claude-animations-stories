# Self-Education: status

Psychology of Self-Education: Why You Forget What You Learn (And How to Make It Stick)

Order of work: the story pipeline (`_shared/story-kit/PIPELINE.md`), the 2D base (`_shared/rules-2d/`), this channel's choices
(`../CHANNEL.md`). One row per stage. Only the owner moves a row to "approved". Started 11 Dec 2026.

| # | Stage | State | Output | What it means |
|---|---|---|---|---|
| 1 | Story brief + facts | done 11 Dec (RESEARCH.md; OUTLINE.md v2 ~13 min **approved by owner 11 Dec**; facts.json F01-F21, SOURCES.md 29 sources) | `facts.json`, `SOURCES.md` | every narrated claim sourced (primary sources; quotes are the source's own words); no claim without a source |
| 2 | Script | done 11 Dec: v1, 61 paragraphs, 2,439 words (~13:00 at 187 wpm); plain narration in `script.txt`, tagged copy `build/script_check.txt` from `build/make_check_script.py` (vid1 method), `timeline.json` | `script.txt` | written from `_shared/toolkit/SCRIPT_TEMPLATE.md` and the channel's script structure; every shot has `@angle` / `@cut "phrase"` views and story tags |
| 3 | Script checks | done 11 Dec: voice, repeats, thread (27), timeline (6) all 0 failed; script 76 checks, 3 open: S5 joke pace ×2 (N/A by the owner's less-humour rule, for the owner to accept by name as on vid1), S11 angle length (needs the view-by-view shot plan, made after the words are approved, as on vid1); S7 13:58.9 of 14:00 at the checker's 180 wpm. Four blind reviewers + fact check of every changed line done, all flags applied (`build/review/`); F19 now names the maths point (sources RT07, BR19 already on it) | `build/review/` | `check_script.py`, `check_voice.py`, `check_repeats.py`, `check_thread.py`, `check_timeline.py` (with `timeline.json`), story-logic read, timeline read, fact check, structure check; 0 failed (a fail is fixed, or the owner accepts it by name) |
| 4 | **Script gate** | **approved by owner 11 Dec** (script v1 as is; S5 joke-pace rows accepted by name; S11 clears with the shot plan) | notes page (`notes_view.py`) | the owner reads, leaves notes inline, approves |
| 5 | Voices | **approved by owner 11 Dec** ("Approve, commit"): Fish "Adrian", S3 Pro (website take, ~13.1k plan credits, no money), +12% = `voice/vo.wav` 13:25, 182 wpm; every word read (Whisper: only spelling differences), longest pause 1.06 s, no clipping; word times `voice/words.json` (2,439 words = script) | voice samples page | free Kokoro voices; the owner picks each speaker's voice and pace |
| 6 | Free sketch animatic | | `animatic/out/<name>_sketch.mp4`, contact sheets | scratch voice + word times, every shot blocked in code on plain places, cues timed on words, sound pass with the sound-design skill |
| 7 | **Gate 1** | | review page | the owner approves the staging, timing and sound |
| 8 | Art list + cost | | `ART_LIST.md` | new characters, props, places; one test painted background first; paid images only after the owner OKs an exact cost |
| 9 | Art in batches | | contact sheet per batch | rig poses and props; painted backgrounds |
| 10 | Shots in colour, act by act | | per-act shot files | acting on the word, cues, the final look |
| 11 | Sound | | spotting list + mix | effects on what is seen, beds, designed moments, −14 LUFS |
| 12 | **Gate 2** | | review page | the owner approves the picture and sound |
| 13 | Paid voice (optional) | | `voice-paid/` | only with the owner's OK on the exact cost, then re-timed |
| 14 | Final render + upload pack | | mp4 + thumbnail + upload fields | 1080p, measured loudness, watched whole |
