# round4/deep_ink: Variation B, our own look grown up WITH the identity (7 Dec 2026, PRIVATE)

Files: `frame.html`, `deep_ink.js`, `out/kitchen.png`, `out/hq.png`, `out/hq_nobrain.png`, `out/result.png`, `out/punch.png`.
Render (from `Animation/`): `bash _shared/toolkit/turn.sh .venv/bin/python 2D/Psychology/style_lab/shoot.py 2D/Psychology/style_lab/round4/deep_ink/frame.html`. Last run: **0 console/page errors**, every label passed the fit check.
Copied (not imported): story.js (wash material, ink edge pass, DOF + haze, grain), hq.js (`sprite()` with discard id/normal passes), and labels_pro.js lines 26-123 (`label()` + fit check, verbatim).
New in this copy:
- A general window-plane sun in the wash shader, with ONE occluder: the hero sprite's alpha. His long shadow in the sun patch is a real cast shadow, not a painted one.
- Sprites get a tint, so they sit in the scene's light.
- The ink line is thinner (edge radius 3.6 → 2.7) and steadier (wobble 2.4 → 0.8 px).

## Frame by frame
- **kitchen (Story 3D, medium shot).** A slate-blue kitchen at 4:52 PM. The low sun comes in through the back window behind him and lays a long warm parallelogram across the walnut table.
  - The hero sits with his forearms resting on the table, angled in from the elbows, his hands meeting in front of him with the fingers laced and the thumbs resting on top (fix pass, 7 Dec). He is back-lit and his shadow stretches toward us.
  - To his right, in the sun: a pastry on a bone plate under a glass dome.
  - On the front right of the table, in the shade: the phone, face up, with a cool glow.
  - The cue is an Editorial check-in card at top right: a dark navy plate, the eyebrow "CHECK-IN · 4:52 PM", then Garamond "What are you **craving?** / What are you **resisting?**" with both key words in ochre 600. A hairline leader runs down to the phone.
  - He side-eyes the phone with half lids. He does not look at the pastry.
  - Props that tell the story without words: the domed pastry (the temptation, in reach, behind glass), the clock at 4:52 (ticks only, the afternoon slump), the kettle and the mug.
- **hq (Mechanism 3D, wide).** Brain HQ as a dim archive of tall shelves fading into navy haze, with one warm spotlight.
  - The willpower end: the rope is made fast on a brass horn cleat on a stone column (a drawn plate on the column says WILLPOWER). Fix pass: the cleat is a real horn cleat now (base plate, two posts, a 0.52 m brass bar), and the rope's own end is wrapped round it in a figure eight with a short tail. The column also moved forward (z -0.95 to -0.4), nearer the camera, so the cleat reads at 600 px. hq and hq_nobrain share this set and camera.
  - It drops to the floor, lies slack across the hall, and ends in a loose coil in the only pool of light. Its free end lies out toward us.
  - DESIRE hangs on two wires over the pool, with an ochre rule as the key. Nobody is there.
  - The brain mascot stands front and centre (fix pass: moved forward to (-0.1, 0.4), scaled 1.22x), looks at us deadpan over reading glasses, and points its pointer at the empty coil. The pointer's angle is computed each render from the hand's and the coil's screen points, and the tip stops at the coil's near edge. It holds a clipboard in the other hand.
- **hq_nobrain.** The same shot with no mascot and no mascot shadow.
- **result (Notebook 2D).** A bone page lies square to the camera on a navy desk under a warm lamp, with a paper clip and a graphite pencil.
  - Text: the eyebrow "THE RESULT · HOFMANN ET AL., 2012" with an ochre tick, then Garamond "The highest in self-control reported", then a hairline and a legend.
  - Three rows: **Weaker** desires / **Less** inner conflict / **Less** resistance. Key words are 600 with an ochre rule.
  - Each row has a stone bar for low self-control and a shorter ochre bar for high.
  - The source line says the bars show the direction of the finding, not measured values. No numbers anywhere.
- **punch.** Low and close on the spotlit coil, with a navy scrim on the left. In Garamond: "They weren't winning the fight." (muted), then "They were somehow / **never in it.**" with the key in ochre 600. The rope runs in from the dark below the text.

## Palette and light
- **Neutrals:**
  - Ink navy `#1B2230` / `#263043`.
  - Slate `#4C5869` / `#3A4352` / `#6B7585`.
  - Warm stone `#8F877B` / `#B5ADA0`.
  - Bone `#ECE4D4`, paper `#EAE2D2`.
  - Walnut `#5E4636`.
  - Plum ink line `#22192B`.
- **The only saturated colour:** ochre `#D9A93A` (shade `#B0862C`, rim `#F0CC78`). It is his tee and the key everywhere: the key words, the DESIRE rule, the high bars, "never in it."
- **The one cool accent:** `#A9C2CF`, the phone's glow only.
- **Mascot:** dusty rose `#C39096` (shade `#A87C84`, folds `#8A6470`).
- **Kitchen light:** cool dim ambient plus a low warm sun (`[1.0, 0.70, 0.34]` added) through the back window. The mullions' cross shows in the patch. A small cool pool sits around the phone.
- **HQ light:** dim blue ambient and one warm pool (`[1.75, 1.40, 1.0]`, radius 1.9 m) on the coil. A soft screen-blended beam comes down from above the frame, with a vignette centred on the pool.

## Character design
- **Hero:** adult proportions. The head is about 1/4 of what we see of the seated figure, slightly long, with a narrow jaw.
  - Dark hair cap with a side-swept fringe, plus the **crown curl** (one spring, plum outline).
  - Small almond eyes with heavy half lids, short straight brows (one a touch higher: dry), a single-line nose, a level mouth. No cheeks, no highlights.
  - A slim ochre T-shirt with set-in sleeves and a V-neck seam, and real skin-tone arms.
  - Flat fills with a shade crescent on the side away from the window and a warm rim on the window side.
- **Mascot:** a slimmer outline (4.2 px), dusty rose, a few quiet fold lines.
  - Heavy-lidded eyes behind thin round reading glasses, level brows, a flat mouth.
  - Ink limbs (fix pass: heavier, 11.5-12.5 px, with a brighter warm rim), bigger mitten hands and navy shoes.
  - It presents like a lecturer with a pointer and a clipboard. No pencil, no cute pose.

## Metaphors
- **The temptation is a pastry under a glass dome:** in reach, in the light, and the hero is not looking at it.
- **The fight that isn't happening:** a rope tied off on a cleat, so willpower holds it without effort. Its other end lies slack and coiled in the spotlight, with no one on the desire side. The mascot's pointer makes it the first read.
- **The punch** returns to the empty, lit coil.

## What works
- At 600 px each frame has one clear first read: the check-in card, the empty spotlit coil, the three rows, the ochre "never in it."
- Ochre holds as the one meaning colour.
- The hero still reads as *our* hero (curl + yellow tee) but no longer as a kids' character. Nothing is cute.
- The real cast shadow and the raking patch make the kitchen feel late-afternoon and quiet.
- The mascot as a dry lecturer works better in a dim archive than the round 3 slapstick.

## What doesn't / taste calls (owner)
- **Card key colour:** both "craving?" and "resisting?" are ochre. That is the brief's two key words, but it is two accents on one card. One option is to put only "resisting?" in ochre.
- **Bars:** the bars are illustrative, direction only, as labelled. A plain words-only table (stronger/weaker, more/less) would invent nothing at all.
- **Mascot or no mascot in hq:** without the mascot the frame is quieter and more cinematic. With it, the first read is faster (the pointer) and the channel keeps a recurring narrator.
- **Back-lit hero:** his face stays readable but flat-lit, because sprites are unlit. A deeper mood would need a darker face tint with a stronger rim.
- **Kettle shape:** the counter kettle is simple and reads as "a kettle", but only just.

## Known faults
- **Fixed (7 Dec fix pass):**
  - DRAW (kitchen): the pipe-like folded forearms are now tapered forearms angled in from the elbows, with laced hands: the backs of both hands, a knuckle ridge, alternating fingers and two thumbs resting on top.
  - DRAW (hq): the mascot is bigger and nearer (about 1.6x on screen), with heavier limbs and hands. The pointer is aimed at the slack coil by computation, and the tip stops at its edge.
  - FIX (hq, hq_nobrain): the cleat is a horn cleat with a figure-eight wrap and a tail. The column sits nearer the camera, so at 600 px it reads as a cleat, not a knot. The punch frame does not show the column.
- **Left:**
  - **FIX:** The kitchen sun has only one occluder, the hero. The dome's, the mug's and the phone's shadows are soft painted ellipses, not true cast shapes, and the table does not block sun from the floor. The floor under the table is mostly out of view, so this barely shows.
  - **FIX (minor):** The cleat sits in the dim part of the hall. It reads by shape, not by contrast: the brass bar and the wrap are mid-dark against the column.
  - **FIX (minor):** In hq the mascot's clipboard and legs overlap the slack rope where it leaves the column. The rope stays continuous, but the line is busier there.
  - **FIX (minor, kitchen):** The tee's fold line ends just above the laced hands and can read as a stray stroke. It could be removed or moved up.
