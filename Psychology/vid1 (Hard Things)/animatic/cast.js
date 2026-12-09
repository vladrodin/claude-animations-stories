// CAST for Hard Things, in Chalk Noir (ported from drawHero in style_lab/round4/mono_red_v3/mono_red_v3.js). Same in every scene.
// World px; s = 1 is 420 px tall (feet to curl top); a person standing at depth z in a set is s = SET.P.hero(z) (places.js).
// Breathing, blinks and a subtle line boil on twos are built in; nobody is ever frozen.
//
// HERO(o) -> { head: [x, y], headR, hands: { R: [x, y], L: [x, y] }, feet: [x, y] } (world px; w2s() for screen px)
//   Costume: off-white round head (#ECE8DF) shaded grey on the side away from the light, stone (#9A968F) hand outline, THE CROWN CURL
//   (stem + one spiral turn, off-white, stone edge: the identity mark), graphite top #2E2F35, dark trousers #1A1B1F, pale shoes, a heavier
//   chalk-white (#C8C4BC) body outline; adult (head ~1/5 of the height); dot eyes with half lids, short brows, a mouth line; deadpan.
//   o.t, o.x, o.y (between the feet, on the floor), o.s (scale), o.flip (mirror; R/L hands are screen-right/left before the flip)
//   o.pose: 'stand' | 'sit' | 'typing' | 'strain' | 'hipsHands' | 'lookDown' | 'reach' | 'walk' | 'pockets' | 'hold' (both hands
//           forward at waist height, for carrying a box or a plate) | 'chin' (hand to the temple / jaw)
//           or a sequence [[t0, 'stand'], [t1, 'reach'], ...]: blends on an arc over 0.4 s (o.blend sets the time)
//   o.look: -1..1 side-eye (eyes and a small head turn; -1 = screen-left), o.lookY: -1..1 (down = 1)
//   o.brow: 'flat' | 'frown' | a number 0..1.5; o.lid: 0..1 (0.5 default, half-lidded); o.mouth: -1..1 (a hair of curve; 0 = flat)
//   o.teeth (gritted, for strain), o.eyes: 'open' | 'closed'
//   o.towel (over the right shoulder, p04), o.sleevesUp (forearms bare, p02), o.light: -1 | 1 (which side the set's light is on;
//   default -1 = from screen-left), o.back (seen from behind: no face, the curl in front of the camera), o.shadow (contact shadow, true)
//   o.hold: { R: (x, y, k, t) => draw, L: ... }: draws a prop at that hand in world px (k = world px per design px = s * 420 / 1060: draw the prop in design px, a hand is ~44); the hand is drawn over it
//   o.walk: steps a second for 'walk' (legs swing on twos); o.dim: 0..1 darkens the whole figure (outside the set's light pool)
//   o.tap: typing taps a second (default 6), o.lean (extra lean, rad)
//   SEATED poses (8 Dec 2026; same seat height as 'sit', so blends never lift a seated person): 'sitChin' (hand to the chin),
//   'sitTemple' (hand to the temple, eyes shut), 'slump' (shoulders drop, head down, hands in the lap), 'sitLookDown' (head and eyes
//   down at his own hands), 'sitDrink', 'sitReach'. Standing: 'temple' (hand to the temple, eyes shut), 'drink' (right hand brings a
//   glass to the mouth, head tipped back; the glass is drawn in the hand unless o.prop.R / o.hold.R gives another), 'reachDown' (the
//   right arm reaches forward and down to grab or pull something on a table, open hand; 'reach' stays the arm-up reach; 'reachUp' (9th chat) raises the right arm straight up over the head, open hand). Props add 'glass'. Any pose: o.lookY 1 + o.lid 0.72 looks down; o.eyes 'open'
//   overrides a pose's shut eyes.
//   CAST PASS 2 (8 Dec 2026; every earlier pose draws exactly as before): 'sitFront' (seated, seen front-on: a thigh block comes toward
//   the camera over the belly, knees apart, short shins, feet apart, hands on the thighs; reads as SITTING, unlike 'sit' / 'slump' seen
//   front-on), 'lookHands' (seated: both hands raised a little above the desk, open, fingers up and in; head and chin dropped, eyes down:
//   "he looks down at his hands"), 'slumpDeep' (seated: shoulders sink and round, the head drops onto the chest, arms hang, hands over
//   the knees; 'slump' is unchanged). These three draw the front-on lap; o.lap: false turns it off (legs as 'sit'), o.lap: true adds it to
//   any older seated pose. Standing: 'run' (bent elbows, fists pump at chest height, a stride toward screen-right with the back foot
//   kicking up, a slight lean; animated from t like 'walk', o.run = strides a second, default 3; o.flip runs screen-left), 'runFront'
//   (10th chat, 8 Dec: the same runner seen from the front, running in place toward the camera: knees lift in turn, fists pump at
//   the chest, no sideways stride; for treadmills seen front or front 3/4; o.run = steps a second, default 3), 'phoneDown'
//   (head and eyes down to a phone held in front of the chest; the phone is drawn in the right hand unless o.prop.R / o.hold.R gives
//   another). Pose keys behind them: tip (tiptoe, design px; 10th chat), lap, shDrop (shoulder drop, design px), faceY (face features lower on the head = chin dropped), run, phone.
//   HANDS (8 Dec 2026): every hand is drawn by HAND() along its forearm, thumb toward the body's middle; sleeves end in a flat cuff.
//   Default shape per pose: rest (stand, walk, sit, typing...), fist (hipsHands, chin), open (reach), grip (hold, strain, or any o.hold).
//   o.hand: { R: shape, L: shape } overrides; shapes 'open' | 'rest' | 'grip' | 'fist' | 'thumb' (side-on thumb press: fingers curled,
//   the thumb out with its nail) | 'point' (index out, thumb tucked) | 'pinch' (thumb and index tips together).
//   o.prop: { R: 'phone' | 'bottle' | 'cloth' | 'pen' | 'coin' | { kind, glow (phone screen 0..1), ang (rad, 0 = upright), flip, scale,
//           draw: (x, y, U, t) => ... for kind 'custom' } }: drawn IN the hand (palm, then the prop, then the curled fingers and thumb
//           over it); phone / bottle / cloth grip, pen / coin pinch. o.hold callbacks still work and now also sit under the fingers.
// HAND(o) for close-ups and inserts (screen or world px, X untransformed): { x, y (the wrist), ang (wrist -> fingertips, rad, canvas:
//   0 = right, PI/2 = down), size (palm length px; the whole hand is ~1.75 x), thumb: 1 | -1 (which side the thumb is on; flip to mirror),
//   shape, prop (as above), under: g => draw (a scene's own prop at the grip point, under the fingers), sleeve: true | colour
//   (+ sleeveLen in palm lengths, default 2.4; sleeve: 'fit' | sleeveFit: true | sleeveW: n (full width in palm lengths, fit = 0.8) draws a
//   cuff the wrist's own width with a seam, for inserts; the default sleeve is unchanged), lw, fill, line, t, seed } -> { wrist, palm, grip, tip } (tip = thumb tip for 'thumb',
//   index tip for 'point' / 'pinch', fingertips for open shapes). A thumb press on a calendar: HAND({ ..., shape: 'thumb', sleeve: true }).
// OTHER(o): the same build and line, NO curl; o.hair: 'crop' | 'bun' | 'cap' | 'side'; o.top (a grey, default #3A3B41), o.legs.
//   Lab, gym, office and classroom people, the runner. Never a meaning colour on a person.
// RAT(o): { t, x, y (feet on the floor), s (1 = 130 px long), flip (faces right unless flipped), pose: 'walk' | 'sniff' | 'sit', walk }
//   a small chalk-white rat with a stone outline, neutral (no pink). Returns { nose: [x, y], body: [x, y] }.
const CAST_LINE = CN.chalk;
function blinkAt(t, seed) { const p = 2.9 + rnd(seed) * 1.6, ph = (t + rnd(seed * 3) * p) % p; return ph < 0.13; }
// poses in the 560 x 1060 design canvas, feet at (280, 1040); arms [shoulder, elbow, hand], legs [hip, knee, foot]; dy lowers the upper body
const HPOSE = {
  stand:     { aR: [[364, 312], [384, 460], [386, 582]], aL: [[196, 312], [178, 460], [182, 590]], lR: [[324, 600], [332, 820], [338, 1006]], lL: [[236, 600], [230, 820], [226, 1006]] },
  lookDown:  { aR: [[362, 318], [378, 462], [370, 586]], aL: [[198, 318], [184, 462], [192, 590]], lR: [[324, 600], [332, 820], [338, 1006]], lL: [[236, 600], [230, 820], [226, 1006]], hd: [0, 18], lookY: 1, lid: 0.72 },
  hipsHands: { aR: [[364, 312], [454, 432], [374, 552]], aL: [[196, 312], [106, 432], [186, 552]], lR: [[328, 600], [346, 820], [362, 1006]], lL: [[232, 600], [214, 820], [198, 1006]], fist: true },
  reach:     { aR: [[364, 312], [452, 246], [536, 178]], aL: [[196, 312], [178, 460], [182, 590]], lR: [[324, 600], [336, 820], [346, 1006]], lL: [[236, 600], [228, 820], [218, 1006]], look: 0.6, front: true },
  hold:      { aR: [[364, 312], [398, 440], [340, 500]], aL: [[196, 312], [162, 440], [220, 500]], lR: [[324, 600], [332, 820], [338, 1006]], lL: [[236, 600], [230, 820], [226, 1006]], front: true },
  chin:      { aR: [[364, 312], [400, 420], [352, 214]], aL: [[196, 312], [178, 460], [182, 590]], lR: [[324, 600], [332, 820], [338, 1006]], lL: [[236, 600], [230, 820], [226, 1006]], front: true, look: -0.3 },
  pockets:   { aR: [[356, 300], [398, 428], [326, 540]], aL: [[204, 300], [162, 428], [234, 540]], lR: [[324, 600], [332, 820], [338, 1006]], lL: [[236, 600], [230, 820], [226, 1006]], pockets: true },
  walk:      { aR: [[364, 312], [384, 460], [386, 582]], aL: [[196, 312], [178, 460], [182, 590]], lR: [[318, 600], [330, 820], [340, 1006]], lL: [[242, 600], [232, 820], [222, 1006]], walk: true },
  sit:       { aR: [[364, 312], [398, 450], [342, 586]], aL: [[196, 312], [162, 450], [218, 586]], lR: [[326, 767], [346, 800], [342, 1006]], lL: [[234, 767], [214, 800], [218, 1006]], dy: 167, front: true, sit: true },
  typing:    { aR: [[364, 312], [404, 440], [318, 474]], aL: [[196, 312], [156, 440], [242, 474]], lR: [[326, 767], [346, 800], [342, 1006]], lL: [[234, 767], [214, 800], [218, 1006]], dy: 167, front: true, sit: true, type: true, lookY: 0.35 },
  strain:    { aR: [[360, 318], [300, 430], [176, 492]], aL: [[200, 318], [150, 420], [96, 470]], lR: [[318, 600], [300, 800], [252, 1006]], lL: [[250, 600], [184, 790], [128, 1004]], lean: 0.27, front: true, frown: 1, teeth: true },
  // SEATED variants (8 Dec 2026): same dy and legs as 'sit', so blending sit / typing <-> these never lifts the body
  sitChin:     { aR: [[364, 312], [400, 420], [352, 214]], aL: [[196, 312], [162, 450], [218, 586]], lR: [[326, 767], [346, 800], [342, 1006]], lL: [[234, 767], [214, 800], [218, 1006]], dy: 167, front: true, sit: true, look: -0.3 },
  sitTemple:   { aR: [[364, 312], [446, 330], [374, 150]], aL: [[196, 312], [162, 450], [218, 586]], lR: [[326, 767], [346, 800], [342, 1006]], lL: [[234, 767], [214, 800], [218, 1006]], dy: 167, front: true, sit: true, shut: true, frown: 0.6, hd: [-6, 6] },
  slump:       { aR: [[358, 326], [384, 462], [334, 598]], aL: [[202, 326], [176, 462], [226, 598]], lR: [[326, 767], [346, 800], [342, 1006]], lL: [[234, 767], [214, 800], [218, 1006]], dy: 186, front: true, sit: true, hd: [0, 16], lookY: 0.7, lid: 0.78 },
  sitLookDown: { aR: [[364, 312], [398, 450], [342, 586]], aL: [[196, 312], [162, 450], [218, 586]], lR: [[326, 767], [346, 800], [342, 1006]], lL: [[234, 767], [214, 800], [218, 1006]], dy: 167, front: true, sit: true, hd: [0, 18], lookY: 1, lid: 0.72 },
  temple:      { aR: [[364, 312], [446, 330], [374, 150]], aL: [[196, 312], [178, 460], [182, 590]], lR: [[324, 600], [332, 820], [338, 1006]], lL: [[236, 600], [230, 820], [226, 1006]], front: true, shut: true, frown: 0.6, hd: [-6, 6] },
  drink:       { aR: [[364, 312], [420, 380], [318, 268]], aL: [[196, 312], [178, 460], [182, 590]], lR: [[324, 600], [332, 820], [338, 1006]], lL: [[236, 600], [230, 820], [226, 1006]], front: true, drink: true, hd: [2, -6], lookY: -0.35, lid: 0.68 },
  sitDrink:    { aR: [[364, 312], [420, 380], [318, 268]], aL: [[196, 312], [162, 450], [218, 586]], lR: [[326, 767], [346, 800], [342, 1006]], lL: [[234, 767], [214, 800], [218, 1006]], dy: 167, front: true, sit: true, drink: true, hd: [2, -6], lookY: -0.35, lid: 0.68 },
  reachDown:   { aR: [[364, 312], [446, 420], [530, 486]], aL: [[196, 312], [178, 460], [182, 590]], lR: [[324, 600], [336, 820], [346, 1006]], lL: [[236, 600], [228, 820], [218, 1006]], front: true, lean: -0.06, look: 0.5, lookY: 0.6 },
  reachUp:     { aR: [[364, 300], [378, 160], [388, 18]], tip: 80, hd: [6, -8], aL: [[196, 312], [178, 460], [182, 590]], lR: [[324, 600], [336, 820], [346, 1006]], lL: [[236, 600], [228, 820], [218, 1006]], look: 0.9, front: true },   // 9th chat 8 Dec: right arm straight up (take a thing off a high shelf / fridge top), open hand; 10th chat: full arm + tiptoe (tip 80: hand ~1.94 m)
  sitReach:    { aR: [[364, 312], [420, 450], [534, 452]], fore: 36, aL: [[196, 312], [162, 450], [218, 586]], lR: [[326, 767], [346, 800], [342, 1006]], lL: [[234, 767], [214, 800], [218, 1006]], dy: 167, front: true, sit: true, lean: -0.05, look: 0.5, lookY: 0.55 },   // 12th chat: elbow bent down, standard arm lengths, a thinner forearm (fore 36) so it reads as an arm, not one sleeve
  // 8 Dec 2026 cast pass 2 (header): 'lap' = front-on seated legs (a thigh block toward the camera, short shins); shDrop = shoulders sink + round
  sitFront:    { aR: [[364, 312], [414, 460], [356, 608]], aL: [[196, 312], [146, 460], [204, 608]], lR: [[340, 850], [356, 930], [370, 1006]], lL: [[220, 850], [204, 930], [190, 1006]], dy: 167, front: true, sit: true, lap: true },
  lookHands:   { aR: [[364, 312], [412, 476], [346, 420]], aL: [[196, 312], [148, 476], [214, 420]], lR: [[340, 850], [356, 930], [370, 1006]], lL: [[220, 850], [204, 930], [190, 1006]], dy: 167, front: true, sit: true, lap: true, hd: [0, 40], faceY: 24, lookY: 1, lid: 0.8 },
  slumpDeep:   { aR: [[346, 364], [388, 492], [350, 610]], aL: [[214, 364], [172, 492], [210, 610]], lR: [[340, 850], [356, 930], [370, 1006]], lL: [[220, 850], [204, 930], [190, 1006]], dy: 186, front: true, sit: true, lap: true, shDrop: 50, hd: [0, 62], faceY: 30, lookY: 1, lid: 0.86 },
  run:         { aR: [[364, 312], [384, 460], [386, 582]], aL: [[196, 312], [178, 460], [182, 590]], lR: [[324, 600], [332, 820], [338, 1006]], lL: [[236, 600], [230, 820], [226, 1006]], front: true, run: true, lean: 0.09, hd: [2, 12], faceY: 6, look: 0.3 },
  runFront:    { aR: [[364, 312], [384, 460], [386, 582]], aL: [[196, 312], [178, 460], [182, 590]], lR: [[324, 600], [332, 820], [338, 1006]], lL: [[236, 600], [230, 820], [226, 1006]], front: true, runF: true, hd: [0, 8], faceY: 4, look: 0 },
  sitSetDown:  { aR: [[364, 312], [414, 450], [360, 552]], aL: [[196, 312], [148, 476], [214, 420]], lR: [[340, 850], [356, 930], [370, 1006]], lL: [[220, 850], [204, 930], [190, 1006]], dy: 167, front: true, sit: true, lap: true, fore: 40, hd: [0, 26], faceY: 16, look: 0.35, lookY: 1, lid: 0.76 },   // 12th chat: FRONT-ON seated, the right hand goes down to the desk top in front (set a thing down); blends with lookHands / sitFront
  chalkBack:   { aR: [[364, 312], [438, 300], [452, 166]], aL: [[196, 312], [182, 460], [190, 588]], lR: [[324, 600], [334, 820], [342, 1006]], lL: [[236, 600], [228, 820], [220, 1006]], back: true, fore: 40, hd: [-4, 4], hand: 'pinch' },   // 12th chat: seen from BEHIND, writing on a wall at face height (right hand up beside the head; give it prop 'chalk')
  phoneDown:   { aR: [[364, 312], [398, 454], [320, 424]], aL: [[196, 312], [178, 460], [182, 590]], lR: [[324, 600], [332, 820], [338, 1006]], lL: [[236, 600], [230, 820], [226, 1006]], front: true, phone: true, hd: [0, 30], faceY: 22, lookY: 1, lid: 0.8 },
};
function hPose(t, p, blend = 0.4) {
  if (typeof p === 'string' || !p) return { a: HPOSE[p] || HPOSE.stand, b: HPOSE[p] || HPOSE.stand, u: 1 };
  let a = HPOSE[p[0][1]], b = a, u = 1;
  for (let i = 0; i < p.length; i++) if (t >= p[i][0]) { a = i ? HPOSE[p[i - 1][1]] : HPOSE[p[i][1]]; b = HPOSE[p[i][1]]; u = ease((t - p[i][0]) / blend); }
  return { a: a || HPOSE.stand, b: b || HPOSE.stand, u };
}
const lp = (A, B, u, arc = 0) => A.map((p, i) => [lerp(p[0], B[i][0], u), lerp(p[1], B[i][1], u) - (i === A.length - 1 ? arc : 0)]);
function castLimb(q, pts, w, fill, seed, LW, line = CAST_LINE) { const p = wobPts(dens(pts, 8), 1.3, seed); q.save(); q.lineCap = 'round'; q.lineJoin = 'round';
  q.strokeStyle = line; q.lineWidth = w + 2 * LW; P(p, false); q.stroke(); q.strokeStyle = fill; q.lineWidth = w; P(p, false); q.stroke(); q.restore(); }
function castPoly(pts, fill, lw, stroke) { X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; P(pts); if (fill) { X.fillStyle = fill; X.fill(); } if (lw) { X.lineWidth = lw; X.strokeStyle = stroke; X.stroke(); } X.restore(); }
function rrPts(x, y, w, h, r, step = 10) { r = Math.max(0, Math.min(r, w / 2, h / 2)); const pts = [], arc = (cx, cy, a0) => { for (let i = 0; i <= 6; i++) { const a = a0 + i / 6 * Math.PI / 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x + w - r, y + r, -Math.PI / 2); arc(x + w - r, y + h - r, 0); arc(x + r, y + h - r, Math.PI / 2); arc(x + r, y + r, Math.PI); return pts; }
// ---- hands (8 Dec 2026 cast pass): one hand drawing for the figures AND for close-ups / inserts (HAND, header) ----
const HPOSE_HAND = new Map([[HPOSE.stand, 'rest'], [HPOSE.lookDown, 'rest'], [HPOSE.walk, 'rest'], [HPOSE.hipsHands, 'fist'], [HPOSE.reach, 'open'],
  [HPOSE.hold, 'grip'], [HPOSE.chin, 'fist'], [HPOSE.sit, 'rest'], [HPOSE.typing, 'rest'], [HPOSE.strain, 'grip'],
  [HPOSE.sitChin, 'fist'], [HPOSE.sitTemple, 'rest'], [HPOSE.temple, 'rest'], [HPOSE.slump, 'rest'], [HPOSE.sitLookDown, 'rest'],
  [HPOSE.drink, 'grip'], [HPOSE.sitDrink, 'grip'], [HPOSE.reachDown, 'open'], [HPOSE.reachUp, 'grip'], [HPOSE.sitReach, 'open'],
  [HPOSE.sitFront, 'rest'], [HPOSE.lookHands, 'open'], [HPOSE.slumpDeep, 'rest'], [HPOSE.run, 'fist'], [HPOSE.runFront, 'fist'], [HPOSE.phoneDown, 'rest'], [HPOSE.chalkBack, 'pinch'], [HPOSE.sitSetDown, 'grip']]);
function handCap(x0, y0, x1, y1, r, n = 7) { const d = Math.atan2(y1 - y0, x1 - x0), pts = [];       // a capsule (finger, thumb) from (x0, y0) to (x1, y1)
  for (let i = 0; i <= n; i++) { const q = d - Math.PI / 2 + i / n * Math.PI; pts.push([x1 + Math.cos(q) * r, y1 + Math.sin(q) * r]); }
  for (let i = 0; i <= n; i++) { const q = d + Math.PI / 2 + i / n * Math.PI; pts.push([x0 + Math.cos(q) * r, y0 + Math.sin(q) * r]); }
  return pts; }
const HAND_FINGERS = [[0.29, 0.6], [0.1, 0.68], [-0.1, 0.63], [-0.29, 0.5]];                         // [across (thumb side +), length]: index .. little
function handProp(pr, g, U, lw, t, ha, ts, o) {                                                    // a prop IN the hand, centred on its grip point g
  const kd = pr.kind, fl = pr.flip ?? o.propFlip ?? 1, sc = pr.scale ?? 1, r = pr.ang ?? (kd === 'pen' || kd === 'chalk' ? ha - 0.6 * ts + Math.PI / 2 : 0), cr = Math.cos(r), sr = Math.sin(r);
  const Q = pts => pts.map(([x, y]) => [g[0] + (x * fl * cr - y * sr) * U * sc, g[1] + (x * fl * sr + y * cr) * U * sc]);
  const poly = (pts, fill, edge = CAST_LINE, w = 1) => castPoly(wobPts(Q(pts), U * 0.01, 7), fill, edge ? lw * w : 0, edge);
  if (kd === 'phone') { const gl = pr.glow ?? 0.15; poly(rrPts(-0.52, -1.45, 1.04, 2.0, 0.16), '#1A1B1F', '#B8B4AC');
    poly(rrPts(-0.4, -1.32, 0.8, 1.62, 0.08), `rgb(${Math.round(58 + 70 * gl)},${Math.round(60 + 70 * gl)},${Math.round(66 + 66 * gl)})`, null); }
  else if (kd === 'bottle') { poly(rrPts(-0.46, 0.18, 0.92, 1.95, 0.22), '#B6B2AA'); poly(rrPts(-0.3, 0.75, 0.6, 0.7, 0.06), '#8E8B85', null);   // body + label
    poly(rrPts(-0.2, -0.42, 0.4, 0.66, 0.05), '#5B5C62');                                                                           // neck (in the fist)
    poly([[-0.34, -0.38], [-0.34, -0.9], [0.5, -0.9], [0.88, -0.76], [0.88, -0.62], [0.2, -0.6], [0.2, -0.38]], '#4A4B51');         // spray head + nozzle
    poly(handCap(0.32, -0.55, 0.46, -0.14, 0.075), '#4A4B51'); }                                                                    // trigger
  else if (kd === 'cloth') { poly([[-0.42, -0.3], [0.38, -0.34], [0.58, 0.4], [0.74, 1.2], [0.42, 1.6], [0.08, 1.34], [-0.3, 1.66], [-0.62, 1.12], [-0.52, 0.36]], pr.fill ?? '#8E8B85');
    [[[0.02, 0.2], [0.12, 1.3]], [[-0.28, 0.4], [-0.36, 1.3]]].forEach((p, i) => chalkPath(dens(Q(p), 4), lw * 0.8, '#6E6B66', 60 + i)); }
  else if (kd === 'pen') { poly(handCap(0, 1.4, 0, -0.45, 0.075), '#2E2F35'); poly([[-0.075, -0.45], [0.075, -0.45], [0, -0.66]], '#9A968F', CAST_LINE, 0.6); }
  else if (kd === 'glass') { poly(rrPts(-0.4, -1.05, 0.8, 1.65, 0.1), 'rgba(200,196,188,0.22)', '#B8B4AC', 0.8); poly(rrPts(-0.35, -0.32, 0.7, 0.86, 0.08), 'rgba(120,117,110,0.55)', null); }
  else if (kd === 'chalk') { poly(rrPts(-0.13, -0.44, 0.26, 0.8, 0.03), '#F2F0EA', CN.stone, 0.8); poly(rrPts(-0.13, -0.44, 0.26, 0.1, 0.03), '#FFFFFF', null); }   // 12th chat: a short squared chalk stick (white, square ends: never a finger), slanted like a pen
  else if (kd === 'coin') poly(rrPts(-0.25, -0.25, 0.5, 0.5, 0.25), '#B6B2AA', CN.stone);
  else if (typeof pr.draw === 'function') { X.save(); pr.draw(g[0], g[1], U, t); X.restore(); }
}
function HAND(o) {
  const U = o.size ?? 40, a = o.ang ?? Math.PI / 2, ts = o.thumb ?? 1, ca = Math.cos(a), sa = Math.sin(a), bx = o.x, by = o.y, t = o.t ?? 0;
  const L = ([x, y]) => [bx + (x * ca - y * ts * sa) * U, by + (x * sa + y * ts * ca) * U];
  const lw = o.lw ?? Math.max(1.6, U * 0.07), fill = o.fill ?? CN.off, line = o.line ?? CN.stone, sd = (o.seed ?? 42) + Math.floor(t * 12) % 3, wob = U * 0.012;
  const pr = typeof o.prop === 'string' ? { kind: o.prop } : (o.prop || null), pk = pr && pr.kind;
  const shape = o.shape || (pk === 'coin' || pk === 'pen' || pk === 'chalk' ? 'pinch' : pk ? 'grip' : 'open');
  const M = (pts, i) => wobPts(pts.map(L), wob, sd + i), piece = (pts, i) => castPoly(M(pts, i), fill, lw, line);
  const ln = (pts, i, w = 0.75) => { X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = line; X.lineWidth = lw * w; P(M(pts, i), false); X.stroke(); X.restore(); };
  const under = g => { if (o.under) { X.save(); o.under(g); X.restore(); } if (pr) handProp(pr, g, U, lw, t, a, ts, o); };
  X.save();
  const sfit = o.sleeve === 'fit' || o.sleeveFit || o.sleeveW != null, sCol = o.sleeve === true || o.sleeve === 'fit' ? CN.top : o.sleeve;
  if (o.sleeve && !sfit) { const sl = o.sleeveLen ?? 2.4; castPoly(M(rrPts(-sl, -0.58, sl + 0.14, 1.16, 0.1), 1), sCol, lw * 1.1, o.sleeveLine ?? CAST_LINE); }
  else if (o.sleeve || sfit) { const sl = o.sleeveLen ?? 2.4, w = (o.sleeveW ?? 0.8) / 2, w0 = w * 1.12;     // a fitted cuff: the wrist's own width, a hair wider up the arm
    castPoly(M(densify([[-sl, -w0], [0.12, -w], [0.12, w], [-sl, w0]], 8), 1), sCol || CN.top, lw * 1.1, o.sleeveLine ?? CAST_LINE);
    ln([[-0.32, -w * 1.02], [-0.32, w * 1.02]], 9, 0.7); }                                                                  // the cuff seam
  const palm = rrPts(-0.06, -0.42, 1.02, 0.84, 0.3), open = shape === 'open' || shape === 'rest'; let tip = [1.22, 0];
  if (open) { if (o.under) { X.save(); o.under(L([0.96, 0])); X.restore(); }
    const sp = shape === 'open' ? 1.14 : 1, kl = shape === 'open' ? 1 : 0.94, F = HAND_FINGERS.map(([y, l]) => handCap(0.82, y, 0.82 + l * kl, y * sp, 0.112));
    const th = shape === 'open' ? handCap(0.16, 0.34, 0.6, 0.76, 0.14) : handCap(0.14, 0.32, 0.58, 0.6, 0.14), all = [palm, ...F, th].map((p, i) => M(p, 2 + i));
    X.lineJoin = 'round'; X.strokeStyle = line; X.lineWidth = lw * 2; for (const p of all) { P(p); X.stroke(); } X.fillStyle = fill; for (const p of all) { P(p); X.fill(); }   // one silhouette, no inner gaps
    for (let i = 0; i < 3; i++) { const y = (HAND_FINGERS[i][0] + HAND_FINGERS[i + 1][0]) / 2, l = Math.min(HAND_FINGERS[i][1], HAND_FINGERS[i + 1][1]) * kl; ln([[1.0, y * (1 + (sp - 1) * 0.3)], [0.8 + l, y * sp]], 10 + i); }
    tip = [0.82 + HAND_FINGERS[1][1] * kl + 0.11, 0.1 * sp];
    if (pr) handProp(pr, L([0.96, 0]), U, lw, t, a, ts, o);
  } else {
    piece(palm, 2);
    if (shape === 'grip' || shape === 'fist') under(L([0.96, 0]));
    piece(shape === 'pinch' ? rrPts(0.7, -0.46, 0.44, 0.64, 0.2) : rrPts(0.7, -0.46, 0.52, 0.92, 0.24), 3);                         // the curled fingers
    (shape === 'pinch' ? [-0.3, -0.08] : [-0.23, 0, 0.23]).forEach((y, i) => ln([[0.76, y], [1.14, y]], 20 + i, 0.6));
    if (shape === 'point' || shape === 'pinch') { piece(shape === 'point' ? handCap(0.84, 0.24, 1.7, 0.26, 0.17) : handCap(0.84, 0.28, 1.4, 0.42, 0.115), 4); tip = shape === 'point' ? [1.88, 0.26] : [1.5, 0.47];
      if (shape === 'point') { ln([[1.5, 0.16], [1.62, 0.15], [1.7, 0.2]], 31, 0.55); ln([[1.2, 0.1], [1.2, 0.4]], 32, 0.5); } }   // 12th chat: a full-width finger (was a thin stick) with a nail and a knuckle crease
    if (shape === 'pinch' || shape === 'point') under(L(tip));
    const th = { grip: [0.3, 0.42, 0.98, 0.16], fist: [0.32, 0.42, 0.92, 0.1], thumb: [0.26, 0.4, 1.5, 0.42], point: [0.3, 0.44, 0.96, 0.1], pinch: [0.28, 0.44, 1.36, 0.52] }[shape] || [0.3, 0.42, 0.98, 0.16];
    if (shape === 'thumb') { piece(handCap(0.16, 0.36, 1.26, 0.44, 0.175), 5); ln([[1.1, 0.52], [1.24, 0.55], [1.34, 0.49]], 30, 0.6); tip = [1.44, 0.44]; }   // a short fat thumb with its nail: never a finger
    else piece(handCap(th[0], th[1], th[2], th[3], 0.145), 5);                                                                       // the thumb, over the fingers
  }
  X.restore();
  return { wrist: [bx, by], palm: L([0.48, 0]), grip: L([0.96, 0]), tip: L(tip) };
}
function castArm(pts, fill, sd, LW, w1 = 54, w2 = 48) {                                            // a sleeve: upper arm, forearm, a flat cuff at the wrist
  const a = wobPts(dens(pts.slice(0, 2), 8), 1.3, sd), b = wobPts(dens(pts.slice(1), 8), 1.3, sd + 5);
  X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = CAST_LINE; X.lineWidth = w1 + 2 * LW; P(a, false); X.stroke(); X.lineWidth = w2 + 2 * LW; P(b, false); X.stroke();
  X.strokeStyle = fill; X.lineWidth = w1; P(a, false); X.stroke(); X.lineWidth = w2; P(b, false); X.stroke(); X.restore();
  const [ex, ey] = pts[1], [wx, wy] = pts[2], d = Math.hypot(wx - ex, wy - ey) || 1, ux = (wx - ex) / d, uy = (wy - ey) / d, hw = w2 / 2 + 5;
  castPoly(wobPts(densify([[wx - ux * 18 - uy * hw, wy - uy * 18 + ux * hw], [wx + ux * 4 - uy * hw, wy + uy * 4 + ux * hw], [wx + ux * 4 + uy * hw, wy + uy * 4 - ux * hw], [wx - ux * 18 + uy * hw, wy - uy * 18 - ux * hw]], 8), 1, sd + 9), fill, LW, CAST_LINE);
}
function contactShadow(x, y, w, a = 0.6) { X.save(); X.translate(x, y); X.scale(1, 0.18); const g = X.createRadialGradient(0, 0, 0, 0, 0, w / 2); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(-w / 2, -w / 2, w, w); X.restore(); }

function figure(o, who) {
  const t = twos(o.t ?? 0), s = o.s ?? 1, k = s * 420 / 1060, f = o.flip ? -1 : 1, seed = o.seed ?? (who.curl ? 1 : 7), boil = Math.floor((o.t ?? 0) * 12) % 3;
  const LW = Math.max(6, 2.1 / (k * zoomNow())), Pz = hPose(t, o.pose, o.blend), A = Pz.a, B = Pz.b, u = Pz.u, arc = Math.sin(u * Math.PI) * 40;
  const pick = key => (u < 0.5 ? A : B)[key];
  let aR = lp(A.aR, B.aR, u, arc), aL = lp(A.aL, B.aL, u, arc * 0.6), lR = lp(A.lR, B.lR, u), lL = lp(A.lL, B.lL, u);
  const dy = lerp(A.dy || 0, B.dy || 0, u), lean = lerp(A.lean || 0, B.lean || 0, u) + (o.lean || 0), br = Math.sin(t * 2.4 + seed) * 4;
  const hd = [lerp((A.hd || [0, 0])[0], (B.hd || [0, 0])[0], u), lerp((A.hd || [0, 0])[1], (B.hd || [0, 0])[1], u)];
  const shD = lerp(A.shDrop || 0, B.shDrop || 0, u);                                               // slumpDeep: shoulders sink and round
  if (pick('run')) { const ph = t * (o.run ?? 3) * Math.PI, sw = Math.sin(ph);                       // a running stride toward screen-right (flip to mirror)
    const leg = (H, q) => { const sw2 = Math.sin(q), b = Math.max(0, Math.cos(q)), kn = [H[0] + 48 * sw2 + 22 * b * Math.max(0, sw2), H[1] + 220 - 50 * b - 40 * b * Math.max(0, sw2)];   // swing fwd/back; bent + foot kicked up behind while it swings through
      return [H, kn, [kn[0] - Math.sin(1.15 * b) * 186, kn[1] + Math.cos(1.15 * b) * 186]]; };
    const arm = (S, sd, c) => { const v = (c + 1) / 2; return [S, [S[0] + sd * lerp(52, 42, v) - 20 * c, S[1] + lerp(122, 104, v)], [S[0] + sd * lerp(26, -8, v) + 30 * c, S[1] + lerp(162, 72, v)]]; };  // bent elbows, fists pump at the chest
    lR = leg(lR[0], ph); lL = leg(lL[0], ph + Math.PI); aR = arm(aR[0], 1, -sw); aL = arm(aL[0], -1, sw); }
  if (pick('runF')) { const ph = t * (o.run ?? 3) * Math.PI;                                       // runFront: running toward the camera in place (treadmill): knees lift in turn, fists pump
    const leg = (H, q) => { const L = Math.max(0, Math.sin(q)), sd = H[0] < 280 ? -1 : 1, kn = [H[0] + sd * 12 * L, H[1] + 220 - 120 * L]; return [H, kn, [kn[0] + sd * 6 * L, kn[1] + 186 - 66 * L]]; };
    const arm = (S, sd, c) => { const v = (c + 1) / 2; return [S, [S[0] + sd * 54, S[1] + lerp(132, 96, v)], [S[0] + sd * 18, S[1] + lerp(176, 62, v)]]; };
    lR = leg(lR[0], ph); lL = leg(lL[0], ph + Math.PI); aR = arm(aR[0], 1, -Math.sin(ph)); aL = arm(aL[0], -1, Math.sin(ph)); }
  if (pick('walk')) { const ph = t * (o.walk ?? 1.6) * Math.PI, sw = Math.sin(ph);                   // legs swing, arms counter-swing
    lR = [lR[0], [lR[1][0] + sw * 40, lR[1][1]], [lR[2][0] + sw * 70, lR[2][1] - Math.max(0, sw) * 18]]; lL = [lL[0], [lL[1][0] - sw * 40, lL[1][1]], [lL[2][0] - sw * 70, lL[2][1] - Math.max(0, -sw) * 18]];
    aR = [aR[0], [aR[1][0] - sw * 14, aR[1][1]], [aR[2][0] - sw * 30, aR[2][1]]]; aL = [aL[0], [aL[1][0] + sw * 14, aL[1][1]], [aL[2][0] + sw * 30, aL[2][1]]]; }
  if (pick('type')) { const tp = o.tap ?? 6, a = Math.sin(t * tp * Math.PI) > 0 ? 1 : 0; aR[2] = [aR[2][0], aR[2][1] - a * 6]; aL[2] = [aL[2][0], aL[2][1] - (1 - a) * 6]; }
  // the upper body (shoulders up) moves with dy + breath; for strain it leans about the hip
  const up = ([x, y], hb = 1) => { let X1 = x, Y1 = y + dy + br * hb * ((1040 - y) > 400 ? 1 : 0); if (lean) { const c = Math.cos(lean), sn = Math.sin(lean); [X1, Y1] = [280 + (X1 - 280) * c - (Y1 - 600 - dy) * sn, 600 + dy + (X1 - 280) * sn + (Y1 - 600 - dy) * c]; } return [X1, Y1]; };
  aR = aR.map(p => up(p)); aL = aL.map(p => up(p));
  const tip = lerp(A.tip || 0, B.tip || 0, u);                                                    // tiptoe (design px): the body rises, the legs reach down so the feet stay on the floor
  if (tip) { lR = lR.map((q, i) => [q[0], q[1] + tip * i / 2]); lL = lL.map((q, i) => [q[0], q[1] + tip * i / 2]); }
  const W = ([px, py]) => [o.x + f * k * (px - 280), o.y + k * (py - 1040 - tip)];
  const sitting = !!pick('sit'), back = !!(o.back ?? pick('back')), top = o.top || who.top, legs = o.legs || who.legs;
  if (o.shadow !== false) contactShadow(o.x, o.y, (sitting ? 300 : 330) * k, sitting ? 0.45 : 0.6);
  X.save(); X.translate(o.x, o.y); X.scale(f * k, k); X.translate(-280, -1040 - tip);
  if (o.dim) X.filter = `brightness(${1 - 0.7 * o.dim})`;
  // legs + shoes
  const shoe = (p, sd) => castPoly(wobPts(rrPts(p[0] - 42, p[1] - 10, 84, 38, 18), 1, sd), CN.shoe, LW * 0.85, CAST_LINE);
  const toe = (p, sd) => { const d = p[0] < 280 ? -1 : 1, x = v => p[0] + d * v;                       // tiptoe (12th chat): the cartoon tiptoe, each shoe in profile turned out, heel high, toe on the floor
    castPoly(wobPts(densify([[x(-22), p[1] - 16], [x(14), p[1] - 12], [x(34), p[1] + 12], [x(52), p[1] + 24], [x(50), p[1] + 34], [x(22), p[1] + 34], [x(-12), p[1] + 14], [x(-24), p[1] + 2]], 8), 1, sd), CN.shoe, LW * 0.85, CAST_LINE);
    contactShadow(x(36), p[1] + 34, 60, 0.55); };
  castLimb(X, lL, 50, legs, 11 + boil, LW); castLimb(X, lR, 50, legs, 12 + boil, LW); if (tip > 8) { toe(lL[2], 13); toe(lR[2], 14); } else { shoe(lL[2], 13); shoe(lR[2], 14); }
  // arms behind the torso
  const front = u < 0.5 ? !!A.front : !!B.front, pockets = !!pick('pockets'), fore = lerp(A.fore || 48, B.fore || 48, u);
  const toWrist = pts => { if (pockets) return pts; const [ex, ey] = pts[1], [hx2, hy2] = pts[2], d = Math.hypot(hx2 - ex, hy2 - ey) || 1;   // the sleeve ends at the wrist; HAND draws from there
    return [pts[0], pts[1], [hx2 - (hx2 - ex) / d * 17, hy2 - (hy2 - ey) / d * 17]]; };
  const arm = (pts0, sd) => { const pts = toWrist(pts0); if (o.sleevesUp) { castLimb(X, pts.slice(0, 2), 52, top, sd, LW); castLimb(X, pts.slice(1), 38, CN.off, sd + 3, LW * 0.7, CN.stone);
      X.save(); X.fillStyle = top; ell(pts[1][0], pts[1][1], 30, 24); X.fill(); X.restore(); } else castArm(pts, top, sd, LW, 54, fore); };
  if (!front) { arm(aL, 21 + boil); arm(aR, 22 + boil); }
  // torso
  const T = [[200, 282], [360, 282], [384, 320], [372, 470], [366, 612], [194, 612], [188, 470], [176, 320]].map(p => up(shD && p[1] < 400 ? [p[0] + (280 - p[0]) * (p[1] < 300 ? 0.14 : 0.1) * shD / 40, p[1] + shD * (p[1] < 300 ? 1 : 0.8)] : p, p[1] < 400 ? 1 : 0.3));
  castPoly(wobPts(densify(T, 10), 1.3, 31 + boil), top, LW, CAST_LINE);
  if (sitting && (o.lap ?? !!pick('lap'))) for (const sd of [-1, 1]) {                            // front-on lap: thighs come toward the camera over the belly
    const xx = x => 280 + sd * (x - 280), th = rrPts(283, 736, 122, 118, 40).map(([x, y]) => [xx(x), y]);
    castPoly(wobPts(densify(th, 8), 1.2, 81 + boil + sd), legs, LW, CAST_LINE);
    castPoly(wobPts(densify([[xx(292), 744], [xx(396), 744], [xx(400), 790], [xx(346), 800], [xx(290), 790]], 8), 1, 83 + sd), 'rgba(200,196,188,0.13)', 0);   // the thigh's top, catching light
    chalkPath(dens([[xx(296), 798], [xx(346), 806], [xx(396), 798]], 6), LW * 0.7, 'rgba(200,196,188,0.55)', 85 + sd); }       // where the thigh turns down into the knee
  if (pockets) for (const sd of [1, -1]) { const xx = x => sd > 0 ? x : 560 - x; castPoly([[xx(208), 492], [xx(218), 590], [xx(268), 590], [xx(268), 492]].map(p => up(p, 0)), top, 0);
    chalkPath(dens([[xx(208), 494], [xx(213), 540], [xx(218), 588]].map(p => up(p, 0)), 6), 5, 'rgba(200,196,188,0.8)', 70 + sd); }
  if (o.towel) { const tw = [[328, 268], [394, 280], [408, 336], [402, 452], [364, 458], [354, 334]].map(p => up(p));
    castPoly(wobPts(densify(tw, 8), 1.2, 41), '#8E8B85', LW * 0.8, CN.stone); [[0.35], [0.6]].forEach(([v], i) => chalkPath([[lerp(tw[5][0], tw[4][0], v) + 4, lerp(tw[5][1], tw[4][1], v)], [lerp(tw[2][0], tw[3][0], v) - 4, lerp(tw[2][1], tw[3][1], v)]], 4, '#6E6B66', 44 + i)); }
  if (front) { arm(aL, 21 + boil); arm(aR, 22 + boil); }
  // neck + head
  const hc = up([280 + hd[0], 150 + hd[1]]), look = o.look ?? (u < 0.5 ? A.look : B.look) ?? 0, yaw = back ? 0 : look * 0.35, hr = 102, hx = hc[0] + yaw * 6, hy = hc[1];
  const nk = up([258, 238 + shD]); castPoly(wobPts(rrPts(nk[0], nk[1], 44, 52, 8), 0.8, 51), '#B6B2AA', LW * 0.7, CN.stone);
  const head = []; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; head.push([hx + Math.cos(a) * hr, hy + Math.sin(a) * hr * 1.02]); }
  const hp = wobPts(head, 1.5, 61 + boil), sh = -(o.light ?? -1) * f;                     // shade on the side away from the light
  X.save(); P(hp); X.fillStyle = CN.off; X.fill(); X.clip();
  X.fillStyle = back ? 'rgba(120,117,110,0.42)' : 'rgba(120,117,110,0.30)'; X.beginPath(); X.ellipse(hx - sh * 66, hy + 8, hr * 1.04, hr * 1.18, 0, 0, 7); X.rect(hx - 300, hy - 300, 600, 600); X.fill('evenodd');
  X.restore(); castPoly(hp, null, LW, CN.stone);
  if (who.hair) drawHair(who.hair, hx, hy, hr, hp, LW, back, f);
  if (who.curl) {                                                                            // THE CROWN CURL: rises from the crown and turns over once
    const ctop = hy - hr + 4, cxc = hx + 8 + yaw * 10, cp = [[cxc, ctop + 10], [cxc - 2, ctop - 8], [cxc - 3, ctop - 22]];
    for (let i = 0; i <= 44; i++) { const tt = i / 44, a = Math.PI + tt * 1.72 * Math.PI, r2 = 21 - 13 * tt; cp.push([cxc + 18 + Math.cos(a) * r2, ctop - 26 + Math.sin(a) * r2 * 1.05]); }
    const cw = wobPts(cp, 0.8, 71 + boil); X.save(); X.lineCap = 'round'; X.lineJoin = 'round'; X.strokeStyle = CN.stone; X.lineWidth = Math.max(15, LW * 2.4); P(cw, false); X.stroke();
    X.strokeStyle = CN.off; X.lineWidth = Math.max(7, LW * 1.1); P(cw, false); X.stroke(); X.restore(); }
  if (!back) {                                                                               // face: dot eyes, half lids, short brows, a mouth line; deadpan
    const fY = lerp(A.faceY || 0, B.faceY || 0, u), fx = hx + yaw * 34, ey = hy + 6 + fY, ex = 36, lookY = o.lookY ?? (u < 0.5 ? A.lookY : B.lookY) ?? 0, lx = look * 8, ly = lookY * 6;
    const lid = o.lid ?? (u < 0.5 ? A.lid : B.lid) ?? 0.5, shut = o.eyes === 'closed' || (o.eyes !== 'open' && !!pick('shut')) || blinkAt(o.t ?? 0, seed);
    const bw = typeof o.brow === 'number' ? o.brow : o.brow === 'frown' ? 1 : o.brow === 'flat' ? 0 : (pick('frown') || 0);
    X.save(); X.strokeStyle = CN.face; X.fillStyle = CN.face; X.lineCap = 'round';
    for (const sd of [-1, 1]) { const x = fx + sd * ex * (1 - sd * yaw * 0.18), y = ey;
      if (shut) { X.lineWidth = 5; X.beginPath(); X.moveTo(x - 14, y + 2); X.quadraticCurveTo(x, y + 6, x + 14, y + 2); X.stroke(); }
      else { X.beginPath(); X.arc(x + lx, y + ly, 8.5, 0, 7); X.fill(); X.lineWidth = 5; X.beginPath(); X.moveTo(x - 15, y - 11 + lid * 9); X.quadraticCurveTo(x, y - 15 + lid * 9, x + 15, y - 11 + lid * 9); X.stroke(); }
      const inner = sd < 0 ? x + 14 : x - 14, outer = sd < 0 ? x - 16 : x + 16; X.lineWidth = 6; X.beginPath(); X.moveTo(outer, y - 34); X.lineTo(inner, y - 34 + bw * 7); X.stroke(); }
    const mw = 30 - fY * 0.25, mx = fx + look * 4, my = hy + 56 + fY * 0.9, md = o.mouth ?? 0;
    X.lineWidth = 5.5; X.beginPath(); X.moveTo(mx - mw / 2, my - md * 3); X.quadraticCurveTo(mx, my + md * 4, mx + mw / 2, my - md * 2); X.stroke();
    if (o.teeth ?? pick('teeth')) { X.lineWidth = 3; X.beginPath(); X.moveTo(mx - mw * 0.32, my - 4); X.lineTo(mx - mw * 0.32, my + 5); X.moveTo(mx + mw * 0.05, my - 5); X.lineTo(mx + mw * 0.05, my + 4); X.stroke(); }
    X.restore(); }
  X.restore();
  // props in the hands, then the hands over them (world px)
  const hR = W(aR[2]), hL = W(aL[2]);
  const HU = 38 * k, cyB = o.y + k * (420 + dy - 1040 - tip), hShape = HPOSE_HAND.get(u < 0.5 ? A : B) || 'rest';
  for (const [side, hw, el] of [['R', hR, W(aR[1])], ['L', hL, W(aL[1])]]) { const cb = o.hold && o.hold[side], pr = (o.prop && o.prop[side]) || (side === 'R' && !cb && pick('drink') ? { kind: 'glass', ang: -0.6 * f, scale: 1.5 } : side === 'R' && !cb && pick('phone') ? { kind: 'phone', glow: 0.55, scale: 1.25 } : undefined);
    if (pockets) { if (cb) { X.save(); cb(hw[0], hw[1], k, o.t ?? 0); X.restore(); } continue; }
    const ang = Math.atan2(hw[1] - el[1], hw[0] - el[0]), ux = Math.cos(ang), uy = Math.sin(ang);   // the hand follows the forearm; wrist = 17 design px back
    let ts = Math.sign(-uy * (o.x - hw[0]) + ux * (cyB - hw[1])) || 1; if (back) ts = -ts;          // thumb toward the body's middle (away when seen from behind)
    const shape = (typeof o.hand === 'string' ? o.hand : o.hand && o.hand[side]) || (pr && !(side === 'R' && pick('hand')) ? undefined : cb ? 'grip' : side === 'R' && pick('hand') ? pick('hand') : hShape);   // o.hand always wins
    X.save(); if (o.dim) X.filter = `brightness(${1 - 0.7 * o.dim})`;
    HAND({ x: hw[0] - ux * 17 * k, y: hw[1] - uy * 17 * k, ang, size: HU, thumb: ts, shape, prop: pr, t: o.t, seed: 42 + (side === 'R' ? 0 : 9), propFlip: f,
      under: cb ? () => cb(hw[0], hw[1], k, o.t ?? 0) : null, lw: Math.max(LW * 0.8 * k, 1.6 / zoomNow()) });
    X.restore(); }
  return { head: W([hx, hy]), headR: hr * k, hands: { R: hR, L: hL }, feet: [o.x, o.y], k };
}
function drawHair(kind, hx, hy, hr, hp, LW, back, f) {
  const HC = '#5B5C62', r = rng(77);
  X.save(); P(hp); X.clip(); X.fillStyle = HC;
  if (kind === 'crop' || kind === 'side' || kind === 'bun') { const fr = [], low = back ? 0.35 : (kind === 'bun' ? -0.3 : -0.42);
    for (let i = 0; i <= 24; i++) { const x = hx - hr - 4 + i / 24 * (2 * hr + 8), part = kind === 'side' ? (x - hx) * 0.45 : Math.abs(x - hx) * 0.22; fr.push([x, hy + hr * low + part + (kind === 'crop' ? (r() - 0.5) * 16 : 0)]); }
    P([[hx - hr - 10, hy - hr - 20], [hx + hr + 10, hy - hr - 20], ...fr.reverse()]); X.fill(); }
  if (kind === 'cap') { X.fillStyle = '#4A4B51'; X.fillRect(hx - hr - 10, hy - hr - 20, 2 * hr + 20, hr * 0.62 + 20); }
  X.restore(); castPoly(hp, null, LW, CN.stone);
  if (kind === 'bun') { const bp = []; for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; bp.push([hx + 6 + Math.cos(a) * 34, hy - hr - 18 + Math.sin(a) * 28]); } castPoly(wobPts(bp, 1, 81), HC, LW * 0.8, CN.stone); }
  if (kind === 'cap') { const bp = [[hx - hr * 0.95, hy - hr * 0.38], [hx + hr * 1.55, hy - hr * 0.42], [hx + hr * 1.5, hy - hr * 0.26], [hx - hr * 0.9, hy - hr * 0.22]];
    castPoly(wobPts(densify(bp, 10), 1, 82), '#3A3B40', LW * 0.8, CN.stone); }
  if (kind === 'crop') { const cp = [], n = 26, a0 = Math.PI + 0.32, a1 = 2 * Math.PI - 0.32;              // a short crop: a low cap of hair hugging the skull, a soft uneven top edge
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, rr = hr + 7 + Math.sin(i * 2.1) * 1.6 + (i % 3 === 1 ? 2 : 0); cp.push([hx + Math.cos(a) * rr, hy + Math.sin(a) * rr]); }
    for (let i = n; i >= 0; i--) { const a = a0 + (a1 - a0) * i / n; cp.push([hx + Math.cos(a) * (hr - 3), hy + Math.sin(a) * (hr - 3)]); }
    const wp = wobPts(cp, 0.8, 83); castPoly(wp, HC, 0); X.save(); X.lineJoin = 'round'; X.lineCap = 'round'; X.lineWidth = LW * 0.8; X.strokeStyle = CN.stone;
    X.beginPath(); wp.slice(0, n + 1).forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.stroke(); X.restore();
    [[-0.62, 0.5], [-0.2, 0.55], [0.22, 0.55], [0.6, 0.5]].forEach(([u, l], i) => { const x = hx + u * hr, y = hy - Math.sqrt(1 - u * u) * hr;
      chalkPath([[x, y + 2], [x + 3 * Math.sign(u || 1), y - 5 * l]], 2.2, '#727379', 95 + i); }); }   // a few short strand marks
}
function HERO(o) { return figure(o, { curl: true, top: CN.top, legs: CN.legs }); }
function OTHER(o) { return figure({ seed: 5 + (o.hair || 'crop').length, ...o }, { curl: false, hair: o.hair || 'crop', top: '#3A3B41', legs: '#202126' }); }

function RAT(o) {
  const t = twos(o.t ?? 0), s = o.s ?? 1, f = o.flip ? -1 : 1, pose = o.pose || 'walk', lw = Math.max(3, 1.8 / (s * zoomNow()));
  const ph = t * (o.walk ?? 3) * Math.PI, bob = pose === 'walk' ? Math.abs(Math.sin(ph)) * 3 : 0, sn = pose === 'sniff' ? Math.sin(t * 22) * 3 : 0;
  contactShadow(o.x, o.y, 150 * s, 0.55);
  X.save(); X.translate(o.x, o.y); X.scale(f * s, s);
  const fill = CN.chalkW, edge = CN.stone, poly = (pts, sd) => castPoly(wobPts(pts, 0.8, sd + Math.floor((o.t ?? 0) * 12) % 3), fill, lw, edge);
  const tail = pose === 'sit' ? [[-46, -12], [-80, -3], [-112, -4], [-138, -15]] : [[-48, -22], [-88, -30], [-120, -22], [-146, -6]];
  chalkPath(dens(tail.map(([x, y], i) => [x, y + (i > 1 ? Math.sin(t * 3 + i) * 4 : 0)]), 4), lw * 1.3, edge, 3);
  chalkPath(dens(tail.map(([x, y], i) => [x, y + (i > 1 ? Math.sin(t * 3 + i) * 4 : 0)]), 4), lw * 0.6, fill, 4);
  if (pose === 'sit') {
    // seated upright, side-on (8 Dec 2026): a round haunch, the chest rising forward into a pointed head, one silhouette (no egg);
    // a long hind foot flat on the floor, the thigh curve, front paws held at the chest, a round ear, whiskers
    const ov = (cx, cy, rx, ry, rot = 0, n = 26) => { const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283, x = Math.cos(a) * rx, y = Math.sin(a) * ry; p.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]); } return p; };
    const hx = 30, hy = -96 + sn, bd = Math.floor((o.t ?? 0) * 12) % 3;
    const sil = [ov(-14, -32, 40, 31), ov(12, -62, 22, 38, 0.45), [[hx - 22, hy + 14], [hx - 16, hy - 12], [hx + 4, hy - 20], [hx + 26, hy - 10], [hx + 40, hy + 4], [hx + 37, hy + 10], [hx + 14, hy + 18], [hx - 6, hy + 24]]].map((p, i) => wobPts(p, 0.8, 5 + i + bd));
    X.save(); X.lineJoin = 'round'; X.strokeStyle = edge; X.lineWidth = lw * 2; for (const p of sil) { P(p); X.stroke(); } X.fillStyle = fill; for (const p of sil) { P(p); X.fill(); } X.restore();
    poly(handCap(-8, -5, 30, -4, 5.5), 8);                                                       // hind foot
    chalkPath(dens([[-36, -40], [-24, -54], [-6, -56], [8, -44]], 4), lw * 0.9, edge, 9);       // thigh
    chalkPath(dens([[22, -78], [30, -70], [36, -64]], 4), lw * 0.9, edge, 10);                 // fore-arm line
    poly(handCap(31, -66, 41, -60, 5), 11); poly(handCap(27, -57, 38, -52, 5), 12);            // front paws
    poly(ov(hx - 8, hy - 20, 11, 13, -0.3, 18), 13); chalkPath([[hx - 12, hy - 20], [hx - 8, hy - 28], [hx - 3, hy - 21]], lw * 0.7, '#B6B2AA', 14);   // ear
    circ(hx + 16, hy - 2, 3.2); X.fillStyle = CN.face; X.fill(); circ(hx + 40, hy + 4, 3); X.fill();
    X.globalAlpha = 0.6; for (const a of [-0.25, 0, 0.25]) chalkPath([[hx + 38, hy + 5], [hx + 60, hy + 5 + a * 40 + sn]], 1.5, CN.chalk, 30);
    X.restore(); return { nose: [o.x + f * (hx + 40) * s, o.y + (hy + 4) * s], body: [o.x, o.y - 50 * s] }; }
  const body = []; for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283; body.push([Math.cos(a) * 54, -28 - bob + Math.sin(a) * 25]); }
  const legs = [[-34, 0], [-18, 0], [22, 0], [38, 0]];
  legs.forEach(([x], i) => { const sw = pose === 'walk' ? Math.sin(ph + (i % 2) * Math.PI) * 9 : 0; chalkPath([[x, -18 - bob], [x + sw, -2]], lw * 1.5, edge, 20 + i); });
  poly(body, 5); const hx = 50, hy = -32 - bob + sn;
  poly([[hx - 16, hy - 16], [hx + 10, hy - 14], [hx + 40, hy + 2], [hx + 10, hy + 14], [hx - 16, hy + 14]], 6);
  circ(hx - 4, hy - 20, 12); X.fillStyle = fill; X.fill(); X.lineWidth = lw; X.strokeStyle = edge; X.stroke();
  circ(hx + 12, hy - 3, 3.4); X.fillStyle = CN.face; X.fill(); circ(hx + 40, hy + 2, 3.2); X.fill();
  X.globalAlpha = 0.6; for (const a of [-0.25, 0, 0.25]) chalkPath([[hx + 38, hy + 3], [hx + 62, hy + 3 + a * 40 + sn]], 1.5, CN.chalk, 30);
  X.restore(); return { nose: [o.x + f * (hx + 40) * s, o.y + hy * s], body: [o.x, o.y - 28 * s] };
}
