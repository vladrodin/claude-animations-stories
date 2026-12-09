// p15 (paragraph 15, dopamine): "Something in this room helps set how much each side weighs. It's a chemical you've heard about,
// usually described wrong: dopamine. It isn't mainly about pleasure. It's closer to willingness. In one study, a drug that boosts
// dopamine made people value the payoff of hard thinking more. Animals with less of it still want the food. They just won't work as
// hard for it. That's the brain's side of the math. Your side is what goes on the scale."
// 3D sketch (8 Dec 2026), structure copied from the 3D pilot p14.js: word times from the engine, one world function per place
// (p15_room, p15_lab) shared by its views, chalk through the places' write helpers, arriving on its words.
// Room state carried from p14's end: tip -1 (cost pan down), the same left load (glow fading), the left pan face 'cost ✗' small +
// 'right now', back wall 'certain' and 'later' now wiped to smudges, window lit, string on; NEW: the dial under the pivot.
// Views: m_dial (medium on beam + left pan, tilt down and push to the dial; needle swings on "how much each side weighs")
// -> m_dopamine (close, front on the dial, a small orbit in; 'dopamine' chalks across the face) -> m_willing (close on the back
// wall: 'pleasure' red strike + ✗, 'willingness' green ✓) -> r_pill (lab: a person takes a pill with water; puzzles + a reward box)
// -> r_value_up (close push: the reward box brightens, 'payoff' green; they pull the hard puzzle in) -> r_rat_ramp (low profile:
// the rat walks to the ramp foot, sniffs up at the bowl) -> r_rat_sits (the rat sits, turns away; beat "That's the brain's side":
// tilt + rack up to a chalk gauge 'dopamine' on a slate behind, its needle ticks low) -> m_your_side (crane down with a weight
// 'your side' lowered on a rope onto the reward pan; the beam eases a little).

// ---------- 1. word times (asked of the engine, never typed in) ----------
let p15_t = null;
function p15_T() {
  if (p15_t) return p15_t;
  const sh = TL.shots.find(s => s.id === 'p15'), w = (p, n = 1) => wordAt(p, n, sh.t0);
  const T = { t0: sh.t0, t1: sh.t1, helps: w('helps set'), howMuch: w('how much'), each: w('each side'), weighs: w('weighs'),
    isnt: w("isn't"), mainly: w('mainly'), chemical: w('chemical'), wrong: w('wrong'), dopa: w('dopamine'), pleasure: w('pleasure'), closer: w('closer to'), willing: w('willingness'),
    study: w('one study'), drug: w('drug'), boosts: w('boosts'), made: w('made people'), value: w('value'), payoff: w('payoff'),
    hard: w('hard thinking'), animals: w('Animals'), want: w('want the food'), they: w('They just'), wont: w("won't"), forIt: w('for it'),
    brain: w("That's the brain's"), your: w('Your side'), goes: w('goes'), scale: w('on the scale') };
  T.strike = T.pleasure + 0.5;                     // the red strike through 'pleasure' (before "It's closer")
  T.land = T.scale + 0.12;                         // the 'your side' weight lands on the reward pan on "scale"
  T.drop0 = T.your - 0.3;                          // it starts lowering just before "Your side"
  return (p15_t = T);
}

// ---------- 2. the room (one world function of t) ----------
const P15_TIP0 = -1.0, P15_TIP1 = -0.84;           // p14 leaves the beam slammed to cost (-1); the weight eases it a little, still cost-heavy
const P15_LOAD = [{ shape: 'dark', label: 'everything else', s: 0.6, hook: false }, { label: 'strain', s: 0.42, size: 28, hook: false }, { label: 'boredom', s: 0.42, size: 24, hook: false }, { label: 'fail', s: 0.4, size: 32 }];
function p15_tip(t) {
  const T = p15_T(), d = t - T.land; if (d <= 0) return P15_TIP0;
  return lerp(P15_TIP0, P15_TIP1, spring(d * 1.3));
}
function p15_left(t) {   // p14's faint glow on the cost load fades out over the first second and a half
  const T = p15_T(), g = 0.9 * (1 - ease(clamp((t - T.t0) / 1.5)));
  return P15_LOAD.map(w => g > 0.02 ? { ...w, glow: g, glowCol: '#ECE8DF' } : w);
}
// the needle: rests mid; swings cost -> reward -> mid on "how much each side weighs"; twitches on "chemical"; kicks up on "dopamine"
function p15_needle(t) {
  const T = p15_T(); let v = 0.5;
  const a = t - T.howMuch; if (a > 0) v += 0.2 * Math.sin(5.2 * a) * Math.exp(-1.6 * a);
  const b = t - T.chemical; if (b > 0) v += 0.05 * Math.sin(22 * b) * Math.exp(-5 * b);
  const c = t - T.dopa; if (c > 0) v += 0.14 * spring(c * 1.6) * Math.exp(-0.25 * c);
  v -= (v - 0.3) * ease(clamp((t - T.your) / 1.1));   // m_your_side: the needle settles low (0.3) for p16's opening (its dial is 0.3)
  return v;
}
function p15_glowDial(t) { const T = p15_T(); return 0.35 + 0.65 * ease(clamp((t - T.helps + 0.1) / 0.5)); }
// back wall: p14's 'certain' and p13's 'later' as faint smudges (same spot and size as p14 wrote them); p15's own words in m_willing
function p15_wall(t) {
  const T = p15_T(), S = ROOM.S;
  surfText(S, 'wallR', 'later', 0.16, 0.22, 0.13, { wipe: [0, 0.01], check: false, name: 'p15 later' });
  const inWilling = t >= T.isnt - 0.2 && t < T.study;   // m_willing is a close on the wall: the old 'certain' smudge would show as a blurred white bar right of 'pleasure'
  if (!inWilling) surfText(S, 'wallL', 'certain', 0.8, 0.3, 0.2, { wipe: [0, 0.01], check: false, name: 'p15 certain' });
  if (t < T.isnt - 0.16) return;   // 'pleasure' starts writing on "isn't" (the view's first word), so the cut never lands on a bare dark wall
  surfText(S, 'wallL', 'pleasure', 0.36, 0.3, 0.2, { col: CN.chalkW, t0: T.isnt - 0.16, dur: T.pleasure + 0.46 - T.isnt, name: 'p15 pleasure',
    after: (b, sf) => { if (t < T.strike) return; const cy = (b.y0 + b.y1) / 2;
      chalkMark('strike', (b.x0 + b.x1) / 2, cy + 3, (b.y1 - b.y0) * 0.5, RED, { w: b.x1 - b.x0 + 12, t0: T.strike, dur: 0.18, check: false });
      chalkMark('✗', b.x1 + sf.size(0.15), cy, sf.size(0.19), RED, { t0: T.strike + 0.14, dur: 0.2, check: false }); } });
  if (t < T.willing - 0.06) return;
  surfText(S, 'wallL', 'willingness', 0.36, 0.64, 0.2, { col: GREEN, t0: T.willing - 0.05, dur: 0.5, name: 'p15 willingness',
    after: (b, sf) => chalkMark('✓', b.x1 + sf.size(0.15), (b.y0 + b.y1) / 2, sf.size(0.2), GREEN, { t0: T.willing + 0.5, dur: 0.2, check: false }) });
}
// the left pan face as p14 left it: 'cost ✗' small at the left, 'right now' beside it
function p15_panFace() {
  const S = ROOM.S;
  ROOM.write('panL', () => { const sf = S3D.surf(S, 'panL'), on = !!sf && sf.x0 > 110 && sf.x1 < 1810 && sf.y0 > 70 && sf.y1 < 1010;   // a glide past: checked while whole in frame
    surfText(S, 'panL', 'cost', 0.13, 0.5, 0.07, { col: RED, name: 'p15 face cost', check: on,
      after: (b, sf) => chalkMark('✗', b.x1 + sf.size(0.05), (b.y0 + b.y1) / 2, sf.size(0.06), RED, { check: false }) });
    surfText(S, 'panL', 'right now', 0.95, 0.5, 0.085, { align: 'right', col: CN.chalkW, name: 'p15 right now', check: on });
  });
}
// 'dopamine' across the dial face, under the needle's pivot (stays once written)
function p15_dialWord(t) {
  const T = p15_T(), S = ROOM.S; if (t < T.dopa - 0.06) return;
  ROOM.write('dial', () => { const sf = S3D.surf(S, 'dial'); if (!sf) return; const on = sf.x0 > 110 && sf.x1 < 1810 && sf.y0 > 70 && sf.y1 < 1010;
    surfText(S, 'dial', 'dopamine', 0.5, 0.84, 0.042, { align: 'center', t0: T.dopa - 0.05, dur: 0.45, name: 'p15 dopamine', check: on }); });
}
// the 'your side' weight, lowered on a rope from the dark above onto the reward pan
function p15_yourSide(t) {
  const T = p15_T(); if (t < T.drop0) return;
  const R = ROOM.pans(p15_tip(t)).R, u = clamp((t - T.drop0) / (T.land - T.drop0)), e = 1 - Math.pow(1 - u, 2.2);
  const y = R.p[1] + 1.35 * (1 - e);
  const r = ROOM.weight([R.p[0], y, 0.02], 0.8, { shape: 'block', label: 'your side', key: 'p15ys', t0: T.your - 0.05, dur: 0.5 });
  const top = r.top, lift = 0.5 * ease(clamp((t - T.land - 0.25) / 0.45)), b = [top[0], top[1] + 0.06 + lift, top[2]], ceil = 3.4;
  const rope = S3D.pool(ROOM.S, 'p15rope', () => S3D.cyl(0.007, 0.007, 1, '#8A877F', [0, 0, 0], { seg: 6, idg: 'p15rope' }));
  const len = Math.max(0.01, ceil - b[1]); rope.scale.y = len; rope.position.set(b[0], b[1] + len / 2, b[2]);
}
function p15_room(t, cam, o = {}) {
  PLACES.room(t, { cam, window: 1, rack: false, dial: p15_needle(t), dialGlow: p15_glowDial(t), tip: p15_tip(t), left: p15_left(t), right: [], leftFace: null, rightFace: { text: 'reward', mark: '✓', col: GREEN, check: false },   // the reward plate only slides past the edge of the dial views, oblique
    props: () => { if (o.yourSide) p15_yourSide(t); },
    back: () => p15_wall(t), front: () => { p15_panFace(); p15_dialWord(t); } });
}

// ---------- 3. the lab (one world function of t): a person at row 0, a pill and water; the puzzles; the reward box; the rat set ----------
// Row 0's right table has two place props: a paper at (1.232, z 1.1, rot 0.19) and a file box at (1.96, z 1.05, rot -0.158). The puzzle
// stack stands exactly over the paper and the reward box exactly over the file box (same turn), so no stray slab or second box shows.
const P15_SEAT = () => LAB.at.seat(0, 3);          // x 0.8, behind row 0's table, facing the camera
const P15_TOP = 0.76, P15_PZ = { x: 1.232, z: 1.1, r: 0.19, w: 0.27, h: 0.058, d: 0.34, n: 6 };   // puzzle boxes (board-game size), 6 high
const P15_RW = { x: 1.96, z: 1.05, r: -0.158, w: 0.31, h: 0.16, d: 0.37 };                         // the reward box
const P15_GLASS = [0.98, 0.66];                     // the water glass on the table's back edge, by the right hand
function p15_labProps(t, o) {
  const S = LAB.S, T = p15_T(), Z = P15_PZ, W = P15_RW;
  if (o.desk) {
    S3D.pool(S, 'p15desk', S => { const g = S3D.group([0, 0, 0]);
      for (let i = 0; i < Z.n - 1; i++) S3D.box(Z.w, Z.h - 0.004, Z.d, ['#6E6B65', '#77746E', '#6A6762', '#74716B', '#6C6964'][i],
        [Z.x + (rnd(i + 40) - 0.5) * 0.02, P15_TOP + Z.h / 2 + i * Z.h, Z.z + (rnd(i + 50) - 0.5) * 0.02], { parent: g, idg: 'p15puz' + i, rot: [0, Z.r + (rnd(i + 60) - 0.5) * 0.08, 0] });
      S3D.box(W.w, W.h, W.d, '#5E5C58', [W.x, P15_TOP + W.h / 2, W.z], { parent: g, idg: 'p15rew', rot: [0, W.r, 0] });                 // the reward box
      S3D.box(W.w + 0.02, 0.028, W.d + 0.02, '#6A6862', [W.x, P15_TOP + W.h + 0.012, W.z], { parent: g, idg: 'p15rewlid', rot: [0, W.r, 0] }); // its lid
      S3D.contactShadow(Z.x, P15_TOP + 0.002, Z.z, 0.42, 0.42, 0.5, { parent: g });
      S3D.contactShadow(W.x, P15_TOP + 0.002, W.z, 0.42, 0.42, 0.5, { parent: g });
      S3D.surface(S, 'p15rew', { c: [W.x + Math.sin(W.r) * (W.d / 2 + 0.002), P15_TOP + W.h / 2, W.z + Math.cos(W.r) * (W.d / 2 + 0.002)], n: [Math.sin(W.r), 0, Math.cos(W.r)], w: W.w - 0.03, h: W.h - 0.03 }); return g; });
    if (t < T.hard) { const m = S3D.pool(S, 'p15puzTop', () => S3D.box(Z.w, Z.h - 0.004, Z.d, '#807D76', [0, 0, 0], { idg: 'p15puzTop', rot: [0, Z.r, 0] }));
      m.position.set(Z.x, P15_TOP + Z.h / 2 + (Z.n - 1) * Z.h, Z.z); }          // the top (hard) puzzle: on the stack until the hand takes it
    if (!o.person || t < T.drug - 0.34 || t >= T.made) S3D.pool(S, 'p15glass', () => { const g = S3D.group([0, 0, 0]);   // the glass: on the table, in the hand while drinking, put back by r_value_up
      S3D.cyl(0.034, 0.029, 0.11, '#9A968F', [P15_GLASS[0], P15_TOP + 0.055, P15_GLASS[1]], { parent: g, idg: 'p15glass' });
      S3D.cyl(0.03, 0.027, 0.06, '#5F6A72', [P15_GLASS[0], P15_TOP + 0.034, P15_GLASS[1]], { parent: g, idg: 'p15water' });
      S3D.contactShadow(P15_GLASS[0], P15_TOP + 0.002, P15_GLASS[1], 0.1, 0.1, 0.5, { parent: g }); return g; });
    const g = o.reward ? 0.6 * ease(clamp((t - T.value + 0.05) / 0.6)) : 0;                   // the reward brightens on "value"
    if (g > 0) { S3D.light(S, 'G', { p: [W.x - 0.1, P15_TOP + 0.5, W.z + 0.4], c: RGB('#45B898', 0.55 * g), r: 0.9 });
      halo(S, 'p15rew', [W.x, P15_TOP + 0.1, W.z + 0.2], 0.28, [0.27, 0.72, 0.6], 0.3 * g); }
  }
  if (o.gauge) S3D.pool(S, 'p15gauge', S => { const g = S3D.group([0, 0, 0]);
    S3D.box(0.56, 0.38, 0.03, '#4A4B51', [0.62, 0.62, 3.1], { parent: g, idg: 'p15gfr' });
    S3D.box(0.5, 0.32, 0.02, '#1B1C1F', [0.62, 0.62, 3.112], { parent: g, idg: 'p15gsl' });
    for (const x of [0.4, 0.84]) S3D.box(0.03, 0.44, 0.03, '#1E1F23', [x, 0.22, 3.09], { parent: g, idg: 'p15gleg' });
    S3D.contactShadow(0.62, 0, 3.1, 0.65, 0.2, 0.5, { parent: g });
    S3D.surface(S, 'p15gauge', { c: [0.62, 0.62, 3.123], n: [0, 0, 1], w: 0.48, h: 0.3 }); return g; });
}
// the reward box's face: 'payoff' in green, underlined, on "payoff" (r_value_up)
function p15_payoff(t) {
  const T = p15_T(), S = LAB.S; if (t < T.payoff - 0.06) return;
  LAB.write('p15rew', () => surfText(S, 'p15rew', 'payoff', 0.5, 0.6, 0.045, { align: 'center', col: GREEN, t0: T.payoff - 0.05, dur: 0.35, name: 'p15 payoff',
    after: (b) => chalkMark('underline', (b.x0 + b.x1) / 2, b.y1 + 4, 6, GREEN, { w: b.x1 - b.x0, t0: T.payoff + 0.32, dur: 0.15, check: false }) }));
}
// the chalk gauge on the slate behind the rat set: a half dial, needle LOW (less dopamine), 'dopamine' under it; it ticks on the beat
function p15_gauge(t) {
  const T = p15_T(), S = LAB.S;
  LAB.write('p15gauge', () => { const sf = S3D.surf(S, 'p15gauge'); if (!sf) return; const c = sf.at(0.5, 0.56), r = sf.size(0.1), lw = Math.max(1.5, sf.size(0.008));
    const arc = []; for (let i = 0; i <= 16; i++) { const a = Math.PI + (i / 16) * Math.PI; arc.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); }
    chalkLine(arc, lw, CN.chalk, { check: false });
    for (let i = 0; i <= 4; i++) { const a = Math.PI + (i / 4) * Math.PI; chalkLine([[c[0] + Math.cos(a) * r * 0.8, c[1] + Math.sin(a) * r * 0.8], [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]], lw, CN.chalk, { check: false }); }
    const d = t - T.brain; let v = 0.2; if (d > 0) v += -0.07 * Math.exp(-5 * d) * Math.sign(Math.sin(18 * d)) + (d > 0.45 && d < 0.6 ? -0.05 : 0);
    const na = Math.PI + v * Math.PI; chalkLine([c, [c[0] + Math.cos(na) * r * 0.85, c[1] + Math.sin(na) * r * 0.85]], lw * 1.5, CN.chalkW, { check: false });
    X.fillStyle = CN.chalkW; X.beginPath(); X.arc(c[0], c[1], lw * 1.4, 0, 7); X.fill();
    const on = sf.x0 > 60 && sf.x1 < 1860 && sf.y0 > 40 && sf.y1 < 1040;
    surfText(S, 'p15gauge', 'dopamine', 0.5, 0.8, 0.04, { align: 'center', name: 'p15 gauge word', check: on }); });
}
// r_pill: the pill to the mouth on "one study" (pinched, drink pose: head tipped back), down to the table to take the glass, then the
// glass to the mouth on "drug"; eyes shut on "boosts". r_value_up: looks to the reward box, reaches forward and down (reachDown) onto the
// top puzzle on "hard", takes it (the 3D box hands over to the same box drawn in the hand) and pulls it in to the body ('hold').
function p15_puzHeld(T) {      // the hard puzzle in the hands, in design px (k = world px per design px); slides to between the hands
  return (x, y, k, t) => { const hu = ease(clamp((t - T.hard - 0.15) / 0.35)), cx = x - 60 * k * hu, cy = y + 14 * k, w = 170 * k, h = 32 * k, d = 26 * k;
    X.lineWidth = 2.5 * k; X.strokeStyle = CN.chalk; X.lineJoin = 'round';
    X.fillStyle = '#A29E96'; X.beginPath(); X.moveTo(cx - w / 2, cy - h / 2); X.lineTo(cx - w / 2 + 12 * k, cy - h / 2 - d); X.lineTo(cx + w / 2 + 12 * k, cy - h / 2 - d); X.lineTo(cx + w / 2, cy - h / 2); X.closePath(); X.fill(); X.stroke();
    X.fillStyle = '#7E7B74'; X.fillRect(cx - w / 2, cy - h / 2, w, h); X.strokeRect(cx - w / 2, cy - h / 2, w, h); };
}
const P15_PILL = { kind: 'custom', draw: (x, y, U) => {   // a small white capsule caught between the pinched thumb and index tips (drawn under the fingers)
  X.translate(x, y - 0.12 * U); X.rotate(0.2); X.fillStyle = '#FBF9F4'; X.strokeStyle = '#3E3C38'; X.lineWidth = Math.max(1.5, 0.07 * U);   // just past the pinched tips, at the lips
  X.beginPath(); X.ellipse(0, 0, 0.26 * U, 0.13 * U, 0, 0, 7); X.fill(); X.stroke();
  X.beginPath(); X.moveTo(0, -0.13 * U); X.lineTo(0, 0.13 * U); X.stroke(); } };   // the capsule's seam: two halves, so it reads as a pill
// the pill pose: like 'drink' (head tipped back) but the right hand comes up to the lips, the pinched finger tips at the mouth; no glass
HPOSE.p15pill = Object.assign({}, HPOSE.drink, { aR: [[364, 312], [432, 346], [330, 224]], drink: false });
HPOSE_HAND.set(HPOSE.p15pill, 'pinch');
function p15_person(t) {
  const T = p15_T();
  if (t < T.made) {
    const pill = t >= T.study - 0.2 && t < T.study + 0.25, glass = t >= T.drug - 0.34;   // the pill is gone (swallowed) as the hand comes down
    return S3D.person('p15p', OTHER, P15_SEAT().p, { hair: 'side', top: '#3A3B41', blend: 0.3,
      pose: [[T.t0, 'stand'], [T.study - 0.2, 'p15pill'], [T.study + 0.4, 'stand'], [T.drug - 0.25, 'drink']],
      prop: pill ? { R: P15_PILL } : glass ? { R: { kind: 'glass', ang: -0.6, scale: 1.5 } } : undefined,
      hand: pill ? { R: 'pinch' } : (t >= T.study + 0.3 && !glass ? { R: 'rest' } : undefined),
      eyes: t > T.boosts - 0.1 && t < T.made - 0.15 ? 'closed' : 'open', brow: 'flat' });
  }
  const held = t >= T.hard;
  const o = { hair: 'side', top: '#3A3B41', blend: 0.35, pose: [[T.made, 'stand'], [T.hard - 0.45, 'reachDown'], [T.hard + 0.15, 'hold']],
    look: t < T.hard - 0.45 ? 0.55 : 0.2, lookY: t < T.hard - 0.45 ? 0.2 : 0.6, brow: t > T.value ? 0.25 : 'flat', lid: t < T.hard - 0.45 ? 0.4 : 0.66 };
  if (held) o.hold = { R: p15_puzHeld(T) };
  return S3D.person('p15p', OTHER, P15_SEAT().p, o);
}
function p15_rat(t, sits) {
  const T = p15_T(), foot = LAB.at.rampFoot.p;
  if (!sits) { const u = clamp((t - T.animals + 0.1) / 0.7), e = ease(u);           // walks in from the left to the ramp foot, then sniffs up at the bowl
    return { pos: [lerp(foot[0] - 0.42, foot[0] - 0.04, e), foot[1], foot[2] + 0.06], o: { pose: u < 1 ? 'walk' : 'sniff', walk: 7 } }; }
  const pose = t < T.wont - 0.05 ? 'sniff' : 'sit';                                    // sits on "won't"; turns its back on the ramp on "for it"
  return { pos: [foot[0] - 0.04, foot[1], foot[2] + 0.06], o: { pose, flip: t > T.forIt } };
}
function p15_lab(t, cam, o = {}) {
  PLACES.lab(t, { area: o.area || 'hall', cam, ramp: 'ramp',
    props: () => p15_labProps(t, o),
    cast: () => { if (o.person) p15_person(t); if (o.rat) { const r = p15_rat(t, o.sits); S3D.person('p15rat', RAT, r.pos, r.o); } },
    front: () => { if (o.reward) p15_payoff(t); if (o.gauge) p15_gauge(t); } });
}

// ---------- 4. cameras (metres; never looking down more than 35 deg) ----------
const P15_C = {
  dialA: cam3([-0.55, 1.7, 3.2], [-0.45, 1.52, 0], 40, { range: 2.0 }),          // the beam, the heavy left pan ('right now'), the dial small under the pivot
  dialB: cam3([0.0, 1.55, 1.85], [0, 1.42, 0.08], 34, { range: 1.2 }),           // tilted down and pushed in on the dial
  dopaA: cam3([-0.36, 1.52, 1.3], [0, 1.45, 0.08], 34, { range: 1.0 }),           // close, a little left of front
  dopaB: cam3([0.02, 1.48, 0.98], [0, 1.45, 0.08], 32, { range: 0.8 }),           // square on, closer
  willA: cam3([-2.85, 2.25, -0.05], [-3.0, 2.62, -2.4], 38, { range: 1.6 }),     // the back wall, left of the lamp: 'pleasure'
  willB: cam3([-2.95, 2.2, -0.45], [-3.05, 2.42, -2.4], 38, { range: 1.6 }),     // drifted down and in: 'willingness'
  pillA: cam3([-0.3, 1.52, 3.4], [1.1, 1.12, 0.6], 34, { range: 2.0 }),          // medium from the aisle, angled: the person at row 0, the puzzle stack, the reward box right
  pillB: cam3([-0.18, 1.5, 3.15], [1.1, 1.12, 0.6], 34, { range: 2.0 }),
  valA: cam3([1.22, 1.5, 3.1], [1.36, 1.15, 0.7], 36, { range: 1.6 }),            // close two-shot: face, hands, the stack, the reward box
  valB: cam3([1.24, 1.46, 2.75], [1.38, 1.15, 0.7], 35, { range: 1.5 }),
  rampA: cam3([0.66, 0.45, 5.4], [0.72, 0.28, 3.6], 40, { range: 1.0, dof: 3 }),  // low profile: ramp foot, the ramp rising right to the bowl, the slate behind
  rampB: cam3([0.6, 0.43, 5.2], [0.7, 0.27, 3.6], 40, { range: 1.0, dof: 3 }),
  sitA: cam3([0.05, 0.42, 4.9], [0.38, 0.17, 3.7], 38, { focus: 1.25, range: 0.4, dof: 3 }),   // low medium on the rat, the ramp foot right
  sitB: cam3([0.3, 0.42, 5.0], [0.52, 0.4, 3.3], 38, { focus: 1.92, range: 0.5, dof: 3 }),    // tilt up + rack to the gauge slate, the rat low in frame
  ysA: cam3([1.45, 2.35, 2.6], [1.25, 2.0, 0], 40, { range: 1.6 }),            // high on the reward pan, the weight coming down
  // craned down level with the pan, ON p16's opening axis (P16_C.tankA: pos [0.3, 1.8, 2.6] -> at [1.3, 1.95, -2.4], fov 44): the camera
  // sits on the line from the pan (1.2, 1.58, 0) to tankA's eye, same aim and lens, so the pan holds its screen spot and p16 cuts out wider
  ysB: cam3([0.705, 1.70, 1.43], [1.705, 1.85, -3.57], 44, { range: 1.2 }),
  ysC: cam3([0.75, 1.69, 1.56], [1.75, 1.84, -3.44], 44, { range: 1.2 }),       // a slow drift back along that axis to the cut
};

// ---------- 5. views ----------
VIEW('m_dial', (t, V) => {          // tilt down from the beam and the heavy left pan to the dial; it glows up on "helps set", the needle swings on "how much each side weighs"
  const T = p15_T(), A = P15_C.dialA;
  const c = S3D.keys(t, [[V.t, A], [T.helps - 0.15, S3D.push(A, 1, 0.05)], [V.t1, P15_C.dialB]]);
  p15_room(t, c);
});
VIEW('m_dopamine', (t, V) => {      // close on the dial, a small orbit round to square on; pulse on "wrong", 'dopamine' chalks on its word
  const T = p15_T(); let c = S3D.keys(t, [[V.t, P15_C.dopaA], [V.t1, P15_C.dopaB]]);
  c = S3D.pulse(c, t, T.wrong, 0.04); c = S3D.pulse(c, t, T.dopa, 0.05);
  p15_room(t, c);
});
VIEW('m_willing', (t, V) => {       // the back wall: 'pleasure' gets a red strike + ✗; 'willingness' writes in green with a ✓; the camera drifts down to it
  const T = p15_T(); let c = S3D.keys(t, [[V.t, P15_C.willA], [T.closer, S3D.mix(P15_C.willA, P15_C.willB, 0.25)], [V.t1, P15_C.willB]]);
  c = S3D.pulse(c, t, T.strike, 0.03);
  p15_room(t, c);
});
VIEW('r_pill', (t, V) => {          // the lab: a person at row 0 takes a pill, then a sip of water; the puzzle stack left, the reward box right
  p15_lab(t, S3D.keys(t, [[V.t, P15_C.pillA], [V.t1, P15_C.pillB]]), { desk: true, person: true });
});
VIEW('r_value_up', (t, V) => {      // close push: the reward box brightens on "value", 'payoff' in green; they pull the hard puzzle in on "hard thinking"
  const T = p15_T(); let c = S3D.keys(t, [[V.t, P15_C.valA], [V.t1, P15_C.valB]]); c = S3D.pulse(c, t, T.hard, 0.03);
  p15_lab(t, c, { desk: true, person: true, reward: true });
});
VIEW('r_rat_ramp', (t, V) => {      // low profile: the rat walks to the foot of the ramp; the bowl at the top; it sniffs up toward the food
  p15_lab(t, S3D.keys(t, [[V.t, P15_C.rampA], [V.t1, P15_C.rampB]]), { area: 'rats', rat: true, gauge: true });
});
VIEW('r_rat_sits', (t, V) => {      // the rat sits down and turns away; beat "That's the brain's side": tilt up + rack to the gauge, its needle ticks low
  const T = p15_T(), A = P15_C.sitA;
  const c = S3D.keys(t, [[V.t, A], [T.brain - 0.12, S3D.push(A, 1, 0.06)], [T.brain + 0.5, P15_C.sitB], [V.t1, S3D.push(P15_C.sitB, 1, 0.04)]]);
  p15_lab(t, c, { area: 'rats', rat: true, sits: true, gauge: true });
});
VIEW('m_your_side', (t, V) => {     // crane down with the 'your side' weight lowered onto the reward pan; it lands on "scale", the beam eases a little
  const T = p15_T(); const c = S3D.keys(t, [[V.t, P15_C.ysA], [T.land, P15_C.ysB, 'out'], [V.t1, P15_C.ysC]]);
  p15_room(t, c, { yourSide: true });
});

SHOT('p15', {
  plan(S) {
    const T = p15_T();
    sfx(T.howMuch, 'metal-tap-pin', 0.14);                  // the needle swings
    sfx(T.dopa - 0.05, 'pen-writing', 0.22);                // 'dopamine' chalked
    sfx(T.pleasure - 0.05, 'pen-writing', 0.2);             // 'pleasure'
    sfx(T.strike, 'pen-signing', 0.28);                     // the red strike
    sfx(T.willing - 0.05, 'pen-writing', 0.22);             // 'willingness'
    sfx(T.payoff - 0.05, 'pen-writing', 0.18);              // 'payoff'
    sfx(T.hard + 0.15, 'paper-slide', 0.25);                // the puzzle pulled in off the stack
    sfx(T.brain, 'wall-clock-tick', 0.3);                   // the gauge needle ticks
    sfx(T.brain + 0.5, 'wall-clock-tick', 0.22);
    sfx(T.your - 0.05, 'pen-writing', 0.18);                // 'your side' chalked as it comes down
    sfx(T.land, 'metal-plate-drop', 0.35);                  // the weight lands on the reward pan
    sfx(T.land + 0.05, 'metal-tap-pin', 0.16);              // the beam eases
  },
  amb: [{ name: 'suspense-ambience', gain: 0.08 }],
});
