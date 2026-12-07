# mono_red v2: meaning colours (style lab round 4, 7 Dec 2026). PRIVATE test, never published.

This is v1 (`../mono_red/`, left untouched) plus the meaning system from `../COLOUR.md`. The look, the hero, the sets, the cameras, the type and the label fit check are all the same as v1. Read v1's `notes.md` for the base design.

Frames, in `out/`: `kitchen.png`, `hq.png`, `result.png`, `punch.png`, plus the optional `punch_red.png` (the same punch with a red "never in it." for comparison). Render: turn.sh + shoot.py, **0 console/page errors**, every label passes the fit check.

## Final meaning colours
Luma is the sRGB grey value (0-255) of the Rec.709 luminance, the same maths cvd_check.py uses for its greyscale view. The deut and prot columns give the same grey value after the Machado 2009 simulation.

| Meaning | Hex | Luma | Deut luma | Prot luma | HSV sat. | Second cue |
|---|---|---|---|---|---|---|
| Amber: ambiguous / it depends | `#E8BC5C` | **194** | 198 | 187 | 0.60 | a "?" (badge + phone screen), the CHECK-IN eyebrow |
| Green (blue-leaning): right / works | `#45B898` | **165** | 160 | 172 | 0.63 | a drawn ✓, "never in it", the solid bars |
| Red: wrong / the trap | `#C93B2C` | **110** | 121 | 91 | 0.78 | a drawn ✗, a strike-through, the word "craving?", the hatched bars |
| Green, full saturation (punch key words only) | `#2CD49C` | 188 | 181 | 196 | 0.79 | a thin green rule under the words |
| Red, full saturation (punch_red key words only) | `#E8402A` | 126 | 139 | 103 | 0.82 | a thin red rule under the words |

- The ladder holds in all three views: amber > green > red, with gaps of about 30 and 55 luma (deut: 38 / 39; prot: 15 / 81). Graphite sits at 29-39, so even the red stands clear of the base.
- Moves from the brief's starting values:
  - The red is a little darker (`#D6402F` 118 → 110), which widens the gap to green under deuteranopia (130 vs 151 → 121 vs 160).
  - The green is a little lighter (`#3FAE8C` 156 → 165).
  - The amber is lighter and softer (`#E3A33B` 175 → 194). At 175, amber and green were only 3-6 luma apart under protanopia.
- In the kitchen, the donut glaze 3D base is `#9E3127`. The lamp adds light, so the lit glaze lands near the system red.
- The ✓ and ✗ are drawn with `mark()`: hand strokes made with `handLine`, never font glyphs. The "?" is a glyph: it is a punctuation mark, which the brief allows.

## Frame by frame
- **kitchen.** The phone's screen is amber with a dark "?" on it, and it throws an amber glow (`Gc 1.95/1.35/0.60`, radius 0.72) onto the counter. An amber ring badge with a "?" hangs on the leader line straight above the phone. The eyebrow "CHECK-IN · 9:41 PM" is amber. The three donut glazes are red, and the word **craving?** is red to match them (the word is the red's second cue). **resisting?** stays off-white in the heavier weight. The world is otherwise unchanged and neutral.
- **hq.** The v1 camera is unchanged: low and to the right, about 17° down, no top view.
  - **The empty desire end is green.** The slack coil, the frayed tip and the empty chalk footprints sit in a green pool of light (`Gc 0.62/2.1/1.5`). Under the end: "DESIRE" in muted caps, then **"never in it"** in green Garamond with a large drawn green ✓.
  - **The wrong model is red, up in the dark of the head.** It is a faded red chalk diagram at the upper right: two pullers leaning back on a taut rope, with strain ticks, a centre flag and a ground line. A thick red ✗ is drawn across the whole picture, captioned "WILLPOWER vs DESIRE".
  - At 600 px the frame reads in one look, as two zones: the crossed-out fight (top right) and the empty, green, checked end (bottom right). The hero and WILLPOWER are as in v1.
- **result.**
  - **LOW self-control bars:** red, drawn as a chalk outline with diagonal hatching, a drawn red ✗ at the end of each.
  - **HIGH self-control bars:** solid green chalk, a drawn green ✓ at the end of each.
  - **Legend:** "✗ [hatched red] Low self-control" and "✓ [solid green] High self-control".
  - **v1's problem (grey and red bars at the same luminance) is fixed three ways:** a luma gap (red pixels ≈ 85 vs green ≈ 124 measured on the frame, before the hatching was added), a texture (hatched vs solid) and the marks.
  - The row titles, the source and the disclaimer ("direction of the effect, not measured values") are unchanged.
- **punch.**
  - "They weren't ~~winning the fight.~~": a dim red hand strike runs through "winning the fight." This is the fight, in dim red, behind the answer.
  - "They were somehow **never in it.**": the key words are in full-saturation green with a thin green rule under them.
- **punch_red.** The same frame, but the key words and their rule are full-saturation red (`#E8402A`). The strike stays.

## CVD / greyscale check (cvd_check.py, all 5 frames, --w 300)
Scratch sheet: `/private/tmp/claude-502/s/741307832573/scratchpad/cvd3.jpg`.
- **kitchen.**
  - Greyscale: the donuts go dark grey, and the phone glow and badge are the lightest warm spot.
  - Deut/prot: the donuts turn dark olive-brown and the phone bright yellow.
  - Apart by lightness, and the "?" carries the amber meaning.
- **hq.**
  - Greyscale: the coil sits in a light pool, and the ghost is mid-grey lines.
  - Deut/prot: the ghost turns olive or dark olive, and the pool a light warm grey.
  - Apart by lightness, and by ✗ vs ✓ and their places in the frame (top vs bottom).
- **result.** In all three views the hatched darker bars + ✗ separate cleanly from the solid lighter bars + ✓.
- **punch.** In greyscale and deut the green key words are close in lightness to the off-white line above them (188 vs ~230). The thin rule underneath keeps them marked as the key.
- **punch_red.** The red keys read darker than the rest in every view, and the rule marks them too.
- Result: the red, green and amber stay apart in all four views. No frame relies on hue alone.

## Taste calls for the owner
- **Punch: green vs red "never in it."** Green reads as the reveal and the answer. Red is ominous and closer to v1's mood. Compare `punch.png` and `punch_red.png`.
- **hq: is the red chalk "old model" diagram too literal?** It reads instantly, but it is a second picture in the frame. A quieter option is one ghosted, taut red rope over the real slack one, with no figures.
- **kitchen: the word "craving?" in red.** It ties the word to the red donuts, but now the label holds two meaning colours (an amber eyebrow and a red word). The alternative: keep both questions off-white and let the donuts carry the red alone. That would break the "never colour alone" rule for the donuts, unless they get a mark.
- **result: hatching on the red bars.** It looks like "crossed out", which fits "wrong". Solid red bars would look calmer but depend on lightness alone.
- **The punch strike:** it is dim red at 80% opacity. Should it be stronger, or gone?

## Known faults
- DRAW (minor): the "?" on the phone screen is heavily foreshortened (the phone lies flat), so at 600 px only the amber glow and the overlay badge read. The badge carries the cue.
- FIX (minor): in greyscale and deut, the punch's green key words are only ~40 luma darker than the off-white line above them. They are marked by the rule, not by lightness. To fix: darken the hot green to ~170 luma, or dim "They were somehow" a step.
- Carried from v1, unchanged: the hq hero is small (~150 px tall at 600 px wide). At 600 px the donuts read as glazed rings more than as obvious donuts, though the red glaze now helps. The world is very dark (on purpose).
