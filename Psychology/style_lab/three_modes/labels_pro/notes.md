# Labels, pro: two grown-up on-screen text directions (style lab round 3), 7 Dec 2026

The owner on the previous proposal (`../labels`): "still a bit too colourful and kid like. We need to make it feel more professional and adult like."

These are stills only, a private test. The page is `frame.html` and the code is `labels_pro.js`. It renders through `../../shoot.py`:
`bash _shared/toolkit/turn.sh .venv/bin/python 2D/Psychology/style_lab/shoot.py 2D/Psychology/style_lab/three_modes/labels_pro/frame.html`
The last render had **0 errors** on all 15 frames, including the container check.

## What changed against the kid-like version
| Removed | Replaced by |
|---|---|
| Comic Neue everywhere | EB Garamond (titles, quotes, the punch line) + Inter (labels, numbers, citations, eyebrows) |
| many saturated colours on one board | ink + paper + ONE accent per frame |
| starbursts, shout bursts, ransom letters, neon, ribbons | nothing; hairlines, a leader line, one underline |
| thick wobbly borders on every box | no borders (Editorial) or one thin 2.5-3 px hand line (Quiet hand) |
| orange in big fields | the accent only as a word, a thin rule or a chart series |
| everything boxed | most text sits on paper, on a soft scrim, or on a signage plate |

**The key-word rule (both directions):** one key word per frame, marked by weight, colour or a thin rule. Never a colour block, a glow or a stamp. Underlines sit below the descenders (the g of "resisting" and "forcing"), measured per word.

## Kept from `../labels`
- **`label()`**: every container is sized from its words. It now takes a font per block (family, weight, tracking in em) and a `cover` rect for signs that must hide an old baked-in sign.
- **The fit check** (unchanged): every glyph box and every key-mark box, grown by 0.45 × its size, must sit inside the container's real path, checked with `isPointInPath`.
- **A stricter panel check:** each container must sit inside the frame's **5% title-safe area**. This caught the Quiet-hand story card, which first tried to cover the old card past the safe edge, so it was redrawn.

## Fonts (local, OFL, no downloads)
- `_shared/toolkit/fonts/Inter.ttf`: variable, wght 100–900 + opsz 14–32. Used at 400, 500, 600 and 700.
- `_shared/fonts/EBGaramond.ttf`: variable, wght 400–800, **roman only (no italic file)**. Used at 400, 500 and 600. No italics anywhere, because the canvas would fake a slant.
- Both are loaded by `@font-face` with weight ranges in `frame.html`. The page logs an error if a font or the canvas `letterSpacing` (eyebrow tracking) is missing.

## Direction 1, "Editorial" (`out/ed_*.png`)
- **Type:**
  - Titles and the punch line: EB Garamond 500. The key word is in the accent colour, or 600 + a rust rule.
  - Labels and numbers: Inter 500.
  - Eyebrows: Inter 600 caps, tracked 0.2–0.32 em.
  - Citations: Inter 400.
- **Colours:**
  - Paper `#F4EDE1`.
  - Ink `#22192B` (STYLE ink).
  - Accent rust `#C4532D`, the only accent.
  - Secondary text `#6F6474`.
  - Hairlines: ink at 22% opacity.
  - Comparison bars `#CBBFB4`.
  - On dark: scrim `#1E1626` at 82–88%, type `#F4EDE1`, secondary type at 66% opacity.
- **Frames:**
  1. `ed_story`: the old card is blurred away under a soft plum scrim (top right). Garamond questions, with "resisting?" at 600 + a rust rule. A hairline leader drops to the phone and ends in a small ringed dot.
  2. `ed_mechanism`: wayfinding plates on the real HQ still (they cover the old signs exactly). Plum `#2A1F33` plates with cream Inter 600 caps, tracked 0.18 em, square-ish corners (r 3). The key, OUT TO LUNCH, is a paper plate in ink 700 with a rust rule.
  3. `ed_notebook`: a book-figure chart.
     - Rust eyebrow "FIGURE 1 · EVERYDAY TEMPTATIONS", then a Garamond headline with "less" in rust, then a hairline.
     - A right-aligned legend. The three narration phrases are the row labels.
     - Grey bars for low self-control, rust bars for high.
     - A hairline, then the source line (it says the bars are illustrative).
  4. `ed_punch`: paper field, Garamond 156 px "They were never / in the fight.", with "never" in rust and a short ink rule above. No mascot.
  5. `ed_chapter`: rust "CHAPTER 2" eyebrow, a short ink rule, then Garamond 160 px "Why forcing fails" with "forcing" in rust. `ed_lower`: over the Brain HQ shot, a soft dark corner scrim, a rust tick, the eyebrow "THE STUDY", Garamond "Hofmann et al., 2012" and the journal in Inter. `ed_titles` puts both side by side.

## Direction 2, "Quiet hand" (`out/qh_*.png`)
- **Type:** Inter only. Headlines are Inter 600–700, body is Inter 500, eyebrows are Inter 600 caps (tracked).
- **Colours (two per frame: ink + one accent):**
  - Grounds: cream `#F6E9D0` (STYLE cream) or deep plum `#2A1F33`.
  - Ink `#22192B`, and on plum, cream `#F4EDE1`.
  - Accent: muted terracotta `#D0663F`, a quieter cousin of STYLE terracotta `#D4633F`.
  - Secondary: ink at 62% opacity (or cream at 66% on plum).
- **The hand:**
  - A single-weight hand-drawn line (3–6 px, a slow marker drift, no boil) for the key-word underline and the leader to the phone.
  - Card and plate borders are a thin 2.5–3 px hand ink line, with soft corners.
- **Frames:**
  1. `qh_story`: the old card fades into a soft cream "window light" haze. A cream card with a thin hand border holds Inter questions, and "resisting?" is bold with a terracotta hand underline. A hand ink line runs to the phone.
  2. `qh_mechanism`: cream plates with a hand ink border and Inter 600 caps. The key, OUT TO LUNCH, gets a terracotta hand underline.
  3. `qh_notebook`: the same chart grammar, drawn by hand. Low self-control bars are hollow ink outlines; high self-control bars are terracotta-filled with an ink outline. The title's "less" gets a hand underline.
  4. `qh_punch`: deep plum field, Inter 700 132 px in cream, with "never" hand-underlined in terracotta. The brain mascot peeks over the bottom edge (small, bottom right).
  5. `qh_chapter`: plum field, Inter 700 "Why forcing fails" with "forcing" hand-underlined. `qh_lower`: a cream plate with a hand border, a terracotta "STUDY" eyebrow, "Hofmann et al., 2012" in Inter 600 and the journal below. `qh_titles` puts both side by side.

`out/compare_dirs.png` (1920 × 3780) shows the moments as rows and the two directions as columns, with captions. It reads at 1100 px wide (each shot is about 500 px there).

## Recommendation: Direction 1 (Editorial) as the system, with Quiet hand's plates for signs that exist in the 3D world
- **Editorial reads most like a channel adults trust.**
  - The serif and sans pairing gives a clear hierarchy (eyebrow → headline → label → source), and the one rust accent makes the key word unmistakable without shouting.
  - The punch and chapter cards look like a well-set book page, which is exactly what makes the cartoon world feel considered rather than childish.
  - It also has the best chart: grey vs rust, hairlines, an honest source line.
- **Signage in the world should be drawn.** Text that physically exists in the 3D world (the Brain HQ signs, a note on the fridge) should carry the world's ink line, so Quiet hand's cream plates with a thin hand border belong there. Editorial's dark plates look a little like stickers over the set.
- **One rule covers both:** in the world, it is drawn (thin hand ink line, cream, Inter caps); over the world, it is typeset (Garamond + Inter, hairlines, the rust accent).
- **Quiet hand is the safer alternative** if the owner wants one family and less contrast with the cartoon. It is warmer and friendlier, but its all-Inter type is closer to an "app/startup" voice than an editorial one.

## What would change in STYLE.md (proposed, waits for the owner's yes)
- **§6 Lettering:**
  - Retire Comic Neue Bold for on-screen text.
  - Use EB Garamond (`_shared/fonts/EBGaramond.ttf`, 400–600) for titles, quotes and punch lines, and Inter (`_shared/toolkit/fonts/Inter.ttf`, 400–700) for labels, numbers, eyebrows and citations.
  - Comic Neue stays only for handwriting inside the world that a character wrote (the pin board's "DAY 1 !!", a sticky note).
  - Inter has a real minus sign (U+2212), so the "drawn minus bars" workaround would only be needed for Comic Neue props.
- **§2 Palette:**
  - Add paper `#F4EDE1` (graphics paper) and deep plum `#2A1F33` (title and punch fields, scrims).
  - Add a graphics accent, rust `#C4532D`.
  - The world's hot accent `#FF5B2B` stays for the one thing in the world (the alarm glow, the phone screen) and is no longer used for type.
- **§6 Visual cues, a new key-word rule:** one key word per frame, marked by colour, weight or a thin rule, never a block, glow, burst or stamp. Underlines clear descenders.
- **Layout:**
  - Every label goes through `label()` (sized from its words) and its check.
  - All text sits inside the 5% title-safe area.
  - Text over film sits on a soft scrim or on paper, never in a bordered box.
- **§6 Tally tape:** its "accent stamp with cream letters" result would become ink type with a rust rule, to match. This needs a redraw test first.

## Known faults / taste calls
- Taste: `ed_story`'s scrim is a fairly large dark patch, and the hero's "!" sits half under it. It is only this big because story_A has the old card baked in. In production the card is not drawn, so the scrim can shrink to the text.
- Taste: `qh_story`'s cream haze over the window covers the old card for the same reason. It reads as window light, but it is a workaround.
- `FIX:` the old bubble tail is painted out row by row (`cleanStory()`). At full size there is a 1–2 px smudge where the tail crossed the sill line, near (1300, 640). Invisible at 600 px. Gone once the stills are re-rendered without the old card.
- Taste: the chart bars are **illustrative** (the narration gives directions, not values). The source line says so, and it must stay if this chart ships.
- Taste: the source and journal lines are 22–26 px at 1080p (broadcast scale). They are small on a phone, so judge them at full size (`out/ed_notebook.png`, `out/ed_lower.png`).
- Taste: OUT TO LUNCH is the key sign, but it is the quietest plate in both directions (a thin rule or underline only). If it must be the first read of the frame, give it a bigger plate, not more colour.
- Taste: `qh_punch`'s mascot brings pink and yellow onto the plum field, so the two-colour rule there applies to the graphics only.
- The lower-thirds sit over the Brain HQ shot, because story_A's old card would show behind them.
- Not done: no animation or motion tests (stills only, as briefed). Nothing is committed, and STYLE.md is unchanged.
