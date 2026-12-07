# Round 4, Variation D: `mono_red` (7 Dec 2026, PRIVATE test)

A near-monochrome night. The world is graphite and near-black, the characters are off-white and grey, and the only colour is one red on the thing each line is about. The principle comes from Day One Films' "DISCIPLINE"; nothing of its design is used.

Files: `frame.html`, `mono_red.js`, `out/kitchen.png`, `out/hq.png`, `out/result.png`, `out/punch.png`. Last render: 4 frames, **0 console/page errors** (every label passed the fit and title-safe checks).

## The frames
1. **`kitchen` (Story 3D).**
   - A dark kitchen on a weeknight: fridge, upper cabinets, a night window, and a wall clock at 9:41 with no numerals.
   - The hero stands behind the island with his hand resting next to an open box of glazed rings, which is the temptation in reach. He side-eyes the phone lying face up on the counter. Its screen is the only red, and it throws a red glow on the counter.
   - Top right, over a soft dark scrim: a red Inter eyebrow "CHECK-IN · 9:41 PM", then off-white Garamond "What are you **craving?** / What are you **resisting?**" with the key words at weight 600. A red hairline leader runs down to the phone and ends in a ringed dot.
   - Weekday props: a work badge on a lanyard dropped on the counter, and a glass of water.
2. **`hq` (Mechanism 3D, inside the head).**
   - A dark void stage under one overhead spot. Far back, one faint chalk dome stands for the inside of the skull.
   - Chalk marks on the floor: a dashed centre line and two end marks.
   - The hero (WILLPOWER) stands relaxed in the spot, holding the rope loosely at his hip. The rope sags to the floor and lies slack across the centre line. Its centre flag lies on the line, unmoved.
   - At the far end, the frayed rope end sits in a red pool of light next to two empty chalk footprints where the other puller should stand.
   - Labels: Inter tracked caps "WILLPOWER" / "DESIRE".
3. **`result` (Notebook 2D).**
   - A graphite page under a lamp falloff on a near-black desk.
   - Eyebrow "THE RESULT · EVERYDAY TEMPTATIONS", then the Garamond headline "The highest in self-control reported", then a chalk rule.
   - A legend, then three rows: **Weaker** desires / **Less** inner conflict / **Less** resistance.
   - Chalk bars: grey for low self-control, red for high self-control (red appears only on that series).
   - A source line says the bars show the direction, not measured values. No numbers.
   - Prop: a chalk stick and its dust at the page edge.
4. **`punch` (the void).**
   - Almost black. The hero stands in a tight spot with his hands in his pockets. The rope lies neatly coiled on the floor beside him, not held.
   - Right side: muted Garamond "They weren't winning the fight." over larger off-white "They were somehow / **never in it.**", with "never in it." in red.

## Palette and light
- Void `#0A0A0C`, black `#111114`, graphite `#1C1D21` / `#26272C`, wall `#2A2B30`, slate `#3A3C42` (counter top `#4A4B51`), grey `#6A6B70`, stone `#9A968F`, chalk `#C8C4BC`, off-white `#ECE8DF`, hero top `#2E2F35`, legs `#1A1B1F`.
- **Red `#C7362C`** (phone screen `#D23A2F`).
- The 3D edge ink is `#070709` at 85%: dark on dark, so it stays quiet.
- Light: one motivated key per set, with falloff into darkness and three flat tones by facing.
  - Kitchen: a pendant lamp over the island, plus the phone's red glow.
  - Void: an overhead spot pool, plus a red glow at the desire end (switched off in the punch).
- The ambient light is low. Grain sits at 10% overlay, and there is a vignette.

## The hero
- An off-white round head with grey shading on the side away from the light, outlined in a stone hand line.
- **The crown curl** is the only identity mark: a stem plus one spiral turn, off-white with a stone edge.
- Face: dot eyes with lid lines (half-lidded), short straight brows, a mouth line. Deadpan in every frame: a side-eye in the kitchen, calm in the hq and the punch.
- A graphite top and dark trousers, outlined with a heavier hand-drawn chalk-white line (6 px design) so the body reads on the dark.
- Adult proportions: the head is about 1/5 of the height.
- A flat, unlit standee turned to the camera (copied from round 3's `sprite()`). No brain mascot.

## Metaphors
- The phone check-in is the only red thing in a grey room: the interruption is the story.
- A tug of war with nobody on the other end: a slack rope, empty chalk footprints, an unmoved centre flag.
- In the punch, the rope is coiled and put away: he isn't in the fight.

## What works and what doesn't
- **Works:** the one-red rule makes every frame's first read obvious at 600 px (the phone, the red end, the red series, the red "never in it"). The mood is adult and cinematic, the type is clean, and the curl keeps the hero recognisable without colour.
- **Weaker:**
  - (Fixed in pass 1) The hq's red end was small at 600 px and the footprints were thin.
  - The kitchen's key-word weight (600 vs 400) is subtle on dark.
  - The world is very dark overall. This is on purpose, but it is close to the limit for phone viewing.

## Taste calls for the owner
- Should the kitchen's key words get a thin red rule too, or stay as weight only? I kept them as weight only, so red stays on the check-in itself.
- Is the hero's head shading (a half-moon of grey) too graphic? A softer gradient is possible.
- (Done in pass 1: the hq is now restaged closer on the empty end.)
- Is the result page's lamp and erasure texture enough "notebook", or should it be a plain graphite card?

## Fix pass 1 (7 Dec 2026): 4 frames re-rendered, 0 console/page errors
- FIXED: **hq restaged around the desire end.** The camera is now low and to the right (`setCam(2.5, 1.8, 4.25 → 1.2, 0.5, 0.3)`, fov 42, about 17° down, so no top view). The desire end is the foreground: a two-loop slack coil about 0.7 m across (`HQE`, `ropeHQ`) with a frayed tip sits in a bigger red pool (`uGr` 1.75). Two empty chalk shoe prints (forefoot + heel, 1.5x, toes toward the rope) sit behind it. The hero and WILLPOWER stay at top left, smaller than before but readable. The floor texture is now 4096 px, so the chalk stays sharp up close. At 600 px the red coil is the first read.
- FIXED: **punch arms.** The hands-in-pockets arms are now drawn in front of the torso. The shoulders are soft, the elbows bend out and a little back, and the forearms run into side-pocket slits that hide the wrists.
- FIXED: **result erasure smudges** are about half the size and half the opacity.
- FIXED: **kitchen donuts.** Each one is now a darker dough ring, a dark hole, a pale glaze on top, and a thin unlit glaze highlight arc, all in grey. Red is still only on the phone.

## Known faults (left)
- The hq hero is now about 150 px tall at 600 px wide, so his face is small and the mood sits in his body. If the owner wants him bigger, the cost is a smaller coil.
- DRAW (minor): at 600 px the donuts read as glazed rings more than as obvious donuts. Grey sprinkles or a drip edge on the glaze would settle it.
- The world is still very dark overall (on purpose, near the limit for phone viewing).
