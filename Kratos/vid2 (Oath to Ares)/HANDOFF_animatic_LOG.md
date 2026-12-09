History moved from HANDOFF_animatic.md on 9 Dec 2026 (owner rule: hand-offs under ~150 lines). Newest state is in HANDOFF_animatic.md.

# Hand-off: Kratos pilot "The Oath to Ares": stage 5, free sketch animatic → Gate 1

Paste this file's path into a new Claude Code session in `/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation` and say
"start this". Written 25 Nov 2026 after the script gate was approved (commit `089acb0`).

## Where things stand
- **Channel:** 2D Kratos (`2D/Kratos/`). The look was approved 24 Nov: Hero Chibi · No Edge, Olive Noon palette, Carved
  Stone cues, ash-white Kratos. The reference render is `2D/Kratos/look-test-2/out/kratos_looktest_v2.mp4` and its code is
  `look-test-2/scene.js`, `cues.js`, `render.py`. The shared channel kit is `2D/Kratos/kit/kr.js` (the look in code) and
  `kit/voice.py` (free Kokoro voice + word times).
- **Pilot:** `2D/Kratos/vid2 (Oath to Ares)/`. `STATUS.md` rows 1–4 are done. **Script v2.4 was approved by the owner on
  24 Nov.** It has 13 shots and 27 lines, about 2:44 by estimate. Notes page: https://claude.ai/artifact/HPEKFvoWKMAwB7z47Brzig
- **This stage:** row 5, the free sketch animatic, then row 6, **Gate 1**: the owner approves the staging and timing.

## Read first
1. `2D/Kratos/vid2 (Oath to Ares)/STATUS.md`, then `script.txt`. Every shot carries `@angle`, `@cut "phrase": [view]`,
   `@cast/@look/@body/@move/@state` and story tags. The script is the plan; stage exactly what it says.
2. `2D/Kratos/CHANNEL.md`: narrator, voices, look and cues for this channel. `2D/Kratos/KINO_SCRIPT_STRUCTURE.md`: pacing.
3. `_shared/rules-2d/BUILD.md`, `STAGING.md`, `MOTION.md`, `SOUND.md`: the 2D base rules. Where they conflict, the
   channel file wins.
4. `2D/Kratos/look-test-2/` (STATUS, scene.js, render.py): copy its approach (a `draw(t)` page, Playwright render,
   contact sheets), but load `kit/kr.js` instead of copying it.

## What to do, in order
1. **Gaia voice samples (free).** Render the opening line ("The earth saw every mortal who walked on it…") and one
   battle line in 4–6 female Kokoro voices (the draft pick is `bf_emma`; also try e.g. `af_heart`, `af_bella`, `bf_isabella`,
   `af_nicole`, `bf_alice`). Use `.venv-voice/bin/python 2D/Kratos/kit/voice.py job.json outdir`. Put the samples on a
   small page or send the files, and **ask the owner to pick**. Kratos stays `am_onyx` at 0.88. The wife is `af_sarah`
   (draft): offer 2 options for her line.
2. **Scratch voice + word times** for the whole script with the picked voices: `voice/vo.wav` + `words.json` (the spelling
   comes from the script). Read `whisper_diff.txt`. Measure the real length against the estimated 2:44.
3. **Sketch animatic:** every shot blocked in the code look on plain plates. Cuts land on the `@cut` words (word times),
   at most ~4–5.5 s per angle. Chapter cards, place card, name tags, Carved Stone cues and the BATTLES LOST counter all
   timed on words. Characters are grounded and keep their marks across views (no jump cuts). Split the work into per-act
   shot files (`a0_open.js`, `a1_*.js`, `a2_*.js`, `a3_*.js`, `end.js`).
4. **Checks before render:** run `node --check` on every file and confirm 0 page errors and every cut drawn. Make a
   contact sheet per act (one frame every 2 s), plus stills inside cuts to check motion. Then sweep with real eyes for
   cropped legs, floating hands or props, text over faces, empty 4 s stretches and things that don't match the narration
   (the faces must match the mood).
5. **Render the sketch mp4** (1920x1080, 30 fps; sketch quality is fine for the plates, but the full pipeline still runs).
   The mix is the scratch voice only, plus simple effects on visible action if it is cheap; **no music**. Watch the whole
   thing at full size before showing it.
6. Update `STATUS.md` rows 5–6 and ask the owner for Gate 1 (show the mp4 + contact sheets). After Gate 1, row 7 is the
   art list with **exact costs**.

## Progress (25 Nov)
- Step 1 done: samples page https://claude.ai/artifact/HcULpuQVnpwBCViEmKYFEn. **Owner picked Heart + Sarah** (takes chosen by me:
  Gaia `af_heart` 0.83 storytelling pace, wife `af_sarah` 0.85, Kratos `am_onyx` 0.88; script `# VOICES` line updated).
- Step 2 done: `voice/job.json` (built from the script, chapter gap 1.3 s so the chapter banner holds ~2.1 s, owner cap 1.3 s),
  `voice/vo.wav` 158.5 s, `words.json`. whisper diffs are only spelling ("Aries", "50"); "look down" confirmed by medium.en.
- Step 3 in progress. Built (all in `animatic/`): `build_timeline.py` (script cuts on word times; cuts < 1.85 s after the one before
  become BEATS inside the view before, best set per scene; 79 script views -> 46 kept + 33 beats; `MERGES.md` for the owner),
  `engine.js` (timeline, cam, push 0.24 s between places, chapter banner, stone cues, NOT DRAWN card, sound plan, ambience per
  scene), `cast.js` (KRATOS, SOLDIER, WIFE+daughter, BARB, KING, ARES on the approved rig), `places.js` (gaia_hill, sparta_day,
  sparta_march, home_dusk, field_night, field_sky, field_smoke), `index.html`, `render.py` (--check, --sheet, --scene id, --stills,
  render with mix + loudness report), `CONTINUITY.md`, `HELPER_BRIEF.md` (one helper per scene writes `scenes/<id>.js`),
  `test/cast_test.html` (smoke test of cast + places).
- Known: gaia_hill face reads like a lizard (a0_open helper owns the fix); home_dusk storm clouds look like see-through bubbles
  (a1_wife helper owns it). The 1.85 s minimum vs the script's cut density is reported to the owner at Gate 1 (MERGES.md).
- Pilot `a1_fifty` drawn and reviewed (good; fixes sent: end close-up framing/expression, SPARTA card over helmets).
  Done + reviewed: a0_open (gaia_hill redrawn; end_count frames the eye with `gaiaCam(...)`), a1_fifty, a2_horde, a1_wife, a1_loyal (city wall removed: Sparta had none; banner poles; Kratos clear).
  a2_massacre done (shocked close-up, eyes-only ECU). Blood now shared: cast.js `KR_BLOOD` (bloody + bloodRun).
  a3_sky done (fierce pledge face `a3sky_fierce`, KR_BLOOD). Its `a3sky_KRATOS` (kneel) + `a3sky_ARES` are reused by a2_king/a2_oath/a3_smash/a3_blades.
  a3_king done (head pop; field_smoke has a real shield mound `fsmkPileY`). a2_king done (stunned kneel CU, open shaking palms; no Spartan in the ring).
  a2_oath done (burning-resolve eye CU; top view reads as men standing).
  a3_smash done (prefix a3m_; king reveal reframed against the sky). a3_king switched to `a3b_blade`.
  a3_blades done (blades drawn by `a3b_blade`; a3_king + end_count told to use it).
  Seam sheets (out/seams1.jpg, seams2.jpg, 11 cuts) checked: all clean except a3_smash→a3_blades (king + heap jump): fixed and re-checked.
  end_count drawn (nextCue end time fixed in engine.js 99→999); fix sent (chains close-up read as a grin).
  end_count done (grim faces everywhere). ALL 13 SCENES DONE. `--check`: 0 errors, 0 undrawn, 445 sounds. `--sheet` made (out/sheet_a0..end).
  Whole-act sheets checked: no drift. One fault: a1_wife ~47.16 s Kratos walks through his wife (fixed: he passes in front of her).
  RENDERED + WATCHED 25 Nov: out/oath_to_ares_sketch.mp4 (2:41, 1080p30, 202 MB); render_report.json: −14.5 LUFS, TP −1.4 (0.1 over the
  −1.5 aim), voice median 18 dB over the beds, 0 missing sounds, no silence over 2 s. Watched at 1 frame/s (scratchpad sheets).
  Known small items to fix with the owner's Gate 1 notes (one re-render): a1_wife kr_east (48.4 s) opens with Kratos's head rising
  in from the bottom edge for ~0.3 s; true peak 0.1 dB hot; NEXT kicker on the last card is small.
  STATUS rows 5–6 updated. Owner asked about style uniqueness: options in `../look-test-3/`; owner kept style 0 (25 Nov). GATE 1 NOTES (25 Nov, not approved): (1) sound effects bad: overlap, start late, hard to hear -> render.py mix() rewritten (level-match per file, true attack, 1 copy/0.3 s, max 3 at once, duck fx 6 dB / beds 8 dB, build/mix_report.json lists buried sounds); (2) 0:10 Kratos walks alone after the army shot -> army must follow in a0_open; (3) places too plain: price Mage plates (ask exact gems first); (4) speech bubbles when characters speak: short lyrical, grammatical summary lines -> owner approves wording first. DONE 25 Nov round 2: (1) mix rewritten + re-rendered (445 in, 233 placed, 71 repeats + 141 crowded dropped, voice median 10.9 dB over bg, −14.6 LUFS, TP −1.4, 11 buried in build/mix_report.json, spotting list there too); (2) a0_open army follows into gaia_feet + counter0 (closed-up rank in the close framing, one whole soldier fits; two would need a wider camera); a1_wife kr_east camera follows his dip (no head pop at 48.4 s). Review page republished (notes key v2, 400k 720p copy: 13.5 MB timed out on upload). Sound library gaps: no war cry (tavern-crowd used), no chains (keys-moving). Round 3 (25 Nov, owner OK'd bubbles + one test plate): 5 bubbles in a1_wife (3), a2_oath, a3_sky (split 'My life is yours.' / 'Your will is mine.'; two-line helper `a3sky_bubble`). Test plate `art/img/home_dusk.jpg` (37 gems, Mage gpt-image-2.5-sunburst, 1 ref = sketch still) + `art/plate_test.py` (runtime overlay, no scene change) -> `art/img/test_*.jpg`: fits, wife in doorway; soft in close-ups (3x upscale) -> close plates or depth blur. Owner: plate test liked ('yes we need to test a background' -> done; full set not yet OK'd). SOUND (26 Nov): owner chose PixelLab ('good enough'), Sonniss 2026 skipped (track list has no chains/war cries/marching; disk only 11 GB free). 24 sounds + 4 test sounds made (76 gens total), owner: 'use all the new ones'. Files `sound/px/px-*.wav` (out of git); wired by render.py tables SWAP_ALL / SWAP_SCENE / BED_SWAP / EXTRA_BEDS / EXTRA_EVENTS / HERO (no scene file changed); loop() crossfades beds; crowding counts only the loud part; final alimiter 0.76 -> −14.8 LUFS, TP −2.0. List: `SOUND_LIST.md`. Round 4 render + review page next; then ask Gate 1 again. On approval: commit only our paths (list by name), then stage 7 (ART_LIST.md).
- ROUND 5 SOUND DESIGN (26 Nov). Owner: "we might need a skill that equalizes sounds... when the barbarian king hits, it feels very eh".
  New project skill `.claude/skills/sound-design/` (SKILL.md, references/, scripts/catalog.py + design.py + moments_page.py).
  King hit was weak because: hammer slam 85 % sub-bass + slow rise (silent on phones), a whoosh classed as a hit by its name,
  a knife click for the sword snapping, crowd + mud on the same instant, no dip before, effects capped 4 dB under the narration.
  Now `sound/moments.json` holds 9 designed moments (armies clash, king hit, sky tears, Ares arrives, 3 god fists, Blades land,
  king falls): layered stacks, dip before, crack may top the voice for 30 ms. render.py imports the skill; the master is now
  fixed gain + limiter (`sd.master`: loudnorm had been silently going dynamic), float pre-master, voice compression, spike control.
  Picture unchanged: new audio muxed onto round 4 (`out/round4_sketch.mp4` kept). Main cut −14.3 LUFS / −2.0 dBTP;
  alternative `out/alt_m16_sketch.mp4` at −16 LUFS. Measured on the final file: new beats round 4 on 7 of 9 moments; at −14
  3/9 clear the bars, at −16 4/9; the fists and the clash stay limited by narration right before them.
  Listening page (old / new / quieter master): https://claude.ai/artifact/9d8iA6tXsSb6yYF1CygitG (`sound_test/moments/`).
  OWNER PICKS (26 Nov): New for king hit, sky tears, Ares appears, 2nd fist, Blades land, king falls; first fist = Before
  (moment removed, round-4 sounds); clash + 3rd fist no pick (kept). Picked the -14 column (main cut stays -14). Notes:
  "barbarian cry a bit muffled, not quality, okay for now" (px-horde-roar / spartan-shout: retake later, quote gens first);
  "siren" in 2nd fist = cartoon-falling-whistle (now in render.py DROP); "transitions have a weird sound" = engine.js
  place-change whoosh-transition (removed; the camera whip-pans now use short-wind-swoosh). Narration gaps not answered: none made.
  ROUND 5 cut: out/oath_to_ares_sketch.mp4 (-14.3 LUFS, -2.2 dBTP, 485 sounds, 0 missing), round-4 picture. Gate 1 page
  Jso4JBuCNUd2DH72P8GWNA = round 5 (notes key v5). GATE 1 APPROVED 26 Nov (round 5), committed. NEXT: stage 7 (ART_LIST.md). Possible follow-up offered: whole-film pass
  (all sounds picked by measured role; e.g. the king's footsteps use sub-only drum-impact-subtle; cartoon 'boing' in a3_smash).
- Kit requests from helpers (not done; shared files): `poseAt` taking raw arrays; KING() front/face hook + headless option; ARES crouch
  option; a kneel option in cast.js (now `a3sky_KRATOS`); `helmetUnder`; walk legs; counterCue star beside the value (end_count draws its own).
  Then seam checks, whole-act sheets, `render.py --check`, `--sheet`, blind layout review, render, watch whole, STATUS rows 5–6, Gate 1.
- Kit suggestion (not done, `_shared/` untouched): move `look-test-2/cues.js` into `kit/` (the animatic loads it from look-test-2).

## Owner rules (must keep)
- **Free only at this stage:** Kokoro voices, code-drawn art. A paid voice or paid AI images only after the owner OKs an
  exact cost. Never run `afplay`.
- **Narration as approved:** plain past tense, third person, and the narrator (Gaia's voice) **never says "I"** and never
  talks to the viewer. Gaia appears only in pictures, as the stone eye in the hills. Do not rewrite lines; any script
  change goes back to the owner on the notes page.
- **No shortcuts:** a test means smaller scope, never lower craft. Verify every item and judge the output with real eyes,
  not only the checks. Ask before anything that costs money.
- **Git:** touch only `2D/Kratos/`, never `_shared/` (write kit suggestions in the hand-over note instead). Don't switch
  branches. Commit only your own paths, listed by name (never `git add -A`), and only at an owner gate, ending the message
  with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Media stays out of git. The uncommitted
  `vid1 (Kratos test)/` changes are not ours; leave them alone.
- **Review notes in plain words** for the owner: quote the line, no shot codes or jargon.

## Done looks like
A sketch mp4 of the whole pilot with the scratch voice, a contact sheet per act, all checks clean, STATUS rows 5–6 updated,
and the owner asked to approve Gate 1.
