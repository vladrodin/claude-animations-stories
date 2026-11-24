# Knightsbridge night job: morning report (18 Nov 2026)

## UPDATE 18 Nov morning: real voice done (your choice: "v4 full (~58k chars)")
- **animatic/knightsbridge_v2.mp4** = the episode with the real ElevenLabs voice (Oliver Silk, eleven_v4, tags), 18:24. This replaces v1 for your notes.
- Voice: 7 more jobs, 19,402 script characters x3 = 58,206 pool characters; total voice spend 62,604. All 103 lines pass the word check (one flag on "the twelfth of July, 1987" was Whisper writing digits; re-transcribed: the line is complete).
- Re-timed: word times, 389 cuts rebuilt (no missing phrases), 25 hard-coded times moved in the drawings and the sound plan, sound remixed (432 effects, a few fewer repeated hammer/flash/bell hits where cuts got shorter), scan 0 errors, overlap check 0 (one tag nudged in the Brink's-Mat split).
- Caught on the spot check: one newspaper prop still read THE DAILY WIRE (a real masthead); now THE LAMPLIGHT GAZETTE.
- UPLOAD.md chapters updated to the real voice. Raw takes kept in voice-takes/; the Kokoro draft in voice_kokoro/.

## What to watch first (night version)
- **animatic/knightsbridge_v1.mp4**: the full episode with the painted backgrounds, sound effects and the FREE draft voice (Kokoro). This is the video for your notes.
- **voice-test/v4_sample_cold_open.mp3**: the real ElevenLabs voice (Oliver Silk, eleven_v4, Brink's-Mat settings) on the cold open + teaser, 74 s. Whisper word match 0.988.
- **thumb/compare.jpg**: the two thumbnails side by side (B recommended).
- **UPLOAD.md**: title, description, chapters, tags, sources line. Nothing uploaded or published.

## Spend (cap you approved: 780 gems, 25,000 voice characters)
| Item | Spent |
|---|---|
| 13 painted backgrounds (Sunburst 2.5, 2K, 1 ref) | 481 gems |
| 2 thumbnail paintings | 74 gems |
| **Gems total** | **555 / 780** |
| Voice sample (cold open + teaser) | **4,398 / 25,000** characters |
| Algrow studio credits | 0 |

Reused at 0 gems: five approved Brink's-Mat paintings (squad room, interview wall, Old Bailey wide, dock, judge), copied into art/img/reused_bm/.

## DECISION NEEDED: the voice
The real voice was NOT made for the whole episode. eleven_v4 bills **3 characters for every script character** (the pool dropped 4,398 for a 1,466-character sample). The full narration is 20,868 script characters, which comes to ~62,600 pool characters, far over the 25,000 cap. So I stopped after the sample.
Options:
1. **eleven_v4 full** (the Brink's-Mat voice, with tags): ~58,200 more pool characters. Same sound as the sample.
2. **multilingual v2** (bills 1x, no emotion tags): ~16,800 more characters, inside the old cap, but flatter.
After the voice lands: word times, build_cuts.py, remap_times.py for hard-coded times, sfx re-anchor (automatic), render. About 1-2 hours, no extra gems.

## What was done (NIGHT_PLAN steps)
1. Free checks on the sketch, review fixes (legal: invented masthead THE LAMPLIGHT GAZETTE, libel headline blacked out, no named businessman; accuracy: dock order, calendar, counters, quotes kept as paraphrase).
2. Voice: set-up + direction file (voice_direction.json, 2 new tags) + sample; held as above.
3. Backgrounds: 13 painted plates from code layouts (art/plates_sheet.jpg compares layout vs painting), placed under the code characters (angles/z1_plates_kb.js, z2_plates_other.js), collision sweep.
4. Sound effects on visible actions only, no music: 436 effects + 62 beds (animatic/sfx_plan.py, mix.wav, -14 LUFS).
5. QA: full-episode scan 0 errors; overlap check fixed to 0; fresh-eyes review (see below); final render.
6. Thumbnails A/B + UPLOAD.md.

## Fresh-eyes review (all 389 cuts, with the plates)
Fixed: the court-transcript label over Viccei's paraphrased evidence now reads "HIS EVIDENCE · AS REPORTED" (was presented like a verbatim record); two identical map cuts at the end (the second now pushes in); ~20 jump cuts where a shot came back to the same angle at a different zoom (now continues from the last zoom); characters cropped at the chest in the Ascoli crane; Viccei standing on the desk corner (office); a detective inside a desk (squad room). The 8 overlap problems are fixed (one visible change: the sentences dock shot is now a gentle push across the dock instead of a pan to the fake guard; the Hatton pin lands ~0.8 s after the word, sound moved with it).
Left as they are (minor): no police car yet in the first phone/night-road cut (narration is about fingerprints there); HATTON GARDEN tag overhangs the map edge; a dock post crosses a faceless shadow figure's head in the verdict close-up.
Checks: scan 0 errors; overlap check 0.

## Known compromises (for your notes)
- Vault: when the boxes are smashed, the aisle walls switch from painting to flatter code walls (the painted rows don't line up with the doors). The high vault view always uses code side walls. Fix = one more painted plate for the high view (37 gems).
- Through the centre's door the painted street is at dusk while the story is daytime.
- Squad room: the painted desks face the wall; the code detectives sit facing us.
- Interview rooms use a soft crop of the Brink's-Mat wall; painted chair backs peek at the frame edges.
- Sounds missing from the library: vault strip-light hum (a quiet suspense bed stands in), tyre screech, chair creak, laughter, pigeons.
- Chapter times in UPLOAD.md are from the draft voice and will move with the real voice.

## Kept for you to swap
- thumb/thumb_a.png (masked robber at the taped notice; less accurate than B).
- voice_kokoro/, build/timeline_kokoro.json, build/cuts_kokoro.json (draft-voice timing, for the remap).
- art/layout/*.jpg (code layouts used as references).
