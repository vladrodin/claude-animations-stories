# Hand-off: Hard Things (Psychology)

A new chat starts here: read this file and only the files it names (CLAUDE.md: one stage per chat, keep this under ~150 lines,
replace finished items with one line each).

Title: "Psychology of Hard Things: Why Your Brain Fights Effort (And How to Make It Crave It)". The channel's first own video.

## Where things stand
- Written at: stories `c27df7c` (7 Dec 2026). Committed 7 Dec on the owner's yes (commit "Psychology vid1 \"Hard Things\": research, approved outline, script v1.1"). The next chat runs `git -C 2D diff --stat c27df7c -- "Psychology/vid1 (Hard Things)"`.
- Stage: 2 (script v1.1 written: cold open revised on the owner's note). `STATUS.md` has the rows.
- Channel: `2D/Psychology/CHANNEL.md`, look: `2D/Psychology/STYLE.md` (Chalk Noir). Pipeline: `_shared/story-kit/PIPELINE.md`.

## Files
- `RESEARCH.md`: every claim with its source, how it was checked, a confidence label, and the replication problems (ego depletion, glucose, dopamine detox, "dopamine = pleasure") with what we do about each.
- `SOURCES.md`: one row per source (keys). `facts.json`: the script's 21 claims (F01-F21) in script order, each with its keys.
- `OUTLINE.md`: sections, modes (Story / Mechanism / result scene), rough lengths, the visual idea per beat. **Approved by the owner, 7 Dec.**
- `script.txt`: plain spoken narration only (the owner's brief), 2,200 words, ~14:40 at 150 wpm (v1.1: cold open rewritten on the owner's note, 7 Dec). The template's tagged skeleton was replaced.

## Decisions agreed in chat (7 Dec 2026)
- Owner's brief: research + outline + script only; no voice, no visuals yet. Length ≤ 15 min, ~150 words a minute.
- Owner picks on the outline: **all five habits (~14 min)**: H1 reward the effort itself, H2 temptation bundling, H3 if-then plans, H4 make progress visible / small wins, H5 let the work pile up + purpose. **Keep the ~20 s ego-depletion debunk** in the control room.
- Cold open starts on the hook, no greeting (memory: no "Hey guys"). Owner, 7 Dec: "What is the hard thing? Why did I do the kitchen? The viewer needs to relate." So v1.1 names the hard thing (the report due Friday), shows the slide into the dishes, lists other hard things (gym bag, exam, dreaded email), and says why the kitchen won: its payoff is instant. The close calls back to the same Sunday night. **Owner on v1.1's open, 7 Dec: "Yes, it works."**
- The control room is our own design: an empty graphite room, one lamp, a chalk balance of COST (red ✗) vs REWARD (green ✓), a window showing the alternatives (opportunity cost), the far-off reward on a long string, dopamine as the counterweight on the beam, and an empty struck-through fuel gauge (no willpower tank). No characters, no console, nothing like Inside Out.
- Honest framing kept in the narration: temptation bundling is smaller at scale (~10%) but lasts; Amabile is diary data (a pattern, not a cause); the "reward the effort" habit is our translation of lab studies; the effort paradox is an open question.
- On screen, numbers only from RESEARCH.md §5. IKEA = "about 60% more" (dollar bids not verified). Name the IKEA effect, not its author.

## Open problems
- `script.txt` has no shot plan yet: the story kit's `@angle` / `@cut` / `{fact: Fnn}` tags and `# CHAPTER:` lines come at the next step, without changing a spoken word (the narration leads; the voice is never re-paced).
- The control-room section runs ~380 words (outline said ~300); the total still fits (~14 min). Owner may want it trimmed.
- Two sources were checked only through abstracts or summaries (see RESEARCH.md "Checked" lines); KB14 and Hull's own text were not re-opened. None carries an on-screen number.
- Stage 3 checks (`check_script.py` etc.) and the blind reviewers have not been run (outside this brief).

## Next step
- Owner reads `script.txt` (script gate). Then: stage 3 checks + blind reviewers, then the shot plan tags, then voices (stage 5).

## Owner rules (must keep)
- Free only unless the owner OKs an exact cost (paid images, paid voice, generated sounds). Never run `afplay`.
- Review notes in plain words: quote the line, no shot codes or jargon.
- Commit only at an owner gate, only this video's paths listed by name (never `git add -A`); media stays out of git.
- No shortcuts: a test is smaller in scope, never lower in craft; verify every item and watch the whole film before showing it.
