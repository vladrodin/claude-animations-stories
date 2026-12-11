# Hard Things: scene sound polish (brief for polish helpers, 11 Dec 2026)

## Why
The owner heard the automatic mix: "the timing of the cues is better but the sound effects still suck". A one-minute test made the
StarCraft chapter 1 way (every action hand-cued, own level, short length, layered contacts, a real room background) won the A/B.
Then: "We do not need background music". The whole film now runs through `sound/hand_mix.py` from one cue list per scene
(`sound/cues/<scene>.json`). Scenes p34-p38 (7:30-8:31) are the APPROVED reference (`"polished": true`): read `cues/p37.json`
and `cues/p34.json` first to see the standard. Every other scene is a machine draft (`[DRAFT]` in "why") using class defaults:
wrong sounds for what is on screen, flat levels, no layers, visible actions with no cue at all. Your job: bring your scenes
up to the reference's standard, by looking at the picture.

## Your files
- EDIT ONLY `sound/cues/<scene>.json` for the scenes in your launch message. Never edit any other file (not beds.json,
  hand_mix.py, swaps.json, moments.json, scenes, camera or art). Never git anything. Never play audio (afplay is banned): you
  cannot hear; judge by the picture, the sound's measured description and the mix check numbers.
- Sound names: `sound/LIBRARY.md` (read it once; ~365 sounds with measured role / length / brightness and a description).
  No new sounds: no PixelLab, nothing paid, no new files.
- Video folder: `/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation/2D/Psychology/vid1 (Hard Things)`. Run tools from
  `/Users/ameliasletgauer/Desktop/ClaudeFiles/Animation` with `.venv/bin/python`.

## Row format (cues/<scene>.json "cues" list)
`{"t": seconds, "src": scene sound name or null, "n": sound to play or null, "db": level vs the narrator's active level
(-40..0; -9 a firm landing, -13 a clear tick, -17 a step, -20 soft), "cap": seconds kept (then a 0.12 s fade), "snap": "hit"
(its first strong transient lands on t: knocks, taps, landings, clicks) or "on" (its start on t: slides, lifts, writing, walks),
"cents": pitch (-600..600; vary runs), "why": plain words: what is seen}`
- Rows with a "src" come from the scene code; KEEP their "t" and "src" (the mixer checks every scene cue has its row). To silence
  one set "n": null and say why. If one is visibly mistimed, silence it and add a layer row at the right time.
- Add rows for layers and for UNCUED visible actions: `"src": null, "layer": true` + the same fields.
- "n": null rows for chalk write-ons and erasers STAY silent (owner ban: "the scribble sound is so annoying on every word cue").
- Rows inside the designed beam slams (p04 ~56.4 s, p14 ~186.7 s) are replaced by `moments.json`: leave those as they are.

## Per scene, in order
1. `.venv/bin/python "2D/Psychology/vid1 (Hard Things)/sound/polish_frames.py" <scene> --every 2` then open its sheets with Read
   (`animatic/packs/sound/<scene>/sheet_*.jpg`; never the single frames). File names give time + the sound placed there.
   Add `--at T T ...` (last) to see moments before/after a cue when a motion is unclear.
2. Read the scene's cue JSON. For every sounding row ask: is this what that object sounds like (material and size: a ceramic
   plate on a rack, a wooden peg, a paper card, a soft cloth), is it on the action, is the level right for its size and the
   story beat, is the length right (short knocks 0.2-0.4 s; slides and lifts 0.4-0.8 s; walks while they last)?
   Replace every `[DRAFT]` "why" with plain words about what is seen.
3. Make it the reference's standard: contacts layered (a landing on a pan = the hit + `scale-creak-rest` tail ~0.06 s later at
   -20, as in p34/p37); runs of the same action vary by take (`-b` twins, `clock-tick-1/2/3`, `footstep-stone`/`-b`) and pitch
   (cents 0, -90, 70, -40, 110) and the quieter repeats sit 2 dB lower; every visible action that would make a sound gets one
   (coverage target: 95 % of visible actions; things floating or appearing by magic may stay silent).
4. Room background ("beds"): the film's default is by place (home = `city-night` -30, lab / desk = `office-ambience` -30). The
   dark scale room has NO bed (as in the approved minute); keep it so. The gym (p28-p30) has none: if LIBRARY.md has a real
   indoor room / gym sound (not wind, drone, hiss, rain or music), give it with a "beds" list in the scene file:
   `"beds": [{"t0", "t1", "name", "db" (-45..-15), "why"}]` (replaces the default beds that start in this scene). Only
   when the default is wrong for what is seen.
5. `.venv/bin/python "2D/Psychology/vid1 (Hard Things)/sound/hand_mix.py" --scene <scene>` (about 15 s). It stops with a
   clear message on a bad row. Fix every "BURIED" (20 dB+ under the talking voice): raise "db", or pick a sound with weight
   outside 800-5000 Hz (that band is cut 9 dB under speech so the words stay clear, owner's choice). "loud over voice" is
   fine only for a real story hit. Rerun until clean. (If it fails reading another scene's JSON, another helper was writing:
   just rerun.)
6. Set `"polished": true` and add `"notes": "<one line: what changed>"` at the top level of the scene file.

## Hand back
Per scene one line (what you changed, cue count before/after, any BURIED left and why), then anything the owner must decide.
Under ~400 words. If you get near ~150K tokens with scenes left, stop, write what is done and left, and hand back.
