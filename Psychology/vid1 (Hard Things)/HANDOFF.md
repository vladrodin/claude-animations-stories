# Hand-off: Hard Things (Psychology)

A new chat starts here: read this file and only the files it names (CLAUDE.md: one stage per chat, keep this under ~150 lines,
replace finished items with one line each).

Title: "Psychology of Hard Things: Why Your Brain Fights Effort (And How to Make It Crave It)". The channel's first own video.

## Where things stand
- Written at: stories commit "Psychology vid1 \"Hard Things\": whole-film narration (Fish Adrian, take 1)" (7 Dec 2026, third chat; `git -C 2D log -1 --format=%h -- "Psychology/vid1 (Hard Things)/HANDOFF.md"`). Story-kit tools (voice_take.py, timeline.py) committed in the shared repo the same day. Next chat: `git -C ../.. diff --stat <that commit> -- .` from this folder.
- Stage: **script gate passed: owner approved v2.1 on 7 Dec** (`script.txt`, hash `0bd10f62`; the spoken words are now locked). v2 is kept at `build/script_v2.txt`.
- Channel: `2D/Psychology/CHANNEL.md`, look: `2D/Psychology/STYLE.md` (Chalk Noir). Pipeline: `_shared/story-kit/PIPELINE.md`.

## Files
- `RESEARCH.md`: every claim with source, how checked, confidence label, replication problems (ego depletion, glucose, dopamine detox, "dopamine = pleasure"). Numbers live here (and may go in the video description), not in the voice.
- `SOURCES.md`: 24 source keys. `facts.json` v2: 21 claims F01-F21, worded without numbers, in script order.
- `OUTLINE.md`: approved by the owner, 7 Dec.
- `script.txt` v2: plain spoken narration only, 1,760 words, 47 paragraphs (~11:45 at 150 wpm), no digits, no jokes.
- `build/shots.py` (the shot plan) + `build/make_check_script.py` → `build/script_check.txt`: the tagged plan. `SHOTS` and the `FACT` / `PAST` / `EXTRA` maps are keyed by paragraph number, so **re-key them if paragraphs are added or removed**. Rerun after every script edit: `python3 -I build/make_check_script.py` (here), then from `Animation/`: `.venv/bin/python _shared/toolkit/<check>.py "2D/Psychology/vid1 (Hard Things)" --script build/script_check.txt` for check_script, check_voice, check_repeats, check_thread.
- `build/review/v2_*.json`: the four v2 blind reviews (line_editor, meaning_reader, thread_reader, lore_checker). Older v1 reviews sit beside them.

## Decisions agreed in chat (7 Dec 2026)
- Brief: research + outline + script only; no voice, no visuals yet. ≤ 15 min at ~150 wpm.
- Owner picks: all five habits: H1 reward the effort, H2 temptation bundling, H3 if-then plans, H4 make progress visible, H5 let the work pile up + purpose. Keep the short ego-depletion debunk.
- Cold open: no greeting; the concrete hard thing (the report due Friday) and the slide into cleaning the kitchen, then why the kitchen won (instant payoff). Owner on it: "Yes, it works." The close calls back to the same Sunday night.
- **Owner, 7 Dec (made v2): "Try to avoid as many stats as possible. Only explain how things work and why. Also add less humour since the vibe is dark and monotone."** Lead with the mechanism and the why; evidence in one plain clause; no years, sample sizes, percentages or researcher names in the voice; calm, dark, deadpan, no gags. Saved in `CHANNEL.md` and memory. So the joke-pace check (S5) does not apply to this channel.
- Control room is our own design: an empty graphite room, one lamp, a chalk scale of COST (red) vs REWARD (green), a window showing the alternatives, the far-off reward on a long string, no characters, nothing like Inside Out.
- Honest framing stays: "reward the effort" is adapted from lab studies, not a tested recipe; bundling is a nudge (smaller at scale, lasting); the diaries are a pattern, not a cause.

## Done in the v2.1 pass (7 Dec)
- All four v2 reviews applied in one edit of `script.txt` (same 47 paragraphs, so the generator maps still fit): attention → "control systems … a few demanding things", price tag = "the best thing it could be doing instead"; dopamine = one study, payoff weighed more, "won't work as hard"; Clay: others "got money too, but at random", "learned to value the effort itself"; model lines framed as "one explanation" / "in this view" / "researchers think"; money set up in the study paragraph; the lever replaced by "that's where you can change the math"; dopamine closed with "your side is what goes on the scale"; eight o'clock + "dinner is over" in both H3 and the close; line editor wording.
- `facts.json` v2.1 (F05, F07, F09, F11-F20 reworded; F13 no longer "unrewarded"); RESEARCH.md dopamine "Use" line and C22 controls corrected. Generator tag now `NARRATOR (calm)`.
- Fresh Sonnet fact check of the 31 changed paragraphs: `build/review/v2_1_fact_check.json` (changed lines packet `v2_1_changed.md`). One overstatement (the close: strain "may stop" meaning only cost) + six notes, all applied.
- Checks: voice / repeats / thread 0 failed. Story check 5 failed, none about wording: S5 x2 (no jokes, owner's rule), S6 (p15 is 27 s on one angle: needs an `@cut`), S10, S11: all shot-plan rows.

## Done: the shot plan (7 Dec, second chat)
- Owner's picks: **"Separate plan"** (script.txt stays plain; the plan is `build/shots.py`, one entry per paragraph: place, views, mood/state, setup/payoff) and **"Proposed pace"** (a new view every 2-4 s, a cue every 1.5-3 s). Test 1 v1/v2/v3 still unpicked; retime at sketch if the owner picks one.
- `build/make_check_script.py` now builds the tagged plan `build/script_check.txt` from both, with a GUARD: refuses to write if script.txt's hash isn't `0bd10f62`, if a cut phrase is missing / repeated / out of order / holds a quote, or a view runs outside 6-13 words. 222 views, mean 8.5 words.
- Checks: voice / repeats / thread 0 failed; check_script 2 failed = S5 jokes x2 only (owner's rule, needs the owner's accept by name). S6 longest 4 s, S10 and S11 pass. T6 (unsaid place jumps) fixed on the picture side: p09 opens in the lab, p20 in the lab, p37 and p43 in the room.
- Choices in the plan (tell the owner): shake only on p04 "anything but this", p14 the scale tips, p18 the twist. No chalked statistics (only "eight o'clock", a time). The scale gets a five-peg rack (p23) whose weights land in each habit and all five at once in p46. Setups paid off: scale, price tag, string, five pegs, fridge plan, tally. A Mechanism moment at most ~70 s apart.
- Not done yet: `animatic/CONTINUITY.md` rows (stage 6 step 2), `places.js` / `cast.js` (still the plain look), the dive into the head (still to redraw in Chalk Noir).

## Done: voice samples (7 Dec, same chat)
- Page: https://claude.ai/artifact/9d73fU7ExBcessjXscAdJn (private to the owner). Seven free Kokoro voices (am_michael, am_onyx, am_fenrir, am_adam, bm_george, bm_lewis, af_nicole), each reading p01 (cold open) and p14 (the scale verdict), at 1.0 and 0.92. All 14 takes match the script word for word (Whisper). Estimated film lengths 8:01 (onyx 1.0) to 11:36 (nicole 0.92); michael 0.92 is ~10:16. Files: `voice/samples/` (media, not in git).
- Shared story kit (Animation repo, uncommitted): `kit.script_file(v)` reads story.json `"script"` (default script.txt); kit / timeline / scenesrc / voice_samples use it. This video's story.json sets `"script": "build/script_check.txt"` (the tagged plan; plain script.txt stays). Checked: Lore still reads its script.txt. `voice_samples.py --lines 1,14` picks which lines are read.

## Done: Fish Audio audition (7 Dec, owner: "I need a good fish audio voice")
- Page: https://claude.ai/artifact/6eCg7paKfhSMkgtsF3HEHy. Eight original Fish narrator voices (no celebrity / character clones), p01 + p14, free model `s2.1-pro-free` ($0), levelled to -18 LUFS for a fair listen. All 8 every word right (Whisper small.en). wpm / film: Adrian 148 / 12:47, Horror 165 / 11:28, Slax elderly 169 / 11:11, Dramatic male 173 / 10:56, Slax measured 177 / 10:41, Calm storyteller 187 / 10:07, Ethan 192 / 9:51, Sawyer 219 / 8:38. Voice ids in `voice/samples/fish/audition.json`; script `build/fish_audition.py`.
- The whole film on Fish: the free model costs $0; paid `drama-3` is ~$0.10 at the promo price (10.5 KB of script, $10 per million bytes until 14 Dec), `s2.1-pro` ~$0.16. Quote and get the owner's OK before any paid take (eleven_voice.py `fish` / act takes, PRICES there).

## Decided: the narrator is Fish "Adrian" (owner, 7 Dec: "Adrian")
- Fish official voice Adrian, id `bf322df2096a46f18c579d0baa36f41d`, heard on the free model `s2.1-pro-free`. ~148 words a minute → film ~12:47 (inside the 15-min target). Which Fish model for the final take (free, or paid drama-3 ~$0.10) is still the owner's call: quote first.

- **Pace (owner, 7 Dec): "12% faster"** = the whole take sped up 1.12x with ffmpeg atempo afterwards (pitch kept), ~166 wpm. Owner: "the pauses are long, is that normal?" Measured: Adrian leaves ~30% silence (9.4 s of 31.4 s; 0.5-1.0 s after most sentences) vs 16-20% for the other Fish voices. Two trims, no word touched (Whisper clean), on the pace page https://claude.ai/artifact/J8y6sbohNg8kUshPhHz1rW: "tighter" (every pause x0.65) and "tight" (long pauses to ~0.4-0.5 s), both ~10:10 film. **Waiting for the owner's pick** (or keep as is).

- **Model (owner, 7 Dec): "Use the s3-pro".** The API key returns 402 Payment Required (its workspace "Developer" has no credit); the owner's Plus plan credits (~243k) sit in the web app's "Creative" workspace. So S3 Pro takes were made in the Fish web app through Claude in Chrome (owner's Chrome, signed in): ~900 plan credits (one extra pair by a misplaced click), no money. Chrome-extension download clicks don't save files; the owner downloaded one take to the Desktop (`voice/samples/fish/s3/adrian_s3pro_web.mp3`). S3 Pro Adrian: every word right, 167 wpm as recorded, 18% silence (free model: 148 wpm, 30%). Owner: "Sounds good, but the speed is too slow." S3 Pro at 1.0 / 1.12 / 1.18 / 1.25 (films 11:18 / 10:05 / 9:34 / 9:02) are now at the top of the pace page. **Owner picked "12% faster" (S3 Pro, 1.12x after recording, ~187 wpm, film ~10:05).**
- Whole film on S3 Pro: 10,453 characters ≈ 10.5k plan credits in the web app (fine on the Plus plan), or fix the API workspace's credit to run it from Python. The web app caps 15,000 characters per generation.

## Done: the whole-film narration (7 Dec, third chat)
- Fish web app (owner's Chrome, signed in): script.txt v2.1 pasted exactly (checked by hash in the page: 10,407 chars, 47 paragraphs), Adrian, S3 Pro, speed 1x; one generation = a pair of takes, ~10.4k plan credits (242.9k -> 232.5k), no money. Downloaded with curl from the take's own file address (found in the page; Chrome download clicks don't save): `voice/take_raw/take1.mp3` (11:27, task 38342a32...) and `take2.mp3` (11:36, task f2b6eb0f...). Clicking the web download icon also sent Fish a "rating" (may count as Take 1 preferred).
- Whisper (small.en) on both raw takes: **Take 2 drops "reward goes to the effort, never to the avoidance. Cleaning the" (4.2 s hole): rejected.** Take 1: every word read; only spelling diffs plus two for the owner's ears: "payments" heard "payment" (medium.en 54% sure) at 5:07 and "reached" heard "reach" (98%) at 7:40 of the sped-up film. Owner has not listened yet.
- New kit tool `_shared/story-kit/tools/voice_take.py` (a recorded take -> vo.wav 24 kHz at --tempo with atempo, Whisper word times, words.json in script spelling, whisper_diff.txt, take_report.json). Run: `.venv-voice/bin/python -I _shared/story-kit/tools/voice_take.py "<v>" "<v>/voice/take_raw/take1.mp3" --tempo 1.12`. `# VOICES: NARRATOR=fish_adrian_s3pro@1.12` in make_check_script.py (checks rerun: same as before, only the two S5 joke rows fail); `voice_job.py` -> job.json (47 lines, 1,892 words).
- Result: `voice/vo.wav` **10:14** (185 wpm), **44.1 kHz** (owner, 7 Dec: "sounds different than the one in fish audio": the first build was 24 kHz like Kokoro and cut the top ~15 dB above 11 kHz; voice_take.py now keeps the take's own rate and feeds Whisper through ffmpeg resampling). Its top end now equals the raw take; the approved pace sample `adrian_s3_112.mp3` is ~5 dB louder overall (it was loudness-normalised; the mix sets the voice level). No pause over 1.3 s (longest 1.0 s; Adrian's own pauses kept, nothing cut). whisper_diff.txt: 16 spans, all spelling/homophones (weight/wait, One/1, eight/8, hyphens) except the two above.
- `timeline.py` extended (kit): a whole scene shorter than 1.85 s joins the next one, listed in MERGES.md (not triggered now: p44 "Back to that kitchen." is 1.96 s; it was 1.34 s only on the bad 24 kHz word times). Result: **209 views + 13 beats (222 planned), film 10:17**, shortest view 1.86 s, longest 5.45 s, 9 views over 4.5 s. List: `animatic/MERGES.md`; `animatic/build/timeline.json`.

## Next step (new chat)
1. **Take 1 accepted (owner, 7 Dec: "Yes" to "does the 44.1 kHz vo.wav sound like Adrian in Fish, and do payments at 5:07 / reached at 7:40 sound right?").** The narration is final; no retake. **The 13 merged beats are approved (owner, 7 Dec: "Yes, use them as planned").** Six play inside the same picture; seven show another object or spot and need a short camera move or a layout with both in frame (gym bag -> textbook, rat -> two doors, rat sitting -> dial, "change the math" wall -> cost pan, slate -> peg rack, sticky note -> jar, cup by the kettle -> dishes in the sink). Stage the sketch that way.
2. Stage 6: CONTINUITY rows from `shots.py` @state lines, places/cast in Chalk Noir, a pilot scene (PIPELINE §6).
- Owner notes on the shot plan (`SHOT_PLAN.html`) go into `build/shots.py`; regenerate SHOT_PLAN.html the same way (the script that made it is not saved: rebuild from shots.py).
- Commit only with the owner's yes: Animation repo (`voice_take.py`, `timeline.py`), stories repo (this video's paths; media stays out).

## Open with the owner
- The timeline check: no `timeline.json` (an explainer has no story events). The owner must accept it by name.
- Commit nothing without the owner's yes (`_shared/GIT.md`: list this video's paths + `Psychology/CHANNEL.md` by name; media stays out).
- The v2 fact checker downloaded the public Duke "Legos.pdf" (~540 KB) into its scratchpad without asking first; reported to the owner.
- Not checked first-hand: Hull's book (H43), KB14, the IKEA paper's full text (N12, abstract only), the 76% diary figure (A11, secondary). None is spoken as a number.

## Owner rules (must keep)
- Free only unless the owner OKs an exact cost. Never run `afplay`.
- Review notes in plain words: quote the line, no shot codes or jargon.
- No shortcuts: a test is smaller in scope, never lower in craft; verify every item before showing it.
