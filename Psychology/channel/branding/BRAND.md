# Mostly Autopilot: brand (owner's picks, 7 Dec 2026)

Built for the mono_red look (round 4): graphite, off-white, red only on the one thing. If the look changes, only the colours below change.

## Name
- **Mostly Autopilot**. Handle to claim: `@MostlyAutopilot` (no channel by that name on 7 Dec). Search check and the 15 names that clashed: `NAMES.md`.
- Tagline: **The psychology of what you do without thinking.**

## The mark
- A question mark whose hook turns over into the hero's crown curl. **The dot is red**, and it's the brand's only red.
- The same red dot sits on the **i** of "Autopilot" in the wordmark.
- Chosen over the hero's peek / head avatars (`out/av_*.png`, `out/avatar_options_sizes.png`).

## Files (`final/`)
| File | Use |
|---|---|
| `avatar_800.png` | channel avatar (dark, the pick). Reads at 98 px and 40 px: `out/avatar_sizes_final.png` |
| `avatar_light_800.png` | light variant (other platforms, light backgrounds) |
| `banner_2560x1440.png` | channel banner. Lockup, lane line and tagline sit inside the 1546 x 423 all-device safe area: `out/banner_devices.png` |
| `logo_a.png` | **primary lockup**: mark + one-line wordmark, on graphite |
| `logo_a_light.png` / `logo_a_trans.png` | on off-white / transparent (video overlays, end cards) |
| `logo_b.png` (stacked), `logo_c.png` (wordmark only) | secondary lockups |
| `watermark_150.png` | YouTube video watermark, transparent. It's off-white, so it suits dark frames (most of ours) |

## Rules
- **Colours:**
  - graphite `#1C1D21` (field), `#0A0A0C` (edges);
  - off-white `#ECE8DF` (mark, type);
  - stone `#9A968F` (tagline);
  - red `#E0442F` on dark / `#C93B2C` on light, **only** for the dot.
  - The meaning colours (green, amber) stay in the videos, never in the brand.
- **Type:**
  - EB Garamond 500 for the wordmark: `_shared/fonts/EBGaramond.ttf`, OFL.
  - Inter 600 tracked caps for the tagline: `_shared/toolkit/fonts/Inter.ttf`, OFL.
  - Bundled fonts only.
- **Space and size:**
  - Keep clear space of at least the dot's diameter × 2 around the lockup.
  - The mark is never under 24 px high.
- **Original:** no brain-in-a-head, no lightbulb, no cute mascot avatar (the lane's habits); nothing taken from PsychToons.

## Source and rebuild (from `Animation/`)
- `brand_lab.html` draws every brand item; `avatar_lab.html` holds the earlier avatar options.
- Rebuild with `.venv/bin/python 2D/Psychology/channel/branding/render.py 2D/Psychology/channel/branding/brand_lab.html`, writes `out/`.
- `avatar_sizes.py` makes the YouTube-size check sheets.

## Not done (owner's scope, 7 Dec)
- The thumbnail system (template, type, colour rules) was left out of this round.
- The handle is not claimed, and nothing is uploaded or committed.
