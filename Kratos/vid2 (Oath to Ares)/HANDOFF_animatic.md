# Hand-off: Kratos pilot "The Oath to Ares": stage 5 sketch animatic (Gate 1 approved)

History (every older line, word for word): `HANDOFF_animatic_LOG.md` next to this file. Trimmed 9 Dec 2026 (owner rule: under ~150 lines).

## Now
- GATE 1 APPROVED 26 Nov (round 5), committed. Stage 5 sketch animatic done: `out/oath_to_ares_sketch.mp4` (round-4 picture, round-5 sound; -14.3 LUFS, -2.2 dBTP, 485 sounds, 0 missing). Gate 1 page https://claude.ai/artifact/Jso4JBuCNUd2DH72P8GWNA (notes key v5); samples page https://claude.ai/artifact/HcULpuQVnpwBCViEmKYFEn; script notes page https://claude.ai/artifact/HPEKFvoWKMAwB7z47Brzig.
- Pilot: `2D/Kratos/vid2 (Oath to Ares)/`; script v2.4 approved 24 Nov (13 shots, 27 lines); scratch voice `voice/vo.wav` 158.5 s (Gaia `af_heart` 0.83, wife `af_sarah` 0.85, Kratos `am_onyx` 0.88; owner picked Heart + Sarah). Film 2:41, 79 script views -> 46 kept + 33 beats (`animatic/MERGES.md`). All 13 scenes done, `--check` 0 errors; code in `animatic/` (build_timeline.py, engine.js, cast.js, places.js, scenes/, render.py, CONTINUITY.md, HELPER_BRIEF.md).
- Sound design (26 Nov, owner picks): project skill `.claude/skills/sound-design/`; `sound/moments.json` holds 9 designed moments (picks: New for king hit, sky tears, Ares appears, 2nd fist, Blades land, king falls; first fist = round-4 sounds; clash and 3rd fist kept). Main cut at -14 LUFS (alternative `out/alt_m16_sketch.mp4`); `out/round4_sketch.mp4` kept. Listening page https://claude.ai/artifact/9d8iA6tXsSb6yYF1CygitG.
- Commit: Gate 1 commit made 26 Nov (script commit `089acb0`); stories repo HEAD at trim time `d4c8422`. The `.claude` hint at the file's end says media stays out of git.

## Lasting decisions
- Look (24 Nov, kept by the owner 25 Nov over `look-test-3`): Hero Chibi, No Edge, Olive Noon palette, Carved Stone cues, ash-white Kratos; kit `2D/Kratos/kit/kr.js`, `kit/voice.py`; channel file `2D/Kratos/CHANNEL.md` wins over `_shared/rules-2d/` where they conflict.
- Narration: plain past tense, third person, narrator (Gaia) never says "I" and never addresses the viewer; Gaia appears only as the stone eye in the hills; no line rewrites without the owner. Speech bubbles: short, lyrical, grammatical summary lines, wording approved by the owner.
- Mix (render.py `mix()` rewritten 25 Nov: level-match per file, true attack, 1 copy/0.3 s, max 3 at once, duck fx 6 dB / beds 8 dB, `build/mix_report.json` lists buried sounds); master is fixed gain + limiter (`sd.master`). Army follows Kratos in a0_open; places need Mage plates (price after asking exact gems first).
- Owner rules: free only unless the owner OKs an exact cost (never run `afplay`); no shortcuts, judge with real eyes; touch only `2D/Kratos/`, never `_shared/`; commit only own paths by name at an owner gate, message ends `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`; media stays out of git; the uncommitted `vid1 (Kratos test)/` changes are not ours; review notes in plain words.

## Open problems
- Sound library gaps: no war cry (tavern-crowd used), no chains (keys-moving). "Barbarian cry a bit muffled" (px-horde-roar / spartan-shout): retake later, quote generations first. Siren-like `cartoon-falling-whistle` is in render.py DROP; place-change whoosh removed (camera whip-pans use short-wind-swoosh).
- Possible follow-up offered: whole-film sound pass by measured role (e.g. king's footsteps use sub-only drum-impact-subtle; cartoon "boing" in a3_smash). Narration gaps before big hits: not answered, none made.
- Kit requests from helpers (shared files, not done): `poseAt` taking raw arrays; KING() front/face hook + headless option; ARES crouch option; kneel option in cast.js (now `a3sky_KRATOS`); `helmetUnder`; walk legs; counterCue star beside the value. Kit suggestion: move `look-test-2/cues.js` into `kit/`.
- Small items from earlier rounds (true peak 0.1 dB hot at first cut; NEXT kicker on last card small; a1_wife kr_east head pop fixed in round 2).

## Next step
Stage 7: `ART_LIST.md` with exact costs (owner approves any spend), per `STATUS.md` row 7; then the art, colour and final stages per `_shared/story-kit/PIPELINE.md`.
