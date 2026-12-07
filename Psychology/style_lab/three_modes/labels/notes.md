# Labels / on-screen text proposal (style lab round 3), 7 Dec 2026

The owner said: "Layouts of elements is not super, like labels go outside of their container and the colour is meh. Propose me different styles for different moments in the video."

These are stills only, a private test. The page is `frame.html` and the code is `labels.js`. It renders through `../../shoot.py`, which writes `out/story.png`, `mechanism.png`, `notebook.png`, `punch.png`, `titles.png` and `system.png`. The last render had **0 errors**, including the container check.

## The core fix (every label goes through `label()` in labels.js)
1. **Each container is sized from its text.** measureText gives the text size, then padding is added on all four sides. The padding is at least 0.45 × the font size, plus half the outline, plus 5 px. It also gets 0.3 × the corner radius, so rounded corners never cut into the text. No box has a fixed size.
2. **Long text wraps** to a `maxW`. Line spacing comes from the real ink height of each line, so a key-word block never touches the line above it.
3. **A built-in check runs after every label is drawn:**
   - It takes every glyph box and every key-word mark box (the pill, swipe, loop or stamp behind a key word) and grows each one by 0.45 × its font size plus half the outline.
   - Each box's 8 edge points must sit inside the container's real drawn path. This uses `isPointInPath`, so torn edges, notches, bubble tails, burst spikes and rotations are all tested honestly.
   - The container must also stay inside its panel.
   - Any failure prints `console.error` (`LABEL FIT FAIL` / `LABEL PANEL FAIL`), which shoot.py counts as an error.
   - The check found 36 real faults on the first render (pills, rounded corners, ransom scraps, ribbons) before the padding rule was right. It now passes on all 6 boards.
4. **Key words use contrast, not orange letters on cream.** There is one idea per frame. The ways shown are:
   - cream on an accent pill or block;
   - ink on a mustard highlighter swipe;
   - an accent loop around the word;
   - a stamp;
   - neon;
   - cream on an ink block (on the accent field).

**Proposed extra tones** (they need the owner's yes before going into STYLE.md):
- **HQ plum `#5A2440`**: a deep field for cream text (title cards, citation pills, the phone app bar, banner lettering).
- **Fold rose `#E68C9E`**: the Brain HQ wall pink, so pink fields don't use the mascot's own colour.

Both already exist between Brain HQ's folds, so nothing new enters the world.

## The options

### 1. Story (`story.png`): text in the hero's world
| | Option | For | Key word |
|---|---|---|---|
| A | **Phone-app card**: cream card, plum app bar with a red notification dot, small question stem, big answer word | text that is literally on a screen | cream on an accent pill |
| | NO SNACKS! as a mustard fridge magnet label with plum letters | | (plum on mustard) |
| B | **Torn paper scrap with tape**: ruled, torn bottom edge, handwritten | notes, lists | ink on a mustard highlighter swipe |
| | NO SNACKS! as a yellow sticky note with a curled corner | | double accent underline under NO |
| C | **Comic bubble from its object**: the tail points at the buzzing phone | anything that speaks: phones, people, objects | cream on an accent block |
| | NO SNACKS! as an accent shout burst from the fridge | | |

### 2. Mechanism (`mechanism.png`): signage in Brain HQ, on the fold wall
| | Option | Look |
|---|---|---|
| A | **Enamel plaques** | Four rivets and a pinstripe inset. WILLPOWER is teal with cream letters. DESIRE (the key) is an accent plaque. OUT TO LUNCH is a cream tag on strings, hung from DESIRE. |
| B | **Hanging banners** | Cloth on a wooden rod with a swallowtail cut. WILLPOWER is plum on mustard; DESIRE is cream on accent. OUT TO LUNCH is a kraft card on a string. |
| C | **Neon key word + plain sign** | Only DESIRE glows: accent tubes with a hot core on a dark backing board, and an accent glow on the wall. WILLPOWER is painted wood with ink letters. |

### 3. Notebook (`notebook.png`): the study page
| | Option | Look |
|---|---|---|
| A | **Highlighter swipe** | Ink on a mustard marker swipe. The result sits on a taped index card; the citation is on a plum tab (cream letters). |
| B | **Accent loop** | A hand-drawn accent ring around each key word, with an overshoot. The citation is in a sketched double-line ink box. |
| C | **Rubber stamp + washi tape** | Stamped key words (accent, cream inner border, speckle) and one big rotated LESS! stamp. The citation is on sage washi tape. |

### 4. Punch (`punch.png`): full-frame word moments
| | Option | Look |
|---|---|---|
| A | **Stacked type on an accent field** | Ink type, with NEVER cream on an ink block. Soft darker rays. The brain mascot (copied `drawBrain`, smug) peeks over the bottom edge. |
| B | **Cut-paper ransom letters** | On plum. Every letter is its own scrap, sized from its glyph. NEVER is cream on accent scraps. |
| C | **Ink-burst slam** | On mustard. Cream type in a spiky ink burst with speed lines and splatter; NEVER sits on an accent block. |

### 5. Titles (`titles.png`): chapter cards + citation lower-thirds
| | Option | Chapter card | Citation lower-third |
|---|---|---|---|
| A | **Index card + plum tab** (notebook family) | FORCING on a highlighter | a torn, taped tag with a small terracotta STUDY |
| B | **Plum field, accent block** | a mustard CHAPTER 2 pill; FORCING cream on accent | a plum pill with "2012" as an accent pill |
| C | **Ribbon banner** | on a mustard sunburst, with a plum "2" badge; FORCING in an accent loop | a small cream ribbon with teal tails |

## Recommendation (`system.png`)
- **Story → C, the bubble from its object.**
  - Text in the world always points at its source, so the viewer knows who or what is "saying" it. The soft round shape contrasts with HQ's hard plaques, and it is the most energetic option, which fits the owner's fast-pace note.
  - The fridge note stays a burst, or a sticky note (B) when the text is a physical note.
  - Use A's phone card only for a full-screen phone UI shot.
- **Mechanism → A plaques + C neon for the key sign.**
  - Riveted enamel plaques give HQ an industrial identity and read cleanly at 600 px.
  - The single key word of the line becomes neon, so the accent rule turns into "the key sign lights up". It is the hottest spot in the frame, which matches STYLE §2.
- **Notebook → A, the highlighter swipe.**
  - It gives the highest contrast: ink on mustard. It is the quietest mark, so the page stays a page, and it matches the existing tally-tape and notebook ink.
  - Keep the stamp (C) as a rare one-off for a verdict ("LESS!").
- **Punch → A, stacked type on accent with the brain peeking.**
  - It is the boldest and simplest, and it makes the mascot the channel's signature.
  - Use it for the 2-3 biggest beats only; the full accent field is the accent rule at maximum.
  - Ransom (B) is the alternative for a single "twist" beat; it is busy and its letters read smaller.
- **Titles → B, the plum field.**
  - Plum is the one field that no mode uses for its world, so chapter cards read as structure, not story.
  - The citation pill uses the same plum, which makes a consistent "this is a source" signal.

**One rule for the whole system:** every box is sized from its words. The accent marks the one key word, as a block, a swipe or a glow, never as orange letters on cream.

## Known faults / taste calls
- Taste: the B banners chain together (DESIRE's strings hang from the WILLPOWER banner's notch). It reads as a deliberate stack, but the two could hang separately.
- Taste: ransom (punch B) letters are smallish at board size. The 0.45 padding per letter makes each scrap about 1.9× its glyph, so the type can't grow without overlapping scraps.
- Taste: lower-thirds are drawn at a real 68 px / 1080p, so in the 540 px minis (and in the system board at 600 px) the citation is tiny. That is correct for broadcast scale, but judge it full-size: `out/titles.png`.
- Taste: in the system board the Mechanism pick line ("pick A + C …") shrinks to fit and is the smallest text on that board.
- `FIX:` none open. The check passes with 0 errors on all 6 boards.
- Nothing is committed and STYLE.md is unchanged. The new accent rule (from the earlier labels pass) and the two extra tones wait for the owner's yes.
