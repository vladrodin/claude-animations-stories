# clay: Soft Toy (style 4), notes (7 Dec 2026)

## What was built
- `frame.html` + `clay.js`: one three.js scene, two camera keys (A: high three-quarter from the foot-right, fov 40; B: pushed in and orbited round to above the foot side, looking at the face and the tally toward the headboard, fov 42). The cue group (brain + adding machine + tape) is hidden in A and shown in B; the clock stays on in both.
- Everything is real 3D, built from rounded shapes: rounded boxes (own `rbox`, packed edge vertices, normals from the maths, UVs evened out), squashed spheres, capsules. The material is matte clay (MeshPhysical, roughness ~0.6-0.85, sheen for a soft vinyl rim, a tileable thumb-press bump). The eyes are glossy clearcoat spheres that reflect a small home-made environment (PMREM from a dim room scene with a cool window and a warm spot).
- Light: blue pre-dawn key through a real hole in the left wall (PCSS soft shadows adapted from kit_b/popup3d.mjs, plus an unseen ceiling so the light only comes in through the window), a cool sky hemisphere and fill, and a warm point light from the clock. Contact blobs under the bed, nightstand, clock, slippers, head and cue.
- Post: 2x supersampled render into a multisampled half-float target, then a depth-of-field gather pass (focus on the head in A with a light aperture; in B focus between the face and the tape, with the wall, window, curtains and clock behind going soft and the blanket roll in front blurred). Neutral tone mapping.
- 2D (one warm accent, #ff7a2f, the alarm's colour and the tally result): hand-drawn ring marks and a glow round the clock in A, key-clack marks at the brain's hand in B, a soft vignette. The tally is hand-lettered (Chalkboard SE bold, navy ink, result in the accent) on a 3D paper tape that rises out of the adding machine and curls over at the top. The oldest line is at the top and the newest (STAY IN BED) at the machine, as a real tape prints.
- Palette: night indigo walls, plum plank floor, teal blanket, cream sheets, warm wood, warm skin, pink brain, mint machine, one orange accent.

## How it reads
- A: a toy diorama bedroom before dawn. The window with stars and a moon, its light falling in a patch on the floor, the bed, the sleeper under a teal blanket with eyes open looking up, worried brows, a small frown and fists gripping the sheet edge. The 6:00 clock (legible) is the brightest thing, with its ring marks. Slippers on the rug: the cold floor.
- B: the tape is the focal point (crisp, readable), with the little brain hammering the machine's keys beside it. The face (eyes rolled up, worried brows, frown) is the second read. The 6:00 clock glows soft behind, so the room carries on across the cut.

## Faults still visible
- FIX: the lettering uses macOS system fonts (Chalkboard SE for the tally, Arial Rounded MT Bold for the clock). It renders here, but before locking the style, bundle a font file so the pages render the same on any machine. (Kept on purpose for this test, per the main chat.)
- FIX (minor, open): in A the sleeper's face is about 45 px tall. The expression reads at 1080p but is small on a phone. A tighter A framing or a slightly bigger head would help. Not on the main chat's list, so left as is.
- Note (not a fault of this page): shoot.py's `wait_for_function("window.FRAMES && window.renderFrame")` makes Playwright call `renderFrame()` once with no name. clay.js returns early for an unknown name; other styles may need the same guard.
- Note (taste, not a fault): B's upper right is plain dark wall (negative space beside the tally). It keeps the tally clean; the owner may prefer a tighter crop.

## Render
`bash _shared/toolkit/turn.sh .venv/bin/python 2D/Psychology/style_lab/shoot.py "2D/Psychology/style_lab/clay/frame.html"` writes `out/A.png` and `out/B.png` with 0 errors.

## Main chat's look (7 Dec), to fix before the owner sees it
- FIXED (looked after the fix, full-size crop): Frame B, the tally is the focal point. The machine and tape are now one subgroup scaled 2x (`CUE.s`), the tape is wider (0.25) and the lettering fills it (Chalkboard bold up to 300 px on a 7400 px/m texture; result 'STAY IN BED' kept inside the margins). The cue sits on the blanket by the chest (`CUE` at x -0.13, z -1.48), closer to the camera than the head, so the tape is the largest, brightest thing in B and the face is the second read. The curl and the adding machine are kept; the brain sits on the blanket beside the machine, its key-clack marks land on the keys.
- FIXED (looked): Frame B camera moved to `pos [0.78, 1.98, 0.02]`, `look [0.02, 1.24, -1.66]`, fov 42: from above the foot side, looking toward the headboard, so the face reads upright and frontal (eyes rolled up, worried brows, frown). Same room as A (nightstand, glowing 6:00 clock, headboard); it is a push-in and orbit from A's foot-right high corner round toward the foot.
- FIXED (looked): Frame A, the body under the blanket is one sculpted mound: a fine displaced sheet on the blanket top (same clay, same bump UVs) that is the smooth union (log-sum-exp) of chest, hips, two legs and two feet, each a smoothstep dome. No separate lumps.
- FIXED (looked): Frame A, the moonlight patch reads. The hidden light-blocking ceiling slab reached past the window wall to x -4 and blocked most of the moonlight; it now stops at the wall's outer face. The moon is lower and more toward the camera (`winLight.position (-5.87, 6.4, -5.46)`, intensity 12), and shadow softness is 0.03 (was 0.045), so a window-shaped patch with its four panes lands on the floor left of the bed foot, clear of the post.
- Fonts: kept the system fonts for this test (noted above for the owner).
