# Loomis Fargo (Heist Anatomy ep. 3): status

One row per stage. "Waiting for you" means built and checked, not approved. Only the owner moves a row to "approved".
Last updated: 25 Nov 2026 (continuity fixed across all places; life rollout, sounds, contact sheets and full render still to come).

| Stage | State | Date | File | Notes |
|---|---|---|---|---|
| Gap list vs the 2D rulebook | **waiting for you** | 24 Nov | `review/GAPS_2026-11-24.md` | 19 gaps measured on the 23 Nov animatic; one decision for you (places: code-drawn, free, is the default) |
| Script + facts | **waiting for you** (edited 24 Nov) | 24 Nov | `script.txt`, `review/SCRIPT_REVIEW_2026-11-24.md` | Banter rule applied (4 voiced lines + 4 bubbles); 72 new cuts on words; pauses trimmed; 10 accuracy fixes from the lore check; read-aloud fixes. `check_script` 135/135, thread 23/23, voice 7/7, repeats: 3 left on purpose. 4 thread gaps and the larger rewrites listed for you, not applied |
| Banter lines (owner rule 24 Nov) | done | 24 Nov | `script.txt` | COP removed; EVERYMAN asks/reacts; TELLER keeps only the line about the law |
| Pace (base rule 24 Nov) | done in script | 24 Nov | `animatic/cuts.json` | 387 cuts (was 316); longest non-card hold 4.6 s; S11 passes |
| Voice | Kokoro (free), re-voiced 24 Nov | 24 Nov | `voice/`, `voice/words.json`, `voice/whisper_diff.txt` | Narrator bm_lewis + EVERYMAN am_adam + TELLER af_heart. 17:30. Word times from faster-whisper; every line heard in full. Oliver Silk (paid) only as the very last step, with your OK |
| Build scripts | done | 24 Nov | `animatic/*.py`, `pb_test/*`, `finn_test/*`, `thumb/make_thumb.py` | Repo-root finder (no `/Users/...`); 30 fps everywhere; render adds 4-subframe motion blur, CRF 17, jump scan |
| Sound | **waiting for you** (mix built) | 24 Nov | `animatic/sfx.json`, `animatic/spotting.md`, `animatic/mix.wav`, `animatic/mix_report.json` | No music. 363 sounds, each on something seen (thinned from 498: no stacked hits, at most 3 a second), 21 ambience beds. Voice 33.8 dB over the rest (rule 15), −14.0 LUFS, peak −1.2 dB |
| Animatic rework (sketch + colour, 1080p30) | **contact sheets waiting for you** | 24 Nov | `review/SHEETS_2026-11-24.html`, `review/sheets/` | 387 cuts, avg 2.7 s; every drawing finds its cue word; nothing still for over 1 s; background changes ~10–16 a minute from 19 sets. Full render (motion blur, jump scan) waits for your OK |
| Hair + life (owner notes 24 Nov) | **life approved 25 Nov; rollout to other places next** | 25 Nov | `review/LIFE_PILOT_2026-11-24.html`, `review/LIFE_PLAN_2026-11-24.md`, `review/pilot/` | Long/bob hair now round (episode override; kit untouched). Life piloted in bank, weekday depot, Mexico room; rest of the places planned, not drawn. New life has no sounds yet. Depot workers now in Loomis uniform |
| Continuity between shots (owner 25 Nov) | **fixed, waiting for you** | 25 Nov | `review/CONTINUITY_2026-11-25.html`, `review/continuity/` | 345 same-place cuts compared before/after; every clear break fixed (bank teller, counter reverses, Michelle vs customers, Mexico room/arrest/uniform, floating Ghantt, depot pallets + worker size, kitchen top/table/window/empty table, lot van/Steve/cars, road, FBI board/listening room/yarn, trailer truck). One layout per place shared by every angle. Not changed (your call): van load 4:48, mansion montage swaps, gate, court seal. word_miss 0, still_check 0. No video rendered |
| Full animatic | old cut (23 Nov) superseded | 23 Nov | `animatic/loomis_fargo_pb_1080p.mp4` | 18:15, from the old script; do not use |
| Look tests | done | 23 Nov | `pb_test/`, `finn_test/` | 41 s each; the full cut uses the pb look |
| Thumbnail | candidates | | `thumb/` | not picked |
| Upload copy | not started | | | |
