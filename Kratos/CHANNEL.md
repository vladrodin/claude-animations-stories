# Kratos (game-lore channel): what differs from the 2D base — DRAFT

Base rules: `_shared/rules-2d/`. This file holds only this channel's own choices; where it is more specific, it wins.
Research behind it: `REFERENCE.md` (KinoMakesSense, Wallace, Story Arcade, measured 24 Nov 2026).
Reference episode: none yet (the approved look test in `look-test-2/` stands in until the first episode is approved; `look-test/` is the rejected paper look).
**Every line marked (proposed) waits for the owner's answer; nothing here is approved yet.**

## Format and story
- (proposed) **One saga, told whole, in order:** "The Complete Story of Kratos" style, the Greek saga first (birth to the
  death of Greece), 15–18 min a part, split into parts when longer, as Kino does. Our angle against Kino's 1.6M-view version of
  the same story: the narrator's dry voice and fast acted pictures, not a calm recap. ~165 words a minute.
- Chapters are named, each opens on a torn-paper chapter banner in the diorama (our own device; never a black title card).
- A hook in the first 40 s asks the question the video answers, and the ending returns to the opening image (2D base).
- **Lore accuracy is primordial:** every claim is sourced to the games (in-game text, cutscenes, official guides) in
  `facts.json`/`SOURCES.md`; game-era details are drawn right (the Blades of Chaos only after the oath to Ares). One deliberate
  exception: Kratos is ash white in every scene, see Look (owner, 24 Nov).
- Characters may speak short lines at turning points (fictional characters, so this is allowed; the base's "no invented words"
  rule is for real people). Their words are paraphrases in our narrator's script, never clips or quotes of game audio.
- Tragedy (the death of Lysandra and Calliope, Deimos) is told plainly with no jokes (SCRIPT_TEMPLATE R9–R12).

## Narrator
- **Person: third person, plain past tense (owner, 24 Nov: "Change the script to be from the 3rd person point of view"; then
  "copy the script structure" of KinoMakesSense, picking past tense like Kino).** It replaces the earlier "you" pick and the
  house "you"/present-tense defaults for this channel (the house check_voice V1 past-tense limit fails on purpose). Gaia tells
  Kratos's story about him ("he"), never says "I" (owner, 24 Nov, on the pilot script: remove the "I heard it" parts
  that reference the "I"; she is seen only as the watching earth), and never talks to the viewer (no spoken call to action).
- **Script structure: KinoMakesSense's (owner, 24 Nov), extracted in `KINO_SCRIPT_STRUCTURE.md`** with the channel-launcher method
  (3 strong + 1 weak transcript, comments). No flash-forward: the story runs in order from before the hero; a ~30-60 s opening
  block ends on an irony the video pays off; chapters (cards, ~1-2 min) open on a status/time marker or an arrival, move one
  plot turn every 15-25 s, carry one "what it really means" line, and close on a foreshadow, irony or "but"; fights take one
  sentence except the peak; the characters' iconic lines land at the vow and the villain's gloat; the ending is the payoff
  plus one forward line to the next part. Our difference from Kino: one or two dry lines that are not about Gaia herself (no "I"), never near a death; no dry aside in a montage (owner, 24 Nov).
- **Narrator: Gaia** (owner picked, 24 Nov). The Titan who narrates God of War (2005) and tells Kratos in God of War II: "I
  have been with you through all the events of your life." Her stake: she watched every step, she raised Zeus (GoW II), and
  later in the saga she uses Kratos for the Titans' war, which is the series twist. Only what she says in the games about
  herself is used; no invented family tree (in GoW she calls Typhon her brother, so she is not "grandmother of the gods").
- **Persona:** ancient, patient, dry; measures time in ages and mortals in seasons; fond of Kratos the way earth is fond of a
  storm. Lens: earth, time, what grows from what is planted. Moves: the earth nobody looks at; owning that she watched and did not
  step in; one deadpan button after a big moment. Never: jokes near a death, claims to know what
  the games don't show.
- **Voice:** production uses free Kokoro only. Gaia: a female Kokoro voice picked from samples at the animatic stage
  (draft `bf_emma` at 1.0); Kratos `am_onyx` at 0.88 (deeper, slower). The paid final voice is chosen at the end with the owner's OK and cost (owner, 24 Nov).

## Look: Hero Chibi · No Edge (owner picked, 24 Nov 2026; look test v2 APPROVED 24 Nov)
History: the paper-cutout look (#10) and round-1 styles were rejected; round-2 chibi variant 2 was picked
(`styles/CHIBI2.md`, `styles/out/hero_2.jpg`). Kit: `styles/chibi.js` + `styles/chibi2.js` (`V2[1]`, build `hero`).
- **Proportions (from Kino's frames, our own drawing):** about 3 heads tall, no neck (the round head sits on the traps),
  wide V torso (shoulders about 1.3 head widths, narrow waist), thick forearms with leather bracers and chain wraps, big fists,
  short thick legs, chunky boots. Leather-strip kilt with a gold key hem, belt with a gold buckle.
- **Line and colour:** NO sticker edge; every outline is a dark shade of its own fill (`colLine 0.42`); one cel-shade
  tone per shape (light from the top-left); flat shapes only, no gradients on characters, no shine.
- **Face:** slit eyes (half-shut for smug, a line for a blink), no mouth at rest, a mouth only when talking or reacting;
  brows carry the mood; goatee.
- **Gag accents** (same pipeline, so they always match): anger vein (pops), steam, sweat drops, "!", circling stars, bump,
  smear arcs on fast swings, shake lines, squash and stretch, a sparkle "ting" for smug beats.
- **Skin: ash white `#e9e3d9` with the red tattoo in every scene** (owner, 24 Nov: picked ash over the lore-accurate fair
  skin for the captain years; he is drawn the way people picture him). The fair pre-curse skin `#ecc7a2` stays in the kit
  (`SKINS.fair`) in case a flashback ever needs it; the narration can still say his skin turned to ash at the temple.
- **Worlds: palette Olive Noon by default** (owner picked, 24 Nov 2026; `look-test-2/CUES.md`, `out/palettes.jpg`):
  blue sky, sage hills, ochre ground, white marble, terracotta roofs, light grain, a soft vignette. **Every place has a cool
  part (sky or shade) and a warm part (ground, fire or skin)**, so characters never sink into one colour family (the v2
  "too much of the same palette" note). Other palettes are per-scene moods, kept in `PALS` (`look-test-2/scene.js`):
  Aegean Dusk (evening), Night Fire (dark chapters). Fire glow and embers are weaker in daylight. Props use the same rules
  as characters (line = dark shade of fill, one cel tone).
- **Characters: code-drawn (method a)**, rigged in code (owner, 24 Nov: "Code rig + paid AI plates"). Two-bone IK arms,
  poses on an arc; characters move on twos; camera and effects are smooth.
- **Plates: paid AI images, EMPTY, in this look** (owner, 24 Nov: "Code rig + paid AI plates"); nothing is
  generated before the owner OKs the exact cost of each batch. Until then, places are code-drawn paper dioramas (the look
  test's Sparta), each its own place function with parallax and ambient life; one place per place, ~10 places a minute,
  never one plate for every shot (the v4 problem). Ambient life (torches, banners, embers, birds) stays code on top of plates.
- **On-screen cues: Carved Stone** (owner picked, 24 Nov 2026; `look-test-2/cues.js` style `stone`, `out/cues_3.jpg`):
  light stone tablets `#d4cdc0` with carved dark letters `#2c2622`, a dark edge, a red underline/accent (`#a8281f` for bars
  and arrows, `#6a120c` for red text). The same seven cues everywhere: place card (top-left), counter (top-right), name tag
  (up-left of the head, on a line), speech bubble (up-right, tail stops at the head's edge), callout arrow, chapter banner
  (over the dimmed scene), one emphasis word (lower third).
- **Readability rules (measured by `look-test-2/render_boards.py`, all must PASS):** main text ≥ 7:1 on its box, labels
  ≥ 4.5:1; every box ≥ 3:1 on dark and on light scenes; main text ≥ 52 px and labels ≥ 30 px at 1080p; solid boxes; every
  box inside the 5% safe margin; no box over a face. In the video: at most two cues at once, each one at least 1.5 s
  (or 0.4 s a word + 0.6 s), pop in over 0.3 s, type at 28 letters a second, always in the same place for its type.
- **Speech bubbles when a character speaks** (owner, Gate 1 notes 25 Nov): every spoken or narrated-speech moment gets a Carved Stone
  bubble with a short, lyrical, grammatically correct line that sums up what they say (not the full line); the owner approves the
  wording first. Up-right of the speaker's head, following it; tail stops at the head's edge; never over a face; fully readable
  ≥ 1 s after typing (split a long line across two sentences/views); two short lines when space is tight.
- Fonts: Anton for cues and carved words; a title font is chosen with the first episode.
- Titles: dark ink on a torn parchment strip with a red rule (about 13:1 contrast); never light text on a busy fire background
  (the v4 "GHOST OF SPARTA" fix). Kit: `titleBanner()`.
- Text in the world: names and numbers are carved into stone (a stele), painted on shields or banners, written on scrolls,
  which matches the Carved Stone cues.

### Why code-drawn characters
1. **Cost and control:** 0 credits, and every pose is code, so a point, a shrug or a sword grip always attaches at the hand
   (the v4 floating limbs came from pasted PNG parts with no rig).
2. **Consistency:** Kratos looks the same in shot 1 and shot 300; AI sheets drift and need cut-out cleanup.
3. **Lore states are cheap:** skin tone, chains, Blades of Chaos, a pauldron are code switches, not new sheets.
4. **The trade-off:** less painterly detail than Kino's, which the paid AI plates (backgrounds only) make up for.

## Pace
- 2D base: a new angle every 3–4 s, something new every ~2 s, nothing still over 1 s. The references sit at 2.3 s (Kino)
  and 3 s (Story Arcade) a cut; we aim for ~3 s.

## Sound
- No music (2D base). (Owner may make this channel an exception: Kino uses a commissioned score; not proposed.)
- Effects on what is seen, tags/cards pop, typing ticks; ambience beds (fire, wind, crowd) per place.

## Subtitles
- None burned in; an .srt is uploaded (2D base).

## IP (stated once, for the owner)
- Kratos, Ares, the Blades of Chaos and the God of War story belong to Sony Interactive Entertainment / Santa Monica Studio.
  Lore recaps like the reference channels' are a common format, but the owner decides the risk. If we go ahead, each
  description names the rights holder and says the animation is original (as Story Arcade does), and we never use game
  footage, game audio, logos or official art.

## Kit
- `kit/kr.js` (the look: paper(), hatch(), grain, camera with parallax, place card, tag, bubble, title banner, the Kratos rig,
  poses) and `kit/voice.py` (Kokoro + faster-whisper word times spelled from the script). Rulebook additions this channel needs
  are listed in the hand-over note, not edited into `_shared/`.
