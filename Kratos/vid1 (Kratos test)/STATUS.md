# Kratos test (2D look test): status

One row per stage. "Waiting for you" means built and checked, not approved. Only the owner moves a row to "approved".
Last updated: 24 Nov 2026 (status audit).

| Stage | State | Date | File | Notes |
|---|---|---|---|---|
| Style board (10 styles) + 3 styles | done | 23 Nov | `kratos-styles/board10/`, `kratos-styles/out/` | made with Gemini |
| Prototype → pilot → v3 → v4 | done | 23 Nov | `kratos-v4/out/kratos_v4_hybrid.mp4` | 25 s, 1280x720, 30 fps, -13.7 LUFS. Rough: one background plate for every shot, floating limbs, low-contrast end title |
| Rebuild from scripts | works | 24 Nov | | `build_*`/`art_*` scripts launch the installed Google Chrome (`channel="chrome"`, tested 24 Nov); the 2D channels use the pinned `tk.CHROME` build instead, so a Chrome auto-update can change how these draw |
| Voice | can't be regenerated | | `kratos-v3/audio/vo.wav` | no TTS script in the folder; `words.json` has mis-hearings (Crotto's, Aries) |
| Decision | **waiting for you** | | | Kratos/Ares/Blades of Chaos are Sony's (God of War). Recommendation: keep the style, test it on a story we're free to use |
