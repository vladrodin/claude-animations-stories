# 2D stories (Kratos, Heists, Lore): git
This folder is its own git repo, `claude-animations-stories` (split from claude-animations on 1 Dec 2026). From `Animation/`, use `git -C 2D …`. `Billion Counter/` inside it is a separate repo (`git -C "2D/Billion Counter" …`). The story kit (`_shared/story-kit`) and `_shared/rules-2d` stay in the shared repo (plain `git` from `Animation/`). Commit rules and the full table: `_shared/GIT.md`. Status of all repos: `bash _shared/toolkit/repos.sh`.

<!-- icm-2026-12:from-animation start (built by Pixel/_icm_migration/05_migrate/build_stage_d.py) -->
## Moved here from `Animation/CLAUDE.md` (5 Dec 2026, ICM migration, word for word)
These lines held for 2D chats only; the heading each sat under is in brackets. Shared token rules: `Animation/AGENTS.md`.

(One act or scene per chat, with a handoff file)
- **Billion Counter main chats hand off at ~150K** (1 Dec, token review 2: Part 6's main chats sat near 200K for ~120 steps each, ~50M tokens). Same HANDOFF.md, same looks, just a fresh chat sooner. **Story-kit main chats (Lore, Kratos-style, Heists) hand off at ~150K too** (2 Dec).

(Helpers: one scene each, brief only)
- **Billion Counter blocks: draw, then fix, in fresh helpers (1 Dec).** There a helper hands back at ~150K, not ~250K: a `scene-block` helper draws and lists what is wrong in the block's notes file, then fresh `scene-fix` helpers fix from those notes (PIPELINE_HOST §7 step 5). Replayed on Part 6's helpers this uses about half the tokens, because a helper's own thinking stays in its context and is re-read on every step. Same model, same checks. **Standard for every Billion Counter video (owner, 1 Dec):** after the last fixer the main chat reruns blockcheck and looks at every sheet (it caught 2 faults the fixer passed); tested on vid4 Part 6 block D: 5.6M tokens vs ~19–23M per block before.

(Helpers: one scene each, brief only)
- **Pack, not a reading list (1 Dec, owner: "the most efficiency while keeping the quality").** On Part 4 of Billion Counter vid4, ~60% of each helper's ~90 turns were single file reads (places.js was opened 98 times across 11 helpers), and only 25 of ~1,000 turns batched two calls. Where a pipeline has a pack tool (Billion Counter: `kit_b/scene_pack.py` + `kit_b/blockcheck.py` + the `scene-block` helper type, PIPELINE_HOST §7 step 5), every block helper starts from its one pack file and checks with one command. The checks are the same; only the hunting and the separate steps go.

(Helpers: one scene each, brief only)
- **Templates + auto draft (2 Dec, owner: "Make it a standard").** Every Billion Counter block starts from `kit_b/draft.py` (zero tokens: `kit_b/templates.js` calls + `// HAND:` lines); the `scene-block` helper polishes it, `scene-fix` runs on Sonnet. Block K: 3.3M vs 5.6M tokens, same look (PIPELINE_HOST §7 step 5, 1c). **Leaner draw helper (2 Dec, owner: "Apply it"):** scene-block's Budget section (one pack read, one kitdoc call, 1-2 edit batches, foreground check, all sheets in one look, ~100K cap) + a smarter draft (75 of 108 Part 6 views templated): block K 2.4M.

(Helpers: one scene each, brief only)
- **Story videos: the same lean helpers (2 Dec, owner: "Yes, set it up").** The Lore film's scene helpers cost ~11M (round 1) and ~26M (round 2) tokens each (~127 steps, peak 340-365K, places.js / CONTINUITY.md / cast.js re-read 6-8 times each). Every story-kit scene (stage 6 sketch, stage 10 colour, fixes): `story-kit/tools/scene_pack.py` (one ~15K-token pack) → a `story-scene` helper (Opus, ~120K cap) draws or colours and lists faults in `packs/<id>.notes.md` → fresh `story-fix` helpers (Sonnet, ~150K cap) fix; code by name with `story-kit/tools/kitdoc.py`; every check round is one `story-kit/tools/scenecheck.py` call; after the last fixer the main chat reruns scenecheck and looks at every sheet (story-kit PIPELINE.md stage 6 step 3). Measured on a scratch copy of Lore c5_stone drawn from nothing to clean: 9.5M (draw 1.5M + two Sonnet fixers 2.6M + 2.8M + one Opus taste pass 2.6M); the main chat's own look caught faults after both Sonnet "clean" calls, so it stays. Every fault in the notes is labelled (owner, 2 Dec): `FIX:` (mechanical) → Sonnet `story-fix`, `DRAW:` (a shape to redraw) → an Opus `story-scene` DRAW pass; a FIX that fails twice becomes DRAW.

<!-- icm-2026-12:from-animation end -->
