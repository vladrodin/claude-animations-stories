// c7_battle (field_fire), script v2.1: "The fighting began again that same day. The hundred-armed brothers took the front line, a rock
// in every hand. Facing them, the Titans closed their ranks, just as eager. The sea roared, the earth crashed, and the sky groaned.
// Olympus shook to its roots. The tremor reached all the way down to Tartarus, and the war cry rose to the stars."
// (Hesiod, Theogony 666-686: that same day both sides stirred up the battle; the Hundred-Handers held huge rocks in their strong hands;
// the Titans eagerly strengthened their ranks; the boundless sea rang, the earth crashed, wide heaven groaned, Olympus shook from its
// base, the tremor reached murky Tartarus, and their cries reached starry heaven. No blood, no one killed.)
// Round 2 (30 Nov), rebuilt on the v2.1 block. The plain is c6_ten's (the standing stone at x 960, Othrys's slope left, Olympus's
// slope right, the armies where c6_ten left them, the bare-headed host Titan's helmet still lying by the stone) under field_fire's
// red sky with smoke drifting. Views: again (wide: both armies rush back in from the edges and the front lines slam together at the
// stone on "began again", crows burst up, the Hundred-Handers loom behind the gods) | front (LowAngle wide: the three Hundred-Handers
// stride through the gods' line to the front, feet planted step by step, dust jumping and the ground shaking at every plant; the gods
// step back round their legs looking up; Zeus waves them on with the bolt on "took the front"; on "a rock in every hand" the ground
// tears open and a dark boulder flies up into every hand, every fist closes on its rock and the fans of arms rise; they roar) |
// titan_ranks (wide: from the giants, "Facing them", the camera pans to the Titans, who step together and lock round iron shields
// edge to edge in a diagonal wall on "closed their ranks", spears come down level on "ranks"; Kronos behind them thrusts his arm
// forward on "just as eager" and they roar) | sea (the coast below Olympus: the sea heaves and a wave slams the shore in white spray on
// "The sea roared"; on "the earth crashed" the beach splits open, Zeal and Force stagger, Victory falls back and Power catches her;
// "the sky groaned": dark clouds roll down over the mountain and the camera tilts up past them; on "Olympus shook" a WhipPan up to the
// bright summit swaying on its roots, snow sliding off the peak, the hall's columns trembling, a Dutch tilt; a second jolt on "roots") |
// tremor (cutaway: the earth in section, c7_advice's strata: a glowing crack runs from the plain's middle down through the strata,
// the camera tilting down with it into the black pit of Tartarus on "down to Tartarus") | cry (cutaway: CraneUp from the burning strip
// of plain, the tiny armies yelling with arms up, arcs of sound rising through the red glow into the night sky; the stars flare on
// "to the stars").
// Kit: the iron Titans, Kronos at war and the small gods are c6_call's (c6c_*), Victory's wings c6_styx's (c6s_wings), the open hand
// c2_hundred's (c2hh_handAt): called typeof-guarded, with copies at the end of this file (c7bK_*) as fallbacks.
// Layout as the pilot c4_first: 1 word times, 2 the worlds as pure functions of t, 3 views, 4 sound.

// ---------- 1. word times (never typed by hand) ----------
let c7b_t = null;
function c7b_T() {
  if (c7b_t) return c7b_t;
  const sh = TL.shots.find(s => s.id === 'c7_battle'), w = (p, m = sh.t0) => wordAt(p, 1, m), view = n => sh.views.find(v => v.v === n);
  const T = { t0: sh.t0, t1: sh.t1, fighting: w('The fighting'), began: w('began again'), again: w('again that'), same: w('same day'), day: w('day The'),
    hundred: w('The hundred-armed'), brothers: w('brothers took'), took: w('took the front'), front: w('front line'), line: w('line a rock'),
    rock: w('a rock in every'), every: w('every hand'), hand: w('hand Facing'),
    facing: w('Facing them'), titans: w('the Titans closed'), closed: w('closed their'), ranks: w('ranks just'), just: w('just as eager'), eager: w('eager The'),
    sea: w('The sea roared'), roared: w('roared the'), earth: w('the earth crashed'), crashed: w('crashed and'), sky: w('the sky groaned'), groaned: w('groaned Olympus'),
    olympus: w('Olympus shook'), shook: w('shook to'), roots: w('roots The'),
    tremor: w('The tremor'), reached: w('reached all'), down: w('down to Tartarus'), tart: w('Tartarus and'), war: w('the war cry'), cry: w('cry rose'), rose: w('rose to the'), stars: w('the stars') };
  for (const n of ['again', 'front', 'titan_ranks', 'sea', 'tremor', 'cry']) { T['v_' + n] = view(n).t; T['e_' + n] = view(n).t1; }
  // again: the front lines slam together at the stone on "began"
  T.slam = T.began + 0.02;
  // front: Zeus waves them on with the bolt on "took"; they stoop on "line"; the ground tears and the rocks fly up on "a rock"; the fans rise on "every hand"
  T.wave = T.took + 0.02; T.dip = T.line + 0.04; T.tear = T.rock + 0.02; T.raise = T.every + 0.02; T.roar = T.every + 0.1;
  // titan_ranks: the pan to the Titans on "Facing them"; the shields lock one after another on "closed"; spears level on "ranks"; Kronos thrusts on "just"
  T.pan = T.facing + 0.05; T.lock = T.closed + 0.02; T.level = T.ranks + 0.02; T.thrust = T.just + 0.02; T.roarT = T.just + 0.14;
  // sea: the wave breaks on "roared"; the beach splits on "crashed"; Power catches Victory; the clouds roll on "sky"; the whip on "Olympus", the shake on "shook"
  T.wave1 = T.roared + 0.02; T.crash = T.crashed + 0.02; T.catch = T.crash + 0.2; T.roll = T.sky + 0.04; T.whip = T.olympus; T.shake1 = T.shook + 0.02; T.shake2 = T.roots + 0.02;
  // tremor: the crack starts at the plain on "The tremor" and reaches the pit on "Tartarus"
  T.crack0 = T.tremor + 0.04; T.crack1 = T.tart + 0.06;
  // cry: arms up and the yell on "the war cry"; the stars flare on "the stars"
  T.yell = T.war + 0.04; T.flare = T.stars + 0.08;
  // the place cue under the tilt down: in on "down to", out at the view's end (1.5 s+)
  T.cue0 = T.down - 0.25; T.cue1 = T.e_tremor - 0.06;
  return (c7b_t = T);
}
const c7b_at = h => Math.ceil(h * 12 - 1e-6) / 12;                  // the first twos frame at or after h (sounds sit on the drawn frame)

// ---------- 2. shared drawing helpers ----------
const c7b_sD = y => 0.42 + (y - 900) * 0.0013;                      // deeper (lower on screen) = nearer = bigger (as c6_ten)
const c7b_brow = (flip, v) => (flip ? v : -v);                       // v > 0 hard / angry, v < 0 worried (god()'s brow flips with flip)
const c7b_mixP = (a, b, u) => { a = poseOf(a); b = poseOf(b); u = clamp(u); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 0.12]; };   // on an arc
const c7b_k = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], ease((t - K[i][0]) / Math.max(1e-3, K[i + 1][0] - K[i][0]))); return K[K.length - 1][1]; };
const c7b_pulse = (t, t0, d) => (t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0);
const c7b_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
const c7b_sh = (hex, k) => mixHex(hex, k < 1 ? '#000000' : '#ffffff', k < 1 ? 1 - k : k - 1);   // shade() that stays a hex (the hands shade their own outline from it)
// god()'s arm for pose p: shoulder S, elbow E, hand H (breathing ignored, ~1 px); armTo: the pose that puts the hand on (tx, ty)
function c7b_armPts(x, y, s, side, p, drop = 0) {
  const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s, [px, py] = poseOf(p);
  let tx = sx + side * px * L, ty = sy + py * L; const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2;
  if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
  const mx = (sx + tx) / 2, my = (sy + ty) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1);
  return { S: [sx, sy], E: [mx + side * nx * h * 0.9, my + side * ny * h * 0.9 + 4], H: [tx, ty] };
}
const c7b_armTo = (x, y, s, side, tx, ty, drop = 0) => { const L = 150 * s, sx = x + side * 58 * s, sy = y - 290 * s + drop + 12 * s; return [side * (tx - sx) / L, (ty - sy) / L]; };
// the kit (c6_call / c6_styx / c2_hundred), typeof-guarded; the copies at the end of this file stand in when those scenes are not loaded
function c7b_K() {
  if (c7b_K.k) return c7b_K.k;
  const live = typeof c6c_ironTitan === 'function' && typeof c6c_geo === 'function' && typeof c6c_armour === 'function' && typeof c6c_helmet === 'function'
    && typeof c6c_shield === 'function' && typeof c6c_SMALLGOD === 'function' && typeof c6c_warKronos === 'function' && typeof C6C_WAR !== 'undefined';
  const k = live ? { ironTitan: c6c_ironTitan, warKronos: c6c_warKronos, geo: c6c_geo, armour: c6c_armour, helmet: c6c_helmet, shield: c6c_shield, WAR: C6C_WAR, small: c6c_SMALLGOD }
    : { ironTitan: c7bK_ironTitan, warKronos: c7bK_warKronos, geo: c7bK_geo, armour: c7bK_armour, helmet: c7bK_helmet, shield: c7bK_shield, WAR: C7BK_WAR, small: c7bK_SMALLGOD };
  k.wings = typeof c6s_wings === 'function' ? c6s_wings : c7bK_wings;
  k.hand = typeof c2hh_handAt === 'function' ? c2hh_handAt : c7bK_handAt;
  return (c7b_K.k = k);
}
// a spear held at (hx, hy): blade point at angle a, tip px ahead of the hand, butt back px behind it (c6_ten's spear)
function c7b_spear(hx, hy, a, tip, back, s, dim, bronze) {
  const ux = Math.cos(a), uy = Math.sin(a), tx = hx + ux * tip, ty = hy + uy * tip, bx = hx - ux * back, by = hy - uy * back, nx = tx - ux * 40 * s, ny = ty - uy * 40 * s, mx = tx - ux * 26 * s, my = ty - uy * 26 * s;
  line(bx, by, nx, ny, 10 * s, c7b_tone('#2a1c12', dim)); line(bx, by, nx, ny, 6.5 * s, c7b_tone('#5a3e24', dim));
  P([[tx, ty], [mx - uy * 11 * s, my + ux * 11 * s], [nx, ny], [mx + uy * 11 * s, my - ux * 11 * s]]); X.fillStyle = c7b_tone(bronze ? '#c8a050' : '#8a8a9c', dim); X.fill();
  X.lineWidth = 3 * s; X.strokeStyle = c7b_tone(bronze ? '#5a4422' : '#16161e', dim); X.stroke();
  return [tx, ty];
}
function c7b_fist(hx, hy, s, skin, dim) { const sk = c7b_tone(skin, dim); circ(hx, hy, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); line(hx - 9 * s, hy - 4 * s, hx + 9 * s, hy - 4 * s, 2.5 * s, shade(sk, 0.55)); }
function c7b_gshield(x, y, s, dim) { SHIELD(x, y, s, 0); if (dim > 0) { circ(x, y, 63 * s); X.fillStyle = `rgba(11,11,20,${dim * 0.9})`; X.fill(); }
  X.save(); X.globalAlpha = 0.8; line(x - 30 * s, y - 22 * s, x - 12 * s, y - 8 * s, 4 * s, '#6a4a1a'); line(x + 18 * s, y + 14 * s, x + 32 * s, y + 26 * s, 4 * s, '#6a4a1a'); X.restore(); }   // dented by ten years
// Zeus's lightning crackling off the bolt's tip; a soft light
function c7b_crackle(t, x, y, a, s) { if (a <= 0) return; const tt = twos(t); X.save(); X.lineCap = 'round'; X.lineJoin = 'round';
  for (let k = 0; k < 4; k++) { const an = rnd(Math.floor(tt * 12) * 3.1 + k) * Math.PI * 2, L = (40 + 50 * rnd(k * 7 + Math.floor(tt * 12))) * s * 1.4; X.beginPath(); X.moveTo(x, y);
    for (let q = 1; q <= 3; q++) X.lineTo(x + Math.cos(an) * L * q / 3 + (rnd(k + q * 5 + tt) - 0.5) * 18 * s, y + Math.sin(an) * L * q / 3 + (rnd(k * 3 + q + tt) - 0.5) * 18 * s);
    X.strokeStyle = `rgba(255,250,214,${a})`; X.lineWidth = 4 * s; X.stroke(); X.strokeStyle = `rgba(255,255,255,${a})`; X.lineWidth = 1.6 * s; X.stroke(); } X.restore(); }
function c7b_glow(x, y, r, a, col = '255,250,214') { if (a <= 0) return; X.save(); X.globalCompositeOperation = 'lighter'; const g = X.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); X.fillStyle = g; X.fillRect(x - r, y - r, 2 * r, 2 * r); X.restore(); }
// a dark boulder (lit red by the fires on its upper rim), radius r
function c7b_boulder(x, y, r, seed, rot = 0, dim = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); const n = 9, pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr2 = r * (0.82 + 0.26 * rnd(seed * 7 + i)); pts.push([Math.cos(a) * rr2, Math.sin(a) * rr2 * 0.9]); }
  P(pts); X.fillStyle = c7b_tone('#3c322a', dim); X.fill(); X.lineWidth = Math.max(1.5, r * 0.16); X.strokeStyle = c7b_tone('#140f0b', dim); X.stroke();
  P([[pts[5][0] * 0.7, pts[5][1] * 0.7], [pts[6][0] * 0.8, pts[6][1] * 0.8], [pts[7][0] * 0.7, pts[7][1] * 0.7], [0, -r * 0.1]]); X.fillStyle = c7b_tone('#5a463a', dim); X.fill();   // a lit facet
  X.rotate(-rot); X.beginPath(); X.arc(0, 0, r * 0.86, Math.PI * 1.1, Math.PI * 1.75); X.lineWidth = Math.max(1.5, r * 0.14); X.strokeStyle = c7b_tone('#d0703a', dim); X.globalAlpha = 0.75; X.stroke();   // fire on its rim
  X.restore();
}
// a giant's fist round a boulder: the rock sits IN the hand, the palm against it, four fingers curled over its near face, the thumb round
// its far side. (x, y) = the wrist (the arm's end), a = the arm's direction, u 0 (still open) .. 1 (closed)
function c7b_rockFist(x, y, a, s, col, seed, k, dim = 0) {
  const ol = shade(col, 0.32), r = 25 * s, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, cx = x + ux * r * 1.05, cy = y + uy * r * 1.05;
  c7b_boulder(cx, cy, r, seed, seed * 0.7, dim);                                                                 // the rock, bigger than the hand: its top shows
  X.lineCap = 'round';
  const th = [x + ux * 6 * s - nx * k * 10 * s, y + uy * 6 * s - ny * k * 10 * s], te = [cx - nx * k * r * 0.85 + ux * r * 0.2, cy - ny * k * r * 0.85 + uy * r * 0.2];   // the thumb round its far side
  line(th[0], th[1], te[0], te[1], 8.5 * s, ol); line(th[0], th[1], te[0], te[1], 5.5 * s, col);
  ell(x + ux * 5 * s, y + uy * 5 * s, 13 * s, 10 * s, a); X.fillStyle = col; X.fill(); X.lineWidth = 3 * s; X.strokeStyle = ol; X.stroke();   // the palm cupped under it
  for (let f = 0; f < 4; f++) { const off = (f - 1.5) * 6 * s, p0 = [x + ux * 9 * s + nx * off * 1.1, y + uy * 9 * s + ny * off * 1.1], p1 = [x + ux * (r * 0.75 + 6 * s) + nx * off * 1.25, y + uy * (r * 0.75 + 6 * s) + ny * off * 1.25];   // four short fingers curled over its lower half
    line(p0[0], p0[1], p1[0], p1[1], 7.6 * s, ol); line(p0[0], p0[1], p1[0], p1[1], 4.8 * s, col); }
}
// ---- the Hundred-Handers (cast HUNDRED tints; c2_hundred's crowd of heads and fan of open hands; real legs that plant step by step) ----
const C7B_HSK = ['#b09470', '#9a7060', '#8a948a'], C7B_HTU = ['#7a6442', '#6a4232', '#4c5a52'];   // Cottus ochre-tan, Briareos rust-brown, Gyes slate-green-grey
const C7B_RINGS = 9;
// IK for one leg: hip H, foot F, two bones of length Lg; the knee bends toward the facing side f
function c7b_knee(H, F, Lg, f) { const dx = F[0] - H[0], dy = F[1] - H[1], d = Math.min(Math.hypot(dx, dy), Lg * 1.998), h = Math.sqrt(Math.max(0, Lg * Lg - d * d / 4)), n = [-dy / (Math.hypot(dx, dy) || 1), dx / (Math.hypot(dx, dy) || 1)];
  const sg = -f; return [(H[0] + F[0]) / 2 + n[0] * h * sg, (H[1] + F[1]) / 2 + n[1] * h * sg]; }
// o: { x (hip x), y (ground), s, flip, lift (hip rise), feet [[x, y], [x, y]] (0 near, 1 far; default standing), fan(j, k) -> {a (radians from
// straight up), rock (0 none .. 1 in the fist), open (0..1 how spread an open hand is)}, L, R (main arms), rockL, rockR (0/1), eyes, mouth, brow
// (angry 0..1), lookUp, look, roar (0..1 the crowd's mouths), dim, hands (an array: filled with every fan hand's place)}
function c7b_giant(t, i, o) {
  const s = o.s, f = o.flip ? -1 : 1, tt = twos(t), dim = o.dim || 0, tone = c => c7b_tone(c, dim), sk = tone(C7B_HSK[i]), tu = tone(C7B_HTU[i]), K = c7b_K();
  const yb = o.y - (o.lift || 0), x = o.x, br = Math.sin(tt * 2.4 + 70 + i) * 3 * s, shY = yb - 290 * s + br * 0.5, hipY = yb - 150 * s;
  // 1 the fan of arms behind the body (c2_hundred's geometry): open hands, or fists closed round boulders
  X.lineCap = 'round'; X.lineJoin = 'round';
  for (let j = C7B_RINGS - 1; j >= 0; j--) for (const k of [-1, 1]) {
    const fo = o.fan(j, k), u = fo.open ?? 0.6, a = fo.a, ang = -Math.PI / 2 + k * a, L = (232 - 6 * j + 30 * rnd(j * 3 + i * 7 + k)) * s;
    const ax = x + k * (38 + j * 1.6) * s, ay = shY + (24 + j * 3.4) * s, bow = L * (0.2 - 0.1 * u) * (0.7 + 0.6 * rnd(j * 9 + i + k)), nx = k * -Math.sin(ang), ny = k * Math.cos(ang);
    const ea = ang + k * (0.1 + 0.12 * (1 - u)), ex = ax + Math.cos(ea) * L, ey = ay + Math.sin(ea) * L, mx = ax + Math.cos(ang) * L * 0.5 + nx * bow, my = ay + Math.sin(ang) * L * 0.5 + ny * bow;
    X.strokeStyle = shade(sk, 0.48); X.lineWidth = 23 * s; X.beginPath(); X.moveTo(ax, ay); X.quadraticCurveTo(mx, my, ex, ey); X.stroke();
    X.strokeStyle = shade(sk, 0.84 - 0.012 * j); X.lineWidth = 18 * s; X.stroke();
    const ha = Math.atan2(ey - my, ex - mx);
    if (fo.rock >= 1) c7b_rockFist(ex, ey, ha, s, c7b_sh(sk, 0.94), j * 13 + k * 5 + i * 31, k, dim);
    else K.hand(ex, ey, ha, s * 1.18, c7b_sh(sk, 0.94), u, k);
    if (o.hands) o.hands.push({ j, k, x: ex, y: ey, a: ha });
  }
  // 2 the legs, side-on: the far one darker, then the near one; feet flat on the ground (planted feet never slide)
  const Lg = 82 * s, feet = o.feet || [[x - f * 14 * s, o.y], [x + f * 14 * s, o.y]], lg = tone('#3a3a48'), rim = tone('#6a6a7c');
  for (const q of [1, 0]) { const H = [x + (q ? f * 16 : -f * 6) * s, hipY + 10 * s], F = feet[q], Kn = c7b_knee(H, F, Lg, f), c = q ? shade(lg, 0.78) : lg;
    line(H[0], H[1], Kn[0], Kn[1], 40 * s, rim); line(Kn[0], Kn[1], F[0], F[1] - 4 * s, 37 * s, rim);
    line(H[0], H[1], Kn[0], Kn[1], 34 * s, c); line(Kn[0], Kn[1], F[0], F[1] - 4 * s, 31 * s, c);
    ell(F[0] + f * 14 * s, F[1] - 2 * s, 30 * s, 13 * s); X.fillStyle = rim; X.fill(); ell(F[0] + f * 14 * s, F[1] - 2 * s, 26 * s, 10 * s); X.fillStyle = tone(q ? '#1e1e24' : '#2a2a30'); X.fill(); }
  // 3 the crowd of heads (c2_hundred's ring of eight round the main head, hair caps), angry: brows down at the middle, eyes on the foe
  const R = 58 * s, headX = x + (o.look || 0) * 6 * s, headY = shY - 72 * s + br, lu = o.lookUp || 0, ox0 = f * 0.8 * 10 * s, heads = [];
  for (let h = 0; h < 8; h++) { const k = h % 2 ? 1 : -1, row = Math.floor(h / 2); heads.push([headX + k * (52 + row * 30) * s * (row % 2 ? 0.7 : 1), headY + (16 - row * 26) * s + Math.sin(tt * 2 + h) * 3 * s, R * 0.62, h]); }
  heads.sort((a, b) => a[1] - b[1]);
  for (const [hx, hy, r, h] of heads) { const wob = Math.sin(tt * 1.3 + h * 2.1) * 0.25, ox = ox0 + f * wob * 3 * s, oy = -lu * 6 * s;
    circ(hx, hy, r); X.fillStyle = shade(sk, 0.92); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.5); X.stroke();
    X.save(); circ(hx, hy, r); X.clip(); X.fillStyle = tone('#4a4038'); X.fillRect(hx - r, hy - r, 2 * r, r * 0.55 + oy * 0.5); X.restore();
    const shut = blinkAt(t, 300 + i * 13 + h * 7);
    for (const k2 of [-1, 1]) { const ex = hx + ox + k2 * 10.5 * s, ey = hy + 3 * s + oy;
      if (shut) line(ex - 4.5 * s, ey, ex + 4.5 * s, ey, 3 * s, DARK); else { ell(ex, ey, 3.8 * s, 4.6 * s); X.fillStyle = DARK; X.fill(); }
      const ang = o.brow ?? 1; line(ex - k2 * 3 * s, ey - (6 + 3 * ang) * s, ex + k2 * 7 * s, ey - (10 - 2 * ang) * s, 3 * s, DARK); }   // brows down at the middle: angry
    const ry = (o.roar || 0) * (0.55 + 0.45 * Math.abs(Math.sin(tt * 9 + h)));
    if (ry > 0.1) { ell(hx + ox * 1.2, hy + 17 * s + oy, 5.5 * s, (2 + 7 * ry) * s); X.fillStyle = '#3a1a18'; X.fill(); }
    else { X.beginPath(); X.moveTo(hx + ox * 1.2 - 7 * s, hy + 19 * s + oy); X.quadraticCurveTo(hx + ox * 1.2, hy + 14 * s + oy, hx + ox * 1.2 + 7 * s, hy + 19 * s + oy); X.lineWidth = 3 * s; X.strokeStyle = DARK; X.stroke(); }   // a hard frown
  }
  // 4 the body: cast HUNDRED (tunic, the two main arms, the main head), its own legs hidden under ours
  X.save(); X.beginPath(); X.rect(x - 900 * s, yb - 2000 * s, 1800 * s, 2000 * s - 66 * s); X.clip();
  const g = HUNDRED(i, { skin: C7B_HSK[i], tunic: C7B_HTU[i], t, x, y: yb, s, flip: o.flip, dim, arms: 0, heads: 0, L: o.L || 'rest', R: o.R || 'rest',
    eyes: o.eyes || 'open', mouth: o.mouth || 'frown', brow: c7b_brow(o.flip, 1.2 * (o.brow ?? 1)), lookUp: lu, look: o.look || 0, tilt: o.tilt || 0 });
  X.restore();
  { rr(x - 50 * s, hipY - 46 * s, 100 * s, 13 * s, 6 * s); X.fillStyle = tone('#6a5a40'); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = '#2a2418'; X.stroke(); }   // the rope belt (c2_hundred)
  if (o.rockL) c7b_rockFist(g.hands[0][0], g.hands[0][1], -Math.PI / 2 - 0.3, s, c7b_sh(sk, 0.98), 401 + i, -1, dim);
  if (o.rockR) c7b_rockFist(g.hands[1][0], g.hands[1][1], -Math.PI / 2 + 0.3, s, c7b_sh(sk, 0.98), 409 + i, 1, dim);
  g.shY = shY; g.hipY = hipY;
  return g;
}
// dust jumping where a giant's foot lands, and pebbles kicked up
function c7b_puff(t, x, y, t0, s, n = 7) { const d = t - t0; if (d < 0 || d > 0.9) return; const e = d / 0.9;
  for (let k = 0; k < n; k++) { const side = k % 2 ? 1 : -1, dx = side * (20 + 90 * rnd(k * 3 + x) * easeOut(e)) * s, dy = -(10 + 40 * rnd(k * 5 + x)) * easeOut(e) * s;
    ell(x + dx, y + dy, (22 + 40 * e) * s * (0.6 + 0.6 * rnd(k)), (10 + 16 * e) * s); X.fillStyle = `rgba(110,74,58,${0.6 * (1 - e)})`; X.fill(); }
  for (let k = 0; k < 5; k++) { const u = clamp(d / 0.5), side = k % 2 ? 1 : -1, px = x + side * (30 + 60 * rnd(k * 9 + x)) * u * s, py = y - Math.sin(u * Math.PI) * (30 + 40 * rnd(k * 2 + x)) * s;
    if (u < 1) { circ(px, py, 4 * s); X.fillStyle = '#3a2a20'; X.fill(); } } }
// a flock of crows bursting up off the plain at t0 from (x, y)
function c7b_crows(t, x, y, t0, n = 7, seed = 1) { const d = t - t0; if (d < 0 || d > 2.2) return; const tt = twos(t);
  X.save(); X.strokeStyle = '#1a0e0c'; X.lineCap = 'round'; X.lineJoin = 'round';
  for (let k = 0; k < n; k++) { const dd = d - k * 0.05; if (dd < 0) continue; const dir = rnd(k * 3 + seed) > 0.5 ? 1 : -1, sp = 0.8 + 0.5 * rnd(k * 5 + seed);
    const cx = x + (rnd(k * 7 + seed) - 0.5) * 220 + dir * 160 * dd * sp, cy = y - 10 - 330 * dd * sp + 40 * dd * dd, fl = Math.sin(tt * 18 + k * 2) * 9, sz = 1 + 0.25 * rnd(k);
    X.lineWidth = 3.5 * sz; X.beginPath(); X.moveTo(cx - 15 * sz, cy - fl); X.quadraticCurveTo(cx - 6 * sz, cy - 5, cx, cy); X.quadraticCurveTo(cx + 6 * sz, cy - 5, cx + 15 * sz, cy - fl); X.stroke(); ell(cx, cy + 1, 4 * sz, 3 * sz); X.fillStyle = '#1a0e0c'; X.fill(); }
  X.restore(); }
// the camera with no clamp, for the sets taller than the plate (zoom z on world (cx, cy); rot = a Dutch tilt about the screen centre)
function c7b_ucam(z, cx, cy, sx = 0, sy = 0, rot = 0) {
  Object.assign(CAM, { z, cx, cy }); SHADOW_K = z;
  X.setTransform(1, 0, 0, 1, 960 + OFFX + sx, 540 + sy); if (rot) X.rotate(rot); X.scale(z, z); X.translate(-cx, -cy);
}
function c7b_upath(t, keys, sx = 0, sy = 0, rot = 0) { const [z, cx, cy] = camKeys(t, keys); c7b_ucam(z, cx, cy, sx, sy, rot); return [z, cx, cy]; }

// ---- one fighter on the plain (c6_ten's people): st = { kind, key, i, sg, f, seed, skin, x, y, yG, lift, s, flip, L, R, walk, tilt, look,
// lookUp, brow, mouth, eyes, acc, dim, pose, spear {a, tip, back}, gshield (a god's bronze shield), shield (the iron kit's), bare, bolt {rot, flare}, wings {spread, flap} }
function c7b_sE(st) { return st.kind === 'iron' ? st.s * c7b_K().WAR[st.key].k : st.s; }
function c7b_draw(st, t) {
  const Kt = c7b_K(), s = st.s, sE = c7b_sE(st), dim = st.dim || 0, o = { t, x: st.x, y: st.y, s, flip: st.flip, L: st.L || 'rest', R: st.R || 'rest', walk: st.walk || 0, tilt: st.tilt || 0,
    look: st.look || 0, lookUp: st.lookUp || 0, brow: st.brow, mouth: st.mouth, eyes: st.eyes, acc: st.acc, dim, pose: st.pose };
  if ((st.lift || 0) > 2) { ell(st.x, st.yG + 4, 60 * s, 8 * s); X.fillStyle = 'rgba(0,0,0,.16)'; X.fill(); }
  let g;
  if (st.kind === 'iron') g = Kt.ironTitan(st.key, { ...o, spear: false, shield: st.shield !== false });
  else if (st.kind === 'kronos') g = Kt.warKronos(o);
  else if (st.kind === 'ironHost') {
    const seed = 40 + st.i, geo = Kt.geo({ ...o, seed }, seed);
    g = TITAN(st.i, { beardLow: 1, ...o, seed, robe: undefined, tunic: TITANS[st.i].robe, belt: undefined });
    Kt.armour(geo, TITANS[st.i].robe, '#e0b48c', dim);
    if (!st.bare) Kt.helmet(t, g.head, g.R, s, { crest: 'none' }, st.flip, st.tilt, dim);
    g.hands = [geo.arms[0].H, geo.arms[1].H];
    if (st.shield !== false) Kt.shield(g.hands[0][0] - 6 * s, g.hands[0][1] - 10 * s, s, { sign: 'none', signCol: '#7a7a8e' }, dim, st.flip ? 0.12 : -0.12);
  }
  else if (st.kind === 'smallHost') g = Kt.small(st.sg, { ...o, staff: false });
  else if (st.kind === 'zeus') {
    const b = st.bolt || { rot: -0.12, flare: 0.5 };
    g = ZEUS({ ...o, glow: b.flare > 0.6 ? `rgba(255,244,170,${0.4 * b.flare})` : undefined });
    const [hx, hy] = g.hands[1]; BOLT(t, hx, hy + 2 * s, s * 1.15, b.rot, { flare: b.flare }); c7b_fist(hx, hy, s, '#e8c09a', 0);
    g.boltTip = [hx + Math.sin(b.rot) * 150 * s * 1.15, hy - Math.cos(b.rot) * 150 * s * 1.15];
  }
  else if (st.kind === 'kid') {
    if (st.i === 1) { const w = st.wings || { spread: 0.85, flap: 0 }; Kt.wings(st.x, st.y - 290 * s + 10 * s, s, w.spread, w.flap, st.flip); }   // Victory's small gold wings
    g = STYXCHILD(st.i, { ...o, hair: st.hair, hairLong: st.hairLong, seed: 112 + st.i });
  }
  else g = st.f({ ...o, seed: st.seed });
  if (st.spear) { const rh = g.hands[1], sp = st.spear; c7b_spear(rh[0], rh[1], sp.a, sp.tip, sp.back, sE, dim, st.flip); c7b_fist(rh[0], rh[1], sE, st.skin || '#e0b48c', dim); }
  if (st.gshield) { const lh = g.hands[0]; c7b_gshield(lh[0], lh[1] - (st.i === 2 && st.kind === 'kid' ? 30 : 8) * sE, sE, dim); }
  g.st = st; return g;
}
// where a fighter's shield sits (world), from his arm pose
function c7b_shieldC(st) {
  const sE = c7b_sE(st), lh = c7b_armPts(st.x, st.y, sE, -1, st.L || 'rest').H;
  if (st.kind === 'iron' || st.kind === 'ironHost') return { x: lh[0] - 6 * sE, y: lh[1] - 10 * sE, r: 62 * sE };
  return { x: lh[0], y: lh[1] - (st.kind === 'kid' ? 30 : 8) * sE, r: 60 * sE };
}
// a spear aimed at a foe's shield face: the tip lands on it when the jab is full (j = 1)
function c7b_aim(st, f, j) {
  const sE = c7b_sE(st), rh = c7b_armPts(st.x, st.y, sE, 1, st.R).H, dx = rh[0] - f.x, dy = rh[1] - f.y, dd = Math.hypot(dx, dy) || 1;
  const px = f.x + dx / dd * f.r * 0.9, py = f.y + dy / dd * f.r * 0.9, D = Math.hypot(px - rh[0], py - rh[1]);
  return { a: Math.atan2(py - rh[1], px - rh[0]), tip: D * lerp(0.62, 1, j), back: 110 * sE, hit: j > 0.92 ? [px, py] : null };
}
function c7b_jab(t, j0) { const per = 0.95 + 0.4 * rnd(j0 * 1.3), x = ((twos(t) + rnd(j0 * 2.1) * per) / per) % 1; return x < 0.3 ? ease(x / 0.3) : x < 0.42 ? 1 : 1 - ease((x - 0.42) / 0.45); }
const C7B_SH = { T: [-0.8, -0.02], G: [0.8, -0.02] }, C7B_CK = { T: [0.32, -0.8], G: [-0.1, 0.18] }, C7B_EX = { T: [0.9, -0.42], G: [-0.94, 0.1] };   // shield forward; spear cocked / thrust (c6_ten)
const C7B_HIGH = { T: [0.35, -0.8], G: [-0.2, -0.85] };                // the spear held high over the front rank

// ---------- 2a. the plain: both armies (c6_ten's cast and places), the litter at the stone, the Hundred-Handers ----------
const C7B_CAST = [
  { id: 'iapetus', side: -1, kind: 'iron', key: 'iapetus', y: 930, dx: -112, foe: 'hades', j: 1 },
  { id: 'coeus', side: -1, kind: 'iron', key: 'coeus', y: 966, dx: -122, foe: 'demeter', j: 2 },
  { id: 'crius', side: -1, kind: 'iron', key: 'crius', y: 1002, dx: -196, foe: 'poseidon', j: 3 },
  { id: 'hyperion', side: -1, kind: 'iron', key: 'hyperion', y: 1040, dx: -122, foe: 'poseidon', j: 4 },
  { id: 'kronos', side: -1, kind: 'kronos', y: 1012, dx: -312, j: 5 },
  { id: 'hades', side: 1, kind: 'god', f: o => HADES(o), seed: 104, skin: '#c8b8a8', y: 932, dx: 112, foe: 'iapetus', j: 6 },
  { id: 'demeter', side: 1, kind: 'god', f: o => DEMETER(o), seed: 102, skin: '#e8c09a', y: 968, dx: 124, foe: 'coeus', j: 7 },
  { id: 'poseidon', side: 1, kind: 'god', f: o => POSEIDON(o), seed: 105, skin: '#d8b090', y: 1042, dx: 126, foe: 'hyperion', j: 8 },
  { id: 'hera', side: 1, kind: 'god', f: o => HERA(o), seed: 103, skin: '#ecc8a4', y: 1074, dx: 238, foe: 'hyperion', j: 9 },
  { id: 'hestia', side: 1, kind: 'god', f: o => HESTIA(o), seed: 101, skin: '#e8c09a', y: 948, dx: 336, j: 10 },
  { id: 'styx', side: 1, kind: 'god', f: o => STYX(o), seed: 111, skin: '#c8d0d8', y: 992, dx: 364, j: 11 },
  { id: 'zeus', side: 1, kind: 'zeus', y: 1020, dx: 446, j: 12 },
  { id: 'zeal', side: 1, kind: 'kid', i: 0, hair: '#6a2a18', skin: '#d8b8a0', y: 1004, dx: 384, j: 13 },
  { id: 'force', side: 1, kind: 'kid', i: 3, hair: '#202024', hairLong: '#202024', skin: '#d8b8a0', y: 1052, dx: 516, j: 14 },
  { id: 'power', side: 1, kind: 'kid', i: 2, hair: '#1a1a1a', skin: '#d8b8a0', y: 968, dx: 540, j: 15 },
  { id: 'victory', side: 1, kind: 'kid', i: 1, hair: '#8a5a22', hairLong: '#8a5a22', skin: '#d8b8a0', y: 1000, dx: 236, fly: 1, j: 16 },
];
const C7B_HOST = (() => { const a = []; for (const side of [-1, 1]) for (let k = 0; k < 12; k++)
  a.push({ id: `host${side}_${k}`, host: 1, side, k, kind: side < 0 ? 'ironHost' : 'smallHost', i: [1, 2, 3, 4][k % 4], sg: [2, 3, 0, 5, 1, 4][k % 6], y: 896 + (k % 3) * 8,
    dx: side * (206 + k * 47 + 16 * rnd(k * 7 + side * 3)), j: 40 + k + (side > 0 ? 20 : 0), skin: side < 0 ? '#e0b48c' : '#d4a47c' }); return a; })();
const C7B_ALL = [...C7B_HOST, ...C7B_CAST].sort((a, b) => a.y - b.y);
const C7B_BARE = 'host-1_0';                                         // the host Titan who lost his helmet in c6_ten (it still lies by the stone)
function c7b_s(m) { const s = m.host ? 0.37 + (m.y - 896) * 0.0015 : c7b_sD(m.y); return m.kind === 'kid' ? s * 0.56 : m.kind === 'kronos' ? s * 0.9 : s; }
// broken spears and dented shields at the stone's foot, and the knocked-off helmet lying in front (c6_ten's litter, as it ended)
function c7b_litter(t) {
  const Kt = c7b_K();
  for (let i = 0; i < 6; i++) { const x = 880 + i * 34 + rnd(i * 3) * 20, y = 872 + rnd(i * 5) * 14, a = (rnd(i * 7) - 0.5) * 1.6, L = 50 + 40 * rnd(i);
    line(x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2, x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2, 5, '#3a2416'); }
  for (const [x, y, r] of [[902, 884, 0.32], [1012, 880, 0.3], [1068, 1030, 0.36]]) { ell(x, y, 60 * r, 22 * r); X.fillStyle = '#6a4a22'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#2a1a0c'; X.stroke(); line(x - 14 * r, y - 4 * r, x + 6 * r, y + 4 * r, 3, '#2a1a0c'); }
  Kt.helmet(t, [918, 1052], 21, 0.37, { crest: 'none' }, false, 1.25, 0.1);                                   // the helmet on its side
}
// [again]: everyone rushes back in from the edges; the front pairs slam together at the stone on "began"
function c7b_aState(m, t) {
  const T = c7b_T(), tt = twos(t), side = m.side, flip = side > 0, fwd = -side, K = flip ? 'G' : 'T';
  const home = 960 + m.dx, front = !!m.foe, tA = m.host ? T.slam + 0.2 + 0.5 * rnd(m.k * 3 + side * 5) : front ? T.slam : T.slam + 0.1 + 0.15 * rnd(m.j * 1.7);
  const tS = T.v_again - 0.6, x0 = home + side * (m.host ? 520 + 140 * rnd(m.k * 7 + side * 2) : 380 + 80 * rnd(m.j * 3));
  const u = clamp((t - tS) / (tA - tS)), d = t - tA;
  let x = lerp(x0, home, u); if (d > 0) x += side * (front ? 18 : 8) * Math.exp(-6 * d) * Math.sin(d * 15) + (m.host ? 4 * Math.sin(tt * 1.4 + m.k) : 0);
  const yG = m.y + (FIELD_SLOPE_Y(x) - FIELD_PLAIN), lift = m.fly ? 150 + 10 * Math.sin(tt * 3) : 0, s = c7b_s(m), run = d < 0;
  const st = { m, kind: m.kind, key: m.key, i: m.i, sg: m.sg, f: m.f, seed: m.seed, skin: m.skin || '#e0b48c', hair: m.hair, hairLong: m.hairLong, x, yG, y: yG - lift, lift, s,
    flip, walk: run && !m.fly ? 3.2 : 0, tilt: run ? 0.14 : 0, look: fwd * 0.4, lookUp: 0, brow: c7b_brow(flip, 0.9), mouth: 'frown', eyes: 'open', dim: m.host ? 0.42 : 0,
    L: 'rest', R: 'rest', spear: null, gshield: m.kind === 'god', shield: true, bare: m.id === C7B_BARE };
  const sE = c7b_sE(st), j = c7b_jab(t, m.j);
  if (run) { st.R = C7B_EX[K]; st.L = C7B_SH[K]; st.spear = { a: fwd > 0 ? -0.2 : Math.PI + 0.2, tip: 300 * sE, back: 130 * sE }; st.mouth = 'yell'; st.brow = c7b_brow(flip, 1); }
  else if (front) { st.R = c7b_mixP(C7B_CK[K], C7B_EX[K], j); st.L = C7B_SH[K]; st.spear = { foe: m.foe, j }; st.mouth = j > 0.7 || d < 0.5 ? 'yell' : 'frown'; st.brow = c7b_brow(flip, 1); st.tilt = 0.08 * j; }
  else { st.R = c7b_mixP(C7B_HIGH[K], flip ? [-0.6, -0.75] : [0.5, -0.95], j); st.L = m.host ? (flip ? 'rest' : [-0.45, 0.25]) : C7B_SH[K];
    st.spear = { a: -Math.PI / 2 + fwd * (0.3 + 0.12 * j), tip: 290 * sE, back: 120 * sE }; st.mouth = j > 0.75 && !m.host ? 'yell' : 'frown'; }
  if (m.host && m.kind === 'smallHost') st.gshield = false;
  if (m.kind === 'kronos') { st.spear = null; st.gshield = false; st.eyes = 'half'; st.look = 0.6; st.brow = c7b_brow(false, 1.2); st.L = 'fist';
    if (run) { st.R = [0.45, -0.85]; st.mouth = 'yell'; }
    else { const c = (tt * 0.9 + 0.3) % 1; st.R = c < 0.5 ? c7b_mixP('fist', 'point', ease(c / 0.18)) : c7b_mixP('point', 'fist', ease((c - 0.5) / 0.2)); st.mouth = c < 0.35 ? 'yell' : 'frown'; } }
  if (m.kind === 'zeus') { st.spear = null; st.gshield = false; st.look = -0.4; st.brow = c7b_brow(true, 1); st.R = [0.3, -0.95];
    st.bolt = { rot: -0.12, flare: 0.55 + 0.1 * Math.sin(tt * 9) + 0.45 * c7b_pulse(t, T.slam - 0.05, 0.6) }; st.L = run ? 'fist' : c7b_mixP('fist', 'point', ease((t - T.slam - 0.1) / 0.3)); st.mouth = 'yell'; }
  if (m.kind === 'kid') { st.spear = null; st.gshield = false; st.brow = c7b_brow(true, m.id === 'force' ? 1 : 0.8);
    if (m.id === 'zeal') { st.R = run ? [-0.2, -0.85] : c7b_mixP([-0.2, -0.85], [-0.75, -0.7], j); st.L = 'fist'; st.spear = { a: Math.PI + 0.55 - 0.2 * j, tip: 210 * s, back: 90 * s }; st.mouth = j > 0.6 || run ? 'yell' : 'frown'; }
    if (m.id === 'force') { st.L = run ? 'fist' : c7b_mixP('fist', [0.95, -0.25], j); st.R = 'fist'; st.mouth = j > 0.6 || run ? 'yell' : 'frown'; }
    if (m.id === 'power') { st.L = [0.35, -1.0]; st.R = 'fist'; st.gshield = true; st.mouth = run ? 'yell' : 'frown'; }
    if (m.id === 'victory') { st.L = run ? 'cheer' : 'point'; st.R = 'cheer'; st.mouth = run ? 'yell' : 'frown'; st.lookUp = -0.3; st.wings = { spread: 0.85, flap: Math.max(0, Math.sin(tt * 16)) * 0.7 }; } }
  return st;
}
// the three Hundred-Handers in [again]: towering behind the gods' host on Olympus's slope, glaring toward the Titans, fans of arms swaying
const C7B_GA = [{ i: 1, x: 1420 }, { i: 0, x: 1545 }, { i: 2, x: 1670 }];
function c7b_giantsBack(t) {
  const tt = twos(t);
  for (const G of C7B_GA) { const y = 880 + (FIELD_SLOPE_Y(G.x) - FIELD_PLAIN), s = 1.9 * c7b_sD(880);
    c7b_giant(t, G.i, { x: G.x, y, s, flip: true, dim: 0.22, look: -0.8, brow: 1, eyes: 'half', mouth: 'frown', L: [0.14, 0.9], R: [0.14, 0.9],
      fan: (j, k) => ({ a: 0.24 + 0.06 * j + 0.05 * Math.sin(tt * 2.1 - j * 0.5 + G.i * 1.3 + (k > 0 ? 0.7 : 0)), rock: 0, open: 0.5 }) }); }
}
// dust bursting along the line at the slam, then rolling at the front; sparks where spear tips ring on shields
function c7b_slamDust(t, t0) { const d = t - t0; if (d < 0) return;
  for (let k = 0; k < 16; k++) { const dd = d - (k % 5) * 0.03, x = 960 + (rnd(k * 1.7) - 0.5) * 640, y = 905 + rnd(k * 3.3) * 160; if (dd < 0) continue;
    const e = clamp(dd / 1.1), a = dd < 1.1 ? 0.55 * (1 - e) : 0; if (a > 0) { ell(x + (rnd(k) - 0.5) * 90 * easeOut(e), y - 40 * easeOut(e), 40 + 110 * easeOut(e), 18 + 40 * easeOut(e)); X.fillStyle = `rgba(120,80,64,${a})`; X.fill(); } }
  for (let k = 0; k < 7; k++) { const x = 760 + k * 70 + Math.sin(twos(t) * 0.8 + k) * 20, y = 1010 + 30 * rnd(k * 9); ell(x, y, 90, 22); X.fillStyle = `rgba(110,74,58,${0.22 * clamp(d / 0.4)})`; X.fill(); } }
function c7b_sparks(t, x, y, t0, n = 8, r = 1) { const d = t - t0; if (d < 0 || d > 0.32) return; const e = d / 0.32;
  X.save(); X.lineCap = 'round'; for (let k = 0; k < n; k++) { const a = rnd(k * 3.7 + t0) * Math.PI * 2, L = (18 + 34 * rnd(k * 5.1 + t0)) * r, rr2 = 6 * r + L * easeOut(e);
    line(x + Math.cos(a) * rr2 * 0.4, y + Math.sin(a) * rr2 * 0.4, x + Math.cos(a) * rr2, y + Math.sin(a) * rr2, 3 * r, `rgba(255,236,170,${1 - e})`); } X.restore();
  c7b_glow(x, y, 50 * r, 0.6 * (1 - e)); }
function c7b_againWorld(t) {
  const T = c7b_T(), out = {};
  PLACES.field_fire(t, { back: () => c7b_litter(t), cast: () => {
    c7b_giantsBack(t);
    const sts = C7B_ALL.map(m => c7b_aState(m, t)), shields = {};
    for (const st of sts) shields[st.m.id] = c7b_shieldC(st);
    const hits = []; let hazed = false;
    for (const st of sts) {
      if (!hazed && !st.m.host) { hazed = true; const g = X.createLinearGradient(0, 560, 0, 960); g.addColorStop(0, 'rgba(150,80,60,0)'); g.addColorStop(0.6, 'rgba(150,80,60,.3)'); g.addColorStop(1, 'rgba(150,80,60,.12)'); X.fillStyle = g; X.fillRect(-600, 560, 3200, 400); }
      if (st.spear && st.spear.foe) { const f = shields[st.spear.foe], a = c7b_aim(st, f, st.spear.j); st.spear = a; if (a.hit) hits.push(a.hit); }
      out[st.m.id] = c7b_draw(st, t);
    }
    c7b_slamDust(t, T.slam);
    for (const id of ['iapetus', 'coeus', 'crius', 'hyperion']) { const f = shields[id]; if (f) c7b_sparks(t, f.x + f.r * 0.6, f.y - f.r * 0.2, c7b_at(T.slam) + 0.02 * id.length % 3, 9, 1.1); }
    const z = out.zeus; if (z && z.boltTip) { c7b_crackle(t, z.boltTip[0], z.boltTip[1], 0.5 + 0.5 * c7b_pulse(t, T.slam - 0.05, 0.7), z.st.s); c7b_glow(z.boltTip[0], z.boltTip[1], 90, 0.35 + 0.4 * c7b_pulse(t, T.slam - 0.05, 0.7)); }
    c7b_crows(t, 960, 930, T.slam + 0.05, 9, 3);
  } });
  return out;
}

// ---------- 2b. [front]: the Hundred-Handers stride through the gods' line to the front, then a rock in every hand ----------
// the walk: start hip x S, end E, N steps from tA (s after the view's start) every P s; feet planted between steps (never sliding)
const C7B_GI = [{ i: 1, S: 1745, E: 1150, N: 4, tA: -0.1, P: 0.43, y: 1040, s: 1.22 },     // Briareos (drawn first)
  { i: 0, S: 1560, E: 1000, N: 4, tA: -0.14, P: 0.44, y: 1054, s: 1.3 },                    // Cottus: to the stone, the front line
  { i: 2, S: 1935, E: 1300, N: 4, tA: -0.06, P: 0.43, y: 1068, s: 1.32 }];                   // Gyes (nearest)
function c7b_walk(G, t) {
  const T = c7b_T(), t0 = T.v_front + G.tA, s = G.s, N = G.N, P = G.P, sL = (G.S - G.E + 20 * s) / (N + 0.5);
  const tk = k => t0 + k * P, xk = k => (k <= N ? G.S - sL / 2 - k * sL : G.S - sL / 2 - N * sL + 40 * s);
  const x = t < tk(N) ? G.S - sL * (t - t0) / P : lerp(G.S - N * sL, G.E, easeOut((t - tk(N)) / P));
  const feet = [0, 1].map(q => {
    let cur = null, nxt = null;
    for (let k = -4; k <= N + 1; k++) if (((k % 2) + 2) % 2 === q) { if (tk(k) <= t) cur = k; else if (nxt === null) nxt = k; }
    if (cur === null) cur = nxt - 2;
    const up = tk(cur + 1) + 0.05;
    if (nxt === null || t < up) return [xk(cur), G.y];
    const u = clamp((t - up) / (tk(nxt) - up)); return [lerp(xk(cur), xk(nxt), ease(u)), G.y - Math.sin(Math.PI * u) * 44 * s];
  });
  const ph = (t - t0) / P, hip = t < tk(N + 1) ? 6 * s * Math.sin(Math.PI * (((ph % 1) + 1) % 1)) : 0;
  const plants = []; for (let k = 0; k <= N + 1; k++) plants.push({ t: tk(k), x: xk(k), last: k === N + 1 });
  return { x, feet, lift: hip, plants, sw: Math.sin(Math.PI * ph) };
}
function c7b_plantsAll() { if (c7b_plantsAll.v) return c7b_plantsAll.v; const a = []; for (const G of C7B_GI) for (const p of c7b_walk(G, 0).plants) a.push({ ...p, i: G.i, y: G.y, s: G.s }); return (c7b_plantsAll.v = a.sort((p, q) => p.t - q.t)); }
// when the rock of fan hand (j, k) of giant i lands in it: the ground tears on "a rock", the rocks fly up over half a second
function c7b_rockT(i, j, k) { return c7b_T().tear + 0.36 + 0.42 * rnd(j * 7 + k * 3 + i * 11 + 0.5); }
function c7b_hole(G, j, k) { return [G.E + k * (60 + 24 * j) * G.s * 0.55 + (rnd(j * 5 + k + G.i) - 0.5) * 50, G.y + 6 + (rnd(j * 3 + k * 7 + G.i) - 0.5) * 30]; }
function c7b_frontFan(t, i, j, k) {
  const T = c7b_T(), tt = twos(t), ta = c7b_rockT(i, j, k);
  const stride = 0.3 + 0.07 * j + 0.06 * Math.sin(tt * 7 + j * 0.4 + (k > 0 ? 1.6 : 0) + i);
  const low = 1.18 + 0.11 * j, up = 0.12 + 0.085 * j + (t > T.raise ? 0.045 * Math.sin(tt * 13 + j * 1.3 + k + i) : 0);
  let a = lerp(stride, low, ease((t - T.dip - 0.03 * j) / 0.4));
  if (t > ta) a = lerp(a, up + 0.1, ease((t - ta) / 0.34));
  if (t > T.raise) a = lerp(a, up, ease((t - T.raise) / 0.3));
  return { a, rock: t >= ta ? 1 : 0, open: t > T.dip ? 1 : 0.55 };
}
function c7b_frontGiant(t, G) {
  const T = c7b_T(), w = c7b_walk(G, t), tt = twos(t), dip = ease((t - T.dip) / 0.35), tm = T.tear + 0.3;
  const swing = w.sw * (1 - dip), Lp = c7b_mixP([0.12 + 0.24 * swing, 0.92], [0.78, 0.62], dip), Rp = c7b_mixP([0.12 - 0.24 * swing, 0.92], [0.78, 0.62], dip);
  const up = ease((t - tm) / 0.35), shakeA = t > T.raise ? 0.05 * Math.sin(tt * 13 + G.i) : 0;
  const roar = c7b_k(t, [[T.roar - 0.08, 0], [T.roar + 0.04, 1], [T.roar + 0.85, 1], [T.roar + 1.1, 0.25]]) + 0.6 * c7b_pulse(t, T.tear + 0.3, 0.5);
  const hands = [];
  const g = c7b_giant(t, G.i, { x: w.x, y: G.y, s: G.s, flip: true, lift: w.lift - 18 * G.s * dip * (1 - up), feet: w.feet, hands,
    L: c7b_mixP(Lp, [0.42 + shakeA, -0.95], up), R: c7b_mixP(Rp, [0.42 - shakeA, -0.95], up), rockL: t > tm ? 1 : 0, rockR: t > tm ? 1 : 0,
    eyes: roar > 0.5 ? 'open' : 'half', mouth: roar > 0.5 ? 'yell' : 'frown', brow: 1, look: -0.8, lookUp: 0.25 * up, roar: clamp(roar),
    fan: (j, k) => c7b_frontFan(t, G.i, j, k) });
  // rocks flying up out of the torn ground into the hands that have not closed yet
  for (const h of hands) { const ta = c7b_rockT(G.i, h.j, h.k), tl = ta - 0.3; if (t < tl || t >= ta) continue; const u = (t - tl) / 0.3, [hx0, hy0] = c7b_hole(G, h.j, h.k);
    const px = lerp(hx0, h.x + Math.cos(h.a) * 18 * G.s, easeOut(u)), py = lerp(hy0, h.y + Math.sin(h.a) * 18 * G.s, easeOut(u)) - Math.sin(u * Math.PI) * 30;
    c7b_boulder(px, py, 19 * G.s * (0.7 + 0.3 * u), h.j * 13 + h.k * 5 + G.i * 31, u * 3); }
  g.w = w; return g;
}
// the torn ground where the rocks came out: holes, flung clods, dust
function c7b_holes(t) { const T = c7b_T();
  for (const G of C7B_GI) for (let j = 0; j < C7B_RINGS; j++) for (const k of [-1, 1]) { const tl = c7b_rockT(G.i, j, k) - 0.3; if (t < tl - 0.06) continue; const [x, y] = c7b_hole(G, j, k), a = clamp((t - tl + 0.06) / 0.12), r = 16 * G.s;
    ell(x, y, r * 1.5 * a, r * 0.42 * a); X.fillStyle = '#1a0c08'; X.fill(); ell(x, y - r * 0.1, r * 1.7 * a, r * 0.55 * a); X.lineWidth = 5; X.strokeStyle = 'rgba(90,52,34,.9)'; X.stroke();
    c7b_puff(t, x, y, tl, G.s * 0.55, 4); }
  if (t > T.tear - 0.1) for (const G of C7B_GI) { const d = t - T.tear; X.strokeStyle = '#140806'; X.lineWidth = 4;                 // cracks running out from under their feet
    for (let q = 0; q < 6; q++) { const sgn = q % 2 ? 1 : -1, L = Math.min(1, d / 0.25) * (140 + 120 * rnd(q + G.i * 5)); X.beginPath(); X.moveTo(G.E, G.y + 4); X.lineTo(G.E + sgn * L * 0.5, G.y + 4 + (rnd(q * 3) - 0.5) * 20); X.lineTo(G.E + sgn * L, G.y + 8 + (rnd(q * 9 + G.i) - 0.5) * 26); X.stroke(); } } }
// the gods in [front]: nearer the camera than the giants' path; they step back round the giants' legs and watch them pass, then cheer
const C7B_FG = [
  { id: 'hades', kind: 'god', f: o => HADES(o), seed: 104, skin: '#c8b8a8', x: 1130, y: 986, j: 6 },
  { id: 'poseidon', kind: 'god', f: o => POSEIDON(o), seed: 105, skin: '#d8b090', x: 1160, y: 1006, j: 8 },
  { id: 'demeter', kind: 'god', f: o => DEMETER(o), seed: 102, skin: '#e8c09a', x: 1330, y: 980, j: 7 },
  { id: 'hera', kind: 'god', f: o => HERA(o), seed: 103, skin: '#ecc8a4', x: 1445, y: 1012, j: 9 },
  { id: 'hestia', kind: 'god', f: o => HESTIA(o), seed: 101, skin: '#e8c09a', x: 1575, y: 986, j: 10 },
  { id: 'victory', kind: 'kid', i: 1, hair: '#8a5a22', hairLong: '#8a5a22', skin: '#d8b8a0', x: 1625, y: 998, fly: 1, j: 16 },
  { id: 'zeus', kind: 'zeus', x: 1710, y: 1016, j: 12 },
  { id: 'zeal', kind: 'kid', i: 0, hair: '#6a2a18', skin: '#d8b8a0', x: 1790, y: 1024, j: 13 },
  { id: 'styx', kind: 'god', f: o => STYX(o), seed: 111, skin: '#c8d0d8', x: 1850, y: 990, j: 11 },
  { id: 'power', kind: 'kid', i: 2, hair: '#1a1a1a', skin: '#d8b8a0', x: 1920, y: 1018, j: 15 },
  { id: 'force', kind: 'kid', i: 3, hair: '#202024', hairLong: '#202024', skin: '#d8b8a0', x: 1975, y: 1026, j: 14 }];
const C7B_FH = (() => { const a = []; for (let k = 0; k < 11; k++) a.push({ id: 'fh' + k, kind: 'smallHost', sg: [2, 3, 0, 5, 1, 4][k % 6], x: 1010 + k * 95 + 30 * rnd(k * 3), y: 900 + (k % 3) * 7, j: 60 + k }); return a; })();
const C7B_FT = [{ id: 'iapetus', kind: 'iron', key: 'iapetus', x: 866, y: 930, j: 1 }, { id: 'coeus', kind: 'iron', key: 'coeus', x: 842, y: 962, j: 2 },
  { id: 'crius', kind: 'iron', key: 'crius', x: 772, y: 996, j: 3 }, { id: 'hyperion', kind: 'iron', key: 'hyperion', x: 836, y: 1028, j: 4 }, { id: 'kronos', kind: 'kronos', x: 608, y: 1004, j: 5 }];
const C7B_FTH = (() => { const a = []; for (let k = 0; k < 9; k++) a.push({ id: 'fth' + k, kind: 'ironHost', i: [1, 2, 3, 4][k % 4], x: 300 + k * 56 + 20 * rnd(k * 5), y: 898 + (k % 3) * 8, j: 80 + k, bare: k === 0 }); return a; })();
function c7b_fState(m, t) {
  const T = c7b_T(), tt = twos(t), god = !(m.kind === 'iron' || m.kind === 'ironHost' || m.kind === 'kronos'), flip = god, K = flip ? 'G' : 'T';
  const host = m.kind === 'smallHost' || m.kind === 'ironHost', s0 = host ? 0.37 + (m.y - 896) * 0.0015 : c7b_sD(m.y), s = m.kind === 'kid' ? s0 * 0.56 : m.kind === 'kronos' ? s0 * 0.9 : s0;
  // the gods charge left with the giants, parting round their legs (a step aside and forward of each passing leg); the Titans give ground
  const adv = god ? 70 * ease((t - T.v_front - 0.1) / 2.4) : 120 * ease((t - T.v_front - 0.5) / 1.6), mv = Math.abs(adv) > 1 && Math.abs(adv) < (god ? 69 : 119);
  let x = m.x - adv, y = m.y, near = 0;
  if (god) for (const G of C7B_GI) { const w = c7b_walk(G, t), d = x - w.x, e = Math.exp(-((d / 150) ** 2)); if (m.y > G.y) { y += 30 * e; x += 115 * (d / 150) * e; } else { x += 110 * (d / 150) * e; y -= 12 * e; } near = Math.max(near, Math.exp(-((d / 240) ** 2))); }
  const passed = clamp((t - T.v_front - 0.4) / 0.6), cheer = ease((t - T.raise) / 0.3), j = c7b_jab(t, m.j || 1), lift = m.fly ? 170 + 10 * Math.sin(tt * 3) : 0;
  const st = { m, kind: m.kind, key: m.key, i: m.i, sg: m.sg, f: m.f, seed: m.seed, skin: m.skin || '#e0b48c', hair: m.hair, hairLong: m.hairLong, x, yG: y, y: y - lift, lift, s, flip,
    tilt: 0, look: flip ? -0.4 : 0.5, lookUp: 0, brow: c7b_brow(flip, 0.9), mouth: 'frown', eyes: 'open', dim: host ? 0.4 : 0, L: 'rest', R: 'rest', spear: null, gshield: m.kind === 'god', shield: true, bare: m.bare,
    walk: mv && !m.fly ? (god ? 2.6 : -2) : 0 };
  const sE = c7b_sE(st);
  if (god) {
    st.R = c7b_mixP(C7B_HIGH.G, [-0.25, -1.0], cheer); st.L = c7b_mixP(C7B_SH.G, [0.55, -0.55], cheer * 0.6);
    st.spear = { a: -Math.PI / 2 - 0.3 - 0.25 * cheer, tip: 290 * sE, back: 120 * sE };
    if (near > 0.35 && cheer < 0.5) { st.tilt = -0.12 * near; st.lookUp = near; st.eyes = near > 0.6 ? 'big' : 'open'; st.mouth = 'O'; st.brow = c7b_brow(true, -0.3); st.look = 0.2; }
    else if (cheer > 0.3) { st.mouth = 'yell'; st.lookUp = 0.7; st.look = -0.3; st.brow = c7b_brow(true, 0.8); }
    else { st.lookUp = 0.5 * passed; st.look = -0.4; }
    if (host) { st.gshield = false; st.mouth = cheer > 0.3 ? 'yell' : 'frown'; }
  } else {                                                           // the Titans hold the line at the stone and look up at what is coming, braced
    const loom = clamp((t - T.v_front - 0.6) / 1.2);
    st.L = C7B_SH.T; st.R = c7b_mixP(C7B_CK.T, C7B_HIGH.T, 0.5 + 0.5 * j); st.spear = { a: -Math.PI / 2 + 0.55 - 0.15 * j, tip: 300 * sE, back: 120 * sE };
    st.lookUp = 0.85 * loom; st.tilt = -0.07 * loom; st.brow = c7b_brow(false, 1); st.eyes = loom > 0.5 ? 'open' : 'half'; st.mouth = j > 0.8 && !host ? 'yell' : 'frown';
    if (t > T.tear && t < T.tear + 0.5) { st.eyes = 'big'; st.mouth = 'O'; st.tilt = -0.1; }
  }
  if (m.kind === 'kronos') { st.spear = null; st.eyes = 'half'; st.lookUp = 0.7; st.look = 0.6; st.brow = c7b_brow(false, 1.3); st.L = 'fist'; const c = (tt * 0.9) % 1; st.R = c < 0.55 ? c7b_mixP('fist', [1.0, -0.5], ease(c / 0.18)) : c7b_mixP([1.0, -0.5], 'fist', ease((c - 0.55) / 0.2)); st.mouth = c < 0.4 ? 'yell' : 'frown'; }
  if (m.kind === 'zeus') { st.spear = null; st.gshield = false;
    const UP = [0.3, -0.95], ON = [-0.95, -0.4], wv = c7b_k(t, [[T.wave - 0.15, 0], [T.wave + 0.12, 1], [T.wave + 0.42, 0.25], [T.wave + 0.66, 1], [T.wave + 1.0, 0.85], [T.raise - 0.1, 0.85], [T.raise + 0.2, 0]]);
    st.R = c7b_mixP(UP, ON, wv); st.bolt = { rot: lerp(-0.12, -1.25, wv) + (cheer > 0 ? -0.05 * cheer : 0), flare: 0.5 + 0.45 * wv + 0.5 * cheer + 0.08 * Math.sin(tt * 9) };
    st.L = cheer > 0.2 ? 'cheer' : wv > 0.2 ? c7b_mixP('fist', [0.8, -0.3], wv) : 'fist'; st.look = wv > 0.2 ? -0.7 : -0.3; st.lookUp = wv > 0.2 ? 0.1 : st.lookUp; st.mouth = wv > 0.2 || cheer > 0.3 ? 'yell' : st.mouth; st.brow = c7b_brow(true, 1); st.tilt = 0.1 * wv; }
  if (m.kind === 'kid') { st.spear = null; st.gshield = false;
    if (m.id === 'victory') { st.L = cheer > 0.2 ? 'cheer' : 'point'; st.R = 'cheer'; st.wings = { spread: 0.85, flap: Math.max(0, Math.sin(tt * 16)) * 0.7 }; }
    else if (m.id === 'power') { st.L = [0.35, -1.0]; st.R = cheer > 0.2 ? 'cheer' : 'fist'; st.gshield = true; }
    else if (m.id === 'zeal') { st.R = c7b_mixP([-0.2, -0.85], [-0.3, -1.0], cheer); st.L = 'fist'; st.spear = { a: -Math.PI / 2 - 0.4, tip: 210 * s, back: 90 * s }; }
    else { st.L = cheer > 0.2 ? 'cheer' : 'fist'; st.R = cheer > 0.2 ? 'cheer' : 'fist'; } }
  return st;
}
function c7b_frontWorld(t) {
  const T = c7b_T(), out = {};
  PLACES.field_fire(t, { back: () => { c7b_litter(t); c7b_holes(t); }, cast: () => {
    const far = [...C7B_FTH, ...C7B_FH].map(m => c7b_fState(m, t)).sort((a, b) => a.yG - b.yG);
    for (const st of far) c7b_draw(st, t);
    const near = [...C7B_FT, ...C7B_FG].map(m => c7b_fState(m, t));
    const all = [...near.map(st => ({ y: st.yG, d: () => { out[st.m.id] = c7b_draw(st, t); } })), ...C7B_GI.map(G => ({ y: G.y, d: () => { out['g' + G.i] = c7b_frontGiant(t, G); } }))].sort((a, b) => a.y - b.y);
    for (const a of all) a.d();
    for (const p of c7b_plantsAll()) c7b_puff(t, p.x, p.y + 4, p.t, p.s * (p.last ? 0.8 : 1.15), 8);   // dust jumping at every foot-plant
    c7b_crows(t, 1300, 900, c7b_plantsAll()[0].t + 0.05, 7, 9);
    const z = out.zeus; if (z && z.boltTip) { const b = z.st.bolt; c7b_crackle(t, z.boltTip[0], z.boltTip[1], b.flare > 0.85 ? 0.9 : 0.35, z.st.s); c7b_glow(z.boltTip[0], z.boltTip[1], 80, 0.16 + 0.24 * clamp(b.flare - 0.5)); }
  } });
  return out;
}
// the ground shakes at each plant (world shake for the camera)
function c7b_stepShake(t, A = 7) { let sx = 0, sy = 0; for (const p of c7b_plantsAll()) { const [a, b] = shake(t - p.t, A * (p.last ? 0.6 : 1)); sx += a * 0.6; sy += b; } return [sx, sy]; }

// ---------- 2c. [titan_ranks]: the Titans step together into a diagonal wall of round iron shields, spears come down level ----------
// k 0 nearest (front-right) .. 6 furthest (back-left); from = where [front] left them (they gave ground), to = their place in the wall
const C7B_WALL = [
  { id: 'hyperion', kind: 'iron', key: 'hyperion', from: [716, 1028], j: 4 }, { id: 'crius', kind: 'iron', key: 'crius', from: [652, 996], j: 3 },
  { id: 'coeus', kind: 'iron', key: 'coeus', from: [722, 962], j: 2 }, { id: 'iapetus', kind: 'iron', key: 'iapetus', from: [746, 930], j: 1 },
  { id: 'wh0', kind: 'ironHost', i: 2, from: [524, 912], j: 81 }, { id: 'wh1', kind: 'ironHost', i: 3, from: [580, 898], j: 82 }, { id: 'wh2', kind: 'ironHost', i: 4, from: [470, 904], j: 83 }];
C7B_WALL.forEach((m, k) => { m.k = k; m.to = [560 + 40 * k, 1062 - 30 * k]; });   // near end back-left, far end forward-right: every shield shows, each overlapping the next
const C7B_RH = (() => { const a = []; for (let k = 0; k < 6; k++) a.push({ id: 'rh' + k, kind: 'ironHost', i: [1, 2, 3, 4][k % 4], x: 40 + k * 50 + 14 * rnd(k * 5), y: 872 + (k % 3) * 6, j: 90 + k, bare: k === 2 }); return a; })();
function c7b_rState(m, t) {
  const T = c7b_T(), tt = twos(t), k = m.k, tl = T.lock + 0.085 * k, u = ease((t - (tl - 0.38)) / 0.38), lv = ease((t - (T.level + 0.05 * k)) / 0.26);
  const x = lerp(m.from[0], m.to[0], u), y = lerp(m.from[1], m.to[1], u), s = c7b_sD(y), mv = u > 0.02 && u < 0.98;
  const roar = c7b_k(t, [[T.roarT - 0.06, 0], [T.roarT + 0.08, 1], [T.roarT + 0.75, 1], [T.roarT + 0.95, 0.3]]);
  const st = { m, kind: m.kind, key: m.key, i: m.i, x, yG: y, y, lift: 0, s, flip: false, walk: mv ? 2.4 : 0, tilt: 0.06 * lv + 0.04 * roar, look: 0.5, lookUp: 0.35, brow: c7b_brow(false, 1),
    mouth: roar > 0.4 ? 'yell' : 'frown', eyes: t > tl ? 'open' : 'half', dim: 0, skin: '#e0b48c', shield: true, bare: false };
  st.L = c7b_mixP([-0.45, 0.35], C7B_SH.T, ease((t - (tl - 0.25)) / 0.25));
  st.R = c7b_mixP([0.25, 0.12], [0.55, -0.45], lv);
  const sE = c7b_sE(st); st.spear = { a: lerp(-Math.PI / 2 + 0.12, -0.06 + 0.03 * Math.sin(tt * 3 + k), lv), tip: 300 * sE, back: lerp(110, 150, lv) * sE };
  return st;
}
function c7b_kronosR(t) {                                              // Kronos behind the wall: drives them on, thrusts his arm forward on "just as eager"
  const T = c7b_T(), tt = twos(t), th = c7b_k(t, [[T.thrust - 0.12, 0], [T.thrust + 0.1, 1], [T.thrust + 1.0, 1], [T.thrust + 1.3, 0.8]]), u = ease((t - T.v_titan_ranks) / 0.9);
  const x = lerp(488, 330, u), y = lerp(1004, 1030, u), c = (tt * 0.9) % 1;
  return { m: { id: 'kronos' }, kind: 'kronos', x, yG: y, y, lift: 0, s: c7b_sD(y) * 0.9, flip: false, walk: u > 0.02 && u < 0.98 ? 2.4 : 0, tilt: 0.12 * th, look: 0.7, lookUp: 0.3,
    brow: c7b_brow(false, 1.3), eyes: th > 0.3 ? 'open' : 'half', mouth: th > 0.3 ? 'yell' : c < 0.3 ? 'yell' : 'frown', L: 'fist',
    R: th > 0 ? c7b_mixP('fist', [1.05, -0.32], th) : c < 0.45 ? 'point' : 'fist', dim: 0 };
}
function c7b_ranksWorld(t) {
  const T = c7b_T(), out = {};
  PLACES.field_fire(t, { back: () => { c7b_litter(t); c7b_holes(t); }, cast: () => {
    const list = [];
    for (const m of C7B_RH) { const st = c7b_fState(m, t); st.x = m.x; st.walk = 0; st.lookUp = 0.3; list.push(st); }
    for (const m of C7B_WALL) list.push(c7b_rState(m, t));
    list.push(c7b_kronosR(t));
    for (const m of [...C7B_FH, ...C7B_FG]) list.push(c7b_fState(m, t));
    const all = [...list.map(st => ({ y: st.yG, d: () => { out[st.m.id] = c7b_draw(st, t); } })), ...C7B_GI.map(G => ({ y: G.y, d: () => { out['g' + G.i] = c7b_frontGiant(t, G); } }))].sort((a, b) => a.y - b.y);
    for (const a of all) a.d();
    for (const m of C7B_WALL) { const tl = c7b_at(T.lock + 0.085 * m.k); if (m.k > 0 && out[m.id]) { const f = c7b_shieldC(out[m.id].st); c7b_sparks(t, f.x + f.r * 0.7, f.y + f.r * 0.5, tl, 6, 0.7); }   // iron rings on iron as each shield locks
      const st = out[m.id] && out[m.id].st; if (st && st.walk) c7b_puff(t, st.x, st.yG + 2, c7b_at(T.lock + 0.085 * m.k - 0.04), 0.45, 4); }
    const z = out.zeus; if (z && z.boltTip) c7b_glow(z.boltTip[0], z.boltTip[1], 90, 0.3);
  } });
  return out;
}

// ---------- 2d. [sea]: the coast below Olympus (own set, taller than the plate) ----------
const C7B_SHORE = x => 770 + 16 * Math.sin(x * 0.004 + 0.8) + 6 * Math.sin(x * 0.013);
const C7B_MTN = [[640, 650], [820, 520], [980, 380], [1110, 240], [1220, 90], [1310, -60], [1380, -190], [1425, -290], [1445, -330], [1615, -330], [1640, -290], [1690, -190], [1770, -60], [1870, 90], [1990, 240], [2130, 380], [2300, 520], [2520, 650]];
const C7B_ROOT = [1530, 650];
const C7B_CRACK = [[560, 884], [700, 896], [820, 890], [960, 912], [1090, 905], [1230, 930], [1380, 918], [1520, 944], [1660, 936], [1820, 952], [1980, 946]];
function c7b_sway(t) { const T = c7b_T(); let a = 0.0015 * Math.sin(t * 23) * clamp((t - T.wave1) / 0.4) * (t < T.shake1 ? 1 : 0.3);
  for (const [t0, A] of [[T.shake1, 0.03], [T.shake2, 0.022]]) { const d = t - t0; if (d > 0) a += A * Math.exp(-1.6 * d) * Math.sin(d * 11); } return a; }
function c7b_seaSky(t, roll) {
  const g = X.createLinearGradient(0, -1900, 0, 440); g.addColorStop(0, '#12060e'); g.addColorStop(0.5, '#3a1418'); g.addColorStop(0.82, '#8a2a18'); g.addColorStop(1, '#e87a34');
  X.fillStyle = g; X.fillRect(-3000, -3200, 9000, 3660);
  for (let i = 0; i < 9; i++) { const cx = ((i * 470 + t * 26) % 3600) - 800, cy = -1300 + rnd(i * 3) * 700; X.fillStyle = `rgba(34,20,22,${0.4 + 0.2 * rnd(i)})`; ell(cx, cy, 320 + 80 * rnd(i * 2), 80 + 20 * rnd(i)); X.fill(); }   // smoke high up
  for (let i = 0; i < 7; i++) { const cx = ((i * 380 + t * 34) % 2900) - 500, cy = 150 + rnd(i * 5) * 180; X.fillStyle = `rgba(40,24,26,${0.35})`; ell(cx, cy, 260, 64); X.fill(); }   // the smoke off the plain drifting over the sea
}
function c7b_olympus(t, T) {
  const tt = twos(t), d1 = t - T.shake1, sl = clamp(d1 / 1.4);
  { const g = X.createLinearGradient(0, -330, 0, 650); g.addColorStop(0, '#d8dce8'); g.addColorStop(0.45, '#a8a6b6'); g.addColorStop(1, '#6a5660'); P(C7B_MTN); X.fillStyle = g; X.fill(); X.lineWidth = 5; X.strokeStyle = '#5a5464'; X.stroke(); }
  X.fillStyle = 'rgba(40,30,52,.3)'; P([[1445, -330], [1500, -250], [1480, -60], [1410, 120], [1310, 300], [1190, 460], [1060, 650], [640, 650], [820, 520], [980, 380], [1110, 240], [1220, 90], [1310, -60], [1380, -190], [1425, -290]]); X.fill();   // the seaward flank in shade
  X.save(); P(C7B_MTN); X.clip();
  X.strokeStyle = 'rgba(60,50,70,.4)'; X.lineWidth = 5; X.lineJoin = 'round';                                     // ridges running down from the summit
  for (const [x0, dx, k] of [[1500, -1, 0], [1560, 1, 1], [1520, -1, 2], [1590, 1, 3], [1470, -1, 4]]) { X.beginPath(); X.moveTo(x0, -300); let x = x0, y = -300;
    for (let q = 0; q < 7; q++) { x += dx * (40 + 40 * rnd(k * 9 + q)) * (1 + q * 0.25); y += 120 + 20 * rnd(k + q * 3); X.lineTo(x, y); } X.stroke(); }
  for (let i = 0; i < 30; i++) { const x = 760 + rnd(i * 3.1) * 1660, y = 160 + rnd(i * 4.7) * 460; ell(x, y, 16 + 20 * rnd(i), 6 + 6 * rnd(i * 2)); X.fillStyle = 'rgba(50,38,50,.35)'; X.fill(); }   // rock outcrops
  { const g = X.createLinearGradient(640, 0, 1500, 0); g.addColorStop(0, 'rgba(232,122,52,.35)'); g.addColorStop(1, 'rgba(232,122,52,0)'); X.fillStyle = g; X.fillRect(600, -400, 1000, 1100); }   // the war's red light on the seaward side
  X.restore();
  // the snow cap (its lower edge creeps up as the snow slides off), snow running down the gullies
  const lo = 45 * sl;
  P([[1342, -120 - lo], [1380, -190], [1425, -290], [1445, -330], [1615, -330], [1640, -290], [1690, -190], [1733, -120 - lo], [1700, -150 - lo], [1670, -95 - lo], [1630, -160 - lo], [1590, -110 - lo], [1550, -170 - lo], [1510, -100 - lo], [1470, -165 - lo], [1430, -110 - lo], [1390, -150 - lo]]); X.fillStyle = '#f4f6fa'; X.fill();
  P([[1342, -120 - lo], [1380, -190], [1425, -290], [1445, -330], [1500, -300], [1480, -200], [1470, -165 - lo], [1430, -110 - lo], [1390, -150 - lo]]); X.fillStyle = '#dde2ee'; X.fill();
  for (const [x, y, L] of [[1430, -110, 70], [1510, -100, 90], [1590, -110, 60], [1670, -95, 80]]) line(x, y - lo, x + (x < 1530 ? -16 : 16), y - lo + L * (1 - 0.5 * sl), 7, 'rgba(244,246,250,.85)');
  // the hall on the summit: floor, six columns (they tremble), the roof, two braziers
  const tr = t > T.shake1 ? 3.5 * Math.exp(-1.2 * Math.max(0, d1)) + (t > T.shake2 ? 3 * Math.exp(-1.4 * (t - T.shake2)) : 0) : t > T.wave1 ? 0.6 : 0;
  X.fillStyle = '#9a96a0'; X.fillRect(1450, -346, 160, 16); X.fillStyle = '#6a6672'; X.fillRect(1450, -332, 160, 5);
  for (let k = 0; k < 6; k++) { const jx = tr * Math.sin(tt * 47 + k * 2.3), x = 1462 + k * 27 + jx; X.fillStyle = '#7a7684'; X.fillRect(x, -418, 13, 72); X.fillStyle = '#8a8694'; X.fillRect(x - 3, -421, 19, 6); X.fillRect(x - 3, -351, 19, 5); }
  { const jx = tr * 0.6 * Math.sin(tt * 39); X.fillStyle = '#8a8694'; X.fillRect(1446 + jx, -432, 168, 13); P([[1440 + jx, -432], [1530 + jx, -466], [1620 + jx, -432]]); X.fillStyle = '#9a96a6'; X.fill(); X.lineWidth = 3; X.strokeStyle = '#5a5664'; X.stroke(); }
  for (const bx of [1456, 1604]) { line(bx, -346, bx, -368, 4, '#6a5a3a'); const fl = 1 + 0.25 * Math.sin(tt * 11 + bx); P([[bx - 7, -368], [bx, -368 - 15 * fl], [bx + 7, -368]]); X.fillStyle = '#ffb04a'; X.fill(); c7b_glow(bx, -374, 28, 0.35); }
  // snow sliding off after "shook": white tongues running down both flanks along the slope, a soft powder cloud at each head
  if (d1 > 0.05) for (let k = 0; k < 6; k++) { const dd = d1 - 0.05 - k * 0.1; if (dd <= 0) continue; const side = k % 2 ? 1 : -1, ux = side > 0 ? 0.55 : -0.507, uy = side > 0 ? 0.835 : 0.862;
    const x0 = 1530 + side * (60 + 70 * rnd(k)) , y0 = -200 + 50 * rnd(k * 3), dist = Math.min(520, 320 * dd * dd + 90 * dd), hx = x0 + ux * dist, hy = y0 + uy * dist, w = 16 + 10 * rnd(k * 5);
    X.save(); X.lineCap = 'round'; const g = X.createLinearGradient(x0, y0, hx, hy); g.addColorStop(0, 'rgba(244,246,250,.15)'); g.addColorStop(1, 'rgba(244,246,250,.9)');
    X.strokeStyle = g; X.lineWidth = w; X.beginPath(); X.moveTo(x0, y0); X.lineTo(hx, hy); X.stroke(); X.restore();
    for (let q = 0; q < 6; q++) { const a = rnd(k * 7 + q) * Math.PI * 2, r = (18 + 30 * dd) * (0.6 + 0.6 * rnd(q + k)); circ(hx + Math.cos(a) * r * 0.8, hy - 10 + Math.sin(a) * r * 0.5, r); X.fillStyle = `rgba(244,246,250,${0.22 * clamp(1.6 - dd)})`; X.fill(); } }
  if (d1 > 0.2) for (let k = 0; k < 5; k++) { const dd = d1 - 0.2 - k * 0.14; if (dd <= 0) continue; const side = k % 2 ? 1 : -1, x0 = 1530 + side * (140 + 80 * rnd(k * 9)), y0 = -60 + rnd(k * 4) * 160;   // rocks tumbling down
    const dist = Math.min(600, 340 * dd * dd), x = x0 + side * dist * 0.55, y = y0 + dist * 0.85; c7b_boulder(x, y, 11 + 7 * rnd(k), 600 + k, dd * 6); }
}
function c7b_seaSet(t, o = {}) {
  const T = c7b_T(), tt = twos(t), hz = 440, roll = ease((t - T.roll) / 0.8);
  c7b_seaSky(t, roll);
  // the sea, heaving; a swell running in to the shore that breaks on "roared"
  { const g = X.createLinearGradient(0, hz, 0, 840); g.addColorStop(0, '#7a3a2e'); g.addColorStop(0.25, '#3e3046'); g.addColorStop(1, '#4e3a4c'); X.fillStyle = g; X.fillRect(-3000, hz, 9000, 600); }
  X.fillStyle = 'rgba(255,150,80,.25)'; X.fillRect(-3000, hz, 9000, 10);
  const hv = 0.5 + 0.5 * clamp((t - T.v_sea) / 0.5);
  for (let r = 0; r < 12; r++) { const y0 = hz + 12 + r * r * 2.6, a = 0.18 + 0.025 * r; X.strokeStyle = `rgba(255,214,190,${a})`; X.lineWidth = 2 + r * 0.35; X.beginPath();
    for (let x = -2000; x <= 4000; x += 40) X.lineTo(x, y0 + Math.sin(x * (0.012 - r * 0.0006) + tt * (1.2 + r * 0.08) + r) * (2 + r * 0.9) * hv); X.stroke(); }
  { const u = clamp((t - (T.wave1 - 0.55)) / 0.55), y = lerp(560, C7B_SHORE(600) - 40, easeIn(u)); if (u > 0 && u < 1) { X.beginPath(); for (let x = -2000; x <= 1300; x += 40) X.lineTo(x, y + Math.sin(x * 0.01) * 8); X.lineWidth = 16; X.strokeStyle = 'rgba(40,30,46,.9)'; X.stroke(); X.lineWidth = 5; X.strokeStyle = 'rgba(255,236,220,.8)'; X.stroke(); } }
  // the headland, dark, far left
  X.fillStyle = '#2a1a1e'; P([[-900, 600], [-600, 380], [-320, 300], [-60, 290], [150, 350], [300, 440], [380, 560], [-900, 620]]); X.fill(); X.fillStyle = '#3a2228'; P([[-60, 290], [150, 350], [300, 440], [200, 450], [60, 380]]); X.fill();
  // Olympus, rocking on its roots
  X.save(); const sw = c7b_sway(t); X.translate(C7B_ROOT[0], C7B_ROOT[1]); X.rotate(sw); X.translate(-C7B_ROOT[0], -C7B_ROOT[1]);
  c7b_olympus(t, T); X.restore();
  // the cloud band round its waist; on "the sky groaned" dark storm clouds roll down from above over its shoulders, lit from inside
  for (let i = 0; i < 12; i++) { const cx = ((i * 310 + t * 20 * (0.6 + rnd(i))) % 3400) - 600, cy = 120 + rnd(i * 7) * 110 + Math.sin(t * 0.5 + i) * 6;
    X.fillStyle = 'rgba(150,110,118,.75)'; ell(cx, cy, 220 + 60 * rnd(i * 2), 44 + 12 * rnd(i * 4)); X.fill(); ell(cx + 90, cy - 22, 120, 34); X.fill(); }
  const fl = c7b_pulse(t, T.groaned + 0.05, 0.35) + 0.6 * c7b_pulse(t, T.groaned + 0.55, 0.25);
  if (roll > 0) for (let i = 0; i < 10; i++) { const cx = 700 + i * 190 + Math.sin(t * 0.4 + i) * 20, cy = lerp(-1200, -60, roll) + rnd(i * 3) * 120 + (i % 2) * 60, r = 130 + 50 * rnd(i * 5);
    X.fillStyle = `rgba(56,36,44,${0.9 * clamp(roll * 2)})`; for (const [dx, dy, k] of [[0, 0, 1], [-0.6, 0.15, 0.7], [0.6, 0.12, 0.75], [0.2, -0.3, 0.6]]) { circ(cx + dx * r, cy + dy * r, r * k); X.fill(); }
    X.fillStyle = `rgba(150,80,70,${0.5 * clamp(roll * 2)})`; ell(cx, cy + r * 0.55, r * 1.1, r * 0.22); X.fill(); }   // their undersides lit by the fires
  if (fl > 0) c7b_glow(1300, lerp(-1200, -60, roll) + 80, 420, 0.45 * fl, '255,226,200');
  // the beach: sand, the surf's edge, the scorched ground in front
  X.beginPath(); X.moveTo(-3000, 1600); for (let x = -3000; x <= 5000; x += 30) X.lineTo(x, C7B_SHORE(x)); X.lineTo(5000, 1600); X.fillStyle = '#6a4430'; X.fill();
  X.beginPath(); for (let x = -3000; x <= 5000; x += 30) X.lineTo(x, C7B_SHORE(x) - 4 + Math.sin(x * 0.02 + tt * 3) * 3 + Math.sin(t * 1.3) * 3); X.lineWidth = 7; X.strokeStyle = 'rgba(255,230,210,.8)'; X.stroke();
  X.beginPath(); X.moveTo(-3000, 1600); for (let x = -3000; x <= 5000; x += 30) X.lineTo(x, 900 + 18 * Math.sin(x * 0.004 + 1.4)); X.lineTo(5000, 1600); X.fillStyle = '#5a3424'; X.fill();
  for (let i = 0; i < 16; i++) { const x = -200 + rnd(i * 4.3) * 2400, y = 930 + rnd(i * 2.1) * 140; ell(x, y, 10 + 12 * rnd(i), 5 + 4 * rnd(i)); X.fillStyle = '#3a2016'; X.fill(); }   // pebbles
  // the wave slams the shore on "roared": a wall of water stands up along the beach, then white spray
  { const d = t - c7b_at(T.wave1); if (d > -0.12) { const H = d < 0 ? 56 * (1 + d / 0.12) : 170 * Math.exp(-2.2 * d) * Math.min(1, 0.4 + 4 * d);
    const top = x => C7B_SHORE(x) - 8 - H * (0.7 + 0.3 * Math.sin(x * 0.006 + 1)) * clamp((1300 - x) / 300);
    if (H > 2) { X.beginPath(); X.moveTo(-3000, C7B_SHORE(-3000)); for (let x = -3000; x <= 1300; x += 30) X.lineTo(x, top(x)); X.lineTo(1300, C7B_SHORE(1300)); X.closePath(); X.fillStyle = 'rgba(62,52,74,.95)'; X.fill();
      X.beginPath(); for (let x = -3000; x <= 1300; x += 30) X.lineTo(x, top(x)); X.lineWidth = 9; X.strokeStyle = 'rgba(255,240,226,.9)'; X.stroke(); }
    if (d > 0) for (let i = 0; i < 70; i++) { const x = -300 + rnd(i * 3.7) * 1550, v = 300 + 420 * rnd(i * 1.9), dd = Math.min(d, 1.6), y = C7B_SHORE(x) - 40 - v * dd + 380 * dd * dd;   // spray
      if (y < C7B_SHORE(x) + 60) { circ(x + (rnd(i) - 0.5) * 80 * dd, y, (5 + 9 * rnd(i * 5)) * (1 - dd / 2)); X.fillStyle = `rgba(255,246,240,${0.85 * (1 - dd / 1.6)})`; X.fill(); } }
    if (d > 0.1) { const a = 0.5 * Math.exp(-1.2 * (d - 0.1)); X.beginPath(); for (let x = -3000; x <= 1400; x += 30) X.lineTo(x, C7B_SHORE(x) + 10 + 30 * clamp(d) + Math.sin(x * 0.03 + tt * 2) * 6); X.lineWidth = 14; X.strokeStyle = `rgba(255,246,240,${a})`; X.stroke(); } } }   // foam running up the sand
  // the beach splits open on "the earth crashed"
  { const d = t - c7b_at(T.crash); if (d > 0) { const g = clamp(d / 0.16), w = 4 + 12 * easeOut(clamp(d / 0.3)), mid = 5;
    X.lineCap = 'round'; X.lineJoin = 'round';
    for (const dir of [-1, 1]) { X.beginPath(); X.moveTo(...C7B_CRACK[mid]); const n = Math.ceil(g * mid);
      for (let q = 1; q <= n; q++) X.lineTo(...C7B_CRACK[mid + dir * q]); X.lineWidth = w + 8; X.strokeStyle = 'rgba(255,140,60,.55)'; X.stroke(); X.lineWidth = w; X.strokeStyle = '#140806'; X.stroke(); }
    for (let q = 1; q < C7B_CRACK.length - 1; q += 2) c7b_puff(t, C7B_CRACK[q][0], C7B_CRACK[q][1], c7b_at(T.crash) + Math.abs(q - mid) * 0.02, 0.9, 5); } }
  if (o.cast) o.cast(t);
  // embers drifting
  for (let i = 0; i < 40; i++) { const ph = (t * (0.12 + 0.1 * rnd(i)) + rnd(i * 3)) % 1, x = -200 + rnd(i * 7) * 2400 + Math.sin(t + i) * 20, y = 1000 - ph * 1600; circ(x, y, 2.5 + 2 * rnd(i)); X.fillStyle = `rgba(255,170,60,${0.8 * (1 - ph)})`; X.fill(); }
}
// Styx's four children on the shore (facing the sea, left): they flinch at the wave; on "the earth crashed" Zeal and Force stagger,
// Victory topples back and Power catches her (one hand on her back, the other holding her flailing hand); on "the sky groaned" they look up
const C7B_KX = { zeal: [1180, 1000, 0.37], victory: [1290, 992, 0.33], power: [1356, 978, 0.36], force: [1450, 1004, 0.37] };
function c7b_kids(t) {
  const T = c7b_T(), tt = twos(t), fl = c7b_k(t, [[T.wave1 - 0.02, 0], [T.wave1 + 0.12, 1], [T.wave1 + 0.6, 1], [T.crash - 0.1, 0.3]]);
  const cr = ease((t - c7b_at(T.crash)) / 0.12), up = ease((t - T.roll) / 0.5), th = c7b_k(t, [[c7b_at(T.crash), 0], [T.catch, 0.36], [T.roll + 0.2, 0.36], [T.roll + 0.9, 0.12]]);
  const reach = ease((t - c7b_at(T.crash) - 0.02) / (T.catch - c7b_at(T.crash) - 0.02)), [sh1x] = shake(t - c7b_at(T.crash), 14);
  const faceUp = up > 0.3, base = { t, flip: true, walk: 0 };
  // Victory's pose (in her own frame, before the fall rotation)
  const [vx, vy, vs] = C7B_KX.victory, vR = cr > 0 ? [0.6, -0.9] : 'rest', vL = cr > 0 ? [0.7, -0.6] : fl > 0.3 ? 'block' : 'rest';
  const rot = (p, a) => { const dx = p[0] - vx, dy = p[1] - vy, c = Math.cos(a), sn = Math.sin(a); return [vx + dx * c - dy * sn, vy + dx * sn + dy * c]; };
  const vHand = rot(c7b_armPts(vx, vy, vs, 1, vR).H, th), vBack = rot([vx + 70 * vs, vy - 235 * vs], th);   // her back's edge (his hand half over her outline)
  // Power: steps in and reaches; his hands land on her at "catch"
  const [px0, py, ps] = C7B_KX.power, px = px0 - 4 * reach, pRt = c7b_armTo(px, py, ps, 1, vHand[0], vHand[1]), pLt = c7b_armTo(px, py, ps, -1, vBack[0], vBack[1]);
  const pR = cr > 0 ? c7b_mixP('rest', pRt, reach) : 'rest', pL = cr > 0 ? c7b_mixP('rest', pLt, reach) : 'rest';
  const out = {};
  // Power behind her (drawn first), Victory toppling into his hands, then his forearms and hands over her
  const pFace = { eyes: 'open', mouth: cr > 0 && !faceUp ? 'yell' : faceUp ? 'O' : 'frown', brow: c7b_brow(true, faceUp ? -0.2 : 0.8), lookUp: faceUp ? up * 0.8 : 0, look: cr > 0 && !faceUp ? -0.2 : -0.5 };
  out.power = STYXCHILD(2, { ...base, x: px, y: py, s: ps, hair: '#1a1a1a', seed: 114, L: pL, R: pR, tilt: -0.06 * reach - 0.06 * fl, ...pFace });
  X.save(); X.translate(vx, vy); X.rotate(th); X.translate(-vx, -vy);
  c7b_K().wings(vx, vy - 290 * vs + 10 * vs, vs, 0.3 + 0.5 * cr * (1 - up), Math.max(0, Math.sin(tt * 18)) * 0.8 * cr * (1 - up), true);
  out.victory = STYXCHILD(1, { ...base, x: vx + sh1x * 0.2 * (1 - cr), y: vy, s: vs, hair: '#8a5a22', hairLong: '#8a5a22', seed: 113, L: vL, R: vR, tilt: -0.08 * fl,
    eyes: fl > 0.3 || cr > 0 ? 'big' : 'open', mouth: fl > 0.5 || cr > 0 ? 'O' : 'frown', brow: c7b_brow(true, fl > 0.3 || cr > 0 ? -0.8 : 0.5), lookUp: faceUp ? up : 0, look: cr > 0 && !faceUp ? 0.6 : -0.5 });
  X.restore();
  if (cr > 0) { const sl = c7b_sh('#5a6a8a', 0.9), sk = '#d8b8a0';
    for (const [side, p] of [[-1, pL], [1, pR]]) { const a = c7b_armPts(px, py, ps, side, p); if (side > 0) { line(a.E[0], a.E[1], a.H[0], a.H[1], 26 * ps, shade('#5a6a8a', 0.5)); line(a.E[0], a.E[1], a.H[0], a.H[1], 21 * ps, sl); }   // his far hand (on her back) shows only as the hand: the arm is behind her
      circ(a.H[0], a.H[1], 17 * ps); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * ps; X.strokeStyle = shade(sk, 0.55); X.stroke();
      if (reach > 0.95) for (let f = 0; f < 3; f++) line(a.H[0] - 9 * ps + f * 9 * ps, a.H[1] - 6 * ps, a.H[0] - 7 * ps + f * 9 * ps, a.H[1] + 10 * ps, 2.4 * ps, shade(sk, 0.55)); }   // fingers gripping
    out.contact = reach; }
  // Zeal (red) and Force (dark grey): flinch, stagger, then look up
  for (const id of ['zeal', 'force']) { const [x, y, s] = C7B_KX[id], i = id === 'zeal' ? 0 : 3, st = c7b_k(t, [[c7b_at(T.crash), 0], [c7b_at(T.crash) + 0.12, 1], [T.crash + 0.7, 0.25]]);
    out[id] = STYXCHILD(i, { ...base, x: x + (id === 'zeal' ? 26 : -20) * st, y, s, hair: id === 'zeal' ? '#6a2a18' : '#202024', hairLong: id === 'force' ? '#202024' : undefined, seed: 112 + i,
      pose: id === 'force' && st > 0.3 ? 'crouch' : 'stand', tilt: (id === 'zeal' ? 0.22 : -0.15) * st - 0.08 * fl, lookUp: faceUp ? up : 0, look: faceUp ? 0 : -0.5,
      L: st > 0.2 ? [0.8, -0.2] : fl > 0.3 ? 'block' : 'fist', R: st > 0.2 ? [0.75, 0.0] : 'fist', eyes: fl > 0.3 || st > 0.2 || faceUp ? 'big' : 'open', mouth: st > 0.2 || fl > 0.5 ? 'O' : faceUp ? 'O' : 'frown',
      brow: c7b_brow(true, fl > 0.3 || st > 0.2 || faceUp ? -0.6 : 0.6) }); }
  return out;
}

// ---------- 2e. [tremor]: the earth in section (c7_advice's strata), the crack running down into Tartarus ----------
const C7B_S0 = 300, C7B_PIT = 2300;
const C7B_BANDS = [[C7B_S0, '#6a5038'], [C7B_S0 + 260, '#5c4430'], [C7B_S0 + 640, '#4c3828'], [C7B_S0 + 1060, '#3c2c22'], [C7B_S0 + 1360, '#2a201a'], [C7B_S0 + 1860, '#1e1814']];
const C7B_CRK = (() => { const a = [[960, C7B_S0]]; for (let y = C7B_S0 + 70, k = 1; y < C7B_PIT + 40; y += 70, k++) a.push([960 + (rnd(k * 3.3) - 0.5) * 110 + Math.sin(k * 0.7) * 40, y]); return a; })();
function c7b_tip(t) { const T = c7b_T(); return lerp(C7B_S0, C7B_PIT + 30, ease((t - T.crack0) / (T.crack1 - T.crack0))); }
function c7b_pitPath() { X.beginPath(); X.moveTo(180, 3400); for (let x = 180; x <= 1740; x += 60) X.lineTo(x, C7B_PIT + 40 + 90 * Math.pow(Math.abs(x - 960) / 780, 2) * 3 + (rnd(x) - 0.5) * 40); X.lineTo(1740, 3400); X.closePath(); }
function c7b_sectionSet(t) {
  const T = c7b_T(), tt = twos(t), tip = c7b_tip(t), hit = t - c7b_at(T.crack1);
  // the war above: the red sky, Othrys and Olympus small, the burning strip with the tiny armies and the giants
  { const g = X.createLinearGradient(0, -700, 0, C7B_S0); g.addColorStop(0, '#2a0e12'); g.addColorStop(0.6, '#8a2a18'); g.addColorStop(1, '#e87a34'); X.fillStyle = g; X.fillRect(-2000, -2000, 6000, 2000 + C7B_S0); }
  X.fillStyle = '#1e1416'; P([[-400, C7B_S0], [120, 120], [260, 150], [520, C7B_S0]]); X.fill();
  X.fillStyle = '#6a3a2a'; P([[1460, C7B_S0], [1760, 90], [1950, 130], [2400, C7B_S0]]); X.fill(); X.fillStyle = '#c86a3a'; P([[1720, 150], [1760, 90], [1810, 140]]); X.fill();
  for (let i = 0; i < 6; i++) { const ph = (t * 0.25 + i / 6) % 1, x = 300 + i * 260; ell(x + ph * 40, C7B_S0 - 30 - ph * 160, 30 + ph * 60, 14 + ph * 24); X.fillStyle = `rgba(50,36,36,${0.5 * (1 - ph)})`; X.fill(); }
  c7b_strip(t, C7B_S0 - 2, 0.42, false);
  // the slab: strata down to the dark
  X.save(); X.beginPath(); X.rect(-2000, C7B_S0, 6000, 4000); X.clip();
  C7B_BANDS.forEach(([y, c], k) => { X.fillStyle = c; X.beginPath(); X.moveTo(-2000, y); for (let x = -2000; x <= 4000; x += 80) X.lineTo(x, y + Math.sin(x * 0.004 + k) * 18); X.lineTo(4000, 4000); X.lineTo(-2000, 4000); X.fill(); });
  for (let i = 0; i < 110; i++) { const x = -400 + rnd(i * 2.9) * 2700, y = C7B_S0 + 80 + rnd(i * 3.7) * 2000; ell(x, y, 16 + 22 * rnd(i), 8 + 10 * rnd(i * 2)); X.fillStyle = 'rgba(20,14,10,.35)'; X.fill(); }   // stones
  X.strokeStyle = '#3a2a1a'; X.lineWidth = 5; for (let i = 0; i < 24; i++) { const x = -300 + rnd(i * 5.1) * 2600; if (Math.abs(x - 960) < 90) continue; const sw = Math.sin(tt * 0.8 + i) * 4; X.beginPath(); X.moveTo(x, C7B_S0); X.quadraticCurveTo(x + 30 * Math.sin(i) + sw, C7B_S0 + 90, x - 20 + sw, C7B_S0 + 150 + 80 * rnd(i)); X.stroke(); }   // roots
  for (let i = 0; i < 14; i++) { const x = -100 + rnd(i * 3.3) * 2100, y = C7B_S0 + 1140 + rnd(i * 7.7) * 900, p = 0.35 + 0.65 * Math.abs(Math.sin(tt * 0.9 + i)) + (t > T.crack0 && Math.abs(y - tip) < 260 ? 0.8 : 0);   // glowing veins (they flare as the crack passes)
    X.strokeStyle = `rgba(255,150,70,${0.35 * p})`; X.lineWidth = 5; X.beginPath(); X.moveTo(x, y); for (let k = 1; k < 5; k++) X.lineTo(x + k * 44, y + Math.sin(i + k * 2) * 30); X.stroke(); }
  // Tartarus: the black pit under everything, murky coils, a dull red glow at the bottom
  c7b_pitPath(); X.fillStyle = '#05040a'; X.fill(); X.lineWidth = 8; X.strokeStyle = '#140e0c'; X.stroke();
  X.save(); c7b_pitPath(); X.clip();
  for (let i = 0; i < 12; i++) { const cx = 300 + rnd(i * 3.1) * 1320 + Math.sin(t * 0.6 + i) * 30, cy = C7B_PIT + 260 + rnd(i * 5.7) * 560; X.strokeStyle = `rgba(70,50,90,${0.35 + 0.15 * Math.sin(tt + i)})`; X.lineWidth = 6;
    X.beginPath(); X.ellipse(cx, cy, 90 + 60 * rnd(i), 26 + 12 * rnd(i * 2), Math.sin(t * 0.3 + i) * 0.3, 0, Math.PI * 1.6); X.stroke(); }   // murk coiling
  { const p = 0.3 + 0.7 * (hit > 0 ? Math.exp(-1.5 * hit) : 0) + 0.1 * Math.sin(tt * 2); const g = X.createRadialGradient(960, C7B_PIT + 900, 20, 960, C7B_PIT + 900, 700); g.addColorStop(0, `rgba(150,40,30,${0.55 * p})`); g.addColorStop(1, 'rgba(150,40,30,0)'); X.fillStyle = g; X.fillRect(160, C7B_PIT, 1600, 1200); }
  if (hit > 0) for (let r = 0; r < 3; r++) { const d = hit - r * 0.18; if (d <= 0 || d > 1.2) continue; X.beginPath(); X.ellipse(960, C7B_PIT + 120, 60 + 600 * easeOut(d / 1.2), 20 + 150 * easeOut(d / 1.2), 0, 0, Math.PI * 2); X.lineWidth = 6; X.strokeStyle = `rgba(255,170,90,${0.6 * (1 - d / 1.2)})`; X.stroke(); }   // the shock rolls through the pit
  if (hit > 0) for (let i = 0; i < 26; i++) { const d = hit - rnd(i) * 0.3; if (d <= 0) continue; const x = 960 + (rnd(i * 3) - 0.5) * 320, y = C7B_PIT + 40 + 420 * d * d + 60 * d; circ(x, y, 5 + 6 * rnd(i * 5)); X.fillStyle = '#4a3828'; X.fill(); }   // rubble falling in
  X.restore();
  X.fillStyle = mixHex('#3e5a2a', '#2a120c', 0.55); X.fillRect(-2000, C7B_S0 - 4, 6000, 14);                                   // the turf line (scorched)
  // the crack, running down from the plain's middle: a dark split with fire in it, branches, dust in it
  if (t > T.crack0) { X.lineCap = 'round'; X.lineJoin = 'round'; const pts = []; for (const p of C7B_CRK) { if (p[1] <= tip) pts.push(p); else { const q = pts[pts.length - 1]; pts.push([lerp(q[0], p[0], (tip - q[1]) / (p[1] - q[1])), tip]); break; } }
    const path = () => { X.beginPath(); pts.forEach((p, i) => (i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1]))); };
    path(); X.lineWidth = 34; X.strokeStyle = 'rgba(255,150,70,.25)'; X.stroke(); path(); X.lineWidth = 15; X.strokeStyle = '#140806'; X.stroke(); path(); X.lineWidth = 5; X.strokeStyle = '#ffcf80'; X.stroke();
    for (let k = 2; k < pts.length - 1; k += 3) { const [x, y] = pts[k], dir = k % 2 ? 1 : -1; line(x, y, x + dir * (50 + 40 * rnd(k)), y + 40 + 30 * rnd(k * 3), 4, '#140806'); line(x, y, x + dir * (50 + 40 * rnd(k)), y + 40 + 30 * rnd(k * 3), 1.6, 'rgba(255,200,120,.8)'); }
    const tx = pts[pts.length - 1][0]; c7b_glow(tx, tip, 160, 0.55); for (let i = 0; i < 6; i++) { const ph = (tt * 2 + i / 6) % 1; circ(tx + (rnd(i) - 0.5) * 30, tip - 60 + ph * 120, 4); X.fillStyle = `rgba(90,60,40,${1 - ph})`; X.fill(); }
    { const d = t - c7b_at(T.crack0); if (d > 0 && d < 1) { X.beginPath(); X.ellipse(960, C7B_S0, 40 + 700 * easeOut(d), 16 + 120 * easeOut(d), 0, 0, Math.PI); X.lineWidth = 6; X.strokeStyle = `rgba(255,170,90,${0.6 * (1 - d)})`; X.stroke(); } } }   // the shock ring as it starts
  X.restore();
}

// ---------- 2f. [cry]: the burning strip of plain far below, the tiny armies; the crane up into the night, arcs of sound, the stars ----------
// tiny figures for the strip: Titans (iron) left, gods right, the three Hundred-Handers at the front with their rocks
function c7b_tiny(x, y, h, body, head, up, t, k, spear) { const tt = twos(t), sw = Math.sin(tt * 9 + k * 1.7) * 0.25, sh = [x, y - h * 0.58];
  line(x - h * 0.1, y, x, y - h * 0.32, h * 0.1, body); line(x + h * 0.1, y, x, y - h * 0.32, h * 0.1, body); line(x, y - h * 0.3, x, y - h * 0.66, h * 0.24, body); circ(x, y - h * 0.82, h * 0.15); X.fillStyle = head; X.fill();
  for (const s of [-1, 1]) { const a = up > 0 ? lerp(Math.PI * 0.3, Math.PI * 0.86, up) + sw * up : 0.4 + 0.3 * Math.sin(tt * 7 + k + s), ex = sh[0] + s * Math.sin(a) * h * 0.48, ey = sh[1] - Math.cos(a) * h * 0.48;
    line(sh[0], sh[1], ex, ey, h * 0.12, body); circ(ex, ey, h * 0.07); X.fillStyle = head; X.fill(); if (spear && s > 0) line(ex, ey + h * 0.3, ex, ey - h * 0.5, h * 0.04, '#2a1a10'); } }
function c7b_strip(t, y0, sc, up) {
  const T = c7b_T(), tt = twos(t);
  for (let i = 0; i < 26; i++) { const x = -200 + rnd(i * 13 + 5) * 2320, fl = 1 + 0.25 * Math.sin(tt * 11 + i), h = (16 + 24 * rnd(i)) * sc * 2; P([[x - 10 * sc * 2, y0], [x, y0 - h * fl], [x + 10 * sc * 2, y0]]); X.fillStyle = '#ff8a2a'; X.fill(); }
  const u = up ? ease((t - T.yell) / 0.25) : 0, h = 64 * sc;
  for (let k = 0; k < 19; k++) { const x = 110 + k * 42 + 10 * rnd(k), y = y0 + 4 + (k % 3) * 5 * sc; c7b_tiny(x, y, h * (0.9 + 0.1 * (k % 3)), '#4a4a58', '#2a2a34', u, t, k, true); }   // the Titans in iron
  const gc = ['#e8e4d8', '#6a8a3a', '#2a3a2a', '#4a7aa8', '#b0303a', '#d0a040', '#3a4a6a', '#c8b48c', '#5e6e34'];
  for (let k = 0; k < 16; k++) { const x = 1200 + k * 42 + 10 * rnd(k + 50), y = y0 + 4 + (k % 3) * 5 * sc; c7b_tiny(x, y, h * (0.9 + 0.1 * (k % 3)), gc[k % gc.length], '#e0b48c', u, t, k + 30, k % 2 === 0); }   // the gods
  for (let g = 0; g < 3; g++) { const x = 1000 + g * 80, y = y0 + 6, H2 = h * 2.2, sk = C7B_HSK[[0, 1, 2][g]];   // the Hundred-Handers: a fan of short arms, a dark rock in every one
    for (let j = 0; j < 7; j++) for (const s of [-1, 1]) { const a = (0.25 + 0.12 * j) * (1 - 0.6 * u) + Math.sin(tt * 7 + j + g) * 0.05, ex = x + s * Math.sin(a) * H2 * 0.55, ey = y - H2 * 0.62 - Math.cos(a) * H2 * 0.55;
      line(x, y - H2 * 0.6, ex, ey, H2 * 0.06, sk); circ(ex, ey, H2 * 0.06); X.fillStyle = '#2a201a'; X.fill(); }
    line(x - H2 * 0.1, y, x, y - H2 * 0.35, H2 * 0.12, '#3a3a48'); line(x + H2 * 0.1, y, x, y - H2 * 0.35, H2 * 0.12, '#3a3a48'); line(x, y - H2 * 0.32, x, y - H2 * 0.66, H2 * 0.28, C7B_HTU[g]);
    for (let q = 0; q < 5; q++) { circ(x + (q - 2) * H2 * 0.09, y - H2 * 0.8 - (q % 2) * H2 * 0.06, H2 * 0.08); X.fillStyle = sk; X.fill(); } }
}
function c7b_crySet(t) {
  const T = c7b_T(), tt = twos(t), y0 = 900;
  { const g = X.createLinearGradient(0, -1500, 0, y0); g.addColorStop(0, '#05081a'); g.addColorStop(0.3, '#0a0c24'); g.addColorStop(0.55, '#1a0c24'); g.addColorStop(0.75, '#3a1418'); g.addColorStop(0.9, '#a83a1a'); g.addColorStop(1, '#f08a3a');
    X.fillStyle = g; X.fillRect(-2000, -3000, 6000, 3000 + y0); }
  // the stars: thicker the higher; each flares (a bigger glint with rays) as the cry reaches it on "to the stars"
  for (let i = 0; i < 340; i++) { const x = -300 + rnd(i * 1.7) * 2520, y = -1500 + Math.pow(rnd(i * 2.3), 1.35) * 2100, vis = clamp((620 - y) / 620); if (vis <= 0) continue;
    const r0 = 1.6 + 2.6 * rnd(i * 3), fl = c7b_pulse(t, T.flare + 0.35 * rnd(i * 7) - (y > -500 ? 0.1 : 0), 0.7), a = vis * (0.35 + 0.4 * Math.abs(Math.sin(tt * 1.3 + i)));
    circ(x, y, r0 * (1 + 2.2 * fl)); X.fillStyle = `rgba(255,250,225,${Math.min(1, a + fl)})`; X.fill();
    if (fl > 0.05 && rnd(i * 11) > 0.45) { const L = 20 * fl * (1 + rnd(i)); line(x - L, y, x + L, y, 2, 'rgba(255,250,225,1)', fl * vis); line(x, y - L, x, y + L, 2, 'rgba(255,250,225,1)', fl * vis); c7b_glow(x, y, 30 * fl + 10, 0.5 * fl * vis); } }
  // Othrys and Olympus small at the edges, the smoke of the war rising off the strip
  X.fillStyle = '#1a1014'; P([[-400, y0], [-60, 640], [120, 670], [420, y0]]); X.fill();
  X.fillStyle = '#5a3a3a'; P([[1520, y0], [1800, 610], [1960, 650], [2400, y0]]); X.fill(); X.fillStyle = '#c88a6a'; P([[1760, 660], [1800, 610], [1845, 655]]); X.fill();
  for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) { const ph = (t * 0.1 + j / 9 + rnd(i)) % 1, x = 180 + i * 390 + ph * 90 + Math.sin(ph * 5 + i) * 30, y = y0 - 10 - ph * 620; circ(x, y, 40 + ph * 120); X.fillStyle = `rgba(46,30,32,${0.16 * (1 - ph)})`; X.fill(); }
  X.fillStyle = '#2a120c'; X.fillRect(-2000, y0, 6000, 900); X.fillStyle = 'rgba(255,138,42,.5)'; X.fillRect(-2000, y0 - 3, 6000, 6);
  c7b_strip(t, y0 + 2, 1.0, true);
  // the cry: arcs of sound rising off the three hosts and growing as they climb into the night
  const srcs = [[560, y0 - 50], [1090, y0 - 110], [1620, y0 - 50]];
  for (let n = 0; n < 16; n++) { const te = c7b_at(T.yell) + n * 0.15, a = t - te; if (a <= 0) continue; const [sx, sy] = srcs[n % 3], cy = sy - 640 * a - 60 * a * a, r = 50 + 260 * a, al = 0.85 * clamp(1 - a / 3) * clamp((cy + 1700) / 400);
    if (al <= 0) continue; X.lineCap = 'round'; for (let q = 0; q < 3; q++) { X.beginPath(); X.arc(sx, cy + r * 0.9 + q * 26, r - q * 22, Math.PI * 1.22, Math.PI * 1.78); X.lineWidth = 7 - Math.min(4, a * 1.5) - q; X.strokeStyle = `rgba(255,226,170,${al * (1 - q * 0.3)})`; X.stroke(); } }
}

// ---------- 3. views ----------
const c7b_f = (z, x, y) => [z, x / 1920, y / 1080];
VIEW('c7_battle.again', (t, V) => {                                  // wide: both armies rush back in; the slam at the stone on "began again"
  const T = c7b_T(), [kx, ky] = shake(t - c7b_at(T.slam), 16), hh = handheld(t, t > T.slam ? 1.6 : 0.6, 7);
  camPath(t, [[V.t, ...c7b_f(1.0, 960, 560)], [V.t1, ...c7b_f(1.035, 960, 575)]], kx + hh[0], ky + hh[1]);
  c7b_againWorld(t);
  const d = t - c7b_at(T.slam); if (d > 0 && d < 0.25) { screen(); X.fillStyle = `rgba(255,236,200,${0.35 * (1 - d / 0.25)})`; X.fillRect(-10, -10, W + 20, H + 20); }
});
VIEW('c7_battle.front', (t, V) => {                                  // LowAngle wide: the Hundred-Handers stride to the front; a rock in every hand
  const T = c7b_T(), [sx, sy] = c7b_stepShake(t, 7), [kx, ky] = shake(t - c7b_at(T.tear), 10);
  c7b_upath(t, [[V.t, 1.12, 1420, 680], [V.t1, 1.16, 1180, 680]], sx + kx, sy + ky);
  c7b_frontWorld(t);
});
VIEW('c7_battle.titan_ranks', (t, V) => {                            // wide: pan from the giants to the Titans locking their wall; Kronos drives them on
  const T = c7b_T(); let kx = 0, ky = 0; for (const m of C7B_WALL) { const [a, b] = shake(t - c7b_at(T.lock + 0.085 * m.k), 4); kx += a; ky += b; }
  const [ax, ay] = shake(t - c7b_at(T.roarT), 6), hh = handheld(t, 1.2, 13);
  camPath(t, [[V.t, ...c7b_f(1.15, 1235, 700)], [T.pan + 0.95, ...c7b_f(1.15, 880, 690)], [V.t1, ...c7b_f(1.18, 860, 700)]], kx + ax + hh[0], ky + ay + hh[1]);
  c7b_ranksWorld(t);
});
VIEW('c7_battle.sea', (t, V) => {                                    // the coast below Olympus; the crash zoom to the children; the whip up to the summit
  const T = c7b_T(), keys = [[V.t, 1.0, 960, 560], [c7b_at(T.crash) - 0.02, 1.06, 1010, 590], [c7b_at(T.crash) + 0.16, 1.9, 1330, 905], [T.roll - 0.05, 1.95, 1326, 900],
    [T.groaned + 0.3, 1.0, 1380, 120], [T.whip - 0.12, 1.02, 1390, 90], [T.whip + 0.22, 1.42, 1530, -330], [V.t1, 1.48, 1530, -334]];
  const a = camKeys(t - 0.02, keys), b = camKeys(t + 0.02, keys), vy = Math.abs(b[2] - a[2]) / 0.04;
  let [kx, ky] = shake(t - c7b_at(T.crash), 22); for (const t0 of [T.shake1, T.shake2]) { const [p, q] = shake(t - c7b_at(t0), 20); kx += p; ky += q; }
  const [wx, wy] = shake(t - c7b_at(T.wave1), 6), hh = handheld(t, 1.4, 21), rot = -0.075 * ease((t - T.whip - 0.05) / 0.35) + 0.012 * Math.sin(t * 9) * clamp((t - T.shake1) / 0.2) * Math.exp(-0.8 * Math.max(0, t - T.shake1));
  c7b_upath(t, keys, kx + wx + hh[0], ky + wy + hh[1], rot);
  c7b_seaSet(t, { cast: () => c7b_kids(t) });
  if (vy > 900 && t > T.whip - 0.2) { screen(); const al = clamp((vy - 900) / 2500), tt = twos(t);   // the whip: vertical speed streaks (no canvas filter)
    for (let k = 0; k < 26; k++) { const x = 40 + rnd(k * 3.7 + Math.floor(tt * 12)) * 1840, y = rnd(k * 5.3 + Math.floor(tt * 12)) * 1080, l = 200 + 300 * rnd(k * 1.9); line(x, y, x, y + l, 3 + 5 * rnd(k), 'rgba(240,226,214,1)', 0.4 * al); } }
});
VIEW('c7_battle.tremor', (t, V) => {                                 // cutaway: the earth in section; TiltDown with the crack into Tartarus
  const T = c7b_T(), tip = c7b_tip(t), cy = clamp(tip - 60, 520, C7B_PIT + 40), z = lerp(1.0, 1.06, clamp((t - T.crack1) / 0.8));
  const [kx, ky] = shake(t - c7b_at(T.crack0), 10), [k2, k3] = shake(t - c7b_at(T.crack1), 16);
  c7b_ucam(z, 960, cy, kx + k2, ky + k3);
  c7b_sectionSet(t);
  placeCue(t, T.cue0, T.cue1, 'BELOW THE EARTH', 'TARTARUS');
});
VIEW('c7_battle.cry', (t, V) => {                                    // cutaway: CraneUp from the burning strip into the night; the stars flare
  const T = c7b_T(), cy = camKeys(t, [[V.t, 1, 0, 640], [T.yell + 0.1, 1, 0, 630], [T.flare + 0.2, 1, 0, -420], [V.t1, 1, 0, -436]])[2], hh = handheld(t, 0.8, 29);
  c7b_ucam(1.0, 960, cy, hh[0], hh[1]);
  c7b_crySet(t);
});

// ---------- 4. sound (the @sound line; reaction sounds on the frame of the face that makes them) ----------
SHOT('c7_battle', {
  plan(S) {
    const T = c7b_T(), at = c7b_at;
    // again
    sfx(T.v_again + 0.03, 'army-march', 0.5); sfx(T.v_again + 0.1, 'horde-roar', 0.3);                     // both armies running back in, yelling
    sfx(at(T.slam) - 0.12, 'whoosh-air', 0.25);
    sfx(at(T.slam), 'shield-clash', 0.95); sfx(at(T.slam), 'horde-roar', 0.8); sfx(at(T.slam) + 0.02, 'god-fist', 0.5);   // the front lines slam together on "began again"
    sfx(at(T.slam) + 0.06, 'crow-takeoff', 0.35);                                                              // crows burst up off the plain
    
    for (let ts = T.slam + 0.48; ts < T.e_again - 0.1; ts += 0.44) sfx(ts, 'shield-clash', 0.2);             // the jabs ringing on shields
    // front
    for (const p of c7b_plantsAll()) if (p.t >= T.v_front - 0.01 && p.t < T.e_front) { sfx(at(p.t), 'step-warrior', p.last ? 0.4 : 0.55); if (p.i === 0 && !p.last) sfx(at(p.t), 'stamp-thud', 0.35); }   // every foot-plant
    sfx(at(T.wave) - 0.06, 'whoosh-air', 0.4); sfx(at(T.wave) + 0.02, 'sparkle-magic', 0.15);               // Zeus waves them on with the bolt
    sfx(at(T.wave) + 0.04, 'horde-roar', 0.3);                                                                // the gods answer, yelling
    sfx(at(T.tear), 'rock-crack', 0.85); sfx(T.tear + 0.08, 'debris-fall', 0.3);                            // the ground tears on "a rock"
    for (let q = 0; q < 6; q++) sfx(at(c7b_rockT(q % 3, 2 + q, q % 2 ? 1 : -1) - 0.3), 'rock-crack', 0.25);   // more rocks tearing free
    sfx(at(T.raise), 'whoosh-fast', 0.35); sfx(at(T.roar), 'giant-war-roar', 0.75);                          // the fans rise; the giants roar
    sfx(at(T.raise) + 0.1, 'horde-roar', 0.3);                                                               // the gods cheer
    // titan_ranks
    sfx(at(T.lock) - 0.3, 'army-march', 0.4);                                                                // they step together
    sfx(at(T.lock) - 0.04, 'shields-raise', 0.6); for (const m of C7B_WALL) sfx(at(T.lock + 0.085 * m.k), 'shield-clash', 0.32);   // each shield locks
    sfx(at(T.level), 'whoosh-air', 0.25);                                                                     // spears come down level
    sfx(at(T.thrust), 'vox-grumble', 0.85); sfx(at(T.roarT), 'spartan-shout', 0.8);                          // Kronos's yell; the Titans' roar
    sfx(at(T.roarT) + 0.35, 'giant-war-roar', 0.3);                                                           // the giants roar back
    // sea
    sfx(at(T.wave1) - 0.1, 'whoosh-air', 0.3); sfx(at(T.wave1), 'splash-big-water-explosion', 0.9);         // "The sea roared"
    sfx(at(T.wave1) + 0.12, 'gasp-female-surprised', 0.3);                                                    // Victory flinches (her face, O mouth)
    sfx(at(T.crash), 'rock-crack', 0.9); sfx(at(T.crash), 'impact-big', 0.85); sfx(T.crash + 0.08, 'debris-fall', 0.3);   // "the earth crashed": the shore splits
    sfx(at(T.crash) + 0.5, 'gasp-female-surprised', 0.55); sfx(at(T.crash) + 0.56, 'gasp-male', 0.35);   // Victory and Zeal gasp (after the blow, not on it)
    sfx(at(T.catch), 'robes-rustle', 0.9);                                                                     // Power catches her
                             // "the sky groaned"
    // the whip up to Olympus
    sfx(at(T.shake1), 'boom-epic-afar', 0.85); sfx(at(T.shake1) + 0.02 - 0.3, 'lore-quake-a', 0.7);            // "Olympus shook"
    sfx(at(T.shake1) + 0.2, 'debris-fall', 0.3);              // columns; snow and rock sliding
    // "to its roots"
    // tremor
    sfx(at(T.crack0), 'rock-crack', 0.7); 
    // falling away deep under "down to Tartarus"
    
    sfx(T.cue0, 'pop-explainer', 0.28); typeTicks('TARTARUS', T.cue0 + 0.32, 28, 0.2);
    // cry
    sfx(at(T.yell), 'spartan-shout', 0.85); sfx(at(T.yell) + 0.04, 'horde-roar', 0.8);                      // the war cry
    sfx(at(T.rose), 'horde-roar', 0.55); sfx(at(T.rose) + 0.05, 'spartan-shout', 0.5);                      // layered, rising
    sfx(at(T.flare), 'lore-glow', 0.5);                                                                      // the stars flare
  },
  amb: [{ name: 'fire-crackle', gain: 0.2 }, { name: 'wind-blowing', gain: 0.12 }],
});
// ---------- fallbacks: copies of c6_call's war kit, c6_styx's wings and c2_hundred's open hand (used only when those scenes are not loaded) ----------
const c7bK_tone = (c, dim) => (dim > 0 ? mixHex(c, '#0b0b14', dim) : c);
const C7BK_SG = [
  { robe: '#4a7896', belt: '#2e5068', skin: '#c8ac8c', hair: '#5a7a8a', beard: '#7a9aa8', beardLen: 1.3, beardLow: 1, seed: 171 },               // 0 a river god (reeds in his hair, water off his beard)
  { robe: '#5e6e34', belt: '#6a4a2a', skin: '#dcbc94', hair: '#4a3a1e', hairLong: '#4a3a1e', seed: 172 },                             // 1 an oak nymph (oak leaves in her hair)
  { tunic: '#c8b48c', skin: '#d4a47c', hair: '#3a2618', seed: 173 },                                                                 // 2 a plain young god (undyed wool)
  { robe: '#a6977e', belt: '#7a6a52', skin: '#e2ba94', hair: '#2a1a12', hairLong: '#2a1a12', seed: 174 },                             // 3 a plain goddess (grey-brown wool)
  { tunic: '#9a8a68', skin: '#c49a7a', hair: '#d8d2c8', beard: '#d8d2c8', beardLen: 0.8, beardLow: 1, seed: 175 },                                 // 4 a plain old god with a staff
  { robe: '#c8a0b8', belt: '#8a6a8a', skin: '#ecc6a2', hair: '#8a5226', hairLong: '#8a5226', seed: 176 } ];                           // 5 a meadow nymph (flowers in her hair)
function c7bK_leaf(x, y, sz, rot, col) { X.save(); X.translate(x, y); X.rotate(rot); X.fillStyle = col; for (const k of [-1, 0, 1]) { ell(k * sz * 0.5, -Math.abs(k) * sz * 0.1, sz * 0.42, sz * 0.32); X.fill(); } ell(0, sz * 0.25, sz * 0.3, sz * 0.5); X.fill(); X.restore(); }
function c7bK_SMALLGOD(i, o) {
  const d = C7BK_SG[i], g = god({ ...d, ...o }), [hx, hy] = g.head, R = g.R, s = o.s, tt = twos(o.t), dim = o.dim || 0, tn = c => c7bK_tone(c, dim);
  if (i === 0) { X.lineCap = 'round'; X.strokeStyle = tn('#4a8a3a'); X.lineWidth = 6 * s;                                           // reeds in his hair
    for (let k = -2; k <= 2; k++) { const bx = hx + k * R * 0.34, by = hy - R * 0.78 + Math.abs(k) * R * 0.14, sw = Math.sin(tt * 2 + k) * 3 * s; X.beginPath(); X.moveTo(bx, by); X.quadraticCurveTo(bx + k * 6 * s, by - 34 * s, bx + k * 16 * s + sw, by - 58 * s); X.stroke(); }
    const wet = o.wet ?? 0.6; if (wet > 0) for (let k = 0; k < 6; k++) { const u = (tt * 1.3 + k * 0.17) % 1, dx = hx + (k - 2.5) * R * 0.28, dy = hy + R * (1.3 + 0.5 * (k % 2)) + u * 90 * s;   // water dripping off his beard
      ell(dx, dy, 4 * s, 7 * s); X.fillStyle = `rgba(150,200,236,${wet * (1 - u)})`; X.fill(); } }
  if (i === 1) for (const k of [-0.75, -0.28, 0.22, 0.7]) c7bK_leaf(hx + k * R, hy - R * 0.84 + Math.abs(k) * R * 0.3, 16 * s, k * 0.9, tn(k > 0 ? '#3e6a26' : '#4e7a2e'));   // oak leaves in her hair
  if (i === 5) for (const [k, c] of [[-0.62, '#f4c8d8'], [0, '#ffffff'], [0.62, '#f4c8d8']]) { const fx = hx + k * R, fy = hy - R * 0.9 + Math.abs(k) * R * 0.25;   // flowers in her hair
    for (let p = 0; p < 5; p++) { circ(fx + Math.cos(p * 1.26) * 6 * s, fy + Math.sin(p * 1.26) * 6 * s, 5 * s); X.fillStyle = tn(c); X.fill(); } circ(fx, fy, 4 * s); X.fillStyle = tn('#f4d860'); X.fill(); }
  if (i === 4 && o.staff !== false) { const [px, py] = g.hands[1], sk = tn(d.skin); line(px + 2 * s, py - 46 * s, px + 8 * s, o.y + 2, 10 * s, tn('#6a4a2a'));   // his staff, planted on the ground
    circ(px, py, 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  return g;
}

const C7BK_IRON = '#4a4a58', C7BK_IRON_LT = '#7a7a8e', C7BK_IRON_INK = '#16161e';
const C7BK_WAR = {
  iapetus: { i: 4, crest: 'horse', col: '#8a2a22', sign: 'spiral', signCol: '#c84a3a', k: 1.0 },     // olive tunic, red horsehair crest, a red spiral
  hyperion: { i: 3, crest: 'sun', col: '#e2b444', sign: 'sun', signCol: '#e8b840', k: 1.04 },        // gold tunic, a crown of gold sun-rays, a gold sun (the Titan of light)
  coeus: { i: 1, crest: 'plume', col: '#141218', sign: 'star', signCol: '#d8dcf0', k: 0.95 },        // violet tunic, a tall black plume, a pale star; slim
  crius: { i: 2, crest: 'ram', col: '#d8c8a0', sign: 'ram', signCol: '#d8c8a0', k: 1.08 } };         // rust tunic, ram's horns on the helmet and the shield; broad
// god()'s standing body lines (it draws the arms and legs from these), so armour can be laid exactly over them
function c7bK_geo(o, seed) {
  const tt = twos(o.t), s = o.s, br = Math.sin(tt * 2.4 + seed) * 3 * s, walk = o.walk || 0, ph = tt * walk * Math.PI;
  const bob = walk ? Math.abs(Math.sin(ph)) * 9 * s : 0, hipY = o.y - 150 * s, shY = o.y - 290 * s + br * 0.5, x = o.x, L = 150 * s;
  const arms = [[-1, o.L], [1, o.R]].map(([side, p]) => { const [px, py] = poseOf(p), sx = x + side * 58 * s, sy = shY + 12 * s; let tx = sx + side * px * L, ty = sy + py * L;
    const dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy), m = Math.min(dd, L * 0.98) / 2; if (dd > L * 0.98) { tx = sx + dx / dd * L * 0.98; ty = sy + dy / dd * L * 0.98; }
    const mx = (sx + tx) / 2, my = (sy + ty) / 2, h = Math.sqrt(Math.max(0, (L / 2) ** 2 - m * m)), nx = -dy / (dd || 1), ny = dx / (dd || 1);
    return { side, S: [sx, sy - bob], E: [mx + side * nx * h * 0.9, my + side * ny * h * 0.9 + 4 - bob], H: [tx, ty - bob] }; });
  const legs = [-1, 1].map(k => { const lx = x + k * 24 * s, sw = walk ? Math.sin(ph + (k > 0 ? 0 : Math.PI)) * 34 * s : 0, lift = walk ? Math.max(0, Math.cos(ph + (k > 0 ? 0 : Math.PI))) * 14 * s : 0;
    const fx = x + k * 26 * s + sw, fy = o.y - lift; return { knee: [(lx + fx) / 2, (hipY + fy) / 2 - bob], foot: [fx, fy - bob] }; });
  return { x, s, shY: shY - bob, hipY: hipY - bob, bob, arms, legs };
}
function c7bK_ironGrad(x0, x1, dim) { const g = X.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, c7bK_tone('#2e2e3a', dim)); g.addColorStop(0.55, c7bK_tone(C7BK_IRON, dim)); g.addColorStop(1, c7bK_tone(C7BK_IRON_LT, dim)); return g; }
// the muscled iron cuirass, pteruges and pauldrons over a body (geo), then the arms again on top: sleeve, iron bracer, hand
function c7bK_armour(geo, sleeve, skin, dim, o = {}) {
  const { x, s, shY } = geo, ink = c7bK_tone(C7BK_IRON_INK, dim);
  if (!o.robe) for (const lg of geo.legs) { const [kx, ky] = lg.knee, [fx, fy] = lg.foot, a = [lerp(kx, fx, 0.04), lerp(ky, fy, 0.04)], b = [lerp(kx, fx, 0.8), lerp(ky, fy, 0.8)];   // greaves
    line(a[0], a[1], b[0], b[1], 38 * s, ink); line(a[0], a[1], b[0], b[1], 31 * s, c7bK_tone(C7BK_IRON, dim)); line(a[0] + 7 * s, a[1] + 4 * s, b[0] + 7 * s, b[1] - 4 * s, 4 * s, c7bK_tone(C7BK_IRON_LT, dim)); }
  if (!o.robe) for (let q = 0; q < 7; q++) { const px = x - 56 * s + q * 16 * s; rr(px, shY + 112 * s, 14 * s, 66 * s, 4 * s); X.fillStyle = c7bK_tone('#3a2e30', dim); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = ink; X.stroke();   // pteruges
    circ(px + 7 * s, shY + 168 * s, 3.4 * s); X.fillStyle = c7bK_tone(C7BK_IRON_LT, dim); X.fill(); }
  const path = () => P([[x - 62 * s, shY - 8 * s], [x - 22 * s, shY - 12 * s], [x, shY - 2 * s], [x + 22 * s, shY - 12 * s], [x + 62 * s, shY - 8 * s], [x + 58 * s, shY + 70 * s], [x + 50 * s, shY + 122 * s], [x, shY + 130 * s], [x - 50 * s, shY + 122 * s], [x - 58 * s, shY + 70 * s]]);
  path(); X.fillStyle = c7bK_ironGrad(x - 62 * s, x + 62 * s, dim); X.fill(); X.lineWidth = 4.5 * s; X.strokeStyle = ink; X.stroke();
  X.save(); path(); X.clip(); X.lineWidth = 3.2 * s; X.strokeStyle = c7bK_tone('#24242e', dim); X.beginPath();                    // chest and belly modelled in the iron
  X.moveTo(x - 50 * s, shY + 34 * s); X.quadraticCurveTo(x - 26 * s, shY + 64 * s, x - 3 * s, shY + 48 * s); X.moveTo(x + 50 * s, shY + 34 * s); X.quadraticCurveTo(x + 26 * s, shY + 64 * s, x + 3 * s, shY + 48 * s);
  X.moveTo(x, shY + 6 * s); X.lineTo(x, shY + 118 * s); X.moveTo(x - 30 * s, shY + 92 * s); X.quadraticCurveTo(x, shY + 102 * s, x + 30 * s, shY + 92 * s); X.stroke();
  X.fillStyle = c7bK_tone('#9a9ab0', dim); X.globalAlpha = 0.45; P([[x + 28 * s, shY - 14 * s], [x + 40 * s, shY - 14 * s], [x + 34 * s, shY + 132 * s], [x + 22 * s, shY + 132 * s]]); X.fill(); X.restore();   // a light band
  line(x - 50 * s, shY + 122 * s, x + 50 * s, shY + 122 * s, 7 * s, c7bK_tone('#5c5c6c', dim));
  for (const a of geo.arms) { const sl = c7bK_tone(sleeve, dim);                                                                      // the arms over the cuirass
    line(a.S[0], a.S[1], a.E[0], a.E[1], 33 * s, shade(sl, 0.6)); line(a.S[0], a.S[1], a.E[0], a.E[1], 28 * s, sl);
    line(a.E[0], a.E[1], a.H[0], a.H[1], 29 * s, ink); line(a.E[0], a.E[1], a.H[0], a.H[1], 24 * s, c7bK_tone(C7BK_IRON, dim)); line(lerp(a.E[0], a.H[0], 0.2), lerp(a.E[1], a.H[1], 0.2) - 5 * s, lerp(a.E[0], a.H[0], 0.85), lerp(a.E[1], a.H[1], 0.85) - 5 * s, 3.5 * s, c7bK_tone(C7BK_IRON_LT, dim));
    const sk = c7bK_tone(skin, dim); circ(a.H[0], a.H[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); }
  for (const a of geo.arms) { const [sx, sy] = a.S; X.beginPath(); X.ellipse(sx, sy - 2 * s, 33 * s, 26 * s, 0, Math.PI, Math.PI * 2); X.closePath(); X.fillStyle = c7bK_ironGrad(sx - 33 * s, sx + 33 * s, dim); X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // pauldrons
    X.beginPath(); X.ellipse(sx, sy - 2 * s, 33 * s, 13 * s, 0, Math.PI, Math.PI * 2); X.lineWidth = 2.5 * s; X.stroke(); }
}
// an iron helmet over the head: dome, brow band, cheek guards (the face stays open), and the Titan's own crest
function c7bK_helmet(t, head, R, s, d, flip, tilt, dim) {
  const [hx, hy] = head, f = flip ? -1 : 1, tt = twos(t), ink = c7bK_tone(C7BK_IRON_INK, dim), iron = c7bK_ironGrad(hx - R, hx + R, dim);
  X.save(); X.translate(hx, hy); X.rotate((tilt || 0) * f); X.lineJoin = 'round';
  if (d.crest === 'plume') { const sw = Math.sin(tt * 2.2) * 0.08; X.save(); X.rotate(sw - f * 0.12); P([[-R * 0.22, -R * 1.0], [-R * 0.36, -R * 1.7], [-R * 0.1, -R * 2.35], [R * 0.16, -R * 2.2], [R * 0.3, -R * 1.6], [R * 0.2, -R * 1.0]]); X.fillStyle = c7bK_tone(d.col, dim); X.fill();
    X.strokeStyle = c7bK_tone('#3a3644', dim); X.lineWidth = 2.5 * s; for (const k of [-0.1, 0.05, 0.18]) { X.beginPath(); X.moveTo(k * R, -R * 1.05); X.quadraticCurveTo(k * R - R * 0.1, -R * 1.6, k * R, -R * 2.1); X.stroke(); } X.restore(); }
  if (d.crest === 'horse') { P([[f * R * 0.55, -R * 0.95], [f * R * 0.2, -R * 1.5], [-f * R * 0.4, -R * 1.62], [-f * R * 1.05, -R * 1.3], [-f * R * 1.3, -R * 0.6], [-f * R * 1.0, -R * 0.75], [-f * R * 0.5, -R * 1.05]]); X.fillStyle = c7bK_tone(d.col, dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = c7bK_tone('#4a120e', dim); X.stroke();
    for (const k of [0, 0.3, 0.6]) { X.beginPath(); X.moveTo(f * R * (0.3 - k), -R * (1.42 - k * 0.1)); X.quadraticCurveTo(-f * R * (0.4 + k), -R * (1.4 - k * 0.4), -f * R * (0.9 + k * 0.3), -R * (0.85 - k * 0.2)); X.stroke(); } }
  if (d.crest === 'sun') for (let i = 0; i < 9; i++) { const an = -Math.PI / 2 + (i - 4) * 0.3, b0 = [Math.cos(an) * R * 0.98, Math.sin(an) * R * 0.98], l = (i % 2 ? 0.45 : 0.7) * R;   // a crown of gold rays
    P([[b0[0] - Math.sin(an) * 7 * s, b0[1] + Math.cos(an) * 7 * s], [b0[0] + Math.cos(an) * l, b0[1] + Math.sin(an) * l], [b0[0] + Math.sin(an) * 7 * s, b0[1] - Math.cos(an) * 7 * s]]); X.fillStyle = c7bK_tone(d.col, dim); X.fill(); X.lineWidth = 2.5 * s; X.strokeStyle = c7bK_tone('#7a5a10', dim); X.stroke(); }
  X.beginPath(); X.arc(0, 0, R * 1.08, Math.PI, Math.PI * 2); X.lineTo(R * 1.08, -R * 0.36); X.lineTo(-R * 1.08, -R * 0.36); X.closePath(); X.fillStyle = iron; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = ink; X.stroke();   // dome
  for (const k of [-1, 1]) { P([[k * R * 1.08, -R * 0.42], [k * R * 1.12, R * 0.5], [k * R * 0.86, R * 0.78], [k * R * 0.7, R * 0.14], [k * R * 0.74, -R * 0.4]]); X.fillStyle = iron; X.fill(); X.stroke(); }   // cheek guards
  rr(-R * 1.12, -R * 0.56, R * 2.24, R * 0.22, R * 0.08); X.fillStyle = c7bK_tone(C7BK_IRON_LT, dim); X.fill(); X.lineWidth = 3 * s; X.stroke();   // brow band
  for (const k of [-0.7, -0.25, 0.25, 0.7]) { circ(k * R, -R * 0.45, 2.6 * s); X.fillStyle = ink; X.fill(); }   // rivets
  X.beginPath(); X.arc(0, 0, R * 0.86, -2.4, -1.7); X.lineWidth = R * 0.1; X.lineCap = 'round'; X.strokeStyle = c7bK_tone('#a8a8bc', dim); X.stroke();   // a highlight on the dome
  if (d.crest === 'ram') for (const k of [-1, 1]) { X.lineCap = 'round'; X.strokeStyle = c7bK_tone(d.col, dim); X.lineWidth = 15 * s; X.beginPath();   // ram's horns curling round the ears
    X.moveTo(k * R * 0.55, -R * 0.9); X.quadraticCurveTo(k * R * 1.5, -R * 1.25, k * R * 1.55, -R * 0.35); X.quadraticCurveTo(k * R * 1.5, R * 0.2, k * R * 1.08, R * 0.05); X.quadraticCurveTo(k * R * 0.9, -R * 0.2, k * R * 1.18, -R * 0.35); X.stroke();
    X.strokeStyle = c7bK_tone('#8a7a58', dim); X.lineWidth = 2.5 * s; for (let q = 0; q < 4; q++) { const an = -1.2 + q * 0.6; X.beginPath(); X.moveTo(k * R * (1.15 + 0.3 * Math.cos(an)), -R * (0.55 - 0.45 * Math.sin(an))); X.lineTo(k * R * (1.3 + 0.32 * Math.cos(an)), -R * (0.6 - 0.48 * Math.sin(an))); X.stroke(); } }
  X.restore();
}
// a round iron shield on the arm at (x, y) with the Titan's sign; a spear held upright in a fist at (x, y) (tip up, raise lifts it)
function c7bK_shield(x, y, s, d, dim, rot = 0) {
  X.save(); X.translate(x, y); X.rotate(rot); const r = 62 * s, ink = c7bK_tone(C7BK_IRON_INK, dim);
  circ(0, 0, r); X.fillStyle = c7bK_ironGrad(-r, r, dim); X.fill(); X.lineWidth = 5 * s; X.strokeStyle = ink; X.stroke(); circ(0, 0, r * 0.84); X.lineWidth = 3 * s; X.strokeStyle = c7bK_tone(C7BK_IRON_LT, dim); X.stroke();
  const c = c7bK_tone(d.signCol, dim); X.fillStyle = c; X.strokeStyle = c; X.lineCap = 'round';
  if (d.sign === 'sun') { circ(0, 0, r * 0.26); X.fill(); X.lineWidth = 6 * s; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; line(Math.cos(an) * r * 0.36, Math.sin(an) * r * 0.36, Math.cos(an) * r * 0.62, Math.sin(an) * r * 0.62, 6 * s, c); } }
  if (d.sign === 'star') { P([...Array(10)].map((_, i) => { const an = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.26 : r * 0.62; return [Math.cos(an) * rr2, Math.sin(an) * rr2]; })); X.fill(); }
  if (d.sign === 'spiral') { X.lineWidth = 7 * s; X.beginPath(); for (let i = 0; i <= 60; i++) { const an = i * 0.22, rr2 = r * 0.06 + i * r * 0.0095; i ? X.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2) : X.moveTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } X.stroke(); }
  if (d.sign === 'ram') { X.lineWidth = 8 * s; for (const k of [-1, 1]) { X.beginPath(); X.moveTo(k * r * 0.1, -r * 0.2); X.quadraticCurveTo(k * r * 0.6, -r * 0.55, k * r * 0.55, -r * 0.05); X.quadraticCurveTo(k * r * 0.45, r * 0.25, k * r * 0.25, r * 0.05); X.stroke(); } ell(0, r * 0.12, r * 0.12, r * 0.28); X.fill(); }
  circ(0, 0, 7 * s); X.fillStyle = ink; X.fill(); X.restore();
}
function c7bK_spear(x, y, s, dim, lean = 0, len = 1) {
  const up = [Math.sin(lean), -Math.cos(lean)], L0 = 150 * s, L1 = 420 * s * len, bx = x - up[0] * L0, by = y - up[1] * L0, tx = x + up[0] * L1, ty = y + up[1] * L1;
  line(bx, by, tx, ty, 10 * s, c7bK_tone('#2a1c12', dim)); line(bx, by, tx, ty, 6.5 * s, c7bK_tone('#5a3e24', dim));
  X.save(); X.translate(tx, ty); X.rotate(lean); P([[0, -46 * s], [12 * s, -4 * s], [0, 14 * s], [-12 * s, -4 * s]]); X.fillStyle = c7bK_tone('#8a8a9c', dim); X.fill(); X.lineWidth = 3 * s; X.strokeStyle = c7bK_tone(C7BK_IRON_INK, dim); X.stroke(); X.restore();
  return [tx, ty - 46 * s];
}
// an armoured Titan: o = god() options (t, x, y, s, flip, L, R, walk, look, tilt, lookUp, brow, mouth, eyes, dim) + spear {lean, len}, shield (true)
function c7bK_ironTitan(key, o) {
  const d = C7BK_WAR[key], s = o.s * d.k, seed = 40 + d.i, dim = o.dim || 0, tun = TITANS[d.i].robe, oo = { ...o, s, seed };
  const geo = c7bK_geo(oo, seed);
  const g = TITAN(d.i, { beardLow: 1, ...oo, robe: undefined, tunic: tun, belt: undefined, spear: undefined, shield: undefined });
  c7bK_armour(geo, tun, '#e0b48c', dim);
  c7bK_helmet(o.t, g.head, g.R, s, d, o.flip, o.tilt, dim);
  const [lh, rh] = [geo.arms[0].H, geo.arms[1].H];
  if (o.spear !== false) { const sp = o.spear || {}; g.tip = c7bK_spear(rh[0], rh[1], s, dim, sp.lean || 0, sp.len || 1); const sk = c7bK_tone('#e0b48c', dim);
    circ(rh[0], rh[1], 17 * s); X.fillStyle = sk; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = shade(sk, 0.55); X.stroke(); line(rh[0] - 9 * s, rh[1] - 4 * s, rh[0] + 9 * s, rh[1] - 4 * s, 2.5 * s, shade(sk, 0.55)); }   // the fist round the shaft
  if (o.shield !== false) c7bK_shield(lh[0] - 6 * s, lh[1] - 10 * s, s, d, dim, o.flip ? 0.12 : -0.12);
  g.hands = [lh, rh]; g.key = key;
  return g;
}
// Kronos at war: KRONOS (slate robe, dark crown, no helmet) with an iron cuirass and pauldrons over the robe; o as god()
function c7bK_warKronos(o) {
  const seed = 11, geo = c7bK_geo({ ...o, seed }, seed), g = KRONOS({ crown: 'dark', beardLow: 1, ...o, seed });
  c7bK_armour(geo, '#4a5060', '#c9a27e', o.dim || 0, { robe: true });
  return g;
}
function c7bK_wings(x, sy, s, spread, flap, flip) {
  const f = flip ? -1 : 1; X.save(); X.lineJoin = 'round';
  for (const k of [-1, 1]) { const L = (130 + 120 * spread) * s;
    X.save(); X.translate(x + k * 22 * s, sy + 18 * s); X.rotate(-k * (0.62 - 0.5 * spread + flap * 0.4)); X.scale(k, 1);
    P([[0, 0], [L * 0.35, -L * 0.42], [L * 0.75, -L * 0.62], [L, -L * 0.58], [L * 0.86, -L * 0.36], [L * 0.94, -L * 0.24], [L * 0.7, -L * 0.1], [L * 0.76, L * 0.02], [L * 0.45, L * 0.06], [L * 0.2, L * 0.16]]);
    X.fillStyle = '#f6e9b8'; X.fill(); X.lineWidth = 4 * s; X.strokeStyle = '#b8963a'; X.stroke();
    for (const u of [0.45, 0.65, 0.82]) line(L * u * 0.6, -L * u * 0.2, L * u, -L * u * 0.48, 3 * s, '#d8bc6a');
    X.restore(); }
  X.restore();
}
function c7bK_handAt(x, y, a, s, col, u, k) {                                                         // an open hand at an arm's end: palm, four spread fingers, the thumb out to the side
  const ol = shade(col, 0.32), sp = 0.12 + 0.2 * u;
  const parts = () => { ell(0, 0, 9.5 * s, 8.5 * s); X.fill(); X.stroke();
    for (let f = 0; f < 4; f++) { X.save(); X.rotate((f - 1.5) * sp); rr(5 * s, -2.4 * s, 13 * s, 4.8 * s, 2.4 * s); X.fill(); X.stroke(); X.restore(); }
    X.save(); X.rotate(-k * (1.25 + 0.3 * u)); rr(3 * s, -2.6 * s, 10 * s, 5.2 * s, 2.6 * s); X.fill(); X.stroke(); X.restore(); };
  X.save(); X.translate(x, y); X.rotate(a); X.lineJoin = 'round';
  X.fillStyle = ol; X.strokeStyle = ol; X.lineWidth = 5 * s; parts();                               // one dark silhouette outline round the whole hand
  X.fillStyle = col; X.strokeStyle = col; X.lineWidth = 0.01; parts();
  X.restore();
}
