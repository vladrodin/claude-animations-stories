# Palettes and on-screen cue styles (24 Nov 2026)

**Owner on look test v2:** "not bad but too much of the same colour palette, and give me styles of the annotations / visual
cues. Make sure they are ergonomic and read well."

## 1. Palettes: `out/palettes.jpg`

These are the same frame (9.4 s, the point) in four worlds. The character, props and fire stay the same; only the world's
colours change. All of a palette's colours live in one place (`PALS` in `scene.js`).

| | Palette | What changes | When |
|---|---|---|---|
| A | **Ember Dusk** | v2 as rendered: plum, rust and brown everywhere. This is the "too much of the same colour" | (reference) |
| B | **Aegean Dusk** | cool blue sky and blue hills, green hillside, white marble, terracotta roofs, warm sand. Kratos's tan and the fire pop against the cool background | **my pick as the default** |
| C | **Olive Noon** | daylight: blue sky, sage hills, ochre ground | daytime scenes |
| D | **Night Fire** | night blue with stars, against firelight | dark chapters (Ares, the night of the temple) |

**Rule I'd add to `CHANNEL.md`:** every place has a cool part (sky or shadow) and a warm part (ground, fire or skin), so the
characters never sink into a single colour family.

## 2. Cue styles: `out/cues_overview.jpg`, `out/cues_1.jpg` … `cues_6.jpg`

Each style draws the same seven cues:
- place card
- counter ("BATTLES LOST 0")
- name tag
- speech bubble
- callout arrow ("BARBARIANS")
- chapter banner (over the dimmed scene, never a black card)
- emphasis word ("NEVER.")

The scene sheets show everything at once only so you can compare; in the video, two at a time at most.

| # | Style | Feel |
|---|---|---|
| 1 | **Leather & Gold** | what v2 used: dark plates, gold rule, cream text |
| 2 | **Clean Label** | white cards, dark outline, one red tab: the plainest, easiest to read |
| 3 | **Carved Stone** | stone tablets, carved letters, a red underline: lives in the world |
| 4 | **Comic Punch** | yellow boxes, thick black lines, block shadow, small tilt: loud, made for gags |
| 5 | **Scroll & Seal** | parchment, serif ink, red wax seal: the most Greek |
| 6 | **Game HUD** | dark panels, white text, teal brackets: reads like a game menu |

## How "reads well" was made sure: measured on every sheet, all 6 styles pass

| Check | Rule | Why |
|---|---|---|
| Main text on its box | ≥ 7 : 1 contrast | the strict accessibility level (WCAG AAA) |
| Small labels on their box | ≥ 4.5 : 1 | WCAG AA |
| Box visible on a dark scene **and** on a light scene | ≥ 3 : 1 from its fill, edge or rule | the same style works on Night Fire and Olive Noon |
| Smallest main text | ≥ 52 px at 1080p | still legible on a phone held upright (each sheet shows that real size) |
| Smallest label | ≥ 30 px | |
| Solid boxes | nothing shows through the text | busy backgrounds never cut into letters |
| Safe margin | every box inside 5% of the edges (measured) | TVs and the YouTube player overlay |
| Off the face | no box over Kratos's head (measured); bubble tails stop at the head's edge | faces carry the acting |

**What the checks caught and fixed:**
- Red text on the light styles was too faint (4.0–5.8 : 1). It now uses a darker text red, and the bright red stays on bars,
  tabs and arrows.
- The callout and name-tag text was too small.
- The bubble tail went into the face.
- One serif tag ran past the safe edge.

**Honest limit:** on a phone held upright (390 px wide), the main words read but are small. On a phone turned sideways, a
laptop or a TV everything reads easily. Bigger text would need fewer words per cue.

**Rules for the video (proposed):**
- One cue type always in the same place: place card top-left, counter top-right, tag up-left of the head, bubble up-right.
- At most two cues on screen at once.
- Each cue stays at least 1.5 s, or 0.4 s per word plus 0.6 s.
- Cues pop in over 0.3 s and type in at 28 letters a second.

**My pick:** **2 Clean Label** for the best reading on any background, with **4 Comic Punch** for gag moments only (the
emphasis word, a "!" beat). If you want the Greek feel, use **5 Scroll & Seal**; it passes every check too, but it's the
quietest on a busy scene.

Code: `scene.js` (the shot, palettes), `cues.js` (the six styles + measuring), `boards.html`, `render_boards.py`
(writes `out/cues_report.json` with every number). 0 page errors, 0 credits.
