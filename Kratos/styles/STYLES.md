# Eight easy-to-animate styles for the Kratos channel (24 Nov 2026)

The owner rejected the paper-cutout look test ("The art style is not the same. We need to find a new art style"). These eight
are all drawn in code on **one shared rig** (same skeleton, same acting: idle, blink, a name tag, a point with "Who's next?",
a rage, back to rest), so they compare looks, not animation quality. All are free to make.

**Why each renders without trouble:** flat shapes only; no canvas blur or drop-shadow filters (slow, and different between
browser builds); backgrounds, grain and dot patterns are drawn once and reused; characters move on twos.

Files: `out/board_A.jpg` (1–4), `out/board_B.jpg` (5–8), `out/style_N.jpg` (each full size), `out/timeline_N.jpg` (each at 8
moments of its loop), `out/styles_8.mp4` (all eight animating, 12 s). Code: `styles.js`, `board.html`, `render_styles.py`.

| # | Style | What it is | Inspiration | Why it's easy | Risk |
|---|---|---|---|---|---|
| 1 | **Sticker Chibi** | big round head, thick black ink, a white sticker edge round the whole figure, detailed costume, soft background | Kino's cut-out puppets (his ghost-era Kratos is a white chibi) | few big parts; the sticker edge hides joints | closest to Kino on the same topic: we'd look like a copy unless the backgrounds and voice differ a lot |
| 2 | **Deadpan Doodle** | round white head, thin hand line, dot eyes, stick limbs, flat backdrops | Wallace | the cheapest to draw and change; jokes carry it | the plainest; weak for big fights and gods |
| 3 | **Clean Game Vector** | slim, more realistic proportions, thin outline, flat fill + one shade tone, name signs | Story Arcade | standard flat-vector; easy to add props and places | looks generic; long limbs show stiffness most |
| 4 | **Black-Figure Vase** | black silhouettes on terracotta with scratched detail lines, added red, Greek-key borders | real Greek pottery (and Kino's silhouette-on-parchment scenes) | silhouettes: no shading, no face detail to animate; unmistakably Greek | fits the Greek saga only (not Norse); faces read less in close-ups |
| 5 | **Shadow Theatre** | jointed flat plates with brass rivets at every joint, punched holes, a backlit cloth screen, the puppeteer's rods | Greek shadow-puppet theatre | the joints ARE the style, so limbs can't look detached; very unique | the stiff puppet motion is the point; less "cartoon acting" |
| 6 | **Ink & Blood** | only two inks, black brush and red, on paper; a red sun; brush edges flicker on three drawings | our own (graphic novel / woodcut feel) | two colours, simple shapes, strong mood for a dark story | humour lands less; needs strong compositions |
| 7 | **Bean Hero** | one capsule body, no neck, floating mitten hands and feet, lineless flat colour | our own (mascot style) | no arms or legs at all, so nothing can ever detach or bend wrong; fastest to animate | the cutest; may feel too soft for Kratos's tragedy |
| 8 | **Comic Halftone** | bold ink, flat colour, printed dot shading, speed-line backgrounds, comic captions and balloons | comic books | dot shading is a pattern, not painted; fights and impacts look great | busy if every shot has speed lines; needs restraint |

**My recommendation:** 4 (Black-Figure Vase) or 5 (Shadow Theatre) for a look nobody else in the lane has that fits the
Greek saga, or 1 (Sticker Chibi) if you want the closest thing to what already works for Kino. Paid AI plates (your pick from
earlier) can be made in any of these looks, quoted before generating.
