# Hand-off: Self-Education (Psychology)

A new chat starts here: read this file and only the files it names (CLAUDE.md: one stage per chat, keep this under ~150 lines,
replace finished items with one line each).

## Where things stand
- Written at: stories `dda7e18` (11 Dec voice chat; stage 5 committed in the commit after it). Fill it in with `git -C 2D rev-parse --short HEAD` each time this file is updated. The next chat runs `git -C 2D diff --stat dda7e18 -- "Psychology/vid2 (Self-Education)"` plus `git -C 2D status --short` on the folder and reads only what changed (`_shared/GIT.md`).
- Stage: 5 (voices) APPROVED by owner 11 Dec ("Approve, commit"); next is stage 6 (free sketch animatic, new chat). The shot plan `build/shots.py` (clears S11) comes first, timed on `voice/words.json`. Script v1 APPROVED by owner 11 Dec ("I approve the script, accept the joke-pace rows, commit it"); committed. `STATUS.md` has the rows.
- Channel: `2D/Psychology/CHANNEL.md` (look, narrator, voices, cues, sound palette). Pipeline: `_shared/story-kit/PIPELINE.md`.

## Read first
1. `STATUS.md`, then `script.txt` (once it exists).
2. `2D/Psychology/CHANNEL.md`.
3. The stage's rules in `_shared/story-kit/PIPELINE.md` and the files it points to.

## Decisions agreed in chat (write them here the same day; anything a helper needs also goes into `animatic/CONTINUITY.md`)
- 11 Dec (owner): the next video, first in the **Warm Room** look. Title (owner's own words): "Psychology of Self-Education: Why You Forget What You Learn (And How to Make It Stick)".
- Look = `../STYLE.md` top block (Warm Room, drawn 2D, head room = the attic of his mind, hero stays in the attic, bold-caps words in the world, lived-in rooms with visible life, story scenes cut every 2-3 s). Frozen kit: `../styles/warm_room_v1/` (copy, never edit in place). STYLE §1-9 and CHANNEL.md's "Look" / "Sound" lines are Chalk Noir era and hold only where they don't clash.
- Sound: voice + hand-cued action sounds only, no beds, no music (sound-design skill §6c).
- Narration: explain mechanism and why, almost no stats, little humour, dark monotone; cold open names the concrete hard thing, starts on the hook, no greeting. Narrator Fish "Adrian", S3 Pro, +12%.
- 11 Dec (owner, voice chat): make the narration the vid1 way, the Fish website on the Plus plan (~13,150 plan credits of 232,538, no money), not the free API model `s3-pro-free` (tested free at $0 on one sentence, offered, not picked). The API wallet is empty (paid API models 402).

## Open problems
- check_script open rows: S5 joke pace ×2 ACCEPTED by owner 11 Dec (less-humour rule); S11 angle length (passes only once `build/shots.py` gives the view-by-view plan, after the words are approved, like vid1).
- S7 is tight: 13:58.9 of 14:00 at the checker's 180 wpm (real read ~13:00 at 187 wpm). Any added words need a matching trim.
- `facts.json` F19 gained "in maths, mixing problem types also helps, by a smaller amount" (fact check; RT07/BR19 already cited, RESEARCH §F3). Tell the owner at the gate.

## Next step
- Stage 1 done 11 Dec (RESEARCH, OUTLINE v2 approved, facts F01-F21, SOURCES).
- Stages 2-3 done 11 Dec: `script.txt` v1 (2,439 words); `build/make_check_script.py` writes `build/script_check.txt` (maps keyed by each paragraph's first words; the GUARD exits if a key stops matching after a text edit, so update the key); `timeline.json`; reviews and fact check in `build/review/` (`script_before_reviews.txt`, `changed_lines.diff`, four reviewer JSONs, `fact_check_changes.json`).
- Rerun checks: from the video folder `python3 -I build/make_check_script.py`, then from `Animation/` each of check_script/voice/repeats/thread/timeline with `"2D/Psychology/vid2 (Self-Education)" --script build/script_check.txt`.
- Notes page: from `Animation/` `python3 "2D/Psychology/vid2 (Self-Education)/build/make_notes_page.py"` → `review/script_notes.html` (local link only, never publish).
- Owner's notes come back as pasted text: apply, rerun the generator and checks, fact-check the changed lines, rebuild the page with `--version` bumped in make_notes_page.py. Committed 11 Dec (by name: script.txt, timeline.json, facts.json, STATUS.md, HANDOFF.md, build/make_check_script.py and build/make_notes_page.py force-added like vid1; build outputs, build/review and review/ stay out, rebuildable). Next: stage 5 voices; the shot plan (`build/shots.py`) clears S11.
- Stale: `../CHANNEL.md` "Look" and "Sound" lines are Chalk Noir era (music bed); STYLE.md top block and memory override them. Update CHANNEL.md with the owner's OK.

## Stage 5 (voices)
- `story.json` now has `"script": "build/script_check.txt"` like vid1 (voice_job.py read 0 lines without it); `voice/job.json` = 61 lines, 2,439 words, text identical to script.txt.
- Take (11 Dec): owner made it in the Fish website (Adrian, S3 Pro, 1x), ~13.1k plan credits, no money. Claude in Chrome never reached this chat. The site's download failed for the 15-min file; the owner pasted the share link `https://s.fish.audio/88nbgq` -> task `5c7423006513493bab1fc7623a84e60e`; `https://api.fish.audio/task/<id>/public` (no auth) gives the text + result URL `https://platform.r2.fish.audio/tasks/2026-12-11/<id>.mp3`, fetched with curl -> `voice/take_raw/take1.mp3` (15:01.5, 44.1 kHz mono; task JSON beside it). Its text = script.txt word for word. One take only (no pair link given).
- `voice_take.py --tempo 1.12` -> `voice/vo.wav` **13:25.3** (805.35 s, inside TARGET 720-840), 181.8 wpm, 44.1 kHz mono, silence 31% (vid1 30%), longest pause 1.06 s (cap 1.3, 13 over 0.8 s), peak -2.2 dBFS, no clipping, -23.5 LUFS (the mix sets the level). `voice/words.json`: 2,439 words = script, in order, all 61 lines, no gap over 1.3 s; 13 zero-length words right after pauses and first word at 0.0 (same as vid1, Whisper behaviour). `whisper_diff.txt`: 17 spans, 16 spelling (practise/practice, Four/4, labelled/labeled, hyphens, café); "used" heard "Use" at 12:37 by small.en, medium.en hears "used" (0.83): read right.
- APPROVED by owner 11 Dec; committed by name (story.json, STATUS.md, HANDOFF.md, voice/job.json; audio and take_raw stay out, rebuildable from the task URL). Commit `afd8055`, pushed with the owner's OK 11 Dec.

## Owner rules (must keep)
- Free only unless the owner OKs an exact cost (paid images, paid voice, generated sounds). Never run `afplay`.
- Review notes in plain words: quote the line, no shot codes or jargon.
- Commit only at an owner gate, only this video's paths listed by name (never `git add -A`); media stays out of git.
- No shortcuts: a test is smaller in scope, never lower in craft; verify every item and watch the whole film before showing it.
