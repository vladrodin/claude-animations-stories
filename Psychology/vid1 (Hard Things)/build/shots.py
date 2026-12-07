"""SHOT PLAN for Hard Things (stage 6 prep, 7 Dec 2026). Owner's picks this chat: the plan lives here, script.txt stays plain
narration; plan to the proposed pace (a new view every 2-4 s, a cue every 1.5-3 s; cue arrivals >= 0.8 s apart).
Read by build/make_check_script.py, which writes build/script_check.txt (the tagged plan) and refuses to write it if a spoken
word differs from script.txt or a cut phrase is missing, repeated or out of order.

One entry per paragraph:  N: (plate, [views], {extra tags})
  views[0] = "[id] Mode · Size Angle, Move: what we see"                 -> @angle
  views[i] = ("cut phrase", "[id] Mode · Size Angle, Move: what we see")   -> @cut "phrase"  (the view starts on that phrase)
Modes: Story (the hero's life) · Mech (the control room, inside the head; no presenter, no characters) · Result (a study staged
as a scene with people and objects; never a chart or slide). Chalk words: Kalam, in the world, on camera-facing surfaces, the
same words the narration says; meaning colour only with its mark (red ✗ / green ✓ / amber ?). No chalked statistics (owner:
"avoid as many stats as possible"); the only chalked number is the eight o'clock of the if-then plan, a time.
fx: SHAKE only on the three biggest beats (p04 "anything but this", p14 the scale tips, p18 the twist); elsewhere crash zoom,
zoom pulse, ink ring, cue wobble, dutch tilt, rack focus, iris-out.
Extra tags: "mood", "state", "setup", "payoff", "hold_ok" (written as @mood / @state / {setup} / {payoff})."""

SHOTS = {
# ---------------- Cold open (home) ----------------
1: ("home", [
    "[c_window] Story · Wide FrameInFrame, slow PushIn: from the street at night, one lit window in a graphite block of flats; the hero at a desk inside",
    ("start the report", "[c_calendar] Story · Insert FrontOn, Hold: the wall calendar; chalk 'report' writes on, and a chalk ring closes round Friday's square"),
    ("You open the laptop", "[c_laptop] Story · CloseUp FrontOn (from behind the screen), PushIn: the lid lifts, cold glow on his deadpan face, eyes drop to the first line"),
    ("and think: just", "[c_sideeye] Story · Medium Profile, slow DutchTilt: he side-eyes the dark kitchen doorway; a tap drips in there"),
], {"mood": "quiet, late, a little heavy (Sunday night, one lamp)", "state": "laptop open on the blank page; dishes in the sink"}),
2: ("home", [
    "[c_sink] Story · Medium EyeLevel, Hold: the hero at the sink, sleeves up, dishes stacked, the tap running",
    ("and they'll only", "[c_plate] Story · Insert CloseUp, Hold: one plate wiped clean in a single stroke; a gleam runs across it"),
    ("Then you notice", "[c_counter] Story · Medium EyeLevel, Glide left: his hand sprays and wipes the counter; the glide ends on the open fridge, jars being lined up"),
    ("An hour later", "[c_spotless] Story · Wide FrontOn, WhipPan in then PullOut: the kitchen gleams; the hero stands in the middle, hands on hips; the wall clock has jumped"),
    ("The report is right", "[c_doorway] Story · Medium FrameInFrame (the kitchen doorway), Hold: across the hall, the desk and the open laptop, untouched"),
    ("a blank page", "[c_cursor] Story · ExtremeCloseUp Insert, Hold: the blank page and the blinking cursor, blinking in time"),
], {"state": "kitchen: spotless (dishes done in the cold open)"}),
3: ("home", [
    "[c_report_smudge] Story · Medium FrontOn, Hold: the calendar; a thumb smudges the chalk 'report' away",
    ("It's the gym bag", "[c_gymbag] Story · Wide FrameInFrame (the hallway), Hold: a gym bag slumped by the front door; the hero on the couch beyond"),
    ("The exam you", "[c_exam] Story · CloseUp HighAngle, slow PushIn: a closed textbook under a dark lamp, a capped highlighter on top"),
    ("The email you've", "[c_email] Story · Insert, Hold: the phone face-up, an unopened email; his thumb hovers, then slides away"),
    ("The hard thing changes", "[c_three] Story · Wide SplitScreen (three panels: the laptop, the gym bag, the textbook), Hold: all three panels dim together"),
    ("the moment it gets close", "[c_glow_edges] Story · Medium LowAngle, PushIn toward the laptop: as the camera nears, the phone, the couch and the fridge glow warmer at the frame edges, one after another; his eyes slide to them"),
], {}),
4: ("home", [
    "[c_kitchen_verdict] Story · Wide FrontOn, slow PushIn: the spotless kitchen, the hero small in the middle, a towel on his shoulder; on 'scrubbed' the counters gleam one after another",
    ("What you avoided", "[c_desk_dark] Story · Medium FrameInFrame (the doorway), Hold: the dark desk across the hall, the laptop's glow, the ringed Friday beyond"),
    ("the kind with a payoff", "[c_far_point] Story · Wide, Glide past the laptop to the window: far out in the night, one tiny lit point (the far-off payoff)"),
    ("The dishes paid off", "[c_plate_rack] Story · Insert, Hold: a clean plate on the rack; a single gleam travels across it"),
    ("one wipe, one", "[c_three_beats] Story · CloseUp, Hold: three quick beats on the words: a wipe, a plate on the rack, the towel set down; zoom pulse on 'done'"),
    ("Something in your head", "[c_curl] Story · CloseUp from behind his head (the crown curl), PushIn into the dark of the hair: a first glimpse inside"),
    ("and the answer came back", "[c_scale_flash] Mech · Wide FrontOn, Hold: in the dark one lamp clicks on over a chalk-white scale; the left pan slams down; chalk 'anything but this' on the back wall lands on 'anything'. fx: SHAKE (1 of 3)"),
], {"setup": "scale", "mood": "deadpan, then a cold drop (the verdict)"}),
5: ("home", [
    "[c_scale_dark] Mech · Medium EyeLevel, Hold: the lamp-lit scale, left pan down; on 'changed' a small weight lands on the right pan and the beam twitches",
    ("Here's how it works", "[c_sits] Story · Medium EyeLevel, Settle: back at the desk, the hero sits down in front of the blank page"),
    ("and how to tip", "[c_tip_tease] Story · CloseUp, DutchTilt back to level on 'tip': his finger on the trackpad; on the calendar beside him chalk 'the hard thing' underlines itself"),
], {}),
# ---------------- It's math ----------------
6: ("home", [
    "[k_frown] Story · CloseUp FrontOn, Hold: the hero at the laptop, jaw set, a slight frown deepening",
    ("In one leading theory", "[k_shelf] Mech · Wide, slow PushIn: a glimpse inside the head (the lamp is off; the room is not shown yet): one pool of light on a narrow chalk shelf with three slots"),
    ("can only juggle", "[k_juggle] Mech · Medium, Hold: three chalk-white weights arc and land in the three slots on their own (no hands); chalk 'a few' writes on the shelf's face"),
    ("Every hard task", "[k_slot] Mech · CloseUp, Hold: a heavy weight marked 'hard task' drops into a slot and shoves a small glowing phone shape out of the light"),
    ("In this view", "[k_tag] Story · Insert, Hold: back at the desk, a paper price tag hangs from the laptop lid on a string, swinging; chalk 'price tag' on it. fx: zoom pulse"),
    ("It's your brain weighing", "[k_instead] Story · Medium, slow PushIn: his eyes drift past the tag to the dark window: the phone's glow, the couch; the tag sways that way"),
], {"setup": "price_tag"}),
7: ("lab", [
    "[k_fork] Result · Wide Profile, Hold: in the lab hall, a small chalk-white rat at a fork: a short flat path and a steep ramp, the same food bowl at the end of each; chalk 'same food' on the back wall",
    ("and they take the easier", "[k_rat_flat] Result · Medium Follow: the rat trots the flat path; a chalk arrow follows it; the ramp stays empty"),
    ("People do the same", "[k_doors] Result · Wide FrontOn, Hold: two plain doors facing camera, one with a dense chalk scribble, one with a single chalk line; two people (no curl) walk up"),
    ("Given two tasks", "[k_handles] Result · Medium, Hold: their hands hover between the two door handles"),
    ("they drift toward", "[k_drift] Result · Wide, slow Glide: both drift to the single-line door, barely looking"),
    ("Many don't notice", "[k_unaware] Result · CloseUp, Hold: one of them walks through deadpan, eyes on a phone"),
    ("Some will even", "[k_coin_back] Result · Insert, Hold: a hand slides a coin back across a table to keep the thin folder, not the thick one; an upright slate reads 'less money'"),
], {"mood": "cool, clinical, quiet (the lab hall)"}),
8: ("lab", [
    "[k_temple] Story · CloseUp, Hold: the hero at the desk rubs his temple; the price tag on the lid hangs still",
    ("Across many studies", "[k_drawers] Result · Wide, Glide right: a long wall of identical file drawers in the lab hall, every drawer front chalked with the same small downward arrow"),
    ("the harder people", "[k_row] Result · Wide Profile, Glide: a row of people at desks; left to right the puzzles grow thicker and the bodies sag lower"),
    ("That feeling isn't", "[k_hands] Story · Medium FrontOn, slow PullOut: the hero looks at his own hands, calm; nothing in the room is broken"),
    ("In that theory", "[k_tag_feeling] Story · Insert, rack focus from the tag to his reflection in the screen: the tag turns; on 'feeling' his shoulders drop"),
], {"payoff": "price_tag"}),
9: ("lab", [
    "[k_rows_turn] Result · Wide EyeLevel, slow PullOut: the lab hall's row of desks; one by one each person turns away from their task",
    ("Everyone does", "[k_windows] Story · Wide FrameInFrame from the street, slow drift right: rows of lit windows, someone at a desk in each, each turning away from it; the drift stops on the hero's window"),
    ("and how to change the numbers", "[k_curl_push] Story · CloseUp from behind his head, PushIn: the crown curl fills the frame (into the dive)"),
], {}),
# ---------------- The control room ----------------
10: ("room", [
    "[d_dive] Mech · the dive: the camera passes through the curl into the dark; graphite folds stream past; silence (the dive is still to be redrawn in Chalk Noir)",
], {"mood": "still, dark, one lamp (inside the head)"}),
11: ("room", [
    "[m_lamp] Mech · Wide FrontOn, slow PushIn: an empty graphite room; the single lamp clicks on; a cone of light",
    ("It's empty except", "[m_scale] Mech · Medium LowAngle, CraneUp: the cone finds the scale in the middle, beam level; on 'scale' an ink ring ripples out from its foot"),
], {"payoff": "scale", "state": "scale: level; window: dark; string: not yet seen"}),
12: ("room", [
    "[m_left_pan] Mech · Medium EyeLevel, Hold: the left pan; on its front face chalk 'cost' in red with a red ✗",
    ("the strain of the task", "[m_w_strain] Mech · CloseUp, Hold: chalk-white weights drop onto the left pan, one per word: 'strain', 'boredom'"),
    ("the chance you'll fail", "[m_w_fail] Mech · CloseUp, Hold: 'fail' lands; then a gap is left in the stack"),
    ("everything else you could", "[m_w_else] Mech · Medium, TiltDown: a dark heavy weight lowers into the gap: 'everything else'. fx: cue wobble"),
    ("The room has a window", "[m_window] Mech · Wide, Glide left: a window in the left wall, its glass dark"),
    ("the glow of", "[m_window_view] Mech · Medium FrameInFrame (through the window), Hold: the phone's glow, the couch, the fridge light up one after another"),
    ("The better the view", "[m_left_sinks] Mech · Medium LowAngle, Hold: the window light brightens and the left pan sinks lower; the beam creaks"),
], {"state": "scale: tipped to cost; window: lit (phone, couch, fridge)"}),
13: ("room", [
    "[m_right_pan] Mech · Medium EyeLevel, Hold: the right pan, empty; on its face chalk 'reward' in green with a green ✓",
    ("the finished report", "[m_reward_items] Mech · CloseUp, Glide: three chalk-white weights shaped like a bound report, a dumbbell and a stamped exam paper"),
    ("But look where", "[m_pan_empty] Mech · Medium, Hold: the pan is still empty; a string tied under it leads off into the dark"),
    ("They hang at the end", "[m_follow_string] Mech · Wide, Follow along the string into the dark"),
    ("far off in the dark", "[m_far] Mech · Wide, Hold: far off in the dark, the three reward weights hang small and dim"),
    ("they pull much less", "[m_slack] Mech · Medium, Hold: back at the scale, the string barely tugs the right pan; the beam stays tipped to cost"),
    ("Your brain discounts", "[m_later] Mech · CloseUp FrontOn, Hold: on the back wall chalk 'later' with a falling arrow"),
    ("A reward months away", "[m_far_dim] Mech · Wide, Hold: the far weights, dimmer still"),
    ("than it will on", "[m_day_arrives] Mech · Medium, PushIn: one weight swings close, full size and bright, then drifts back out. fx: zoom pulse"),
], {"setup": "string", "state": "string: rewards far off in the dark"}),
14: ("room", [
    "[m_compare] Mech · Wide FrontOn, Hold: the whole scale, both pans, the camera centred",
    ("and it's certain", "[m_certain] Mech · Medium, Glide right: from the heavy left pan (chalk 'certain', red ✗) out to the far string (chalk 'uncertain', amber ?)"),
    ("That's why", "[m_sit] Story · Medium EyeLevel, Hold: the hero sits down to the laptop"),
    ("the scale tips toward", "[m_tip] Mech · CloseUp LowAngle, CrashZoom: the beam slams down toward the cost. fx: SHAKE (2 of 3)"),
    ("Not because you're weak", "[m_not_weak] Story · Medium FrontOn, Hold: the hero, upright and calm; on the calendar chalk 'weak' gets a red ✗ strike"),
    ("to what it can feel", "[m_now] Mech · CloseUp, Hold: the left pan's weights glow faintly; chalk 'right now' on the pan face"),
], {"mood": "the verdict: cold, matter-of-fact"}),
15: ("room", [
    "[m_dial] Mech · Medium, TiltDown: under the scale's pivot a small graphite dial with a needle, glowing faintly",
    ("It's a chemical", "[m_dopamine] Mech · CloseUp FrontOn, Hold: chalk 'dopamine' writes on across the dial's face"),
    ("It isn't mainly", "[m_willing] Mech · CloseUp FrontOn, Hold: chalk 'pleasure' gets a red ✗; beneath it 'willingness' with a green ✓"),
    ("In one study", "[r_pill] Result · Medium, Hold: in the lab hall a person swallows a pill with water; a stack of hard puzzles and a small reward beside them"),
    ("made people value", "[r_value_up] Result · CloseUp, PushIn: the reward on the desk brightens; they pull the hard puzzle toward them"),
    ("Animals with less", "[r_rat_ramp] Result · Wide Profile, Hold: the rat at the foot of a ramp, the bowl at the top; it sniffs toward the food"),
    ("They just won't", "[r_rat_sits] Result · Medium, Hold: the rat sits down and does not climb"),
    ("That's the brain's side", "[m_dial_tick] Mech · CloseUp, Hold: the dial's needle ticks"),
    ("Your side is what goes", "[m_your_side] Mech · Medium, CraneDown: a weight lowers onto the scale from above, chalk 'your side' on its face"),
], {}),
16: ("room", [
    "[m_no_tank] Mech · Wide, Glide along the wall: an empty corner; a chalk outline where a tank would hang, chalk 'fuel tank' with an amber ?",
    ("For years", "[m_battery] Mech · CloseUp FrontOn, Hold: on the wall a chalk battery draws itself, 'willpower' inside it"),
    ("and every act", "[m_drain] Mech · Insert, Hold: the battery's bars wipe away one by one, chalk dust falling"),
    ("Then dozens of labs", "[r_benches] Result · Wide, Glide: the lab hall, a long row of benches, people at each running the same small test"),
    ("and the effect shrank", "[m_shrink] Mech · CloseUp, CrashZoom: the chalk battery shrinks to a dot and gets a red ✗"),
    ("Your willpower probably", "[r_hero_steady] Story · Medium, Hold: the hero at the desk, steady, not drained"),
    ("A leading explanation", "[m_scale_front] Mech · Wide FrontOn, PushIn: the scale fills more of the frame"),
    ("is the scale in front", "[m_beam] Mech · CloseUp, Hold: the beam, tipped toward cost"),
], {}),
17: ("room", [
    "[m_gauge] Mech · Insert FrontOn, Hold: a chalk tank gauge on the wall; the needle starts to sink",
    ("run down", "[m_rebalance] Mech · Medium, WhipPan to the scale: the needle hits empty; the beam wobbles toward level. fx: iris-out (chapter end)"),
], {}),
# ---------------- The twist ----------------
18: ("room", [
    "[t_twist] Mech · Medium, DutchTilt: the scale; on 'twist' the beam twists and rocks. fx: SHAKE (3 of 3)",
    ("nobody would run", "[t_runners] Story · Wide Silhouette, Glide: night runners on a long road, a lone climber on a ridge; straining, going on"),
    ("Psychologists call it", "[t_paradox] Mech · CloseUp FrontOn, Hold: chalk 'effort paradox' on the back wall with an amber ?"),
    ("you avoid effort", "[t_split] Story · Medium SplitScreen, Hold: left, the hero turning away from the laptop; right, a runner's face, set and calm"),
    ("Sometimes a thing", "[t_medal] Story · Insert, Hold: a worn finisher's medal in a hand"),
    ("precisely because", "[t_knuckles] Story · CloseUp, PushIn: the hand closes on it; scuffed knuckles, chalk dust"),
], {"mood": "a turn: the light lifts a little"}),
19: ("lab", [
    "[t_flatpack] Result · Wide EyeLevel, Hold: in the lab hall a flat-pack carton lies open, panels and screws laid out",
    ("People value a storage", "[t_build] Result · Medium, Hold: a person (no curl) builds the box with an Allen key, strain in the shoulders"),
    ("more than the same box", "[t_two_boxes] Result · Wide FrontOn, Hold: two identical boxes side by side; chalk on the wall above the built one: 'more' with a green ✓"),
    ("But only when", "[t_half] Result · CloseUp, Hold: a half-built box, one panel hanging loose"),
    ("When people take apart", "[t_apart] Result · Medium, Hold: hands take a finished box apart and stack the panels flat"),
    ("or never finish it", "[t_fade] Result · CloseUp FrontOn, Hold: the green ✓ above it smudges to grey chalk dust"),
    ("The effort has to leave", "[t_trace] Result · Insert, slow PushIn: the finished box, a chalk-dust handprint on its lid"),
], {}),
20: ("lab", [
    "[t_box_question] Result · Medium FrontOn, slow PushIn: the finished box with its handprint; chalk on the wall above it 'cost' and 'reward' with an amber ? between them",
    ("One explanation", "[t_follows] Mech · Medium, Glide: in the room, one 'strain' weight (red ✗) on the cost pan; a pale light runs along the beam from left to right"),
    ("When strain is followed", "[t_lift_cup] Story · Medium EyeLevel, Hold: the hero lifts a heavy box (strain), then sits with a warm cup; the beat repeats on 'again and again'"),
    ("the strain itself", "[t_crack] Mech · CloseUp, Hold: the 'strain' weight's red ✗ starts to crack"),
    ("It feels less like", "[t_lift] Mech · Medium, CraneUp: the weight lifts off the cost pan"),
    ("and more like", "[t_turns] Mech · Medium, Hold: it settles on the reward pan; its mark wipes from red ✗ to green ✓; chalk 'learned industriousness' on the back wall. fx: ink ring"),
], {}),
21: ("lab", [
    "[t_tables] Result · Wide EyeLevel, Hold: two long tables in the lab hall, people bent over puzzles",
    ("for trying hard", "[t_coin_effort] Result · CloseUp, Hold: at the first table a coin drops into a tray each time someone strains, even as an eraser scrubs a wrong answer"),
    ("Others got money", "[t_coin_random] Result · CloseUp, Hold: at the second table coins drop at odd moments, unrelated to the work"),
    ("Later, the payments", "[t_trays_gone] Result · Wide, Hold: both trays are lifted away; chalk 'payments stopped' on a board at the end of the hall"),
    ("The people paid for effort", "[t_harder_door] Result · Wide FrontOn, Hold: two doors, one chalked 'harder'; the first table's people walk to it, most of the second table's to the other"),
    ("Their willpower", "[t_value] Result · Medium, slow PushIn: one of them at the hard task, calm; the chalk battery on the wall unchanged; on 'the effort itself' a small green ✓ by their hands"),
], {"state": "lab hall: the two tables"}),
22: ("room", [
    "[t_back_room] Mech · Wide FrontOn, Hold: the room, the lamp; a soft new glow at the reward pan",
    ("The strain starts", "[t_small_weight] Mech · CloseUp, Hold: a small weight forms on the reward pan, green ✓"),
    ("That's where you can", "[t_math] Mech · Medium FrontOn, Hold: chalk 'change the math' on the back wall, underlined"),
    ("Not by pushing", "[t_push] Mech · CloseUp, Hold: the cost pan presses down harder; chalk 'harder' beside it gets a red ✗"),
    ("what hard work", "[t_pair] Mech · Insert, Hold: two weights hooked together by a chalk link: 'strain' and a glowing reward"),
], {}),
23: ("room", [
    "[t_pegs] Mech · Medium FrontOn, PullOut: beside the scale, a rack on the wall with five empty pegs, numbered in chalk tally strokes",
], {"setup": "five_pegs", "state": "peg rack: five empty pegs"}),
# ---------------- Habit 1: reward the effort ----------------
24: ("home", [
    "[h1_title] Story · Medium FrontOn, Hold: the fridge door; chalk 'reward the effort, not just the result' writes on, with one tally stroke",
], {"mood": "night at home, a little warmer"}),
25: ("home", [
    "[h1_bottle] Story · Insert, Hold: a wrapped bottle on top of the fridge, a chalk tag 'done'",
    ("when the thing", "[h1_done] Story · CloseUp FrontOn, Hold: the tag; 'done' underlined twice"),
    ("But the end", "[h1_calendar] Story · Insert, Hold: the wall calendar's pages flip forward to a far ringed date"),
    ("For your brain", "[h1_far] Mech · Wide, Hold: in the room, the reward still far down the string: a tiny bottle shape"),
    ("to change how", "[h1_strain] Story · CloseUp, Hold: the hero at the desk tonight, strain in the jaw"),
    ("Until it arrives", "[h1_pure_cost] Mech · Medium, Hold: the scale with only the cost pan loaded, beam down"),
], {}),
26: ("home", [
    "[h1_move] Story · Medium EyeLevel, Hold: the hero takes the bottle off the fridge and sets it beside the laptop",
    ("Pick a small reward", "[h1_pick] Story · CloseUp, Hold: his hand hovers over the counter"),
    ("a good coffee", "[h1_three] Story · Insert, Glide: a steaming coffee, his shoes by the door, the remote; each lights on its word"),
    ("Take it after a block", "[h1_timer] Story · Medium, Hold: a kitchen timer ticks on the desk while he works; on 'whatever the result' he crumples a weak draft and still reaches for the coffee"),
    ("The lab version", "[h1_coins_cup] Result · Insert, Hold: a lab tray of coins beside a coffee cup"),
    ("and hasn't been tested", "[h1_untested] Story · CloseUp FrontOn, Hold: an upright slate by the cup: chalk 'hasn't been tested' with an amber ?"),
    ("But the idea is", "[h1_peg] Mech · Medium, Hold: in the room, peg one on the rack"),
    ("Pair the strain", "[h1_weight] Mech · CloseUp, CraneDown: a cup-shaped weight drops from peg one onto the reward pan, green ✓. fx: cue wobble"),
    ("and over time", "[h1_eases] Story · Medium EyeLevel, Hold: the hero at the desk, shoulders lower, typing"),
], {"state": "peg one: used (cup weight on the reward pan)"}),
27: ("home", [
    "[h1_rule] Story · Medium, Hold: the coffee cup beside the open document",
    ("never to the avoidance", "[h1_kitchen_x] Story · Wide FrontOn, Hold: the spotless kitchen; chalk 'doesn't count' on a cupboard door with a red ✗"),
], {}),
# ---------------- Habit 2: bundle it ----------------
28: ("gym", [
    "[h2_title] Story · Medium FrontOn, Hold: a gym locker door; chalk 'bundle it with something you love' writes on, with two tally strokes",
], {"mood": "the gym at night: strip lights, empty machines, a hum"}),
29: ("gym", [
    "[h2_pleasures] Story · Insert, Glide along a locker-room bench: a phone with a show paused, earbuds, an audiobook; each lights on its word",
    ("and save it", "[h2_locker] Story · Medium FrontOn, Hold: the earbuds go into the locker; it shuts; chalk 'hard thing only' on the door"),
    ("This works on both", "[h2_both] Mech · Wide FrontOn, Hold: the scale; both pans glow briefly"),
    ("The reward side gets", "[h2_near] Mech · CloseUp, CraneDown: an earbud-shaped weight lands right on the reward pan, no string, green ✓"),
    ("in your ears", "[h2_vs_far] Mech · Medium, Glide past the near weight to the far string, still out in the dark"),
    ("And every session", "[h2_treadmill] Story · Medium Profile, Hold: the hero on a treadmill, earbuds in, steady"),
], {"state": "peg two: used (earbud weight on the reward pan)"}),
30: ("gym", [
    "[h2_gym] Result · Wide EyeLevel, Hold: a university gym at night, rows of machines",
    ("People could listen", "[h2_cabinet] Result · Medium, Hold: people take headphones from a locked cabinet at the desk and wear them only on the machines"),
    ("and they showed up", "[h2_door] Result · Wide FrontOn, Hold: the gym door swings again and again; chalk tallies on the wall beside it multiply"),
    ("That boost faded", "[h2_thin] Result · CloseUp FrontOn, Hold: the tally rows thin out, week by week"),
    ("A later, much bigger", "[h2_windows] Result · Wide LowAngle, CraneUp: many lit windows of homes, an audiobook's glow in each"),
    ("and encouraged them", "[h2_save] Result · CloseUp, Hold: a hand sets an audiobook beside a gym bag"),
    ("The effect was smaller", "[h2_steady] Result · Medium, Glide: a long calendar, a thin but unbroken line of tallies across the months"),
    ("It isn't magic", "[h2_nudge] Mech · CloseUp, Hold: a small weight nudges the beam a hair; then another"),
], {}),
# ---------------- Habit 3: if-then plans ----------------
31: ("home", [
    "[h3_title] Story · Medium FrontOn, Hold: the fridge door; chalk 'decide the “when” in advance' writes on, with three tally strokes",
], {"mood": "after dinner, the kitchen lit, the clock loud"}),
32: ("home", [
    "[h3_hover] Story · Medium EyeLevel, Hold: the hero stands by the desk chair, hand on its back, not sitting",
    ("start now, or", "[h3_split] Story · Wide SplitScreen, Hold: left, the empty chair; right, the couch"),
    ("That moment is a decision", "[h3_now] Mech · CloseUp, CraneDown: a weight chalked 'now?' with an amber ? lowers toward the scale"),
    ("The scale, as you've seen", "[h3_couch] Mech · Medium, Hold: the beam tips toward the window, the couch glowing in it"),
], {}),
33: ("home", [
    "[h3_clock] Story · Insert FrontOn, Hold: the kitchen wall clock, the hands sweeping toward eight",
    ("Make an if-then", "[h3_if] Story · Medium FrontOn, Hold: the fridge door; the hero's hand chalks 'if it's eight o'clock'"),
    ("and dinner is over", "[h3_then] Story · CloseUp FrontOn, Hold: the note grows: 'and dinner is over' / 'then open the document'"),
    ("Psychologists call", "[h3_name] Story · Insert, Hold: in the fridge door's corner, smaller chalk: 'implementation intention'"),
], {"setup": "fridge_plan", "state": "fridge: the chalk if-then plan stays"}),
34: ("room", [
    "[h3_bell] Mech · CloseUp, Hold: the 'now?' weight turns into a small bell on a hook (a cue); peg three",
    ("When the", "[h3_eight] Story · Medium EyeLevel, Hold: the clock hits eight; the hero puts down a dinner plate and sits, no pause"),
    ("The action is already", "[h3_lid] Story · CloseUp, Hold: his hand is already lifting the laptop lid"),
    ("People with these plans", "[h3_lines] Result · Wide, Hold: two lines of people walk a long chalked path, one line carrying small chalk cards"),
    ("than others with", "[h3_finish] Result · Medium, Hold: more of the card-carriers cross a chalk finish line; a green ✓ on the line"),
    ("That held across", "[h3_drawers] Result · Wide, Glide: the wall of file drawers again, each with the same chalk ✓"),
    ("with getting started", "[h3_path] Result · Medium Follow: chalk footprints leave a start line and keep going"),
], {"state": "peg three: used (bell weight)"}),
# ---------------- Habit 4: make progress visible ----------------
35: ("wall", [
    "[h4_title] Story · Medium FrontOn, Hold: the hallway wall; chalk 'make progress visible' writes on, with four tally strokes",
], {"mood": "the hallway, one bulb, the wall bare"}),
36: ("room", [
    "[h4_far] Mech · Wide, Hold: the long string, the far weights small in the dark",
    ("This habit pulls", "[h4_reel] Mech · Medium, Hold: a chalk pulley reels in; one small weight slides along the string toward the scale"),
], {"payoff": "string"}),
37: ("room", [
    "[h4_silent] Mech · Medium EyeLevel, Hold: the reward pan, bare and unlit; nothing moves on that side",
    ("A report is either", "[h4_states] Story · Insert SplitScreen, Hold: the hero's screen, a blank page | a bound report"),
    ("On the scale, that", "[h4_clock] Mech · Medium, Hold: the scale, a clock on the room's wall"),
    ("the cost shows up", "[h4_ticks] Mech · CloseUp, Hold: with each tick a pebble lands on the cost pan; the reward pan stays bare"),
    ("Tracking breaks", "[h4_first] Story · CloseUp FrontOn, Hold: on the hallway wall his hand draws the first chalk tally"),
    ("every mark is", "[h4_glow] Story · Medium FrontOn, Hold: more tallies; each lights faint green with a tiny ✓"),
    ("It's proof", "[h4_sliver] Mech · CloseUp, CraneDown: a tally-shaped sliver lands on the reward pan; peg four"),
], {"setup": "tally", "state": "hallway wall: a tally row; peg four: used"}),
38: ("lab", [
    "[h4_trackers] Result · Wide, Hold: in the lab hall, people each stand by a wall of their own chalk marks",
    ("they reached their goals", "[h4_line] Result · Medium, Hold: they step over a chalk line, green ✓"),
    ("It worked best", "[h4_shared] Result · Medium, Hold: two people show each other their chalk walls; one writes in a notebook"),
    ("When workers kept", "[h4_diaries] Result · Wide EyeLevel, Hold: an office at night, workers writing in diaries at their desks"),
    ("was progress", "[h4_page] Result · Insert FrontOn, Hold: a diary page held up: chalk 'progress' underlined with a green ✓, then 'a small step'"),
], {}),
39: ("wall", [
    "[h4_calendar] Story · CloseUp FrontOn, Hold: the calendar with chalk tally marks",
    ("A page count", "[h4_sticky] Story · Insert, Hold: a sticky note on the laptop bezel, a page count in tally strokes"),
    ("A jar you drop", "[h4_jar] Story · CloseUp, Hold: a pebble drops into a glass jar. fx: zoom pulse on the clink"),
], {}),
# ---------------- Habit 5: let it pile up ----------------
40: ("home", [
    "[h5_title] Story · Medium FrontOn, Hold: the board over the hero's desk; chalk 'let the work pile up, and give it a purpose' writes on, with five tally strokes",
], {}),
41: ("desk", [
    "[h5_wipe] Result · CloseUp FrontOn, Hold: a chalk drawing on a board is wiped away mid-stroke",
    ("In one study", "[h5_desks] Result · Wide FrontOn, Hold: two desks side by side, a person at each building a small toy figure"),
    ("and each one paid", "[h5_coins] Result · Insert, Hold: coins pushed across after each figure, each stack smaller"),
    ("For some, every", "[h5_row] Result · Medium, Hold: at the first desk the finished figures line up in a growing row"),
    ("For others, each", "[h5_apart] Result · Medium, Hold: at the second desk a hand takes each finished figure apart beside the builder"),
    ("Same pay", "[h5_leaves] Result · Wide FrontOn, Hold: both desks; on 'gave up sooner' the second builder stands and leaves; the first keeps going"),
], {"mood": "two desks under one lamp, quiet", "state": "desk 1: a row of figures; desk 2: an empty chair"}),
42: ("room", [
    "[h5_hook] Mech · Medium, Hold: the reward pan, an empty hook beside it; peg five",
    ("In studies with", "[h5_class] Result · Wide EyeLevel, Hold: a classroom at night, students at desks"),
    ("to a reason", "[h5_slate] Result · CloseUp FrontOn, Hold: one student writes on an upright slate: 'helping others'"),
    ("Those students kept", "[h5_boring] Result · Medium, Glide: they tap through a dull task on screens; the slate-writer keeps going as the others drift off"),
    ("A reason adds", "[h5_reason] Mech · CloseUp, CraneDown: a weight chalked 'a reason' hangs right on the reward pan"),
    ("And unlike the finished", "[h5_near_far] Mech · Wide, Hold: the near reason weight lit; the far string's weights dim in the dark"),
], {"state": "peg five: used (reason weight)"}),
43: ("room", [
    "[h5_tower] Mech · Medium FrontOn, Hold: the reward pan; small chalk weights shaped like finished pages stack where they can be seen",
    ("the stack of drafts", "[h5_stack] Story · Insert, Glide: at the hero's desk, a growing stack of drafts on the desk corner, the workout log on the wall"),
    ("And before you start", "[h5_who] Story · CloseUp FrontOn, Hold: on the board above the desk chalk 'who it's for' with an amber ?; he writes a name beneath (a scribble, no real name)"),
], {}),
# ---------------- Close ----------------
44: ("home", [
    "[x_kitchen] Story · Wide FrontOn, Hold: the same kitchen and framing as the cold open",
], {"mood": "the same Sunday night, calmer"}),
45: ("home", [
    "[x_window] Story · Wide FrameInFrame, Hold: from the street, the same lit window as the opening",
    ("there's an if-then", "[x_fridge] Story · Medium FrontOn, Hold: the fridge and its chalk plan"),
    ("If it's eight", "[x_clock] Story · Insert, Hold: the clock reaches eight; a plate set down"),
    ("then you open the document", "[x_write] Story · CloseUp FrontOn, Hold: the lid lifts; grey lines fill the first paragraph (no readable text)"),
    ("There's a podcast", "[x_earbuds] Story · Insert, Hold: earbuds beside the laptop"),
    ("and a tally waiting", "[x_tally] Story · CloseUp FrontOn, Hold: the hallway tally row, a chalk stub waiting on the ledge"),
    ("And there's a reward", "[x_reward] Story · Medium, Hold: a cup waiting by the kettle, chalk 'for the effort' with a green ✓"),
    ("The dishes stay", "[x_dishes] Story · Wide FrameInFrame (the kitchen doorway), slow PullOut: the dishes still in the sink; the desk lamp lit beyond"),
], {"payoff": ["fridge_plan", "tally"], "state": "dishes: in the sink (mirror of the cold open)"}),
46: ("room", [
    "[x_tip] Mech · Wide FrontOn, Hold: back in the room; the beam tips toward the window",
    ("At first, it will", "[x_tip_close] Mech · CloseUp, Hold: the cost pan down"),
    ("But every habit", "[x_rack] Mech · Medium FrontOn, Hold: the five-peg rack, a weight on each peg"),
    ("Reward the effort, bundle", "[x_five] Mech · CloseUp, Follow: the five weights drop onto the reward pan one per phrase (cup, earbud, bell, tally, figure), arrivals at least 0.8 s apart; the beam levels"),
    ("Do that long enough", "[x_strain] Mech · CloseUp, Hold: the 'strain' weight; its red ✗ fades to plain chalk"),
    ("It can start to mean", "[x_built] Mech · Medium, CraneUp: on the reward pan the weights stack into a small built tower"),
], {"payoff": "five_pegs", "state": "scale: near level"}),
47: ("room", [
    "[x_final_room] Mech · Wide FrontOn, slow PullOut: the room, the lamp, the scale",
    ("You just get to choose", "[x_final] Story · Wide FrameInFrame, PullOut through the window: the hero at the desk, writing; the dishes in the sink beyond. fx: iris-out"),
], {}),
}
