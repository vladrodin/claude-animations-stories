// PLACES for The War Before the Gods (sketch, plain look): one set function per place, reused in every view of it, so cuts in a place
// feel like one set (2D base STAGING). World: 1920x1080 at zoom 1, the ground line at GROUND = 880 (people stand at y = GROUND..1000).
// Parallax via layer(p). Call after cam(...):  PLACES.<name>(t, { back: t => {...}, cast: t => {...}, front: t => {...}, ...options })
//   back = after the backdrop, behind the people; cast = the people; front = after the place's foreground (in front of the people).
// Every place lives: something moves at all times (dust, stars, grass, waves, torches, smoke), on twos for drawn life, smooth for light.
// Each place is OWNED by one scene helper (CONTINUITY.md), who may improve it; nobody else edits it.
//
// void(t, {seam 0..1 (the grey seam's width), glow 0..1})                      black emptiness, one seam of grey light across the middle
//   (open_void, 26 Nov: a shadow-play stage; every new option off = the old picture) crack 0..1 (how far the seam has spread from the
//   centre, with glass fractures while < 1; default 1), tint '#hex' (the light's colour: grey, dawn, storm, dusk), sky 0..1 (the light
//   spreads into a sky around the seam), stars 0..1 (the first stars above), land 0..1 (far hills and the near land rise out of the
//   seam as dark silhouettes), peaks 0..1 (the two mountains heave up), cave 1 (the cave mouth in the knoll; caveLight 0..1 = light
//   pours out of it), sky_ = a hook drawn after the light, before the hills. Landmarks: VOID_SEAM_Y, VOID_LAND_Y(x) (people stand
//   there, drawn in o.cast; VOID_GROUND_Y(x) = the ground in front of the knoll; o.back is behind the near land, so a figure drawn there sinks into it), VOID_PEAKS (layer 0.7),
//   VOID_CAVE (the cave mouth). People here are silhouettes (draw them under X.filter = 'brightness(0)').
//   (open_void round 2, 27 Nov; all off by default) mist 0..1 (slow coils of grey mist turning in the dark, layer 0.3), hollow 0..1
//   (mist lying in the hollows in front of the far hills), grass 0..1 (grass on the near land's skyline, rippling in a wind wave),
//   peaksA 0..1 (how light the two far mountains are, default 0)
// void_light(t, {dawn 0..1, ground 0..1 (the new land rises), pit 0..1 (Tartarus cut open below)})   the pale gap opening into the first ground
//   (c1_first, 26 Nov) The land IS Gaia, a sleeping woman: her head and face on the left at VL_FACE, neck, shoulder, an arm along her
//   side, waist, the hip at x 1650 with two rocks VL_STONES on it, legs off right; grass hair spreads left of the head. The old grey gap
//   stays as a band of moving mist behind her at VL_GAP.y (things can lift out of it). More options: gap 0..1 (the mist band, default 1);
//   gaia {eyes, mouth, look, lean, talk, a 0..1 (how clearly the face shows)} or false (default: awake, eyes open; VL_STATE.gaia = the
//   face's return value); slice 0..1 (cutaway: the land lifts VL_SLICE px and the cut earth shows below the near ground, strata, roots,
//   stones, down to Tartarus at VL_PIT); pit 0..1 opens Tartarus (a black pit at VL_PIT seen in the slice; without the slice only the
//   crack running down from the near ground shows); flowers 0..1 or fn(i, f) -> 0..1 (the first flowers VL_FLOWERS on the near ground;
//   their heads turn toward warm.x); warm {x, y, a, r} (Eros's warm light on the land); stones {soft, smile, look} (each a number or
//   [rock0, rock1]: draws stern faces on the two rocks; soft 1 = brows level, smile 1 = a small smile; without it plain rocks). VL_LAND_Y(x) / VL_NEAR_Y(x): her top line / the near ground
//   line (ground 1, no slice). With slice, everything in back/cast/front is lifted by VL_STATE.shift px: w2s(x, y - VL_STATE.shift).
//   (c1_first, 27 Nov) Her near arm is folded in front, the hand resting under her chin at VL_HAND (always drawn); o.curl 0..1 closes
//   its fingers; o.lift px raises the whole land (a breath); o.ripple = seconds since a wave of wind ran through her grass (head to hip);
//   o.gaia.brow passes to GAIA_FACE. The pit is a jagged cavity in cross-section with a red glow at its bottom; vlPitPath(pit) traces it
//   (inside the slice's lift, e.g. to clip things drawn in o.back to it).
// earth_dawn / earth_night(t, o): Gaia's hills. o.night 0..1 overrides; o.sky: 'near' (Ouranos's face big over the hills, ch1-3) |
//   'far' (high and small, after chapter 3) | 'none'; o.skyFace {eyes, mouth, brow, look, talk, scar, x, y, s, world (true: in the world plane so close-ups reach it)}; o.gaia {eyes, mouth, look, talk,
//   crack} draws Gaia's face in her hill at GAIA_HILL; o.hollow 0..1 shows Kronos's hiding hollow at HOLLOW; o.empty (no birds, life
//   'none' scenes keep only grass and stars). Landmarks: GAIA_HILL (her face), HOLLOW (the ambush hollow), the row of Titans stands on
//   the long ridge y = RIDGE.
//   (c2_cyclopes, 26 Nov) Gaia's own hill, a round mound in the ridge at GAIA_HILL, is always there (her face sits in it, its grass on
//   the crest); the ridge is a parallax layer 0.6: stand people on it with onRidge(() => TITAN(i, { x, y: RIDGE_Y(x), ... })).
//   More life: a slow mist band and a shooting star now and then at night, drifting clouds by day, fireflies at night, birds by day.
//   o.quake 0..1: the hills tremble (every layer shivers on twos), pebbles bounce down the ridge, dust puffs along the ground.
//   o.rifts [{ x, y (default GROUND + 40), w (half width, default 150), open 0..1 }]: the ground torn open (someone climbs out of it):
//   the dark hole is drawn before o.back/o.cast and the front lip of torn turf after o.cast, so a figure drawn in o.cast lower by
//   its rise sinks behind the lip (clip it above y + 6 while it rises). Clods fly while open is between 0.05 and 0.6.
//   RIDGE_Y(x) / GROUND_Y(x): the ridge line (in the 0.6 layer) / the near ground line at world x (people stand lower, y 900..1000);
//   EARTH_SHAKE.ridge / .ground: this frame's tremble in px while o.quake > 0 (add it to the y of people standing there).
//   (c1_sky, 26 Nov) o.land 0..1 (default 1): the land Gaia raised in c1_sky stays: four long hills behind her shoulders (layer 0.6,
//   behind the ridge, x -90/180 and 870/1110, tops y ~490-570, small trees; earthLandY(x) = their top line) and the grey sea Pontus
//   across the right side (layer 0.45, shore EARTH_SEA.x 1240 to the right edge, horizon 628, calm whitecaps). c1_sky passes 0 (it
//   raises them itself with earthLandHills / earthSea). o.stars 0..1 (default 1): multiplies the faint stars (0 hides them by day).
//   (c2_cyclopes, 27 Nov; off by default) o.starTurn radians: the star field wheels round a pole above the sky (pass a small angle
//   that grows with t from your shot's start, e.g. 0.0012 * (t - t0), so the stars turn slowly).
// deep(t, {gaia {eyes, mouth, talk, crack, lean, brow, look}, light 0..1, glowSeam 0..1}): inside the earth, a vast dark hollow of rock; Gaia's face
//   in the back wall at DEEP_FACE; dust falls; glowing veins pulse.   deep_cells(t, {chains 0..1}): the deeper cells, ledges and chains.
//   (c2_deep, 26 Nov) o.gaiaA 0..1 (default 1): how far her face has come out of the rock (0.3 = a faint shape in the wall);
//   o.quake 0..1: the walls creak and tremble (every rock layer shivers on twos, cracks flicker in the walls), dust pours from the
//   ceiling in streams and pebbles drop; DEEP_SHAKE.x / .y = this frame's tremble in px (add it to people sitting on the floor).
//   Life at all times: drifting dust, pulsing veins, slow drips falling from the roots, a thin trickle of grit from the ceiling.
//   Landmarks: DEEP_FACE (her face, 960 360), the floor at GROUND 880 (people sit y 900..1020), the low ceiling at y ~0 with roots.
//   (c2_deep round 2, 27 Nov; every new option off = the old picture) o.sides 1: dark rock buttresses close at both sides (x < 200,
//   x > 1720) and stalactites along the ceiling, roots trailing from them; o.pool {x, y, rx}: a black pool on the floor, a root drips
//   into it every ~2.3 s and rings spread; o.skitter 0..1: pebbles hop and skitter across the near floor (drawn in front of the cast);
//   o.gaiaPush 0..1: her face swells out of the wall (up to 7% bigger) with broken rock cracking open round its rim and grit
//   spilling from under her jaw. DEEP_GAIA {x, y, s} = where her face was drawn this frame (draw on it: translate(x, y), scale(s)).
//   deep_cells (c6_thunder, 26 Nov; every new option off = the old picture, plus slow drips and floor glints for life):
//   o.chains 0..1 (the three hanging chains, default 1); o.gaia {eyes, mouth, look, talk, ...} with o.gaiaAt {x, y, s} (default
//   DEEP_FACE.x, DEEP_FACE.y - 40, 0.8) and o.gaiaA 0..1 (how far her face has come out of the wall, default 1); o.door 1: a tunnel mouth
//   in the right wall at CELL_DOOR (1640, GROUND), faint light inside (people walk out of it in o.cast); o.fissure 0..1: Earth's hidden
//   fire, a glowing crack in the floor at CELL_FIRE (o.fireAt {x, y} overrides), it pulses and sheds embers; o.flare 0..1 brightens it.
//   o.rings [[x, y], ...]: iron rings bolted to the back wall (chains are drawn by the scene from them).
//   (c6_thunder round 2, 27 Nov; every new option off = the old picture) o.warm 1: c2_deep's brown rock palette and brighter veins
//   (o.veinA 0..1 flares them); o.sides 1: c2_deep's buttresses and stalactites instead of the two pillars; o.bars 0 hides the bars
//   high on the wall; o.doorAt {x, y} moves the tunnel mouth (c6_thunder: the left wall, x 400); o.doorLight 0..1: a light coming up
//   the tunnel; o.pool {x, y, rx}: c2_deep's black pool with a drip; o.grit 0..1: threads of dust sifting from the roof.
//   o.veinHide [x0, y0, x1, y1]: no glowing vein inside that box (c6_thunder 30 Nov: a vein behind a head read as a crown).
// sea(t, {shore 0..1 (Cyprus's beach on the right), island 0..1 (Cythera, small, far), foam 0..1 at FOAM, dusk 0..1})
//   (c3_foam, 26 Nov) + islandX (Cythera's world x in its 0.3 layer, default 1500), sun 0..1 (the low sun's height, default 0.6; 0.15 =
//   grey dawn just over the horizon), tree 0..1 (default 1: the myrtle on Cyprus's grassy rise at SEA_TREE, moves with the shore).
//   Horizon y 600; FOAM (820, 700); SEA_SHORE_Y(x, shore) = the line people walk on across the beach at world x (y 930 = ankle-deep
//   surf left of x 1140 when shore = 1; the waterline crosses it at x ~1200; up to y 878 on the grass by the tree). Life: sun glitter, waves, whitecaps, gulls, clouds, surf.
//   (c3_foam round 2, 27 Nov) + sunX, warm 0..1 (golden morning), night 0..1 (stars, dark sea), headland 0..1 (dark rocky headland at the
//   left, SEA_HEAD_Y(x) = its top); Cyprus now shows its far coast and hills behind the beach, shells and sea-wrack. Notes above PLACES.sea.
// othrys_hall(t, {dark 0..1, window: 'day'|'night', windowFace {..} (Ouranos in the window sky), floorFace {..} (Gaia in the floor at
//   FLOOR_FACE), sickle 1 (on the wall behind the throne)}): a high stone hall on Mount Othrys; the throne at THRONE (seat height 120).
//   (c4_king, 26 Nov) More: windowSky(t) = a hook drawn inside the window's sky (clipped to it); glint 0..1 (the sickle on the wall
//   flashes). The throne stands on a dais step THRONE.step (40 px): a seated king's feet rest on y 840 (Kronos sit, x 1300, y 840,
//   s 0.65, flip true). Life: window beam, torch smoke, dust.
//   (c4_king round 2, 27 Nov) The throne's ARMRESTS sit in at a seated king's elbows: two stone blocks centred at THRONE.x -/+ OTH_ARM.dx
//   (74), top y OTH_ARM.top (726), on the seat slab; OTH_ARM_REST(side) = [x, y] where a forearm lies on top (side -1 = left, +1 = right);
//   draw his forearm along it with OTH_FOREARM(g, side, o) after KRONOS (see the function: it hides the cast's own arm and lays sleeve
//   + hand on the armrest; o.lift 0..1 lifts the hand for a tap, o.fingers 'still'|'drum'|'grip'). The window's stone SILL (always,
//   x 232..668, y 694) with o.frost 0..1; o.bench 1 (or an x) = the stone bench under the window at OTH_BENCH (x 590, seat top y 826;
//   a Titan s 0.62 sits on it at (590, 880)), the same bench as c4_first's.
//   outside + dusk 0..1: the sun low and orange over the left hills, a warm sky, pink clouds, golden fields (c4_king's sunset).
//   outside 1: the OUTSIDE set (same function, other options ignored): a day sky with the sun high left, Mount Othrys on the right
//   (layer 0.55) with the hall on its snowy summit at OTH_HALL_OUT (its round window lit), a band of clouds round the mountain's waist
//   (layer 0.7), and far below the golden fields (layer 1): gold wheat from y ~740, a stream, fruit trees OTH_TREES [{x, y (trunk foot),
//   r}], the near meadow OTH_FIELD_Y(x) (people stand y 900..1060), wheat, flowers, butterflies. o.mid(t) = a hook between the far trees
//   and the near ones (far people at y ~800..840). back/cast/front as everywhere.
// crete_night(t, {lights 0..1 (the town's windows)}): an island under stars; the town LYCTUS left, the wooded mountain and CAVE right.
//   (c5_crete, 26 Nov; 27 Nov: town wall + lamp, shore waves, the rise and near pines, fireflies, moon, view 'cave' = the cave angle)
//   more options, landmarks and the layer layout: see the comment above PLACES.crete_night below.
// crete_cave(t, {fire 0..1, season 0..1 (outside: summer->winter tint)}): inside a cave, firelight, the mouth open to the night at CAVE_MOUTH.
//   (c5_versions, 26 Nov) + bed 0..1 (the straw bed at CAVE_BED), gaia {eyes, mouth, look, a} (her face in the back wall at CAVE_FACE),
//   outside 1 (the cave from outside: a wooded mountain at night, the lit mouth at CAVE_OUT, CAVE_PATH(u) -> [x, y, scale] up to it),
//   peak 0..1 (outside: Mount Aegaeum's round summit -> Mount Dicte's tall rocky snowy summit). (27 Nov, all off by default) inside:
//   roots, bats {stir, fly}, furnish, pines, under(t) / mouth(t) hooks; outside: peakAt(x), goats, clouds, othrys. Notes above the function.
// delphi(t, {stone, glint, horizon, fore, foreY, eagles, eagleDy, eagleS, sky {t, night, sun}, later {u}, valley(t), view 'high' + people(t)}): a high ledge under
//   the twin cliffs of Parnassus in bright day, wind in the grass, two eagles, the valley far below; 'high' looks down from above the stone
//   into the valley. (c5_delphi, 27 Nov) Landmarks DELPHI_GROUND_Y(x), DELPHI_STONE, DELPHI_HIGH_STONE, DELPHI_HIGH_PATH(x), DELPHI_PLINTH, delphiStone(t, x, base, {s, k, rot, lie, glint, oil, oilRun, wool}) (THE stone, c5_stone's design): see the Delphi block.
// olympus_hall(t, {night 0..1, floorFace {..}, windowFace {..}, table 0..1, feast 0..1}): white columns above the clouds, steps up to
//   the throne at OLY_THRONE; the long table across the middle when table = 1.
//   (fixA, 1 Dec) The braziers (x 380 and 1700; only 1700 with slope) are bronze bowls on splayed legs with flame tongues, embers,
//   sparks and a soft glow (olyBrazier; c8_end's design): fire {low 0..1 (default 0.7), lean -1..1 (a draft bends the flames)}.
//   Opt-in, off by default: throne 0 hides the frontal gold throne and its dress (back panel, arms, cushion, eagle crest), so a
//   scene can seat its own throne on the dais; nightDais 1 draws the dais as lit marble steps with a night-blue runner (c8_end's).
//   (c6_styx, 26 Nov) Steps: OLY_STEP_Y(x) = the top a person stands on at world x (the three steps 820 / 760 / 700, else GROUND).
//   Life at all times: gold motes drifting in the hall. slope 1: the hall's LEFT end opens onto the mountain: the marble floor ends
//   at OLY_EDGE (x 1000) and a stone path climbs to it from the lower left out of the mist (OLY_PATH_Y(x) = the path people walk on
//   for x < OLY_EDGE.x; OLY_GROUND_Y(x) = path or floor or steps anywhere); behind the path the mountain's shoulder falls away to the
//   cloud sea; only the columns right of x 1100 stand. More options with slope: mist 0..1 (a mist bank over the path's foot, drawn
//   in front of the people), river 0..1 (Styx's dark river: winds from the far horizon down across the shoulder and up to the marble
//   basin at OLY_BASIN by the edge; the value = how far its head has come, 1 = the basin full), glow 0..1 (the water lit silver-blue),
//   pulses [t0, ...] (a ring of light starts in the basin at t0 and runs down the whole river), ocean 0..1 (the river Ocean, a dark band
//   along the far horizon, layer 0.25), far(t) = a hook drawn inside that layer between the back and the front of the Ocean band (a
//   giant standing in it shows from the waist up). OLY_RIVER = the river's points (far end first; [x, y, half width]).
// olympus_peak(t, {othrys 0..1 (the dark peak of the Titans across the plain, left)}): a bright snowy peak above the clouds.
// (c6_call, 26 Nov) olympus_peak is the whole war landscape seen from the air, one plane (layer 1), so a camera can whip between the
// two summits: Mount Othrys LEFT (dark, in shadow, a storm cap, two braziers on its summit ledge) and Mount Olympus RIGHT (bright,
// snowy, the sun high right), both rising out of one band of cloud; below the clouds the foothills ("the far valleys": green under
// Olympus, brown under Othrys, a river, small trees) and the plain between at the bottom. At zoom 1 it is the two-mountain wide.
// People are small here (a god standing on a summit: s 0.16; far valley gods: s 0.06-0.08); zoom in for mediums/close-ups (z 5-12).
// Landmarks: OLY_PEAK (1490, 272) Zeus's spot, the flat snowy summit OLY_Y(x) for x 1392..1590 (the slopes below it for walking up);
// OTH_PEAK (430, 330) and its ledge OTH_Y(x) for x 262..594; FOOT_Y(x) the foothills' top line (valley people stand at FOOT_Y(x) + 30..90,
// x 980..1420 under Olympus); OLY_BEAM {x, y} where the light through the clouds lands.
// (c6_call round 2, 27 Nov; every new option off = the old picture, so c8_lots is unchanged) storm 0..1: lightning inside Othrys's storm
// cap. view 'summit' | 'valley' | 'othrys': a NEAR set drawn at the normal people scale instead of the plane (notes above olySummit):
//   summit = Olympus's snowy top (OLYS_Y(x), the path from the valleys tops out at OLYS.edge on the left; hz, far, farX, fires, storm, beams,
//   flash + flashAt, fore); valley = the green valleys under the cloud band (OLYV_Y(x), OLYV_RIVER_Y(x), the oak OLYV.oak, the gap with
//   Olympus's summit OLYV.peak in layer 0.4 + o.far(t) hook, beams, oakGlow, climbers; o.back is drawn behind the oak's trunk); othrys = the
//   Titans' summit ledge (OTHL_Y(x), braziers OTHL.fires, fires, flare, storm, glint, far Olympus on the right at olyX).
// Options: othrys 0..1 (default 1: the dark peak; 0 hides it), shadow 0..1 (default 1: the shadow over the left half), sun 0..1
// (default 1), fires 0..1 (default 1: Othrys's braziers and the red glow under its storm cap), beams 0..1 (light breaks through the
// cloud band onto the valleys at OLY_BEAM), flash 0..1 (a white flicker in the sky over Olympus, for the bolt), back/cast/front as
// everywhere. Life: drifting clouds, the storm cap rolling, braziers, the sun's slow rays, eagles, blowing snow (screen-sized at any
// zoom), the river glinting, trees swaying.
// field_day / field_fire(t, {fire 0..1, quake (shake amount), smoke 0..1}): the plain between Othrys (left) and Olympus (right).
//   (c6_ten, 26 Nov; every old option works as before) The plain is flat at FIELD_PLAIN (850; people stand y 900..1030, deeper = lower
//   and bigger). slopes 0..1 (default 1): the feet of the two mountains come down onto the plain at the frame's edges: Othrys's dark
//   rocky slope LEFT (x < 520), Olympus's pale green slope RIGHT (x > 1400); FIELD_SLOPE_Y(x) = the slope's top at world x (850 on the
//   plain): an army running down a slope stands at y + (FIELD_SLOPE_Y(x) - FIELD_PLAIN). stone 0..1 (default 1): a tall grey standing
//   stone at FIELD_MID (960, base 862) marks the exact middle of the plain (behind the people). dust 0..1 (default 0): battle dust
//   hanging over the plain (field_fire keeps its smoke). Life: clouds drift by day, crows circle high, dust motes drift, grass sways,
//   a banner of dust blows off each slope. back/cast/front as everywhere. (c6_ten, 30 Nov; both off by default) sky(t): a hook drawn
//   right after the sky gradient, behind the mountains and clouds; lapse (seconds): extra time for the drifting clouds only (time racing).
//   (c7_battle, 26 Nov) field_fire also takes coast 1 (the plain's seaward edge: heave, breaks [t0], rings [t0]; FCOAST, FCOAST_SHORE_Y,
//   FCOAST_GROUND_Y) and peak 1 (Mount Olympus near from the plain: sway, crack, tumble t0, dust; FPEAK): full notes above PLACES.field_fire.
// tartarus_fall(t, {depth 0..1 (0: the night sky with the moon, 0.5: the earth, 1: the black floor)}): a vertical fall through the world.
//   (c8_anvil, 26 Nov) One tall column scrolled by depth (same meaning as before): the starry sky and moon at the top, clouds, the
//   earth's surface (a plain with far hills and a few trees) at depth 0.5 with its ground at GROUND, the cut earth below (strata,
//   roots, ledges), the shaft widening into the dark, the black floor at depth 1 (at GROUND + 60). o.scroll (px) overrides depth;
//   TF_SCROLL(depth) -> px; a column point Yc sits at world y = Yc - scroll (TF.SURF = the surface 3600, TF.FLOOR = the floor 7200,
//   TF.X = the shaft's centre x 960, TF_HW(Yc) its half width). More: day 0..1 (the sky turns day-blue, a sun replaces the moon, the
//   stars fade), open 0..1 (the turf tears open over the shaft at TF.X), streak 0..1 (speed lines streaming up past a falling thing).
//   top 1: the floor of Tartarus seen from straight above (black stone, cracks, iron rings TF_RINGS, murk drifting; light 0..1 = the
//   faint glow from the shaft far above, centred at (960, 600)). Life: twinkling stars, drifting clouds (a few in front, never over the
//   middle), swaying grass and trees, roots, dust and grit in the air. back/cast/front as everywhere.
//   (c8_anvil round 2, 30 Nov; all off by default = the old picture) sky(t, S): a hook drawn right after the stars (behind the moon and
//   clouds); moon false: no moon and no sun of its own; trees false: no trees on the plain; surface(t, surfY): replaces everything from
//   the turf down (turf, cut earth, strata, shaft, black floor) with the hook's own ground; top view: rings [[x, y], ...] overrides TF_RINGS.
// tartarus_gate(t, {gates 0..1 (shut), collar 0..1 (night coiled three times round the neck)}): the bronze fence, gates, wall, roots above.
//   (c8_gates, 26 Nov; every default = the finished prison) + gateA 0|1, wall 0..1, tight 0..1, glint, pit(t) hook; landmarks TG, TG_RIM,
//   TG_FAR_Y, TG_STATE.rings: full notes above PLACES.tartarus_gate below.
// world_edge(t, {door 0..1}): the far edge of the world at dusk; the house of Night's doorway at NIGHT_DOOR, Atlas's spot at ATLAS_SPOT.
//   (c8_atlas, 26 Nov; every old call still works) door 0..1 (default 1: how black the doorway is; 0 = a dim grey arch). The ground
//   runs flat (WE_GROUND_Y(x): 880 from x -600 to WE_RIM, then it rounds off) to the world's rim at WE_RIM (x 1780), where it
//   falls away into the black beyond; the river Ocean is a thin pale band far off on the left horizon. The house of Night: a dark
//   stone house round its arched doorway at NIGHT_DOOR (inner arch 180 x 330, the bronze threshold on the ground; mist curls out of
//   the dark). vault {x, y} or false (default { x: ATLAS_SPOT.x, y: 436 }): the underside of the sky, a heavy starry dome that comes
//   down to rest at (x, y) (flat for 140 px either side: Atlas's head and hands) and sweeps up away from it; it is drawn AFTER o.cast
//   so it overlaps the head and hands it rests on (WE_VAULT_Y(x, v) = its underside at world x). light 0..1 (default 1 = dusk; 0 =
//   deep night: the sky goes black-blue, the stars thicken, the sun sinks out), dawn 0..1 (a cold-gold dawn glow rises along the rim).
//   Life: twinkling stars, the setting sun's slow pulse, drifting dust, slow clouds under the vault, mist curling from the doorway,
//   grass tufts swaying. back/cast/front as everywhere.
const GROUND = 880;
const PLACES = {};
const GAIA_HILL = { x: 520, y: 690, s: 0.7 }, HOLLOW = { x: 1180, y: 900 }, RIDGE = 760, DEEP_FACE = { x: 960, y: 360, s: 1 };
const THRONE = { x: 1300, y: GROUND, seat: 120, step: 40 }, FLOOR_FACE = { x: 760, y: 960, s: 0.9 }, CAVE = { x: 1460, y: 610 }, CAVE_MOUTH = { x: 1500, y: 560 };
const DELPHI_STONE = { x: 1180, y: 800 }, OLY_THRONE = { x: 1480, y: 700 }, NIGHT_DOOR = { x: 1380, y: GROUND }, ATLAS_SPOT = { x: 820, y: GROUND };
PLACES.blank = function (t, o = {}) { X.fillStyle = '#2a3040'; X.fillRect(-4000, -4000, 12000, 12000); X.fillStyle = '#3a4152'; X.fillRect(-4000, GROUND, 12000, 4000); if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t); };
function mixC(a, b, u) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((x, i) => Math.round(lerp(x, B[i], clamp(u)))).join(',')})`; }
function skyGrad(top, mid, bot, y0 = -400, y1 = 900) { const g = X.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, bot); X.fillStyle = g; X.fillRect(-2000, -1200, 6000, 3000); }
function starsField(t, n = 160, a = 1, seed = 1, x0 = -800, w = 3600, y0 = -600, h = 1400) { const tt = twos(t); for (let i = 0; i < n; i++) { const x = x0 + rnd(i * 1.3 + seed) * w, y = y0 + rnd(i * 2.7 + seed) * h;
  circ(x, y, 1.2 + 1.8 * rnd(i * 5)); X.fillStyle = `rgba(255,250,230,${a * (0.35 + 0.65 * Math.abs(Math.sin(tt * (0.6 + rnd(i)) + i)))})`; X.fill(); } }
function dust(t, n, col, x0, y0, w, h, sp = 18, seed = 1) { const tt = twos(t); for (let i = 0; i < n; i++) { const x = x0 + ((rnd(i + seed) * w + tt * sp * (0.5 + rnd(i * 3))) % w), y = y0 + ((rnd(i * 7 + seed) * h + Math.sin(tt + i) * 20 + tt * sp * 0.3) % h);
  circ(x, y, 1.5 + 2 * rnd(i * 11)); X.fillStyle = col; X.fill(); } }
function hills(rows, t, cols, sway = 0) { rows.forEach((r, k) => { X.fillStyle = cols[k]; X.beginPath(); X.moveTo(-2000, 2000); for (let x = -2000; x <= 4000; x += 60) X.lineTo(x, r.y + Math.sin(x * r.f + r.ph) * r.a + Math.sin(x * r.f * 2.3 + r.ph) * r.a * 0.3); X.lineTo(4000, 2000); X.fill(); }); }
function grass(t, y0, n, col, seed = 1, x0 = -600, w = 3100) { const tt = twos(t); X.strokeStyle = col; X.lineWidth = 3; X.beginPath(); for (let i = 0; i < n; i++) { const x = x0 + rnd(i * 3 + seed) * w, y = y0 + rnd(i * 5 + seed) * 120, sw = Math.sin(tt * 1.8 + x * 0.01) * 6; X.moveTo(x, y); X.lineTo(x + sw, y - 14 - 10 * rnd(i)); } X.stroke(); }
function birds(t, n, y, col = '#2a2a30', seed = 1) { const tt = twos(t); X.strokeStyle = col; X.lineWidth = 3; for (let i = 0; i < n; i++) { const x = ((rnd(i + seed) * 2600 + tt * (40 + 20 * rnd(i))) % 2800) - 400, yy = y + rnd(i * 3) * 120 + Math.sin(tt * 2 + i) * 10, f = Math.sin(tt * 9 + i) * 8;
  X.beginPath(); X.moveTo(x - 14, yy - f); X.quadraticCurveTo(x - 6, yy - 6, x, yy); X.quadraticCurveTo(x + 6, yy - 6, x + 14, yy - f); X.stroke(); } }
function torch(t, x, y, s = 1, seed = 1) { const tt = twos(t); line(x, y, x, y + 70 * s, 10 * s, '#3a2a1e'); const fl = 1 + 0.15 * Math.sin(tt * 13 + seed) + 0.1 * Math.sin(tt * 7.3 + seed);
  const g = X.createRadialGradient(x, y - 10 * s, 4, x, y - 10 * s, 220 * s); g.addColorStop(0, 'rgba(255,190,90,.45)'); g.addColorStop(1, 'rgba(255,190,90,0)'); X.fillStyle = g; X.fillRect(x - 230 * s, y - 240 * s, 460 * s, 460 * s);
  P([[x - 16 * s, y], [x - 8 * s * fl, y - 40 * s * fl], [x, y - 64 * s * fl], [x + 10 * s * fl, y - 36 * s * fl], [x + 16 * s, y]]); X.fillStyle = '#ffb84a'; X.fill(); P([[x - 8 * s, y], [x, y - 34 * s * fl], [x + 8 * s, y]]); X.fillStyle = '#fff0b0'; X.fill(); }

// ---------- the void (owner open_void, 26 Nov: a shadow-play stage; every option off = the old black + grey seam) ----------
const VOID_SEAM_Y = 540;                                                                  // the seam's line (parallax layer 0.3)
const VOID_PEAKS = [{ x: 520, top: 330, w: 480 }, { x: 1400, top: 290, w: 520 }];        // the two mountains, layer 0.7 (Othrys left, Olympus right)
const VOID_CAVE = { x: 990, y: 772 };                                                     // the cave mouth in the knoll (near land)
function VOID_GROUND_Y(x) { return 772 + 18 * Math.sin(x * 0.0042 + 0.8) + 8 * Math.sin(x * 0.011 + 2); }   // the ground (in front of the knoll too)
function VOID_LAND_Y(x) { const k = (x - VOID_CAVE.x) / 240; return VOID_GROUND_Y(x) - (Math.abs(k) < 1 ? 150 * Math.pow(1 - k * k, 1.6) : 0); }   // the skyline of the near land
function voidRGB(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
// slow coils of grey mist turning in the dark (open_void round 2): soft blobs orbiting slow centres + thin spiral wisps (smooth: light, not drawn life)
function voidMist(t, a, r, g, b) {
  const col = k => `rgba(${Math.min(255, r + 10)},${Math.min(255, g + 10)},${Math.min(255, b + 14)},${clamp(k * a)})`;
  const C = [[420, 360, 1.0], [1480, 700, -0.8], [980, 260, 0.6], [260, 820, -0.5], [1700, 300, 0.7]];
  C.forEach(([cx, cy, sp], k) => {
    for (let i = 0; i < 4; i++) { const an = t * 0.16 * sp + i * Math.PI / 2 + k, rad = 150 + 70 * i, x = cx + Math.cos(an) * rad, y = cy + Math.sin(an) * rad * 0.45, w = 220 + 60 * rnd(k * 4 + i);
      const gm = X.createRadialGradient(x, y, 8, x, y, w); gm.addColorStop(0, col(0.1)); gm.addColorStop(1, col(0)); X.fillStyle = gm; X.fillRect(x - w, y - w, 2 * w, 2 * w); }
    X.lineWidth = 2.2; X.strokeStyle = col(0.2); X.beginPath();                                 // a thin wisp curling round the centre
    for (let j = 0; j <= 40; j++) { const u = j / 40, an = t * 0.22 * sp + k * 1.7 + u * 4.4 * Math.sign(sp), rad = 40 + 260 * u; const x = cx + Math.cos(an) * rad, y = cy + Math.sin(an) * rad * 0.42; j ? X.lineTo(x, y) : X.moveTo(x, y); }
    X.stroke(); });
}
PLACES.void = function (t, o = {}) {
  const sm = o.seam ?? 0.15, gl = o.glow ?? 0.3, cr = o.crack ?? 1, sky = o.sky || 0, land = o.land || 0, pk = o.peaks || 0, tint = o.tint || '#bebec8';
  const [r, g, b] = voidRGB(tint), tt = twos(t), rgba = a => `rgba(${r},${g},${b},${clamp(a)})`;
  X.fillStyle = '#050507'; X.fillRect(-2000, -1200, 6000, 3400);
  layer(0.3, () => {
    if (sky > 0) { const gs = X.createLinearGradient(0, -300, 0, 900); gs.addColorStop(0, rgba(0)); gs.addColorStop(0.55, rgba(0.25 * sky)); gs.addColorStop(0.7, rgba(0.75 * sky)); gs.addColorStop(0.8, rgba(0.6 * sky)); gs.addColorStop(1, rgba(0.15 * sky));
      X.fillStyle = gs; X.fillRect(-2000, -1200, 6000, 3400); }
    if (o.stars) { const sa = o.stars; for (let i = 0; i < 90; i++) { const x = -400 + rnd(i * 1.7 + 4) * 2700, y = -120 + rnd(i * 3.1 + 4) * 520, on = clamp(sa * 1.6 - rnd(i * 7) * 0.8);
      if (on <= 0) continue; circ(x, y, 1.4 + 1.8 * rnd(i * 5)); X.fillStyle = `rgba(255,248,225,${on * (0.4 + 0.6 * Math.abs(Math.sin(tt * (0.5 + rnd(i)) + i)))})`; X.fill(); } }
    const L = 80 + cr * 1500, h = 8 + 260 * sm, Y = VOID_SEAM_Y;
    X.save(); X.beginPath(); X.rect(960 - L, -1200, 2 * L, 3400); X.clip();
    const gg = X.createLinearGradient(0, Y - h, 0, Y + h); gg.addColorStop(0, rgba(0)); gg.addColorStop(0.5, rgba(0.35 + 0.5 * gl)); gg.addColorStop(1, rgba(0));
    X.fillStyle = gg; X.beginPath(); for (let x = -1000; x <= 3000; x += 40) X.lineTo(x, Y - h * (0.6 + 0.4 * Math.sin(x * 0.004 + t * 0.3))); for (let x = 3000; x >= -1000; x -= 40) X.lineTo(x, Y + h * (0.6 + 0.4 * Math.sin(x * 0.005 + 1 - t * 0.25))); X.fill();
    dust(t, 70, `rgba(${Math.min(255, r + 30)},${Math.min(255, g + 30)},${Math.min(255, b + 30)},.5)`, -300, Y - h, 2500, 2 * h, 14, 3);
    X.restore();
    if (cr < 1) {                                                                           // the crack in black glass: a bright core line, fractures branch off it
      X.lineCap = 'round'; X.strokeStyle = rgba(0.95); X.lineWidth = 3; X.beginPath();
      for (let x = 960 - L; x <= 960 + L; x += 24) X.lineTo(x, Y + (rnd(Math.floor(x / 24)) - 0.5) * 6); X.stroke();
      for (let i = 0; i < 16; i++) { const bx = 960 + (rnd(i * 2.3) - 0.5) * 2 * 1500; if (Math.abs(bx - 960) > L * 0.92) continue;
        const a = (rnd(i * 5.1) - 0.5) * 1.4 + (i % 2 ? Math.PI / 2 : -Math.PI / 2), len = (30 + 90 * rnd(i * 3.3)) * clamp((L * 0.92 - Math.abs(bx - 960)) / 200);
        X.lineWidth = 1.6; X.strokeStyle = rgba(0.55); X.beginPath(); X.moveTo(bx, Y); X.lineTo(bx + Math.cos(a) * len * 0.5, Y + Math.sin(a) * len * 0.5 + 4); X.lineTo(bx + Math.cos(a + 0.4) * len, Y + Math.sin(a + 0.4) * len); X.stroke(); }
    }
    if (o.mist) voidMist(t, o.mist, r, g, b);
  });
  if (o.sky_) o.sky_(t);
  if (land > 0) layer(0.6, () => {                                                          // the far hills, a shade of the light (they rise out of the seam)
    const off = (1 - easeOut(land)) * 520; X.fillStyle = mixC('#07070b', tint, 0.16);
    X.beginPath(); X.moveTo(-2000, 2400); for (let x = -2000; x <= 4000; x += 50) X.lineTo(x, 600 + off + 26 * Math.sin(x * 0.0031 + 1.2) + 12 * Math.sin(x * 0.009)); X.lineTo(4000, 2400); X.fill(); });
  if (pk > 0) layer(0.7, () => {                                                            // the two mountains (they heave up when pk grows)
    for (const [i, p] of VOID_PEAKS.entries()) { const off = (1 - easeOut(pk)) * 700, tp = p.top + off;
      P([[p.x - p.w, 900], [p.x - p.w * 0.45, tp + 150], [p.x - p.w * 0.12, tp + 30], [p.x, tp], [p.x + p.w * 0.16, tp + 50], [p.x + p.w * 0.5, tp + 170], [p.x + p.w, 900]]);
      X.fillStyle = mixC('#07070b', tint, 0.1 + 0.03 * i + 0.12 * (o.peaksA || 0)); X.fill(); } });
  if (o.hollow && land > 0) layer(0.65, () => {                                             // mist lying in the hollows, drifting slowly
    const off = (1 - easeOut(land)) * 520, tt2 = t * 0.6;
    for (let i = 0; i < 9; i++) { const x = ((i * 380 + tt2 * (14 + 6 * rnd(i))) % 3400) - 700, y = 640 + off + 30 * rnd(i * 3) + Math.sin(t * 0.4 + i) * 6, w = 260 + 160 * rnd(i * 5);
      const gm = X.createRadialGradient(x, y, 10, x, y, w); gm.addColorStop(0, rgba(0.22 * o.hollow)); gm.addColorStop(1, rgba(0)); X.fillStyle = gm; X.save(); X.translate(x, y); X.scale(1, 0.18); X.translate(-x, -y); X.fillRect(x - w, y - w, 2 * w, 2 * w); X.restore(); } });
  if (o.back) o.back(t);
  if (land > 0) {                                                                           // the near land with the cave knoll, the darkest layer
    const off = (1 - easeOut(land)) * 420; X.fillStyle = mixC('#050508', tint, 0.06 + 0.14 * sky);   // a shade lighter than the black people on it
    X.beginPath(); X.moveTo(-2000, 2400); for (let x = -2000; x <= 4000; x += 20) X.lineTo(x, VOID_LAND_Y(x) + off); X.lineTo(4000, 2400); X.fill();
    X.strokeStyle = rgba(0.22 + 0.2 * sky); X.lineWidth = 2; X.beginPath(); for (let x = -2000; x <= 4000; x += 20) X.lineTo(x, VOID_LAND_Y(x) + off); X.stroke();   // a thin rim of light
    if (o.grass) {                                                                          // grass on the skyline, bending in a wind wave that rolls left to right
      X.strokeStyle = mixC('#050508', tint, 0.06 + 0.14 * sky); X.lineWidth = 3; X.lineCap = 'round'; X.beginPath();
      for (let i = 0; i < 360; i++) { const x = -600 + i * 9 + rnd(i * 3.3) * 6, y = VOID_LAND_Y(x) + off + 2, h = (8 + 16 * rnd(i * 1.7)) * o.grass;
        const wv = Math.sin(x * 0.006 - tt * 2.2) * 0.5 + 0.5, sw = (3 + 9 * wv) + Math.sin(tt * 5 + i) * 1.5; X.moveTo(x, y); X.quadraticCurveTo(x + sw * 0.4, y - h * 0.6, x + sw, y - h); }
      X.stroke(); }
    if (o.cave != null && land > 0.95) { const c = VOID_CAVE, cl = o.caveLight || 0;
      X.beginPath(); X.moveTo(c.x - 46, c.y + 2); X.quadraticCurveTo(c.x - 50, c.y - 104, c.x, c.y - 112); X.quadraticCurveTo(c.x + 50, c.y - 104, c.x + 48, c.y + 2); X.closePath();
      X.fillStyle = cl > 0 ? mixC('#020203', tint, 0.85 * cl) : '#020203'; X.fill();
      if (cl > 0) { const gc = X.createRadialGradient(c.x, c.y - 30, 6, c.x, c.y - 30, 260); gc.addColorStop(0, rgba(0.55 * cl)); gc.addColorStop(1, rgba(0)); X.fillStyle = gc; X.fillRect(c.x - 270, c.y - 300, 540, 540); } }
  }
  if (o.cast) o.cast(t); if (o.front) o.front(t);
};
// ---------- void_light (owner c1_first, 26 Nov): the grey gap opening into the first dawn; the land is Gaia, a sleeping woman ----------
// Her head (and face) at VL_FACE on the left, the neck dip, the shoulder, an arm along her side, the waist, the hip with two stern rocks
// (VL_STONES), the legs running off right; grass hair spreads left of the head. The grey gap is a band of mist behind her at VL_GAP.y.
const VL_FACE = { x: 560, y: 690, s: 0.62 }, VL_GAP = { y: 500 }, VL_PIT = { x: 960, y: 1430, rx: 300, ry: 100 }, VL_SLICE = 520;
const VL_STONES = [{ i: 0, x: 1570, w: 62, h: 118 }, { i: 1, x: 1750, w: 66, h: 132 }], VL_BUD = { x: 1480 };
const VL_FLOWERS = [[860, 0], [915, 2], [980, 1], [1030, 0], [1085, 2], [1140, 1], [1190, 0], [1215, 2], [1245, 1], [1268, 0], [1290, 2], [1318, 1], [1345, 0], [1385, 2]]   // [x, colour]
  .map(([x, c], i) => ({ x, c, h: 34 + 22 * rnd(i * 4.1 + 2), dy: 6 + 22 * rnd(i * 2.3) }));
const VL_STATE = { shift: 0, nr: 0 };                           // this frame's slice lift in px (subtract it from y before w2s); nr = the near ground's sink
const vlG = (x, c, w) => Math.exp(-((x - c) / w) * ((x - c) / w));
function VL_LAND_Y(x) { return 790 - 270 * vlG(x, 560, 250) - 170 * vlG(x, 1050, 220) - 145 * vlG(x, 1650, 230) - 45 * vlG(x, 2050, 260); }
function VL_NEAR_Y(x) { return 935 + 14 * Math.sin(x * 0.0045 + 0.8) + 7 * Math.sin(x * 0.011 + 2); }
function vlFlower(t, f, grow, tilt, warm) {                    // one flower: a stem from the ground, five petals, a gold heart; grow 0..1
  if (grow <= 0) return; const tt = twos(t), y0 = VL_NEAR_Y(f.x) + f.dy + (VL_STATE.nr || 0), h = f.h * Math.min(1, grow * 1.15), sw = Math.sin(tt * 1.6 + f.x * 0.02) * 0.05;
  const a = tilt + sw, hx = f.x + Math.sin(a) * h, hy = y0 - Math.cos(a) * h;
  X.lineCap = 'round'; X.strokeStyle = '#3e6a2e'; X.lineWidth = 4; X.beginPath(); X.moveTo(f.x, y0); X.quadraticCurveTo(f.x, y0 - h * 0.6, hx, hy); X.stroke();
  X.fillStyle = '#4e7a36'; ell(f.x + 9, y0 - h * 0.35, 10, 4, -0.5); X.fill();
  const op = clamp((grow - 0.45) / 0.55), cols = ['#f4f0f6', '#f2b8c8', '#f6d65a'], col = mixC(cols[f.c], '#ffe2a0', warm * 0.5);
  X.save(); X.translate(hx, hy); X.rotate(a);
  if (op <= 0.02) { ell(0, -4, 6, 9); X.fillStyle = shade(cols[f.c], 0.8); X.fill(); }
  else { for (let k = 0; k < 5; k++) { const an = -Math.PI / 2 + (k - 2) * 0.62 * op * 1.9 / 1.9 * (0.5 + op); X.save(); X.rotate(an + Math.PI / 2); ell(0, -10 * (0.4 + 0.6 * op), 6 + 2 * op, 11 * (0.5 + 0.5 * op)); X.fillStyle = col; X.fill(); X.lineWidth = 1.5; X.strokeStyle = shade(cols[f.c], 0.7); X.stroke(); X.restore(); }
    circ(0, 0, 4.5); X.fillStyle = '#e0a030'; X.fill(); }
  X.restore();
}
function vlStone(t, st, o) {                                   // a stern rock on Gaia's hip; a face only when o.stones is given (soft 0..1)
  const y = VL_LAND_Y(st.x) + 14, w = st.w, h = st.h, f = o.stones, dw = o.dawn ?? 0.5;
  P([[st.x - w, y], [st.x - w * 1.05, y - h * 0.55], [st.x - w * 0.7, y - h * 0.95], [st.x - w * 0.1, y - h], [st.x + w * 0.6, y - h * 0.92], [st.x + w, y - h * 0.5], [st.x + w * 0.95, y]]);
  X.fillStyle = mixC('#3a3a40', '#8a8680', dw); X.fill(); X.lineJoin = 'round'; X.lineWidth = 4; X.strokeStyle = mixC('#18181c', '#3c3a38', dw); X.stroke();
  line(st.x - w * 0.6, y - h * 0.86, st.x + w * 0.4, y - h * 0.84, 3, mixC('#4a4a50', '#b0aca4', dw), 0.8);   // the top catches the light
  if (!f) return; const pick = (v, d) => Array.isArray(v) ? v[st.i] ?? d : v ?? d, s = pick(f.soft, 0), sm = pick(f.smile, s), k = h / 120, cx = st.x, cy = y - h * 0.52, ink = '#2a2622', look = pick(f.look, 0) * 4 * k;
  for (const sd of [-1, 1]) { const ex = cx + sd * 19 * k;
    const by = cy - 18 * k; line(ex - sd * 13 * k, by + 7 * k * (1 - s) - 2 * k * s, ex + sd * 13 * k, by - 3 * k * (1 - s) - 2 * k * s, 5 * k, ink);   // stern: the inner ends drop; soft: level
    const eh = lerp(2.2, 5.5, s) * k; ell(ex + look, cy - 4 * k, 6 * k, eh); X.fillStyle = ink; X.fill(); }
  X.beginPath(); const c = lerp(-9, 9, sm) * k; X.moveTo(cx - 17 * k, cy + 26 * k); X.quadraticCurveTo(cx, cy + 26 * k + c, cx + 17 * k, cy + 26 * k); X.lineWidth = 5 * k; X.strokeStyle = ink; X.lineCap = 'round'; X.stroke();
  line(cx - 2 * k, cy - 6 * k, cx - 6 * k, cy + 12 * k, 4 * k, ink, 0.7);                         // the nose, a crack in the rock
}
// (c1_first, 27 Nov) her near arm, folded in front of her as she sleeps on her side: the upper arm runs down from the shoulder to the
// elbow (1150, 840), the forearm comes back left along the ground to the hand resting under her chin (VL_HAND); curl 0..1 closes the fingers
const VL_HAND = { x: 905, y: 850 };
function vlArm(t, rise, dw, curl) {
  const tt = twos(t), ol = mixC('#1a2020', '#3e5a30', dw), fill = mixC('#2e3632', '#6c8e4e', dw), hi = mixC('#3a4440', '#8eae66', dw), hx = VL_HAND.x, hy = VL_HAND.y;
  X.save(); X.translate(0, rise); X.lineCap = 'round'; X.lineJoin = 'round';
  X.globalAlpha = 0.45; X.strokeStyle = ol; X.lineWidth = 7; X.beginPath(); X.moveTo(985, 652); X.quadraticCurveTo(1140, 662, 1166, 806); X.stroke(); X.globalAlpha = 1;   // the upper arm's edge
  X.beginPath(); X.moveTo(hx + 40, 826); X.quadraticCurveTo(1060, 808, 1145, 806); X.arc(1145, 840, 34, -Math.PI / 2, Math.PI / 2); X.quadraticCurveTo(1060, 884, hx + 40, 878); X.closePath();   // the forearm, soft and earthen
  X.fillStyle = fill; X.fill();
  X.globalAlpha = 0.5; X.strokeStyle = ol; X.lineWidth = 5; X.beginPath(); X.moveTo(1145, 874); X.quadraticCurveTo(1060, 884, hx + 40, 878); X.stroke(); X.globalAlpha = 0.85;   // the shadow under it
  X.strokeStyle = hi; X.lineWidth = 5; X.beginPath(); X.moveTo(1125, 812); X.quadraticCurveTo(1060, 813, 990, 828); X.stroke(); X.globalAlpha = 1;   // the light along its top
  ell(hx, hy, 50, 33, -0.08); X.fillStyle = fill; X.fill();                                                            // the back of the hand
  X.globalAlpha = 0.5; X.lineWidth = 4; X.strokeStyle = ol; X.stroke(); X.globalAlpha = 1;
  for (let k = 0; k < 4; k++) { const u = k / 3, fx = hx - 56 + curl * 12 + Math.sin(u * Math.PI) * -8 + k * 3, fy = hy - 18 + k * 13 + curl * 4 + Math.sin(tt * 1.1 + k) * 0.8;   // four fingers curled loosely under
    ell(fx, fy, 22 - k * 1.5, 8.5, 0.32 + curl * 0.5); X.fillStyle = fill; X.fill(); X.globalAlpha = 0.55; X.lineWidth = 3.5; X.strokeStyle = ol; X.stroke(); X.globalAlpha = 1; }
  ell(hx - 18 + curl * 6, hy - 30, 24, 11, -0.35); X.fillStyle = fill; X.fill(); X.globalAlpha = 0.55; X.lineWidth = 3.5; X.strokeStyle = ol; X.stroke(); X.globalAlpha = 1;   // the thumb on top
  X.strokeStyle = mixC('#2a3230', '#4e7036', dw); X.lineWidth = 3; X.beginPath();                                            // grass on the knuckles and along the forearm
  for (let i = 0; i < 13; i++) { const x = 890 + i * 20, y = (x < 950 ? hy - 31 : 828 - (x - 950) * 0.08) + 2, sw = Math.sin(tt * 1.8 + i) * 3; X.moveTo(x, y); X.lineTo(x + sw, y - 9 - 5 * rnd(i)); } X.stroke();
  X.restore();
}
function vlPitPath(pit) {                                        // Tartarus's cavity (world px, inside the slice's lift): jagged, deeper below
  const cx = VL_PIT.x, cy = VL_PIT.y, rx = VL_PIT.rx * pit, ry = VL_PIT.ry * pit; X.beginPath();
  for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2, j = 1 + 0.07 * Math.sin(k * 2.7) + 0.06 * (rnd(k) - 0.5), sy = Math.sin(a);
    X.lineTo(cx + Math.cos(a) * rx * j, cy + sy * ry * j * (sy > 0 ? 1.45 : 1)); }
  X.closePath();
}
PLACES.void_light = function (t, o = {}) {
  const dw = o.dawn ?? 0.5, gr = clamp(o.ground ?? 1), pit = clamp(o.pit || 0), sl = clamp(o.slice || 0), gap = o.gap ?? 1, tt = twos(t);
  const S = sl * VL_SLICE, rise = (1 - gr) * 620 - (o.lift || 0); VL_STATE.shift = S;
  // (c1_first, 27 Nov) o.ripple = seconds since a wave of wind started running through her grass, head to hip (her breath)
  const rip = x => o.ripple > 0 && o.ripple < 2.2 ? 16 * Math.exp(-Math.pow((x - (250 + o.ripple * 800)) / 170, 2)) : 0;
  X.save(); X.translate(0, -S * 0.3);                           // the sky tilts less than the land
  skyGrad(mixC('#1c2030', '#8c9ab4', dw), mixC('#34384a', '#d6ccc0', dw), mixC('#46464e', '#f2dcc0', dw), -400, 760);
  layer(0.15, () => { const g = X.createRadialGradient(960, VL_GAP.y, 40, 960, VL_GAP.y, 1000); g.addColorStop(0, `rgba(255,228,184,${0.5 * dw})`); g.addColorStop(1, 'rgba(255,228,184,0)'); X.fillStyle = g; X.fillRect(-1000, -800, 3900, 2400); });
  layer(0.2, () => dust(t, 60, `rgba(255,250,240,${0.25 + 0.15 * dw})`, -400, -200, 2800, 900, 10, 5));
  if (gap > 0) layer(0.3, () => {                                // the old grey gap: a band of moving mist behind the land
    const h = 70 * gap, y = VL_GAP.y, g = X.createLinearGradient(0, y - h * 1.6, 0, y + h * 1.6);
    g.addColorStop(0, 'rgba(190,190,200,0)'); g.addColorStop(0.5, `rgba(${mixC('#a8a8b4', '#f6ead8', dw).slice(4, -1)},${0.55 * gap})`); g.addColorStop(1, 'rgba(190,190,200,0)');
    X.fillStyle = g; X.beginPath(); for (let x = -1000; x <= 3000; x += 40) X.lineTo(x, y - h * (0.7 + 0.5 * Math.sin(x * 0.004 + t * 0.3))); for (let x = 3000; x >= -1000; x -= 40) X.lineTo(x, y + h * (0.7 + 0.5 * Math.sin(x * 0.005 + 1 - t * 0.25))); X.fill();
    dust(t, 50, 'rgba(235,232,240,.45)', -300, y - h, 2500, 2 * h, 14, 3); });
  X.restore();
  X.save(); X.translate(0, -S * 0.6); layer(0.5, () => hills([{ y: 735 + (1 - gr) * 520, a: 50, f: 0.003, ph: 1 }], t, [mixC('#2e3036', '#a4ab94', dw)])); X.restore();
  X.save(); X.translate(0, -S);
  // Gaia's body: the land
  const top = x => VL_LAND_Y(x) + rise, land = mixC('#2c3230', '#6a8a4a', dw), landLo = mixC('#22282a', '#557440', dw);
  { const g = X.createLinearGradient(0, 500 + rise, 0, 1000 + rise); g.addColorStop(0, land); g.addColorStop(1, landLo); X.fillStyle = g;
    X.beginPath(); X.moveTo(-1200, 2600); for (let x = -1200; x <= 3200; x += 20) X.lineTo(x, top(x)); X.lineTo(3200, 2600); X.fill();
    X.save(); X.globalAlpha = 0.6 * dw; X.strokeStyle = '#fff0cc'; X.lineWidth = 4; X.beginPath(); for (let x = -1200; x <= 3200; x += 20) x === -1200 ? X.moveTo(x, top(x)) : X.lineTo(x, top(x)); X.stroke(); X.restore(); }
  { X.save(); X.globalAlpha = 0.28; X.strokeStyle = mixC('#1a2020', '#3e5a30', dw); X.lineWidth = 6; X.lineCap = 'round';   // her arm along her side, the curve of the hip
    X.beginPath(); X.moveTo(1480, 700 + rise); X.quadraticCurveTo(1650, 660 + rise, 1860, 720 + rise); X.stroke(); X.restore(); }
  vlArm(t, rise, dw, o.curl || 0);                               // (c1_first, 27 Nov) her arm folded in front of her, the hand resting under her chin
  { X.save(); X.strokeStyle = mixC('#20282a', '#3e6030', dw); X.lineWidth = 5; X.lineCap = 'round';                                  // grass hair spreading left of the head
    for (let i = 0; i < 16; i++) { const sx = 300 + i * 7, sy = top(sx) + 8 + i * 3, len = 190 + 90 * rnd(i * 3), sw = Math.sin(tt * 1.3 + i * 0.7) * 16 + rip(sx - 200) * 1.5;
      X.beginPath(); X.moveTo(sx, sy); X.bezierCurveTo(sx - len * 0.4, sy - 30 + sw * 0.3, sx - len * 0.7, sy + 40 + sw, sx - len, sy + 70 + i * 6 + sw); X.stroke(); } X.restore(); }
  { X.strokeStyle = mixC('#2a3230', '#4e7036', dw); X.lineWidth = 3; X.beginPath();                                                        // grass along the crest
    for (let i = 0; i < 150; i++) { const x = -300 + i * 17 + 8 * rnd(i), y = top(x) + 4 + 10 * rnd(i * 3), sw = Math.sin(tt * 1.8 + x * 0.01) * 5 + rip(x); X.moveTo(x, y); X.lineTo(x + sw, y - 10 - 9 * rnd(i * 5) - rip(x) * 0.3); } X.stroke(); }
  if (gr > 0.6) for (const st of VL_STONES) { X.save(); X.translate(0, rise); vlStone(t, st, o); X.restore(); }
  if (o.gaia !== false) { const ga = o.gaia || {}; X.save(); X.globalAlpha = ga.a ?? 1;
    VL_STATE.gaia = GAIA_FACE(t, VL_FACE.x, VL_FACE.y + rise, VL_FACE.s, { kind: 'hill', dark: clamp(1 - dw * 1.3), eyes: ga.eyes || 'open', mouth: ga.mouth, look: ga.look, lean: ga.lean, talk: ga.talk, brow: ga.brow }); X.restore(); }
  // the near ground (the front of her, where the first flowers grow)
  const nr = rise * 0.85, near = x => VL_NEAR_Y(x) + nr; VL_STATE.nr = nr;
  X.fillStyle = mixC('#24282a', '#4e6a3a', dw); X.beginPath(); X.moveTo(-1200, 2600); for (let x = -1200; x <= 3200; x += 30) X.lineTo(x, near(x)); X.lineTo(3200, 2600); X.fill();
  grass(t, near(960) - 6, 220, mixC('#2a3030', '#3e5e2c', dw), 2, -600, 3100);
  if (sl > 0) {                                                  // the slice: the earth cut open under the near ground, down to Tartarus
    const g = X.createLinearGradient(0, 960, 0, 1560); g.addColorStop(0, '#6a4c34'); g.addColorStop(0.3, '#4c3a2c'); g.addColorStop(0.65, '#2c2420'); g.addColorStop(1, '#0e0c0c'); X.fillStyle = g;
    X.beginPath(); X.moveTo(-1200, 2600); for (let x = -1200; x <= 3200; x += 30) X.lineTo(x, near(x) + 26); X.lineTo(3200, 2600); X.fill();
    X.fillStyle = '#0e0c0c'; X.fillRect(-1200, 1560, 4400, 1100);
    for (let k = 0; k < 4; k++) { X.strokeStyle = `rgba(20,14,10,${0.35 + 0.1 * k})`; X.lineWidth = 4; X.beginPath(); for (let x = -1200; x <= 3200; x += 40) X.lineTo(x, 1040 + k * 110 + Math.sin(x * 0.006 + k * 1.7) * 18); X.stroke(); }   // strata
    X.strokeStyle = '#3a2a1e'; X.lineWidth = 3; X.lineCap = 'round';                                                                     // roots hanging from the turf
    for (let i = 0; i < 40; i++) { const x = -200 + i * 62 + 20 * rnd(i), y = near(x) + 26, l = 30 + 70 * rnd(i * 7), sw = Math.sin(tt * 0.8 + i) * 3; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + 10 + sw, y + l * 0.5, x - 6 + sw, y + l); X.stroke(); }
    for (let i = 0; i < 46; i++) { const x = -200 + rnd(i * 3.3) * 2400, y = 1010 + rnd(i * 5.1) * 480; if (Math.abs(x - VL_PIT.x) < VL_PIT.rx + 40 && Math.abs(y - VL_PIT.y) < VL_PIT.ry + 50) continue;   // buried stones
      ell(x, y, 12 + 22 * rnd(i), 8 + 12 * rnd(i * 2), rnd(i * 9)); X.fillStyle = mixC('#2a221e', '#6a5a4e', 1 - (y - 1000) / 600); X.fill(); }
  }
  if (pit > 0) {                                                 // Tartarus: a black pit far below, a crack runs down to it
    X.save(); X.strokeStyle = '#0a0808'; X.lineCap = 'round'; X.lineJoin = 'round'; X.lineWidth = 9;
    const cy0 = near(VL_PIT.x) + 10, cy1 = VL_PIT.y - VL_PIT.ry * pit; X.beginPath(); X.moveTo(VL_PIT.x - 4, cy0);
    for (let k = 1; k <= 10; k++) { const u = k / 10; X.lineTo(VL_PIT.x + (k % 2 ? 14 : -12) * (1 - u * 0.5), lerp(cy0, lerp(cy0, cy1, pit), u)); } X.stroke(); X.restore();
    if (sl > 0) {                                                // (c1_first, 27 Nov) a cavity seen in cross-section: jagged black chamber, a faint red glow at its bottom
      const cx = VL_PIT.x, cy = VL_PIT.y, glow = 0.75 + 0.25 * Math.sin(t * 2.1) * Math.sin(t * 0.7 + 1);
      X.save(); X.translate(cx, cy); X.scale(1.12, 1.18); X.translate(-cx, -cy); vlPitPath(pit); X.fillStyle = '#3a2c26'; X.fill(); X.restore();   // the rim of broken rock
      vlPitPath(pit); { const g = X.createLinearGradient(0, cy - VL_PIT.ry * 1.3, 0, cy + VL_PIT.ry * 1.5); g.addColorStop(0, '#020203'); g.addColorStop(0.55, '#07040a');
        g.addColorStop(0.85, `rgba(${Math.round(90 * glow)},14,10,1)`); g.addColorStop(1, `rgba(${Math.round(150 * glow)},28,14,1)`); X.fillStyle = g; X.fill(); }
      X.save(); vlPitPath(pit); X.clip();
      { const g = X.createRadialGradient(cx, cy + VL_PIT.ry * 1.5, 10, cx, cy + VL_PIT.ry * 1.5, VL_PIT.rx * 0.9); g.addColorStop(0, `rgba(200,50,20,${0.45 * glow * pit})`); g.addColorStop(1, 'rgba(200,50,20,0)'); X.fillStyle = g; X.fillRect(cx - 400, cy - 300, 800, 600); }
      X.strokeStyle = 'rgba(60,40,60,.5)'; X.lineWidth = 4;                                                                                   // darkness turning inside
      for (let k = 0; k < 5; k++) { const r = (k / 5 + tt * 0.12) % 1; X.beginPath(); X.ellipse(cx, cy, VL_PIT.rx * pit * (1 - r), VL_PIT.ry * pit * (1 - r), tt * 0.3 + k, 0, Math.PI * 1.4); X.globalAlpha = r; X.stroke(); }
      X.restore(); }
  }
  if (o.flowers) { const warm = o.warm || { x: -9999, a: 0 };
    VL_FLOWERS.forEach((f, i) => { const g = typeof o.flowers === 'function' ? o.flowers(i, f) : o.flowers, d = warm.x - f.x, near2 = Math.exp(-d * d / 60000);
      vlFlower(t, f, g, clamp(d / 500, -1, 1) * 0.42 * (0.4 + 0.6 * clamp(warm.a ?? 1)), near2 * (warm.a ?? 1)); }); }
  if (o.warm && (o.warm.a ?? 1) > 0) { const w = o.warm, a = w.a ?? 1; X.save(); X.globalCompositeOperation = 'lighter';               // Eros's warm light on the land
    const g = X.createRadialGradient(w.x, w.y, 10, w.x, w.y, w.r || 380); g.addColorStop(0, `rgba(120,80,20,${0.5 * a})`); g.addColorStop(1, 'rgba(120,80,20,0)'); X.fillStyle = g; circ(w.x, w.y, w.r || 380); X.fill(); X.restore(); }
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
  X.restore();
};

// ---------- Gaia's hills ----------
const RIDGE_ROW = { y: RIDGE, a: 30, f: 0.0026, ph: 0.4 }, GROUND_ROW = { y: GROUND, a: 14, f: 0.003, ph: 1.7 };
function hillY(r, x) { return r.y + Math.sin(x * r.f + r.ph) * r.a + Math.sin(x * r.f * 2.3 + r.ph) * r.a * 0.3; }   // the same line hills() draws
function gaiaMound(x) { const u = (x - GAIA_HILL.x) / 450; return Math.abs(u) >= 1 ? 0 : Math.pow(1 - u * u, 2); }   // 0..1 bell of Gaia's hill
function RIDGE_Y(x) { return Math.min(hillY(RIDGE_ROW, x), lerp(hillY(RIDGE_ROW, x), 548, gaiaMound(x))); }
function GROUND_Y(x) { return hillY(GROUND_ROW, x); }
function onRidge(fn) { layer(0.6, fn); }
const EARTH_SHAKE = { ridge: 0, ground: 0 };   // this frame's tremble (o.quake) of the ridge and the near ground: add it to the y of whoever stands there
// (c1_sky, 26 Nov) the land Gaia raised in c1_sky: four long hills behind her shoulders (layer 0.6, drawn behind the ridge) and
// the sea Pontus across the right side (layer 0.45). Shared by earth() (finished state, o.land) and c1_sky (which raises them).
const EARTH_LAND_HILLS = [{ x: -90, w: 300, h: 210, k: 0 }, { x: 180, w: 270, h: 280, k: 0 }, { x: 870, w: 260, h: 270, k: 1 }, { x: 1110, w: 300, h: 200, k: 1 }];
const EARTH_SEA = { x: 1240, hz: 628 };   // the sea's left shore (its front) and horizon, layer 0.45
// the hills' top line at layer-0.6 x; rise(k) 0..1 per side (k 0 left, 1 right), lift px added to every hill (a shrug)
function earthLandY(x, rise = () => 1, lift = 0) {
  let y = 900;
  for (const h of EARTH_LAND_HILLS) { const u = (x - h.x) / h.w; if (Math.abs(u) >= 1) continue; const r = rise(h.k); if (r <= 0) continue;
    y = Math.min(y, 770 - (h.h * r + lift) * Math.pow(Math.cos(u * Math.PI / 2), 2)); }
  return y;
}
// draw the hills (call inside layer 0.6): fill, outline, grass on the crests, trees once a hill is 0.6 risen
function earthLandHills(t, n, rise = () => 1, lift = 0) {
  const tt = twos(t);
  X.beginPath(); X.moveTo(-500, 900); for (let x = -500; x <= 1500; x += 8) X.lineTo(x, earthLandY(x, rise, lift)); X.lineTo(1500, 900); X.closePath();
  const g = X.createLinearGradient(0, 480, 0, 790); g.addColorStop(0, mixC('#5e8248', '#1c2c26', n)); g.addColorStop(1, mixC('#4e7038', '#142019', n)); X.fillStyle = g; X.fill();
  X.strokeStyle = mixC('#3e5a2a', '#0e1812', n); X.lineWidth = 4; X.stroke();
  X.strokeStyle = mixC('#4e6e34', '#16221e', n); X.lineWidth = 3; X.beginPath();
  for (let i = 0; i < 70; i++) { const x = -400 + i * 27, y = earthLandY(x, rise, lift); if (y > 760) continue; const sw = Math.sin(tt * 1.8 + i) * 4; X.moveTo(x, y + 4); X.lineTo(x + sw, y - 10); }
  X.stroke();
  for (const h of EARTH_LAND_HILLS) { if (rise(h.k) < 0.6) continue;
    for (let j = 0; j < 3; j++) { const x = h.x + (j - 1) * h.w * 0.42 + 10, y = earthLandY(x, rise, lift) + 6, s = 0.8 + 0.3 * rnd(j + h.x);
      line(x, y, x, y - 22 * s, 5, mixC('#4a3a26', '#1a1610', n)); circ(x + Math.sin(tt * 1.5 + j) * 1.5, y - 30 * s, 16 * s); X.fillStyle = mixC('#4e7234', '#14241a', n); X.fill(); } }
}
// draw the sea Pontus (call inside layer 0.45): fx = its front (left shore) x, rest = how restless (1 calm)
function earthSea(t, n, fx = EARTH_SEA.x, rest = 1) {
  const tt = twos(t), hz = EARTH_SEA.hz;
  const g = X.createLinearGradient(0, hz, 0, 860); g.addColorStop(0, mixC('#a8b0b6', '#2c3648', n)); g.addColorStop(1, mixC('#6e7a84', '#161e2c', n)); X.fillStyle = g;
  X.beginPath(); X.moveTo(fx + 40, hz); X.lineTo(3200, hz); X.lineTo(3200, 900); X.lineTo(fx - 30, 900);
  for (let y = 900; y >= hz; y -= 20) X.lineTo(fx + Math.sin(y * 0.05 + tt * 6) * 14 + (900 - y) * 0.06, y); X.closePath(); X.fill();
  X.strokeStyle = `rgba(240,244,248,${0.8 * (1 - 0.5 * n)})`; X.lineWidth = 3; X.lineCap = 'round';                // whitecaps
  for (let i = 0; i < 46; i++) { const y = hz + 8 + rnd(i * 2.3) * 150, x = fx + 40 + rnd(i * 4.1) * 1500 + Math.sin(tt * 1.3 + i) * 18 * rest, l = 14 + 22 * rnd(i) * (y - hz) / 150;
    if (Math.sin(tt * 3 * rest + i * 1.7) < -0.2) continue; X.beginPath(); X.moveTo(x - l, y); X.quadraticCurveTo(x, y - 6 * rest, x + l, y); X.stroke(); }
  X.lineWidth = 7; X.strokeStyle = `rgba(250,252,255,${0.9 * (1 - 0.5 * n)})`; X.beginPath();                     // the foam along its shore
  for (let y = hz; y <= 900; y += 12) X.lineTo(fx + Math.sin(y * 0.05 + tt * 6) * 14 + (900 - y) * 0.06 - 4, y); X.stroke();
}
// earthSkyFace: Ouranos's face for earth(); o.skyFace may set x, y, s (position/size) besides OURANOS_FACE's own options; world: true draws it at layer 1.
function earthSkyFace(t, o, sky) { const near = sky === 'near', f = o.skyFace || {};
  OURANOS_FACE(t, f.x ?? (near ? 960 : 1120), f.y ?? (near ? 120 : -40), f.s ?? (near ? 1.25 : 0.7), { far: near ? 0.35 : 1, ...f }); }
function earth(t, o) {
  const n = o.night ?? 0, sky = o.sky || 'near', tt = twos(t), q = o.quake || 0, life = !o.empty, land = o.land ?? 1;
  const qy = (k, seed) => q > 0 ? Math.sin(tt * 47 + seed) * q * k + Math.sin(tt * 31 + seed * 2) * q * k * 0.6 : 0;   // the tremble, on twos
  EARTH_SHAKE.ridge = qy(4, 3); EARTH_SHAKE.ground = qy(5, 4);
  skyGrad(mixC('#7a8ab8', '#070a1c', n), mixC('#e8b8a0', '#141a3a', n), mixC('#f6d8b0', '#232a4a', n));
  layer(0.1, () => { if (o.starTurn) { X.save(); X.translate(960, -900); X.rotate(o.starTurn); X.translate(-960, 900); }   // o.starTurn (radians, default off): the stars wheel round a pole above the sky
    starsField(t, 200, Math.max(0.15, n) * (o.stars ?? 1), 7); if (o.starTurn) X.restore();
    if (n > 0.5 && life) { const k = Math.floor(t / 7.3), d = t - k * 7.3; if (d < 0.7 && rnd(k * 3.1) > 0.35) {       // a shooting star now and then
      const sx = 200 + rnd(k * 5.7) * 1500, sy = -80 + rnd(k * 2.3) * 260, u = easeOut(d / 0.7), dx = 420 * u, dy = 150 * u;
      const g = X.createLinearGradient(sx + dx - 160, sy + dy - 57, sx + dx, sy + dy); g.addColorStop(0, 'rgba(255,250,230,0)'); g.addColorStop(1, `rgba(255,250,230,${0.9 * (1 - d / 0.7)})`);
      X.strokeStyle = g; X.lineWidth = 3; X.beginPath(); X.moveTo(sx + dx - 160, sy + dy - 57); X.lineTo(sx + dx, sy + dy); X.stroke(); } }
    if (sky !== 'none' && o.skyFace !== false && !(o.skyFace || {}).world) earthSkyFace(t, o, sky); });
  if (sky !== 'none' && o.skyFace && o.skyFace.world) layer(1, () => earthSkyFace(t, o, sky));      // skyFace.world: in the world plane, so close-ups can reach it
  if (life && n < 0.5) layer(0.2, () => { for (let i = 0; i < 4; i++) { const x = ((rnd(i * 4.1) * 2800 + t * (8 + 5 * rnd(i))) % 3000) - 500, y = 120 + rnd(i * 2.9) * 200;   // slow clouds by day
    X.fillStyle = `rgba(255,236,220,${0.5 * (1 - n * 2)})`; ell(x, y, 150, 26); X.fill(); ell(x + 60, y - 18, 80, 24); X.fill(); ell(x - 70, y - 8, 70, 18); X.fill(); } });
  if (life && n < 0.5) layer(0.25, () => birds(t, 5, 160, '#5a4a4a', 3));
  layer(0.35, () => { X.save(); X.translate(0, qy(2, 1)); hills([{ y: 640, a: 50, f: 0.002, ph: 2 }], t, [mixC('#8aa070', '#1a2638', n)]); X.restore(); });
  layer(0.45, () => { X.save(); X.translate(0, qy(3, 2)); hills([{ y: 700, a: 26, f: 0.0042, ph: 3.1 }], t, [mixC('#7a9662', '#1b2834', n)]);
    if (life) { X.save(); X.globalAlpha = n > 0.5 ? 0.3 : 0.4; const mcol = n > 0.5 ? '#8a9ac8' : '#fff2e0';                    // a slow band of mist in the valley
      for (let i = 0; i < 7; i++) { const x = ((i * 520 + t * 14) % 3640) - 800, y = 712 + Math.sin(i * 1.7) * 14; X.save(); X.translate(x, y); X.scale(1, 0.09);
        const g = X.createRadialGradient(0, 0, 0, 0, 0, 320); g.addColorStop(0, mcol); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; circ(0, 0, 320); X.fill(); X.restore(); } X.restore(); }
    if (land > 0) { X.save(); X.globalAlpha = land; earthSea(t, n); X.restore(); }                               // Pontus (c1_sky on)
    X.restore(); });
  layer(0.6, () => { X.save(); X.translate(0, qy(4, 3));
    if (land > 0) { X.save(); X.globalAlpha = land; earthLandHills(t, n); X.restore(); }                         // her shoulder hills (c1_sky on), behind the ridge
    const rc = mixC('#6a8a4a', '#1e2c30', n), mc = shade(mixHex('#6a8a4a', '#1a2a2a', n * 0.8), 1.05);   // her hill matches her face (GAIA_FACE's colour at this light)
    hills([RIDGE_ROW], t, [rc]);
    { const g = X.createLinearGradient(0, 548, 0, 800); g.addColorStop(0, mc); g.addColorStop(1, rc); X.fillStyle = g;               // Gaia's hill: a round mound in the ridge
      X.beginPath(); X.moveTo(GAIA_HILL.x - 460, 900); for (let x = GAIA_HILL.x - 460; x <= GAIA_HILL.x + 460; x += 12) X.lineTo(x, RIDGE_Y(x)); X.lineTo(GAIA_HILL.x + 460, 900); X.fill();
      X.strokeStyle = mixC('#4e6e34', '#16221e', n); X.lineWidth = 3; X.beginPath(); for (let i = 0; i < 22; i++) { const x = GAIA_HILL.x - 430 + i * 41; if (Math.abs(x - GAIA_HILL.x) < 210) continue;   // grass on her shoulders
        const y = RIDGE_Y(x) + 6, sw = Math.sin(tt * 1.8 + i) * 4; X.moveTo(x, y); X.lineTo(x + sw, y - 14); } X.stroke(); }
    for (let i = 0; i < 6; i++) { const x = 1000 + i * 190 + rnd(i * 3.3) * 80, y = RIDGE_Y(x) + 8;                            // boulders on the ridge
      X.fillStyle = mixC('#7a7a66', '#232a30', n); ell(x, y, 20 + 12 * rnd(i), 11 + 6 * rnd(i * 2)); X.fill(); }
    if (q > 0) for (let i = 0; i < 9; i++) { const ph = (t * (0.9 + rnd(i) * 0.6) + rnd(i * 7)) % 1, x = 100 + rnd(i * 5.3) * 1700 + ph * 60, y = RIDGE_Y(x) + ph * 80 - Math.abs(Math.sin(ph * 9)) * 18 * q;   // pebbles bounce down
      X.fillStyle = mixC('#8a8270', '#3a3c3e', n * 0.8); circ(x, y, 4 + 3 * rnd(i * 2)); X.fill(); }
    X.restore(); });
  if (o.gaia) layer(0.6, () => { X.save(); X.translate(0, qy(4, 3)); GAIA_FACE(t, GAIA_HILL.x, GAIA_HILL.y, GAIA_HILL.s, { kind: 'hill', dark: n * 0.8, ...o.gaia }); X.restore(); });
  X.save(); X.translate(0, qy(5, 4));
  hills([GROUND_ROW], t, [mixC('#5a7a3a', '#162420', n)]);
  grass(t + (q > 0 ? Math.sin(tt * 40) * q * 0.3 : 0), GROUND - 10, 260, mixC('#3e5a26', '#0e1a16', n), 4);
  X.restore();
  if (q > 0) for (let i = 0; i < 8; i++) { const ph = (t * 0.8 + rnd(i * 3)) % 1, x = rnd(i * 9.1) * 2000 - 40, y = GROUND + 10 + rnd(i * 4) * 60;  // dust puffs along the ground
    X.fillStyle = `rgba(${n > 0.5 ? '120,120,130' : '190,170,140'},${0.35 * q * (1 - ph)})`; ell(x, y - ph * 30, 30 + ph * 50, 10 + ph * 14); X.fill(); }
  if ((o.hollow || 0) > 0) { X.save(); X.globalAlpha = o.hollow; X.fillStyle = mixC('#2a2a1a', '#06080a', n); ell(HOLLOW.x, HOLLOW.y + 20, 190, 70); X.fill(); X.fillStyle = mixC('#4a5a2a', '#101a14', n); ell(HOLLOW.x, HOLLOW.y - 40, 230, 30); X.fill(); X.restore(); }
  const rifts = (o.rifts || []).filter(r => (r.open || 0) > 0);
  for (const r of rifts) { const ry = r.y ?? GROUND + 40, w = (r.w ?? 150) * Math.min(1, r.open * 1.6), h = 34 * r.open + 6;     // the hole, behind whoever climbs out
    X.fillStyle = mixC('#2a1e14', '#07080a', n); ell(r.x, ry, w, h); X.fill(); X.strokeStyle = mixC('#1a120c', '#030304', n); X.lineWidth = 4; X.stroke(); }
  if (n > 0.5 && life) for (let i = 0; i < 10; i++) { const x = (rnd(i * 9) * 2400 + Math.sin(tt * 0.7 + i) * 60) - 200, y = GROUND - 30 - rnd(i * 4) * 120 + Math.sin(tt * 1.3 + i * 2) * 20; circ(x, y, 3); X.fillStyle = `rgba(220,255,150,${0.3 + 0.6 * Math.abs(Math.sin(tt * 2 + i))})`; X.fill(); }
  if (o.back) o.back(t); if (o.cast) o.cast(t);
  for (const r of rifts) { const ry = r.y ?? GROUND + 40, w = (r.w ?? 150) * Math.min(1, r.open * 1.6), h = 34 * r.open + 6, tc = mixC('#4a6a2a', '#15221c', n), dc = mixC('#5a4028', '#1c1a18', n);
    X.fillStyle = dc; X.beginPath(); for (let k = 0; k <= 12; k++) { const a = Math.PI * k / 12; X.lineTo(r.x - Math.cos(a) * w * 1.04, ry + Math.sin(a) * h * 0.6 - 2 + (k % 2) * 5); }   // torn earth: a crescent of soil, the front lip
    for (let k = 12; k >= 0; k--) { const a = Math.PI * k / 12; X.lineTo(r.x - Math.cos(a) * w * 1.16, ry + Math.sin(a) * (h + 14)); } X.fill();
    X.fillStyle = tc; for (let k = 0; k < 5; k++) { const a = Math.PI * (k + 0.5) / 5, cx = r.x - Math.cos(a) * w * 1.02, cy = ry + Math.sin(a) * h * 0.7 + 4; P([[cx - 24, cy], [cx - 8, cy - 12 - 5 * rnd(k)], [cx + 20, cy - 6], [cx + 24, cy + 6], [cx - 20, cy + 8]]); X.fill(); }
    if (r.open > 0.05 && r.open < 0.6) { const u = (r.open - 0.05) / 0.55; for (let k = 0; k < 9; k++) { const a = -Math.PI * (0.15 + 0.7 * rnd(k + r.x)), sp = 160 + 180 * rnd(k * 3 + r.x);   // clods fly
      X.fillStyle = dc; circ(r.x + Math.cos(a) * sp * u, ry + Math.sin(a) * sp * u * 1.3 + 260 * u * u, 7 + 5 * rnd(k)); X.fill(); } } }
  if (o.front) o.front(t);
}
PLACES.earth_dawn = (t, o = {}) => earth(t, { night: 0, ...o });
PLACES.earth_night = (t, o = {}) => earth(t, { night: 1, ...o });

// ---------- inside the earth ----------
function rockHall(t, col, dark) {
  X.fillStyle = col; X.fillRect(-2000, -1200, 6000, 3400);
  layer(0.4, () => { X.fillStyle = shade(col, 1.25); for (let i = 0; i < 9; i++) { const x = -300 + i * 330 + rnd(i) * 80; P([[x - 160, 1400], [x - 60, 200 + rnd(i * 3) * 200], [x + 60, 220 + rnd(i * 5) * 160], [x + 170, 1400]]); X.fill(); } });
  X.fillStyle = shade(col, 0.7); P([[-2000, -1200], [4000, -1200], [4000, -60], [2400, 30], [1700, -40], [1100, 40], [500, -30], [-200, 50], [-2000, -20]]); X.fill();         // the ceiling
  X.strokeStyle = '#3a2a1a'; X.lineWidth = 6; for (let i = 0; i < 12; i++) { const x = -200 + i * 220, L = 60 + 120 * rnd(i * 2), sw = Math.sin(twos(t) * 0.8 + i) * 6; X.beginPath(); X.moveTo(x, 0); X.quadraticCurveTo(x + sw, L * 0.5, x + sw * 2, L); X.stroke(); }   // roots
  X.fillStyle = shade(col, 0.8); X.fillRect(-2000, GROUND, 6000, 2000);
  const g = X.createRadialGradient(960, 540, 200, 960, 540, 1300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${dark})`); X.fillStyle = g; X.fillRect(-2000, -1200, 6000, 3400);
}
function veins(t, a) { const tt = twos(t); X.lineWidth = 5; for (let i = 0; i < 7; i++) { const x = rnd(i * 3) * 2200 - 140, y = 150 + rnd(i * 7) * 600, p = 0.4 + 0.6 * Math.abs(Math.sin(tt * 0.9 + i)); X.strokeStyle = `rgba(255,160,70,${a * p})`;
  X.beginPath(); X.moveTo(x, y); for (let k = 1; k < 5; k++) X.lineTo(x + k * 40, y + Math.sin(i + k * 2) * 30); X.stroke(); } }
const DEEP_SHAKE = { x: 0, y: 0 };   // this frame's tremble of the deep (o.quake): add it to people sitting on its floor
const DEEP_POUR = [250, 640, 1180, 1560, 1840];   // the ceiling cracks dust pours from when the earth trembles
PLACES.deep = function (t, o = {}) {
  const q = clamp(o.quake || 0), tt = twos(t), ga = o.gaiaA ?? 1;
  const qy = (k, seed) => q > 0 ? Math.sin(tt * 47 + seed) * q * k + Math.sin(tt * 31 + seed * 2) * q * k * 0.6 : 0;   // the tremble, on twos
  DEEP_SHAKE.x = qy(3, 1); DEEP_SHAKE.y = qy(4, 2);
  X.save(); X.translate(qy(3, 5), qy(4, 6));
  rockHall(t, '#4a3a2e', 0.75 - 0.3 * (o.light || 0));
  veins(t, 0.5 + 0.5 * (o.glowSeam || 0));
  if (q > 0.15) { X.save(); X.globalAlpha = clamp((q - 0.15) * 2); X.strokeStyle = '#140c06'; X.lineWidth = 6;                  // the walls creak: cracks flicker open
    for (let i = 0; i < 6; i++) { const x = 120 + i * 340 + rnd(i * 4.4) * 60, y = 120 + rnd(i * 2.2) * 420, k = Math.floor(tt * 6 + i) % 2;
      X.beginPath(); X.moveTo(x, y); X.lineTo(x + 24 + k * 6, y + 50); X.lineTo(x + 8, y + 96 + k * 10); X.lineTo(x + 30, y + 150); X.stroke(); } X.restore(); }
  if (o.sides) deepSides(t);
  const push = clamp(o.gaiaPush || 0), gs = DEEP_FACE.s * (1 + 0.07 * push);
  if (push > 0) deepRim(t, push, gs);
  if (o.gaia && ga > 0) { X.save(); X.globalAlpha = ga; X.translate(qy(2, 7), qy(2, 8)); GAIA_FACE(t, DEEP_FACE.x, DEEP_FACE.y, gs, { kind: 'rock', dark: 0.25, ...o.gaia }); X.restore(); }
  Object.assign(DEEP_GAIA, { x: DEEP_FACE.x + qy(3, 5) + qy(2, 7), y: DEEP_FACE.y + qy(4, 6) + qy(2, 8) + ((o.gaia && o.gaia.lean) || 0) * 30 * gs, s: gs });
  X.restore();
  if (o.pool) deepPool(t, o.pool);
  dust(t, 50, 'rgba(200,180,150,.45)', -300, -100, 2500, 1100, 22, 9);
  for (let i = 0; i < 6; i++) { const ph = ((t + rnd(i * 3.3) * 4) % 4) / 4, x = -40 + i * 410 + rnd(i * 1.7) * 120, y0 = 60 + 80 * rnd(i * 2);   // slow drips from the roots
    if (ph < 0.25) { ell(x, y0 + 4, 4, 4 + 10 * ph); X.fillStyle = 'rgba(170,190,200,.6)'; X.fill(); }
    else if (ph < 0.6) { const u = (ph - 0.25) / 0.35, y = y0 + 900 * u * u; ell(x, y, 3.5, 7); X.fillStyle = 'rgba(170,190,200,.55)'; X.fill(); } }
  for (let k = 0; k < DEEP_POUR.length; k++) {                                                                // grit and dust pour from the ceiling
    const x = DEEP_POUR[k], a = 0.12 + 0.75 * q, n = 6 + Math.round(26 * q);
    for (let i = 0; i < n; i++) { const ph = ((t * (0.55 + 0.25 * rnd(i + k)) + rnd(i * 7.1 + k * 3)) % 1), y = 10 + ph * ph * 1000, sp = 4 + ph * 40;
      circ(x + (rnd(i * 5.3 + k) - 0.5) * sp + Math.sin(tt * 3 + i) * 3, y, 1.6 + 2.4 * rnd(i * 2 + k)); X.fillStyle = `rgba(190,165,130,${a * (1 - ph * 0.6)})`; X.fill(); }
    if (q > 0.2) { const g = X.createLinearGradient(x, 0, x, 700); g.addColorStop(0, `rgba(170,145,110,${0.35 * q})`); g.addColorStop(1, 'rgba(170,145,110,0)'); X.fillStyle = g; P([[x - 10, 0], [x + 10, 0], [x + 50, 700], [x - 50, 700]]); X.fill(); } }
  if (q > 0.3) for (let i = 0; i < 8; i++) { const ph = (t * 1.3 + rnd(i * 9.7)) % 1, x = 80 + rnd(i * 6.1) * 1760, y = 20 + ph * ph * 900;        // pebbles drop
    X.fillStyle = `rgba(90,72,56,${clamp((q - 0.3) * 2)})`; ell(x, y, 6 + 4 * rnd(i), 5 + 3 * rnd(i * 2), ph * 6); X.fill(); }
  if (o.back) o.back(t); if (o.cast) o.cast(t);
  if ((o.skitter || 0) > 0) deepSkitter(t, clamp(o.skitter));
  if (o.front) o.front(t);
};
const DEEP_GAIA = { x: 960, y: 360, s: 1 };   // where PLACES.deep drew her face this frame
// rock buttresses at both sides and stalactites along the ceiling (o.sides), drawn inside the hall's tremble
function deepSides(t) {
  const tt = twos(t);
  for (const k of [1, -1]) { const x0 = k > 0 ? 0 : 1920;                                     // a dark buttress of rock at each side (k = inward)
    X.fillStyle = '#2e241c'; P([[x0 - k * 400, -200], [x0 + k * 190, -200], [x0 + k * 150, 140], [x0 + k * 215, 330], [x0 + k * 160, 560], [x0 + k * 235, 760], [x0 + k * 200, GROUND + 30], [x0 + k * 260, 1300], [x0 - k * 400, 1300]]); X.fill();
    X.fillStyle = '#3a2e24'; P([[x0 + k * 150, 140], [x0 + k * 215, 330], [x0 + k * 160, 560], [x0 + k * 120, 540], [x0 + k * 165, 340], [x0 + k * 112, 160]]); X.fill();   // a lit edge
    X.strokeStyle = '#1a120c'; X.lineWidth = 5; X.beginPath(); X.moveTo(x0 + k * 60, 220); X.lineTo(x0 + k * 110, 300); X.lineTo(x0 + k * 80, 420); X.moveTo(x0 + k * 90, 640); X.lineTo(x0 + k * 140, 720); X.stroke();
    X.strokeStyle = '#3a2a1a'; X.lineWidth = 5; for (let i = 0; i < 3; i++) { const rx = x0 + k * (120 + i * 30), L = 120 + 60 * rnd(i * 7 + k), sw = Math.sin(tt * 0.9 + i * 2 + k) * 7;   // roots over its lip
      X.beginPath(); X.moveTo(rx, 120 + i * 40); X.quadraticCurveTo(rx + sw, 120 + i * 40 + L * 0.5, rx + sw * 2, 120 + i * 40 + L); X.stroke(); } }
  X.fillStyle = '#33281f';                                                                                   // stalactites hanging from the ceiling
  for (let i = 0; i < 9; i++) { const x = 230 + i * 190 + rnd(i * 2.3) * 60, L = 50 + 70 * rnd(i * 4.1), w = 18 + 12 * rnd(i * 5.7), y0 = 10 + 26 * rnd(i * 1.9);
    P([[x - w, y0 - 30], [x + w, y0 - 30], [x + w * 0.3, y0 + L * 0.7], [x, y0 + L], [x - w * 0.35, y0 + L * 0.6]]); X.fill(); }
}
// broken rock round her face as it pushes out of the wall (o.gaiaPush)
function deepRim(t, push, gs) {
  const fx = DEEP_FACE.x, fy = DEEP_FACE.y, rx = 290 * gs, ry = 196 * gs;
  const g = X.createRadialGradient(fx, fy + 30, 120, fx, fy + 30, 380 * gs); g.addColorStop(0, `rgba(10,6,4,${0.55 * push})`); g.addColorStop(1, 'rgba(10,6,4,0)'); X.fillStyle = g; X.fillRect(fx - 420, fy - 400, 840, 840);   // the hollow the face leaves in the wall
  X.strokeStyle = `rgba(20,12,8,${0.9 * push})`; X.lineWidth = 6;
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2 + 0.2 * rnd(i), L = (40 + 90 * rnd(i * 3)) * push, x1 = fx + Math.cos(a) * rx, y1 = fy + Math.sin(a) * ry;   // cracks running out from her rim
    X.beginPath(); X.moveTo(x1, y1); X.lineTo(x1 + Math.cos(a + 0.3) * L * 0.5, y1 + Math.sin(a + 0.3) * L * 0.5); X.lineTo(x1 + Math.cos(a - 0.15) * L, y1 + Math.sin(a - 0.15) * L); X.stroke(); }
  for (let i = 0; i < 10; i++) { const ph = (t * 0.9 + rnd(i * 5.1)) % 1, x = fx - 220 * gs + rnd(i * 3.3) * 440 * gs, y = fy + ry * 0.8 + ph * ph * 420;   // grit spilling from under her jaw
    X.fillStyle = `rgba(150,124,96,${0.7 * push * (1 - ph)})`; circ(x, y, 2.5 + 2.5 * rnd(i)); X.fill(); }
}
// a black pool on the floor; a root above drips into it and rings spread (o.pool = {x, y, rx})
function deepPool(t, p) {
  const { x, y } = p, rx = p.rx || 110, ry = rx * 0.2, per = 2.3, ph = (t % per) / per, y0 = 40;
  ell(x, y, rx, ry); X.fillStyle = '#0c0807'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#3a2c20'; X.stroke();
  ell(x - rx * 0.25, y - ry * 0.3, rx * 0.4, ry * 0.25); X.fillStyle = 'rgba(150,130,110,.18)'; X.fill();      // a dull sheen
  X.strokeStyle = '#3a2a1a'; X.lineWidth = 5; X.beginPath(); X.moveTo(x + 6, 0); X.quadraticCurveTo(x + 10 + Math.sin(twos(t) * 0.8) * 4, y0 * 0.5, x, y0); X.stroke();   // the root it drips from
  if (ph < 0.3) { ell(x, y0 + 4, 4, 4 + 10 * ph / 0.3); X.fillStyle = 'rgba(170,190,200,.65)'; X.fill(); }
  else if (ph < 0.55) { const u = (ph - 0.3) / 0.25; ell(x, y0 + (y - y0) * u * u, 3.5, 8); X.fillStyle = 'rgba(170,190,200,.6)'; X.fill(); }
  else { const u = (ph - 0.55) / 0.45; for (const k of [0, 0.3]) { const v = clamp(u - k); if (v <= 0) continue;   // rings on the black water
    X.strokeStyle = `rgba(190,200,210,${0.5 * (1 - v)})`; X.lineWidth = 2.5; ell(x, y, 10 + rx * 0.8 * v, 3 + ry * 0.8 * v); X.stroke(); } }
}
// pebbles hopping and skittering across the near floor when the earth shakes (o.skitter)
function deepSkitter(t, a) {
  for (let i = 0; i < 12; i++) { const sp = 0.7 + 0.6 * rnd(i * 3), ph = (t * sp + rnd(i * 7.7)) % 1, dir = rnd(i * 2.2) > 0.5 ? 1 : -1;
    const x = 140 + rnd(i * 5.9) * 1640 + dir * ph * 160, y = 1036 + rnd(i * 1.3) * 36 - Math.abs(Math.sin(ph * Math.PI * 3)) * 16 * (1 - ph);
    X.fillStyle = `rgba(110,90,70,${a * (1 - 0.6 * ph)})`; ell(x, y, 5 + 4 * rnd(i), 4 + 2 * rnd(i * 2), ph * 8 * dir); X.fill(); }
}
const CELL_DOOR = { x: 1640, y: 880 }, CELL_FIRE = { x: 1340, y: 945 };
PLACES.deep_cells = function (t, o = {}) {
  const tt = twos(t), warm = o.warm || 0;
  rockHall(t, warm ? '#4a3a2e' : '#3a3038', 0.8 - 0.35 * (o.light || 0));
  if (o.veinHide) { const [x0, y0, x1, y1] = o.veinHide; X.save(); X.beginPath(); X.rect(-400, -400, 2800, 2000); X.rect(x0, y0, x1 - x0, y1 - y0); X.clip('evenodd'); }   // o.veinHide: no vein inside this box
  veins(t, warm ? 0.5 + 0.5 * (o.veinA || 0) : 0.35);
  if (o.veinHide) X.restore();
  if (o.sides) deepSides(t);                                                                                                                  // c2_deep's buttresses and stalactites (replace the pillars)
  else { X.fillStyle = '#2a2228'; for (const x of [140, 1780]) { rr(x - 70, -200, 140, 1300, 20); X.fill(); } }                              // stone pillars of the cells
  if ((o.bars ?? 1) > 0) for (let i = 0; i < 6; i++) { const x = 240 + i * 290; X.strokeStyle = '#1e1a20'; X.lineWidth = 14; X.beginPath(); X.moveTo(x, 60); X.lineTo(x, 420); X.stroke(); }    // bars high on the wall
  if (o.door) { const d = o.doorAt || CELL_DOOR, g = X.createRadialGradient(d.x, d.y - 120, 10, d.x, d.y - 120, 190);                       // the tunnel mouth (right wall, or o.doorAt)
    X.fillStyle = warm ? '#2c2118' : '#241c22'; P([[d.x - 120, d.y + 6], [d.x - 112, d.y - 190], [d.x - 70, d.y - 262], [d.x, d.y - 284], [d.x + 70, d.y - 262], [d.x + 112, d.y - 190], [d.x + 120, d.y + 6]]); X.fill();
    X.fillStyle = warm ? '#0c0806' : '#0c090c'; P([[d.x - 92, d.y + 4], [d.x - 86, d.y - 176], [d.x - 52, d.y - 238], [d.x, d.y - 256], [d.x + 52, d.y - 238], [d.x + 86, d.y - 176], [d.x + 92, d.y + 4]]); X.fill();
    if (warm) { X.strokeStyle = '#1a120c'; X.lineWidth = 5; for (const k of [-1, 1]) { X.beginPath(); X.moveTo(d.x + k * 112, d.y - 190); X.lineTo(d.x + k * 132, d.y - 120); X.lineTo(d.x + k * 118, d.y - 40); X.stroke(); } }   // cracked jambs
    g.addColorStop(0, `rgba(150,120,90,${0.22 + 0.04 * Math.sin(tt * 2)})`); g.addColorStop(1, 'rgba(150,120,90,0)'); X.fillStyle = g; X.fillRect(d.x - 200, d.y - 320, 400, 330);
    if ((o.doorLight || 0) > 0) { const g2 = X.createRadialGradient(d.x, d.y - 110, 6, d.x, d.y - 110, 150); g2.addColorStop(0, `rgba(255,236,190,${0.75 * o.doorLight})`); g2.addColorStop(1, 'rgba(255,236,190,0)');   // a light coming up the tunnel
      X.save(); P([[d.x - 92, d.y + 4], [d.x - 86, d.y - 176], [d.x - 52, d.y - 238], [d.x, d.y - 256], [d.x + 52, d.y - 238], [d.x + 86, d.y - 176], [d.x + 92, d.y + 4]]); X.clip(); X.fillStyle = g2; X.fillRect(d.x - 160, d.y - 280, 320, 300); X.restore(); } }
  for (const [rx, ry] of o.rings || []) { X.fillStyle = '#4a4650'; rr(rx - 16, ry - 10, 32, 20, 5); X.fill(); X.lineWidth = 7; X.strokeStyle = '#7a7680'; X.beginPath(); X.arc(rx, ry + 16, 15, 0, Math.PI * 2); X.stroke(); }
  if ((o.chains ?? 1) > 0) { X.save(); X.globalAlpha = o.chains ?? 1; for (const x of [420, 960, 1500]) CHAIN(x, 120, x + Math.sin(twos(t) * 0.7 + x) * 10, 520, 1); X.restore(); }
  if (o.gaia && (o.gaiaA ?? 1) > 0) { const at = o.gaiaAt || { x: DEEP_FACE.x, y: DEEP_FACE.y - 40, s: 0.8 }; X.save(); X.globalAlpha = o.gaiaA ?? 1; GAIA_FACE(t, at.x, at.y, at.s, { kind: 'rock', ...o.gaia }); X.restore(); }
  if ((o.fissure || 0) > 0) { const f = o.fireAt || CELL_FIRE, a = o.fissure, fl = clamp(0.55 + 0.15 * Math.sin(tt * 3.1) + 0.1 * Math.sin(tt * 7.3) + 0.6 * (o.flare || 0), 0, 1.4);   // Earth's hidden fire
    const g = X.createRadialGradient(f.x, f.y, 6, f.x, f.y, 230); g.addColorStop(0, `rgba(255,170,70,${0.55 * a * fl})`); g.addColorStop(1, 'rgba(255,120,40,0)'); X.fillStyle = g; X.fillRect(f.x - 240, f.y - 240, 480, 330);
    const crack = [[-110, 4], [-70, -6], [-40, 2], [-6, -8], [26, 2], [62, -6], [104, 3]];
    X.fillStyle = '#140a08'; P([...crack.map(([x, y]) => [f.x + x, f.y + y - 9]), ...crack.slice().reverse().map(([x, y]) => [f.x + x, f.y + y + 9])]); X.fill();
    X.fillStyle = `rgba(255,${Math.round(150 + 60 * fl)},80,${a})`; P([...crack.map(([x, y]) => [f.x + x * 0.94, f.y + y - 4]), ...crack.slice().reverse().map(([x, y]) => [f.x + x * 0.94, f.y + y + 4])]); X.fill();
    for (let k = 0; k < 7; k++) { const ph = (tt * (0.5 + rnd(k) * 0.4) + rnd(k * 5)) % 1; circ(f.x + (rnd(k * 3) - 0.5) * 180 + Math.sin(ph * 5 + k) * 12, f.y - ph * 220, 3.4 * (1 - ph) + 0.6); X.fillStyle = `rgba(255,190,90,${a * (1 - ph)})`; X.fill(); } }
  for (let i = 0; i < 5; i++) { const ph = ((t + rnd(i * 4.1) * 5) % 5) / 5, x = 330 + i * 330 + rnd(i * 2.7) * 90, y0 = 80 + 60 * rnd(i * 3);   // slow drips from the roots, a glint where they land
    if (ph < 0.22) { ell(x, y0 + 4, 4, 4 + 10 * ph); X.fillStyle = 'rgba(170,180,200,.55)'; X.fill(); }
    else if (ph < 0.5) { const u = (ph - 0.22) / 0.28, y = y0 + (GROUND + 70 - y0) * u * u; ell(x, y, 3.5, 7); X.fillStyle = 'rgba(170,180,200,.5)'; X.fill(); }
    else if (ph < 0.62) { const u = (ph - 0.5) / 0.12; X.strokeStyle = `rgba(170,180,200,${0.5 * (1 - u)})`; X.lineWidth = 2; X.beginPath(); X.ellipse(x, GROUND + 70, 8 + 30 * u, 3 + 8 * u, 0, 0, Math.PI * 2); X.stroke(); } }
  if (o.pool) deepPool(t, o.pool);                                                                                                            // c2_deep's black pool, a root dripping into it
  if ((o.grit || 0) > 0) for (let k = 0; k < DEEP_POUR.length; k++) { const x = DEEP_POUR[k], a = 0.12 + 0.6 * clamp(o.grit), n = 6 + Math.round(18 * clamp(o.grit));   // dust sifting from the roof in threads
    for (let i = 0; i < n; i++) { const ph = ((t * (0.55 + 0.25 * rnd(i + k)) + rnd(i * 7.1 + k * 3)) % 1), y = 10 + ph * ph * 1000;
      circ(x + (rnd(i * 5.3 + k) - 0.5) * (4 + ph * 40) + Math.sin(tt * 3 + i) * 3, y, 1.6 + 2.4 * rnd(i * 2 + k)); X.fillStyle = `rgba(190,165,130,${a * (1 - ph * 0.6)})`; X.fill(); } }
  dust(t, 40, warm ? 'rgba(200,180,150,.45)' : 'rgba(190,170,170,.4)', -300, -100, 2500, 1100, 16, 12);
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
};

// ---------- the sea ----------
// (c3_foam, 26 Nov) The horizon is at y 600. A low sun (o.sun) with its glitter path, slow clouds, gulls, rolling wave lines and
// whitecaps that wink on twos. Cythera is a small rocky island far out (o.island = how visible, o.islandX = where; slide it left to
// show travel). Cyprus's beach comes in from the right with o.shore (0 = off to the right, 1 = the sand meets the sea at x 1250):
// wet sand, a surf line that runs up and back, dry sand, then a grassy rise with a myrtle tree at SEA_TREE and two rocks.
// SEA_SHORE_Y(x, shore) = the sand's surface at world x (stand people there; below x = edge it is under water).
// (c3_foam round 2, 27 Nov; every new option off = the old picture, except Cyprus, which now always looks like a big island) Cyprus:
// behind its beach the coast curves away to the horizon and green hills rise on the right (they slide in with the shore); shells,
// pebbles and a line of sea-wrack lie on the sand; the myrtle is in pink-white blossom. New options: sunX (the sun's x, default 1380),
// warm 0..1 (a clear golden morning), night 0..1 (deep blue night with stars and a dark sea, for time-lapses), headland 0..1 (a dark
// rocky headland in the left foreground: SEA_HEAD_Y(x) = its top, where a person stands, for x -300..430; tufts of grass sway on
// top and waves burst white against its foot every few seconds).
const FOAM = { x: 820, y: 700 }, SEA_TREE = { x: 1830, y: 846 };
const SEA_HEAD_TOP = [[-300, 692], [-170, 686], [-50, 681], [80, 677], [200, 680], [300, 689], [372, 702], [430, 726]];
function SEA_HEAD_Y(x) { const Q = SEA_HEAD_TOP; if (x <= Q[0][0]) return Q[0][1];
  for (let i = 1; i < Q.length; i++) if (x <= Q[i][0]) return lerp(Q[i - 1][1], Q[i][1], (x - Q[i - 1][0]) / (Q[i][0] - Q[i - 1][0])); return Q[Q.length - 1][1]; }
function seaHex(a, b, u) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((x, i) => Math.round(lerp(x, B[i], clamp(u))).toString(16).padStart(2, '0')).join(''); }
function seaShoreEdge(shore = 1) { return lerp(2400, 1250, shore); }
function SEA_SHORE_Y(x, shore = 1) { const dx = x - seaShoreEdge(shore); return 930 - 52 * ease((dx + 110) / 560); }   // the line people walk on: ankle-deep surf at x < edge - 110, up the sand to the grass
// a colour through the day: base by sun, then dusk, warm morning, night (every weight 0 = the old colour)
function seaCol(a, b, sun, dusk, dk, warm, wm, night, nt) { return seaHex(seaHex(seaHex(seaHex(a, b, sun), dusk, dk), warm, wm), night, nt); }
// the headland (world layer, foreground left): rock in dark strata, a lit rim, grass on top, white bursts at its foot
function seaHeadland(t, a, nt) {
  const tt = twos(t), rock = seaHex('#4a4248', '#121424', nt), band = seaHex('#3a3238', '#0c0e1a', nt), lit = seaHex('#a88684', '#2a3052', nt);
  const face = [[468, 782], [502, 852], [528, 930], [572, 1010], [606, 1092], [646, 1240]];
  X.save(); X.globalAlpha = a; X.lineJoin = 'round';
  P([...SEA_HEAD_TOP, ...face, [-320, 1240]]); X.fillStyle = rock; X.fill(); X.lineWidth = 5; X.strokeStyle = seaHex('#221c22', '#06070e', nt); X.stroke();
  X.save(); P([...SEA_HEAD_TOP, ...face, [-320, 1240]]); X.clip();
  for (let k = 1; k <= 6; k++) { X.beginPath(); for (let x = -320; x <= 660; x += 30) { const y = SEA_HEAD_Y(Math.min(x, 430)) + k * 64 + Math.sin(x * 0.018 + k * 1.7) * 9 + Math.max(0, x - 430) * 1.2; x === -320 ? X.moveTo(x, y) : X.lineTo(x, y); }
    X.lineWidth = 5; X.strokeStyle = band; X.stroke(); }
  for (let i = 0; i < 9; i++) { const x = -250 + rnd(i * 5.3) * 640, y = SEA_HEAD_Y(Math.min(x, 430)) + 60 + rnd(i * 2.9) * 360; ell(x, y, 26 + 20 * rnd(i), 9 + 5 * rnd(i * 3), 0.1); X.fillStyle = band; X.fill(); }   // cracks and ledges
  X.restore();
  X.beginPath(); SEA_HEAD_TOP.forEach(([x, y], i) => i ? X.lineTo(x, y + 3) : X.moveTo(x, y + 3)); face.slice(0, 3).forEach(([x, y]) => X.lineTo(x - 5, y)); X.lineWidth = 6; X.strokeStyle = lit; X.stroke();   // lit rim (low sun, right)
  for (let i = 0; i < 17; i++) { const x = -270 + i * 41 + rnd(i * 3.1) * 18; if (x > 410) continue; const y = SEA_HEAD_Y(x) + 3, sw = Math.sin(tt * 2.1 + i * 0.8) * 5;   // grass tufts in the wind
    for (let b = -1; b <= 1; b++) line(x + b * 5, y, x + b * 7 + sw, y - 13 - 9 * rnd(i * 2 + b), 3, seaHex('#5a7a46', '#16242a', nt)); }
  for (let k = 0; k < 3; k++) { const [bx, by] = [[494, 826], [542, 958], [592, 1060]][k], per = 2.3 + k * 0.55, ph = ((t + k * 0.85) % per) / per;   // waves bursting on its foot
    ell(bx + 8, by + 12, 52, 12, 1.0); X.fillStyle = `rgba(255,255,255,${(0.5 + 0.25 * Math.sin(tt * 3 + k)) * (1 - 0.5 * nt)})`; X.fill();
    if (ph < 0.5) { const u = ph / 0.5; for (let j = 0; j < 11; j++) { const an = -0.25 - j * 0.14, v = 70 + 70 * rnd(j + k * 13), px = bx + 10 + Math.cos(an) * v * u * 0.9, py = by - Math.sin(-an) * v * u * 1.4 + 160 * u * u;
      circ(px, py, (4 + 3 * rnd(j * 7 + k)) * (1 - u * 0.6)); X.fillStyle = `rgba(255,255,255,${0.9 * (1 - u)})`; X.fill(); } } }
  X.restore();
}
PLACES.sea = function (t, o = {}) {
  const dk = o.dusk || 0, tt = twos(t), sun = o.sun ?? 0.6, nt = o.night || 0, wm = o.warm || 0, sunX = o.sunX ?? 1380, day = 1 - nt;
  const sc = (a, b, d, w, n) => seaCol(a, b, sun, d, dk, w, wm, n, nt);
  skyGrad(sc('#8a96ac', '#9ab0c8', '#3a3058', '#8ab4dc', '#070b22'), sc('#d0c0bc', '#e8d6c8', '#c87a6a', '#f4dcc6', '#141c44'), sc('#ecd4c0', '#f6e6c8', '#e8a070', '#ffe2b2', '#24305a'));
  if (nt > 0) layer(0.04, () => starsField(t, 140, nt, 7, -300, 2600, -300, 860));
  layer(0.08, () => { const sy = 600 - sun * 330; X.save(); X.globalAlpha = day; const g = X.createRadialGradient(sunX, sy, 10, sunX, sy, 420); g.addColorStop(0, 'rgba(255,236,190,.75)'); g.addColorStop(1, 'rgba(255,236,190,0)'); X.fillStyle = g; X.fillRect(sunX - 420, sy - 420, 840, 840);
    circ(sunX, sy, 54); X.fillStyle = mixC('#ffd9a0', '#fff4d8', sun); X.fill(); X.restore(); });
  layer(0.15, () => { const cc = nt > 0 || wm > 0 ? `rgba(${Math.round(lerp(lerp(255, 255, wm), 70, nt))},${Math.round(lerp(lerp(250, 244, wm), 80, nt))},${Math.round(lerp(lerp(245, 232, wm), 120, nt))},${lerp(0.7, 0.55, nt)})` : 'rgba(255,250,245,.7)';
    for (let i = 0; i < 5; i++) { const cx = ((i * 560 + t * 10) % 2800) - 400, cy = 120 + rnd(i) * 200; X.fillStyle = cc; ell(cx, cy, 200, 40); X.fill(); ell(cx + 90, cy - 20, 120, 36); X.fill(); } });
  layer(0.25, () => { X.save(); X.globalAlpha = day; birds(t, 6, 200, '#4a4a52', 11); X.restore(); });
  if ((o.island || 0) > 0) layer(0.3, () => { const ix = o.islandX ?? 1500; X.save(); X.globalAlpha = o.island;
    X.fillStyle = seaHex('#6a7a72', '#1c2438', nt); P([[ix - 230, 604], [ix - 150, 572], [ix - 70, 560], [ix - 10, 530], [ix + 50, 548], [ix + 140, 566], [ix + 230, 604]]); X.fill();
    X.fillStyle = seaHex('#58685e', '#161c30', nt); P([[ix - 40, 604], [ix - 10, 530], [ix + 50, 548], [ix + 90, 604]]); X.fill();
    for (let k = 0; k < 4; k++) { const x = ix - 120 + k * 50, y = 566 - (k === 2 ? 26 : 8); line(x, y + 14, x, y, 3, '#4a5a4a'); ell(x, y - 6, 12, 10); X.fillStyle = seaHex('#4e6a4e', '#142028', nt); X.fill(); }
    line(ix - 220, 606, ix + 220, 606, 3, `rgba(255,255,255,${0.5 + 0.3 * Math.sin(tt * 2)})`); X.restore(); });
  layer(0.5, () => { X.fillStyle = sc('#5a7088', '#5a7a96', '#3a4a6a', '#4f7ea6', '#0e1830'); X.fillRect(-2000, 600, 6000, 1400);
    const sx = sunX + (CAM.cx - 960) * 0.42;                                                          // the sun's glitter path on the water
    if (day > 0.02 && sun > -0.05) for (let k = 0; k < 26; k++) { const y = 606 + k * 14, w = 30 + k * 7, on = Math.sin(tt * 4 + k * 1.7) > -0.2; if (!on) continue; X.fillStyle = `rgba(255,240,200,${(0.55 - k * 0.016) * day * clamp(sun * 4 + 0.4)})`; X.fillRect(sx - w / 2 + Math.sin(tt * 3 + k) * 10, y, w * (0.5 + 0.5 * rnd(k + Math.floor(tt * 2))), 3); }
    const wl = nt > 0 ? `rgba(${Math.round(lerp(200, 110, nt))},${Math.round(lerp(220, 130, nt))},${Math.round(lerp(235, 190, nt))},.65)` : 'rgba(200,220,235,.65)';
    for (let r = 0; r < 9; r++) { const y = 620 + r * 46, A = 4 + r * 2.4; X.beginPath(); for (let x = -1500; x <= 3500; x += 40) X.lineTo(x, y + Math.sin(x * 0.011 + t * 1.3 + r) * A); X.lineWidth = 3; X.strokeStyle = wl; X.stroke(); }
    for (let i = 0; i < 30; i++) { const r = i % 9, y = 620 + r * 46, x = -400 + rnd(i * 3.3) * 2800 + Math.sin(tt * 0.7 + i) * 20, ph = Math.sin(tt * 2.2 + i * 2.1); if (ph < 0.3) continue;   // whitecaps
      ell(x, y + Math.sin(x * 0.011 + t * 1.3 + r) * (4 + r * 2.4) - 2, (10 + r * 2.5) * ph, 2 + r * 0.4); X.fillStyle = `rgba(250,252,255,${0.8 - 0.4 * nt})`; X.fill(); } });
  if ((o.foam || 0) > 0) { const fa = o.foam; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, r = (80 + 160 * rnd(i)) * fa, x = FOAM.x + Math.cos(a + tt * 0.2) * r * 1.6, y = FOAM.y + Math.sin(a + tt * 0.2) * r * 0.35; ell(x, y, 30 * fa + 6, 10 * fa + 3); X.fillStyle = `rgba(255,255,255,${0.6 + 0.3 * Math.sin(tt * 3 + i)})`; X.fill(); } }
  if ((o.shore || 0) > 0) { const sx = seaShoreEdge(o.shore), surf = Math.sin(t * 1.1) * 26 - 6, top = x => 872 - 26 * ease((x - sx) / 600);
    // Cyprus is a big island: the coast curves away behind the beach to the horizon, green hills rise behind it
    const coast = Array.from({ length: 12 }, (_, i) => { const u = i / 11; return [sx + 10 + 600 * u + 60 * Math.sin(u * Math.PI), lerp(874, 606, Math.pow(u, 0.75))]; });
    const hillsFar = [[sx + 610, 606], [sx + 700, 566], [sx + 830, 528], [sx + 960, 552], [sx + 1110, 494], [sx + 1290, 470], [sx + 1460, 520], [sx + 1650, 488], [4200, 500], [4200, 1300], [sx + 610, 1300]];
    P(hillsFar); X.fillStyle = sc('#9aaeac', '#a8bcb8', '#7a6a7a', '#a6c0b8', '#1a2236'); X.fill();
    P([...coast, [sx + 640, 600], [sx + 760, 590], [sx + 900, 600], [sx + 1040, 574], [sx + 1220, 592], [sx + 1420, 566], [4200, 590], [4200, 1300], [sx, 1300]]); X.fillStyle = sc('#7c9a6c', '#86a872', '#5a5a5a', '#80aa6c', '#142218'); X.fill();
    for (let i = 0; i < 16; i++) { const x = sx + 660 + i * 92 + rnd(i * 4.1) * 40, y = 592 + Math.sin(i * 1.3) * 10 + rnd(i) * 14; circ(x, y - 8, 9 + 4 * rnd(i * 3)); X.fillStyle = sc('#5a7a4a', '#62844e', '#3a3a3a', '#5e8a4a', '#0e1a12'); X.fill(); }   // trees on the far land
    X.beginPath(); coast.forEach(([x, y], i) => i ? X.lineTo(x + 4, y) : X.moveTo(x + 4, y)); X.lineWidth = 10; X.strokeStyle = sc('#d8c69a', '#e6d4a6', '#b08870', '#ecd8a8', '#2a2a30'); X.stroke();   // the sand along the far coast
    X.beginPath(); coast.forEach(([x, y], i) => i ? X.lineTo(x - 6, y + 2) : X.moveTo(x - 6, y + 2)); X.lineWidth = 3; X.strokeStyle = `rgba(255,255,255,${0.5 + 0.3 * Math.sin(tt * 2.5)})`; X.stroke();   // its surf line
    const edge = (v, off = 0) => [sx - 300 * Math.pow(v, 1.2) + off * (1 - v * 0.6), lerp(top(sx), 1130, v)];      // the waterline, from the top of the sand down to the frame
    const curve = (off = 0) => Array.from({ length: 16 }, (_, i) => edge(i / 12, off));                                // (on past the frame's bottom, v 1.25)
    P([...curve().reverse(), ...Array.from({ length: 40 }, (_, i) => { const x = sx + i * 70; return [x, top(x)]; }), [4000, top(4000)], [4000, 2000], [sx - 400, 2000]]); X.fillStyle = '#e0cc98'; X.fill();
    P([...curve(), ...curve(70).reverse()]); X.fillStyle = '#c8b07c'; X.fill();                                       // the wet sand along the water
    { const edgeX = y => sx - 300 * Math.pow(clamp((y - top(sx)) / (1130 - top(sx))), 1.2);                        // shells, pebbles, sea-wrack on the sand
      for (let i = 0; i < 30; i++) { if (rnd(i * 4.4) < 0.5) continue; const [x0, y0] = edge(i / 30 + rnd(i) * 0.03, 0), x = x0 + 80 + rnd(i * 8.8) * 40, y = y0 + (rnd(i * 6) - 0.5) * 14;   // clumps of dried sea-wrack along the high-water line
        const nj = 2 + Math.floor(rnd(i * 2.2) * 3), sz = 0.7 + 0.6 * rnd(i * 1.7); for (let j = 0; j < nj; j++) { X.beginPath(); X.moveTo(x + (-10 + j * 5) * sz, y + j * 2); X.quadraticCurveTo(x + (-2 + j * 4 - 3 * rnd(i + j)) * sz, y + (-6 + j * 2) * sz, x + (8 + j * 3) * sz, y + (1 + j * 2) * sz); X.lineWidth = 3; X.strokeStyle = ['#5c5a32', '#6e5a36', '#4e5a34'][(i + j) % 3]; X.stroke(); } }
      for (let i = 0; i < 24; i++) { const y = 884 + rnd(i * 7.7) * 220, x = edgeX(y) + 120 + rnd(i * 3.3) * 250; if (x > sx + 360) continue;
        if (i % 3 === 0) { X.save(); X.translate(x, y); X.rotate(rnd(i) * 2 - 1); P([[0, 0], [-7, -9], [-3, -11], [0, -12], [3, -11], [7, -9]]); X.fillStyle = i % 2 ? '#f4d4cc' : '#fbf2ea'; X.fill(); X.lineWidth = 1.5; X.strokeStyle = '#a08a7a'; X.stroke(); X.restore(); }
        else { ell(x, y, 5 + 4 * rnd(i * 5), 3 + 2 * rnd(i * 9)); X.fillStyle = ['#a89a86', '#8a8478', '#c0b298'][i % 3]; X.fill(); } } }
    P([...curve(surf).reverse(), [sx - 2000, 1200], [sx - 2000, top(sx)]]); X.fillStyle = sc('#5a7088', '#5a7a96', '#3a4a6a', '#4f7ea6', '#0e1830'); X.fill();   // the water running up and back
    X.beginPath(); curve(surf).forEach(([x, y], i) => i ? X.lineTo(x + Math.sin(tt * 5 + i) * 3, y) : X.moveTo(x, y)); X.lineWidth = 7; X.strokeStyle = 'rgba(255,255,255,.85)'; X.stroke();   // the surf's white edge
    for (let k = 0; k < 10; k++) { const [x, y] = edge(rnd(k * 3) * 0.95, surf); ell(x - 8 - rnd(k + Math.floor(tt * 3)) * 10, y, 16, 5); X.fillStyle = 'rgba(255,255,255,.8)'; X.fill(); }
    const gx = sx + 330, gtop = x => top(x) - 52 * ease((x - gx) / 260);
    P([[gx, top(gx) + 2], ...Array.from({ length: 34 }, (_, i) => { const x = gx + 20 + i * 70; return [x, gtop(x)]; }), [4000, gtop(4000)], [4000, 2000], [gx + 160, 2000], [gx + 40, top(gx) + 60]]); X.fillStyle = '#7a9a4a'; X.fill();
    grass(t, gtop(gx + 300) + 6, 70, '#4a7a2a', 21, gx + 60, 1500);
    ROCK(sx + 40, 1050, 0.36, 3); ROCK(sx + 680, 892, 0.22, 7);
    if ((o.tree ?? 1) > 0) { const tx = SEA_TREE.x + (sx - 1250), ty = SEA_TREE.y, sw = Math.sin(t * 0.9) * 4;   // the myrtle tree on the grassy rise, in blossom
      line(tx, ty, tx - 6, ty - 150, 22, '#5a4030'); line(tx - 4, ty - 110, tx + 50, ty - 170, 12, '#5a4030'); line(tx - 4, ty - 90, tx - 60, ty - 150, 12, '#5a4030');
      for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; ell(tx + Math.cos(a) * 95 + sw * (1 + k % 3), ty - 200 + Math.sin(a) * 55, 70, 46); X.fillStyle = k % 2 ? '#4e7a3a' : '#5a8a44'; X.fill(); }
      ell(tx + sw, ty - 210, 90, 60); X.fillStyle = '#62924a'; X.fill();
      for (let k = 0; k < 22; k++) { const bx = tx - 130 + rnd(k * 3) * 260 + sw * (1 + k % 3) * 0.6, by = ty - 262 + rnd(k * 7) * 120; circ(bx, by, 4.5 + 1.5 * rnd(k)); X.fillStyle = k % 3 ? '#fbf2f4' : '#f6c4d0'; X.fill(); circ(bx, by, 1.6); X.fillStyle = '#e8c060'; X.fill(); } } }
  if ((o.headland || 0) > 0) seaHeadland(t, o.headland, nt);                                                           // after the shore: its water never covers the rock
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
};

// ---------- the hall on Mount Othrys ----------
// (c4_king, 26 Nov) Inside: the dais step under the throne (THRONE.step: a seated king's feet rest on y GROUND - step = 840; Kronos
// sits at y 840, s ~0.65, his hands reach the throne's arms), a beam of window light across the floor (day), slow smoke under the
// ceiling from the torches, dust in the beam. o.outside 1 draws the OUTSIDE set instead (see the header).
const OTH_HALL_OUT = { x: 1530, y: 398 };                                // the hall on the summit (outside set, layer 0.55): its door-side centre
const OTH_TREES = [{ x: 1080, y: 905, r: 130 }, { x: 1600, y: 935, r: 95 }, { x: 260, y: 900, r: 105 }, { x: 820, y: 800, r: 55 }, { x: 1230, y: 790, r: 45 }];
function OTH_FIELD_Y(x) { return 905 + 18 * Math.sin(x * 0.0042 + 0.6) + 8 * Math.sin(x * 0.011 + 1.3); }   // the near meadow line (people stand y 900..1060)
function othTree(t, tr, i) {
  const tt = twos(t), sw = Math.sin(tt * 1.3 + i) * 3 * tr.r / 100;
  line(tr.x, tr.y, tr.x + sw * 0.3, tr.y - tr.r * 1.25, tr.r * 0.22, '#6a4a2a');
  const blobs = [[0, -1.35, 1], [-0.62, -1.1, 0.7], [0.62, -1.12, 0.72], [-0.3, -1.75, 0.62], [0.35, -1.7, 0.6]];
  for (const [bx, by, br] of blobs) { circ(tr.x + bx * tr.r + sw, tr.y + by * tr.r, br * tr.r * 0.72); X.fillStyle = '#4a7a34'; X.fill(); }
  for (const [bx, by, br] of blobs) { circ(tr.x + bx * tr.r + sw - 6, tr.y + by * tr.r - 6, br * tr.r * 0.5); X.fillStyle = '#5e9442'; X.fill(); }
  for (let k = 0; k < 9; k++) { const a = rnd(k * 3 + i) * Math.PI * 2, d = 0.35 + 0.6 * rnd(k * 7 + i); circ(tr.x + Math.cos(a) * d * tr.r + sw, tr.y - 1.38 * tr.r + Math.sin(a) * d * tr.r * 0.7, tr.r * 0.075); X.fillStyle = k % 3 ? '#d8432a' : '#f09a2a'; X.fill(); }
}
function othOutside(t, o) {
  const tt = twos(t);
  const du = o.dusk || 0;                                              // (c4_king) dusk 0..1: the sun low and orange, a warm sky
  skyGrad(mixC('#5f93d6', '#5a5a9a', du), mixC('#b8d2ee', '#f0a070', du), mixC('#f6e0a6', '#ffcf7a', du), -200, 760);
  layer(0.1, () => { const sy = lerp(150, 520, du), sr = lerp(58, 74, du), g = X.createRadialGradient(300, sy, 10, 300, sy, lerp(260, 420, du)); g.addColorStop(0, du > 0 ? `rgba(255,${Math.round(lerp(244, 190, du))},${Math.round(lerp(190, 110, du))},.9)` : 'rgba(255,244,190,.9)'); g.addColorStop(1, 'rgba(255,244,190,0)'); X.fillStyle = g; X.fillRect(-200, sy - 450, 1000, 900); circ(300, sy, sr); X.fillStyle = mixC('#fff2b8', '#ffb050', du); X.fill(); });
  layer(0.3, () => { hills([{ y: 610, a: 40, f: 0.002, ph: 1 }], t, [mixC('#9fb4c8', '#a07a8a', du)]); X.fillStyle = du > 0 ? `rgba(255,${Math.round(lerp(255, 196, du))},${Math.round(lerp(255, 190, du))},.75)` : 'rgba(255,255,255,.75)'; for (let i = 0; i < 4; i++) { const cx = ((i * 640 + t * 9) % 2900) - 500; ell(cx, 170 + i * 55, 150, 26); X.fill(); } });
  birds(t, 5, 200, '#3a3a48', 7);
  layer(0.55, () => {                                                  // Mount Othrys, the hall on its summit
    P([[620, 1500], [1000, 860], [1200, 640], [1370, 420], [1680, 414], [1800, 560], [2020, 720], [2300, 1000], [2500, 1500]]); X.fillStyle = '#625e6c'; X.fill();
    P([[1370, 420], [1440, 540], [1390, 680], [1260, 820], [1200, 640]]); X.fillStyle = '#56525e'; X.fill();
    P([[1680, 414], [1730, 550], [1880, 680], [1800, 560]]); X.fillStyle = '#76727e'; X.fill();
    P([[1370, 420], [1680, 414], [1720, 480], [1620, 456], [1540, 492], [1450, 458], [1400, 480]]); X.fillStyle = '#e8eaf0'; X.fill();   // snow on the summit
    const h = OTH_HALL_OUT; X.save(); X.translate(h.x, h.y); X.scale(1.45, 1.45);                     // the hall: columns, a pediment, the round window (lit) on its left side
    X.fillStyle = '#4a4652'; X.fillRect(-120, -60, 240, 62); P([[-135, -60], [0, -105], [135, -60]]); X.fill();
    X.fillRect(-205, -82, 95, 84); P([[-212, -82], [-158, -104], [-104, -82]]); X.fill();                                         // the side wing that holds the great window
    for (let k = 0; k < 5; k++) { X.fillStyle = '#7a7684'; X.fillRect(-100 + k * 46, -56, 14, 54); }
    X.fillStyle = '#3a3640'; X.fillRect(-215, 0, 360, 14);
    circ(-157, -40, 26); X.fillStyle = '#34303c'; X.fill(); circ(-157, -40, 17); X.fillStyle = `rgba(255,${200 + 30 * Math.sin(tt * 6)},110,.95)`; X.fill();
    const g = X.createRadialGradient(-157, -40, 4, -157, -40, 70); g.addColorStop(0, 'rgba(255,200,110,.45)'); g.addColorStop(1, 'rgba(255,200,110,0)'); X.fillStyle = g; X.fillRect(-237, -120, 160, 160); X.restore();
  });
  layer(0.7, () => { for (let i = 0; i < 9; i++) { const cx = ((i * 330 + t * (14 + 4 * (i % 3))) % 3000) - 600, cy = 650 + (i % 3) * 30 + Math.sin(t * 0.5 + i) * 6; X.fillStyle = `rgba(255,255,255,${0.7 + 0.2 * (i % 2)})`; ell(cx, cy, 200 + 40 * (i % 3), 34); X.fill(); ell(cx + 70, cy - 18, 110, 30); X.fill(); } });   // the cloud band round the mountain's waist
  // the golden fields far below (layer 1): rolling gold, rows of wheat, a stream, fruit trees
  X.fillStyle = '#cfa63e'; X.beginPath(); X.moveTo(-400, 1400); for (let x = -400; x <= 2400; x += 40) X.lineTo(x, 740 + 22 * Math.sin(x * 0.003 + 0.4) + 8 * Math.sin(x * 0.009)); X.lineTo(2400, 1400); X.fill();
  X.strokeStyle = 'rgba(150,104,30,.45)'; X.lineWidth = 4; for (let r = 0; r < 9; r++) { const y0 = 765 + r * r * 5; X.beginPath(); for (let x = -400; x <= 2400; x += 60) X.lineTo(x, y0 + 26 * Math.sin(x * 0.003 + 0.4) * (1 - r / 12) + Math.sin(x * 0.02 + r) * 3); X.stroke(); }
  X.fillStyle = '#8fb24e'; X.beginPath(); X.moveTo(-400, 1400); for (let x = -400; x <= 2400; x += 40) X.lineTo(x, OTH_FIELD_Y(x) - 6); X.lineTo(2400, 1400); X.fill();     // the near meadow
  X.strokeStyle = '#7fb8d8'; X.lineWidth = 16; X.beginPath(); X.moveTo(540, 750); X.quadraticCurveTo(470, 810, 600, 850); X.quadraticCurveTo(700, 880, 640, 905); X.stroke();   // the stream
  X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = 3; for (let k = 0; k < 4; k++) { const u = ((tt * 0.3 + k / 4) % 1); X.beginPath(); X.moveTo(lerp(540, 610, u) - 10, lerp(760, 880, u)); X.lineTo(lerp(540, 610, u) + 8, lerp(760, 880, u) + 2); X.stroke(); }
  OTH_TREES.forEach((tr, i) => { if (tr.y < 850) othTree(t, tr, i); });
  if (o.mid) o.mid(t);                                                  // far people in the middle fields
  OTH_TREES.forEach((tr, i) => { if (tr.y >= 850) othTree(t, tr, i); });
  X.strokeStyle = '#c8a03a'; X.lineWidth = 4; X.beginPath(); for (let i = 0; i < 170; i++) { const x = -300 + rnd(i * 3.1) * 2500, y = OTH_FIELD_Y(x) + rnd(i * 5.3) * 230, sw = Math.sin(tt * 1.8 + x * 0.01) * 5; X.moveTo(x, y); X.lineTo(x + sw, y - 26 - 10 * rnd(i)); } X.stroke();   // wheat ears in the meadow
  for (let i = 0; i < 40; i++) { const x = -300 + rnd(i * 9.7) * 2500, y = OTH_FIELD_Y(x) + 20 + rnd(i * 4.1) * 200; circ(x, y, 6); X.fillStyle = ['#f2e6a0', '#e88aa0', '#ffffff'][i % 3]; X.fill(); }
  for (let i = 0; i < 4; i++) { const bx = 300 + ((rnd(i) * 1500 + tt * 30) % 1500), by = 860 + rnd(i * 2) * 120 + Math.sin(tt * 3 + i) * 30, f = Math.abs(Math.sin(tt * 14 + i)); ell(bx - 7, by, 8 * f + 1, 6); X.fillStyle = '#f6f0d0'; X.fill(); ell(bx + 7, by, 8 * f + 1, 6); X.fill(); }   // butterflies
  dust(t, 18, 'rgba(255,240,170,.5)', -100, 600, 2200, 560, 10, 31);
  if (du > 0) { X.save(); X.globalCompositeOperation = 'multiply'; X.fillStyle = `rgba(255,${Math.round(lerp(255, 178, du))},${Math.round(lerp(255, 120, du))},1)`; X.fillRect(-2000, -1200, 6000, 3400); X.restore(); }   // the low sun's warm light
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
}
// the throne's armrests (in at a seated king's elbows), the window sill, the stone bench under the window (c4_first's, shared)
const OTH_ARM = { dx: 74, w: 42, top: GROUND - THRONE.seat - 34 };
function OTH_ARM_REST(side) { return [THRONE.x + side * OTH_ARM.dx, OTH_ARM.top - 4]; }
// a seated king's forearm laid along an armrest, drawn AFTER the figure (pass L/R: 'tuck' to KRONOS for that side, see below): the
// upper arm from the shoulder down to the elbow at the armrest's back end, the forearm along its top, the hand over its front edge.
// g = the figure's return value; o: { s, robe, skin, dim 0..1, lift 0..1 (the hand lifted for a tap), fingers 'still'|'drum'|'grip', t }
const OTH_TUCK = [0.02, 0.05];                                                   // the cast's own arm folded into the shoulder (hidden under the sleeve)
function OTH_FOREARM(g, side, o = {}) {
  const s = o.s ?? 0.65, dim = o.dim || 0, robe = mixHex(o.robe || '#4a5060', '#0b0b14', dim), skin = mixHex(o.skin || '#c9a27e', '#0b0b14', dim);
  const sh = [g.head[0] + side * 56 * s, g.head[1] + 84 * s];
  const [ax, ay] = OTH_ARM_REST(side), el = [ax + side * 8, ay - 2], lift = o.lift || 0, hd = [ax - side * 6, ay + 14 - 16 * lift];
  const ol = shade(robe, 0.6);
  line(sh[0], sh[1], el[0], el[1], 32 * s + 4, ol); line(sh[0], sh[1], el[0], el[1], 32 * s, robe);
  line(el[0], el[1], hd[0], hd[1], 28 * s + 4, ol); line(el[0], el[1], hd[0], hd[1], 28 * s, robe);
  const tt = twos(o.t || 0), ok = shade(skin, 0.55);
  for (let i = 0; i < 4; i++) { const fx = hd[0] - side * (-6 + i * 4.6);                                   // four fingers curled over the front edge
    const up = o.fingers === 'drum' ? Math.max(0, Math.sin(tt * 2 * Math.PI * 2.6 - i * 1.2)) * 4 : 0, len = o.fingers === 'grip' ? 7 : 10;
    line(fx, hd[1] + 6, fx, hd[1] + 6 + len - up, 6.2, ok); line(fx, hd[1] + 6, fx, hd[1] + 6 + len - up, 4.2, skin); }
  circ(hd[0], hd[1], 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ok; X.stroke();
  return hd;
}
function othSill(t, dk, frost) {                                                 // the window's stone sill (frost from c4_first's second birth)
  rr(232, 694, 436, 22, 6); X.fillStyle = mixC('#6e6a76', '#24222a', dk); X.fill(); X.lineWidth = 4; X.strokeStyle = mixC('#2e2a34', '#0a080e', dk); X.stroke();
  if (frost <= 0) return;
  X.save(); X.globalAlpha = frost; rr(236, 690, 428, 8, 4); X.fillStyle = '#eef4fa'; X.fill();
  for (let i = 0; i < 30; i++) { const x = 244 + i * 14.2 + rnd(i) * 6; ell(x, 692, 6 + 4 * rnd(i * 3), 3 + 3 * rnd(i * 5)); X.fillStyle = '#f6faff'; X.fill(); }
  // 27 Nov: icicles hanging from the sill's front edge (the old six-point crystals read as typed asterisks)
  X.fillStyle = 'rgba(226,238,250,.92)'; X.strokeStyle = 'rgba(150,170,195,.8)'; X.lineWidth = 1.5;
  for (let i = 0; i < 16; i++) { const x = 246 + i * 26 + rnd(i * 9) * 12, w = 4 + 3 * rnd(i * 7), L = 8 + 18 * rnd(i * 11); X.beginPath(); X.moveTo(x - w, 715); X.lineTo(x + w, 715); X.lineTo(x + 0.6, 715 + L); X.closePath(); X.fill(); X.stroke(); }
  X.restore();
}
const OTH_BENCH = { x: 590, top: Math.round(GROUND - 150 * 0.62 + 40 * 0.62 + 14) };
function othBench(dk, x = OTH_BENCH.x) {                                         // the stone bench under the window (a Titan s 0.62 sits on it at (x, GROUND))
  const top = OTH_BENCH.top, y = GROUND;
  rr(x - 70, top, 132, y - top + 4, 8); X.fillStyle = mixC('#5a5662', '#1c1a22', dk); X.fill(); X.lineWidth = 4; X.strokeStyle = '#26232c'; X.stroke();
  rr(x - 82, top - 10, 156, 18, 6); X.fillStyle = mixC('#6a6672', '#24222a', dk); X.fill(); X.stroke();
  for (const k of [-46, 36]) { rr(x + k, top + 14, 16, y - top - 14, 4); X.fillStyle = mixC('#4a4652', '#16141a', dk); X.fill(); }
}
PLACES.othrys_hall = function (t, o = {}) {
  if (o.outside) return othOutside(t, o);
  const dk = o.dark || 0, night = o.window === 'night', tt = twos(t);
  X.fillStyle = mixC('#5a5560', '#1e1c24', dk); X.fillRect(-2000, -1200, 6000, 3400);
  // the great window (left) onto the sky
  X.save(); rr(220, 140, 460, 560, 230); X.clip(); skyGrad(night ? '#070a1c' : '#7aa0d8', night ? '#141a3a' : '#c8d8f0', night ? '#232a4a' : '#f0e0c0', 140, 700); if (night) starsField(t, 60, 1, 3, 220, 460, 140, 560);
    else { X.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 3; i++) { const cx = 200 + ((i * 260 + t * 12) % 700); ell(cx, 300 + i * 90, 110, 26); X.fill(); } }
    if (o.windowSky) o.windowSky(t); if (o.windowFace) OURANOS_FACE(t, 450, 360, 0.75, { far: 0.3, ...o.windowFace });
    X.fillStyle = 'rgba(70,70,80,.9)'; ell(450, 760, 400, 120); X.fill(); X.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 4; i++) { ell(((i * 170 + t * 20) % 760) + 90, 655 + (i % 2) * 14, 90, 16); X.fill(); } X.restore();   // far peaks, the clouds below the hall
  rr(220, 140, 460, 560, 230); X.lineWidth = 18; X.strokeStyle = mixC('#3a3640', '#121016', dk); X.stroke();
  othSill(t, dk, o.frost || 0);                                                                                    // the window's stone sill
  // columns, back wall blocks
  X.strokeStyle = mixC('#4a4650', '#18161c', dk); X.lineWidth = 3; for (let y = 60; y < GROUND; y += 90) for (let x = (y / 90 % 2) * 80 + 760; x < 2000; x += 160) X.strokeRect(x, y, 160, 90);
  for (const x of [740, 1880]) { rr(x - 50, -100, 100, GROUND + 100, 10); X.fillStyle = mixC('#6a6570', '#24222a', dk); X.fill(); }
  if ((o.sickle ?? 1) > 0) SICKLE(THRONE.x - 40, 380, 0.9, -0.2, { glint: o.glint || 0 });                          // the sickle hung behind the throne (o.glint 0..1)
  // the throne on its dais step
  const T = THRONE; X.fillStyle = mixC('#3a3640', '#121016', dk); rr(T.x - 130, T.y - 430, 260, 330, 30); X.fill(); rr(T.x - 160, T.y - T.seat - 20, 320, 40, 10); X.fill(); rr(T.x - 140, T.y - T.seat, 280, T.seat, 8); X.fill();
  for (const k of [-1, 1]) { const ax = T.x + k * OTH_ARM.dx, a = OTH_ARM;                                       // the armrests, in at a seated king's elbows
    rr(ax - a.w / 2, a.top, a.w, T.y - T.seat - 16 - a.top, 8); X.fillStyle = mixC('#2a2830', '#0c0a10', dk); X.fill(); X.lineWidth = 3; X.strokeStyle = mixC('#1c1a22', '#060508', dk); X.stroke();
    rr(ax - a.w / 2 - 5, a.top - 7, a.w + 10, 16, 8); X.fillStyle = mixC('#46424e', '#16141a', dk); X.fill(); X.stroke();
    circ(ax, a.top + 26, 7); X.fillStyle = mixC('#3a3640', '#121016', dk); X.fill(); }
  X.fillStyle = mixC('#4a4550', '#16141a', dk); X.fillRect(-2000, GROUND, 6000, 2000);
  X.strokeStyle = mixC('#3e3a44', '#121016', dk); X.lineWidth = 3; for (let k = 0; k < 6; k++) { X.beginPath(); X.moveTo(-200, GROUND + 26 + k * k * 9); X.lineTo(2200, GROUND + 26 + k * k * 9); X.stroke(); }   // floor flagstones
  rr(T.x - 230, T.y - T.step, 460, T.step + 6, 6); X.fillStyle = mixC('#5a5562', '#1a1820', dk); X.fill(); X.lineWidth = 4; X.strokeStyle = mixC('#2e2a34', '#0a080e', dk); X.stroke();
  if (o.bench) othBench(dk, typeof o.bench === 'number' && o.bench > 1 ? o.bench : OTH_BENCH.x);
  if (!night && dk < 0.9) { X.save(); X.globalAlpha = 0.16 * (1 - dk); P([[300, 260], [640, 260], [1240, GROUND + 120], [520, GROUND + 120]]); X.fillStyle = '#fff2c8'; X.fill(); X.restore(); }   // the window's beam across the floor
  torch(t, 900, 420, 1, 1); torch(t, 1720, 420, 1, 2);
  for (let i = 0; i < 5; i++) { const u = (tt * 0.06 + i / 5) % 1; X.fillStyle = `rgba(40,36,44,${0.18 * Math.sin(u * Math.PI)})`; ell(lerp(900, 1500, (i * 0.37) % 1) + u * 160, 300 - u * 260, 120 + u * 80, 30 + u * 20); X.fill(); }   // torch smoke under the ceiling
  if (o.floorFace) GAIA_FACE(t, FLOOR_FACE.x, FLOOR_FACE.y, FLOOR_FACE.s, { kind: 'floor', ...o.floorFace });
  dust(t, 25, 'rgba(255,220,170,.35)', 200, 100, 1700, 800, 8, 14);
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
};

// ---------- Crete ----------
// (c5_crete, 26 Nov; round 2 27 Nov) crete_night layout, back to front: sky + crescent moon (layer 0.15, o.moon [x, y], default
//   CRETE_MOON: seen just above Mount Aegaeum's left ridge, so a pan right puts it behind the ridge), stars, a shooting star now and
//   then, the sea (0.3, horizon y 640, the moon's glitter under it), far hills (0.5), MOUNT AEGAEUM on the right (layer CRETE_MT_P 0.8:
//   peak ~(1500, 250), pine woods, the cave mouth at CAVE (1460, 610) with its floor at CRETE_CAVE_FLOOR, a pale trail CRETE_PATH(u)
//   winding up from the foot (u 0) to the cave (u 1)), the town LYCTUS on its hill on the left (layer CRETE_TOWN_P 0.9: flat-roofed
//   houses CRETE_HOUSES, lit windows, chimney smoke), then the near ground (layer 1, GROUND 880): the town wall CRETE_WALL along the
//   town's foot (x 230..800) with its gate (x 640) and a hanging oil lamp CRETE_LAMP, the pale shore road where people walk at
//   CRETE_ROAD_Y (935), on the right a gentle rise up toward the mountain CRETE_NEAR_Y(x) (people climbing it stand there) with big near
//   pines CRETE_NEAR_PINES (some behind the people, some in front: a figure walking right up the rise passes in front of the slim pine at
//   x 1170 and behind the one at 1880), two huge
//   foreground pines (layer 1.2) off the right edge of the wide that a pan right brings in, and the beach with silver waves rolling in
//   at the bottom (CRETE_SHORE_Y 985, the sea below it).
//   Life at all times: twinkling stars, sea glitter, waves washing up the beach, swaying pines, flickering windows and gate lamp, chimney
//   smoke, fireflies drifting over the rise, grass in the wind, an owl that glides and flaps (o.owl 0 hides it).
//   Options: lights 0..1 (the town's windows, default 1), owl 0|1 (default 1), glow 0..1 (warm light inside the cave mouth), moon
//   [x, y], slope: t => {} drawn INSIDE the mountain layer between the woods behind the trail and the trees in front of it (people on
//   the trail stand there, feet on CRETE_PATH(u)); back/cast/front as in every place (back and cast: in front of the wall and the back
//   pines, behind the front pines; front: after everything). onCrete(fn) = layer(CRETE_MT_P, fn); w2s(x, y, CRETE_MT_P) gives a mountain
//   point on screen. CRETE_OWL_PERCH (x, y): a bough of the slim near pine at 1170 where an owl can sit (drawn by the scene, in o.back).
//   o.view 'cave' (c5_crete, 27 Nov): ANOTHER ANGLE of the same night, up at the cave: the cave mouth in the rock face on the right
//   (CRETE_HI_MOUTH, warm light inside with o.glow, a bed of moss at CRETE_HI_BED), the ledge in front of it (CRETE_HI_LEDGE, people
//   crouch there), the wooded slope dropping away below the ledge, and far below (layer CRETE_HI_FAR_P 0.6) the moonlit coast plain with
//   the town's lamps and the road CRETE_HI_ROAD(u) (u 0 at the mountain's foot .. 1 past the town, left); o.far(t) is a hook drawn in that
//   far layer (tiny people on the road), then o.back / o.cast (on the ledge) / foreground boughs / o.front. CRETE_HI_TAG: a point on the
//   rock face right of the mouth (for a tag naming the mountain).
const CRETE_MT_P = 0.8, CRETE_TOWN_P = 0.9, CRETE_ROAD_Y = 935, CRETE_CAVE_FLOOR = { x: 1470, y: 630 };
const CRETE_TRAIL = [[800, 912], [930, 872], [1010, 826], [1090, 800], [1180, 768], [1262, 738], [1320, 706], [1372, 682], [1418, 660]];
const CRETE_HOUSES = [[60, 742], [128, 724], [196, 716], [262, 700], [336, 706], [402, 690], [470, 704], [540, 712], [606, 730], [664, 752], [168, 784], [300, 770], [446, 768], [580, 790]];
const CRETE_MOON = [1162, 352], CRETE_SHORE_Y = 985;
const CRETE_WALL = { x0: 230, x1: 800, base: 898, top: 842, gate: 640 }, CRETE_LAMP = { x: 684, y: 834 };
const CRETE_NEAR_PINES = [[1170, 560, 0, 0.7], [1720, 520, 0, 1], [1880, 610, 1, 1], [2060, 650, 0, 1], [2230, 600, 1, 1]];   // [x, height, in front of the people, width]
const CRETE_FORE_PINES = [[2200, 980], [2480, 1060]];                                                       // layer 1.2, off the wide's right edge
const CRETE_OWL_PERCH = { x: 1236, y: 477 };
function CRETE_NEAR_Y(x) { return x <= 1000 ? GROUND : GROUND - 130 * Math.pow(clamp((x - 1000) / 1400), 1.15) - 30 * clamp((x - 2400) / 600); }   // the rise toward the mountain
function CRETE_PATH(u) {                                                  // a point on the trail (mountain layer coords), u 0..1 by length
  const P0 = CRETE_TRAIL, L = []; let tot = 0; for (let i = 1; i < P0.length; i++) { const d = Math.hypot(P0[i][0] - P0[i - 1][0], P0[i][1] - P0[i - 1][1]); L.push(d); tot += d; }
  let r = clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (r <= L[i] || i === L.length - 1) { const k = clamp(r / L[i]); return [lerp(P0[i][0], P0[i + 1][0], k), lerp(P0[i][1], P0[i + 1][1], k)]; } r -= L[i]; }
  return P0[P0.length - 1].slice();
}
function CRETE_TRAIL_Y(x) { const P0 = CRETE_TRAIL; if (x <= P0[0][0]) return P0[0][1]; for (let i = 1; i < P0.length; i++) if (x <= P0[i][0]) return lerp(P0[i - 1][1], P0[i][1], (x - P0[i - 1][0]) / (P0[i][0] - P0[i - 1][0])); return null; }
function onCrete(fn) { layer(CRETE_MT_P, fn); }
const CRETE_MT = [[640, 960], [820, 880], [960, 760], [1100, 610], [1250, 450], [1380, 330], [1500, 250], [1590, 300], [1700, 380], [1850, 470], [2050, 580], [2300, 700], [2700, 960]];
function creteMtY(x) { const M = CRETE_MT; for (let i = 1; i < M.length; i++) if (x <= M[i][0]) return lerp(M[i - 1][1], M[i][1], (x - M[i - 1][0]) / (M[i][0] - M[i - 1][0])); return 960; }
let CRETE_PINES = null;
function cretePines() {                                                   // fixed pines on the mountain: [x, y, h, front (below the trail)]
  if (CRETE_PINES) return CRETE_PINES; const out = [];
  for (let i = 0; i < 230; i++) { const x = 700 + rnd(i * 1.7 + 3) * 1700, top = creteMtY(x) + 26, y = top + rnd(i * 2.3 + 5) * (930 - top), h = 50 + rnd(i * 3.1) * 70;
    if (y > 930 || y < top) continue;
    if (Math.abs(x - CAVE.x) < 95 && y > CAVE.y - 90 && y < CAVE.y + 70) continue;                       // the cave mouth stays clear
    const ty = CRETE_TRAIL_Y(x); if (ty !== null && Math.abs(y - ty) < 26) continue;                     // and the trail
    out.push([x, y, h, ty !== null && y > ty]); }
  out.sort((a, b) => a[1] - b[1]); return (CRETE_PINES = out);
}
function cretePine(tt, x, y, h, i, lit) {
  const sw = Math.sin(tt * 1.3 + i * 0.7) * h * 0.05, w = h * 0.36;
  line(x, y, x, y - h * 0.25, 6, '#0a0f0c');
  P([[x - w, y - h * 0.18], [x + sw * 0.5, y - h * 0.62], [x + w, y - h * 0.18]]); X.fillStyle = lit ? '#14241c' : '#0f1a14'; X.fill();
  P([[x - w * 0.78, y - h * 0.48], [x + sw, y - h], [x + w * 0.78, y - h * 0.48]]); X.fill();
  line(x + sw * 0.6 - w * 0.25, y - h * 0.74, x + sw - 2, y - h * 0.95, 3, 'rgba(150,170,200,.18)');      // moonlight on the tip
}
// a big near pine (layer 1 or the foreground): a trunk and four tiers of dark boughs that sway, moonlight along their upper edges
function creteBigPine(tt, x, y, h, i, col = '#0c1510', wk = 1) {
  const sw = k => Math.sin(tt * 1.1 + i * 0.9 + k * 0.6) * h * 0.012 * (1 + k);
  line(x, y + 6, x + sw(3) * 0.5, y - h * 0.82, h * 0.045, '#090d0b');
  for (let k = 0; k < 4; k++) { const by = y - h * (0.3 + k * 0.17), w = h * (0.34 - k * 0.06) * wk, s = sw(k), tip = by - h * 0.2;
    P([[x - w + s, by], [x - w * 0.55 + s, by - h * 0.07], [x + s * 1.4, tip], [x + w * 0.55 + s, by - h * 0.06], [x + w + s, by + h * 0.01], [x + s, by - h * 0.035]]); X.fillStyle = col; X.fill();
    line(x - w * 0.55 + s, by - h * 0.07, x + s * 1.4, tip, 3, 'rgba(150,170,205,.16)'); }
}
// the town wall at the foot of Lyctus: rough stones, a gate arch with a dark way in, a hanging oil lamp that flickers and lights the road
function creteWall(t) {
  const tt = twos(t), W0 = CRETE_WALL, fl = 0.8 + 0.2 * Math.sin(tt * 11 + 1) * Math.sin(tt * 4.3);
  { const g = X.createRadialGradient(CRETE_LAMP.x, CRETE_LAMP.y + 10, 6, CRETE_LAMP.x, CRETE_LAMP.y + 10, 230); g.addColorStop(0, `rgba(255,190,110,${0.34 * fl})`); g.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = g; X.fillRect(CRETE_LAMP.x - 240, CRETE_LAMP.y - 220, 480, 400); }
  X.save(); P([[W0.x0, W0.base], [W0.x0, W0.top + 8], [W0.x0 + 12, W0.top], [W0.x1 - 10, W0.top], [W0.x1, W0.top - 14], [W0.x1 + 6, W0.base]]); X.fillStyle = '#3e3b34'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1c1a16'; X.stroke(); X.clip();
  for (let r = 0; r < 4; r++) for (let i = 0; i < 26; i++) { const sx = W0.x0 + i * 24 + (r % 2) * 12 + rnd(i + r * 31) * 4, sy = W0.top + 2 + r * 14; rr(sx, sy, 22, 13, 4); X.fillStyle = r === 0 ? '#57524a' : '#4a463e'; X.fill(); }
  X.restore();
  rr(W0.x1 - 14, W0.top - 28, 26, W0.base - W0.top + 28, 5); X.fillStyle = '#4e4a42'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1c1a16'; X.stroke();   // the end post
  const gx = W0.gate; P([[gx - 34, W0.base], [gx - 34, W0.top + 10], [gx - 26, W0.top - 6], [gx, W0.top - 12], [gx + 26, W0.top - 6], [gx + 34, W0.top + 10], [gx + 34, W0.base]]); X.fillStyle = '#14110e'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#5a554c'; X.stroke();   // the gate
  { const g = X.createLinearGradient(0, W0.top, 0, W0.base); g.addColorStop(0, `rgba(255,180,100,${0.18 * fl})`); g.addColorStop(1, 'rgba(255,180,100,0)'); X.fillStyle = g; P([[gx - 30, W0.base], [gx - 30, W0.top + 10], [gx, W0.top - 8], [gx + 30, W0.top + 10], [gx + 30, W0.base]]); X.fill(); }   // light inside the gate
  const L = CRETE_LAMP, sw = Math.sin(tt * 1.6) * 1.5;                                                  // the lamp on its bracket
  line(gx + 34, L.y - 18, L.x + 4, L.y - 18, 4, '#2a2420'); line(L.x + sw, L.y - 18, L.x + sw, L.y - 6, 2, '#2a2420');
  P([[L.x - 9 + sw, L.y - 6], [L.x + 9 + sw, L.y - 6], [L.x + 6 + sw, L.y + 10], [L.x - 6 + sw, L.y + 10]]); X.fillStyle = '#3a2e22'; X.fill();
  ell(L.x + sw, L.y - 1, 5 * fl, 8 * fl); X.fillStyle = '#ffd890'; X.fill();
}
// silver waves washing up the beach at the bottom of the frame (the sea below CRETE_SHORE_Y)
function creteShore(t) {
  const tt = twos(t), y0 = CRETE_SHORE_Y;
  X.fillStyle = '#26303a'; X.beginPath(); X.moveTo(-2000, y0 - 14); for (let x = -2000; x <= 4000; x += 80) X.lineTo(x, y0 - 14 + Math.sin(x * 0.004) * 4); X.lineTo(4000, 1400); X.lineTo(-2000, 1400); X.fill();   // wet sand
  const g = X.createLinearGradient(0, y0, 0, 1180); g.addColorStop(0, '#1e2c48'); g.addColorStop(1, '#0a1226'); X.fillStyle = g; X.beginPath(); X.moveTo(-2000, y0 + 6);
  for (let x = -2000; x <= 4000; x += 40) X.lineTo(x, y0 + 6 + Math.sin(x * 0.006 + tt * 0.9) * 3); X.lineTo(4000, 1400); X.lineTo(-2000, 1400); X.fill();
  for (let k = 0; k < 3; k++) { const ph = ((tt * 0.32 + k / 3) % 1), up = Math.sin(ph * Math.PI), y = y0 + 40 - up * 40 + k * 4, a = 0.55 * up;   // a wave runs up the sand and slides back
    X.beginPath(); for (let x = -2000; x <= 4000; x += 30) X.lineTo(x, y + Math.sin(x * 0.011 + k * 2 + tt * 0.5) * 5 + Math.sin(x * 0.031 + k) * 2);
    X.lineWidth = 5; X.strokeStyle = `rgba(214,226,250,${a})`; X.stroke(); X.lineWidth = 12; X.strokeStyle = `rgba(214,226,250,${a * 0.25})`; X.stroke(); }
  for (let i = 0; i < 40; i++) { const x = -400 + rnd(i * 3.1) * 2800 + Math.sin(tt * 1.3 + i) * 8, y = y0 + 30 + rnd(i * 5.3) * 140; line(x - 12, y, x + 12, y, 3, `rgba(220,230,255,${0.12 + 0.3 * Math.abs(Math.sin(tt * 1.9 + i))})`); }   // moon glints on the water
}
// fireflies drifting in a region (smooth, so they glide)
function creteFlies(t, n, x0, y0, w, h, seed = 1) {
  for (let i = 0; i < n; i++) { const x = x0 + ((rnd(i + seed) * w + Math.sin(t * 0.5 + i * 1.7) * 60 + t * 9 * (rnd(i * 2) - 0.5)) % w + w) % w, y = y0 + ((rnd(i * 7 + seed) * h + Math.sin(t * 0.8 + i) * 30) % h);
    const a = 0.35 + 0.65 * Math.max(0, Math.sin(t * (1.4 + rnd(i * 3)) + i * 2.1)); const g = X.createRadialGradient(x, y, 0, x, y, 14); g.addColorStop(0, `rgba(230,250,150,${0.55 * a})`); g.addColorStop(1, 'rgba(230,250,150,0)');
    X.fillStyle = g; X.fillRect(x - 14, y - 14, 28, 28); circ(x, y, 2.6); X.fillStyle = `rgba(246,255,190,${a})`; X.fill(); }
}
PLACES.crete_night = function (t, o = {}) {
  if (o.view === 'cave') return creteHigh(t, o);
  const tt = twos(t), lights = o.lights ?? 1, moon = o.moon || CRETE_MOON;
  skyGrad('#050816', '#101833', '#22305a', -300, 700); starsField(t, 240, 1, 17, -800, 3600, -600, 1260);
  layer(0.15, () => { const [mx, my] = moon, g = X.createRadialGradient(mx, my, 20, mx, my, 190); g.addColorStop(0, 'rgba(220,230,255,.32)'); g.addColorStop(1, 'rgba(220,230,255,0)'); X.fillStyle = g; X.fillRect(mx - 220, my - 220, 440, 440);
    circ(mx, my, 46); X.fillStyle = '#e8ecf6'; X.fill(); circ(mx + 22, my - 12, 42); X.fillStyle = '#121b38'; X.fill();          // a thin crescent moon
    const sp = (t * 0.17) % 1, sx = 300 + sp * 2600, sy = -80 + sp * 600; if (sp < 0.12) line(sx, sy, sx - 140, sy - 32, 3, 'rgba(255,255,240,.8)', 1 - sp / 0.12); });   // a shooting star
  layer(0.3, () => { const g = X.createLinearGradient(0, 640, 0, 1000); g.addColorStop(0, '#1c2a4c'); g.addColorStop(1, '#0c1428'); X.fillStyle = g; X.fillRect(-2000, 640, 6000, 1400);
    for (let r = 0; r < 6; r++) { X.beginPath(); for (let x = -1500; x <= 3500; x += 50) X.lineTo(x, 652 + r * 26 + Math.sin(x * 0.01 + tt * 0.8 + r) * 3); X.lineWidth = 2; X.strokeStyle = `rgba(140,160,210,${0.28 - r * 0.03})`; X.stroke(); }
    for (let i = 0; i < 26; i++) { const y = 650 + rnd(i * 4) * 150, x = moon[0] + (rnd(i * 9) - 0.5) * (80 + (y - 640) * 1.4) + Math.sin(tt * 2 + i) * 6; line(x - 14, y, x + 14, y, 3, `rgba(230,236,255,${0.25 + 0.35 * Math.abs(Math.sin(tt * 1.7 + i))})`); } });   // moon glitter
  if (o.owl ?? 1) layer(0.5, () => { const u = (t * 0.045) % 1, ox = -300 + u * 2600, oy = 300 + Math.sin(u * 9) * 50;   // an owl gliding, flapping now and then
    const flap = Math.sin(tt * 2.1) > 0.3 ? Math.sin(tt * 9) : 0.25; X.fillStyle = '#05070c'; ell(ox, oy, 15, 9); X.fill(); circ(ox + 13, oy - 5, 7); X.fill();
    P([[ox - 10, oy - 2], [ox + 6, oy - 2], [ox - 8, oy - 4 - 30 * flap], [ox - 34, oy - 6 - 22 * flap]]); X.fill(); });
  layer(0.5, () => { X.fillStyle = '#121a2c'; P([[-1200, 900], [-700, 640], [-300, 610], [100, 650], [500, 620], [900, 700], [1200, 900]]); X.fill(); });   // far hills behind the town
  onCrete(() => {                                                          // Mount Aegaeum, its woods, the trail and the cave
    X.fillStyle = '#16221c'; P(CRETE_MT.concat([[2700, 1400], [640, 1400]])); X.fill();
    X.fillStyle = '#1c2a22'; P([[1500, 250], [1590, 300], [1700, 380], [1850, 470], [1640, 440], [1520, 330]]); X.fill();   // the moonlit face of the peak
    X.lineWidth = 16; X.strokeStyle = '#2c3a30'; X.lineCap = 'round'; X.lineJoin = 'round'; P(CRETE_TRAIL, false); X.stroke(); X.lineWidth = 5; X.strokeStyle = '#3a4a3c'; X.stroke();   // the trail
    const pines = cretePines();
    for (const [x, y, h, fr] of pines) if (!fr) cretePine(tt, x, y, h, x, false);
    const c = CAVE; P([[c.x - 92, c.y + 40], [c.x - 84, c.y - 40], [c.x - 40, c.y - 82], [c.x + 30, c.y - 88], [c.x + 80, c.y - 50], [c.x + 96, c.y + 40]]); X.fillStyle = '#2a3028'; X.fill();   // rock face
    P([[c.x - 58, c.y + 34], [c.x - 54, c.y - 22], [c.x - 26, c.y - 56], [c.x + 20, c.y - 58], [c.x + 52, c.y - 24], [c.x + 58, c.y + 34]]); X.fillStyle = '#04060a'; X.fill();   // the mouth
    const gl = o.glow || 0; if (gl > 0) { const g = X.createRadialGradient(c.x, c.y + 18, 4, c.x, c.y + 18, 90); g.addColorStop(0, `rgba(255,190,110,${0.75 * gl})`); g.addColorStop(1, 'rgba(255,170,80,0)'); X.fillStyle = g; P([[c.x - 58, c.y + 34], [c.x - 54, c.y - 22], [c.x - 26, c.y - 56], [c.x + 20, c.y - 58], [c.x + 52, c.y - 24], [c.x + 58, c.y + 34]]); X.fill(); }
    line(c.x - 60, c.y + 36, c.x + 60, c.y + 36, 6, '#3a4038');                                            // the lip of the cave floor
    if (o.slope) o.slope(t);
    for (const [x, y, h, fr] of pines) if (fr) cretePine(tt, x, y, h, x, true);
  });
  layer(CRETE_TOWN_P, () => {                                              // the town of Lyctus on its hill (left)
    X.fillStyle = '#18221e'; P([[-400, 960], [-220, 760], [0, 712], [220, 690], [420, 676], [620, 700], [780, 760], [900, 840], [980, 960]]); X.fill();
    for (let i = 0; i < CRETE_HOUSES.length; i++) { const [x, y] = CRETE_HOUSES[i], w = 50 + rnd(i) * 22, h = 34 + rnd(i * 2) * 16;
      X.fillStyle = i < 10 ? '#8e8672' : '#a09680'; X.fillRect(x - w / 2, y - h, w, h); X.fillStyle = '#5e5648'; X.fillRect(x - w / 2 - 3, y - h - 6, w + 6, 7);   // flat roofs
      X.fillStyle = '#2a2620'; X.fillRect(x - 6, y - 18, 12, 18);                                         // the door
      if (lights > 0 && rnd(i * 5) > 0.25) { X.fillStyle = `rgba(255,196,110,${lights * (0.65 + 0.35 * Math.sin(tt * 2.2 + i * 1.3))})`; X.fillRect(x + w / 2 - 18, y - h + 10, 10, 10); }
      if (i % 4 === 1) for (let k = 0; k < 4; k++) { const ph = (tt * 0.35 + k / 4 + rnd(i)) % 1; circ(x - w / 4 + Math.sin(ph * 5 + i) * 10, y - h - 10 - ph * 90, 6 + ph * 10); X.fillStyle = `rgba(120,130,150,${0.3 * (1 - ph)})`; X.fill(); } } });   // chimney smoke
  // the near ground: the rise toward the mountain on the right, the road, grass
  X.fillStyle = '#121a16'; X.beginPath(); X.moveTo(-2000, 2000); X.lineTo(-2000, GROUND); for (let x = 1000; x <= 3200; x += 40) X.lineTo(x, CRETE_NEAR_Y(x)); X.lineTo(3200, 2000); X.fill();
  X.strokeStyle = 'rgba(120,150,190,.14)'; X.lineWidth = 4; X.beginPath(); for (let x = 1000; x <= 3200; x += 40) X.lineTo(x, CRETE_NEAR_Y(x) + 2); X.stroke();   // moonlight on its crest
  X.fillStyle = '#1e2620'; P([[-2000, 912], [600, 906], [1000, 918], [1500, 930], [4000, 936], [4000, 972], [1500, 966], [1000, 960], [600, 958], [-2000, 966]]); X.fill();
  X.strokeStyle = 'rgba(160,170,190,.08)'; X.lineWidth = 3; for (let i = 0; i < 30; i++) { const x = -300 + rnd(i * 4.4) * 2400, y = 916 + rnd(i * 2.2) * 40; X.beginPath(); X.moveTo(x, y); X.lineTo(x + 18, y); X.stroke(); }   // ruts in the road
  grass(t, GROUND - 6, 170, '#1e2a22', 31);
  X.save(); X.strokeStyle = '#1e2a22'; X.lineWidth = 3; X.beginPath(); for (let i = 0; i < 90; i++) { const x = 1000 + rnd(i * 3 + 7) * 2200, y = CRETE_NEAR_Y(x) + 4 + rnd(i * 5) * 20, sw = Math.sin(tt * 1.8 + x * 0.01) * 6; X.moveTo(x, y); X.lineTo(x + sw, y - 14 - 10 * rnd(i)); } X.stroke(); X.restore();   // grass on the rise
  creteWall(t);
  for (let i = 0; i < CRETE_NEAR_PINES.length; i++) { const [x, h, fr, wk] = CRETE_NEAR_PINES[i]; if (!fr) creteBigPine(tt, x, CRETE_NEAR_Y(x), h, i, undefined, wk); }
  creteFlies(t, 14, 900, 620, 1500, 260, 5);
  creteShore(t);
  if (o.back) o.back(t); if (o.cast) o.cast(t);
  for (let i = 0; i < CRETE_NEAR_PINES.length; i++) { const [x, h, fr, wk] = CRETE_NEAR_PINES[i]; if (fr) creteBigPine(tt, x, CRETE_NEAR_Y(x), h, i, undefined, wk); }
  layer(1.2, () => { for (let i = 0; i < CRETE_FORE_PINES.length; i++) { const [x, h] = CRETE_FORE_PINES[i]; creteBigPine(tt, x, 1060, h, i + 7, '#070b09'); } });
  if (o.front) o.front(t);
};
// ---- the cave angle (o.view 'cave'): up on Mount Aegaeum at the cave mouth, the coast far below ----
const CRETE_HI_FAR_P = 0.6, CRETE_HI_LEDGE = 806, CRETE_HI_BED = { x: 1470, y: 778 }, CRETE_HI_TAG = { x: 1760, y: 470 };
const CRETE_HI_MOUTH = [[1290, 792], [1296, 640], [1330, 548], [1392, 492], [1462, 474], [1532, 496], [1592, 556], [1622, 650], [1628, 792]];
const CRETE_HI_ROADPTS = [[1180, 772], [1000, 724], [820, 690], [660, 672], [500, 664], [330, 668], [120, 684], [-200, 706]];
function CRETE_HI_ROAD(u) { const P0 = CRETE_HI_ROADPTS, f = clamp(u) * (P0.length - 1), i = Math.min(P0.length - 2, Math.floor(f)), k = f - i; return [lerp(P0[i][0], P0[i + 1][0], k), lerp(P0[i][1], P0[i + 1][1], k)]; }
function creteHigh(t, o) {
  const tt = twos(t), gl = o.glow ?? 1, fl = 0.82 + 0.18 * Math.sin(tt * 9.3) * Math.sin(tt * 3.7 + 1);
  skyGrad('#040714', '#0e1630', '#1e2c52', -200, 420); starsField(t, 200, 1, 23, -800, 3600, -600, 1000);
  layer(0.15, () => { const mx = 720, my = 270, g = X.createRadialGradient(mx, my, 20, mx, my, 190); g.addColorStop(0, 'rgba(220,230,255,.3)'); g.addColorStop(1, 'rgba(220,230,255,0)'); X.fillStyle = g; X.fillRect(mx - 220, my - 220, 440, 440);
    circ(mx, my, 40); X.fillStyle = '#e8ecf6'; X.fill(); circ(mx + 19, my - 10, 37); X.fillStyle = '#0f1734'; X.fill();
    const sp = (t * 0.17 + 0.4) % 1, sx = -200 + sp * 2600, sy = -80 + sp * 500; if (sp < 0.12) line(sx, sy, sx - 140, sy - 30, 3, 'rgba(255,255,240,.8)', 1 - sp / 0.12); });
  layer(0.3, () => { const g = X.createLinearGradient(0, 360, 0, 900); g.addColorStop(0, '#1e2c50'); g.addColorStop(1, '#0c1630'); X.fillStyle = g; X.fillRect(-2000, 360, 6000, 1400);   // the sea, the horizon high (we look down)
    for (let r = 0; r < 7; r++) { X.beginPath(); for (let x = -1500; x <= 3500; x += 50) X.lineTo(x, 372 + r * 22 + Math.sin(x * 0.012 + tt * 0.7 + r) * 2.5); X.lineWidth = 2; X.strokeStyle = `rgba(140,160,210,${0.24 - r * 0.025})`; X.stroke(); }
    for (let i = 0; i < 24; i++) { const y = 368 + rnd(i * 4) * 150, x = 760 + (rnd(i * 9) - 0.5) * (60 + (y - 360) * 1.3) + Math.sin(tt * 2 + i) * 5; line(x - 12, y, x + 12, y, 3, `rgba(230,236,255,${0.22 + 0.35 * Math.abs(Math.sin(tt * 1.7 + i))})`); } });
  layer(0.42, () => { X.fillStyle = '#121a2c'; P([[-900, 470], [-400, 380], [-120, 352], [160, 368], [380, 404], [520, 450], [520, 700], [-900, 700]]); X.fill(); });   // a far headland
  layer(CRETE_HI_FAR_P, () => {                                            // far below: the coast plain, Lyctus, the road
    X.fillStyle = '#162420'; X.beginPath(); X.moveTo(-900, 1300); X.lineTo(-900, 560); for (let x = -900; x <= 1500; x += 60) X.lineTo(x, 520 + Math.sin(x * 0.006) * 18 + (x > 700 ? (x - 700) * 0.12 : 0)); X.lineTo(1500, 1300); X.fill();
    X.beginPath(); for (let x = -900; x <= 1500; x += 30) X.lineTo(x, 518 + Math.sin(x * 0.006) * 18 + (x > 700 ? (x - 700) * 0.12 : 0) + Math.sin(x * 0.05 + tt * 1.4) * 1.5); X.lineWidth = 3; X.strokeStyle = `rgba(214,226,250,${0.3 + 0.15 * Math.sin(tt * 1.2)})`; X.stroke();   // surf on the far shore
    X.fillStyle = '#1c2c26'; for (let i = 0; i < 6; i++) { const x = -500 + i * 330 + rnd(i) * 80, y = 600 + rnd(i * 3) * 90; ell(x, y, 120 + 60 * rnd(i * 5), 22); X.fill(); }   // fields
    X.fillStyle = '#1a2a24'; P([[150, 650], [210, 600], [300, 578], [400, 584], [470, 620], [510, 652]]); X.fill();   // the town's hill
    for (let i = 0; i < 9; i++) { const x = 205 + i * 30 + rnd(i * 2) * 8, y = 612 - Math.sin((i + 0.5) / 9 * Math.PI) * 26 + rnd(i) * 6, w = 18 + rnd(i * 3) * 8, h = 12 + rnd(i * 5) * 5;
      X.fillStyle = '#7a7462'; X.fillRect(x - w / 2, y - h, w, h); X.fillStyle = '#4e483c'; X.fillRect(x - w / 2 - 1, y - h - 3, w + 2, 3);
      if (rnd(i * 7) > 0.3) { X.fillStyle = `rgba(255,196,110,${0.6 + 0.4 * Math.sin(tt * 2.4 + i * 1.7)})`; X.fillRect(x + 2, y - h + 4, 4, 4); } }
    for (let k = 0; k < 3; k++) { const ph = (tt * 0.35 + k / 3) % 1; circ(262 + Math.sin(ph * 5) * 5, 576 - ph * 40, 3 + ph * 5); X.fillStyle = `rgba(120,130,150,${0.3 * (1 - ph)})`; X.fill(); }   // chimney smoke
    X.lineWidth = 9; X.strokeStyle = '#3a443c'; X.lineCap = 'round'; X.lineJoin = 'round'; P(CRETE_HI_ROADPTS, false); X.stroke(); X.lineWidth = 3; X.strokeStyle = '#4e5a50'; X.stroke();   // the pale road
    for (let i = 0; i < 26; i++) { const x = -400 + rnd(i * 2.3 + 9) * 1700, y = 560 + rnd(i * 4.1) * 180; if (Math.abs(y - (CRETE_HI_ROAD(clamp((1180 - x) / 1380))[1])) < 16) continue; cretePine(tt, x, y, 16 + 10 * rnd(i), i, false); }   // far trees
    { const g = X.createRadialGradient(230, 612, 4, 230, 612, 70); g.addColorStop(0, 'rgba(255,190,110,.22)'); g.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = g; X.fillRect(160, 540, 140, 140); }   // the town's glow
    if (o.far) o.far(t);
  });
  layer(0.8, () => {                                                       // the wooded slope dropping away below the ledge
    X.fillStyle = '#121c17'; P([[480, 1300], [620, 1010], [800, 900], [980, 846], [1120, 830], [1400, 840], [2200, 860], [2200, 1300]]); X.fill();
    for (let i = 0; i < 34; i++) { const x = 560 + rnd(i * 1.9 + 2) * 900, top = 1010 - (x - 560) * 0.3, y = top + 30 + rnd(i * 2.9) * 300, h = 60 + rnd(i * 3.3) * 60; cretePine(tt, x, y, h, i + 3, i % 3 === 0); }
  });
  // the rock face with the cave, and the ledge in front of it (layer 1)
  X.fillStyle = '#232a24'; P([[1000, 1300], [1000, 820], [1040, 690], [1100, 560], [1170, 450], [1260, 360], [1380, 282], [1540, 228], [1740, 196], [2100, 170], [2100, 1300]]); X.fill();
  X.fillStyle = '#2c342c'; P([[1100, 560], [1170, 450], [1260, 360], [1380, 282], [1540, 228], [1500, 300], [1360, 380], [1240, 470], [1150, 590]]); X.fill();   // moonlight on the upper rock
  X.strokeStyle = '#161b17'; X.lineWidth = 5; for (const [a, b, c2, d] of [[1080, 700, 1180, 640], [1700, 300, 1820, 380], [1760, 560, 1880, 600], [1150, 420, 1230, 380], [1680, 680, 1760, 720]]) { X.beginPath(); X.moveTo(a, b); X.quadraticCurveTo((a + c2) / 2, b - 20, c2, d); X.stroke(); }   // cracks
  for (let i = 0; i < 9; i++) { const x = 1200 + i * 110 + rnd(i * 3) * 40, y = (x < 1540 ? lerp(450, 228, (x - 1170) / 370) : lerp(228, 170, (x - 1540) / 560)) + 14; cretePine(tt, x, y, 90 + 50 * rnd(i * 7), i + 11, true); }   // pines on top of the rock
  P(CRETE_HI_MOUTH); X.fillStyle = '#06070a'; X.fill();                    // the mouth
  if (gl > 0) { X.save(); P(CRETE_HI_MOUTH); X.clip();
    const g = X.createRadialGradient(1480, 720, 10, 1480, 720, 300); g.addColorStop(0, `rgba(255,178,96,${0.8 * gl * fl})`); g.addColorStop(0.5, `rgba(200,110,50,${0.42 * gl * fl})`); g.addColorStop(1, 'rgba(60,30,20,0)'); X.fillStyle = g; X.fillRect(1280, 460, 360, 340);
    X.strokeStyle = `rgba(30,18,12,${0.6})`; X.lineWidth = 6; X.beginPath(); X.moveTo(1330, 560); X.quadraticCurveTo(1420, 600, 1440, 700); X.moveTo(1600, 600); X.quadraticCurveTo(1540, 640, 1530, 740); X.stroke();   // inner rock ribs
    for (let i = 0; i < 6; i++) { const ph = (tt * 0.5 + i / 6) % 1, x = 1480 + Math.sin(i * 2.3 + ph * 4) * 30, y = 740 - ph * 220; circ(x, y, 2.2); X.fillStyle = `rgba(255,200,120,${0.8 * gl * (1 - ph)})`; X.fill(); }   // sparks rising from the fire further in
    X.restore(); }
  X.lineWidth = 6; X.strokeStyle = '#3a443a'; P(CRETE_HI_MOUTH, false); X.stroke();
  { const B = CRETE_HI_BED; ell(B.x, B.y, 96, 18); X.fillStyle = '#3e4a26'; X.fill(); ell(B.x, B.y - 4, 84, 13); X.fillStyle = '#5c6a32'; X.fill();   // the bed of moss and straw just inside the mouth
    X.strokeStyle = '#a89058'; X.lineWidth = 3; for (let i = 0; i < 12; i++) { const x = B.x - 76 + i * 14 + rnd(i) * 6; X.beginPath(); X.moveTo(x, B.y + 2); X.lineTo(x + 10 * (rnd(i * 3) - 0.5) + 6, B.y - 10 - 6 * rnd(i * 5)); X.stroke(); }
    if (gl > 0) { const g = X.createRadialGradient(B.x, B.y - 10, 4, B.x, B.y - 10, 120); g.addColorStop(0, `rgba(255,190,110,${0.35 * gl * fl})`); g.addColorStop(1, 'rgba(255,190,110,0)'); X.fillStyle = g; X.fillRect(B.x - 120, B.y - 130, 240, 170); } }
  X.fillStyle = '#2e362c'; P([[980, CRETE_HI_LEDGE + 2], [1290, CRETE_HI_LEDGE - 12], [1628, CRETE_HI_LEDGE - 12], [2100, CRETE_HI_LEDGE - 4], [2100, 900], [990, 880]]); X.fill();   // the ledge
  X.strokeStyle = '#4a5646'; X.lineWidth = 5; X.beginPath(); X.moveTo(980, CRETE_HI_LEDGE + 2); X.lineTo(1290, CRETE_HI_LEDGE - 12); X.lineTo(1628, CRETE_HI_LEDGE - 12); X.lineTo(2100, CRETE_HI_LEDGE - 4); X.stroke();
  { const g = X.createLinearGradient(0, 860, 0, 1100); g.addColorStop(0, '#1a221c'); g.addColorStop(1, '#0a0f0c'); X.fillStyle = g; P([[990, 880], [2100, 900], [2100, 1300], [960, 1300], [930, 1000]]); X.fill(); }   // the ledge's face, dropping away
  if (gl > 0) { X.save(); P([[1180, CRETE_HI_LEDGE - 8], [1760, CRETE_HI_LEDGE - 8], [1820, 900], [1120, 900]]); X.clip(); const g = X.createRadialGradient(1470, 800, 10, 1470, 800, 300); g.addColorStop(0, `rgba(255,170,90,${0.3 * gl * fl})`); g.addColorStop(1, 'rgba(255,170,90,0)'); X.fillStyle = g; X.fillRect(1170, 700, 660, 210); X.restore(); }   // the warm light spilling out onto the ledge
  X.fillStyle = '#3a5a2a'; for (let i = 0; i < 26; i++) { const x = 1000 + i * 42 + rnd(i * 5) * 20, y = (x < 1290 ? lerp(CRETE_HI_LEDGE + 2, CRETE_HI_LEDGE - 12, (x - 980) / 310) : CRETE_HI_LEDGE - 12) + 3; if (x > 1280 && x < 1640) continue; ell(x, y, 16 + 8 * rnd(i), 6); X.fill(); }   // moss tufts
  for (let i = 0; i < 7; i++) { const x = 1300 + i * 48 + rnd(i * 4) * 12, len = 50 + 50 * rnd(i * 6), sw = Math.sin(tt * 1.2 + i) * 8;   // roots hanging over the mouth, swaying
    X.strokeStyle = '#1a1410'; X.lineWidth = 4; X.beginPath(); const y0 = 486 + Math.abs(x - 1462) * 0.5 - 18; X.moveTo(x, y0); X.quadraticCurveTo(x + sw * 0.5, y0 + len * 0.5, x + sw, y0 + len); X.stroke(); }
  creteFlies(t, 12, 820, 600, 1100, 300, 9);
  if (o.back) o.back(t); if (o.cast) o.cast(t);
  layer(1.2, () => { const sw = Math.sin(tt * 1.1) * 10;                  // foreground boughs framing the bottom corners
    X.fillStyle = '#060a08'; P([[-200, 1300], [-200, 900], [60, 930 + sw * 0.3], [260, 990 + sw], [420, 1060 + sw], [300, 1120], [520, 1300]]); X.fill();
    for (let k = 0; k < 5; k++) { const x = 40 + k * 90, y = 960 + k * 26 + sw * (0.4 + k * 0.15); P([[x - 70, y + 30], [x, y - 24], [x + 70, y + 30], [x, y + 10]]); X.fill(); }
    P([[2200, 1300], [2200, 960], [2000, 1010 - sw * 0.5], [1880, 1080 - sw], [1960, 1300]]); X.fill(); });
  if (o.front) o.front(t);
}
// crete_cave (c5_versions, 26 Nov): every option below is off by default, so the old picture stays the same.
//   o.bed 0..1: a flat rock with a bed of straw at CAVE_BED (the baby lies on it: BABY(t, CAVE_BED.x, CAVE_BED.top - 14, s));
//   o.gaia {eyes, mouth, look, a 0..1 (how far her face stands out of the back wall)}: Gaia's face in the rock above the bed at CAVE_FACE;
//   o.outside 1: the cave seen from OUTSIDE instead (a wooded mountain at night, the sea far left, the lit cave mouth at CAVE_OUT, a path
//   up to it: CAVE_PATH(u) u 0..1 = [x, y, scale] from the foot of the path to the mouth); o.peak 0..1 (outside only: 0 = Hesiod's
//   Mount Aegaeum, one round summit; 1 = Apollodorus's Mount Dicte, between = the outline morphs).
//   Life inside at all times: the fire flickers and throws moving light on the walls, smoke curls up from it, drips fall from the
//   stalactites, embers rise. Outside: stars, the sea shimmers, trees sway, smoke and firelight from the mouth, an owl glides.
//   Landmarks: CAVE_MOUTH (the opening, right), the fire at x 620, CAVE_BED, CAVE_FACE; GROUND 880 (people stand y 880..1000).
//   (27 Nov, c5_versions round 2; all off by default) INSIDE: o.roots 1 (roots hang from the ceiling at CAVE_ROOTS, swaying, leaves at
//   their tips); o.bats {stir, fly} (times: bats roost under the root tips; from stir they twitch their wings, from fly they drop and
//   stream out through the mouth one after another); o.furnish 1 (a lived-in cave: a rock shelf with clay pots and herbs drying on
//   pegs above it (x 700..860), a small water jar left of the bed, a basket by the hearth, moss near the mouth); o.pines 1 (pines on the
//   hillside seen through the mouth, swaying); o.under(t) (a hook drawn just before the bed: people kneeling behind it); o.mouth(t) (a
//   hook drawn inside the mouth's clip: things seen outside). OUTSIDE: Mount Dicte (peak 1) is now one tall rocky summit (x ~1500)
//   with crags and a snow cap; o.peakAt(x) (a function 0..1 per world x: the redraw sweeping across; overrides o.peak); o.goats 1
//   (wild goats on Dicte's crags, leaping between ledges now and then; drawn where the local peak is Dicte); o.clouds 1 (clouds
//   sliding right over the moon); o.othrys 1 (far across the sea on the left, layer 0.25: the dark peak of Othrys with Kronos's hall on
//   top and one lit window; CAVE_OTHRYS). The moon sits at (760, 190) layer 0.2 (its light on the sea below it).
const CAVE_BED = { x: 900, y: 905, top: 862, w: 120 }, CAVE_FACE = { x: 960, y: 625, s: 0.4 }, CAVE_OUT = { x: 1420, y: 662 };
const CAVE_ROOTS = [[560, 250], [690, 170], [760, 300], [835, 220], [1010, 330], [1080, 250], [1150, 300], [1290, 200]];   // [x, length] hanging from the ceiling
const CAVE_OTHRYS = { x: 230, y: 708, layer: 0.25 };                // the far peak of Othrys (outside view; its window at about (236, 548))
function CAVE_PATH(u) { u = clamp(u); const k = [[760, 1010, 0.26], [1010, 905, 0.22], [1180, 810, 0.19], [1300, 740, 0.17], [CAVE_OUT.x - 10, CAVE_OUT.y + 30, 0.15]], f = u * (k.length - 1), i = Math.min(k.length - 2, Math.floor(f)), v = f - i;
  return [lerp(k[i][0], k[i + 1][0], v), lerp(k[i][1], k[i + 1][1], v), lerp(k[i][2], k[i + 1][2], v)]; }
function caveMountY(x, peak) {                                     // the mountain's outline at world x (outside view)
  const g = (c, w) => Math.exp(-((x - c) / w) * ((x - c) / w));
  const aeg = 1010 - 640 * g(1520, 520) - 120 * g(900, 300);
  const crag = (Math.abs(Math.sin(x * 0.043)) * 22 + Math.abs(Math.sin(x * 0.11 + 1.3)) * 10) * g(1500, 420);   // Dicte's broken, rocky edge
  const dic = 1010 - 760 * g(1500, 250) - 230 * g(1230, 210) - 140 * g(1780, 200) - 120 * g(880, 280) - crag;
  return lerp(aeg, dic, clamp(peak));
}
function caveCeilY(x) {                                            // the ceiling's lower edge at world x (inside view; the polygon below)
  const k = [[-2000, 140], [200, 90], [600, 150], [1100, 100], [1500, 180], [1900, 160], [4000, 200]];
  for (let i = 0; i < k.length - 1; i++) if (x <= k[i + 1][0]) return lerp(k[i][1], k[i + 1][1], (x - k[i][0]) / (k[i + 1][0] - k[i][0]));
  return 200;
}
function caveRootAt(t, i, u) {                                     // a point u 0..1 down root i (it sways about the ceiling)
  const [x, L] = CAVE_ROOTS[i], tt = twos(t), y0 = caveCeilY(x) - 6, sw = Math.sin(tt * 0.9 + i * 1.7) * 0.07 + Math.sin(tt * 2.3 + i) * 0.025, an = sw * u;
  return [x + Math.sin(an) * L * u + Math.sin(u * 5 + i) * 8 * u, y0 + Math.cos(an) * L * u];
}
function caveRoots(t) {
  const tt = twos(t);
  CAVE_ROOTS.forEach(([x, L], i) => {
    for (let k = 0; k < 6; k++) { const [x1, y1] = caveRootAt(t, i, k / 6), [x2, y2] = caveRootAt(t, i, (k + 1) / 6); line(x1, y1, x2, y2, 10 - k * 1.4, '#3a2c1e'); }
    for (const [u0, side, len] of [[0.35, -1, 0.3], [0.62, 1, 0.24]]) { const [bx, by] = caveRootAt(t, i, u0), ex = bx + side * len * L * 0.45 + Math.sin(tt * 1.3 + i) * 4, ey = by + len * L * 0.8;
      X.beginPath(); X.moveTo(bx, by); X.quadraticCurveTo(bx + side * 18, by + 26, ex, ey); X.lineWidth = 3; X.strokeStyle = '#3a2c1e'; X.lineCap = 'round'; X.stroke(); }
    const [tx, ty] = caveRootAt(t, i, 1);
    for (let k = 0; k < 4; k++) { ell(tx + (k - 1.5) * 7, ty - 4 + (k % 2) * 7, 7, 3.4, (k - 1.5) * 0.7 + Math.sin(tt * 2 + i + k) * 0.3); X.fillStyle = k % 2 ? '#4a6a30' : '#62803e'; X.fill(); }
  });
}
// a bat: hanging (folded, upside down; flap 0..1 = wings twitching open) or flying (flap -1..1 = the wing beat); s = size
function caveBat(x, y, s, flap, hang) {
  X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#16100c'; X.strokeStyle = '#6a4a30'; X.lineWidth = 1.6; X.lineJoin = 'round';
  if (hang) { line(0, -16, 0, -9, 2, '#16100c'); ell(0, 0, 6, 10); X.fill(); X.stroke();
    P([[-4, 8], [-6, 15], [-1, 10]]); X.fill(); P([[4, 8], [6, 15], [1, 10]]); X.fill();
    if (flap > 0) for (const k of [-1, 1]) { P([[0, -5], [k * (8 + 12 * flap), -9 + 5 * flap], [k * (6 + 9 * flap), 5], [0, 5]]); X.fill(); X.stroke(); } }
  else { for (const k of [-1, 1]) { P([[k * 3, -1], [k * 13, -11 * flap + 2], [k * 24, -7 * flap + 1], [k * 19, 4 - 2 * flap], [k * 12, 2], [k * 8, 5]]); X.fill(); X.stroke(); }
    ell(0, 0, 7, 5); X.fill(); P([[-4, -3], [-3, -9], [-1, -4]]); X.fill(); P([[4, -3], [3, -9], [1, -4]]); X.fill(); }
  X.restore();
}
function caveBats(t, b) {
  const tt = twos(t), roost = [2, 4, 6, 0, 3];
  roost.forEach((ri, i) => {
    const [rx, ry] = caveRootAt(t, ri, 1), f0 = (b.fly ?? 1e9) + i * 0.13, d = t - f0;
    if (d < 0) { const stir = t > (b.stir ?? 1e9) ? 0.5 + 0.5 * Math.sin(tt * 9 + i * 2) : 0; caveBat(rx + (i % 2 ? 9 : -9), ry + 14, 1.15, stir * (0.3 + 0.7 * (i % 2)), true); return; }
    if (d > 1.4) return;                                                                                   // out of the mouth into the night
    const u = clamp(d / 1.3), ex = 1700 + i * 60, ey = 320 + i * 40;
    const x = lerp(rx, ex, easeIn(u * 0.9 + 0.1 * u)), y = ry + 14 + Math.sin(u * Math.PI) * -60 + (ey - ry) * u + (1 - u) * 40 * Math.min(1, d * 6);
    caveBat(x, y, 1.15 + u * 0.3, Math.sin(tt * 26 + i * 1.3), false);
  });
}
// the lived-in cave (o.furnish): a rock shelf with pots, herbs drying on pegs, a water jar left of the bed, a basket by the hearth, moss
function caveFurnish(t) {
  const tt = twos(t);
  for (const [px, py, k] of [[730, 640, 0], [778, 646, 1]]) {                                             // herbs drying on pegs
    circ(px, py, 4); X.fillStyle = '#1a130d'; X.fill(); const sw = Math.sin(tt * 1.4 + k * 2) * 0.06;
    X.save(); X.translate(px, py + 2); X.rotate(sw); line(0, 0, 0, 14, 3, '#6a5a3a');
    for (let j = 0; j < 7; j++) { const a = (j - 3) * 0.17; ell(Math.sin(a) * 18, 24 + Math.cos(a) * 18, 4, 11, -a); X.fillStyle = ['#6a7a40', '#7a8a4a', '#5a6a36'][j % 3]; X.fill(); }
    X.restore(); }
  P([[690, 742], [868, 736], [876, 752], [700, 760]]); X.fillStyle = '#4a3c2e'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1e1610'; X.stroke();   // the rock shelf
  for (const [x, h, w, c] of [[718, 34, 15, '#9a5a32'], [752, 26, 13, '#7a6a50'], [790, 38, 16, '#b07a48'], [826, 18, 18, '#8a4a2a']]) {   // pots and a bowl on it
    const y = 739; if (h < 20) { X.beginPath(); X.ellipse(x, y - 4, w, h * 0.6, 0, 0, Math.PI); X.fillStyle = c; X.fill(); X.lineWidth = 3; X.strokeStyle = '#3a2414'; X.stroke(); line(x - w, y - 4, x + w, y - 4, 3, '#3a2414'); continue; }
    ell(x, y - h * 0.45, w, h * 0.45); X.fillStyle = c; X.fill(); X.lineWidth = 3; X.strokeStyle = '#3a2414'; X.stroke(); rr(x - w * 0.45, y - h - 4, w * 0.9, 9, 3); X.fill(); X.stroke(); }
  { const x = 748, y = 884; ell(x, y - 22, 20, 23); X.fillStyle = '#8a5030'; X.fill(); X.lineWidth = 3.5; X.strokeStyle = '#3a2010'; X.stroke(); rr(x - 9, y - 52, 18, 10, 3); X.fill(); X.stroke();   // a small water jar
    line(x - 14, y - 30, x + 14, y - 30, 2.5, '#c89060'); }
  { const x = 520, y = 896; X.beginPath(); X.moveTo(x - 30, y - 30); X.lineTo(x + 30, y - 30); X.lineTo(x + 22, y); X.lineTo(x - 22, y); X.closePath(); X.fillStyle = '#9a7a40'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#4a3418'; X.stroke();   // a basket
    for (let k = 1; k < 4; k++) line(x - 30 + k * 1.5, y - 30 + k * 7.5, x + 30 - k * 1.5, y - 30 + k * 7.5, 2, '#6a5228'); }
  X.fillStyle = '#3a4a24'; for (let i = 0; i < 9; i++) { ell(1230 + i * 34 + rnd(i * 2.7) * 20, GROUND + 6 + rnd(i * 4.1) * 10, 18 + rnd(i) * 12, 5, 0); X.fill(); }   // moss near the mouth
}
function caveOutside(t, o) {
  const tt = twos(t), pk = o.peak || 0, pkx = x => (o.peakAt ? clamp(o.peakAt(x)) : pk), my = x => caveMountY(x, pkx(x));
  skyGrad('#060a1c', '#121a36', '#1e2848'); starsField(t, 220, 1, 17);
  layer(0.2, () => { const mx = 760, mY = 190; const g = X.createRadialGradient(mx, mY, 30, mx, mY, 170); g.addColorStop(0, 'rgba(220,226,240,.22)'); g.addColorStop(1, 'rgba(220,226,240,0)'); X.fillStyle = g; X.fillRect(mx - 170, mY - 170, 340, 340);
    circ(mx, mY, 46); X.fillStyle = '#e8e4d0'; X.fill(); circ(mx + 16, mY - 8, 40); X.fillStyle = '#121a36'; X.fill();   // a thin moon with a soft halo
    if (o.clouds) for (let i = 0; i < 3; i++) { const cx = ((300 + i * 830 + t * 24) % 2500) - 300, cy = 150 + i * 46 + Math.sin(i * 2.1) * 20;   // clouds sliding right over it
      for (const [dx, dy, rx, ry] of [[0, 0, 110, 30], [-80, 10, 70, 22], [80, 8, 80, 24], [30, -18, 60, 24]]) { ell(cx + dx, cy + dy, rx, ry); X.fillStyle = '#26304e'; X.fill(); }
      for (const [dx, dy, rx] of [[0, 0, 110], [30, -18, 60]]) { X.beginPath(); X.ellipse(cx + dx, cy + dy, rx, dy ? 24 : 30, 0, Math.PI * 1.1, Math.PI * 1.9); X.lineWidth = 4; X.strokeStyle = 'rgba(120,136,180,.7)'; X.stroke(); } } });
  if (o.othrys) layer(CAVE_OTHRYS.layer, () => { const { x, y } = CAVE_OTHRYS, a = clamp(o.othrys);   // far across the sea: the dark peak of Othrys, one lit window
    X.save(); X.globalAlpha = a; X.fillStyle = '#0a0e1c'; P([[x - 230, y], [x - 120, y - 70], [x - 60, y - 120], [x - 20, y - 148], [x + 14, y - 140], [x + 60, y - 104], [x + 130, y - 52], [x + 240, y]]); X.fill();
    P([[x - 26, y - 146], [x - 26, y - 176], [x - 18, y - 176], [x - 18, y - 168], [x - 8, y - 168], [x - 8, y - 182], [x + 2, y - 182], [x + 2, y - 168], [x + 12, y - 168], [x + 12, y - 176], [x + 20, y - 176], [x + 20, y - 142]]); X.fill();   // the hall on top
    const wl = 0.85 + 0.15 * Math.sin(t * 1.3), g = X.createRadialGradient(x + 6, y - 160, 1, x + 6, y - 160, 34); g.addColorStop(0, `rgba(255,200,110,${0.5 * wl})`); g.addColorStop(1, 'rgba(255,200,110,0)'); X.fillStyle = g; X.fillRect(x - 30, y - 196, 72, 72);
    X.fillStyle = `rgba(255,214,140,${wl})`; X.fillRect(x + 3, y - 164, 6, 8); X.restore(); });
  layer(0.3, () => { X.fillStyle = '#16203a'; X.fillRect(-2000, 700, 6000, 1400);
    for (let r = 0; r < 5; r++) { X.beginPath(); for (let x = -1500; x <= 3500; x += 50) X.lineTo(x, 720 + r * 40 + Math.sin(x * 0.01 + t + r) * 4); X.lineWidth = 2; X.strokeStyle = 'rgba(140,160,200,.35)'; X.stroke(); }
    for (let i = 0; i < 9; i++) { const x = 650 + i * 22 + Math.sin(tt * 2 + i) * 6; line(x, 735 + i * 6, x + 30, 735 + i * 6, 3, 'rgba(232,228,208,.35)'); }   // the moon on the water
    if (o.othrys) { const ox = CAVE_OTHRYS.x + 6; for (let i = 0; i < 4; i++) line(ox - 6 + Math.sin(tt * 3 + i) * 3, 712 + i * 9, ox + 6 + Math.sin(tt * 3 + i) * 3, 712 + i * 9, 2, `rgba(255,210,130,${0.3 * clamp(o.othrys) * (1 - i * 0.2)})`); } });   // the window's light on the sea
  layer(0.55, () => { X.fillStyle = '#18221e'; P([[-800, 1100], [-300, 760], [200, 700], [600, 760], [900, 720], [1300, 780], [2800, 1100]]); X.fill(); });   // far hills
  // the mountain: its outline follows o.peak (or o.peakAt per x); Dicte's crags and snow
  X.fillStyle = '#1a2420'; X.beginPath(); X.moveTo(-800, 1200); for (let x = -800; x <= 2800; x += 10) X.lineTo(x, my(x)); X.lineTo(2800, 1200); X.fill();
  { const sk = pkx(1500); if (sk > 0.05) { X.save(); X.beginPath(); X.moveTo(-800, 1200); for (let x = -800; x <= 2800; x += 10) X.lineTo(x, my(x)); X.lineTo(2800, 1200); X.clip();
      X.strokeStyle = `rgba(70,84,80,${0.8 * sk})`; X.lineWidth = 4; X.lineCap = 'round';                // crags: rock faces below the summit
      for (const [x0, dy, l, a] of [[1380, 60, 70, 1.1], [1450, 40, 90, 1.3], [1540, 50, 80, 1.9], [1600, 90, 60, 1.7], [1300, 120, 60, 1.2], [1680, 130, 50, 1.9], [1230, 60, 50, 1.4]]) {
        if (pkx(x0) < 0.3) continue; const y0 = my(x0) + dy; line(x0, y0, x0 + Math.cos(a) * l, y0 + Math.sin(a) * l, 4, `rgba(70,84,80,${0.8 * pkx(x0)})`); line(x0 + 6, y0 + 4, x0 + 6 + Math.cos(a) * l * 0.6, y0 + 4 + Math.sin(a) * l * 0.6, 2.5, `rgba(120,130,130,${0.5 * pkx(x0)})`); }
      const sn = clamp((sk - 0.4) / 0.6); X.fillStyle = `rgba(214,222,236,${0.88 * sn})`; X.beginPath();       // the snow cap
      for (let x = 1360; x <= 1650; x += 10) X.lineTo(x, my(x) - 4); for (let x = 1650; x >= 1360; x -= 10) X.lineTo(x, my(x) + 18 + 60 * Math.exp(-(((x - 1500) / 90) ** 2)) + (x % 30 === 0 ? 14 : 0));
      X.closePath(); X.fill(); X.restore(); } }
  X.fillStyle = '#0e1612'; for (let i = 0; i < 46; i++) { const x = 760 + rnd(i * 1.7) * 1300, top = my(x), y = Math.max(top + 150, 520 + rnd(i * 3) * 420), sw = Math.sin(tt * 1.2 + i) * 4;   // woods on the slopes
    if (Math.hypot(x - CAVE_OUT.x, y - CAVE_OUT.y) < 110) continue; P([[x - 26, y + 40], [x + sw, y - 50], [x + 26, y + 40]]); X.fill(); }
  if (o.goats) for (let i = 0; i < 3; i++) {                                                               // wild goats on Dicte's crags
    const A = [[1235, 70], [1625, 72], [1762, 96]][i], B = [[1300, 118], [1700, 66], [1820, 140]][i];
    if (Math.min(pkx(A[0]), pkx(B[0])) < 0.9) continue;
    const per = 3.1 + i * 0.7, ph = (t / per + i * 0.37) % 2, jump = ph % 1 < 0.16 ? (ph % 1) / 0.16 : -1, atB = ph >= 1;
    const P0 = atB ? B : A, P1 = atB ? A : B, u = jump < 0 ? 1 : ease(jump), gx = lerp(P0[0], P1[0], u), gy = lerp(my(P0[0]) + P0[1], my(P1[0]) + P1[1], u) - (jump < 0 ? 0 : Math.sin(jump * Math.PI) * 26);
    const f = (jump < 0 ? (atB ? B[0] - A[0] : A[0] - B[0]) : P1[0] - P0[0]) > 0 ? 1 : -1;
    caveGoat(gx, gy, 0.55, f, jump >= 0, tt + i);
  }
  // the cave mouth: dark rock lip, firelight inside, smoke curling out
  const fl = 0.8 + 0.2 * Math.sin(tt * 11) * Math.sin(tt * 4.3), c = CAVE_OUT;
  { const g = X.createRadialGradient(c.x, c.y, 10, c.x, c.y, 260); g.addColorStop(0, `rgba(255,170,80,${0.35 * fl})`); g.addColorStop(1, 'rgba(255,170,80,0)'); X.fillStyle = g; X.fillRect(c.x - 270, c.y - 270, 540, 540); }
  ell(c.x, c.y, 74, 56); X.fillStyle = '#2a1a10'; X.fill(); ell(c.x, c.y + 10, 58, 40); X.fillStyle = `rgb(${Math.round(150 + 80 * fl)},${Math.round(80 + 40 * fl)},30)`; X.fill();
  X.lineWidth = 8; X.strokeStyle = '#0a100c'; ell(c.x, c.y, 74, 56); X.stroke();
  for (let k = 0; k < 6; k++) { const ph = (tt * 0.35 + k / 6) % 1; circ(c.x - 10 + Math.sin(ph * 5 + k) * 22 + ph * 40, c.y - 60 - ph * 260, 14 + ph * 30); X.fillStyle = `rgba(120,120,130,${0.28 * (1 - ph)})`; X.fill(); }
  // the path up to it, the near ground and grass
  X.lineWidth = 16; X.strokeStyle = '#2a3228'; X.lineCap = 'round'; X.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y] = CAVE_PATH(i / 30); i ? X.lineTo(x, y) : X.moveTo(x, y); } X.stroke();
  X.fillStyle = '#121a16'; P([[-800, 1200], [-800, 960], [400, 950], [900, 1000], [2800, 990], [2800, 1200]]); X.fill(); grass(t, 950, 120, '#1e2a22', 31, -600, 3200);
  layer(0.4, () => { const ox = 300 + Math.sin(tt * 0.3) * 200, oy = 330 + Math.sin(tt * 0.9) * 30, wb = Math.sin(tt * 3) * 6; X.fillStyle = '#2a2a30'; ell(ox, oy, 18, 7); X.fill();   // an owl gliding
    P([[ox - 4, oy], [ox - 30, oy - 6 + wb], [ox - 12, oy + 3]]); X.fill(); P([[ox + 4, oy], [ox + 30, oy - 6 + wb], [ox + 12, oy + 3]]); X.fill(); });
  for (let i = 0; i < 7; i++) { const x = 900 + ((rnd(i) * 900 + tt * 14) % 900), y = 820 + Math.sin(tt * 1.4 + i * 2) * 50 + rnd(i * 5) * 120, a = 0.5 + 0.5 * Math.sin(tt * 3 + i * 1.7); circ(x, y, 3); X.fillStyle = `rgba(230,240,140,${a})`; X.fill(); }   // fireflies
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
}
// a wild goat (side view, size s, facing f), moonlit grey-tan; mid-leap: legs tucked
function caveGoat(x, y, s, f, leap, ph) {
  X.save(); X.translate(x, y); X.scale(f * s, s); X.lineCap = 'round'; X.lineJoin = 'round'; const col = '#8a8070', ol = '#2a2620';
  if (leap) { line(-14, -14, -24, -6, 4, ol); line(14, -14, 24, -8, 4, ol); }
  else for (const lx of [-14, -8, 10, 16]) line(lx, -14, lx + Math.sin(ph * 3 + lx) * 1.5, 0, 4, ol);
  ell(0, -20, 22, 10); X.fillStyle = col; X.fill(); X.lineWidth = 3; X.strokeStyle = ol; X.stroke();
  line(16, -26, 24, -38, 7, col); ell(28, -40, 8, 5, 0.4); X.fill(); X.stroke();                          // neck and head
  X.beginPath(); X.moveTo(24, -44); X.quadraticCurveTo(14, -58, 8, -46); X.lineWidth = 3; X.strokeStyle = ol; X.stroke();   // a curved horn
  line(30, -36, 31, -31, 2.5, ol); line(-21, -24, -26, -28, 3, ol);                                      // the beard and the tail
  X.restore();
}
PLACES.crete_cave = function (t, o = {}) {
  if (o.outside) return caveOutside(t, o);
  const fire = o.fire ?? 1, tt = twos(t), sea = o.season || 0, fl = 1 + 0.15 * Math.sin(tt * 12) + 0.1 * Math.sin(tt * 7.7);
  X.fillStyle = '#2a2018'; X.fillRect(-2000, -1200, 6000, 3400);
  X.fillStyle = '#231a13'; for (let i = 0; i < 14; i++) { const x = rnd(i * 4.1) * 2100 - 90, y = 240 + rnd(i * 2.3) * 560; ell(x, y, 90 + 80 * rnd(i), 40 + 30 * rnd(i * 5), rnd(i) - 0.5); X.fill(); }   // the rough back wall
  X.lineWidth = 4; X.strokeStyle = '#1a130d'; for (let i = 0; i < 9; i++) { const x = rnd(i * 6.3) * 1900, y = 280 + rnd(i * 1.9) * 480; X.beginPath(); X.moveTo(x, y); X.lineTo(x + 20, y + 40); X.lineTo(x + 6, y + 80); X.lineTo(x + 26, y + 120); X.stroke(); }
  if (o.gaia) { const ga = clamp(o.gaia.a ?? 1); if (ga > 0) { X.save(); X.globalAlpha = 0.85 * ga; const s = CAVE_FACE.s * (0.92 + 0.08 * ga); GAIA_FACE(t, CAVE_FACE.x, CAVE_FACE.y, s, { kind: 'rock', dark: 0.45, ...o.gaia }); X.restore(); } }
  X.save(); ell(CAVE_MOUTH.x, CAVE_MOUTH.y, 300, 360); X.clip(); skyGrad(mixC('#0a1028', '#1a2038', sea), mixC('#18244a', '#5a6a8a', sea), mixC('#2a3a5a', '#c8d0e0', sea), 200, 900); starsField(t, 40, 1, 23, 1200, 600, 200, 700);
    X.fillStyle = mixC('#1a2a1a', '#d8dce8', sea); ell(CAVE_MOUTH.x, 900, 500, 160); X.fill();
    if (o.pines) { X.fillStyle = mixC('#0e1612', '#8a96a8', sea); for (let i = 0; i < 6; i++) { const x = 1290 + i * 92 + rnd(i * 3.3) * 30, y = 790 + rnd(i * 1.9) * 30, h = 150 + rnd(i * 5.1) * 90, sw = Math.sin(tt * 1.1 + i * 1.3) * 5;   // pines on the hillside outside
      P([[x - 34, y], [x - 6 + sw * 0.4, y - h * 0.5], [x - 22 + sw * 0.6, y - h * 0.48], [x + sw, y - h], [x + 22 + sw * 0.6, y - h * 0.48], [x + 6 + sw * 0.4, y - h * 0.5], [x + 34, y]]); X.fill(); } }
    if (o.mouth) o.mouth(t);
    X.restore();
  X.lineWidth = 14; X.strokeStyle = '#1e1610'; ell(CAVE_MOUTH.x, CAVE_MOUTH.y, 300, 360); X.stroke();        // the mouth's rock lip
  X.fillStyle = '#3a2e22'; P([[-2000, -1200], [4000, -1200], [4000, 200], [1900, 160], [1500, 180], [1100, 100], [600, 150], [200, 90], [-2000, 140]]); X.fill();
  for (let i = 0; i < 8; i++) { const x = 100 + i * 240; P([[x - 30, 120], [x, 200 + rnd(i) * 80], [x + 30, 120]]); X.fill(); }                    // stalactites
  if (o.roots) caveRoots(t);
  if (o.bats) caveBats(t, o.bats);
  for (let i = 0; i < 8; i++) { const x = 100 + i * 240, y0 = 200 + rnd(i) * 80, ph = (tt * 0.6 + rnd(i * 9)) % 1.6; if (ph < 1) { ell(x, y0 + 4 + ph * ph * (GROUND - y0 - 10), 4, 7); X.fillStyle = 'rgba(170,200,220,.75)'; X.fill(); } }   // drips
  X.fillStyle = '#3e3226'; X.fillRect(-2000, GROUND, 6000, 2000);
  X.fillStyle = '#4a3c2e'; for (let i = 0; i < 18; i++) { ell(rnd(i * 3.3) * 2000 - 40, GROUND + 30 + rnd(i * 7.7) * 160, 26 + 20 * rnd(i), 8, 0); X.fill(); }   // pebbles on the floor
  if (o.furnish) caveFurnish(t);
  if (fire > 0) { const fx = 620, fy = GROUND - 6;
    const g = X.createRadialGradient(fx, fy - 40, 10, fx, fy - 40, 700 * fire * (0.97 + 0.03 * fl)); g.addColorStop(0, 'rgba(255,170,80,.5)'); g.addColorStop(1, 'rgba(255,170,80,0)'); X.fillStyle = g; X.fillRect(fx - 720, fy - 760, 1440, 1440);
    ell(fx, fy + 8, 64, 12); X.fillStyle = '#2a221c'; X.fill();                                  // the ash bed
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI; ell(fx + Math.cos(a) * 62, fy + 10 + Math.sin(a) * 6, 16, 10); X.fillStyle = '#5a4c40'; X.fill(); }   // a ring of hearth stones
    for (let k = 0; k < 4; k++) line(fx - 50 + k * 30, fy + 4, fx + 50 - k * 30, fy - 14, 10, '#4a2e1a');
    P([[fx - 40, fy], [fx - 18 * fl, fy - 70 * fl], [fx, fy - 110 * fl], [fx + 22 * fl, fy - 60 * fl], [fx + 40, fy]]); X.fillStyle = '#ff9a3a'; X.fill(); P([[fx - 18, fy], [fx, fy - 60 * fl], [fx + 18, fy]]); X.fillStyle = '#ffe8a0'; X.fill();
    for (let k = 0; k < 5; k++) { const ph = (tt * 0.3 + k / 5) % 1; circ(fx + Math.sin(ph * 6 + k) * 20, fy - 130 - ph * 420, 16 + ph * 34); X.fillStyle = `rgba(110,100,95,${0.22 * (1 - ph)})`; X.fill(); }   // smoke
    dust(t, 14, 'rgba(255,190,90,.8)', fx - 80, fy - 300, 160, 280, 30, 29); }
  if (o.under) o.under(t);
  if (o.bed) { const b = CAVE_BED; X.save(); X.globalAlpha = clamp(o.bed);
    P([[b.x - b.w, b.y + 10], [b.x - b.w + 14, b.top + 8], [b.x - b.w + 40, b.top], [b.x + b.w - 30, b.top], [b.x + b.w - 6, b.top + 12], [b.x + b.w, b.y + 10]]); X.fillStyle = '#5a4e44'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#2a221c'; X.stroke();
    X.lineWidth = 3; X.strokeStyle = '#d8b860'; X.beginPath(); for (let i = 0; i < 30; i++) { const x = b.x - b.w + 20 + rnd(i * 2.2) * (b.w * 2 - 40), y = b.top + 2 - rnd(i * 3.1) * 12; X.moveTo(x, y); X.lineTo(x + (rnd(i) - 0.5) * 40, y - 6 + rnd(i * 5) * 8); } X.stroke();
    X.restore(); }
  if (fire > 0) { X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = `rgba(255,150,60,${0.04 + 0.03 * Math.sin(tt * 9)})`; X.fillRect(-2000, -1200, 6000, 3400); X.restore(); }   // the firelight breathes on everything
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
};

// ---------- Delphi (owner c5_delphi; round 2, 27 Nov: twin cliffs, wind in the grass, real eagles, the gulf, a high view, the later age) ----------
// EYE LEVEL (the default view): a high ledge on the slope under Parnassus in bright day. The near slope climbs from the bottom left to
// the ledge (x 1000..1380, y ~800) where the stone stands at DELPHI_STONE; a gnarled olive tree on the slope at DELPHI_OLIVE; right of
// the ledge the ground drops away and far below lies the valley (layer DELPHI_VALLEY_P: olive groves, fields, the river, the path, a
// shepherd and his sheep, people walking). Behind the ledge rise the twin pale cliffs of Parnassus (layer 0.5) with a dark cleft and a
// thin falling spring between them, right above the stone; snowy summits behind (layer 0.25); the gulf far off on the right (layer 0.3).
// Two eagles circle in front of the cliffs (spread wings, a few beats now and then), clouds slide past the cliffs, the grass waves in
// gusts that run across the slope, seeds blow. Options: stone 0..1 (the place draws the stone at DELPHI_STONE; scenes may draw it
// themselves with delphiStone), glint, horizon px (+ low angle: the far layers sink so what stands on the ledge rises against the sky),
// fore 0..1 (tall grass close to the camera along the ledge's lip, for the low angle), eagles 0..1 (default 1), sky { t (the clock the
// clouds run on, for a time-lapse), night 0..1, sun [x, y] (layer 0.08) }, later { u 0..1 } (the later age, built up as u grows: a small
// stone shrine round the stone (paving, a curved niche wall behind it with wool tufts and a lamp on its coping), the path paved,
// cypresses grown), valley(t) hook (drawn inside the valley layer instead of the default walkers; DELPHI_STATE.hz * 0.6 is its shift).
// HIGH (o.view 'high'): from above the stone looking down into the valley: the ledge in the near lower left (its lip runs from
// (-400, 620) to (900, 1200)), the stone's spot DELPHI_HIGH_STONE on it near the lip; the valley floor fills the rest (layer
// DELPHI_HIGH_P: fields, olive groves, the river, the path winding to the ledge's foot, a farm hut with smoke; DELPHI_HIGH_PATH(x) = the
// path's middle line, people stand on it), the gulf and far mountains at the top, eagles gliding BELOW the camera. o.people(t) hook
// inside the valley layer; back/cast/front as everywhere (the stone is drawn by the scene in cast).
// delphiStone(t, x, base, o) draws THE stone (c5_stone's grey stone: same outline, colour, cracks and speckles; c5s_stoneShape when it is
// loaded, else a copy): upright on its base point (x, base); o.s size (default DELPHI_STONE_S 0.7 = c5_stone's), k 0..1 how much shows
// above the ground, rot radians (about the base point), lie 1 (lying on its side), glint 0..1, oil 0..1 (wet with oil: darker, glossy),
// oilRun 0..1 (drips running down), wool 0..1 (a tuft of wool on its top), dim 0..1. Returns { top: [x, y] } (its top, world px).
const DELPHI_PEAK = { x: 1600, y: 200, p: 0.25 }, DELPHI_VALLEY_P = 0.7, DELPHI_STONE_S = 0.7, DELPHI_OLIVE = { x: 860 };
const DELPHI_STONE_R = { w: 25 * DELPHI_STONE_S, h: 57.5 * DELPHI_STONE_S };   // half width / half height of the upright stone (default size)
const DELPHI_SHOULDER = { x: 1400, y: 430, p: 0.5 };                             // a point on the east cliff's face (layer 0.5), for the MOUNT PARNASSUS tag
const DELPHI_STATE = { hz: 0 };
const DELPHI_HIGH_P = 0.75, DELPHI_HIGH_STONE = { x: 360, y: 905, s: 0.42 };
function DELPHI_GROUND_Y(x) {                                       // the near ground line people walk on at world x
  if (x <= 1000) return 800 + (1000 - x) * 0.46 + 5 * Math.sin((1000 - x) * 0.03) * clamp((1000 - x) / 60);
  if (x <= 1380) return 800 + 4 * Math.sin((x - 1000) * 0.0165);
  return 800 + Math.pow((x - 1380) / 100, 1.8) * 70;
}
function DELPHI_HIGH_PATH(x) { return 705 + 0.00022 * (x - 1250) * (x - 1250) - 0.06 * (x - 1250) + 14 * Math.sin(x * 0.006); }   // the valley path (high view)

// ---- the stone ----
function delphiStoneShape() {
  if (typeof c5s_stoneShape === 'function') return c5s_stoneShape();
  P([[-52, -4], [-47, -17], [-30, -24], [-6, -25], [14, -23], [30, -25], [46, -24], [58, -14], [63, 0], [57, 14], [42, 21], [22, 23], [0, 25], [-22, 23], [-41, 18], [-51, 9]]);
}
function delphiStone(t, x, base, o = {}) {
  const k = o.k ?? 1; if (k <= 0) return { top: [x, base] };
  const s = o.s ?? DELPHI_STONE_S, lie = o.lie ? 1 : 0, oil = o.oil || 0, dim = o.dim || 0, Hs = lie ? 50 : 115, W2 = lie ? 58 : 25, sink = (1 - k) * Hs;
  const tone = c => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
  const shapeT = () => { if (lie) X.translate(-5, -25); else { X.translate(0, -52); X.rotate(-Math.PI / 2); } };   // shape frame -> the stone's own frame (base at 0, top at -Hs)
  const shape = () => { X.save(); shapeT(); delphiStoneShape(); X.restore(); };
  X.save(); X.translate(x, base); X.rotate(o.rot || 0); X.scale(s, s); X.lineJoin = 'round';
  if (sink > 0) { X.beginPath(); X.rect(-300, -600, 600, 600); X.clip(); }                             // the part in the ground is hidden
  X.translate(0, sink);
  shape(); X.fillStyle = tone('#9c9a94'); X.fill();
  X.save(); shape(); X.clip();
  ell(W2 * 0.3, -Hs * 0.74, W2 * 0.62, Hs * 0.3, 0.35); X.fillStyle = 'rgba(255,255,245,.3)'; X.fill();           // the lit upper right (sun high right)
  ell(-W2 * 0.75, -Hs * 0.36, W2 * 0.7, Hs * 0.6); X.fillStyle = 'rgba(40,40,52,.24)'; X.fill();                // the shade side
  ell(0, -Hs * 0.04, W2 * 1.3, Hs * 0.1); X.fillStyle = 'rgba(40,36,30,.28)'; X.fill();                          // dark where it meets the ground
  if (oil > 0) { X.fillStyle = `rgba(92,70,24,${0.3 * oil})`; X.fillRect(-W2 * 2, -Hs * 1.2, W2 * 4, Hs * 1.4);   // wet with oil: darker, golden
    X.globalAlpha = oil; line(W2 * 0.42, -Hs * 0.92, W2 * 0.62, -Hs * 0.3, 7, 'rgba(255,252,236,.75)', oil); line(W2 * 0.12, -Hs * 0.86, W2 * 0.2, -Hs * 0.5, 4, 'rgba(255,252,236,.55)', oil);   // (line() sets its own alpha: pass it)
    line(-W2 * 0.5, -Hs * 0.7, -W2 * 0.55, -Hs * 0.4, 3, 'rgba(255,240,200,.35)', oil); X.globalAlpha = 1; }
  X.restore();
  X.save(); shapeT();                                                                                        // c5_stone's cracks and speckles (shape frame)
  X.lineWidth = 3; X.strokeStyle = tone('#4a4a46'); X.beginPath(); X.moveTo(-20, -20); X.lineTo(-10, -6); X.lineTo(-16, 10); X.moveTo(26, -20); X.lineTo(34, -4); X.lineTo(30, 8); X.moveTo(46, 6); X.lineTo(54, 14); X.stroke();
  for (const [px, py, r] of [[6, 10, 4], [-34, 4, 3.5], [40, -8, 3], [-4, -14, 2.5], [18, 16, 2.5]]) { circ(px, py, r); X.fillStyle = tone('#6a6a66'); X.fill(); }
  X.restore();
  shape(); X.lineWidth = 4.5; X.strokeStyle = tone('#3a3a38'); X.stroke();
  const run = o.oilRun ?? oil;
  if (oil > 0 && run > 0) for (const [dx, len, w] of [[-8, 0.55, 5], [9, 0.8, 4], [17, 0.4, 3.5]]) {          // oil drips running down from the top
    const x0 = dx, y0 = -Hs * 0.97 + Math.abs(dx) * 0.5, y1 = y0 + Hs * len * run;
    line(x0, y0, x0 + dx * 0.15, y1, w, `rgba(214,170,64,${0.85 * oil})`); circ(x0 + dx * 0.15, y1 + 1, w * 0.75); X.fillStyle = `rgba(232,196,90,${0.9 * oil})`; X.fill();
    circ(x0 + dx * 0.15 - 1, y1 - 1, w * 0.3); X.fillStyle = `rgba(255,250,230,${oil})`; X.fill(); }
  const wool = o.wool || 0;
  if (wool > 0) { const ws = Math.min(pop(wool * 0.3), 1.1); X.save(); X.translate(2, -Hs * 0.99); X.scale(ws, ws);
    for (const [px, py, r] of [[-12, 0, 10], [0, -6, 12], [12, -1, 10], [-4, 4, 9], [8, 5, 8]]) { circ(px, py, r); X.fillStyle = '#f6f2e8'; X.fill(); X.lineWidth = 2.5; X.strokeStyle = '#a8a294'; X.stroke(); }
    X.restore(); }
  const g = o.glint || 0;
  if (g > 0) { const gx = W2 * 0.3, gy = -Hs * 0.95, gr = X.createRadialGradient(gx, gy, 2, gx, gy, 110); gr.addColorStop(0, `rgba(255,250,220,${0.8 * g})`); gr.addColorStop(1, 'rgba(255,240,200,0)');
    X.fillStyle = gr; circ(gx, gy, 110); X.fill();
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + t * 0.6, L = (20 + 36 * g) * (i % 2 ? 0.6 : 1); line(gx, gy, gx + Math.cos(a) * L, gy + Math.sin(a) * L, 4, `rgba(255,255,235,${g})`); } }
  X.restore();
  const [tx, ty] = [x + Math.sin(o.rot || 0) * (Hs - sink) * s, base - Math.cos(o.rot || 0) * (Hs - sink) * s];
  return { top: [tx, ty] };
}

// ---- life and props ----
function delphiCloud(x, y, k, a) {                                  // a puffy day cloud with a soft blue-grey underside
  X.fillStyle = `rgba(206,216,234,${a * 0.85})`; ell(x + 6 * k, y + 14 * k, 160 * k, 20 * k); X.fill();
  X.fillStyle = `rgba(255,255,255,${a})`; ell(x, y, 170 * k, 32 * k); X.fill(); ell(x - 64 * k, y - 18 * k, 84 * k, 30 * k); X.fill(); ell(x + 54 * k, y - 24 * k, 96 * k, 36 * k); X.fill(); ell(x + 4 * k, y - 34 * k, 60 * k, 28 * k); X.fill();
}
function delphiWisp(x, y, k, a) { X.fillStyle = `rgba(255,255,255,${a * 0.55})`; ell(x, y, 260 * k, 22 * k); X.fill(); ell(x - 120 * k, y + 8 * k, 130 * k, 14 * k); X.fill(); ell(x + 140 * k, y - 6 * k, 150 * k, 16 * k); X.fill(); }
// an eagle seen from below with its wings spread: broad brown wings with fingered tips, a paler band under them, a fanned tail, a pale
// head and a yellow hooked beak; flap -1..1 (+ = wings up), bank radians; dir +1 / -1 (which way the head points)
function delphiEagle(x, y, s, flap, bank = 0, dir = 1, a = 1) {
  X.save(); X.globalAlpha = a; X.translate(x, y); X.rotate(bank + dir * 0.18); X.scale(s, s); X.lineJoin = 'round';
  const lift = flap * 16;
  for (const k of [-1, 1]) {
    P([[k * 6, -8], [k * 30, -14 - lift * 0.5], [k * 58, -14 - lift], [k * 80, -8 - lift * 1.3], [k * 84, -4 - lift * 1.35], [k * 74, 4 - lift * 1.1], [k * 50, 10 - lift * 0.6], [k * 26, 12 - lift * 0.2], [k * 6, 8]]);
    X.fillStyle = '#4a3424'; X.fill(); X.lineWidth = 2.5; X.strokeStyle = '#26180e'; X.stroke();
    P([[k * 10, -4], [k * 52, -10 - lift * 0.9], [k * 60, -4 - lift * 0.9], [k * 14, 2]]); X.fillStyle = '#7a5a3a'; X.fill();      // the paler band under the wing
    for (let f = 0; f < 4; f++) { const fx = k * (70 + f * 4), fy = -10 - lift * 1.25 + f * 5; line(fx, fy, fx + k * 16, fy - 2 + f * 2, 4, '#2a1c12', a); }   // the fingered wing tip
  }
  P([[-7, 10], [-14, 30], [0, 34], [14, 30], [7, 10]]); X.fillStyle = '#5a4030'; X.fill(); X.lineWidth = 2.5; X.strokeStyle = '#26180e'; X.stroke();   // the fanned tail
  ell(0, 0, 9, 17); X.fillStyle = '#3e2a1c'; X.fill();                                                    // body
  circ(0, -20, 7.5); X.fillStyle = '#e6d2a0'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#7a6440'; X.stroke();   // the pale head
  P([[-3, -26], [0, -33], [4, -27]]); X.fillStyle = '#e8b830'; X.fill();                                   // the hooked beak
  X.restore();
}
// a sheep on (x, y): a woolly cloud body, dark face, ears and legs; o.flip (faces left), head 'down' (grazing) | 'up', run 0..1 (legs
// trot), lift px (a hop), a alpha
function delphiSheep(t, x, y, s, o = {}) {
  const tt = twos(t), f = o.flip ? -1 : 1, run = o.run || 0, hop = o.lift || 0;
  X.save(); X.globalAlpha = o.a ?? 1; X.translate(x, y - hop); X.scale(f * s, s); X.lineCap = 'round';
  ell(0, hop / s + 3, 34, 5); X.fillStyle = 'rgba(0,0,0,.18)'; X.fill();
  for (const [lx, ph] of [[-20, 0], [-12, Math.PI], [14, Math.PI / 2], [22, Math.PI * 1.5]]) { const sw = run ? Math.sin(tt * 16 + ph) * 9 * run : 0; line(lx, -12, lx + sw, 0, 5, '#2e2a26', o.a ?? 1); }
  ell(0, -22, 30, 17); X.fillStyle = '#efe9dc'; X.fill();
  for (const [bx, by, r] of [[-22, -30, 10], [-10, -36, 11], [4, -37, 11], [17, -33, 10], [26, -24, 8], [-28, -20, 8]]) { circ(bx, by, r); X.fill(); }
  X.lineWidth = 2.6; X.strokeStyle = '#8f887a'; ell(0, -22, 30, 17); X.stroke();
  const down = o.head === 'down', hx = 30, hy = down ? -10 : -30;
  ell(hx, hy, 9, 7, down ? 0.9 : 0.3); X.fillStyle = '#3a332e'; X.fill(); ell(hx - 5, hy - 5, 6, 3, -0.6); X.fill();   // face, ear
  if (!down) { circ(hx + 3, hy - 2, 1.6); X.fillStyle = '#f0e6d0'; X.fill(); }
  X.restore();
}
// waving grass: n blades along x0..x1 on the line yAt(x) + 0..dy, heights h0..h1, colours cols; a gust runs right across the slope
function delphiGrass(t, n, seed, x0, x1, yAt, dy, h0, h1, cols, lw = 3) {
  const tt = twos(t); X.save(); X.lineCap = 'round';
  for (let c = 0; c < cols.length; c++) { X.strokeStyle = cols[c]; X.lineWidth = lw; X.beginPath();
    for (let i = c; i < n; i += cols.length) { const x = x0 + rnd(i * 3.1 + seed) * (x1 - x0), y = yAt(x) + rnd(i * 5.7 + seed) * dy, h = h0 + (h1 - h0) * rnd(i * 7.3 + seed);
      const g = 0.5 + 0.5 * Math.sin(tt * 2.2 - x * 0.006 + rnd(i * 2.3) * 0.8), lean = 0.08 + 0.46 * g + (rnd(i * 9.1 + seed) - 0.5) * 0.35;
      X.moveTo(x, y); X.quadraticCurveTo(x + Math.sin(lean * 0.35) * h * 0.5, y - h * 0.55, x + Math.sin(lean) * h, y - Math.cos(lean) * h); }
    X.stroke(); }
  X.restore();
}
function delphiFlowers(t, n, seed, x0, x1, yAt, dy, s = 1) {          // small wild flowers nodding in the wind
  const tt = twos(t), cols = ['#f2d24a', '#f4f0e6', '#b07ac8', '#e8885a'];
  for (let i = 0; i < n; i++) { const x = x0 + rnd(i * 4.3 + seed) * (x1 - x0), y = yAt(x) + rnd(i * 6.1 + seed) * dy, h = (12 + 10 * rnd(i * 2.9)) * s, sw = (3 + 5 * (0.5 + 0.5 * Math.sin(tt * 2.2 - x * 0.006))) * s;
    line(x, y, x + sw, y - h, 2 * s, '#6a7a3a'); circ(x + sw, y - h, 3.6 * s); X.fillStyle = cols[i % 4]; X.fill(); }
}
function delphiShrub(t, x, y, s, seed) {                              // a clump of dark maquis, its top stirring
  const tt = twos(t), sw = Math.sin(tt * 2.2 - x * 0.006) * 3 * s;
  for (const [dx, dy, r, c] of [[-26, -10, 20, '#56683a'], [24, -12, 22, '#56683a'], [0, -22, 26, '#61753f'], [-8, -34, 16, '#71864a'], [14, -32, 15, '#71864a']]) { circ(x + (dx + (dy < -20 ? sw : 0)) * s, y + dy * s, r * s); X.fillStyle = c; X.fill(); }
}
function delphiOlive(t, x, y, s) {                                    // a gnarled olive tree: twisted grey trunk, silvery leaves shimmering in the wind
  const tt = twos(t), sw = Math.sin(tt * 1.8 - x * 0.006) * 5 * s;
  X.save(); X.lineCap = 'round'; X.strokeStyle = '#6a5a48'; X.lineWidth = 22 * s;
  X.beginPath(); X.moveTo(x, y); X.bezierCurveTo(x - 20 * s, y - 60 * s, x + 30 * s, y - 90 * s, x + 6 * s, y - 150 * s); X.stroke();
  X.lineWidth = 12 * s; X.beginPath(); X.moveTo(x + 4 * s, y - 110 * s); X.quadraticCurveTo(x - 40 * s, y - 140 * s, x - 70 * s + sw, y - 170 * s); X.moveTo(x + 10 * s, y - 120 * s); X.quadraticCurveTo(x + 50 * s, y - 140 * s, x + 80 * s + sw, y - 176 * s); X.stroke();
  X.strokeStyle = '#4a3e32'; X.lineWidth = 3 * s; X.beginPath(); X.moveTo(x - 4 * s, y - 10 * s); X.bezierCurveTo(x - 16 * s, y - 60 * s, x + 18 * s, y - 90 * s, x, y - 140 * s); X.stroke();
  for (const [dx, dy, rx, ry, c] of [[-80, -176, 60, 34, '#6f7f52'], [76, -184, 64, 36, '#6f7f52'], [0, -206, 80, 44, '#7d8c5c'], [-40, -226, 54, 30, '#8e9c6c'], [44, -230, 56, 30, '#8e9c6c'], [4, -250, 44, 24, '#a2ae84']]) {
    ell(x + dx * s + sw * (dy < -200 ? 1.3 : 0.8), y + dy * s, rx * s, ry * s); X.fillStyle = c; X.fill(); }
  for (let i = 0; i < 16; i++) { if (Math.sin(tt * 3 + i * 2.1) < 0.2) continue; circ(x + (rnd(i) - 0.5) * 200 * s + sw, y - (170 + rnd(i * 3) * 80) * s, 3.4 * s); X.fillStyle = '#c8d0b0'; X.fill(); }   // leaves turning silver
  X.restore();
}
function delphiCypress(x, y, h, s = 1) { if (h <= 2) return;           // a tall dark cypress, grown to height h
  P([[x - 3 * s, y], [x - 20 * s, y - h * 0.28], [x - 15 * s, y - h * 0.7], [x, y - h], [x + 15 * s, y - h * 0.7], [x + 20 * s, y - h * 0.28], [x + 3 * s, y]]); X.fillStyle = '#3a5236'; X.fill();
  P([[x + 2, y - h * 0.15], [x + 16 * s, y - h * 0.3], [x + 11 * s, y - h * 0.68], [x + 1, y - h * 0.95]]); X.fillStyle = '#4c6844'; X.fill(); }
function delphiTree(x, y, s) { line(x, y, x + 2 * s, y - 26 * s, 6 * s, '#5a4a3a'); X.fillStyle = '#6a7a4a'; ell(x + 2 * s, y - 34 * s, 22 * s, 15 * s); X.fill(); X.fillStyle = '#8a9a68'; ell(x - 5 * s, y - 39 * s, 11 * s, 8 * s); X.fill(); }
// the people far below on the valley path (eye level, default), walking left toward the ledge, and the shepherd with his flock
const DELPHI_PEOPLE = [{ i: 0, x: 1790, v: 22 }, { i: 1, x: 1830, v: 22, child: 1 }, { i: 2, x: 1874, v: 22 }, { i: 3, x: 2010, v: 18 }, { i: 4, x: 2056, v: 18 }];
function delphiPeople(t) {
  for (const [k, p] of DELPHI_PEOPLE.entries()) { const x = ((p.x - p.v * t) % 1400 + 1400) % 1400 + 1200, y = 968 - (x - 1500) * 0.06;
    HUMAN(p.i, { t: t + k * 0.37, x, y, s: p.child ? 0.075 : 0.1, flip: true, walk: 1.8, hairLong: p.i === 2 || p.i === 4 ? '#3b2a20' : undefined }); }
}

// ---- the twin cliffs of Parnassus (layer 0.5): two pale limestone walls lit from the upper right, the narrow gorge of the spring between
// them (right above the ledge), wooded mountainside to the west; their feet fade into haze behind the scree slope ----
function delphiCliffs(t, night) {
  const tt = twos(t), c = h => mixC(h, '#1a1c2c', night);
  X.fillStyle = c('#8a9070'); P([[-800, 760], [-700, 610], [-500, 560], [-300, 572], [-100, 520], [100, 540], [260, 500], [400, 470], [520, 520], [600, 760]]); X.fill();   // wooded mountainside, west
  for (let i = 0; i < 40; i++) { const x = -760 + rnd(i * 3.1) * 1300, y = 560 + rnd(i * 4.7) * 160; if (y < 530 + Math.abs(x - 260) * 0.06) continue;
    P([[x - 9, y], [x, y - 30], [x + 9, y]]); X.fillStyle = c(i % 2 ? '#4e6040' : '#5a6c46'); X.fill(); }
  P([[1030, 330], [1150, 320], [1130, 700], [1060, 700]]); X.fillStyle = c('#9a8670'); X.fill();                       // the gorge's back wall, in shade
  P([[1060, 420], [1120, 410], [1104, 700], [1076, 700]]); X.fillStyle = c('#7e6c5a'); X.fill();
  X.strokeStyle = `rgba(236,244,250,${0.85 - 0.4 * night})`; X.lineWidth = 4; X.beginPath();                           // the spring falling down the gorge
  for (let y = 430; y < 700; y += 10) { const x = 1090 + Math.sin(y * 0.05 + tt * 9) * 2.5 + (y - 430) * 0.01; y === 430 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke();
  for (let i = 0; i < 6; i++) { const y = 440 + ((tt * 120 + i * 45) % 260); circ(1090 + (y - 430) * 0.01, y, 3); X.fillStyle = `rgba(255,255,255,${0.8 - 0.4 * night})`; X.fill(); }
  const W = [[400, 760], [430, 470], [500, 400], [590, 340], [700, 300], [800, 316], [900, 286], [990, 300], [1040, 322], [1056, 520], [1066, 760]];
  const E = [[1120, 760], [1126, 520], [1140, 300], [1230, 262], [1330, 280], [1430, 254], [1520, 290], [1590, 360], [1650, 470], [1720, 600], [1790, 760]];
  for (const [pts, lit, dk, hi] of [[W, '#d6c4a8', '#c0ab8e', '#e6d8bc'], [E, '#dbcab0', '#c2ae92', '#ebdec4']]) {
    P(pts); X.fillStyle = c(lit); X.fill();
    X.save(); P(pts); X.clip(); const x0 = pts[1][0], x1 = pts[pts.length - 2][0], sd = x0 * 0.01;
    const tg = X.createLinearGradient(0, 250, 0, 760); tg.addColorStop(0, `rgba(255,236,214,${0.35 * (1 - night)})`); tg.addColorStop(1, 'rgba(255,236,214,0)'); X.fillStyle = tg; X.fillRect(x0 - 40, 240, x1 - x0 + 80, 540);   // warm light on the tops
    for (let i = 0; i < 6; i++) { const x = x0 + (i + 0.3) * (x1 - x0) / 6 + rnd(i * 7 + sd) * 30, w = 22 + rnd(i * 3 + sd) * 26;   // a few broad buttresses: soft shade left, light edge right
      P([[x, 240], [x + w, 240], [x + w * 0.8, 780], [x - w * 0.2, 780]]); X.fillStyle = c(dk); X.fill();
      P([[x + w + 2, 240], [x + w + 10, 240], [x + w * 0.85 + 8, 780], [x + w * 0.85 + 2, 780]]); X.fillStyle = c(hi); X.fill(); }
    for (let i = 0; i < 9; i++) { const x = x0 + 20 + rnd(i * 13 + sd) * (x1 - x0 - 40), y0 = 290 + rnd(i * 5 + sd) * 60, y1 = y0 + 120 + rnd(i * 11 + sd) * 260, w = 5 + 9 * rnd(i * 2 + sd);   // dark water stains running down
      P([[x - w / 2, y0], [x + w / 2, y0], [x + w * 0.2, y1], [x - w * 0.2, y1]]); X.fillStyle = `rgba(92,84,80,${0.28 - 0.1 * night})`; X.fill(); }
    for (let k = 0; k < 9; k++) { const x = x0 + 30 + rnd(k * 9.7 + sd) * (x1 - x0 - 60), y = 350 + rnd(k * 4.3 + sd * 3) * 330, w = 26 + 26 * rnd(k * 2.1 + sd);   // a few shrubs clinging to ledges here and there
      line(x - w * 0.7, y + 6, x + w * 0.7, y + 9, 3, c(dk)); for (const [dx, dy, r] of [[-w * 0.3, 0, 8], [0, -5, 10], [w * 0.32, 1, 7]]) { circ(x + dx, y + dy, r * (0.8 + 0.4 * rnd(k + sd))); X.fillStyle = c(k % 2 ? '#6e8050' : '#7c8e58'); X.fill(); } }
    X.restore();
    P(pts); X.lineWidth = 4; X.strokeStyle = c('#8a7660'); X.stroke(); }
  P([[1520, 290], [1590, 360], [1650, 470], [1720, 600], [1790, 760], [1660, 760], [1600, 520]]); X.fillStyle = c('#e6d8bc'); X.fill();   // the east cliff's sunny flank
  const hz = X.createLinearGradient(0, 560, 0, 740); hz.addColorStop(0, 'rgba(226,232,240,0)'); hz.addColorStop(1, `rgba(226,232,240,${0.75 - 0.4 * night})`); X.fillStyle = hz; X.fillRect(-800, 560, 2700, 220);   // haze at their feet
}
// the scree slope between the ledge and the cliffs (layer 0.62): pale rock, pines, boulders
function delphiScree(t, night) {
  const tt = twos(t), c = h => mixC(h, '#1c2030', night);
  X.fillStyle = c('#b4a678'); P([[-800, 1200], [-800, 700], [-400, 676], [0, 690], [400, 660], [800, 648], [1100, 640], [1300, 662], [1420, 720], [1520, 860], [1560, 1200]]); X.fill();
  X.strokeStyle = c('#9a8c62'); X.lineWidth = 3; for (let i = 0; i < 14; i++) { const x = -600 + i * 150 + rnd(i) * 40; X.beginPath(); X.moveTo(x, 680); X.lineTo(x - 30, 780); X.stroke(); }
  for (let i = 0; i < 34; i++) { const x = -700 + rnd(i * 2.3) * 2150, y = 670 + rnd(i * 5.3) * 110; if (y < 660 + (x > 1300 ? (x - 1300) * 1.2 : 0)) continue;   // pines
    const h = 40 + 26 * rnd(i * 9), sw = Math.sin(tt * 1.6 - x * 0.005) * 2;
    line(x, y, x, y - h * 0.3, 5, c('#5a4a36')); P([[x - h * 0.28, y - h * 0.25], [x + sw, y - h], [x + h * 0.28, y - h * 0.25]]); X.fillStyle = c(i % 3 ? '#4a6040' : '#587048'); X.fill(); }
  for (let i = 0; i < 10; i++) { const x = -500 + i * 190 + rnd(i * 4) * 60, y = 700 + rnd(i * 6) * 60; ell(x, y, 18 + 10 * rnd(i), 11); X.fillStyle = c('#c8bc9a'); X.fill(); X.lineWidth = 2; X.strokeStyle = c('#7a6e54'); X.stroke(); }
}

// ---- the later age: a small stone shrine round the stone (u 0..1 builds it up): a pale paved floor with a low step, a square plinth
// the stone stands on, a low curved wall of big dressed blocks behind it (no roof), wool tufts and a little clay lamp on its coping ----
const DELPHI_PLINTH = 8;                                            // the plinth lifts the stone this much in the later age
function delphiShrine(t, u, part = 'back') {
  if (u <= 0) return; const sx = DELPHI_STONE.x, gy = DELPHI_STONE.y + 4, tt = twos(t);
  const pave = ease(u / 0.3), wall = clamp((u - 0.3) / 0.5), top = ease((u - 0.8) / 0.2);
  if (part === 'front') { if (pave <= 0) return; X.save(); X.globalAlpha = pave;                            // the plinth (in front of the wall, under the stone)
    rr(sx - 34, gy - DELPHI_PLINTH, 68, DELPHI_PLINTH + 4, 3); X.fillStyle = '#d8cfb8'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#7a7060'; X.stroke();
    line(sx - 34, gy - DELPHI_PLINTH + 4, sx + 34, gy - DELPHI_PLINTH + 4, 2, 'rgba(122,112,96,.6)', pave); X.restore(); return; }
  if (pave > 0) { X.save(); X.globalAlpha = pave;                                                           // the paving round the stone, a low front step
    ell(sx, gy + 12, 176, 24); X.fillStyle = '#8a8070'; X.fill(); ell(sx, gy + 5, 172, 21); X.fillStyle = '#d6ccb4'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#7a7060'; X.stroke();
    X.save(); ell(sx, gy + 5, 172, 21); X.clip(); X.strokeStyle = 'rgba(122,112,96,.55)'; X.lineWidth = 2; for (let i = -3; i <= 3; i++) { X.beginPath(); X.moveTo(sx + i * 50, gy - 18); X.lineTo(sx + i * 56, gy + 28); X.stroke(); }
    X.beginPath(); X.moveTo(sx - 180, gy + 6); X.lineTo(sx + 180, gy + 6); X.stroke(); X.restore();
    X.restore(); }
  if (wall > 0) {                                                                                              // the low curved wall behind it, course by course
    const L = sx - 128, R = sx + 128, base = gy - 6, H = 104, topY = x => base - H + 30 * Math.pow((x - sx) / 128, 2);   // its top dips toward the ends
    X.save(); X.beginPath(); X.rect(L - 30, base - H * wall - 30, 320, H * wall + 34); X.clip();
    X.beginPath(); X.moveTo(L, base); for (let x = L; x <= R; x += 8) X.lineTo(x, topY(x)); X.lineTo(R, base); X.closePath();
    X.fillStyle = '#c9bea2'; X.fill();
    X.save(); X.clip();
    const sh = X.createLinearGradient(L, 0, R, 0); sh.addColorStop(0, 'rgba(90,80,62,.32)'); sh.addColorStop(0.55, 'rgba(90,80,62,0)'); sh.addColorStop(1, 'rgba(255,250,236,.18)'); X.fillStyle = sh; X.fillRect(L, base - H - 10, R - L, H + 14);   // the curve: shade on the left, sun on the right
    X.strokeStyle = 'rgba(110,100,80,.8)'; X.lineWidth = 2.5;
    for (let r = 0; r < 4; r++) { const y = base - 26 - r * 26; X.beginPath(); X.moveTo(L - 10, y); X.lineTo(R + 10, y); X.stroke();
      for (let j = 0; j < 5; j++) { const x = L + (j + (r % 2) * 0.5) * 62 + 10; X.beginPath(); X.moveTo(x, y); X.lineTo(x, y + 26); X.stroke(); } }
    X.restore();
    X.beginPath(); X.moveTo(L, base); for (let x = L; x <= R; x += 8) X.lineTo(x, topY(x)); X.lineTo(R, base); X.lineWidth = 5; X.strokeStyle = '#6a6252'; X.stroke();
    X.restore();
    if (top > 0) { X.save(); X.globalAlpha = top;                                                              // the coping, wool tufts and a little clay lamp on it
      X.beginPath(); for (let x = L - 4; x <= R + 4; x += 8) x === L - 4 ? X.moveTo(x, topY(x) - 4) : X.lineTo(x, topY(x) - 4); X.lineWidth = 11; X.strokeStyle = '#e0d6bc'; X.stroke(); X.lineWidth = 2.5; X.strokeStyle = '#7a7060'; X.stroke();
      for (const x of [sx - 90, sx + 92]) { const y = topY(x) - 10; for (const [dx, dy, r] of [[-7, 0, 7], [0, -5, 8], [7, 0, 7]]) { circ(x + dx, y + dy, r); X.fillStyle = '#f6f2e8'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#a8a294'; X.stroke(); } }
      const lx = sx + 46, ly = topY(sx + 46) - 12; ell(lx, ly, 14, 6); X.fillStyle = '#b8643a'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#5a2e1a'; X.stroke();
      const fl = 1 + 0.2 * Math.sin(tt * 13); P([[lx + 8, ly - 4], [lx + 12, ly - 4 - 14 * fl], [lx + 16, ly - 4]]); X.fillStyle = '#ffc04a'; X.fill();
      X.restore(); }
  }
}

// ---- the high view: from above the stone, down into the valley ----
function delphiHighValley(t, o) {
  const tt = twos(t);
  X.fillStyle = '#b4bfd2'; P([[-800, 140], [-300, 92], [200, 110], [700, 70], [1200, 100], [1700, 66], [2300, 104], [2800, 90], [2800, 160], [-800, 160]]); X.fill();   // far mountains across the gulf
  X.fillStyle = '#93b0d0'; X.fillRect(-800, 150, 3600, 42);                                                     // the gulf
  for (let i = 0; i < 16; i++) { if (Math.sin(tt * 3 + i * 1.9) < 0.35) continue; const x = -500 + rnd(i * 2.3) * 2900, y = 156 + rnd(i * 5.1) * 30; line(x, y, x + 14, y, 3, 'rgba(255,255,255,.8)'); }
  X.fillStyle = '#9fa892'; P([[-800, 300], [-500, 220], [-100, 250], [300, 196], [700, 236], [1100, 190], [1500, 230], [1900, 186], [2400, 226], [2800, 200], [2800, 320], [-800, 320]]); X.fill();   // the far end of the valley
  X.fillStyle = '#b3ad78'; X.fillRect(-800, 290, 3600, 1400);                                                  // the valley floor
  for (let i = 0; i < 26; i++) { const x = -600 + (i % 9) * 360 + rnd(i * 3.7) * 120, y = 330 + Math.floor(i / 9) * 260 + rnd(i * 2.1) * 80, d = (y - 300) / 800, w = 120 + 220 * d, h = 26 + 80 * d;   // fields
    P([[x, y], [x + w, y - 6], [x + w + 10, y + h], [x + 6, y + h + 6]]); X.fillStyle = ['#c4b97e', '#a2ad6a', '#ad9e6c', '#bcb27a'][i % 4]; X.fill();
    if (i % 4 === 2) { X.strokeStyle = 'rgba(120,100,70,.4)'; X.lineWidth = 2; for (let j = 1; j < 5; j++) { X.beginPath(); X.moveTo(x + 4, y + j * h / 5); X.lineTo(x + w + 6, y + j * h / 5 - 4); X.stroke(); } } }
  X.strokeStyle = '#86a8c4'; X.lineCap = 'round';                                                              // the river, wider as it comes near
  for (const [w, col] of [[1, '#86a8c4'], [0.45, '#a8c4da']]) { X.strokeStyle = col; X.beginPath(); let first = true;
    for (let x = 2400; x >= -700; x -= 40) { const d = (x + 700) / 3100, y = 360 + (1 - d) * 520 + Math.sin(x * 0.004) * 50; X.lineWidth = (8 + 24 * (1 - d)) * w; if (first) { X.moveTo(x, y); first = false; } else X.lineTo(x, y); } X.stroke(); }
  for (let i = 0; i < 10; i++) { const x = 2300 - ((i * 310 + tt * 60) % 3000), d = (x + 700) / 3100, y = 360 + (1 - d) * 520 + Math.sin(x * 0.004) * 50; line(x, y, x - 16, y + 3, 3, 'rgba(255,255,255,.7)'); }   // glints flowing down
  X.strokeStyle = '#dcd0a6'; X.beginPath();                                                                    // the path, winding to the ledge's foot
  for (let x = 2400; x >= -300; x -= 30) { const y = DELPHI_HIGH_PATH(x); x === 2400 ? X.moveTo(x, y) : X.lineTo(x, y); } X.lineWidth = 30; X.stroke();
  X.strokeStyle = 'rgba(190,172,128,.6)'; X.lineWidth = 3; X.stroke();
  const trees = [];                                                                                            // olive groves (clumps, never on the path), sized by depth
  for (let g = 0; g < 26; g++) { const gx = -650 + rnd(g * 3.3) * 3000, gy = 320 + Math.pow(rnd(g * 7.7), 0.8) * 700, n = 6 + Math.floor(rnd(g * 1.9) * 10);
    for (let i = 0; i < n; i++) { const x = gx + (rnd(g * 31 + i) - 0.5) * (90 + 220 * (gy - 300) / 800), y = gy + (rnd(g * 17 + i * 3) - 0.5) * (40 + 90 * (gy - 300) / 800), d = clamp((y - 300) / 800);
      if (Math.abs(y - DELPHI_HIGH_PATH(x)) < 22 + 30 * d) continue; trees.push([x, y, (0.45 + 2.2 * d) * (0.8 + 0.4 * rnd(g + i * 5)), (g + i) % 3]); } }
  trees.sort((a, b) => a[1] - b[1]);
  for (const [x, y, sz, k] of trees) { ell(x + 5 * sz, y + 3 * sz, 12 * sz, 5 * sz); X.fillStyle = 'rgba(60,64,40,.3)'; X.fill(); line(x, y, x, y - 6 * sz, 2.4 * sz, '#6a5a44');
    circ(x, y - 10 * sz, 9 * sz); X.fillStyle = ['#66764a', '#71804f', '#5e6e46'][k]; X.fill(); circ(x - 3 * sz, y - 13 * sz, 4.5 * sz); X.fillStyle = '#9aa678'; X.fill(); }
  { const hx = 560, hy = 520; rr(hx - 34, hy - 30, 68, 34, 4); X.fillStyle = '#c8b896'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#6a5a44'; X.stroke();   // a farm hut, smoke from its roof
    P([[hx - 42, hy - 28], [hx, hy - 54], [hx + 42, hy - 28]]); X.fillStyle = '#9a7a4a'; X.fill(); X.stroke();
    for (let i = 0; i < 5; i++) { const u = (tt * 0.35 + i / 5) % 1; circ(hx + 12 + Math.sin(u * 5 + i) * 10 + u * 40, hy - 60 - u * 160, 8 + u * 18); X.fillStyle = `rgba(236,236,240,${0.6 * (1 - u)})`; X.fill(); } }
  if (o.people) o.people(t);
  const hz = X.createLinearGradient(0, 60, 0, 460); hz.addColorStop(0, 'rgba(226,234,244,.55)'); hz.addColorStop(1, 'rgba(226,234,244,0)'); X.fillStyle = hz; X.fillRect(-800, 60, 3600, 400);   // haze in the distance
}
function delphiHighLedge(t) {
  const tt = twos(t), lip = [[-500, 620], [-200, 636], [80, 690], [300, 760], [500, 850], [660, 960], [780, 1100], [840, 1400]];
  X.save(); X.filter = 'blur(16px)'; P(lip.map(([x, y]) => [x + 46, y - 36]), false); X.lineWidth = 70; X.strokeStyle = 'rgba(214,222,232,.6)'; X.stroke(); X.restore();   // the air between the lip and the valley far below (the face itself is out of sight under the lip)
  X.save(); X.translate(14, 16); P([...lip, [-500, 1400]]); X.fillStyle = 'rgba(70,74,90,.35)'; X.filter = 'blur(10px)'; X.fill(); X.restore();   // a shadow of depth along the lip
  P([...lip, [-500, 1400]]); X.fillStyle = '#a49656'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#5a4e30'; X.stroke();
  X.save(); P([...lip, [-500, 1400]]); X.clip();
  for (let i = 0; i < 22; i++) { const x = -420 + rnd(i * 3.3) * 1200, y = 700 + rnd(i * 5.9) * 640; ell(x, y, 40 + 40 * rnd(i), 14 + 10 * rnd(i * 2)); X.fillStyle = i % 3 ? 'rgba(120,130,64,.5)' : 'rgba(170,150,96,.5)'; X.fill(); }
  for (let i = 0; i < 5; i++) ROCK(-300 + i * 190 + rnd(i * 9) * 60, 1000 + rnd(i * 4) * 200, 0.5 + 0.3 * rnd(i), i + 21);
  const lipY = x => { for (let i = 0; i < lip.length - 1; i++) if (x <= lip[i + 1][0]) { const u = (x - lip[i][0]) / (lip[i + 1][0] - lip[i][0]); return lerp(lip[i][1], lip[i + 1][1], u); } return 1400; };
  delphiGrass(t, 260, 81, -460, 820, x => lipY(x) + 18, 560, 26, 58, ['#6f7d3a', '#8a9446', '#a8a658', '#7a8840'], 4.5);
  delphiFlowers(t, 40, 9, -420, 760, x => lipY(x) + 40, 520, 1.6);
  X.restore();
  delphiGrass(t, 70, 83, -460, 760, x => lipY(x) + 2, 12, 22, 44, ['#7a8840', '#98a050'], 4);           // blades along the lip, against the valley
}

PLACES.delphi = function (t, o = {}) {
  if (o.view === 'high') {
    X.fillStyle = '#e4ebf3'; X.fillRect(-2000, -1200, 6000, 3400);
    layer(DELPHI_HIGH_P, () => delphiHighValley(t, o));
    if (o.back) o.back(t);
    layer(0.88, () => { const tt = twos(t); for (let k = 0; k < 2; k++) { const a = t * 0.38 + k * 2.6, x = 700 + k * 280 + Math.cos(a) * 200, y = 380 + k * 50 + Math.sin(a) * 70;   // eagles gliding BELOW us
      const cyc = (t + k * 1.7) % 3.6, flap = cyc < 0.8 ? Math.sin(cyc * Math.PI * 2 * 2.4) : 0.12 * Math.sin(t * 1.3 + k);
      ell(x + 60, y + 150, 34, 9); X.fillStyle = 'rgba(60,64,40,.18)'; X.fill(); delphiEagle(x, y, 0.62, flap, Math.cos(a) * 0.3, -Math.sin(a) > 0 ? 1 : -1); } });
    delphiHighLedge(t);
    if (o.cast) o.cast(t); if (o.front) o.front(t);
    return;
  }
  const tt = twos(t), hz = o.horizon || 0, sk = o.sky || {}, st = sk.t ?? t, night = sk.night || 0, L = o.later ? o.later.u ?? 1 : 0, ea = o.eagles ?? 1; DELPHI_STATE.hz = hz;
  skyGrad(mixC('#5b8ac8', '#151a34', night), mixC('#a9c8e6', '#2b3152', night), mixC('#f0e6d0', '#3c3a4e', night));
  if (night > 0.05) layer(0.05, () => starsField(t, 90, night, 7, -400, 2800, -500, 1100));
  layer(0.08, () => { X.translate(0, hz * 0.5); const [sx, sy] = sk.sun || [1640, 120], a = 1 - night;          // the sun high right
    const g = X.createRadialGradient(sx, sy, 10, sx, sy, 400); g.addColorStop(0, `rgba(255,246,210,${0.8 * a})`); g.addColorStop(1, 'rgba(255,246,210,0)'); X.fillStyle = g; X.fillRect(sx - 420, sy - 420, 840, 840);
    circ(sx, sy, 46); X.fillStyle = `rgba(255,248,224,${a})`; X.fill(); });
  layer(0.15, () => { X.translate(0, hz * 0.55); for (let i = 0; i < 6; i++) { const cx = ((i * 560 + st * 9 + rnd(i) * 300) % 3200) - 600, cy = 70 + i * 34 + rnd(i * 3) * 30; delphiCloud(cx, cy, 0.8 + 0.4 * rnd(i * 5), 0.85 * (1 - 0.6 * night)); } });
  layer(0.25, () => { X.translate(0, hz * 0.7); const c = h => mixC(h, '#1c2034', night);                        // Parnassus's snowy summits behind the cliffs
    X.fillStyle = c('#8f93a8'); P([[-600, 1000], [-200, 560], [150, 470], [480, 500], [760, 420], [1000, 392], [1240, 330], [1440, 262], [1600, 200], [1760, 238], [1960, 310], [2200, 430], [2700, 1000]]); X.fill();
    X.fillStyle = c('#7b7f96'); P([[1600, 200], [1566, 330], [1640, 450], [1570, 600], [1700, 1000], [2100, 1000], [1960, 310], [1760, 238]]); X.fill();
    X.fillStyle = c('#f3f4f8'); P([[1400, 278], [1440, 262], [1520, 228], [1600, 200], [1680, 220], [1760, 238], [1820, 262], [1770, 270], [1730, 258], [1690, 286], [1650, 262], [1606, 300], [1570, 270], [1530, 296], [1490, 276], [1450, 300]]); X.fill();
    P([[1200, 342], [1240, 330], [1300, 312], [1286, 336], [1254, 330], [1226, 352]]); X.fill();
    X.strokeStyle = c('#f3f4f8'); X.lineWidth = 6; for (const [x, y, l] of [[1560, 290, 70], [1640, 280, 90], [1720, 260, 60], [1520, 300, 46]]) { X.beginPath(); X.moveTo(x, y); X.lineTo(x + 8, y + l); X.stroke(); }
    X.strokeStyle = 'rgba(70,74,96,.45)'; X.lineWidth = 4; for (let i = 0; i < 8; i++) { const x = 1180 + i * 90; X.beginPath(); X.moveTo(x, 340 - Math.max(0, 240 - Math.abs(x - 1600)) * 0.5); X.lineTo(x + 30, 560); X.stroke(); }
    X.fillStyle = 'rgba(232,238,248,.35)'; X.fillRect(-600, 620, 3300, 420); });
  layer(0.3, () => { X.translate(0, hz * 0.72);                                                                  // far mountains and the gulf, right
    X.fillStyle = mixC('#a3afc6', '#22283c', night); P([[1250, 720], [1400, 650], [1620, 620], [1900, 640], [2200, 606], [2700, 640], [2700, 740], [1250, 740]]); X.fill();
    X.fillStyle = mixC('#86a6cc', '#1c2840', night); X.fillRect(1200, 694, 1600, 70);
    for (let i = 0; i < 14; i++) { if (Math.sin(tt * 3 + i * 1.7) < 0.4) continue; const x = 1270 + rnd(i) * 1300, y = 702 + rnd(i * 3) * 50; line(x, y, x + 12, y, 3, `rgba(255,255,255,${0.8 * (1 - night)})`); } });
  layer(0.4, () => { X.translate(0, hz * 0.8); for (let i = 0; i < 3; i++) { const cx = ((i * 900 + st * 16 + 200) % 2800) - 500; delphiCloud(cx, 300 + i * 40, 0.9, 0.9 * (1 - 0.6 * night)); } });   // clouds behind the cliffs
  layer(0.45, () => { X.translate(0, hz * 0.85); const c = h => mixC(h, '#1c2034', night);                         // the hills across the valley
    X.fillStyle = c('#8e9c98'); P([[1330, 1100], [1480, 790], [1700, 730], [1950, 760], [2300, 728], [2800, 768], [2800, 1100]]); X.fill();
    for (let i = 0; i < 26; i++) { const x = 1440 + i * 48 + rnd(i) * 20, y = 800 + rnd(i * 3) * 120; if (y < 760 + Math.max(0, 1600 - x) * 0.3) continue; circ(x, y, 7); X.fillStyle = c('#6e806a'); X.fill(); } });
  layer(0.5, () => { X.translate(0, hz * 0.9); delphiCliffs(t, night); });
  layer(0.58, () => { X.translate(0, hz * 0.9); for (let i = 0; i < 2; i++) { const cx = ((i * 1300 + st * 22 + 400) % 3000) - 700; delphiWisp(cx, 480 + i * 80, 1, 0.75 * (1 - 0.6 * night)); } });   // clouds sliding past the cliffs
  layer(0.62, () => { X.translate(0, hz * 0.8); delphiScree(t, night); });                                         // the scree slope below the cliffs
  if (ea > 0) layer(0.6, () => { X.translate(0, hz * 0.85 + (o.eagleDy || 0)); for (let k = 0; k < 2; k++) {                       // two eagles circling in front of the cliffs
    const a = t * 0.42 + k * Math.PI, x = 1150 + k * 40 + Math.cos(a) * (200 + 30 * k), y = 380 + k * 34 + Math.sin(a) * 56;
    const cyc = (t + k * 1.7) % 3.4, flap = cyc < 0.75 ? Math.sin(cyc * Math.PI * 2 * 2.6) : 0.12 * Math.sin(t * 1.3 + k);
    delphiEagle(x, y, (0.72 - 0.1 * Math.sin(a)) * (o.eagleS || 1), flap, Math.cos(a) * 0.22, -Math.sin(a) > 0 ? 1 : -1, ea); } });
  layer(DELPHI_VALLEY_P, () => { X.translate(0, hz * 0.6);                                                       // the valley far below
    X.fillStyle = mixC('#a7a676', '#20242c', night); P([[1150, 1300], [1150, 905], [1500, 885], [1900, 865], [2600, 875], [2600, 1300]]); X.fill();
    for (let i = 0; i < 8; i++) { const x = 1200 + i * 170 + rnd(i) * 40, y = 900 + rnd(i * 3) * 40; P([[x, y], [x + 120, y - 4], [x + 130, y + 30], [x + 6, y + 34]]); X.fillStyle = mixC(['#bcb27a', '#9aa466', '#b0a070'][i % 3], '#20242c', night); X.fill(); }
    X.strokeStyle = mixC('#7a9ab8', '#24304a', night); X.lineWidth = 7; X.beginPath(); X.moveTo(1180, 1012); X.quadraticCurveTo(1700, 1044, 2400, 992); X.stroke();   // the river
    X.strokeStyle = mixC('#d8cca8', '#3a3a44', night); X.lineWidth = 12; X.beginPath(); X.moveTo(1180, 1000); X.quadraticCurveTo(1600, 950, 2300, 920); X.stroke();   // the path
    for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { const x = 1230 + i * 100 + r * 46 + rnd(r * 12 + i) * 30, y = 918 + r * 30 + rnd(i * 3 + r) * 8; if (Math.abs(y - (1000 - (x - 1180) * 0.07)) < 14) continue; delphiTree(x, y, 0.55 + 0.2 * r); }
    if (o.valley) o.valley(t);
    else { delphiSheep(t, 1400, 968, 0.42, { head: Math.sin(tt * 1.3) > 0.2 ? 'down' : 'up' }); delphiSheep(t, 1442, 974, 0.42, { head: 'down', flip: true }); delphiSheep(t, 1530, 962, 0.42, { head: Math.sin(tt * 1.1 + 2) > 0 ? 'down' : 'up' });
      HUMAN(7, { t: t + 2, x: 1490, y: 964, s: 0.095, flip: false, L: 'rest', R: [0.3, 0.7] }); line(1500, 906, 1501, 966, 3, '#6a4a2a'); delphiPeople(t); }
    X.fillStyle = 'rgba(220,228,240,.25)'; X.fillRect(1150, 860, 1500, 440); });
  const gy = DELPHI_GROUND_Y;
  if (L > 0) for (const [x, k] of [[620, 0], [700, 0.12], [1470, 0.25]]) delphiCypress(x, gy(x) + 14, 260 * ease((L - k) / 0.6), 1.1);   // cypresses grown in the later age
  delphiOlive(t, DELPHI_OLIVE.x, gy(DELPHI_OLIVE.x) + 8, 0.95);
  delphiShrub(t, 1440, gy(1440) + 10, 1.1, 3); delphiShrub(t, 470, gy(470) + 6, 1.3, 4);
  X.beginPath(); X.moveTo(-800, 2200); for (let x = -800; x <= 1700; x += 20) X.lineTo(x, gy(x)); X.lineTo(1700, 2200); X.closePath();   // the near slope and the ledge
  X.fillStyle = mixC('#ac9c62', '#24242c', night); X.fill(); X.lineWidth = 5; X.strokeStyle = mixC('#6a5a36', '#14141a', night); X.stroke();
  X.save(); X.clip();
  for (let i = 0; i < 16; i++) { const x = -300 + i * 130 + rnd(i * 2) * 60, y = gy(x) + 70 + rnd(i) * 140; ell(x, y, 50 + rnd(i * 5) * 50, 12); X.fillStyle = mixC(i % 3 ? '#98894f' : '#8c9a52', '#202028', night); X.fill(); }   // strata and green patches
  X.strokeStyle = mixC('#cdb98a', '#3a3a40', night); X.lineWidth = 20; X.lineCap = 'round'; X.beginPath();      // the worn path up the slope to the ledge
  for (let x = -300; x <= 1060; x += 20) { const y = gy(x) + 14; x === -300 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke();
  if (L > 0) { X.save(); X.globalAlpha = ease(L / 0.3); for (let x = -260; x <= 1040; x += 34) { const y = gy(x) + 14; rr(x - 15, y - 8, 30, 15, 4); X.fillStyle = '#d6ccb4'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#8a8070'; X.stroke(); } X.restore();   // later: the path paved
    X.save(); X.globalAlpha = ease((L - 0.1) / 0.3); for (let x = -260; x <= 980; x += 46) { const y = gy(x) + 52; rr(x - 22, y - 12, 44, 24, 5); X.fillStyle = '#bdb39c'; X.fill(); X.lineWidth = 2; X.strokeStyle = '#7a7060'; X.stroke(); } X.restore(); }   // and a terrace wall below it
  for (let i = 0; i < 7; i++) { const x = 160 + i * 190 + rnd(i * 7) * 60; if (Math.abs(x - DELPHI_STONE.x) < 140) continue; ROCK(x, gy(x) + 34, 0.2 + rnd(i) * 0.12, i + 3); }
  { const sx = ((st * 34) % 3400) - 900; X.fillStyle = 'rgba(60,60,80,.12)'; ell(sx, 900, 300, 80); X.fill(); }   // a cloud's shadow sliding over the slope
  X.restore();
  delphiShrub(t, 260, gy(260) + 40, 1.0, 5); delphiShrub(t, 1260, gy(1260) + 46, 0.8, 6);
  delphiGrass(t, 300, 51, -300, 1680, x => gy(x) + 2, 150, 14, 34, ['#7a7a42', '#8c8a4a', '#a8a05a', '#6e7a3a'], 3);   // grass waving all over the slope
  delphiFlowers(t, 46, 3, -260, 1640, x => gy(x) + 10, 140, 1);
  delphiGrass(t, 120, 57, -300, 1700, x => gy(x) + 1, 6, 16, 30, ['#7e8444', '#9a9450'], 3);                  // along the skyline
  if (L > 0) { delphiShrine(t, L); delphiShrine(t, L, 'front'); }
  if ((o.stone || 0) > 0) delphiStone(t, DELPHI_STONE.x, DELPHI_STONE.y + 4 - (L > 0 ? DELPHI_PLINTH * ease(L / 0.3) : 0), { k: o.stone, glint: o.glint || 0 });
  if (o.back) o.back(t); if (o.cast) o.cast(t);
  { X.save(); for (let i = 0; i < 18; i++) { const x = ((rnd(i) * 2600 + tt * 110 * (0.6 + rnd(i * 3))) % 2600) - 400, y = 420 + rnd(i * 5) * 500 + Math.sin(tt * 2 + i) * 18;   // seeds blowing on the wind
    circ(x, y, 2.4 + 1.4 * rnd(i * 7)); X.fillStyle = `rgba(250,246,228,${0.75 - 0.5 * night})`; X.fill(); } X.restore(); }
  if ((o.fore || 0) > 0) { X.save(); X.globalAlpha = o.fore; X.filter = 'blur(2px)';                           // grass close to the camera along the bottom (low angle): a soft fringe
    delphiGrass(t, 110, 91, 600, 1700, x => (o.foreY || 900) + 8 * Math.sin(x * 0.02), 30, 30, 62, ['#7e8a44', '#94984e', '#a8a65a'], 4.5); X.restore(); }
  if (o.front) o.front(t);
};

// ---------- Olympus ----------
// olympus_hall (owner c6_styx, 26 Nov): every new option off = the old hall (+ gold motes). slope 1 opens the left end onto the mountain.
// (c6_styx round 2, 30 Nov; every new option off by default, so other scenes keep their hall) othrys 0..1: dark Mount Othrys far off
// on the LEFT above the cloud sea (layer 0.3, OLY_FAR_OTH): storm cap rolling, a red glow and two brazier sparks on its top. eagles 0..1:
// two eagles circling far below the hall's edge over the cloud sea (needs slope). rich 1: the dressed hall: sun shafts through the open
// end, column bases and gold bands, laurel garlands between the columns, a blue runner down the steps, a gold back panel, eagle crest,
// armrests and a blue cushion on the throne, veined marble floor with soft reflections, paving and swaying flowers on the path; with
// slope, the TALL basin: a marble bowl with a gold band on a fluted pedestal, its water surface OLY_RIM {x, y, rx} (a standing god
// lays a palm on it); Styx's water climbs a groove up the pedestal into it (o.river 0.9..1), glows with o.glow.
const OLY_EDGE = { x: 1000, y: GROUND }, OLY_BASIN = { x: 1062, y: 884 };
const OLY_FAR_OTH = { x: 330, y: 470, base: 700, w: 170 }, OLY_RIM = { x: 1062, y: 792, rx: 58 };
const OLY_RIDGE = [[-500, 638], [-100, 650], [180, 672], [420, 716], [650, 772], [860, 830], [1000, 868]];      // the shoulder's top line (behind the path)
const OLY_RIVER = [[200, 680, 3], [330, 708, 6], [470, 752, 10], [600, 790, 14], [720, 818, 17], [830, 840, 19], [930, 860, 18], [996, 870, 12]];
function OLY_PATH_Y(x) { return GROUND + Math.max(0, OLY_EDGE.x - x) * 0.22; }
function OLY_STEP_Y(x) { const T = OLY_THRONE; for (let k = 2; k >= 0; k--) if (x >= T.x - 300 + k * 40 && x <= T.x + 300 - k * 40) return GROUND - (k + 1) * 60; return GROUND; }
function OLY_GROUND_Y(x, slope = 1) { return slope && x < OLY_EDGE.x ? OLY_PATH_Y(x) : OLY_STEP_Y(x); }
function olyRiver(t, o) {                                                       // Styx's river: drawn from the far end up to its head (o.river)
  const R = OLY_RIVER, L = [0]; for (let i = 1; i < R.length; i++) L.push(L[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]));
  const tot = L[L.length - 1], head = tot * clamp(o.river ?? 1), gl = o.glow || 0, tt = twos(t);
  const at = d => { for (let i = 1; i < R.length; i++) if (d <= L[i]) { const u = (d - L[i - 1]) / (L[i] - L[i - 1]); return [lerp(R[i - 1][0], R[i][0], u), lerp(R[i - 1][1], R[i][1], u), lerp(R[i - 1][2], R[i][2], u)]; } return R[R.length - 1]; };
  const strokeTo = (d0, d1, wk, col, a = 1) => { X.save(); X.globalAlpha = a; X.strokeStyle = col; X.lineCap = 'round'; X.lineJoin = 'round';
    for (let d = d0; d < d1; d += 12) { const p = at(d), q = at(Math.min(d1, d + 12)), tip = clamp((head - d) / 60, 0.15, 1); X.lineWidth = Math.max(1, (p[2] + q[2]) * wk * tip); X.beginPath(); X.moveTo(p[0], p[1]); X.lineTo(q[0], q[1]); X.stroke(); } X.restore(); };
  if (head < 2) return;
  strokeTo(0, head, 1.5, '#8a92a4', 0.7);                                       // the wet bank
  strokeTo(0, head, 1, mixC('#2c3858', '#6a88c0', gl * 0.7));                     // the dark water
  if (gl > 0) strokeTo(0, head, 2.4, 'rgba(170,205,255,1)', 0.22 * gl);
  if (gl > 0 && o.rich) strokeTo(0, head, 0.42, '#f2f8ff', 0.85 * gl);              // (rich) a bright silver core when lit
  for (let k = 0; k < 16; k++) { const d = ((rnd(k * 3) * tot + tt * 38) % tot); if (d > head - 6) continue; const p = at(d), q = at(Math.min(tot, d + 10 + p[2])), off = (rnd(k * 7) - 0.5) * p[2];   // ripples run toward the basin
    line(p[0], p[1] + off, q[0], q[1] + off, 2.2, gl > 0.3 ? '#e8f2ff' : '#6a7aa0', 0.75); }
  if (head < tot - 1) { const p = at(head); for (let k = 0; k < 3; k++) { circ(p[0] - 4 + k * 5, p[1] - 4 - (tt * 30 + k * 7) % 14, 2.5); X.fillStyle = 'rgba(200,215,240,.8)'; X.fill(); } }   // the head of the water, bubbling up
  for (const t0 of o.pulses || []) { const d = tot - (t - t0) * 560; if (t < t0 || d < -80) continue;                     // a ring of light running down the river
    for (let j = 0; j < 6; j++) { const dd = d + j * 18; if (dd < 0 || dd > head) continue; const p = at(dd); circ(p[0], p[1], p[2] * (1.6 - j * 0.15)); X.fillStyle = `rgba(225,240,255,${0.55 * (1 - j / 6)})`; X.fill(); } }
}
function olyBasin(t, o) {                                                       // the marble basin at the edge; Styx's water fills it
  const B = OLY_BASIN, fill = clamp(((o.river ?? 0) - 0.94) / 0.06), gl = o.glow || 0, tt = twos(t);
  P([[B.x - 58, B.y - 24], [B.x + 58, B.y - 24], [B.x + 46, B.y + 4], [B.x - 46, B.y + 4]]); X.fillStyle = '#e6dfd0'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#a89e8a'; X.stroke();
  ell(B.x, B.y - 24, 60, 13); X.fillStyle = '#f4efe4'; X.fill(); X.stroke(); ell(B.x, B.y - 23, 50, 9); X.fillStyle = '#b8b0a0'; X.fill();
  if (fill > 0) { ell(B.x, B.y - 23, 50 * fill, 9 * fill); X.fillStyle = mixC('#1a2036', '#7a98d0', gl * 0.7); X.fill();
    const r = (tt * 0.8) % 1; X.save(); X.globalAlpha = 0.5 * (1 - r) * fill; X.strokeStyle = gl > 0.3 ? '#ffffff' : '#7a8ab0'; X.lineWidth = 2; ell(B.x, B.y - 23, 12 + r * 34, 2 + r * 6); X.stroke(); X.restore(); }
  if (gl > 0) { const g = X.createRadialGradient(B.x, B.y - 24, 4, B.x, B.y - 24, 160); g.addColorStop(0, `rgba(190,220,255,${0.6 * gl})`); g.addColorStop(1, 'rgba(190,220,255,0)'); X.fillStyle = g; X.fillRect(B.x - 170, B.y - 190, 340, 340); }
}
function olyBasinTall(t, o) {                                                   // (rich) the marble bowl on its pedestal; Styx's water climbs into it
  const B = OLY_BASIN, R = OLY_RIM, rv = o.river ?? 0, fill = clamp((rv - 0.94) / 0.06), climb = clamp((rv - 0.9) / 0.05), gl = o.glow || 0, tt = twos(t);
  const wc = mixC('#2c3858', '#7a98d0', gl * 0.7), mk = '#e8e2d4', ed = '#a89e8a';
  if (climb > 0) line(990, 872, lerp(990, B.x - 6, climb), lerp(872, B.y - 8, climb), 9, wc);                                  // the channel over the floor's lip
  rr(B.x - 44, B.y - 18, 88, 22, 5); X.fillStyle = mk; X.fill(); X.lineWidth = 3; X.strokeStyle = ed; X.stroke();             // the foot
  P([[B.x - 25, B.y - 18], [B.x + 25, B.y - 18], [B.x + 17, R.y + 36], [B.x - 17, R.y + 36]]); X.fillStyle = '#efe9dc'; X.fill(); X.stroke();   // the fluted shaft
  for (const k of [-12, 12]) line(B.x + k, B.y - 22, B.x + k * 0.75, R.y + 40, 2, '#c8c0b0');
  if (climb > 0) { const top = lerp(B.y - 18, R.y + 30, climb); line(B.x, B.y - 16, B.x, top, 7, wc);                          // the groove: water climbing up
    for (let k = 0; k < 3; k++) { const span = Math.max(1, B.y - 18 - top), yy = B.y - 18 - ((tt * 46 + k * 17) % span); line(B.x, yy, B.x, yy - 6, 2.4, gl > 0.3 ? '#ffffff' : '#8a9ac0', 0.85); } }
  X.beginPath(); X.ellipse(R.x, R.y, R.rx, 44, 0, 0, Math.PI); X.closePath(); X.fillStyle = '#efe9dc'; X.fill(); X.lineWidth = 3; X.strokeStyle = ed; X.stroke();   // the bowl
  X.beginPath(); X.ellipse(R.x, R.y + 6, R.rx - 6, 26, 0, 0.35, Math.PI - 0.35); X.lineWidth = 5; X.strokeStyle = '#d8a93a'; X.stroke();                          // its gold band
  ell(R.x, R.y, R.rx + 4, 12); X.fillStyle = '#f8f4ea'; X.fill(); X.lineWidth = 3; X.strokeStyle = ed; X.stroke(); ell(R.x, R.y + 1, R.rx - 5, 8); X.fillStyle = '#b8b0a0'; X.fill();
  if (fill > 0) { ell(R.x, R.y + 1, (R.rx - 5) * fill, 8 * fill); X.fillStyle = wc; X.fill();
    const r = (tt * 0.8) % 1; X.save(); X.globalAlpha = 0.6 * (1 - r) * fill; X.strokeStyle = gl > 0.3 ? '#ffffff' : '#8a9ac0'; X.lineWidth = 2; ell(R.x, R.y + 1, 10 + r * 38, 1.5 + r * 6); X.stroke(); X.restore(); }
  if (gl > 0) { const g = X.createRadialGradient(R.x, R.y, 4, R.x, R.y, 190); g.addColorStop(0, `rgba(190,220,255,${0.65 * gl})`); g.addColorStop(1, 'rgba(190,220,255,0)'); X.fillStyle = g; X.fillRect(R.x - 200, R.y - 200, 400, 400); }
}
function olyFarEagles(t, a) {                                                   // two eagles circling far below the hall's edge (layer 0.5)
  if (typeof delphiEagle !== 'function' || a <= 0) return;
  layer(0.5, () => { for (let k = 0; k < 2; k++) { const an = t * 0.32 + k * 3.1, x = 560 + k * 200 + Math.cos(an) * 150, y = 700 + k * 26 + Math.sin(an) * 34;
    const flap = Math.sin(t * 0.8 + k * 2) > 0.5 ? Math.max(0, Math.sin(twos(t) * 7 + k)) : 0; delphiEagle(x, y, 0.32, flap, Math.cos(an) * 0.2, -Math.sin(an) > 0 ? 1 : -1, a); } });
}
function olyRichHall(t, cols, colX, sl, thr = 1, nightDais = 0) {              // (rich) column bases, gold bands, garlands, the runner, the throne's dress
  const T = OLY_THRONE, tt = twos(t), xs = cols.map(colX);
  for (const x of xs) { rr(x - 44, 326, 88, 10, 3); X.fillStyle = '#d8a93a'; X.fill();
    if (x < T.x - 300 || x > T.x + 300) { rr(x - 54, GROUND - 30, 108, 30, 4); X.fillStyle = '#ece6da'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#b8b0a0'; X.stroke(); rr(x - 49, GROUND - 42, 98, 14, 4); X.fill(); X.stroke(); } }
  for (let i = 0; i + 1 < xs.length; i++) { const a = xs[i] + 44, b = xs[i + 1] - 44, sw = Math.sin(tt * 1.3 + i) * 5, my = 330 + sw;   // laurel garlands
    X.beginPath(); X.moveTo(a, 250); X.quadraticCurveTo((a + b) / 2, my + 70, b, 250); X.lineWidth = 6; X.strokeStyle = '#4a6a2a'; X.stroke();
    for (let k = 1; k < 14; k++) { const u = k / 14, x = (1 - u) * (1 - u) * a + 2 * u * (1 - u) * (a + b) / 2 + u * u * b, y = (1 - u) * (1 - u) * 250 + 2 * u * (1 - u) * (my + 70) + u * u * 250;
      for (const s2 of [-1, 1]) { ell(x + s2 * 6, y + 4, 9, 4.5, s2 * 0.6); X.fillStyle = k % 2 ? '#5a8a34' : '#6e9e40'; X.fill(); } }
    for (const x of [a, b]) { line(x, 250, x, 290, 4, '#4a6a2a'); circ(x, 294, 6); X.fillStyle = '#c8372b'; X.fill(); } }
  if (!nightDais) for (let k = 0; k < 3; k++) { const y = GROUND - (k + 1) * 60; rr(T.x - 62, y, 124, 60, 2); X.fillStyle = '#3f6fb0'; X.fill(); line(T.x - 54, y + 4, T.x - 54, y + 56, 3, '#d8a93a'); line(T.x + 54, y + 4, T.x + 54, y + 56, 3, '#d8a93a'); line(T.x - 62, y + 1, T.x + 62, y + 1, 3, '#2a4a7a'); }   // the blue runner
  if (!thr) return;                                                                                              // (o.throne 0) no throne, no dress
  rr(T.x - 82, T.y - 312, 164, 216, 18); X.fillStyle = '#e8be56'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#a8801e'; X.stroke();             // the throne's back panel
  for (const k of [-1, 1]) { rr(T.x + k * 140 - 22, T.y - 150, 44, 90, 12); X.fillStyle = '#d8a93a'; X.fill(); X.stroke(); circ(T.x + k * 140, T.y - 150, 16); X.fill(); X.stroke(); }   // armrests
  rr(T.x - 104, T.y - 86, 208, 22, 10); X.fillStyle = '#3f6fb0'; X.fill();                                                                         // the cushion
  X.save(); X.translate(T.x, T.y - 350); P([[0, -26], [-30, -4], [-74, -14], [-46, 14], [-18, 12], [0, 24], [18, 12], [46, 14], [74, -14], [30, -4]]); X.fillStyle = '#e6bc52'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#a8801e'; X.stroke(); circ(0, -6, 12); X.fill(); X.stroke(); X.restore();   // the eagle crest
}
function olyRichFloor(t, sl) {                                                  // (rich) veined marble with soft reflections; the path's paving and flowers
  const x0 = sl ? OLY_EDGE.x : -2000, tt = twos(t);
  for (let i = 0; i < 9; i++) { const y = GROUND + 30 + i * i * 9; line(x0, y, 3000, y, 2, 'rgba(160,150,130,.35)'); }
  for (let i = 0; i < 14; i++) { const x = x0 + 40 + i * 150 + rnd(i) * 60; X.strokeStyle = 'rgba(150,140,125,.35)'; X.lineWidth = 2; X.beginPath(); X.moveTo(x, GROUND + 20); X.quadraticCurveTo(x + 30, GROUND + 70, x + 10 + rnd(i * 3) * 40, GROUND + 160); X.stroke(); }
  if (!sl) return;
  for (let i = 0; i < 22; i++) { const x = -560 + i * 70; line(x, OLY_PATH_Y(x) - 1, x + 6, OLY_PATH_Y(x) + 13, 2, 'rgba(120,112,100,.6)'); }                       // paving joints on the path
  for (let i = 0; i < 30; i++) { const x = -420 + rnd(i * 5 + 2) * 1380; if (x > OLY_EDGE.x - 20) continue; const y = OLY_PATH_Y(x) + 18 + rnd(i * 9) * 120, sw = Math.sin(tt * 1.7 + x * 0.013) * 4;   // flowers by the path
    line(x, y, x + sw, y - 12, 2, '#6a7a4a'); X.fillStyle = ['#f6f2e6', '#f0d060', '#e8a8c0'][i % 3]; for (let k = 0; k < 5; k++) { const an = k * 1.257; circ(x + sw + Math.cos(an) * 3.6, y - 13 + Math.sin(an) * 3.6, 2.6); X.fill(); } circ(x + sw, y - 13, 2); X.fillStyle = '#c89a2a'; X.fill(); }
}
function olyShafts(t) {                                                         // (rich) sun shafts slanting in through the open end
  X.save(); X.globalCompositeOperation = 'screen';
  for (let i = 0; i < 3; i++) { const a = 0.07 + 0.025 * Math.sin(t * 0.6 + i * 2), x = 1080 + i * 260;
    P([[x, -120], [x + 120 + i * 20, -120], [x + 560, GROUND + 120], [x + 360, GROUND + 120]]); X.fillStyle = `rgba(255,244,210,${a})`; X.fill(); }
  X.restore();
}
// (fixA, 1 Dec; c8_end's approved design moved in) the hall's brazier: a bronze bowl on its pole and splayed legs, glowing embers,
// flame tongues flickering on twos, sparks rising, a soft radial glow. f = { low 0..1 (how high it burns), lean -1..1 (a draft bends it, - left) }.
function olyBrazier(t, x, f = {}, seed = 1, n = 0) {
  const tt = twos(t), y = GROUND - 175, lo = f.low ?? 0.7, ln = f.lean || 0;
  { const r = 120 + 230 * lo, g = X.createRadialGradient(x, y - 30, 6, x, y - 30, r); g.addColorStop(0, `rgba(255,170,80,${(0.34 * lo + 0.08) * (0.65 + 0.35 * n)})`); g.addColorStop(1, 'rgba(255,150,70,0)'); X.fillStyle = g; X.fillRect(x - r, y - 30 - r, 2 * r, 2 * r); }   // its light
  line(x, y + 20, x, GROUND, 12, '#6a4a22'); ell(x, GROUND, 40, 8); X.fillStyle = '#4a3218'; X.fill();                           // its pole and foot
  for (const k of [-1, 1]) line(x + k * 8, y + 10, x + k * 46, GROUND, 7, '#6a4a22');                                             // splayed bronze legs either side of the pole
  X.beginPath(); X.moveTo(x - 60, y - 8); X.quadraticCurveTo(x - 54, y + 30, x, y + 32); X.quadraticCurveTo(x + 54, y + 30, x + 60, y - 8); X.closePath();   // the bowl
  { const g = X.createLinearGradient(x - 60, 0, x + 60, 0); g.addColorStop(0, '#7a4e22'); g.addColorStop(0.45, '#c08a44'); g.addColorStop(1, '#5a3818'); X.fillStyle = g; X.fill(); X.lineWidth = 4; X.strokeStyle = '#3a2410'; X.stroke(); }
  line(x - 50, y + 8, x + 50, y + 8, 3, '#e0aa5a', 0.7);                                                                          // a bright band on the bronze
  ell(x, y - 8, 60, 11); X.fillStyle = '#2a1608'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#d09a52'; X.stroke();               // the rim
  ell(x, y - 9, 50, 7); X.fillStyle = `rgba(255,${110 + 60 * lo},40,${0.55 + 0.35 * Math.abs(Math.sin(tt * 3 + seed))})`; X.fill();   // embers glowing
  for (let i = 0; i < 7; i++) { const ex = x - 42 + i * 14, ey = y - 9 + Math.sin(i * 2.3) * 3; circ(ex, ey, 3.2); X.fillStyle = (Math.floor(tt * 12) + i + seed) % 3 ? '#ffb050' : '#ffe08a'; X.fill(); }
  const tongues = [[-30, 0.55], [-14, 0.85], [2, 1], [18, 0.8], [33, 0.5]];
  for (let k = 0; k < 2; k++) tongues.forEach(([dx, hk], i) => {                                                                  // outer flames, then the bright cores
    const fl = 0.75 + 0.25 * Math.sin(tt * 13 + i * 1.7 + seed) + 0.12 * Math.sin(tt * 7.1 + i * 2.9 + seed), h = (24 + 70 * lo) * hk * fl * (k ? 0.55 : 1), w = (k ? 6 : 11) * (0.7 + 0.3 * hk);
    const bx = x + dx * (k ? 0.8 : 1), by = y - 12, tx = bx + ln * h * 0.8 + Math.sin(tt * 9 + i + seed) * 3, ty = by - h;
    X.beginPath(); X.moveTo(bx - w, by); X.quadraticCurveTo(bx - w * 0.9 + ln * h * 0.3, by - h * 0.55, tx, ty); X.quadraticCurveTo(bx + w * 0.9 + ln * h * 0.4, by - h * 0.5, bx + w, by); X.closePath();
    X.fillStyle = k ? '#ffe9a0' : (i % 2 ? '#ff8a2a' : '#ff9e36'); X.fill(); });
  for (let i = 0; i < 4; i++) { const u = (tt * 0.5 + i / 4 + rnd(seed + i) * 0.3) % 1; circ(x - 20 + i * 13 + ln * u * 40 + Math.sin(u * 9 + i) * 6, y - 30 - u * (60 + 90 * lo), 2.4 * (1 - u)); X.fillStyle = `rgba(255,200,110,${1 - u})`; X.fill(); }   // sparks rising
}
// (fixA, 1 Dec; c8_end's design moved in) o.nightDais: the dais redrawn so it reads as three marble steps at night (the plain night steps are
// near-black and the rich blue runner on them read as a tall blue plinth): lit treads, shaded risers, the runner lying on the steps in a night blue
function olyNightDais() {
  const T = OLY_THRONE;
  for (let k = 0; k < 3; k++) { const x0 = T.x - 300 + k * 40, w = 600 - k * 80, y = GROUND - (k + 1) * 60;
    X.fillStyle = '#4c4c5e'; X.fillRect(x0, y, w, 60); X.fillStyle = '#7a7a8e'; X.fillRect(x0, y, w, 13);                  // riser, then the lit tread on top
    line(x0, y + 13, x0 + w, y + 13, 2.5, '#34343f'); line(x0, y + 1, x0 + w, y + 1, 2, '#9a9aae'); X.lineWidth = 3; X.strokeStyle = '#2a2a36'; X.strokeRect(x0, y, w, 60);
    rr(T.x - 62, y, 124, 60, 2); X.fillStyle = '#284670'; X.fill(); X.fillStyle = '#3a5f94'; X.fillRect(T.x - 62, y, 124, 13);   // the runner over the edge of each step
    line(T.x - 62, y + 13, T.x + 62, y + 13, 2.5, '#1a2e4c'); line(T.x - 54, y + 4, T.x - 54, y + 56, 3, '#a8842e'); line(T.x + 54, y + 4, T.x + 54, y + 56, 3, '#a8842e'); }
  { const g = X.createLinearGradient(0, GROUND - 180, 0, GROUND); g.addColorStop(0, 'rgba(255,224,150,.16)'); g.addColorStop(1, 'rgba(255,224,150,0)'); X.fillStyle = g; X.fillRect(T.x - 300, GROUND - 180, 600, 180); }   // the throne's light falls on the steps
}
PLACES.olympus_hall = function (t, o = {}) {
  const n = o.night || 0, tt = twos(t), sl = o.slope || 0, thr = o.throne ?? 1;
  skyGrad(mixC('#8ab0e0', '#080c22', n), mixC('#d8e4f4', '#18203e', n), mixC('#f6f0e0', '#2a3050', n)); if (n > 0) starsField(t, 120, n, 61);
  const rich = o.rich || 0;
  if (rich && n < 0.5) layer(0.12, () => { const g2 = X.createRadialGradient(180, 120, 10, 180, 120, 420); g2.addColorStop(0, 'rgba(255,250,225,.95)'); g2.addColorStop(0.18, 'rgba(255,246,210,.55)'); g2.addColorStop(1, 'rgba(255,246,210,0)'); X.fillStyle = g2; X.fillRect(-300, -360, 960, 960);   // (rich) the sun high on the left
    X.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 5; i++) { const cx = ((i * 520 + t * 8) % 2800) - 500, cy = 120 + rnd(i * 4 + 2) * 220; ell(cx, cy, 120 + 40 * rnd(i), 16); X.fill(); ell(cx + 60, cy - 10, 70, 12); X.fill(); } });   // high wisps drifting
  if (o.windowFace) layer(0.2, () => OURANOS_FACE(t, 600, 200, 0.8, { far: 0.3, ...o.windowFace }));
  if ((o.ocean || 0) > 0) layer(0.25, () => { X.save(); X.globalAlpha = o.ocean;                                                                      // the river Ocean along the far rim
    X.fillStyle = '#5a7a98'; X.fillRect(-2000, 598, 6000, 60); for (let i = 0; i < 26; i++) { const x = -600 + i * 120 + Math.sin(tt * 0.9 + i) * 14; line(x, 606 + (i % 3) * 9, x + 40, 606 + (i % 3) * 9, 3, '#a8c0d8', 0.8); }
    if (o.far) o.far(t);
    X.fillStyle = '#5a7a98'; X.fillRect(-2000, 640, 6000, 90); X.restore(); });
  if ((o.othrys || 0) > 0) layer(0.3, () => { X.save(); X.globalAlpha = o.othrys; olyFarOthrys(t, OLY_FAR_OTH.x, OLY_FAR_OTH.base, 0.6, 1, 0); X.restore(); });   // the same far Othrys as olympus_peak
  layer(0.3, () => { X.fillStyle = mixC('#ffffff', '#3a4058', n); for (let i = 0; i < 7; i++) { const cx = ((i * 420 + t * 14) % 3000) - 500; ell(cx, (rich && sl ? 700 : 620) + rnd(i) * 60, 240, 50); X.fill(); } });   // (rich + slope: lower, so the far Ocean shows)
  const colX = i => 100 + i * 344, cols = [0, 1, 2, 3, 4, 5].filter(i => !sl || colX(i) > 1100);
  if (sl) {                                                                                                                                       // the mountain's shoulder, the path, the river
    X.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) { const cx = ((i * 380 + t * 22) % 2400) - 700; ell(cx, 700 + rnd(i + 9) * 50, 260, 46); X.fill(); }   // the cloud sea against the shoulder
    olyFarEagles(t, o.eagles || 0);
    P([...OLY_RIDGE, [1000, 2000], [-500, 2000]]); X.fillStyle = '#b4b8c4'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#8a8e9c'; P(OLY_RIDGE, false); X.stroke();
    for (let i = 0; i < 18; i++) { const x = -200 + rnd(i * 5 + 3) * 1150, y = 700 + rnd(i * 7 + 1) * 180; if (y < OLY_PATH_Y(x) - 20) { ell(x, y, 22 + 20 * rnd(i), 6); X.fillStyle = '#a0a4b2'; X.fill(); } }   // rock seams
    olyRiver(t, o);
    P([[OLY_EDGE.x, GROUND], [-600, OLY_PATH_Y(-600)], [-600, 2000], [OLY_EDGE.x, 2000]]); X.fillStyle = '#9a968e'; X.fill();                     // the near face under the path
    line(-600, OLY_PATH_Y(-600) + 6, OLY_EDGE.x, GROUND + 6, 16, '#c8c0b0');                                                                         // the worn path
    for (let i = 0; i < 26; i++) { const x = -300 + rnd(i * 3 + 7) * 1280, y = OLY_PATH_Y(x) + 26 + rnd(i * 11) * 160, sw = Math.sin(tt * 1.6 + x * 0.01) * 5; line(x, y, x + sw, y - 14 - 8 * rnd(i), 3, '#7a7e5a'); }   // tufts in the wind
  }
  X.fillStyle = mixC('#ece6da', '#4a4a5a', n); X.fillRect(sl ? 1060 : -2000, -1200, 6000, 150);                                                       // the roof beam
  for (const i of cols) { const x = colX(i); rr(x - 42, -100, 84, GROUND + 100, 8); X.fillStyle = mixC('#f4efe4', '#5a5a6a', n); X.fill(); X.strokeStyle = mixC('#c8c0b0', '#3a3a48', n); X.lineWidth = 3; for (let k = -24; k <= 24; k += 16) { X.beginPath(); X.moveTo(x + k, -100); X.lineTo(x + k, GROUND); X.stroke(); } }
  X.fillStyle = mixC('#e0d8c8', '#3a3a48', n); X.fillRect(sl ? OLY_EDGE.x : -2000, GROUND, 6000, 2000);
  if (rich) olyRichFloor(t, sl);
  if (sl) { X.fillStyle = '#c8c0b0'; X.fillRect(OLY_EDGE.x, GROUND, 6000, 8); }                                                                     // the floor's lip
  const T = OLY_THRONE;
  if (o.nightDais) olyNightDais();                                                                                                                 // (opt-in) the night steps + runner
  else for (let k = 0; k < 3; k++) { X.fillStyle = mixC('#d8d0c0', '#343442', n); X.fillRect(T.x - 300 + k * 40, GROUND - (k + 1) * 60, 600 - k * 80, 60); }                      // steps up to the throne
  if (thr) { X.fillStyle = mixC('#d8a93a', '#6a5a2a', n); rr(T.x - 110, T.y - 340, 220, 300, 24); X.fill(); rr(T.x - 130, T.y - 70, 260, 40, 10); X.fill(); }   // the frontal gold throne (o.throne 0 hides it)
  if (rich) olyRichHall(t, cols, colX, sl, thr, o.nightDais);
  (sl ? [1700] : [380, 1700]).forEach((x, i) => olyBrazier(t, x, o.fire, i * 3 + 1, n));                                                       // the braziers (o.fire {low, lean})
  if (sl) (rich ? olyBasinTall : olyBasin)(t, o);
  if (rich) olyShafts(t);
  dust(t, 22, 'rgba(255,226,150,.55)', sl ? 1040 : -200, 80, sl ? 1100 : 2300, 760, 9, 63);                                                       // gold motes in the light
  if (o.floorFace) GAIA_FACE(t, 760, 980, 0.9, { kind: 'floor', ...o.floorFace });
  if (o.back) o.back(t);
  if ((o.table || 0) > 0) { X.save(); X.globalAlpha = o.table; rr(300, GROUND - 120, 1100, 30, 8); X.fillStyle = '#b8945a'; X.fill(); for (const x of [340, 1340]) { X.fillRect(x, GROUND - 90, 24, 90); }
    if ((o.feast || 0) > 0) for (let i = 0; i < 7; i++) { const x = 380 + i * 150; ell(x, GROUND - 126, 46, 14); X.fillStyle = '#d8a93a'; X.fill(); circ(x, GROUND - 138, 16); X.fillStyle = ['#c8372b', '#e8c060', '#8a4a8a'][i % 3]; X.fill(); }
    X.restore(); }
  if (o.cast) o.cast(t);
  if (sl && (o.mist || 0) > 0) for (let i = 0; i < 10; i++) { const cx = -460 + i * 120 + Math.sin(t * 0.4 + i) * 40 + Math.sin(t * 0.13 + i * 2) * 60, cy = 1020 + rnd(i * 3) * 100, a = 0.85 * o.mist * (0.6 + 0.4 * rnd(i));   // the mist bank over the path's foot (soft puffs)
    X.save(); X.translate(cx, cy); X.scale(1, 0.4); const g = X.createRadialGradient(0, 0, 10, 0, 0, 240); g.addColorStop(0, `rgba(250,250,255,${a})`); g.addColorStop(0.55, `rgba(250,250,255,${a * 0.6})`); g.addColorStop(1, 'rgba(250,250,255,0)'); X.fillStyle = g; X.fillRect(-240, -240, 480, 480); X.restore(); }
  if (o.front) o.front(t);
};
// ---------- Olympus peak: the war landscape (owner c6_call, 26 Nov; options and landmarks in the header) ----------
const OLY_PEAK = { x: 1490, y: 272 }, OTH_PEAK = { x: 430, y: 330 }, OLY_BEAM = { x: 1200, y: 960 };
const OLY_TOP = [[840, 1200], [1000, 900], [1120, 770], [1235, 590], [1318, 430], [1362, 330], [1392, 290], [1440, 278], [1490, 272], [1540, 274], [1590, 284], [1624, 304], [1664, 362], [1724, 470], [1804, 600], [1904, 712], [2160, 800], [2160, 1200]];
const OTH_TOP = [[-260, 1200], [-260, 760], [-120, 640], [20, 520], [130, 420], [214, 352], [262, 336], [320, 331], [380, 328], [430, 330], [480, 328], [540, 332], [594, 344], [652, 410], [730, 540], [820, 680], [930, 840], [1060, 1200]];
function olyPolyY(pts, x) { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; if (b[0] > a[0] && x >= a[0] && x <= b[0]) return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return x < pts[1][0] ? pts[1][1] : pts[pts.length - 2][1]; }
function OLY_Y(x) { return olyPolyY(OLY_TOP, x); }
function OTH_Y(x) { return olyPolyY(OTH_TOP, x); }
function FOOT_Y(x) { return 902 + 20 * Math.sin(x * 0.0058 + 1.1) + 9 * Math.sin(x * 0.017 + 0.4); }
function olyFire(t, x, y, k, seed) {                                     // a brazier on Othrys's ledge (bowl at x, y)
  const tt = twos(t), fl = 1 + 0.18 * Math.sin(tt * 13 + seed) + 0.1 * Math.sin(tt * 7.1 + seed * 2);
  const g = X.createRadialGradient(x, y - 10, 2, x, y - 10, 70); g.addColorStop(0, `rgba(255,120,50,${0.5 * k})`); g.addColorStop(1, 'rgba(255,120,50,0)'); X.fillStyle = g; X.fillRect(x - 70, y - 80, 140, 150);
  line(x, y, x, y + 16, 3, '#1a1418'); P([[x - 9, y - 2], [x + 9, y - 2], [x + 6, y + 4], [x - 6, y + 4]]); X.fillStyle = '#2a2026'; X.fill();
  if (k <= 0) return; P([[x - 7, y - 2], [x - 4, y - 14 * fl * k], [x, y - 22 * fl * k], [x + 4, y - 12 * fl * k], [x + 7, y - 2]]); X.fillStyle = '#ff8a3a'; X.fill();
  P([[x - 3, y - 2], [x, y - 11 * fl * k], [x + 3, y - 2]]); X.fillStyle = '#ffe08a'; X.fill();
}
// ---------- Olympus peak, the near sets (c6_call round 2, 27 Nov): o.view 'summit' | 'valley' | 'othrys' (default: the plane above) ----------
// Each near set is drawn at the normal people scale (s 0.5-1.0), so mediums and close-ups never zoom the war landscape 6-13x.
const OLYS = { edge: 520, y: 880 };                                   // summit: the path from the valleys tops out at x edge (left); people stand on OLYS_Y(x)
function OLYS_Y(x) { const f = v => OLYS.y + 6 * Math.sin(v * 0.006 + 0.4) + 3 * Math.sin(v * 0.019); return x >= OLYS.edge ? f(x) : f(OLYS.edge) + (OLYS.edge - x) * 0.42; }
const OLYS_ROCKS = [[1700, 64, 1], [196, 40, 2], [1920, 90, 3], [880, 22, 4]];   // [x, size, seed] snow-capped rocks on the summit
const OLYV = { gap: [1330, 1790], peak: { x: 1560, y: 232 }, oak: { x: 250, y: 884 }, beam: { x: 980, y: 900 } };   // valley: the cloud gap, Olympus's summit seen through it (layer 0.4), the oak, where the light lands
function OLYV_Y(x) { const f = v => 884 + 6 * Math.sin(v * 0.004 + 1) + 3 * Math.sin(v * 0.013); return x < 1150 ? f(x) : f(x) - (x - 1150) * 0.34; }   // the near meadow, rising at the right onto the foothill path
function OLYV_RIVER_Y(x) { return x < 1250 ? 986 + 22 * Math.sin(x * 0.0032 + 0.5) : 986 + 22 * Math.sin(1250 * 0.0032 + 0.5) + (x - 1250) * 0.42; }   // the river's middle line (near ground, in front of the meadow)
const OTHL = { edge: 1730, fires: [330, 1540] };                       // Othrys's summit ledge: it ends at x edge (the drop toward Olympus); two tall braziers
function OTHL_Y(x) { return 905 + 7 * Math.sin(x * 0.005 + 0.2) + 4 * Math.sin(x * 0.017); }
const OLY_NEAR = { hz: 700 };                                           // this frame's horizon (o.hz)
function olyPuff(x, y, w, h, col, lit) {                               // one cloud: four soft lobes, a lit top
  X.fillStyle = col; ell(x, y, w, h); X.fill(); ell(x - w * 0.42, y + h * 0.12, w * 0.55, h * 0.8); X.fill(); ell(x + w * 0.45, y + h * 0.1, w * 0.5, h * 0.75); X.fill(); ell(x + w * 0.08, y - h * 0.45, w * 0.5, h * 0.75); X.fill();
  if (lit) { X.fillStyle = lit; ell(x + w * 0.12, y - h * 0.62, w * 0.36, h * 0.3); X.fill(); }
}
function olySunAt(t, sx, sy, a, rays = 0.16) {
  const g = X.createRadialGradient(sx, sy, 10, sx, sy, 560); g.addColorStop(0, `rgba(255,246,210,${0.95 * a})`); g.addColorStop(0.25, `rgba(255,236,180,${0.42 * a})`); g.addColorStop(1, 'rgba(255,236,180,0)'); X.fillStyle = g; X.fillRect(sx - 600, sy - 600, 1200, 1200);
  X.save(); X.globalAlpha = rays * a; X.fillStyle = '#fff6d8'; for (let i = 0; i < 9; i++) { const an = i * Math.PI * 2 / 9 + t * 0.03; P([[sx, sy], [sx + Math.cos(an - 0.06) * 1000, sy + Math.sin(an - 0.06) * 1000], [sx + Math.cos(an + 0.06) * 1000, sy + Math.sin(an + 0.06) * 1000]]); X.fill(); } X.restore();
  circ(sx, sy, 46); X.fillStyle = `rgba(255,250,228,${a})`; X.fill();
}
function olyEagles(t, n, cx, cy, rx, ry, sz, col = '#3a3a48') {          // eagles gliding in slow circles (wings bend on twos)
  const tb = twos(t); X.strokeStyle = col; X.lineCap = 'round'; X.lineWidth = sz * 0.22;
  for (let i = 0; i < n; i++) { const a = tb * 0.2 + i * 2.4, x = cx + Math.cos(a) * rx * (1 + 0.2 * i), y = cy + Math.sin(a) * ry + i * sz * 2, f = Math.sin(tb * 5 + i) * sz * 0.35;
    X.beginPath(); X.moveTo(x - sz, y - f); X.quadraticCurveTo(x - sz * 0.45, y - sz * 0.42, x, y); X.quadraticCurveTo(x + sz * 0.45, y - sz * 0.42, x + sz, y - f); X.stroke(); }
}
// the far dark peak of Othrys (summit set, its own layer): storm cap rolling, red glow, two brazier sparks; storm 0..1 = lightning inside the cap
function olyFarOthrys(t, x, base, k, fires, storm) {
  const tt = twos(t);
  for (let i = 0; i < 7; i++) { const cx = x + Math.sin(t * 0.13 + i * 1.7) * 140 * k + (i - 3) * 90 * k, cy = base - 360 * k + rnd(i * 3) * 70 * k + Math.sin(t * 0.3 + i) * 6 * k;
    X.fillStyle = i % 2 ? '#2e2838' : '#3a3346'; ell(cx, cy, (150 + 50 * rnd(i)) * k, (44 + 14 * rnd(i * 5)) * k); X.fill(); }
  if (fires > 0) { const g = X.createRadialGradient(x, base - 300 * k, 6, x, base - 300 * k, 260 * k); g.addColorStop(0, `rgba(210,80,40,${(0.3 + 0.06 * Math.sin(tt * 3)) * fires})`); g.addColorStop(1, 'rgba(210,80,40,0)'); X.fillStyle = g; X.fillRect(x - 300 * k, base - 600 * k, 600 * k, 560 * k); }
  if (storm > 0) { const g = X.createRadialGradient(x - 40 * k, base - 380 * k, 6, x - 40 * k, base - 380 * k, 300 * k); g.addColorStop(0, `rgba(236,232,255,${0.85 * storm})`); g.addColorStop(1, 'rgba(236,232,255,0)'); X.fillStyle = g; X.fillRect(x - 360 * k, base - 700 * k, 720 * k, 640 * k);
    X.strokeStyle = `rgba(250,248,255,${storm})`; X.lineWidth = 4 * k; X.beginPath(); X.moveTo(x - 90 * k, base - 400 * k); X.lineTo(x - 60 * k, base - 360 * k); X.lineTo(x - 80 * k, base - 345 * k); X.lineTo(x - 40 * k, base - 300 * k); X.stroke(); }
  X.fillStyle = '#3a3444'; P([[x - 460 * k, base + 40], [x - 260 * k, base - 160 * k], [x - 130 * k, base - 250 * k], [x - 60 * k, base - 292 * k], [x + 30 * k, base - 298 * k], [x + 100 * k, base - 284 * k], [x + 190 * k, base - 210 * k], [x + 340 * k, base - 90 * k], [x + 480 * k, base + 40]]); X.fill();
  X.fillStyle = '#2c2634'; P([[x + 30 * k, base - 298 * k], [x + 100 * k, base - 284 * k], [x + 190 * k, base - 210 * k], [x + 340 * k, base - 90 * k], [x + 480 * k, base + 40], [x + 120 * k, base + 40], [x + 40 * k, base - 160 * k]]); X.fill();
  X.fillStyle = '#4a4352'; X.fillRect(x - 60 * k, base - 294 * k, 160 * k, 4 * k);
  for (const [dx, sd] of [[-50, 1], [80, 2]]) { const fl = (1 + 0.25 * Math.sin(tt * 11 + sd)) * fires; circ(x + dx * k, base - 300 * k, 5 * k * fl + 0.5); X.fillStyle = '#ffb04a'; X.fill(); }
}
// the far bright peak of Olympus (Othrys set, its own layer): snow, the sun behind it, a glint on its summit (o.glint 0..1)
function olyFarOlympus(t, x, base, k, glint) {
  X.fillStyle = '#c8ccd8'; P([[x - 480 * k, base + 40], [x - 280 * k, base - 170 * k], [x - 120 * k, base - 290 * k], [x - 30 * k, base - 330 * k], [x + 40 * k, base - 326 * k], [x + 140 * k, base - 270 * k], [x + 300 * k, base - 140 * k], [x + 500 * k, base + 40]]); X.fill();
  X.fillStyle = '#aab0c4'; P([[x - 30 * k, base - 330 * k], [x - 120 * k, base - 290 * k], [x - 280 * k, base - 170 * k], [x - 480 * k, base + 40], [x - 160 * k, base + 40], [x - 60 * k, base - 150 * k]]); X.fill();
  X.fillStyle = '#f4f6fa'; P([[x - 160 * k, base - 250 * k], [x - 120 * k, base - 290 * k], [x - 30 * k, base - 330 * k], [x + 40 * k, base - 326 * k], [x + 140 * k, base - 270 * k], [x + 200 * k, base - 220 * k], [x + 140 * k, base - 230 * k], [x + 90 * k, base - 200 * k], [x + 30 * k, base - 236 * k], [x - 30 * k, base - 196 * k], [x - 90 * k, base - 236 * k]]); X.fill();
  if (glint > 0) { X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, base - 340 * k, 2, x, base - 340 * k, 220 * k); g.addColorStop(0, `rgba(255,255,230,${0.9 * glint})`); g.addColorStop(1, 'rgba(255,255,230,0)'); X.fillStyle = g; X.fillRect(x - 240 * k, base - 580 * k, 480 * k, 480 * k); X.restore(); }
}
// the sea of clouds from the horizon hz down (people's mountains stand in it); light 0..1 from the right; dark 0..1 (Othrys's side)
function olyCloudSea(t, hz, dark) {
  X.fillStyle = mixC('#e6ecf6', '#6a6478', dark); X.fillRect(-2500, hz + 10, 7000, 3000);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 15; i++) { const cx = ((i * 230 + r * 110 + t * (6 + 4 * r)) % 3450) - 760, cy = hz + r * 58 + 18 * rnd(i * 3 + r), u = clamp((cx + 200) / 2300);
    olyPuff(cx, cy, (110 + 40 * r) * (0.8 + 0.4 * rnd(i + r * 7)), (30 + 9 * r) * (0.8 + 0.3 * rnd(i * 2 + r)), mixC(mixC('#a8b0c4', '#ffffff', u), mixC('#4a4458', '#7a7088', u), dark), dark > 0.5 ? null : 'rgba(255,255,255,.75)'); }
}
// blowing snow / embers over the whole frame, screen-sized at any zoom (drawn in screen space)
function olyFlecks(t, n, col, sp0, dir = -1, seed = 1, up = 0.3) {
  X.save(); X.setTransform(1, 0, 0, 1, typeof OFFX === 'number' ? OFFX : 0, 0);
  for (let i = 0; i < n; i++) { const sp = sp0 * (0.6 + 0.8 * rnd(i * 3 + seed)), x = ((rnd(i + seed * 5) * 2200 + dir * t * sp) % 2200 + 2200) % 2200 - 140, y = ((rnd(i * 7 + seed) * 1200 - up * t * sp + Math.sin(t * 1.3 + i) * 14) % 1200 + 1200) % 1200 - 60;
    circ(x, y, 1.6 + 2.6 * rnd(i * 11 + seed)); X.fillStyle = col; X.fill(); }
  X.restore();
}
// beams of sun falling from (x0, y0) to a pool of light at (x1, y1); a 0..1
function olyBeams(t, x0, y0, x1, y1, w0, w1, a) {
  if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 4; k++) { const aa = a * (0.13 - k * 0.022) * (1 + 0.15 * Math.sin(t * 2 + k)), dx = (k - 1.5) * w0 * 0.6, ex = (k - 1.5) * w1 * 0.5;
    const g = X.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(255,236,170,${aa})`); g.addColorStop(1, `rgba(255,236,170,${aa * 0.55})`); X.fillStyle = g;
    P([[x0 + dx - w0 * 0.3, y0], [x0 + dx + w0 * 0.3, y0], [x1 + ex + w1 * 0.4, y1], [x1 + ex - w1 * 0.4, y1]]); X.fill(); }
  ell(x1, y1, w1 * 1.4, w1 * 0.3); X.fillStyle = `rgba(255,236,170,${0.2 * a})`; X.fill(); X.restore();
}
// SUMMIT: Olympus's snowy top, near. o.behind(t) hook (opt-in): drawn before the snow, so people climbing up behind the rim show only above it. o.hz horizon (default 700; a low angle passes ~840), o.far 0..1 (far Othrys left, default 1),
// o.farX (its x in the 0.25 layer, default 250), o.fires, o.storm (lightning in its cap), o.beams 0..1 (sun through the cloud sea at
// the left, below the summit's edge), o.flash 0..1 + o.flashAt [x, y] (a white burst of light), o.fore 1 (snowy rocks in the near corners)
function olySummit(t, o) {
  const hz = o.hz ?? OLY_NEAR.hz, tt = twos(t), far = o.far ?? 1;
  { const g = X.createLinearGradient(0, -500, 0, hz + 40); g.addColorStop(0, '#3e70c0'); g.addColorStop(0.6, '#9cc0ee'); g.addColorStop(1, '#eef4fb'); X.fillStyle = g; X.fillRect(-2500, -2000, 7000, 5000); }
  layer(0.08, () => olySunAt(t, 1720, 70, o.sun ?? 1));
  layer(0.15, () => { for (let i = 0; i < 6; i++) { const cx = ((i * 520 + t * 7 * (0.6 + rnd(i))) % 3300) - 700, cy = 110 + rnd(i * 3) * 180; olyPuff(cx, cy, 120 + 60 * rnd(i * 2), 16 + 6 * rnd(i), 'rgba(255,255,255,.55)', null); } });   // thin high cloud drifting
  if (far > 0) layer(0.25, () => { X.save(); X.globalAlpha = far; olyFarOthrys(t, o.farX ?? 250, hz + 10, 0.9, o.fires ?? 1, o.storm || 0); X.restore(); });
  layer(0.4, () => olyEagles(t, 2, 700, hz - 440, 260, 40, 26));
  layer(0.45, () => olyCloudSea(t, hz, 0));
  if ((o.beams || 0) > 0) layer(0.45, () => olyBeams(t, 760, -200, 320, hz + 120, 160, 280, o.beams));
  if (o.behind) o.behind(t);                                                 // someone climbing up the far side: the rim hides their legs
  // the summit: the snow surface (the path slopes down to the left of OLYS.edge), rock outcrops on the slope
  { const g = X.createLinearGradient(0, OLYS.y - 20, 0, 1300); g.addColorStop(0, '#f6f9fd'); g.addColorStop(1, '#d4dcea'); X.fillStyle = g; X.beginPath(); X.moveTo(-900, 2200); for (let x = -900; x <= 3000; x += 20) X.lineTo(x, OLYS_Y(x)); X.lineTo(3000, 2200); X.fill(); }
  X.strokeStyle = 'rgba(150,164,190,.8)'; X.lineWidth = 3; X.beginPath(); for (let x = -900; x <= 3000; x += 20) x === -900 ? X.moveTo(x, OLYS_Y(x)) : X.lineTo(x, OLYS_Y(x)); X.stroke();
  for (let i = 0; i < 5; i++) { const x = -420 + i * 190 + rnd(i * 7) * 50, y = OLYS_Y(x) + 70 + rnd(i * 3) * 80, r = 26 + 18 * rnd(i * 5);   // dark rock breaking through the snow below the path
    P([[x - r * 1.4, y + r * 0.4], [x - r * 0.9, y - r * 0.5], [x, y - r * 0.8], [x + r, y - r * 0.3], [x + r * 1.4, y + r * 0.4]]); X.fillStyle = '#6e7488'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#4a4e5c'; X.stroke();
    P([[x - r * 0.9, y - r * 0.5], [x, y - r * 0.8], [x + r, y - r * 0.3], [x + r * 0.4, y - r * 0.4], [x - r * 0.3, y - r * 0.35]]); X.fillStyle = '#f2f6fb'; X.fill(); }
  X.fillStyle = 'rgba(176,192,220,.45)'; for (let i = 0; i < 9; i++) { const x = -200 + i * 290 + rnd(i) * 80; ell(x, OLYS_Y(x) + 60 + rnd(i * 3) * 90, 120 + 60 * rnd(i * 5), 10 + 4 * rnd(i)); X.fill(); }   // soft blue drift shadows
  X.fillStyle = 'rgba(160,172,196,.55)'; for (let i = 0; i < 14; i++) { const x = -300 + i * 62, y = OLYS_Y(x) + 8 + (i % 2) * 10; ell(x, y, 9, 4, 0.2); X.fill(); }   // footprints up the path
  for (const [x, r, sd] of OLYS_ROCKS) { const y = OLYS_Y(x) + 4;                                                                       // snow-capped rocks
    P([[x - r * 1.3, y], [x - r * 1.1, y - r * 0.7], [x - r * 0.4, y - r * 1.05], [x + r * 0.5, y - r * 0.9], [x + r * 1.2, y - r * 0.4], [x + r * 1.35, y]]); X.fillStyle = '#7a8092'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#4a4e5c'; X.stroke();
    P([[x - r * 1.1, y - r * 0.62], [x - r * 0.4, y - r * 1.05], [x + r * 0.5, y - r * 0.9], [x + r * 1.1, y - r * 0.46], [x + r * 0.6, y - r * 0.6], [x, y - r * 0.7], [x - r * 0.6, y - r * 0.55]]); X.fillStyle = '#f4f7fc'; X.fill(); }
  for (let i = 0; i < 12; i++) { const x = rnd(i * 3.1) * 2400 - 200, y = OLYS_Y(x) + 20 + rnd(i * 4.3) * 170, a = Math.max(0, Math.sin(tt * 3 + i * 1.7)); if (a > 0.6) { X.fillStyle = `rgba(255,255,255,${a})`; circ(x, y, 3); X.fill(); } }   // glints on the snow
  if (o.back) o.back(t);
  if (o.cast) o.cast(t);
  if ((o.flash || 0) > 0) { const [fx, fy] = o.flashAt || [1100, 300]; X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(fx, fy, 10, fx, fy, 900); g.addColorStop(0, `rgba(255,255,235,${0.75 * o.flash})`); g.addColorStop(1, 'rgba(255,255,235,0)'); X.fillStyle = g; X.fillRect(fx - 900, fy - 900, 1800, 1800); X.restore(); }
  if (o.fore) layer(1.25, () => { for (const [x, w] of [[-60, 240], [2000, 280]]) { const y = 1150; P([[x - w, y + 200], [x - w * 0.8, y - 40], [x - w * 0.3, y - 120], [x + w * 0.4, y - 90], [x + w, y + 200]]); X.fillStyle = '#6a7084'; X.fill(); P([[x - w * 0.8, y - 40], [x - w * 0.3, y - 120], [x + w * 0.4, y - 90], [x + w * 0.2, y - 50], [x - w * 0.5, y - 30]]); X.fillStyle = '#eef2f8'; X.fill(); } });
  olyFlecks(t, 70, 'rgba(255,255,255,.85)', 140, -1, 3);
  if (o.front) o.front(t);
}
// VALLEY: the green valleys under the cloud band. A gap in the clouds (OLYV.gap, upper right) shows Olympus's sunlit summit (layer
// 0.4, its top at OLYV.peak; o.far(t) = a hook drawn inside that layer: tiny Zeus stands at OLYV.peak); light pours through the gap
// (o.beams 0..1, landing at OLYV.beam). The near meadow OLYV_Y(x) rises at the right onto the foothill path; the river runs in front
// of the meadow (OLYV_RIVER_Y(x)); the oak at OLYV.oak (o.oakGlow 0..1: a seam of light opens in its trunk). o.back is drawn
// BEHIND the oak's trunk (someone stepping out of it), o.cast in front. Life: river flow and glints, grass and flowers in the wind,
// the oak's leaves, butterflies, birds, the cloud band drifting, far climbers on the zigzag path (o.climbers 0..1, default 1).
function olyValley(t, o) {
  const tt = twos(t), [g0, g1] = OLYV.gap, bm = o.beams || 0;
  { const g = X.createLinearGradient(0, -200, 0, 700); g.addColorStop(0, '#8fb4e6'); g.addColorStop(1, '#e8eef4'); X.fillStyle = g; X.fillRect(-2500, -2000, 7000, 5000); }
  layer(0.4, () => { const { x, y } = OLYV.peak;                                                                                  // Olympus's summit above the clouds, sunlit
    olySunAt(t, x + 260, y - 120, 0.9, 0.12);
    X.fillStyle = '#c8ccd8'; P([[x - 520, y + 520], [x - 220, y + 120], [x - 90, y + 14], [x - 20, y], [x + 50, y + 4], [x + 140, y + 60], [x + 300, y + 230], [x + 560, y + 520]]); X.fill();
    X.fillStyle = '#f6f8fc'; P([[x - 220, y + 120], [x - 90, y + 14], [x - 20, y], [x + 50, y + 4], [x + 140, y + 60], [x + 240, y + 160], [x + 150, y + 140], [x + 80, y + 170], [x, y + 130], [x - 80, y + 160], [x - 160, y + 130]]); X.fill();
    if (o.far) o.far(t); });
  layer(0.5, () => { X.fillStyle = '#9ab8a8'; P([[-1200, 1000], [-1200, 600], [-600, 560], [0, 590], [500, 548], [900, 590], [1300, 560], [1800, 600], [2600, 570], [3200, 610], [3200, 1000]]); X.fill(); });   // far hills
  layer(0.6, () => { X.fillStyle = '#86a46e'; P([[1000, 1100], [1100, 700], [1300, 560], [1500, 430], [1700, 320], [1900, 230], [2400, 120], [3000, 120], [3000, 1100]]); X.fill();   // Olympus's foot rising into the clouds
    X.fillStyle = '#9aa88a'; P([[1500, 430], [1700, 320], [1900, 230], [2400, 120], [2400, 300], [1900, 380], [1640, 470]]); X.fill();
    X.strokeStyle = '#c8b88a'; X.lineWidth = 6; X.beginPath(); X.moveTo(1120, 700); X.lineTo(1400, 640); X.lineTo(1260, 560); X.lineTo(1560, 470); X.lineTo(1440, 410); X.lineTo(1760, 330); X.stroke();   // the zigzag path up
    const cl = o.climbers ?? 1;                                                                                                   // far small gods climbing it
    if (cl > 0) for (let i = 0; i < 6; i++) { const u = ((tt * 0.035 + i / 6) % 1), seg = [[1120, 700], [1400, 640], [1260, 560], [1560, 470], [1440, 410], [1760, 330]], f = u * 5, k = Math.min(4, Math.floor(f)), v = f - k;
      const x = lerp(seg[k][0], seg[k + 1][0], v), y = lerp(seg[k][1], seg[k + 1][1], v) - 2, h = 18, ph = tt * 8 + i;
      X.save(); X.globalAlpha = cl; X.fillStyle = ['#c8b48c', '#4a7896', '#a6977e', '#5e6e34', '#c8a0b8', '#9a8a68'][i]; rr(x - 4, y - h, 8, h * 0.7, 3); X.fill(); circ(x, y - h - 3, 4); X.fillStyle = '#dcb894'; X.fill();
      line(x - 2, y - h * 0.3, x - 2 + Math.sin(ph) * 3, y, 2, '#3a3a48'); line(x + 2, y - h * 0.3, x + 2 - Math.sin(ph) * 3, y, 2, '#3a3a48'); X.restore(); } });
  layer(0.7, () => {                                                                                                               // the cloud band's underside, with the gap
    X.fillStyle = '#c4ccd8'; X.beginPath(); X.moveTo(-1500, -900); X.lineTo(-1500, 150); for (let x = -1500; x <= 3400; x += 40) { const inGap = x > g0 && x < g1 ? Math.sin(Math.PI * (x - g0) / (g1 - g0)) : 0; X.lineTo(x, 150 + 30 * Math.sin(x * 0.01 + t * 0.2) - inGap * 560); } X.lineTo(3400, -900); X.fill();
    for (let i = 0; i < 22; i++) { const cx = ((i * 180 + t * 9 * (0.6 + rnd(i))) % 4100) - 1000, gap = cx > g0 - 60 && cx < g1 + 60; if (gap) continue; const cy = 170 + rnd(i * 3) * 80, near = Math.max(0, 1 - Math.min(Math.abs(cx - g0), Math.abs(cx - g1)) / 400);
      olyPuff(cx, cy, 150 + 50 * rnd(i * 2), 46 + 12 * rnd(i), mixC('#aab2c2', '#fff4dc', near * 0.8), near > 0.2 ? `rgba(255,236,190,${0.6 * near})` : null); }
    for (const [cx, k] of [[g0 + 30, 1], [g1 - 30, -1]]) olyPuff(cx + Math.sin(t * 0.3) * 10, 150, 140, 70, '#fff2d6', 'rgba(255,248,226,.8)'); });   // the gap's sunlit edges
  layer(0.8, () => {                                                                                                               // the far meadows and small trees
    X.fillStyle = '#7aa05a'; P([[-1200, 1100], [-1200, 760], [-400, 730], [300, 750], [900, 720], [1400, 760], [2600, 720], [3200, 760], [3200, 1100]]); X.fill();
    for (let i = 0; i < 18; i++) { const x = -500 + i * 150 + rnd(i * 3) * 60, y = 742 + rnd(i * 5) * 30, r = 16 + 10 * rnd(i), sw = Math.sin(tt * 1.6 + i) * 2;
      line(x, y, x, y - r, 5, '#5a4630'); circ(x + sw, y - r * 1.5, r); X.fillStyle = i % 3 ? '#4e7a3e' : '#5e8a46'; X.fill(); }
    X.strokeStyle = '#6a8a4a'; X.lineWidth = 4; for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(-600 + i * 700, 790); X.quadraticCurveTo(-300 + i * 700, 770, 0 + i * 700, 790); X.stroke(); } });   // hedgerows
  // the near meadow
  X.fillStyle = '#6e9a4e'; X.beginPath(); X.moveTo(-900, 2200); for (let x = -900; x <= 3000; x += 20) X.lineTo(x, OLYV_Y(x)); X.lineTo(3000, 2200); X.fill();
  X.strokeStyle = '#5a8442'; X.lineWidth = 3; X.beginPath(); for (let x = -900; x <= 3000; x += 20) x === -900 ? X.moveTo(x, OLYV_Y(x)) : X.lineTo(x, OLYV_Y(x)); X.stroke();
  X.strokeStyle = 'rgba(200,184,140,.9)'; X.lineWidth = 16; X.beginPath(); X.moveTo(760, OLYV_Y(760) + 30); X.quadraticCurveTo(1000, OLYV_Y(1000) + 10, 1150, OLYV_Y(1150) + 6); for (let x = 1150; x <= 2600; x += 40) X.lineTo(x, OLYV_Y(x) + 6); X.stroke();   // the foot path
  // the river in front of the meadow (banks, water, flow, glints, reeds, stones)
  X.beginPath(); for (let x = -900; x <= 3000; x += 20) x === -900 ? X.moveTo(x, OLYV_RIVER_Y(x) - 40) : X.lineTo(x, OLYV_RIVER_Y(x) - 40); for (let x = 3000; x >= -900; x -= 20) X.lineTo(x, OLYV_RIVER_Y(x) + 40); X.closePath(); X.fillStyle = '#8a7a52'; X.fill();
  X.beginPath(); for (let x = -900; x <= 3000; x += 20) x === -900 ? X.moveTo(x, OLYV_RIVER_Y(x) - 30) : X.lineTo(x, OLYV_RIVER_Y(x) - 30); for (let x = 3000; x >= -900; x -= 20) X.lineTo(x, OLYV_RIVER_Y(x) + 30); X.closePath();
  { const g = X.createLinearGradient(0, 940, 0, 1040); g.addColorStop(0, '#7ab0d0'); g.addColorStop(1, '#4a86ae'); X.fillStyle = g; X.fill(); }
  X.lineCap = 'round'; for (let i = 0; i < 40; i++) { const x0 = ((rnd(i * 2.3) * 3600 + t * 70 * (0.7 + 0.5 * rnd(i))) % 3600) - 700, y0 = OLYV_RIVER_Y(x0) + (rnd(i * 5.1) - 0.5) * 44; line(x0, y0, x0 + 30 + 20 * rnd(i), OLYV_RIVER_Y(x0 + 30) + (rnd(i * 5.1) - 0.5) * 44, 3, 'rgba(230,244,255,.75)'); }
  for (let i = 0; i < 10; i++) { const x = rnd(i * 7.7) * 2600 - 300, a = Math.max(0, Math.sin(tt * 4 + i * 2.1)); if (a > 0.5) { circ(x, OLYV_RIVER_Y(x) + (rnd(i) - 0.5) * 30, 4); X.fillStyle = `rgba(255,255,255,${a})`; X.fill(); } }
  for (let i = 0; i < 9; i++) { const x = -260 + i * 300 + rnd(i * 3) * 120, y = OLYV_RIVER_Y(x) + (i % 2 ? 34 : -36); ell(x, y, 22 + 10 * rnd(i), 11); X.fillStyle = '#8a8478'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#5a5448'; X.stroke(); }   // stones on the banks
  X.strokeStyle = '#4a7a3a'; X.lineWidth = 4; for (let i = 0; i < 26; i++) { const x = -300 + i * 105 + rnd(i * 9) * 40, y = OLYV_RIVER_Y(x) - 34, sw = Math.sin(tt * 2 + i * 0.7) * 6; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + sw * 0.5, y - 26, x + sw, y - 48 - 12 * rnd(i)); X.stroke(); }   // reeds
  // the oak (its trunk drawn after o.back: whoever is drawn in o.back steps out from inside it)
  if (o.back) o.back(t);
  { const { x, y } = OLYV.oak, sw = Math.sin(tt * 1.3) * 4;
    X.fillStyle = '#5a4230'; P([[x - 62, y + 6], [x - 40, y - 140], [x - 44, y - 300], [x - 20, y - 380], [x + 26, y - 380], [x + 44, y - 290], [x + 40, y - 140], [x + 66, y + 6]]); X.fill(); X.lineWidth = 5; X.strokeStyle = '#2e2218'; X.stroke();
    X.strokeStyle = '#3e2e22'; X.lineWidth = 4; for (const k of [-24, 2, 22]) { X.beginPath(); X.moveTo(x + k, y - 10); X.quadraticCurveTo(x + k + 8, y - 150, x + k - 4, y - 300); X.stroke(); }   // bark
    line(x - 30, y - 300, x - 190, y - 420, 26, '#5a4230'); line(x + 26, y - 320, x + 170, y - 450, 24, '#5a4230'); line(x, y - 370, x + 10, y - 520, 22, '#5a4230');   // boughs
    if ((o.oakGlow || 0) > 0) { const a = o.oakGlow; X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x + 20, y - 150, 4, x + 20, y - 150, 150); g.addColorStop(0, `rgba(255,236,170,${0.7 * a})`); g.addColorStop(1, 'rgba(255,236,170,0)'); X.fillStyle = g; X.fillRect(x - 140, y - 320, 320, 320); X.restore();
      X.strokeStyle = `rgba(255,240,190,${a})`; X.lineWidth = 6; X.beginPath(); X.moveTo(x + 22, y - 6); X.quadraticCurveTo(x + 34, y - 140, x + 18, y - 270); X.stroke(); }   // a seam of light opening in the trunk
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr2 = 150 + 40 * rnd(i), cx = x + Math.cos(a) * rr2 + sw * (0.5 + rnd(i)), cy = y - 520 + Math.sin(a) * rr2 * 0.55 + Math.sin(tt * 2.2 + i) * 3;   // the crown of leaves
      circ(cx, cy, 70 + 26 * rnd(i * 3)); X.fillStyle = i % 3 === 0 ? '#3e6a2e' : i % 3 === 1 ? '#4a7a36' : '#56883e'; X.fill(); }
    circ(x + sw, y - 540, 120); X.fillStyle = '#4a7a36'; X.fill(); }
  // grass tufts and flowers in the wind
  X.lineCap = 'round'; for (let i = 0; i < 90; i++) { const x = rnd(i * 3.3) * 3000 - 500, y = OLYV_Y(x) + 8 + rnd(i * 5.1) * 40, sw = Math.sin(tt * 1.8 + x * 0.01) * 6;
    if (y > OLYV_RIVER_Y(x) - 46) continue; X.strokeStyle = i % 2 ? '#4e7a36' : '#5e8a42'; X.lineWidth = 3; X.beginPath(); X.moveTo(x, y); X.lineTo(x + sw, y - 16 - 8 * rnd(i)); X.moveTo(x + 6, y); X.lineTo(x + 6 + sw, y - 12); X.stroke(); }
  for (let i = 0; i < 34; i++) { const x = rnd(i * 4.9) * 2800 - 300, y = OLYV_Y(x) + 14 + rnd(i * 6.3) * 34, sw = Math.sin(tt * 1.8 + x * 0.01) * 4; if (y > OLYV_RIVER_Y(x) - 46) continue;
    line(x, y, x + sw, y - 14, 2, '#4e7a36'); circ(x + sw, y - 16, 5); X.fillStyle = ['#f4f0e0', '#f0c8d8', '#f4d860'][i % 3]; X.fill(); }
  if (bm > 0) olyBeams(t, (g0 + g1) / 2 + 40 + (CAM.cx - 960) * 0.3, 120 + (CAM.cy - 540) * 0.18, OLYV.beam.x, OLYV.beam.y, 260, 380, bm);   // its top follows the gap's 0.7 layer
  for (let i = 0; i < 5; i++) { const x = ((rnd(i * 3) * 2400 + tt * 40) % 2400) - 200, y = 720 + rnd(i * 7) * 150 + Math.sin(tt * 3 + i) * 20, f = Math.abs(Math.sin(tt * 14 + i));   // butterflies
    X.fillStyle = ['#f4e070', '#f8f8f0', '#f0a0c0'][i % 3]; ell(x - 5 * f, y, 6 * f + 1, 5, -0.4); X.fill(); ell(x + 5 * f, y, 6 * f + 1, 5, 0.4); X.fill(); }
  layer(0.75, () => olyEagles(t, 3, 500, 430, 300, 30, 14, '#3a3a40'));
  if (o.cast) o.cast(t);
  if (o.front) o.front(t);
}
// OTHRYS: the Titans' summit ledge, near. Storm cap overhead (lit red from below; o.storm 0..1 lightning inside it), two tall iron
// braziers on the ledge at OTHL.fires (o.fires 0..1, default 1; o.flare 0..1 flares them), the ledge OTHL_Y(x) ending at OTHL.edge where
// it drops to the cloud sea; far across it on the RIGHT the bright peak of Olympus (layer 0.25, o.olyX default 1700; o.glint 0..1).
function olyOthrys(t, o) {
  const tt = twos(t), hz = o.hz ?? 760, fires = o.fires ?? 1, fl = o.flare || 0;
  { const g = X.createLinearGradient(-300, 0, 2300, 0); g.addColorStop(0, '#2a2232'); g.addColorStop(0.55, '#4e4658'); g.addColorStop(1, '#a8b8d4'); X.fillStyle = g; X.fillRect(-2500, -2000, 7000, 5000); }
  { const g = X.createLinearGradient(0, -200, 0, hz); g.addColorStop(0, 'rgba(20,16,26,.6)'); g.addColorStop(1, 'rgba(20,16,26,0)'); X.fillStyle = g; X.fillRect(-2500, -2000, 7000, 2000 + hz); }
  layer(0.25, () => { olySunAt(t, (o.olyX ?? 1700) + 180, hz - 420, 0.55, 0.08); olyFarOlympus(t, o.olyX ?? 1700, hz + 10, 0.85, o.glint || 0); });
  layer(0.45, () => olyCloudSea(t, hz, 0.55));
  layer(0.6, () => {                                                                                                               // the storm cap overhead
    for (let i = 0; i < 16; i++) { const cx = ((i * 230 + t * 14 * (0.6 + rnd(i))) % 3700) - 900, cy = 40 + rnd(i * 3) * 150 + Math.sin(t * 0.4 + i) * 10;
      olyPuff(cx, cy, 200 + 60 * rnd(i * 2), 60 + 16 * rnd(i), i % 2 ? '#2a2430' : '#363040', `rgba(200,80,50,${0.18 * fires + 0.25 * fl})`); }
    const st = o.storm || 0; if (st > 0) { X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(700, 80, 10, 700, 80, 700); g.addColorStop(0, `rgba(230,226,255,${0.6 * st})`); g.addColorStop(1, 'rgba(230,226,255,0)'); X.fillStyle = g; X.fillRect(0, -620, 1400, 1400); X.restore();
      X.strokeStyle = `rgba(250,248,255,${st})`; X.lineWidth = 6; X.beginPath(); X.moveTo(560, 40); X.lineTo(620, 120); X.lineTo(590, 140); X.lineTo(660, 230); X.stroke(); } });
  layer(0.8, () => { X.fillStyle = '#241e2a'; for (const [x, h, w] of [[160, 560, 130], [800, 470, 110], [1240, 300, 90]]) P([[x - w, 920], [x - w * 0.5, 920 - h * 0.6], [x - w * 0.15, 920 - h], [x + w * 0.2, 920 - h * 0.85], [x + w * 0.55, 920 - h * 0.5], [x + w, 920]]), X.fill(); });   // rock spires behind
  // the ledge
  X.fillStyle = '#3a3440'; X.beginPath(); X.moveTo(-900, 2200); for (let x = -900; x <= OTHL.edge; x += 20) X.lineTo(x, OTHL_Y(x)); X.lineTo(OTHL.edge + 40, OTHL_Y(OTHL.edge) + 60); X.lineTo(OTHL.edge + 10, 1300); X.lineTo(OTHL.edge + 80, 2200); X.fill();
  X.fillStyle = '#4a4352'; X.beginPath(); for (let x = -900; x <= OTHL.edge; x += 20) x === -900 ? X.moveTo(x, OTHL_Y(x)) : X.lineTo(x, OTHL_Y(x)); for (let x = OTHL.edge; x >= -900; x -= 20) X.lineTo(x, OTHL_Y(x) + 12); X.fill();   // the lit lip of the ledge
  X.strokeStyle = '#26202c'; X.lineWidth = 4; for (let i = 0; i < 9; i++) { const x = -200 + i * 220 + rnd(i) * 60; X.beginPath(); X.moveTo(x, OTHL_Y(x) + 20); X.lineTo(x + 30, OTHL_Y(x) + 80); X.lineTo(x + 10, OTHL_Y(x) + 160); X.stroke(); }   // cracks
  for (let i = 0; i < 6; i++) { const x = -100 + i * 330 + rnd(i * 4) * 80; if (x > OTHL.edge - 60) continue; const y = OTHL_Y(x) + 2, r = 14 + 10 * rnd(i); P([[x - r * 1.3, y], [x - r, y - r * 0.8], [x + r * 0.4, y - r], [x + r * 1.3, y]]); X.fillStyle = '#2a2430'; X.fill(); }
  // the braziers: iron tripods with fire bowls
  for (const [k, x] of OTHL.fires.entries()) { const y = OTHL_Y(x), top = y - 300, f = fires * (1 + 0.7 * fl) * (1 + 0.16 * Math.sin(tt * 12 + k) + 0.08 * Math.sin(tt * 7.3 + k * 2));
    { const g = X.createRadialGradient(x, top - 40, 10, x, top - 40, 420 * (0.8 + 0.2 * f)); g.addColorStop(0, `rgba(255,140,60,${0.36 * Math.min(1.6, f)})`); g.addColorStop(1, 'rgba(255,120,50,0)'); X.fillStyle = g; X.fillRect(x - 440, top - 460, 880, 900); }
    for (const d of [-1, 0, 1]) line(x, top + 20, x + d * 46, y, 9, '#1a161e'); line(x - 30, top + 120, x + 30, top + 120, 6, '#1a161e');
    P([[x - 56, top - 4], [x + 56, top - 4], [x + 40, top + 26], [x - 40, top + 26]]); X.fillStyle = '#2a2430'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#0e0c12'; X.stroke();
    if (f > 0) { P([[x - 46, top - 4], [x - 26, top - 70 * f], [x - 4, top - 120 * f], [x + 14, top - 80 * f], [x + 30, top - 104 * f], [x + 46, top - 4]]); X.fillStyle = '#ff8a3a'; X.fill(); P([[x - 22, top - 4], [x - 4, top - 66 * f], [x + 18, top - 4]]); X.fillStyle = '#ffe08a'; X.fill();
      for (let i = 0; i < 3; i++) { const u = (tt * 0.45 + i / 3 + k * 0.17) % 1; ell(x + Math.sin(u * 6 + i) * 16, top - 130 * f - u * 220, 16 + u * 30, 10 + u * 16); X.fillStyle = `rgba(40,34,44,${0.5 * (1 - u)})`; X.fill(); } } }   // smoke
  if (o.back) o.back(t);
  if (o.cast) o.cast(t);
  for (let i = 0; i < 26; i++) { const k = i % 2, x0 = OTHL.fires[k], u = (t * (0.25 + 0.15 * rnd(i)) + rnd(i * 3)) % 1, x = x0 + Math.sin(u * 7 + i) * 50 + (u * 120 - 40) * (rnd(i * 5) - 0.3), y = OTHL_Y(x0) - 330 - u * 520;   // embers
    circ(x, y, 2.4 + 1.6 * rnd(i)); X.fillStyle = `rgba(255,${160 + 60 * rnd(i)},80,${(1 - u) * Math.min(1, fires * (1 + fl))})`; X.fill(); }
  if (o.front) o.front(t);
}
PLACES.olympus_peak = function (t, o = {}) {
  if (o.view === 'summit') return olySummit(t, o); if (o.view === 'valley') return olyValley(t, o); if (o.view === 'othrys') return olyOthrys(t, o);   // the near sets (c6_call round 2)
  const tt = twos(t), oth = o.othrys ?? 1, shd = o.shadow ?? 1, sun = o.sun ?? 1, fires = o.fires ?? 1, beams = o.beams || 0, zk = 1 / Math.max(1, CAM.z);
  skyGrad('#5a8ad0', '#a8c8f0', '#e8f0f8');
  if (sun > 0) layer(0.1, () => { const sx = 1770, sy = 120, g = X.createRadialGradient(sx, sy, 10, sx, sy, 520); g.addColorStop(0, `rgba(255,246,210,${0.95 * sun})`); g.addColorStop(0.25, `rgba(255,236,180,${0.45 * sun})`); g.addColorStop(1, 'rgba(255,236,180,0)'); X.fillStyle = g; X.fillRect(sx - 600, sy - 600, 1200, 1200);
    X.save(); X.globalAlpha = 0.16 * sun; X.fillStyle = '#fff6d8'; for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9 + t * 0.03; P([[sx, sy], [sx + Math.cos(a - 0.06) * 900, sy + Math.sin(a - 0.06) * 900], [sx + Math.cos(a + 0.06) * 900, sy + Math.sin(a + 0.06) * 900]]); X.fill(); } X.restore();
    circ(sx, sy, 46); X.fillStyle = `rgba(255,250,228,${sun})`; X.fill(); });
  layer(0.3, () => { X.fillStyle = '#9fb4d4'; P([[-900, 760], [-500, 640], [-200, 690], [200, 610], [600, 660], [1000, 600], [1400, 650], [1800, 590], [2300, 650], [2900, 620], [2900, 900], [-900, 900]]); X.fill(); });
  if (shd > 0) { const g = X.createLinearGradient(-200, 0, 1150, 0); g.addColorStop(0, `rgba(24,20,40,${0.62 * shd})`); g.addColorStop(0.55, `rgba(24,20,40,${0.3 * shd})`); g.addColorStop(1, 'rgba(24,20,40,0)'); X.fillStyle = g; X.fillRect(-2000, -1200, 3150, 3000); }
  if (oth > 0) { X.save(); X.globalAlpha = oth;
    layer(0.6, () => { for (let i = 0; i < 7; i++) { const cx = 430 + Math.sin(t * 0.12 + i * 1.9) * 260 + (i - 3) * 90, cy = 150 + rnd(i * 3) * 110 + Math.sin(t * 0.3 + i) * 8;   // the storm cap rolling over Othrys
      X.fillStyle = i % 2 ? '#2e2838' : '#3a3346'; ell(cx, cy, 190 + 60 * rnd(i), 58 + 16 * rnd(i * 5)); X.fill(); }
      if (fires > 0) { const g = X.createRadialGradient(430, 250, 10, 430, 250, 320); g.addColorStop(0, `rgba(200,70,40,${(0.22 + 0.06 * Math.sin(tt * 3)) * fires})`); g.addColorStop(1, 'rgba(200,70,40,0)'); X.fillStyle = g; X.fillRect(80, -80, 700, 660); }
      if ((o.storm || 0) > 0) { const st = o.storm, g = X.createRadialGradient(400, 160, 6, 400, 160, 300); g.addColorStop(0, `rgba(236,232,255,${0.8 * st})`); g.addColorStop(1, 'rgba(236,232,255,0)'); X.fillStyle = g; X.fillRect(60, -160, 700, 640);   // (c6_call) lightning inside the storm cap, off by default
        X.strokeStyle = `rgba(250,248,255,${st})`; X.lineWidth = 4; X.beginPath(); X.moveTo(330, 150); X.lineTo(372, 196); X.lineTo(350, 206); X.lineTo(398, 262); X.stroke(); } });
    X.fillStyle = '#241e2a'; P([[180, 520], [230, 300], [252, 262], [276, 300], [330, 520]]); X.fill(); P([[500, 520], [548, 284], [566, 250], [588, 296], [640, 520]]); X.fill();   // two spires behind the ledge
    P(OTH_TOP); X.fillStyle = '#3a3440'; X.fill();
    X.fillStyle = '#2c2632'; P([[430, 330], [594, 344], [652, 410], [730, 540], [820, 680], [930, 840], [1060, 1200], [600, 1200], [520, 700], [470, 480]]); X.fill();   // the far flank in deeper shadow
    X.strokeStyle = '#4a4252'; X.lineWidth = 3; for (let i = 0; i < 9; i++) { const y = 380 + i * 58, w = (y - 330) * 0.9 + 60; X.beginPath(); X.moveTo(430 - w * (0.5 + 0.3 * rnd(i)), y); X.lineTo(430 - w * 0.1, y + 10 + rnd(i * 2) * 10); X.lineTo(430 + w * (0.2 + 0.2 * rnd(i * 3)), y + 4); X.stroke(); }   // ledges of rock
    X.fillStyle = '#4a4352'; X.fillRect(262, 330, 332, 5);                                                                       // the summit ledge's lit edge
    olyFire(t, 282, 322, fires, 1); olyFire(t, 576, 326, fires, 2);
    X.restore(); }
  P(OLY_TOP); X.fillStyle = '#c8ccd8'; X.fill();                                                                                  // Mount Olympus
  X.fillStyle = '#aab0c4'; P([[1490, 272], [1440, 278], [1392, 290], [1362, 330], [1318, 430], [1235, 590], [1120, 770], [1000, 900], [840, 1200], [1260, 1200], [1330, 700], [1420, 420]]); X.fill();   // its left flank in shade
  X.fillStyle = '#f4f6fa'; P([[1300, 470], [1362, 330], [1392, 290], [1440, 278], [1490, 272], [1540, 274], [1590, 284], [1624, 304], [1664, 362], [1736, 490], [1700, 470], [1660, 520], [1610, 470], [1560, 530], [1500, 470], [1450, 540], [1400, 480], [1350, 520]]); X.fill();   // the snow cap
  X.fillStyle = '#dde2ee'; P([[1300, 470], [1362, 330], [1392, 290], [1440, 278], [1490, 272], [1450, 330], [1420, 420], [1400, 480], [1350, 520]]); X.fill();
  X.strokeStyle = 'rgba(255,236,170,.9)'; X.lineWidth = 4; X.beginPath(); X.moveTo(1490, 272); X.lineTo(1540, 274); X.lineTo(1590, 284); X.lineTo(1624, 304); X.lineTo(1664, 362); X.lineTo(1736, 490); X.stroke();   // the sun's rim
  for (const [x, r] of [[1404, 9], [1600, 7], [1430, 5]]) { ell(x, OLY_Y(x) + 2, r * 1.6, r); X.fillStyle = '#b8bccb'; X.fill(); }  // snowy stones on the summit
  layer(0.85, () => { for (let i = 0; i < 16; i++) { const cx = ((i * 260 + t * 16 * (0.6 + rnd(i))) % 2900) - 500, cy = 640 + rnd(i * 7) * 110 + Math.sin(t * 0.4 + i) * 6, u = clamp((cx + 100) / 1300);   // the cloud band round both mountains
    X.fillStyle = mixC('#6a6478', '#ffffff', u); ell(cx, cy, 230 + 60 * rnd(i * 2), 52 + 14 * rnd(i * 4)); X.fill(); ell(cx + 90, cy - 26, 120, 40); X.fill(); } });
  { X.fillStyle = '#a89a6a'; X.fillRect(-2000, 940, 6000, 2000);                                                                // the plain between, far below
    X.fillStyle = '#5a5048'; P([[-400, 1300], [-400, 900], [100, 880], [400, 900], [700, 930], [860, 960], [880, 1300]]); X.fill();   // brown foothills under Othrys
    X.fillStyle = '#7a9a5a'; X.beginPath(); X.moveTo(860, 1300); for (let x = 860; x <= 2400; x += 30) X.lineTo(x, FOOT_Y(x)); X.lineTo(2400, 1300); X.fill();   // the green valleys under Olympus
    X.fillStyle = '#6a8a4e'; X.beginPath(); X.moveTo(860, 1300); for (let x = 860; x <= 2400; x += 30) X.lineTo(x, FOOT_Y(x) + 60 + 12 * Math.sin(x * 0.011)); X.lineTo(2400, 1300); X.fill();
    X.strokeStyle = '#9cc8e8'; X.lineWidth = 7; X.beginPath(); X.moveTo(1620, 1300); X.bezierCurveTo(1500, 1040, 1180, 1080, 1040, 1010); X.bezierCurveTo(920, 980, 860, 1000, 700, 990); X.stroke();   // the river to the plain
    X.save(); X.setLineDash([10, 26]); X.lineDashOffset = -tt * 30; X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = 3; X.stroke(); X.restore();
    for (let i = 0; i < 16; i++) { const x = 900 + rnd(i * 5 + 2) * 1100; if (x > 985 && x < 1440) continue; const y = FOOT_Y(x) + 14 + rnd(i * 3) * 50, sw = Math.sin(tt * 1.6 + i) * 1.5, r = 9 + 6 * rnd(i);   // small trees (none where the valley gods stand, x 985..1440)
      line(x, y, x, y - r, 3, '#4a3a28'); circ(x + sw, y - r - r * 0.6, r); X.fillStyle = i % 3 ? '#4e7a3e' : '#5e8a46'; X.fill(); }
    grass(t, 940, 60, '#8a7a4a', 91, 500, 600); }
  if (beams > 0) { X.save(); X.globalCompositeOperation = 'lighter'; const b = OLY_BEAM;                                         // light through a gap in the clouds
    for (let k = 0; k < 4; k++) { const w0 = 30 + k * 14, w1 = 120 + k * 40, a = beams * (0.13 - k * 0.02) * (1 + 0.15 * Math.sin(t * 2 + k)), x0 = b.x + 60 + k * 10;
      const g = X.createLinearGradient(0, 640, 0, b.y + 40); g.addColorStop(0, `rgba(255,236,170,${a})`); g.addColorStop(1, `rgba(255,236,170,${a * 0.5})`); X.fillStyle = g;
      P([[x0 - w0, 650], [x0 + w0, 650], [b.x + w1, b.y + 40], [b.x - w1, b.y + 40]]); X.fill(); }
    ell(b.x, b.y + 10, 190 * beams, 40 * beams); X.fillStyle = `rgba(255,236,170,${0.22 * beams})`; X.fill(); X.restore(); }
  if ((o.flash || 0) > 0) { X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(1490, 200, 10, 1490, 200, 600); g.addColorStop(0, `rgba(255,255,230,${0.55 * o.flash})`); g.addColorStop(1, 'rgba(255,255,230,0)'); X.fillStyle = g; X.fillRect(800, -500, 1400, 1300); X.restore(); }
  layer(0.5, () => { const tb = twos(t); X.strokeStyle = '#3a3a48'; X.lineWidth = 3; for (let i = 0; i < 3; i++) { const a = tb * 0.22 + i * 2.1, x = 1500 + Math.cos(a) * (240 + 50 * i), y = 170 + Math.sin(a) * 50 + i * 30, f = Math.sin(tb * 7 + i) * 6;   // eagles circling Olympus
    X.beginPath(); X.moveTo(x - 14, y - f); X.quadraticCurveTo(x - 6, y - 6, x, y); X.quadraticCurveTo(x + 6, y - 6, x + 14, y - f); X.stroke(); } });
  if (o.back) o.back(t); if (o.cast) o.cast(t);
  for (let i = 0; i < 70; i++) { const sp = 30 + 30 * rnd(i * 3), x = 1180 + ((rnd(i + 77) * 760 - t * sp * (1.2 + rnd(i))) % 760 + 760) % 760, y = 120 + ((rnd(i * 7 + 77) * 420 + t * sp * 0.4 + Math.sin(t + i) * 12) % 420);   // snow blowing off the summit (screen-sized)
    circ(x, y, (0.8 + 1.4 * rnd(i * 11)) * Math.max(zk * 2.2, 0.25)); X.fillStyle = 'rgba(255,255,255,.85)'; X.fill(); }
  if (o.front) o.front(t);
};

// ---------- the plain of the war ----------
const FIELD_PLAIN = 850, FIELD_MID = { x: 960, y: 862 };
function FIELD_SLOPE_Y(x) { const l = x < 520 ? 300 * ease((520 - x) / 620) : 0, r = x > 1400 ? 300 * ease((x - 1400) / 620) : 0; return FIELD_PLAIN - Math.max(l, r); }
function fieldSlopes(t, fire) {
  const tt = twos(t);
  X.beginPath(); X.moveTo(-500, 1300); for (let x = -500; x <= 540; x += 20) X.lineTo(x, FIELD_SLOPE_Y(x) + 4 * Math.sin(x * 0.05)); X.lineTo(540, FIELD_PLAIN + 6); X.lineTo(-160, 1300); X.fillStyle = mixC('#6a6258', '#2a1a16', fire); X.fill();   // Othrys's foot, left
  X.beginPath(); X.moveTo(-500, 1300); for (let x = -500; x <= 300; x += 20) X.lineTo(x, FIELD_SLOPE_Y(x) + 40 + 6 * Math.sin(x * 0.03)); X.lineTo(300, FIELD_SLOPE_Y(300) + 60); X.lineTo(-300, 1300); X.fillStyle = mixC('#5a534a', '#24140f', fire); X.fill();
  for (let i = 0; i < 9; i++) { const x = -360 + i * 95 + rnd(i * 3) * 40, y = FIELD_SLOPE_Y(x) + 20 + rnd(i) * 40, r = 16 + 14 * rnd(i * 5);   // rocks on Othrys's foot
    ell(x, y, r * 1.4, r * 0.8); X.fillStyle = mixC('#4a443e', '#1a100c', fire); X.fill(); ell(x - r * 0.3, y - r * 0.3, r * 0.6, r * 0.25); X.fillStyle = mixC('#8a8276', '#3a2218', fire); X.fill(); }
  X.beginPath(); X.moveTo(2420, 1300); for (let x = 2420; x >= 1380; x -= 20) X.lineTo(x, FIELD_SLOPE_Y(x) + 4 * Math.sin(x * 0.05)); X.lineTo(1380, FIELD_PLAIN + 6); X.lineTo(2080, 1300); X.fillStyle = mixC('#b8b49a', '#4a2416', fire); X.fill();   // Olympus's foot, right
  X.beginPath(); X.moveTo(2420, 1300); for (let x = 2420; x >= 1620; x -= 20) X.lineTo(x, FIELD_SLOPE_Y(x) + 40 + 6 * Math.sin(x * 0.03)); X.lineTo(1620, FIELD_SLOPE_Y(1620) + 60); X.lineTo(2220, 1300); X.fillStyle = mixC('#9aa47a', '#3a1c12', fire); X.fill();
  for (let i = 0; i < 7; i++) { const x = 1560 + i * 110 + rnd(i * 7) * 40, y = FIELD_SLOPE_Y(x) + 30 + rnd(i * 2) * 40, sw = Math.sin(tt * 1.6 + i) * 2, r = 14 + 8 * rnd(i);   // shrubs on Olympus's foot
    line(x, y, x, y - r, 4, mixC('#5a4a32', '#2a140c', fire)); circ(x + sw, y - r * 1.5, r); X.fillStyle = mixC(i % 2 ? '#6a8a4e' : '#5e7e44', '#3a1a10', fire); X.fill(); }
  for (const [x0, k] of [[180, 1], [1740, -1]]) for (let i = 0; i < 5; i++) {   // dust blown off each slope
    const ph = (tt * 0.35 + rnd(i * 9 + x0)) % 1, x = x0 + k * (ph * 260 + rnd(i) * 60), y = FIELD_SLOPE_Y(x) - 10 - ph * 50;
    ell(x, y, 30 + ph * 50, 10 + ph * 14); X.fillStyle = `rgba(${fire ? '90,60,50' : '220,206,170'},${0.35 * (1 - ph)})`; X.fill(); }
}
function fieldStone(t, fire) {                                         // the standing stone in the middle of the plain
  const { x, y } = FIELD_MID; ell(x, y + 4, 56, 9); X.fillStyle = 'rgba(0,0,0,.2)'; X.fill();
  P([[x - 34, y], [x - 30, y - 120], [x - 18, y - 168], [x + 6, y - 178], [x + 24, y - 160], [x + 32, y - 110], [x + 36, y]]); X.fillStyle = mixC('#8a8680', '#3a2a24', fire); X.fill(); X.lineWidth = 5; X.strokeStyle = mixC('#3a3834', '#140c0a', fire); X.stroke();
  P([[x - 22, y - 10], [x - 20, y - 118], [x - 10, y - 160], [x - 2, y - 120], [x - 4, y - 10]]); X.fillStyle = mixC('#a8a49c', '#4a3428', fire); X.fill();
  line(x + 8, y - 140, x + 14, y - 96, 3, mixC('#5a5650', '#1a100c', fire)); line(x + 14, y - 96, x + 6, y - 60, 3, mixC('#5a5650', '#1a100c', fire));
}
function field(t, o) {
  const fire = o.fire || 0, q = o.quake || 0, tt = twos(t), sx = q ? Math.sin(t * 61) * q : 0, sy = q ? Math.cos(t * 47) * q * 0.6 : 0;
  X.save(); X.translate(sx, sy);
  skyGrad(mixC('#8aa8d0', '#3a1418', fire), mixC('#d8d8c8', '#a83a1a', fire), mixC('#e8dcc0', '#f08a3a', fire));
  if (o.sky) o.sky(t);                                                   // (c6_ten, 30 Nov) a hook in the sky, behind the mountains and clouds (racing suns, night)
  const tc = t + (o.lapse || 0);                                         // (c6_ten) o.lapse: extra seconds for the clouds only (time racing by)
  if (fire < 0.5) layer(0.12, () => { for (let i = 0; i < 6; i++) { const cx = ((((i * 520 + tc * 9 * (0.6 + rnd(i))) % 3400) + 3400) % 3400) - 700, cy = 90 + rnd(i * 3) * 230;   // clouds drift by day
    X.fillStyle = `rgba(255,255,255,${0.75 * (1 - fire * 2)})`; ell(cx, cy, 170 + 70 * rnd(i * 2), 38 + 10 * rnd(i)); X.fill(); ell(cx + 70, cy - 22, 90, 30); X.fill(); ell(cx - 80, cy - 10, 70, 24); X.fill(); } });
  if (fire > 0.3) layer(0.15, () => { for (let i = 0; i < 6; i++) { const cx = ((i * 500 + t * 30) % 3200) - 600; X.fillStyle = `rgba(30,20,20,${0.4 * fire})`; ell(cx, 200 + rnd(i) * 200, 300, 80); X.fill(); } });
  layer(0.25, () => { X.fillStyle = mixC('#4a4450', '#1e1416', fire); P([[-700, 900], [-200, 260], [150, 320], [520, 900]]); X.fill();                                             // Othrys, left
    X.fillStyle = mixC('#d8dce8', '#6a3a2a', fire); P([[1500, 900], [1900, 200], [2200, 260], [2700, 900]]); X.fill(); X.fillStyle = mixC('#ffffff', '#c86a3a', fire); P([[1840, 300], [1900, 200], [1960, 280]]); X.fill(); });   // Olympus, right
  layer(0.3, () => { X.strokeStyle = mixC('#2a2a30', '#1a0c0a', fire); X.lineWidth = 3; for (let i = 0; i < 4; i++) { const a = tt * 0.3 + i * 1.6, x = 960 + Math.cos(a) * (260 + 60 * i), y = 170 + Math.sin(a) * 40 + i * 22, f = Math.sin(tt * 8 + i) * 6;   // crows circling high over the plain
    X.beginPath(); X.moveTo(x - 13, y - f); X.quadraticCurveTo(x - 6, y - 5, x, y); X.quadraticCurveTo(x + 6, y - 5, x + 13, y - f); X.stroke(); } });
  layer(0.5, () => hills([{ y: 800, a: 20, f: 0.002, ph: 5 }], t, [mixC('#9aa070', '#3a1a12', fire)]));
  X.fillStyle = mixC('#a89a6a', '#4a2214', fire); X.fillRect(-2000, GROUND - 30, 6000, 2000); grass(t, GROUND - 30, 200, mixC('#7a7a4a', '#2a120c', fire), 81);
  if ((o.slopes ?? 1) > 0) { X.save(); X.globalAlpha = o.slopes ?? 1; fieldSlopes(t, fire); X.restore(); }
  if ((o.stone ?? 1) > 0) { X.save(); X.globalAlpha = o.stone ?? 1; fieldStone(t, fire); X.restore(); }
  dust(t, 26, `rgba(${fire ? '255,170,60' : '240,228,196'},.5)`, -300, 300, 2600, 700, 14, 85);                                                        // motes drifting
  if (fire > 0) { for (let i = 0; i < 14; i++) { const x = rnd(i * 13) * 2600 - 300, y = GROUND - 20 + rnd(i * 5) * 120, fl = 1 + 0.2 * Math.sin(tt * 11 + i), h = (50 + 60 * rnd(i)) * fire;
    P([[x - 26, y], [x - 10, y - h * 0.6 * fl], [x, y - h * fl], [x + 12, y - h * 0.5 * fl], [x + 26, y]]); X.fillStyle = '#ff8a2a'; X.fill(); }
    dust(t, 60, 'rgba(255,170,60,.85)', -300, 100, 2600, 900, 40, 83); }
  if ((o.smoke || 0) > 0) for (let i = 0; i < 8; i++) { const x = ((i * 330 + t * 40) % 2800) - 400, y = GROUND - 120 - rnd(i) * 300; X.fillStyle = `rgba(80,70,64,${0.35 * o.smoke})`; ell(x, y, 220, 90); X.fill(); }
  if ((o.dust || 0) > 0) for (let i = 0; i < 9; i++) { const x = ((i * 300 + t * 22) % 2700) - 400, y = GROUND - 40 - rnd(i * 4) * 160; X.fillStyle = `rgba(200,184,150,${0.28 * o.dust})`; ell(x, y, 240, 70); X.fill(); }
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
  X.restore();
}
PLACES.field_day = (t, o = {}) => field(t, { fire: 0, ...o });
// field_fire (owner c7_battle, 26 Nov): the burning plain = field() with fire 1 and smoke 0.6 (every field() option works as before).
// Two other angles of the same burning war, each a whole set of its own (field()'s own options are ignored there; back/cast/front work):
//   coast 1: the plain's seaward edge, looking out to sea under the red sky: the sea from the horizon FCOAST.horizon (430) to the beach
//     line FCOAST_SHORE_Y(x) (~700), dark headlands left and right, the scorched near ground from FCOAST_GROUND_Y(x) (~790; people stand
//     y 880..1060), flames, smoke, embers. heave 0..1 (the sea swells and rolls, default 0.3), breaks [t0, ...] (a big wave rears and
//     breaks along the shore at t0: a white wall of spray), rings [t0, ...] (rings run out over the water from FCOAST.ring at t0: the sea rings).
//   peak 1: Mount Olympus seen near from the plain, filling the right two thirds: bright snowy summit FPEAK.top (1180, 170) under the war
//     sky, Othrys small and dark far left, the burning plain in front at FPEAK.ground (880; people stand y 900..1060). sway radians (the
//     mountain rocks about its roots FPEAK.root), crack 0..1 (its roots split: glowing cracks run along the foot), tumble t0 (boulders and
//     snow slides start down its flanks at t0), dust 0..1 (dust bursts along the foot).
const FCOAST = { horizon: 430, ring: { x: 980, y: 560 } };
function FCOAST_SHORE_Y(x) { return 705 + 18 * Math.sin(x * 0.004 + 0.8) + 8 * Math.sin(x * 0.013); }
function FCOAST_GROUND_Y(x) { return 790 + 22 * Math.sin(x * 0.0035 + 2.1) + 6 * Math.sin(x * 0.017 + 0.5); }
function fieldSkyFire(t) {                                              // the war sky shared by the two extra angles
  skyGrad('#2a0e12', '#8a2a18', '#e87a34', -400, 760);
  layer(0.12, () => { for (let i = 0; i < 7; i++) { const cx = ((i * 470 + t * 26) % 3200) - 600, cy = 90 + rnd(i * 3) * 260; X.fillStyle = `rgba(34,20,22,${0.45 + 0.2 * rnd(i)})`; ell(cx, cy, 300 + 80 * rnd(i * 2), 70 + 20 * rnd(i)); X.fill(); ell(cx + 120, cy - 30, 160, 50); X.fill(); } });
}
function fieldFlames(t, y0, n, seed, x0 = -300, w = 2600, h0 = 50) {    // a row of flames along the ground (each flickers on twos)
  const tt = twos(t);
  for (let i = 0; i < n; i++) { const x = x0 + rnd(i * 13 + seed) * w, y = y0 + rnd(i * 5 + seed) * 120, fl = 1 + 0.22 * Math.sin(tt * 11 + i), h = h0 + 60 * rnd(i + seed);
    P([[x - 26, y], [x - 10, y - h * 0.6 * fl], [x, y - h * fl], [x + 12, y - h * 0.5 * fl], [x + 26, y]]); X.fillStyle = '#ff8a2a'; X.fill();
    P([[x - 12, y], [x - 2, y - h * 0.5 * fl], [x + 10, y]]); X.fillStyle = '#ffd070'; X.fill(); }
}
function fieldCoast(t, o) {
  const tt = twos(t), hv = o.heave ?? 0.3, hz = FCOAST.horizon;
  fieldSkyFire(t);
  layer(0.2, () => { const g = X.createRadialGradient(980, hz, 20, 980, hz, 700); g.addColorStop(0, 'rgba(255,170,80,.5)'); g.addColorStop(1, 'rgba(255,170,80,0)'); X.fillStyle = g; X.fillRect(200, hz - 700, 1560, 900); });   // the burning glow on the horizon
  layer(0.45, () => {                                                    // the sea: heaving swells in rows, red light on the crests
    X.fillStyle = '#2a2838'; X.fillRect(-2000, hz, 6000, 1400);
    for (let r = 0; r < 12; r++) { const u = r / 11, y = hz + 8 + Math.pow(u, 1.4) * 290, A = (3 + 26 * u) * (0.4 + 1.6 * hv), f = 0.006 - 0.0025 * u;
      X.beginPath(); X.moveTo(-1500, 1400); for (let x = -1500; x <= 3500; x += 30) X.lineTo(x, y + Math.sin(x * f + t * (1 + hv) * 1.4 + r * 1.3) * A + Math.sin(x * f * 2.7 - t * 2 + r) * A * 0.25); X.lineTo(3500, 1400);
      X.fillStyle = mixC('#33324a', '#4a3a4a', u); X.fill();
      X.beginPath(); for (let x = -1500; x <= 3500; x += 30) X.lineTo(x, y + Math.sin(x * f + t * (1 + hv) * 1.4 + r * 1.3) * A + Math.sin(x * f * 2.7 - t * 2 + r) * A * 0.25); X.lineWidth = 2 + 3 * u; X.strokeStyle = `rgba(255,150,90,${0.35 + 0.3 * u})`; X.stroke();
      for (let i = 0; i < 6; i++) { const x = -300 + rnd(i * 7 + r) * 2600, ph = Math.sin(tt * 2.4 + i * 2.1 + r); if (ph < 0.2 + 0.4 * (1 - hv)) continue;   // whitecaps
        ell(x, y + Math.sin(x * f + t * (1 + hv) * 1.4 + r * 1.3) * A - 3, (12 + 30 * u) * ph, 2 + 4 * u); X.fillStyle = 'rgba(255,236,220,.75)'; X.fill(); } }
    for (const t0 of o.rings || []) { const d = t - t0; if (d < 0 || d > 1.6) continue;                // the sea rings: rings run out over the water
      for (let k = 0; k < 3; k++) { const dd = d - k * 0.18; if (dd < 0) continue; X.save(); X.globalAlpha = 0.8 * (1 - dd / 1.5); X.strokeStyle = '#ffe2c0'; X.lineWidth = 5 - k;
        X.beginPath(); X.ellipse(FCOAST.ring.x, FCOAST.ring.y, 40 + dd * 900, 8 + dd * 140, 0, 0, Math.PI * 2); X.stroke(); X.restore(); } }
  });
  layer(0.6, () => { X.fillStyle = '#1c1216'; P([[-700, 900], [-700, 380], [-420, 330], [-180, 380], [60, 470], [260, 560], [380, 690], [430, 900]]); X.fill();   // the dark headlands
    P([[1560, 900], [1640, 640], [1760, 520], [1940, 430], [2160, 400], [2600, 440], [2600, 900]]); X.fill();
    X.fillStyle = '#2a1a1c'; P([[-700, 900], [-700, 520], [-300, 520], [100, 600], [330, 720], [400, 900]]); X.fill(); P([[1620, 900], [1720, 680], [1960, 560], [2600, 560], [2600, 900]]); X.fill(); });
  X.beginPath(); X.moveTo(-1500, 1400); for (let x = -1500; x <= 3500; x += 30) X.lineTo(x, FCOAST_SHORE_Y(x)); X.lineTo(3500, 1400); X.fillStyle = '#5a3424'; X.fill();   // the beach
  { const sw = Math.sin(t * 1.3) * 10; X.beginPath(); for (let x = -1500; x <= 3500; x += 30) X.lineTo(x, FCOAST_SHORE_Y(x) - 4 + sw * 0.3 + Math.sin(x * 0.02 + tt * 3) * 3); X.lineWidth = 7; X.strokeStyle = 'rgba(255,230,210,.8)'; X.stroke(); }   // the surf's edge
  for (const t0 of o.breaks || []) { const d = t - t0; if (d < -0.5 || d > 1.6) continue;                 // a big wave rears up and breaks along the shore
    const rise = d < 0 ? ease((d + 0.5) / 0.5) : 1 - ease((d - 0.1) / 0.9), H = 120 * rise;
    X.beginPath(); X.moveTo(-1500, 1400); for (let x = -1500; x <= 3500; x += 30) X.lineTo(x, FCOAST_SHORE_Y(x) - 10 - H * (0.7 + 0.3 * Math.sin(x * 0.006 + 1))); X.lineTo(3500, 1400); X.fillStyle = 'rgba(52,48,70,.95)'; X.fill();
    X.beginPath(); for (let x = -1500; x <= 3500; x += 30) X.lineTo(x, FCOAST_SHORE_Y(x) - 10 - H * (0.7 + 0.3 * Math.sin(x * 0.006 + 1))); X.lineWidth = 9; X.strokeStyle = 'rgba(255,240,226,.9)'; X.stroke();
    if (d > 0) for (let i = 0; i < 60; i++) { const x = -200 + rnd(i * 3.7 + t0) * 2400, v = 260 + 380 * rnd(i * 1.9), dd = Math.min(d, 1.4), y = FCOAST_SHORE_Y(x) - 60 - v * dd + 330 * dd * dd;   // spray
      circ(x + (rnd(i) - 0.5) * 80 * dd, y, (6 + 10 * rnd(i * 5)) * (1 - dd / 1.6)); X.fillStyle = `rgba(255,244,236,${0.85 * (1 - dd / 1.5)})`; X.fill(); } }
  X.beginPath(); X.moveTo(-1500, 1400); for (let x = -1500; x <= 3500; x += 30) X.lineTo(x, FCOAST_GROUND_Y(x)); X.lineTo(3500, 1400); X.fillStyle = '#4a2214'; X.fill();   // the scorched near ground
  X.beginPath(); X.moveTo(-1500, 1400); for (let x = -1500; x <= 3500; x += 30) X.lineTo(x, FCOAST_GROUND_Y(x) + 70 + 10 * Math.sin(x * 0.01)); X.lineTo(3500, 1400); X.fillStyle = '#3a1a10'; X.fill();
  grass(t, FCOAST_GROUND_Y(960) - 4, 160, '#2a120c', 83);
  fieldFlames(t, FCOAST_GROUND_Y(960) + 10, 9, 41);
  for (let i = 0; i < 7; i++) { const x = ((i * 380 + t * 46) % 2900) - 500, y = 560 - rnd(i) * 260; X.fillStyle = 'rgba(70,52,50,.38)'; ell(x, y, 240, 80); X.fill(); }   // smoke blowing along the shore
  dust(t, 70, 'rgba(255,170,60,.85)', -300, 100, 2600, 900, 40, 87);                                                                      // embers
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
}
const FPEAK = { top: { x: 1180, y: 170 }, root: { x: 1180, y: 900 }, ground: 880 };
const FPEAK_TOP = [[300, 1000], [520, 820], [700, 640], [860, 450], [980, 300], [1060, 220], [1110, 182], [1180, 170], [1250, 176], [1300, 194], [1360, 246], [1450, 360], [1600, 540], [1800, 720], [2060, 880], [2300, 1000]];
function fieldPeak(t, o) {
  const tt = twos(t), sw = o.sway || 0, R = FPEAK.root, cr = o.crack || 0;
  fieldSkyFire(t);
  layer(0.3, () => { X.fillStyle = '#1e1416'; P([[-400, 900], [-80, 470], [60, 430], [180, 460], [440, 900]]); X.fill();   // Othrys, small and dark far left
    for (const [x, y] of [[20, 446], [130, 448]]) { const g = X.createRadialGradient(x, y, 2, x, y, 30); g.addColorStop(0, 'rgba(255,120,50,.7)'); g.addColorStop(1, 'rgba(255,120,50,0)'); X.fillStyle = g; X.fillRect(x - 30, y - 30, 60, 60); } });
  X.save(); X.translate(R.x, R.y); X.rotate(sw); X.translate(-R.x, -R.y);                                 // Olympus rocks about its roots
  P(FPEAK_TOP); X.fillStyle = '#b8a8a8'; X.fill();
  X.fillStyle = '#8e7e84'; P([[1180, 170], [1110, 182], [1060, 220], [980, 300], [860, 450], [700, 640], [520, 820], [300, 1000], [900, 1000], [1020, 640], [1120, 320]]); X.fill();   // its left flank in shade
  X.fillStyle = '#f2e6e0'; P([[930, 370], [1060, 220], [1110, 182], [1180, 170], [1250, 176], [1300, 194], [1360, 246], [1460, 372], [1410, 360], [1370, 410], [1320, 360], [1270, 430], [1210, 360], [1150, 440], [1090, 370], [1030, 420], [980, 380]]); X.fill();   // the snow cap
  X.strokeStyle = 'rgba(255,190,120,.9)'; X.lineWidth = 5; X.beginPath(); X.moveTo(1180, 170); X.lineTo(1250, 176); X.lineTo(1300, 194); X.lineTo(1360, 246); X.lineTo(1460, 372); X.stroke();   // fire-light on the rim
  X.strokeStyle = '#7a6a70'; X.lineWidth = 4; for (let i = 0; i < 8; i++) { const y = 470 + i * 60, w = (y - 170) * 0.8; X.beginPath(); X.moveTo(1180 - w * (0.4 + 0.3 * rnd(i)), y); X.lineTo(1180 - w * 0.05, y + 12); X.lineTo(1180 + w * (0.25 + 0.3 * rnd(i * 3)), y + 4); X.stroke(); }   // rock ledges
  if (o.tumble != null && t > o.tumble) { const d = t - o.tumble;                                         // boulders bounce down the flanks, snow slides
    for (let i = 0; i < 9; i++) { const side = i % 2 ? 1 : -1, d2 = d - rnd(i * 3) * 0.9; if (d2 < 0) continue; const u = clamp(d2 / 1.8), y0 = 230 + rnd(i * 5) * 120, x0 = 1180 + side * (y0 - 160) * 0.7;
      const y = y0 + u * (800 - y0), x = x0 + side * u * (800 - y0) * (side > 0 ? 0.95 : 0.75) - side * 30, bounce = Math.abs(Math.sin(u * 14 + i)) * 26 * (1 - u);
      if (u < 1) { ROCK(x, y - bounce, 0.12 + 0.12 * rnd(i * 7), i + 3); } }
    for (const side of [-1, 1]) { const u = easeOut(d / 2.2), y0 = 300, y1 = 300 + u * 420, fx = y => 1180 + side * (y - 150) * 0.8;   // a snow slide pours down each flank
      X.save(); X.globalAlpha = 0.9 * (1 - 0.5 * clamp((d - 1.6) / 1.5)); X.fillStyle = '#f6eeea';
      P([[fx(y0) - side * 10, y0], [fx(y0) + side * 40, y0 + 10], [fx(y1) + side * 60, y1], [fx(y1) + side * 20, y1 + 26], [fx(y1) - side * 40, y1 + 8]]); X.fill();
      for (let k = 0; k < 6; k++) { const y = y1 - k * 18 + Math.sin(tt * 9 + k) * 4; circ(fx(y) + side * (10 + k * 6), y, 14 + 6 * rnd(k)); X.fill(); } X.restore(); } }
  X.restore();
  X.beginPath(); X.moveTo(-1500, 1400); for (let x = -1500; x <= 3500; x += 30) X.lineTo(x, FPEAK.ground - 30 + 14 * Math.sin(x * 0.006 + 1.3)); X.lineTo(3500, 1400); X.fillStyle = '#4a2214'; X.fill();   // the burning plain in front
  grass(t, FPEAK.ground - 30, 160, '#2a120c', 81);
  if (cr > 0) { X.save(); X.lineCap = 'round'; X.lineJoin = 'round';                                     // the roots split: glowing cracks along the foot
    for (let k = 0; k < 5; k++) { const x0 = 700 + k * 230, n = 7; X.beginPath(); let x = x0, y = FPEAK.ground - 26; X.moveTo(x, y);
      for (let j = 0; j < n * cr; j++) { x += (rnd(k * 9 + j) - 0.5) * 90; y += 26 + rnd(k + j * 3) * 20; X.lineTo(x, y); }
      X.lineWidth = 16; X.strokeStyle = 'rgba(255,110,40,.45)'; X.stroke(); X.lineWidth = 6; X.strokeStyle = '#140806'; X.stroke(); }
    X.restore(); }
  if ((o.dust || 0) > 0) for (let i = 0; i < 12; i++) { const x = 380 + i * 130 + Math.sin(i * 3) * 40, ph = (tt * 0.8 + rnd(i)) % 1; X.fillStyle = `rgba(150,110,90,${0.5 * o.dust * (1 - ph)})`; ell(x, FPEAK.ground - 40 - ph * 80, 70 + ph * 90, 26 + ph * 30); X.fill(); }
  fieldFlames(t, FPEAK.ground - 10, 12, 43);
  for (let i = 0; i < 6; i++) { const x = ((i * 420 + t * 40) % 2900) - 500, y = 760 - rnd(i) * 300; X.fillStyle = 'rgba(70,52,50,.3)'; ell(x, y, 230, 80); X.fill(); }   // smoke
  dust(t, 60, 'rgba(255,170,60,.85)', -300, 100, 2600, 900, 40, 89);
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
}
PLACES.field_fire = (t, o = {}) => o.coast ? fieldCoast(t, o) : o.peak ? fieldPeak(t, o) : field(t, { fire: 1, smoke: 0.6, ...o });

// ---------- Tartarus ----------
// tartarus_fall (c8_anvil, 26 Nov): ONE tall column through the world, from the night sky down to Tartarus's floor, scrolled by
// o.depth (or o.scroll in px). Column coords (Yc): the moon at 235 (x 1250), clouds 1300..2900, the earth's surface TF.SURF (3600), the
// shaft below it widening into the dark, the black floor TF.FLOOR (7200). World y of a column point = Yc - TF_SCROLL(depth).
const TF = { SURF: 3600, FLOOR: 7200, X: 960 };
function TF_SCROLL(d) { d = clamp(d); return d <= 0.5 ? lerp(0, TF.SURF - GROUND, d / 0.5) : lerp(TF.SURF - GROUND, TF.FLOOR - GROUND - 60, (d - 0.5) / 0.5); }
function TF_HW(yc) { return Math.min(700, 150 + Math.max(0, yc - TF.SURF) * 0.17); }               // the shaft's half width at column y
const TF_RINGS = [[440, 590], [1480, 590], [230, 955], [1690, 955], [780, 1045], [1140, 1045]];      // iron rings in the floor (top view)
const TF_CLOUDS = Array.from({ length: 18 }, (_, i) => ({ x: -500 + rnd(i * 3.1 + 7) * 2900, y: 1350 + rnd(i * 5.3 + 2) * 1500, w: 220 + 220 * rnd(i * 1.7), front: i % 4 === 1 }));
function tfCloud(t, c, day) { const x = c.x + ((twos(t) * (8 + 10 * rnd(c.y))) % 200), col = mixC('#3a4466', '#f2f4f8', day * 0.85), sh = mixC('#262c48', '#c8d2e2', day * 0.85);
  X.fillStyle = sh; ell(x, c.y + c.w * 0.12, c.w, c.w * 0.26); X.fill(); X.fillStyle = col; for (let k = 0; k < 4; k++) { ell(x - c.w * 0.55 + k * c.w * 0.36, c.y - c.w * (0.08 + 0.1 * rnd(k + c.x)), c.w * 0.36, c.w * 0.22); X.fill(); } }
PLACES.tartarus_fall = function (t, o = {}) {
  const tt = twos(t);
  if (o.top) {                                                                                          // the floor of Tartarus from above
    X.fillStyle = '#0a0909'; X.fillRect(-2000, -1200, 6000, 3400);
    const li = o.light ?? 1, g = X.createRadialGradient(960, 600, 40, 960, 600, 900); g.addColorStop(0, `rgba(70,64,58,${0.75 * li})`); g.addColorStop(1, 'rgba(20,18,16,0)'); X.fillStyle = g; X.fillRect(-2000, -1200, 6000, 3400);
    X.strokeStyle = 'rgba(0,0,0,.75)'; X.lineWidth = 5; for (let i = 0; i < 16; i++) { let x = rnd(i * 3.7) * 2400 - 240, y = rnd(i * 9.1) * 1300 - 100; X.beginPath(); X.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (rnd(i * 13 + k) - 0.5) * 220; y += (rnd(i * 17 + k) - 0.5) * 160; X.lineTo(x, y); } X.stroke(); }   // cracks
    X.fillStyle = 'rgba(60,54,48,.45)'; for (let i = 0; i < 40; i++) { ell(rnd(i * 2.3) * 2400 - 240, rnd(i * 4.9) * 1300 - 100, 10 + 22 * rnd(i), 6 + 10 * rnd(i * 3)); X.fill(); }   // flat stones
    for (const [x, y] of (o.rings || TF_RINGS)) { ell(x, y + 6, 34, 14); X.fillStyle = 'rgba(0,0,0,.5)'; X.fill(); ell(x, y, 30, 12); X.lineWidth = 8; X.strokeStyle = '#4e4e56'; X.stroke(); circ(x, y + 10, 9); X.fillStyle = '#3a3a40'; X.fill(); }
    for (let k = 0; k < 4; k++) { const x = ((k * 700 + tt * 26) % 2900) - 500, y = 300 + k * 230; X.fillStyle = 'rgba(40,36,44,.35)'; ell(x, y, 380, 60); X.fill(); }   // slow murk drifting over the floor
    dust(t, 40, 'rgba(150,140,130,.35)', -300, -100, 2500, 1300, 10, 95);
    if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t); return;
  }
  const S = o.scroll ?? TF_SCROLL(o.depth || 0), day = clamp(o.day || 0), Y = yc => yc - S, op = clamp(o.open || 0), cx = TF.X;
  // the sky (above the surface): night navy -> a day blue
  const g = X.createLinearGradient(0, Y(-600), 0, Y(TF.SURF)); g.addColorStop(0, mixC('#050818', '#2a5aa0', day)); g.addColorStop(0.55, mixC('#141c3c', '#5a8ac8', day)); g.addColorStop(1, mixC('#34385a', '#bcd2e4', day));
  X.fillStyle = g; X.fillRect(-2000, -1200, 6000, Math.max(0, Y(TF.SURF) + 1200));
  if (Y(2600) > -1200) { for (let i = 0; i < 220; i++) { const yc = -700 + rnd(i * 2.7 + 91) * 3300, y = Y(yc); if (y < -1200 || y > 2200) continue; const a = (1 - day) * clamp(1 - yc / 2800) * (0.35 + 0.65 * Math.abs(Math.sin(tt * (0.6 + rnd(i)) + i)));
    circ(-800 + rnd(i * 1.3 + 91) * 3600, y, 1.2 + 1.8 * rnd(i * 5)); X.fillStyle = `rgba(255,250,230,${a})`; X.fill(); } }
  if (o.sky) o.sky(t, S);
  const my = 235 - S * 0.5; if (o.moon !== false && my > -300) { X.fillStyle = `rgba(240,236,220,${1 - day})`; circ(1250, my, 60); X.fill(); X.fillStyle = `rgba(200,196,184,${0.5 * (1 - day)})`; circ(1230, my - 12, 12); X.fill(); circ(1272, my + 18, 9); X.fill();
    if (day > 0) { const sg = X.createRadialGradient(420, my + 20, 10, 420, my + 20, 220); sg.addColorStop(0, `rgba(255,240,180,${day})`); sg.addColorStop(1, 'rgba(255,240,180,0)'); X.fillStyle = sg; circ(420, my + 20, 220); X.fill(); X.fillStyle = `rgba(255,236,160,${day})`; circ(420, my + 20, 64); X.fill(); } }
  for (const c of TF_CLOUDS) if (!c.front && Math.abs(Y(c.y) - 540) < 1500) tfCloud(t, { ...c, y: Y(c.y) }, day);
  // the earth: far hills on the horizon, the plain, then the cut earth below it
  if (Y(TF.SURF) < 2400 && Y(TF.SURF) > -400) {
    X.fillStyle = mixC('#1e2236', '#7a8aa0', day); X.beginPath(); X.moveTo(-2000, Y(TF.SURF)); for (let x = -2000; x <= 4000; x += 60) X.lineTo(x, Y(TF.SURF) - 70 - 60 * Math.abs(Math.sin(x * 0.0021 + 1)) - 30 * Math.sin(x * 0.007)); X.lineTo(4000, Y(TF.SURF)); X.fill();
    X.fillStyle = mixC('#2a3424', '#6a8a4a', day); X.beginPath(); X.moveTo(-2000, Y(TF.SURF)); for (let x = -2000; x <= 4000; x += 60) X.lineTo(x, Y(TF.SURF) - 26 - 18 * Math.sin(x * 0.004 + 2)); X.lineTo(4000, Y(TF.SURF)); X.fill();
    if (o.trees !== false) for (const [x, h] of [[300, 120], [420, 90], [1620, 140], [1760, 100]]) { line(x, Y(TF.SURF) - 20, x, Y(TF.SURF) - 20 - h * 0.5, 10, '#2a1e16'); X.fillStyle = mixC('#1e2a1a', '#4a6a34', day); circ(x + Math.sin(tt * 1.3 + x) * 3, Y(TF.SURF) - 20 - h * 0.7, h * 0.36); X.fill(); }   // a few trees on the plain
  }
  const surf = Y(TF.SURF);
  if (o.surface) o.surface(t, surf); else {
  X.fillStyle = '#3a3a26'; X.fillRect(-2000, surf - 4, 6000, 30);                                         // the turf
  const eg = X.createLinearGradient(0, surf, 0, Y(TF.FLOOR)); eg.addColorStop(0, '#4a3826'); eg.addColorStop(0.15, '#33281e'); eg.addColorStop(0.45, '#201a16'); eg.addColorStop(1, '#0a0808');
  X.fillStyle = eg; X.fillRect(-2000, surf + 26, 6000, Math.max(0, Y(TF.FLOOR + 400) - surf));
  if (surf > -1300 && surf < 2300) grass(t, surf - 22, 160, mixC('#2a3a1e', '#5a7a3a', day), 97, -600, 3100);
  for (let i = 0; i < 26; i++) { const yc = TF.SURF + 120 + i * 140, y = Y(yc); if (y < -200 || y > 1400) continue;  // strata lines
    X.strokeStyle = `rgba(0,0,0,${0.25 + 0.2 * rnd(i)})`; X.lineWidth = 6; X.beginPath(); for (let x = -2000; x <= 4000; x += 80) X.lineTo(x, y + Math.sin(x * 0.003 + i) * 18); X.stroke();
    X.fillStyle = 'rgba(110,96,80,.35)'; for (let k = 0; k < 6; k++) { ell(-400 + rnd(i * 7 + k) * 2700, y + 40 + rnd(k + i) * 50, 18 + 14 * rnd(k * i), 10); X.fill(); } }
  // the shaft: hidden under the turf until o.open tears the surface; below it always there, widening into the dark
  const top = TF.SURF + 6 + (1 - op) * 380, pts = [];
  for (let yc = top; yc <= TF.FLOOR + 60; yc += 50) pts.push([yc, TF_HW(yc) * (yc < TF.SURF + 400 ? lerp(op, 1, (yc - TF.SURF) / 400) : 1)]);
  if (Y(TF.FLOOR + 60) > -1300 && Y(top) < 2400) {
    const jag = (yc, k) => (rnd(Math.floor(yc / 50) * 3.3 + k) - 0.5) * 50;
    X.beginPath(); pts.forEach(([yc, hw], i) => X[i ? 'lineTo' : 'moveTo'](cx - hw + jag(yc, 1), Y(yc))); for (let i = pts.length - 1; i >= 0; i--) X.lineTo(cx + pts[i][1] + jag(pts[i][0], 2), Y(pts[i][0]));
    X.closePath(); const sg = X.createLinearGradient(0, Y(top), 0, Y(TF.FLOOR)); sg.addColorStop(0, '#120e0c'); sg.addColorStop(0.3, '#070506'); sg.addColorStop(1, '#020202'); X.fillStyle = sg; X.fill();
    X.lineWidth = 8; X.strokeStyle = 'rgba(90,72,56,.6)'; X.stroke();
    X.strokeStyle = '#3a2a1e'; X.lineWidth = 7; for (let i = 0; i < 12; i++) { const yc = TF.SURF + 120 + i * 70, y = Y(yc), s = i % 2 ? -1 : 1; if (y < -300 || y > 1500 || yc < top) continue;   // roots hanging into the shaft
      const x0 = cx + s * (TF_HW(yc) - 10), L = 60 + 80 * rnd(i), sw = Math.sin(tt * 1.4 + i) * 8; X.beginPath(); X.moveTo(x0, y); X.quadraticCurveTo(x0 - s * L * 0.6, y + L * 0.3, x0 - s * L * 0.8 + sw, y + L); X.stroke(); }
    for (let i = 0; i < 30; i++) { const yc = TF.SURF + 500 + rnd(i * 4.1) * 3000, y = Y(yc), s = i % 2 ? -1 : 1; if (y < -100 || y > 1200) continue;   // ledges in the walls
      const x0 = cx + s * TF_HW(yc); line(x0, y, x0 - s * (40 + 50 * rnd(i)), y + 22, 6, 'rgba(90,76,62,.7)'); }
  }
  const fy = Y(TF.FLOOR);                                                                                 // the black floor
  if (fy < 1400) { X.fillStyle = '#050404'; X.fillRect(-2000, fy, 6000, 3000); line(-2000, fy, 4000, fy, 4, 'rgba(110,100,90,.4)'); }
  }
  // falling grit and dust in the air (life); o.streak 0..1 adds speed lines streaming up past a falling thing
  dust(t, 40, S > TF.SURF - 900 ? 'rgba(160,150,140,.4)' : 'rgba(220,226,240,.35)', -300, -200, 2500, 1500, 30, 93);
  if ((o.streak || 0) > 0) { const k = o.streak; X.save(); X.lineCap = 'round'; for (let i = 0; i < 26; i++) { const x = cx + (rnd(i * 3.3) - 0.5) * 1500, L = 50 + 110 * rnd(i * 7), y = ((rnd(i * 5.7) * 1800 - t * (1400 + 800 * rnd(i))) % 1800 + 1800) % 1800 - 400;
    if (Math.abs(x - cx) < 130) continue; X.strokeStyle = S > TF.SURF - 700 ? `rgba(150,130,110,${0.3 * k})` : `rgba(230,236,250,${0.22 * k})`; X.lineWidth = 2; X.beginPath(); X.moveTo(x, y); X.lineTo(x, y + L); X.stroke(); } X.restore(); }
  if (o.back) o.back(t); if (o.cast) o.cast(t);
  for (const c of TF_CLOUDS) if (c.front && Math.abs(c.x - cx) > 330 && Math.abs(Y(c.y) - 540) < 1500) tfCloud(t, { ...c, y: Y(c.y) }, day);   // a few clouds in front (never over the middle)
  if (o.front) o.front(t);
};
// tartarus_gate (c8_gates, 26 Nov): Tartarus seen from beside its rim, a high three-quarter view of a dark hall deep under the world.
// The ceiling is the world's underside: the ROOTS of the land hang down on the left (brown, earth strata above) and the roots of the sea
// on the right (teal and kelp-like, water rippling above, drops falling from their tips into the pit). In the middle the round black
// PIT (TG.pit, its far inner wall lit faintly, black below); the bronze FENCE of pointed stakes stands on its rim; NIGHT coils round the
// fence in three bands of starry dark blue; the stone WALL runs in a wider ring outside the fence; the bronze GATES stand in the wall's
// front, facing the camera, the gulf black behind them. Every default = the finished prison (as c8_gulf uses it).
// Options: gates 0..1 (the two doors shut; 0 = swung wide open into the gulf), gateA 0|1 (the gatehouse is there, default 1; 0 = not
// built yet), collar 0..1 (night winds round: each third of it coils one band all the way round; 1 = three bands), tight 0..1 (the
// bands pull in like a collar), wall 0..1 (the wall rises from the gates both ways round to the back; 1 = all the way round), glint
// (an angle in radians round the fence where a light runs along the bronze; null = none), pit(t) = a hook drawn INSIDE the pit (in
// front of the far inner wall and the far fence, behind the near lip and the near fence; whatever is lower than the rim fades into
// black), back/cast/front as everywhere (after the gates).
// Landmarks: TG.pit {x 960, y 640, rx 700, ry 140} (the rim ellipse), TG.wall (its ring), TG.gate {x, base 856, top 380, w (one door),
// tower, ttop}; TG_RIM(a, k) -> [x, y] on the rim (a radians, PI/2 = the near middle); TG_FAR_Y(x) = the far rim's y at x (people
// climbing the far inner wall: hands there, heads ~30 px below); people stand in front of the wall on y 890..1000 (Poseidon at the
// gates: x 960, y 905); TG_STATE.rings = this frame's two door ring handles [[x, y], [x, y]] (for hands that pull them).
// Life: roots sway, water drips from the sea's roots, murk drifts over the far floor, dust motes, the night bands flow with faint stars.
const TG = { pit: { x: 960, y: 640, rx: 700, ry: 140 }, post: 190, wall: { x: 960, y: 660, rx: 800, ry: 190, h: 110 },
  gate: { x: 960, base: 856, top: 380, w: 240, tower: 92, ttop: 326 } };
const TG_STATE = { rings: [[840, 735], [1080, 735]] };
function TG_RIM(a, k = 1) { const p = TG.pit; return [p.x + Math.cos(a) * p.rx * k, p.y + Math.sin(a) * p.ry * k]; }
function TG_FAR_Y(x) { const p = TG.pit, u = clamp(Math.abs(x - p.x) / p.rx, 0, 0.999); return p.y - p.ry * Math.sqrt(1 - u * u); }
function tgCeilY(x) { return 96 + 22 * Math.sin(x * 0.006 + 1.2) + 10 * Math.sin(x * 0.017); }
function tgAngD(a, b) { return Math.abs(((a - b) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI); }
function tgRoot(tt, x0, L, i, sea) {                                     // one hanging root; returns its tip
  const y0 = tgCeilY(x0) - 6, pts = [];
  for (let k = 0; k <= 10; k++) { const u = k / 10, sw = sea ? Math.sin(u * 5 + tt * 1.3 + i) * 16 * u : Math.sin(tt * 0.7 + i * 1.3) * 7 * u * u;
    pts.push([x0 + Math.sin(u * 3 + i) * 18 * u + sw, y0 + L * u]); }
  const w0 = sea ? 12 : 17, col = sea ? '#2a6a62' : '#5a3e28', ink = sea ? '#123a36' : '#2a1c12';
  for (const [lw, c] of [[1.4, ink], [1, col]]) for (let k = 0; k < 10; k++) line(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], (w0 * (1 - k / 11) + 2) * lw + (lw > 1 ? 3 : 0), c);
  if (!sea) for (const [k, s] of [[4, -1], [6, 1]]) { const [bx, by] = pts[k]; line(bx, by, bx + s * 34 * (0.6 + rnd(i * 3 + k)), by + 40 + 30 * rnd(i + k), 4, col); }
  else for (const k of [3, 6]) { const [bx, by] = pts[k]; ell(bx + (k % 2 ? 12 : -12), by + 6, 14, 6, (k % 2 ? 0.5 : -0.5) + Math.sin(tt + i) * 0.2); X.fillStyle = '#3a8a78'; X.fill(); }   // kelp leaves
  return pts[10];
}
function tgCeiling(t) {
  const tt = twos(t);
  X.fillStyle = '#0f2a33'; X.beginPath(); X.moveTo(900, -1200); for (let x = 900; x <= 3200; x += 40) X.lineTo(x, tgCeilY(x) - 6); X.lineTo(3200, -1200); X.fill();      // the sea's underside
  for (let k = 0; k < 3; k++) { X.strokeStyle = `rgba(90,170,180,${0.35 - k * 0.08})`; X.lineWidth = 3; X.beginPath();
    for (let x = 900; x <= 3200; x += 30) { const y = tgCeilY(x) - 22 - k * 34 + 7 * Math.sin(x * 0.02 + tt * 1.6 + k); x === 900 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke(); }
  X.fillStyle = '#3a2a1e'; X.beginPath(); X.moveTo(-1200, -1200); for (let x = -1200; x <= 960; x += 40) X.lineTo(x, tgCeilY(x)); X.lineTo(1010, 40); X.lineTo(985, -60); X.lineTo(1015, -200); X.lineTo(1000, -1200); X.fill();   // the land's underside
  for (let k = 0; k < 4; k++) { X.strokeStyle = k % 2 ? '#4a3626' : '#2e2016'; X.lineWidth = 4; X.beginPath(); for (let x = -1200; x <= 960; x += 40) { const y = tgCeilY(x) - 22 - k * 30 + 6 * Math.sin(x * 0.01 + k); x === -1200 ? X.moveTo(x, y) : X.lineTo(x, y); } X.stroke(); }
  for (let i = 0; i < 13; i++) tgRoot(tt, -180 + i * 88 + rnd(i * 5) * 40, 130 + 170 * rnd(i * 3 + 1), i, false);                       // roots of the land
  for (let i = 0; i < 11; i++) { const x0 = 1030 + i * 86 + rnd(i * 7) * 30, [tx, ty] = tgRoot(tt, x0, 120 + 150 * rnd(i * 4 + 2), i + 20, true);   // roots of the sea, dripping
    const P0 = 1.8 + rnd(i) * 1.2, ph = ((t + rnd(i * 7) * P0) % P0) / P0;
    if (ph < 0.35) { ell(tx, ty + 4, 3 + 5 * ph / 0.35, 4 + 7 * ph / 0.35); X.fillStyle = '#8ad0dc'; X.fill(); }
    else { const ft = (ph - 0.35) * P0, y = ty + 6 + 450 * ft * ft; if (y < TG.pit.y) { ell(tx, y, 4, 8); X.fillStyle = 'rgba(138,208,220,.85)'; X.fill(); } } }
}
function tgFloor(t) {
  const g = X.createLinearGradient(0, 360, 0, 1120); g.addColorStop(0, '#16130f'); g.addColorStop(0.25, '#211d19'); g.addColorStop(1, '#3a332b'); X.fillStyle = g; X.fillRect(-2000, 360, 6000, 2400);
  for (let i = 0; i < 46; i++) { const x = -300 + rnd(i * 3.1) * 2500, y = 420 + rnd(i * 5.3) * 640, W2 = TG.wall;
    if (((x - W2.x) / (W2.rx + 50)) ** 2 + ((y - W2.y) / (W2.ry + 40)) ** 2 < 1) continue; const s = 0.4 + 0.8 * (y - 400) / 700;
    P([[x - 22 * s, y], [x - 16 * s, y - 12 * s], [x + 4 * s, y - 16 * s], [x + 20 * s, y - 6 * s], [x + 24 * s, y]]); X.fillStyle = '#4a433a'; X.fill(); line(x - 22 * s, y, x + 24 * s, y, 3, '#1a1714'); }
  const tt = twos(t);                                                         // murk drifting over the far floor
  for (let i = 0; i < 4; i++) { const x = ((rnd(i * 9) * 2600 + tt * (14 + 8 * i)) % 2900) - 500; ell(x, 410 + i * 18, 420, 30); X.fillStyle = 'rgba(120,112,100,.05)'; X.fill(); }
}
function tgWall(build, side, gateA) {                                    // the stone ring, built from the gates (front middle) round to the back
  const W2 = TG.wall, G = TG.gate, N = 72, segs = [];
  for (let i = 0; i < N; i++) { const a0 = i / N * Math.PI * 2, a1 = (i + 1) / N * Math.PI * 2, am = (a0 + a1) / 2;
    if ((Math.sin(am) > 0 ? 1 : -1) !== side) continue;
    const d = tgAngD(am, Math.PI / 2) / Math.PI, u = clamp((build * 1.15 - d) / 0.15); if (u <= 0) continue;
    const x0 = W2.x + Math.cos(a0) * W2.rx, y0 = W2.y + Math.sin(a0) * W2.ry, x1 = W2.x + Math.cos(a1) * W2.rx, y1 = W2.y + Math.sin(a1) * W2.ry;
    if (gateA > 0 && side > 0 && Math.abs((x0 + x1) / 2 - G.x) < G.w + G.tower * 0.4) continue;
    segs.push([Math.max(y0, y1), x0, y0, x1, y1, W2.h * (1 - 0.2 * (side < 0)) * (easeOut(u) + 0.1 * Math.sin(Math.PI * u))]); }
  segs.sort((a, b) => a[0] - b[0]);
  for (const [, x0, y0, x1, y1, h] of segs) {
    P([[x0, y0], [x1, y1], [x1, y1 - h], [x0, y0 - h]]); X.fillStyle = side > 0 ? '#4e4840' : '#3a352f'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#1e1b18'; X.stroke();
    line(x0, y0 - h * 0.5, x1, y1 - h * 0.5, 2, '#2e2a25'); line(x0, y0 - h, x1, y1 - h, 6, side > 0 ? '#7a7266' : '#5a544c'); }
}
function tgFence(side, glint) {                                          // the bronze stakes on the rim (far half or near half)
  const N = 56, H = TG.post, list = [];
  for (let i = 0; i < N; i++) { const a = (i + 0.5) / N * Math.PI * 2; if ((Math.sin(a) > 0 ? 1 : -1) !== side) continue; const [x, y] = TG_RIM(a); list.push([a, x, y, lerp(0.78, 1, (Math.sin(a) + 1) / 2)]); }
  list.sort((m, n) => m[2] - n[2]);
  for (const f of [0.3, 0.82]) { X.lineCap = 'round'; for (const [lw, c] of [[8, '#3a2810'], [4, '#a87c3c']]) { X.lineWidth = lw; X.strokeStyle = c; X.beginPath();
    for (let j = 0; j <= 60; j++) { const a = side > 0 ? j / 60 * Math.PI : Math.PI + j / 60 * Math.PI, [x, y] = TG_RIM(a), k = lerp(0.78, 1, (Math.sin(a) + 1) / 2); j ? X.lineTo(x, y - H * f * k) : X.moveTo(x, y - H * f * k); } X.stroke(); } }
  for (const [a, x, y, k] of list) { const g = glint == null ? 0 : Math.max(0, 1 - tgAngD(a, glint) / 0.4), h = H * k;
    line(x, y, x, y - h, 13 * k, '#3a2810'); line(x, y, x, y - h, 8 * k, mixHex('#8a6430', '#ffe2a0', g));
    P([[x - 8 * k, y - h], [x, y - h - 22 * k], [x + 8 * k, y - h]]); X.fillStyle = mixHex('#c09048', '#fff2c8', g); X.fill(); X.lineWidth = 2; X.strokeStyle = '#3a2810'; X.stroke(); }
  if (glint != null && (Math.sin(glint) > 0 ? 1 : -1) === side) { const [x, y] = TG_RIM(glint), k = lerp(0.78, 1, (Math.sin(glint) + 1) / 2), cy = y - TG.post * k * 0.9;
    X.save(); X.globalAlpha = 0.9; for (const r of [0, Math.PI / 2]) { X.save(); X.translate(x, cy); X.rotate(r); P([[-26, 0], [0, -4], [26, 0], [0, 4]]); X.fillStyle = '#fff6d8'; X.fill(); X.restore(); } X.restore(); }
}
function tgCollar(t, collar, tight, side) {                              // night: three starry bands coiled round the fence
  for (let k = 0; k < 3; k++) { const pr = clamp(collar * 3 - k); if (pr <= 0) continue;
    const kk = 1 - 0.07 * tight, cy = TG.pit.y - 35 - k * 58 + tight * 8, rx = (TG.pit.rx + 70 + k * 12) * kk, ry = (TG.pit.ry + 25) * kk, a0 = Math.PI / 2 + k * 0.7, a1 = a0 + Math.PI * 2 * pr, n = 140;
    const at = a => [960 + Math.cos(a) * rx, cy + Math.sin(a) * ry + Math.sin(a * 3 + t * 0.8 + k) * 6];
    for (const [ex, c] of [[8, '#060814'], [0, '#1a2350']]) for (let j = 0; j < n; j++) { const a = lerp(a0, a1, j / n), b = lerp(a0, a1, (j + 1) / n);
      if ((Math.sin((a + b) / 2) > 0 ? 1 : -1) !== side) continue; const w = 32 * (pr < 1 ? Math.min(1, (a1 - b) / 0.5) : 1) + ex;
      const [x1, y1] = at(a), [x2, y2] = at(b); line(x1, y1, x2, y2, w, c); }
    for (let j = 0; j < n; j += 2) { const a = lerp(a0, a1, j / n), b = lerp(a0, a1, (j + 2) / n); if ((Math.sin((a + b) / 2) > 0 ? 1 : -1) !== side || (pr < 1 && a1 - b < 0.3)) continue;
      const [x1, y1] = at(a), [x2, y2] = at(b); line(x1, y1 - 7, x2, y2 - 7, 4, '#2e3c7a'); }
    for (let s = 0; s < 26; s++) { const a = a0 + ((s / 26 + t * 0.03 * (k % 2 ? -1 : 1) + 2) % 1) * (a1 - a0); if ((Math.sin(a) > 0 ? 1 : -1) !== side) continue;
      const [x, y] = at(a); circ(x + (rnd(s + k * 30) - 0.5) * 8, y + (rnd(s * 3 + k) - 0.5) * 16, 2.4); X.fillStyle = `rgba(225,232,255,${0.45 + 0.45 * Math.sin(t * 3 + s * 1.7)})`; X.fill(); } }
}
function tgGates(t, gs) {                                                // the gatehouse in the wall's front: two bronze doors swinging into the gulf
  const G = TG.gate, k = 1 - clamp(gs), tt = twos(t);
  X.fillStyle = '#020203'; X.fillRect(G.x - G.w, G.top, G.w * 2, G.base - G.top);
  X.save(); X.beginPath(); X.rect(G.x - G.w, G.top, G.w * 2, G.base - G.top); X.clip();
  for (let i = 0; i < 3; i++) { ell(G.x + Math.sin(tt * 0.5 + i * 2) * 120, G.top + 140 + i * 110, 220, 26); X.fillStyle = 'rgba(110,110,130,.07)'; X.fill(); } X.restore();
  const rings = [];
  for (const s of [-1, 1]) {
    const hx = G.x + s * G.w, w = G.w * lerp(1, 0.16, k), ix = hx - s * w, dt = 28 * k, db = 12 * k, f = w / G.w;
    const Y = (u, v) => [lerp(hx, ix, u), lerp(lerp(G.top, G.top + dt, u), lerp(G.base, G.base - db, u), v)];
    P([Y(0, 0), Y(1, 0), Y(1, 1), Y(0, 1)]); X.fillStyle = mixHex('#94703a', '#6a4e26', k * 0.6); X.fill(); X.lineWidth = 6; X.strokeStyle = '#4a3418'; X.stroke();
    for (const v of [0.18, 0.5, 0.82]) { const [a1, b1] = Y(0.06, v), [a2, b2] = Y(0.94, v); line(a1, b1, a2, b2, 5, '#6a4e26'); }
    for (const v of [0.08, 0.34, 0.66, 0.92]) for (const u of [0.2, 0.5, 0.8]) { const [rx, ry] = Y(u, v); circ(rx, ry, 7 * Math.max(0.4, f)); X.fillStyle = '#c8a050'; X.fill(); }
    const [rx, ry] = Y(0.86, 0.745); ell(rx, ry + 12, 9 * Math.max(0.5, f) + 6, 16); X.lineWidth = 6; X.strokeStyle = '#c8a050'; X.stroke(); circ(rx, ry, 6); X.fillStyle = '#8a6430'; X.fill();
    rings[s < 0 ? 0 : 1] = [rx, ry + 10]; }
  TG_STATE.rings = rings;
  if (k < 0.02) line(G.x, G.top, G.x, G.base, 4, '#3a2810');
  for (const s of [-1, 1]) { const x = G.x + s * (G.w + G.tower / 2) - G.tower / 2;          // the two towers and the lintel
    rr(x, G.ttop, G.tower, G.base - G.ttop + 8, 6); X.fillStyle = '#5a544c'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1e1b18'; X.stroke();
    for (let y = G.ttop + 70; y < G.base; y += 64) line(x + 4, y, x + G.tower - 4, y, 2, '#3a352e');
    rr(x - 8, G.ttop - 18, G.tower + 16, 24, 5); X.fillStyle = '#a87c3c'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#3a2810'; X.stroke(); }
  rr(G.x - G.w - 4, G.ttop + 8, G.w * 2 + 8, G.top - G.ttop - 8, 4); X.fillStyle = '#5a544c'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#1e1b18'; X.stroke();
  line(G.x - G.w, G.ttop + 30, G.x + G.w, G.ttop + 30, 8, '#a87c3c');
}
PLACES.tartarus_gate = function (t, o = {}) {
  const p = TG.pit, gateA = o.gateA ?? 1, wall = o.wall ?? 1, collar = o.collar ?? 1, tight = o.tight ?? (collar >= 1 ? 1 : 0), glint = o.glint ?? null;
  const bg = X.createLinearGradient(0, -200, 0, 500); bg.addColorStop(0, '#0c0b0c'); bg.addColorStop(1, '#16130f'); X.fillStyle = bg; X.fillRect(-2000, -1200, 6000, 1700);
  tgFloor(t); tgCeiling(t);
  if (wall > 0) tgWall(wall, -1, gateA);
  if (collar > 0) tgCollar(t, collar, tight, -1);
  ell(p.x, p.y, p.rx, p.ry); X.fillStyle = '#040405'; X.fill();                                       // the pit and its far inner wall
  X.save(); ell(p.x, p.y, p.rx, p.ry); X.clip();
  const g = X.createLinearGradient(0, p.y - p.ry, 0, p.y + 30); g.addColorStop(0, '#3e372f'); g.addColorStop(0.5, '#1c1915'); g.addColorStop(1, 'rgba(4,4,5,0)'); X.fillStyle = g; X.fillRect(p.x - p.rx, p.y - p.ry, p.rx * 2, p.ry * 2);
  for (let i = 0; i < 9; i++) { const x = p.x - p.rx * 0.8 + i * p.rx * 0.2 + rnd(i) * 40, y = TG_FAR_Y(x); line(x, y + 8, x + (rnd(i * 3) - 0.5) * 30, y + 70 + 40 * rnd(i * 5), 3, '#14110e'); }
  X.restore();
  tgFence(-1, glint);
  if (o.pit) { X.save(); X.beginPath(); X.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2); X.rect(-3000, -3000, 9000, 3000 + p.y); X.clip(); o.pit(t); X.restore(); }
  X.save(); ell(p.x, p.y, p.rx, p.ry); X.clip(); const g2 = X.createLinearGradient(0, p.y - 40, 0, p.y + 22); g2.addColorStop(0, 'rgba(4,4,5,0)'); g2.addColorStop(1, 'rgba(4,4,5,1)'); X.fillStyle = g2; X.fillRect(p.x - p.rx, p.y - 40, p.rx * 2, p.ry + 60); X.restore();
  X.lineWidth = 16; X.strokeStyle = '#2a2520'; X.beginPath(); X.ellipse(p.x, p.y, p.rx, p.ry, 0, 0.02, Math.PI - 0.02); X.stroke();       // the near lip
  X.lineWidth = 4; X.strokeStyle = '#4e463c'; X.beginPath(); X.ellipse(p.x, p.y + 6, p.rx, p.ry, 0, 0.1, Math.PI - 0.1); X.stroke();
  tgFence(1, glint);
  if (collar > 0) tgCollar(t, collar, tight, 1);
  if (wall > 0) tgWall(wall, 1, gateA);
  if (gateA > 0) tgGates(t, o.gates ?? 1);
  dust(t, 30, 'rgba(150,140,125,.35)', -300, 0, 2500, 1000, 12, 97);
  if (o.back) o.back(t); if (o.cast) o.cast(t); if (o.front) o.front(t);
};

// ---------- the edge of the world ----------
const WE_RIM = 1780;
function WE_GROUND_Y(x) { return x <= WE_RIM ? GROUND : GROUND + Math.pow((x - WE_RIM) / 60, 2) * 40; }
function WE_VAULT_Y(x, v = { x: ATLAS_SPOT.x, y: 436 }) { const d = Math.max(0, Math.abs(x - v.x) - 140); return v.y - 0.00045 * d * d; }
PLACES.world_edge = function (t, o = {}) {
  const tt = twos(t), L = clamp(o.light ?? 1), dawn = clamp(o.dawn || 0), door = o.door ?? 1, v = o.vault === false ? null : (o.vault || { x: ATLAS_SPOT.x, y: 436 });
  const sky = (d, n) => mixC(n, d, L);
  skyGrad(sky('#1a1a40', '#04050e'), sky('#7a4a6a', '#0c1030'), sky('#e8906a', '#1c1a3a'));
  starsField(t, 80 + Math.round(90 * (1 - L)), 0.6 + 0.4 * (1 - L), 101, -800, 3600, -600, 1200);
  if (dawn > 0) { const g = X.createRadialGradient(1500, 830, 20, 1500, 830, 900); g.addColorStop(0, `rgba(255,214,150,${0.75 * dawn})`); g.addColorStop(0.5, `rgba(230,150,120,${0.3 * dawn})`); g.addColorStop(1, 'rgba(230,150,120,0)'); X.fillStyle = g; X.fillRect(400, -200, 2400, 1300); }
  layer(0.2, () => { const sy = 760 + (1 - L) * 160, p = 1 + 0.04 * Math.sin(t * 1.3);                                                            // the sun setting at the world's rim
    const g = X.createRadialGradient(220, sy, 20, 220, sy, 240 * p); g.addColorStop(0, `rgba(255,216,144,${0.55 * L})`); g.addColorStop(1, 'rgba(255,190,120,0)'); X.fillStyle = g; X.fillRect(-60, sy - 260, 560, 520);
    X.save(); X.globalAlpha = L; X.fillStyle = '#ffd890'; circ(220, sy, 80); X.fill(); X.restore(); });
  layer(0.35, () => { X.fillStyle = sky('#5a4058', '#141228'); P([[-2000, 900], [-2000, 808], [-200, 796], [500, 812], [1100, 800], [1700, 812], [2400, 806], [2400, 900]]); X.fill();   // the far plain
    X.save(); X.globalAlpha = 0.55 * (0.4 + 0.6 * L); X.fillStyle = '#c8d0e8'; X.fillRect(-1200, 796 + Math.sin(tt * 0.8) * 1.5, 1700, 5); X.restore(); });   // the river Ocean, far off
  { const g = X.createLinearGradient(0, 820, 0, 1400); g.addColorStop(0, '#0a0814'); g.addColorStop(1, '#000000'); X.fillStyle = g; X.fillRect(WE_RIM - 40, 818, 3000, 1400);   // the black beyond the rim
    for (let i = 0; i < 26; i++) { const x = WE_RIM + 60 + rnd(i * 3.3 + 7) * 1200, y = 900 + rnd(i * 5.1) * 500; circ(x, y, 1 + 1.5 * rnd(i)); X.fillStyle = `rgba(200,200,255,${0.25 + 0.3 * Math.abs(Math.sin(tt + i))})`; X.fill(); } }
  { const pts = [[-2000, 2000], [-2000, GROUND]]; for (let x = WE_RIM; x <= WE_RIM + 140; x += 10) pts.push([x, WE_GROUND_Y(x)]); pts.push([WE_RIM + 150, 2000]);
    const g = X.createLinearGradient(0, GROUND, 0, 1100); g.addColorStop(0, sky('#3a2a3c', '#14121e')); g.addColorStop(1, sky('#221824', '#0a0910')); X.fillStyle = g; P(pts); X.fill();
    line(-2000, GROUND, WE_RIM, GROUND, 4, sky('#5a4050', '#22203a'));
    X.lineWidth = 3; X.strokeStyle = sky('#4a3a48', '#1c1a2a'); for (let i = 0; i < 60; i++) { const x = -400 + i * 36 + rnd(i) * 20; if (x > WE_RIM - 20) break; const sw = Math.sin(tt * 1.6 + i) * 4;   // grass tufts
      X.beginPath(); X.moveTo(x, GROUND + 2); X.lineTo(x - 5 + sw, GROUND - 14); X.moveTo(x + 4, GROUND + 2); X.lineTo(x + 8 + sw, GROUND - 10); X.stroke(); } }
  const D = NIGHT_DOOR;                                                                                                                         // the house of Night
  X.fillStyle = sky('#2e2636', '#16131e'); X.fillRect(D.x - 230, D.y - 440, 460, 440); P([[D.x - 262, D.y - 436], [D.x, D.y - 512], [D.x + 262, D.y - 436]]); X.fill();
  X.lineWidth = 3; X.strokeStyle = sky('#1c1622', '#0a0810'); for (let k = 1; k < 9; k++) if (k * 52 < 440) { X.beginPath(); X.moveTo(D.x - 230, D.y - k * 52); X.lineTo(D.x + 230, D.y - k * 52); X.stroke(); }
  X.fillStyle = sky('#3e3446', '#1e1a28'); rr(D.x - 140, D.y - 400, 280, 400, 18); X.fill();
  X.fillStyle = mixC('#2a2634', '#020104', door); rr(D.x - 90, D.y - 330, 180, 330, 90); X.fill();
  for (let i = 0; i < 6; i++) { const ph = (tt * 0.18 + i / 6) % 1;                                                                            // mist curling out of the dark
    ell(D.x - 30 - ph * 260, D.y - 18 - ph * 30 + Math.sin(tt + i) * 6, 50 + ph * 90, 14 + ph * 10); X.fillStyle = `rgba(30,32,60,${0.4 * Math.sin(ph * Math.PI)})`; X.fill(); }
  X.fillStyle = '#8a6a3a'; X.fillRect(D.x - 110, D.y - 10, 220, 16); line(D.x - 110, D.y - 10, D.x + 110, D.y - 10, 3, '#c89a5a');            // the bronze threshold
  dust(t, 30, `rgba(255,220,200,${0.15 + 0.2 * L})`, -300, 100, 2500, 900, 10, 103);
  if (o.back) o.back(t); if (o.cast) o.cast(t);
  if (v) {                                                                                                                                       // the sky resting on Atlas
    const pts = []; for (let x = -1600; x <= 3600; x += 30) pts.push([x, WE_VAULT_Y(x, v)]);
    const g = X.createLinearGradient(0, v.y - 900, 0, v.y); g.addColorStop(0, '#080a1e'); g.addColorStop(1, '#283266'); X.fillStyle = g; P([...pts, [3600, -2400], [-1600, -2400]]); X.fill();
    X.save(); P([...pts, [3600, -2400], [-1600, -2400]]); X.clip(); starsField(t, 140, 0.9, 107, -1600, 5200, -1400, 1900);
    for (let i = 0; i < 5; i++) { const cx = ((rnd(i * 4) * 3000 + tt * 14 * (0.6 + rnd(i))) % 3400) - 700; ell(cx, WE_VAULT_Y(cx, v) - 30, 160, 26); X.fillStyle = 'rgba(120,130,200,.18)'; X.fill(); }
    X.restore();
    X.save(); X.globalAlpha = 0.85; X.lineWidth = 5; X.strokeStyle = '#9aa8e0'; P(pts, false); X.stroke(); X.globalAlpha = 0.25; X.lineWidth = 16; P(pts, false); X.stroke(); X.restore();
  }
  if (o.front) o.front(t);
};
