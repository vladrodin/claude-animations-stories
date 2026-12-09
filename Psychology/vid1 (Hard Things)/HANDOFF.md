# Hand-off: Hard Things (Psychology)

Title: "Psychology of Hard Things: Why Your Brain Fights Effort (And How to Make It Crave It)". The channel's first own video.
History (every older section, word for word): `HANDOFF_LOG.md` next to this file. Trimmed 9 Dec 2026 (owner rule: under ~150 lines).

## Now
- Stage: stage 6 sketch animatic in 3D, Gate 1 review (owner notes round 1 of 8 Dec). Script locked (v2.1, `script.txt` hash `0bd10f62`). Narration final: Fish "Adrian", S3 Pro, Take 1, 1.12x, `voice/vo.wav` 10:14; never re-pace it. 209 views + 13 beats, film 10:17 (`animatic/build/timeline.json`, `animatic/MERGES.md`).
- All 47 scenes p01-p47 pass scenecheck in 3D (state of each: `animatic/packs/LEDGER.md` line 2; helper results `animatic/packs/RELAY_12.md`; Ended per scene in `animatic/CONTINUITY.md`). Review page (sketch render, old sound): https://claude.ai/artifact/RTh2FXM4k2QFYUWBUxEN5d. Pace page: https://claude.ai/artifact/J8y6sbohNg8kUshPhHz1rW.
- Commit: nothing committed since base `96e6581` (stories repo HEAD at trim time: `d4c8422`, "Baseline before the 2D company setup"). Kit changes (stage3d.js, cast.js, labels, voice_take.py, clarity) are uncommitted/untracked.
- Gate 1 round 1 (8 Dec): owner said the voice sounds unclear, SFX poor, needs more keyword labels. DECIDED: MEDIUM voice-clarity fix, built into the kit (`story.json` sound.clarity {cut_db 9}); sound-only mix rerun; the mp4 and review page still carry the OLD sound until the next render. LABELS: plan of 179 labels (123 new + 56 existing) OK'd by the owner ("Looks good"); built as rows in `animatic/labels.js` + `labels_a..d.js` (WALL/PILE in the scenes); `labels/plan.txt` is the source, page https://claude.ai/artifact/Lr1hEct88o4vKdbKYF6Pcy. Batches a, b, c, d looked at and fixed in chats 15-16. SFX plan: `sound/SFX_PLAN.md` (36 PixelLab generations / 56.8 s / ~$0.15, or 28 / ~$0.12 without the two beds); NOT approved, no paid sound before the owner OKs the exact list and price.

## Lasting decisions
- Brief/voice of the film (owner, 7 Dec): explain mechanism and why, almost no stats, little humour, calm dark deadpan; cold open on the report due Friday sliding into the kitchen, close calls back to the same Sunday night. Five habits H1-H5. Joke-pace check S5 does not apply (owner must accept the 2 S5 rows and the missing `timeline.json` by name).
- Look: Chalk Noir, now real 3D sets with a real moving camera (hero/others/rat are flat hand-drawn standees; all words and marks 2D chalk on camera-facing surfaces); 3D stage kit `_shared/story-kit/js/stage3d.js`. Screen direction: temptations/cost LEFT, hard thing/reward RIGHT; rack on the back wall (owner OK). Light: lights fine but never too much (STYLE.md §3). Treadmills use 'runFront'. Pilot p14 approved as the layout.
- Owner rules: free only unless the owner OKs an exact cost; never run `afplay`; review notes in plain words (quote the line, no shot codes); no shortcuts; commit nothing without the owner's yes (`_shared/GIT.md`: list this video's paths + `Psychology/CHANNEL.md`; media stays out). Final render only after the owner's notes and yes. Helpers burn context fast: narrow briefs, scenecheck in the foreground without turn.sh.
- Owner, 16th chat: "ease on the core usage ... not a standing rule, just for now": `labels/tools/ranges.sh` and `shots.sh` run `nice -n 19`, ranges `--pages 1`; ask before keeping. SP= in those scripts is that chat's scratchpad: change to yours.

## Open problems
- CHALK FIT FAIL "tag report 0" and "tag body 0" (labels_b.js, leave title-safe; glide kAt lines ~30-41 slides tags 898 px per weight; clamp cx into title-safe as batch a did for "sticky"/"sort"). Range b 125,300 to rerun after.
- "sum honest 0 0" (labels_c.js) set to [380,214] size 52, NOT rechecked: rerun range c 300,470.
- Old scene faults, not labels: p15 willingness CHALK FIT, p06 hard task, p08 price tag, street LIGHT at 126.8/128.5, 4 old p43 "log" CHALK FIT.
- Owner calls pending: "page count" tag was CUT (sticky note above already says it); CROSS "why you avoid" sits beside the board's struck "why ?"; "purpose" tag repeats p42's wall word; short labels the cut takes.
- Polish later: home kitchen->desk travel dim; desk lamp oval on the home back wall (needs a second directional light in stage3d.js); hero feet under the desk; lab hall/gym wides dark. Kit change wanted (owner OK needed): `LOOK.chapterTicks` (engine.js always plays typewriter ticks under the chapter banner). No chalk-writing sound in the pack.
- Not checked first-hand: Hull's book (H43), KB14, IKEA paper full text (N12), 76% diary figure (A11); none is spoken as a number.

## Next step (17th chat)
1. Fix "tag report" / "tag body" title-safe; rerun range b 125,300 and range c 300,470 (labels/tools/ranges.sh): no new LABEL OVER FACE / CHALK FIT FAIL.
2. `timeline.py`, then `render.py --mix` (labels' sounds in).
3. Show the owner in plain words: review stills (part 1: 15.84, 38.13, 54.90, 67.76, 106.56, 122.38; part 2: 130.29, 166.82, 175.90, 215.95, 257.78, 279.79; part 3: 331.17, 349.23, 379.76, 392.08, 423.83, 432.64; part 4: 486.43, 508.34, 516.20, 576.22, 603.52, 614.63; look at them first, rerun shots.sh own1..own4 if the scratchpad is gone), the SFX plan with its price, the "page count" cut and the "why you avoid" question. Wait for the PixelLab OK.
4. Then the low-load full render (--pages 1, nice; the picture needs one full render for the labels) and the review page with full-quality audio; owner reviews and leaves notes, then final render.

## Files (pointers)
`RESEARCH.md`, `SOURCES.md`, `facts.json`, `OUTLINE.md`, `script.txt`, `build/shots.py` + `build/make_check_script.py` (re-key maps if paragraphs change), `voice/` (`take_raw/take1.mp3`, `vo.wav`, `words.json`), `animatic/` (CONTINUITY.md, places*.js, cast.js, labels*.js, scenes/, packs/, HELPER_BRIEF.md, SCENE_BRIEF.txt, FIX_BRIEF_12.txt), channel notes `2D/Psychology/CHANNEL.md`, `STYLE.md`; pipeline `_shared/story-kit/PIPELINE.md`.
