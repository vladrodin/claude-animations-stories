# Psychology: what differs from the 2D base (channel file)

Base rules: `_shared/rules-2d/` and the story pipeline (`_shared/story-kit/PIPELINE.md`). This file holds only this channel's own choices; where it is more specific, it wins. Every line marked (proposed) waits for the owner's answer. Live work and next steps: `HANDOFF.md`.

## Token rules (owner, 7 Dec 2026: "make them")
The shared token budget (`Animation/AGENTS.md`, loaded into every `2D/` chat by a hook) holds for Psychology too, the style lab, research, scripts and tests included, not only scene work. The 6 Psychology chats of 7 Dec used ~342M tokens (style lab + motion test ~295M, script 30M, branding 17.5M); 97% was chats re-reading their own history. Every main chat ran to 279-366K, and nearly every fix pass, fact check and search ran on Opus. So:
- **Main chat hands off at ~150K**: update `HANDOFF.md` and start a fresh chat. No exceptions for style rounds.
- **Sonnet** (`model: "sonnet"`) for fix passes with a clear list, fact checks, web/YouTube searches, fetching papers and pages, inventories, checks. **Opus** only for drawing, new looks, narration and taste calls.
- **Searches never run in the main chat**: a Sonnet helper does them and hands back only the results.
- **Draw, then fix in fresh helpers**: a draw helper lists its faults in `notes.md` and hands back; fresh fixers fix from the notes. No helper does draw-and-fix-loop in one go.
- **Images through `look.py`** (sheets and crops at the size needed), in helpers too.
- **Scenes of a video** (from vid1's sketch stage): the lean story-kit path in `2D/CLAUDE.md` (scene pack → `story-scene` helper, ~120K cap → `story-fix` helpers on Sonnet → the main chat's scenecheck and look).

## Folder layout
| Path | What |
|---|---|
| `CHANNEL.md` | this file: the channel's own rules |
| `STYLE.md` | the locked look, "Chalk Noir" (mono_red v3, locked 7 Dec 2026; replaced "Full-Colour Flat"); source of truth for every scene |
| `HANDOFF.md` | where the work stands, decisions, the exact next step |
| `channel/branding/` | logo, banner, avatar, thumbnail templates (none yet) |
| `channel/upload/` | titles, descriptions, upload packs (none yet) |
| `style_lab/` | style rounds 1-2 (five styles, then four Ink Stick variations); round 3 = `three_modes/` (stills of Story, Mechanism, Notebook and the dive-in; 7 Dec) |
| `test1_discipline/` | PRIVATE motion test on a competitor's script (v1 calm, v2 fast, v3 varied effects); never published |
| `vidN (Name)/` | one folder per video, the story-kit layout (`script.txt`, `voice/`, `animatic/`, ...), made when the first own script is picked |

## Reference channel
- PsychToons (@PsychToonsHQ). Data: `Animation/_research/psychology-explainer-check-2026-12-07.md`.
- Owner, 7 Dec: competitors' packaging is weak. We win on packaging and animation, on the topics and title formats proven to get views.
- A competitor's script is only for private tests, never published.

## Look (locked 7 Dec 2026)
- `STYLE.md` ("Chalk Noir", relocked 7 Dec after style lab round 4): a near-monochrome graphite night in real 3D.
  - Meaning colours: red = wrong, green = right, amber = open, always with a drawn ✓ / ✗ / ?.
  - The hero: an off-white round head with the crown curl (his one identity mark), adult proportions, deadpan.
  - No mascot (the brain bookkeeper is retired).
  - Every word is hand-chalked in Kalam on camera-facing surfaces in the world; never cards or slides.
- **Three modes** (owner, 7 Dec), full brief in `HANDOFF.md`:
  - **Story 3D:** the hero's life.
  - **Mechanism 3D:** each effect as a physical metaphor in a dark space "inside the head" (no presenter since 7 Dec).
  - **Results and facts:** staged as a scene, never a chart or a slide (owner, 7 Dec: "too presentational"). Real numbers are chalked on a surface in the scene.
- About one Mechanism moment a minute. Numbers stay in 2D. No top views.

## Format and narrator
- (proposed) 10-15 min a video, chapters of 1.5-3 min. Shape: cold open on a relatable moment, then the problem, the promise, the research, the mechanism, the fixes, and a callback ending.
- (proposed) Second person ("you"), present tense, warm and direct. The brain mascot never speaks; the narrator voices the explanations.
- **Owner, 7 Dec 2026 (vid1): "Try to avoid as many stats as possible. Only explain how things work and why. Also add less humour since the vibe is dark and monotone."** The voice leads with the mechanism and the reason; evidence gets one plain clause ("researchers found…"), no years, sample sizes or percentages; calm, dark, deadpan, no gags. Sources stay in each video's `facts.json` / `RESEARCH.md`. The story kit's joke-pace check (S5) does not apply here.
- Voices: **narrator = Fish Audio official voice "Adrian"** (`bf322df2096a46f18c579d0baa36f41d`; owner, 7 Dec 2026, picked from a Fish audition over 7 Kokoro voices). Model **S3 Pro** (owner, 7 Dec: "Use the s3-pro"), sped up **12%** after recording (owner: "12% faster"), ~187 words a minute. Made in the Fish web app on the owner's Plus plan credits (the API key's workspace has no credit). The paid voice is the last step, after the picture is approved and the owner OKs its cost.

## Pace (open: the owner is picking between test 1 v1, v2 and v3)
- The narration leads: the voice is never paused or re-sped (memory: visuals-follow-narration).
- Owner, 7 Dec: "more dynamic and fast paced, more attention grabbing", then "too many screen shakes. Diversify the effects". So:
  - shake only on the 2-3 biggest beats;
  - the rest varies: crash zoom, zoom pulse, ink ring, cue wobble, dutch tilt, iris-out;
  - cue arrivals stay at least 0.8 s apart.
- (proposed) a new view every 2-4 s, a cue every 1.5-3 s.

## Sound
- (proposed) Sound effects for every burst and prop (alarm, slap, bell, pencil), light room tone, a quiet music bed. None made yet.

## Rules for scene helpers (pasted into every scene helper's reading list)
- `STYLE.md` in full. Palette exact; meaning colours only for meaning, never alone (check with `style_lab/round4/cvd_check.py`).
- The hero's crown curl never changes. In wide shots the mood is in his body; close shots carry the face.
- Every new set has at least one prop that tells the story without words.
- Lettering: Kalam chalk in the world only, on camera-facing surfaces, level and sharp (STYLE §7).
