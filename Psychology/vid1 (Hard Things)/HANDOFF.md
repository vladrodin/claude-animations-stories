# Hand-off: Hard Things (Psychology)

A new chat starts here: read this file and only the files it names (CLAUDE.md: one stage per chat, keep this under ~150 lines,
replace finished items with one line each).

Title: "Psychology of Hard Things: Why Your Brain Fights Effort (And How to Make It Crave It)". The channel's first own video.

## Where things stand
- Written at: the stories commit "Psychology vid1 \"Hard Things\": script v2.1 approved" (7 Dec 2026; find it with `git -C ../.. log --oneline -1 -- .` from this folder). Script, facts, research, status, this file and `Psychology/CHANNEL.md` are committed there; `build/` is git-ignored (local only). The next chat diffs from that commit.
- Stage: **script gate passed: owner approved v2.1 on 7 Dec** (`script.txt`, hash `0bd10f62`; the spoken words are now locked). v2 is kept at `build/script_v2.txt`.
- Channel: `2D/Psychology/CHANNEL.md`, look: `2D/Psychology/STYLE.md` (Chalk Noir). Pipeline: `_shared/story-kit/PIPELINE.md`.

## Files
- `RESEARCH.md`: every claim with source, how checked, confidence label, replication problems (ego depletion, glucose, dopamine detox, "dopamine = pleasure"). Numbers live here (and may go in the video description), not in the voice.
- `SOURCES.md`: 24 source keys. `facts.json` v2: 21 claims F01-F21, worded without numbers, in script order.
- `OUTLINE.md`: approved by the owner, 7 Dec.
- `script.txt` v2: plain spoken narration only, 1,760 words, 47 paragraphs (~11:45 at 150 wpm), no digits, no jokes.
- `build/make_check_script.py` → `build/script_check.txt`: the tagged check copy. Its `FACT` / `PAST` / `EXTRA` maps are keyed by paragraph number, so **re-key them if paragraphs are added or removed**. Rerun after every script edit: `python3 -I build/make_check_script.py` (here), then from `Animation/`: `.venv/bin/python _shared/toolkit/<check>.py "2D/Psychology/vid1 (Hard Things)" --script build/script_check.txt` for check_script, check_voice, check_repeats, check_thread.
- `build/review/v2_*.json`: the four v2 blind reviews (line_editor, meaning_reader, thread_reader, lore_checker). Older v1 reviews sit beside them.

## Decisions agreed in chat (7 Dec 2026)
- Brief: research + outline + script only; no voice, no visuals yet. ≤ 15 min at ~150 wpm.
- Owner picks: all five habits: H1 reward the effort, H2 temptation bundling, H3 if-then plans, H4 make progress visible, H5 let the work pile up + purpose. Keep the short ego-depletion debunk.
- Cold open: no greeting; the concrete hard thing (the report due Friday) and the slide into cleaning the kitchen, then why the kitchen won (instant payoff). Owner on it: "Yes, it works." The close calls back to the same Sunday night.
- **Owner, 7 Dec (made v2): "Try to avoid as many stats as possible. Only explain how things work and why. Also add less humour since the vibe is dark and monotone."** Lead with the mechanism and the why; evidence in one plain clause; no years, sample sizes, percentages or researcher names in the voice; calm, dark, deadpan, no gags. Saved in `CHANNEL.md` and memory. So the joke-pace check (S5) does not apply to this channel.
- Control room is our own design: an empty graphite room, one lamp, a chalk scale of COST (red) vs REWARD (green), a window showing the alternatives, the far-off reward on a long string, no characters, nothing like Inside Out.
- Honest framing stays: "reward the effort" is adapted from lab studies, not a tested recipe; bundling is a nudge (smaller at scale, lasting); the diaries are a pattern, not a cause.

## Done in the v2.1 pass (7 Dec)
- All four v2 reviews applied in one edit of `script.txt` (same 47 paragraphs, so the generator maps still fit): attention → "control systems … a few demanding things", price tag = "the best thing it could be doing instead"; dopamine = one study, payoff weighed more, "won't work as hard"; Clay: others "got money too, but at random", "learned to value the effort itself"; model lines framed as "one explanation" / "in this view" / "researchers think"; money set up in the study paragraph; the lever replaced by "that's where you can change the math"; dopamine closed with "your side is what goes on the scale"; eight o'clock + "dinner is over" in both H3 and the close; line editor wording.
- `facts.json` v2.1 (F05, F07, F09, F11-F20 reworded; F13 no longer "unrewarded"); RESEARCH.md dopamine "Use" line and C22 controls corrected. Generator tag now `NARRATOR (calm)`.
- Fresh Sonnet fact check of the 31 changed paragraphs: `build/review/v2_1_fact_check.json` (changed lines packet `v2_1_changed.md`). One overstatement (the close: strain "may stop" meaning only cost) + six notes, all applied.
- Checks: voice / repeats / thread 0 failed. Story check 5 failed, none about wording: S5 x2 (no jokes, owner's rule), S6 (p15 is 27 s on one angle: needs an `@cut`), S10, S11: all shot-plan rows.

## Next step
Shot plan tags (`@angle` / `@cut` / `# CHAPTER:`) on the approved v2.1 without changing a spoken word; p15 needs an `@cut` (27 s > 25 s), then S10/S11 to 0 failed. Then voices (stage 5, cost shown first). Commit of v2.1 waits for the owner's yes.

## Open with the owner
- The timeline check: no `timeline.json` (an explainer has no story events). The owner must accept it by name.
- Commit nothing without the owner's yes (`_shared/GIT.md`: list this video's paths + `Psychology/CHANNEL.md` by name; media stays out).
- The v2 fact checker downloaded the public Duke "Legos.pdf" (~540 KB) into its scratchpad without asking first; reported to the owner.
- Not checked first-hand: Hull's book (H43), KB14, the IKEA paper's full text (N12, abstract only), the 76% diary figure (A11, secondary). None is spoken as a number.

## After the script gate
Shot plan tags (`@angle` / `@cut` / `# CHAPTER:`) without changing a spoken word (the narration leads; the voice is never re-paced), then voices (stage 5).

## Owner rules (must keep)
- Free only unless the owner OKs an exact cost. Never run `afplay`.
- Review notes in plain words: quote the line, no shot codes or jargon.
- No shortcuts: a test is smaller in scope, never lower in craft; verify every item before showing it.
