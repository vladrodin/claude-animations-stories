# Hand-off: Self-Education (Psychology)

A new chat starts here: read this file and only the files it names (CLAUDE.md: one stage per chat, keep this under ~150 lines,
replace finished items with one line each).

## Where things stand
- Written at: stories `1231082`. Fill it in with `git -C 2D rev-parse --short HEAD` each time this file is updated. The next chat runs `git -C 2D diff --stat 1231082 -- "Psychology/vid2 (Self-Education)"` and reads only what changed (`_shared/GIT.md`).
- Stage: 1 (story brief). `STATUS.md` has the rows.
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
-

## Next step
- Stage 1 done 11 Dec: `RESEARCH.md`, `OUTLINE.md` v2 (APPROVED "Approve as is": café cold open, ~2,450 words ≈ 13:05, five habits, "one ordinary week" section, visual-learner myth beat), `facts.json` (F01-F21), `SOURCES.md`.
- Next chat (stage 2): write `script.txt` from `OUTLINE.md` + `_shared/toolkit/SCRIPT_TEMPLATE.md`, every claim tagged `{fact: Fnn}`, nothing from RESEARCH §4 (must-not-say). vid1's approved script is the voice reference (`../vid1 (Hard Things)/script.txt`); vid1 kept the shot plan separate (`build/shots.py`, owner 7 Dec "Separate plan"). Then stage 3 checks + four blind reviewers, then the script gate notes page.
- Stale: `../CHANNEL.md` "Look" and "Sound" lines are Chalk Noir era (music bed); STYLE.md top block and memory override them. Update CHANNEL.md with the owner's OK.

## Owner rules (must keep)
- Free only unless the owner OKs an exact cost (paid images, paid voice, generated sounds). Never run `afplay`.
- Review notes in plain words: quote the line, no shot codes or jargon.
- Commit only at an owner gate, only this video's paths listed by name (never `git add -A`); media stays out of git.
- No shortcuts: a test is smaller in scope, never lower in craft; verify every item and watch the whole film before showing it.
