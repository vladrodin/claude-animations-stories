# Follow-ups (stage 6 sketch animatic)

Restored 1 Dec from the session log after the scratchpad was cleared overnight (it held the only copy). Items marked DONE were fixed in the 1 Dec follow-up pass.

## Done 1 Dec (follow-up pass)
- DONE c4_first: own bench/sill dropped for othrys_hall `bench: 1` + icicles; throne cut uses OTH_ARM_REST.
- DONE c4_king hall 92%: bowing brothers no longer cut (camera 1.42/1.45).
- DONE Sickle on the wall whole or not at all (c4_first, c4_king, c5_grows; c4_more already fine).
- DONE c2_hidden: Titans on the C1K row, stones from c2_cyclopes.
- DONE c2_hundred `c2hh_handAt` double shade() colour.
- DONE c3_ask + c3_kronos Hundred-Handers: folded arms are two thick tinted bands with open hands (match c2_deep).
- DONE c1_night EREBUS / AETHER tags inside the safe margin.
- DONE cast.js SICKLE glint = small halo + four-point star (`SICKLE_GLINT`); c5_stone `c5s_sparkle` and c2_metal's own blob/star dropped.
- DONE places.js olympus_hall brazier = bronze fire bowl (`olyBrazier`, option `fire {low, lean}`); options `throne: 0`, `nightDais: 1` (c8_end uses them).
- DONE sound/moments.json anchors re-pointed to the v2.1 scenes: ground_splits impact-big#0, zeus_full_power impact-big#4, rocks_quake rock-crack, chains_slam gear-metal-lock, hand_presses impact-whoosh-deep#1. `--mix`: 0 missing sounds, LUFS -14.2, peak -2.4.

## Sound pass (sound-design skill)
- 4 big moments under punch in `--mix` (pass false): sickle_strike (255.2 s), ground_splits (720.0 s), zeus_full_power (738.5 s), anvil_lands (803.1 s).
- Library sounds that start late in their file (woman-sob-quiet ~1.0 s, drum-impact-subtle ~0.7 s): measure the lead-in silence of every used sound and offset cues so reactions land on the face's frame.
- c6_ten: no counter-tick sound exists (poke-tap per year, stamp-thud on year 10); make or pick a dry tick if it reads wrong.
- c8_gates: Poseidon's strained grunt is a vox-groan stand-in.

## Sound variety pass (1 Dec, owner notes on the preview) — see sound/variety/NOTES.md
- Owner notes: 0:27 cheap war hit; 0:36 no title sound; too much ground rumble; 0:53 Eros cheap; 1:22 the same "illuminating" shimmer again; text boxes need padding; too many reused sounds.
- DONE 43 new PixelLab takes (sound/own/lore-*.wav); 189 swaps/cuts in scenes (sound/variety/plan.py); new title + chapter sounds; moments.json layers for sickle, ground splits, Zeus full power, anvil; hand_presses anchor nth 1 -> 0 (c8_gulf's first impact-whoosh-deep was cut).
- DONE text spacing: kit look_plain.js (PAD, capH, wrapLines; tag 98 px tall, bubble 120, place card 150, counter 168) + every scene copy of the tag/bubble/card (30 scenes).
- story.json "look" now also loads animatic/look_lore.js (chapter sound). Keep it when deleting the temporary render/output keys.

## Full watch (judge in motion)
- X.filter blur turned later frames black in one helper's copy. Scenes using it: c1_first, c2_cyclopes, c1_titans, c2_hundred, c3_curse, c3_ambush, c3_kronos, c4_first, c4_rhea, c4_more, c5_stone, c5_delphi, c5_grows, c6_call, c7_advice, c8_end, open_void. Scan the render with ffmpeg blackdetect.
- beardLow (beard below the mouth) on HADES, POSEIDON, CYCLOPS (cast.js) and ATLAS/MENOETIUS (passed in c8_atlas): check they don't read as masks; Kronos keeps his full black beard (check in wides).
- Re-look at every sickle/tear scene after the 27 Nov SICKLE change (c2_metal, c4_king, open_void, c4_first, c8_end, c5_grows, c7_advice) for thumbs/glints/hands off the blade.
- Place changes: the incoming place's background may paint over the outgoing view (reads as a pan). Raise with the owner only if it looks wrong (kit change).
- SEAM c7_free -> c7_speech: c7_free's timeline place is deep_cells but it ends in olympus_hall; check the cut doesn't push.
- SEAM c7_rocks -> c8_chains: hill, helmet, woods match.
- c6_ten: field() opt-in hooks `sky(t)` / `lapse`; check other field scenes unchanged.
- c7_advice: Zeus's lean on "three brothers" is off camera (fine unless noticed).
- c7_free: the bowl pass lands on "ambrosia"; fan hands small in wides.
- c7_battle: [cry] mid-crane sparse; giants hide part of the gods' line; the Titans' roar hidden by cheek guards.
- c7_speech [zeus_line]: war smoke behind Zeus barely visible; Zeus on a stool in [table].
- c8_chains: giants' raised arms read as a bundle; Tartarus pit only a dark band; Zeus cut at the left edge at 785.7 s mid-pan.
- c7_rocks: [winds] stills alike; [shadow] ends as a dust cloud; the helmet small; the ROCKS counter shrinks out.
- c8_anvil: Hesiod's staff in his LEFT hand (check against earlier Hesiod scenes); tiny Hesiod cut at the top in [falling2]; the sheep leaves the frame under the DAYS counter.
- c8_gates: [climb] weak; [roots] Hyperion a head at the lip; Poseidon's shoulder contact; last 0.3 s too narrow for Kronos.
- c8_atlas: Menoetius small ~2.5 s; Death's fist knuckles blocky; the nod lands on "passed".
- c8_lots [urge] ~901 s: a faint line may cross the snow cap.
- c4_first "knees" 50% is a blurred whip frame (was so before).
- c1_night / c4_king: tags and edges now fixed; re-confirm in motion.

## Kit ideas (need the owner's OK: shared code)
- voice.py: held beats inside a line (now video-local voice/pauses.py); timeline.py: compare view length with a 1 ms tolerance (now min_view 1.8495 in story.json).
- core.js line() forces alpha 1 (limbs stay solid through a group fade); multiply by the current alpha.
- cast.js: a head-drop option for god(); beardLow default for ATLAS/MENOETIUS.

## Gate 1 questions for the owner
- Bubble wordings: "Show them your strength.", "We will fight the Titans for you.", "With them, you will win.", "A son of yours may take your throne.", "Hold the line!"
- c8_lots adds THEOGONY / THE ILIAD source tags the script didn't ask for (both accurate).
- Licences listed in HANDOFF.

## Before the real (full-quality) render
- DONE 1 Dec (keys deleted): story.json had TEMPORARY preview settings: `render {fps 15, blur_subframes 1, crf 23}` and `output war_before_the_gods_PREVIEW.mp4`. The original story.json had NO `render` or `output` key: delete both to go back to the kit defaults (30 fps, 4 blur subframes, CRF 17).
- Heavy jobs now use the shared lock: `bash /Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/_shared/toolkit/turn.sh <command>` (the session scratchpad copy was lost).

## Full-quality render: on the RunPod pod (message from the pod session, 1 Dec; it quotes the owner: "Yes, render on the pod")
- Notes, fixes, the sound pass, --check, --seams and sheets stay on the Mac.
- Before the full render: commit this branch (named paths, no media), then ASK THE OWNER whether to merge it into the main checkout (the pod syncs only from main; the merge also brings in main's faster renderer).
- Don't run the full render on the Mac. Hand it to the session "GPU/CPU rental for video rendering" (local_64b015d8-67cc-40a7-86e1-fe500f24a372). Render the whole film in one place. See _shared/story-kit/PIPELINE.md "Running on the pod".
