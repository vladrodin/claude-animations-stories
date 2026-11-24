# Knightsbridge night job (approved 17 Nov 2026, 22:3x MSK; starts 1:00 MSK 18 Nov; the app restarted at 00:02, schedule re-armed)

User: "at 1:00 am moscow time, i want you to do everything untill the end" + "Yes" to the budget below.

## Budget (hard stop)
- Voice: at most 25,000 ElevenLabs characters (expected ~18,500; pool had 372,704).
- Gems (Mage, Sunburst 2.5 @2K, 1 ref = 37): at most 780 (expected ~592: 14 backgrounds + 2 thumbnails; ≤4 rerolls).
- Algrow studio credits: 0. Check the Mage balance on the first image; stop paid work if short.
- Keep a running tally in build/night_spend.json. Never exceed; if a step would, skip it and report.

## Steps, in order (one heavy job at a time; renders never in parallel)
1. Free checks on the sketch: check_ui.py (overlap/edge), action continuity, act-every-line (idle ≤2.5 s), no-jump-cuts; fix.
2. Voice: voices.json + voice_direction.json (copy Brink's-Mat setup: Oliver Silk jfIS2w2yJi0grJZPyEsk, eleven_v4, tags, pause_cap 0.6);
   eleven_voice.py plan -> generate_tts per job -> ingest; V1 word check; re-take only failed lines. Then script.py timeline,
   word times, build_cuts.py; agents' hard-coded times (k4/k7 etc.) remapped (Brink's-Mat remap_times.py idea).
3. Backgrounds (14): batch 1 centre x7, batch 2 office/ascoli/road/hotel x4, batch 3 italian side street, Brixton prison room,
   London party doorway x3. Style ref = brinks-mat art/img/gr_wide_flat.jpg; other angles of a place use its own wide as ref.
   No people, no text. Interiors one scale (door ≈ 1.3x adult). Reuse Brink's-Mat squad/int/bailey/commons/desk plates (0 gems).
   Then plates under the code characters (zz_plates.js pattern, brightness .84 / saturate .88), collision sweep, floor/scale fixes.
4. SFX on visible actions only (Brink's-Mat sfx_plan.py pattern + local library), no music; mix.
5. Final QA: scan.py, check_ui.py, full-size start/mid/end stills, fresh-eyes reviewer (legal + accuracy + clarity); fix; final render.
6. Thumbnail: 2 Mage ideas (Brink's-Mat thumb pattern), title text in code: "How a Customer Emptied 120 Safe Deposit Boxes"
   (thumb word CLOSED FOR SECURITY). Upload pack UPLOAD.md (chapters, description, sources line) for the channel (then called Getaway Math; renamed Heist Anatomy 23 Nov, branding in 2D/Heists/channel/branding/). NOTHING is uploaded or published.
7. Report page/file for the morning + keep every rejected take/image so the user can swap. Commit this video's files only on
   claude/heist-knightsbridge-89f7f4 at the end (standing approval 17 Nov: commit the video's branch at approved gates; never merge).
   Large binaries (mp4) stay gitignored.

## Gates the user is asleep for (decided by me, reversible)
Voice delivery = approved Brink's-Mat settings; art batches judged by me against the approved look; sound plan by the SFX rules.
