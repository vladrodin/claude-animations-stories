"""Sound map for the Knightsbridge animatic (18 Nov 2026). Copied from the Brink's-Mat plan (2D/Heists/vid1 (Brinks-Mat)/animatic/sfx_plan.py).
User rules: sounds ONLY for actions visible on screen, timed to the frame; no music; no "label landing" paper flicks (labels, tags and
captions stay silent); quiet ambience beds where a place has life; {serious} death/betrayal beats get no effects, only a soft bed.
Every time is an ANCHOR relative to a cut or a word (see mix_animatic.py), never an absolute time, so a re-voice keeps it in sync.
Offsets come from the drawing code in angles/*.js (e.g. a stamp lands at u = 0.5, a k4_drop lands 0.28 s after it starts).
A few actions in the code run on the global clock (ks_swing hammer cycles, photographers' flashes, the typewriter bell); their strike
times are worked out here from cuts.json and written as offsets into the cut, so re-running this file after a re-cut keeps them on the frame.
Writes sfx.json (read by mix_animatic.py) and sfx_plan.json (with section titles, for sound_map.py)."""
import json, math, pathlib, re
H = pathlib.Path(__file__).resolve().parent
D = json.load(open(H / "cuts.json")); CUTS, SHOTS, WORDS = D["cuts"], {s["id"]: s for s in D["shots"]}, D["words"]
EV = []
def E(at, sfx, gain, see, len=None, peak=False, **kw):
    """gain = dB relative to the narration (see mix_animatic.py). kw: src, fin, pan, rate"""
    e = {"at": at, "sfx": sfx, "gain": gain, "see": see, **kw}
    if len: e["len"] = round(len, 2)
    if peak: e["peak"] = True
    EV.append(e)
def B(name, frm, to, gain, see): EV.append({"bed": name, "from": frm, "to": to, "gain": gain, "see": see})
def S(title): EV.append({"section": title})

# ---------- helpers that read cuts.json (same rules as the page's ctxFor / c.w) ----------
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
def cut(shot, angle, n=1):
    """(start, end, anchor) of the n-th visit of SHOT:ANGLE"""
    i = [k for k, c in enumerate(CUTS) if c["shot"] == shot and c["angle"] == angle][n - 1]
    end = CUTS[i + 1]["t"] if i + 1 < len(CUTS) else D["duration"]
    return CUTS[i]["t"], end, f"cut:{shot}:{angle}" + (f"#{n}" if n > 1 else "")
def w(shot, word, frm=None):
    """time of the first word starting with WORD in SHOT at or after frm (c.w in the page)"""
    s = SHOTS[shot]; frm = s["start"] if frm is None else frm; k = norm(word)
    return next(t for x, t in WORDS if frm - 0.01 <= t <= s["end"] and norm(x).startswith(k))
def at(shot, angle, t_abs, n=1):
    """anchor for an absolute time t_abs written as an offset into the cut"""
    t0, _, a = cut(shot, angle, n); o = t_abs - t0
    return f"{a}{'+' if o >= 0 else '-'}{abs(o):.2f}"
def off(a, o): return f"{a}{'+' if o >= 0 else '-'}{abs(o):.2f}"
def strikes(t0, t1, P, ph):
    """ks_swing(t, ph, P) on the global clock: the head hits when (t + ph) % P == 0"""
    k = math.ceil((t0 + ph + 0.04) / P); out = []
    while k * P - ph < t1 - 0.04: out.append(k * P - ph); k += 1
    return out
def hammers(shot, angle, gang, n=1, sfx="metal-plate-drop", see="Sledgehammer hits a box door", **kw):
    """gang = [(P, ph, gain, kind)]; one clang per visible strike"""
    t0, t1, _ = cut(shot, angle, n); first = True
    for P, ph, g, kind in gang:
        for t in strikes(t0, t1, P, ph):
            E(at(shot, angle, t, n), sfx if kind == "hammer" else "metal-tool-drop", g, see if first else "(strike)", peak=True, **kw); first = False

# ======================================================================================================================
S("Cold open: the notice")
B("road-traffic", "shot:sign", "end:sign", -13, "Taxis and a red bus passing on the Knightsbridge street")
E("cut:sign:door_cu+0.45", "paper-slide", -9, "A hand smooths the tape on the notice", len=0.9)
E("cut:sign:sign_insert+0.0", "typewriter-old", -11, "The notice types itself on, word by word", len=0.7)
E(off("cut:sign:sign_insert", w("sign", "the", cut("sign", "sign_insert")[0]) - cut("sign", "sign_insert")[0]), "typewriter-old", -11, "(typing: THE SAFE DEPOSIT CENTRE IS CLOSED)", len=1.7, src=3.0)
E("word:sign:improvements", "typewriter-old", -9, "IMPROVEMENTS TO OUR SECURITY SYSTEM typed on", len=2.2, src=6.0)

S("Cold open: the hammers")
B("suspense-ambience", "shot:thuds", "cut:thuds:street_wide", -14, "Vault strip lights: low hum (library has no electric hum)")
G1 = [(1.0, 0.0, -5, "hammer"), (1.0, 0.45, -7, "hammer"), (1.0, 0.8, -10, "hammer")]   # k1_GANG, depth z 1.45 / 1.85 / 2.65
hammers("thuds", "vault_wide", G1)
for o in (0.45, 1.25, 2.05):   # thuds:box_cu: ks_swing(c.tc, 0.35, 0.8) on the cut clock
    E(f"cut:thuds:box_cu+{o}", "metal-plate-drop", -3, "Hammer head buckles the box door (close)" if o < 1 else "(hit)", peak=True)
    E(f"cut:thuds:box_cu+{o}", "impact-blow", -8, "(weight under the clang)", peak=True)
E("cut:thuds:box_cu+2.12", "metal-tool-drop", -5, "The door clatters open", peak=True)
hammers("thuds", "vault_wide", G1, n=2, see="Doors popping open down the aisle")
B("road-traffic", "cut:thuds:street_wide", "end:thuds", -13, "Sunday traffic outside Harrods")

S("Cold open: the front door")
B("wall-clock-tick", "shot:hook", "cut:hook:street_wide", -13, "Lobby wall clock")
E("cut:hook:door_in#2+0.02", "lock-tap", -6, "The door's soft click as it opens")
E("cut:hook:door_in#2+0.3", "footsteps-tunnel", -5, "Two pairs of polished shoes step in", len=1.7)
B("road-traffic", "cut:hook:street_wide", "end:hook", -13, "The quiet street")

S("Teaser: props on the desk")
E("cut:teaser:desk_top#2+0.0", "paper-slide", -8, "The case file slides in under the lamp")
E("word:teaser:robber-0.6", "typewriter-old", -10, "The end-card line types on the file tab", len=1.9)
E("cut:teaser:desk_top#3+0.0", "paper-slide", -8, "FINAL DEMAND bill slides in")
E("cut:teaser:desk_top#4+0.0", "paper-slide", -8, "Italian passport slides in")
E("cut:teaser:desk_top#5+0.0", "paper-slide", -8, "The typed notice slides in")
E("cut:teaser:print_card+0.0", "paper-slide", -8, "Fingerprint card slides in under the lamp")
E("cut:teaser:desk_top#6+0.05", "paper-page-big", -8, "The case file opens")
E("cut:teaser:desk_top#7+0.0", "paper-slide", -9, "Paper shopfront model slides in")
E("cut:teaser:desk_top#8+0.0", "paper-slide", -9, "The notice slides back under the lamp")

# ======================================================================================================================
S("Act I: what a safe deposit centre is")
B("suspense-ambience", "shot:what_is", "cut:what_is:map_london", -14, "Vault hum")
E("cut:what_is:vault_wide+0.0", "footsteps-tunnel", -9, "A customer walks in down the aisle", len=4.2)
E("cut:what_is:box_cu+0.42", "key-single", -6, "Two keys go into the box door")
E("cut:what_is:box_cu+1.1", "lock-tap", -6, "Both keys turn: click")
E("cut:what_is:box_cu+1.2", "lock-tap", -9, "(second click)")
E("cut:what_is:box_cu#2+0.1", "keys-moving", -8, "The customer pockets his key", len=0.6)
E("cut:what_is:booth+0.35", "short-wind-swoosh", -9, "Booth curtain drawn across (no curtain-ring sound in the library)", len=0.6)
for i in range(3): E(f"cut:what_is:map_london+{0.3 + i * 0.45:.2f}", "pop-bubble", -9, "Vault icons pop up: Belgravia, Knightsbridge, Park Lane" if i == 0 else "(icon)")
for i in range(11): E(f"word:what_is:wave+{i * 0.28:.2f}", "pop-bubble", -10, "A wave of new centres pops up across the map" if i == 0 else "(icon)")
E("word:what_is:park", "sparkle-magic", -10, "The Park Lane icon lights up", len=1.2)

S("Act I: the usual way in")
for shot_angle, n, g in (("cutaway_cu", 1, -10), ("cutaway_cu", 2, -6)):
    t0, t1, _ = cut("usual_way", shot_angle, n); k = math.ceil((t0 * 6 - math.pi / 2) / (2 * math.pi))
    while (math.pi / 2 + 2 * math.pi * k) / 6 < t1 - 0.1:   # the shovel's sin(t*6) stroke
        E(at("usual_way", shot_angle, (math.pi / 2 + 2 * math.pi * k) / 6, n), "shovel-stab", g, "A shovel stroke at the tunnel's end", peak=True); k += 1
E("cut:usual_way:desk_top#2+0.05", "debris-fall", -7, "The tunnel breaks into the strongroom", len=1.2)
for i, o in enumerate((0.5, 0.8, 1.1)): E(f"cut:usual_way:desk_top#2+{o}", "pop-explainer", -9, "Tiny boxes pop open" if i == 0 else "(box)")

S("Act I: the shop opposite Harrods")
B("road-traffic", "shot:latif_open", "cut:latif_open:desk_top", -13, "Taxis passing the frontage")
E("cut:latif_open:street_wide+0.6", "camera-servo", -9, "The fitter drills the new sign up (no drill in the library)", len=2.5)
E("word:latif_open:family-0.4", "paper-slide", -8, "FAMILY loan paper slides in")
E("word:latif_open:family+0.2", "pen-signing", -8, "The pen signs it", len=0.7)
E("word:latif_open:bank-0.4", "paper-slide", -8, "BANK loan paper slides in")
E("word:latif_open:bank+0.2", "pen-signing", -8, "The pen signs it", len=0.7)

S("Act I: empty boxes")
B("suspense-ambience", "shot:empty", "cut:empty:desk_top", -14, "Vault hum")
E("word:empty:four", "slot-machine-wheel", -9, "Counter rolls up to 4,000 boxes", len=1.2)
for i, o in enumerate((0.05, 0.6, 1.2)): E(f"cut:empty:vault_high#2+{o}", "light-switch", -8, "A few doors light up as rented" if i == 0 else "(light)", fin=0)   # the click is in the first 10 ms: no fade-in
E("cut:empty:vault_high#2+0.35", "pop-bubble", -10, "'Quiet day.' bubble")
E("cut:empty:box_cu+0.0", "light-switch", -7, "One door lights up: RENTED", fin=0)
E("cut:empty:desk_top+0.0", "slot-machine-wheel", -9, "Counter rolls to 3,200", len=1.0)
E("word:empty:earning", "coin-slide", -8, "A £1 coin rolls to the desk edge", len=2.0)
E("word:empty:earning+2.3", "coins-clink", -9, "...and drops off")

S("Act I: the debt")
B("wall-clock-tick", "shot:debt", "end:debt", -13, "Office clock ticking")
E("cut:debt:office_mid+0.0", "keyboard-typing", -7, "Latif taps the calculator", len=1.6)
E("cut:debt:desk_top+0.0", "typewriter-old", -9, "Calculator printer chatters out the tape", len=2.0, src=8.0)
E("word:debt:twelve", "papers-moving", -10, "Twelve paper houses line up", len=1.5)
E("word:debt:spends+0.22", "metal-plate-drop", -5, "The OUT pan crashes down", peak=True)
for i in range(7): E(f"cut:debt:intray_cu+{0.15 + i * 0.32 + 0.26:.2f}", "paper-slide", -7, "Envelopes drop into the in-tray" if i == 0 else "(envelope)", len=0.35)

# ======================================================================================================================
S("Act II: Ascoli")
B("birds-singing", "shot:ascoli", "end:godfather", -13, "Swallows over the square")
E("cut:ascoli:square_wide+0.2", "church-bell-hit", -7, "The bell tower: one bell", len=4.0)
E("cut:ascoli:square_wide+0.0", "truck-driving", -9, "The scooter crosses right to left", len=2.5, rate=1.6, pan=[0.8, -0.4], fin=0.3)
E("cut:ascoli:square_wide#2+0.0", "truck-driving", -11, "(the scooter far below)", len=3.3, rate=1.6, pan=[0.3, -0.3], fin=0.3)
E("cut:ascoli:square_wide#3+0.0", "truck-driving", -9, "The scooter weaves off between the houses", len=2.1, rate=1.6, pan=[0.1, -0.8])
for i in range(3): E(f"cut:godfather:paper_cu+{i * 0.225:.3f}", "marker-line", -9, "The words circled in red" if i == 0 else "(circle)", len=0.3)
E("cut:godfather:cafe_mid#3+1.9", "coins-clink", -9, "The waiter sets a coffee on the table (no cup sound in the library)", len=0.4)
E("cut:godfather:police_car+0.0", "truck-driving", -9, "Police car crawls past the cafe", len=2.4, rate=0.85, pan=[-0.7, 0.0], fin=0.3)

S("Act II: fled to London")
E("word:fled:convicted", "pop-hard", -9, "Prison icon pops up over Italy")
E("word:fled:let+0.2", "creak-door-wind", -7, "The little prison door swings open", len=0.8)
E("word:fled:never", "marker-line", -9, "Dotted line runs to London", len=1.2)
E("word:fled:fifty", "papers-moving", -7, "57 tiny case files stack up over Italy", len=1.3)
E("word:fled:france", "pop-bubble", -9, "'?' over France")
E("word:fled:belgium", "pop-bubble", -9, "'?' over Belgium")
E("word:fled:london", "sparkle-arcade", -10, "The figure reaches London: a star")

S("Act II: London life")
B("tavern-crowd", "shot:london_life", "cut:london_life:viccei_cu", -14, "Party chatter at the doorway")
E("cut:london_life:party_door+0.6", "footsteps-tunnel", -10, "He walks from the car to the party door", len=2.2)
E("word:london_life:parties", "pop-hard", -5, "A cork pops", peak=True)
E("word:london_life:fast+0.0", "door-hard-shut", -5, "The car door slams", peak=True)
for o in (0.25, 1.05, 1.6): E(f"cut:london_life:viccei_cu+{o}", "camera-shutter", -6, "Flashbulb goes off" if o < 1 else "(flash)", peak=True)

S("Act II: the car phone")
B("rain-light-loop", "shot:phone", "cut:phone:squad_board", -12, "Drizzle on the night street")
B("office-ambience", "cut:phone:squad_board", "cut:phone:street_night#2", -12, "Scotland Yard office")
B("rain-light-loop", "cut:phone:street_night#2", "end:phone", -12, "Drizzle")
E("cut:phone:squad_board+0.65", "paper-slide", -8, "Telex from Italy lands on the desk")
E("cut:phone:street_night#2+0.0", "truck-driving", -8, "Police car pulls in behind his car", len=0.8, pan=[-0.8, -0.3], fin=0.1)
E("cut:phone:radio_cu+0.1", "radio-static", -7, "Officer speaks into his radio: crackle", len=1.2)
E("cut:phone:car_far+0.03", "lock-tap", -6, "Far-side passenger door clicks open")
E("cut:phone:street_night#4+0.0", "footsteps-tunnel", -5, "He sprints off screen right", len=1.0, rate=1.5, pan=[0.3, 0.9])

S("Act II: the second branch")
E("cut:branch:desk_top+0.0", "paper-slide", -8, "KNIGHTSBRIDGE card slides in")
E("word:branch:second", "paper-slide", -8, "NORTH LONDON BRANCH card slides in")
E("word:branch:viccei+0.42", "key-single", -6, "A tiny box key lands on the card", peak=True)

S("Act II: a way out")
B("wall-clock-tick", "shot:way_out", "cut:way_out:vault_high", -13, "Office clock after hours")
E("cut:way_out:office_mid+2.55", "wood-hard-hit", -9, "Viccei taps the bills")
E("cut:way_out:viccei_cu+0.2", "keys-moving", -9, "Ferrari key ring spins on his finger", len=1.2)
E("cut:way_out:desk_top+0.0", "pen-writing", -8, "The pencil writes, then stops mid-sum", len=0.5)
B("suspense-ambience", "cut:way_out:vault_high", "cut:way_out:latif_cu", -14, "Vault hum")
B("wall-clock-tick", "cut:way_out:latif_cu", "end:way_out", -11, "Office clock")
E("cut:way_out:latif_cu+0.2", "keys-moving", -7, "The ring of keys in Latif's hand", len=1.2)

S("Act II: the insurance")
E("word:insurance:three-0.1", "marker-line", -8, "One million crossed out", len=0.5)
E("word:insurance:three+0.35", "pen-writing", -7, "Three and a half million written in", len=1.4)
E("word:insurance:robbery+0.3", "marker-line", -7, "A tick by ROBBERY", len=0.4)
E("cut:insurance:desk_top#2+0.65", "wood-hard-hit", -10, "The pen laid down by the policy")

S("Act II: studying the centre")
B("suspense-ambience", "shot:study", "cut:study:street_wide", -12, "Vault hum")
E("cut:study:vault_wide+0.0", "footsteps-tunnel", -9, "Viccei walks the aisle with his box", len=2.7)
E(off("cut:study:vault_wide", max(0.15, w("study", "rents") - cut("study", "vault_wide")[0] + 0.2)), "pop-bubble", -10, "'Your box, sir.' bubble")
B("wall-clock-tick", "cut:study:street_wide", "end:study", -13, "Lobby clock")
E("cut:study:street_wide+0.0", "footsteps-tunnel", -11, "He walks in from the street door", len=2.2)
E("cut:study:street_wide+2.15", "lock-tap", -8, "The street door clicks shut behind him")
E("cut:study:lobby_wide+0.0", "footsteps-tunnel", -11, "He crosses the lobby", len=3.0)
E("cut:study:monitor_cu+0.0", "radio-static", -9, "The monitor hisses static", len=2.3)

S("Act II: the gang")
for wd, see in (("puts", "CUSTOMER cards slide onto the floor plan"), ("gang", "GANG cards slide into the vault"), ("plan", "GUARD card slides in"), ("owner", "OWNER card slides behind the desk")):
    E(f"word:gang:{wd}", "paper-slide", -9, see)
E("word:gang:call", "marker-line", -7, "Red cross over the alarm", len=0.5)
E("word:gang:sunday-0.45", "paper-page-big", -7, "Calendar page turns to SUNDAY 12")

# ======================================================================================================================
S("Act III: Sunday")
B("road-traffic", "shot:sunday_street", "end:sunday_street", -14, "Quiet Sunday traffic")
B("wall-clock-tick", "shot:on_duty", "cut:contrast:split", -13, "Lobby wall clock")
E("cut:on_duty:guards_cu+0.3", "pop-bubble", -10, "'Morning.' bubble")
E("cut:on_duty:latif_cu+0.0", "papers-moving", -10, "Latif shuffles papers", len=0.5)
E("cut:on_duty:latif_cu+1.3", "papers-moving", -10, "(shuffles again)", len=0.5)
E("word:customers:door-0.15", "lock-tap", -6, "The door clicks open")
E("word:customers:door+0.35", "footsteps-tunnel", -6, "Two men step in on the carpet", len=1.4)
E("cut:customers:lobby_wide+0.0", "footsteps-tunnel", -6, "They walk in, left to right", len=1.7)
E("cut:customers:lobby_wide+0.25", "pop-bubble", -10, "'Right this way.' bubble")
E("cut:customers:squad_board+0.3", "metal-tap-pin", -8, "WANTED photo pinned to the board")
E("cut:customers:door_in#2+0.0", "footsteps-tunnel", -5, "Two figures stepping in", len=1.7)
E("cut:contrast:split#2+0.0", "camera-shutter", -6, "Camera-flash wipe between the halves", peak=True)

S("Act III: the guns (serious)")
B("wall-clock-tick", "shot:guns", "end:victim", -12, "Lobby clock (tension)")
E("word:guns:guns", "handgun-click", -3, "The visitors produce pistols", peak=True)
E("word:guns:guns+0.12", "handgun-click", -6, "(second pistol)", peak=True)
E("word:guns:guns+0.55", "coins-clink", -7, "A mug tips over on the desk (no mug sound in the library)", len=0.5)
E("cut:guns:guard_cu+0.0", "liquid-pour", -8, "Tea spills from the rolling mug", len=1.4, src=2.0, fin=0.2)

S("Act III: the back room")
E("cut:victim:lobby_wide+0.0", "footsteps-tunnel", -11, "Guards marched to the back room", len=2.0)
E("cut:victim:backroom_door+0.5", "door-hard-shut", -4, "The back-room door shuts", peak=True)
E("cut:victim:backroom_door+0.78", "keys-lock-door", -5, "A key turns in the lock", len=1.0)
E("word:victim:stops+0.4", "keys-moving", -6, "Latif lowers his hands and picks up the keys", len=1.0)

S("Act III: the polite sign")
B("road-traffic", "shot:sign_up", "end:sign_up", -13, "Street traffic")
E("cut:sign_up:door_cu+0.25", "short-wind-swoosh", -9, "OPEN sign flips round to CLOSED", len=0.5)
E("word:sign_up:door-0.1", "paper-slide", -8, "Hand smooths the notice onto the glass (no tape-tear sound in the library)", len=0.7)
B("wall-clock-tick", "shot:fake_guard", "end:fake_guard", -13, "Lobby clock")

S("Act III: in the vault")
B("suspense-ambience", "shot:helps", "end:bags", -14, "Vault hum")
E("cut:helps:vault_wide+0.0", "footsteps-tunnel", -10, "Latif walks the aisle with the torch", len=4.0)
hammers("helps", "vault_wide", [(1.1, 0.0, -10, "hammer"), (1.1, 0.5, -11, "hammer")], see="Two far gang members swinging behind him")
for wd in ("gang", "customers"):
    E(f"word:helps:{wd}+0.25", "metal-tool-drop", -7, "A box door clatters open in the torch beam", peak=True)
G3 = [(1.1, 0.0, -7, "hammer"), (1.1, 0.4, -9, "hammer"), (1.6, 0.75, -9, "bar")]   # k3_vaultGang: hammer z1.75, hammer z2.6, crowbar z2.05
hammers("vault_work", "vault_wide", G3, see="The gang works down the aisle")
E("cut:vault_work:box_cu+0.3", "creak-door-wind", -8, "Crowbar strains the door", len=1.2, src=0.9)
E("cut:vault_work:box_cu+1.6", "metal-tool-drop", -4, "The door pops open", peak=True)
hammers("vault_work", "vault_high", [(1.1, 0.0, -8, "hammer"), (1.1, 0.4, -10, "hammer"), (1.6, 0.75, -10, "bar")], see="Doors hanging open in a line")
E("cut:contents:box_top+0.5", "metal-sliding-door", -9, "Box lid lifts", len=0.6)
E("cut:contents:box_top#2+0.1", "sparkle-arcade", -9, "Bundles of banknotes revealed")
E("cut:contents:box_top#2+0.05", "pop-bubble", -10, "'Next.' bubble")
E("cut:contents:box_top#3+0.1", "sparkle-magic", -9, "A necklace glitters", len=1.2)
E("cut:contents:box_top#4+0.1", "sparkle-arcade", -9, "A small gold bar")
E("cut:contents:vault_high+0.0", "slot-machine-wheel", -10, "Counter ticks up to 120 boxes", len=1.0)
hammers("contents", "vault_high", [(1.1, 0.0, -10, "hammer"), (1.1, 0.4, -11, "hammer"), (1.6, 0.75, -11, "bar")], see="(the gang still at work)")

S("Act III: didn't anyone hear?")
B("road-traffic", "shot:noise", "cut:noise:alarm_cu", -13, "Street traffic")
for wd, o in (("sledgehammers", 0.1), ("time", -0.3)):
    E(f"word:noise:{wd}{'+' if o >= 0 else '-'}{abs(o)}", "metal-plate-drop", -9, "A muffled clang: the door and notice rattle", peak=True, rate=0.75)
E("cut:noise:door_cu+0.8", "metal-plate-drop", -8, "A clang behind the glass: the door shakes", peak=True, rate=0.75)
hammers("noise", "alarm_cu", [(1.1, 0.2, -10, "hammer")], see="The hammer's shadow swings past the silent alarm")
B("wall-clock-tick", "cut:noise:clock_cu", "end:noise", -9, "The lobby clock's second hand")
E("cut:bags:bag_cu+0.1", "rewind-tape-fast", -8, "Tape measure snaps out along the bag", len=0.45)
E("word:bags:four-0.15", "rewind-tape-fast", -6, "Tape measure up the side", len=0.8)

S("Act III: gone")
B("wall-clock-tick", "shot:gone", "cut:gone:vault_wide", -11, "Lobby clock")
E("cut:gone:door_in+0.0", "police-siren-uk", -9, "Siren outside cuts off as the door opens", len=1.0)
E("cut:gone:door_in+0.1", "lock-tap", -7, "The door clicks open")
E("cut:gone:door_in+0.5", "footsteps-tunnel", -9, "Officers step in", len=1.1)
B("suspense-ambience", "cut:gone:vault_wide", "cut:gone:latif_cu", -14, "Vault hum")
E("cut:ealing:desk_top+0.0", "paper-page-big", -7, "The newspaper page turns")

# ======================================================================================================================
S("Act IV: the first reports")
B("typewriter-old", "shot:first_reports", "cut:first_reports:wire_cu#4+4.2", -11, "The teleprinter chattering out the wire (typewriter stands in for a teleprinter)")
E("cut:first_reports:desk_top#2+0.15", "paper-slide", -8, "Latif's photo slides in")
E("word:first_reports:latif", "sparkle-arcade", -10, "A gold star lands on his photo")
E("cut:first_reports:desk_top#3+0.3", "sparkle-arcade", -10, "The gold star glints")
E("word:ledger:nobody+0.05", "pen-writing", -6, "The pen writes a large question mark", len=0.95)

S("Act IV: the secret boxes")
B("suspense-ambience", "shot:secret", "cut:secret:street_wide", -14, "Vault hum")
E("cut:secret:vault_wide+0.0", "footsteps-tunnel", -11, "A worried box holder walks in", len=2.4)
B("road-traffic", "cut:secret:street_wide", "cut:secret:desk_top", -13, "Street outside the centre")
E("cut:secret:street_wide+0.9", "pop-bubble", -10, "'What was in yours?' bubble")
E("cut:secret:desk_top+0.1", "typewriter-old", -9, "The wire types on: HIDING MONEY FROM THE TAXMAN", len=1.8)
E("word:secret:believed", "marker-line", -9, "The line is highlighted", len=0.7)
B("suspense-ambience", "cut:secret:box_cu#2", "cut:secret:ledger_cu", -11, "Vault hum")

S("Act IV: the estimates")
E("cut:estimates:desk_top+0.4", "paper-slide", -7, "POLICE tag lands", len=0.5)
E(at("estimates", "tag_cu", 517.25 + 0.12, 2), "paper-slide", -7, "VICCEI tag lands", len=0.5)
E(at("estimates", "tag_cu", 518.94 + 0.12, 3), "paper-slide", -7, "PROSECUTION tag lands", len=0.5)
E("word:estimates:seven-0.1", "papers-moving", -10, "A street of paper houses unrolls", len=2.2)
E("cut:estimates:desk_top#3+0.0", "paper-slide", -9, "The tags swap places", len=0.9)
E(at("valuers", "desk_top", 527.52), "coins-handling", -7, "Recovered jewellery slides into the lamplight", len=1.1)
E(at("valuers", "card_cu", 532.03 + 0.28), "paper-page-big", -8, "AUCTION card slaps down", peak=True)
E("word:valuers:multiply+0.43", "paper-page-big", -7, "x3 card slaps on top", peak=True)
E("word:valuers:owners-0.2", "papers-moving", -9, "OWNERS' CLAIMS card unrolls off the desk", len=1.8)
E("cut:brinksmat:bar_cu+0.85", "metal-tool-drop", -8, "The HEATHROW 1983 bar slides in and stops", peak=True)
E("cut:brinksmat:desk_top+0.0", "creak-door-wind", -9, "The scales tip, creaking", len=0.7, src=0.9, rate=1.2)
E("cut:brinksmat:desk_top#2+0.0", "creak-door-wind", -10, "The scales keep wobbling", len=1.3, src=1.6, rate=1.2)

S("Act IV: the judge's figure")
B("crowd-talking", "shot:judge_figure", "cut:judge_figure:sheet_cu", -13, "Court murmur")
E("word:judge_figure:but-0.1", "paper-slide", -8, "The judge pushes the £40m tag aside", len=0.9)
for i in range(4): E(f"cut:judge_figure:sheet_cu+{0.2 + i * 0.45:.2f}", "marker-line", -9, "Each sum crossed out" if i == 0 else "(cross-out)", len=0.3)
E("word:judge_figure:incapable+0.25", "stamp-thud", -5, "INCAPABLE OF ASCERTAINING stamped", peak=True)
B("suspense-ambience", "cut:judge_figure:vault_wide", "end:unlawful", -14, "Vault hum")
E("cut:judge_figure:vault_wide+2.45", "paper-slide", -8, "The blank receipt settles on the floor", len=0.4)
E("cut:unlawful:vault_wide+0.5", "footsteps-tunnel", -8, "The hat figure leaves up the stairs, fading", len=3.4)

S("Act IV: biggest heist")
for i in range(3): E(at("biggest", "desk_top", 575.72 + i * 0.7 + 0.28, 1 + (575.72 + i * 0.7 >= cut("biggest", "desk_top", 2)[0])), "paper-page-big", -7, "Newspapers land on the desk" if i == 0 else "(paper)", peak=True)
E(at("biggest", "desk_top", 577.93 + 0.5, 2), "paper-slide", -8, "News-wire strip lands", len=0.5)
E("cut:biggest:desk_top#3+0.0", "papers-moving", -9, "The papers slide aside", len=0.7)
B("office-ambience", "cut:biggest:squad_board", "end:biggest", -14, "Flying Squad office")
E("cut:recap:desk_top#4+0.05", "paper-slide", -9, "The empty SUSPECTS card laid down")

# ======================================================================================================================
S("Act V: Operation Crest")
B("office-ambience", "shot:crest", "end:silence", -14, "Flying Squad office")
E("cut:crest:squad_wide+0.0", "phone-old-ring", -9, "The phone on the right desk ringing", len=2.2)
E("cut:crest:stamp_cu+0.45", "stamp-thud", -3, "OPERATION CREST stamped", peak=True)
E("cut:crest:squad_wide#2+0.0", "footsteps-tunnel", -11, "A detective walks to the board", len=1.2)
E("cut:crest:squad_wide#2+1.4", "metal-tap-pin", -8, "He pins the photo of the door")
E("word:crest:operation+0.35", "paper-page-big", -7, "The new folder lands beside the dusty one", peak=True)
E("cut:silence:squad_board+0.2", "papers-moving", -10, "Calendar pages flip through two weeks", len=2.8)
E("cut:silence:phone_cu+0.3", "pop-bubble", -10, "'Anything?' bubble")
E("cut:silence:board_cu+0.45", "metal-tap-pin", -8, "INSIDE HELP? card pinned")
E("cut:silence:board_cu+0.2", "pop-bubble", -10, "'Nothing.' bubble")
E("cut:silence:board_cu#2+0.45", "metal-tap-pin", -8, "Latif's photo pinned up as WITNESS")
E("word:silence:model", "sparkle-arcade", -10, "Gold star on his photo")

S("Act V: the guesses")
E("cut:guesses:desk_top+0.1", "paper-page-big", -8, "The Operation Crest file opens: LEADS, none")
for i in range(2): E(f"cut:guesses:desk_top#2+{(i + 0.7) * 0.55:.2f}", "paper-page-big", -7, "Headlines land one after another" if i == 0 else "(headline)", peak=True)
E("word:guesses:sunday+0.35", "paper-page-big", -7, "The big-headline paper lands", peak=True)
E("cut:guesses:desk_top#4+0.3", "papers-moving", -9, "Calendar flips 1987 to 1989", len=1.4)
E("word:guesses:damages", "paper-slide", -9, "Damages cash slides in", len=0.5)
E("cut:guesses:stamp_cu+0.5", "stamp-thud", -3, "WHOLLY UNFOUNDED stamped", peak=True)

S("Act V: one fingerprint")
B("suspense-ambience", "shot:print", "end:print", -14, "Vault hum")
E("cut:print:box_cu+0.0", "papers-moving", -11, "Brush dusting the door (no brush sound in the library)", len=1.5)
E("word:print:fingerprint", "sparkle-magic", -7, "The fingerprint appears", len=1.4)
B("office-ambience", "shot:match", "cut:match:card_cu", -14, "Squad office")
E("cut:match:squad_wide+0.4", "papers-moving", -10, "Ten days of cards flicked through", len=3.2)
E("cut:match:card_cu+0.0", "paper-slide", -9, "The Italian print slides alongside")
E("word:match:match", "correct-ding", -7, "The prints line up and glow: MATCH")
E("cut:match:card_cu#2+0.6", "paper-slide", -9, "The card slides out of the envelope", len=1.2)
E("cut:match:card_cu#3+0.0", "metal-sliding-door", -7, "The dusty ITALY drawer slides shut", len=0.9)
E("cut:match:card_cu#3+0.85", "door-hard-shut", -9, "(drawer bangs home)", peak=True)

S("Act V: Whites Hotel and the Ferrari")
B("road-traffic", "shot:hotel", "cut:hotel:board_cu", -14, "Bayswater street")
B("road-traffic", "cut:hotel:hotel_wide#2", "end:ferrari", -14, "Bayswater street")
E("cut:hotel:hotel_wide#2+0.3", "papers-moving", -9, "Newspaper lowers in the parked car's window", len=0.9)
t0, t1, _ = cut("ferrari", "ferrari_low")
for k, o in enumerate(o for o in (1.0 + j / 3 for j in range(20)) if o < t1 - t0 - 0.1):
    E(f"cut:ferrari:ferrari_low+{o:.2f}", "wood-hard-hit", -9 if k == 0 else -11, "Viccei pats the roof" if k == 0 else "(pat)")
E("word:ferrari:wheels", "pop-bubble", -9, "The paper houses get wheels")
E("cut:ferrari:ferrari_low#2+0.1", "keys-moving", -9, "Key ring spinning", len=1.4)
B("jet-airport", "shot:colombia", "end:colombia", -15, "The plane idling on the map (airport hum)")
E("word:colombia:flight", "marker-line", -9, "Route drawn to Colombia", len=1.0)
for j in range(1, 7): E(f"cut:colombia:map_london+{0.2 + j * 1.8 / 7:.2f}", "paper-page-big", -9, "Calendar flips: seven days" if j == 1 else "(page)")

S("Act V: rammed")
B("road-traffic", "shot:rammed", "cut:rammed:boot_cu", -13, "The road outside the hotel")
E("cut:rammed:hotel_road+0.2", "car-engine-start", -7, "The Ferrari starts", len=1.0)
E("cut:rammed:hotel_road+0.6", "truck-accelerates", -7, "...and pulls out from the kerb", len=1.9, rate=1.25)
E("cut:rammed:hotel_road+1.9", "police-siren-uk", -9, "Blue light flashing in", len=0.6, fin=0.1)
E("word:rammed:ram-0.6", "truck-accelerates", -7, "The police car closes in", len=0.6, rate=1.3)
E("word:rammed:ram", "impact-big", -2, "The bumpers meet: crunch (no tyre screech in the library)", peak=True, len=1.5)
E("word:rammed:ram+0.03", "glass-break-hammer", -8, "(the wing crumples)", peak=True)
E("cut:rammed:boot_cu+0.1", "coins-clink", -8, "Necklaces spill from the bag")
E("cut:rammed:squad_int+0.0", "paper-slide", -7, "Charge sheet slid across the table", len=0.9)
E("word:rammed:robbery", "typewriter-old", -10, "ROBBERY typed", len=0.5)
E("word:rammed:firearms", "typewriter-old", -8, "FIREARMS typed", len=1.0, src=4.0)

S("Act V: the haul on show")
B("crowd-talking", "shot:haul", "end:haul", -15, "Press room murmur")
for shot_angle, P, phs, g in (("table_mid", 1.6, (0.0, 0.7), -6), ("cash_cu", 1.3, (0.0,), -8), ("necklace_cu", 1.1, (0.0,), -8), ("pistol_cu", 1.4, (0.0,), -8)):
    first = True
    for ph in phs:
        for t in strikes(*cut("haul", shot_angle)[:2], P, ph):
            E(at("haul", shot_angle, t + 0.02), "camera-shutter", g, "Press flash goes off" if first else "(flash)", peak=True); first = False
for k in range(4): E(f"cut:haul:cash_cu+{0.5 * (1 + 0.3 * k):.2f}", "wood-hard-hit", -9, "Cash stacks drop onto the table" if k == 0 else "(stack)")
E("cut:haul:necklace_cu+0.8", "sparkle-arcade", -9, "Necklace lifted into the light")
B("pen-writing", "shot:game", "cut:game:quote_card", -11, "The detective's pen scratching")
E("cut:game:quote_card+0.3", "typewriter-old", -9, "The quote types on", len=1.6)

S("Act V: paid")
E("cut:paid:desk_top+0.0", "paper-slide", -8, "Fat envelopes slide out of the sack", len=1.2)
for k in range(3): E(f"word:paid:hundred+{0.175 + k * 0.21:.2f}", "stamp-thud", -5, "£100,000 stamped on each envelope" if k == 0 else "(stamp)", peak=True)
for j in range(1, 10): E(f"cut:paid:desk_top#3+{0.6 + j * 1.2 / 9:.2f}", "pop-bubble", -10, "Pay packets multiply into ten" if j == 1 else "(packet)")
E("cut:brixton:prison_room#2+0.0", "footsteps-tunnel", -9, "Italian judges walk in with briefcases", len=2.6)

S("Act V: Latif turned over")
E("word:latif_dock:helpful", "metal-tap-pin", -8, "Pin pulled: the gold star falls off")
E(off("word:latif_dock:by", 0.1), "paper-slide", -9, "The card is turned over", len=1.2)
E("cut:latif_dock:board_cu#2+0.0", "metal-tap-pin", -8, "Card pinned up: DEFENDANT, string to Viccei")

# ======================================================================================================================
S("Act VI: the trial")
B("crowd-talking", "shot:bailey", "cut:bailey:calendar_cu", -13, "Old Bailey murmur")
t0 = cut("bailey", "bailey_wide")[0]
for d in range(2, 10): E(f"cut:bailey:bailey_wide+{0.6 + (d - 1) / 8 * 3.7:.2f}", "paper-page-big", -9, "Trial calendar flips day by day" if d == 2 else "(page)")
E("cut:bailey:calendar_cu+0.0", "papers-moving", -8, "Calendar flips fast to day 46", len=1.05)
B("crowd-talking", "cut:bailey:dock_cu", "cut:defence:desk_top", -13, "Court murmur")
E("word:defence:soldier-0.2", "paper-slide", -9, "A FORMER SOLDIER card")
E("word:defence:businessman-0.2", "paper-slide", -9, "A BUSINESSMAN card")
E("word:defence:maps-0.4", "paper-slide", -8, "Floor plan slides in")
E("word:defence:centre", "marker-line", -10, "Route drawn across the plan", len=1.6)
E("word:defence:instructions-0.5", "paper-slide", -9, "GUARDS instruction sheet slides in")
B("crowd-talking", "cut:defence:witness_box#2", "end:defence", -13, "Court murmur")
t0 = w("defence2", "everyone") + 0.5; t1 = w("defence2", "it", w("defence2", "on")) + 0.2
for i in range(5): E(off("word:defence2:everyone", 0.5 + i * (t1 - t0) / 5 + 0.15), "paper-slide", -7, "Staff cards flip to IN ON IT" if i == 0 else "(card)", len=0.35)
E("word:defence2:inflated-0.2", "papers-moving", -9, "Claim forms flutter down", len=2.9)
E("word:defence2:happy+0.15", "stamp-thud", -5, "PAID stamped", peak=True)
B("crowd-talking", "cut:defence2:juror_cu", "end:defence2", -11, "Court murmur")

S("Act VI: confessed")
B("crowd-talking", "shot:confessed", "cut:confessed:files_cu", -13, "Court murmur")
t0, t1, _ = cut("confessed", "witness_box"); k = math.ceil((t0 * 9 - math.pi / 2) / (2 * math.pi))
while (math.pi / 2 + 2 * math.pi * k) / 9 < t1 - 0.05:
    E(at("confessed", "witness_box", (math.pi / 2 + 2 * math.pi * k) / 9), "wood-hard-hit", -8, "Counsel taps the stack of files"); k += 1
E("word:confessed:five-0.1", "papers-moving", -9, "Five bank-raid files pop up", len=0.8)
E("cut:confessed:squad_int+0.0", "pen-writing", -8, "A detective writing fast", len=1.5)
B("crowd-talking", "cut:confessed:witness_box#2", "end:confessed", -15, "Court murmur")
B("crowd-talking", "shot:latif_def", "end:latif_def", -15, "Court murmur")
E("cut:latif_def:bailey_wide+0.3", "crowd-talking", -9, "A murmur in the gallery as the barrister speaks", len=2.6, src=10.0, fin=0.4)
E("cut:latif_def:desk_top+0.0", "pen-writing", -9, "The sketch artist's pencil", len=3.4)

S("Act VI: the witness (serious: soft)")
B("crowd-talking", "shot:witness", "end:witness", -14, "Court murmur, low")
E("cut:witness:bailey_wide+0.4", "footsteps-tunnel", -8, "The witness walks to the box", len=3.6)
E("word:witness:five+0.05", "stamp-thud", -7, "5 YEARS stamped", peak=True)

S("Act VI: verdict and sentences")
B("crowd-talking", "shot:verdict", "end:sentences", -14, "The whole court still")
E("cut:verdict:jury_box#2+0.0", "papers-moving", -9, "The foreman unfolds the slip", len=0.6)
for i in range(4): E(f"word:verdict:guilty+{0.15 + i * 0.18:.2f}", "stamp-thud", -5, "GUILTY stamped over each man in the dock" if i == 0 else "(stamp)", peak=True)
E("word:sentences:twenty+0.45", "stamp-thud", -5, "CONVICTED · 22 YEARS on Viccei's card", peak=True)
E("word:sentences:eighteen+0.4", "stamp-thud", -5, "CONVICTED · 18 YEARS on Latif's card", peak=True)
E("word:sentences:sixteen+0.35", "stamp-thud", -5, "CONVICTED · 16 YEARS on the fake guard's card", peak=True)
B("wall-clock-tick", "shot:charm", "end:betrayal", -13, "The court clock (the only sound under the betrayal)")
E("word:greed:dominated", "pen-writing", -6, "The judge's pen underlines DOMINATED", len=0.6)
E("word:greed:greed+0.05", "pen-writing", -6, "GREED underlined...", len=0.5)
E("word:greed:greed+0.7", "pen-writing", -6, "...twice", len=0.5, src=0.5)
E("word:recovered:ten-0.1", "pen-writing", -6, "The pen writes £10,500,000", len=1.5)

# ======================================================================================================================
S("End: Parliament")
E("cut:commons:commons_page+0.0", "paper-slide", -8, "Hansard page slides onto the desk", len=0.6)
for a, b, pad, see in (("asked", "urgent", 0.4, "Highlighter along the MP's question"), ("review", "industry", 0.4, "(highlighter)"), ("should", "regulated", 0.5, "Highlighter along the minister's answer"), ("but", "law", 0.4, "(highlighter)")):
    ta = w("commons", a); E(f"word:commons:{a}", "marker-line", -9, see, len=min(1.2, max(0.3, w("commons", b, ta) + pad - ta)))
E("word:commons:no-0.1", "marker-line", -7, "'No.' circled", len=0.5)
E("cut:licensing:commons_page+0.0", "paper-slide", -8, "The 1989 Hansard page slides in", len=0.6)
E("word:licensing:needed+0.05", "stamp-thud", -6, "NONE NEEDED stamped on the licence", peak=True)
for a, b, pad, see in (("parliament", "request", 0.2, "Highlighter along the MP's question"), ("government", "itself", -0.3, "Highlighter along the reply"), ("discuss", "scheme", 0.3, "(highlighter)")):
    ta = w("licensing", a); E(f"word:licensing:{a}", "marker-line", -9, see, len=min(1.2, max(0.3, w("licensing", b, ta) + pad - ta)))
E("word:licensing:regulate-0.05", "marker-line", -6, "LICENSING struck through", len=0.3)
E("cut:licensing:desk_top+0.2", "liquid-pour", -5, "Teapot pouring at the paper tea table", len=2.4, src=1.0, fin=0.3)
E("word:licensing:voluntary+0.25", "stamp-thud", -5, "VOLUNTARY stamped", peak=True)
E("cut:lords:commons_page+0.0", "paper-slide", -8, "The Lords page slides in", len=0.5)
for a, b, pad, see in (("peer", "further", 0.5, "Highlighter on the peer's question"), ("evidence", "centre", 0.0, "Underlined"), ("money", "american", 0.3, "Highlighter: money launderers"), ("drugs", "trade", 0.3, "(highlighter)")):
    ta = w("lords", a); E(f"word:lords:{a}", "marker-line", -9, see, len=min(1.2, max(0.3, w("lords", b, ta) + pad - ta)))
E("word:lords:store", "marker-line", -7, "'store cocaine' highlighted", len=0.5)
E("cut:lords:act_cu+0.0", "paper-slide", -7, "The 1988 Act slides onto the desk", len=0.6)
E("word:lords:same+0.2", "paper-page-big", -6, "The Act lands beside the HEATHROW 1983 bar", peak=True)
E("word:lords:confiscate-0.2", "whoosh-air", -8, "A net drops over the cash", len=0.6)

S("End: the book and Rome")
E("word:book:book-0.1", "paper-slide", -8, "The book slides onto the typed pages")
B("typewriter-old", "cut:book:cell_desk", "cut:book:book_cu#2", -10, "The typewriter in the cell")
t0, t1, _ = cut("book", "cell_desk"); k = 0
while (k + 0.94) / 0.9 < t1 - t0: E(f"cut:book:cell_desk+{(k + 0.94) / 0.9:.2f}", "service-bell", -9, "Typewriter bell at the end of a line", len=0.6); k += 1
E("word:book:sixty-0.15", "paper-slide", -8, "The price sticker peels back to show £60m (no peel sound in the library)", len=0.6, rate=1.3)
E("word:rome:finish", "marker-line", -9, "Dotted line drawn from Parkhurst to Rome", len=1.4)
ts, tn = cut("rome", "desk_top")[0], w("rome", "november")
for j in (1, 2, 3): E(at("rome", "desk_top", ts + 0.2 + (j / 3.999) * (tn - ts - 0.2)), "paper-page-big", -7, "Calendar year flips: 1990, 1991, 1992" if j == 1 else "(page)")
E("word:rome:taken", "creak-door-wind", -9, "Parkhurst's little door opens", len=0.7)
tt, tr = w("rome", "taken") + 0.4, w("rome", "rome")
E("word:rome:taken+0.4", "plane-low-flyover", -6, "The plane takes off from England toward Rome", len=tr - tt + 0.3, src=1.0, fin=0.4, pan=[-0.6, 0.6])
B("birds-singing", "shot:italy_life", "cut:italy_life:clock_cu", -12, "Swallows over the Italian street")
B("birds-singing", "cut:italy_life:office_door#2", "end:italy_life", -11, "Swallows")
tw = w("italy_life", "allowed"); t0 = SHOTS["italy_life"]["start"]
E("cut:italy_life:office_door+0.0", "footsteps-tunnel", -11, "He walks up to the office door", len=max(0.5, tw - 0.6 - t0))
E("word:italy_life:allowed+0.6", "key-single", -7, "A key turning in the office door")
E("word:italy_life:allowed+0.85", "creak-door-wind", -9, "The door swings open", len=0.9)
E("cut:italy_life:clock_cu+0.0", "wall-clock-tick", -8, "The clock's hands sweep from morning to night", len=3.9, rate=1.8)

S("End: death (serious: no effects)")
B("suspense-ambience", "shot:death", "end:death", -16, "Soft room tone only: no effects for the death")

S("End: never found, Hatton Garden")
B("suspense-ambience", "shot:never_found", "end:never_found", -14, "The vault strip light humming")
E("cut:hatton:map_london+0.55", "metal-tap-pin", -7, "Pin drops on Knightsbridge 1987")
E("word:hatton:2015-0.2", "slot-machine-wheel", -9, "Years flip 1987 to 2015", len=2.2)
E("cut:hatton:map_london#2+1.3", "metal-tap-pin", -7, "Second pin drops on Hatton Garden 2015")
E("cut:hatton:desk_top+0.0", "paper-slide", -8, "The 2015 newspaper slides in")
E(at("hatton", "desk_top", 1050.17 - 0.2), "paper-slide", -9, "The Brink's-Mat file and bar slide in")

S("End: the door again")
B("road-traffic", "shot:door_again", "cut:door_again:door_cu", -13, "Knightsbridge traffic")
E("word:door_again:taxi+0.0", "truck-driving", -7, "A taxi passing", len=2.4, rate=1.2, pan=[0.7, -0.7], fin=0.4)
hammers("door_again", "door_cu", [(1.0, 0.0, -10, "hammer"), (1.0, 0.5, -11, "hammer")], see="Behind the glass, hammers swinging in the dark (muffled)", rate=0.75)
B("road-traffic", "shot:answer", "cut:answer:cutaway_cu", -13, "Traffic: the opening frame of the street")
E("cut:answer:cutaway_cu+0.2", "marker-line", -7, "Tunnel crossed out: first stroke", len=0.35)
E("cut:answer:cutaway_cu+0.45", "marker-line", -7, "(second stroke)", len=0.35)
for k in range(2): E(f"cut:answer:sign_insert+{0.05 + k * 0.55 + 0.25:.2f}", "paper-slide", -6, "Hands press the notice onto the glass" if k == 0 else "(second hand)", len=0.4)
E("word:answer:rent", "key-single", -7, "A box key goes in...")
E("word:answer:rent+0.65", "lock-tap", -6, "...and turns")
E("cut:answer:door_in#2+1.55", "lock-tap", -6, "The front door swings shut: click")
E("cut:endcard:desk_top+0.0", "paper-slide", -8, "The old case file slides away")
E("cut:endcard:desk_top+0.45", "paper-slide", -7, "A fresh case file slides in")

json.dump({"_note": "Generated by sfx_plan.py (edit there, not here). Each event's 'see' says what is on screen.",
           "events": [e for e in EV if "section" not in e]}, open(H / "sfx.json", "w"), indent=1)
json.dump(EV, open(H / "sfx_plan.json", "w"), indent=1)
print(sum(1 for e in EV if "sfx" in e), "effects,", sum(1 for e in EV if "bed" in e), "beds")
