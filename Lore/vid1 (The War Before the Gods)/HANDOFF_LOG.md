History moved from HANDOFF.md on 9 Dec 2026 (owner rule: hand-offs under ~150 lines). Newest state is in HANDOFF.md.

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
- 1 Dec (owner, after the preview): SOUND VARIETY PASS on the owner's rules (one sound one meaning, earned big sounds, rumble cap, small sounds free, cheap replaced; NO max-uses rule). Done: 43 new PixelLab takes (sound/own/lore-*.wav), 189 swaps/cuts (sound/variety/plan.py + NOTES.md), title + chapter sounds (animatic/look_lore.js in story.json "look"), 4 big-hit layers; rumble check sound/variety/rumble_check.py (cap 12 s/min). Text spacing: kit look_plain.js (PAD/capH/wrapLines) + every scene copy of tags/bubbles/cards; AETHER (c1_night) and ATLAS (c8_atlas) tags moved off faces/hands. Result: --mix 0 missing, -14.2 LUFS, -2.3 dBTP; rumble 422 s -> 98 s (37 placed, every 60 s window under 12 s); ~169 -> ~189 distinct sounds. Listening page (old preview vs new mix, 15 rows) https://claude.ai/artifact/Hyujr8gYXdDUqRtbWDZYwE (sound_test/variety); sound map v2 https://claude.ai/artifact/WJeQP4QHWJh69Z7xNHDjz9 (descriptions of new sounds from sound/variety/what.json, read by sound/map/build_map.py). 4 big hits still under the punch bar (sickle 5.9, ground splits 5.0, Zeus full power 5.7, anvil 5.2 dB; bar 8): narration runs right up to each hit, so OWNER QUESTION: a ~0.3 s gap before the word. Waiting for the owner to listen.
- 1 Dec (owner: "Yes, add the pause"): HELD BEATS before the 4 big hits, 0.35 s each inside the line: "He ... struck", "the earth ... crashed", "from his ... hand", "hit the ... earth". voice/pauses.json + voice/pauses.py (run after voice.py; keeps vo_nopause.wav / words_nopause.json); the FINAL voice must get the same beats. Film +1.4 s. story.json timing min_view 1.85 -> 1.8495 (ms rounding had turned c8_gates [fence], exactly 1.85 s, into a beat; views/beats checked identical to before). c7_zeus: the big throw now leaves in the beat and lands on "hand". Seconds typed in scenes replaced by word times: c6_call stream/fire beds, c8_lots walking small gods. c3_ambush: the blow moved 0.16 s earlier (lands as "struck" really starts; the voice starts ~0.1 s before its word time). ground_splits stack rebuilt (both PixelLab takes are swells, not cracks): library rock-crack 0.14 s is the contact, take b texture -12, god-fist -3 choked, take a tail -12. --check 0 errors; --mix 0 missing, -14.3 LUFS, -2.4 dBTP. Punch: sickle 5.9 -> 17.1, Zeus 5.7 -> 11.4, anvil 5.2 -> 9.5 (all pass); ground splits 1.2 (FAILS, feature bar 5): "crashed" starts on the same frame as the crack and "earth" ends just before the beat, so the voice cap holds it; only a longer beat there (~0.6 s) would clear it: OWNER QUESTION. Listening page v2 (new frames rendered for the 4 hits, other rows = preview picture at the old time + new sound) and sound map v3 republished. Picture not re-rendered beyond those frames.
- 1 Dec (owner: "Take all new"): every new sound on the listening page accepted. Ground splits keeps its 0.35 s beat (the longer ~0.6 s beat was not asked for). story.json back to the kit's full-quality render settings (temporary preview render/output keys deleted; look_lore.js kept). --check 0 errors (286 views), --seams 45 (no page errors), --sheet 9 acts (no page errors); c8_gates [fence] back as a view; c8_lots walk matches the preview frame for frame (+1.4 s). Committed by named paths (no media). MERGED into main 1 Dec (owner: "Yes, merge it") as d917091, made in a temporary worktree on main (the main folder is on another session's branch; not touched); README clash in _shared/sound-pack kept main's kids-yay note; this branch fast-forwarded to d917091; --check with main's kit clean. Full render handed to the pod session local_64b015d8 (media to copy: voice/vo.wav, sound/own/). Next: watch the full render whole, then Gate 1.
- 1 Dec (later): Animation/ split into four repos (_shared/GIT.md). This video now lives in the stories repo (`git -C 2D`): the sketch + sound pass commit is e3fae17 there; media (voice/vo.wav, sound/own/) already copied into the main folder. The old worktree .claude/worktrees/determined-curie-06afaf must not commit project files any more. GitHub login: SSH key ~/.ssh/id_ed25519 (passphrase in the macOS keychain).
- 2 Dec: FULL RENDER DONE on the pod (RTX 4090): animatic/out/the_war_before_the_gods_sketch.mp4 (939.3 s, 1920x1080, 30 fps, 716 MB) + render_report.json (0 page errors, 0 views not drawn, 0 missing sounds, -14.3 LUFS, -1.8 dBTP). Segment 150-160 s (c2_hundred) was redrawn alone after a GPU crash; pod job records in pod_jobs/. NEXT (new chat): watch the whole film at full size (look.py sheets per act + listen-by-measure around the big hits), fix anything, then Gate 1 with review_page.py. Then restore story.json render/output (keep look_lore.js), checks, commit, ask about merge, pod render.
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
- 27 Nov (owner: "Script approved, re-voice it and rebuild the animatic"): script v2.1 committed `479e7e1`. Scratch voice
  re-made (af_heart@0.83, 180 lines, 15:35; whisper diffs all names/spellings, phonemes of vanished / a fence of / Hesiod checked;
  v1.3 voice in `build/voice_v1_3/`). Timeline rebuilt (287 views, 15:38). 48 new PixelLab sounds made (owner OK'd ~131 gens;
  the balance fell 158, 30 unexplained: tell the owner) into `_shared/sound-pack/made/` + MADE list; every library sound is
  symlinked into `sound/own/` (out of git) so the mixer finds it. HELPER_BRIEF has a "Round 2" section; CONTINUITY times
  updated, bubbles v2.1. v1.3 scenes/places/cast backed up in `build/scenes_v1_3/`, old film in `build/sketch_v1_3/`.
  Pilot c4_first redrawn and reviewed (approach for all). Scenes go 3 helpers at a time (overheating last round), launch text
  from the session scratchpad `mk.py <id>` (template `launch.md`). Done and reviewed: c4_first, c1_first, c4_king, c1_night,
  open_void, c4_rhea, c1_sky, c2_cyclopes, c2_hundred, c1_titans, c1_kronos, c2_hidden, c2_deep, c2_metal, c3_ask, c3_kronos, c3_blood, c3_ambush, c3_foam, c3_homer, c3_curse, c5_plea, c5_crete, c4_more, c5_versions, c5_stone, c5_grows, c5_delphi, c6_thunder, c6_call, c6_styx, c6_oath, c6_ten, c7_free, c7_advice, c7_battle, c7_speech, c8_chains, c7_zeus, c7_rocks, c8_anvil, c8_gates, c8_gulf, c8_atlas, c8_lots, c8_end (46, ALL SCENES DONE 1 Dec; follow-up pass running 1 Dec with 3 fix helpers: A = places.js olympus_hall brazier + cast.js SICKLE glint + c5_stone/c8_end; B = c4_first/c4_king/c4_more/c5_grows/c2_hidden/c2_hundred; C = c3_ask/c3_kronos Hundred-Handers + c1_night tags; briefs in the session scratchpad F_*.md; 1 Dec 11:47: PREVIEW RENDERED animatic/out/war_before_the_gods_PREVIEW.mp4 (15:38, 15 fps, 1 blur subframe; 13 min to render; 0 page errors, all views drawn, 2918 sound events, 0 missing, -14.3 LUFS; blackdetect: only 255.6-257.1 s, the intended cut to black over "castrated" in c3_ambush). Shown to the owner; waiting for notes. Next after notes: fixes, sound pass, restore story.json render defaults, full-quality render (~1-1.5 h measured), full watch, review page, Gate 1. 1 Dec ~11:30: the session scratchpad was cleared overnight (turn.sh, FOLLOWUPS.md, story.json.bak lost); follow-ups restored to animatic/FOLLOWUPS.md (read it first); heavy jobs now use the shared _shared/toolkit/turn.sh in the MAIN checkout (/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/_shared/toolkit/turn.sh). RESUMED (owner "continue") after PAUSE 1 Dec 03:05 by the owner ("pause"): the preview render was stopped at frame ~6000/14069 (it ran ~30 fps, about 6-8 min left); on "continue" re-run the preview (story.json still has the preview settings; sound --mix passed 0 errors after moments.json anchors were re-pointed to the v2.1 scenes: ground_splits impact-big#0, zeus_full_power impact-big#4, rocks_quake rock-crack, chains_slam gear-metal-lock, hand_presses impact-whoosh-deep#1; 4 moments under punch: sickle_strike, ground_splits, zeus_full_power, anvil_lands). 1 Dec 02:40 owner ("this is insanity... I have not even seen the sketch"): switched to a QUICK PREVIEW render first, before check/seams/sound pass: story.json TEMPORARILY has render {fps 15, blur_subframes 1, crf 23} + output war_before_the_gods_PREVIEW.mp4 (original story.json backed up in the scratchpad story.json.bak; restore before the real render). fixC DONE (c3_ask/c3_kronos Hundred-Hander folded-arm bands, c1_night tags in the safe margin); fixB DONE (c4_first bench/icicles/OTH_ARM_REST, c4_king reframed, wall sickle whole, c2_hidden C1K row, c2_hundred colour); fixA DONE (bronze fire bowls in olympus_hall via places.js olyBrazier + options throne:0/nightDais:1; cast.js SICKLE_GLINT star; c2_metal/c5_stone switched); 1 Dec the disk filled (ENOSPC): owner OK'd deleting the scratch *_vid copies (~13 GB free after); helpers now delete their copy on hand-back; check free space before the full render; next: full --check, --seams, sheets, sound pass, ask owner about main's faster render, full render; Hundred-Hander tints + open hands in cast.js/HELPER_BRIEF; SICKLE teeth re-cut in cast.js). Resumed by owner 27 Nov; Paused 27 Nov ~21:44, resumed 30 Nov (owner: "continue"); Resumed 30 Nov (owner: "continue"); c7_rocks helper matching c8_chains's hill to its new hill (seam). Then c8_gulf, c8_atlas, c8_lots, c8_end. 30 Nov cast.js: beardLow for Hades/Poseidon/Cyclopes (dark beards read as masks: now below the mouth, tapering to a point, outlined; Hades's beard ash grey). 30 Nov owner rule (Mac overheating): every heavy headless-browser job (render.py --check/--scene/--stills/--seams/--mix/full render) takes turns through the session scratchpad `turn.sh` (a lock + wait for any running headless Chrome); the launch template says so. Main has a faster parallel full render (story kit render.py + _shared/toolkit/blocks.py, commits 474421d, 9dc4ff3) that this branch does not have: ask the owner before the full render whether to bring it in. othrys_hall frost: icicles now (the crystals read as asterisks).
  27 Nov (owner asked why so slow / can faults be caught first): HELPER_BRIEF check step 0 "the stranger's read" + the list of
  faults round 2 kept finding, so helpers catch them before review; the review stays (the misreads are what a fresh eye sees). Earlier pause (14:26): helpers for c2_hundred, c1_titans, c1_kronos stopped mid-work. c1_titans and c1_kronos
  are untouched v1.3 files (relaunch them as is). c2_hundred.js is a half-finished v2.1 draft (parses, never checked or reviewed):
  relaunch its helper to finish and check it, using c2_cyclopes's end state (Titans in the C1K row, c2c_stones/rock/lump).
  Then in order: c2_hidden, c2_deep, c2_metal, c3_*, c4_more, c5_*, c6_*, c7_*, c8_*.
  Session scratchpad `FOLLOWUPS.md` lists the small fixes to make after all scenes are in.
  Then the rest in order; then --check, seams, sheets, layout review, sound pass, full render, watch, Gate 1 page.
- Local links in this worktree (never commit): `.venv`, `.venv-voice`, `_shared/voice-models`, `_shared/toolkit/look.py`,
  `_shared/sound-pack/sfx`, `_shared/sound-pack/made` -> the main Animation folder (media and venvs live only there).
- Reports: `review/fact_check_v1_3.md`, `review/structure_check_v1_3.md`; reviewer JSONs in `build/review/` (not in git).
- To raise at Gate 1: two slips in c6_thunder's shot plan (not the narration): it says "the hundred-armed brothers" where it means the
  Cyclopes, and "forge" where Hesiod says Earth had hidden the bolt; the picture follows the narration and Hesiod (fix the plan lines with the owner's OK).
- To raise at Gate 1: c5_grows lets the five out in reverse order (Poseidon first, Hestia last: "last swallowed, first out", as the
  stone; Hesiod gives no order) where the shot plan said "Hestia, first out"; tag wording "HESIOD, THEOGONY / THE ADVICE: NEVER TOLD".
- To raise at Gate 1: the stone-giver is kept open in the picture (hands without a face) since Hesiod is unclear; the speech bubble
  wordings; the golden race drawn with nobody old (script said "an old man"; Works and Days 113-114: they never aged).

## Owner rules (must keep)
- Free only unless the owner OKs an exact cost (paid images, paid voice, generated sounds). Never run `afplay`.
- Review notes in plain words: quote the line, no shot codes or jargon.
- Commit only at an owner gate, only this video's paths listed by name (never `git add -A`); media stays out of git.
- No shortcuts: a test is smaller in scope, never lower in craft; verify every item and watch the whole film before showing it.
