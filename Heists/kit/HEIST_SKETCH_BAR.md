# Heist Sketch Quality Bar (Brink's-Mat Standard — Mandatory for ALL Heist Episodes)

Every heist episode sketch (`2D/Heists/vidN (<Name>)/animatic/`) MUST meet the Brink's-Mat `a0_open.js`–`a4_desk.js` craft standard **before Gate 1 review** (at $0 / 0 gems). Never ship a thin tripod-camera or text-card-heavy first draft.

## 1. Camera Engine & Movement (Never Tripod-Locked)
- `index.html` MUST run at native **1920×1080 HD** (`R = 1920 / 1280` on 1280×720 `flat.js` coords) and support:
  - `push: [z0, z1]` + custom `focus: [x, y]` aimed at the actual subject (not always `[640, 360]`)
  - `cam: c => ({ x, y, z, rot })` for pans, tracking shots, crane moves, and subtle dutch tilts
  - `hand: 1.5..4` for layered-sine handheld tension on suspense/heist/raid/wiretap beats
  - `whipIn: 1 | -1` for snappy whip-pan cuts across time/location jumps or comedic beats
  - Impact `shake(c, at, amt, dur)` when doors slam, trunks bounce, stamps hit, or gavels strike
  - Smooth desk `glide(c, [x0,y0,z0], [x1,y1,z1])` gliding between physical props on the desk
- **Target variety:** At least 40% of cuts use active `cam()`, `hand`, `whipIn`, impact shake, or custom off-center `focus`. Never chain 4+ identical straight-on `[1, 1.05]` cuts.

## 2. True Angle & Framing Variety (Not All Straight-On Mediums)
Mix at least 5 distinct framings inside every act:
- **Wide establishing stage** (living atmosphere: rain/mist/flicker/headlights/steam/dust)
- **Tight bust close-up** (`bust()` — big expressive head + shoulders/collar/tie/badge, blinks, eye darts, sweat, collar-tug, phone-to-ear, brow-wipe)
- **Over-the-shoulder (OTS)** (blurred dark foreground head/shoulder framing the subject or screen)
- **Low / worm's-eye or high / overhead** (puddle reflections, towering van doors, overhead vault/trunk/map)
- **Tight hand-on-prop insert** (`hand()` reaching in from off-frame to slide bills, turn a dial/key, press VCR PLAY, slap a stamp, pick up a receiver)

## 3. Zero "PowerPoint Slide-Deck" Filler
- **NEVER** use a generic white rectangle with bullet points (`cardProp`) as a shortcut when a physical prop or visual gag can tell the beat!
- Replace abstract/explainer beats with **physical animated objects on the green desk or in the scene**:
  - Live optical magnifying glass (`mag()` + `lensed()` clipping zoom) inspecting straps, locks, or fine print
  - Reaching mitten hands (`hand()`) dropping keys, sliding cash, stamping documents, flipping cards in 3D (`Math.cos(Math.PI * flip)`)
  - Raining/stacking bill piles, tipping brass scales, spinning vault timer dials, live-drawing red yarn on corkboards, invented newspaper front pages, blinking CCTV screens, pulsing payphones, Rolex/car/mansion physical cutouts
  - Reserve text cards ONLY for genuine in-world paper artifacts (a single realistic pay stub, SAR form, signed plea agreement, or federal sentencing tally — max 10–12% of cuts, always with live animation like a hand stamping or lines writing on!).

## 4. Word-Synced Choreography (`c.since('word')`)
- **NEVER** pop every tag/action blindly at `tc = 0.1s`!
- Use `c.since('word')` (against actual words in `cuts.json`) so actions, reveals, prop drops, stamps, counters, and masking-tape callouts fire on the **exact spoken word** (with a graceful fallback if a word isn't found).
- Something purposeful must **physically act or change** in every single cut — characters walk in, carry heavy loads, wipe sweat, turn heads, glance nervously, point, slide stacks, push trunk lids, scribble notes, slam gavels.

## 5. Living Atmosphere & Lighting Depth
- Every set has ambient life: flickering fluorescent strips, drifting dust motes in the desk lamp cone, mist/rain streaks, headlight beams, blinking camera LEDs, swaying palm fronds, spinning fans/clocks, soft shadows under every foot and resting prop.
- Ground every character firmly on the floor line with `shadowAt()`. Draw characters **behind** foreground counters/benches/tables whenever they sit or stand behind them.

## 6. Legal & Parallel Build Rules
- **Parallel act builders:** Always split an episode across **4 specialist act builders** (~15–20 shots each, ~25–60 KB per file, mirroring Brink's-Mat's `a1`–`a4`), never one rushed monolithic pass.
- **No invented quotes on named real people:** Silent speech bubbles (`bubble()`) are ONLY allowed on unnamed officers, FBI agents, bank tellers, depot managers, helpers, or neighbours.
- **Verify on stills + motion strips BEFORE rendering MP4:** Zero `PAGE ERRORS`, 100% cut coverage, inspect all contact sheets + multi-timestamp motion checks (`--stills`) for physics, grip, depth, and overlaps before running the 1080p render.

## 7. Readable Text Pacing & Zero-Collision Guardrails (Mandatory QA Gate)
- **Minimum cut duration (`>= 1.85s`):** `build_cuts.py` MUST enforce an intra-shot minimum cut duration (`>= 1.85s`, never moving shot start boundaries) so zero blink-and-you-miss-it `0.5s–1.2s` cuts ever ship.
- **Black cards & title cards (`>= 2.1s` total, `<= 0.35s` write-on):** Every `lf_blackCard` must finish typing in `<= 0.35s`, reveal any subtitle by `0.56s`, and hold at 100% opacity for at least **`1.6s–2.0s`** (`2.1s–2.55s` total). Never cram two full-screen cards into one short cut, and never hide a banner behind a late `c.since()` fallback on a `< 2.5s` cut.
- **Zero object/text/overlay collisions:**
  - Always inspect BOTH full-episode contact sheets (`--sheet`) AND targeted mid-line banter stills (`--stills` at every banter midpoint + every black card at `t0 + 1.0s`).
  - Keep the bottom-right banter safe zone (`x >= 980, y >= 430`) completely clear on every cut where `lf_banterOverlay` fires (or set `window._pbHideBanter = true` when the speaker is already on screen lip-syncing).
  - Always draw foreground tables, counters, and benches **after** characters standing/sitting behind them.
  - Stamp badges (`FILED`, `APPROVED`, `RED FLAG`, `UNCHECKED`, `24 CONVICTED`) into open margins — never over form text.
  - Never layer busy foreground charts/diagrams over `lf_blueprintWall` (use a clean neutral wall or `lf_dayDesk({ props: false })`).
