# Shared place notes (Hard Things)

## 12th chat shared pass
Opus helper, 8 Dec 2026. Files: animatic/places.js, places_home.js, places_lab.js, scenes/p37.js, scenes/p42.js.

Changed:
- places.js buildWeight 'report': the bound report from p37 (cover + spine, right and top page edges, title block with two lines, four text lines, black binder clip with two wire handles). Ids are per weight (id + 'Pg' / 'T' / 'L0-3' / 'clip' / 'clipW').
- places.js buildWeight 'tally': the stone plank from p37 (34 x 76 x 8 u, darker top edge, four chalk strokes + one across, two grain marks). The crossing stroke is 38 u (was 46 in p37: it poked past the plank's left edge). weightH('tally') unchanged (76 u), so nothing moves.
  Every report/tally weight now uses them: the far string's report (p13, p36, p37), the rack's peg-four tally and the pan tallies (p23-p36, p42, p43, p46, p47).
- scenes/p37.js: p37_deco / p37_repDeco / p37_tallyDeco and their three calls deleted; the shared shapes give the same look.
- places_home.js: hall stub is now a white chalk stick 0.08 x 0.02 x 0.02 m (#ECE8DF, inked, squared ends) on the ledge (was a 0.06 x 0.012 grey speck).
- places_home.js: new state budCase (true | [x, y, z]): an open earbud case + two earbuds, copied from p45's p45_buds; default spot [5.86, desk, -1.12]; hides the two-dot earbuds while shown. p45 untouched (it still draws its own).
- places_home.js: bottle 'desk' default spot = p26's P26_BOTD [5.62, 0.75, -1.34] (was [5.8, desk, -1.98], on top of the timer at [5.8, desk, -2.0]; the timer stays). p26 and p34 set the spot themselves, so they are unchanged.
- places_lab.js: new state boxes (default true; false hides the grey file boxes AND the grey paper stacks on the tables: the stacks read as grey slabs too). Used in p42's h5_class and h5_boring.

Scenecheck (all PASS on every row: node, page errors, NOT DRAWN, sfx, ambience):
- p37 PASS (HINT LONG? h4_ticks 4.9 s: known, pebble every 0.44 s). p42 PASS. p13 PASS. p23 PASS. p34 PASS. p36 PASS. p43 PASS. p46 PASS (HINT LONG? x_five 5.0 s, pre-existing). p47 PASS (HINT LONG? x_final 5.2 s, pre-existing). p35 PASS (stub). p32 PASS (desk bottle).
Looked at: every views sheet of those 11 scenes. Crops: p13 m_day_arrives report (clip, title block, lines read), p37 h4_states report, p37 h4_sliver tally (before and after the stroke fix), p35 h4_title stub (a white stick with outline on the ledge; reads as chalk), p42 h5_class 92% table (clear).
Not run: p26, p27, p45 (p27/p45 are being edited by other helpers; p26 sets its bottle spot itself). Their next scenecheck covers the shared changes.

Open:
- TASTE (tiny): the tally plank's chalk strokes show a few short dark ink dashes in close crops (p37 h4_sliver); invisible at sheet size.
- budCase is not used by any scene yet; p45 still draws its own copy (the owner said don't change p45).
