# Brief: draw your shots for the Brink's-Mat animatic (code-drawn, Paper Billions style)

Folder: `2D/Heists/vid1 (Brinks-Mat)/animatic/` (repo root = `2d-animation-research/`). Python = `.venv/bin/python` at the repo root.

## The look (approved by the user, 14 Nov)
Flat vector cartoon like the YouTube channel Paper Billions: round heads with dot eyes, small rounded bodies, STICK arms and legs,
front-on "stage" sets (a wall band + a floor band, a few flat props), dark navy/teal scenes lit by lamp glows, warm accents, a vignette.
Words and numbers are PROPS in the scene: dark pop-in tags, signs, calendars, counters, stamps, cards. Visual gags on the narration.
Simple, readable, and something always moves (people breathe/gesture/walk, smoke, rain, flicker, clocks, cars). The camera does a slow push
on top of that life (set per angle with `push`). Reference frames: `_shared/reference/paper-billions/nv_A.png`, `nv_B.png`; style notes `STYLE.md` there.
See the finished examples in `angles/a0_open.js` (cold open, hook, title) and how they look: run the sheet command below with `--shots vault_door,lid_lift,hook`.

## How it works
- `cuts.json` lists every cut: `{t, shot, angle, desc}`; `desc` is the script's direction for that angle. The script itself is `../script.txt`
  (each shot's block has @action, @cast, @body, @state, the narration line, and `@cut "phrase": [angle] ...` = the cut lands on that phrase).
- Register one drawing per cut with `def('shot:angle', c => { ... }, {push:[z0,z1], focus:[x,y]})` in YOUR file only.
  The same angle can come back several times in one shot: branch on `c.start` vs word times (see `hook:desk_top` in a0_open.js).
- `c`: `t` (episode seconds), `tc` (seconds since this cut), `u` (0..1 through this cut), `dur`, `start`, `shot`, `desc`,
  `w('word')` = time of the first word starting with that text in this shot (pass a second arg to search from a later time), `since('word') = t - w(word)`.
  Time actions to the narration words, e.g. a stamp lands on `c.since('convicted')`, a tag pops on `c.since('million') / 0.35`.
- Drawing kit: `../../kit/flat.js` (read its header: person(), robber(), animals, vehicles, props, sets, maps, tag(), stamp(), counter(), card()).
  Canvas is 1280x720 units. Shared Unit 7 sets live in `a0_open.js` (`setUnit7Ext`, `setVault`, `vaultDoor`): use them for Unit 7.
- If you need more helpers, put them in YOUR file with YOUR prefix on every top-level name (all files share one global scope):
  a1_unit7.js → `u7_`, a2_law.js → `law_`, a3_places.js → `pl_`, a4_desk.js → `dk_`. Never edit flat.js, index.html, a0_open.js or other files.
- Check your work: `../../../../.venv/bin/python render.py --shots id1,id2,... --tag YOURPREFIX` → `stills/cut_*.jpg` + `sheet_YOURPREFIX_*.jpg`
  (one still per cut, 62% into it). It also prints PAGE ERRORS: fix every one. `node --check angles/yourfile.js` for syntax.
  Look at your sheets and at single stills at full size; iterate until every cut reads clearly. To check motion, render a few stills at
  different times of one cut with `--stills t1,t2,t3` (episode seconds; files are stills/t*.jpg).

## Rules (legal, from the approved script)
- Robbers are ALWAYS masked (`robber()`), never shown as which mask is whom. Only Brian Robinson and Micky McAvoy are named among them.
- Named people appear only with their outcome next to them (CONVICTED / 25 YEARS / CLEARED / ACQUITTED OF MURDER...). Faces are generic
  chibi people, not likenesses. Kenneth Noye appears only from 1984 on (handler of the gold, his murder acquittal stated). John Palmer only with CLEARED.
- DC John Fordham: no re-enactment, no figures in the night garden; his portrait is respectful (no gags near it).
- No invented dialogue for real people: no speech bubbles with words for them. Narrator only.

## Quality bar
- Every cut matches its `desc` and what the narration says at that moment. Numbers from the narration become props (tags, counters, cards).
- People stand ON the floor (feet on the floor line, a shadow under them), props sit on surfaces, held things are at the hand.
- Something moves in every cut. Text never runs off screen or overlaps faces. Keep the palette: dark navy/teal + warm lamp light, unless the scene is daytime.
- Reuse one look per place across all its shots (same wall colour, same furniture positions) so cuts feel like one set.
- When done, report: which shots you drew, anything you could not do, and anything in the kit that is missing or broken.

## Physics and layout checklist (user, 14 Nov: "make sure the physics are right, items are well laid out")
Check every cut at FULL size (not only the contact sheet), at the start, middle and end of the cut:
- **Centred in its container:** a thing placed in/on another sits centred on it (the key on the soap, the imprint where the key was, cash in the slot, a card on its frame), unless the script says otherwise. Compute positions from the container's centre, not by eye.
- **Gravity and direction:** liquids leave the OPENING and fall down from it (tip a can spout-down, not handle-down); objects fall, settle and cast a shadow on what they land on; the shadow sharpens as a thing comes closer to a surface.
- **Grip:** a held thing is at the hand, fingers wrapped round the handle or pinching the edge; the arm comes from where the body is (above, off-frame side), never through the object; the sleeve never covers the hand.
- **Contact:** feet on the floor line with a shadow; things on tables touch the table; nothing floats unless it is meant to.
- **Code hygiene:** never put code after a `//` comment on the same line (it silently disappears); run `node --check` and `scan.py` after every change.
