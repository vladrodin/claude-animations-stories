# Kratos pilot: "The Oath to Ares" (3 min): status

The first real clip on the approved look (`../look-test-2/`, approved 24 Nov), used to build this channel's full
production pipeline end to end. It is a 3-minute test, so it is shorter, but every step of the pipeline is done in full.

**Owner picks (24 Nov):** narrator is Gaia (CHANNEL.md); topic is the oath to Ares (the undefeated captain, the barbarian horde, the defeat, the oath, the
Blades of Chaos); the narrator tells it in the third person (owner, 24 Nov; first picked "you", changed after reading v1.1). **Target:** about 3:00, ~160 words a minute (~480 words, Kino's pace), a cut every
~3 s (~60 shots), Olive Noon Sparta, then darker moods for the battle and the oath.

Order of work: the 2D base (`_shared/rules-2d/BUILD.md`), with this channel's choices from `../CHANNEL.md`.
One row per stage. Only the owner moves a row to "approved".

| # | Stage | State | Output | What it means |
|---|---|---|---|---|
| 1 | Lore brief | done 24 Nov | `facts.json` (16 claims), `SOURCES.md` | every story beat sourced to the games' own cutscenes (God of War 2005 and II: words from the transcripts, pictures checked frame by frame); no claim without a source |
| 2 | Script | v2.4, 24 Nov (your notes: no narrator "I" lines, no dry aside in the montage, "hungrier" and "He began" made plain): rebuilt on KinoMakesSense's script structure (`../KINO_SCRIPT_STRUCTURE.md`): plain past tense, third person, start in order with no flash-forward, Gaia never says "I" (owner picks, 24 Nov). Older versions in `build/` (v1.1 "you", v1.2 present tense, v2.0, v2.1, v2.2, v2.3) | `script.txt` | 13 shots, 2:44 estimated; chapter cards, a plot turn every 15–25 s, the vow and the wife's line as the only performed lines; every shot has `@angle` and `@cut "phrase"` and story tags |
| 3 | Script checks | all pass, 24 Nov (check_voice V1 'past tense' fails on purpose: the owner picked past tense) | `build/review/*_v2_1.json`, `kino_structure_v2_1.md`, `thread_reader_v2_2.json` | `check_script.py`, `check_voice.py`, `check_repeats.py`, `check_thread.py`, story-logic read, lore check against the games' cutscenes, Kino structure check |
| 4 | **Script gate** | **approved 24 Nov (v2.4)** | notes page https://claude.ai/artifact/HPEKFvoWKMAwB7z47Brzig | you read it, leave notes inline, approve |
| 5 | Free sketch animatic | done 25 Nov: voices Heart (narrator 0.83) + Onyx (Kratos) + Sarah (wife), owner picks; 158.5 s of voice, film 2:41 (161.17 s); 13 scenes, 46 views, 33 beats (`animatic/MERGES.md`); 0 page errors, 0 undrawn, 445 sounds, −14.5 LUFS, true peak −1.4 dBFS, no silences over 2 s; every scene reviewed, all seams + whole-act sheets checked, watched whole | `animatic/out/oath_to_ares_sketch.mp4`, `animatic/out/sheet_a0..a3,end(_cuts).jpg` | Kokoro scratch voice + word times, every shot blocked in the code look with plain plates, cues timed on words |
| 6 | **Gate 1** | **APPROVED 26 Nov (round 5)**: notes of 25 Nov done over rounds 2-5 (sound rebuilt with PixelLab + sound-design skill, army at 0:10, 5 speech bubbles, one test plate); open for later: barbarian cry retake, full plate set (cost to quote) | sketch mp4 | you approve the staging and timing |
| 7 | Art list + cost | | `ART_LIST.md` | new characters (barbarian king, Ares, Spartan soldiers' acting), props (Blades of Chaos, chains), places; paid AI plates only if you OK an exact cost |
| 8 | Art in batches | | contact sheet per batch | code rig poses and props; plates |
| 9 | Shots act by act | | per-act shot files | acting on the word, gag accents, Carved Stone cues |
| 10 | Sound | | spotting map + mix | effects on what is seen, ambience beds, no music, −14 LUFS |
| 11 | **Gate 2** | | full-colour mp4 | you approve the picture |
| 12 | Paid voice (optional) | | `voice-paid/` | only with your OK and the exact cost, then re-timed |
| 13 | Final render + pipeline write-up | | mp4 + `../PIPELINE.md` | the steps that worked become this channel's template for the full saga |
