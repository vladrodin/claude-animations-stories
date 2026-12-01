# Brief for a scene helper: The War Before the Gods sketch animatic

You stage and animate ONE scene of a code-drawn sketch animatic (free: code art + a scratch Kokoro voice). The owner approves
staging and timing at Gate 1 from this sketch, so it must already meet the full craft bar: never a thin draft.
Work from `Animation/` (the repo root). Your scene id, its time range, the place you own and anything special are in your launch message.
(From the Kratos pilot's brief, 25 Nov; one helper per scene, CLAUDE.md.)

## Read (only these)
1. `2D/Lore/vid1 (The War Before the Gods)/script.txt`: only YOUR scene's block (from its `= <id>` line to the next `=`). The script is the plan: every
   `@angle`/`@cut` view, `@action`, `@body`, `@look`, `@mood`, `@feel`, `@life`, `@state`. Do not change the script.
2. `animatic/build/timeline.json`: your shot. Each kept view has a time range; script cuts that landed under 1.85 s after the one
   before are listed as `beats` of the view before: show that beat's content INSIDE the view on its word (an action, a cue, a
   camera move, a reframe by a clear size change), never as a flash cut. `animatic/MERGES.md` is the list the owner will see.
3. `animatic/CONTINUITY.md`: costumes, hands, damage, screen direction, the cues, your scene's planned start and end.
4. A `look.py sheet` of the previous scene's last frames, if it is drawn (`render.py --scene <previous id>`).
5. The API headers (top comments) of `_shared/story-kit/js/engine.js`, the look file(s) named in `story.json` "look",
   `animatic/cast.js`, `animatic/places.js`. A worked scene to copy the layout of: `_shared/story-kit/demo/animatic/scenes/`.
6. The channel's rules for scene helpers: `2D/Lore/CHANNEL.md`, section "Rules for scene helpers".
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

## Round 2 (27 Nov): rebuilding on script v2.1 after the owner's Gate 1 notes
The owner watched the v1.3 sketch. The narration is new (v2.1) and the script's shot plan was redone for these notes; your old
`scenes/<id>.js` was timed to the old words and the old plan. **Rebuild the scene to the v2.1 block**: reuse drawing code that still
fits, but every view, word time and action follows the new block. The owner's notes, which every scene must answer:
- **"It looks plain, details are missing"**: fill the frame. Background life that moves all the time (wind in grass, stars turning,
  sparks, dust, birds, waves, clouds, torches), props and setting details. The script's `@life` line says what.
- **"More life: movement, facial expressions, how each character feels, with a sound if possible; characters interact"**: every
  character on screen plays its `@feel` (face + body), its `@body` gestures land on their words, and two characters present always
  interact (a look, a touch, a flinch, a step back, a nod, handing something over). Grave, mythic acting; dry beats only on the dry asides.
- **"What did he swallow? I don't see anything"**: whenever a child is swallowed, a clearly readable swaddled baby (a bundle with a
  tiny face or hand) is seen BEFORE the swallow; the swallow itself stays a shadow on the wall.
- **"Add visual cues for the war; fill the space"**: whatever the narration names is shown (armies, bolts, clashing ranks, mountains
  facing), never an empty landscape.
- **Sounds**: the `@sound` line is the plan. New PixelLab sounds the owner paid for are in `_shared/sound-pack/made/<kind>/`; find names
  with `.venv/bin/python _shared/sound-pack/build_library.py --find <word>` (search before writing any name); every library sound
  is linked into this video's `sound/own/`, so `sfx(t, '<library name>', gain)` works. Some are quiet (bed-cave-drips, robes-rustle,
  girls-whisper, newborn-whimper): give them more gain. Reaction sounds (gasps,
  sobs, groans, cheers) go on the frame of the face that makes them.
- Bubbles: the table in `CONTINUITY.md` (v2.1 wording).
- Hundred-Handers (set in c2_hundred, 27 Nov): each brother has his own tint (now in `cast.js` HUNDRED) and his many hands are clear
  open hands (palm, four spread fingers, thumb out, one dark outline), never paw- or foot-like blobs; copy the hand drawing from
  `scenes/c2_hundred.js` (typeof-guarded) wherever their hands show.

- Beards (30 Nov): Hades, Poseidon and the Cyclopes use cast `beardLow` (the beard starts below the mouth) so a dark beard never reads as
  a mask; don't redraw their beards in your scene.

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
0. **The stranger's read (do it first, on the cuts sheet).** For every still, write one plain line saying what a stranger would
   say it shows, *without* knowing what you meant: "a grey helmet", "buttons on a robe", "a round plate". If that line is not what
   the script says, it is a fault. These are the faults the review found in round 2 (27 Nov), most of them twice; look for each:
   - **Misreads:** light on a face reading as a helmet or cap; folded arms reading as ribs or bones; fists on a chest with no
     forearm reading as buttons; a robe hem as a flat slab; grass tufts in neat dark rings reading as potted plants; many small
     hands reading as feet or paws; a lone eye floating at a frame corner because the face around it is as dark as the background.
   - **Scale:** a character in front drawn smaller than the ones behind; "great" or "giant" beings no bigger than the others
     (Giants, Hundred-Handers must tower); a "close-up" where the person fills less than half the frame height.
   - **Named but not shown:** the script's words are on screen when spoken (the sickle's teeth on "jagged", a body "lying over the
     earth", feet when grass springs "under her feet", a cheek crack on "inside Gaia").
   - **Frame edge:** a face, crown of arms or key reaction cut by the frame edge (Ouranos's frown, Gaia's wince); people cut at the
     waist in a shot that isn't framed on them.
   - **Same colour mass:** three brothers or a crowd in one flat colour that the name tags can't tell apart.
   - **Jump cut:** two views in a row with nearly the same size and angle (the change must be clearly bigger, or a new angle).
   - **Still stretch:** a view whose 12/50/92% stills look the same.
1. `node --check` your file; then `.venv/bin/python _shared/story-kit/tools/render.py "2D/Lore/vid1 (The War Before the Gods)" --check` (0 page errors; your
   views no longer listed as not drawn).
2. `.venv/bin/python _shared/story-kit/tools/render.py "2D/Lore/vid1 (The War Before the Gods)" --scene <id>` writes `animatic/out/scene_<id>.jpg` (every 0.5 s)
   and `scene_<id>_cuts.jpg` (3 stills inside each view). Look at them with `.venv/bin/python _shared/toolkit/look.py small <img> <out>`
   (layout) and `look.py crop` for pixel doubts (hands on props, feet on the ground, tag lines at the head). Never open raw frames
   one by one; don't reopen an unchanged image; look again after every redraw.
3. Sweep with real eyes, view by view: cropped legs, floating hands or props, text over faces, empty or still stretches, faces
   that don't match the words, anything named but not visible, jump cuts, cues overlapping. Fix and re-check until clean.
4. Report back in under 15 lines: what each view shows (one line each), anything you could not do and why, any change you'd want
   in a shared file, and the scene's end state. Do not touch git. Never run `afplay`. Nothing paid.
