# Psychology channel style: "Warm Room" picked 11 Dec 2026 (was "Chalk Noir", mono_red v3)

**Locked by the owner, 7 Dec 2026** ("Yes, lock it"), after style lab round 4 (`style_lab/round4/`).
- **Path there:**
  - the owner judged round 3's "Full-Colour Flat" "too colourful… made for kids";
  - four grown-up directions were drawn; the owner said "I like mono red";
  - meaning colours were added after a colour-psychology read (`style_lab/round4/COLOUR.md`);
  - the result chart and the typeset text were dropped as "too presentational";
  - picks: "Two people + Kalam".
- **This replaces "Full-Colour Flat"**, kept for history in `style_lab/STYLE_v4_full_colour_flat_RETIRED.md`.
- **Reference frames:** `style_lab/round4/mono_red_v3/out/` (kitchen, hq, result_two, punch; sheet `out/sheet.jpg`, colour-blind check `out/cvd_check.jpg`).
- **Reference code:** `style_lab/round4/mono_red_v3/mono_red_v3.js` + `frame.html` (three.js, rendered through `style_lab/shoot.py`).
- Design notes per version: `style_lab/round4/notes.md` (§ D, D2, D3) and each folder's `notes.md`.

## NEW LOOK PICKED: "Warm Room" (owner, 11 Dec 2026), replacing Chalk Noir's look
- **Owner's ask (10 Dec):** "i liked the thumbnail style animation. Maybe we can change it to that style ... more dynamic and alive ... always something happening in the background ... not distracting ... more facial expression that relate to the narration."
- **Pick (11 Dec):** style lab round 5 look **B Warm Room** (owner: "B Warm Room"), out of A Marker White, B Warm Room, C Marker Night, D Notebook. Review page `style_lab/round5_marker/review.html`.
- **Reason:** the thumbnail's hero and marker lines (bold black outline, round white head, teal sweater, line boil 8/s) in a room painted in flat warm colours (cream wall, sage cupboards, wood, navy night window): a lived-in place for a 10-minute video, warm not childish, and the most background life while the face and the hard thing still win.
- **Reference:** code `style_lab/round5_marker/lab.html` (`LOOKS.B`, `EMO` face presets, life layer), render `shoot5.py`; frames `out/B_kitchen_t5.0.png`, `out/B_head.png`, `out/clip_B.mp4`, faces `out/faces.png`.
- **Carried over:** meaning colours (red = wrong/cost with a red glow + shake marks, green = right/reward, amber = ambiguous/time), always with a drawn mark; the hero is the one character with the curl.
- **Rules that come with it (round 5):** the face blends continuously with the words (no jumps); background life is slow (2-6 s loops), small, thinner and lighter than the hero, never a meaning colour, never crosses the face or the hard thing, and keeps going through big beats (the clock ticks through the dread).
- **Decided (owner, 11 Dec, answers to the round 5 questions):** background life **medium** (one or two living things per room, not a pet or steam in every room) — raised the same day by "the room still feels bland": see "Rooms look lived in" below; the hero **stays in the head room** (small, reacting to the machine; this overrides §6's "no presenter in the Mechanism world"); **flat drawn 2D rooms**, camera = pans and zooms on the drawing (replaces the 3D Story / Mechanism worlds) — **confirmed 11 Dec after seeing the Warm Room in 3D test side by side ("Keep flat rooms")**; vid1 stays as it is, **the next video is the first in Warm Room**.
- **Lettering (owner, 11 Dec: "Bold caps"):** words in the scene use the thumbnail's bold caps (Poppins Black, as in round 5's B look: COST / REWARD, DUE FRI). They are still written INTO the world, on objects, never as title cards, plates or charts. This replaces §7's hand-chalked Kalam.
- **(SUPERSEDED later on 11 Dec by "Drawn 2D" above) Rooms back to 3D, with a dynamic camera (owner, 11 Dec, later the same day, on the flat camera-and-labels test: "It's too still, no camera dynamic, no accents. I think we need to keep 3D and use the camera skill we just created \"camera dynamics\"").** This supersedes "Keep flat rooms" above: Warm Room rooms are 3D sets (the `warm3d` build), filmed with the camera-dynamics roles at full strength (whips on big contrasts, a fast push on accent words, big pull-backs at turning points, exact callback angles, creeping held frames for lists), labels standing on their objects in the room. The head room is still the flat drawing for now (a 3D head room is offered, not decided). Test: `style_lab/round8_3d/` (40.5 s take, voice 17.92–58.42).
- **Head room = "the attic of his mind" (owner, 11 Dec: picked concept A "Attic of his mind", then on the drawn sketch: "Keep the attic").** A cosy cluttered attic in Warm Room colours (never a dark void): roof beams, a round window with the night sky (the way in is a match cut from his round head to it), a bare bulb with dust in its light, a shelf of HIS memory objects (kid drawing, rocket, exam books, his mug, photo, trophy, gym shoe), a trunk with an antique adding machine ("ran a calculation"), the big brass scale (cost: strain / boring / fail? / everything else; reward tied by a string to a long corridor with the rewards on a far shelf, "far off, later..."), a chalk slate for the words in the world (ANYTHING BUT THIS). Three home angles: wide attic, adding-machine insert, low close on the cost side + his face. Reference: `style_lab/round9_attic/attic.js` + `NOTES.md` (drawn 2D). Whether later head rooms are drawn 2D or built 3D like the rooms is not decided yet.
- **2D story scenes cut like a film (owner, 11 Dec, on the redone drawn kitchen: "Looks right").** If rooms are drawn in 2D: a new drawn angle every 2-3 s (top, wide, over the shoulder, inserts, low, reverse, close), foreground edges, parallax layers, the named thing acting on its word, the room reacting, light cooling on dread and warming on relief, a push into his head that match-cuts into the attic window. Reference: `style_lab/round9_attic/kitchen2.js`, notes `style_lab/round9_attic/NOTES.md` (Round 9b), clip `style_lab/round9_attic/out/clip_B_seq.mp4`.
- **DRAWN 2D, not 3D (owner, 11 Dec: "Drawn 2D").** Rooms and the head room (the attic) are drawn in 2D with the cut-like-a-film camera above. This replaces "Rooms back to 3D" below; the 3D tests (round 8) are reference only.
- **Rooms look lived in (owner, 11 Dec: "What about life? The room still feels bland").** Every room is dressed (curtains, lamp + warm light pool, shelf with mugs/jars/books, fridge with magnets + drawing, big plant, rug, chair, soft contact shadows) and has life you can see (lamp sway + moth, curtains in a breeze, twinkling fairy lights, plant sway) on top of the quiet layer. Never crossing the face or the hard thing; never a meaning colour. Reference: style_lab/round5_marker/warm3d (3D test).
- **Saved as a frozen style (owner, 11 Dec: "Save this style and what we did so if i want to continue from that style, we can easily continue"):** `styles/warm_room_v1/` (kit, render script, 3D test, key frames + clips, README with colours, decisions and the exact commands). Copy it to continue; never edit it in place.
- Sections 1-9 below describe the old Chalk Noir look and hold only where they do not clash with this block.

This file is the source of truth for every scene of the channel. Change it only with the owner's yes, and write the date and the reason next to the change.

## 1. The look in one line
A near-monochrome graphite night. The world is dark and neutral, the people are off-white and grey, and colour appears only to say **wrong / right / open** about the thing the line is about. Every word is chalked by hand **in the world**, never presented on a card.

## 2. Palette (exact)
**The world: ~90% of every frame, neutral**
| Role | Hex |
|---|---|
| Void / deepest | `#0A0A0C` |
| Black | `#111114` |
| Graphite (floors, walls) | `#1C1D21` / `#26272C`; wall `#2A2B30` |
| Slate (surfaces, tops) | `#3A3C42`, counter `#4A4B51` |
| Grey | `#6A6B70` |
| Stone (hand line on characters) | `#9A968F` |
| Chalk (world marks) | `#C8C4BC` |
| Chalk white (lettering) | `#E2DED4` |
| Off-white (heads, hands) | `#ECE8DF` |
| Hero top / legs | `#2E2F35` / `#1A1B1F` |
| 3D edge ink | `#070709` at 85% (dark on dark, quiet) |

**The meaning colours** (research and reasons: `style_lab/round4/COLOUR.md`)
| Meaning | Hex | Luma | Always paired with |
|---|---|---|---|
| **Red = wrong / don't / the trap / the cost** | `#C93B2C` (screens `#D23A2F`) | 110 (darkest) | a drawn ✗, a strike, an underline, tallies, a down arrow, or the word |
| **Green = right / do it / works / the answer** | `#45B898`; punch key words `#1FB07C` (full saturation, luma 155) | 165 | a drawn ✓, a heavy underline, an up arrow, or the word |
| **Amber = open / it depends / a question / mixed** | `#E8BC5C` | 194 (lightest) | a drawn ?, a ~, a dashed line, or the word |

**Rules**
1. One meaning colour per story frame; in a comparison, at most two (red vs green); amber only for a genuinely open or mixed point. Never decoration.
2. **The lightness ladder:** amber > green > red. Check every new frame with `style_lab/round4/cvd_check.py` (normal / greyscale / deuteranopia / protanopia): the meanings must stay apart in all four.
3. **Never colour alone:** every meaning colour carries a shape or a word (about 8% of men can't separate red from green).
4. **Saturation is the volume knob:** medium by default; full saturation only on the one beat that should hit (the punch).
5. Light may take a meaning colour's tint (the phone's amber glow, the green glow on the slack rope, a red pool). Ambient light is cold and neutral.

## 3. Light, line and surfaces
- **Light:** one motivated pool per set (an overhead lamp, a spot, a screen), falling off into near-black, with real cast and contact shadows. No even, all-over brightness. **Not too much (owner, 7 Dec, on the sketch pilot: "sometimes there is too much light ... the lights are fine, but as long as they are not too much"):** keep the lamps, cones and pools, but no glaring white cone wedges, blown bulb hotspots or bright glows; the light stays modest and the dark stays dominant.
- **Line:** characters have a hand-drawn stone/chalk-white outline (6 px design) so they read on the dark. The 3D world's edge ink is dark on dark (`#070709`), so the set reads as shapes and light, not as a drawing.
- **Surfaces:** flat tones with soft falloff; a light grain over the whole frame. Chalk marks on floors and walls (dashed centre lines, end marks, footprints) are part of the world.
- **Depth:** a real 3D set with a real camera. Depth of field pushes the background back. **No top views** (the camera looks down 35° at most).

## 4. The hero
- **Silhouette (must read in a thumbnail):** an off-white round head, grey shading on the side away from the light, a stone hand outline, and **the crown curl**: a stem plus one spiral turn, off-white with a stone edge. **The curl is the hero's one identity mark**, in every video and thumbnail.
- **Body:** a graphite top and dark trousers, with a heavier chalk-white hand outline. Adult proportions: the head is about 1/5 of the height.
- **Face:** dot eyes with lid lines (half-lidded), short straight brows, a mouth line. **Deadpan, grown-up acting:** side-eye, calm, a slight frown. No cheeks, no sparkly pupils, no "o" mouths.
- In wide shots the face is small (faces under ~160 px are unreadable), so the mood goes in the body: strain, slack, hands in pockets.
- **Other people** (e.g. the low self-control person in `result_two`): the same build and line, a different hair shape and no curl, so the hero is always the one with the curl.

## 5. No mascot
- **The brain bookkeeper is retired** (round 4: every grown-up direction without it read better; the owner locked mono_red, which has none).
- The Mechanism mode is carried by the place and the metaphor, not by a presenter.

## 6. The three modes (round 3's structure, in the new look)
- **Story 3D:** the hero's ordinary life, at night in the graphite world. A temptation in reach; at least one prop tells the story without words.
- **Mechanism 3D, "inside the head":** a dark void or stage with chalk marks on the floor, where each effect becomes a physical metaphor. The reference is the tug of war: the old model ("willpower vs desire", a red ✗) set against the truth (the desire end lies slack, nobody there, a green glow and ✓ "never in it").
- **Results and facts: a SCENE, never a chart or a slide** (owner: "too presentational. We do not want that"). Stage the finding with people and objects. The reference is `result_two`, two people on the same night: one strains against red taut ropes tied to temptations, the hero holds one slack green rope, and the findings are chalked on the wall above him.
- **Numbers stay 2D:** when a real number must be shown, chalk it on a camera-facing surface in the scene. Never invent numbers; if the source gives only directions, show directions.
- **The dive into the head** (Story → Mechanism) still has to be redrawn in this look.

## 7. Lettering: hand-chalked, in the world, never presented
- **Font: Kalam** (`_shared/fonts/Kalam-Light.ttf` / `Kalam-Regular.ttf` / `Kalam-Bold.ttf`, OFL, `_shared/fonts/OFL-Kalam.txt`). Mostly lowercase sentences: an adult print hand.
- **Retired** for on-screen text:
  - Comic Neue (kid-like);
  - EB Garamond + Inter title cards, tracked-caps eyebrows and plates (presentational).
  Caveat is in `_shared/fonts/` but was not picked.
- **In the world:** words are chalk on surfaces in the scene (a wall, a board, a slate, a fridge, a door, a pillar face) that **face the camera squarely**, so the text is level and sharp. Never on the floor plane or a slanted surface. Draw the text after any blur.
- **Chalk treatment** (`scrawl()` / `chalkPanel()` → `chalkGrain()` → `placeInk()` in the reference code):
  - a dry grain in the strokes;
  - under 1° rotation per piece, a slight per-word drift;
  - ✓ ✗ ? underlines, strikes and tallies are drawn as jittered chalk strokes, never glyphs.
- **Fit check:** every word and mark, grown by 0.35 × its size, stays inside its surface and inside the 5% title-safe area (any failure is a console error, which counts as a fault).
- **Words match the narration** (the voice leads). The key word is marked by meaning colour + its mark; the rest stays chalk white.
- A cue is the first read of its frame and reads at 600 px wide.

## 8. Camera and pace
- **The narration leads** (house rule): the voice is never paused or re-sped; visuals are timed and spaced to it, with cue arrivals at least 0.8 s apart.
- **Pace: energetic, not calm** (owner, 7 Dec, on the motion test):
  - "more dynamic and fast paced and more attention grabbing";
  - then "too many screen shakes. Diversify the effects";
  - so: a cut on almost every phrase; shake for the 2-3 biggest beats only; varied moves (crash zoom, zoom pulse, cue wobble, dutch tilt, iris-out).
  - The comic bursts from that test (BRRRING!, K.O.) belong to the retired look; in Chalk Noir, energy comes from the camera and the chalk marks arriving, not from cartoon bursts.
  - The motion test's open pace calls (`test1_discipline/NOTES.md`) still stand.
- **Camera language:** Finn's kit (`_shared/finn-blender-kit-2026-12-07/RECIPES.md`): push-ins, real orbits, rack focus onto the key chalk word.

## 9. Open items
- **Untested in motion:**
  - chalk lettering arriving (written on stroke by stroke, or popped);
  - the outline pass on the dark world (line boil, flicker);
  - render speed.
- **Still to redraw in this look:** the round-3 stretch's study card ("In 2012… Hofmann and Baumeister…") and the dive into the head.
- **Long-video weight:** a 10-20 min video all at night may feel heavy. If it does, try warm practical lights in Story mode (round 4's ink_night) before lifting the base.
- **Small faults in the reference set:** `style_lab/round4/mono_red_v3/notes.md`.

## Thumbnails (owner, 10 Dec 2026)
The Chalk Noir limits above are for the video only. Thumbnails follow PsychToons' format: a 2-3 word hook in heavy bold caps with one word in red, and one big character with an exaggerated, readable face emotion in an exaggerated metaphor. Any background works (off-white is fine). Keep the hero's round head and crown curl so the character reads as ours. Check that it reads at feed size (360 px).

**Look, picked for vid1 (owner, 10 Dec 2026):** drawn in code, no AI art (`vid1 (Hard Things)/thumb/stick.html`, style of Q3). Pure white background. Black marker outlines. The hero has a white round head with a crown curl and big eye whites with pupils carrying the emotion. He is clothed: a teal sweater (#2f6f73), grey trousers, black shoes. The hook is Poppins Black caps across the top, black with one red word. The hard thing gets a loud accent so the viewer gets it at once: a red glow behind it, red shake marks, a concrete detail (a blank document with a cursor, a yellow "DUE 9AM" note), and a storm cloud with lightning over it. The hero turns away clinging to the easy escape (here the laundry basket) and looks back with a desperate, forced grin. AI images and the chalk, cartoon and code close-up versions were all rejected. Check the art at full size, in crops, and at 360 and 246 px.
