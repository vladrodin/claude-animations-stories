"""Builds build/script_check.txt (the tagged copy) from script.txt for the story-kit checkers (check_script / check_voice /
check_repeats / check_thread / check_timeline / story_review). Same method as vid1 "Hard Things": script.txt stays plain narration
(owner, 7 Dec 2026: "Separate plan"); the tags live here. Spoken words are copied unchanged (asserted).

Script stage (11 Dec 2026): one shot per paragraph with its place, its opening view in one line and story tags; long paragraphs
get a @cut so no angle runs past S6's 25 s. The full view-by-view shot plan (a new drawn angle every 2-3 s in story scenes,
camera-dynamics roles) is build/shots.py, written after the owner approves the words, as on vid1; when it exists its views
replace the one-line views below.

Every map is keyed by the paragraph's FIRST WORDS, not its number, so adding or removing a paragraph never shifts a tag
(vid1 had to re-key by number after every edit). The GUARD refuses to write if a key matches no paragraph or more than one.
usage: python3 -I build/make_check_script.py   (from the video folder)"""
import pathlib, re, sys
V = pathlib.Path(__file__).resolve().parent.parent
P = [re.sub(r"\s+", " ", p).strip() for p in (V / "script.txt").read_text().split("\n\n") if p.strip()]

# paragraph key -> (place, opening view). Modes: Story (his life, drawn rooms cut like a film) / Attic (the head room, calm
# camera, the hero small in it) / Result (a study staged with people and objects, bold caps on things, never a chart).
PLAN = [
 ("Two hundred days", "home", "Story · CloseUp Insert, slow PushIn: the phone in his hands on the sofa, the little flame ticking up by one"),
 ("Then the holiday", "cafe", "Story · Wide EyeLevel: a small sunny café; the waiter steps up to his table, notepad out"),
 ("Maybe for you", "home", "Story · Medium: his desk at home, the laptop on a finished online course, a half-yellow book, a stack of notes"),
 ("Here's the strange part", "home", "Story · Wide HighAngle: the desk piled with the work he did: notes, highlighters, the course"),
 ("That isn't a flaw", "home", "Story · CloseUp FrontOn, slow PushIn toward his head (the way into the attic)"),
 ("Time to look inside", "attic", "Attic · Wide: match cut from his round head to the attic's round window; boxes on shelves, new ones by the hatch"),
 ("Watch what happens", "attic", "Attic · Medium, Hold: a new box by the hatch; dust settles thick, then slower; slate: 1885 ... 2015: SAME CURVE"),
 ("But dust isn't", "attic", "Attic · Wide, Hold: new boxes slide in beside old ones; cards from last week and this week spill together"),
 ("And here's the part", "attic", "Attic · Medium: a box on the shelf, its label fallen on the floor; a sticky-note cue, he walks straight to it; slate: STILL IN THERE"),
 ("One leading theory goes", "attic", "Attic · Medium, Hold: one box seen two ways: its weight (stored) and how near the hatch it sits (reach)"),
 ("And that fading", "attic", "Attic · Wide LowAngle: the rope hoist at the hatch; he hauls up a dusty box that has sunk"),
 ("In that view, forgetting", "attic", "Attic · Wide, slow PullOut: the whole attic, paths between the shelves; unused ones grow over"),
 ("Rewind to the night", "home", "Story · Medium: his bedroom at night, the phrasebook and a highlighter, the flight ticket on the bed"),
 ("That feeling is the trap", "home", "Story · CloseUp: the highlighted page glows easy and smooth under the lamp"),
 ("Back in the attic", "attic", "Attic · Wide LowAngle (the rope home angle): a box already at the top of the hatch rises smooth; slate: EASY FEELS LEARNED. IT ISN'T."),
 ("Hauling in a box", "attic", "Attic · Medium: the rope drags on a box that has sunk; he strains, it comes up"),
 ("Most people take", "lab", "Result · Wide: a study hall; most students reread with highlighters, a few test themselves with covered pages"),
 ("Then there's the popular", "attic", "Attic · Medium: a box labelled VISUAL LEARNER on the shelf; he opens it: empty"),
 ("Here's the twist", "gallery", "Result · Wide: a gallery, paintings hung grouped on one wall and mixed on the other; a board: MIXED WON"),
 ("That's the price", "gallery", "Result · Medium: the gallery, people walking past the mixed wall to the grouped one"),
 ("Here are five habits", "home", "Story · Wide: his flat in the evening, the phrasebook on the table"),
 ("One. Test yourself", "home", "Story · Medium (habit home angle): the table, the phrasebook; bold caps on the notepad: TEST YOURSELF"),
 ("Close the phrasebook", "home", "Story · CloseUp: he shuts the phrasebook and tries to say the page; his face strains"),
 ("In one study, students", "lab", "Result · Wide: two tables of students with the same text; one rereads, one writes from memory"),
 ("In the attic, every pull", "attic", "Attic · Wide LowAngle (the rope home angle): each pull widens the path to the box"),
 ("Two things make it", "home", "Story · Insert: a fill-in-the-blank card, his pen, then the answer checked; a box re-labelled"),
 ("Close the book, pull", "home", "Story · Medium: flashcards answered before the flip; a blank page filling with what he remembers"),
 ("Two. Space it out", "home", "Story · Medium (habit home angle): bold caps on the notepad: SPACE IT OUT"),
 ("Take the same hours", "home", "Story · Wide: one long night at the desk vs the same hours across a week on the wall calendar"),
 ("Think of watering", "home", "Story · Medium: the windowsill plant; one flood runs out of the pot, a little every few days grows roots"),
 ("In the attic, it's the rope", "attic", "Attic · Wide LowAngle (the rope home angle): a box pulled the same evening vs after a few days"),
 ("But wait too long", "attic", "Attic · Medium: the window-garden path in the attic grown over; walked again just as it starts to grow back"),
 ("Same hours, spread out", "home", "Story · Insert: the wall calendar, small marks spreading wider apart"),
 ("Three. Explain it", "home", "Story · Medium (habit home angle): bold caps on the notepad: EXPLAIN IT IN YOUR OWN WORDS"),
 ("On the windowsill", "home", "Story · Medium: he explains to the cat on the sill; mid-sentence he stops"),
 ("Ask yourself why something", "attic", "Attic · Medium: a jigsaw on the attic table; every stumble shows a missing piece"),
 ("A real listener", "home", "Story · Wide: a friend at his table asks one question; in the attic a jigsaw piece pops out"),
 ("Ask why, then", "home", "Story · Medium: he answers out loud to the room"),
 ("Four. Mix it up", "home", "Story · Medium (habit home angle): bold caps on the notepad: MIX IT UP (WHEN THINGS LOOK ALIKE)"),
 ("Spanish has two past", "home", "Story · Medium: two stacks of past-tense cards that look alike; a real sentence arrives"),
 ("Mixing them makes", "home", "Story · CloseUp: the two stacks shuffled together; he has to pick each time"),
 ("It feels worse", "home", "Story · Medium: he picks slowly between the shuffled cards; a postcard of the gallery's grouped wall pinned above the desk"),
 ("It has limits", "home", "Story · Medium: on his desk a plain word list kept grouped; maths problems of two types mixed on a worksheet"),
 ("When two things keep", "home", "Story · Medium: he shuffles only the pair that trips him up"),
 ("Five. Sleep on it", "home", "Story · Medium (habit home angle): bold caps on the notepad: SLEEP ON IT"),
 ("The night before the flight, again", "home", "Story · Medium: the same bedroom, the phrasebook open on the bed; he closes it and turns off the lamp"),
 ("A night's rest", "attic", "Attic · Wide: the night shift: the day's boxes move from the pile at the hatch onto labelled shelves"),
 ("That's why the all-nighter", "attic", "Attic · Medium: at three a.m. everything sits at the top of the hatch, unsorted"),
 ("Learn, then sleep", "home", "Story · Medium: he sleeps; the phrasebook closed on the side table"),
 ("Here's what all five", "home", "Story · Wide: his flat on a Monday evening, the phone and a notebook"),
 ("On Monday", "home", "Story · Medium: he learns new phrases, closes the app, says them from memory"),
 ("On Wednesday", "home", "Story · Medium: he tries the phrases before looking; misses get a second go"),
 ("You mix in the older", "home", "Story · Medium: old and new phrase cards shuffled; he explains one to the cat; lamp off"),
 ("On Friday", "bus", "Story · Medium: on the bus, a quick mixed test on his phone"),
 ("Next week", "home", "Story · Insert: the wall calendar, the next mark a little further on"),
 ("Up in the attic, the new", "attic", "Attic · Wide: the week's boxes on labelled shelves, the paths wider"),
 ("It doesn't take more", "attic", "Attic · Wide, slow PullOut: the whole attic, paths worn between the shelves"),
 ("Months later", "cafe", "Story · Wide EyeLevel (the café home angle): same table, same afternoon light; the waiter steps up"),
 ("You hear the question", "cafe", "Story · CloseUp: his face; a short pause, then he answers"),
 ("The flame on your phone", "attic", "Attic · Wide: the SPANISH box on its labelled shelf, the path to it worn wide"),
 ("What you can pull out", "cafe", "Story · Wide: the café, the waiter writing, the afternoon going on"),
]
WHY = {"home": "his own flat: where the studying happens and the habits are tried",
       "cafe": "where the gap between studying and knowing shows: the cold open and the payoff",
       "attic": "inside his head: memory as the attic of his mind (the mechanism as a place)",
       "lab": "a study staged as a scene with people, never a chart", "gallery": "the painting study took place with paintings",
       "bus": "an ordinary in-between moment: a test fits anywhere"}
CH = {"Two hundred days": "Cold open", "Time to look inside": "Why you forget", "Rewind to the night": "The trap",
      "Here are five habits": "Habit 1: test yourself", "Two. Space it out": "Habit 2: space it out",
      "Three. Explain it": "Habit 3: explain it", "Four. Mix it up": "Habit 4: mix it up",
      "Five. Sleep on it": "Habit 5: sleep on it", "Here's what all five": "One ordinary week", "Months later": "End"}
FACT = {"Here's the strange part": ["F07", "F09"], "Watch what happens": ["F01"], "But dust isn't": ["F02"],
        "And here's the part": ["F03"], "One leading theory goes": ["F04"], "And that fading": ["F05"],
        "In that view, forgetting": ["F05"], "That feeling is the trap": ["F07"], "Back in the attic": ["F04", "F07"],
        "Hauling in a box": ["F05", "F06"], "Most people take": ["F08", "F09"], "Then there's the popular": ["F10"],
        "Here's the twist": ["F11"], "That's the price": ["F06"], "Close the phrasebook": ["F13"], "In one study, students": ["F12"],
        "In the attic, every pull": ["F13"], "Two things make it": ["F14", "F13"], "Close the book, pull": ["F13"],
        "Take the same hours": ["F15", "F07"], "Think of watering": ["F15"], "In the attic, it's the rope": ["F05", "F16"],
        "But wait too long": ["F16"], "Same hours, spread out": ["F15"], "On the windowsill": ["F17"],
        "Ask yourself why something": ["F17"], "A real listener": ["F18"], "Ask why, then": ["F17"],
        "Spanish has two past": ["F19"], "Mixing them makes": ["F19"], "It feels worse": ["F20", "F11"], "It has limits": ["F19"],
        "When two things keep": ["F19"], "A night's rest": ["F21"], "That's why the all-nighter": ["F21", "F07"],
        "Learn, then sleep": ["F21"], "On Monday": ["F13"], "On Wednesday": ["F16"], "You mix in the older": ["F19", "F17", "F21"],
        "On Friday": ["F13", "F19"], "Next week": ["F15"], "It doesn't take more": ["F15"]}
PAST = {"Maybe for you": "the viewer's own past studying", "Here's the strange part": "the viewer's own past studying",
        "Watch what happens": "a study told as what happened", "Most people take": "a study told as what happened",
        "Then there's the popular": "a study told as what happened", "Here's the twist": "a study told as what happened",
        "In one study, students": "a study told as what happened"}
WHEN = {"Two hundred days": "streak", "Then the holiday": "cafe_fail", "Rewind to the night": "flight_eve",
        "That feeling is the trap": "flight_eve", "Here are five habits": "practice", "One. Test yourself": "practice",
        "Close the phrasebook": "practice", "Two things make it": "practice", "Close the book, pull": "practice",
        "Two. Space it out": "practice", "Take the same hours": "practice", "Think of watering": "practice",
        "Same hours, spread out": "practice", "Three. Explain it": "practice", "On the windowsill": "practice",
        "A real listener": "practice", "Ask why, then": "practice", "Four. Mix it up": "practice",
        "Spanish has two past": "practice", "Mixing them makes": "practice", "When two things keep": "practice",
        "Five. Sleep on it": "practice", "The night before the flight, again": "flight_eve", "Learn, then sleep": "practice",
        "Here's what all five": "week_mon", "On Monday": "week_mon", "On Wednesday": "week_wed", "You mix in the older": "week_wed",
        "On Friday": "week_fri", "Next week": "week_next", "It doesn't take more": "week_next", "Months later": "cafe_return",
        "You hear the question": "cafe_return", "What you can pull out": "cafe_return"}
JUMP = {"Rewind to the night": "back: the night before the flight, told after the café to show the trap",
        "The night before the flight, again": "back: the same night replayed with the new habit (a what-if)"}
EXTRA = {
 "Then the holiday": ["{setup: cafe}", "{question: q1: why does what you study vanish when you need it, and how do you make it stay?}"],
 "Two hundred days": ["{setup: flame}"],
 "And that fading": ["{setup: rope}", "{persona: the mechanism as a picture you can hold}"],
 "In that view, forgetting": ["{persona: a dry reframe: forgetting as sorting}"],
 "That feeling is the trap": ["{persona: deadpan verdict on the feeling}"],
 "Then there's the popular": ["{persona: an honest limit, calm not mocking}"],
 "Here's the twist": ["{setup: gallery}"],
 "Close the phrasebook": ["{persona: dry advice in the moment}"],
 "In one study, students": ["{persona: the honest caveat: rereaders win at first}"],
 "Think of watering": ["{persona: a plain image from ordinary life}"],
 "But wait too long": ["{persona: an honest limit}"],
 "On the windowsill": ["{persona: dry: the stumble is the useful part}"],
 "A real listener": ["{persona: plain-spoken advice}"],
 "It feels worse": ["{payoff: gallery}", "{past_ok: a study told as what happened}", "{persona: deadpan: why people quit what works}"],
 "It has limits": ["{persona: an honest limit on the finding}"],
 "That's why the all-nighter": ["{persona: deadpan verdict on the all-nighter}"],
 "Learn, then sleep": ["{persona: plain-spoken rule}"],
 "On Monday": ["{persona: dry: no streak to protect}"],
 "It doesn't take more": ["{persona: plain-spoken verdict}"],
 "Months later": ["{payoff: cafe}"],
 "You hear the question": ["{payoff: rope}"],
 "The flame on your phone": ["{payoff: flame}"],
 "What you can pull out": ["{answer: q1}"],
}
CUT_OVER = 60   # words: a paragraph longer than this gets a @cut on a sentence start near its middle (S6: no angle over 25 s)

# ---- GUARD ----
errs = []
def idx(key):
    hits = [i for i, p in enumerate(P) if p.startswith(key)]
    if len(hits) != 1: errs.append(f'key "{key}" matches {len(hits)} paragraphs (must be 1)')
    return hits[0] if hits else None
plan = {}
for key, plate, view in PLAN:
    i = idx(key)
    if i is not None: plan[i] = (key, plate, view)
missing = [i + 1 for i in range(len(P)) if i not in plan]
if missing: errs.append(f"paragraphs without a PLAN row: {missing}")
for M in (CH, FACT, PAST, WHEN, JUMP, EXTRA):
    for key in M: idx(key)
if errs: print("GUARD FAILED, build/script_check.txt not written:\n  " + "\n  ".join(errs)); sys.exit(1)

def size(view):
    m = re.search(r"·\s*(Wide|Medium|CloseUp|Insert)", view)
    return {"Wide": "WIDE", "Medium": "MEDIUM"}.get(m.group(1), "CLOSE") if m else "WIDE"
def mid_cut(p):   # the sentence start nearest the middle, as a unique cut phrase of 3 words
    sents = [m.start() for m in re.finditer(r"(?<=[.?!:] )[A-Z]", p)]
    best = min(sents, key=lambda s: abs(len(p[:s].split()) - len(p.split()) / 2))
    words = p[best:].split()
    for n in range(3, 8):
        ph = " ".join(words[:n])
        if p.count(ph) == 1 and '"' not in ph: return ph
    raise SystemExit(f"no unique cut phrase in: {p[:60]}")

out = ["# Self-Education: TAGGED COPY, generated from script.txt by build/make_check_script.py. Do not edit; edit script.txt",
       "# (words) or build/make_check_script.py (tags, places, views).",
       "# VOICES: NARRATOR=fish_adrian_s3pro@1.12",
       "# NARRATOR: an unseen guide who talks to you about your own memory",
       "# PERSONA: calm, dark, deadpan, plain-spoken | lens: memory is an attic, and what you can find is what you know | moves: the mechanism before the evidence, an honest limit on every finding, a callback to the café and the rope | never: greets, lectures, claims more than the study shows, mocks the viewer, names an app",
       "# CAST: none=no named people",
       "# NAMES: Spanish, Monday, Wednesday, Friday",
       "# CAMERA: No TopDown (no top views, owner 7 Dec)",
       "# TARGET: 720-840", ""]
seen = set(); views = 0
for i, p in enumerate(P):
    key, plate, view = plan[i]
    if key in CH: out.append(f"# CHAPTER: {CH[key]}")
    out.append(f"= p{i+1:02d} | {plate} | {size(view)} | 3 | paragraph {i+1}")
    if plate not in seen: out.append(f"{{why: {WHY[plate]}}}"); seen.add(plate)
    out.append(f"{{when: {WHEN.get(key, 'frame')}}}")
    if key in JUMP: out.append(f"{{jump: {JUMP[key]}}}")
    if key in PAST: out.append(f"{{past_ok: {PAST[key]}}}")
    out += EXTRA.get(key, [])
    out.append(f"@angle: [{plate}_{i+1:02d}] {view}"); views += 1
    if len(p.split()) > CUT_OVER:
        ph = mid_cut(p); out.append(f'@cut "{ph}": [{plate}_{i+1:02d}b] the same place, a new angle on the next idea'); views += 1
    for f in FACT.get(key, []): out.append(f"{{fact: {f}}}")
    out.append(f"NARRATOR (calm): {p}"); out.append("")
(V / "build" / "script_check.txt").write_text("\n".join(out))
spoken = [l.split(": ", 1)[1] for l in out if l.startswith("NARRATOR (calm): ")]
assert spoken == P, "spoken lines differ from script.txt"
n = sum(len(p.split()) for p in P)
print(f"build/script_check.txt: {len(P)} paragraphs, {n} words (~{n/187:.1f} min at 187 wpm), {views} views")
