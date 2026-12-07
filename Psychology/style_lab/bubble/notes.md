# Style 3: Bubble Heads (7 Dec 2026)

Files: `frame.html` (font + import map), `bubble.js` (everything else), `out/A.png`, `out/B.png`. Render errors: 0.

## What was built
- **Room: real 3D, cel-shaded.** three.js MeshToonMaterial with a 2-step gradient, no tone mapping, soft saturated night palette: periwinkle polka-dot walls, purple plank floor, orange wood bed, mint blanket, cream pillow and sheet, pink rug, yellow slippers, a pre-dawn window (sky gradient, crescent moon, rooftops with lit windows) with lavender curtains, a picture on the wall, a nightstand with an orange digital alarm clock showing **6:00**.
- **Ink outlines:** inverted hulls pushed out a fixed number of *screen pixels* (custom shader), so the line weight stays the same at every distance. Every prop is built from `rbox()`, a rounded box made from a sphere so its normals are smooth and the hull never splits at corners.
- **Light:** a blue moon key from the window side (casts shadows), a hemisphere fill, a warm point light at the clock, plus soft contact-shadow blobs under the bed, nightstand and slippers. The 3D is rendered at 2x and scaled down.
- **Character: 3D toon bubble head** (big sphere head, ears, hair cap + fringe tufts + cowlick, wide eye whites with small pupils, worried brows, tired eye bags, wobbly mouth, sweat drop), a tiny body hump and feet under the blanket, and mitten hands gripping the turned-down sheet.
- **2D cues on top:** in A, the clock glow plus yellow "ringing" buzz marks. In B, a cream thought bubble with ink outline, cel shade and a drop shadow, with a trail of little bubbles from the head. Inside it are a pink cel-shaded accountant brain (glasses, focused brows, pencil drawing the sum line) and the tally: `COLD FLOOR −3`, `LONG DAY −5`, `THAT THING −8`, a rule, then a yellow pill reading `STAY IN BED` (lettering: Arial Rounded Bold; red number chips, with the minus drawn, not taken from the font).
- **Camera:** A = pos (2.35, 3.35, 2.2), target (−0.3, 0.86, −1.6), fov 37, a high three-quarter view from the right. B = pos (−0.95, 2.85, −0.12), target (0.42, 1.14, −2.0), fov 38: about 2.4x closer and orbited about 70° to the left onto the head. Start and end keys of one push + orbit.
- **B depth of field:** a per-pixel focus pass (a focus-distance shader, hulls included). Each pixel blends sharp, 5 px and 13 px blur, focused on the head. The wall, picture, clock and the near blanket go soft.

## How it reads
- A: a cosy toy-like bedroom at night. The glowing clock is the brightest thing, and the sleeper's big head on the pillow stares up with wide eyes.
- B: the tally bubble is the first read. The face (wide eyes, small pupils, worried brows, wavy mouth, sweat drop) is the second. The background is blurred.

## Faults still visible
- FIXED (7 Dec, fix pass): the cel band across the lower head. See below.
- FIX: The lettering font loads from the macOS system path (`/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf`). It will not load on a Linux render pod. If this style is picked, add a licensed rounded font to `_shared/fonts`.
- FIX (kit, not this folder): `shoot.py`'s `wait_for_function("window.FRAMES && window.renderFrame")` calls `renderFrame()` once with no name, because Playwright calls a predicate that turns out to be a function. `bubble.js` returns early when `name` is unknown. Other styles may hit the same thing.
- FIXED (7 Dec, fix pass): the feet bumps. See below.

## Main chat's look (7 Dec), to fix before the owner sees it
- DRAW: Frame A, the head sits too high, in front of the headboard, so he reads as half sitting up. He should clearly lie on his back with his head sunk into the pillow (as Frame B reads).
- DRAW: the two foot bumps under the blanket read as buttons or eyes. Make them one soft feet lump at the foot end, or drop them.
- FIX: the soft shading band across the lower half of the head (both frames). Give the face its own clean light.
- Font: keep Arial Rounded for this test; it's noted for the owner. No download.

## Fix pass (7 Dec), each checked on a fresh render (0 errors) and a look at both frames + full-size crops
- FIXED (DRAW, A lies flat): head centre lowered 1.08 → 0.80 and moved back to z −2.12 (sunk halfway into the pillow), face turned more to the ceiling (forward vector z 0.45 → 0.28). The blanket and turned-down sheet now come up to the chin (blanket z −1.91, sheet fold z −1.84), and the mitten hands grip the sheet either side of the chin (x ±0.33). In A he now reads as lying on his back peeking over the covers; B still reads the same, and B's camera key follows the head down (pos y 2.85 → 2.57, target y 1.14 → 0.86) so the framing is unchanged. Same character and room in both frames.
- FIXED (DRAW, foot bumps): the two half-spheres are replaced by one low, wide soft lump at the foot end (scale 0.3 × 0.075 × 0.17). It no longer reads as buttons or eyes; in A it melts into the blanket.
- FIXED (FIX, face light): the head, ears and hands now use their own `skinHead` shader: no room lights, no cast shadows, one fixed key from the camera's upper left, so the skin is clean with a single crisp shade crescent on the far side (lower right) in both frames. The headboard shadow and the moon/fill cel steps that crossed the face are gone. Hands share it so the skin matches.
- Still open, owner decision only: the Arial Rounded font path (kept for this test, per the main chat) and the kit-level `shoot.py` predicate note above. No faults left in this folder's frames.
