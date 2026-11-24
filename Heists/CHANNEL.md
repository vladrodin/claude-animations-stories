# Heist Anatomy: what differs from the 2D base — DRAFT

Base rules: `_shared/rules-2d/`. This file holds only Heist Anatomy's own choices; where it is more specific, it wins. Against
Brink's-Mat, the base wins on craft and Brink's-Mat wins on look and devices.
Detail stays in `kit/HEIST_SKETCH_BAR.md` (the Brink's-Mat craft bar, most of which is now in the base) and `channel/branding/`.
Reference episode: **vid1 (Brinks-Mat)** for craft; **vid3 (Loomis Fargo)** for the 1080p setup.

## Channel
- **Name: Heist Anatomy (@HeistAnatomy)**, branding locked 23 Nov. The older names (Getaway Math, Stolen Sums) are retired. (owner, 24 Nov)
- Real heists taken apart step by step: the plan, the breach, the getaway, and the weak point that brought it down. ~16–18 min at ~165 wpm.

## Story
- The Paper Billions formula: narrator-led, 25–40 narrator questions, everyday-money comparisons, a recurring motif, ending back on the opening image. (Loomis outline)
- Only people convicted are named as offenders; anyone cleared appears only with CLEARED. (Brink's-Mat, Knightsbridge)
- **The math is the signature:** weights, volumes and money turned into physical props on the green accountant's desk (scale, calculator, map). (Loomis outline)
- Silent bubbles on unnamed people only.
- **Voiced banter is allowed only for generic unnamed roles (EVERYMAN, a cop, a teller). Their lines ask, react or explain; they never put invented words into a real moment as if quoted.** (owner, 24 Nov)

## Look
- Flat code-drawn chibi characters with black outlines on painted flat-vector Mage plates (Sunburst 2.5, one style reference); every number a prop. Outlines differ from Finn's base look. (Brink's-Mat art plan 13 Nov; Loomis script)
- **Characters: code-drawn (method a, the Paper Billions look),** as in Knightsbridge and Loomis; Brink's-Mat cut its cast from chroma-green sheets (method b). The channel pick follows the latest two episodes; the owner can change it. (art plans; 24 Nov)
- All words on props are added in code, never by the image model. (13 Nov)

## Voice
- **Oliver Silk (Deep Gravel Narrative), ElevenLabs eleven_v4, per-line audio tags from `voice_direction.json`.** (owner, 14 and 16 Nov)
- Kokoro voices for all of production; Oliver Silk only as the last step, after the picture is approved and the owner OKs the cost. (owner, 24 Nov)

## Overlays
- Banter box safe zone bottom-right (x ≥ 980, y ≥ 430) on every cut where banter shows. (Heist bar §7)
- Captions as a separate `captions.srt`, not burned in (base rule, owner 24 Nov).

## Sound
- No music: ambience beds and effects only (base rule, owner 24 Nov). Loomis's optional `--music` bed stays off.

## Thumbnail
- Anton text over a Mage painting; one short word block that pairs with the title without repeating it. (Brink's-Mat, Knightsbridge)

## Catching up with the base
- vid1 and vid2 finals are 960x540 at 24 fps; both are re-rendered at 1920x1080, 30 fps before upload (owner, 24 Nov). vid3 is already 1080p30.
- Loomis fails the base's angle-change pace on 17 shots (`check_script.py` S11); fix before its final render.
