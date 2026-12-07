# Brain HQ (Mechanism mode): hq_wide, hq_close, dive_3 (7 Dec 2026, style lab round 3)

Files: `frame.html`, `hq.js`, `out/hq_wide.png`, `out/hq_close.png`, `out/dive_3.png`.
Render (from `Animation/`): `bash _shared/toolkit/turn.sh .venv/bin/python 2D/Psychology/style_lab/shoot.py 2D/Psychology/style_lab/three_modes/hq/frame.html`. The last render had 0 console or page errors.

## What I drew
- **The set:** a warm hall inside the head.
  - The back wall is an apse that curves forward at the sides. It is built from 15 stacked, meandering pink tubes (the brain folds), in pink `#F2A1AE` and a deeper pink, over a deep plum ground. The top rows lean in like a cavern roof.
  - The floor is big two-tone mustard tiles with warm grout. A mustard light pool sits round the rig and fades to a plum-lavender at the walls.
  - Props: three filing cabinets (one drawer left open and stuffed with paper, ledgers stacked on top), two ledger bookshelves, and teal and terracotta pipes with rounded elbows. There is also a gauge with no numbers, a valve wheel, three mustard pendant lamps, and a hanging **BRAIN HQ** card with a little brain badge.
  - It uses the locked look copied from `test1_discipline/scene.js`: the wash in three flat tones, the ink edge pass, a 2x render, DOF plus indigo haze, and grain.
- **The machine:** a tug-of-war over a plum trench with cream lips (the line).
  - **WILLPOWER** side: four sage "bean" teammates with terracotta sweatbands hold the rope at hand height, standing at ease. One looks round with a "?", one yawns, two look bored. Nobody is pulling against them.
  - **DESIRE** side: the rope drops to the floor past the line and lies in slack loops, ending in a coil nobody picked up. The only DESIRE player is a small cookie gremlin asleep against the coil, with "z Z" above him.
  - Also on the DESIRE side: an empty team bench with a phone left face down on it, and an **OUT TO LUNCH** A-frame board.
  - The centre flag (`#FF5B2B`) hangs dead still right over the line. It is the only accent in all three frames.
  - The labels are camera-facing cards on poles, lettered in Comic Neue Bold. The DESIRE card hangs a little crooked (neglected).
- **The presenter:** the brain bookkeeper as a flat unlit 2D sprite.
  - It is scene.js's `drawBrain` (same body, pencil, folds, eyes, round hands and ink), plus thin ink stick legs and round pink feet.
  - It uses MeshBasicMaterial with alphaTest and depthTest, and is turned to the camera about the vertical so the feet stay planted. A contact shadow sits under him.
  - New faces: 'knowing' (one lid down, a smirk), 'shrug' (brows up, a small smile, eyes on the cookie) and 'happy' (an open smile). A pointing finger was added.
  - The sprites also go through the id and normal passes, cut by their alpha. So the ink pass outlines their silhouette, and lines of props behind them never show through. There is no cardboard look: no thickness and no shading.
- **hq_wide:** a low (~6° down) three-quarter-ish establishing shot.
  - Left: the four-strong WILLPOWER team. Centre: the trench and flag. Right: the slack rope, the lunch board and the sleeping cookie.
  - The brain stands front-right, pointing up-left at the slack end with a knowing look.
- **hq_close:**
  - Left third: the flag over the trench.
  - Centre: OUT TO LUNCH and the cookie asleep on the coil.
  - Right: the brain shrugging and looking at the cookie, face about 430 px wide.
  - The DESIRE card is at the top right. Focus sits between the brain and the cookie, so both are sharp and the hall falls into haze.
- **dive_3:**
  - The hall is seen through four wobbly rings of pink-plum folds placed right in front of the lens. They are blurred by the DOF, and a radial fade to dive_2's plum sits at the corners.
  - The brain waves hello (happy face) in the mustard-lit centre, with the rig, the flag, the lunch board and the BRAIN HQ card behind him.

## What works
- At 600 px the imbalance reads: a team on the left, an empty floor and slack rope on the right, with the orange flag as the hottest spot.
- The sprite technique is clean. The feet land on the floor and the shadow, and the outline matches the 3D line weight.
- The faces read in close-ups (crops checked).
- The hall does not look like the bedroom: pink and plum against mustard, with no teal walls and no wood planks.

## What doesn't / taste calls for the owner
- **The fold walls** read as fleshy wavy layers. They read as brain at a glance thanks to the colour and the sign, but not as a true gyri maze. Short vertical "turn" folds were tried and dropped, because they looked like splintered bark. A real meander (gyri) wall would need its own geometry pass.
- **The wide brain is small** (about 330 px tall) and sits at the right. Is that the right second read, or should he be bigger and in front?
- **The WILLPOWER team is idle, not straining.** I chose this so "never in the fight" reads on both sides. The alternative is straining pullers versus nobody, which is funnier but says "winning the fight".
- **Billboarding is about Y only**, not a full copy of the camera's rotation as in Billion Counter's `billboard`. This keeps feet planted and shadows honest at the ~6-11° pitch these shots use.
- **New colours:** the hall's plum is the brain's own fold colour `#B8566E`, plus a deeper pink `#E68C9E` and a deep plum `#7A3456` (the background / dive fade). They are not in STYLE.md's table; please confirm.
- **dive_3:** the rim of folds is sharp-ish rather than very soft. A stronger blur would also blur the hall more, because one DOF serves both.

## Invented props / gags
OUT TO LUNCH board, the sleeping cookie with "z Z", the empty DESIRE bench with an abandoned phone, the "?" teammate, the yawning teammate, the open stuffed filing drawer, the gauge with no numbers, the crooked DESIRE card.

## Redraw pass (7 Dec, director's verdict; this section overrides the shot and wall notes above)
- **Walls (DRAW, done):** the stacked wavy rows are gone. The wall is now a maze of round tube folds (gyri) over a dark plum ground (`sulcus` `#5A2440`, new colour). `mazePaths` makes a random depth-first maze on a 0.6 m grid. Each run of the maze becomes one smoothed tube (r 0.25 m) with round end caps. Tube and caps share one id group, so each fold gets one ink outline and the T-joins get a line. The tubes are pink, with every third one deeper pink, and the haze softens the back wall.
- **dive_3 rim:** the same gyri, laid on an annulus maze (44 x 5 cells, wrapping round) in front of the lens, over a dark sulcus ring. The opening is wider, so the brain is fully inside it. The cookie is hidden in this shot only (`noCookie`), because he stood right behind the waving brain. The coil still shows.
- **The rig, re-laid out (all shots):**
  - The whole rig is one group, turned 0.55 rad, so the WILLPOWER end comes toward the lens and the DESIRE end recedes.
  - **5 beans** at k 1.3, now holding the rope at hip height. The rope used to cross their eyes. The fifth bean ('look2') glances back.
  - The rope is thicker (r 0.08) and the slack side is shorter. The coil is bigger (3 rising loops) and sits behind-right of the sleeping cookie (k 2.3), so both read.
  - OUT TO LUNCH has moved behind the rope, by the DESIRE bench.
  - The BRAIN HQ sign is lower and further left (`SIGN_Y 2.0`, `SIGN_X -0.3`). The lamps are raised out of frame.
- **hq_wide:**
  - The camera is at 2.5 m, about 15 deg down, fov 46, and closer.
  - The rope runs diagonally from the left edge to the slack coil and reads first.
  - The brain is k 2.0 (about 500 px tall) at front right. He points left at the cookie with a finger aimed by the new `pointDir`, and his hand ends about 100 px short of the cookie.
  - Both team cards and the sign sit with margin (the WILLPOWER card is about 160 px from the left edge).
  - Bottom-left floor is down to about 25%.
- **hq_close:** the camera was found by a projection search. The sign is fully in frame and clear of the DESIRE card. The flag, OUT TO LUNCH, the cookie on the coil and the shrugging brain run left to right, and the brain's feet are near the bottom. The face crop reads at full size.
- The composition was found with a small projection script, not saved in the project.

## Known faults
- fixed 7 Dec (DESIRE card moved x 3.1 to 3.4, z Z now clear of the pole): hq_close: the cookie's "z Z" sits on the DESIRE pole (a small tangent). Nudge the cookie sprite's "z Z" left, or the card x +0.2.
- fixed 7 Dec (dive_3 final framing by the main chat: cam [-0.2, 1.05, 5.6], at [-0.5, 0.9, 0]; the first fix put his foot on the rim): dive_3: the WILLPOWER card's "W" is grazed by the rim's inner edge (it reads as WILLPOWER, but it is not clean).
- Taste call: the brain in hq_wide is about 1.7 m in world terms against 1 m beans (a presenter cheat; perspective hides most of it).
- Taste call: the wall is still the busiest texture in hq_wide's top third. More haze or a lighter sulcus would calm it, at some cost to the "brain" read.

## labels + accent (7 Dec)
- **Labels are now a 2D overlay** (`overlayCard` in hq.js): WILLPOWER, DESIRE, OUT TO LUNCH and BRAIN HQ are drawn after the DOF at their projected screen position, so they are always sharp. The 3D cards are hidden during the 3D pass. Comic Neue Bold, square, ink border 7% of card height (thicker), lettering fitted to ~86% of the card width, soft warm drop shadow.
- **Matched pair:** WILLPOWER and DESIRE use the same card, border and lettering size (fitted to WILLPOWER). In hq_wide and dive_3 DESIRE is drawn at WILLPOWER's screen size (perspective would have made it smaller); in hq_close WILLPOWER is off-frame, so DESIRE just uses its own size. The old crooked DESIRE roll gag and the coloured trim stripes were dropped for clarity.
- **Accent `#FF5B2B`, one idea per frame:** hq_wide = DESIRE (orange letters on cream, WILLPOWER ink on cream); hq_close = OUT TO LUNCH (orange letters, bigger board, 1.15 m vs 0.64 m), DESIRE ink; dive_3 = no accent. The centre flag is now mustard `#E9A83A` in all frames.
- Overlays sit on top of everything (no depth test); no label is occluded in these three framings. dive_3 camera untouched.
- Taste call: dive_3 team cards are smaller (1.45 m wide, `T` table in renderFrame) to stay inside the fold opening; they can grow if the rim is moved.
- **Director fixes (7 Dec):** each team card now stands on a sharp 2D post planted on the floor (`post()`, drawn under the overlay). hq_wide: BRAIN HQ is raised well above (sign y +1.2 m, strings visible) and the team cards are 2.0 m wide at WILLPOWER's screen size, so the three cards no longer crowd. dive_3: team cards 1.55 m, BRAIN HQ raised 0.4 m. OUT TO LUNCH in hq_wide/dive_3 is a larger ink "LUNCH!" board; hq_close keeps the orange two-line board (lettering checked inside its border).
