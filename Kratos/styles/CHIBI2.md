# Chibi round 2: built on the reference channels' proportions (24 Nov 2026)

**Owner feedback on round 1 (`CHIBI.md`):** "not quite the style or theme… some proportions feel weird. Check the reference
channels and how they do their style."

## What the references actually do

I looked at frames from all three channels in the built-in browser. This was free.

| | Kino (God of War Part 1) | Wallace (Halo Spartan) | Story Arcade (Tony Stark) |
|---|---|---|---|
| **Height** | about 3 heads tall; no neck, the head sits on the shoulders | about 2.5 heads: round head on a **block body about as wide as the head** | slim, about 5 heads (not chibi) |
| **Body** | heroic V shape: shoulders about 1.3 head widths, narrow waist, thick forearms with bracers and wrapped chains, big fists or gauntlets, short thick legs, chunky boots | block shirt body, stick arms and legs from its corners, hardly any hands | jointed paper-doll plates, thin limbs |
| **Face** | slit eyes, often no mouth at rest, anger vein for rage | dot eyes, brows, very expressive mouths with teeth | small dark eyes, simple |
| **Line and colour** | dark brown ink, one cel-shade tone, white sticker edge, detailed costume (leather strips, key-pattern hems) | thin wobbly black line, flat colour, one soft shade on one side | thin dark line, paper texture |
| **World and mood** | moody painted worlds that look like a 2D game level: dusk, stone, fire | muted, slightly textured flat colours | dark rooms, light beams, vignette, muted sepia |

**What was wrong in round 1:**
- The body was a thin pill under the head (2 heads tall).
- The worlds were bright flat pastels.

None of the three channels does either.

## The six variants

All six use the same rig, poses and gag accents as round 1. The overview is `out/hero_overview.jpg`, and each variant has its
own 6-moment sheet in `out/hero_1.jpg` … `out/hero_6.jpg`.

| # | Variant | Proportions from | Look |
|---|---|---|---|
| 1 | **Hero Chibi** | Kino | brown ink, one cel shade, thin warm edge (not the bright white one), slit eyes, leather-strip kilt with a gold key hem, bracers with chains, dusk Sparta |
| 2 | **Hero Chibi · No Edge** | Kino | same, but no sticker edge; each line is a dark shade of its own colour; deeper shade; firelit stone hall |
| 3 | **Hero Doodle** | Kino | your favourite doodle's drawing (thin black line, dot eyes, flat colour) on the hero build; muted textured wall |
| 4 | **Block Doodle** | Wallace | block body as wide as the head, stick limbs, thin line, one soft shade on one side |
| 5 | **Paper Puppet** | Story Arcade, made chibi | separate plates, brass pins at the joints, light paper grain, dark room with a light beam |
| 6 | **Hero Ink** | Kino | for the dark chapters: hard black shadows, only bone, red and black, a red sun |

**Same rules as before:**
- Everything is drawn in code, with no blur filters and cached backgrounds.
- Moving one pose number moves the whole body, with the hands always attached.
- The worlds here are code stand-ins for the paid AI backgrounds. Those need a quoted cost and your OK before anything is
  generated.

## My pick

- **1 Hero Chibi** is closest to what already works on this exact topic.
- **2 (No Edge)** if you'd rather drop the sticker edge completely.
- **6 Hero Ink** can sit alongside either one as the look for the tragic chapters (Lysandra and Calliope, the Ghost of Sparta).

Code: `chibi2.js` (with `chibi.js` and `../kit/kr.js`), `chibi2.html`, `render_chibi2.py`. 0 page errors, 0 credits.
