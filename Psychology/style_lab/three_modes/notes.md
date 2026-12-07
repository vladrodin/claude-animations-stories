# Style lab round 3: the three modes (stills), 7 Dec 2026

PRIVATE test on PsychToons' "Psychology of Discipline" (never published). Stretch: "In 2012, a team of psychologists…" to "…They were somehow never in it." (word for word in `BRIEF.md`). Stills only: no video renders (talk before renders).

**Sheet for the owner:** `compare.jpg` (8 frames in narration order, labelled by mode and line). Rebuild it with `make_compare.py`.

## What was drawn
| # | Frame | Mode | File |
|---|---|---|---|
| 1 | Study card: big terracotta "2012", Hofmann & Baumeister, three icon rows (phone pinged all day / CRAVING? / RESISTING?) | Notebook 2D | `notebook/out/note_study.png` |
| 2 | Lunchtime kitchen: hero frozen with a donut halfway to his mouth, untouched salad, phone buzzing with a "QUICK CHECK-IN: what are you CRAVING / RESISTING?" card | Story 3D | `story/out/story_A.png` |
| 3 | Dive 1/3: his scalp flips open like a lid (curl on top), brain inside, mustard light, zoom lines | transition | `story/out/dive_1.png` |
| 4 | Dive 2/3: a tunnel of brain folds, Brain HQ (sign, mustard floor) at its end | transition | `story/out/dive_2.png` |
| 5 | Dive 3/3: arrival through a ring of folds; the brain waves hello in front of the tug-of-war rig | transition | `hq/out/dive_3.png` |
| 6 | Brain HQ wide: the WILLPOWER team (5 idle beans) holds the rope; on the DESIRE side it lies slack in a coil, one cookie gremlin asleep, OUT TO LUNCH board, empty bench; the brain points at it | Mechanism 3D | `hq/out/hq_wide.png` |
| 7 | Brain HQ close: the slack end and the sleeping cookie, the brain shrugs to camera | Mechanism 3D | `hq/out/hq_close.png` |
| 8 | Result chart: three rows (desires, inner conflict, resistance). Teal = low self-control, orange = HIGH self-control (shorter), down arrows. No numbers. | Notebook 2D | `notebook/out/note_result.png` |

Code: one page per folder (`story/`, `hq/`, `notebook/`: `frame.html` + js, rendered with `../shoot.py`), each with its own `notes.md` (details, colours, open faults). All renders had 0 page errors.

Process (house rules): three Opus helpers drew in parallel. I looked at every frame. Then two Opus DRAW passes (Brain HQ; dive 1-2) and one Sonnet FIX pass (notebook legend), and a final look by the main chat: 600 px sheet plus full-size crops of the check-in card and the presenter.

## What works
- **The three modes read as three different places with one look.**
  - Story = teal/wood daylight.
  - Mechanism = pink-plum brain folds over a mustard floor.
  - Notebook = cream page on a teal desk.
  - All use the same plum ink line, flat tones and Comic Neue.
- **The cues are the first read at 600 px:**
  - the check-in card (2);
  - "2012" (1);
  - the slack rope and the sleeping cookie (6, 7);
  - the short orange bars (8).
- **The presenter works the way Billion Counter's host does.**
  - The brain is a flat, unlit 2D sprite standing in the 3D hall, with stick legs, round feet and a contact shadow.
  - It has exactly the mascot's colours and the same ink line, with no cardboard feel (crop checked).
  - It turns to the camera around the vertical axis only, so its feet stay planted.
- **"Never in the fight" is a picture.** The DESIRE end is empty: a coiled rope, an OUT TO LUNCH sign, one dozing cookie. The WILLPOWER team isn't straining either.
- **The dive reads as one move:** head opens, then through the folds, then arrival in HQ.
  - The HQ sign shows at the tunnel's end in frame 4.
  - The same fold ring frames frame 5.
- **Notebook depth:**
  - stacked, rotated sheets under the page;
  - a blurred foreground pencil;
  - lifted sticky note and clips with warm shadows and a lit lip.
  - It reads as a camera on a desk, not a slide. Text stays square and sharp.

## What doesn't (yet)
- fixed 7 Dec: (4) the HQ glimpse at the tunnel's end still has the old wavy-layer walls. The HQ walls were redrawn as round tube folds afterwards, so the glimpse should match. Small; only matters once it moves.
- fixed 7 Dec: (7) the cookie's "z Z" overlaps the DESIRE sign's pole.
- fixed 7 Dec: (5) the fold rim grazed the "W" of WILLPOWER. The first fix pushed the brain's foot onto the rim, so the main chat reframed it (cam x -0.2, look-at -0.5 / 0.9): the whole word, his feet and his raised hand all sit inside the opening.
- fixed 7 Dec: (8) the brain sticker sits right against the end of the last teal bar.
- (6) The wall is the busiest thing in the top third of the wide shot. It reads fine, but a little more haze would push it back.
- (3) The donut from frame 2 still sits in the lower-left corner. That's continuity, but it's a second pink circle near the pink brain.

## Taste calls for the owner
1. **Story set:** a lunchtime kitchen with the donut/salad gag. New props: a NO SNACKS! note on the fridge, a donut box with one missing, a 12:30 clock. Keep it?
2. **The dive door:** a flip-top scalp lid at the crown (chosen to keep the curl as the identity mark), or fly in through the eye?
3. **Brain HQ identity:**
   - a hall of brain-fold walls, mustard tiled floor, filing cabinets, ledger bookshelves, pipes, a hanging BRAIN HQ sign;
   - three extra pinks/plums outside STYLE.md (`#B8566E` fold line, `#E68C9E`, `#7A3456`, and `#5A2440` between the folds).
   - Add them to the palette?
4. **The presenter's size:** about 1.7 m next to 1 m beans, a presenter cheat. Fine, or keep true scale?
5. **WILLPOWER team idle, not straining.** The point is that disciplined people aren't fighting at all. The other option is a mid-strain team facing an empty end.
6. **Notebook extras:**
   - the "no lab, just real life" sticky note: true to the study, but not in the narration;
   - "pinged people all day" for "throughout their normal day";
   - the small brain sticker.
   - Keep or cut each one?
7. **Notebook result colours:** teal for low self-control, accent orange for HIGH. Mustard was tried and fought the ruled lines.
8. **Mechanism moments:** about one a minute (HANDOFF rule). This stretch spends three frames on HQ plus a three-frame dive, about 10-12 s of screen. Is that the right weight for one effect?

## Not done here (by the brief)
- No animation or video. The next step after the owner's verdict is a short motion test of this stretch.
- STYLE.md is unchanged. Any new colours or mode rules wait for the owner's yes.
- Nothing is committed.

## Labels + accent on key words (7 Dec, owner: "Make the labels better and clearer. We need accent on key words")
- Every label is bigger, bolder, sharper (Brain HQ labels are now drawn after the blur, so they never go soft) and square to the camera.
- The accent `#FF5B2B` now marks the **key word of the line**, one idea per frame; decoration no longer uses it:
  - note_study: CRAVING / RESISTING
  - story_A: CRAVING? / RESISTING? on the check-in card (+ the buzzing phone); the card header became plum ink
  - hq_wide: DESIRE (the side nobody pulls); the rope flag became mustard
  - hq_close: OUT TO LUNCH
  - note_result: WEAKER desires / LESS inner conflict / LESS resistance (the narration's words); HIGH bars became terracotta `#C8402A`
  - dive_1-3: no accent
- Team signs stand on posts over their own side; BRAIN HQ hangs high and apart. In hq_wide / dive_3 the OUT TO LUNCH board says "LUNCH!" in ink (readable at 600 px).
- `FIX:` (5, 6) the WILLPOWER post crosses one bean (clearest in dive_3, across a face). Move the post between beans.
- **For STYLE.md (needs the owner's yes):** STYLE §2 says the accent is "only for the one thing the line is about". The new rule: "the accent marks the key word(s) of the line on screen, one idea per frame; never decoration".

## Label style proposal (7 Dec, owner: "labels go outside of their container and the colour is meh. Propose me different styles for different moments")
Boards in `labels/out/`: `story`, `mechanism`, `notebook`, `punch`, `titles` (3 options each, on this test's real lines) and `system` (the recommended pick per moment). Details: `labels/notes.md`.
- Layout fix: one `label()` in `labels/labels.js`. Every box is sized from its text (padding ≥ 0.45 × font size) and wraps to a max width. A built-in check tests every letter against the drawn container (torn edges, tails, spikes, rotation) and errors on overflow; on the first render it caught 36 overflows, now 0.
- Recommended system:
  - Story: a speech bubble from the object.
  - Mechanism: riveted enamel plaques, with the key word as neon.
  - Notebook: ink on a mustard highlighter swipe, citation on a plum tab.
  - Punch: stacked ink type on a full accent field with the brain peeking (2-3 a video).
  - Titles: a plum field, key word on an accent block, citation as a plum pill.
  - Rule: the accent marks the one key word as a block, swipe or glow, never as orange letters on cream.
- Two new tones need a yes: HQ plum `#5A2440` and fold rose `#E68C9E`.
- `FIX:` the titles board's bottom captions are cut by the frame edge.
- Not yet applied to the 8 stills: waits for the owner's picks.

## Grown-up text directions (7 Dec, owner: "still a bit too colourful and kid like… more professional and adult like")
Folder `labels_pro/` (details, hex values, STYLE.md change list: `labels_pro/notes.md`). Board: `labels_pro/out/compare_dirs.png`. 15 frames, 0 errors, the overflow check passes plus title-safe.
- **Editorial:**
  - EB Garamond for titles, quotes and the punch line; Inter for labels and citations.
  - Paper `#F4EDE1`, ink, one rust accent `#C4532D`, hairlines, tracked-caps eyebrows; plum `#2A1F33` plates in Brain HQ.
- **Quiet hand:**
  - Inter only, on cream or deep plum, ink + muted terracotta `#D0663F`.
  - A thin hand underline on the key word, thin hand borders.
- Helper's recommendation: Editorial as the system, with Quiet hand's cream hand-bordered plates for signs that physically sit in the 3D world ("in the world it's drawn, over the world it's typeset").
- Main chat's look, at 600 px: both read. Brain HQ signs are on the small side and OUT TO LUNCH is too quiet for the key sign. The baked "NO SNACKS!" in the story still is still Comic Neue (it goes when the stills are re-rendered).
- Either direction retires Comic Neue for on-screen text: a STYLE.md change that needs the owner's yes.
