History moved from HANDOFF.md on 9 Dec 2026 (owner rule: hand-offs under ~150 lines). Newest state is in HANDOFF.md.

# Psychology channel: handoff

Started 7 Dec 2026. Nothing committed yet (2D repo, folder `Psychology/`). Channel rules and folder layout: `CHANNEL.md`.

## Decided (owner, 7 Dec)
- New psychology explainer channel. Reference: PsychToons (@PsychToonsHQ). Data: `Animation/_research/psychology-explainer-check-2026-12-07.md`.
- Competitors' packaging is weak, so we win on packaging and animation, on the topics and title formats that are proven to get views.
- The style must be 2D + 3D, with Billion Counter's pace, camera moves and visual cues, and the camera language of Finn's kit (`_shared/finn-blender-kit-2026-12-07/`).
- Order: style lab → lock the style → animate a word-for-word section of a reference script → judge how it feels.
- A competitor's script is only for private tests, never published.

## Now
- **NEW 7 Dec: first own video, `vid1 (Hard Things)/`** ("Psychology of Hard Things: Why Your Brain Fights Effort (And How to Make It Crave It)"). Story-kit layout via `new_story.py`. Done: `RESEARCH.md` (every claim checked, replication problems flagged), `OUTLINE.md` (**approved by the owner 7 Dec**: five habits, ~14 min, keep the ego-depletion debunk), `script.txt` (plain narration, 2,200 words; v1.1 cold open rewritten on the owner's note). Its own `HANDOFF.md` has the details and the next step (stage 3 checks and the shot plan). Committed 7 Dec.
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

- **DONE 7 Dec: style lab round 3, the three modes (stills only, not committed).** Folder `style_lab/three_modes/`:
  - `BRIEF.md`: the stretch, word for word, and the rules.
  - `notes.md`: what works, what doesn't, 8 taste calls.
  - **Sheet for the owner: `style_lab/three_modes/compare.jpg`.**
  - Eight frames in narration order:
    - Notebook study card;
    - Story (lunchtime kitchen, donut halfway to his mouth, phone check-in card);
    - dive 1-3 (flip-top scalp lid, fold tunnel, arrival in Brain HQ);
    - Brain HQ wide and close (the tug of war with the DESIRE end slack, one sleeping cookie, OUT TO LUNCH; the brain presents as a flat 2D sprite on legs);
    - Notebook result chart.
  - Drawn by three Opus helpers, then two Opus redraws (HQ composition and walls, the dive lid) and one Sonnet fix (the chart's legend). The main chat looked at every frame.
  - The four small FIX items are fixed too (7 Dec, owner: "Fix the 4 small items").
  - Labels redone (7 Dec, owner: "Make the labels better and clearer. We need accent on key words"): bigger, sharp, the accent on the key word of each line. Proposed STYLE §2 wording is in notes.md (needs the owner's yes). One FIX left: the WILLPOWER post crosses a bean in dive_3. STYLE.md is unchanged.

- **DONE 7 Dec: branding (owner's picks).**
  - Name: **Mostly Autopilot**.
  - Mark: a curl question mark with a red dot.
  - Logo: mark + one-line wordmark. Banner: as drawn. Avatar: dark.
  - Redrawn in Kalam chalk for Chalk Noir; the red dot is kept.
  - Files in `channel/branding/final/`, rules in `channel/branding/BRAND.md`.
  - Not done: the thumbnail system (out of this round's scope) and claiming `@MostlyAutopilot`. Nothing is committed.

## Next
**vid1 (latest, 7 Dec): the owner reads `vid1 (Hard Things)/script.txt`.** Then that video's stage 3 checks. See `vid1 (Hard Things)/HANDOFF.md`.

**A000 (7 Dec, latest): style lab round 4 is DONE; the owner judges `style_lab/round4/compare.jpg`** (stills only; round 3 is the top row for reference). Four grown-up variations of the whole look, the same four moments each (kitchen check-in, Brain HQ tug of war, the result chart, the punch "never in it"), Editorial type (EB Garamond + Inter):
- A `ink_night`: a new black stick figure in a 3D night world (IFOLOGY principles), amber accent, no curl/tee, no brain.
- B `deep_ink`: our look grown up, curl + ochre tee + grown-up brain mascot kept (plus `hq_nobrain`, the same shot without it).
- C `quiet_figure`: an anonymous adult figure, no ink line, bone/stone + rust, Brain HQ as an empty theatre.
- D `mono_red`: near-monochrome graphite, red only on the thing the line is about, the curl as the only identity mark.
- Research: `style_lab/round4/REFERENCES.md` (IFOLOGY confirmed; Rover Clips dropped by the owner: "forget rover lol, wrong channels and names"). What works, what doesn't and 6 taste calls (direction or mix, hero, brain yes/no, HQ place, accent, light level): `style_lab/round4/notes.md`. My recommendation there: D's one-red discipline, perhaps with A's warm practical lights.
- Process: four Opus helpers (brief: `style_lab/round4/BRIEF.md`), the main chat's look at 600 px, then one Opus fix pass each. 0 errors on every render. Leftover small faults are in each variation's `notes.md`.
- **Owner, 7 Dec, on round 4:** "I like mono red". In 3D and graphs, play with colours: red = bad/wrong/don't, green or a warmer colour = correct/go/do it, another colour for ambiguous. Read the psychology of colour first. **Done:** `style_lab/round4/COLOUR.md` (research + a proposed meaning system: red = wrong, blue-leaning green = right, amber = ambiguous, a lightness ladder, never colour alone). **Done (owner: "Yes, draw it"):** `style_lab/round4/mono_red_v2/` (sheet `out/sheet.jpg`, colour-blind check `out/cvd_check.jpg`, notes in `style_lab/round4/notes.md` § D2). Owner on v2: the result chart and the type are "too presentational". **Done:** `style_lab/round4/mono_red_v3/` (hand-chalked Kalam type in the world; the result as `result_two` / `result_walk` / `result_hq`; notes § D3; Kalam + Caveat added to `_shared/fonts/`). **Owner picked (7 Dec): "Two people + Kalam"** (`result_two`, every word hand-chalked in Kalam in the world). A fix pass on the boards and the kitchen framing followed. **LOCKED (owner, 7 Dec: "Yes, lock it"): STYLE.md rewritten as "Chalk Noir" (mono_red v3)**; the old look is in `style_lab/STYLE_v4_full_colour_flat_RETIRED.md`. **Next:** redraw the round-3 stretch in Chalk Noir (the study card as a scene, the dive into the head), then a short motion test (chalk lettering arriving, the outline on dark). Was: rewrite STYLE.md as the new locked look, replacing "Full-Colour Flat": mono_red graphite world, the off-white hero with the curl, no brain mascot, the meaning colours from COLOUR.md, Kalam chalk type in the world, and the result staged as a scene, never a chart. Then redraw the round-3 stretch (incl. the study card and the dive), then a short motion test. On a yes: write the look + the meaning colours into STYLE.md, then redraw the round-3 stretch in it (incl. the dive), then a short motion test.
- Next, on the owner's pick: write the new look into STYLE.md (replacing "Full-Colour Flat"), redraw the round-3 stretch in it (incl. the dive), then a short motion test. Nothing from rounds 3-4 is committed (commit on the owner's yes).

**A00 (7 Dec; DONE as round 4 above; supersedes A0's text-only question). The owner reopened the look:** "It's too colourful and feels like it's been made for kids… I was talking about the general feel." They want the whole visual feel more adult and professional (colour, characters, gags, mood; the cues follow).
- Owner: "I need multiple variations. Check Rover Clips (i think that's the channel) his style. We can also keep a simple stick figure but in 3D. Check the what if channels (ifology) that do like black stickman."
- Next chat: research those references (channel names unconfirmed: search YouTube via the Algrow tools; look at thumbnails and frames), then a style lab round 4: several grown-up variations of the same moments (story_A kitchen, Brain HQ tug of war, the notebook result, the punch beat). At least one should be a simple black stick figure in a 3D world (ifology-like), and one Rover-Clips-like. Stills only, one comparison sheet, notes, talk before renders.
- Candidate levers: fewer, deeper, muted colours, mostly neutrals plus 1-2 accents, moodier light; grown-up character proportions; cleverer, staged metaphors instead of cute gags (cookie gremlins, bean team); Editorial-like type (`style_lab/three_modes/labels_pro/`).
- Open: what stays as identity (hero curl + yellow tee, brain mascot, ink outline, the 3D world). Ask the owner, or show variations with and without each.
- The round-3 work (`style_lab/three_modes/`) stays as the reference for the three-mode STRUCTURE (Story / Mechanism / Notebook / dive-in), which the owner has not rejected; only the look is reopened.

**A0. The owner picks the on-screen text direction: `style_lab/three_modes/labels_pro/out/compare_dirs.png` (Editorial vs Quiet hand, 7 Dec; the earlier colourful `labels/` boards were judged "too colourful and kid like"). Then STYLE.md (on a yes) and the 8 stills re-labelled. Earlier: the owner picks label styles per moment (`style_lab/three_modes/labels/out/system.png` + the five option boards; notes in `style_lab/three_modes/notes.md`), then the 8 stills get the picked styles. Also: the owner judges `style_lab/three_modes/compare.jpg` and answers the taste calls in `style_lab/three_modes/notes.md`.** Then: the new HQ colours into STYLE.md (on a yes), and a short motion test of this stretch.

**A. Style lab round 3 (DONE 7 Dec, see above). Original brief:** one short stretch of the Discipline script drawn as STILLS in all three modes, plus one dive-into-the-head transition.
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
