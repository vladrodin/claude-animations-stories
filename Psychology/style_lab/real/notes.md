# Style 5 `real`: Night Painting (7 Dec 2026)

## What was built
- `frame.html` + `scene.js` (room, lights, post, tally) + `paint.js` (the painted figure). Render: `bash _shared/toolkit/turn.sh .venv/bin/python 2D/Psychology/style_lab/shoot.py "2D/Psychology/style_lab/real/frame.html"` → `out/A.png`, `out/B.png`, 0 errors.
- **3D room (three.js r187, one scene, two camera keys):** PBR materials on procedural canvas textures (wood plank floor, plaster walls, walnut bed and nightstand, linen sheets, wool rug). The window is a real hole in the left wall (4 wall boxes + frame + mullions + sill); a painted night sky with distant rooftops sits behind it. Curtains, picture frame, books, glass, a double bed with two pillows and a duvet built as cloth (body shape under it, folds, a turned-down band, drapes over the sides and foot).
- **Light:** a cool moon directional light through the window with PCSS soft shadows (adapted from `kit_b/popup3d.mjs`), a blue spill and hemisphere fill (dark is not unlit), and a warm amber glow from the **alarm clock showing 6:00** (seven-segment digits, emissive, blooms; the brightest point in frame A).
- **Post, written by hand (no addons):** a volumetric moon shaft ray-marched per pixel through the window's light prism (soft edges, mullion cross, dust), depth of field from the depth buffer (128-tap gather), bloom (threshold + separable blur at 1/4 res), ACES, vignette and film grain.
- **The figure:** a painted 2D head, neck and t-shirt collar on one card lying in the pillow's dent, tilted to face between the two camera keys; light painted to match the room (cool moon rim on the window side, warm amber from the clock on the other, deep blue shadow), tired under-eyes, stubble, worried brows, eyes wide open, irises high (staring up), warm catchlights. The duvet covers him to the collar.
- **The cue (frame B):** clean typography in Avenir Next: a fine luminous line drawing of a brain ("RUNNING THE NUMBERS"), a dotted thread from his temple, the ledger `COLD FLOOR −3 / LONG DAY −5 / THAT THING −8`, a rule, then `STAY IN BED −16` in the amber accent. The background is blurred by depth of field. (`−16` is an added total; drop it if the owner wants only the four given lines.)
- **Camera:** A = high three-quarter from the foot-right corner (fov 40, deep focus); B = pushed in and orbited round to the head on the clock side, looking down at him from above the nightstand (fov 36, shallow focus on the eyes). One calm push and orbit between them.

## How it reads
A: a cinematic moonlit bedroom with real depth (window wall, bed and nightstand clearly at different distances). The moon shaft and the amber 6:00 split the frame cool and warm, and the open-eyed sleeper sits between them. B: an uneasy face in warm clock light, with the tally crisp on the soft right half of the frame.

## Faults still visible
- FIX: B: the face is large, so it competes with the tally for first read. Pull camera B back ~10% or move the tally block slightly larger/left, to make the tally clearly first.
- DRAW: hair: the top of the head reads a little like a brush (stroked strands). Repaint it as a few soft masses with fewer, finer strands.
- DRAW: B: the face is close to frontal to the lens, so "staring up at the ceiling" reads as "staring past the camera". Paint the irises a little higher, or turn the card normal a few degrees toward the headboard.
- FIX: A: the sleeper's face is ~45 px; the open eyes read at full size but weakly on a phone. Consider fov 36 or a slightly closer A key.
- FIX: A: the moonlight patch on the floor and rug is soft and lacks the crisp window-cross pattern (the shaft shows it, the floor barely does). Raise the moon intensity or tighten PCSS `minPenumbra` for the floor.
- DRAW: hands: a painted hand (`paintHand()` in paint.js) exists but is switched off (`hand.visible = false`). The first placement read as a glove floating over the duvet. Either redraw it as fingers gripping the duvet edge under the chin (adds dread) or leave the hands hidden.
- FIX: the window's outside silhouette (the tree blob) looks a bit like a cloud. Give it branch shapes.

## Main chat's look (7 Dec), to fix before the owner sees it
- DRAW (biggest): Frame B, the head reads as a flat card standing UP out of the pillow (neck vertical, face square to the camera), not a man lying on his back with his head sunk in the pillow. Redraw so he is clearly lying down: the face seen from above the headboard side, foreshortened, tipped back into the pillow, eyes open looking up at the ceiling. The duvet edge sits at his collar and the pillow wraps the sides of his head. This also fixes "staring past the camera".
- FIX: B, the tally must be the first read and the face the second (pull B back ~10% and/or make the tally bigger).
- DRAW: hair top looks like a brush. DRAW: one hand gripping the duvet edge, painted to match the light (only if it reads as part of him, not pasted on).
- FIX: tree outside the window reads as a cloud. FIX: the moonlight patch on the floor should show the window's cross.
- Keep the `−16` total (it adds up); the owner decides.

## Fix pass (7 Dec, helper), each item looked at after the fix
- FIXED (DRAW, biggest): he now lies on his back. The head card lies almost flat in the pillow (normal ~(0.03, 0.99, 0.08): face up at the ceiling, chin tucked a touch by the pillow), at y 0.705 in a deeper head-shaped hollow with a soft rim that rises round the sides of the head (`buildBed` pillow). Camera B moved higher and further round (pos [1.27, 1.55, -1.55], look [0.93, 0.58, -2.26]), so it looks down on him: the head lies tilted across the pillow, crown toward the headboard. The duvet now rides up over the collar (higher chest under the duvet, top edge moved 1.5 cm toward the head, `duvetGeo`). A soft pressed-in shadow is painted round the head.
- FIXED (FIX): B, the tally is the first read and the face the second (the face is smaller in frame and lower left; the tally is unchanged and crisp at full size).
- FIXED (DRAW): hair repainted as soft dark masses with a loosely tufted outline, warm/cool light masses on the crown and ~46 fine strands in clumps (was 260 stroked strands, the brush look).
- FIXED (DRAW): a new painted grip (`paintGrip()` in paint.js): four fingers of his right hand curled over the duvet edge under his chin, knuckles coming from under the edge, light split warm/cool to match the room. Reads as part of him in A (holding the duvet up to his face) and B (soft in the depth of field, just under the chin). The old `paintHand()` is no longer used.
- FIXED (FIX): the tree outside the window is now a bare branching silhouette (own seed in `skyTex`, so other textures keep their noise).
- FIXED (FIX): moon shadows tightened (`enablePCSS(moon, { softness: 0.015, maxPenumbra: 0.08 })`): the window's lit patch with the mullion cross now lands crisply on the duvet's near edge, and the floor patch has a clean edge and the bed's shadow. The volumetric shaft is unchanged.
- FIXED (FIX): A's sleeper face was ~45 px and hidden by the duvet hump; key A moved a little closer and higher (pos [2.45, 2.5, 1.2], look [-0.3, 0.42, -1.45]); the open eyes over the clutched duvet read at full size. Window, shaft, bed and nightstand all still in frame.
- Also: the stubble's blue-grey cast had a hard horizontal edge across the cheeks; now soft-edged and the stubble dots fade in.
- Render: 0 errors.

## Still open (minor, for the owner's eye)
- B: the 6:00 clock sits bright and large (blurred) in the lower right; it tells the story but is the second-brightest thing after the tally. Dim the screen in B or nudge the look target if it competes.
- B: the foreground duvet hump fills the lower left third; fine as a dark frame, but a slightly higher B key would show more of his shoulder line.
- A: the face is still small on a phone (eyes read, mouth hidden behind the hand); a closer A key would cost the window/nightstand framing.
