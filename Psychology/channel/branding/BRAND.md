# Mostly Autopilot: brand (owner's picks, 7 Dec 2026)

## NEW: avatar + banner in the thumbnail look (11 Dec 2026, owner: "I need a new youtube avatar and banner according to the approved thumbnail")
- Drawn in code with the approved thumbnail's own kit (vid1 `thumb/stick.html` Q3): white field, black marker lines, the hero (round white head, crown curl, desperate grin, sweat drop, teal sweater), Poppins Black caps with one red word, the hard thing in red glow + shake marks + storm cloud + "DUE 9AM".
- **Avatar (picked 11 Dec, owner: "2"):** the BANNER's hero (owner: "the avatar and the guy on the banner are a bit different. I like the one in the banner more"), head and shoulders on white, **mood 2: autopilot + phone** (glazed banner face, phone held up, faint screen glow). It is `final_marker/avatar_800.png` (= `avatar_mood2_scrolling_800.png`). The other five moods stay as alternates: `avatar_mood1_autopilot`, `3_smug`, `4_caught`, `5_dozing`, `6_wondering` (`_800.png`; side by side: `avatar_moods_compare.png`). All six read at 176/98/40 px in the round crop. Rebuild: `render.py brand_v2.html mood_<name>` (function `avatar2`, faces in `MOODS`), then resize to 800.
- Superseded: the first avatar used the thumbnail's desperate face (white picked over cream and navy; navy was set by mistake for a moment); its files `avatar_white/cream/navy_800.png` stay as history. A red-glow version was dropped (pink smudge at 98 px).
- **Banner (2560 x 1440), v2:** the first version retold vid1's thumbnail (laundry basket vs the laptop under a storm cloud). The owner rejected it (11 Dec: "the banner should be more general, not thumbnail specific. Probably more tied to the channel name"). So the banner is about the channel, never one video. Now: the hero **on autopilot** (glazed half-lidded eyes, a small vacant smile, phone in one hand, coffee in the other) walks a grey dashed "flight path" with chevrons through everyday habits. In the safe area (1546 x 423): hero, "MOSTLY" black over "AUTOPILOT" red, the tagline in two lines, the fridge. Desktop-only edges: alarm clock + cereal bowl (left), TV (right). No meaning-colour red outside the word AUTOPILOT.
- Files: `final_marker/` (`avatar_{white,cream,navy}_800.png`, `banner_2560x1440.png`, check sheets `check_avatar_sizes.png`, `check_banner_devices.jpg`). Source `brand_v2.html` (fonts in `fonts/`), rebuild from `Animation/`: `.venv/bin/python 2D/Psychology/channel/branding/render.py 2D/Psychology/channel/branding/brand_v2.html`, then resize the avatars to 800 (LANCZOS).
- This replaces the Chalk Noir avatar and banner below (the "no cute mascot avatar" rule was for that look). The old files stay in `final/`. Logo and watermark are not redone yet.

Built for the locked look **Chalk Noir** (`STYLE.md`, mono_red v3).
- First drawn in EB Garamond.
- Redrawn in Kalam chalk once the look was relocked (owner, 7 Dec: "Switch to Kalam chalk", red dot kept).

## Name
- **Mostly Autopilot**. Handle to claim: `@MostlyAutopilot` (no channel by that name on 7 Dec). Search check and the 15 names that clashed: `NAMES.md`.
- Tagline: **The psychology of what you do without thinking.**

## The mark
- A question mark whose hook turns over into the hero's crown curl. **The dot is red**, and it's the brand's only red.
- The same red dot sits on the **i** of "Autopilot" in the wordmark.
- Chosen over the hero's peek / head avatars (`out/av_*.png`, `out/avatar_options_sizes.png`).
- **Red dot, even though "?" is amber in the videos' meaning code.** Owner's call: the brand stands outside the code, and red pops most at 98 px. The comparison sheet is `out/chalk_noir_check.png`.

## Files (`final/`)
| File | Use |
|---|---|
| `avatar_800.png` | channel avatar (dark, the pick). Reads at 98 px and 40 px: `out/avatar_sizes_final.png` |
| `avatar_light_800.png` | light variant (other platforms, light backgrounds) |
| `banner_2560x1440.png` | channel banner. Lockup, lane line and tagline sit inside the 1546 x 423 all-device safe area: `out/banner_devices.png` |
| `logo.png` | **the lockup**: mark + one-line Kalam wordmark, chalk grain, on graphite |
| `logo_light.png` / `logo_trans.png` | on off-white / transparent (video overlays, end cards) |
| `watermark_150.png` | YouTube video watermark, transparent. It's off-white, so it suits dark frames (most of ours) |

## Rules
- **Colours (from STYLE.md):**
  - graphite `#1C1D21` (field), `#0A0A0C` (edges);
  - chalk white `#E2DED4` (mark, wordmark);
  - stone `#9A968F` (tagline);
  - red `#D23A2F` on dark / `#C93B2C` on light, **only** for the dot.
  - Green and amber stay in the videos, never in the brand.
- **Type:**
  - Kalam Regular (`_shared/fonts/Kalam-Regular.ttf`, OFL) for the wordmark and the lowercase tagline, with a chalk grain (`chalkify` in `brand_lab.html`).
  - Bundled fonts only. The EB Garamond / Inter lockups (`out/logo_a*.png`, `logo_b`, `logo_c`) are retired.
- **Space and size:**
  - Keep clear space of at least the dot's diameter × 2 around the lockup.
  - The mark is never under 24 px high.
- **Original:** no brain-in-a-head, no lightbulb, no cute mascot avatar (the lane's habits); nothing taken from PsychToons.

## Source and rebuild (from `Animation/`)
- `brand_lab.html` draws every brand item (the finals are its `ck_*` items); `avatar_lab.html` holds the earlier avatar options.
- Rebuild with `.venv/bin/python 2D/Psychology/channel/branding/render.py 2D/Psychology/channel/branding/brand_lab.html`, which writes `out/`.
- `final/` = `out/ck_logo_red` → `logo`, `ck_logo_light`, `ck_logo_trans`, `ck_banner_red` → banner, and `ck_avatar_red` / `ck_avatar_light` and `ck_watermark` resized to 800 / 150 px (PIL, LANCZOS).
- `avatar_sizes.py` makes the YouTube-size check sheets.

## Not done (owner's scope, 7 Dec)
- The thumbnail system (template, type, colour rules) was left out of this round.
- The handle is not claimed and nothing is uploaded. PNGs are media, kept out of git; the text sources are committed (2D repo).
