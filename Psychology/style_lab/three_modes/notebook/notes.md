# Notebook mode (2D): notes, 7 Dec 2026

Files: `frame.html` + `notebook.js` (pure 2D canvas, shoot.py contract), `out/note_study.png`, `out/note_result.png`. Render: `bash _shared/toolkit/turn.sh .venv/bin/python 2D/Psychology/style_lab/shoot.py 2D/Psychology/style_lab/three_modes/notebook/frame.html` (0 errors). Three look rounds, each at 600 px plus full-size crops of the lettering.

## What I drew
- **Shared stack:** a teal desk with a soft pool of light from the top left and a camera vignette. Far back is a closed sage notebook, blurred 7 px. Two cream under-sheets are offset and rotated about 2° each way (soft, 1-1.6 px). The page itself is square to the camera, with a hand-cut wobbly edge, three punched holes, a terracotta margin line and mustard rules. Foreground: a big yellow pencil across the bottom-left corner, blurred 9 px, with a long soft shadow. Every lifted sheet drops a warm shadow (rgba(74,46,24,0.3)) down and to the right, away from the top-left light, and has a pale lip on its lit edge (same method as depth.js). Grain on top. All lettering is Comic Neue Bold on the unrotated page layer, so it is sharp and never slanted.
- **note_study:** a big terracotta "2012" with a terracotta underline, then "Hofmann / & Baumeister" in plum. Three rows, one per ruled line:
  - a buzzing indigo phone with a terracotta ping dot: "pinged people all day"
  - a pink donut: "What are you CRAVING?"
  - the donut under an ink no-entry ring: "What are you RESISTING?"
  - CRAVING and RESISTING are underlined by hand.
  - A mustard sticky note "no lab, just real life" is held by a terracotta paper clip and hangs over the page's right edge.
- **note_result:** the title "HIGH SELF-CONTROL" (underlined) with "reported..." under it. Three rows (desires / inner conflict / resistance), each with:
  - a long teal "low" bar;
  - a short accent `#FF5B2B` "high" bar;
  - an ink down arrow.
  There are no numbers, and the bar lengths only show "much shorter". A sage paper clip sits on the right edge, and the brain bookkeeper sits in the bottom-right corner as a small die-cut sticker (focus face).

## What works
- At 600 px the first read is right in both frames: "2012" in the study, the three short orange bars in the result.
- The depth reads as paper on a desk, not a slide: the sheets under the page, the lifted sticky note and clip, the blurred pencil in front and the blurred notebook behind.
- Accent: used only on the HIGH bars in note_result. note_study has no accent; its year is terracotta under the numbers rule.

## Taste calls for the owner
- LOW bars are teal, matching the desk, so the eye goes to the orange. Mustard was the alternative, but it fights the mustard rules.
- "no lab, just real life" on the sticky note is my own addition: a prop that says the study took place in normal life. It is true to the study (experience sampling) but is not in the narration. Cut it if the Notebook should only show words from the narration.
- Row 1 says "pinged people all day" rather than "through the day", to fit one line at 76 px.
- I gave the brain sticker the neutral "focus" face. "Smug" looked grumpy at sticker size. He is optional and could be cut.
- The legend tags "low" and "high" are 50 px (about 16 px tall at 600 wide): readable, but the smallest text on screen.

## Fix pass (7 Dec 2026, note_result only; note_study re-rendered, 0 errors)
- Per-bar "low"/"high" words dropped. A legend under "reported..." now has a teal swatch "low self-control" and an orange swatch "HIGH self-control" (Comic Neue Bold 54 px). Chosen over per-bar labels because it is cleaner and the bars can run longer. Down arrows kept beside the short bars.
- Bars start right after the widest row label (gap about 50 px, was about 470) and run to 110 px from the page edge, so the chart fills the page. Rows moved down about 40 px for the legend.
- Brain sticker arms are shorter, bend out and up at the elbows, hands up in a small cheer.

## Known faults
- FIX (minor): a mustard ruled line runs through the legend text baseline; harmless at 600 px.
- Looked at 1 round (600 px + full-size crops of legend and sticker): clean.

## Fix 7 Dec
- fixed 7 Dec: note_result brain sticker moved to (1525, 965) and shrunk 0.44 to 0.3: clear of the last teal bar, inside the page corner.

## labels + accent (7 Dec)
- Owner: "Make the labels better and clearer. We need accent on key words." Accent `#FF5B2B` is now ONLY on key words; everything else is plum ink, terracotta (year, HIGH bars), teal/mustard.
- note_study: CRAVING / RESISTING are 112 px accent with a 10 px accent hand underline; "What are you" stays ink at 78 px. Row 1 label 88 px. "Hofmann & Baumeister" 88 px (was 74) beside the 2012. Sticky note narrowed and moved right to clear the names.
- note_result: row labels are the narration's words: WEAKER desires / LESS inner conflict / LESS resistance (key word 90 px accent, rest 72 px ink). Title "HIGH SELF-CONTROL / reported..." in ink (112 px). HIGH bars and legend swatch are terracotta `#C8402A` (reads clearly against teal and is distinct from the accent); LOW stays teal. Legend kept as bigger swatches "LOW self-control" / "HIGH self-control" (50 px); chosen over direct bar labels to keep the page uncluttered. Rows spaced out, bars shortened to leave room for the brain sticker; sage clip moved down so it no longer covers the legend.
- Known faults: none. 0 page errors; looked 2 rounds (600 px sheet + full-size crop).
