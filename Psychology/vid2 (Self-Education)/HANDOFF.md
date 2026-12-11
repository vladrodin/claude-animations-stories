# Hand-off: Self-Education (Psychology)

A new chat starts here: read this file and only the files it names (CLAUDE.md: one stage per chat, keep this under ~150 lines,
replace finished items with one line each).

## Where things stand
- Written at: stories `0267f03`. Fill it in with `git -C 2D rev-parse --short HEAD` each time this file is updated. The next chat runs `git -C 2D diff --stat 0267f03 -- "Psychology/vid2 (Self-Education)"` and reads only what changed (`_shared/GIT.md`).
- Stage: 5 (voices) next. Script v1 APPROVED by owner 11 Dec ("I approve the script, accept the joke-pace rows, commit it"); committed. `STATUS.md` has the rows.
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

## Owner rules (must keep)
- Free only unless the owner OKs an exact cost (paid images, paid voice, generated sounds). Never run `afplay`.
- Review notes in plain words: quote the line, no shot codes or jargon.
- Commit only at an owner gate, only this video's paths listed by name (never `git add -A`); media stays out of git.
- No shortcuts: a test is smaller in scope, never lower in craft; verify every item and watch the whole film before showing it.
