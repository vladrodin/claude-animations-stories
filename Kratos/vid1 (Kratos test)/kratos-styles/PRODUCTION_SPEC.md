# Handmade Cutout — Master Video & Script Quality Spec
*Combining Finn's `10min-story.txt` code-animation engine, `toolkit/SCRIPT_TEMPLATE.md` (R1–R14), and the strongest mechanics from `@roverexplainsthings`, `@KinoMakesSense`, `@WallaceAnimation`, and `@StoryArcadeTV` — built around our locked **#10 Handmade Cutout** (*Don't Starve* / Paper-Diorama) visual identity.*

---

## 1. Script Craft (from `SCRIPT_TEMPLATE.md` + Top Channel Retention)
* **Present tense, lived-in storytelling (R1–R3):** Tell every beat as it happens (*"Kratos is on one knee. Three barbarian spears lock onto his throat."*), never a dry Wikipedia summary. Open every beat on a picture or feeling, never a date or definition.
* **Show, never label (R5):** Never write *"he felt terrified"* or *"something changed in him."* Show his pupils shrink, sweat drop, or his hands drop to his sides.
* **Explain inside the action (R4, R13):** Any lore term, power, or motive gets explained in <=10 words right inside the action clause before it pays off.
* **Beat buttons & rhythm (R6–R7):** Mix one flowing sentence with one crisp short button (*"He doesn't get up."* / *"Nobody answers."*). Cut all padding/fillers (R14).
* **Dry asides vs. plain tragedy (R9–R12):** Allow rare dry comedic asides/visual gags (Wallace's secret weapon for 15-min watchability), **except** in tragedy — tragedy gets slow, plain sentences, silence, and zero jokes. Characters speak short quoted lines at turning points.

---

## 2. Visual Identity (#10 Handmade Cutout)
* **Exact Card #10 look:** Compact *Don't Starve* puppet proportions, sketchy charcoal ink (`#1c1714`), warm matte parchment fills (`#ebe2d3`, `#e6dccd`, `#b82c26`, `#d49c42`), pen cross-hatching, oval eyes with curved under-eye tension lines, and **clean layered cardboard drop shadows** between head, torso, arms, props, and diorama hills.
* **No AI slideshows & no muddy noise:** Every background is an EMPTY multi-layer paper diorama (clouds, far hills, midground ruins, foreground ledge) so puppets act *inside* the world.

---

## 3. Pacing, Camera & Shot Coverage (Finn + Rover + Kino)
* **Hard Pace Laws (Finn):**
  * **New place or camera angle every 2.5–4.0s** (~10–15 cuts/min; never two identical shots in a row).
  * **Something new arrives every ~2.0s:** a character entrance, expression swap, pointer tag, stamp, prop, or counter.
  * **Never hold a still >1.0s. Never have an on-screen character frozen.**
* **True Multi-Angle Coverage (Rover + Kino):**
  * Rotate deliberately across **6 shot types**: (1) Establishing Diorama Wide, (2) 3/4 Action/Dialogue Staging, (3) Extreme Eye/Face Close-Up, (4) Over-the-Shoulder (OTS) Scale Contrast, (5) Prop/Insert Close-Up (sword, chain, scroll, crown), (6) Split-Panel / Confrontation Shot.
* **Unified Camera Glide (`camP`):**
  * Every shot moves smoothly from `[zoom0, fx0, fy0]` to `[zoom1, fx1, fy1]` with ease-in-out (2–6% push or pan; deeper punch-ins on hero scenes). Plate + puppets + in-world props share the same camera transform.
* **Transitions:**
  * Hard cut on dialogue/action snaps.
  * **Push slide** (`0.24s` ease-in-out + whoosh `0.02s` before) for location moves.
  * **Paper-Splat / Ink-Wipe** (`0.20s` in / `0.20s` out) for chapter breaks.

---

## 4. Character Rigging & Acting Physics (Finn)
* **Every puppet is alive on every frame:**
  * **Breathing:** `scale = 1 + 0.009 * sin(2.3 * t)`
  * **Head nod:** `0.025 * sin(2.1 * t)` idle; faster `0.025 * sin(7t) + 0.02 * sin(11.3t)` while speaking.
  * **Seeded natural blinks:** every `2.7–4.2s` for `0.14s` (eyelids paint over eye boxes in parchment skin tone with a curved ink lash).
  * **2-Bone IK Articulated Arms:** Armless torso + code-driven 2-bone IK sleeves/forearms/hands blending smoothly over `0.3–0.5s` between poses (`down`, `rest`, `hips`, `point`, `present`, `shrug`, `up`, `chin`, `hold`, `wave`, `stop`, `cheer`, `slash`).
  * **Walks & Contact:** `|sin|` bob (2.2% height) + `±0.035 rad` rock + grounded contact-shadow ellipse under feet (no foot skating).
* **Physics Motion Primitives (No Plain Fades!):**
  * `pop` (0.30s back-ease overshoot), `spring` (`1 - e^(-6.5Δ) cos(13Δ)`), `kick` on impact (`1 + 0.1 e^(-10Δ) cos(22Δ)`), `shake` (`A e^(-8Δ) sin(61Δ)`), exits shrink with ease-in over `0.25s`.

---

## 5. World-Integrated Graphics & Cues (Finn + Wallace + Story Arcade)
* **Styled in Handmade Paper-Craft** (cream parchment cards, charcoal ink borders, red/gold wax stamps — never glossy SaaS UI or burned-in subtitles):
  * **Place / Date Cards** (top-left, pops in `0.32s`, typed letter-by-letter at `28–34 chars/s`).
  * **Pointer Tags** (ink line + dot drawn in `0.2s` → parchment/crimson pill pops at tip).
  * **Number Roll-Up Counters** (eased count-up for years, armies, kills).
  * **Red X** (two crossed ink strokes `0.11s` each on wrong ideas / defeats).
  * **Slamming Stamps** (slams `2.1x → 1.0x` in `0.14s` + impact kick + thud SFX).
  * **Speech / Thought Bubbles, `?` / `!` pops, paper puff clouds, comic speed lines, sweat drops.**

---

## 6. Voice, Audio Mix & Pre-Render QA Gate (Finn)
* **Voice-First Word Alignment (`S('exact words', fn)`):**
  * Record/generate voice first (Kokoro free or ElevenLabs `eleven_v4` at ~170–180 WPM), cut dead pauses `>0.24s` to `0.16s` (`0.5s` at chapter breaks), run `faster-whisper` for exact word timestamps. Every shot and cue anchors `0.08s` before its exact spoken word.
* **Broadcast Sound Mix:**
  * Real music beds (from `_process/2d-animation-research/sound-pack/` or Pixabay), crossfaded `3s` at big turns, ducked under voice (`30ms` attack / `0.3s` hold / `0.45s` release), swelling at chapter gaps.
  * Peak-aligned Mixkit SFX on every event (`whoosh`, `pop`, `thud`, `typewriter tick`, `red X hit`, `chain clang`, `blade slash`), `6 dB` quieter under speech.
  * **Hard Audio Gate:** Voice sits **15+ dB** over music+SFX during speech; two-pass `loudnorm` to `-14 LUFS`, true peak `-1 dB`.
* **Pre-Render Contact-Sheet QA + Motion Blur:**
  * Inspect a 2-second contact sheet before full render: zero text over faces, zero floating feet, zero black plate edges, zero 4s dead gaps, zero unintentional single-frame jumps.
  * Final render at 30 fps with **4-subframe motion blur** piped to `libx264` CRF 16–18.
