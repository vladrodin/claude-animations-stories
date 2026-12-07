# story/ : Story 3D frame + the dive into his head (style lab round 3, 7 Dec 2026, PRIVATE)

Files: `frame.html`, `story.js`, `out/story_A.png`, `out/dive_1.png`, `out/dive_2.png`.
Render (from `Animation/`): `bash _shared/toolkit/turn.sh .venv/bin/python 2D/Psychology/style_lab/shoot.py 2D/Psychology/style_lab/three_modes/story/frame.html`. Zero console/page errors on the last run.
The machinery is copied from `test1_discipline/scene.js`: wash material, ink edge pass, DOF + haze, grain, `drawFace`, `inkLine`, hero rig ideas. Two changes: each scene (stage) gets its own light (daylight ambient, glow pool, window patch), and `drawFace` gets `lift` (surprise brows) and an `'o'` mouth.

## What I drew
- **story_A (Story 3D, medium shot).** A new lunchtime kitchen set: teal sprig wallpaper, cream tile backsplash, wood counter, a window with midday sky, and a mustard wall clock at 12:30 (ticks only, no numbers). The hero sits at a wood table, upright. A pink donut is frozen halfway to his mouth (his fist grips its lower edge). His other hand is flat on the table. Brows are up, eyes wide and on the phone, mouth an 'o', with a mustard "!" beside his head.
  - **Props that tell the story without words:** a sage retro fridge with a big yellow sticky note "NO SNACKS!" (underlined twice in terracotta), an open pink donut box with one donut missing (it is in his hand), and a salad with the fork still standing in it, untouched, on a gingham mat. There is also a water glass.
  - **The cue:** the phone lies on the table and buzzes. Its screen is the accent, with an accent glow pool and ink buzz arcs. A camera-facing card on a tail rises from it: accent header with a bell, "QUICK CHECK-IN", then "What are you **CRAVING?**" / "What are you **RESISTING?**", and two buttons, ANSWER (mustard) and LATER (cream). It reads at 600 px.
- **dive_1 (push-in on the crown).** Tight on his head from a little above (about 19°, inside the 35° rule). The face is surprised and looking up at his own crown. A round opening has appeared in the crown, seen as an ellipse in perspective. Its lumpy pink brain rim has small fold curls and a plum-black outline. Inside are a deeper pink far wall (the hole has depth) and mustard light with a pale core. Soft light rays fan up from it. The curl is knocked sideways, with "boing" arcs on both sides. Ink zoom lines converge on the head but are clipped so they never cross the face. The background is hazed indigo and soft-focused (DOF).
- **dive_2 (passing through).** A real 3D tunnel of 8 lumpy torus rings that steps from pink near the camera to plum far away. Each ring has its own flat colour (no gradient). Rounded gyri meanders and U-curls are drawn on the rings, and the edge pass inks every ring rim. A mustard glow pool lights the far rings. At the centre is a bright mustard opening with a lumpy brain-rim edge. Through it you see Brain HQ: a lit floor band and a pale arched doorway. Ink and pale-pink speed lines stream outward, and the camera is rolled slightly. It is meant to cut or dissolve into dive_3's mustard-lit pink/plum hall.

## What works
- At phone size the story reads in one look: donut up, salad untouched, NO SNACKS, the phone buzzes, the survey asks. The card is the first read and the face is the second.
- The accent appears only on the phone screen, its glow and the card header.
- dive_2 stays in the locked look (flat ring tones, ink rims, a light glow only), and it ends in the mustard light that dive_3 picks up.

## What doesn't / open taste calls (owner)
- **dive_1 opening shape:** a pink rim around a mustard centre can echo the donut. I thinned the rim and made the light bigger, but at a glance it can still read as "a glowing ring on his head" rather than "his head opening". Another option is to have the camera fly into his eye or temple. I chose the crown because the curl is his identity mark.
- **dive_1 hair edge:** the DOF softens the top of the hair and the curl's outline a little, the same edge softening test 1 has in close shots. maxR is now 3.5.
- **story_A card tail:** the tail from the phone up to the card is long and thin. A shorter layout would need the phone higher in the frame or the card lower, and the card would then cover his shoulder.
- **dive_2 doorway:** the doorway is a pale cream arch on mustard. If the HQ helper's doorway looks different (shape or colour), match this glimpse to it.
- **Skin tone:** the head's three tones make the lower face tan-ish, the same as test 1 (the locked look). I left it.
- **Hair:** this hero's fringe sits higher than in test 1 (shader constant 0.60 → 0.68), so the surprise brows clear it. That gives him a slightly bigger forehead.

## Invented
NO SNACKS sticky note with a terracotta magnet, the open donut box with a missing donut, the abandoned salad fork, the 12:30 wall clock, the survey card layout (bell, ANSWER / LATER), the crown-opening gag with the curl knocked aside, and the gyri-meander tunnel.


## DRAW pass (7 Dec 2026, second helper): dive_1 lid + dive_2 gyri / HQ glimpse
- **dive_1 is redrawn as a flip-top head (in 3D, `buildOpenHead` / `openHead`).** For this frame only, the head sphere is swapped for one with the scalp cut away (cut plane at 0.62 r along faceUp, just above the lifted brows). The cut scalp is a lid (the hair cap, with its own copy of the springy curl) hinged on the near (screen-right) edge and flipped up 68°. Its hair is drawn by the same shader, with the face frame turned with the lid. A peach band (the scalp's thickness) runs round the lid rim and round the cut. Inside: a pink brain dome (the `brainTex` sulci are deeper-pink grooves with ink cores, plus the fissure), and a mustard emissive shell. The gap between brain and rim glows mustard. Soft mustard shafts rise from the gap, kept off the lid, the curl and the brain. The camera is higher (about 29°, inside the 35° rule) and pushes at the gap. Zoom lines converge on the gap and are cut away from the head, the lid and the light. The face is unchanged: surprised, eyes up. There is no pink ring anywhere: the old pink-rim ellipse and the halo are gone. The head's own curl is hidden while the lid is open.
- **dive_1 DOF fix.** `dofMat` has a new `uKeep` uniform: a pixel within `keep` px of an in-focus pixel stays sharp. That keeps the ink outline on the background side of the hair and curl crisp. Only dive_1 uses it (`keep: 6`). dive_1 also renders its normal/depth pass double-sided (`dbl`), so the inside of the head has depth and the edge pass does not ink the kitchen through the gap.
- **dive_2 tunnel.** Each ring is now a string of 6-8 rounded lumps: an |sin| bulge with a sharp crease between lumps, so the edge pass inks every crease. A matching texture darkens the creases (sulci). It reads as brain folds rather than flat wavy rings.
- **dive_2 opening.** The cream arch is gone. The lumpy-rimmed opening (ink edge) now shows Brain HQ: stacked pink / deeper-pink fold walls with ink outlines on plum, a mustard tiled floor with perspective grout and a lamp pool, and a tiny hanging cream "BRAIN HQ" card with the pink brain badge (Comic Neue Bold, square to camera). The glow halo is drawn under the glimpse, so HQ keeps its colours.
- **story_A** was re-rendered and is pixel-identical to the previous render (max diff 0). Every run had 0 page errors.

## Open taste calls (owner)
- The lid is hinged at the side, not the back. With a back hinge the camera only ever saw its peach underside, which read as a floating plate. The side hinge shows the hair cap in profile with its peach rim.
- In dive_1 the donut from story_A is still in his hand at the lower left. That is continuity, but it sits in the frame next to the opening.
- The HQ helper is redrawing hq_wide's walls as rounded gyri. If the final walls look different from the stacked wavy tubes in this glimpse, the glimpse may need a small match (its colours already match).

## Known faults
none

## Fix 7 Dec
- fixed 7 Dec: dive_2 glimpse walls are now meandering pink tubes (ink outline, seeded random walks) over dark plum #5A2440, replacing the wavy layers. story_A and dive_1 re-rendered byte-identical. Taste note: the tangle of small tubes reads a little busy at full size; fine at 600 px.

## labels + accent (7 Dec)
- **story_A card:** header bar is now plum ink with cream "QUICK CHECK-IN" (no accent); card is 740 wide (x 1130). "What are you" is plum ink 42px; CRAVING? and RESISTING? are accent #FF5B2B at 76px. Buttons are taller (82px), squarer corners, 54px labels. The accent is now only the two key words plus the buzzing phone and its glow.
- **NO SNACKS note:** the 3D plane is 0.56 (was 0.40) with a 512px texture (was 256), so it is crisp. Text is ink with terracotta underlines (no accent), moved down so the magnet does not cover the "NO". It is still a plane on the fridge door, facing the camera nearly square. The old small note is kept as a second plane that shows only in dive_1 (the fridge is visible there), so dive_1 re-renders byte-identical.
- **dive_2 BRAIN HQ card:** 250x76 (was 156x46), 36px ink lettering on cream, bigger brain badge.
- Render: 0 page errors.
