# Kratos channel look test v2 (Hero Chibi · No Edge): status

One row per stage. "Waiting for you" means it is built and checked but not yet approved. Only the owner moves a row to
"approved". Last updated: 24 Nov 2026.

**Style:** the owner picked round-2 variant 2, "Hero Chibi · No Edge", on 24 Nov (`../styles/CHIBI2.md`). The earlier paper
look test is in `../look-test/` (rejected).

**Round 2 (24 Nov):** owner note "too much of the same colour palette; give me styles of the annotations" → 4 palettes and
6 cue styles (`CUES.md`). Owner picked **Olive Noon** + **Carved Stone**; the render below now uses both (stone cues pop in
from their anchor and type in; the bubble tail follows his lean and stops at the head's edge; fire glow and embers weaker in
daylight).

| Stage | State | Date | File | Notes |
|---|---|---|---|---|
| Voice (free) | done | 24 Nov | `voice/` (copied from `../look-test/voice/`) | Kokoro: narrator `am_michael` 1.0, Kratos `am_onyx` 0.88; same three lines |
| Contact sheet | checked | 24 Nov | `out/contact_sheet.jpg` | 22 stills every 0.5 s. Fixed on review: he pointed at his own soldiers (now up at the barbarians); slit eyes read as shut (made bigger); the tag's anchor dot sat on his forehead (the line now ends at the head edge); Kratos made larger |
| Render (Olive Noon + Carved Stone, ash-white Kratos) | **approved** (owner, 24 Nov) | 24 Nov | `out/kratos_looktest_v2.mp4` | 1920x1080, 30 fps, 318 frames (10.6 s), 4 motion-blur subframes, CRF 17; 0 page errors; the point swing was checked frame by frame in the mp4 (`out/frames_point.jpg`, `out/frames_tag.jpg`): hands stay on the arms, the tag grows from the head and types in, no single-frame jumps |
| Sound | checked | 24 Nov | `out/render_report.json` | 51 effects + fire/wind beds, no music, 0 missing; voice 18 dB over the background (median), background louder in 0% of speech frames; mp4 −14.2 LUFS, −1.4 dBTP |
| Owner OK of the look | **approved** | 24 Nov | `out/kratos_looktest_v2.mp4` | Next: topic and script, `check_script.py`, free sketch animatic, contact sheets before any full render; paid AI plates only after an exact cost is OKed |

**What is in the 10 s:**
- The place card is typed ("SPARTA, GREECE").
- Soldiers march in on "soldiers" and lock shields on "walls".
- The "CAPTAIN KRATOS" tag types in on "Kratos".
- The DEFEATS stone gets its 0 slammed in on "never".
- A smug half-lidded smirk with a sparkle "ting" on "battle".
- An anticipation dip, a smear arc and the anger vein popping as he points and says "Who is next?" (typed bubble).
- Barbarians rise on the hill on "next", and the crow takes off.

**Skin:** ash white with the red tattoo (owner, 24 Nov, after comparing tan / fair / ash in `out/skin_compare.jpg`; fair would
be the lore look for the captain years, ash is how people picture him). Sparta has no city wall.

**Rebuild:**
1. `.venv/bin/python 2D/Kratos/look-test-2/render.py --sheet` (check)
2. `.venv/bin/python 2D/Kratos/look-test-2/render.py` (render)
