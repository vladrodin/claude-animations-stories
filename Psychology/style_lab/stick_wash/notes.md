# Ink & Watercolour (round 2, v1 `stick_wash/`): notes (7 Dec 2026)

## What was built
- Started from round 1 `stick/frame.html` and `stick/stick.js`, which were copied here. The room, the edge pass, the 2x render, the tape and the two camera keys are the same.
- **Watercolour pass** (in the ink shader, after the edge detection):
  - The colour layer is sampled through slow noise, about 17 px and 4.5 px at 1080p. So washes bleed past the ink lines or stop short of them, while the lines stay put.
  - Pigment pools darker where one wash meets another, offset from the ink.
  - The wash is uneven: blooms, faint dried backrun lines and granulation.
  - Warm paper shows through in the light passages.
- **Paper:** over the whole frame, including the tape, a cold-press paper texture is multiplied in: brown mottling plus fibres and tooth. A fine grain sits on top of it.
- **Darkness:** the round-1 ruled hatching is replaced by a granulated darker wash. The contact shadows are blotchy blue-grey washes instead of hatch strokes.
- **Palette (5 + mixes):**
  - ink `#241E2A`, warm paper `#F4EBDA`,
  - a dusty blue night (wash multiplier 0.57/0.62/0.84; sky `#27335E` → `#8D9CC6`),
  - ochre `#E3A23A` for the alarm digits and glow,
  - rose `#D35E68` / `#B23A4A` as the accent: the pyjamas, cheeks, mug, slippers, poster sun, quilt stitching, the brain and STAY IN BED.
  - Mixed tones from these: wood (ochre-brown) and sage (the plant).
- **Room detail added:**
  - a taped-up watercolour poster ("SOMEDAY", rose sun over blue hills),
  - a wall shelf of books with one leaning book,
  - a wooden chair with a blue-striped jumper over its back and a book stack on the seat,
  - a sage plant in a terracotta pot under the window,
  - an ochre/rose/blue rug at the foot of the bed,
  - a quilt with ink seams and a dashed rose stitch,
  - a rose mug and a book stack on the nightstand,
  - rose open-heel slippers waiting on the cold floor,
  - a warm wood bed and a cream nightstand.
- **Frame B tally:**
  - The tape is warm paper with a pale ochre band under the brain and a rose wash under the result.
  - STAY IN BED is in deep rose in a rose stamp box.
  - The brain has a rose wash that bleeds past its line.
  - The minus bars are still drawn by hand.
- **Lettering:** Comic Neue Bold (`_shared/fonts`). The poster is redrawn in `renderFrame` once the font has loaded.

## Figure: signature traits (one line)
A round paper-white head with one big ink "@" curl springing off the crown, thick tapered worried brows, rose watercolour cheeks, and rose-striped pyjamas (stick neck, round mitt hands).

## How it reads
- **A:** a warm-paper watercolour bedroom under a dusty blue night.
  - The ochre clock (6:00, glow and vibration arcs) is the hottest spot.
  - The details are visible but quiet: shelf, chair and jumper, plant, poster, rug, slippers.
  - The sleeper's head, curl and rose cheeks are the second read.
- **B:** the tally tape is the first read, and it reads instantly at `look.py small --w 600`. The face, with its curl, brows and cheeks, is the second read. The room is soft behind (depth of field + haze).

## Faults still visible
None seen in the last look. I checked:
- the full sheet and the phone-size view,
- full-size crops of the tape text, the B face, hands and shoulders, the A head, the clock and mug, the slippers, the rug and floor, the chair, plant and shelf, and the poster.

## Open questions for the owner (taste calls, not faults)
- In A the head is still small (same camera as round 1): the curl reads as a little dark loop and the eyes are tiny on a phone. B carries the face and the curl.
- The ink-only parts (the neck stub, the curl) pick up a faint light streak where the displaced wash crosses them. It reads as watercolour misregistration, but it can be switched off for ink-only meshes if unwanted.
- The pyjamas show only as striped shoulders above the sheet fold. In a standing shot the stripes would be his main clothing read.
- The books stacked on the nightstand are mostly hidden behind the clock in A.
