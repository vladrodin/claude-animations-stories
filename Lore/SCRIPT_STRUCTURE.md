# Lore channel: script and narration structure (measured for "The War Before the Gods", Part 1)

Date: 26 Nov 2026. Stage 0/1 research for the next storytelling video. No line from any channel is copied; principles only.
Builds on `2D/Kratos/KINO_SCRIPT_STRUCTURE.md` (Kino's four videos were measured there and are not re-measured here).

## 0. One thing first: the reference video is not Kino's
The link the owner gave (4M-4M4LyUB0) is **The Life Guide**, "The ENTIRE Story of Greek Mythology Explained" (26.1M views,
3 h 30 min, 2023). KinoMakesSense has no Greek-mythology video of his own; his God of War Part 1 (1.63M) opens on the same
gods-and-Titans material. So: **facts and event list from The Life Guide, checked against Hesiod; script shape from Kino; the
rest of the mix from the channels below.**

## 1. What was read
| # | Video | Channel | Views | Length | Role | Read |
|---|---|---|---|---|---|---|
| R | The ENTIRE Story of Greek Mythology | The Life Guide | 26.1M | 3:29:54 | reference (facts), strong | intro + Part 1 section (0:00-15:57, then to 37:00 for Zeus's wives) in full; rest skimmed for structure only |
| K | A Man Made a God (GoW Part 1) | KinoMakesSense | 1.63M | 17:23 | strong | measured 24 Nov (KINO_SCRIPT_STRUCTURE.md) |
| A | Miscellaneous Myths: The Theogony | Overly Sarcastic Productions | 4.38M | 6:34 | strong | full + 40 top comments |
| A2 | Miscellaneous Myths: Typhon | Overly Sarcastic Productions | 2.60M | 4:52 | strong | full |
| B | The myth of Prometheus | TED-Ed | 9.83M | 4:47 | strong | full + 40 top comments |
| C | The Iliad: Prelude to War (Part 1) | Extra Mythology | 762K | 7:47 | strong (part series) | full + 40 top comments |
| W | Titanomachy: The War That Brought Down the Gods | Greek Mythology Explained | 16.6K | 16:04 | **weak**, same topic | full + all 21 comments |
| x | The Gods Before The Gods | Frames Of Myth | 746K | 20:43 | looked strong, **excluded** | full + comments, see §6 |
| x2 | Titanomachy: The Truth Behind the God Who Ate His Children | Frames Of Myth | 36K | 13:10 | weak, same channel | full |
| x3 | What Even are Titans? / The 12 Titans | Jake Doubleyoo / Mythology Explained | 711K / 640K | 3:14 / 11:14 | explainers, not stories | full (used only for lore cross-checks) |

Tools: Algrow `fetch_transcript` and `get_youtube_video_data` (free). Timings from chapter marks where the video or a viewer
gave them; otherwise from length. Word counts: exact for R and C (Python); **estimated from caption lines (±5%) for A, A2, B, W**.
Sentence lengths only where the captions are punctuated (C, W).

## 2. Measured
| | R Life Guide | K Kino (24 Nov) | A OSP | B TED-Ed | C Extra Myth | W weak |
|---|---|---|---|---|---|---|
| Words a minute | 157 (whole film), 154 (Part-1 section) | 155-165 | ~170 | ~135 | 159 (~165 without sting/credits) | ~145 |
| Chapter length | 4:20, 2:28, 2:10, 3:07 (Part-1 section) | ~2 min (1-2.7) | one 6-min piece | one 4-min piece | one 8-min episode of a series | no chapters, 16 min |
| Plot turn every | **~13 s** (Chaos to the split of the world in 649 words, 4:20) | 15-25 s | ~12 s, with a joke between turns | ~20 s | ~28 s | **~80 s** (12 real events in 16 min) |
| Characters speak | 0 lines | 0.45-0.8 game lines/min | 0 (narrator voices them in jokes) | 0 | 1 (the war message) | 0 |
| Humour | 0 (one ad-pun bridge) | 0-1 dry aside | ~1 joke every 15-20 s, sarcastic | 0 | 4 wry asides (~0.5/min) | 0 |
| Narrator | invisible, grave British documentary voice; "would" future-in-past habit (3.7 per 100 words) | invisible, plain, past tense | **present, "I" and "you"**, talks to the gods | invisible teacher | warm storyteller, slips into present tense for the war | trailer voice, adjectives |
| Opening | sources framed (Homer, 2,000 years ago) + **a cascade of 6 questions** the film will answer | time marker before the hero + prophecy + irony | a modern pop-culture hook, then the source (Hesiod) as a character | time marker + the war already won | definition of myth, "two nations in harmony, though tragedy awaited" | movie-trailer lines, no person, no question |
| Ending of the part | the flood, "only time would tell", then an ad bridge | payoff of the title + one forward line | a joke "lesson" + song | the myth's legacy (Shelley, Frankenstein) + meaning | **a thesis line naming four flaws that will cause the war** (cliffhanger) | three false endings, "do you believe...?", spoken like/subscribe |
| Sentences | unpunctuated | 9-11 words, ≥20% short | unpunctuated | unpunctuated | 18.8 words avg, 6% short | short fragments, many repeated stock lines |

## 3. What viewers praise (top comments, likes in brackets)
- **R Life Guide:** the stories finally in one chronological order (many comments); "no filler, no self-inserted jokes" (507); the
  "this is where we get the word ___" lines (2.2K); the repeating prophecy pattern: bad prophecy, try to stop it, cause it (5.9K);
  the emotional peaks; listening to fall asleep. One camp wants no jokes; the most-liked comments are the viewers' own jokes.
- **A OSP:** the jokes and the drawn faces (babies' faces as they are swallowed, 1.4K); ironies the viewers then repeat
  ("Kronos ate the kids, Zeus ate the mother", 672); Hades "drew the short straw" (5.2K). Viewers riff when characters are clear.
- **B TED-Ed:** Prometheus as a hero who knew the price and did it anyway (15.7K); and **lore corrections** ("an eagle, not a
  vulture", 312; "Heracles freed him and TED-Ed didn't say", 875+5.3K). Viewers check facts and say so.
- **C Extra Mythology:** the gods as petty, human characters (2.5K, 1.8K); and **missing motives** (Eris wasn't invited, 1.4K;
  Iphigenia left out). Viewers forgive compression but not a missing reason.
- **W weak:** 21 comments, generic ("can't wait for more"), one God of War quote.
- Kino (24 Nov): clarity of order, the iconic lines, emotion at the peaks; complaints when an iconic moment is one sentence.

## 4. What the weak video does differently (W vs the strong ones)
1. **Padding instead of events**: one real turn every ~80 s; the rest is mood lines ("the earth still remembers", "the very
   stars trembled") repeated with small changes. Strong videos turn every 13-28 s.
2. **No person to follow**: nobody wants anything on screen for the first minutes; Rhea's grief, Gaia's anger and Kronos's fear
   (the things Hesiod gives) are absent. No character speaks.
3. **Invented spectacle over source detail**: Kronos fighting with the sickle, the bolt "piercing Typhon's heart", Atlas as a
   named shield of the Titans. Hesiod's own vivid details (the anvil falling nine days, the 300 rocks, the stone at Delphi) unused.
4. **Three false endings** and a spoken "do you believe...? like, comment, share" at the end.
5. Same topic, same length range as our Part 1: the topic is not the problem. Life Guide covers the same events in 4 minutes with
   26M views; Frames Of Myth's narrated version (x2, 36K) has a cold open, a plant ("remember his face") and dialogue, and still
   sits low: at the 13-minute scale a clear thread and real events matter more than spectacle.

## 5. Principles (inference from the table)
- **A part this long needs more events than the reference gives it.** The Life Guide spends 4:20 on Chaos to the division of
  the world. A 15-18 min Part 1 at a turn every 15-25 s needs ~45-60 turns: they must come from Hesiod's own detail (Styx's
  oath, the stone at Delphi, the Hundred-Handers' speech, the anvil, Atlas, the lots), not from padding (§4.1) or invention (§4.3).
- **One engine across the part.** The pattern viewers notice and quote (R 5.9K, A 672, Kino's whole saga): every king of the
  cosmos turns on his children (Ouranos buries them out of hatred, Kronos swallows them because of a prophecy) and is
  brought down by a son. Hesiod builds his poem on it. Three generations = three acts. (Corrected 26 Nov, owner: no source
  says Ouranos feared a child; he hated them, Th. 155.)
- **Order is the product.** Every strong video tells it in time order; the R comments thank it for exactly that.
- **Characters with a want beat narrated lists.** TED's and OSP's most-liked comments are about a character (Prometheus, Hades);
  W has none and gets none.
- **Viewers check the lore** (B, C). Where poets disagree, saying so once, plainly, is a strength, not a weakness (A builds a
  whole persona on it).
- **Humour is optional at the top**: R and B have none, A is all jokes, C has a little. What every strong one has is irony.

## 6. Excluded: why Frames Of Myth's 746K video is not a model
No narration at all (an AI-generated fight film with dialogue), 746K views but only 3K likes (0.4%) and 95 mostly generic
comments ("Amazing work", "great job!!!"), several naming it an AI movie. Its own narrated video (x2) got 36K. Views of this kind
don't tell us anything about script, and the look is the kind of AI film YouTube's inauthentic-content rule targets.

## 7. The recommended mix (what comes from where)
| Element | Taken from | Why | Our own twist |
|---|---|---|---|
| Chronicle in order, from "before anyone", chapter cards ~2 min, each closing on a foreshadow/irony/"but" | **Kino** (K) | proven on the same owner's channel and the same gods-before-Kratos material | chapter numbering continues across parts (Kino) |
| The engine: kings who turn on their children (Ouranos buries them out of hatred, Kronos swallows them out of fear of the prophecy; later in the saga Zeus swallows Metis) — corrected 26 Nov, owner | **Hesiod's Theogony** itself; proven by R and A comments | it is the source's own spine, so the story stays accurate and has one thread | the ending pays it off: the swallowed children win, and the new king hears the same warning (one forward line) |
| Turn every 15-25 s, ~158 wpm, ≤3 new names a chapter | **Kino + TED-Ed** | R's 13 s is a recap pace; W's 80 s is padding | 16 min ≈ 2,500 words |
| Short character lines at the turns (~0.3-0.5 a minute), paraphrased from the speeches Hesiod gives (Gaia's question to her sons, Kronos's answer, Ouranos naming the Titans, Zeus and Cottus before the last battle) | **Kino** (lines at the turns) + **Hesiod** | strong videos give peaks to the characters; Hesiod supplies real speeches, so nothing is invented | speech bubbles, owner OKs each wording (Kratos rule) |
| One dry aside every ~2 min, about the gods' pettiness or an irony, never near violence or grief | **Extra Mythology** (level) + **OSP** (subject: the irony) | proven at both ends; R's audience dislikes "self-inserted jokes", so keep it rare | no "I", no sarcasm at the viewer, no modern references (OSP's persona stays theirs) |
| "Hesiod says... other poets say..." once or twice where it matters (where Zeus was hidden; how Kronos was made to vomit) | **OSP / TED-Ed comments** | viewers check lore; naming the source answers them in advance | spoken plainly in one clause, with the source on a stone tag on screen |
| One "still here today" line per chapter at most (the stone at Delphi, Atlas, Etna, the oath by the Styx) | **The Life Guide** (2.2K-like comment theme) | viewers love the link to their world | only where a primary source gives it (Pausanias saw the stone) |
| Ending: payoff of the opening + one forward line to Part 2 (Prometheus and humans) | **Kino + Extra Mythology** | strong parts end on a thesis or payoff, never a CTA | no spoken CTA (all strong videos keep it in the pinned comment) |
| Opening: a time marker, a father afraid of his children, one irony in the first ~40 s | **Kino** | proven; R's six-question cascade is its fingerprint, so we don't use it | one question at most |

**Why it won't read as a template of any one channel:** no single channel gives us more than two of the nine elements; the engine
and the speeches come from Hesiod, not from a channel. It differs from Kino in subject and in using the source's own speeches and
versions; from The Life Guide in pace (turns every 15-25 s, not 13), in having characters speak, in the narrator (no "would"
habit, no question cascade) and in length (a 16-min part, not a 3.5-hour run); from OSP in having no "I", no sarcasm and no pop
culture; from TED-Ed and Extra Mythology in being a long chaptered part. Picture style is a separate check (`REFERENCE.md` style).

## 8. Owner's decisions (26 Nov 2026)
- **Channel:** a new, general story-and-lore channel "like KinoMakesSense" (not Greek-only, not the Kratos channel). Working
  folder `2D/Lore/`; the public name and the look are chosen at channel setup (stage 0).
- **Narrator:** an unseen storyteller, third person, past tense, never says "I", never talks to the viewer. Characters speak
  short lines at the big turns.
- **Length:** 15-18 min (~2,400-2,800 words at ~158 wpm), 8 chapters of ~2 min.
- **Saga and where Part 1 ends:** "Part 1 of an animated Greek myth saga, told like the God of War videos: Chaos, Gaia and
  Ouranos, Kronos swallowing his children, Zeus's escape and the ten-year war against the Titans. Later parts: Prometheus, the
  heroes, Troy." So Part 1 ends when the Titans are locked below the earth; Typhon and Metis are not in it.

- **Script stage (26 Nov, owner's picks on the structure check):** dry asides about 8, one per chapter, about the gods'
  pettiness, never near violence or grief; other poets named aloud for 2-3 well-known versions only (Part 1: Aphrodite's
  mother in Homer, Zeus's cave in Apollodorus, the lots in Homer), other non-Hesiod details cut; the engine is "kings who
  turn on their children" (no "fear" for Ouranos).

## 9. Shape of Part 1 (Hesiod's order; to be written at the script stage)
| Ch | Working title | Covers | Source |
|---|---|---|---|
| 1 | Before Everything | Chaos; Gaia, Tartarus, Eros; Erebus and Night; Gaia makes the Sky, the Mountains, the Sea | Th. 116-132 |
| 2 | The Buried Children | twelve Titans, three Cyclopes, three Hundred-Handers; Ouranos hides each one inside Gaia | Th. 133-160 |
| 3 | The Sickle | Gaia's adamant sickle and her question; the brothers' silence; Kronos answers; the ambush at night; Furies, Giants, Aphrodite; Ouranos names them Titans and warns of vengeance | Th. 161-210 |
| 4 | The Swallowed | Kronos and Rhea; the prophecy; five children swallowed one by one. Irony: men later called his reign the golden age | Th. 453-467; WD 109-120 |
| 5 | The Stone | Rhea's grief; Crete; the stone in swaddling clothes; Zeus grows; Kronos tricked into vomiting them, the stone first; the stone set at Delphi | Th. 468-500 (versions: Apollod. 1.1.6-1.2.1) |
| 6 | Ten Years | Zeus frees Ouranos's other sons, the Cyclopes give thunder; Styx and her children join first; Othrys against Olympus; ten years, no winner | Th. 383-403, 501-506, 617-638 |
| 7 | The Hundred Hands | Gaia's advice; Zeus frees the Hundred-Handers; his speech and Cottus's reply; Zeus's full might; 300 rocks; the Titans fall | Th. 617-721 |
| 8 | Below the Earth | the anvil's nine days; Tartarus, bronze gates, the Hundred-Handers on guard; Atlas holds up the sky; the three brothers draw lots. Forward line only: the new king will hear the old prophecy too | Th. 517-520, 722-735; Il. 15.187-193; (foreshadow: Th. 886-900) |

The engine across the part (owner 26 Nov): every king of the cosmos turns on his children and is brought down by a son;
Ouranos out of hatred, Kronos out of fear of the prophecy. Opening (Kino): a world before anything, and a father turning on
what he made, an irony seeded in the first ~40 s. Ending (Kino + Extra Mythology): the son who escaped being swallowed
is now the king, and the payoff line points at Part 2.
