# Ink Stick v2: Risograph Print (`stick_riso/`), notes (7 Dec 2026)

## What was built
- Copied from `stick/` (`frame.html` + `stick.js`), then rebuilt as a real 3-ink riso print. The room, camera keys, edge pass, blanket mesh and tally layout come from round 1.
- **Everything is drawn in ink densities, not colours:** r = fluoro pink, g = teal, b = federal blue, 0 = bare paper. This covers the 3D wash shader, every canvas texture and every 2D overlay.
- **`printPass()` (in JS, per pixel) turns the densities into a print:**
  - Each ink is screened as halftone dots at its own angle (pink 75°, teal 15°, blue 45°; period ~7 px). Anything above 93% density prints solid.
  - Each drum is shifted a few px to give misregistration (pink +4/−3, teal −3/+2, blue as the key).
  - Ink speckle and patchy low-frequency coverage (ink starvation) are added.
  - The inks multiply onto warm riso paper `#F6F1E4`, so overprints appear wherever two inks cross (pink × blue = purple, teal × blue = navy).
- **Inks:** Fluorescent Pink `#FF48B0`, Teal `#00838A`, Federal Blue `#3D5588`.
- **Key line:** the marker outline from the id/normal/depth edge pass prints in the blue drum *over* the other inks (overprint, not knock-out). Pink and teal fills therefore spill a few px past the lines, like a real riso.
- **Night** is teal + blue tint added by the shader, lifted by the alarm's pink light pool and (softly) by the window patch.
- **Print-style hatching:** blue diagonal rules on the darkest faces, and hatched contact shadows under the bed and the nightstand.
- **Detail added:**
  - printed wallpaper (teal crosses),
  - a pre-dawn sky (navy overprint fading to a pink band) with a moon, stars and lit pink windows,
  - a plant on the sill,
  - a riso poster ("GO!": a pink sun with blue mountains overprinting it),
  - a round striped rug,
  - a striped teal duvet with pink pinstripes and pink piping on the sheet fold,
  - twin-bell alarm clock, glass of water, teal drawer front with a pink knob.
- **The clock face** is printed on the overlay, projected from the 3D clock: paper-white "6:00" knocked out of solid fluoro pink, with a pink halftone burst and pink vibration rules. It is the hottest spot in A.
- **Frame B tally:**
  - The paper tape is knocked out to bare paper, with a flat teal offset block as its print shadow.
  - Rows are in blue; the minus signs are drawn bars.
  - STAY IN BED is a solid pink block with the lettering overprinted in blue (it prints as dark purple).
  - The brain clerk is fluoro pink with purple linework.
- **Lettering:** Comic Neue Bold (`_shared/fonts`). No system fonts.

## The figure (signature, one line)
A tall **bean head** wearing a **fluoro-pink knit beanie with a pom-pom** (ribbed purple cuff), with pink halftone blush, a filled **teal torso** shape, **blue noodle arms** and paper mitt hands.

## How it reads
- **A:** a dark teal/blue printed bedroom.
  - The pink clock burst is the hottest spot.
  - The pink beanie leads the eye to the awake, worried face (second read).
  - Depth reads clearly: window wall, bed, then nightstand and poster.
- **B:** the tape and the pink STAY IN BED block are the first read. The tally reads instantly at `look.py small --w 600`. The worried bean face under the beanie is the second read. The room is soft and hazed.

## Faults still visible
None found in the last look. The last look covered:
- both frames in one sheet, and phone size (600 px) for both;
- full-size crops of the clock, the face (A and B), the arms and hands, the tally text, the brain, the floor contact, and the window and plant.

## Taste calls for the owner (not faults)
- In A the face is small (about 70 px tall), and the arms and mitts are a small cluster at the blanket fold. The beanie carries the figure at phone size; B carries the face.
- In B the far arm shows only as a short stub cut by the bottom frame edge. The near arm and mitt read.
- The slippers were taken out: on the round rug they read as two eyes.
- Misregistration and halftone are deliberately visible. If the owner wants a cleaner print, turn down `DRUMS[].off` and raise `per`.
