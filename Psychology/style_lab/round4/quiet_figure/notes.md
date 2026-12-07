# Round 4, Variation C: `quiet_figure` (7 Dec 2026, PRIVATE test)

Files: `frame.html`, `quiet_figure.js`, `out/kitchen.png`, `out/hq.png`, `out/result.png`, `out/punch.png`.
Render: 0 console or page errors. Every label went through `label()` and its fit check, with the title-safe panel on.

## Frame by frame
- **kitchen** (Story 3D): a weekday at 3:10 pm. A bare kitchen with a tall window, and grey overcast light falls across the table with the window's cross-shaped shadow.
  - The figure sits behind the table with its arms folded on it, head down, looking at the phone.
  - A slice of chocolate cake sits on a plate within reach, with the fork laid down unused.
  - The phone lies face up and glows, with a rust notification bar on its screen.
  - The check-in card is typeset square to the camera over the empty wall: rust eyebrow "CHECK-IN", then Garamond "What are you **craving?** / What are you **resisting?**", with the two key words in rust 600.
  - A hairline leader drops from the card to a ringed rust dot just above the phone.
- **hq** (Mechanism 3D): the mind as an empty theatre.
  - The set: black proscenium, black legs, a pleated back curtain, worn stage boards.
  - On the willpower side the rope is tied off to a cleat on a black pole in the wings. It hangs slack, runs across the bare stage, and lies coiled under the only light, a soft-edged top special with a faint beam.
  - In the pool sits an actor's **spike mark**, an X of rust tape, and nobody stands on it.
  - The figure waits in the wings, almost in the dark; only the spot's spill finds one edge.
  - "WILLPOWER" (with a hairline to the cleat) and "DESIRE" are Inter 600 caps, tracked, typeset over the film.
- **result** (Notebook 2D): a magazine page on a stone desk, with a soft page shadow and a spine shade on the left.
  - Grey eyebrow "FIGURE 1 · EVERYDAY TEMPTATIONS", then the Garamond headline "The people who scored highest in self-control reported", then a hairline and a legend.
  - Three rows in the narration's words: **Weaker** desires / **Less** inner conflict / **Less** resistance overall. The first word of each is weight 650, not colour.
  - Warm-grey bars are low self-control and rust bars are high. There are no numbers.
  - The source line says the bars show direction, not measured values.
  - A spot illustration of the figure stands in the right margin, New Yorker style.
- **punch**: the quietest frame. A pale seamless cove (a photo-studio sweep). The figure stands with hands in pockets, looking down at a coiled rope on the floor that nobody holds. A low key light from the left throws its shadow long across the floor to the right.
  - Top left, Garamond: "They weren't winning the fight." (50 px, muted).
  - Below it: "They were somehow **never in it.**" (92 px), with "never in it." in rust 600.

## Palette and light
- Neutrals:
  - Bone `#ECE6DC`; paper `#F3EEE6`; kitchen wall `#E7E1D7`; cove `#E2DCD2`.
  - Stone `#C8BFB3`; chart low bars `#C9C0B5`; warm grey `#9E958B`; floor `#A59D93`; table `#A3968A`.
  - Charcoal `#3A3734`; ink `#2A2725`; deep `#1E1C1B`; theatre black `#1A1918`; stage boards `#4B4642`.
- Figure: head `#E6DED2`, head shade `#C4BAAD`, knit `#3E3B38` / `#2D2B29`, trousers `#57524D` / `#45413D`, shoes `#232120`.
- The rope is hemp `#B5A994`, kept neutral on purpose.
- **One accent: rust `#C4532D`.** It marks only the frame's subject:
  - kitchen: the check-in (phone bar, dot, key words);
  - hq: the empty spike mark;
  - result: the high self-control bars;
  - punch: "never in it."
- Light, by frame:
  - kitchen: overcast north light through the window (directional, VSM soft shadows), a cool sky fill and a faint bounce.
  - hq: one warm-white top special with almost no ambient, plus a faint cool work light from the left wing.
  - punch: a low key light from the left (about 20°) for the long soft shadow, under a high, even bone fill.
  - Every frame has a light vignette and a 6–8% grain.

## Line: none (taste call, explained)
There is no ink line anywhere.
- Flat tones plus real cast shadows do the drawing. The window cross on the table, the figure's shadow and the slack rope's shadow are what make it read as a considered "architecture model" world, not a cartoon.
- A line would pull it back toward the round-3 sticker look.
- Characters have two flat tones per part: the shade crescent sits on the side away from the key light, and a thin lit edge is used only in the dark theatre.

## The character
- Anonymous adult, about 7 heads tall, with no hair, no curl and no brain mascot.
- Head: a pale egg with an ear on the far side and a small nose on the silhouette in 3/4 view. Two dot eyes, or two short lowered lids when looking down. No cheeks, no brows. A mouth line exists in code but is off in all four frames.
- Clothes: a charcoal crew-neck knit with a ribbed hem, warm-grey trousers, dark shoes.
- Acting is in the body: arms folded on the table (holding still), hands in pockets (not engaged), head lowered.
- It is a flat standee turned to the camera, and its cast shadow comes from an invisible copy of itself turned to face the light. That is why the shadows have the true silhouette.

## Metaphors
- kitchen: arms folded beside the cake. The body is already "resisting" when the phone asks.
- hq: a rope tied off and left slack is a fight nobody is in. The spike mark is the actor's place, lit and empty. The figure is offstage on purpose.
- punch: the same rope, coiled at someone's feet, untouched.
- The rope links three of the four frames.

## What works / what doesn't
- **Works:**
  - It reads as grown-up and calm.
  - Each frame has one rust thing, and it is always the first or second read.
  - The type is crisp and square to the camera.
  - The punch has a lot of space and the long shadow does the mood.
  - At 600 px all four cues read: the card, the lit empty pool, the rows and bars, "never in it."
- **Doesn't (yet):**
  - The faces are tiny everywhere (max ~110 px), so expression is almost nil. That is intended (mood in the body), but the figure can feel like a mannequin.
  - The theatre's lower third is near-black (the apron and the house).
  - The kitchen's dark counter and kettle on the right are a bit heavy against the bone wall.

## Taste calls for the owner
1. Is the egg head with no hair too blank or too mannequin-like? The alternative is a minimal flat cap of dark hair.
2. (Done in the fix pass: the ambient is lifted and the camera is closer.) Is the theatre now light enough?
3. Is the spike mark too subtle as the hq accent? The alternative is a rust rope end.
4. In the kitchen, both "craving" and "resisting" are rust. That is two key words, because the line is about both.
5. The chart bars are illustrative. The source line says so, and it must stay if this ships.
6. The citation is 21 px (broadcast scale), so judge it at full size.

## Fix pass (7 Dec 2026)
Render: 0 console or page errors. Checked all four frames in one sheet at 600 px per frame, plus full-size crops of the phone, the legs and the cleat.
- **Fixed, hq (too dark):** the ambient is lifted (hemi `#8C857C`/`#3A3532` at 0.78, work light 0.24 → 0.42, a faint front house fill). At 600 px the boards, the curtain, the whole rope from cleat to coil and the figure now read, and the one warm spot still rules. The camera is closer (fov 31 → 27, re-aimed), the figure is brighter (k 0.86) and stands at x −3.5, and the spot moved to x 1.95 so it all fits. The rope is a little thicker.
- **Fixed, hq (cleat):** a bigger pale-metal cleat with horizontal horns and a thicker figure-8 wrap. The WILLPOWER hairline now runs down to a cream ringed dot on the cleat.
- **Fixed, kitchen (phone):** the phone is 1.45× bigger and turned a bit more toward the camera. Its screen is bolder (a big rust bar with two light lines). A soft, rust-tinted glow lies flat on the table around it, replacing the white blob. The check-in leader now ends in the ringed dot on the phone's far edge.
- **Fixed, kitchen (DRAW, legs):** the seated legs are a separate standee (`seatedLegs()`), about 0.36 m in front of the body. Just under the table edge it shows the thighs' lit, foreshortened tops and the knees, and the shins drop from the knees to the floor further forward than the seat.
- **Fixed, kitchen (chair):** the chair is lighter (`#7A6F66`), wider and taller. Its top rail now shows clearly past both shoulders, and a lower rail was added.

## Known faults (after the fix pass)
- `DRAW:` kitchen: the knees read, but modestly. Only a thin band of thigh shows under the table edge, and the shins are long and flat; the shoes sit right at the frame's bottom edge. If it must read more clearly, crossed ankles or a lower camera would help.
- `FIX:` kitchen: the ringed dot sits over the phone's rust bar. It reads as "this", but a 2-3 px lift would keep the bar clean.
- Taste: hq's lower third (the house) is still dark. That is now the theatre mood, not a lost read.
- Not done: no animation or video (stills only, as briefed). Nothing is committed.
