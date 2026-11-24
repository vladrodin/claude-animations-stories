# Chibi round: eight variants (24 Nov 2026)

**Owner notes on round 1 (`STYLES.md`):** none of the first 8. Chibi characters only. Deadpan Doodle was the favourite, and
more options were wanted around it. Sticker Chibi was cool, but had "too much highlight". Sheets only, no video. The style
must leave room for good animation with funny or nice accents.

**What was made:** 8 chibi Kratos variants, about 2 heads tall. All 8 run on **one shared rig** and **one drawing pipeline**:
every body part is a list of points, and each style draws those points its own way. The accents go through the same pipeline,
so they always match the character's style. Each variant has a sheet with 6 moments:

| Moment | What it shows | Animation idea it proves |
|---|---|---|
| 1 IDLE | deadpan stare, lids half shut | the dry Wallace-style "hold" works in the style |
| 2 POINT + TALK | point, open mouth, "WHO'S NEXT?" bubble, smear arcs behind the arm | smears on a fast swing |
| 3 RAGE | anger vein, steam puffs, shake lines, blank white eyes, yell | stacked comedy accents |
| 4 SHOCK | jump with a stretch, "!", surprise lines, flying sweat, jump lines | squash and stretch, take |
| 5 SHRUG | big sweat drop, side glance, smirk, "..." | small reaction beats |
| 6 BONK | squash, swirl eyes, circling stars, a bump, wavy mouth | impact gag |

Files:
- `out/chibi_overview.jpg`: all 8 variants. The big image is point + talk; below it are rage, shock and bonk.
- `out/chibi_1.jpg` … `out/chibi_8.jpg`: one 6-moment sheet per variant.
- Code: `chibi.js`, `chibi.html`, `render_chibi.py`.
- Rendering took 0 credits and gave 0 page errors.

| # | Variant | What it is | Builds on |
|---|---|---|---|
| 1 | **Doodle Chibi** | Deadpan Doodle made chibi: thin line, dot eyes, stick limbs, dot hands | your favourite, nearly as is |
| 2 | **Noodle Doodle** | doodle head on rubber-hose limbs with mitten hands; arms can stretch and swing for gags | Deadpan Doodle + the most room for physical comedy |
| 3 | **Soft Sticker** | Sticker Chibi toned down: a thin warm edge instead of the thick white glow, softer ink, muted colours, eyes with pupils | Sticker Chibi without the highlight |
| 4 | **Lineless Flat** | no outlines: flat shapes, darker limbs so they read against the body | modern explainer look |
| 5 | **Marker Wobble** | thick felt-marker line that boils on 3 drawings, colour printed slightly off the line, paper grain | Deadpan Doodle, hand-made feel |
| 6 | **Notebook Pencil** | pencil doodle on ruled notebook paper: graphite line, coloured-pencil hatch fills | Deadpan Doodle, "drawn in class" feel |
| 7 | **Toy Chibi** | vinyl-toy chibi: chunky round limbs, every line a darker shade of its own fill, cheek blush, no shine | Soft Sticker, cuter |
| 8 | **Greek Doodle** | Doodle Chibi in vase colours: cream figure, black line, terracotta world, Greek-key bands | Deadpan Doodle + a Greek identity for this saga |

**Why all eight animate easily and render without trouble:**
- Flat shapes only: no blur or drop-shadow filters, and patterns are cached.
- One rig with IK arms. Hands always stay on the arms and feet on the ground.
- Accents are reusable pieces (vein, steam, sweat, stars, "!", smear, shake, jump lines). Each one is a single call, timed on
  a word.
- Squash and stretch is one number on the whole body.
- Marker Wobble's boil only needs a drawing counter.

**Note:** a still can't show Marker Wobble's boil.

**My pick:**
- **1 Doodle Chibi** or **2 Noodle Doodle** if you want what you liked, with the most room for gags.
- **8 Greek Doodle** if you want the same doodle with a look that's ours on a Greek saga.
- **3 Soft Sticker** if you want the Kino-adjacent sticker look without the glow.

Mixing is easy, because everything uses the same pipeline. For example, Doodle Chibi with noodle arms, or Greek colours on
Noodle Doodle.
