# mono_red v3: the hand in the world (style lab round 4, 7 Dec 2026). PRIVATE test, never published.

Owner on v2: "I don't like the result view. It's too presentational… Also adjust the font, again we do not want it to be presentational."
v3 = v2 (`../mono_red_v2/`, untouched) with **no presentation type at all** and **no chart**. The look, hero, light, meaning colours and cameras of kitchen / hq / punch are v2's.

Frames in `out/`: `kitchen`, `hq`, `result_two`, `result_walk`, `result_hq`, `punch`, `punch_caveat`.
Also in `out/`: `sheet.jpg` (all frames, 600 px each) and `cvd_check.jpg` (normal / greyscale / deuteranopia / protanopia).
Render: turn.sh + shoot.py, **0 console/page errors**; every hand piece passes the fit check.
- v2's `result` (bars) and `punch_red` are gone. punch_red was not asked for; it is one line to bring back.

## The type rules (settled)
- **Retired:** EB Garamond, Inter, tracked-caps eyebrows, the boxed plates, floating overlay blocks, the "?" badge and its leader line. The `@font-face` rules for them are removed, so nothing presentational can slip back in.
- **The hand: Kalam** (Light / Regular / Bold, local OFL, `@font-face` at the same depth as before).
  - Regular for the words, Bold only for the punch's "never in it.".
  - Mostly lowercase sentences, no exclamation marks.
  - The only shapes are chalk strokes: ✓ ✗ ? underline strike tally. No bubbles, no boxes.
- **Chalk, not a font on screen** (`scrawl()` / `chalkPanel()` → `chalkGrain()` → `placeInk()`):
  - Each piece is drawn on its own canvas. Specks and short dry-brush drag lines are then rubbed OUT of the strokes (destination-out). Nothing is blurred.
  - Each piece gets one small rotation (under 1°, seeded per piece). Each word also drifts a little (±1.7% of its size up/down, ±0.7°).
  - At full size it reads as chalk. At 600 px it reads as clean handwriting (crops checked).
  - Marks (✓ ✗ ? underline strike tallies) are multi-pass jittered chalk strokes in the same grain, never glyphs.
- **Square to the camera and sharp:**
  - Writing is drawn in the 2D overlay AFTER render3D (the ink pass + DOF), so it is never blurred.
  - It sits only over camera-facing surfaces: the kitchen chalkboard, a hanging blackboard and two easel slates in the head, the corridor and flat walls, and the punch wall.
  - Nothing is written on a floor or a slanted plane. The phone screen's "?" glyph is gone too (the screen lies flat on the counter); the amber "?" is now chalked on the board.
  - On the slates and the hung board, the piece is turned in the screen plane to match the slate's own edge on screen (`faceRot()`, 2-4°), so it sits on the slate. It is still a flat, unwarped, sharp overlay.
- **Fit check (label()'s idea, adapted):**
  - Every word and every mark, grown by 0.35 × its size, must stay inside its surface: the projected wall, board or slate polygon (`quadAt` / `faceQuad`).
  - The bare ink must stay inside title-safe and off every avoid box (the characters' bodies, `bodyBox()`).
  - Failures are console errors. They caught overlaps 3 times while I worked.
- **Meaning colours on the words** (v2's hexes):
  - green `#45B898` = right: a heavy chalk underline (8.5% of the size) under the key word, plus a ✓;
  - red `#C93B2C` = wrong: an underline ("craving?"), a strike ("winning the fight."), tallies, the big ✗;
  - amber `#E8BC5C` = open: the big chalked "?".
  - White chalk `#E2DED4` (luma 222). Muted chalk at 62% opacity for side lines.
- **Fixed from v2:**
  - Punch key green → `#1FB07C`: full saturation but darker (luma 155 vs 188), with a heavier underline. In `cvd_check.jpg` greyscale, "never in it." is now clearly darker than the white line.
  - The donuts get a real glaze: a separate drippy-edged sheet that follows the top of the dough, with white and grey sprinkles and a warm-grey dough (`donutBox()`). They now read as glazed donuts, not rubber rings (checked at 2× crop).

## Frame by frame
- **kitchen:**
  - The big window became a household chalkboard in a light frame. "what are you craving?" (craving red + red underline) and "what are you resisting?" are chalked on it, with a big amber chalk "?" beside both lines.
  - The amber phone glow ties to the "?" by colour.
  - A narrow night window and the 9:41 clock moved to the right; they now sit at or past the frame edge (see faults).
- **hq:** v2's staging and light, kept.
  - The old tug-of-war diagram is now chalked on a blackboard hung on two wires up in the dark, with the big red ✗ and "willpower vs desire" in dim red chalk.
  - "never in it" + a green ✓ is chalked on a small easel slate standing behind the empty end.
  - v2's floor-level "WILLPOWER" and "DESIRE" overlay words are gone.
- **punch / punch_caveat:**
  - A dark wall now stands beside him, with a low light wash so it reads as a surface.
  - On it: "they weren't ~~winning the fight.~~" (muted chalk, the strike in dim red), then "they were somehow / **never in it.**" (bold, dark full-saturation green, heavy green underline).
  - punch_caveat is the same frame in Caveat (weight 500, at 1.2× size, because Caveat runs narrower).

## The three result stagings (no charts, no numbers)
**result_two: "two people, same night"** (owner's first pick). One shot, split by a pillar.
- Left: an ordinary adult (grey crop, no curl) leans back with his feet braced, on four taut red ropes: one each to the couch, the donut box (on a side table) and the phone (red screen, on a stool), plus one from his waist. A dim red glow sits on the temptations.
- Right: the hero, hands in pockets. One green rope runs from his belt, dropped in loose loops on the floor, out to the same box of donuts.
- On the wall over the hero: "weaker desires ✓ / less inner conflict ✓ / less resistance ✓", key words green and underlined. Over the strainer, the same three rows as red tally gates.
- Pros:
  - the comparison IS the picture (high vs low self-control), read in one glance;
  - the slack-vs-taut rope carries the finding without the words;
  - it reuses the HQ rope metaphor, so the hq → result → punch chain feels like one idea.
- Cons:
  - the busiest of the three;
  - the tallies are a count-shaped mark. There are no numerals, but a viewer may read "more times";
  - at 600 px the strainer's face is ~70 px, so the strain is carried by the body only (as the house rule wants).

**result_walk: "one walk, three beats".**
- A night corridor with three bays, each with a downlight wash. A donut box on a console, a phone standing on a wall shelf (dim red), a couch.
- Over each, chalked on the wall: weaker desires / less inner conflict / less resistance, each with ✓.
- A thin dim-red thread runs from each temptation toward his path and lies limp on the floor short of it. The hero strides right past the phone, eyes ahead, hands in pockets.
- Pros:
  - the calmest and most cinematic;
  - the three findings become three moments of one life, which suits "overall";
  - easy to animate as a truck/pan (one beat per phrase of the narration).
- Cons:
  - no low-self-control comparison in the frame (only the hero);
  - the darkest frame, and the threads are nearly invisible at 600 px, so "faint pull" may read as "no pull";
  - the stride is modest.

**result_hq: "notes at the scene".**
- The Brain HQ void, the same rope and green-lit slack end as hq.
- The three comparisons are chalked on an easel slate standing behind the coil: "highest in self-control", then three rows, each with a red tally (the low group) and the green key phrase + ✓.
- Floor text isn't allowed, so the notes go on the slate. A camera-facing back wall would not exist in the void, and a pillar would block the rope.
- Pros:
  - the tightest continuity with hq and punch (same set, same camera);
  - clean and readable;
  - cheapest to animate (chalk writes on, row by row).
- Cons:
  - it is the closest of the three to "a board with a list", so it risks the presentational feel the owner rejected, even in chalk;
  - the slate leans with perspective, so the writing is turned ~3° to sit on it.

My pick: **result_two**. It is the only one where the picture itself says "weaker / less / less" before any word is read.

## Taste calls for the owner
1. Kalam or Caveat (punch vs punch_caveat):
   - Kalam is steadier and more legible at phone size: an adult print hand.
   - Caveat is more personal and loose but closer to cute, and needs a bigger size.
   - I'd keep Kalam.
2. result_two's red tallies: keep (the fight counted), or swap for a single red ✗ per row (less "data-like").
3. The board and slates in the head (hq, result_hq) are new props, added so the words have a camera-facing surface. Is a hung blackboard in the void too literal?
4. Kitchen: the chalkboard replaced the big night window. Bring the window back (and move the board onto the fridge or a cabinet door)?

## Known faults
- FIX: result_walk's limp red threads are nearly invisible at 600 px. Raise their radius to ~0.01 and lift the colour toward `#9A3A2E` if "faint pull" should still read.
- DONE (7 Dec): kitchen: the night window and the 9:41 clock were removed (they sat past the frame edge, told no story).
- DONE (7 Dec): hq / result_hq: all three standing/hung boards now copy the camera's rotation (face parallel to the image plane, rectangle on screen, lettering level; only the <=0.5 deg hand tilt remains). hq: board raised, easel slate set back right of the coil (x 3.05, z -0.75), clear of coil, rope and footprints, with a gap under the red drawing, both title-safe. result_hq text slightly smaller (30/40 px, indent 120) to fit the squared board.
- DRAW: result_walk: the walk pose is a modest stride. A longer step with the back heel lifted and a little body lean would read as "walking past" more clearly.
- FIX (inherited from v2, kept on purpose): in v2's `hq`, a `//` comment swallowed the code that moves the green glow and key light (`V.U.uGp…uLr`). v3 renders hq exactly as v2 did. Every void frame now starts from `resetU()`, so frame order no longer changes the light.
- none else: 0 errors, every fit check passes, and the colours stay apart in greyscale, deuteranopia and protanopia (by lightness + mark shape; `out/cvd_check.jpg`).
