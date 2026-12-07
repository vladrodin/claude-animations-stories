# Style lab round 4: grown-up variations of the WHOLE look (stills only), 7 Dec 2026

PRIVATE test on PsychToons' "Psychology of Discipline" (never published). The owner on round 3 (`../three_modes/compare.jpg`):
> "It's too colourful and feels like it's been made for kids… I was talking about the general feel."

They want several grown-up, professional variations of the whole look: colour, characters, gags, mood, and then the cues. Read `REFERENCES.md` (this folder) first: its §4 lists the shared principles. Then read your own variation's section below.

## The moments (4 stills per variation, the same in every variation)
The narration (word for word, the voice leads; on-screen words must be the narration's):
> In 2012, a team of psychologists led by Wilhelm Hofmann and Roy Baumeister ran a study where they interrupted people throughout their normal day and asked what they were craving and what they were resisting. If discipline were about willpower, the most disciplined people should have been the ones resisting the hardest and the most often. They found the exact opposite. The people who scored highest in self-control reported weaker desires, less inner conflict, and less resistance overall. They weren't winning the fight. They were somehow never in it.

| Frame name | Mode | Line | What it must say |
|---|---|---|---|
| `kitchen` | Story 3D | "...interrupted people throughout their normal day and asked what they were craving and what they were resisting" | An ordinary weekday moment, a temptation in reach, and the phone interrupting with a check-in: **craving / resisting**. |
| `hq` | Mechanism 3D (inside the head) | "the most disciplined people should have been the ones resisting the hardest" → "never in it" | The tug of war of willpower vs desire, where **nobody is pulling on the desire side**: the fight isn't happening. |
| `result` | Notebook 2D | "reported weaker desires, less inner conflict, and less resistance overall" | Three rows: **weaker** desires / **less** inner conflict / **less** resistance, high self-control vs low. No numbers invented. |
| `punch` | any | "They weren't winning the fight. They were somehow never in it." | The line lands: a staged image + the words "never in it" as the key. |

Round 3's three-mode STRUCTURE stays (Story / Mechanism / Notebook): only the look changes. Round 3's versions of these moments: `../three_modes/story/out/story_A.png`, `../three_modes/hq/out/hq_wide.png` + `hq_close.png`, `../three_modes/notebook/out/note_result.png`. Use them for staging ideas and to see what to move away from.

## House rules (every frame)
- **Grown-up:** muted, deep palette, mostly neutrals + 1-2 accents. The accent marks only the ONE thing the frame is about. Moody, motivated light (a window, a lamp, a phone glow, a spotlight) with falloff. Deadpan acting: no pink cheeks, no big sparkly pupils, no "o" mouths, no cookie gremlins, no cute bean teams. Staged, clever metaphors instead of gags.
- **Type: Editorial** (`../three_modes/labels_pro/`, read its `notes.md` "Direction 1" and copy `label()` + the fit check from `labels_pro.js`): EB Garamond (titles, the punch line) + Inter (labels, citations, tracked-caps eyebrows). Local OFL fonts, `@font-face` exactly as in `../three_modes/labels_pro/frame.html` (your folder has the same depth, so the relative paths are the same). No Comic Neue anywhere, including signs baked into the 3D world. Key word: weight, the accent colour or a thin rule; never a block, a glow or a stamp.
- **Text is square to the camera and sharp:** drawn in the 2D overlay or on an unlit camera-facing card, drawn after any blur. Never on a slanted surface.
- **Numbers stay 2D. No top views** (the camera never looks down more than ~35°).
- A cue is the first read of its frame and reads at 600 px wide. Faces under ~160 px are unreadable: in wides, put the mood in the body.
- **Characters are 2D in look**, standing in the 3D world as flat, unlit sprites turned to the camera about the vertical axis (round 3's `hq.js` `sprite()` / Billion Counter's flat standee idea), or drawn in the overlay. No cardboard look.
- Every set has at least one prop that tells the story without words.
- **Don't copy reference characters** (no blue hoodie with drawstrings, no Day One Films head): take the principles only.

## Code and rendering
- Your folder: `round4/<your name>/` with `frame.html`, one js, `notes.md`, `out/`. Same depth as `../three_modes/<x>/`, so the import map and font paths in `../three_modes/story/frame.html` and `labels_pro/frame.html` work as they are.
- **Reuse (copy, don't import across folders):** `../three_modes/story/story.js` (kitchen set, wash material, ink edge pass, DOF + haze, grain, face), `../three_modes/hq/hq.js` (hall, rope rig, `card()`, `sprite()`), `../three_modes/notebook/notebook.js` (2D depth sheets, paper, the result chart), `../three_modes/labels_pro/labels_pro.js` (`label()`, fit check, Editorial type), `../../test1_discipline/scene.js` (the hero rig, `drawBrain`). Change palettes, light, line, characters and props freely: that is the point.
- **The page contract** (`../shoot.py` header): `window.FRAMES = ['kitchen','hq','result','punch']` (+ any alt frames), `async window.renderFrame(name)`, `<canvas id="c" width="1920" height="1080">`.
- **Render** from `Animation/` (the heavy-job lock, one browser at a time across sessions):
  `bash _shared/toolkit/turn.sh .venv/bin/python 2D/Psychology/style_lab/shoot.py 2D/Psychology/style_lab/round4/<name>/frame.html [frame ...]`
  Zero console/page errors is required (the fit check logs errors).
- **Look at images ONLY with** `.venv/bin/python _shared/toolkit/look.py` from `Animation/`: `sheet` (all your frames in one picture) at `--w 1200` for a first look, `small … --w 600` for the phone-size check of each frame, `crop` for faces, hands, lettering. Never open a raw 1920 PNG.
- **Budget:** aim under ~120K context. Read only what you need (grep the reused files by function name), batch your edits, look at all your frames in one sheet per round. 2-3 render rounds should be enough.
- No video renders. Stills only. Commit nothing.

## When done
Write `round4/<name>/notes.md`:
- what you drew, frame by frame;
- the palette (hex values) and the light;
- the character design;
- the metaphors;
- what works and what doesn't;
- taste calls for the owner;
- known faults, labelled `FIX:` (mechanical) / `DRAW:` (a shape to redraw), or "none".

Reply with 5 lines at most: the frame paths, the error count, and the one thing you're least sure of.

---

## Variation A: `ink_night` (simple black stick figure in a 3D world, IFOLOGY-like principles)
- **Hero:** our own simple black stick figure: a solid black round head (no ink outline inside it, a thin rim light on its edge), two cream almond eyes with half lids, a thin cream mouth line, black stick limbs and round black hands. One flat garment in ONE muted colour that is ours: a deep ochre/rust work jacket or overshirt, NOT a blue hoodie. Adult deadpan acting.
- **World:** the 3D kitchen at dusk/evening (not lunch): deep indigo-slate base, warm practical light (pendant lamp over the table, the phone's glow on his face), real falloff and cast light. The world is desaturated; only the jacket and the accent carry colour.
- **No brain mascot.** Mechanism (`hq`): the inside of the head as a dark industrial space (a hangar or warehouse, concrete, one hanging lamp). The rope is anchored and taut on the willpower side, held calmly by a few black stick figures in the same style (or one), and runs into the dark: on the desire side, the rope lies coiled on an empty floor under the only bright lamp, nobody there. Signs are Editorial plates on posts or hanging cards.
- **Result:** a dark notebook: a charcoal page or a black card on a desk under the lamp, cream lines and type, one accent series.
- **Punch:** your call: e.g. the empty end of the rope in its pool of light, with the line in EB Garamond.
- **Accent:** one warm one (e.g. a desaturated amber or a red-orange); the phone glow may share it.

## Variation B: `deep_ink` (our own look grown up, WITH the identity)
- Keep the identity marks and grow them up: **the hero keeps the crown curl and the yellow T-shirt**, but with adult proportions (the head about 1/4 of the height, not the round giant head), a calmer face (no cheeks, small eyes, real brows), a slimmer real T-shirt. The yellow is the frame's ONLY saturated colour, muted toward ochre (try `#D9A93A`), and it doubles as the hero's mark.
- **The brain mascot stays, grown up:** muted dusty rose, slimmer outline, deadpan eyes, no pencil-cute pose; it presents like a dry narrator or a lecturer (a pointer, a clipboard). **Also render `hq_nobrain`**: the same shot without the mascot, so the owner can compare.
- **Palette:** deep ink navy / slate / warm stone / bone paper, plus the ochre and one cool accent at most. The plum ink outline stays but thinner and steadier (less wobble).
- **Light:** late-afternoon raking window light in the kitchen, long shadows; Brain HQ is a dim archive or a lecture hall lit by one warm pool.
- **Gags → metaphors:** e.g. the donut becomes a pastry under a glass dome; HQ: a rope tied to a cleat on a wall, its other end lying slack under a spotlight.

## Variation C: `quiet_figure` (our own look grown up, WITHOUT the identity)
- **No curl, no yellow T-shirt, no brain mascot.** An anonymous adult figure: adult proportions, a simple pale head with no hair or with a minimal shape, a minimal face (two dots or short lines, used sparingly), a charcoal knit or a coat. Calm, slightly melancholic: The New Yorker / an architecture-model mood.
- **Palette:** bone, stone, warm grey, charcoal, one rust accent `#C4532D` (the Editorial accent). Soft north light, long soft shadows, a lot of negative space. The ink line very fine or gone (flat tones and shadow shapes do the drawing); your call, explain it.
- **Mechanism without a mascot:** the mind as an empty theatre or stage: a rope across a bare stage, the willpower side tied off to a cleat, the desire side under a spotlight with nobody in it. The figure may stand in the wings.
- **Result:** a clean editorial chart on paper (a magazine page, not a school notebook).
- **Punch:** the quietest frame of the round: lots of space, the line in EB Garamond.

## Variation D: `mono_red` (near-monochrome night, one red, the hero's curl as the only identity mark)
- **Principle from Day One Films' "DISCIPLINE"** (see REFERENCES §2), not its design: a near-black / graphite world, off-white and grey characters, and the ONLY colour is red on the thing the line is about (the phone check-in, the slack end of the rope, the key word).
- **Hero:** an off-white round head with grey shading, **with our crown curl** (identity kept), no yellow T-shirt (a graphite top), simple adult face lines (brows, eyes as dots, mouth line), a slightly heavier hand-drawn grey-white line. **No brain mascot.**
- **Mechanism:** inside the head as a dark void/stage: chalk-grey line drawing of the rig, the slack desire end lit red.
- **Result:** white chalk on a graphite page; red only on the HIGH self-control series.
- **Punch:** almost black, the words in off-white EB Garamond, "never in it" in red.
