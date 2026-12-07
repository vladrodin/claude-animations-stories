# Psychology channel: style lab (7 Dec 2026)

Goal (owner, 7 Dec): find this channel's art style. It must be **2D and 3D together**, with the pace, camera moves and visual cues of Billion Counter and the camera language of Finn's kit. Five candidate styles paint **the same moment**, so the owner can compare them side by side and pick one or a mix. After that: lock the style, then animate a word-for-word section and judge how it feels.

Reference channel: PsychToons. The script below is the opening of its "Psychology of Discipline" video (5.75M views). **Private test only: their words are never published.** Data: `Animation/_research/psychology-explainer-check-2026-12-07.md`.

## The moment (script, word for word)
> Your alarm goes off. Your eyes open in the dark. And before you have a single conscious thought, some part of your brain has already run the numbers. The cold floor, the long day ahead, that thing you swore you'd finally start.

## Two frames per style (1920x1080, the same two in every style)
**Frame A: "Your eyes open in the dark."** The establishing shot, which shows the 3D space.
- A bedroom before dawn, built as a **real 3D space**: floor, back wall, a window with deep blue pre-dawn light, a bed, a nightstand.
- On the nightstand, a phone (or alarm clock) glowing, showing **6:00**. It's the brightest thing in the frame: the alarm going off.
- The sleeper lies in bed under a blanket, head on the pillow, **eyes open**, staring up. Readable at a glance: awake, dread, not moving.
- Camera: high three-quarter angle looking down into the room, slightly to one side, so the depth reads (wall, bed and nightstand clearly at different distances). Lens: normal (fov ~35-45). It must feel like the first frame of a slow push-in, not a flat backdrop.

**Frame B: "...some part of your brain has already run the numbers."** The camera has pushed in and orbited to the sleeper's head and shoulders (the far end of the same move; a clearly different angle on the same 3D room).
- **The visual cue (the idea of the video):** the brain doing math before the person is awake. Next to or above the head, a "brain" (a little brain character, a tiny control room, or an adding-machine tape) tallies:
  - `COLD FLOOR  −3`
  - `LONG DAY  −5`
  - `THAT THING  −8`
  - a line, then the result: `STAY IN BED`
- The tally is the focal point; the face (eyes open, uneasy) is the second read. Background softer (depth of field, haze or blur), so the eye goes to the cue.
- The text must be crisp and readable at 1080p, in the style's own lettering.

## Requirements for every style
- **2D + 3D:** at least the room is real 3D (three.js, a real camera; the two frames are two camera keys on one scene). The character and/or the cues may be 2D (flat cards or standees in the 3D space, or overlays), whatever suits the style. The mix must look deliberate, not like stickers on a game.
- **The pace and camera of the channel:** Frame A → B is one calm camera move (push + orbit), per Billion Counter's calm rules (camera moves 1.2 s+, smooth starts and ends), and the shot language of Finn's kit (push-ins, orbits, rack focus onto the key word). Only the end frames are rendered here, so compose them as true start and end keys.
- **Finished quality, not a sketch.** It's a test of a look: two frames, finished to full standard. Lighting, edges, text, faces, hands and the floor contact must all be right. No floating objects, no clipping through the bed, no smeared text, no default three.js grey.
- **Original:** not PsychToons' look, and not Billion Counter's look (that one is the CEO channel's: cream marker paper, egg-head presenter). It's a new channel; reuse the *technique*, not the identity.
- **Readability for a phone screen:** strong silhouette, a clear focal point, limited palette.

## The five styles (one folder each)
1. `stick/`: **Ink Stick.** A stick figure (round head, single-line limbs, expressive eyes), bold black ink on off-white. The 3D room is unlit flat shapes with marker outlines (the technique of `stage3d.js` inkStyle). One accent colour: the alarm's glow and the tally's result. Minimal, fast, very readable.
2. `paper/`: **Paper Theatre.** Everything is layered cut paper: the room is a paper diorama with real depth, soft warm shadows and light through thin paper (the technique of `popup3d.mjs` PaperStage). The character is a paper cut-out standee. A night palette (indigo, deep blue, one warm lamp or phone glow), visibly not Billion Counter's cream.
3. `bubble/`: **Bubble Heads.** A big round head on a tiny body, a cartoon character with a thick outline. The room is cel-shaded toon 3D (toon material with outlines), soft saturated colours. Playful, friendly, made for a phone screen.
4. `clay/`: **Soft Toy.** Character and room are both real 3D, built from rounded shapes (capsules, spheres, rounded boxes) with a matte clay/vinyl look, soft shadows and glossy eyes. 2D comes in through the cues (hand-lettered tally cards or overlays).
5. `real/`: **Night Painting.** Semi-realistic and cinematic. A lit 3D room with physically based materials, a moonlight shaft through the window, soft shadows, depth of field and film grain. The character is a painted 2D figure with realistic proportions and painted light that matches the scene. The cue is clean, elegant typography.

## How to build and render
- One page per style: `<style>/frame.html` (+ its own .js). Load three.js through an import map: `{ "imports": { "three": "../../../Billion Counter/kit_b/vendor/three/three.module.js" } }`. Addons, if needed, are in the same vendor folder (check before relying on one; if missing, write it yourself).
- The page defines `window.FRAMES = ['A', 'B']` and an async `window.renderFrame(name)` that draws the full frame into `<canvas id="c" width="1920" height="1080">`. 2D overlays can be drawn onto that canvas after the 3D render (render three.js into its own canvas, then `drawImage` it in, the pattern of `PaperStage.drawTo`).
- Render: from `Animation/`, `.venv/bin/python 2D/Psychology/style_lab/shoot.py "2D/Psychology/style_lab/<style>/frame.html"` writes `<style>/out/A.png`, `B.png` and prints errors (any error is a fault).
- Look: `.venv/bin/python _shared/toolkit/look.py sheet OUT.jpg A.png B.png` for composition; `look.py crop` at full size for faces, text and edges. Never open raw PNGs.
- Reusable kit code (read only what you need, by name: `python3 _shared/toolkit/section.py FILE --list`): `2D/Billion Counter/kit_b/popup3d.mjs` (PaperStage, matte paper material, soft shadows, cards, standees), `stage3d.js` (inkStyle, inkHull outlines, camera helpers), `paper.js` (marker drawing), `depth.js` (paper depth ideas). Copy and adapt into your style folder; don't edit the kit.
- Finn's shot language: `_shared/finn-blender-kit-2026-12-07/RECIPES.md` (read only the camera/lighting parts you need).

## Faults list
Each style keeps `<style>/notes.md`: what was built, how it reads, and the **faults still visible**, each labelled `FIX:` (mechanical) or `DRAW:` (a shape to redraw). A style is done when its notes list no faults.
