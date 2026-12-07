# Psychology channel: handoff

Started 7 Dec 2026. Nothing committed yet (2D repo, folder `Psychology/`). Channel rules and folder layout: `CHANNEL.md`.

## Decided (owner, 7 Dec)
- New psychology explainer channel. Reference: PsychToons (@PsychToonsHQ). Data: `Animation/_research/psychology-explainer-check-2026-12-07.md`.
- Competitors' packaging is weak, so we win on packaging and animation, on the topics and title formats that are proven to get views.
- The style must be 2D + 3D, with Billion Counter's pace, camera moves and visual cues, and the camera language of Finn's kit (`_shared/finn-blender-kit-2026-12-07/`).
- Order: style lab → lock the style → animate a word-for-word section of a reference script → judge how it feels.
- A competitor's script is only for private tests, never published.

## Now
- Style lab: `style_lab/STYLE_LAB.md` (brief), `style_lab/shoot.py` (renders a page's frames). Five styles drawn by helpers in parallel, each in its own folder with `notes.md`: `stick`, `paper`, `bubble`, `clay`, `real`. Each draws two frames (A wide, B push-in with the "brain runs the numbers" tally) from the PsychToons Discipline opening.

- DONE 7 Dec: all five drawn, then fixed in fresh fix passes; the main chat checked every result. Comparison sheet: `style_lab/compare.jpg`. Open notes per style are in each `notes.md` (fonts: bubble and clay use macOS system fonts; small faces in A for real and clay). Helper additions for the owner to judge: a `−16` total (real), a wall calendar (paper).

- 7 Dec: owner picked **Ink Stick** and asked for more colour, more detail and a more unique stick figure. Round 2 brief: `style_lab/STICK_ROUND2.md`; four variations being drawn: `stick_wash` (watercolour), `stick_riso` (risograph), `stick_chalk` (neon chalk), `stick_flat` (full-colour flat).

- DONE 7 Dec: round 2 drawn and checked (chalk had a fix pass: head read as a bomb, redesigned). Sheet: `style_lab/compare_stick_round2.jpg`. Signatures: wash = ink curl + striped pyjamas; riso = bean head + pink pom-pom beanie; chalk = lavender glowing head + bed-head tuft; flat = big head, dark mop + curl, yellow T-shirt.

- **LOCKED 7 Dec (owner): v4 Full-Colour Flat.** Style guide: `STYLE.md` (palette, hero, brain mascot, cues, camera and pace). Reference: `style_lab/stick_flat/`.

- **DONE 7 Dec: motion test 1** (PRIVATE, never published): `test1_discipline/`.
  - The Discipline opening, word for word, 35.3 s.
  - Video: `test1_discipline/out/discipline_test1_v1.mp4` (1080p, 4 motion-blur subframes). Watch copy: `out/preview_v1.mp4`.
  - Notes on what felt right and wrong, render times and the shot plan: `test1_discipline/NOTES.md`.
  - Both STYLE §4 fixes are in that scene's code (flat T-shirt sleeves with hem bands and a crew neck; wide shots keep the whole window, walls 3.4 m). STYLE.md is not yet updated: that needs the owner's yes.
  - Render: 46 ms a frame at full quality on the M1 Pro (one page, 1 subframe). The whole test took 1.8 min.
  - Voice: free Kokoro `am_michael` at 0.92, scratch only.
  - Nothing committed.

- **DONE 7 Dec: v2 of test 1 (owner: "more dynamic and fast paced, more attention grabbing").**
  - Video: `test1_discipline/out/discipline_test1_v2.mp4`. v1 is kept for comparison.
  - Changes:
    - a cut on almost every phrase, with extreme close-ups;
    - punch-ins and shake on 13 beats;
    - 0.32 s pops;
    - BRRRING / ! / SNOOZE / K.O. bursts.
  - Same voice. Cues still at least 0.8 s apart. Details: NOTES.md "v2".

- **DONE 7 Dec: v3 (owner: "too many screen shakes, diversify the effects").**
  - Video: `test1_discipline/out/discipline_test1_v3.mp4`.
  - Shake only on the alarm, the stamp and the K.O.
  - Other beats get a crash zoom, an ink ring, a tape wobble, a dutch tilt, zoom pulses and an iris-out.
  - Details: NOTES.md "v3".

## Decided 7 Dec (owner): the explainer's visual language, three modes (brainstorm agreed; not drawn yet)
The owner asked for a mix: 3D for a visual picture of the effect, 2D to explain specific points. Billion Counter's "explain in 3D" work was the model (owner: "explore that idea").

**1. Story world (3D):** the hero's real life (bedroom, desk, gym, phone). It carries the "you" lines. This is test 1's look.

**2. Mechanism world (3D):** each effect becomes a physical machine or place inside the head ("Brain HQ"). We get there by diving into the hero's head and come back out the same way.
- **The brain bookkeeper is the presenter** (owner, 7 Dec: "Yes, brain as presenter").
- He stays a flat 2D cut-out, redrawn every frame, that walks and points among the machines. This is the Billion Counter host technique.
- Ideas from the Discipline script:
  - willpower vs desire = a tug-of-war rope with almost nobody on the other end;
  - dopamine moving backwards = a courier who moves his stop back from the prize station to the light signal;
  - the prediction problem = a vending machine (press "phone", get a treat; press "notebook", get a rock);
  - effort turning into reward = a heavy backpack whose weights slowly turn gold;
  - forcing carves aversion = a groove dug deeper into clay with each forced session.

**3. Notebook (2D):** the exact points (studies, names, years, numbers, definitions, quotes, the numbered fixes).
- Look: a cream page, plum ink, mustard rules (the tally-tape language grown into pages).
- It uses Billion Counter's 2D depth (stacked sheets, parallax, soft focus), so it's never a flat slide. Text stays square to the camera and sharp.

**Rules of use:**
- Feeling or situation → Story. How it works → Mechanism. Fact, number, list or quote → Notebook.
- About one Mechanism moment a minute (Billion Counter's ceiling).
- Numbers stay 2D (Billion Counter owner: counters "feel extra" in 3D). No top views.
- Characters are always 2D cut-outs, with no cardboard feel.

**Bridges:** a 2D cue (the tally tape) lifts off the page into a 3D object and back. Signature transitions: the dive into the head, a page-turn into the Notebook, the iris-out at a chapter's end.

**Billion Counter files to reuse** (all under `2D/Billion Counter/kit_b/`):
- `popup3d.mjs`: PaperStage, cards, standee, `drawTo`. Approved 7 Dec.
- `stage3d.js`: `presenter3D`, ink style, cards.
- `depth.js`: 2D depth.
- Read first: `tests/depth/HANDOFF.md` and `README.md`.
- Approved reference: `tests/depth/fun/out/depth_test_fun.mp4`.
- Billion Counter's owner verdicts:
  - keep the presenter the same 2D style;
  - avoid the top view;
  - cues not too fast;
  - "felt all over the place" when overdone.

## Next
**A. Style lab round 3 (next chat, start here):** one short stretch of the Discipline script drawn as STILLS in all three modes, plus one dive-into-the-head transition.
- Suggested stretch: the 2012 study → the tug of war → "They weren't winning the fight".
- Two frames per mode: Story, a Mechanism scene with the brain presenting, a Notebook study card, and the dive-in.
- No renders before the owner has seen the stills (Billion Counter rule).

0. The owner compares v1, v2 and v3 and picks the channel's pace. If they pick v2, or something between, write it into STYLE.md §8 with the date.
1. The owner watches v1 and v2 and decides the open calls in `test1_discipline/NOTES.md`:
   - rubber-hose reach yes or no;
   - the 10 s tally hold;
   - the rack-focus framing;
   - the busy closing wide;
   - the channel voice.
2. On the owner's yes: write the sleeve and window fixes and the motion rules into STYLE.md (§4, §8, §9 open items), then commit (2D repo).
3. Then: sound (alarm, snooze click, room tone, music bed) on the same test, or the first own script.
