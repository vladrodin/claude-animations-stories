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
- 26 Nov (owner, after the gate): voices at the end; for now one free narrator voice reads every line, characters too.
- 26 Nov (owner, at the script gate): past tense (check_voice V1) and ~8 jokes (check_script S5) OK'd by name; script v1.3,
  new facts F52-F85 and the F43/F34 corrections approved with it. Source ambiguities: `review/fact_check_v1_3.md` §4.
- Stage 0 for the channel: public name, look test, `../REFERENCE.md` (style distinct from look-alikes). Owner 26 Nov (stage 6 start):
  **sketch now in the plain code look and choose the look later** (after Gate 1, before the art list).
- 26 Nov (owner, stage 6 start): the scratch voice reads at the **Kratos storytelling pace, af_heart@0.83** (speed 1.0 read the
  film in 12:05, ~206 wpm); `# VOICES` updated.

## Next step
- Stage 5 done 26 Nov: scratch voice `voice/vo.wav` (af_heart@0.83, 181 lines, 820 s) + `voice/words.json`; `whisper_diff.txt`
  checked: every difference is whisper mishearing names or merged endings (Kokoro's phonemes checked correct), no retakes.
- Stage 6 in progress: `animatic/build/timeline.json` (253 views, 106 short cuts became beats, film 13:42.8; `animatic/MERGES.md`);
  shared `animatic/cast.js` (god() figure + every character + props) and `animatic/places.js` (18 places) written and test-rendered;
  `animatic/CONTINUITY.md` filled (costumes, sizes, place owners, lore must-nots, bubbles, every scene's planned start/end).
  Pilot scene c2_cyclopes with one helper first, then one helper per scene (4 at a time), then checks, seams, sheets, sound pass
  (sound-design skill), full render, watch whole, Gate 1 page.
- 27 Nov (PAUSED by owner, overheating): all 46 scenes drawn; 3 fix rounds after seam + layout reviews done; `--check` 0 page
  errors / 0 undrawn / 0 missing sounds. `sound/moments.json` has 9 designed moments; last `--mix`: −14.3 LUFS, −2.3 dBTP, 2 of 9
  moments pass. The other 7 miss the punch bar because the narration runs right up to each hit word (struck, broke, lightning,
  crashed, sent, hit the earth, chained): **ask the owner at Gate 1** whether to add a ~0.3 s pause before those words in the
  scratch voice (free). Full render NOT done (stopped twice; the half file `animatic/out/the_war_before_the_gods_sketch.mp4` is
  broken, re-render it). Next: full render at normal priority with nothing else heavy running, watch it whole, moments page,
  `review_page.py`, publish, Gate 1. Gate 1 points so far: in the session scratchpad state.json and
  `animatic/out` reviews (lore licences: Hestia pours nectar in c7_free; Hyperion v Poseidon duel unnamed in c6_ten; Styx basin;
  stone-giver's faceless hands; golden race nobody old). Kit idea for the owner: the sheet tool's time label covers cards.
- 27 Nov (owner, after seeing the v1.3 sketch): narration must be cause and effect, not "then... and then"; more life (feelings,
  gestures, interactions, a reaction sound where possible, like the Anthropic acting test); fuller frames; show what is swallowed
  (0:15) and the war (0:23); sound effects from PixelLab, not the free pack. Shared sound library built (`_shared/sound-pack/`
  `library.json` + `made/`, search first). **Script v2.0** written (2,677 words, est. ~15 min voiced; v1.3 in `build/script_v1_3.txt`):
  all checks 0 failed except S5/V1 (OK'd 26 Nov); blind reads in `build/review/*_v2*.json` applied; notes page republished at the same
  link (v2.0). **Waiting for the script gate.** Then: re-voice (scratch), rebuild the animatic on v2.0, price the ~60 new sounds the
  plan marks `(new)` (PixelLab, quote first), Gate 1 again. New bubbles to OK at Gate 1: "Listen closely, Kronos...", "I swear by the
  Styx!", "With them, you will win.", "A son of yours may take your throne."
- 27 Nov (owner: "make sure it reads grammatically correct... every sentence needs to have a meaning and lead to something or
  deliver something"; "do not re-render the script for now"): **script v2.1** = a line-by-line pass on all 180 lines (≈140 rewritten;
  pre-pass copy `build/script_v2_0_premeaning.txt`). New rule R21 in `_shared/toolkit/SCRIPT_TEMPLATE.md` + new blind reviewer
  `_shared/toolkit/agents/meaning_reader.md` (`story_review.py --role meaning_reader`). Meaning read (15 flags) and lore check
  (2 fixes: the war did not "end in a single day"; grass grows once, on Cyprus) applied: `build/review/meaning_reader_v21.json`,
  `lore_checker_v21.json`. 8 new views added where longer lines held a picture over 5.5 s; the Styx house view now shows her icy
  stream (the line changed). All cues re-pointed; checks 0 failed except S5/V1. Notes page rebuilt and republished 27 Nov at the same link (version 3); v2.0 page kept in `build/script_notes_v2_0.html`. **Waiting for the script gate on v2.1.**
- Local links in this worktree (never commit): `.venv`, `.venv-voice`, `_shared/voice-models`, `_shared/toolkit/look.py`,
  `_shared/sound-pack/sfx`, `_shared/sound-pack/made` -> the main Animation folder (media and venvs live only there).
- Reports: `review/fact_check_v1_3.md`, `review/structure_check_v1_3.md`; reviewer JSONs in `build/review/` (not in git).
- To raise at Gate 1: the stone-giver is kept open in the picture (hands without a face) since Hesiod is unclear; the speech bubble
  wordings; the golden race drawn with nobody old (script said "an old man"; Works and Days 113-114: they never aged).

## Owner rules (must keep)
- Free only unless the owner OKs an exact cost (paid images, paid voice, generated sounds). Never run `afplay`.
- Review notes in plain words: quote the line, no shot codes or jargon.
- Commit only at an owner gate, only this video's paths listed by name (never `git add -A`); media stays out of git.
- No shortcuts: a test is smaller in scope, never lower in craft; verify every item and watch the whole film before showing it.
