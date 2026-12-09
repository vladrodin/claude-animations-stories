# Brief for a scene helper: Hard Things sketch animatic

You stage and animate ONE scene of a code-drawn sketch animatic (free: code art + a scratch Kokoro voice). The owner approves
staging and timing at Gate 1 from this sketch, so it must already meet the full craft bar: never a thin draft.
Work from `Animation/` (the repo root). Your scene id, its time range, the place you own and anything special are in your launch message.
(From the Kratos pilot's brief, 25 Nov; one helper per scene, CLAUDE.md.)

## Read (only these)
Your scene pack `animatic/packs/<id>.md` (built by `_shared/story-kit/tools/scene_pack.py`) already holds items 1-6: read the pack
once, whole; code by name with `tools/kitdoc.py` (one call for every name); never cat/sed/grep places.js, cast.js or CONTINUITY.md.
1. `2D/Psychology/vid1 (Hard Things)/script.txt`: only YOUR scene's block (from its `= <id>` line to the next `=`). The script is the plan: every
   `@angle`/`@cut` view, `@action`, `@body`, `@look`, `@mood`, `@feel`, `@life`, `@state`. Do not change the script.
2. `animatic/build/timeline.json`: your shot. Each kept view has a time range; script cuts that landed under 1.85 s after the one
   before are listed as `beats` of the view before: show that beat's content INSIDE the view on its word (an action, a cue, a
   camera move, a reframe by a clear size change), never as a flash cut. `animatic/MERGES.md` is the list the owner will see.
3. `animatic/CONTINUITY.md`: costumes, hands, damage, screen direction, the cues, your scene's planned start and end.
4. The previous scene's last frames: scenecheck's `seam_in.jpg` sheet.
5. The API headers (top comments) of `_shared/story-kit/js/engine.js`, the look file(s) named in `story.json` "look",
   `animatic/cast.js`, `animatic/places.js`. A worked scene to copy the layout of: `_shared/story-kit/demo/animatic/scenes/`.
6. The channel's rules for scene helpers: `2D/Psychology/CHANNEL.md`, section "Rules for scene helpers".
7. The craft rules, in short (full files: `_shared/rules-2d/STAGING.md`, `MOTION.md`, `SOUND.md`, `_shared/story-kit/PIPELINE.md`):
   - **Camera never locked:** every view moves between two [zoom, x, y] with ease (a 2–4% push or a slow pan), or handheld
     (`handheld(t, 1.5..4)`) on suspense, a whip or an impact shake. ≥40% of views use an active move; never 4 identical pushes
     in a row. Focus on the subject, not the frame centre. Never show past the place's edges.
   - **Something new about every 2 s; nothing still over 1 s; a new angle every 3–4 s.** A view over 4.5 s needs a reframe or a
     beat inside it. Characters are never frozen (the cast breathes and blinks by itself; add acting).
   - **What the narration names is clearly visible while it is named.** The main action of each view lands on its exact word
     (`V.w('phrase')`, `V.beat('name')`), never all at the view start. Never read word times by hand: ask the engine.
   - **Acting on the word:** points, fists, turns, head tilts; faces match the narration (no smile near a death; worry when it
     goes wrong). Arm poses blend on an arc (0.3–0.5 s). Fear = a fast shake; surprise = a jump + "!".
   - **Grounding:** feet on the ground line, whole people (no head or feet cut by the frame unless it is a clear close-up framed
     on purpose), held things at the hand, no floating limbs or props. People enter by walking in, never pop in. People who leave
     a place are shown going (Kratos 0:10: the army must follow its captain).
   - **No jump cuts:** two views in one place differ clearly in size or angle; a character who did not move keeps their spot.
   - **Cues:** the look's cue functions (`placeCue`, `tagCue`, `counterCue`, `bubbleCue`, `titleCue`, `nextCue`, `emphCue`): pop
     in, type at 28/s (tags 34/s), at least 1.5 s on screen, at most two at once, never over a face, inside the 5% safe margin.
     Tag lines stop at the head's edge: get the head from the cast function's return value and convert with `w2s()`.
     **A speech bubble whenever a character speaks**, with the short line the owner approved.
   - **Motion:** pop/spring/kick/shake; things arrive with a spring or pop and leave by shrinking, never a plain fade.
     Characters move on twos (the cast does this); camera and effects stay smooth.
   - **Sound (SHOT plan):** a sound only for what is SEEN, on its frame (`sfx(time, name, gain)`), one per visible hit, slam,
     whoosh, step, drop, pop, plus `typeTicks()` for typed cues; an ambience bed per scene in `amb`. Names must exist in
     `_shared/sound-pack/sfx/` or the video's `sound/own/` (`ls` them). No music. No sound on a change of place. The engine adds
     the chapter banner sounds. The big beats get designed later from `sound/moments.json` (sound-design skill).

## Write
- ONLY `animatic/scenes/<your scene id>.js`: `VIEW('<view>', (t, V) => {...})` for every kept view of your shot, and one
  `SHOT('<id>', { plan(S) {...}, amb: [...] })`. Prefix helper functions and constants with your scene id so files never clash.
  If a view name also exists in another scene, register it as `VIEW('<scene id>.<view>', ...)`.
- You may improve the place function your scene OWNS (named in your launch message) inside `animatic/places.js`; never change
  another place, `cast.js` or any shared file (other helpers use them at the same time). If you need a change there, draw the
  extra thing in your own scene file and name the change you'd want in your report.
- Your row's "Ended:" cell in `animatic/CONTINUITY.md`: where each character ends (x, facing, pose, damage, held items), the
  camera scale and the light.

## Check before you hand back (all of them)
1. ONE command, in the foreground: `python3 _shared/story-kit/tools/scenecheck.py "2D/Psychology/vid1 (Hard Things)" <id>` (node --check, page errors and
   views not drawn for your scene, sounds found, flow sheets every 0.5 s, 3 stills inside each view + every beat, both seams; exit 1
   on any FAIL). Every row PASS.
2. Read EVERY sheet it lists in one message (layout) and `look.py crop` the full-size view stills it saved for pixel doubts (hands
   on props, feet on the ground, tag lines at the head), all crops in one call. Never open raw frames one by one; don't reopen an
   unchanged image; look again after every redraw. Check each HINT it prints.
3. Sweep with real eyes, view by view: cropped legs, floating hands or props, text over faces, empty or still stretches, faces
   that don't match the words, anything named but not visible, jump cuts, cues overlapping. Fix and re-check until clean.
4. Report back in under 15 lines: what each view shows (one line each), anything you could not do and why, any change you'd want
   in a shared file, and the scene's end state. Do not touch git. Never run `afplay`. Nothing paid.

## 3D (8 Dec 2026, owner: the film is 3D in every shot) — this overrides any 2D camera/drawing rule above
- Sets are Three.js via `S3D` (`_shared/story-kit/js/stage3d.js`, API in its top comment). Places: `places.js` (shared helpers + ROOM), `places_home.js` (HOME/STREET/WALL), `places_lab.js` (LAB/GYM/DESKS); read each file's HEADER only for the places your scene uses. Anchors are `{p, cam}`; cameras are S3D camera objects; chalk goes through the place's write/text/mark helpers after the render (occluded, fit-checked).
- Real camera every view: push-ins, glides, real orbits (the view must truly change around the subject), cranes, follows, crash zooms, zoom pulses, dutch, whip pans, rack focus, iris-outs (S3D camera helpers). Never look down more than 35°. Shakes only on the three beats named in CONTINUITY. Pace: energetic.
- People and the rat are flat standees: `S3D.person(key, HERO|OTHER|RAT, [x,y,z], o)` with the cast.js options.
- Light: modest. Never glaring cones, blown bulbs or bright glows; the LIGHT check must pass. Don't raise set lights to fix a frame; move the camera or the person into the pool.
- The approved 2D pilot `_2d/p14.js` is the structure to follow (word times from the engine, one world function per place shared by its views, chalk arriving on its words); the 3D pilot `scenes/p14.js` replaces it once drawn.
