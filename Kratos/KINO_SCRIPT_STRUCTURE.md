# KinoMakesSense: script structure (channel launcher, Stage 1 step 5 + Stage 2 items 4-5)

Date: 24 Nov 2026. Purpose: extract repeatable script principles for the Kratos channel. No Kino script is copied; only a few fragments under 12 words are quoted to show a pattern.

## Sources and tools
- Transcripts (auto-captions, no timestamps): Algrow `fetch_transcript` (free) for all four videos; 100% of each transcript read or machine-measured, video 1 and 3 read in full, videos 2 and 4 read at opening, ending, all transition sentences and a 9-minute middle sample (video 4).
- Comments + metadata: Algrow `get_youtube_video_data` with comments (free), videos 1 and 3 (100 top comments each).
- Measurements: Python word/sentence counts on the transcripts. NexLev was not used (not available).
- Chapters: video 1 from its description (given in the brief); video 3 from a viewer's timestamp comment (Ch 10-17); videos 2 and 4 had no chapter data, so their "sections" are found from transition sentences.
- Timings inside video 1 are ESTIMATES: word position scaled to the known chapter marks (07:17 and 10:00), accurate to about +/-5 s.

| # | Video | Views | Length | Role |
|---|---|---|---|---|
| 1 | God of War Part 1 (7faIg38uyCQ) | 1.62M | 17:23 | strong |
| 2 | Resident Evil Part 1 (026yc7uFYsU) | 620K | 38:27 | strong |
| 3 | God of War Part 2 (KgUVDob61Tk) | 532K | 22:11 | strong |
| 4 | Resident Evil Part 3, RE4 to RE5 (3qgP3tHQ9UY) | 86K | 34:40 | weak |

## 1. Measured facts (observed)

| Metric | V1 GoW1 | V2 RE1 | V3 GoW2 | V4 RE3 (weak) |
|---|---|---|---|---|
| Words | 2,773 | 6,337 | 3,440 | 5,807 |
| Words per minute | 160 | 165 | 155 | 168 |
| Avg sentence length (words) | 9.7 | 10.9 | 8.9 | 11.9 |
| Sentences of 5 words or fewer | 21% | 18% | 31% | 13% |
| Game-dialogue drops (counted by hand) | ~8 (0.45/min) | ~3 (0.08/min) | ~18 (0.8/min) | ~6 clusters (0.17/min) |
| Narrator rhetorical questions | 0 | 4 | 0 | 0 |
| Narrator speaks to viewer ("you/we") | 0 | 2 | 0 | 1 + spoken outro |
| Narrator jokes / wry asides | 1 dry aside | ~5 (one crude aside in first minute, "imagine...", 2x "ironically") | 0 (humour comes from game lines) | 0 |
| Distinct proper names | 70 (4.0/min) | 138 (3.6/min) | 111 (5.0/min) | 152 (4.4/min) |
| Name mentions per minute | 13.7 | 14.7 | 14.3 | 19.2 |
| Spoken CTA | none | none | none | member shout-out + sign-off |

Chapter lengths, V1: 66, 87, 109, 62, 113, 163, 131, 159, 153 s (mean ~116 s, range 1-2.7 min). V3: 186, 151, 206, 72, 47, 128, 82 s (mean ~125 s). Chapter numbers continue across parts (Part 2 starts at Chapter 10).

Voice (observed): plain past tense, third person, no "you" mode, no narrator persona or catchphrase except the outro sign-off in V4. Sentences are mostly subject-verb-object, often fragments for rhythm ("Disciplined, fearless, relentless." style triplets).

## 2. Openings: the first 30-60 s (observed)
- V1: no cold open, no flash-forward, no title talk. Starts "before the hero" with a time/world marker (the Titans), tells the Cronus prophecy in about 40 s, and ends the first block on an irony: the prophecy he fought came true. That prophecy is the series' engine; it is paid off at the end of Part 2 (Zeus repeats his father's mistake).
- V2: a game-logo sting, then a year marker, then a grieving ordinary person (a mother who lost her child) touching the thing that will start the whole franchise. Human loss in sentence 3, a crude joke in sentence 6, the villain-company named at ~2:30.
- V3: opens on a consequence of Part 1 in one short sentence (godhood did not fix him), lists what he has, names what is still missing, and moves him to act within 20 s. Recap is done by stating the wound, not by summarising.
- V4 (weak): opens on a 2.5-minute corporate family history (a trading company, a 19th-century explorer, a conglomerate) with no series hero, no danger and no question. First known hero appears after ~2:30, first action after ~3:00.

## 3. Endings: the last 60 s (observed)
- V1: the title payoff. The man becomes the god; final line restates the title idea; one game line; no CTA.
- V2: victory montage, then a one-line moral (knowledge does not die), then a flash-forward teaser of the next game in present tense ("A remote village..."), then the closing phrase that names the next era. No CTA.
- V3: the saga's moral resolution (he gives the gift away instead of serving another god), quiet aftermath, then one forward line hinting at the next saga. No CTA.
- V4: a split ending (two friends disagree), a handoff to the next part's target, then a spoken membership thank-you and "see you next time".
- All CTAs in the strong videos live in the pinned comment, not the narration (membership with bonus side-story lore; "10k likes for Part 3"; sources listed in chapters).

## 4. Chapter open and close patterns, video 1 (observed)

| Chapter (start) | Opens with | Closes with |
|---|---|---|
| Before Kratos 00:00 | time/world marker | irony: the feared prophecy came true |
| The Great War 01:06 | plain event | foreshadow: new prophecy, the "marked warrior" |
| Sons of Sparta 02:33 | time jump + birth + dramatic-irony reveal (his father) | theme line about duty + "their time together was about to end" |
| The Wrong Brother 04:22 | arrival of gods | dramatic irony reveal (the mark was his, not his brother's) |
| A Spartan Family 05:24 | career consequence | foreshadow: enemy will return and "change the world" |
| The Glory of Sparta 07:17 | 3-word title montage | consequence: family dead, mentor gloats (game line) |
| Breaking The Oath 10:00 | new name/curse | "escaped him, not himself" + turn to the next master |
| Ten Years of Service 12:11 | task montage | time-skip summary line |
| The God of War 14:50 | game line (demand) | title payoff |

Pattern: every chapter ends on a forward hook (foreshadow, dramatic irony or a "but" turn); about half open with a time or status marker, the rest with an arrival or a new name.

## 5. Video 1 beat order (observed)
Cosmic prehistory (prophecy 1) -> Great War, Blade, Pandora's Box + hope planted -> prophecy 2 (marked warrior) -> birth (secret father) -> childhood brother bond + training -> side episode that teaches the theme (lost cadet) -> brother taken, scar, vow, tattoo -> irony reveal -> soldier, marriage, daughter -> daughter ill, quest, gods' wager (rival planted) -> rival returns -> rise, ambition, battle lost, oath, blades -> servant years, failed earlier "son" planted -> family killed -> curse, new name -> oath broken, helper sacrificed -> nightmares, service to new masters -> ten years of tasks incl. the daughter choice -> final task, death and return -> kills old master -> becomes the god (title).
Density: about one plot turn every 15-25 s; every planted thing (box, hope, blade, rival, prophecy, gravedigger) returns later, most of them in Part 2.

## 6. Second-by-second beat map, 07:17-10:34 (V1, estimated times, own words)
- 07:02-07:16 (end of previous chapter): the resurrected rival returns home to find his father dead; narrator promises their next meeting will change the world.
- 07:17 Chapter card. Three rising rank words, one per beat, then: victory follows him, and so does ambition.
- 07:21 The wife notices the change. He says it is for Sparta; she knows he wants to be a legend. ~12 s, narration only, no dialogue. This is the only "how much is enough" material: it sits BEFORE the battle, as one compressed narrated beat, not a scene.
- 07:33 Time skip: they meet the barbarian army; its leader is the rival from the earlier chapter, now a king (payoff of the plant).
- 07:44 The battle collapses: soldiers fall around him, the king stands over him.
- 07:53 One line of stakes: for the first time in years he is powerless.
- 07:57 He looks to the sky and offers his life to the one god who could save him (narration rises into the game line).
- 08:05 The famous game line is dropped in at full volume (the oath), with a scream; ~5 s.
- 08:10 The god kills the enemies and gives him the blades, chained to his arms.
- 08:19 Reframe: they are not a gift but a mark of ownership; the blood oath is explained in one plain sentence.
- 08:29 He kills the barbarian king in one short sentence (no fight blow-by-blow).
- 08:35 Montage beat: village after village; the more he obeys, the less human he is.
- 08:44 The god's motive revealed: he wants a weapon to take Olympus.
- 08:49 Mini-flashback: the god's earlier failed "perfect warrior" son (planted for the next chapter).
- 09:05 He found a better tool; only one thing still ties him to his humanity.
- 09:17 The trap: family secretly placed in a temple on his raid path.
- 09:28 He enters, fights, and only after the battle realises who he killed (told in two sentences, no gore).
- 09:41 Game dialogue pair: his horrified line, then the god's gloating speech (~15 s, the chapter's emotional peak is given to the original actors).
- 10:00 Chapter card "Breaking The Oath": an oracle curses him; the ashes stick to his skin.
- 10:08 New name, the Ghost of Sparta; first act is to renounce the god.
- 10:17 Breaking an oath brings older enforcers (three named), who exist to punish betrayal.
- 10:34 They capture him and attack his mind with illusions of his family.

Hook / flash-forward: none. V1 never opens on this battle or the oath, never teases it. The oath line arrives at ~08:05, 47% into the video, unannounced. V3 also has no flash-forward; V2 uses a flash-forward only as its END teaser.

## 7. What viewers say about the script (comments, observed)
Praise (most-liked themes): clarity and order ("finally understood the story", "clearest explanation", "chronology bridged", "easy for kids/family"); the game's own voice lines and sound effects (top comments quote the oath line, Hermes insult, Zeus laughing "Empty"); emotional peaks timed to game moments (many timestamps at the daughter scene 14:03-14:21); the self-fulfilling prophecy theme noticed by viewers. "Felt short" (V3) as a compliment.
Complaints/requests: skipped side events (Aphrodite scene, a comic, the Ares fight detail, "Atreus of Sparta", how Hermes really died, the method of a kill "downplayed"); mic quality (one); requests for the next part dominate (Part 3 Norse, RE continuation).
Inference: viewers forgive compression if order is clear, but notice when an iconic moment is reduced to one sentence.

## 8. What the weak video does differently (V4 vs V1-V3)
Observed:
1. Opening has no hero, no loss, no question: 2.5 min of corporate genealogy before anyone the audience knows appears.
2. Highest name load: 19.2 name mentions/min (strong: 13.7-14.7); 152 distinct names, many new side characters (agents, directors, cadets, sister ships) introduced at once.
3. Longest sentences (11.9 words) and fewest short punch sentences (13% vs 18-31%): less rhythm, fewer "landing" lines.
4. Logistics-heavy beats: coordinates, which ship, which team flies where, sabotaged controls, satellites redirected. Strong videos skip travel and mechanics in one clause.
5. Parallel threads with "Meanwhile" and a backward jump ("we need to go back to 2000"), so the line is not one chronological thread.
6. Covers several side works (spin-off game, CG films) rather than one hero's arc; the core heroes are passengers.
7. Fewer and weaker game-line drops (short shouts like a name called out, not iconic lines).
8. Ends with a disagreement + spoken membership thank-you instead of a payoff or a teaser.
Inference: the topic itself (between-games spin-off material) also lowers demand; script choices made it harder, not the sole cause.

## 9. Reusable STRUCTURE TEMPLATE (inference from the above)

Hook formula (first 30-60 s)
- Start before the hero or right after the last wound. No channel intro, no "in this video".
- Sentence 1: a time/world marker. By sentence 3-5: a person losing something or a prophecy/rule that will be broken.
- End the first block (~40-60 s) on an irony or a "but" that the whole video will pay off.
- Name the hero inside the first ~2.5 min at the latest (V1 does it at ~2:30, after the stakes are set).

Chapter module (60-200 s, target ~2 min)
- Open: time marker, status change, arrival, or new name. One sentence.
- Beats: 1 plot turn per 15-25 s; travel and mechanics in one clause; a fight resolved in one sentence unless it is the emotional peak.
- One "reframe" sentence per chapter that tells you what an event MEANS (a gift that is really ownership).
- Close: foreshadow, dramatic-irony reveal, or a "but" turn. Never a plain stop.

Resets between chapters
- Chapter cards with short titles; continuous chapter numbering across parts.
- Time-skip montages: 2-4 nouns or ranks, then the cost ("but so did ambition").
- Renaming moments (new title or nickname) as chapter starts.

Payoff and foreshadow pattern
- Plant every object, rival and rule early in one sentence; return it later with "the same ... that" phrasing.
- One theme engine carried across parts (sons overthrowing fathers; hope in the box), paid off at the saga end.
- Dramatic irony: the narrator tells the viewer what the hero does not know, then reveals it to the hero later.

Game dialogue (original voice lines)
- 0.5-0.8 drops/min in the strongest videos; each 3-15 s.
- Use them for: the oath/vow, the villain's gloat after a tragedy, the most quotable insult/humour, and the saga's thesis line (can repeat once as a callback).
- Narration hands off INTO the line ("he looked to the sky and offered...") and resumes with the consequence.
- For the Kratos channel this means OUR OWN performed lines, not ripped game audio (our rule set; decide with the owner).

Tone rules
- Grave, plain and clear; very few narrator jokes in God of War (humour is left to characters). RE used a few wry asides; they were not the reason it worked.
- No rhetorical questions in GoW; in RE a few framing mysteries (who made the virus?) worked.
- Third person, past tense, no viewer address.

Ending + CTA
- End on the title idea or the saga's moral, then one forward line or present-tense teaser of the next part.
- No spoken CTA; put membership/likes/next-part goal in the pinned comment.

Pacing numbers
- 155-165 wpm; average sentence 9-11 words; at least 20% of sentences 5 words or fewer.
- Name mentions <= ~15/min; introduce at most 2-3 new names per chapter.
- Strongest video (V1) ran 17 min; RE Part 1 shows long runs also work when the thread stays single.

## 10. How to apply this to a 3-minute single-chapter clip
Keep: the chapter module exactly (time/status opener, one beat per 15-25 s, one reframe line, a forward-hook close); one plant + its payoff inside the 3 min; one dramatic-irony moment; 1-3 performed character lines placed at the vow/peak and at the villain's response; 155-165 wpm (about 470-500 words); short punch sentences at the turns.
Scale down: the hook to 15-20 s (one world sentence, one loss/rule, one "but"); no montage longer than 2 nouns plus the cost; at most 5-6 named characters in total; no side episodes or "meanwhile" threads; resolve fights in one line except the single peak.
Replace: the saga-level ending with a chapter close (consequence + foreshadow of the next clip); the CTA stays out of the narration.
Example shape for the 07:17-10:30 material as a 3-min clip: rank montage + ambition (15 s) -> wife's worry, narrated (12 s) -> rival returns as king, battle lost (25 s) -> plea + vow line (15 s) -> blades = ownership reframe (15 s) -> king dies in one line, servant montage (20 s) -> god's motive + trap planted (25 s) -> temple, realisation, his line + god's gloat (35 s) -> curse and new name as the hook-out (15 s).
