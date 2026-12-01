// CAST for The War Before the Gods (sketch, plain look). One function per character, used the same way in every scene, so a
// character looks the same everywhere (CONTINUITY.md lists every costume). Breathing, blinks, talk mouths and twos are built in.
//
// god(o): the figure every person in this story is drawn with (person() from look_plain.js, grown for gods and giants):
//   NOTE brow: with flip true the sign reverses (brow +1 is the frown on a flipped figure); check the still, scenes already rely on this.
//   { t, x, y, s, flip, L, R, eyes, mouth, talk, look, walk, acc, seed }  exactly as person() (x, y = between the feet on the ground;
//     s = 1 is 420 px tall; L/R = pose name, [x, y] in arm lengths, or poseAt(t, [[t0,'rest'],[t1,'point']]))
//   extra poses: 'face' (hands over the face), 'head' (hands on head), 'cradle' (both hands in front, holding a baby), 'reach' (up and
//     forward), 'present' (palm out, low), 'fist' (a fist raised to the chest), 'throw' (behind and up), 'block' (forearm over the eyes)
//   body: 'stand' | 'sit' (on a seat, thighs forward) | 'kneel' | 'crouch'   (y is still the ground under the figure)
//   robe colour (a long robe over the legs; feet show at the hem), tunic (a short one), beard colour, hairLong colour, crown 'gold'|'dark',
//   wreath colour, veil colour, belly 0..1, eye1 (one round eye: Cyclopes), heads n (more heads: Hundred-Handers), arms n (more arms,
//   spread 0..1 opens them like a tree), wings colour (+ flap 0..1), helmet colour, glow colour (a soft light behind), stars (skin of
//   stars), stone (skin of stone), tilt radians (head tips about the neck: + forward/down, - back/up), sil (a black silhouette, no light eyes), blink false (no random blinks: drive eyes yourself), lookY -1..1 (the one eye up/down), lookUp -1..1 (two eyes up/down), shine 0..1 (the Titans' newborn shine), dim 0..1 (darkened for night or silhouette: 1 = black shape)
// Returns { head: [x, y], R, hands: [[x, y], [x, y]], mouth: [x, y], top: y of the head's top } in world px (w2s() for screen px).
//
// Characters (call these; never god() with new colours in a scene):
//   KRONOS (crown from chapter 4: pass crown:'dark'), RHEA (belly), ZEUS (young: true for the boy in Crete, before the beard), HESIOD,
//   TITAN(i) i = 0..11 (0 Oceanus .. 10 Rhea's place, 11 Kronos's place: call RHEA / KRONOS for those), CYCLOPS(i) i = 0 Brontes, 1 Steropes,
//   2 Arges, HUNDRED(i) i = 0 Cottus, 1 Briareos, 2 Gyes, APHRODITE, DIONE, NIGHT, DAY, FURY(i), GIANT(i), ASHNYMPH(i), HESTIA, DEMETER,
//   HERA, HADES, POSEIDON (grown), STYX, STYXCHILD(i) i = 0 Zeal, 1 Victory, 2 Power, 3 Force, ATLAS, PROMETHEUS, MENOETIUS, HUMAN(i)
//   (the golden race and the people far below), NYMPH(i) (Crete), GUARD(i) (Apollodorus's armed dancers), LIAR (the god who lied)
// Big shapes and props (not people):
//   GAIA_FACE(t, x, y, s, o)   Gaia's face in the land, rock or floor (o.dark 0..1 = night): o.kind 'hill'|'rock'|'floor', eyes 'open'|'half'|'closed'|'big',
//                              mouth 'flat'|'smile'|'frown'|'O', talk 'GAIA', look -1..1, up -1..1 (eyes up/down), crack 0..1, lean 0..1; returns { eyes:[[x,y],[x,y]], mouth:[x,y], R }
//   GAIA_BODY(o)               Gaia as a huge woman of earth (Crete): god() options; grass hair, earth skin
//   OURANOS_FACE(t, x, y, s, o) the bearded face of stars in the sky: eyes, mouth, talk 'OURANOS', look, brow (-1 frown .. 1 calm),
//                              scar 0..1 (dark where the cut was, after chapter 3), far 0..1 (faint and small, high above). Never afraid.
//   SKY_HAND(t, x, y, s, o)    Ouranos's huge hand of stars (o.press 0..1 bends it down, o.point)
//   EREBUS(t, x, y, s, o)      a heavy fog of black with a vague face;  GLOW(t, x, y, s, col)  Eros EROS_COL / Desire DESIRE_COL / Aether AETHER_COL
//   SICKLE(x, y, s, rot, o)    the jagged grey sickle (x, y = where the hand grips the handle, the blade rises above it; rot in radians; o.glint 0..1 = a halo + four-point star on the blade's top edge)
//   BOLT(t, x, y, s, rot, o)   Zeus's thunderbolt (handle at x, y)
//   BABY(t, x, y, s, o)        a swaddled newborn (o.hair colour, o.fist); STONE_BUNDLE(x, y, s, o) the stone wrapped like a baby (o.open 0..1)
//   HAMMER(x, y, a, s, skin, glow) a smith hammer in a fist;  ANVIL(x, y, s, rot)  ROCK(x, y, s, seed)  CHAIN(x1, y1, x2, y2, s)  HELMET(x, y, s)  JAR(x, y, s)  SHIELD(x, y, s, rot)  STAFF(x1,y1,x2,y2,s)
const DARK = '#1e1a18';
function mixHex(a, b, u) { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((x, i) => Math.round(lerp(x, B[i], clamp(u))).toString(16).padStart(2, '0')).join(''); }
const POSE_X = { face: [-0.35, -0.55], head: [0.3, -0.85], cradle: [-0.35, 0.35], reach: [0.75, -0.75], present: [0.8, 0.2], fist: [-0.1, 0.15], throw: [-0.2, -0.95], block: [-0.15, -0.6] };
Object.assign(POSE, POSE_X);

function god(o) {
  const t = twos(o.t), s = o.s ?? 1, f = o.flip ? -1 : 1, seed = o.seed ?? 1, dim = o.sil ? 1 : (o.dim ?? 0);
  const tone = c => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
  const sk = tone(o.stars ? '#26305a' : o.stone ? '#8a8276' : (o.skin || '#e0b48c')), bd = tone(o.body || o.robe || o.tunic || '#4f7cac');
  const br = Math.sin(t * 2.4 + seed) * 3 * s, walk = o.walk || 0, ph = t * walk * Math.PI, pose = o.body2 || o.pose || 'stand';
  const drop = pose === 'sit' ? 40 * s : pose === 'kneel' ? 62 * s : pose === 'crouch' ? 88 * s : 0;
  const hipY = o.y - 150 * s + drop, shY = o.y - 290 * s + drop + br * 0.5, hx = o.x, R = 58 * s * (o.headK || 1);
  const headY = shY - 72 * s + br, headX = hx + (o.look || 0) * 6 * s, bob = walk ? Math.abs(Math.sin(ph)) * 9 * s : 0;
  X.save(); X.translate(0, -bob); X.lineCap = 'round'; X.lineJoin = 'round';
  if (o.glow) { const g = X.createRadialGradient(hx, shY + 40 * s, 10 * s, hx, shY + 40 * s, 330 * s); g.addColorStop(0, o.glow); g.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = g; X.fillRect(hx - 340 * s, shY - 300 * s, 680 * s, 680 * s); }
  if ((o.shine || 0) > 0) { const g = X.createRadialGradient(hx, shY + 60 * s, 10 * s, hx, shY + 60 * s, 300 * s); g.addColorStop(0, `rgba(255,240,200,${0.45 * o.shine})`); g.addColorStop(1, 'rgba(255,240,200,0)'); X.fillStyle = g; X.fillRect(hx - 320 * s, shY - 260 * s, 640 * s, 640 * s); }
  { ell(o.x, o.y + 4, 80 * s, 12 * s); X.fillStyle = `rgba(0,0,0,${0.22 * (1 - dim * 0.5)})`; X.fill(); }
  if (o.wings) for (const k of [-1, 1]) { const fl = (o.flap ?? 0.5) + Math.sin(t * 5 + seed) * 0.08;   // Furies: two dark wings behind the shoulders
    X.save(); X.translate(hx + k * 40 * s, shY + 20 * s); X.rotate(k * (0.3 - fl * 0.6)); X.scale(k, 1);
    P([[0, 0], [150 * s, -170 * s], [260 * s, -120 * s], [220 * s, -40 * s], [250 * s, 20 * s], [170 * s, 30 * s], [190 * s, 90 * s], [60 * s, 60 * s]]); X.fillStyle = tone(o.wings); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(tone(o.wings), 0.5); X.stroke(); X.restore(); }
  if (o.arms) { const n = o.arms, sp = o.spread ?? 0.35;                                               // Hundred-Handers: a fan of arms behind
    for (let i = 0; i < n; i++) { const k = i % 2 ? 1 : -1, j = Math.floor(i / 2) / Math.max(1, n / 2 - 1), a = -Math.PI / 2 + k * (0.35 + j * (0.5 + 1.6 * sp)) + Math.sin(t * 1.6 + i) * 0.05;
      const L = (190 + 40 * rnd(i + seed)) * s, ax = hx + k * 50 * s, ay = shY + 30 * s, mx = ax + Math.cos(a) * L * 0.5, my = ay + Math.sin(a) * L * 0.5 + 10 * s, ex = ax + Math.cos(a + k * 0.25) * L, ey = ay + Math.sin(a + k * 0.25) * L;
      X.strokeStyle = shade(sk, 0.78); X.lineWidth = 20 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke(); circ(ex, ey, 12 * s); X.fillStyle = shade(sk, 0.9); X.fill(); } }
  if (o.hairLong) { const hl = tone(o.hairLong); rr(headX - R * 1.05, headY - R * 0.6, R * 2.1, R * 2.6, R * 0.8); X.fillStyle = hl; X.fill(); }
  const legs = (sx2, sy2, kx, ky, fx2, fy2, w) => { line(sx2, sy2, kx, ky, w, tone('#3a3a48')); line(kx, ky, fx2, fy2, w * 0.92, tone('#3a3a48')); ell(fx2 + f * 12 * s, fy2, 26 * s, 12 * s); X.fillStyle = tone('#2a2a30'); X.fill(); };
  for (const k of [-1, 1]) {                                                                           // legs by body pose
    const lx = hx + k * 24 * s;
    if (pose === 'sit') legs(lx, hipY, lx + f * 95 * s, hipY + 6 * s, lx + f * 100 * s, o.y, 34 * s);
    else if (pose === 'kneel') legs(lx, hipY, lx + f * 40 * s, o.y - 14 * s, lx - f * 70 * s, o.y - 6 * s, 34 * s);
    else if (pose === 'crouch') legs(lx, hipY, lx + f * 70 * s + k * 8 * s, hipY - 40 * s, lx + f * 20 * s + k * 14 * s, o.y, 34 * s);
    else { const sw = walk ? Math.sin(ph + (k > 0 ? 0 : Math.PI)) * 34 * s : 0, lift = walk ? Math.max(0, Math.cos(ph + (k > 0 ? 0 : Math.PI))) * 14 * s : 0;
      legs(lx, hipY, (lx + hx + k * 26 * s + sw) / 2, (hipY + o.y - lift) / 2, hx + k * 26 * s + sw, o.y - lift, 34 * s); }
  }
  // body: robe to the feet, a tunic to the knee, or the plain body
  const hem = pose === 'stand' ? o.y - 22 * s : pose === 'sit' ? hipY + 20 * s : o.y - 10 * s, hw = 66 * s;
  if (o.robe) { const sway = walk ? Math.sin(ph) * 8 * s : 0;
    if (pose === 'sit') { rr(hx - hw, shY - 10 * s, hw * 2, hipY - shY + 40 * s, 30 * s); X.fillStyle = bd; X.fill(); rr(hx + (f > 0 ? -hw : -hw - 120 * s), hipY - 20 * s, hw * 2 + 120 * s, 62 * s, 24 * s); X.fill();
      P([[hx + f * 80 * s, hipY + 20 * s], [hx + f * 140 * s, hipY + 20 * s], [hx + f * 150 * s, o.y - 30 * s], [hx + f * 70 * s, o.y - 30 * s]]); X.fill(); }
    else if (pose === 'kneel') {                                                                       // kneeling: the robe folds over the thigh to the knee on the ground, heels behind
      P([[hx - hw, shY - 6 * s], [hx + hw, shY - 6 * s], [hx + hw * 1.2, hipY + 10 * s], [hx - hw * 1.2, hipY + 10 * s]]); X.fillStyle = bd; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(bd, 0.55); X.stroke();
      P([[hx - f * hw * 1.25, hipY - 30 * s], [hx + f * hw * 0.6, hipY - 30 * s], [hx + f * 120 * s, o.y - 40 * s], [hx + f * 130 * s, o.y - 2 * s], [hx - f * 110 * s, o.y - 2 * s], [hx - f * hw * 1.35, hipY + 20 * s]]); X.fill(); X.stroke(); }
    else { P([[hx - hw, shY - 6 * s], [hx + hw, shY - 6 * s], [hx + hw * 1.45 + sway, hem], [hx - hw * 1.45 + sway, hem]]); X.fillStyle = bd; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(bd, 0.55); X.stroke(); }
    if (o.belly) { ell(hx + f * 40 * s, hipY - 30 * s, 52 * s * o.belly + 1, 62 * s * o.belly + 1); X.fillStyle = bd; X.fill(); }
    if (o.sash) { line(hx - hw * 0.9, shY + 4 * s, hx + hw * 0.9, hipY - 40 * s, 16 * s, tone(o.sash)); }
    rr(hx - hw * 1.02, hipY - 64 * s, hw * 2.04, 16 * s, 6 * s); X.fillStyle = tone(o.belt || shade(o.robe, 0.6)); X.fill(); }
  else { rr(hx - 64 * s, shY - 10 * s, 128 * s, hipY - shY + 30 * s + (o.tunic ? 60 * s : 0), 34 * s); X.fillStyle = bd; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(bd, 0.5); X.stroke(); }
  if (o.apron) { rr(hx - 50 * s, shY + 50 * s, 100 * s, hipY - shY + 30 * s, 12 * s); X.fillStyle = tone(o.apron); X.fill(); }
  if (o.armour) { rr(hx - 60 * s, shY - 4 * s, 120 * s, 120 * s, 20 * s); X.fillStyle = tone(o.armour); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(tone(o.armour), 0.5); X.stroke(); for (let i = 0; i < 3; i++) line(hx - 50 * s, shY + 30 * s + i * 28 * s, hx + 50 * s, shY + 30 * s + i * 28 * s, 3 * s, shade(tone(o.armour), 0.6)); }
  if (o.stars) for (let i = 0; i < 14; i++) { circ(hx + (rnd(i * 3 + seed) - 0.5) * 120 * s, shY + rnd(i * 5 + seed) * (hipY - shY + 120 * s), (2 + 2 * rnd(i)) * s); X.fillStyle = `rgba(255,250,220,${0.5 + 0.5 * Math.sin(t * 3 + i)})`; X.fill(); }
  const hands = [];
  for (const [side, p] of [[-1, o.L], [1, o.R]]) {                                                     // arms: two bones on an arc (person())
    let [px, py] = poseOf(p); const L = 150 * s, sx = hx + side * 58 * s, sy = shY + 12 * s;
    let tx = sx + side * px * L, ty = sy + py * L;
    if (p === 'cradle') { tx = hx + f * 50 * s + side * 30 * s; ty = shY + 120 * s; }
    if (p === 'face') { tx = headX + side * 18 * s + f * 14 * s; ty = headY + 14 * s; }
    const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2;
    if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
    const mx = (sx + tx) / 2, my = (sy + ty) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1), ex = mx + side * nx * h * 0.9, ey = my + side * ny * h * 0.9 + 4;
    const sleeve = o.robe || o.tunic ? shade(bd, 0.9) : shade(bd, 0.85);
    line(sx, sy, ex, ey, 30 * s, sleeve); line(ex, ey, tx, ty, 26 * s, o.bareArms ? sk : sleeve); circ(tx, ty, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();
    hands.push([tx, ty]);
  }
  rr(hx - 16 * s, shY - 28 * s, 32 * s, 30 * s, 8 * s); X.fillStyle = sk; X.fill();                // neck
  const tl = (o.tilt || 0) * f, npx = hx, npy = shY - 20 * s;                                         // head tilt about the neck (+ = toward the facing side, down)
  if (tl) { X.save(); X.translate(npx, npy); X.rotate(tl); X.translate(-npx, -npy); }
  const heads = [];
  if (o.heads) for (let i = 0; i < o.heads; i++) {                                                     // Hundred-Handers: more heads crowd the shoulders
    const k = i % 2 ? 1 : -1, row = Math.floor(i / 2), hx2 = headX + k * (52 + row * 30) * s * (row % 2 ? 0.7 : 1), hy2 = headY + (16 - row * 26) * s + Math.sin(t * 2 + i) * 3 * s, r2 = R * 0.62;
    heads.push([hx2, hy2, r2, i]); }
  heads.sort((a, b) => a[1] - b[1]);
  for (const [hx2, hy2, r2, i] of heads) { circ(hx2, hy2, r2); X.fillStyle = shade(sk, 0.92); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.5); X.stroke();
    const tr = Math.sin(t * 0.9 + i * 1.7) * 0.5, cl = blinkAt(o.t, seed + i * 7); for (const k2 of [-1, 1]) { const ex = hx2 + tr * 8 * s + k2 * 11 * s; if (cl) line(ex - 4 * s, hy2, ex + 4 * s, hy2, 3 * s, DARK); else { ell(ex, hy2, 3.5 * s, 5 * s); X.fillStyle = DARK; X.fill(); } } }
  circ(headX, headY, R); X.fillStyle = sk; X.fill(); X.lineWidth = 5 * s; X.strokeStyle = shade(sk, 0.55); X.stroke();
  if (o.hair !== null && !o.helmet) { X.save(); circ(headX, headY, R); X.clip(); X.fillStyle = tone(o.hair || '#3b2a20'); X.fillRect(headX - R, headY - R, 2 * R, R * 0.72); if (o.hairLong) X.fillRect(headX - R, headY - R, R * 0.28, 2 * R), X.fillRect(headX + R * 0.72, headY - R, R * 0.28, 2 * R); X.restore(); }
  if (o.veil) { X.save(); X.globalAlpha = 0.9; P([[headX - R * 1.15, headY + R * 1.4], [headX - R * 1.1, headY - R * 0.5], [headX, headY - R * 1.15], [headX + R * 1.1, headY - R * 0.5], [headX + R * 1.15, headY + R * 1.4], [headX + R * 0.8, headY + R * 1.4], [headX + R * 0.8, headY - R * 0.2], [headX - R * 0.8, headY - R * 0.2], [headX - R * 0.8, headY + R * 1.4]]); X.fillStyle = tone(o.veil); X.fill(); X.restore(); }
  if (o.helmet) { X.save(); circ(headX, headY, R * 1.05); X.clip(); X.fillStyle = tone(o.helmet); X.fillRect(headX - R * 1.1, headY - R * 1.1, R * 2.2, R * 0.95); X.fillRect(headX - R * 1.1, headY - R * 1.1, R * 0.4, R * 2.2); X.fillRect(headX + R * 0.7, headY - R * 1.1, R * 0.4, R * 2.2); X.restore();
    P([[headX - R * 0.5, headY - R * 0.95], [headX, headY - R * 1.6], [headX + R * 0.5, headY - R * 0.95]]); X.fillStyle = tone('#a83a2c'); X.fill(); }
  const ey = headY + 2 * s, closed = o.eyes === 'closed' || (o.blink !== false && blinkAt(o.t, seed)), eh = o.eyes === 'big' ? 13 : o.eyes === 'half' ? 5 : 9;
  if (o.eye1) { const ex = headX + f * 8 * s; ell(ex, ey - 6 * s, 24 * s, closed ? 3 * s : 20 * s); X.fillStyle = '#fbf6e8'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = DARK; X.stroke();
    if (!closed) { circ(ex + f * 5 * s + (o.look || 0) * 4 * s, ey - 6 * s + (o.lookY || 0) * 8 * s, 9 * s); X.fillStyle = DARK; X.fill(); } }
  else for (const k of [-1, 1]) { const ex = headX + f * 10 * s + k * 20 * s;
    if (closed) line(ex - 8 * s, ey, ex + 8 * s, ey, 4 * s, DARK); else { ell(ex + f * 3 * s, ey - (o.lookUp || 0) * 5 * s, 6 * s, eh * s); X.fillStyle = dim > 0.7 && !o.sil ? '#e8e0d0' : DARK; X.fill(); } }
  if (o.brow) for (const k of [-1, 1]) { const ex = headX + f * 10 * s + k * 20 * s; line(ex - 10 * s, ey - 16 * s - k * f * o.brow * 4 * s, ex + 10 * s, ey - 16 * s + k * f * o.brow * 4 * s, 4 * s, DARK); }
  const mo = o.talk ? mouthOf(o.talk, o.t) : 0, mx = headX + f * 12 * s, my = headY + 28 * s, kind = o.mouth || 'flat';
  if (o.beard) { const bc = tone(o.beard), L2 = o.beardLen || 1, lo = o.beardLow ? 1 : 0;   // beardLow (30 Nov): the beard starts below the mouth with a thin jaw line, so a dark beard never reads as a mask
    const top = lo ? headY + R * 0.62 : headY + 4 * s, inn = lo ? my + 7 * s : headY + R * 0.42, sideX = lo ? R * 0.62 : R * 0.92;   // beardLow: narrower at the jaw so it reads as a beard, not a scarf
    const mid = lo ? 0.4 : 0.7, midY = lo ? 1.0 + 0.3 * L2 : 1.2 + 0.4 * L2, tip = lo ? 1.25 + 0.5 * L2 : 1.45 + 0.6 * L2;   // beardLow: hugs the jaw and tapers to a point
    P([[headX - sideX, top], [headX - R * mid, headY + R * midY], [headX - R * 0.16, headY + R * (tip - 0.1)], [headX, headY + R * tip], [headX + R * 0.16, headY + R * (tip - 0.1)], [headX + R * mid, headY + R * midY], [headX + sideX, top], [mx + R * 0.36, inn], [mx - R * 0.36, inn]]); X.fillStyle = bc; X.fill();
    if (lo && !o.sil) { X.lineWidth = 3 * s; X.strokeStyle = tone(shade(o.beard, 0.6)); X.stroke(); } }
  if (mo > 0.08 || kind === 'O' || kind === 'yell') { const a = kind === 'yell' ? 1 : kind === 'O' ? 0.6 : mo; ell(mx, my + 3 * s, (9 + 6 * a) * s, (3 + 12 * a) * s); X.fillStyle = '#5a1e1e'; X.fill(); }
  else { X.beginPath(); const c = kind === 'smile' ? 8 : kind === 'frown' ? -8 : 0; X.moveTo(mx - 14 * s, my); X.quadraticCurveTo(mx, my + c * s, mx + 14 * s, my); X.lineWidth = (o.beard && !o.sil ? 3.2 : 4) * s; X.strokeStyle = o.beard && !o.sil ? tone(mixHex(o.skin || '#c9a27e', '#5a3028', 0.35)) : DARK; X.stroke(); }   // in a beard: a lip-coloured line (a light line read as a grin)
  if (o.crown) { const cc = o.crown === 'gold' ? '#d8a93a' : '#4a4a58'; P([[headX - R * 0.8, headY - R * 0.62], [headX - R * 0.78, headY - R * 1.25], [headX - R * 0.4, headY - R * 0.95], [headX, headY - R * 1.4], [headX + R * 0.4, headY - R * 0.95], [headX + R * 0.78, headY - R * 1.25], [headX + R * 0.8, headY - R * 0.62]]); X.fillStyle = tone(cc); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(cc, 0.5); X.stroke(); }
  if (o.wreath) for (let i = 0; i < 9; i++) { const a = Math.PI + i * Math.PI / 8; ell(headX + Math.cos(a) * R * 0.98, headY - R * 0.25 + Math.sin(a) * R * 0.75, 11 * s, 6 * s, a + 1.2); X.fillStyle = tone(o.wreath); X.fill(); }
  if (o.diadem) { rr(headX - R * 0.75, headY - R * 0.78, R * 1.5, 12 * s, 5 * s); X.fillStyle = tone(o.diadem); X.fill(); }
  if (o.acc === '!') { X.font = `${90 * s}px Anton`; X.fillStyle = '#c8372b'; X.fillText('!', headX + f * R * 1.1, headY - R * 1.1); }
  if (o.acc === 'sweat') { ell(headX - f * R * 0.95, headY - R * 0.3, 7 * s, 12 * s); X.fillStyle = '#8fc8ee'; X.fill(); }
  if (o.acc === 'tear') { const d2 = (t * 0.6) % 1; ell(headX + f * 30 * s, ey + 10 * s + d2 * 20 * s, 4 * s, 7 * s); X.fillStyle = '#9fd0f0'; X.fill(); }   // 27 Nov: under the near eye, down the cheek only (it read as drool from between the eyes)
  if (tl) X.restore();
  X.restore();
  const rot = (x, y) => tl ? [npx + (x - npx) * Math.cos(tl) - (y - npy) * Math.sin(tl), npy + (x - npx) * Math.sin(tl) + (y - npy) * Math.cos(tl)] : [x, y];
  const [rhx, rhy] = rot(headX, headY), [rmx, rmy] = rot(mx, my);
  return { head: [rhx, rhy - bob], R, hands: hands.map(([a, b]) => [a, b - bob]), mouth: [rmx, rmy - bob], top: rhy - R - bob };
}

// ---------- the family ----------
// Kronos: the youngest Titan, a little smaller than his brothers (draw him at 0.9x their scale); slate robe, black hair and a short
// black beard, narrow eyes; the jagged sickle from chapter 3; a dark iron crown from chapter 4 (crown:'dark').
function KRONOS(o) { return god({ robe: '#4a5060', belt: '#2a2e38', skin: '#c9a27e', hair: '#16141a', beard: '#16141a', beardLen: 0.5, seed: 11, eyes: 'half', ...o }); }
// Rhea: a Titan, Kronos's sister and wife; deep terracotta robe, long dark-brown hair, a gold band; belly while carrying.
function RHEA(o) { return god({ robe: '#9c3b32', belt: '#d8a93a', skin: '#e0b48c', hair: '#4a2a1a', hairLong: '#4a2a1a', diadem: '#d8a93a', seed: 10, ...o }); }
// Zeus: the youngest child; young: a beardless boy in a short white tunic (Crete); grown: white robe, blue sash, brown hair and a
// short brown beard; the thunderbolt in his right hand from chapter 6 on (BOLT at hands[1]); a gold wreath when he is king (chapter 8).
function ZEUS(o) { return o.young ? god({ tunic: '#efe9dc', skin: '#e8c09a', hair: '#7a4a22', seed: 21, s: (o.s ?? 1) * 0.82, ...o, young: undefined })
  : god({ robe: '#efe9dc', sash: '#3f6fb0', belt: '#3f6fb0', skin: '#e8c09a', hair: '#7a4a22', beard: '#7a4a22', beardLen: 0.6, seed: 21, ...o }); }
function HESIOD(o) { return god({ robe: '#7a5a3a', skin: '#d9a77e', hair: '#5a5a5a', beard: '#8a8a8a', seed: 31, ...o }); }
// The twelve Titans (i = 0..11), tall and shining when newborn (shine 1 fades in their first scenes). 0 Oceanus (old, sea-green robe, a
// long white beard with water running off it), 1 Coeus, 2 Crius, 3 Hyperion (gold), 4 Iapetus, 5 Theia (gold), 6 Tethys, 7 Themis,
// 8 Mnemosyne, 9 Phoebe, 10 = RHEA, 11 = KRONOS. Six sons (0-4, 11) and six daughters (5-10).
const TITANS = [
  { robe: '#3f7a78', beard: '#e8eef0', beardLen: 1.6, hair: '#e8eef0', skin: '#c9b29a' }, { robe: '#5a5a8a', beard: '#3a2a20', hair: '#3a2a20' },
  { robe: '#7a4a3a', beard: '#2a1a14', hair: '#2a1a14' }, { robe: '#c89a3a', beard: '#8a5a1a', hair: '#8a5a1a' }, { robe: '#5a6a3a', beard: '#3a3020', hair: '#3a3020' },
  { robe: '#d8b04a', hair: '#7a4a1a', hairLong: '#7a4a1a' }, { robe: '#3a7aa0', hair: '#1a2a3a', hairLong: '#1a2a3a' }, { robe: '#a0a0b8', hair: '#3a2a3a', hairLong: '#3a2a3a', diadem: '#c0c0d0' },
  { robe: '#6a4a8a', hair: '#2a1a2a', hairLong: '#2a1a2a' }, { robe: '#c8c8d8', hair: '#d8c89a', hairLong: '#d8c89a' } ];
function TITAN(i, o) { if (i === 10) return RHEA(o); if (i === 11) return KRONOS(o); return god({ skin: '#e0b48c', seed: 40 + i, ...TITANS[i], ...o }); }
// Cyclopes: three hill-sized smiths, one round eye, bald with sparks in a short red beard, a leather apron, a hammer (helpers draw it at hands[1])
function CYCLOPS(i, o) { return god({ tunic: '#6a4a32', apron: '#3a2a1e', bareArms: true, skin: ['#c49a7a', '#b88e6e', '#cfa584'][i], hair: null, beard: '#a8442a', beardLen: 0.5, beardLow: 1, eye1: true, seed: 60 + i, ...o }); }
// Hundred-Handers: the biggest things on screen; grey-brown stone-like skin, a short grey tunic, nine heads seen (fifty told), a fan of arms
function HUNDRED(i, o) { return god({ tunic: ['#7a6442', '#6a4232', '#4c5a52'][i], bareArms: true, skin: ['#b09470', '#9a7060', '#8a948a'][i], hair: '#4a4038', heads: 8, arms: 18, seed: 70 + i, ...o }); }   // 27 Nov (c2_hundred): Cottus ochre-tan, Briareos rust-brown, Gyes slate-green-grey
function APHRODITE(o) { return god({ robe: '#f0c8cc', belt: '#e8a0a8', skin: '#f2cfb4', hair: '#e8c060', hairLong: '#e8c060', seed: 81, mouth: 'smile', ...o }); }
function DIONE(o) { return god({ robe: '#7a8aa8', skin: '#e8c8a8', hair: '#d8d0c8', veil: '#e8e4f0', seed: 82, ...o }); }
function NIGHT(o) { return god({ robe: '#1c2350', skin: '#5a6a9a', hair: '#0c1030', hairLong: '#0c1030', stars: false, seed: 83, glow: 'rgba(40,50,120,.35)', ...o }); }
function DAY(o) { return god({ robe: '#f6e6a8', skin: '#f6dcb4', hair: '#f8d870', hairLong: '#f8d870', seed: 84, glow: 'rgba(255,236,160,.45)', ...o }); }
function FURY(i, o) { return god({ robe: '#3a1a22', skin: '#9a8a8a', hair: '#1a1014', hairLong: '#1a1014', brow: -1,   // no wings: Hesiod gives them none (wings are later art)
 seed: 90 + i, ...o }); }
function GIANT(i, o) { return god({ tunic: '#5a4a3a', armour: '#c8b070', helmet: '#b8a060', skin: '#c49a7a', seed: 94 + i, ...o }); }
function ASHNYMPH(i, o) { return god({ robe: '#8aa86a', skin: '#d8c8a0', hair: '#5a6a3a', hairLong: '#5a6a3a', seed: 97 + i, ...o }); }
// Rhea's children, grown (from the end of chapter 5): Hestia (hearth orange), Demeter (wheat gold), Hera (purple, gold diadem),
// Hades (black robe, black hair and beard), Poseidon (sea green, green-blue eyes, dark beard)
function HESTIA(o) { return god({ robe: '#d86a2a', skin: '#e8c09a', hair: '#5a2a1a', hairLong: '#5a2a1a', seed: 101, ...o }); }
function DEMETER(o) { return god({ robe: '#d8b84a', skin: '#e8c09a', hair: '#8a5a2a', hairLong: '#8a5a2a', wreath: '#c8a030', seed: 102, ...o }); }
function HERA(o) { return god({ robe: '#6a3a8a', skin: '#ecc8a4', hair: '#2a1a1a', hairLong: '#2a1a1a', diadem: '#d8a93a', seed: 103, ...o }); }
function HADES(o) { return god({ robe: '#22202a', skin: '#c8b8a8', hair: '#2e2a36', beard: '#6a6272', beardLen: 0.7, beardLow: 1, seed: 104, ...o }); }
function POSEIDON(o) { return god({ robe: '#2a7a72', skin: '#d8b090', hair: '#1a2a2a', beard: '#1a2a2a', beardLen: 0.9, beardLow: 1, seed: 105, ...o }); }
function STYX(o) { return god({ robe: '#2a3a5a', skin: '#c8d0d8', hair: '#0e1420', hairLong: '#0e1420', veil: '#4a5a7a', seed: 111, ...o }); }
function STYXCHILD(i, o) { return god({ tunic: ['#c8372b', '#d8a93a', '#5a6a8a', '#4a4a4a'][i], skin: '#d8b8a0', hair: '#1a1a1a', seed: 112 + i, s: (o && o.s ? o.s : 1), ...o }); }
function ATLAS(o) { return god({ tunic: '#6a5a4a', bareArms: true, skin: '#b07a52', hair: '#2a1a14', beard: '#2a1a14', seed: 121, ...o }); }
function PROMETHEUS(o) { return god({ robe: '#c86a2a', skin: '#e0b48c', hair: '#5a3a1a', seed: 122, ...o }); }
function MENOETIUS(o) { return god({ robe: '#8a3a3a', skin: '#d0a07a', hair: '#1a1010', beard: '#1a1010', seed: 123, ...o }); }
function HUMAN(i, o) { return god({ tunic: ['#c8a040', '#e8d8a8', '#a07a3a', '#d8c070', '#b8a060'][i % 5], skin: ['#e8c09a', '#c49a7a', '#d8b08a'][i % 3], hair: ['#3b2a20', '#7a5a2a', '#d8d0c8'][i % 3], seed: 130 + i, ...o }); }
function NYMPH(i, o) { return god({ robe: ['#8ab0a0', '#b0a0c8'][i % 2], skin: '#ecc8a4', hair: '#5a3a2a', hairLong: '#5a3a2a', seed: 140 + i, ...o }); }
function GUARD(i, o) { return god({ tunic: '#8a3a2a', armour: '#b08a4a', helmet: '#b08a4a', skin: '#c89a74', seed: 150 + i, ...o }); }
function LIAR(o) { return god({ robe: '#8a8a7a', skin: '#d8b090', hair: '#5a4a3a', seed: 160, ...o }); }
function GAIA_BODY(o) { return god({ robe: '#5a6a34', belt: '#3a4a22', skin: '#8a6a4a', hair: '#4a7a2a', hairLong: '#4a7a2a', wreath: '#7aa040', seed: 5, ...o }); }

// ---------- Gaia's face in the land (one design for hill, rock and floor) ----------
function GAIA_FACE(t, x, y, s, o = {}) {
  const tt = twos(t), kind = o.kind || 'hill', closed = o.eyes === 'closed' || (o.eyes !== 'big' && blinkAt(t, 5) && o.eyes !== 'half'), lean = o.lean || 0;
  const base0 = kind === 'hill' ? '#6a8a4a' : kind === 'floor' ? '#6a6058' : '#6a5a4a', base = (o.dark || 0) > 0 ? mixHex(base0, '#1a2a2a', o.dark) : base0, line2 = shade(base, 0.55);
  X.save(); X.translate(x, y + lean * 30 * s); X.scale(s, s * (kind === 'floor' ? 0.55 : 1));
  // the brow ridge, nose and cheeks are part of the ground: soft raised shapes
  { const g = X.createRadialGradient(0, 0, 60, 0, 0, 280); g.addColorStop(0, shade(base, 1.08)); g.addColorStop(0.75, shade(base, 1.02)); g.addColorStop(1, (() => { const n = parseInt(base.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},0)`; })()); X.fillStyle = g; ell(0, 0, 280, 185); X.fill(); }   // soft edges (fade to her own colour): the face rises out of the ground
  X.lineWidth = 6; X.strokeStyle = line2;
  X.beginPath(); X.moveTo(-200, -40); X.quadraticCurveTo(-100, -95 - (o.brow || 0) * 20, -20, -50); X.moveTo(200, -40); X.quadraticCurveTo(100, -95 - (o.brow || 0) * 20, 20, -50); X.stroke();
  X.beginPath(); X.moveTo(0, -30); X.quadraticCurveTo(-22, 40, 0, 52); X.stroke();
  const lk = (o.look || 0) * 14, eyes = [];
  for (const k of [-1, 1]) { const ex = k * 100, ey = -20;
    if (closed) { X.beginPath(); X.moveTo(ex - 46, ey); X.quadraticCurveTo(ex, ey + 18, ex + 46, ey); X.stroke(); }
    else { const h = o.eyes === 'half' ? 12 : o.eyes === 'big' ? 30 : 22; ell(ex, ey, 46, h); X.fillStyle = '#f0e8d0'; X.fill(); X.stroke(); circ(ex + lk, ey - (o.up || 0) * Math.max(0, h - 12), Math.min(h, 16)); X.fillStyle = DARK; X.fill(); }
    eyes.push([x + ex * s, y + ey * s]); }
  const mo = o.talk ? mouthOf(o.talk, t) : 0, m = o.mouth || 'flat';
  if (mo > 0.08 || m === 'O') { const a = m === 'O' ? 0.6 : mo; ell(0, 100, 40 + 20 * a, 8 + 30 * a); X.fillStyle = '#3a2418'; X.fill(); X.stroke(); }
  else { X.beginPath(); const c = m === 'smile' ? 26 : m === 'frown' ? -22 : 0; X.moveTo(-70, 98); X.quadraticCurveTo(0, 98 + c, 70, 98); X.stroke(); }
  if (o.crack) { X.strokeStyle = '#1a120c'; X.lineWidth = 7; X.beginPath(); X.moveTo(120, -10); X.lineTo(130, 40 * o.crack); X.lineTo(110, 80 * o.crack); X.lineTo(126, 130 * o.crack); X.stroke(); }
  if (kind === 'hill') { X.strokeStyle = shade(base, 0.8); X.lineWidth = 3; for (let i = 0; i < 26; i++) { const gx = -240 + i * 19, gy = -150 + Math.abs(i - 13) * 6, sw = Math.sin(tt * 2 + i) * 5; X.beginPath(); X.moveTo(gx, gy); X.lineTo(gx + sw, gy - 18); X.stroke(); } }
  X.restore();
  return { eyes, mouth: [x, y + 100 * s * (kind === 'floor' ? 0.55 : 1)], R: 170 * s };
}

// ---------- Ouranos: the bearded face of stars (never shown afraid) ----------
function OURANOS_FACE(t, x, y, s, o = {}) {
  const tt = twos(t), far = o.far || 0, a = 1 - 0.55 * far; s = s * (1 - 0.45 * far);
  X.save(); X.globalAlpha = a; X.translate(x, y); X.scale(s, s);
  const g = X.createRadialGradient(0, 0, 40, 0, 40, 340); g.addColorStop(0, 'rgba(70,90,170,.55)'); g.addColorStop(1, 'rgba(30,40,90,0)'); X.fillStyle = g; X.fillRect(-360, -320, 720, 760);
  X.fillStyle = 'rgba(90,110,190,.35)'; ell(0, 0, 190, 220); X.fill();
  X.fillStyle = 'rgba(80,100,180,.38)'; P([[-180, 40], [-150, 240], [0, 340], [150, 240], [180, 40], [90, 120], [-90, 120]]); X.fill();    // the beard of stars
  for (let i = 0; i < 70; i++) { const px = (rnd(i * 2.1) - 0.5) * 380, py = -200 + rnd(i * 3.7) * 520; if (Math.abs(px) > 200 - Math.max(0, py - 80) * 0.5) continue;
    circ(px, py, 2 + 3 * rnd(i)); X.fillStyle = `rgba(255,250,225,${0.45 + 0.55 * Math.abs(Math.sin(tt * 1.4 + i))})`; X.fill(); }
  const brow = o.brow ?? 0, closed = o.eyes === 'closed' || blinkAt(t, 9);
  X.strokeStyle = 'rgba(230,236,255,.9)'; X.lineWidth = 7; X.lineCap = 'round';
  for (const k of [-1, 1]) { const ex = k * 75, ey = -40;
    X.beginPath(); X.moveTo(ex + k * 50, ey - 50); X.lineTo(ex - k * 40, ey - 50 - brow * 18); X.stroke();   // brow -1: the inner ends drop (a frown)
    if (closed) { X.beginPath(); X.moveTo(ex - 36, ey); X.lineTo(ex + 36, ey); X.stroke(); }
    else { const h = o.eyes === 'half' ? 9 : 17; ell(ex, ey, 36, h); X.fillStyle = 'rgba(240,244,255,.95)'; X.fill(); circ(ex + (o.look || 0) * 12, ey + (o.lookDown ?? 0.4) * 6, Math.min(h, 12)); X.fillStyle = '#141c3a'; X.fill(); } }
  const mo = o.talk ? mouthOf(o.talk, t) : 0, m = o.mouth || 'flat';
  if (mo > 0.08 || m === 'yell') { const am = m === 'yell' ? 1 : mo; ell(0, 90, 40 + 24 * am, 8 + 36 * am); X.fillStyle = '#0c1028'; X.fill(); X.stroke(); }
  else { X.beginPath(); const c = m === 'smile' ? 22 : m === 'frown' ? -18 : 0; X.moveTo(-62, 88); X.quadraticCurveTo(0, 88 + c, 62, 88); X.stroke(); }
  if (o.scar) { X.save(); X.globalAlpha = a * 0.85 * o.scar * (1 - 0.4 * far); X.translate(10, 280); X.scale(1, 0.5); X.rotate(0.1);   // the dark where the cut was: soft-edged, as faint as the face
    const sg = X.createRadialGradient(0, 0, 20, 0, 0, 140 * (1 - 0.3 * far)); sg.addColorStop(0, 'rgba(5,6,14,1)'); sg.addColorStop(0.6, 'rgba(5,6,14,.7)'); sg.addColorStop(1, 'rgba(5,6,14,0)'); X.fillStyle = sg; circ(0, 0, 140); X.fill(); X.restore(); }
  X.restore();
  return { eyes: [[x - 75 * s, y - 40 * s], [x + 75 * s, y - 40 * s]], mouth: [x, y + 90 * s], head: [x, y], R: 220 * s };
}
function SKY_HAND(t, x, y, s, o = {}) {
  const tt = twos(t), pr = o.press || 0; X.save(); X.translate(x, y); X.scale(s, s); X.rotate(o.rot || 0);
  X.fillStyle = 'rgba(80,100,180,.55)'; rr(-70, -330, 140, 260, 60); X.fill();                                       // the forearm reaching down
  ell(0, -40, 110, 90); X.fill();
  for (let k = 0; k < 4; k++) { const fx = -75 + k * 50; rr(fx - 18, -20, 36, 110 - pr * 40 + (o.point && k === 1 ? 60 : 0), 18); X.fill(); }
  rr(80, -70, 34, 90, 17); X.fill();
  for (let i = 0; i < 30; i++) { circ((rnd(i) - 0.5) * 200, -300 + rnd(i * 3) * 380, 2 + 2 * rnd(i * 5)); X.fillStyle = `rgba(255,250,225,${0.5 + 0.5 * Math.abs(Math.sin(tt * 1.6 + i))})`; X.fill(); X.fillStyle = 'rgba(80,100,180,.55)'; }
  X.restore();
}
function EREBUS(t, x, y, s, o = {}) {
  const tt = twos(t); X.save(); X.translate(x, y); X.scale(s, s);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + tt * 0.25, r = 160 + 50 * Math.sin(tt * 0.9 + i * 1.3); ell(Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.5, 150, 110); X.fillStyle = 'rgba(8,8,14,.32)'; X.fill(); }
  X.fillStyle = 'rgba(4,4,8,.75)'; ell(0, 0, 220, 190); X.fill();
  X.fillStyle = 'rgba(120,120,150,.55)'; for (const k of [-1, 1]) { ell(k * 60, -20, 26, blinkAt(t, 13) ? 2 : 9); X.fill(); }
  X.restore(); return { head: [x, y - 20 * s], R: 160 * s };
}
function GLOW(t, x, y, s, col = 'rgba(255,200,90,') {
  const tt = twos(t), pulse = 1 + 0.08 * Math.sin(t * 3.1); X.save(); X.translate(x, y); X.scale(s * pulse, s * pulse);
  const g = X.createRadialGradient(0, 0, 4, 0, 0, 160); g.addColorStop(0, col + '0.95)'); g.addColorStop(0.3, col + '0.5)'); g.addColorStop(1, col + '0)'); X.fillStyle = g; X.fillRect(-170, -170, 340, 340);
  for (let i = 0; i < 9; i++) { const a = tt * 1.2 + i * 0.7, r = 60 + 50 * rnd(i); circ(Math.cos(a) * r, Math.sin(a) * r * 0.8, 3 + 3 * rnd(i * 3)); X.fillStyle = col + '0.9)'; X.fill(); }
  X.restore(); return { head: [x, y], R: 80 * s };
}

// ---------- props ----------
// (fixA, 1 Dec) the sickle's glint in its own frame (grip at 0,0, before scale): a small halo + a sharp four-point star on the blade's
// top edge, upright whatever rot (the old 90 px soft blob read as smoke). Also used by c2_metal while its blade is still being forged.
function SICKLE_GLINT(glint, rot = 0) {
  const cx = 120, cy = -34, Ro = 120;
  const gl = clamp(glint), gx = cx + 18, gy = cy - Math.sqrt(Ro * Ro - 18 * 18), L = 16 + 30 * gl, w = 2.6 + 2 * gl;
    X.save(); X.translate(gx, gy); X.rotate(-rot); X.globalAlpha = clamp(gl * 2.2);   // the star stays upright whatever the sickle's angle
    const g = X.createRadialGradient(0, 0, 1, 0, 0, 26); g.addColorStop(0, 'rgba(255,255,245,.85)'); g.addColorStop(0.5, 'rgba(235,242,255,.3)'); g.addColorStop(1, 'rgba(235,242,255,0)'); X.fillStyle = g; X.fillRect(-26, -26, 52, 52);
    P([[0, -L], [w, -w], [L, 0], [w, w], [0, L], [-w, w], [-L, 0], [-w, -w]]); X.fillStyle = '#fffdf2'; X.fill();
    X.rotate(Math.PI / 4); const l2 = L * 0.42; P([[0, -l2], [w * 0.6, 0], [0, l2], [-w * 0.6, 0]]); X.fill(); P([[-l2, 0], [0, w * 0.6], [l2, 0], [0, -w * 0.6]]); X.fill();   // short diagonal rays
    circ(0, 0, 3 + 2.5 * gl); X.fillStyle = '#ffffff'; X.fill(); X.restore();
}
function SICKLE(x, y, s, rot = 0, o = {}) {                       // the jagged grey sickle: a dark wooden grip, a crescent blade, teeth on the inner edge
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); X.lineJoin = 'round';
  rr(-14, -30, 28, 140, 10); X.fillStyle = '#4a3222'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#22160e'; X.stroke();
  const cx = 120, cy = -34, Ro = 120, ix = 136, iy = -12, Ri = 98, a0 = Math.PI * 0.98, a1 = Math.PI * 1.98, n = 17;   // 27 Nov: the C opened (2.12 read as a ring or gear when hung on a wall)   // the inner edge is off-centre: thick at the grip, thin at the tip
  X.beginPath(); X.arc(cx, cy, Ro, a0, a1, false);
  for (let i = 0; i <= n; i++) { const a = lerp(a1 + 0.02, a0 + 0.05, i / n), r = i % 2 ? Ri - 10 : Ri + 1; X.lineTo(ix + Math.cos(a) * r, iy + Math.sin(a) * r); }   // jagged teeth biting into the hollow (deepened 27 Nov so they read at a glance)
  X.closePath(); X.fillStyle = '#9aa0a8'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#3a3e46'; X.stroke();
  if (o.glint) SICKLE_GLINT(o.glint, rot);
  X.restore();
}
function BOLT(t, x, y, s, rot = 0, o = {}) {
  const tt = twos(t), fl = o.flare ?? 0.3; X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s);
  const g = X.createRadialGradient(0, -60, 4, 0, -60, 150); g.addColorStop(0, `rgba(255,250,200,${0.4 + 0.5 * fl})`); g.addColorStop(1, 'rgba(255,250,200,0)'); X.fillStyle = g; X.fillRect(-160, -220, 320, 320);
  const j = (i) => (rnd(i + Math.floor(tt * 12)) - 0.5) * 10;
  P([[0, 40], [18 + j(1), -20], [6, -24], [26 + j(2), -90], [8, -92], [20 + j(3), -160], [-14, -70], [2, -66], [-16, -10], [0, -6]]); X.fillStyle = '#fff4b0'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#d8a020'; X.stroke();
  X.restore();
}
function BABY(t, x, y, s, o = {}) {
  const tt = twos(t); X.save(); X.translate(x, y); X.scale(s, s);
  ell(0, 0, 70, 38, -0.1); X.fillStyle = o.cloth || '#f0e8d8'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#9a8a70'; X.stroke();
  circ(-50, -10, 26); X.fillStyle = '#f0c8a8'; X.fill(); X.stroke();
  if (o.hair) { X.save(); circ(-50, -10, 26); X.clip(); X.fillStyle = o.hair; X.fillRect(-80, -40, 60, 16); X.restore(); }
  const cl = blinkAt(t, 3) || o.sleep; for (const k of [-1, 1]) { if (cl) line(-54 + k * 9, -10, -48 + k * 9, -10, 3, DARK); else { circ(-52 + k * 9, -11, 3); X.fillStyle = DARK; X.fill(); } }
  if (o.fist) { circ(-10 + Math.sin(tt * 4) * 4, -30, 10); X.fillStyle = '#f0c8a8'; X.fill(); X.stroke(); }
  X.restore();
}
function STONE_BUNDLE(x, y, s, o = {}) {                         // looks like BABY from outside; o.open shows the grey stone face
  X.save(); X.translate(x, y); X.scale(s, s);
  ell(0, 0, 70, 38, -0.1); X.fillStyle = '#f0e8d8'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#9a8a70'; X.stroke();
  circ(-50, -10, 26); X.fillStyle = (o.open || 0) > 0.5 ? '#8a8a88' : '#e8e0d0'; X.fill(); X.stroke();
  X.restore();
}
// ANVIL(x, y, s, rot, col, edge): grey by default; pass col '#b0783a', edge '#5a3a1a' for Hesiod's bronze anvil (c8_anvil).
function ANVIL(x, y, s, rot = 0, col = '#5a5e66', edge = '#26282e') { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); P([[-90, -40], [70, -40], [110, -60], [60, -10], [40, 0], [40, 40], [70, 60], [-60, 60], [-30, 40], [-30, 0], [-90, -10]]); X.fillStyle = col; X.fill(); X.lineWidth = 5; X.strokeStyle = edge; X.stroke(); X.restore(); }
function ROCK(x, y, s, seed = 1) { X.save(); X.translate(x, y); X.scale(s, s); const n = 9; X.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r = 70 + 25 * rnd(seed * 7 + i); X.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.8); } X.closePath(); X.fillStyle = '#7a7266'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#3a342c'; X.stroke(); X.restore(); }
function CHAIN(x1, y1, x2, y2, s = 1) { const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / (26 * s))); X.save(); X.lineWidth = 6 * s; X.strokeStyle = '#6a6a72';
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, cx = lerp(x1, x2, u), cy = lerp(y1, y2, u) + Math.sin(u * Math.PI) * 18 * s; ell(cx, cy, 14 * s, 8 * s, Math.atan2(y2 - y1, x2 - x1) + (i % 2 ? Math.PI / 2 : 0)); X.stroke(); } X.restore(); }
function HELMET(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); P([[-60, 30], [-60, -20], [-30, -60], [30, -60], [60, -20], [60, 30], [30, 30], [30, -10], [-30, -10], [-30, 30]]); X.fillStyle = '#b08a4a'; X.fill(); X.lineWidth = 5; X.strokeStyle = '#5a4422'; X.stroke(); X.restore(); }
function JAR(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); P([[-30, -70], [30, -70], [24, -56], [50, -20], [40, 30], [-40, 30], [-50, -20], [-24, -56]]); X.fillStyle = '#b8643a'; X.fill(); X.lineWidth = 4; X.strokeStyle = '#5a2e1a'; X.stroke(); X.restore(); }
function SHIELD(x, y, s, rot = 0) { X.save(); X.translate(x, y); X.rotate(rot); X.scale(s, s); circ(0, 0, 60); X.fillStyle = '#b08a4a'; X.fill(); X.lineWidth = 6; X.strokeStyle = '#5a4422'; X.stroke(); circ(0, 0, 18); X.fillStyle = '#8a6a32'; X.fill(); X.restore(); }
function STAFF(x1, y1, x2, y2, s = 1) { line(x1, y1, x2, y2, 12 * s, '#6a4a2a'); }
// HAMMER(x, y, a, s, skin, glow): a Cyclops's smith hammer held in a fist at (x, y) (a hand from god()'s return), the handle along angle
// a (radians), a heavy iron head across its end; the fist is redrawn over the handle. Returns the head's centre [x, y]. (From c2_cyclopes.)
function HAMMER(x, y, a, s, skin = '#c49a7a', glow = 0) {
  const L = 110 * s, ux = Math.cos(a), uy = Math.sin(a), hx = x + ux * L, hy = y + uy * L;
  line(x - ux * 22 * s, y - uy * 22 * s, hx, hy, 13 * s, '#5a3a22');
  X.save(); X.translate(hx, hy); X.rotate(a); rr(-20 * s, -36 * s, 40 * s, 72 * s, 7 * s); X.fillStyle = '#5c6068'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#24262c'; X.stroke();
  X.fillStyle = '#8a9098'; X.fillRect(10 * s, -32 * s, 6 * s, 64 * s);
  if (glow > 0) { const g = X.createRadialGradient(0, 0, 4, 0, 0, 90 * s); g.addColorStop(0, `rgba(200,230,255,${0.8 * glow})`); g.addColorStop(1, 'rgba(200,230,255,0)'); X.fillStyle = g; circ(0, 0, 90 * s); X.fill(); }
  X.restore();
  circ(x, y, 17 * s); X.fillStyle = skin; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(skin, 0.55); X.stroke();
  return [hx, hy];
}
// glow colours (GLOW's col argument), the same in every scene: Eros gold, Desire rose (from c3_foam), Aether pale blue
const EROS_COL = 'rgba(255,200,90,', DESIRE_COL = 'rgba(255,140,170,', AETHER_COL = 'rgba(170,210,255,';
