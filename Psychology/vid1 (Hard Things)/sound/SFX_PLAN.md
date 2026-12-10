# Hard Things: sound-effects plan, Gate 1 round 1 (DRAFT, 8 Dec 2026, 14th chat)

Owner asked for specific, non-generic sounds; "what PixelLab can do and what we already have". Library first; nothing paid until
the owner OKs the exact list and price below. Source data: animatic/build/sfx.json (525 placed sounds, 60 files),
build/amb.json (45 of 47 ambience sections are the same "suspense-ambience"), mix_report.json `buried`, _shared/sound-pack/library.json.

## What is wrong now (measured)
- Chalk: 142 chalk strokes are voiced by pen-writing (81), pen-signing (53), marker-line (8). The pack has no chalk sound.
  The ~120 new labels will add ~250 more chalk sounds, so this matters most.
- The scale: weights landing = metal-tap-pin (28; most are buried under the voice), beam slams = metal-plate-drop (14) +
  impact-big (2), beam creaks = creak-ship-hull (7: 49 Hz, almost nothing on a phone). Reads as "office clicks", not a scale.
- The flat: kitchen drip = pop-bubble (cartoon), plate into rack = metal-tap-pin, laptop lid = lock-tap; bed = suspense-ambience.
- The head room: bed = the same suspense-ambience as everywhere; camera swooshes (short-wind-swoosh 34, whoosh-air 26,
  quick-swoosh-accent 15) on cuts and zooms: the skill says cut swishes read cheap in a story film.

## Free changes (library + mix, no cost)
1. Scale creaks: `scale-creak-rest` (PixelLab, made for Lore: "a bronze balance scale creaking and settling") replaces creak-ship-hull.
2. Scale chains on every beam move: `iron-chain-swing` / `chains` (trimmed, -10 dB), so the beam has metal in the 1-6 kHz band.
3. Beam slam to cost: `gavel-wood` (transient) + `shield-drop` (body, trimmed) as a feature moment (sound/moments.json), dip before it.
4. Small reward weight on its pan: `goblets-clink` (bronze clink, trimmed to its first 0.3 s) in place of metal-tap-pin.
5. Swooshes: keep only on real camera whips/crashes (~25 of 75); cuts carry on the new place's bed instead.
6. Head-room bed: `stone-hall` low hum (-6 dB under the present bed level) + `bed-cave-drips` very quiet, instead of suspense-ambience.
7. Flat bed: `road-traffic` low + `city-night` far, instead of suspense-ambience; the kitchen clock (wall-clock-tick) stays.
8. Lab scenes keep office-ambience (not part of this round).
9. Every label: its sound set comes from the chalk set below (LOOK.plan in animatic/labels.js, one line per style).

## PixelLab list (needs the owner's OK; 2 takes of each so the best can be picked)
PixelLab create_sound_effect: 1 generation for up to 1.6 s, 2 for up to 3.2 s, 4 for 6 s (or credits at $0.0027 a second).
| # | sound (prompt idea) | len | takes | generations |
|---|---|---|---|---|
| 1 | chalk writing one short word on a slate blackboard, dry scratchy strokes | 1.6 s | 2 | 2 |
| 2 | chalk writing a longer phrase on a blackboard, steady strokes | 3.2 s | 2 | 4 |
| 3 | one quick chalk line drawn across a blackboard (underline / strike / arrow) | 1.6 s | 2 | 2 |
| 4 | a chalk circle drawn round a word on a blackboard | 1.6 s | 2 | 2 |
| 5 | a quick chalk tick mark and a tap of chalk on the board | 1.6 s | 2 | 2 |
| 6 | a felt eraser swiped across a blackboard, chalk dust | 1.6 s | 2 | 2 |
| 7 | chalk squeaking on window glass, writing a few words | 1.6 s | 2 | 2 |
| 8 | a small brass weight set down on a brass scale pan, a light ring | 1.6 s | 2 | 2 |
| 9 | a heavy iron weight dropped onto a scale pan, chains jolting | 1.6 s | 2 | 2 |
| 10 | a large balance-scale beam swinging down and stopping hard, metal clunk | 1.6 s | 2 | 2 |
| 11 | a single drip from a kitchen tap into a steel sink | 1.6 s | 2 | 2 |
| 12 | a ceramic plate set into a wire dish rack | 1.6 s | 2 | 2 |
| 13 | a laptop lid opened, a soft click | 1.6 s | 2 | 2 |
| 14 | a quiet flat at night: fridge hum, faint far traffic (loop) | 6 s | 1 | 4 |
| 15 | inside a dark empty room of thought: very low soft hum, faint air (loop) | 6 s | 1 | 4 |
Total: 36 generations, or 56.8 s of sound = about $0.15 in credits (recounted 8 Dec, 15th chat: 12 x 2 + 4 + 2 x 4; live price
checked with search_help the same day: $0.0027 a second, 1 generation per 1.6 s, 2 per 3.2 s, 4 per 6 s).
Items 14-15 can be skipped (the free beds in 6-7 cover them): then 28 generations / 44.8 s / ~$0.12.

## Order once OK'd
Make the sounds -> catalog.py measures them -> pick takes by the numbers -> wire: label sounds (LOOK.plan), scene sfx() names,
moments.json for the beam slams -> render.py --mix -> check: buried list, clarity band, -14 LUFS -> sound-only cut for the owner.

## Round 2 (APPROVED 10 Dec, owner "ok for the 5", 10 generations ~$0.04; DONE 17th chat)
Owner, 10 Dec: "remove the swoosh and the sparkle, it's so annoying and we need new ones for these ones". All 47 swoosh/sweep/whoosh/sparkle cue lines cut (`// swoosh/sparkle cut 10 Dec (owner):`, 51 plays). Replacements by action:
- Camera whips, crash zooms, crane, split wipe (17: p02 x2, p03, p07, p10, p14, p16, p17, p18 x2, p21, p26, p27, p30, p42, p43, p45): silent, the room sound carries the move (recommended); or 1 new soft low thud for crash-ins only.
- Cleaning (7: p02 wipe, 2 sprays, island wipe x2; p04 scrubbed, wipe): NEW spray-bottle squirt + cloth wiping a counter.
- Gleams/glows (6: p02 gleam/spark, p04 far point + plate gleam, p20 light along beam, p29 pans glow): NEW soft warm glass tone (no sparkle).
- Weights (14: p04 fall, p06 rise/slide, p13 report swing, p26/p34/p37/p42 off peg, p29 drop, p46 x5 off peg): NEW weight lifted off a metal hook; falls/drops reuse owned iron-weight/brass-weight (free).
- Board wipes / ✓ crumbles (4: p20 x2, p41, p19): owned chalk-eraser (free).
- Ink rings (2: p11, p20): NEW soft low ink drop.
Price: 5 new sounds x 2 takes = 10 generations (~1.6 s each), about $0.04 (+2 gens / ~$0.01 for the crash-in thud).
Done 10 Dec (17th chat): picks in `sound/own/` (raw takes in `sound/pixellab/` 16-20): spray-squirt (spray a), cloth-wipe (wipe b), glass-tone (tone a), hook-lift (lift b), ink-drop (drop a). Wired as `// replacement 10 Dec (owner OK)` lines (27) + p46's five off-peg lifts. Weight FALLS left silent (p04 fall: the beam slam carries it; p29 drop: lands with stamp-thud, hook-lift added as its 0.42 s flight starts). Camera whips/crashes/crane/split wipe stay silent; crash-in thud NOT made (not approved).
