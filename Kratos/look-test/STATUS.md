# Kratos channel look test: status

One row per stage. "Waiting for you" means built and checked, not approved. Only the owner moves a row to "approved".
Last updated: 24 Nov 2026.

| Stage | State | Date | File | Notes |
|---|---|---|---|---|
| Voice (free) | done | 24 Nov | `voice_job.json` → `voice/` | Kokoro: narrator `am_michael` 1.0, Kratos `am_onyx` 0.88; whisper matches the script word for word |
| Contact sheet | checked | 24 Nov | `out/contact_sheet.jpg` | 22 stills every 0.5 s; fixed on review: crossing knees, worried brows, stiff "hips" arms, egg head, chest-wide hatching, bubble tail, a city wall Sparta never had |
| Render | **waiting for you** | 24 Nov | `out/kratos_looktest.mp4` | 1920x1080, 30 fps, 318 frames, 4 motion-blur subframes, CRF 17; 0 page errors; no single-frame jumps; point swing checked frame by frame (`out/frames_point.jpg`) |
| Sound | checked | 24 Nov | `out/render_report.json` | 49 effects + fire/wind beds, no music; voice 18 dB over the background (median), background louder in 0% of speech frames; mp4 −14.2 LUFS, −1.4 dBTP |
| Title fix (v4) | **waiting for you** | 24 Nov | `out/title_fix.jpg` | dark ink on torn parchment, 13.8:1 contrast, vs v4's grey on dark fire |
| Owner OK of the look | **waiting for you** | | | then: topic and script, `check_script.py`, free sketch animatic, contact sheets before any full render |

Rebuild: `.venv-voice/bin/python 2D/Kratos/kit/voice.py 2D/Kratos/look-test/voice_job.json 2D/Kratos/look-test/voice`, then
`.venv/bin/python 2D/Kratos/look-test/render.py --sheet` (check) and `.venv/bin/python 2D/Kratos/look-test/render.py` (render).
