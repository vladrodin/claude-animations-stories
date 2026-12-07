# Ink Stick (style 1): notes (7 Dec 2026)

## What was built
- `frame.html` + `stick.js`. Everything is written here. Nothing is imported from the kit except three.js.
- **3D room (three.js, one scene, two camera keys).** The room has a floor with inked floorboards, a back wall and a left wall with skirting boards, a window, a bed (headboard, frame, mattress, squircle pillow, a draped blanket mesh), a nightstand with a drawer, an alarm clock, a glass of water and a framed doodle.
- **Surfaces** use a custom unlit "ink wash" shader:
  - three flat tones by facing (the blanket uses a soft tone),
  - night as a deep blue-grey wash multiplier,
  - the alarm's light as a pool with hard bands,
  - the window's pre-dawn light as a patch on the floor,
  - screen-space hatching in the darkest wash.
- **Marker outlines** come from a screen-space edge pass over id, normal and depth buffers, rendered at 2x and downsampled. The lines wobble a little, like a hand-drawn marker.
- **Floor contact:** hatched ink contact shadows under the bed and the nightstand.
- **Sleeper:** a stick figure.
  - Round white head with a face decal: wide eyes with tiny pupils, worried brows, a tight wavy mouth.
  - A single black stick neck going into the blanket.
  - Two round mitt hands with curled-finger ink marks, gripping the blanket edge under the chin.
  - The body is a soft lump under the blanket, with the feet tenting it.
- **2D overlays** are drawn on the final canvas from the same camera projection:
  - the alarm glow (banded accent halo) and the vibration arcs,
  - in Frame B, the brain clerk holding an adding-machine tape, linked to the head by thought dots that follow the projected head.
- **Lettering:** Comic Neue Bold, from `_shared/fonts`. (Billion Counter uses Marker Felt, so this is not its lettering.)
- **Frame B:** camera pushed in and orbited to high above the face, looking down the body. It has depth of field focused on the head, plus haze on the parts out of focus.
- **Palette:**
  - ink `#151515`, paper `#F1EFEA`,
  - the night as a blue-grey wash (window sky `#1D2A55` → `#7A8CC0`),
  - one accent `#FF4B26`, used only for the alarm (digits and glow) and `STAY IN BED`.

## How it reads
- **A:** cut-away bedroom before dawn, seen from a high three-quarter angle. Wall, bed and nightstand are clearly at different depths. The clock (6:00, red glow, vibration arcs) is the hottest spot. The white head with open eyes is the second read.
- **B:** the tally tape is the focal point. Text is crisp at 1080p. The worried face is the second read, and the room behind is soft.

## Faults still visible
None seen in the last look (full-frame sheet + full-size crops of the face, hands, clock, window, tape text and brain).

## Open questions for the owner (taste calls, not faults)
- The brief says "one accent colour". The darkness is done with a blue-grey wash so that the window can be deep blue, as Frame A requires. The off-white paper shows fully only in the tape, the head and the hands. In daytime scenes this style would be ink on plain paper.
- The alarm's light pool on the back wall is drawn as hard concentric bands (graphic, not soft light). Swap them for a softer pool if that reads as a "spotlight".
- In Frame A the face is small (head ~120 px across at 1080p). It reads, but on a phone the eyes are tiny. Frame B carries the face.
- The window patch on the floor is not blocked by the bed (the light direction is chosen so the patch lands on open floor).

## Pipeline note
`shoot.py`'s `wait_for_function("window.FRAMES && window.renderFrame")` *calls* `renderFrame()` with no name (Playwright invokes a function result). `stick.js` returns `true` for an unknown name to cope with this. Other styles will hit the same thing.

## Main chat's look (7 Dec), to fix before the owner sees it
- FIX: the alarm glow on the back wall is drawn as hard concentric rings and reads as a spotlight. Make it one soft ink-wash glow (or two soft bands), still the hottest spot.
- FIX: the tally's minus signs render as short hyphens ("-3"). Use a real minus "−" (U+2212) that sits at the right height in Comic Neue, or draw it.

## Fixes applied (7 Dec, fix helper)
- Glow: wall shader band stack replaced by one smooth falloff (`0.95*pow(1-smoothstep(0,R,d),1.7)`, brush-wobble kept); the canvas halo in `alarmGlow` (the visible concentric rings) is now one radial gradient. Clock face is still the hottest spot.
- Minus: Comic Neue's U+2212 rendered as a short hyphen, so the tally now draws a 9px round-capped bar before each digit (3, 5, 8). Render: 0 errors.
