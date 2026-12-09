# Kratos test (2D look test): status

One row per stage. "Waiting for you" means built and checked, not approved. Only the owner moves a row to "approved".
Last updated: 24 Nov 2026 (look test v5 session).

| Stage | State | Date | File | Notes |
|---|---|---|---|---|
| Style board (10 styles) + 3 styles | done | 23 Nov | `kratos-styles/board10/`, `kratos-styles/out/` | made with Gemini |
| Prototype → pilot → v3 → v4 | done | 23 Nov | `kratos-v4/out/kratos_v4_hybrid.mp4` | 25 s, 1280x720, 30 fps, -13.7 LUFS. Rough: one background plate for every shot, floating limbs, low-contrast end title |
| Rebuild from scripts | v4 fixed | 24 Nov | `kratos-v4/build_v4_fixes.py`, `render_v4.py` | v4 now finds the repo from its own folder and uses the pinned `tk.CHROME` (rebuild matches the old parts within anti-aliasing, max 10/255 on 0.001% of pixels). Older folders (styles, prototype, pilot, v3) still hard-code `/Users/...` and launch the system Chrome: history only, not fixed |
| Voice | regenerable (free) | 24 Nov | `kratos-v4/voice_job.json` → `kratos-v4/voice/vo.wav` | `kit/voice.py` (Kokoro `am_onyx` + faster-whisper, word spellings from the script) rebuilds the narration from `kratos-v3/audio/beats.json`, each line at its old start. The original `vo.wav` (engine unknown) is kept. `words.json` mis-hearings fixed (Crotto's → Kratos, Aries → Ares, "into" → "in two", seers → sears) |
| Decision | **waiting for you** | | | Kratos/Ares/Blades of Chaos are Sony's (God of War). Recommendation: keep the style, test it on a story we're free to use |

**Superseded by the channel look test** (`2D/Kratos/look-test/`, 24 Nov): the v4 review's problems are fixed there in a new code rig, not by patching v4.
