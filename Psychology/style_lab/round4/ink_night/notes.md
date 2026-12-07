# Round 4, variation A: `ink_night` (7 Dec 2026, PRIVATE test)

Files: `frame.html`, `ink_night.js` (one module), `out/kitchen.png`, `out/hq.png`, `out/result.png`, `out/punch.png`.
Render: 4 frames, **0 console/page errors**, 11 labels fit-checked (the kitchen card failed the title-safe check in round 1 and was moved).
Each frame was checked at 600 px wide, with full-size crops of the hero's face, the crew, the kitchen card, the plates and the chart's source line.

## Frame by frame
- **kitchen** ("...asked what they were craving and what they were resisting"):
  - An evening kitchen. Through a window on the left: a dusk skyline with a few lit windows. On the right: a counter under a warm under-cabinet strip.
  - The hero sits at the table under a pendant lamp, in his rust work jacket. One arm rests by a slice of layered cake on a plate, with the fork laid down, untouched. The other hand is by the phone, which glows amber on the table.
  - Head turned, deadpan side-eye down at the phone. The phone's glow is a thin amber crescent under his jaw; the pendant is a warm rim on top of his head.
  - The check-in is typeset over the world on a dark scrim with a thin amber edge rule: "INTERRUPTED" (Inter, tracked caps), then "What are you **craving?** / What are you **resisting?**" (Garamond, the key words in amber 600). A hairline leader runs down to a ringed dot on the phone.
- **hq** (inside the head):
  - A dark concrete hangar. On the far wall, two **half-lidded almond windows**: his eyes seen from inside, with a dim warm view out.
  - On the left, three black stick figures in slate coveralls hold the rope calmly at hip height. The rope runs from a mooring post with two turns round it, so it is taut on their side. They are deadpan: one looks at its hands, one half-asleep, the one nearest the far end side-eyes it.
  - The rope then sags to the floor and runs off into the dark. It ends coiled on the empty floor under the only bright lamp, with a visible beam and a pool of light. Nobody is there.
  - Signs: "WILLPOWER" is a hanging plate over the crew, on two cables. "DESIRE" is a plate on a steel post, the key marked by a thin amber rule. Both are dark plates with a cream hairline inset and Inter 600 tracked caps.
- **result**:
  - A charcoal card lies square to the camera on a dark walnut desk, under lamp light from the top left. On the desk: a pencil, and the phone face down at the edge (the check-in is over).
  - The card: the amber eyebrow "HOFMANN & BAUMEISTER · 2012" and the Garamond title "The people who scored highest / in self-control reported".
  - Three rows: "**weaker** desires / **less** inner conflict / **less** resistance", with the key word in cream 600 and the rest in muted cream.
  - Bars: warm grey for low self-control, amber for high. No numbers are invented. The source line says the bars show direction, not measured values.
- **punch**:
  - A low camera on the hangar floor. The coiled end of the rope sits in its pool of amber light, and its tail leads off into the dark. The crew is a faint blurred shape far back.
  - The text: "They weren't winning the fight." (Garamond 400, muted) over "They were somehow **never in it.**" (Garamond 500, with "never in it." in amber 600). A short hairline sits above.

## Palette and light
- **Base:** night indigo `#141625`; hangar clear and fog `#0E0F1A`.
- **Walls:** kitchen slate `#3A3F52`, hangar corrugated `#3A3D4A`.
- **Surfaces:** concrete `#5C5E66`, wood `#55433A` / `#3B302B`, cabinets `#3F4454`.
- **Ink and figures:** `#0C0D15` (blue-black, never pure black).
- **Type:** cream `#EDE4D3`; muted cream at 62%; hairlines at 22%.
- **Hero's colour:** a muted rust-ochre open overshirt `#6E4A30`, lit side `#8A6040`, over a dark tee `#1D1F29` (rib `#2E3140`). (Was `#7E3B26`: it read as an orange prison jumpsuit.) The crew's slate coveralls are `#2C303C` / `#3A3F4D`.
- **The one accent:** amber `#E3A043`. It marks the phone, "craving / resisting", the DESIRE rule, the desire lamp's pool, the high series, and "never in it".
- **Rims:** cool `#8E95C9` on the crew; warm `#E7B577` on the hero, from the pendant.
- **Light:** real three.js lights with shadow maps. Each scene has a dim indigo ambient fill.
  - Kitchen: a warm pendant spot (`#FFD9A6`) whose pool falls off to dark at the table edges and casts shadows; a cool directional fill from the window; a small amber point light at the phone; a faint warm under-cabinet strip.
  - Hangar: a strong amber-warm spot (`#FFC985`) over the coil (the only bright light), plus a dim cool spot on the crew and a cool wash on the back wall so the figures read.
  - Post: the ink edge pass (blue-black at 75-85% strength), depth of field, distance haze, halos on the bulbs and the phone, a vignette and grain.

## Characters
- **Design:** our own black stick figure.
  - A solid black round head with no outline inside it; its thin rim crescent sits on the side of the light.
  - Two cream almond eyes under straight half lids, with small dark pupils and no highlights; a thin cream mouth line; no cheeks and no brows.
  - Black stick limbs, round black hands, black shoes with a faint sole line.
  - One flat garment with a lit side. The hero's is an OPEN work overshirt (`figure()` `open: true`): two fronts hanging apart over a dark tee with a crew-neck rib, a real two-flap shirt collar, a button placket (buttons undone), two patch pockets. The crew keep the closed coverall (collar V, zip, pocket flaps).
  - Sleeves (`sleeve()`): cut square at the elbow with a turned-back cuff band and seam lines, never a round stump.
- **Proportions:** the head is about 1/5.5 of the standing height.
- **How they are drawn:** in metres onto unlit, camera-turned sprites (round 3's `sprite()` idea), with a cut-out id pass so the edge line traces the silhouette.
- **The hero:** the open rust-ochre overshirt over a dark tee. The crew wear slate coveralls, so the rust stays his alone.

## Metaphors
- His eyes are the hangar's far windows: we are inside his head, with no brain mascot.
- The fight is a rope tied off to a post on one side and lying coiled under a spotlight on the other: the willpower side is "holding" against nobody.
- The phone lies face down on the result desk: the interruption has passed.

## What works / what doesn't
- **Works:**
  - It reads as adult at once: a dark base, motivated pools of light, one colour of meaning.
  - The cue is the brightest thing in each frame: the phone + card, the coil under the lamp, the amber bars, "never in it".
  - The hq story reads at 600 px with no words needed.
  - Lettering is sharp and square to the camera.
- **Weaker:**
  - In the hq wide, the crew's faces are about 50 px, so their deadpan only reads in a crop. The mood has to come from the bodies: upright, slack-armed, unbothered.
  - The kitchen hero is a flat cut-out against a fully lit 3D set. That is intended (2D characters), but his arms resting on the table look slightly pasted on where the table occludes them.

## Taste calls for the owner
1. **The eye windows in the hangar:** they are clever, but they may be too literal or a bit eerie. The easy alternative is plain high clerestory windows.
2. **Crew coveralls:** slate grey (now), or the hero's rust (so they read as "parts of him")?
3. **The phone glow as a rim on his black head (an amber crescent):** keep it, or keep the head purely black with only the cool rim?
4. **Punch:** the crew is only a faint blur far back. Show them clearly as small silhouettes (more story), or not at all (quieter)?

## Known faults
Fixed (fix pass, 7 Dec):
- FIXED (`DRAW:`) The hero's garment read as an orange prison jumpsuit. Now an open work overshirt in a muted rust-ochre over a dark tee: collar flaps, button placket, tee + rib at the neck, patch pockets. Still his one colour.
- FIXED (`FIX:`) Elbow stumps in `kitchen`: sleeves now end in squared cuffs at the elbow (also on the crew).
- FIXED (`DRAW:`) The perfect-spiral coil (`buildHangar()`): now five uneven, off-centre dropped loops that ride over each other where they cross (heights from the crossings, draped), then a tail out of the pile over the outer loop to a frayed end (three splayed strands + loose fibres). Reads in `hq` and `punch`.
- FIXED (`FIX:`) The crew's hands were hidden behind the rope in `hq` (the forearms and fists didn't read at all). Each crew member now has a second flat fist sprite 4 cm in front of the rope; the body stays behind it, so the grip reads.

Left:
- `FIX:` In `hq` the frayed end sits ~20 px from the right frame edge; it reads, but a touch more room would help (shorten the tail `TE` or pan the hq camera slightly right).
- `FIX:` In `punch` the frayed end is a little soft from the depth of field; pull the focus slightly toward it if it should be sharper.
- `FIX:` The fist sprites sit in front of the rope; if this goes to video with a moving camera, re-check their alignment with the forearm ends per angle.
