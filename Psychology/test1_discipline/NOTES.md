# Motion test 1: Discipline opening (PRIVATE TEST, 7 Dec 2026)

**Never published.** It uses PsychToons' "Psychology of Discipline" script (CkP_8bkjf1E) word for word, from "There are about 40 seconds every morning…" to "…a fight you were never even awake for." (10 lines, 35.3 s). Transcript: Algrow `fetch_transcript` (free).

## Files
- `out/discipline_test1.mp4`: the test. 1920x1080, 30 fps, 2x supersampled, 4 motion-blur subframes, voice at about −16.8 LUFS.
- `out/preview.mp4`: the 960x540 watch copy.
- `scene.js` + `index.html`: the scene. It's a copy of `style_lab/stick_flat/stick.js` with a rig, a timed camera and calm cue timing added.
- `timing.js`: word times, built from `voice/words.json`.
- `render_test.py`: `--check` / `--stills` / `--time` / `--preview` / `--final [--blur N] [--segs i,j]`. Renders 5 s segments through `_shared/toolkit/blocks.py`.
- `motion_sheet.py`: frames of a rendered video in one labelled grid, for motion checks.
- Voice: free Kokoro `am_michael` at 0.92 (`voice/job.json`), story-kit `voice.py`, cost 0.
  - Small whisper heard "start" as "starve" on L05. The medium model hears "start" (p 0.94), so it was a mishearing, not a misreading.

## Render time (M1 Pro, measured)
- **46 ms a frame** at full quality (ss=2, 1 subframe, one page). 69 ms with 2 subframes.
- 29 ms a frame for the preview (ss=1).
- Full test: 1058 frames × 4 subframes in **1.8 min wall** (104 ms a frame wall, parallel pages).
- Preview: 0.2 min.
- A 10-minute video at this quality is roughly 30 min of picture render. The outline pass is not a cost problem.

## STYLE.md §4 fixes (in this test's code; STYLE.md itself is unchanged until the owner says yes)
1. **Sleeves:** real short T-shirt sleeves.
   - Flattened tapered shape, wide at the shoulder and lying along the body, with mustard hem bands (the hem gets its own ink line) and a mustard crew neck.
   - They replace the round flared tubes.
2. **Wide shots** keep the whole window and curtain rod in frame. The walls were raised to 3.4 m, so no wall-top edge shows either.

## Shot plan (narration leads; voice never cut or re-sped)
| Words | View | Cue / acting |
|---|---|---|
| "40 seconds every morning…" | wide, slow push | stopwatch `40 SEC` pops on "40", hand sweeps; clock reads 5:59, he sleeps |
| "Your alarm goes off." | 1.5 s move to clock + head | 6:00, accent glow, vibration arcs, clock jitter, the curl springs |
| "Your eyes open in the dark." | slow drift | eyes snap open, brows go worried |
| "…your brain has already run the numbers." | 2.8 s push-in + orbit (style lab frames A → B) | brain + rolled tape pop on "brain", tape unrolls on "run" |
| "The cold floor, the long day, that thing…" | slow drift | one row each on "cold", "long", "that" |
| "…made the decision for you." | drift | `STAY IN BED` stamp on "decision" |
| "Your hand reaches out. The alarm goes quiet." | 2.0 s move to bed + nightstand | the arm reaches across and presses the clock; the glow dies by "quiet" |
| "You tell yourself you'll make up for it later." | 1.3 s move, then rack focus head → pin board | lids drop, a smile; a `LATER` note slaps onto the board on "later" |
| "And 40 seconds after that… never even awake for." | 2.5 s pull back to the wide | stopwatch again on "40"; eyes close, Zzz on "asleep"; the brain holds up `BRAIN 1 / YOU 0` on "lost" |

Checks:
- All cue arrivals are 0.8 s or more apart.
- All moves are 1.2 s or more.
- No page errors.

## What felt right in motion
- **A → B as one move works.** The push-in and orbit lands on the face just as the brain pops in, so the cue arrives at the end of the move as STYLE §8 asks.
- **The tally building row by row on the words** is the strongest beat: instantly readable, and the narration does the pacing. `STAY IN BED` on "decision" lands.
- **The outline holds steady while moving.** Two consecutive frames in a hold are identical in line work (mean pixel difference 0.9 of 255 in a face crop): no flicker, no boil. The screen-space wobble does not shimmer.
- **The face sells the arc:** asleep, eyes snap open, worried through the tally, heavy lids and a guilty smile on "later", asleep again.
- **Small rig touches add life cheaply:** blinks, the alarm jitter, the curl springing on the alarm.
- **The prop-as-story beat works and is on-brand:** the `LATER` note slapped over `DAY 1 !!` / `START MONDAY`.
- **Bookends:** the stopwatch returns on the second "40", and `BRAIN 1 / YOU 0` closes the loop with the mascot.

## What felt wrong or open (for the owner's eyes)
1. **The reach is a rubber-hose arm.** It stretches about 1 m across the bed to the clock. It reads instantly and is funny, but it is a style call: stretchy limbs yes or no?
2. **The tally hold is one view for 10 s,** across three phrases (the end of L04, L05, L06), with only a slow drift. It breaks "one view per phrase" on purpose, because the cue is the view.
   - If it feels static, a second small move or a cut to a closer angle on "decision" would fix it.
3. **The LATER rack-focus shot:** the head is a big blurred shape cropped at the bottom left. It does the rack, but the composition is heavy.
4. **The closing wide is busy with cues over a small hero:** stopwatch, then Zzz and scorecard. The stopwatch and scorecard sit over the pin board.
5. **Sound:** voice only, a free scratch voice. The owner picks the channel's voice. There's no music and no sound effects (alarm beep, snooze click): not in scope, and the test feels thin without them.
6. **Not judged by eye:** the camera speed and "feel" in real time, and whether the screen-space line wobble "swims" during moves. Stills and sheets can't show either; the owner's watch decides.

## v2: "more dynamic, fast paced, more attention grabbing" (owner, 7 Dec)
- **Files:**
  - `out/discipline_test1_v2.mp4` (watch copy `out/preview_v2.mp4`).
  - v1 is kept as `out/discipline_test1_v1.mp4` and `scene_v1.js`. `scene.js` is now v2.
- **The voice is unchanged** (the narration leads). Only the visuals got faster.
- **Cuts:** a new view on almost every phrase.
  - wide, then a close shot of the sleeping face;
  - an extreme close-up of the clock on the alarm;
  - an extreme close-up of the face on "eyes open";
  - a medium shot, then a 1.3 s whip orbit into the tally;
  - the reach, the pin board, the sleeping face, then a cut to the wide on "lost".
- **Hits:** a frame punch-in plus shake on 13 beats ("40", "day", alarm, eyes open, brain, each row, stamp, snooze, later, "40", K.O.). The alarm close-up also rattles.
- **Snappier cues:**
  - Pops take 0.32 s with a ~10 % overshoot (v1: 0.55 s / 7 %), and fades 0.25 s.
  - The eyes snap open in 0.12 s.
  - `STAY IN BED` slams in at 1.28x and lands.
- **New attention cues:**
  - the `40 SEC` stopwatch slams in big at centre, then tucks into the corner;
  - a `BRRRING!` burst on the alarm;
  - speed lines and a `!` on the eyes opening;
  - a `SNOOZE` burst on the press;
  - a `K.O.` burst plus the scorecard on "lost a fight".
- **Kept from the Billion Counter rule** (memory: visuals-follow-narration): cue arrivals stay at least 0.8 s apart, checked by `--check`. The energy comes from cuts, punches and speed, not from crowding.
- **Render:** 1.7 min for the full video. The fix pass redrew 3 of 8 segments in 0.7 min.
- **Open:**
  - Is this pace right for the channel, or between v1 and v2?
  - If yes, STYLE.md §8 (calm rules) needs a channel-specific "energetic" version, which needs the owner's yes.
  - There's still no sound effects. The bursts beg for them (alarm, slap, bell).

## v3: fewer shakes, more kinds of effect (owner, 7 Dec: "too many screen shakes. Diversify the effects")
- **Files:**
  - `out/discipline_test1_v3.mp4`. `scene.js` is now v3.
  - v2 code is kept as `scene_v2.js` and the v2 video as `out/discipline_test1_v2.mp4`.
- **Shake now only on the 3 biggest beats:** the alarm (plus its rattle in the close-up), `STAY IN BED` and `K.O.` (lighter).
- **Each other beat gets its own effect:**
  | Beat | Effect |
  |---|---|
  | "40" | zoom pulse + the big stopwatch |
  | Eyes open | crash zoom (snaps in, holds, eases out) + speed lines + `!` |
  | Brain | an ink ring ripples out as he arrives |
  | Tally rows | the tape wobbles as each row lands |
  | Snooze | zoom pulse + `SNOOZE` burst |
  | "later" | slow dutch tilt across the pin-board shot (the excuse) |
  | End | cartoon iris-out closing on the sleeping hero (mustard rim) |
- **Checks:**
  - Cue arrivals are still at least 0.8 s apart.
  - No page errors.
  - Full render 1.6 min.
