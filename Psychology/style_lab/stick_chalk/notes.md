# Neon Chalk at Night (Ink Stick round 2, v3): notes (7 Dec 2026)

## What was built
- `frame.html` + `stick.js`, copied from `stick/` and changed. Only three.js is imported.
- **World inverted:** deep navy surfaces (walls `#1E2752`, floor `#1A2244`, bed `#2E2A5E`/`#38407A`), clear colour `#060914`, a vignette. Flat tones by facing are kept.
- **Chalk-dust fill** (in the wash shader): short broken diagonal strokes, specks and soft noise, mixed toward chalk white. It is stronger where the alarm light or the window light falls.
- **Chalk outlines:** the round-1 edge pass now draws its lines in a colour per object, read from a new tint buffer. Each colour has a priority, so the brighter accent wins at a shared edge.
  - Room: dim chalk `#AEB9DA`.
  - Figure: white.
  - Window and plant: cyan.
  - Clock: amber.
  - Poster frame: magenta.
  - The lines break up in a two-scale grain, like chalk.
- **Glow:** a bright-pass render (threshold 0.58) blurred twice (5 px and 18 px) and added back onto the frame.
- **Light:** the alarm is an amber pool added in the shader, plus a soft amber halo and neon vibration arcs drawn in 2D. The window lets in cool cyan light that lands on the floor as a patch.
- **More detail than round 1:**
  - a chalk sky with stars, a crescent moon and lit amber windows in the rooftops,
  - a plant on the sill,
  - a constellation card in a magenta frame,
  - a rug with a magenta chalk border, and a pair of slippers kicked off on it (each a dark sole + a lavender toe cap, at different angles and apart),
  - a stack of three books on the floor,
  - a glass of water,
  - a magenta stripe across the blanket,
  - hatched contact shadows under the bed, the nightstand and the books.
- **Frame B sign:** a dark neon board in a cyan neon frame.
  - Rows in cyan-white neon (Comic Neue Bold), numbers in amber neon with drawn minus bars.
  - A white neon sum line, then `STAY IN BED` as a magenta neon stamp.
  - The brain is a magenta neon outline with glowing cyan eyes and a frown, holding the sign.
  - Magenta neon thought rings run from the head to the brain.
- **Frame B camera:** swung to sit more in line with the body (`pos [-0.12, 2.2, -0.92]`), so the head's top points up the screen and the face reads upright. Depth of field and navy haze are on.

## The figure's signature traits (one line)
A lavender chalk-filled round head with a glowing white-cyan rim and a messy white **bed-head tuft** (six short spiky strands fanned over the crown, tips flicking sideways), big glowing white eyes with dark outlines and tiny pupils, dark worried brows, pink cheeks, white glowing mitt hands and a white stick neck.

## How it reads
- **A:** a chalk-drawn bedroom at night, deep navy, at a high three-quarter angle with clear depth. The amber 6:00 clock is the hottest spot; the cyan window is second. The glowing head with its bed-head tuft stands out on the pillow.
- **B:** the neon tally is the first read, crisp at 1080p and instantly readable at 600 px wide. The worried face (big eyes, brows up in the middle, wavy mouth) is the second read; the room is soft behind.

## Faults still visible
None found in the last look:
- the full sheet of both frames,
- both frames at 600 px wide,
- full-size crops of the B face, hair and hands, the A head, the clock and the tally sign.

## Open questions for the owner (taste calls, not faults)
- In Frame A the face points at the ceiling, so from this high camera only its upper part shows. The eyes read at 1080p, but on a phone A reads as a glowing head more than as open eyes; B carries the face. To fix it, tilt the head toward the camera (this tilts the face in B, so B would need its camera moved again) or push the camera closer.
- The window frame is cyan and quite bright. It stays below the clock, but it is a strong second spot.

## Fonts
Comic Neue Bold (`_shared/fonts`); no system fonts.

## Main chat's look (7 Dec): fixed by a helper (7 Dec)
- DRAW head (was a bomb with a fuse): the head is now chalk-filled lavender `#5A66AE` (was dark `#232D66`), so it no longer reads as a black ball. Face lines are dark navy on it (eye outlines, brows, wavy mouth); the eyes stay glowing white; soft pink cheeks added. The single tall question-mark curl is gone; in its place a bed-head tuft of six short tapered chalk strands fanned over the crown. Checked at `look.py small --w 320` of A and B: both read as a person's head with messy hair. Full-size crops of the B face and A head: clean.
- DRAW slippers (read as eyes): each slipper is now a flat dark sole plus a lavender toe cap, kicked off apart at different angles (ry 1.15 and -0.35), dim chalk outline. They read as slippers at full size and as two scattered small shapes at 320 px, not a pair of eyes.
- FIX minus bars: shortened from 36 px to 22 px (at 64 px type); they now read as minus signs.
- Render: 0 errors.
