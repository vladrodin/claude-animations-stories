# Hand-off: 2D company setup (9 Dec 2026, owner: "Yes, go ahead")

Written at: stories `d4c8422` (baseline commit of all current 2D work, owner OK).

## Agreed with the owner (9 Dec)
- Apply the rules + set up the production company (as Pixelcore StarCraft, `briefs_part4/COMMON.md` "The production company") for 2D STORY videos (Kratos, Heists, Lore, Psychology).
- Billion Counter keeps its own setup (scene-block / scene-fix); it only gets auto-compaction + hand-off trims.
- Finished videos (Brinks-Mat, Knightsbridge, Kratos test) are not reorganised. Live ones are: Hard Things, The War Before the Gods, Oath to Ares, Loomis Fargo.
- Roles + manuals live in the shared story kit (`_shared/story-kit/roles/`), not inside one video.
- Roles: Director (main chat), Planner (Opus), Place builder (Opus), Casting (Sonnet), Scene artist (story-scene, Opus), Fixer (story-fix, Sonnet), Sound (Sonnet + sound-design skill).

## Owner, 9 Dec (later): Greek mythology dropped
- Kratos vid2 (Oath to Ares) and Lore vid1 (The War Before the Gods) are no longer live: no timelines, no tidy, no trims. Helpers told to skip them.
- 10 Dec (owner): Loomis Fargo deleted for now (folder moved to the Mac's Trash as "Loomis Fargo (deleted 10 Dec 2026)", removal committed in git). Owner only cares about Psychology and Billion Counter. Live: Hard Things (Psychology vid1) + Billion Counter.

## Done
- Baseline commit `d4c8422` (no media, no out/ folders).
- Auto-compaction env added to `2D/.claude/settings.local.json` and `2D/Billion Counter/.claude/settings.local.json` (backups in this chat's scratchpad). Applies to chats started after this.

- Rule lines: 2D/CLAUDE.md superseded note (auto-compaction ~100K, 185K stop); Animation/AGENTS.md 2D row now lists Psychology (one-line change; shared repo has other uncommitted work, commit only that line's file carefully).
- Timeline check: Lore vid1, Kratos vid2, Heists vid3 have NO canon timeline.json (check_timeline.py TL6 fails); build/timeline.json there is the edit timeline, not canon. Psychology has no event story. Writing them = owner decision (token cost, no spend).

## In progress / next
- DONE 10 Dec: hand-off trims. Hard Things 227->33, Psychology 144->23, Loomis 120->40, BC vid4 HANDOFF 448->40 + STATUS 173->34, BC vid5 339->40 (*_LOG.md = original word for word, +2 header lines; checked). Kratos/Lore were trimmed before the Greek drop (logs exist); left as is.
- Company build (helper): roles/, agents story-planner/story-place/story-cast/story-sound, scene_pack.py --part.
- Folder tidy DONE (staged renames, uncommitted): Loomis Fargo finn_test + pb_test -> _old_tests/ (moved together, relative refs hold); Kratos/Lore sound_test -> _old_tests/ (moved before the Greek drop, harmless). Checks identical before/after. Stayed: Hard Things labels/, animatic/_2d, voice/samples (all 7-8 Dec, in use or recent; old Kokoro samples could move with owner OK), Lore pod_jobs (kit's fixed location). Loomis STATUS.md + review/GAPS_2026-11-24.md mention old paths.
- Verify, commit (stories repo + shared repo).

## Done 10 Dec (setup complete)
- Company built: `_shared/story-kit/roles/` (ROLE_RULES + 6 manuals), agents story-planner/place/cast/sound (+ links in 2D/.claude/agents), scene_pack.py `--part`/`--index` (default pack byte-identical: Lore c8/c1/c5 by helper, Hard Things p01 by main chat).
- Commits: 2D b6d5936, Billion Counter 1482ef4, shared 68eb393 (only this setup's lines; earlier uncommitted edits in AGENTS.md, story-scene/fix descriptions, Billion Counter kit_b etc. left as they were). Nothing pushed.
- Not built yet (marked in the manuals): canon timeline.json for 2D, scene brief tool, place/cast checks, per-scene sound check; sound helpers one at a time.
- Open owner questions: old Hard Things trial voices to _old_tests? Next: try the roles on the next Hard Things scene, compare tokens.
