# Style 2 `paper`: Paper Theatre (7 Dec 2026)

## What was built
- `frame.html` + `scene.js` (the scene, both camera keys, the 2D finish) + `kit.js` (the matte paper material and PCSS soft shadows copied from `Billion Counter/kit_b/popup3d.mjs` and adapted; paper textures, cut-out cards, folded-strip geometry, a depth-of-field pass).
- The room is a real three.js diorama, built from paper pieces with thickness: the floor is laid in paper planks on a slab with a cut edge, the back and left walls have printed wallpaper with a raised wainscot, rail and skirting, and the window is cut through the wall. Outside it are layered backlit paper hills, a sky with a crescent moon, and pleated paper curtains that let the moonlight through.
- The bed has a headboard with an inlay, a footboard, a mattress and a pillow propped on an incline. The blanket is one thick folded sheet with a body ridge and a pale sheet turned down at the chin.
- Also in the room: a nightstand with drawers, a paper lamp (off), the phone on a little easel, a rug, slippers, a framed picture, and a to-do note pinned on the wall (seen in A only).
- Light: the moon comes through the window and its soft shadows draw the window, mullion cross included, on the floor. A dim cool front fill gives every paper layer a contact shadow. The phone is the one warm light (a point light plus a 2D bloom), and its screen (6:00, ALARM, bell, buzz arcs) is the brightest thing in A.
- The sleeper is a die-cut paper standee in four stacked layers: hair spread on the pillow, face with ears and neck, fringe, then the features (wide eyes staring up, worried brows, a tight wavy mouth, under-eye bags). The blanket is pulled up to the chin and no hands show.
- The cue (B only) is a paper cloud hung on theatre threads, linked to the sleeper's temple by three thought dots. On it a pink paper brain cranks an adding machine. The machine feeds a paper tape that curls over at the top and is lettered in cut-out Anton letters, each slightly jittered with its own small shadow: COLD FLOOR −3 / LONG DAY −5 / THAT THING −8, a double rule, then STAY IN BED on an amber paper label. The amber is the same warm as the phone, so it is the frame's one accent.
- Cameras: A is high three-quarter from the right (fov 38) and looks down into the room. B is the end of one push and orbit: about 55° around to the left of the bed's axis, lower and close on the head and shoulders. The rack focus is on the tape, so the face is the second read and the headboard and wall go soft.
- Finish: a 2x supersampled render, a depth-of-field gather pass, paper grain over the whole frame, and a vignette.

## Technical notes
- Two fixes to the copied PCSS, made only in `paper/kit.js` (the kit is untouched):
  1. A slope-scaled receiver bias from the surface normal and light direction (`gPaperNL`). Without it, a grazing light (the moon at ~35°) self-shadows a flat floor completely.
  2. A per-material translucency (`paperMat({ trans })`). Walls are opaque, while curtains and the lampshade let light through.
- The leak colour is set to a deep night indigo (`#20235a`). A brighter one lets about 25% of the moon through every shadow and kills the window patch.
- `renderFrame(name)` returns `true` for unknown names, because `shoot.py`'s `wait_for_function` calls it bare once. `KEYS.M` is a moon-only debug key; it is not in FRAMES.

## Output
- `out/A.png`, `out/B.png`. shoot.py reports 0 errors.

## Faults still visible
- None after the fix pass below (all checked on fresh renders at phone size and in full-size crops).

## Taste notes for the owner (not faults)
- A keeps a lot of dark negative space on the left: the floor with the moon patch and the wainscot. It reads as night and quiet, but a tighter A key is easy if wanted.

## Main chat's look (7 Dec), to fix before the owner sees it
- FIX (biggest): Frame A is too dark for a phone screen. Most of the frame is near-black indigo, so the paper (grain, layer edges, card thickness), which is the whole point of the style, barely shows. Lift the exposure and fill so the paper reads clearly, while keeping night and keeping the phone the brightest thing. Fill the dead dark space on the left (closer framing, or something worth seeing there).
- FIX: the phone's "6:00" is wider than the screen, overlaps the buzz arcs, and reads soft. Fit the digits inside the screen, crisp and bright, with the arcs clear of them.
- DRAW: the round rug plus two pale slippers reads as a face (two eyes). Change the slippers (shape, colour, placement) or the rug, so it reads as slippers.
- Taste: the brain's crank arm in B is thin. Make the cranking read at phone size.

## Fix pass (7 Dec, helper), each checked on a fresh render (shoot.py: 0 errors)
- FIXED (brightness): lights lifted (moon 5.0 → 8.5, front fill 0.95 → 1.9, hemisphere 0.62 → 1.12 with lighter sky/ground colours), the paper colours of walls, wainscot, rail, planks, bed frame, headboard and nightstand lifted one step, vignette 0.55 → 0.36. At 600 px wide the wallpaper diamonds, wainscot layers, planks and card edges now read; it is still night, the moon patch on the floor still shows, and the phone is still the brightest thing.
- FIXED (dead space on the left): A re-keyed slightly closer (pos 4.55/4.7/4.75, target 0.3/1.62/-1.6, fov 35). The rug and slippers moved to the floor left of the bed, inside the moonlight patch (the cold floor is now lit and in the story), and a paper wall calendar (one day circled, the next two crossed out: the thing you swore you'd start) sits on the left wall.
- FIXED (phone 6:00): digits 330 → 236 px with a thickening stroke, so "6:00" sits inside the screen; buzz arcs moved out to ±0.165 so they clear the phone body; A's focus moved to between the phone and the face. Crop: crisp, dark digits on the bright screen, arcs clear.
- FIXED (DRAW, rug + slippers read as a face): the round rug is now a rectangular paper runner with a cut border and two stripes; the slippers are redrawn as a footprint sole, a dark lining opening at the heel, a puffy toe cap and a pale cuff, 1.75x scale, side by side with toes pointing away from the bed. Crop and phone size both read as a pair of slippers.
- FIXED (taste, crank): the crank lever and knob are thicker, the brain's arm and mitten hand are bigger, and two cut-paper motion swooshes with an arrowhead ride round the crank pivot over the hand (brain canvas widened 60 px for them). At phone size it reads as cranking.
- Side fix: the buzz arcs are shown in A only; in B the moved arcs sat cut at the left frame edge.
