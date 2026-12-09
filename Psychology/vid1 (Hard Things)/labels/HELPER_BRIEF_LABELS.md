# Label helper brief: Hard Things, Gate 1 round 1 (8 Dec 2026)

You add the narration keyword labels for ONE batch of the film. The owner approved the plan (`labels/plan.txt`) and the six samples
(`animatic/labels.js`, rows 1-6, seen in `animatic/review/labels_sample.mp4`): "Looks good". Your job: every row in your
`labels/batch_<k>.txt` becomes a row in your own file `animatic/labels_<k>.js`, placed and timed well, checked by looking.
Work only in your own files (listed below). Never edit labels.js, story.json, another batch's file, or any file not named here.

## Paths
- Video folder `V` = `2D/Psychology/vid1 (Hard Things)` (run commands from `Animation/`; quote paths).
- Your rows: `V/labels/batch_<k>.txt` (time is the plan's approximate view start; `narration` is the line around it).
- Your file: `V/animatic/labels_<k>.js` (already loaded by story.json; batch a already has 3 test rows: keep their style).
- The engine of labels: `V/animatic/labels.js` (read it once, whole: ~14K chars, it is .js). Styles: lblStamp, lblTagX (TAG,
  text may hold → ↑ ↓ ✓ ✗ drawn as chalk), lblRing, lblThink (bubble from his head), lblSum (upper third by default),
  lblBigX (big words over a dim, on the side away from his face), lblCross (written then struck out red + ✗).
  The older lblTag / lblBig are for the sample rows only; use lblTagX / lblBigX.
- Timing: `life(scene, t0, max, ready)` gives w0/w1 (rub-out) or makes the cut take it (end). Words: `w(scene, 'phrase', n)`.
- The narration words with times: `V/voice/words.json` (print only the window you need, e.g. with a python one-liner).

## Rules (the owner's, all binding)
- The first stroke starts ~0.25 s before the stressed word; a THINK lands on the line itself; a SUM writes along with the voice
  (give `tEnd`, the time its last word is said, and pass the same time as `ready` to life()).
- A label lasts ~1.5-3 s, then the hand-swipe rub-out; if its view ends less than 1 s after it is fully written, the cut takes it.
- Never over a face (the check prints LABEL OVER FACE); inside title-safe (CHALK FIT FAIL); never over the thing it points at.
- Colours: RED cost / avoid, GREEN reward / payoff, AMBER time and named ideas, CN.chalkW neutral (the plan row says which).
- Sizes: TAG ~50-58, SUM 64 (default), RING word 64, STAMP 46, BIG 156 (one or two short lines), CROSS 54. Readable on a phone.
- An arrow points AT the thing and starts clear of the words (not through a ✓ or the last letter).
- Keep the label wording of the plan; Kalam is drawn lowercase (BIG keeps case). Don't add labels that are not in your batch.
- Two labels must not be on screen in the same place at once; if two rows fall in one short view, stagger or place them apart.
- A row whose thing is not in the frame (the plan said "on the box" but the box is not shown then): place it where it reads
  best and say so in your report. Never edit a scene to make room.
- No paid tools. Never run `afplay`. Commit nothing.

## Token rules (binding)
- Images: only `look.py sheet` (up to 6 stills in one picture) for placement and staging, `look.py crop` for pixel checks
  (chalk legibility, arrow ends, ✓ shapes). Never open a raw frame. Don't reopen an image that hasn't changed.
- Read .md/.py over 4,000 chars by section (`python3 _shared/toolkit/section.py FILE --list`, then the sections you need).
- Batch commands: write several rows, then ONE stills call for all of them, then one sheet.
- Heavy browser jobs go through the lock: `bash _shared/toolkit/turn.sh <command>` (other helpers run at the same time).
- If your context grows ~150K past where you started, write what is done / left into your report and hand back.

## How to work
1. Read labels.js, your batch file, your labels_<k>.js. Print the words.json window for your span.
2. Stills of the bare frames where your labels will sit (a few per view, e.g. t0 + 0.6):
   `bash _shared/toolkit/turn.sh .venv/bin/python _shared/story-kit/tools/render.py "V" --stills 140.2,143.5,...`
   (files land in `V/animatic/build/still_<tttt.tt>.jpg`), then `look.py sheet` them (6 per sheet, --w 1000; a tile is
   1920/333 = 5.77 real px per sheet px when 3 columns wide). Choose positions in real 1920x1080 px.
3. Write the rows (one block per row, a comment with time + style + the narration word, like labels_a.js).
4. Stills of each label fully written (and a few mid-write / mid-rub-out), one sheet per 6; crop any label whose
   legibility, arrow or symbol you are not sure of. The stills command prints PAGE ERRORS: it must say none.
5. Fix and re-look until every row is right. Then the whole-span check, in the background-free foreground (it can take minutes):
   `bash _shared/toolkit/turn.sh bash -c '.venv/bin/python _shared/story-kit/tools/render.py "V" --range A,B > /private/tmp/lbl_<k>.log 2>&1; cp "V/animatic/out/render_report_range.json" "V/animatic/out/labels_<k>_range_report.json"'`
   with A,B = your span. Then grep the log and the report for FAIL, OVER FACE, LABEL, missing phrase, error. All must be clean.
   (Don't look at that mp4's picture; the stills are your look.)
6. Report back: rows added (count, ids), every row you placed somewhere other than the plan said and why, any fault left.

## Batch extras
- Batch a: also the WALL row "what does the math?" (122.5 s): chalk it on the window glass IN THE SCENE (its scene file
  in `V/animatic/scenes/`, using the scene's chalk helpers on the window surface, like other in-world chalk there), not in
  labels_a.js. You may edit only that one scene file for it. Check its sheet. Also re-check the 3 test rows already there.
- Batch c: also the PILE row "the effort itself" (317.3 s): chalked on the head-room back wall and STAYING there in every
  later view of that wall (it is the one deliberate exception to CONTINUITY.md's "older words are wiped, never piled up").
  Find where that wall's chalk is drawn (`git -C 2D grep -n` narrowly in V/animatic). The plan's last SUM (598.7 s, batch d)
  says the five habit ticks join the pile after it: add that too (the pile grows by "reward · bundle · plan · track · pile up"
  from the first view of that wall after 598.7 s). Update CONTINUITY.md's back-wall line with the exception. Tell the main
  chat exactly which files you edited.
- Batch d: the last SUM (598.7, checklist ticks in time with each word) is yours as a label; the PILE on the wall is batch c's.
