# Psychology channel: locked style, "Full-Colour Flat" (Ink Stick v4)

**Locked by the owner, 7 Dec 2026** ("Lock v4 Full-Colour Flat"), after two rounds: five styles (`style_lab/compare.jpg`), then four Ink Stick variations (`style_lab/compare_stick_round2.jpg`). Reference frames: `style_lab/stick_flat/out/A.png` and `B.png`. Reference code: `style_lab/stick_flat/stick.js` + `frame.html` (three.js only, renders through `style_lab/shoot.py`).

This file is the source of truth for every scene of the channel. Change it only with the owner's yes, and write the date and reason next to the change.

## 1. The look in one line
Rich, warm, flat editorial colour in a real 3D world, held together by a wobbly hand-drawn plum-black marker outline. Stick-figure people with big expressive heads. Every room tells the story through its props.

## 2. Palette (exact)
| Role | Hex |
|---|---|
| Ink (all outlines, text) | `#22192B` warm plum-black |
| Cream (paper, sheets, tape) | `#F6E9D0` |
| Teal (walls) | `#4F8188` |
| Mustard | `#E9A83A` |
| Terracotta | `#D4633F` (tally numbers use `#C8402A`) |
| Wood | `#C98B5A` |
| Sage | `#86A97A` |
| Indigo (duvet, haze) | `#3E4A8C` |
| Hero T-shirt | `#FFCF3A` |
| Skin / hair | `#F6C7A0` / `#3A2633` |
| Brain | `#F2A1AE` |
| **Accent** | `#FF5B2B`: only for the one thing the line is about (the alarm, the result `STAY IN BED`). Never decoration. |

- Night is a lavender multiplier `[0.80, 0.75, 0.93]` over the palette: a warm-lit night where colour still reads. Never a dark, desaturated night.
- One hottest spot per frame (the accent's glow), with the hero's face as the second read.

## 3. Line and surfaces
- Outline: plum-black marker with a slight wobble (the round-1 edge pass, rendered at 2x and scaled down). Same weight on everything, so the 3D world reads as a drawing.
- Surfaces: three flat tones by facing (lit, mid, shade). No hatching, no gradients on objects, no realistic shading.
- Contact shadows: soft flat plum shapes under everything that touches the floor. Nothing floats.
- Depth: real 3D room with a real camera. Depth of field plus indigo haze `#4B4F86` push the background back in close shots.
- Texture: a light grain over the whole frame.

## 4. The hero
- **Silhouette (must read in a thumbnail):** an oversized round peach head, a dark mop with a pointed fringe and **one springy curl at the crown**, a **yellow T-shirt**, thin ink stick limbs and round hands.
- **Face:** expressive brows (raised inner brows for worry), heavy lids, big eyes with brown irises, pink cheeks, a simple mouth line (wavy for unease). Tired bags when tired.
- **Rules:**
  - Thin stick limbs always; the T-shirt is the only body mass.
  - The curl and the yellow T-shirt never change. They are his identity in every video and thumbnail.
  - In wide shots his face is small (the house rule: faces under ~160 px are unreadable), so put the mood in his body (pose, grip, slump). Close shots carry the face.
- **To do before production** (owner's taste calls from the reference frames):
  - Draw the sleeves as a real T-shirt shape, not flared tubes.
  - Wide shots must keep the whole window inside the frame; no stage cut at the top.

## 5. The brain (recurring mascot)
A pink brain bookkeeper with a pencil behind him and an ink outline. He shows up when "your brain" does something: he holds the tally, does the maths, makes the call. Same design every time.

## 6. Visual cues
- **The tally tape:** a cream paper tape with a torn bottom edge and an ink outline. Ink rows, terracotta numbers with *drawn* minus bars (Comic Neue renders "−" as a short hyphen), mustard ledger lines, and the result as a filled accent stamp with cream letters.
- A cue must be the first read of its frame: bigger than the face, crisp, instant at phone size (check at 600 px).
- **Lettering:** Comic Neue Bold (`_shared/fonts/ComicNeue-Bold.ttf`, OFL licence) for all on-screen text. No system fonts.
- **Props as storytelling:** the room says what the line says, e.g. a pin board with "DAY 1 !!", "GYM?", "START MONDAY", a phone charging, slippers on the cold floor. Every new set needs at least one prop that tells the story without words.

## 7. 2D + 3D
- The world (rooms, furniture, props) is real 3D, drawn flat by the outline pass.
- Characters, cues and lettering are drawn 2D (canvas textures, cards and overlays) and placed in the 3D space.

## 8. Camera and pace
These are the starting rules. The word-for-word test will prove or change them.
- **The narration leads** (house rule): the voice is never paused or re-sped. Visuals are timed and spaced to it.
- **Pace:** Billion Counter's calm rules (`2D/Billion Counter/kit_b/calm.js`):
  - one view per phrase
  - camera moves of 1.2 s or more, with smooth starts and ends
  - holds always drift slowly and are never frozen
  - cue pops take ~0.55 s with a small overshoot
  - arrivals at least 0.8 s apart
- **Camera language:**
  - Finn's kit (`_shared/finn-blender-kit-2026-12-07/RECIPES.md`): push-ins, real orbits that change the view, rack focus onto the key word.
  - Frames A → B of the reference are one such move: a wide high three-quarter view, then a push-in and orbit to head and shoulders, with the cue arriving at the end.

## 9. Open items
- Animation is untested: the hero's rig, mouth and blinks, and how the outline pass holds up while moving (line boil, flicker).
- Render speed per frame at 2x has not been measured yet; measure it in the test.
