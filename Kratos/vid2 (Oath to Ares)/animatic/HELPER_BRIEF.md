# Brief for a scene helper: "The Oath to Ares" sketch animatic

You stage and animate ONE scene of a 2:41 code-drawn sketch animatic (free: code art + a scratch Kokoro voice). The owner
approves staging and timing at Gate 1 from this sketch, so it must already meet the full craft bar: never a thin draft.
Work from `Animation/` (the repo root). Your scene id, time range and anything special are in your launch message.

## Read (only these)
1. `2D/Kratos/vid2 (Oath to Ares)/script.txt`: only YOUR scene's block (from its `= <id>` line to the next `=`). The script is the
   plan: every `@angle`/`@cut` view, `@action`, `@body`, `@look`, `@mood`, `@feel`, `@life`, `@state`. Do not change the script.
2. `animatic/build/timeline.json`: your shot. Each kept view has a time range; script cuts that landed under 1.85 s after the one
   before are listed as `beats` of the view before: show that beat's content INSIDE the view on its word (an action, a cue, a camera
   move, a reframe by a clear size change), never as a flash cut. `animatic/MERGES.md` is the list the owner will see.
3. `animatic/CONTINUITY.md`: costumes, hands, damage, screen direction, the cues, your scene's planned start and end.
4. The API headers (top comments) of `animatic/engine.js`, `animatic/cast.js`, `animatic/places.js`. Read more of a file only if needed.
5. Rules, in short (the full files are `_shared/rules-2d/STAGING.md`, `MOTION.md`, `SOUND.md`, `2D/Kratos/CHANNEL.md`):
   - **Camera never locked:** every view moves between two [zoom, x, y] with ease (a 2–4% push or a slow pan), or handheld
     (`handheld(t, 1.5..4)`) on suspense, a whip or an impact shake. ≥40% of views use an active move; never 4 identical pushes in a row.
     Focus on the subject, not the frame centre. Zoom freely (the art is code), but never show past the place's edges.
   - **Something new about every 2 s; nothing still over 1 s; a new angle every 3–4 s.** A view over 4.5 s needs a reframe or a
     beat inside it. Characters are never frozen (the cast breathes and blinks by itself; add acting).
   - **What the narration names is clearly visible while it is named.** The main action of each view lands on its exact word
     (`V.w('phrase')`, `V.beat('name')`), never all at the view start.
   - **Acting on the word:** points, fists, turns, head tilts; faces match the narration (no smile near a death; worry when it goes
     wrong). Arm poses from the set, blended with `poseAt` (0.3–0.5 s on an arc). Fear = a fast shake; surprise = jump + "!".
     Gag accents (vein, steam, sweat, stars, smear, sparkle "ting") are this channel's flavour, **but no jokes near the massacre,
     the chains or the scream** (`{serious}` in the script).
   - **Grounding:** feet on the ground line (y ≥ 880), whole people (no head or feet cut by the frame unless it is a clear
     close-up framed on purpose), held things at the hand, no floating limbs or props. People enter by walking in, never pop in.
   - **No jump cuts:** two views in one place differ clearly in size or angle; a character who did not move keeps their spot
     across views of the same place.
   - **Cues:** Carved Stone (`placeCue`, `tagCue`, `counterCue`, `bubbleCue`, `titleCue`, `nextCue`), pop in, type at 28/s
     (tags 34/s), at least 1.5 s on screen, at most two at once, never over a face, inside the 5% safe margin. Tag lines stop at the
     head's edge: get the head from the cast function's return value and convert with `w2s()`.
   - **Motion:** pop/spring/kick/shake from kr.js; things arrive with a spring or pop and leave by shrinking, never a plain fade.
     Characters move on twos (the cast does this); camera and effects stay smooth.
   - **Sound (SHOT plan):** a sound only for what is SEEN, on its frame (`sfx(time, name, gain)`), one per visible hit, slam, whoosh,
     step, drop, pop, plus `typeTicks()` for typed cues; an ambience bed per scene in `amb`. Names must exist in
     `_shared/sound-pack/sfx/` (`ls` it). No music. The engine already adds the chapter banner and the push whoosh.
6. Owner rules: the narrator (Gaia) never appears as a person; she is the hills and the stone eye. Lore: the Blades of Chaos and
   the chains exist only from a3_blades on. Kratos is ash white with the red tattoo in every scene.

## Write
- ONLY `animatic/scenes/<your scene id>.js`: `VIEW('<view>', (t, V) => {...})` for every kept view of your shot, and one
  `SHOT('<id>', { plan(S) {...}, amb: [...] })`. Prefix any helper functions or constants with your scene id (e.g. `a1f_army`) so
  13 files never clash. If a view name also exists in another scene (`gaia_close`), register it as `VIEW('<scene id>.<view>', ...)`.
- You may improve the place function your scene OWNS (named in your launch message) inside `animatic/places.js`; never change another
  place, `cast.js` or `engine.js` (other helpers use them at the same time). If you need a change there, draw the extra thing in your
  own scene file, and name the change you'd want in your report.
- Your row's "Ended:" cell in `animatic/CONTINUITY.md`: where each character ends (x, facing, pose, damage, held items), the camera
  scale and the light.

## Check before you hand back (all of them)
1. `node --check` your file; then `.venv/bin/python "2D/Kratos/vid2 (Oath to Ares)/animatic/render.py" --check` (0 page errors; your
   views no longer listed as not drawn).
2. `.venv/bin/python "2D/Kratos/vid2 (Oath to Ares)/animatic/render.py" --scene <id>` writes `animatic/out/scene_<id>.jpg` (every 0.5 s)
   and `scene_<id>_cuts.jpg` (3 stills inside each view). Look at them with `.venv/bin/python _shared/toolkit/look.py small <img> <out>`
   (layout) and `look.py crop` for pixel doubts (hands on props, feet on the ground, tag lines at the head). Never open raw frames
   one by one; don't reopen an unchanged image; look again after every redraw.
3. Sweep with real eyes, view by view: cropped legs, floating hands or props, text over faces, empty or still stretches, faces that
   don't match the words, anything named but not visible, jump cuts, cues overlapping. Fix and re-check until clean.
4. Report back in under 15 lines: what each view shows (one line each), anything you could not do and why, any change you'd want in
   a shared file, and the scene's end state. Do not touch git. Never run `afplay`. Nothing paid.
