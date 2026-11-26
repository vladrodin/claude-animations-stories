# Hand-off: The War Before the Gods (Lore)

A new chat starts here: read this file and only the files it names (CLAUDE.md: one stage per chat, keep this under ~150 lines,
replace finished items with one line each).

## Where things stand
- Stage: 1 approved (26 Nov). Stages 2-3 done: `script.txt` v1.3 (2,487 words, ~15.7 min at 158 wpm, 46 shots, 8 chapters),
  all checks run; stage 4, the **script gate**, **approved 26 Nov** (owner: "Approve and commit") (notes page `review/script_notes.html`, published privately at
  https://claude.ai/artifact/6hKB1Hnp9uHhRD7FRHBVbD). Next: stage 5, voices.
  Stage 0 (look test) still open for this new channel.
- Channel: `2D/Lore/CHANNEL.md` (look, narrator, voices, cues, sound palette). Pipeline: `_shared/story-kit/PIPELINE.md`.

## Read first
1. `STATUS.md`, `../SCRIPT_STRUCTURE.md` (§7 mix, §9 chapters), `facts.json`, `REFERENCE_CHECK.md`, then `script.txt` (once it exists).
2. `2D/Lore/CHANNEL.md`.
3. The stage's rules in `_shared/story-kit/PIPELINE.md` and the files it points to.

## Decisions agreed in chat (write them here the same day; anything a helper needs also goes into `animatic/CONTINUITY.md`)
- 26 Nov (owner): new general story-and-lore channel "like KinoMakesSense", working folder `2D/Lore/`; public name later.
- 26 Nov (owner): unseen storyteller, third person, past tense, never "I", no viewer address; characters speak short lines at turns.
- 26 Nov (owner): 15-18 min. Part 1 = Chaos, Gaia and Ouranos, Kronos swallowing his children, Zeus's escape, the ten-year
  war; ends with the Titans locked below. Later parts: Prometheus, the heroes, Troy. (Typhon and Metis: not in Part 1.)
- The owner's reference link is The Life Guide (26M), not Kino; it strays from Hesiod in ~12 places (`REFERENCE_CHECK.md`).
- 26 Nov (owner, script stage): dry asides **about 8, one per chapter**, about the gods' pettiness, never near violence or
  grief (house check S5 then fails by this choice; to be OK'd by name at the gate).
- 26 Nov (owner): other poets named aloud only for **2-3 well-known versions** (Part 1: Dione in Homer, the Dicte cave in
  Apollodorus, the lots in Homer); other non-Hesiod details cut so the story stays Hesiod's.
- 26 Nov (owner): the thread is **"kings who turn on their children"**: Ouranos buries them out of hatred, Kronos swallows
  them out of fear of the prophecy. Never say Ouranos feared a child. `../SCRIPT_STRUCTURE.md` §7-§9 corrected.

## Open problems
- Six `SOURCES.md` sub-ranges matched word for word on Perseus (26 Nov); F43 corrected ("one upon another", "overshadowed").
- 26 Nov (owner, at the script gate): past tense (check_voice V1) and ~8 jokes (check_script S5) OK'd by name; script v1.3,
  new facts F52-F85 and the F43/F34 corrections approved with it. Source ambiguities: `review/fact_check_v1_3.md` §4.
- Stage 0 for the channel: public name, look test, `../REFERENCE.md` (style distinct from look-alikes) before the sketch.

## Next step
- Stage 5, voices: `voice_samples.py` page (free Kokoro), the owner picks each speaker's voice and pace (the VOICES line in
  `script.txt` is placeholders); then `voice_job.py` + `voice.py`.
- Reports: `review/fact_check_v1_3.md`, `review/structure_check_v1_3.md`; reviewer JSONs in `build/review/` (not in git).

## Owner rules (must keep)
- Free only unless the owner OKs an exact cost (paid images, paid voice, generated sounds). Never run `afplay`.
- Review notes in plain words: quote the line, no shot codes or jargon.
- Commit only at an owner gate, only this video's paths listed by name (never `git add -A`); media stays out of git.
- No shortcuts: a test is smaller in scope, never lower in craft; verify every item and watch the whole film before showing it.
