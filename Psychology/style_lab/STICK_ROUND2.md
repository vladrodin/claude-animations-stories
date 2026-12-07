# Style lab round 2: Ink Stick variations (7 Dec 2026)

The owner picked **Ink Stick** (style 1, `stick/`) from the five: "I like Ink stick, can you add more colours or more details and make stick figures more unique? Like give me style examples."

So round 2 keeps Ink Stick's core (bold hand-drawn ink line, flat unlit 3D room with marker outlines, a stick-figure lead, the brain-with-tally cue) and explores four directions. Each one has **more colour, more detail, and a more ownable stick figure.** The figure must be recognisable from its silhouette alone: a signature head shape, hair, clothing piece or prop, so that it could be the channel's face in every thumbnail.

Same moment, same two frames, same requirements as `STYLE_LAB.md` (read it): A = "Your eyes open in the dark." (wide, high three-quarter view), B = "...already run the numbers." (pushed in and orbited to the head; the tally COLD FLOOR −3 / LONG DAY −5 / THAT THING −8 / STAY IN BED is the first read, the face the second).

Start from the round-1 code: copy `stick/frame.html` and `stick/stick.js` into your folder and change them. Its edge pass, ink wobble, 2x render and tally tape are proven. Read `stick/notes.md` first (what was built, what was fixed: soft alarm glow, drawn minus bars).

## The four variations
**v1 `stick_wash/`: Ink & Watercolour.**
- Ink line over loose watercolour washes in a warm, limited palette (4-5 colours: e.g. ink, warm paper, dusty blue night, ochre lamp/alarm glow, one rose accent).
- Washes bleed past the lines a little, with paper texture showing through.
- More detail in the room: books, a mug, clothes over a chair, a plant, a poster.
- Figure: a stick body with a distinctive identity, e.g. a round head with one curl of hair or a tuft, striped pyjama top, thick eyebrows. Your choice, but it must be distinct.

**v2 `stick_riso/`: Risograph Print.**
- A two- or three-ink riso look (e.g. fluoro pink + teal + a dark blue) with overprint where colours cross, slight misregistration and grain/halftone.
- Bold graphic shapes and print-style hatching.
- Figure: a "bean" head (taller than wide) with noodle limbs and a filled-colour torso shape (still a stick figure, but graphic and ownable). Give him one signature item, e.g. a beanie, big round glasses or a scarf.

**v3 `stick_chalk/`: Neon Chalk at Night.**
- Inverted: a deep navy/near-black world, lines drawn in glowing chalk/white with neon accents (cyan, magenta, amber).
- The room is a 3D chalk drawing: outlines glow, surfaces carry a faint chalk-dust fill.
- The brain and tally glow like neon signs.
- Figure: glowing white line with a signature silhouette (e.g. a spiky hair crown or an antenna curl) and big glowing eyes.
- Mood: dramatic and mysterious, made for "dark psychology" topics.

**v4 `stick_flat/`: Full-Colour Flat.**
- Rich, warm flat colour everywhere (a mid-century or modern editorial palette, 6-8 harmonious colours), with the ink outline kept.
- Lots of storytelling detail: patterned bedding, a rug, a bookshelf, a lamp, a plant, a pin board with notes, a phone charging.
- Figure: an oversized round head with a well-designed face (expressive brows, eyelids, cheeks), a hair shape that's his own, simple coloured clothes (e.g. a yellow T-shirt), and thin stick limbs.
- The most "premium explainer" of the four: think editorial magazine illustration in 3D.

## Rules for every variation
- Finished, not a sketch: two frames at full standard. Check text, face, hands, floor contact and edges at full size. No smeared text, nothing floating or clipping.
- Still clearly a stick-figure style (thin limbs, simple construction): more colour and detail in the world and the face, not a full cartoon body.
- Original: not PsychToons' look, not Billion Counter's (cream marker paper, egg-head presenter).
- Readable on a phone: check at `look.py small --w 600`. The tally text in B must read instantly there.
- Fonts: prefer `_shared/fonts/ComicNeue-*.ttf` (bundled, OFL licence) or draw the lettering. If you use a macOS system font, note it in notes.md.
- Keep `<variant>/notes.md`: what was built, the figure's signature traits (one line), and the faults still open as `FIX:` / `DRAW:`.
