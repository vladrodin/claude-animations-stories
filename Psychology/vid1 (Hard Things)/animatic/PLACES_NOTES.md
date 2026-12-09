# Places / cast / look build: hand-back note (7 Dec 2026, helper 1)

Handed back at the token limit (the hook flagged ~200K past start). The code is written and passes `node --check`. Rendered and checked by helper 2 (see "Checked" below).

## Done (files)
- `2D/Psychology/channel/look_chalk_noir.js`: the channel look. It has the palette (`CN`), the meaning colours (`RED GREEN GREEN_HOT AMBER RED_SCREEN`), `SAFE_X/Y` and the `LOOK` contract. The chapter banner is chalk-written with no plate, and `finish` adds grain on twos plus a vignette. The cue functions (`placeCue tagCue counterCue bubbleCue titleCue nextCue emphCue`) are all chalk.
  - Chalk toolkit:
    - `chalkText` renders offscreen per zoom step, with real grain, a write-on reveal, key words, an underline/strike, an end mark and `o.wipe`.
    - `chalkMark` supports ✓ ✗ ? underline strike arrowUp arrowDown ring dash.
    - Also `chalkTally`, `chalkLine` (with dash), `chalkWipe`, `chalkPath` and `chalkBox`.
  - Fit check: every word or mark, grown by 0.35x its size, must stay inside its surface and inside title-safe. A failure logs `console.error('CHALK FIT FAIL …')`.
  - Helpers: `rng hashS densify dens wobPts cutPath zoomNow`.
  - `person()` is an alias for `OTHER`.
  - The chalk functions read `o.t`, or `CN.t` when it is not given. Every place sets `CN.t` each frame.
- `<v>/animatic/cast.js`:
  - `HERO`/`OTHER` are a pose system with 11 poses, blended over sequences. Full options are in the header.
  - `RAT` has walk, sniff and sit.
  - Also `contactShadow`, `rrPts`, `castPoly` and `blinkAt`.
- `<v>/animatic/places.js`:
  - `home` areas: kitchen, desk, hall, doorway, screen.
  - The other places: `wall`, `street`, `room` (areas main, far, window), `lab` (areas hall, doors, drawers, rats), `gym` (areas floor, lockers) and `desk` (two desks).
  - Each place exports anchor tables (`HOME/ROOM/LAB/GYM/DESKS/STREET.at`, `.surf`, `.J`) and `ROOM.weight`/`ROOM.pans`.
  - The header documents every option and hook: props, back, behind, cast, front.
- `<v>/story.json`:
  - look = `["@kit/js/core.js", "../channel/look_chalk_noir.js"]`
  - fonts = Kalam / KalamL / KalamB from `@repo/_shared/fonts/`. Each weight needs its own family name because kit.py writes `@font-face` without a weight.

## Checked (7 Dec 2026, helper 2): rendered and looked at
- `render.py --check`: 0 node errors, 0 page errors (209 views NOT DRAWN: no scenes yet, expected). Needed `timeline.py` first (story.json was newer).
- Test bench: `build/places_test.html` (loads look + places + cast + engine exactly as index.html) and `build/places_test.py`
  (`bash _shared/toolkit/turn.sh .venv/bin/python "<v>/animatic/build/places_test.py" [i ...]`, prints every console error; stills in
  `build/places_test/NN_name.jpg`). 24 stills: every place/area, cast line-up, hero big (held prop, back view), chalk card. 0 CHALK FIT FAIL.
- Sheets: `build/sheet_1_home.jpg`, `sheet_2_screen_street_room.jpg`, `sheet_3_room_lab.jpg`, `sheet_4_gym_desk.jpg`, `sheet_5_cast_chalk.jpg`.
- Fixed:
  - desk laptop was 0.68 m wide / 0.3 m lid: it hid the seated hero to the chin (head floating on the lid). Now 0.4 m / 0.23 m; shoulders show.
  - room pan faces 'cost'/'reward' failed the fit check (baseline at the face bottom, size 26): pans deeper (panD 0.31), word centred, size 24.
  - room pan load: the bottom weight sat inside the bowl, its label hidden; now stands on the rim. Labelled blocks widen to fit their word
    ('everything else' overflowed); the mark sits after the face.
  - peg rack: floated over the reward pan and the string, weights hung 25 px below their cords. Now a lit plank on the RIGHT side wall
    (ROOM.at.rack / peg(i) moved; peg(i) also returns z and k), weights hang from their cords, used pegs are empty with a small green check.
  - street lit:'one' lit ~8 random windows; now only the hero's (CONTINUITY: one lit window).
  - lab drawers: the light hole covered the whole wall (flat, even); now one pool falling off to the sides.
  - chalkWipe (look file): the wiped patch and smudge were hard-edged bars; now soft (blurred) rubbed patch.
  - cast.js header: o.hold's k is world px per design px (s * 420 / 1060), not the figure's s.
- Still weak (not faults, worth a scene-level eye): home desk WIDE is dim and the hero small (use HOME.at.seat.cam for the hero); home
  screen insert is a bright near-white page (neutral, but the brightest thing in the film); room 'far' is very bare (string + three dim
  weights in the void); the rack, seen on the side wall, reads small in the wide (use ROOM.at.rack.cam). Pass string:false at p11.
- Test-bench notes for scene helpers: people at desks/tables/islands go in the `behind` hook; RAT s ~ hero s x 0.46 at the same depth;
  the core global `H` is the canvas height (don't name a helper H).

## Kit notes (not changed)
- `engine.js plan()` always adds `typeTicks` typewriter clicks under the chapter banner. A chalk look would want `LOOK.chapterTicks` (a sound name or none). For now `chapterSound` = `marker-line`.
- kit.py `@font-face` has no weight descriptor, hence the three Kalam family names.
