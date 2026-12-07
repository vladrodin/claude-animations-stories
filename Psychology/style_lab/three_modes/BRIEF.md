# Style lab round 3: the three modes (stills only), 7 Dec 2026

PRIVATE test on PsychToons' "Psychology of Discipline" (never published). Owner decision this tests: `../../HANDOFF.md`, section "Decided 7 Dec: the explainer's visual language". Locked look: `../../STYLE.md` (source of truth, read it in full).

## The stretch (word for word, from the transcript)
> In 2012, a team of psychologists led by Wilhelm Hofmann and Roy Baumeister ran a study where they interrupted people throughout their normal day and asked what they were craving and what they were resisting. If discipline were about willpower, the most disciplined people should have been the ones resisting the hardest and the most often. They found the exact opposite. The people who scored highest in self-control reported weaker desires, less inner conflict, and less resistance overall. They weren't winning the fight. They were somehow never in it.

Which line each frame carries:
| Frame | Mode | Line |
|---|---|---|
| `story_A` | Story 3D | "interrupted people throughout their normal day and asked what they were craving and what they were resisting" |
| `dive_1..3` | transition | (between "…resisting." and "If discipline were about willpower") |
| `hq_wide`, `hq_close` | Mechanism 3D | "the most disciplined people should have been the ones resisting the hardest…" → "They weren't winning the fight. They were somehow never in it." |
| `note_study` | Notebook 2D | "In 2012, a team of psychologists led by Wilhelm Hofmann and Roy Baumeister ran a study…" |
| `note_result` | Notebook 2D | "reported weaker desires, less inner conflict, and less resistance overall" |

## Folders (one per helper, each with `frame.html` + its own js + `notes.md` + `out/`)
- `story/` → `out/story_A.png`, `out/dive_1.png`, `out/dive_2.png`
- `hq/` → `out/hq_wide.png`, `out/hq_close.png`, `out/dive_3.png`
- `notebook/` → `out/note_study.png`, `out/note_result.png`

Pages follow `../shoot.py`'s contract (`window.FRAMES`, `window.renderFrame(name)`, `<canvas id="c" 1920x1080>`). Render from `Animation/`:
`bash _shared/toolkit/turn.sh .venv/bin/python 2D/Psychology/style_lab/shoot.py 2D/Psychology/style_lab/three_modes/<folder>/frame.html`
(check `turn.sh`'s header for its exact usage first). Zero console/page errors is required.

## Reference code (copy from it, don't import across folders)
- `../../test1_discipline/scene.js` + `index.html`: the locked look in code. Palette `PAL`, the `wash` material, the ink edge pass (`inkMat`, id/normal targets), DOF + indigo haze (`dofMat`, `render3D`), grain, `inkLine`, `drawFace`, the hero rig (`buildSleeper`, T-shirt sleeves with hem bands), `drawBrain` (the brain bookkeeper), `tally`, `burst`. Import map for three.js: `../../../Billion Counter/kit_b/vendor/three/three.module.js` (fix the relative depth for your folder). Font: `_shared/fonts/ComicNeue-Bold.ttf` as `InkHand`.
- `../stick_flat/stick.js` + `frame.html`: the reference still page (a still-only page shaped for shoot.py).
- Billion Counter's ideas (read by name only, don't copy their 2D kit): `2D/Billion Counter/kit_b/popup3d.mjs` (`standee({flat:true})` + `billboard`: an unlit MeshBasicMaterial sprite, alphaTest, so the 2D drawing keeps its exact colours), `stage3d.js` `presenter3D` (the host redrawn into his canvas every frame), `depth.js` header (2D depth: stacked sheets at different lifts, warm soft drop shadow away from the light `rgba(74,46,24,0.3)`, a pale lip on the lit edge, far sheets a little soft).

## House rules for every frame
- STYLE.md palette exactly. Accent `#FF5B2B` only on the ONE thing the frame is about.
- Hero: oversized round peach head, dark mop with pointed fringe + one springy crown curl, yellow T-shirt (real T-shirt sleeves with hem bands, crew neck), thin ink stick limbs, round hands. Wide shot: mood in the body; close shot: the face.
- Characters (hero, brain) are always 2D in look. In 3D sets the brain is a flat unlit sprite turned to the camera, same 2D colours and ink line, NO cardboard look (no thickness, no paper shading, no lit edge).
- Every new set has at least one prop that tells the story without words.
- All lettering Comic Neue Bold, square to the camera, sharp (draw it in the 2D overlay or on a camera-facing card, never on a slanted surface). Minus signs as drawn bars.
- Numbers stay 2D. No top views (no camera looking down more than ~35°).
- A cue is the first read of its frame and reads at 600 px wide.
- Look at images ONLY with `.venv/bin/python _shared/toolkit/look.py` from `Animation/` (`small` / `sheet` for layout, `crop` for detail). Check every frame at 600 px (`small … --w 600`) and with full-size crops of faces, hands, lettering.
- No video renders. Stills only.
- Budget: aim under ~120K context; batch edits; one look at all your frames per round.

## When done
Write `notes.md` in your folder: what you drew, what works, what doesn't, open taste calls for the owner, anything you invented (props, gags). Labelled list of known faults (`FIX:` mechanical / `DRAW:` a shape to redraw), or "none".
