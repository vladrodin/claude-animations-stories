# Loomis Fargo script: 24 Nov 2026 pass (rulebook + reviewers)

## What changed
**Banter rule (owner, 24 Nov).** The 4 flagged lines are gone:
- van_found: COP "Wait — is that three million dollars just sitting in the back?" → EVERYMAN "Wait. Robbers left millions behind?" (the hook question); the narration now says "a wall of cash" and the narrator answers "Three point three, actually."
- fbi_watches_tape: COP "Well. That saves us six months of detective work." → EVERYMAN "So the one tape he missed is the one starring him?"
- the_question: TELLER "Ten thousand dollars, ma'am." → cut; the narrator answers the everyman: "She did. Out loud, at the counter."
- nc_raids: COP "Careful with the evidence boxes — watch the sprinklers." → cut; the sprinkler gag stays as picture only.
- Silent bubbles that put words on the same real people are gone too: teller "Ten thousand, ma'am." and "Filed. She will never know.", agent "Mystery solved.", officer "Watch the sprinklers." (replaced by wordless "?" / "!" pops). COP has no lines left and left the voice cast.

**Pace.** 72 new `@cut`s (256 → 328) on spoken words (several are new places: a suburban branch, a highway, a shop till, a street ATM, a film-set street, a front porch, a beach promenade, a hill road, a country road, a plane cabin, the night listening room). Every angle now changes within 4.5 s except black cards; a span of 4.0–4.5 s is left where one more cut would fall under the 1.85 s minimum.

**Pauses (Finn).** Pauses between shots trimmed (0.15 s + the voice's own trim), 0.5 s at chapter breaks, a 0.3 s lead-in. The film went from 18:15 to 17:30.

**Accuracy (lore checker).** Fixed every claim the sources don't support:
- "nearly a thousand years" → "more than a thousand years" ($17.3M ÷ $8.15/h ≈ 1,020 years)
- everyman "twenty million" → "all those millions"
- "maps the camera layout, holds the quiet Saturday window" → "sets the vault timer every shift, and on a Saturday he runs the depot alone" (he *missed* a camera)
- "Heavier than a compact car" → "About as heavy as a small car"; the gram-scale picture no longer shows the cash outweighing a sedan
- "stacking millions straight to the roof" → "loading stack after stack of cash"
- Campbell is not sourced at the parking-lot handoff: "Chambers and a few helpers wait by their cars"; "a local printing plant" dropped
- "trading a trailer for a gated mansion overnight" (the move took months) → no time word; the everyman's "It lasted forty-eight hours" → "It died at the bank counter."
- Seizure and auctions: sources name the house and the cars only → Rolex, pool table, watch and jewellery removed from seizure, auction and recovery lines
- "Once he learns about the murder plot, loyalty evaporates" (cause unsourced) → "The man his partners tried to have killed now has every reason to talk."

**Read-aloud fixes taken** (line editor): "clears out … in paper bills", "Keep her face handy", "holds the keys", "federal tripwire", "beat the federal system", "slipping just beneath it … a federal crime", "two blanks remain", "how loudly does a mansion scream", "drive a truck the wrong way", "stands David Ghantt", "On an adding machine".

## Checks
- `check_script.py` 135/135 · `check_thread.py` 23/23 · `check_voice.py` 7/7
- `check_repeats.py`: 3 left on purpose: the narrator flatly repeating "Nobody brought a tape measure." (the gag is the echo, so 'nobody'/'brought' count 3), and "act normal" (the episode's motif, R10).
- Whisper diff: every line heard in full; the 37 lines under 0.97 match differ only in spelling (Ghantt → "Gant", Suttle → "subtle", "twentys", "3 .3" tokens). `voice/whisper_diff.txt`.

## Reviewer notes NOT acted on yet (your call)
Thread reader (could retell the story; 4 major gaps):
1. 2:39 Why Kelly Campbell brings Ghantt to Chambers is vague ("knows someone chasing a much bigger payday").
2. 12:07 "The core circle swells to eight plotters" — the eight were never counted or named before.
3. 14:05 McKinney arrives as the hitman with no setup of who he is to Chambers.
4. The thread of "the crew" is now "Chambers and a few helpers"; still never counted.
These need facts from the sources to fix properly; I didn't invent links.

Story listener: wants shorter spoken lines in the number-heavy stretches (4:29–5:46 weight/house/pay maths, 15:07–16:50 aftermath) and fewer stock announcer phrases ("Look closer, and the mystery gets stranger", "In heist math"). Its rewrites are larger restructures; not applied.

Line editor: ~45 further small wording fixes (e.g. "spare bill", "squats lower", "claw back", "vanished into thin air", "docket"); the ones listed above are applied, the rest are not.
