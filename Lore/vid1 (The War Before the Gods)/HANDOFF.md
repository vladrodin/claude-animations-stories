# Hand-off: The War Before the Gods (Lore)

History (every older line, word for word): `HANDOFF_LOG.md` next to this file. Trimmed 9 Dec 2026 (owner rule: under ~150 lines).

## Now
- Stage: 6 sketch animatic done and fully rendered; before Gate 1. Script v2.1 approved (27 Nov, committed `479e7e1`; 2,677 words; S5 jokes and V1 past tense OK'd by name 26 Nov). Scratch voice af_heart@0.83 (180 lines, 15:35, `voice/vo.wav` + `voice/words.json`), timeline 287 views, 15:38. All 46 scenes drawn, reviewed, fixed.
- FULL RENDER DONE 2 Dec on the pod (RTX 4090): `animatic/out/the_war_before_the_gods_sketch.mp4` (939.3 s, 1920x1080, 30 fps, 716 MB) + `render_report.json` (0 page errors, 0 views not drawn, 0 missing sounds, -14.3 LUFS, -1.8 dBTP). Segment 150-160 s (c2_hundred) redrawn alone after a GPU crash; pod job records in `pod_jobs/`.
- Sound variety pass done (1 Dec) and every new sound accepted by the owner ("Take all new"): 43 PixelLab takes in `sound/own/lore-*.wav`, 189 swaps/cuts (`sound/variety/plan.py`, NOTES.md), rumble cap 12 s/min (`sound/variety/rumble_check.py`). Held beats (owner: "Yes, add the pause"): 0.35 s before the 4 big hits (`voice/pauses.json`, `voice/pauses.py`; final voice must get the same beats). Listening page https://claude.ai/artifact/Hyujr8gYXdDUqRtbWDZYwE; sound map v2 https://claude.ai/artifact/WJeQP4QHWJh69Z7xNHDjz9; script notes page https://claude.ai/artifact/6hKB1Hnp9uHhRD7FRHBVbD.
- Commit: sketch + sound pass commit `e3fae17` in the stories repo (`git -C 2D`); merged into main 1 Dec as `d917091`. Stories repo HEAD at trim time: `d4c8422`. Media (`voice/vo.wav`, `sound/own/`) stays out of git. Next chat: `git -C 2D diff --stat e3fae17 -- "Lore/vid1 (The War Before the Gods)"`.

## Lasting decisions
- Channel: general story-and-lore channel "like KinoMakesSense" (reference link is The Life Guide; strays from Hesiod in ~12 places, `REFERENCE_CHECK.md`); `2D/Lore/CHANNEL.md`; pipeline `_shared/story-kit/PIPELINE.md`. Unseen storyteller, third person, past tense, never "I", no viewer address; short character lines at turns. 15-18 min; Part 1 ends with the Titans locked below (Typhon, Metis not in Part 1).
- Thread: "kings who turn on their children" (Ouranos out of hatred, Kronos out of fear; never say Ouranos feared a child). About 8 dry asides, one per chapter, never near violence or grief. Other poets named aloud only for 2-3 well-known versions (Dione in Homer, the Dicte cave in Apollodorus, the lots in Homer).
- Narration must be cause and effect, every sentence meaning something (rule R21, `meaning_reader`); more life (feelings, gestures, reaction sounds); fuller frames; sound from PixelLab, shared library `_shared/sound-pack/` (search first). Sketch in the plain code look; look chosen after Gate 1 before the art list. Scratch voice at the Kratos storytelling pace; one free narrator reads all lines, voices at the end.
- Owner rules: free only unless the owner OKs an exact cost; never run `afplay`; review notes in plain words (quote the line); commit only at an owner gate, only this video's paths by name (never `git add -A`); no shortcuts, watch the whole film before showing it.
- Old worktree `.claude/worktrees/determined-curie-06afaf` must not commit project files. GitHub login: SSH key `~/.ssh/id_ed25519` (passphrase in the macOS keychain).

## Open problems
- Stage 0 for the channel still open: public name, look test, `../REFERENCE.md`.
- Ground splits punch (1.2 dB) fails its feature bar of 5: "crashed" starts on the crack's frame; only a ~0.6 s beat would clear it. Owner kept the 0.35 s beat (not asked for longer).
- PixelLab balance fell 158 with 30 unexplained after the 48-sound batch: tell the owner.
- To raise at Gate 1: c6_thunder shot plan slips ("hundred-armed brothers" meant the Cyclopes; "forge" where Hesiod says Earth had hidden the bolt); c5_grows lets the five out in reverse order (Poseidon first, Hestia last; Hesiod gives no order; plan said Hestia first); tag wording "HESIOD, THEOGONY / THE ADVICE: NEVER TOLD"; stone-giver kept faceless; golden race drawn with nobody old (Works and Days 113-114); bubble wordings ("Listen closely, Kronos...", "I swear by the Styx!", "With them, you will win.", "A son of yours may take your throne."); lore licences (Hestia pours nectar in c7_free; Hyperion v Poseidon duel unnamed in c6_ten; Styx basin); `animatic/FOLLOWUPS.md` lists small fixes (read it first). Kit idea: the sheet tool's time label covers cards.
- Source ambiguities: `review/fact_check_v1_3.md` §4. Reports: `review/structure_check_v1_3.md`; reviewer JSONs in `build/review/` (not in git).

## Next step
1. Watch the whole film at full size (`look.py` sheets per act + listen-by-measure around the big hits), fix anything.
2. Gate 1 with `review_page.py` (publish, wait for the owner's notes).
3. Then restore story.json render/output (keep `look_lore.js`), checks, commit by named paths, ask about merge.
