# Reference channels (studied 24 Nov 2026)

How three animated lore channels work, and what this channel takes from each **in its own look** (the #10 Handmade Cutout,
see `CHANNEL.md`). Nothing is traced, copied or re-coloured from them: no characters, frames, layouts, fonts, logos or lines.

**How this was measured (free, no credits spent):** channel and video data and full transcripts from the Algrow lookups (no
credit cost); words a minute = transcript words / runtime. Pacing was read from the actual video frames in the built-in
browser: a 90–120 s window of each video seeked every 0.25 s, frame-to-frame change measured on a 96x54 copy, plus stills
looked at by eye. "Cut" = a frame change big enough to be a new shot (threshold 30 of 255, merged within 0.5 s); "still" =
a quarter-second with almost no pixel change. These are samples of one stretch per channel, not whole-video averages.
**Places a minute were not counted separately** (the scan counts cuts, and a cut can stay in the same place); from the stills,
Kino changes place on most cuts, Story Arcade on about every other cut (it cuts to prop close-ups inside a place), Wallace on
most of his slower cuts.
Algrow's paid `analyze_video` was not used (and its motion claims are unreliable at low resolution).

## The handles (confirmed)
| Owner's memory | Real channel | Subs (24 Nov) | Note |
|---|---|---|---|
| KinoMakesSense | **@KinoMakesSense** (KinoMakesSense) | 33.4K | spelling right |
| Story Arcade (@StoryArcadeTV) | **@StoryArcadeTV** (Story Arcade) | n/a in search | spelling right; 8 videos, all uploaded 8–22 Nov 2026 |
| Wallace Animation (@WallaceAnimation) | **@WallaceAnimation** (channel name "Wallace") | 229K | spelling right; the channel is called just "Wallace" |

## Videos studied
| Channel | Video | Views | Length | Words/min |
|---|---|---|---|---|
| Kino | A Man Made a God – The Complete God of War Story (Part 1) | 1.62M | 17:23 | 161 |
| Kino | The End of Olympus Begins – … God of War Story (Part 2) | 531K | 22:11 | (titles, chapters only) |
| Kino | How It All Started – The Complete Resident Evil Lore (Part 1) | 618K | 38:27 | (titles, chapters only) |
| Wallace | Why It Sucks To Be a Halo Spartan | 4.48M | 19:35 | 166 |
| Wallace | The ENTIRE History of The Sith | 1.57M | 23:33 | 190 |
| Wallace | Why It Sucks to Be Born as a Viltrumite | 4.10M | 15:58 | (titles only) |
| Story Arcade | Your Life as Godzilla: Monster or Protector? | 581K | 9:42 | 163 |
| Story Arcade | Your Life as Tony Stark: From Genius Brat to Iron Man | 294K | 10:18 | 187 |

**Kino's best video is the exact story we'd tell** (God of War, Greek saga, in two parts: 1.62M + 531K views in 3 months).
That proves demand and also means we compete with it head-on: our version has to be different in angle, not a re-tell.

## Side by side
| | KinoMakesSense | Wallace | Story Arcade |
|---|---|---|---|
| **Format** | "The Complete X Story/Lore (Part N)": whole saga in chronological order, 17–38 min, split in parts, 9–18 named chapters | "Why It Sucks To Be a X" / "Your Life as Every X" / "The ENTIRE History of X", 16–24 min | "Your Life as X: [hook]", 9–10 min, chapters as game "Levels", ends "Game over? Continue?" |
| **Narrator** | third person, plain documentary, calm American male; serious, no jokes; real dialogue quotes dropped in (`>> My wife, my child…`) | second person ("You open your eyes for the very first time…") or casual third; conversational, sarcastic asides ("I mean, why wouldn't they?", "Probably just jealous…") | second person, present tense, short punchy sentences; plants callbacks ("Remember that smile.") and pays them off; opens on a flash-forward dilemma ("Do you snap? Keep your answer.") |
| **Humour** | almost none; the comedy is the chibi look itself | constant dry understatement, every 20–40 s | light, mostly irony in short lines; tragedy told straight |
| **Shot length (sample)** | **~2.3 s**, ~25 cuts/min | **~7 s**, ~8 cuts/min, plus ~17 smaller changes/min (a pose, a prop) | **~3 s**, ~19 cuts/min |
| **Still frames** | 4% of quarter-seconds (camera always drifting) | **64%** (long holds; the joke carries it) | 4% (constant slow camera moves) |
| **Characters** | chibi "sticker" puppets: huge round orange heads with tiny dot eyes, thick black outline plus a white sticker border, detailed clothes; cut-out pieces moved and tilted | white round-head doodles, thin wobbly line, dot eyes, stick limbs; expression swaps; very big foreground heads for over-the-shoulder shots | flat vector with outlines, game-like (HUD inventory slots, "CHOOSE YOUR KING" menu card, pixel font) |
| **Places** | richly painted backgrounds (he says AI helped colour some); parchment card with Greek-key border for flashbacks and family scenes; glowing green ring for visions | flat simple fills, 1–3 colours, lots of plain-colour backdrops | full flat scenes plus many prop close-ups (a hand holding a pocket watch), a TV with an invented news channel |
| **Text on screen** | chapter cards ("Chapter 5 – A Spartan Family", serif on black), comic words in the scene ("RIP?") | drawn labels on boards ("UEG / UNSC" on a chalkboard), few | stamps ("LOOSE – SPECIMEN HATCHED"), HUD slots that fill as objects are collected, menu cards |
| **How it animates cheaply** | rigid cut-outs slide, tilt and scale; camera drift on every shot; cuts every 2 s hide the low frame count | holds + pose swaps + hard cuts on the joke; the voice does the work | slow pushes and pans on flat scenes, prop inserts, graphic devices (HUD, stamps) |
| **Music** | yes, a commissioned original score (S.Vance) | light | light |
| **IP note** | "AI used only for some background colouring"; tags `licensed_content` | fan recaps, sponsor reads | description says "All animation in this video is original… a fan-made story recap" with the owners named |

## What we take (in our own look)
- **From Kino: the whole-saga format and its order.** Chronological, chaptered, told straight, split in parts when long; a
  chapter card between chapters (ours: a torn-paper banner in the diorama, not his black card). The proof that God of War lore
  in a cute 2D style pulls 1.6M views. **Not taken:** his chibi sticker heads, painted backgrounds, chapter-card look, music,
  and his real in-game dialogue clips (we never use game audio).
- **From Wallace: the narrator's dry voice.** Understatement and asides that make 20 minutes easy to watch ("He has never
  lost a battle. Tonight that changes."), with the tragedy told plainly with no jokes (SCRIPT_TEMPLATE R9–R12). The big-head
  over-the-shoulder framing as one of our shot types. **Not taken:** his long still holds (our base rule: nothing still over
  1 s), his doodle figures, any of his jokes.
- **From Story Arcade: structure tools.** A flash-forward hook that asks a question in the first 40 s, planted callbacks
  ("Remember that…") paid off later, and graphic devices that live in the world (stamps, a counter that rolls). **Not taken:**
  its HUD/inventory and game-menu look, the "Your Life as" title formula, its flat-vector style.
- **Pacing target for us** (2D base, owner 24 Nov): a new angle every 3–4 s and something new every ~2 s — between Story
  Arcade's 3 s and Kino's 2.3 s, much faster than Wallace's 7 s. 150–180 words a minute (all three sit at 161–190).

## Things to know
- **Story Arcade is an outside channel** (owner, 24 Nov), even though its format is close to ours ("you" mode, Levels,
  "Remember that X"). Taking from it stays at the level of structure tools, never its look or titles.
- **IP:** Kratos, Ares, the Blades of Chaos and the God of War story are Sony's. All three channels make unofficial lore
  recaps of others' IP (God of War, Halo, Star Wars, Marvel), which is a common format; Story Arcade names the rights holder in
  every description. The owner decides the risk.

## Style check against Born in Lore, Rover Explains, Story Arcade (25 Nov 2026, owner asked "is our style unique?")
Looked at 3 in-video frames (YouTube's auto frames hq1-3) of 2-3 recent videos each, beside frames of the Oath to Ares sketch.
- **Born in Lore** (@Borninlore, 47.8K subs, 4.4M on Ghost): "What If You Were Born as X?" (second person, "You're a baby…"),
  Prologue + chapters I-IX. Look: adult-proportioned vector people (Archer-like), soft gradients, cinematic dusk light, speech
  bubbles, name labels with arrows. **Different look from ours; closest in format** (whole life of a game character, chapters).
- **Rover Explains** (@roverexplainsthings, 14.9K subs, 1.2M on Doctor Doom): "The ENTIRE History of X". Look: flat vector,
  short round-headed cartoon people with big googly eyes and coloured costumes, isometric islands. **Closest to our proportions**
  (big round heads, short bodies), but its faces are big-eyed and colourful where ours are minimal slits on plain heads.
- **Story Arcade**: flat vector with outlines, adult proportions, game HUD labels ("STAGE · HIGHWAY · D.C.", "STARE TIME").
  Our counters and place cards do the same job as its HUD, in a different (stone) look.
- **Ours**: plain white/skin round heads with tiny slit eyes and no nose, grey outline, no edge line on bodies, flat Olive Noon /
  Night Fire palettes, Carved Stone cards. Not a copy of any of them, but in the same broad "simple round-head chibi" family as
  Rover Explains, Kino (chibi stickers) and Wallace (white round-head doodles). Kratos's ash-white head is the closest to Wallace.
- **Options drawn 25 Nov** (`look-test-3/`, free code test: 1 black-figure vase, 2 fresco, 3 ink + halftone, each a runtime patch
  in one `treat*.js`). **Owner, 25 Nov: "Let's keep the style 0 for now"** (current Hero Chibi look stays). The vase look was the
  recommended alternative (with Kratos as the one white figure, to keep the ash-white rule) if this is revisited.
