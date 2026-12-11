# Warm Room v1: frozen style (saved 11 Dec 2026)

Owner, 11 Dec: "Save this style and what we did so if i want to continue from that style, we can easily continue".
This folder is a **frozen copy** of the Warm Room look exactly as it stood when the owner asked to try the dark style with the same life improvements. Do not edit it in place: to continue Warm Room, copy this folder (e.g. `styles/warm_room_v2/`) or work in `style_lab/round5_marker/` and freeze again.

Checked on 11 Dec: `shoot5.py` run from this folder redraws `out/B_kitchen_t5.0.png` pixel for pixel (no difference, 0 page errors). The relative paths (fonts, voice, three.js) work because this folder sits at the same depth as `style_lab/round5_marker/`.

## What is here
| File | What |
|---|---|
| `lab.html` | The whole 2D kit on one canvas: four looks (A Marker White, **B Warm Room = the pick**, C Marker Night, D Notebook), hero + face system, life layer, lived-in dressing, the kitchen moment and the head room. `window.render(name, t)`. |
| `shoot5.py` | Renders stills and 7 s clips with the real vid1 voice (17.92-24.92 s). |
| `warm3d/` | The Warm Room in 3D test (three.js, loads `lab.html`'s kit at run time). **Reference only**: owner chose "Keep flat rooms". |
| `out/` | Key frames and clips (git-ignored media, kept on this Mac): `B_kitchen_t0.5/2.0/5.0.png`, `B_head.png`, `clip_B.mp4` + `poster_B.jpg` (the pick, dressed), `clip_W3D.mp4` + `poster_W3D.jpg` (3D test), `faces.png` (12 faces with script lines), `thumbnail.jpg` (where the look came from). |

## The look in one line
The thumbnail's hero (bold black marker outline, round white head with the curl, teal sweater, line boil 8/s) in flat drawn rooms painted in warm colours, dressed so they look lived in, with slow quiet life in the background and a face that follows the words.

## Colours (`LOOKS.B` in lab.html)
- Wall `#efe2cc`, splash-back `#e4d3b4`, light fill `#f7efe0`; counter top `#f3ead9`, cupboard fronts sage `#8fae9b`; wood `#b98552`, table `#c79763`, floor `#cfae84`.
- Night window: sky `#2d3f5e`, window lines `#3d5275`, moon `#f6e7b0`.
- Lines: hero and hard things black `#161616`; background lines brown `#5b4a3a` at 0.7 width (thinner and lighter than the hero).
- Hero: sweater `#2f6f73`, trousers `#4a4f57`, skin `#ffffff`.
- Dressing accents: mustard `#e6b655`, dusty blue `#7d9cc0`, deep sage `#6e9481`, terracotta `#d98c5f`.
- Meaning colours (carried over from Chalk Noir): red `#e8392f` = wrong/cost (with red glow + shake marks), green `#1fa463` = right/reward, amber = open/time. Always with a drawn mark; never on background life.

## Lettering
Bold caps, Poppins Black (`vid1 (Hard Things)/thumb/fonts/Poppins-Black.ttf`), written INTO the world on objects (COST / REWARD, DUE FRI), never title cards, plates or charts.

## Faces
`BASE` + `EMO` presets in lab.html, blended continuously word by word (`mix`, `faceAt(t)`); never jumps. The kitchen moment's arc: busy, proud on "spotless", turns on "The report", dread + storm cloud + red shake on "blank page", gulp on "blinking cursor".

## Life and dressing (owner: medium life, then "the room still feels bland")
- Quiet layer: cat on the sill, kettle steam, plant sway, clouds and window lights, ticking clock, tap drip, moth (night only).
- Lived-in dressing (`P.dress`, only look B has it): `curtain` (hems drift in a breeze), `fairyLights` (twinkle), `pendant` (sways, warm glow, moth), `hangingPlant` (vines trail and sway), `kidDrawing`, `shelf` (jars, mugs, books), rug + shadow under the table, `lampPool`, `vignette`.
- Rules: slow 2-6 s loops, thinner and lighter than the hero, never a meaning colour, never crosses the face or the hard thing, keeps going through big beats.

## Owner decisions (all 11 Dec 2026 unless dated)
1. Look picked: B Warm Room (out of A/B/C/D), after "i liked the thumbnail style animation" (10 Dec).
2. Life medium, then raised by "What about life? The room still feels bland": every room dressed + visible life.
3. Hero stays in the head room (small, reacting to the machine).
4. Flat drawn 2D rooms, camera = pans and zooms on the drawing; confirmed after the 3D test: "Keep flat rooms".
5. Lettering: "Bold caps".
6. vid1 stays as it is; the next video is the first in Warm Room.
Full wording: `STYLE.md` top block and memory `psych-warm-room`.

## How to continue from here (run from `Animation/`)
```bash
.venv/bin/python "2D/Psychology/styles/warm_room_v1/shoot5.py" still B_kitchen@5.0 B_head faces
```
```bash
bash _shared/toolkit/turn.sh .venv/bin/python "2D/Psychology/styles/warm_room_v1/shoot5.py" clip B
```
```bash
bash _shared/toolkit/turn.sh .venv/bin/python "2D/Psychology/styles/warm_room_v1/shoot5.py" clip3d W3D
```
Look at results with `_shared/toolkit/look.py` (sheet / small for layout, crop for pixels). Side-by-side review page of the whole round: `style_lab/round5_marker/review.html` (local only, never published).
