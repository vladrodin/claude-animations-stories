# Sound variety pass (owner rules 1 Dec: one sound one meaning, big sounds earned, rumble cap, small sounds free, cheap replaced).
# Each row: (scene, line, sound, action). action: "cut" | ("swap", new, gain|None, dt|None) | ("gain", g)
# Applied by apply.py to animatic/scenes/*.js (line numbers as of the 1 Dec preview; apply.py checks the sound is on that line).
C = "cut"
def S(n, g=None, dt=None): return ("swap", n, g, dt)
PLAN = [
 # --- Opening ---
 ("open_void", 647, "god-arrival", C),                       # "a family was born": no generic shimmer
 ("open_void", 653, "stone-holds", ("gain", 0.6)),
 ("open_void", 661, "drum-impact-subtle", "keep"),           # Kronos swallows: the low drum is his motif
 ("open_void", 665, "stone-holds", C), ("open_void", 665, "drum-impact-subtle", C),
 ("open_void", 666, "earth-groan", ("gain", 0.3)),
 ("open_void", 675, "whoosh-fast", C),
 ("open_void", 675, "kirin-thunder", S("lore-war-sky-clash-b", 1.0, -0.3)),   # 0:27 the war in the sky (was cheap)
 ("open_void", 676, "hammer-swing", C),
 ("open_void", 677, "horde-roar", C),
 ("open_void", 682, "hammer-swing", C),
 ("open_void", 689, "title-sting", S("lore-title", 0.9, -0.45)),              # 0:36 the title (new)
 # --- c1 ---
 ("c1_first", 313, "debris-fall", C),
 ("c1_first", 314, "god-arrival", S("stone-whisper", 0.7)),                   # Gaia: her stone whisper is her sound
 ("c1_first", 315, "debris-fall", C),
 ("c1_first", 321, "debris-fall", C),
 ("c1_first", 325, "impact-whoosh-deep", C),
 ("c1_first", 326, "debris-fall", C),
 ("c1_first", 327, "whoosh-air", C),                          # camera crane
 ("c1_first", 329, "swell-ominous", C),
 ("c1_first", 330, "sparkle-magic", C),
 ("c1_first", 331, "swell-warm", S("lore-eros-appears-a", 0.6, -1.1)),       # 0:53 Eros (was cheap)
 ("c1_first", 333, "magic-glitter", S("lore-plants-grow-a", 0.3)),
 ("c1_first", 335, "sparkle-whoosh", C),
 ("c1_first", 340, "debris-fall", C),
 ("c1_kronos", 482, "debris-fall", ("gain", 0.25)),
 ("c1_night", 393, "whoosh-air", C),
 ("c1_night", 396, "impact-whoosh-deep", S("lore-night-falls-b", 0.45, -0.6)),  # Night's darkness swells
 ("c1_night", 412, "swell-ominous", C),
 ("c1_night", 409, "swell-warm", S("lore-day-breaks-b", 0.6, -0.3)),        # "and Day"
 ("c1_night", 411, "magic-glitter", S("lore-plants-grow-b", 0.2)),
 ("c1_night", 414, "earth-settle", S("landing-stone", 0.25)),
 ("c1_night", 420, "sparkle-magic", C),
 ("c1_sky", 437, "sparkle-whoosh", C),
 ("c1_sky", 439, "god-arrival", S("lore-ouranos-appears-b", 0.8, -0.45)),   # 1:22 Ouranos (was the shared shimmer)
 ("c1_sky", 442, "drum-impact-subtle", C), ("c1_sky", 442, "sparkle-arcade", C),
 ("c1_sky", 444, "swell-warm", C),
 ("c1_sky", 446, "earth-settle", C),
 ("c1_sky", 447, "debris-fall", C),
 ("c1_sky", 448, "rock-crack", C), ("c1_sky", 448, "debris-fall", C),
 ("c1_sky", 451, "impact-whoosh-deep", S("lore-sea-born-b", 0.5, -0.8)),    # the first sea rolls in
 ("c1_sky", 454, "choir-shine", C), ("c1_sky", 454, "sparkle-whoosh", C),
 # --- c2 ---
 ("c2_deep", 442, "debris-fall", C),
 ("c2_deep", 443, "debris-fall", C),
 ("c2_deep", 445, "debris-fall", C),
 ("c2_deep", 448, "earth-settle", C),
 ("c2_hundred", 470, "earth-groan", C),
 ("c2_hundred", 473, "rock-crack", ("gain", 0.2)),
 ("c2_hundred", 479, "whoosh-air", ("idx", 0, S("lore-hundred-handers-a", 0.6))),   # the arms ripple open: the Hundred-Handers' own sound
 ("c2_hundred", 479, "whoosh-air", ("idx", 2, C)),
 ("c2_hundred", 482, "whoosh-transition", C),
 ("c2_metal", 665, "debris-fall", C), ("c2_metal", 665, "sparkle-whoosh", C),
 ("c2_metal", 666, "debris-fall", ("idx", 1, C)),
 ("c2_metal", 671, "debris-fall", C),
 ("c2_metal", 679, "whoosh-fast", C),                         # crash zoom
 ("c2_metal", 682, "hammer-swing", C),
 ("c2_metal", 686, "debris-fall", C),
 ("c2_metal", 688, "choir-shine", S("sparkle-magic", 0.2)),   # a glint, like every other glint
 # --- c3 ---
 ("c3_ambush", 664, "earth-settle", C),
 ("c3_ambush", 665, "god-arrival", S("lore-ouranos-appears-b", 0.8, -0.45)),  # the Sky comes down
 ("c3_ask", 488, "earth-settle", C),
 ("c3_ask", 494, "stone-holds", S("stone-whisper", 0.45)),
 ("c3_ask", 494, "debris-fall", C),
 ("c3_ask", 497, "earth-settle", C),
 ("c3_ask", 499, "drum-impact-subtle", C),
 ("c3_blood", 682, "short-wind-swoosh", "keep"),
 ("c3_blood", 689, "debris-fall", C),
 ("c3_blood", 693, "sparkle-whoosh", C),
 ("c3_blood", 694, "sparkle-magic", S("lore-plants-grow-a", 0.3)),         # nymphs grow like saplings
 ("c3_curse", 533, "thunder-far", S("lore-ouranos-appears-b", 0.4, -0.45)), # the Sky's face frowns
 ("c3_foam", 643, "whoosh-air", C),
 ("c3_foam", 644, "magic-glitter", S("lore-day-breaks-b", 0.3)),
 ("c3_foam", 645, "sparkle-magic", S("lore-aphrodite-rises-a", 0.5)),
 ("c3_foam", 647, "choir-shine", S("lore-aphrodite-rises-b", 0.45)),
 ("c3_foam", 654, "sparkle-whoosh", S("lore-plants-grow-a", 0.3)),
 ("c3_foam", 660, "sparkle-whoosh", S("lore-plants-grow-b", 0.3)),
 ("c3_foam", 667, "spirit-ring", S("lore-eros-appears-a", 0.5, -1.1)),     # Eros joins her
 ("c3_foam", 668, "swell-warm", S("lore-eros-appears-b", 0.35, -1.0)),     # Desire follows, a second, softer take
 ("c3_homer", 454, "spirit-ring", S("lore-eros-appears-a", 0.3, -1.1)),    # Eros's glow
 ("c3_homer", 456, "whoosh-air", S("lore-scroll-a", 0.35)),                # the poem's picture opens
 ("c3_kronos", 544, "earth-settle", C), ("c3_kronos", 544, "debris-fall", C),
 ("c3_kronos", 548, "debris-fall", C),
 ("c3_kronos", 549, "stone-holds", S("stone-whisper", 0.5)), ("c3_kronos", 549, "debris-fall", C),
 # --- c4 ---
 ("c4_king", 551, "debris-fall", C),
 ("c4_king", 562, "short-wind-swoosh", C),                    # camera tilt
 ("c4_rhea", 343, "god-arrival", C),
 ("c4_rhea", 346, "stone-holds", S("stone-whisper", 0.6)),
 ("c4_rhea", 347, "thunder-far", S("lore-ouranos-appears-b", 0.4, -0.45)),
 ("c4_rhea", 348, "impact-whoosh-deep", C),
 ("c4_rhea", 352, "whoosh-transition", S("spirit-ring", 0.3)),   # a memory opens: always the same ring
 # --- c5 ---
 ("c5_crete", 462, "stone-holds", C),
 ("c5_crete", 463, "god-arrival", S("stone-whisper", 0.6)),
 ("c5_crete", 464, "earth-settle", C),
 ("c5_delphi", 383, "rock-crack", S("landing-stone", 0.45)),
 ("c5_grows", 689, "whoosh-air", C),
 ("c5_grows", 697, "debris-fall", C),
 ("c5_grows", 698, "whoosh-air", C),
 ("c5_grows", 700, "earth-settle", S("stone-whisper", 0.35)),
 ("c5_grows", 713, "debris-fall", C),
 ("c5_plea", 537, "stone-holds", S("stone-whisper", 0.4)),
 ("c5_plea", 544, "stone-holds", C),
 ("c5_plea", 546, "thunder-far", S("lore-ouranos-appears-b", 0.22, -0.45)),
 ("c5_stone", 510, "short-wind-swoosh", "keep"),
 # --- c6 ---
 ("c6_call", 500, "god-arrival", S("lore-day-breaks-b", 0.5)),           # light floods the meadow
 ("c6_styx", 392, "spirit-ring", S("lore-glow", 0.5)), ("c6_styx", 392, "god-arrival", C),
 ("c6_ten", 601, "debris-fall", ("gain", 0.2)),
 ("c6_ten", 613, "whoosh-fast", C),                           # whip pans
 ("c6_thunder", 720, "earth-settle", C),
 ("c6_thunder", 726, "debris-fall", ("gain", 0.2)),
 ("c6_thunder", 727, "earth-settle", S("lore-cyclops-a", 0.55)),         # the Cyclopes rise, free
 ("c6_thunder", 738, "earth-groan", C),
 ("c6_thunder", 740, "swell-warm", C),
 ("c6_thunder", 741, "whoosh-fast", C),                       # crash zoom
 ("c6_thunder", 745, "debris-fall", C),
 # --- c7 ---
 ("c7_advice", 638, "earth-settle", C),
 ("c7_advice", 640, "stone-holds", S("stone-whisper", 0.6)),
 ("c7_advice", 644, "drum-impact-subtle", C),
 ("c7_advice", 645, "thunder-rumble", C), ("c7_advice", 645, "whoosh-air", C),
 ("c7_advice", 651, "drum-impact-subtle", C),
 ("c7_advice", 656, "whoosh-transition", S("spirit-ring", 0.25)),
 ("c7_advice", 661, "stone-holds", S("stone-whisper", 0.3)),
 ("c7_battle", 783, "debris-fall", C),
 ("c7_battle", 786, "god-fist", S("stamp-thud", 0.35)),       # foot-plants are steps, not god fists
 ("c7_battle", 789, "debris-fall", ("gain", 0.3)),
 ("c7_battle", 802, "debris-fall", ("gain", 0.3)),
 ("c7_battle", 805, "earth-groan", C),
 ("c7_battle", 806, "whoosh-fast", C),                        # camera whip
 ("c7_battle", 807, "thunder-rumble", S("lore-quake-a", 0.7, -0.3)),      # "Olympus shook": a real quake
 ("c7_battle", 808, "stone-holds", C), ("c7_battle", 808, "debris-fall", ("gain", 0.3)),
 ("c7_battle", 809, "impact-big", S("lore-quake-b", 0.6, -0.3)), ("c7_battle", 809, "earth-settle", C),
 ("c7_battle", 811, "earth-groan", C),
 ("c7_battle", 812, "thunder-rumble", C),
 ("c7_battle", 813, "impact-whoosh-deep", C), ("c7_battle", 813, "debris-fall", C),
 ("c7_battle", 818, "spirit-ring", S("lore-glow", 0.5)),
 ("c7_free", 702, "rock-crack", ("gain", 0.3)),
 ("c7_rocks", 795, "earth-settle", S("lore-quake-c", 0.6)), ("c7_rocks", 795, "debris-fall", C),
 ("c7_rocks", 799, "sparkle-whoosh", C),
 ("c7_rocks", 803, "earth-settle", C),
 ("c7_rocks", 808, "earth-settle", C),
 ("c7_rocks", 810, "debris-fall", C),
 ("c7_speech", 742, "spirit-ring", S("lore-glow", 0.25)),
 ("c7_speech", 744, "stone-holds", C),
 ("c7_speech", 748, "drum-impact-subtle", C),
 ("c7_speech", 754, "whoosh-transition", C),
 ("c7_zeus", 908, "impact-whoosh-deep", C),
 ("c7_zeus", 909, "sparkle-whoosh", C),
 ("c7_zeus", 911, "god-arrival", C), ("c7_zeus", 911, "whoosh-fast", C),
 ("c7_zeus", 916, "debris-fall", C),
 ("c7_zeus", 928, "impact-whoosh-deep", C), ("c7_zeus", 928, "sparkle-whoosh", C),
 ("c7_zeus", 933, "earth-groan", C),
 ("c7_zeus", 936, "earth-groan", C), ("c7_zeus", 936, "thunder-rumble", C), ("c7_zeus", 936, "debris-fall", ("gain", 0.25)),
 # --- c8 ---
 ("c8_anvil", 479, "whoosh-fast", ("gain", 0.25)),
 ("c8_anvil", 488, "impact-whoosh-deep", C),
 ("c8_atlas", 485, "debris-fall", C),
 ("c8_atlas", 489, "whoosh-air", C),                          # camera dive
 ("c8_atlas", 490, "debris-fall", C),
 ("c8_atlas", 502, "spirit-ring", C),
 ("c8_atlas", 506, "whoosh-air", C),                          # camera move
 ("c8_chains", 640, "stone-holds", S("lore-hundred-handers-a", 0.55)),     # Cottus flings the rocks
 ("c8_chains", 658, "earth-settle", C),
 ("c8_end", 504, "god-arrival", S("lore-ouranos-appears-b", 0.6, -0.45)),
 ("c8_end", 511, "spirit-ring", S("lore-glow", 0.4)),
 ("c8_gates", 579, "debris-fall", C),
 ("c8_gates", 584, "spirit-ring", S("lore-night-falls-b", 0.45, -0.6)),    # Night winds round the wall
 ("c8_gates", 589, "debris-fall", C),
 ("c8_gulf", 482, "impact-whoosh-deep", C),
 ("c8_gulf", 493, "debris-fall", C),
 ("c8_gulf", 495, "earth-settle", S("stamp-thud", 0.3)),
 ("c8_gulf", 499, "earth-settle", C),
 ("c8_lots", 660, "earth-settle", S("stone-whisper", 0.6)),
 ("c8_lots", 666, "spirit-ring", S("coins-clink", 0.35)), ("c8_lots", 667, "spirit-ring", S("coins-clink", 0.3)),
 ("c8_lots", 669, "spirit-ring", S("coins-clink", 0.3)), ("c8_lots", 670, "spirit-ring", S("coins-clink", 0.35)),
]
