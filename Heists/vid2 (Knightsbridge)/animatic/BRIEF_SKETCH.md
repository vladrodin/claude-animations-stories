# Brief: draw your shots for the Knightsbridge SKETCH (code-drawn, Paper Billions style, 0 gems)

Folder: `2D/Heists/vid2 (Knightsbridge)/animatic/` inside the worktree
`/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/.claude/worktrees/heist-knightsbridge-89f7f4`.
Python: `/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/.venv/bin/python` (absolute path; the worktree has no .venv).

This is the SKETCH: the whole ~18-min episode as a code-drawn animatic on a free draft voice, so the user can judge staging and
pacing before any paid art or voice. It uses exactly the approved Brink's-Mat engine and look, but NO painted plates: every place
is drawn in code (flat vector sets). Good enough to read clearly; not final polish.

## The look (approved, Brink's-Mat)
Flat vector cartoon like Paper Billions: round heads, dot eyes, small rounded bodies, STICK arms and legs, front-on "stage" sets
(a wall band + a floor band, a few flat props), dark navy/teal lit by lamp glows, warm accents, a vignette. Words and numbers are
PROPS (masking-tape tags, signs, calendars, counters, stamps, cards). Something always moves. Reference frames:
`/Users/ameliasletgauer/Desktop/ClaudeFiles/_process/2d-animation-research/_shared/reference/paper-billions/nv_A.png`, `nv_B.png`, `STYLE.md`.
The finished Brink's-Mat drawings to learn from (read, copy helpers into YOUR file with YOUR prefix, never load them):
`2D/Heists/vid1 (Brinks-Mat)/animatic/angles/a0_open.js` (vault, cold open), `a4_desk.js` (the top-down desk inserts: dk_ helpers),
`a2_law.js` (Flying Squad room law_squad, photo board, interview room law_int, Old Bailey law_bailey / law_dock / law_judge /
law_witBox, Hansard page law_hansard / law_commons), `b5_bubbles.js` (speech bubbles), `b8_court.js`.

## How it works
- `cuts.json` lists every cut `{t, shot, angle, desc}`; `desc` is the script's direction for that angle. The script is `../script.txt`
  (each shot has @action, @cast, @look, @body, @state, @bubble, the narration, and `@cut "phrase": [angle] ...`).
- Register one drawing per cut: `def('shot:angle', c => { ... }, {push:[z0,z1], focus:[x,y]})` in YOUR file only. One angle can
  come back several times in a shot: branch on `c.start` vs word times.
- `c`: `t`, `tc` (s since this cut), `u` (0..1 through this cut), `dur`, `start`, `shot`, `desc`, `w('word')` (time of the first word
  starting with that text in this shot), `since('word')`. Time actions to the narration words.
- Kit: `2D/Heists/kit/flat.js` (read its header). Canvas is 1280x720 units. Undrawn cuts show a black card with the desc: replace them all.
- **Shared sets live in `angles/k0_sets.js` (prefix `ks_`)** and are used by everyone so each place looks the same in every shot.
  Read it first. If you need a set variation, wrap it in your own file; never edit k0_sets.js unless you are its owner.
- Helpers in YOUR file carry YOUR prefix on every top-level name (one global scope): k1_ k2_ k3_ k4_ k5_ k6_ k7_ (each file draws its own shots' bubbles).
- Check: `$PY render.py --shots id1,id2 --tag k3` -> `stills/cut_*.jpg` + `build/sheet_k3_*.jpg`; it prints PAGE ERRORS: fix all.
  `node --check angles/yourfile.js`. Look at sheets AND single stills at full size. Motion: `--stills t1,t2,t3`.
  Run renders one at a time (the Mac overheats): small batches of shots, never the whole episode.

## Speech bubbles (from the script's @bubble lines)
`@bubble "phrase": who: "WORDS"` = a short bubble that pops on that phrase, tail on that (unnamed) person, using the kit's bubble
helpers as in b5_bubbles.js. Only on unnamed guards, attendants, officers, detectives, box holders, gang members seen from behind.
NEVER a bubble on Viccei, Latif, the judge or any named person.

## Legal rules (from the approved script)
- Only Viccei and Latif are named as offenders. Faces are generic chibi people, not likenesses. When named on screen, a name tag can
  carry the outcome (CONVICTED · 22 YEARS / CONVICTED · 18 YEARS) in Acts V-VI; never before the trial as a fact of guilt.
- Viccei: Italian, smart suit, sunglasses at times, a Ferrari key ring. Latif: young, tie askew, surrounded by bills. Keep each the
  same in every shot (colours in k0_sets.js `KS_CAST`).
- The other gang members, the fake guard, the "colleague" are never named; gang members mostly seen from behind or in shadow.
- The real guards are overpowered and locked in a back room: no injury shown, no blood.
- Viccei's death (2000): no re-enactment, no gun, no figures: a quiet card/map only. Hatton Garden: a newspaper insert only.
- The businessman in the libel beat: a blank silhouette / redacted newspaper, never a face or a name.
- No invented speech for real named people. No real newspaper mastheads (invent: THE DAILY WIRE etc.).

## Quality bar
- Every cut matches its `desc` and the narration at that moment. Numbers in the narration become props.
- People stand ON the floor (feet on the floor line + a shadow), props sit on surfaces, held things are at the hand.
- Something moves in every cut. Text never runs off screen or overlaps faces. Geography (script header): in kb the street door is
  screen LEFT, the guard desk centre, the stairs down to the vault screen RIGHT; going in = left to right.
- When done, report: the shots you drew, anything you could not do, any kit gaps.
- Physics/layout: centred in containers, gravity, grip at the hand, contact with a shadow; never code after `//` on a line.
